---
layout: post
title:  "An agentic AI platform for the enterprise"
date:   2026-08-28 09:50:00 +0200
categories: career
tags: career cv genai agents architecture
author: Maciej Michałek
ref: agentowa-platforma-ai-dla-przedsiebiorstwa
description: "An enterprise platform for building AI agents, with shared authentication, model routing, per-team cost tracking and observability on Azure."
---
The organizations I have worked with have all gone through the same cycle in recent years. First, one RAG-based chatbot. Then a second. Then ten — each with its own authentication, its own model provider and its own idea of logging. The cost of maintaining them started to grow faster than the value they delivered.

What was needed was a foundation that would let teams build agents without repeating the same work: shared authentication, shared routing to models, shared observability, and clear lines of responsibility between the agent, the tool and the data.

I designed a platform based on the backend-for-frontend pattern. The SPA never stores tokens, the session lives on the backend, and access to models goes through a single proxy with limits and cost accounting per team. Agents are built in LangGraph and exposed through standardized protocols, so one agent can serve as a tool for another without anyone writing an integration from scratch. The whole thing runs on Azure Container Apps, with the infrastructure defined declaratively and full execution traces collected in Langfuse.

Technologies: Python, LangGraph, FastAPI, Azure Container Apps, Entra ID, LiteLLM, Langfuse, Docker, Terraform.

A new agent starts with authentication, observability and security policies already in place, instead of building them from scratch. Inference cost became measurable and assigned to a specific team, rather than to one shared invoice at the end of the month.

The most expensive part of an agent platform is not the model. It is the boundaries: who has access to which data, who bears the cost and who is responsible for the content of the answers. If the architecture does not settle this, the orchestrator will only spread the problem across more of the system.
