---
layout: post
title:  "AI hackathon for a food group in Southeast Asia"
date:   2026-08-20 09:00:00 +0200
categories: career
tags: career cv genai hackathon facilitation
author: Maciej Michałek
ref: hackathon-ai-dla-koncernu-spozywczego-w-azji-poludniowo-wschodniej
description: "Workshops, mentoring and an agentic tool that took business staff of a Southeast Asian food and beverage group from AI ideas to five concepts."
---
The goal of the project was to run the company's open innovation program, which this year was devoted entirely to artificial intelligence. The client — a leading food and beverage group operating in several Southeast Asian countries — runs this program regularly, but for the first time it needed a technology partner to introduce the participants to AI and help them get from an idea to a concept ready to be costed.

The scope covered everything: preparation before the event, two days of in-person workshops, ten remote mentoring sessions during a two-week prototyping sprint, and taking part in the final presentation. I was responsible for designing the program's content, preparing all the materials and running the workshops on site, and then for mentoring the teams. There were about fifty participants, all in business rather than technical roles — from HR, sales, supply chain, manufacturing and product development — and from several countries in the region.

## The problem to solve before the hackathon even started

AI hackathons for non-technical people have one typical failing: they end with a set of chatbot ideas. A participant who knows AI only as an assistant in the browser will propose variations of what they know. The result is a day of good energy and a portfolio of concepts nobody will fund, because none of them is tied to a specific process, a specific user and a specific number.

The second problem is the gap in knowledge levels. Sitting side by side in the room are people for whom GenAI is an everyday tool and people who have never used it. A workshop pitched at the average level will bore the first group and lose the second.

## Solution

Before the event I prepared a questionnaire assessing knowledge of AI, GenAI, agents, RAG, data readiness and responsible use of AI. Forty of the fifty-four people filled it in, and I used the results to calibrate the introductory module — I prepared more material than I needed, so that I would have something to cut rather than having to improvise on the spot. The same questionnaire, repeated after the event, made it possible to measure the actual gain in knowledge, not just participant satisfaction.

The program was built on a clear logic. Day one was about inspiration and learning: a shared vocabulary, an overview of real AI applications in FMCG and in operations, a hands-on prompting tutorial, rules for using the tools safely and in compliance with regulations, and — what I consider the most important module of the whole day — a session on how to get from a generic chatbot idea to a solution tied to business value, process change and a specific user. I closed the day with a block on adoption and the RUN phase, because teams usually stop thinking on deployment day.

Day two was a workshop in which the teams worked on their own ideas: challenging the ambition of the idea, framing the problem, a beneficiary map, designing the solution concept, a reality check on data and feasibility, preparing a mockup or a sample output, and a pitch outline. On that day the mentors and the AI Champions appointed by the client had one explicit rule: they did not solve business problems for the teams and did not suggest solutions. They steered the teams with well-aimed questions.

For tooling, we based the program on Lingaro's internal agentic solution, run as a dedicated instance on our infrastructure, with separate access keys for the five teams. I prepared two working templates: one for shaping an idea individually before the teamwork, and a main template that takes a team from its chosen direction to a documented concept. The tool does not come up with ideas for the participants — it asks the questions a good facilitator would ask: who exactly will benefit, what evidence confirms the problem, what has to be true for this to work, what data is needed, and what a credible MVP would look like. Along the way it records the team's line of thinking and turns it into structured, comparable documentation.

A separate task was to bring order to the evaluation criteria. In the previous edition each business challenge had its own rules, which made it impossible to compare teams with each other. I prepared a single, shared scoring sheet covering strategic fit, value for the user and the business, feasibility, whether using AI made sense, and readiness to go beyond a pilot, with an extra bonus for the strength of the narrative. I added rules to help the judges, for example that the presentation bonus must not be used to make up for weak content. I then turned the criteria into a dedicated template in our agentic solution, which could therefore generate a set of likely jury questions from a team's materials and help the team prepare for the final presentation.

## Outcome

Five concepts ready for prototyping, each with a documented problem, beneficiaries, data assumptions, a value hypothesis and an MVP plan. The total value identified by the teams exceeded EUR 6 million per year — as a directional estimate that needs validating on the client's side, which we communicated consistently so that nobody would mistake a projection for confirmed savings.

The winning project came from supply chain and manufacturing: a decision platform for production plants that predicts process deviations, optimizes operating parameters for each batch, suggests corrective actions to operators and learns from each successive cycle. With it, the team went after real losses — fermentation efficiency below target, variable yield, lost batches and a response time to deviations of up to a day. I see it as the best example of what I wanted the program to achieve: AI that directly moves operational metrics and production profitability, not yet another improvement to office work.

Participant satisfaction was 4.5 out of 5, and the NPS after the opening day exceeded +70.

## What I learned

First, the pre-event questionnaire was the cheapest part of the program and one of the most valuable. A few hours of work told me exactly what to cut and what to expand — instead of guessing in the room.

Second, technical readiness on the client's side is a risk: it has to be tested, not declared. On day two it turned out that the firewall let only Markdown and CSV files through to the tool, blocking PDFs and images. The local IT team unblocked them during the session, but the teams lost several dozen minutes of work. For future editions, an end-to-end test with the client's IT is a mandatory part of the scope.

Third, I am strongly task-focused, and when planning day two I did not schedule any activities to loosen the group up. My teammates pointed this out, and they were right — the rhythm-breaking exercises we added clearly lifted the group's energy after the lunch break. A workshop is more than its content agenda.

Finally, an issue that tends to be overlooked at events like this: data. After the final, the client received the full set of input and output materials produced in the tool, and the instance was shut down and deleted, with confirmation that no files remained on it. This is worth planning from the start rather than settling after the fact.
