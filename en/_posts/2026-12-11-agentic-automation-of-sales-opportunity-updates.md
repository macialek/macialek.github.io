---
layout: post
title:  "Agentic automation of sales opportunity updates"
date:   2026-12-11 09:45:00 +0100
categories: career
tags: career cv genai copilot-studio automation
author: Maciej Michałek
ref: automatyzacja-aktualizacji-szans-sprzedazowych
description: "A Copilot Studio flow that consolidates an advisory team's natural-language sales opportunity updates into Jira and announces them in Teams."
---
An internal project for an advisory team. Information about the progress of sales opportunities was scattered across chats, meeting notes and emails, and the system that tracked them in Jira was updated by hand, late and unevenly. Everyone knew something; no one had the full picture.

I built a flow in Copilot Studio where team members submit proposed updates — in natural language, in the course of their normal work — and these land in Dataverse as a processing queue. A flow that runs on a recurring schedule picks up unprocessed entries, deduplicates and consolidates the proposals that concern the same opportunity, and only then publishes a single consistent update in Jira. The status of every source entry is updated — processed, for review, error — so no proposal disappears without a trace. After publishing, the flow posts a notification as an Adaptive Card to a dedicated Teams channel, tagging the people who should know about the change and the authors of the entries that led to the update.

A few decisions only came out of testing. When the named user cannot be assigned to the Jira issue, the information goes into a comment instead of failing the run. When the flow is triggered by a schedule rather than by a person, the entry's owner does not propagate automatically — it has to be passed explicitly.

Technologies: Microsoft Copilot Studio, Power Automate, Dataverse, Jira, MCP, Microsoft Teams, Adaptive Cards.

Takeaway: in automating internal processes, most of the work goes not into AI but into identity edge cases — who the author is, whom to notify, on whose behalf the flow acts. The model that consolidates the proposals worked well from day one; I spent two weeks refining the permissions.
