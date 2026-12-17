---
layout: post
title:  "A drug information assistant for doctors built on a knowledge graph"
date:   2026-05-20 10:45:00 +0200
categories: career
tags: career cv genai rag
author: Maciej Michałek
ref: asystent-informacji-o-lekach-dla-lekarzy-oparty-o-graf-wiedzy
description: "A drug information assistant for doctors with graph-based retrieval and cited answers, built for a pharmaceutical company; about 95% evaluated accuracy."
---
A project for a leading pharmaceutical company. Doctors need fast access to reliable drug information — dosing, contraindications, interactions — and the manufacturer needs a way to introduce them to new drugs and therapies. The market is heavily regulated, and under the AI Act the system is classified as limited risk.

Classic embedding-based RAG handles general questions well and fails exactly where it matters most: on drug names, dosage units and relationships between substances. In this field, a hallucination is not a cosmetic defect.

I organized pharmaceutical knowledge into a dedicated taxonomy that combines multiple data sources. We added specialized entity recognition for medical terms and drug names, and based retrieval on the graph — the language model gets context derived from the relationships between entities, not from text similarity. The answer is generated in layers and always cites its source, and every model call is traced in Langfuse, which makes the solution fully auditable.

A separate and important part of my work was the quality evaluation framework: defining metrics that a non-technical stakeholder can understand, and categorizing error types. Evaluated answer accuracy came to about 95%, and in the critical areas — dosing and contraindications — about 99%.

Technologies: Python, Azure, LangGraph, Cosmos DB with the Gremlin API, Langfuse.

Before you start measuring hallucinations, you have to define what a correct answer is. Building the evaluation framework turned out to be harder than building the retrieval itself.
