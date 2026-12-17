---
layout: post
title:  "A product content assistant in Microsoft Copilot — from auditor to coach"
date:   2026-11-10 10:00:00 +0100
categories: career
tags: career cv genai copilot-studio ecommerce
author: Maciej Michałek
ref: asystent-tresci-produktowych-w-copilot
description: "A Copilot Studio agent that coaches users on product page content against the marketing team's guidelines, one element at a time, for a global food group."
---
A project for a global food group, covering one of its brands. The marketing team had prepared standards and guidelines for the content of product pages in online stores — titles, descriptions, ingredient lists, images, enhanced content modules. The question was how to get local markets and agencies to actually apply those guidelines, rather than letting them sit in a presentation.

The project went through two versions, and that change is, for me, the most interesting part of the story. The first concept was an audit tool: an application that scored existing product pages for compliance with the guidelines, with ten checks to start with, for the Indian market and three online stores, and an architecture ready for further Asian markets and languages. We moved away from an approach based on screenshots pasted into a chat, because it did not give repeatable results.

The client, however, asked for something simpler — an assistant available where people already work. I redesigned the solution as an agent in Copilot Studio, published to Microsoft 365 Copilot and Teams in the client's environment, with no backend of our own in Azure. The user pastes in a single element — a title, a description, a product image, a screenshot of the page — and in the same conversation gets a verdict, a note on what already works, a few of the most important fixes with the rule behind each one, and a revised version. The agent is a coach, not an auditor: there is no weighted score and no batch processing.

The key decision was about knowledge. I turned the guidelines into twenty small, self-contained rule files in Markdown — one for each page element or cross-cutting topic — plus four cards describing the specifics of individual stores. During an assessment, exactly the rules that apply to the element being assessed are loaded into the prompt, and the model's general knowledge is switched off. Where a rule is measurable — title length, image dimensions — code checks it, not the model. I scheduled fetching product pages by URL for the second release, through a connector to a scraping service, because the stores block traffic from cloud IP addresses. I deliberately rejected the alternative, a custom MCP server, because it clashed with the client's requirement that everything stay in Copilot Studio.

I also prepared a cost model, in person-days, for rolling out to further markets: the India pilot as the baseline, a one-off package to set up a multi-market program (a per-market deployment pipeline, a market-aware rule store, knowledge isolation, multi-market regression testing), and parameterized reuse and modification factors for each additional country, with a multiplier for languages written in non-Latin scripts. The model explicitly separates person-days from calendar time, because the main constraint on the schedule is the client's rounds of rule approval and test set labeling, not the team's work.

Technologies: Microsoft Copilot Studio, Microsoft 365 Copilot, Teams, Power Platform, Apify.

The solution is at the pilot proposal stage. The main lesson: a client who asks for "something simpler" is usually not asking for fewer capabilities, but for less complexity. An agent in a tool users have already adopted beats a better application they have to learn.
