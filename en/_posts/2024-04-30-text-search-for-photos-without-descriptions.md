---
layout: post
title: "Text search for photos without descriptions"
date: 2024-04-30
categories: career
tags: [portfolio, ai, machine-learning]
excerpt: "A million photos with no metadata, and a single search box."
ref: wyszukiwarka-tekstowa-dla-nieopisanych-zdjec
description: "Text search over a large newspaper publisher's photo archive without descriptions, via a shared image-text representation, served as an API on Kubernetes."
---

A million photos with no metadata, and a single search box.

**Period:** 2021 – 2022  
**Client:** A large newspaper publisher  
**My role:** Senior data scientist / automation engineer

## Context

The photo archive had been growing for years, and photo descriptions were written inconsistently. In practice, this meant that a large part of the collection was inaccessible — it existed, but there was no way to find it.

## Challenge

Describing the archive by hand was unrealistic on cost grounds. An editor needed to type "protest outside a government office, winter" and get meaningful results.

## Solution

Search based on a shared representation space for images and text, exposed as an API and deployed on Kubernetes. On top of that, ETL pipelines and analysis of large data volumes in PySpark and BigQuery.

## Outcome

The archive became searchable without a manual description step.

## What I learned

Sometimes the fastest path to value is to redefine the problem. Instead of "how do we describe a million photos", it pays to ask "how do we find a photo that has no description".

**Technologies:** Python, TensorFlow, image and text embeddings, Kubernetes, GCP, BigQuery
