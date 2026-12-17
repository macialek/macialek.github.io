---
layout: post
title:  "Conversational AI/BI: NL2SQL that knows what it doesn't know"
date:   2026-06-10 09:00:00 +0200
categories: career
tags: career cv genai nl2sql
author: Maciej Michałek
ref: konwersacyjne-ai-bi-czyli-nl2sql-ktory-wie-czego-nie-wie
description: "Conversational NL2SQL for a global beverage group, built on a semantic layer and declining to answer below a confidence threshold."
---
The client, a global beverage group, wanted managers in dozens of markets to be able to ask about sales in their own words and get a reliable number — instead of waiting two days for an analyst to become available.

A natural-language question is ambiguous by definition. "Sales last quarter" means one thing in finance and another in the supply chain, and each market may have its own local definition on top of that. A language model will happily generate SQL for every one of these questions, including the misunderstood one, and it will do so with the same confidence.

So the center of gravity of the solution was not the model but the semantic layer: a single source of truth for metrics, joins, synonyms and market variants. Routing and orchestration run on top of it, not instead of it. We added a set of controls: user identity passed through to the query, row- and column-level security, a distinction in the answer between fact, calculation, forecast and simulation, and confidence thresholds below which the system deliberately declines to answer rather than guess.

I was responsible for the solution architecture and for answering the architecture questions raised by the client's architects — including setting the limits of where it applies, that is, identifying the cases where the conversational pattern is not the right tool and something else should be used.

Here, declining to answer is a feature, not a failure. Every number returned carries its provenance, the model version and a trace in the logs.

Routing will not replace semantics. If metric definitions and market variants are not settled in the semantic layer, the orchestrator will only spread that ambiguity across more interfaces.
