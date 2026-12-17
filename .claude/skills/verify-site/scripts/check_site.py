#!/usr/bin/env python3
"""Verify the bilingual Jekyll site (source files and, optionally, a built site)."""
from __future__ import annotations

import argparse
from urllib.parse import unquote
import json
import re
import sys
from collections import defaultdict
from dataclasses import dataclass
from datetime import date, datetime, timedelta, timezone
from html.parser import HTMLParser
from pathlib import Path

PL_TAGS = {"kariera", "optymalizacja", "architektura", "agenty", "analityka", "standardy",
           "logistyka", "facylitacja", "badania-rynku", "produkt", "automatyzacja"}
PL_LETTERS = re.compile(r"[\w'-]*[ąćęłńóśźżĄĆĘŁŃÓŚŹŻ][\w'-]*")
POST_RE = re.compile(r"^(\d{4})-(\d{2})-(\d{2})-(.+)\.(md|markdown)$")
REQUIRED = ("layout", "title", "date", "categories", "tags")
PAGE_NAMES = ("index.markdown", "about.markdown", "blog.html", "privacy.html")
BASE_URL = "https://aidealist.pl/"
ABOUT_PAGES = ("about/index.html", "en/about/index.html")
DATE_RE = re.compile(r"^(\d{4})-(\d{2})-(\d{2})(?:[ T](\d{2}):(\d{2})(?::(\d{2}))?\s*([+-]\d{2}:?\d{2}|Z)?)?")


@dataclass
class Finding:
    level: str  # "ERROR" or "WARN"
    path: str
    message: str


@dataclass
class Doc:
    path: Path
    rel: str
    fm: dict[str, str] | None
    body: str
    body_start_line: int  # 1-based line number of first body line
    fm_lines: dict[str, int]
    is_post: bool
    lang: str


# ----------------------------------------------------------------- source helpers

def parse_front_matter(text: str) -> tuple[dict[str, str] | None, str, int, dict[str, int]]:
    lines = text.split("\n")
    if not lines or lines[0].strip() != "---":
        return None, text, 1, {}
    end = next((i for i in range(1, len(lines)) if lines[i].strip() == "---"), None)
    if end is None:
        return None, text, 1, {}
    fm: dict[str, str] = {}
    linenos: dict[str, int] = {}
    for i, line in enumerate(lines[1:end], start=2):
        if not line.strip() or line.lstrip().startswith("#"):
            continue
        m = re.match(r"^([A-Za-z_][\w-]*)\s*:\s*(.*?)\s*$", line)
        if not m:
            continue
        val = m.group(2)
        if len(val) >= 2 and val[0] == val[-1] and val[0] in "\"'":
            val = val[1:-1]
        fm[m.group(1)] = val
        linenos[m.group(1)] = i
    return fm, "\n".join(lines[end + 1:]), end + 2, linenos


def to_list(value: str) -> list[str]:
    v = value.strip()
    if v.startswith("[") and v.endswith("]"):
        v = v[1:-1].replace(",", " ")
    else:
        v = v.replace(",", " ")
    return [t.strip("\"'") for t in v.split() if t.strip("\"'")]


def load_doc(path: Path, root: Path, lang: str, is_post: bool) -> Doc:
    text = path.read_text(encoding="utf-8")
    fm, body, start, linenos = parse_front_matter(text)
    return Doc(path, str(path.relative_to(root)), fm, body, start, linenos, is_post, lang)


def collect_docs(root: Path) -> list[Doc]:
    docs: list[Doc] = []
    for lang, base in (("pl", root), ("en", root / "en")):
        pdir = base / "_posts"
        if pdir.is_dir():
            docs += [load_doc(p, root, lang, True) for p in sorted(pdir.iterdir())
                     if p.is_file() and not p.name.startswith(".")]
        docs += [load_doc(base / n, root, lang, False) for n in PAGE_NAMES if (base / n).is_file()]
    return docs


def parse_date(s: str) -> tuple[datetime | None, bool, bool]:
    """Return (datetime, has_time, has_offset). Naive datetimes are treated as UTC."""
    m = DATE_RE.match(s.strip())
    if not m:
        return None, False, False
    y, mo, d, hh, mm, ss, off = m.groups()
    try:
        if hh is None:
            return datetime(int(y), int(mo), int(d), tzinfo=timezone.utc), False, False
        tz = timezone.utc
        if off and off != "Z":
            sign = -1 if off[0] == "-" else 1
            digits = off[1:].replace(":", "")
            tz = timezone(sign * timedelta(hours=int(digits[:2]), minutes=int(digits[2:])))
        return datetime(int(y), int(mo), int(d), int(hh), int(mm), int(ss or 0), tzinfo=tz), True, off is not None
    except ValueError:
        return None, False, False


def last_sunday(year: int, month: int) -> date:
    d = date(year, month + 1, 1) - timedelta(days=1) if month < 12 else date(year, 12, 31)
    return d - timedelta(days=(d.weekday() + 1) % 7)


def warsaw_offset(utc: datetime) -> timedelta:
    y = utc.year
    start = datetime.combine(last_sunday(y, 3), datetime.min.time(), timezone.utc) + timedelta(hours=1)
    end = datetime.combine(last_sunday(y, 10), datetime.min.time(), timezone.utc) + timedelta(hours=1)
    return timedelta(hours=2) if start <= utc < end else timedelta(hours=1)


def norm_ws(s: str) -> str:
    return " ".join(s.split())


# ----------------------------------------------------------------- SOURCE checks

def check_posts(posts: list[Doc], pl_by_ref: dict[str, Doc], out: list[Finding]) -> None:
    now = datetime.now(timezone.utc)
    for d in posts:
        name = d.path.name
        m = POST_RE.match(name)
        if not m:
            out.append(Finding("ERROR", d.rel, "filename does not match YYYY-MM-DD-slug.(md|markdown)"))
        elif not re.fullmatch(r"[a-z0-9-]+", m.group(4)):
            out.append(Finding("WARN", d.rel, f"slug '{m.group(4)}' is not lowercase ASCII [a-z0-9-]+"))
        if d.fm is None:
            out.append(Finding("ERROR", d.rel, "missing front matter"))
            continue
        missing = [k for k in REQUIRED if k not in d.fm]
        if missing:
            out.append(Finding("ERROR", d.rel, f"missing front matter keys: {', '.join(missing)}"))
        if len(d.body.split()) < 80:
            out.append(Finding("WARN", d.rel, f"body shorter than 80 words ({len(d.body.split())})"))
        if "date" in d.fm:
            dt, has_time, has_off = parse_date(d.fm["date"])
            if dt is None:
                out.append(Finding("ERROR", d.rel, f"unparseable date '{d.fm['date']}'"))
            else:
                if m and (m.group(1), m.group(2), m.group(3)) != (f"{dt.year:04d}", f"{dt.month:02d}", f"{dt.day:02d}"):
                    out.append(Finding("WARN", d.rel, f"filename date {'-'.join(m.groups()[:3])} differs from front matter date {d.fm['date']}"))
                if has_time and has_off:
                    utc = dt.astimezone(timezone.utc)
                    exp = warsaw_offset(utc)
                    if dt.utcoffset() != exp:
                        h = int(exp.total_seconds() // 3600)
                        out.append(Finding("WARN", d.rel, f"UTC offset {dt.strftime('%z')} wrong for Europe/Warsaw (expected +0{h}00)"))
                if dt > now:
                    out.append(Finding("WARN", d.rel, f"date {d.fm['date']} is in the future"))
        lang = d.fm.get("lang")
        if lang is not None and lang != d.lang:
            out.append(Finding("ERROR", d.rel, f"lang is '{lang}', expected '{d.lang}'"))


def check_english(docs: list[Doc], pl_by_ref: dict[str, Doc], out: list[Finding]) -> None:
    for d in docs:
        fm = d.fm or {}
        if d.is_post and d.fm is not None:
            ref = fm.get("ref")
            if not ref:
                out.append(Finding("ERROR", d.rel, "English post without ref"))
            elif ref not in pl_by_ref:
                out.append(Finding("ERROR", d.rel, f"ref '{ref}' matches no Polish post"))
            else:
                pl = pl_by_ref[ref]
                if norm_ws(fm.get("date", "")) != norm_ws((pl.fm or {}).get("date", "")):
                    out.append(Finding("ERROR", d.rel, f"date '{fm.get('date')}' differs from Polish '{(pl.fm or {}).get('date')}'"))
                pm, em = POST_RE.match(pl.path.name), POST_RE.match(d.path.name)
                if pm and em and pm.groups()[:3] != em.groups()[:3]:
                    out.append(Finding("ERROR", d.rel, f"filename date differs from counterpart {pl.path.name}"))
            if "kariera" in to_list(fm.get("categories", "")):
                out.append(Finding("ERROR", d.rel, "categories still contains 'kariera'"))
            bad = sorted(PL_TAGS & set(to_list(fm.get("tags", ""))))
            if bad:
                out.append(Finding("ERROR", d.rel, f"Polish tags present: {', '.join(bad)}"))
        if "TRANSLATION PENDING" in d.body:
            out.append(Finding("ERROR", d.rel, "body contains TRANSLATION PENDING"))
        if "title" in fm and (m := PL_LETTERS.search(fm["title"])):
            out.append(Finding("ERROR", d.rel, f"line {d.fm_lines.get('title', 1)}: Polish letters in title ('{m.group(0)}')"))
        for i, line in enumerate(d.body.split("\n"), start=d.body_start_line):
            if m := PL_LETTERS.search(line):
                out.append(Finding("ERROR", d.rel, f"line {i}: Polish letters in body ('{m.group(0)}')"))


def check_refs(docs: list[Doc], out: list[Finding]) -> None:
    for lang in ("pl", "en"):
        seen: dict[str, list[str]] = defaultdict(list)
        for d in docs:
            if d.lang == lang and d.fm and d.fm.get("ref"):
                seen[d.fm["ref"]].append(d.rel)
        for ref, files in seen.items():
            if len(files) > 1:
                out.append(Finding("ERROR", files[0], f"duplicate {lang} ref '{ref}' in: {', '.join(files)}"))


def check_source(root: Path) -> list[Finding]:
    out: list[Finding] = []
    docs = collect_docs(root)
    pl_posts = [d for d in docs if d.is_post and d.lang == "pl"]
    en_docs = [d for d in docs if d.lang == "en"]
    pl_by_ref = {d.fm["ref"]: d for d in pl_posts if d.fm and d.fm.get("ref")}
    check_posts([d for d in docs if d.is_post], pl_by_ref, out)
    check_english(en_docs, pl_by_ref, out)
    check_refs(docs, out)
    en_refs = {d.fm["ref"] for d in en_docs if d.is_post and d.fm and d.fm.get("ref")}
    untranslated = [d.path.name for d in pl_posts if not (d.fm and d.fm.get("ref") in en_refs)]
    if untranslated:
        out.append(Finding("WARN", "_posts", f"{len(untranslated)} Polish posts without translation: {', '.join(untranslated)}"))
    try:
        import gen_markdown  # lazy: gen_markdown imports this module
        for problem in gen_markdown.check(root):
            out.append(Finding("ERROR", "md", f"{problem}; run python3 .claude/skills/verify-site/scripts/gen_markdown.py"))
    except (KeyError, ValueError, AttributeError) as e:
        out.append(Finding("ERROR", "md", f"cannot compute Markdown copies ({e!r}); fix the source front matter"))
    return out


# ----------------------------------------------------------------- BUILT checks

class PageParser(HTMLParser):
    def __init__(self) -> None:
        super().__init__(convert_charrefs=True)
        self.html_lang: str | None = None
        self.has_html = False
        self.canonical: str | None = None
        self.alternates: list[tuple[str, str]] = []
        self.md_links: list[str] = []  # <link rel="alternate" type="text/markdown">
        self.description: str | None = None
        self.title: str | None = None
        self.og_type: str | None = None
        self.ld: list[str] = []
        self.amp_remnants: list[str] = []  # the site is plain HTML; AMP markup must not come back
        self._in_title = False
        self._ld_buf: list[str] | None = None

    def handle_starttag(self, tag: str, attrs: list[tuple[str, str | None]]) -> None:
        a = {k.lower(): (v or "") for k, v in attrs}
        if (tag.startswith("amp-") or (tag == "html" and ("amp" in a or "\u26a1" in a))
                or (tag == "style" and ("amp-custom" in a or "amp-boilerplate" in a))
                or "cdn.ampproject.org" in a.get("src", "")):
            self.amp_remnants.append(f"<{tag}>")
        if tag == "html":
            self.has_html, self.html_lang = True, a.get("lang")
        elif tag == "title" and self.title is None:
            self._in_title, self.title = True, ""
        elif tag == "link":
            rel = a.get("rel", "").lower()
            if rel == "canonical":
                self.canonical = a.get("href", "")
            elif rel == "alternate" and "hreflang" in a:
                self.alternates.append((a["hreflang"], a.get("href", "")))
            elif rel == "alternate" and a.get("type", "").lower() == "text/markdown":
                self.md_links.append(a.get("href", ""))
        elif tag == "meta":
            if a.get("name", "").lower() == "description":
                self.description = a.get("content", "")
            if a.get("property", "").lower() == "og:type":
                self.og_type = a.get("content", "")
        elif tag == "script":
            typ = a.get("type", "").lower()
            if typ == "application/ld+json":
                self._ld_buf = []

    def handle_endtag(self, tag: str) -> None:
        if tag == "title":
            self._in_title = False
        elif tag == "script" and self._ld_buf is not None:
            self.ld.append("".join(self._ld_buf))
            self._ld_buf = None

    def handle_data(self, data: str) -> None:
        if self._in_title and self.title is not None:
            self.title += data
        if self._ld_buf is not None:
            self._ld_buf.append(data)


def href_to_file(site: Path, href: str) -> Path | None:
    if not href.startswith(BASE_URL):
        return None
    rel = unquote(re.split(r"[?#]", href[len(BASE_URL):])[0])  # legacy slugs contain a space and "ó"
    if rel == "" or rel.endswith("/"):
        return site / rel / "index.html"
    for cand in (site / rel, site / (rel + ".html"), site / rel / "index.html"):
        if cand.is_file():
            return cand
    return site / rel


def check_hreflang(rel: str, p: PageParser, lang_dir: str, site: Path,
                   pages: dict[Path, PageParser], out: list[Finding]) -> None:
    alts = dict(p.alternates)
    if set(alts) != {"pl", "en", "x-default"} or len(p.alternates) != 3:
        out.append(Finding("ERROR", rel, f"hreflang must be exactly pl, en, x-default (got {[l for l, _ in p.alternates]})"))
        return
    for l, h in alts.items():
        if not h.startswith(BASE_URL):
            out.append(Finding("ERROR", rel, f"hreflang {l} href not absolute {BASE_URL}...: {h}"))
    if alts["x-default"] != alts["en"]:
        out.append(Finding("ERROR", rel, "hreflang x-default differs from en"))
    if p.canonical and alts.get(lang_dir) != p.canonical:
        out.append(Finding("ERROR", rel, f"hreflang {lang_dir} ({alts.get(lang_dir)}) differs from canonical ({p.canonical})"))
    for l in ("pl", "en"):
        target = href_to_file(site, alts[l])
        if target is None:
            continue
        if not target.is_file():
            out.append(Finding("ERROR", rel, f"hreflang {l} target missing: {alts[l]}"))
            continue
        if target not in pages:
            pages[target] = parse_page(target)
        ta = dict(pages[target].alternates)
        if ta.get("pl") != alts["pl"] or ta.get("en") != alts["en"]:
            out.append(Finding("ERROR", rel, f"hreflang not reciprocal with {target.relative_to(site)}"))


def parse_page(path: Path) -> PageParser:
    p = PageParser()
    p.feed(path.read_text(encoding="utf-8", errors="replace"))
    p.close()
    return p


def check_built(site: Path) -> list[Finding]:
    out: list[Finding] = []
    files = sorted(site.rglob("*.html"))
    pages: dict[Path, PageParser] = {f: parse_page(f) for f in files}
    titles: dict[tuple[str, str], list[str]] = defaultdict(list)
    post_pages: list[str] = []
    for f in files:
        p, rel = pages[f], str(f.relative_to(site))
        in_en = rel.startswith("en/")
        expected = "en" if in_en else "pl"
        if rel != "404.html":
            if not p.html_lang:
                out.append(Finding("ERROR", rel, "missing lang on <html>"))
            elif p.html_lang not in ("pl", "en"):
                out.append(Finding("ERROR", rel, f"lang '{p.html_lang}' not pl/en"))
            elif p.html_lang != expected:
                out.append(Finding("ERROR", rel, f"lang is '{p.html_lang}' but page is under {'en/' if in_en else 'root'} (expected '{expected}')"))
        for block in p.ld:
            try:
                json.loads(block)
            except ValueError as e:
                out.append(Finding("ERROR", rel, f"invalid JSON-LD: {e}"))
        if not (p.title or "").strip():
            out.append(Finding("ERROR", rel, "missing or empty <title>"))
        else:
            titles[(expected, " ".join(p.title.split()))].append(rel)
        if not p.canonical and rel != "404.html":
            out.append(Finding("ERROR", rel, "missing canonical"))
        if p.alternates:
            check_hreflang(rel, p, expected, site, pages, out)
        if p.amp_remnants:
            out.append(Finding("ERROR", rel, f"AMP markup found (site is plain HTML): {', '.join(sorted(set(p.amp_remnants)))}"))
        if not (p.description or "").strip():
            out.append(Finding("WARN", rel, "missing or empty meta description"))
        elif len(p.description) > 170:
            out.append(Finding("WARN", rel, f"meta description is {len(p.description)} chars (>170)"))
        is_post = p.og_type == "article" or any("BlogPosting" in b for b in p.ld)
        if in_en and is_post and not p.alternates:
            out.append(Finding("WARN", rel, "English post page has no hreflang alternates"))
        if is_post:
            post_pages.append(rel)
        check_md_link(site, rel, p, is_post or rel in ABOUT_PAGES, out)
    for (lang, title), rels in titles.items():
        if len(rels) > 1 and rels[0] != "404.html":
            out.append(Finding("WARN", rels[0], f"duplicate {lang} <title> '{title[:60]}' also on: {', '.join(rels[1:])}"))
    for name in ("sitemap.xml", "feed.xml", "en/feed.xml"):
        if not (site / name).is_file():
            out.append(Finding("WARN", name, "missing in built site"))
    # One feed per language: no English entries in feed.xml, only English ones in en/feed.xml.
    for name, want_en in (("feed.xml", False), ("en/feed.xml", True)):
        fp = site / name
        if not fp.is_file():
            continue
        text = fp.read_text(encoding="utf-8", errors="replace")
        for href in re.findall(r'<entry\b.*?<link href="([^"]+)"', text, re.S):
            path_part = re.sub(r"^https?://[^/]+", "", href)
            if path_part.startswith("/en/") != want_en:
                out.append(Finding("ERROR", name, f"entry link {href} is in the wrong language feed"))
        if not want_en and re.search(r'href="https?://[^"/]+/en/', text):
            out.append(Finding("ERROR", name, "feed.xml contains a link under /en/"))
    check_markdown_copies(site, out)
    check_llms_robots(site, post_pages, out)
    return out


def check_md_link(site: Path, rel: str, p: PageParser, wants: bool, out: list[Finding]) -> None:
    if not wants:
        if p.md_links:
            out.append(Finding("ERROR", rel, "has a text/markdown alternate link but is neither a post nor an About page"))
        return
    if len(p.md_links) != 1:
        out.append(Finding("ERROR", rel, f"expected exactly one text/markdown alternate link, found {len(p.md_links)}"))
        return
    target = href_to_file(site, p.md_links[0])
    if target is None or not target.is_file():
        out.append(Finding("ERROR", rel, f"text/markdown alternate target missing: {p.md_links[0]}"))


def check_markdown_copies(site: Path, out: list[Finding]) -> None:
    for f in sorted(site.rglob("*.md")):
        rel = str(f.relative_to(site))
        sibling = f.with_name("index.html") if f.name == "index.md" else f.with_suffix(".html")
        if not sibling.is_file():
            out.append(Finding("ERROR", rel, f"Markdown copy has no HTML sibling {sibling.relative_to(site)}"))
        text = f.read_text(encoding="utf-8", errors="replace")
        if not text.strip():
            out.append(Finding("ERROR", rel, "Markdown copy is empty"))
        if "{%" in text or "{{" in text:
            out.append(Finding("ERROR", rel, "Markdown copy contains unrendered Liquid ({% or {{)"))
        if re.search(r"^(layout|permalink):", text, re.M):
            out.append(Finding("ERROR", rel, "Markdown copy still has Jekyll front matter (layout:/permalink:)"))


def check_llms_robots(site: Path, post_pages: list[str], out: list[Finding]) -> None:
    llms = site / "llms.txt"
    if not llms.is_file():
        out.append(Finding("ERROR", "llms.txt", "missing in built site"))
    else:
        text = llms.read_text(encoding="utf-8", errors="replace")
        if not text.startswith("# "):
            out.append(Finding("ERROR", "llms.txt", "first line must start with '# '"))
        links = re.findall(r"^- \[[^\]]*\]\(([^)\s]+)\)", text, re.M)
        if len(links) < len(post_pages):
            out.append(Finding("ERROR", "llms.txt", f"{len(links)} links for {len(post_pages)} post pages"))
        for href in links:
            target = href_to_file(site, href)
            if target is None or not target.is_file():
                out.append(Finding("ERROR", "llms.txt", f"link target missing: {href}"))
    robots = site / "robots.txt"
    if not robots.is_file():
        out.append(Finding("ERROR", "robots.txt", "missing in built site"))
    elif not re.search(r"^Sitemap:", robots.read_text(encoding="utf-8", errors="replace"), re.M):
        out.append(Finding("ERROR", "robots.txt", "no Sitemap: line"))


# ----------------------------------------------------------------- main

def find_root() -> Path:
    for parent in Path(__file__).resolve().parents:
        if (parent / "_config.yml").is_file():
            return parent
    sys.exit("cannot locate repo root (_config.yml)")


def main() -> int:
    ap = argparse.ArgumentParser(description=__doc__)
    ap.add_argument("--site", type=Path, help="built site directory for BUILT checks")
    ap.add_argument("--strict", action="store_true", help="exit 1 on warnings too")
    ap.add_argument("--root", type=Path, help=argparse.SUPPRESS)
    args = ap.parse_args()
    root = args.root.resolve() if args.root else find_root()
    findings = check_source(root)
    if args.site:
        findings += check_built(args.site.resolve())
    errors = [f for f in findings if f.level == "ERROR"]
    warns = [f for f in findings if f.level == "WARN"]
    for f in errors + warns:
        print(f"{f.level} {f.path}: {f.message}")
    print(f"{len(errors)} errors, {len(warns)} warnings")
    return 1 if errors or (args.strict and warns) else 0


if __name__ == "__main__":
    sys.exit(main())
