---
layout: post
title:  "Optimizing merchandiser allocation nationwide"
date:   2025-02-11 10:15:00 +0100
categories: career
tags: career cv optimization milp
author: Maciej Michałek
ref: optymalizacja-alokacji-merchandiserow-w-skali-kraju
description: "Three sequential optimization models allocating merchandisers to stores for a global food group in the Philippines, with an estimated 30% cut in FTE needs."
---
The client — the Philippine branch of a global food group — runs a field team of merchandisers who visit retail outlets to check stock and restock shelves. The team's annual cost had reached a billion pesos and was growing as new outlets opened, with an announced minimum wage increase in the background. Merchandisers were assigned to stores without any set process, based on the experience of local managers.

The problem looks like classic routing, but it is not. You have to decide at the same time how often and for how long each outlet should be visited, who should visit it and in what order — under constraints that do not come from geography. Visit frequency depends on sales volume, visit length on the number of product variants, and some constraints are purely commercial: there are groups of customers that must not be served on the same route. On top of that, the sales regions defined by the client do not match administrative boundaries, so ready-made divisions could not be used.

We built the solution as three sequential optimization models: assigning visit schedules to stores, optimizing daily routes and, finally, optimizing the weekly schedule. This split was a deliberate decision — it gave high-quality solutions at a radically lower computational cost than trying to formulate the whole thing as a single problem. We built the distance and travel time matrices on the real road network from OpenStreetMap, computing shortest paths between all pairs of locations; we added a buffer around the analysis areas so as not to cut off roads and lose connections at region boundaries. The model accounts for an eight-hour working day, distinguishes stationary merchandisers from roving ones and distributes unused route time across the stores visited.

Technologies: Azure, Databricks, Python, SQL, FICO Xpress, OR-Tools, OpenStreetMap (osmnx), Snowflake, Power BI.

Results: a reduction in FTE requirements of 20% to 44%, depending on the characteristics of the region, with the overall reduction estimated at 30%. At the same time, the model identified new opportunities to extend coverage — outlets that had not been served so far but fit into existing routes.

Optimization at this scale is rarely won with a better solver. It is won by cutting the problem up well and getting the distance matrix right — because a route based on straight-line distance looks great in a report and falls apart in the first week of field work.
