---
layout: post
title:  "Inteligentna analiza umów zakupowych — projekt PoC"
date:   2026-10-20 09:30:00 +0200
categories: kariera
tags: kariera cv genai document-intelligence architektura
author: Maciej Michałek
ref: analiza-umow-zakupowych
---
Klient — międzynarodowa grupa z sektora usług gastronomicznych, dla której wcześniej budowaliśmy prototyp dopasowywania SKU — zgłosił kolejny problem z obszaru zakupów. Warunki handlowe zapisane w umowach z dostawcami — rabaty, progi wolumenowe, ceny — żyją w plikach PDF, a faktury w systemach transakcyjnych. Nikt systematycznie nie sprawdza, czy jedno zgadza się z drugim. W efekcie firma traci pieniądze w sposób, którego nie widać w żadnym raporcie: nieodebrane rabaty, odchylenia cenowe od warunków umownych, wydatki nieobjęte żadną umową.

Zaprojektowałem PoC, którego celem nie było „czytanie umów przez AI” samo w sobie, tylko wykazanie mierzalnej wartości zakupowej. To przesunięcie ma znaczenie: model wyciągający klauzule z dokumentu jest tani, a klient płaci dopiero za odpowiedź na pytanie, ile pieniędzy zostało na stole i u którego dostawcy.

Architektura jest w całości natywna dla Azure. Ekstrakcja warunków umownych z dokumentów opiera się na usłudze rozumienia treści dokumentów i modelach językowych, wyniki trafiają do warstwy danych, gdzie są zestawiane z rekordami faktur, a całość działa na Azure Container Apps z monitoringiem. Rynkiem pilotażowym jest Francja, ale rozwiązanie od początku zaprojektowałem jako wielojęzyczne i konfigurowalne per rynek, żeby kolejne kraje oznaczały konfigurację, a nie nowy projekt.

Najważniejszą częścią mojej pracy było zdefiniowanie kryteriów sukcesu, zanim powstanie choćby linijka kodu: identyfikacja i walidacja mierzalnej wartości zakupowej, dokładność ekstrakcji krytycznych warunków umownych na poziomie około 90%, pełna ścieżka audytu od każdego ustalenia do konkretnej klauzuli umowy i konkretnego rekordu faktury oraz udokumentowana ścieżka skalowania poza dostawców objętych pilotażem. Plan obejmuje 1–2 tygodnie discovery, 4–6 tygodni budowy i 1–2 tygodnie walidacji z prezentacją wyników.

Technologie: Azure Content Understanding, Azure OpenAI / Microsoft Foundry, Azure Data Lake Storage, PostgreSQL, Azure Container Apps, Application Insights.

Projekt jest na etapie uzgadniania finansowania i dostępu do próbki danych. Już na tym etapie nauczył mnie jednej rzeczy: w AI dla zakupów audytowalność nie jest wymaganiem niefunkcjonalnym. Ustalenie, którego nie da się pokazać dostawcy palcem na klauzuli umowy, nie odzyska ani złotówki.
