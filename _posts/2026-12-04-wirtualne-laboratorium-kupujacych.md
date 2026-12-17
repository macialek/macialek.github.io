---
layout: post
title:  "Wirtualne laboratorium kupujących oparte na badaniach naukowych"
date:   2026-12-04 09:00:00 +0100
categories: kariera
tags: kariera cv genai badania-rynku produkt
author: Maciej Michałek
ref: wirtualne-laboratorium-kupujacych
---
Projekt własny, rozwijany jako oferta innowacyjna. Pytanie, od którego wyszedłem: czy modele językowe mogą wiarygodnie symulować reakcje konsumentów na treści produktowe i reklamy — na tyle, żeby szybko odsiać słabe pomysły, zanim firma wyda pieniądze na media lub badania z udziałem ludzi.

Literatura naukowa daje tu odpowiedź ostrożnie pozytywną, z wieloma zastrzeżeniami. Modele zapytane wprost o ocenę na skali dają wyniki zniekształcone i mało zróżnicowane, wykazują nadmierną racjonalność i wrażliwość na sposób sformułowania pytania. Jednocześnie istnieją metody, które te problemy ograniczają. Zbudowałem rozwiązanie na tych metodach, a nie na intuicji.

Moduł podstawowy to wirtualni kupujący zbudowani z segmentów konsumenckich klienta i prawdziwych recenzji, którzy porównują kartę produktu klienta z trzema do pięciu konkurentami i decydują: kupuję twój produkt, kupuję konkurencji albo odchodzę. Kluczowe elementy metodyczne: kupujący odpowiadają słowami, a dopiero te słowa są mapowane na skalę ocen przez podobieństwo semantyczne — według opublikowanych wyników daje to około 90% rzetelności test-retest obserwowanej u ludzi; zadanie jest rzeczywistym wyborem z opcją „nie kupuję nic” i losową kolejnością; znane systematyczne zniekształcenia modeli są mierzone i korygowane; całość jest kalibrowana na wcześniejszych badaniach i testach klienta.

Drugi moduł, badanie reklam, przenosi tę samą logikę do płatnych mediów: wirtualne audiencje widzą od dwóch do ośmiu projektów reklamy w realistycznym feedzie, obok reklam konkurencji, i decydują — kliknąć czy przewinąć dalej. Reklamy są oceniane według kryteriów sukcesu danej marki i jej historycznych wyników, a nie ogólnej estetyki.

Równie ważne jak to, co rozwiązanie robi, jest to, czego nie robi — i to zapisałem w materiałach wprost. Nie prognozuje dokładnego CTR, CPM ani ROAS, bo mechanika aukcji i dostarczania reklam leży poza jego zasięgiem. Nie zastępuje badań wizerunkowych przy dużych kampaniach. Pierwsza wersja nie obejmuje wideo. Zaproponowałem czterostopniową ścieżkę dowodzenia z progami ustalonymi z góry: test wsteczny na 5–10 historycznych zestawach reklam (przejście przy wskazaniu prawdziwego zwycięzcy w co najmniej 65% par, wobec 50% dla rzutu monetą), porównanie z obecnym procesem wyboru przez zespół lub agencję, ślepy test A/B na żywo z zablokowanymi wcześniej predykcjami oraz odczyt biznesowy przez konwersję, sprzedaż i modele marketing mix.

Przygotowałem przegląd literatury, specyfikację rozwiązania oraz materiały dla zarządów, w których wyniki badań naukowych są wyraźnie oddzielone od założeń ilustracyjnych.

Technologie: Python, modele językowe, embeddingi, modele wyboru dyskretnego, metody kalibracji.

Wniosek: w produktach opartych na symulacji ludzi z pomocą AI uczciwe granice są argumentem sprzedażowym, a nie osłabieniem oferty. Zespoły badawcze klienta znają ograniczenia tych metod lepiej niż ktokolwiek — i ufają tylko temu, kto mówi o nich pierwszy.
