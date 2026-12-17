---
layout: post
title:  "Intelligent procurement contract analysis — a proof of concept"
date:   2026-10-20 09:30:00 +0200
categories: career
tags: career cv genai document-intelligence architecture
author: Maciej Michałek
ref: analiza-umow-zakupowych
description: "A PoC designed to check supplier contract terms in PDFs against invoices for unclaimed rebates and price deviations, for a food services group."
---
The client — an international group in the food services sector, for which we had earlier built an SKU-matching prototype — came to us with another procurement problem. The commercial terms in supplier contracts — rebates, volume thresholds, prices — live in PDF files, while the invoices live in transactional systems. Nobody systematically checks whether one matches the other. As a result, the company loses money in a way that no report shows: unclaimed rebates, prices that deviate from contract terms, spend not covered by any contract.

I designed a proof of concept (PoC) whose goal was not "AI reading contracts" for its own sake, but demonstrating measurable procurement value. That shift matters: a model that extracts clauses from a document is cheap, and what the client actually pays for is the answer to a question — how much money was left on the table, and with which supplier.

The architecture is fully Azure-native. Contract terms are extracted from the documents with a document understanding service and language models. The results go to a data layer, where they are matched against invoice records, and the whole thing runs on Azure Container Apps with monitoring. France is the pilot market, but I designed the solution from the start to be multilingual and configurable per market, so that each additional country means configuration, not a new project.

The most important part of my work was defining the success criteria before a single line of code was written: identifying and validating measurable procurement value, extraction accuracy of around 90% for critical contract terms, a full audit trail from every finding to a specific contract clause and a specific invoice record, and a documented path to scale beyond the suppliers covered by the pilot. The plan covers 1–2 weeks of discovery, 4–6 weeks of build and 1–2 weeks of validation, including a presentation of the results.

Technologies: Azure Content Understanding, Azure OpenAI / Microsoft Foundry, Azure Data Lake Storage, PostgreSQL, Azure Container Apps, Application Insights.

The project is at the stage of agreeing on funding and access to a data sample. Even at this stage, it has taught me one thing: in AI for procurement, auditability is not a non-functional requirement. A finding you cannot show the supplier by pointing to a contract clause will not recover a single cent.
