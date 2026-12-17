---
layout: post
title:  "A price elasticity model as a tool, not an analysis"
date:   2024-10-22 10:30:00 +0200
categories: career
tags: career cv machine-learning
author: Maciej Michałek
ref: model-elastycznosci-cenowej-jako-narzedzie-nie-jako-analiza
description: "A price elasticity framework for a global premium alcoholic beverages producer, replacing Databricks notebooks and feeding what-if scenarios in Power BI."
---
The client, a global producer of premium alcoholic beverages, had a price elasticity model that ran as a set of notebooks on Databricks. The model produced numbers but not a process: it did not separate promotional from regular elasticity, did not account for seasonality and did not scale to new markets.

The real difficulty is that a pricing decision is not a decision about one product. Cutting the price of one SKU shifts sales across the whole brand family, and competitors respond. A model that does not see this leads to good local decisions and bad global ones.

We replaced the notebooks with a flexible framework that includes model versioning and quality tracking. We tested several model families, including log-log with random effects and double machine learning, and evaluated them on three axes: accuracy, robustness and computational complexity — the last of these mattered because of the plan to expand to further markets. The model now distinguishes promo from non-promo elasticity and includes a seasonal factor and a cannibalization effect calculated from cross-elasticities.

The results go straight into Power BI, where business users build their own "what if" scenarios, including assumptions about competitor moves, and see the effect at the level of the whole brand rather than a single product.

Technologies: Python, Azure, Databricks, Power BI.
