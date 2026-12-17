---
layout: post
title:  "Marketing Mix Modelling dla firmy, która nie ma jeszcze historii danych"
date:   2026-11-25 09:15:00 +0100
categories: kariera
tags: kariera cv mmm machine-learning marketing
author: Maciej Michałek
ref: mmm-bez-historii-danych
---
Klient — globalna firma z branży usług kadrowych i rekrutacyjnych — buduje od podstaw platformę danych marketingowych na Google Cloud, łączącą dziesiątki źródeł z wielu rynków. Sponsor po stronie klienta postawił jasne wymaganie: uczenie maszynowe ma być obecne od pierwszego dnia, a konkretnie Marketing Mix Modelling. Jednocześnie firma praktycznie nie ma historii danych marketingowych — ich zbieranie dopiero zaczyna się wraz z platformą.

Na tym polega cały problem. Wiarygodny model MMM potrzebuje około trzech lat tygodniowych danych dobrej jakości. Obietnica „MMM od pierwszego dnia” bez historii to albo model, który niczego nie mierzy, albo obietnica bez pokrycia. Wcześniejsza definicja MVP zakładała historię, której nie było — i tę definicję zakwestionowałem.

Zaprojektowałem dodatek MMM podzielony na fazy wyznaczane gotowością danych, a nie datą w kalendarzu. Faza pierwsza, „Mierz i przygotuj”, startuje razem z platformą i nie wymaga historii: dashboardy efektywności kanałów, monitoring cen mediów, zestawienie wydatków z wynikami, prognoza aplikacji i zatrudnień, która daje kierunek, a nie dowód przyczynowy, oraz asystent Q&A na tych samych, zarządzanych liczbach co dashboardy. Najważniejszym elementem tej fazy jest karta gotowości danych per rynek — dzięki niej jakość danych staje się zarządzanym celem każdego rynku, a nie ogólnym narzekaniem. Faza druga, pierwszy model MMM, startuje dopiero, gdy karta gotowości jest zielona dla rynku pilotażowego: model bayesowski w Meridian, kalibracja testami lift i projekt eksperymentów geograficznych dla najmniej pewnych kanałów, pipeline w Vertex AI z walidacją, diagnostyką i weryfikacją data scientisty. Faza trzecia to planowanie wspierane przez AI — scenariusze i optymalizacja budżetu — uruchamiane dopiero, gdy wyniki modelu zostały użyte w co najmniej jednym cyklu budżetowym. W każdej fazie każda zmiana budżetu przechodzi przez akceptację specjalisty.

Wynikiem modelu nie są metryki medialne, tylko zatrudnienia i zysk brutto — połączenie marketingu z wynikiem finansowym, a nie z budowaniem audiencji. W materiałach dla sponsora wskazałem też pojedynczą decyzję o największym wpływie na harmonogram: wydłużenie okna zasilenia danymi historycznymi z planowanych 13 miesięcy w stronę trzech lat. Każdy odzyskany miesiąc historii przybliża pierwszy model o miesiąc.

Przygotowałem opis zakresu, architekturę i wycenę dodatku w strukturze istniejącej wyceny platformy, bez jej redefiniowania. Ponowne użycie warstwy danych platformy obniżyło nakład dodatku o mniej więcej jedną piątą w porównaniu z wariantem samodzielnym.

Technologie: Google Cloud, BigQuery, dbt, Looker, Meridian, Vertex AI, Gemini Enterprise.

Projekt jest na etapie propozycji. Lekcja, która z niego zostaje: kiedy sponsor chce czegoś, na co dane nie są gotowe, odpowiedzią nie jest ani „nie”, ani „tak”. Odpowiedzią jest pokazanie, co realnie można dać teraz, i ustawienie bramek, które same powiedzą, kiedy przyjdzie czas na resztę.
