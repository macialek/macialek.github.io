# AIdealist (aidealist.pl)

Personal portfolio and blog of Maciej Michałek: short case studies of data science and AI projects. A Jekyll site on GitHub Pages, in two languages. Polish is the source language; English is a translation of it.

## Publishing: a push to `main` is a production deploy

- GitHub Pages builds and publishes `main` within about 10 minutes of a push. There is no staging and no pull request step. Commit only when asked, and never push unless asked.
- The build stack is fixed by GitHub (branch build, not Actions): github-pages gem 232, Jekyll 3.10, Liquid 4, kramdown, safe mode. Only GitHub's whitelisted plugins run. Anything else in `plugins:` is silently skipped (`jekyll-minifier` is listed and does nothing). `_plugins/` is ignored.
- Every Markdown or HTML file outside `_`- and `.`-prefixed paths is published, even without front matter. Notes, docs and tooling therefore live in `.claude/` (which is why this file is here and not at the root). Do not add `README.md`, `docs/` or scratch files at the root.
- A post dated in the future is not published until a build runs after that date.
- `CNAME` must stay. DNS and HTTPS are handled at Cloudflare, so leave the Pages domain and HTTPS settings alone.
- Before changing `_config.yml`, `Gemfile`, plugins or the publishing method, and whenever a Pages build fails, use the `github-pages-rules` skill.

## Build and check locally

There is no Ruby on this machine. Builds run in Docker with GitHub's own Pages image, so the output matches production.

```bash
bash .claude/skills/verify-site/scripts/build.sh                    # builds into /tmp/aidealist-site
python3 .claude/skills/verify-site/scripts/check_site.py --site /tmp/aidealist-site
(cd /tmp/aidealist-site && python3 -m http.server 4000)             # preview at http://localhost:4000
```

Use the `verify-site` skill before reporting that any change to the site works.

## Where things are

| Path | What it is |
| --- | --- |
| `_posts/` | Polish posts |
| `en/_posts/` | English posts |
| `index.markdown`, `about.markdown`, `blog.html`, `privacy.html` | Polish pages |
| `en/` | The same pages in English |
| `_data/ui.yml` | Every interface string, per language (`pl`, `en`) |
| `_layouts/`, `_includes/`, `_sass/minima/` | Theme: minima 2.5, fully overridden locally |
| `_includes/seo_tags.html` | Title, description, canonical, hreflang, Open Graph, JSON-LD |
| `_includes/translation.html` | Finds the current page's translation (`translation_url`) |
| `_includes/lang-redirect.html` | Browser-language default: home-page redirect and the language bar (inline script) |
| `_includes/atom_feed.xml`, `feed.xml`, `en/feed.xml` | One Atom feed per language |
| `assets/js/site.js` | Analytics consent dialog; loads Google Analytics only after consent |
| `md/` | Generated Markdown copies of posts and About pages for AI agents, served at `.md` URLs. Never edit by hand. |
| `llms.txt` | Index of those copies for AI agents (llmstxt.org), rendered by Liquid |
| `robots.txt` | Crawler rules: search and AI assistants allowed, AI training crawlers disallowed |

The site is plain HTML with CSS inlined into `<head>` from `_includes/style.scss`. It is no longer AMP; do not reintroduce AMP markup.

## Two languages

- Polish lives at the root and its URLs must never change. English lives under `en/` and gets `/en/...` URLs. `lang` comes from `_config.yml` defaults (`pl` everywhere, `en` under `en/`), so do not set it in front matter.
- A document and its translation share the same `ref` in front matter. That one key drives the PL/EN switcher, the `hreflang` tags and the browser-language redirect. A document without a counterpart simply has none of the three.
- Listings (`home` layout, both `blog.html` pages) show only posts in the page's own language.
- Never hard-code a visible string in a layout or include. Add it to `_data/ui.yml` in both languages and read it through `site.data.ui[page.lang]`.
- Browser-language default (`_includes/lang-redirect.html`), following Google's guidance for multilingual sites. A visitor's preferred language is the one they picked with the PL/EN switcher, or else Polish if any of the browser's languages is Polish and English otherwise. Only the two home pages redirect to the preferred language, and not for visitors arriving from inside the site or from a search engine. Every other page stays where it is and shows a dismissible bar offering the other language. Crawlers get neither, so both languages stay indexable at their own URLs. Do not extend the redirect beyond the home pages.
- Each language has its own Atom feed, `/feed.xml` (Polish) and `/en/feed.xml`, both rendered by `_includes/atom_feed.xml`. Entry ids in the Polish feed must stay stable, or feed readers show old posts as new.
- Translating into English: use the `translate-to-english` skill.

## Content

- Posts are short case studies in first-person prose, usually 150 to 500 words. Writing a new one: use the `new-post` skill.
- Clients are never named. They are described generically ("globalny koncern FMCG"), and people on the client side are never mentioned. This holds in both languages and outranks everything else in a post.
- A published post's filename is its URL. Never rename one, even to fix a legacy slug.
- After adding or changing a post or an About page, in either language, run `python3 .claude/skills/verify-site/scripts/gen_markdown.py`. The site check fails while the copies are out of date.

## Who does what

Work on this site is delegated; the main session plans, dispatches and checks.

| Task | Agent |
| --- | --- |
| Translate a post or page into English | `post-translator`, one per post or small batch, in parallel |
| Check a new post or a translation against its source | `content-reviewer`, always a different agent from the one that wrote it |
| Build the site and run the checks | `site-verifier` |
| Layout, Liquid, SCSS or script changes | the global `fast-worker` with a precise spec, then `site-verifier` |

Translation flow: `post-translator` writes, `content-reviewer` reads the result against the Polish source, fixes are applied, and `site-verifier` runs once at the end for the whole batch.
