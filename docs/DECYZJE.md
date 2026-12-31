# Decyzje

Właściciel projektu przeszedł tę listę w etapie 0, 31.12.2026. Zmianę decyzji zaczynamy od tego pliku i `docs/SPEC.md`, dopiero potem zmieniamy kod.

| Nr | Pytanie | Propozycja | Dlaczego | Status |
| --- | --- | --- | --- | --- |
| D1 | Dla kogo jest pierwsza wersja? | Specjalista jakości lub właściciel procesu w polskiej firmie 20–250 osób | Duże firmy mają już ADONIS, Signavio lub ARIS | potwierdzona 31.12.2026 |
| D2 | Jaki jest cel projektu? | Otwarty projekt, z możliwością płatnego hostingu później | Nie zamyka żadnej drogi | potwierdzona 31.12.2026 |
| D3 | Jak się nazywa? | Nazwa do zmiany. Do czasu wyboru używamy roboczej „Nurt” | Właściciel projektu szuka innej nazwy; propozycje są w `docs/SPEC.md`, pytanie O1 | otwarta, wybór przed etapem 1 |
| D4 | Jaka licencja? | Apache-2.0 | Zachęca firmy i obejmuje patenty; zgodna z licencją MIT; bpmn-js ma dodatkowy warunek znaku wodnego (T2) | potwierdzona 31.12.2026 |
| D5 | Repozytorium publiczne czy prywatne? | Prywatne w etapie 0. Publiczne przed etapem 1, z dopiskiem „w budowie” | Na darmowym planie GitHuba strona pokazowa i ochrona gałęzi głównej działają tylko w publicznych repozytoriach, a wymaga ich bramka etapu 1 | potwierdzona 31.12.2026 |
| D6 | Gdzie są dane? | Etapy 1–6: w przeglądarce użytkownika. Od etapu 7: własny serwer w jednym kontenerze | Szybki start bez serwera, potem praca zespołowa | potwierdzona 31.12.2026 |
| D7 | Skąd AI w aplikacji? | Użytkownik podaje własny klucz API; na start Claude, później lokalny model przez Ollamę. Wyjątek: D27 | Koszt i dane są pod kontrolą użytkownika | potwierdzona 31.12.2026 |
| D8 | Kto przetestuje? | 3 osoby spoza projektu, w tym jedna bez znajomości BPMN | Bez nich nie wiadomo, czy procedura jest zrozumiała | potwierdzona 31.12.2026 |

## Decyzje z wywiadu

Podjęte 31.12.2026 w etapie 0.

| Nr | Pytanie | Decyzja | Dlaczego |
| --- | --- | --- | --- |
| D9 | Kto modeluje? | Najczęściej jedna osoba za całą firmę | Właściciele procesów czytają, rozstrzygają i zatwierdzają |
| D10 | Jak pracownik czyta procedurę? | Do etapu 6 z pliku, od etapu 7 na serwerze firmy, po zalogowaniu | Mniej starych wersji w obiegu i mniejsze ryzyko wycieku |
| D11 | Jak często przegląd? | Domyślnie co 12 miesięcy, właściciel może to zmienić | Pasuje do rocznych audytów |
| D12 | Statusy bez serwera? | Tylko „szkic” i „gotowy”. Zatwierdzanie dopiero z kontami, od etapu 7 | Bez kont nie da się potwierdzić, kto zatwierdził |
| D13 | Czy można pominąć błąd strażnika? | Nie. Ostrzeżenie można pominąć z powodem, wskazówkę bez powodu | Zatwierdzona procedura nie może mieć znanego błędu |
| D14 | Czy autor może zatwierdzić własny proces? | Tak, jeśli jest właścicielem. Historia to pokazuje | Mała firma nie zawsze ma drugą osobę |
| D15 | Jak zmienić zatwierdzony proces? | Przez nowy szkic. Stara wersja obowiązuje do zatwierdzenia nowej | Przygotowanie zmian nie przerywa obowiązywania procedury |
| D16 | Kto widzi pełny wywiad? | Rozmówca i prowadzący badanie. Właściciel procesu i modelujący widzą cytaty podpisane rolą, a czytelnicy nic | Ludzie mówią szczerzej |
| D17 | Czy obiecujemy anonimowość? | Nie. Przed wywiadem mówimy, że po roli można rozpoznać osobę | W małej firmie rola często oznacza jedną osobę |
| D18 | Co zostaje po usunięciu wywiadu? | Sama decyzja z dopiskiem „źródło usunięte”. Dziennik nigdy nie zawiera cytatów | Godzi prawo do usunięcia z niezmiennym dziennikiem |
| D19 | Gdzie jest klucz API? | W pamięci karty. Zapis w przeglądarce tylko za zgodą. Wyjątek: D27 | Mniejsze ryzyko wycieku |
| D20 | Co działa bez internetu? | Wszystko poza AI w chmurze i pracą z serwerem | Praca nie zależy od zasięgu |
| D21 | Jakie przeglądarki? | Dwie ostatnie wersje Chrome, Edge, Firefox i Safari. Rysowanie na komputerze, czytanie i zatwierdzanie także na telefonie | Pokrywa typową firmę |
| D22 | Po czym poznamy sukces 1.0? | Pracownik rozumie proces, a obca osoba sama uruchamia aplikację | Obie rzeczy da się zmierzyć |
| D23 | Pierwszy prawdziwy proces? | Zakup | Ma progi kwotowe i kilka ról |
| D24 | Co, gdy strażnik nie zdoła sprawdzić diagramu? | Blokuje to zatwierdzenie tak jak błąd | Nie zatwierdzamy tego, czego nie sprawdzono |
| D25 | Kto akceptuje wklejone notatki z rozmowy? | Rozmówca, tak jak przy wywiadzie | Ta sama ochrona niezależnie od sposobu zebrania relacji |
| D26 | Czy wywiady są w kopii zapasowej? | Tak, w zaszyfrowanej. Rozmówca wie, że osoba zarządzająca serwerem ma techniczny dostęp | Po awarii ginie najwyżej to, co powstało po ostatniej kopii |
| D27 | Czyj klucz AI działa w wywiadzie przez link? | Klucz firmy zapisany na serwerze, z limitem użycia. Poza takim wywiadem każdy używa własnego klucza | Rozmówca nie ma własnego klucza |
| D28 | Czy nierozstrzygnięta rozbieżność blokuje zatwierdzenie? | Nie. Właściciel widzi liczbę otwartych i potwierdza decyzję | Drobny spór nie wstrzymuje procedury |
| D29 | Kiedy budujemy regułę R36? | W etapie 4, razem z kartą procesu | Bez karty nie ma czego sprawdzać |
| D30 | Czy zamknięcie karty może coś zgubić? | Tylko jedną niedokończoną czynność, na przykład element w trakcie przeciągania | Każda dokończona zmiana jest bezpieczna |

## Propozycje do potwierdzenia razem ze specyfikacją

Wynikły z recenzji. Zaczynają obowiązywać, gdy właściciel projektu zatwierdzi `docs/SPEC.md`.

| Nr | Propozycja | Dlaczego |
| --- | --- | --- |
| D31 | ZIP nie zawiera badań, komentarzy ani kont. Po imporcie najnowsza wersja jest szkicem | Podrobiony plik nie może wnieść obowiązującej procedury |
| D32 | Kopia z przeglądarki zawiera badania tylko wtedy, gdy ma hasło | Cytaty są wrażliwe |
| D33 | Na serwerze profil reguł wybiera administrator, osobno dla procesu | Modelujący nie złagodzi reguł przed zatwierdzeniem |
| D34 | Kopia serwera nie zawiera klucza AI firmy. Po odtworzeniu trzeba go podać ponownie | Klucz nie wycieknie razem z kopią |
| D35 | Po odtworzeniu kopii serwer ponownie usuwa wywiady, które rozmówcy wcześniej skasowali | Awaria nie cofa prawa do usunięcia |

## Decyzje techniczne

| Nr | Decyzja | Dlaczego |
| --- | --- | --- |
| T1 | TypeScript, React, Vite, pnpm z podziałem na pakiety | Jeden język w całym projekcie; pakiety reguł i symulacji da się użyć osobno |
| T2 | bpmn-js jako edytor, bpmn-moddle do odczytu i zapisu | Najpopularniejszy otwarty edytor BPMN. Warunek licencji: znak wodny bpmn.io musi być zawsze widoczny |
| T3 | Strażnik jako wtyczka do bpmnlint | Reguły zadziałają też w Camunda Modeler i innych narzędziach |
| T4 | Serwer: Node, Hono, SQLite przez Drizzle | Jeden kontener, kopia zapasowa to jeden plik |
| T5 | AI zwraca strukturę JSON, nie XML | Strukturę da się sprawdzić, zanim powstanie diagram |
| T6 | TypeScript 6.0, a nie 7.1 | typescript-eslint 8.79 nie obsługuje jeszcze wersji 7 (30.12.2026) |
| T7 | Własny układ diagramu z basenami i torami | Gotowy bpmn-auto-layout 1.3.0 je pomija, więc znikają role |
