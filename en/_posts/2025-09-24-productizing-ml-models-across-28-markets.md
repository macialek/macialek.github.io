---
layout: post
title:  "Productizing and rolling out ML models in 28 markets"
date:   2025-09-24 11:40:00 +0200
categories: career
tags: career cv mlops
author: Maciej Michałek
ref: produktyzacja-i-wdrozenie-modeli-ml-w-28-rynkach
description: "Productizing four ML modules and rolling them out in parallel across 28 markets for one of the world's largest beverage bottlers."
---
The client, one of the world's largest beverage bottlers, had run a successful proof of concept (PoC) of models optimizing the retail channel and marketing activities. Next, it needed a partner to productize the solution and roll it out across 28 markets — on a very tight schedule and in parallel with a modernization of the data architecture, which significantly raised the complexity of delivery.

PoC code is not a product. On top of that, every market brings its own requirements, and data sources migrate while the rollout is underway. A sequential rollout, market by market, would not fit any realistic schedule.

We built a technical framework for running rollouts in parallel, in batches of three to six markets. New components went into the client's data architecture: a data input/output library, an MLflow model registry and scaled-up orchestration in Azure Data Factory. Four ML modules were productionized — customer microsegmentation, assortment recommendation, customer value potential and recommended frequency of sales visits — along with numerous market-specific personalizations.

Results: the time to roll out a single market fell from two months to about a week and a half, processing cost dropped by 50%, and processing time by 40%.

Technologies: Azure, Databricks, Python, MLflow, Azure Data Factory.

The nearly sixfold speedup did not come from better models. It came from giving market personalization its own, clearly separated place in the code structure.
