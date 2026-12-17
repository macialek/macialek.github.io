---
layout: post
title:  "AI-assisted coding standards"
date:   2026-03-18 09:30:00 +0100
categories: career
tags: career cv genai standards
author: Maciej Michałek
ref: standardy-programowania-wspierane-przez-ai
description: "Company Python coding standards for working with AI: containerized dev environments, context management for assistants and CI/CD quality gates."
---
Coding assistants arrived in teams faster than the rules for using them. The result was drift: different local setups, different model providers, and uneven quality in what eventually landed in the repository.

The goal was to standardize how we work with AI in software development without slowing teams down and without turning the standard into a document nobody reads.

I co-authored the company's Python coding standards, built on three pillars. The first is containerized development environments — identical for every developer and for the coding agent, which eliminates a whole class of "works on my machine" problems. The second is context management for assistants, so that the model works with the same knowledge of the project as a human does. The third is automated quality gates in CI/CD instead of policing the rules by hand during code review.

A separate piece was standardizing naming across the repository structure. It seems trivial until it turns out that an "infrastructure" folder means one thing to an architect working with hexagonal architecture and something entirely different to a DevOps engineer — and that this semantic collision confuses not only people but coding agents as well.

Practical means efficient, not sloppy. Much of the gain from AI in coding comes not from writing faster but from not having to write things that have already been solved.
