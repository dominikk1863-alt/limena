# Etap 6. Wywiady i mapa rozbieżności

**Cel.** Kilka krótkich rozmów z różnymi osobami daje jeden szkic i listę miejsc, w których ich wersje się różnią. To główny wyróżnik produktu.

**Dlaczego.** Jedna osoba zna swój kawałek procesu. Różnice między relacjami pokazują, gdzie praca ginie, gdzie obowiązuje nieaktualna zasada i gdzie jest szybka poprawa.

**Zakres**

- „Badanie procesu”: właściciel wybiera proces i role, które chce wysłuchać,
- wywiad prowadzony przez AI na tym samym urządzeniu albo wklejone notatki lub transkrypcja z rozmowy; zdalne linki dojdą w etapie 7,
- przebieg wywiadu: najpierw zwykły przypadek od początku do końca, potem wyjątki, na końcu „co by tu usprawnić”; jedno pytanie naraz, bez podpowiadania odpowiedzi,
- pytania pokrywają: kto, co, kiedy, gdzie, dlaczego, jak,
- rozmówca czyta i poprawia podsumowanie, zanim zobaczy je ktokolwiek inny,
- wspólny szkic: każdy krok ma odnośnik do wypowiedzi, z której pochodzi,
- mapa rozbieżności: typ (kolejność, wykonawca, warunek, pominięty krok, czas, system), cytat z każdej strony, możliwy skutek,
- właściciel rozstrzyga: wersja pierwsza, wersja druga, oba warianty, do wyjaśnienia; decyzja trafia do historii procesu,
- osobna lista pomysłów na usprawnienia.

**Wymagania**

- Domyślnie widać rolę, a nie nazwisko. Rozmówca wie, co zostanie pokazane i komu. Wywiad można usunąć razem ze wszystkimi cytatami.
- Rozbieżność bez cytatu z obu stron nie istnieje. Lepiej pominąć niż wymyślić.
- Narzędzie nie ocenia ludzi. Żadnych rankingów i sformułowań typu „pracownik się myli”.

**Dane testowe** (`testy/wywiady/`): 3 procesy, po 3 relacje, z listą podłożonych rozbieżności (razem co najmniej 12) i kilkoma różnicami pozornymi, czyli tym samym opisanym innymi słowami. Przygotuj je i pokaż mi przed użyciem.

**Gotowe, gdy**

- co najmniej 90% podłożonych rozbieżności jest znalezionych, a różnice pozorne nie są zgłaszane,
- każda rozbieżność ma cytaty, które dosłownie występują w relacjach; sprawdza to kod, a nie AI,
- z trzech relacji powstaje szkic bez błędów strażnika,
- cała droga działa na jednym prawdziwym procesie z mojej listy; sprawdzam to osobiście.

Po tym etapie przygotuj wydanie **0.5**.
