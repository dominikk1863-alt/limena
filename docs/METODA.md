# Metoda modelowania: 36 reguł strażnika

Ten plik jest źródłem prawdy dla pakietu `method-guard`. Reguły są napisane własnymi słowami.
Kolumna „Str.” wskazuje stronę książki Z. Misiaka „Modelowanie procesów biznesowych. BPMN 2.0 od podstaw” (Onepress, 2024), na której opisano dany problem. Samej książki nie ma w repozytorium.

Poziomy:

- **błąd**: diagram jest niezgodny z notacją albo proces utknie; blokuje zatwierdzenie,
- **ostrzeżenie**: diagram jest dozwolony, ale ryzykowny albo łatwo go źle odczytać,
- **wskazówka**: rada, którą można pominąć bez podawania powodu.

## Pierwsza grupa: R01–R20

Każda z tych reguł ma antyprzykład w `testy/antyprzyklady/` o tym samym numerze (R07 ↔ A07).

| Nr | Reguła | Dlaczego | Jak poprawić | Poziom | Str. |
| --- | --- | --- | --- | --- | --- |
| R01 | Proces płynie bez luk: każdy element oprócz początku i końca ma wejście i wyjście. | Żeton nie przeskoczy przerwy, więc proces zatrzyma się w tym miejscu. Wysłanie i odebranie komunikatu nie zastępuje strzałki. | Połącz sąsiednie kroki przepływem sekwencji. | błąd | 47, 85–86, 115 |
| R02 | Komunikaty krążą tylko między basenami. Przekazanie pracy między torami to zwykły przepływ. | Tory dzielą jeden proces, więc nikt niczego nie „wysyła” na zewnątrz. | Zmień typ zadań na użytkownika lub manualne albo usuń parę wyślij–odbierz. | błąd | 85–87, 113–115 |
| R03 | Przepływ sekwencji nie przekracza granicy basenu. | Każdy basen to osobny proces z własną kontrolą. | Użyj przepływu komunikatu i dodaj zdarzenie początkowe w drugim basenie. | błąd | 105, 113 |
| R04 | Ścieżki rozdzielone równolegle gdzieś się synchronizują. | Bez synchronizacji dalsze kroki wykonają się tyle razy, ile było ścieżek. | Wstaw łączącą bramkę AND przed wspólnym krokiem. | ostrzeżenie | 70–72, 76–78 |
| R05 | Ścieżek z bramki AND nie łączy bramka XOR. | XOR przepuszcza każdy żeton osobno, więc skutek jest taki jak w R04. | Zmień bramkę łączącą na AND. | ostrzeżenie | 72 |
| R06 | Ścieżek z bramki XOR nie łączy bramka AND. | AND czeka na wszystkie wejścia, a przyjdzie tylko jedno: proces utknie. | Zmień bramkę łączącą na XOR albo połącz ścieżki bez bramki. | błąd | 74 |
| R07 | Bramka OR zamykana jest bramką OR. | AND czeka też na ścieżki, które nie zostały wybrane. | Zmień bramkę łączącą na OR. | błąd | 74 |
| R08 | Warunki na bramce pokrywają wszystkie przypadki, a jeśli nie, jest droga domyślna. | „Poniżej 5000” i „powyżej 5000” gubi dokładnie 5000. | Popraw warunek graniczny albo oznacz przepływ domyślny. | ostrzeżenie | 67–69 |
| R09 | Bramka decyzyjna (XOR, OR) jest pytaniem, a wychodzące z niej ścieżki odpowiedziami. | Czytelnik widzi decyzję bez zaglądania do opisów. | Nazwij bramkę pytaniem i podpisz każdą ścieżkę. | ostrzeżenie | 60–61 |
| R10 | Zdarzenie nazywa stan („Faktura otrzymana”), a zadanie nazywa pracę („Sprawdzenie faktury”). | Nazwa zdarzenia w formie czynności sugeruje, że ktoś coś w nim robi. „Koniec” nie mówi, czym się skończyło. | Podaj propozycję nowej nazwy. | wskazówka | 88, 90, 93–94 |
| R11 | Ten sam komunikat wysyła zadanie albo zdarzenie końcowe, nigdy oba. | Odbiorca zrozumie, że wiadomość idzie dwa razy. | Zostaw wysyłkę w jednym miejscu. | ostrzeżenie | 96 |
| R12 | Diagram ma najwyżej 30 elementów przepływu na jednym poziomie. | Większy przestaje mieścić się na ekranie i kartce. | Wydziel fragment do podprocesu. | ostrzeżenie | 98 |
| R13 | Czekanie na kogoś z zewnątrz ma limit czasu. | Gdy nikt nie odpowie, sprawa zostanie otwarta na zawsze. | Dodaj zdarzenie krawędziowe typu czas albo bramkę sterowaną zdarzeniami. | ostrzeżenie | 83, 147–150 |
| R14 | Komunikat do basenu z zawartością trafia w konkretny element, nie w krawędź. | Notacja na to pozwala, ale nie wiadomo, który krok odbiera wiadomość. | Podłącz strzałkę do zadania lub zdarzenia. | ostrzeżenie | 113 |
| R15 | Tory dzielą jeden proces: nie mają własnych, niepołączonych początków i końców. | Tak powstaje silosowe patrzenie na proces, a nie obraz współpracy. | Połącz fragmenty przepływem i zostaw jeden początek. | błąd | 45, 113 |
| R16 | Zgłoszona eskalacja jest gdzieś obsłużona. | Bez obsługi nikt się nie dowie o problemie. | Dodaj zdarzenie krawędziowe lub podproces zdarzeniowy poziom wyżej. | ostrzeżenie | 137 |
| R17 | W jednym modelu bramka XOR wygląda zawsze tak samo: ze znakiem X albo bez. | Dwa wyglądy sugerują dwa znaczenia. | Ujednolić znak w całym modelu. | wskazówka | 60 |
| R18 | „Zakończenie” (czarna kropka) przerywa pozostałe ścieżki. Nie używamy go jako zwykłego końca. | Gdy jest jedna ścieżka, znak wprowadza w błąd. | Zmień na zwykłe zdarzenie końcowe. | ostrzeżenie | 141 |
| R19 | Przepływ nie wchodzi z zewnątrz do środka rozwiniętego podprocesu. | Podproces uruchamia się na krawędzi, w środku zaczyna go własne zdarzenie początkowe. | Doprowadź strzałkę do krawędzi podprocesu. | błąd | 105 |
| R20 | Podproces osadzony zaczyna się zdarzeniem bez typu. | Uruchamia go proces nadrzędny, a nie komunikat czy czas. | Usuń typ zdarzenia albo użyj podprocesu zdarzeniowego. | błąd | 104 |

### Pułapki do sprawdzenia w testach

- R04–R07 wymagają prześledzenia żetonów. Samo liczenie bramek daje fałszywe alarmy: ścieżki po XOR mogą schodzić się w zadaniu bez bramki i to jest poprawne (wzorzec W4, str. 61–64).
- R10: „Zamówienie otrzymane” to dobra nazwa zdarzenia, chociaż pierwsze słowo wygląda jak czynność. Decyduje imiesłów na końcu (wzorzec W5).
- R13 dotyczy oczekiwania na komunikat z innego basenu. Nie zgłaszaj zadań użytkownika.

## Druga grupa: R21–R36

Reguły R21–R35 dodajemy w drugiej części etapu 3, a R36 w etapie 4, razem z kartą procesu. R36 sprawdzamy tylko przy oznaczaniu procesu jako „gotowy” i przy zatwierdzaniu. Do każdej reguły napisz jeden przykład zły i jeden dobry.

| Nr | Reguła | Poziom | Str. |
| --- | --- | --- | --- |
| R21 | Do zdarzenia początkowego nic nie wchodzi, a z końcowego nic nie wychodzi. | błąd | 88–89 |
| R22 | Zdarzenie krawędziowe ma wyjście i nie ma wejścia. Wyjątek: kompensacja. | błąd | 128, 139–140 |
| R23 | Po bramce sterowanej zdarzeniami stoją tylko zdarzenia chwytające (komunikat, sygnał, czas, warunek) albo zadania odbioru. Zadań odbioru nie mieszamy ze zdarzeniami komunikatu. | błąd | 147 |
| R24 | Podproces zdarzeniowy ma jedno zdarzenie początkowe z wyzwalaczem i nie łączy się z przepływem. | błąd | 129–130 |
| R25 | Odnośniki łączą miejsca w tym samym procesie i na tym samym poziomie. | błąd | 142–144 |
| R26 | Zadanie kompensujące łączy się asocjacją i nie ma dalszego przepływu. | błąd | 140 |
| R27 | Anulowanie występuje tylko razem z transakcją. | błąd | 140–141 |
| R28 | Zdarzenie krawędziowe typu błąd zawsze przerywa. | błąd | 137 |
| R29 | Na ścieżkach wychodzących z bramki AND nie ma warunków. | ostrzeżenie | 70 |
| R30 | Unikaj bramki złożonej. Jeśli musi być, jej warunek jest opisany w adnotacji. | ostrzeżenie | 150–151 |
| R31 | Zadania „wysłanie” i „odbiór” oznaczają pracę automatyczną. E-mail pisany ręcznie to zadanie użytkownika lub manualne. | wskazówka | 83 |
| R32 | Proces ma jedno zdarzenie początkowe, chyba że naprawdę zaczyna się z różnych powodów. | wskazówka | 144–145 |
| R33 | Zdarzenia początkowe i końcowe są narysowane i nazwane. | ostrzeżenie | 91–92 |
| R34 | Każdy istotny rezultat ma osobne zdarzenie końcowe. | wskazówka | 90–91 |
| R35 | Obiekty i magazyny danych nie stoją w przepływie sekwencji. | błąd | 120 |
| R36 | Karta procesu jest pełna: nazwa, cel, właściciel, wyzwalacz, rezultat, role, systemy, dokumenty. | błąd przy zatwierdzaniu | 160 |

## Profile

Ten sam model oceniamy inaczej zależnie od celu (str. 21–22, 42).

| Profil | Dla kogo | Co się zmienia |
| --- | --- | --- |
| Dokumentacja (domyślny) | pracownicy, audyt | R30 i użycie zdarzeń zaawansowanych (kompensacja, transakcja) to ostrzeżenie; typy zadań nieobowiązkowe |
| Analiza | analityk, właściciel procesu | wymagane czasy, koszty i prawdopodobieństwa na bramkach |
| Automatyzacja | zespół IT | wymagane typy zadań, warunki na bramkach i obsługa wyjątków |

## Skąd wiemy, że to ma sens

29 grudnia 2026 r. sprawdzono 25 diagramów z `testy/`:

- standardowy zestaw `bpmnlint:recommended` (wersja 12.2.0) rozpoznał 7 z 20 błędów (A01, A03, A04, A15, A18, A19, A20) i zgłosił 1 fałszywy alarm (W4),
- prototyp reguł R01–R20 rozpoznał 20 z 20 błędów bez fałszywych alarmów na 5 wzorcach.

Zestaw powstał pod błędy opisane w książce, więc wynik mówi o luce do wypełnienia, a nie o jakości bpmnlint. Prototyp był strojony na tych samych plikach: potwierdza, że reguły da się napisać, ale nie zastępuje testów na nowych diagramach.
