---
layout: post
title:  "Predicting tool wear in maintenance"
date:   2024-07-09 11:05:00 +0200
categories: career
tags: career cv machine-learning
author: Maciej Michałek
ref: predykcja-zuzycia-narzedzi-w-utrzymaniu-ruchu
description: "A model that estimates the remaining useful life of production line tools from process data and usage history, with alarms tuned to station criticality."
---
Tools on the production line were replaced on a fixed schedule. Some were replaced too early, which added unnecessary cost. Others too late, which caused downtime and quality defects.

Tool wear depends on the material being machined, the operating parameters and the tool's service history. The signal is noisy, and failure events are very rare — fortunately for the client, less fortunately for the model. I built a model that estimates a tool's remaining useful life from process data and usage history, with alarm thresholds that vary with the criticality of the workstation.

On the technology side: Python, Scikit-learn, time series analysis, sensor data.

The takeaway from this project: predictive maintenance is sold as a modeling problem, but in practice it is a trust problem. The first false alarm costs more operator trust than the first correct prediction can build. Choosing the decision threshold turned out to matter more than choosing the model family.
