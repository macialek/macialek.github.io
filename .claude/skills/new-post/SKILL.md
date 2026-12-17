---
name: new-post
description: Use when adding a new post or case study to this site from notes, a draft or a project description, or when asked to write up a project for the blog. Covers requests like "new post", "add a case study", "nowy wpis", "opisz projekt na bloga".
argument-hint: "[notes, or path to a draft]"
---

# New post

Posts on this site are short case studies written in Polish by the author about his own projects. Existing posts show the style well enough that it can be picked up by reading three recent ones. What goes wrong is different: a number or direction gets flipped while condensing the notes, a sentence the author never wrote gets added to round off the ending, and a client detail slips through. This skill is mostly about those three.

## 1. File and front matter

`_posts/YYYY-MM-DD-slug.md`, where the date is the publication date and the slug is 3 to 7 Polish words in lowercase ASCII with hyphens (`ł` becomes `l`, `ó` becomes `o`, no spaces, no capitals). The filename becomes the URL and can never be changed after publishing.

```yaml
---
layout: post
title:  "Agentowa automatyzacja aktualizacji szans sprzedażowych"
date:   2026-12-11 09:45:00 +0100
categories: kariera
tags: kariera cv genai copilot-studio automatyzacja
author: Maciej Michałek
ref: automatyzacja-aktualizacji-szans-sprzedazowych
description: "Przepływ w Copilot Studio, który zbiera propozycje aktualizacji szans sprzedażowych z rozmów zespołu i publikuje jedną spójną zmianę w Jira."
---
```

- `date`: offset `+0100` from late October to late March, `+0200` otherwise. If the date is in the future, tell the author the post will not appear until a build runs after that date.
- `categories`: always `kariera`.
- `tags`: `kariera cv` first, then one to three topic tags. Reuse existing tags (run `grep -h "^tags:" _posts/* | tr ' ' '\n' | sort | uniq -c | sort -rn`). If none fits and you add a new one, tell the author so its English form can be added to `.claude/skills/translate-to-english/glossary.md`.
- `ref`: the slug. It links the post to its future English version.
- `description`: one Polish sentence of at most 155 characters saying what was built and for what kind of client. It becomes the search-result snippet.

## 2. Shape of the body

Plain prose: no headings, lists, bold, images or links. 150 to 500 words. Paragraphs in this order:

1. The client, described generically, and the problem. Typical openings: "Klient — sieć drogerii z około 400 sklepami — …", "Projekt realizowany dla …", "Projekt wewnętrzny dla …".
2. Why the obvious solution was not enough, if the notes say so.
3. What was built and the decisions that mattered.
4. What only surfaced in practice, if the notes say so.
5. Results. In prose, or as a paragraph starting `Rezultaty:` when there are several figures.
6. One line: `Technologie: Python, LightGBM, OR-Tools, BigQuery.`
7. The lesson, as a paragraph starting `Wniosek:`. One concrete observation from this project, not a general truth.

Voice: first person, past tense for what was done ("Zbudowałem", or "Zbudowaliśmy" when the notes describe team work), present tense for the problem and the lesson. Short declarative sentences. Polish quotation marks „…”, spaced em dash ` — `, decimal comma, digits for metrics.

## 3. Facts come only from the notes

Everything in the post must be traceable to the author's notes.

- Do not add a result, a cause, a comparison or a concluding thought that the notes do not contain. If the lesson in the notes is thin, sharpen its wording; do not extend its meaning. If there is no lesson at all, ask the author for one.
- If something the post needs is missing (the publication date, the author's role, whether a result was measured or estimated), ask instead of filling the gap.
- After writing, go through the notes item by item and check each number, unit, duration and direction of change against the post, **including the title**. "3 tygodnie -> 2 dni" must not become "3 tygodnie zamiast 2 dni".

## 4. Confidentiality

- Remove the client's name and every person on the client side, whatever the notes contain.
- Describe the client by type and rough scale only ("sieć drogerii z około 400 sklepami"). If a combination of details (country, industry and exact size together) would let a reader identify the client, ask the author which to keep.
- Do not mention the author's employer unless the notes ask for it.

## 5. Check and hand over

1. Run `python3 .claude/skills/verify-site/scripts/gen_markdown.py` to generate the Markdown copy of the post in `md/pl/` (never edit those files by hand). Then run `python3 .claude/skills/verify-site/scripts/check_site.py` and fix every `ERROR` and `WARN` it reports for the new file. A warning that the post has no translation is expected at this point.
2. Report, in this order: the file path; the facts from the notes that were left out for confidentiality; open questions for the author.
3. Offer the English version. It is produced with the `translate-to-english` skill by the `post-translator` agent, once the author has approved the Polish text.
