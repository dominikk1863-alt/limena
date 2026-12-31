# Limena: aplikacja do zarządzania procesami BPMN 2.0

Kontekst: `docs/WIZJA.md`, `docs/DECYZJE.md`, `docs/PLAN.md`, `docs/SPEC.md` (powstaje w etapie 0). Reguły modelowania: `docs/METODA.md`.

## Rozmowa ze mną

- Po polsku. Pojęcie techniczne wyjaśnij jednym zdaniem przy pierwszym użyciu.
- Gdy brakuje decyzji, zapytaj i podaj rekomendację. Nie wybieraj po cichu.
- „Działa” pokaż: polecenie i jego wynik albo zrzut ekranu.

## Polecenia

- Wszystko naraz poza przeglądarką: `pnpm check` (formatowanie, ESLint, typy, testy, budowanie strony)
- Same typy: `pnpm typecheck`; same testy: `pnpm test`; poprawa formatowania: `pnpm format`
- Reguły metody: `pnpm test:metoda`. Do etapu 3 sprawdza diagramy i listę reguł, a nie same reguły.
- Testy w przeglądarkach: `pnpm e2e`. Za pierwszym razem wcześniej `pnpm exec playwright install chromium firefox webkit`.
- Podgląd na żywo: `pnpm dev`, adres http://localhost:5173/limena/

## Decyzje, których nie widać w kodzie

- Kod, nazwy i commity po angielsku. Interfejs po polsku i angielsku. Dokumenty w `docs/` po polsku.
- Plik `.bpmn` jest źródłem prawdy. Czytamy i zapisujemy go przez bpmn-moddle, nigdy przez sklejanie tekstu. Rozszerzenia innych narzędzi zostają nietknięte.
- AI nie zapisuje zmian samodzielnie. Tworzy propozycję, która przechodzi przez strażnika metody, a potem przez człowieka.
- Znak wodny bpmn.io musi być widoczny i niezasłonięty. To warunek licencji bpmn-js.
- `testy/wzorce`, `testy/antyprzyklady` i `testy/oczekiwane.json` to kryteria odbioru. Nie zmieniaj ich, żeby test przeszedł.
- Książki i jej fragmentów nie dodajemy do repozytorium. Prywatne materiały leżą w `prywatne/`, które git pomija.
- Kluczy, haseł i danych prawdziwych firm nie ma w kodzie, testach ani zrzutach.

## Czego nie budujemy w 1.0

Silnika wykonywania procesów, edytora DMN, process miningu, wspólnej edycji na żywo.

## Praca

- Jeden etap to jedna gałąź i jeden pull request, a duży etap dzielimy na kilka. Scala właściciel projektu.
- Etap uruchamiam poleceniem `/etap <numer>`.
- Zanim użyjesz biblioteki, sprawdź ją w Context7, a jej wersję w npm. Sekcje „Sprawdzone” w `prompty/` mają datę. Jeśli dokumentacja mówi już co innego, powiedz mi o tym.
