---
layout: post
title:  "KPI explainer for warehouse processes"
date:   2024-06-11 09:40:00 +0200
categories: career
tags: career cv analytics
author: Maciej Michałek
ref: kpi-explainer-dla-procesow-magazynowych
description: "An engine that breaks warehouse KPI changes down into contributing factors, ranking controllable causes first, built in Python on Azure Databricks."
---
Warehouse managers had a full set of dashboards. When a metric got worse, they knew about it immediately — and then spent the next few days working out why.

The goal of the project was to break a change in a metric down into the factors that actually explain it, not just the ones that correlate with it, and to present the result in a form that makes sense to a shift manager rather than to an analyst.

I designed an engine that decomposes a KPI deviation into the contributions of individual factors: order mix, resource availability, equipment performance and external events. The key design decision was to put controllable causes at the top of the ranking — the ones the user can actually do something about. Perfect attribution to factors nobody can control is analytically satisfying and operationally useless.

The solution was built in Python on Azure Databricks. As a result, the dashboard moved from reporting what happened to answering the question of what to do about it.
