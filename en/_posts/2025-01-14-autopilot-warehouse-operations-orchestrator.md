---
layout: post
title:  "AutoPilot — an orchestrator for warehouse operations"
date:   2025-01-14 09:25:00 +0100
categories: career
tags: career cv optimization milp
author: Maciej Michałek
ref: autopilot-orkiestrator-operacji-magazynowych
description: "Cascading MILP solvers planning the next 24 hours of outbound warehouse operations for a Fortune 500 FMCG group, taken from a failed release to production."
---
This project was delivered for a Fortune 500 FMCG group. The goal was to replace the work of "warehouse pilots" — people who decided by hand what had to be done, when and by whom — with a complete orchestrator that plans outbound operations over the next 24 hours.

I joined the project in unusual circumstances. The brief was to take over code from a specialist who was leaving the organization and get it ready for deployment and scaling. Even the initial review showed that the solution did not meet the expected functional requirements and the code did not meet internal software development standards. An earlier attempt at a production release had failed. My role and involvement were expanded: together with the client, we wrote a requirements specification that marked which functions had actually been implemented, followed by a remediation plan. It covered preparing test data and test scenarios, covering the code with tests, refactoring the monolith into modules and classes, and filling the functional gaps. The plan was approved, and while it was carried out I acted as technical lead on the backend and as data science advisor.

On the modeling side, AutoPilot is three connected solvers working in a cascade. The first minimizes the distance between the pick location and a group of staging lanes, assigning carrier moves to the lanes that can handle them with the lowest risk of delay. Its output is the input to the next stage, which first builds a plan for the moves that are already confirmed — resource assignments and timings — and then a plan for the remaining moves that takes the first solver's result into account. The whole thing is formulated as a MILP and solved with the commercial FICO Xpress solver.

The system makes a wide range of decisions. AutoPilot sets the start and end time of every task — picking, wrapping, transport and loading — for every order, taking its deadline into account. It prioritizes tasks: "live loads" carry a higher weight and an additional time constraint. It decides on stock replenishments: whether demand justifies a replenishment, when to carry it out and how long it will take. It chooses the pick location and the target staging lane to minimize travel distance, and when no lane is free it puts the order in a waiting lane and gives the exact moment to move it. It plans only as much work as the available resources allow, and it knows which machine types can handle which tasks. It also handles exceptions: customers with dedicated lanes, a requirement to wrap pallets, or extra labeling that makes loading take longer.

Technologies: Python, FICO Xpress, MILP, Azure, GitHub, CI/CD.

The project was a success — the solution went into production in the first warehouse and was then adapted for a second one, equipped with automated guided vehicles that do the picking. The road to that result is worth noting, though: from a failed release and a real risk of cancellation, through sorting out the requirements and refactoring, to the client's decision to entrust us with further product workstreams.

What this project taught me is uncomfortable but useful: when you take over someone else's code, the most expensive mistake is to assume it works the way the documentation says it does. A week spent writing down what had actually been implemented saved a quarter.
