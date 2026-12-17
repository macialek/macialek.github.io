---
layout: post
title:  "An AI regulatory risk assessment agent"
date:   2026-11-27 10:30:00 +0100
categories: career
tags: career cv genai ai-act agents compliance
author: Maciej Michałek
ref: agent-oceny-ryzyka-regulacyjnego-ai
description: "A Microsoft Copilot agent that runs the regulatory risk assessment of AI projects as a conversation, with the risk category decided by code, not the model."
---
This continues my work on compliance with the AI Act. The regulatory risk assessment process for AI projects was already defined — about ten questions and four possible outcomes: proceed, proceed with recommendations, consult the working group before design, stop. The problem was that the form was filled in by people from sales and delivery who are not lawyers, often based on project documents that already contained most of the answers anyway.

I built an agent in Microsoft Copilot that runs this assessment as a conversation. It first reads the attached project documents — the proposal, the solution description, the specification — pre-fills the answers and confirms with the user what it found. It asks only about what the documents leave open. One question per message, each with a progress bar, the number of questions left and the estimated time. The assessment covers the distinction between an internal and a client-facing solution, the deployment markets and the users, and the regulatory regimes that apply in those markets. Once the questionnaire is complete, the result is automatically logged for the AI compliance working group — without asking the user for consent, because a register left incomplete by a single click is useless.

The most important architectural decision: the risk category, the decision and the order of the questions come solely from the skill's deterministic logic, not from the model's reasoning. I explicitly forbade the agent to estimate, override or "improve" the result with its own reasoning, a search of company resources or knowledge from the internet. The model is responsible for the conversation and for extraction from documents; code is responsible for the classification. I keep the questionnaire model and the Excel catalog in sync, and I continue developing the agent in a code repository with tests.

The agent is available to all employees from the company's AI regulation page, alongside a Q&A assistant on the AI Act and an escalation path to experts.

Technologies: Microsoft Copilot, agent skills, Python, Excel, Claude Code.

Takeaway: in regulatory applications, a language model is a great interface and a poor judge. The line between what it says and what it decides has to be clear and verifiable with tests.
