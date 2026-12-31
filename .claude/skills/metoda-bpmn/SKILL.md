---
name: metoda-bpmn
description: Zasady modelowania BPMN 2.0 obowiązujące w projekcie Limena. Użyj przy tworzeniu lub ocenie diagramów, pisaniu reguł strażnika, szablonów procesów, komunikatów o błędach i danych testowych.
---

# Metoda BPMN w projekcie

Pełna lista 36 reguł z poziomami i uzasadnieniem: `docs/METODA.md`. Przeczytaj ją przed pracą nad diagramem lub regułą.

## Skrót

- Proces płynie w jednym basenie, od początku do końca, po ciągłej strzałce, bez luk. Tory tylko dzielą basen.
- Między basenami krążą wyłącznie komunikaty.
- Bramka nie wykonuje pracy. Dane do decyzji powstają w zadaniu przed nią.
- XOR: jedna ścieżka. AND: wszystkie, potem synchronizacja. OR: jedna lub więcej. Bramka łącząca jest tego samego rodzaju co rozdzielająca; po XOR można jej nie rysować.
- Czekanie na kogoś z zewnątrz ma limit czasu.
- Najwyżej 30 elementów na diagramie, reszta do podprocesów.

## Nazwy po polsku

| Element | Wzór | Dobrze | Źle |
| --- | --- | --- | --- |
| Zdarzenie początkowe | co się stało | Faktura otrzymana | Odebranie faktury, Start |
| Zdarzenie końcowe | jaki jest rezultat | Faktura opłacona | Koniec |
| Zadanie | nazwa pracy z dopełnieniem | Sprawdzenie faktury | Faktura sprawdzona |
| Bramka XOR, OR | pytanie | Kwota powyżej 5000 zł? | Decyzja |
| Ścieżka po bramce | odpowiedź | Tak | (pusto) |
| Tor | rola lub dział | Księgowość | Jan Kowalski |

## Terminy

Interfejs używa terminów: basen, tor, bramka wykluczająca / równoległa / alternatywna, zdarzenie początkowe / pośrednie / końcowe / krawędziowe, zadanie użytkownika / manualne / usługa / wysłanie / odbiór / reguła biznesowa / skrypt, podproces osadzony, wywołanie aktywności, podproces zdarzeniowy, przepływ sekwencji, przepływ komunikatu, asocjacja, magazyn danych, adnotacja, grupa.

## Dobry diagram do testów

Przykłady poprawne: `testy/wzorce/`. Przykłady błędów, po jednym na plik: `testy/antyprzyklady/`.
