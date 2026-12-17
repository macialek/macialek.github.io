---
layout: post
title:  "Data quality monitoring for a critical prediction engine"
date:   2025-07-08 09:20:00 +0200
categories: career
tags: career cv data-engineering
author: Maciej Michałek
ref: monitorowanie-jakosci-danych-dla-krytycznego-silnika-predykcyjnego
description: "A modular data quality library with one shared interface and a dashboard, built for a business-critical prediction application in the bottling industry."
---
A large, business-critical prediction application at a client in the bottling industry was returning results that users had stopped trusting. The existing data quality checks were ad hoc and did not scale, and they could not answer the question of why today's result differed from yesterday's.

The problem was not a lack of checks but the lack of a common interface. Each module validated data in its own way, and the results never added up to an overall picture.

We designed a library of modular quality checks exposed through a single common interface — scalable rules from an open source framework, supplemented by a set of custom checks written for the specifics of the domain. On top of it sits a dashboard that filters the results by project, module and market.

Technologies: Azure Databricks, Python, PySpark.

The result is more trustworthy output from the business-critical application, and the ability to add checks to further applications as standard practice. The third effect, however, turned out to matter most: the business became aware of exactly how much poor data quality costs. A general statement that we have a data problem does not unlock any budget. A breakdown by market and module unlocks it immediately.
