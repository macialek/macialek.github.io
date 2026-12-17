---
layout: post
title:  "Asystent treści produktowych w Microsoft Copilot — od audytora do coacha"
date:   2026-11-10 10:00:00 +0100
categories: kariera
tags: kariera cv genai copilot-studio ecommerce
author: Maciej Michałek
ref: asystent-tresci-produktowych-w-copilot
---
Projekt dla globalnego koncernu spożywczego, w obszarze jednej z jego marek. Zespół marketingowy przygotował standardy i wytyczne dotyczące treści na kartach produktów w sklepach internetowych — tytułów, opisów, list składników, zdjęć, modułów rozszerzonych. Pytanie brzmiało: jak sprawić, żeby te wytyczne były faktycznie stosowane przez rynki lokalne i agencje, a nie leżały w prezentacji.

Projekt przeszedł przez dwie wersje i ta zmiana jest dla mnie najciekawszą częścią historii. Pierwsza koncepcja była narzędziem audytowym: aplikacja oceniająca istniejące karty produktów pod kątem zgodności z wytycznymi, z dziesięcioma kontrolami na start, dla rynku indyjskiego i trzech sklepów internetowych, z architekturą przygotowaną na kolejne rynki azjatyckie i języki. Odeszliśmy od podejścia opartego na zrzutach ekranu wklejanych do czatu, bo nie dawało powtarzalnych wyników.

Klient poprosił jednak o coś prostszego — asystenta dostępnego tam, gdzie ludzie już pracują. Przeprojektowałem rozwiązanie jako agenta w Copilot Studio, publikowanego w Microsoft 365 Copilot i Teams w środowisku klienta, bez własnego backendu w Azure. Użytkownik wkleja pojedynczy element — tytuł, opis, zdjęcie produktu, zrzut karty — i w tej samej rozmowie dostaje werdykt, informację, co już działa, kilka najważniejszych poprawek z regułą stojącą za każdą z nich oraz poprawioną wersję. Agent jest coachem, nie audytorem: nie ma ważonego wyniku punktowego ani przetwarzania wsadowego.

Kluczowa decyzja dotyczyła wiedzy. Wytyczne przetworzyłem na dwadzieścia małych, samodzielnych plików reguł w Markdown — jeden na każdy element karty lub temat przekrojowy — oraz cztery karty specyfiki sklepów. Przy ocenie do promptu ładowane są dokładnie te reguły, które dotyczą ocenianego elementu, a ogólna wiedza modelu jest wyłączona. Tam, gdzie reguła jest mierzalna — długość tytułu, wymiary zdjęcia — sprawdza ją kod, a nie model. Pobieranie karty produktu po adresie URL zaplanowałem jako drugie wydanie, przez konektor do usługi scrapingowej, bo sklepy blokują ruch z adresów chmurowych; alternatywę w postaci własnego serwera MCP odrzuciłem świadomie, bo kłóciła się z wymaganiem klienta, żeby wszystko zostało w Copilot Studio.

Przygotowałem też model kosztów wdrożenia na kolejne rynki w osobodniach: pilotaż w Indiach jako punkt odniesienia, jednorazowy pakiet przygotowania programu wielorynkowego (pipeline wdrożeniowy per rynek, magazyn reguł świadomy rynku, izolacja wiedzy, regresja wielorynkowa) oraz parametryzowane współczynniki ponownego użycia i modyfikacji dla każdego kolejnego kraju, z mnożnikiem dla języków w alfabetach niełacińskich. Model jawnie oddziela osobodni od czasu kalendarzowego, bo głównym ogranicznikiem harmonogramu są rundy zatwierdzania reguł i etykietowania zbioru testowego po stronie klienta, a nie praca zespołu.

Technologie: Microsoft Copilot Studio, Microsoft 365 Copilot, Teams, Power Platform, Apify.

Rozwiązanie jest na etapie propozycji pilotażu. Najważniejsza lekcja: klient, który prosi o „coś prostszego”, zwykle nie prosi o mniej możliwości, tylko o mniej skomplikowania. Agent w narzędziu, które użytkownik ma już zaadaptowane, wygrywa z lepszą aplikacją, której się trzeba nauczyć.
