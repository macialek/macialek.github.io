---
layout: post
title:  "SKU matching proof of concept in procurement — from weeks to hours"
date:   2026-04-08 09:45:00 +0200
categories: career
tags: career cv genai embeddings optimization
author: Maciej Michałek
ref: poc-dopasowywania-sku-w-zakupach
description: "A prototype that matches SKUs across supplier catalogs with embeddings and an LLM and optimizes the supplier mix with MILP, for a food services group."
---
The client, an international group operating in food services, faces growing complexity in procurement analysis. Product catalogs keep swelling, and every new acquisition adds more, each with its own data model. Category managers spent weeks manually matching and comparing SKUs in spreadsheets, which delayed savings decisions and introduced inconsistency. Master data was unreliable, and there was no golden record across markets.

The difficulty is not that there are many products. It is that the same product from two suppliers has a different name, a different unit of measure and a differently structured description, and some of the attributes that matter for comparison — such as portion weight — do not exist as a field in the data at all, but sit in the description text.

The approach I took is based on layered matching. First, the catalog is split into comparable buckets: partly by the hierarchies present in the data, partly by attributes the model infers from the text description. Beef is one category, but within it pack size and weight already matter — and those have to be extracted from the text. Only inside a bucket does embedding-based semantic search come in, combined with attribute comparison and accompanied by a confidence score and an explanation of why two products were judged equivalent. Business rules — for example, never mixing organic and non-organic products — work both as defined constraints and as refinements given in natural language. A separate module extracts units of measure from product names with a hybrid approach, combining heuristic rules with a language model where the heuristics fail, and normalizes prices to a comparable price per unit. At the end, a MILP solver takes an uploaded demand plan and recommends the optimal supplier mix, accounting for minimum order quantities, delivery times and transport costs.

I built a prototype demonstrating the full flow — from loading the catalog, through semantic search and explained matching, to detecting savings and an optimized procurement plan — in a week. It changed the trajectory of the whole conversation with the client: we stopped debating whether it would work and started talking about how quickly it could be deployed and how much cheaper it would be.

Technologies: Python, embeddings, vector search, LLM, MILP (OR-Tools / PuLP), Azure.

I helped shape the technical approach and estimate the work. The takeaway that stuck with me: a working prototype is a stronger sales argument than the most polished presentation, and thanks to AI-assisted coding, building one can cost less than preparing the presentation.
