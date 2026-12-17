---
layout: post
title:  "Portfolio"
date:   2024-04-17 09:36:52 +0200
categories: career
tags: career cv
author: Maciej Michałek
ref: portfolio
description: "Data science and AI projects I delivered: comment summarization, brand guideline checks, warehouse optimization, defect detection, newsroom automation."
---
A few words about the projects I have delivered.

## A tool for summarizing comments and tracking their tone

The solution uses data, refreshed once a day, on the comments left under the company's products sold on various eCommerce platforms. Using GPT-4 Turbo, it rates the tone of each comment (positive, negative, neutral) and, with a set of prepared prompts, summarizes the comments from a given time window, picking out specific aspects such as remarks on quality, delivery time and ideas for product development. The data is processed in batches, stored in a data lake and visualized as an additional analytical layer in Power BI.

## A tool for checking published content against brand exposure guidelines

The aim of the project was to collect the creatives published on various social media and in the client's internal communication channels, validate them against the guidelines on how the brand should be presented, and visualize the results as a report. I was responsible for defining the problem together with the client and for coming up with the approach and the solution architecture. I also acted as the technical lead, making sure the agreed scope was delivered continuously and at the required quality. I wrote several of the solution's modules myself and reviewed the code being delivered. On the data science side, the solution uses a classic computer vision approach enriched with object detection based on a YOLO model. Architecturally, it is a set of independent microservices wrapped in APIs (FastAPI), containerized and deployed as a Web App on a dedicated App Service Plan.

## Generating product descriptions for a furniture-industry client using Magento for eCommerce

The aim of the project was to generate product descriptions, and to make it possible to keep generating them, based on product photos and description elements (e.g. dimensions) stored in the database. The descriptions were to be multilingual. I set up the connection to the Magento API (fetching and sending data) and generated and validated the required descriptions with the GPT-4o model. The solution was deployed.

## Warehouse process optimization

I joined the project to take over the code from the specialist who had been developing it and was leaving the organization. The code was supposed to be ready for deployment and scaling. Early in the work it turned out that the solution did not meet the intended functional requirements, and the code did not meet the internal software standards. My role and involvement were expanded: together with the client, we prepared a requirements specification that marked which functions were already in place. I then prepared a remediation plan for the project, which included preparing test data, writing test scenarios, covering the code with tests, refactoring it (splitting the monolithic code into modules and classes) and, finally, filling the functional gaps. The client accepted the plan, and I acted as the technical lead while it was carried out. On the data science side, the project centered on a MILP approach. To solve the system of inequalities describing the problem, we used the commercial solver FICO Xpress. The project was a success, and the solution is being rolled out to more of the client's warehouses.

## A tool for detecting defects in glass packaging

The aim of the project was to use infrared images of bottles, taken on the production line right after blow molding, and artificial intelligence to detect potential defects. I worked on the project as a Data Scientist and was responsible for building the proof of concept (PoC). After talking to the experts, I implemented two anomaly detection mechanisms. The first, a universal mechanism that does not depend on the type of bottle being blown, found the bottle's axis of symmetry and measured the similarity between the two resulting halves. A difference most likely means a defect. The advantage of this approach is speed: it can easily be deployed as an embedded solution running right at the industrial camera. The second approach used labeled data. In a dataset prepared together with the experts, bounding boxes around the defects were marked, along with the defect type. I then extended the training set with augmentation techniques and trained several popular models on it, as well as a model with an architecture I defined myself (TensorFlow, based on research described in a paper available on arXiv). The solution delivered the required accuracy and speed.

## A platform for automatic article generation and publishing

The aim of the project was to build a platform for publishing local-interest articles based on structured data sources processed with statistical methods.
The project delivered the logic for publishing articles, fetching data and scraping data.
The solution is written entirely in Python and runs in an isolated Docker container.
The project is still being developed, and trained newsroom staff create new article series on their own, using the data sources and libraries made available to them.

## Automatic categorization and tagging of articles

The aim of the project was to improve how the material produced by the newsrooms was described. In the research phase, several NLP techniques were compared to find the one that gave the best article categorization quality.
The models were trained on article collections owned by a large newspaper publisher. Their performance was tested on a separate, additionally moderated test set.
The selected processing technique was implemented in Python and deployed to production as a microservice used by the CMS.

## Protecting clients' brands

The aim of the project was to feed the ad server used by the publisher with information about content that advertisers might not want. Research and development work was carried out to identify the simplest solution that reached the required classification accuracy threshold.
The selected processing technology was deployed to production as a microservice used by the CMS.

## Content-based recommendation engine

The aim of the project was to improve the CTR of recommended content across the publisher's portfolio of articles. The mechanism that was designed and built uses current analytics data on article page views and a language model that measures how similar pieces of content are.

## A tool for transcribing journalists' interviews

The aim of the project was to build a solution that turns recordings of interviews conducted by journalists into text with timestamps.
After analyzing the available technologies, we decided to use the API offered in Microsoft's Azure cloud. The solution is deployed in production as a microservice used by the CMS.

## Automating newsroom coverage of local elections

The aim of the project was to automate the coverage of local elections. With so many locations involved, covering them is a major logistical challenge. The work brought together data from Statistics Poland (GUS) and the National Electoral Commission (PKW).
Automatically published articles, based on templates prepared by the newsroom, informed readers at the local level about polling stations, candidate lists and election results.
The software is also used to cover other types of elections, making it possible to analyze and present the results in a local context.

## Text search for photos without descriptions

The aim of the project was to make the publisher's very large photo repository efficiently searchable. One constraint was that the photos have no text description at all. The solution builds embeddings for every photo in the repository and for the search phrases, and then efficiently finds the nearest neighbors in a very large set of vectors (each 512 float32 values long).
