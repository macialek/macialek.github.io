---
layout: post
title: "A content recommendation engine and valuing an article's potential"
date: 2024-04-19
categories: career
tags: [portfolio, ai, machine-learning]
excerpt: "What a reader will read next — and whether the piece was worth writing."
ref: silnik-rekomendacji-tresci-i-wycena-potencjalu-artykulu
description: "A content-based recommendation engine for a large newspaper publisher, plus models that estimate an article's potential value before publication."
---

What a reader will read next — and whether the piece was worth writing.

**Period:** 2019 – 2021  
**Client:** A large newspaper publisher  
**My role:** Head of AI/ML — design, deployment, 80% hands-on work

## Context

The newsroom was producing huge volumes of content with no systematic knowledge of which pieces actually built reach and revenue.

## Challenge

Popularity-based recommendations lead to a bubble: they promote what is already being promoted. What was needed was a content-based approach that also works for articles with no page-view history.

## Solution

A content-based recommendation engine working on text representations, complemented by models that estimate an article's potential value before it is published and — separately — by multi-armed bandit automation that continuously tests an article's expected performance on part of the audience and ties the piece's life cycle to the outcome of the experiment.

## Outcome

Recommendations that work from the first minute of an article's life, and input for editorial decisions on how to allocate work and which topics to cover.

## What I learned

Popularity-based models are easy to deploy and hard to defend. A content-based approach takes more work, but it solves the cold start problem — and in media, cold start is an everyday reality.

**Technologies:** Python, NLP, Scikit-learn, TensorFlow, SQL
