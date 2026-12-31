# Etap 2. Edytor i biblioteka procesów

**Cel.** Rysuję, zapisuję i otwieram proces bez zakładania konta, a plik `.bpmn` działa w innych narzędziach.

**Zakres**

- edytor na bpmn-js w `apps/web`; paleta „Podstawowa” (elementy z rozdziału 7 książki: zadania, bramki XOR/AND/OR, zdarzenia początkowe i końcowe, podprocesy, baseny i tory, adnotacje, dane) i „Pełna”,
- cały edytor po polsku i angielsku, razem z podpowiedziami i menu bpmn-js,
- biblioteka procesów w przeglądarce (IndexedDB): lista, wyszukiwanie, foldery, duplikowanie, kosz,
- automatyczny zapis i historia wersji z możliwością powrotu,
- import `.bpmn` (także przeciągnięciem) i eksport `.bpmn`, SVG, PNG,
- „Pokaż przebieg”: animacja żetonu z bpmn-js-token-simulation,
- skróty klawiszowe i obsługa samą klawiaturą.

**Wymagania**

- Plik czytamy i zapisujemy przez bpmn-moddle. Rozszerzenia innych narzędzi zostają w pliku nietknięte.
- Znak wodny bpmn.io jest zawsze widoczny i niczym niezasłonięty.
- Utrata pracy to najgorszy błąd tego etapu. Zamknięcie karty w trakcie rysowania nie może nic zgubić.

**Sprawdzone 30.12.2026**

- Gotowe tłumaczenie `bpmn-js-i18n` 2.4.0 (MIT) to tylko punkt wyjścia. Po polsku brakuje w nim 26 ze 150 napisów, a słowa są inne niż nasze: pula, pas i brama zamiast basen, tor i bramka.
- Animacja żetonu (`bpmn-js-token-simulation`) i panel reguł (`bpmn-js-bpmnlint`) mają własne angielskie napisy, których ten plik nie obejmuje. Przechodzą przez tę samą funkcję `translate`.
- Zrób jeden własny słownik według skilla `metoda-bpmn` i test, który zgłasza każdy napis bez polskiego odpowiednika.

**Punkt odniesienia dla testów zgodności.** Pliki z katalogu `Reference` repozytorium `bpmn-miwg/bpmn-miwg-test-suite` (licencja CC BY 3.0, podaj autorów w `NOTICE`). Sama biblioteka bpmn-moddle 10.4.0 przenosi bez utraty elementów 19 z 22 plików. Wyjątki to C.1.0 i C.1.1 (znaczniki HTML w opisie) oraz C.8.1 (treść innego producenta).

**Poza zakresem:** sprawdzanie reguł, AI, serwer.

**Gotowe, gdy**

- test zgodności obejmuje wszystkie 22 pliki, co najmniej 19 przechodzi, a każdy wyjątek ma opis przyczyny,
- wszystkie 25 plików z `testy/` otwiera się w edytorze,
- test w przeglądarce: tworzę proces, zamykam kartę w trakcie pracy, otwieram ponownie i mam ostatni stan,
- w polskim interfejsie nie ma ani jednego angielskiego napisu; pokaż zrzuty palety, menu elementu i listy procesów,
- konsola przeglądarki jest pusta.
