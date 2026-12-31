# Etap 7. Zespół i akceptacja

**Cel.** Proces ma właściciela, akceptację i termin przeglądu, a różnice między wersjami widać na diagramie.

**Zakres**

- `apps/server`: Node, Hono, SQLite przez Drizzle; jeden kontener Dockera; aplikacja bez serwera nadal działa,
- logowanie sprawdzoną biblioteką (na przykład better-auth); żadnego własnego kodu do haseł,
- role: czytelnik, modelujący, właściciel procesu, administrator metody,
- statusy: szkic → w opinii → zatwierdzony → wycofany; zatwierdza tylko właściciel; model z błędami strażnika nie przejdzie,
- porównanie dwóch wersji: kolory na diagramie i lista zmian zdaniami, na przykład „Dodano krok »Kontrola jakości« w torze Magazyn”,
- komentarze przypięte do elementów i zdalne zaproszenia do wywiadów z etapu 6,
- przypomnienia o przeglądach i lista procesów po terminie,
- dziennik: kto, kiedy, co; wpisów nie da się zmienić ani usunąć,
- eksport całego repozytorium do ZIP (pliki `.bpmn` i JSON) oraz import z powrotem.

**Bezpieczeństwo**

- Uprawnienia sprawdza serwer przy każdym żądaniu. Ukrycie przycisku to nie zabezpieczenie.
- Zacznij od krótkiego modelu zagrożeń w `docs/BEZPIECZENSTWO.md`: co chronimy, przed kim, jak.
- Testy macierzy uprawnień: każda rola × każde działanie, także próby na cudzych procesach.
- Kopia zapasowa i odtworzenie jednym poleceniem, z testem.

**Gotowe, gdy**

- test w przeglądarce na 3 kontach przechodzi drogę: szkic, opinia, odrzucenie z uwagą, poprawka, zatwierdzenie, publikacja, nowa wersja,
- macierz uprawnień obejmuje wszystkie adresy serwera,
- `docker compose up` na czystym komputerze daje działającą aplikację,
- odtworzona kopia zapasowa jest identyczna z oryginałem,
- przegląd wtyczką claude-security nie pozostawia otwartych problemów o wysokiej wadze.
