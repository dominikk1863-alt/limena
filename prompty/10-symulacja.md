# Etap 10. Symulacja: stan obecny i docelowy

**Cel.** Porównuję dwa warianty procesu w złotówkach i dniach, na jednej stronie, którą mogę pokazać zarządowi.

**Zanim zaczniesz.** Sprawdź, czy da się wykorzystać silnik `@lila-modeler/engine` (Apache-2.0) zamiast pisać własny. Napisz krótką notatkę z decyzją: zakres, jakość testów, ryzyko zależności, koszt własnej wersji. Poczekaj na mój wybór.

**Zakres**

- czas i koszt kroku, szansa każdej ścieżki, liczba spraw w miesiącu, stawka i dostępność roli,
- wynik: koszt miesięczny, czas przejścia (mediana i wartość, której nie przekracza 90% spraw), najdłuższa kolejka,
- porównanie dwóch wariantów z różnicą i zakresem niepewności,
- raport na jedną stronę: co zmieniamy, ile to daje, na jakich założeniach.

**Wymagania**

- Założenia są zawsze widoczne obok wyniku. Bez danych wejściowych nie ma wyniku, nie podstawiaj wartości domyślnych po cichu.
- To samo ziarno losowe daje ten sam wynik.

**Gotowe, gdy**

- 5 prostych przypadków policzonych ręcznie w `testy/symulacja/` zgadza się z wynikiem; pokaż rachunki,
- raport rozumie osoba, która nie widziała modelu.
