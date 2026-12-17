---
name: github-pages-rules
description: Use when changing _config.yml, Gemfile, plugins, the theme or the way this site is published, when considering a Jekyll plugin or feature, when a GitHub Pages build fails or a pushed change does not appear on the live site, and for questions about custom domain, HTTPS, limits or what GitHub Pages allows.
---

# GitHub Pages rules for this site

This site is built by GitHub Pages' **branch build**: GitHub runs Jekyll itself on every push to `main`, with a fixed set of gems. Most surprises come from assuming a normal Jekyll setup. Check a planned change against this page first.

Facts below were read from https://docs.github.com/en/pages on 2026-12-17. Versions change; the live list is https://pages.github.com/versions.json.

## What the branch build runs

| | |
| --- | --- |
| github-pages gem | 232 |
| Jekyll | 3.10.0 (not 4.x; no Jekyll 4 features or filters) |
| Ruby | 3.3.4 |
| Liquid / kramdown / rouge | 4.0.4 / 2.4.0 / 3.30.0 |
| Sass converter | jekyll-sass-converter 1.5.2 (old Ruby Sass: no `@use`, no modern Sass modules) |
| minima | 2.5.1 |

**Plugins you may enable in `plugins:`**: jekyll-feed, jekyll-seo-tag, jekyll-sitemap, jekyll-redirect-from, jekyll-remote-theme, jekyll-include-cache, jekyll-avatar, jemoji, jekyll-mentions, jekyll-commonmark-ghpages.

**Always on, cannot be disabled**: jekyll-coffeescript, jekyll-default-layout, jekyll-gist, jekyll-github-metadata, jekyll-optional-front-matter, jekyll-paginate, jekyll-readme-index, jekyll-titles-from-headings, jekyll-relative-links.

**Anything else is not run.** A plugin outside these lists in `plugins:` is skipped without an error (this site lists `jekyll-minifier`, which does nothing). A Liquid tag that such a plugin would provide fails the build with "unknown tag". `_plugins/` is ignored (safe mode).

**Settings GitHub forces**: `safe: true`, `lsi: false`, `incremental: false`, `highlighter: rouge`, `kramdown.syntax_highlighter: rouge`, `kramdown.math_engine: mathjax`, `gist.noscript: false`. `source` cannot be changed.

## What gets published

- Everything in the repo is built and published except: names starting with `_`, `.` or `#`, names ending in `~`, `/node_modules`, `/vendor`, and `exclude:` entries.
- Because jekyll-optional-front-matter is always on, **a Markdown file without front matter is still rendered and published**. A `README.md` or `NOTES.md` at the root becomes a public page.
- **`exclude:` in `_config.yml` replaces the default list, it does not add to it.** With only `exclude: [script]`, the build starts publishing `Gemfile`, `Gemfile.lock` and `CNAME`. The list in this repo therefore repeats the defaults; when adding an entry, keep all the existing ones.
- An empty `.nojekyll` at the root turns the Jekyll build off entirely. Do not add one.
- A post with a `date` in the future is skipped until a build runs after that date.
- Rouge needs lower-case language names on fenced code blocks.

## How this site is configured

| | |
| --- | --- |
| Source | branch `main`, folder `/` (`build_type: legacy`) |
| Custom domain | `aidealist.pl`, stored in the root `CNAME` file, verified |
| HTTPS | Terminated and redirected at Cloudflare. `https_enforced` is `false` on GitHub on purpose. |
| `baseurl` | `""`, set explicitly so local builds match production |

Do not delete or edit `CNAME`. Do not change DNS, the Pages domain or HTTPS settings without the owner.

## After a push: did it build?

```bash
gh api repos/macialek/macialek.github.io/pages/builds/latest \
  --jq '{status, error: .error.message, created_at}'
gh api 'repos/macialek/macialek.github.io/deployments?environment=github-pages&per_page=1' \
  --jq '.[0] | {sha, created_at}'
```

`status` moves from `queued` or `building` to `built` or `errored`, normally within a minute; the live site can lag up to 10 minutes. Check that the deployment's `sha` is the commit you pushed; the `commit` field of the builds API can still name the previous commit. Build errors are also emailed to the owner.

A push is **not built** when it was made with a deploy key, by a workflow using `GITHUB_TOKEN`, or by an account without a verified email.

## Build errors

| Error | Usual cause |
| --- | --- |
| Config file error / Invalid YAML in data file | Tab characters, missing space after `:`, unquoted `:` `#` `@` `{` or `[` in a value. Quote the value. |
| Invalid post date | Filename is not `YYYY-MM-DD-title.md`, or `date:` is not `YYYY-MM-DD hh:mm:ss +0000`. |
| Date is not a valid datetime | A Liquid `date` filter received nil; the document has no `date`. |
| File does not exist in includes directory | `{% include %}` names a file missing from `_includes/`. |
| File is not properly UTF-8 encoded | Save as UTF-8, or add `encoding: UTF-8` to `_config.yml`. |
| Invalid highlighter language | Unknown or upper-case language on a code fence. |
| Invalid Sass or SCSS | Syntax error, or modern Sass syntax the old converter does not know. |
| Unknown tag | A Liquid tag from a plugin that is not whitelisted. |
| Tag was not properly closed / terminated | Missing `{% endif %}`, `{% endfor %}` or `%}`. Literal `{{` or `{%` in a post needs `{% raw %}`. |
| Syntax error in `for` loop | Invalid Liquid in a `for` tag. |
| Relative permalinks configured | `relative_permalinks` is no longer supported; remove it. |
| Generic failure | Unsupported plugin, repo over the size limit, a changed `source`, or a filename containing `:`. |

Reproduce locally before guessing: `bash .claude/skills/verify-site/scripts/build.sh` runs the same gem set and prints the same error.

## Limits

- Published site at most 1 GB; repository 1 GB recommended.
- 10 builds per hour and 100 GB bandwidth per month (soft limits). A deployment times out after 10 minutes.
- Not allowed: running an online shop or other site primarily directed at commercial transactions, and collecting sensitive data such as passwords or card numbers. A portfolio with contact details is fine.

## When a change needs a GitHub Actions build

Anything outside the whitelist (Jekyll 4, a non-whitelisted plugin such as jekyll-polyglot, minification, a Node build step) cannot run in the branch build. The alternative is a custom Actions workflow. This is a change of deployment method, so raise it with the owner before doing it. What it involves:

- Settings, Pages, Source becomes "GitHub Actions".
- A workflow with a build job (checkout, `ruby/setup-ruby` with `bundler-cache`, `bundle exec jekyll build` with `JEKYLL_ENV=production`, `actions/upload-pages-artifact`) and a deploy job (`actions/deploy-pages`) that has `pages: write` and `id-token: write` permissions and the `github-pages` environment.
- The `CNAME` file is ignored under Actions; the domain is then kept in the repository settings.
- The `Gemfile` becomes the source of truth for versions, so `github-pages` and the `jekyll ~> 3.10.0` pin in it have to be reconciled.
- Action versions differ between the docs, the starter workflows and the latest releases. Look them up at the time and pin them deliberately.

GitHub's Jekyll pages now carry a note that Actions is "the recommended approach", while the publishing-source page still recommends the branch build for sites that do not need control over the build. For this site the branch build is sufficient as long as nothing outside the whitelist is required.

## Reference pages

- Jekyll on Pages, plugins and forced settings: https://docs.github.com/en/pages/setting-up-a-github-pages-site-with-jekyll/about-github-pages-and-jekyll
- Build errors: https://docs.github.com/en/pages/setting-up-a-github-pages-site-with-jekyll/troubleshooting-jekyll-build-errors-for-github-pages-sites
- Publishing source: https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site
- Custom workflows: https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages
- Limits: https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits
- Custom domains: https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site
