# Kryteria odbioru w postaci diagramów

- `wzorce/`: 5 poprawnych diagramów. Strażnik metody nie może zgłosić na nich niczego.
- `antyprzyklady/`: 20 diagramów, każdy z jednym typowym błędem. Numer pliku odpowiada regule: A07 ma zgłosić R07.
- `oczekiwane.json`: oczekiwany wynik w postaci, którą czyta test.

Antyprzykład może zgłosić też inne reguły, jeśli to ma sens. Na przykład A19 zgłasza R19, a przy okazji R01, bo do podprocesu nic nie dochodzi.

Diagramy powstały na potrzeby tego projektu. Otwierają się w bpmn-js 18.33.1 bez ostrzeżeń. Nie poprawiaj ich, żeby test przeszedł.
