# Wizja

Nazwa: **Limena**, od łacińskiego *limen*, czyli próg.

## W jednym zdaniu

Limena zamienia rozmowy z pracownikami w sprawdzoną i zatwierdzoną procedurę: po polsku, na własnym serwerze, z czystym plikiem `.bpmn`.

## Dla kogo

Pierwsza wersja jest dla specjalisty jakości lub właściciela procesu w polskiej firmie liczącej 20–250 osób. Zna swoją pracę, nie zna BPMN i nie ma działu procesowego.

## Trzy wyróżniki

1. **Mapa rozbieżności.** Kilka osób opowiada o tym samym procesie. Aplikacja składa jeden szkic i pokazuje, gdzie ich wersje się różnią, z cytatami z obu stron. Właściciel procesu rozstrzyga.
2. **Strażnik metody.** Reguły z `docs/METODA.md` wykrywają błąd, tłumaczą go zwykłym językiem i proponują poprawkę. Propozycje AI przechodzą przez te same reguły.
3. **Zatwierdzona procedura zamiast diagramu w szufladzie.** Proces ma właściciela, akceptację i termin przeglądu. Pracownik widzi swoje kroki, a nie cały schemat.

## Zasady

- Plik `.bpmn` jest źródłem prawdy i otwiera się w innych narzędziach. Dane można w każdej chwili zabrać.
- AI proponuje, człowiek zatwierdza. Bez AI aplikacja działa w całości poza szkicowaniem z opisu i wywiadami.
- Dane zostają u użytkownika: najpierw w przeglądarce, później na jego serwerze. Zanim coś trafi do dostawcy AI, widać dokładnie co.
- Tyle szczegółów, ile potrzebuje odbiorca. Ten sam proces ma widok dla analityka i widok dla pracownika.
- Twierdzenie „działa lepiej” zawsze ma pomiar, który każdy może powtórzyć.

## Czego nie robimy w wersji 1.0

- silnika wykonywania procesów: eksportujemy do Camundy, Operatona i Flowable,
- edytora tabel decyzyjnych DMN,
- analizy logów z systemów (process mining),
- wspólnej edycji w czasie rzeczywistym,
- aplikacji mobilnej do rysowania; na telefonie wygodnie się czyta i zatwierdza.
