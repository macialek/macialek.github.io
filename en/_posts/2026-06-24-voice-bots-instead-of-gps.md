---
layout: post
title:  "Voice bots instead of GPS — tracking trucks without trackers"
date:   2026-06-24 10:10:00 +0200
categories: career
tags: career cv genai voice-ai logistics
author: Maciej Michałek
ref: voiceboty-zamiast-gps
description: "A voice agent phones truck drivers for position and ETA, giving a food group delivery visibility without installing GPS in a rented fleet."
---
The client — a large food group operating in the Philippines — moves its goods only through contracted third-party carriers, whose digital maturity varies widely. Much of the fleet is rented and has no usable GPS transmitters installed. As a result, there is no single source of truth on delivery progress: statuses are updated by hand, departure and arrival times are inaccurate, and delays are spotted only after the fact. Planners spend a large part of their day phoning carriers for status updates — work that does not scale at all.

The standard answer to this problem is: install GPS. It is expensive, it needs the consent of the owners of the rented fleet, and it will not cover the carriers who join the network tomorrow. So I asked the question differently: if the driver has a phone anyway, and calling by hand works — it just does not scale — what happens if we scale the calling itself?

I designed a solution in which a voice agent automatically calls drivers on the road and collects an update on their position and estimated time of arrival. Calls are triggered on a schedule set by a configurable rule, and also whenever tracking data is stale or missing. The agent can hold the conversation in English or in Filipino — which in this context is not an option but a precondition for the driver to pick up at all and give a meaningful answer. The data it collects — remaining distance and estimated time — goes into the system automatically, with no dispatcher involved. The route-planning layer uses a mapping service with time-aware routing that accounts for the specifics of trucks, so the driver's estimate can be compared with a realistic one and the risk of delay detected.

The key advantage of this approach is organizational, not technical. A third-party carrier's driver has to meet only two requirements: have a charged phone with signal, and answer the call. There is no need to negotiate installing hardware in someone else's vehicles or to roll out an app at companies you have no control over. The same solution works for the client's own fleet and for outside fleets alike.

The scope covered an admin panel for managing drivers, distribution centers, vehicles and routes, a map view of routes and vehicles, a business rules engine that can also be configured in natural language, delay risk detection, and a configurable trigger for scheduled calls. I deliberately left out integration with ERP and GPS systems, corporate authentication and license plate recognition from cameras — these are extensions that make sense only once the core mechanism has been shown to work.

Technologies: Python, ElevenLabs (conversational agent), Twilio, HERE Maps (time-aware routing for trucks), Azure, PostgreSQL, Azure Static Web Apps.

I built a working demo and presented it to the client, then prepared a work breakdown structure and a four-week plan for deploying a proof of concept (PoC) — from a workshop on AI policy and environment setup, through integrations and call-triggering logic, to tuning the voice agent and acceptance testing. The client confirmed that the solution directly addresses the problem of manually calling a large number of drivers, especially in the third-party fleet.

What I find most interesting about this project: the cheapest fix for the visibility problem was not adding sensors but noticing that the sensor is already there — it sits in the driver's pocket and speaks Filipino. The phone call stopped being a bottleneck the moment its marginal cost dropped to a negligible level.
