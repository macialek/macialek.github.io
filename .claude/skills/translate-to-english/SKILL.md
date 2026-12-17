---
name: translate-to-english
description: Use when translating a Polish post or page of this site into English, updating an English version after its Polish source changed, or adding an English counterpart under en/. Covers requests like "translate this post", "add the English version", "przetłumacz na angielski".
argument-hint: "[path to a Polish post or page]"
---

# Translate to English

The English site is a translation of the Polish one. A reader of the English post must learn exactly what a reader of the Polish post learns, in English that reads as if it had been written in English.

Two things go wrong when this is done without guidance: the file lands in the wrong place with nothing linking it to its source, and the prose follows Polish sentence structure. This skill fixes both.

## 1. Where the file goes

For a Polish post `_posts/2026-06-24-voiceboty-zamiast-gps.md`:

| Item | Rule | Example |
| --- | --- | --- |
| `ref` | The Polish filename slug: no date, no extension, lowercase, ASCII only (`ó` becomes `o`), spaces removed | `voiceboty-zamiast-gps` |
| Polish file | Add the `ref` line to its front matter if it is missing. Change nothing else in it. | |
| English file | `en/_posts/<same date prefix>-<english-slug>.md` | `en/_posts/2026-06-24-voice-bots-instead-of-gps.md` |
| English slug | From the English title: lowercase ASCII and hyphens, 3 to 7 words, the words someone would search for | |

The resulting URL is `/en/career/2026/06/24/voice-bots-instead-of-gps.html`. The slug is permanent once published, so choose it with care.

Pages work the same way with fixed names: `en/about.markdown` (`ref: about`), `en/privacy.html` (`ref: privacy`), `en/index.markdown` (`ref: home`), `en/blog.html` (`ref: blog`). Interface strings are translated in the `en:` block of `_data/ui.yml`.

## 2. Front matter of the English post

```yaml
---
layout: post
title:  "Voice bots instead of GPS — tracking trucks without trackers"
date:   2026-06-24 10:10:00 +0200
categories: career
tags: career cv genai voice-ai logistics
author: Maciej Michałek
ref: voiceboty-zamiast-gps
description: "A voice agent phones truck drivers for position and ETA, giving a food group delivery visibility without installing GPS in a rented fleet."
---
```

- `date`: copied character for character from the Polish post. Both versions are the same publication.
- `categories`: always `career`.
- `tags`: the Polish tags mapped through [glossary.md](glossary.md), same order.
- `author`: copied unchanged.
- `description`: one sentence of at most 155 characters stating what was built and for what kind of client, using only facts from the post. It becomes the search-result snippet.
- `excerpt`: only if the Polish post has one; translate it.
- No `lang` and no `permalink`. Both come from the site configuration.

## 3. The translation

**Same content.** Keep every fact, number, technology name and claim, in the same paragraph order. Add nothing: no explanation, no context, no stronger adjective. Leave nothing out. If a sentence in the source seems wrong or unfinished, translate what is there and report it.

**Same level of anonymity.** A client must never be easier to identify in English than in Polish. Do not add a company name, a country, an industry detail or a person that the source does not state. Names that the source does state stay as they are.

**English sentences, not Polish ones.** Translate the meaning of each sentence, then write it the way an English-speaking engineer would. Split or merge sentences where Polish syntax would sound stiff. A test for each sentence: would a native speaker have written it without ever seeing the Polish?

| Polish source | Stiff, too literal | Natural |
| --- | --- | --- |
| Wniosek, który uważam za najciekawszy w tym projekcie: | The conclusion I find most interesting in this project: | What I find most interesting about this project: |
| przygotowałem strukturę podziału prac | I prepared a work-split structure | I prepared a work breakdown structure |
| praca, która nie skaluje się w żadną stronę | work that does not scale in any direction | work that does not scale at all |

**The author's voice.** First person. Keep "I" where the source says "zbudowałem" and "we" where it says "zbudowaliśmy". Past tense for what was done, present tense for the problem and the general lesson. Short declarative sentences. Keep the "not X but Y" contrasts; they are the author's signature. No marketing words (innovative, cutting-edge, seamless, leverage, robust) unless the source uses their Polish equivalent.

**Conventions.**
- American English spelling.
- Section labels, recurring terms and tags: use [glossary.md](glossary.md). The same Polish term must become the same English term in every post.
- Numbers: decimal comma becomes a point (`4,5` to `4.5`), `mln` becomes `million`, `35 mln EUR` becomes `EUR 35 million`. Never round or convert a figure.
- Quotation marks: Polish „…” become "…". Keep the spaced em dash ` — ` as in the source.
- Product, technology and regulation names stay as written (Copilot Studio, OR-Tools, AI Act). Polish institutions get the English name with the Polish acronym on first use: "Statistics Poland (GUS)".
- Markdown structure mirrors the source: the same headings, bold labels and paragraph breaks, and no new ones.
- Do not copy typos from the source. Translate what was meant and list them in the report.

## 4. Check before handing back

1. Run `python3 .claude/skills/verify-site/scripts/gen_markdown.py` to generate the Markdown copy in `md/en/` (never edit those files by hand); in a parallel batch, the dispatcher runs it once at the end. Then run `python3 .claude/skills/verify-site/scripts/check_site.py`. It must report no `ERROR` for the files you touched.
2. Read the English text once without the Polish next to it and fix every sentence that reads like a translation.
3. Go through the Polish post number by number and name by name, and confirm each one appears in the English post with the same value.

The site build is run once for a whole batch by whoever dispatched the work, not per post.

## 5. Report

Hand back exactly these parts, in this order:

1. **Files**: each English file created, with its `ref`, and each Polish file that received a `ref` line.
2. **Judgement calls**: terms with no clean English equivalent and how you rendered them. Include any recurring term that is missing from the glossary, so it can be added. Do not edit `glossary.md` yourself; translators run in parallel.
3. **Problems in the source**: typos, unfinished sentences, figures that look inconsistent, with file and line. Do not fix them in the Polish file.
