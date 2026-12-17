---
layout: post
title:  "Marketing Mix Modeling for a company that has no data history yet"
date:   2026-11-25 09:15:00 +0100
categories: career
tags: career cv mmm machine-learning marketing
author: Maciej Michałek
ref: mmm-bez-historii-danych
description: "A phased Marketing Mix Modeling add-on, gated by data readiness, for a global staffing company building a marketing data platform on Google Cloud."
---
The client — a global company in staffing and recruitment services — is building a marketing data platform on Google Cloud from scratch, bringing together dozens of sources from many markets. The sponsor on the client side set a clear requirement: machine learning had to be there from day one, specifically Marketing Mix Modeling. At the same time, the company has practically no history of marketing data — collecting it is only starting with the platform.

That is the whole problem. A reliable MMM needs about three years of good-quality weekly data. Promising "MMM from day one" without that history means either a model that measures nothing or an empty promise. The earlier MVP definition assumed a history that did not exist — and I challenged that definition.

I designed an MMM add-on split into phases gated by data readiness, not by dates on a calendar. Phase one, "Measure and prepare", launches together with the platform and needs no history: channel performance dashboards, media price monitoring, spend set against results, a forecast of applications and hires that gives a direction rather than causal proof, and a Q&A assistant running on the same governed numbers as the dashboards. The most important element of this phase is a data readiness scorecard for each market — it turns data quality into a managed target for every market instead of a general complaint. Phase two, the first MMM, starts only when the readiness scorecard is green for the pilot market: a Bayesian model in Meridian, calibration with lift tests and a design for geo experiments on the least certain channels, and a pipeline in Vertex AI with validation, diagnostics and review by a data scientist. Phase three is AI-assisted planning — scenarios and budget optimization — switched on only once the model's results have been used in at least one budget cycle. In every phase, every budget change goes through approval by a specialist.

The model's output is not media metrics, but hires and gross profit — linking marketing to financial results, not to audience building. In the materials for the sponsor, I also pointed out the single decision with the biggest impact on the timeline: extending the historical data backfill window from the planned 13 months toward three years. Every month of history recovered brings the first model a month closer.

I prepared the scope description, the architecture and the estimate for the add-on within the structure of the existing platform estimate, without redefining it. Reusing the platform's data layer cut the add-on's effort by roughly a fifth compared with a standalone option.

Technologies: Google Cloud, BigQuery, dbt, Looker, Meridian, Vertex AI, Gemini Enterprise.

The project is at the proposal stage. The lesson I take from it: when a sponsor wants something the data is not ready for, the answer is neither "no" nor "yes". The answer is to show what can realistically be delivered now, and to set up gates that will tell you on their own when it is time for the rest.
