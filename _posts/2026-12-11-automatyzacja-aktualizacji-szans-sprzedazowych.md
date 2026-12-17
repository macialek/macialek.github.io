---
layout: post
title:  "Agentowa automatyzacja aktualizacji szans sprzedażowych"
date:   2026-12-11 09:45:00 +0100
categories: kariera
tags: kariera cv genai copilot-studio automatyzacja
author: Maciej Michałek
ref: automatyzacja-aktualizacji-szans-sprzedazowych
---
Projekt wewnętrzny dla zespołu doradczego. Informacje o postępie szans sprzedażowych rozchodziły się po czatach, notatkach ze spotkań i mailach, a system śledzący je w Jira był aktualizowany ręcznie, z opóźnieniem i nierówno. Każdy wiedział coś, nikt nie miał pełnego obrazu.

Zbudowałem przepływ w Copilot Studio, w którym członkowie zespołu zgłaszają propozycje aktualizacji — w języku naturalnym, w trakcie normalnej pracy — a te trafiają do Dataverse jako kolejka do przetworzenia. Cyklicznie uruchamiany przepływ pobiera nieprzetworzone wpisy, deduplikuje i konsoliduje propozycje dotyczące tej samej szansy, a dopiero potem publikuje jedną spójną aktualizację w Jira. Status każdego wpisu źródłowego jest aktualizowany — przetworzony, do przeglądu, błąd — więc żadna propozycja nie ginie bez śladu. Po publikacji przepływ wysyła powiadomienie jako Adaptive Card na dedykowanym kanale Teams, z oznaczeniem osób, które powinny wiedzieć o zmianie, oraz autorów wpisów, które doprowadziły do aktualizacji.

Kilka decyzji, które wyszły dopiero w testach. Gdy wskazany użytkownik nie może być przypisany do zgłoszenia w Jira, informacja trafia do komentarza zamiast kończyć przebieg błędem. Gdy przepływ uruchamiany jest przez harmonogram, a nie przez człowieka, właściciel wpisu nie propaguje się automatycznie — trzeba go przekazać jawnie.

Technologie: Microsoft Copilot Studio, Power Automate, Dataverse, Jira, MCP, Microsoft Teams, Adaptive Cards.

Wniosek: w automatyzacji procesów wewnętrznych najwięcej pracy nie idzie w AI, tylko w przypadki brzegowe tożsamości — kto jest autorem, kogo powiadomić, w czyim imieniu działa przepływ. Model konsolidujący propozycje działał dobrze od pierwszego dnia; uprawnienia dopracowywałem przez dwa tygodnie.
