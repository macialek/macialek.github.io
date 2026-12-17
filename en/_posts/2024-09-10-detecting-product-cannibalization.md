---
layout: post
title:  "Detecting product cannibalization"
date:   2024-09-10 08:55:00 +0200
categories: career
tags: career cv machine-learning
author: Maciej Michałek
ref: wykrywanie-kanibalizacji-produktow
description: "Automated cannibalization detection and a counterfactual sales model that estimates lost sales for an international home furnishings retail chain."
---
The client — an international home furnishings retail chain — launches thousands of products a year. Judging which new products eat into the sales of existing items in the portfolio came down to the intuition of category managers. There was also no answer to whether launching a given product had paid off in the end.

The difficulty is methodological: you cannot observe the sales that would have happened if the new product had never existed. And without that figure, the question of whether it paid off has no reliable answer.

We built automated detection of product pairs that show cannibalization, together with a model that predicts sales of the cannibalized product in a counterfactual scenario — as if the new product had never been launched. The difference between the counterfactual forecast and the observed sales gives an estimate of the lost sales.

The solution is built in Python on Azure Databricks. The result is an objective, repeatable assessment of how products in the portfolio interact, less time spent preparing the analysis, and a basis for improving the ROI of product launches.

The question "did it pay off?" is almost always a counterfactual question. Teams that do not name it as such will keep comparing periods year over year forever.
