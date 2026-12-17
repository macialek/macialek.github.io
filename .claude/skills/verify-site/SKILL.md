---
name: verify-site
description: Use when a change to this site has to be checked before it is reported as working, committed or pushed, after editing posts, translations, layouts, includes, SCSS, scripts or _config.yml, and after a push to confirm that the live GitHub Pages build succeeded.
---

# Verify the site

A push to `main` goes straight to production, so the only safety net is checking locally first. The local build uses GitHub's own Pages image, so what builds here builds there, and what breaks here would have broken the live site.

Run the steps in order. Stop at the first failure and report it; later steps are meaningless on a broken build.

## 1. Build

```bash
bash .claude/skills/verify-site/scripts/build.sh
```

Builds the working tree, including uncommitted changes, into `/tmp/aidealist-site` in 20 to 30 seconds. The repo is mounted read-only and nothing is written into it.

- Pass: exit code 0 and a final line `Built N HTML files into /tmp/aidealist-site`.
- The warning `No GitHub API authentication could be found` is expected.
- Read the whole build output (it is short). Any `Liquid Warning`, `Liquid Exception`, `Error:` or `Conversion error` line is a failure, even when the exit code is 0. For the cause, see the error table in the `github-pages-rules` skill.
- "Docker is not running": start Rancher Desktop. Do not fall back to judging the change by reading the code.
- `FUTURE=1 bash …/build.sh` also builds posts dated in the future. Production does not, so use it only to preview such a post.

## 2. Check source and output

```bash
python3 .claude/skills/verify-site/scripts/check_site.py --site /tmp/aidealist-site
```

Checks post filenames and front matter, PL/EN pairing by `ref`, matching dates, untranslated leftovers in English files, and in the built pages: `lang`, title, canonical, hreflang reciprocity, JSON-LD validity, meta descriptions, sitemap and English feed, and that no AMP markup has come back. It also verifies the Markdown copies for AI agents (`md/`, regenerated with `python3 .claude/skills/verify-site/scripts/gen_markdown.py`; the check fails while they are out of date), the `text/markdown` alternate links, `llms.txt` and `robots.txt`.

- Pass: `0 errors`. Every `ERROR` must be fixed.
- The built site must not contain `Gemfile`, `Gemfile.lock`, `CNAME` or `script/`. If it does, the `exclude:` list in `_config.yml` lost an entry.
- Known warnings that are not regressions: the two legacy Polish slugs (`AutoPilot -orkiestrator…` and `…merchandiserów…`), and the portfolio post's filename date and UTC offset, in both languages. These cannot be fixed without changing published URLs.
- Any other `WARN` is new. Fix it or mention it in the report.

## 3. Browser tests, when behaviour changed

Run this when the change touched `_layouts/`, `_includes/`, `assets/js/`, `_sass/`, `_config.yml`, `_data/ui.yml` or the `ref` of any document. Content-only edits to a post body do not need it.

```bash
bash .claude/skills/verify-site/scripts/browser_test.sh
```

Serves `/tmp/aidealist-site` locally and drives it in headless Chromium: browser-language redirect in both directions, the remembered switcher choice, crawlers not being redirected, translated post pairs, the consent dialog, no Google request before consent, and a clean console. The first run installs Playwright into `~/.cache/aidealist-pw`, outside the repo. The tests block every request to Google, so no analytics hits are sent.

- Pass: the final line reads `N/N passed, 0 failed` and the exit code is 0.

## 4. Look at it, when appearance changed

For changes to layout, SCSS or anything visible, open the page in both languages and at a narrow width. A passing build says nothing about how a page looks.

```bash
(cd /tmp/aidealist-site && python3 -m http.server 4000)
```

Then open `http://localhost:4000/` and `http://localhost:4000/en/`. In the address bar the browser-language redirect applies: use the PL/EN switcher to stay on the other language.

## 5. After a push

```bash
gh api repos/macialek/macialek.github.io/pages/builds/latest \
  --jq '{status, error: .error.message, created_at}'
gh api 'repos/macialek/macialek.github.io/deployments?environment=github-pages&per_page=1' \
  --jq '.[0] | {sha, created_at}'
```

Repeat the first call until `status` is `built` or `errored` and `created_at` is later than the push. Then confirm with the second call that `sha` is the pushed commit. The `commit` field of the builds API can still name the previous commit, so do not rely on it. Finally fetch one changed page from `https://aidealist.pl` to confirm it is live; this can lag by up to 10 minutes. On `errored`, the message names the cause; see the `github-pages-rules` skill.

## Report

State what was run and what it showed, in this order:

1. `PASS` or `FAIL`, and which of the five steps were run.
2. For each failure: the exact error line, the file it points to, and the likely cause.
3. New warnings.
4. Steps that were skipped, and why.

Never describe a step as passing if it was not run.
