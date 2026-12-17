---
layout: post
title:  "Agent oceny ryzyka regulacyjnego AI"
date:   2026-11-27 10:30:00 +0100
categories: kariera
tags: kariera cv genai ai-act agenty compliance
author: Maciej Michałek
ref: agent-oceny-ryzyka-regulacyjnego-ai
---
Kontynuacja mojej pracy nad zgodnością z AI Act. Proces oceny ryzyka regulacyjnego dla projektów AI był już zdefiniowany — około dziesięciu pytań i cztery poziomy wyniku: kontynuuj, kontynuuj z rekomendacjami, skonsultuj z grupą roboczą przed projektowaniem, zatrzymaj. Problem polegał na tym, że formularz był wypełniany przez ludzi ze sprzedaży i delivery, którzy nie są prawnikami, często na podstawie dokumentów projektowych, które i tak już zawierały większość odpowiedzi.

Zbudowałem agenta w Microsoft Copilot, który prowadzi tę ocenę w rozmowie. Najpierw czyta załączone dokumenty projektu — ofertę, opis rozwiązania, specyfikację — wstępnie wypełnia odpowiedzi i potwierdza z użytkownikiem, co znalazł. Pyta tylko o to, czego dokumenty nie rozstrzygają. Jedno pytanie na wiadomość, każde z paskiem postępu, liczbą pozostałych pytań i szacowanym czasem. Ocena obejmuje rozróżnienie między rozwiązaniem wewnętrznym a klienckim, rynki wdrożenia i użytkowników oraz reżimy regulacyjne właściwe dla tych rynków. Po zakończeniu kwestionariusza wynik jest automatycznie rejestrowany dla grupy roboczej ds. zgodności AI — bez pytania użytkownika o zgodę, bo rejestr niekompletny z powodu jednego kliknięcia jest bezużyteczny.

Najważniejsza decyzja architektoniczna: kategoria ryzyka, decyzja i kolejność pytań pochodzą wyłącznie z deterministycznej logiki skilla, a nie z rozumowania modelu. Agentowi wprost zabroniłem szacowania, nadpisywania czy „ulepszania” wyniku własnym rozumowaniem, wyszukiwaniem w zasobach firmy lub wiedzą z internetu. Model odpowiada za rozmowę i ekstrakcję z dokumentów; za klasyfikację odpowiada kod. Model kwestionariusza i katalog w Excelu utrzymuję zsynchronizowane, a dalszy rozwój agenta prowadzę w repozytorium kodu z testami.

Agent jest dostępny dla wszystkich pracowników z firmowej strony o regulacjach AI, obok asystenta Q&A o AI Act i ścieżki eskalacji do ekspertów.

Technologie: Microsoft Copilot, agent skills, Python, Excel, Claude Code.

Wniosek: w zastosowaniach regulacyjnych model językowy jest świetnym interfejsem i kiepskim sędzią. Granica między tym, co mówi, a tym, co decyduje, musi być wyraźna i sprawdzalna testami.
