# Etap 0. Specyfikacja

**Cel.** Zamienić wizję w specyfikację, którą rozumie osoba nietechniczna i według której da się odebrać pracę. W tym etapie nie piszesz kodu.

**Przeczytaj:** `docs/WIZJA.md`, `docs/DECYZJE.md`, `docs/METODA.md`, `docs/PLAN.md`.

**Zadanie**

1. Przejdź ze mną przez `docs/DECYZJE.md`. Pytaj tylko o wiersze „do potwierdzenia”. Przy każdym podaj swoją rekomendację.
2. Przeprowadź wywiad, aż będziesz w stanie napisać specyfikację bez zgadywania. Zadawaj pytania z gotowymi odpowiedziami do wyboru. Omów:
   - kto używa aplikacji i co chce załatwić (modelujący, właściciel procesu, pracownik),
   - drogę jednego procesu od pierwszej rozmowy do przeglądu po roku,
   - statusy procesu i to, kto może je zmieniać,
   - jakie dane są wrażliwe i kto może je widzieć,
   - co musi działać bez internetu,
   - po czym poznamy, że wersja 1.0 się udała.
3. Napisz `docs/SPEC.md`:
   - problem w jednym akapicie,
   - historyjki pogrupowane według etapów z `docs/PLAN.md`, każda z kryterium „Zakładając… Gdy… Wtedy…”,
   - model danych opisany słowami: proces, wersja, element, karta procesu, wywiad, rozbieżność, akceptacja,
   - tabela: status × rola × dozwolone działania,
   - wymagania jakościowe z liczbami: dostępność (WCAG 2.1 AA), szybkość, prywatność, obsługiwane przeglądarki,
   - lista rzeczy, których nie robimy w 1.0,
   - słowniczek polsko-angielski: basen/pool, tor/lane, bramka/gateway i pozostałe pojęcia widoczne w interfejsie.
4. Zaktualizuj statusy w `docs/DECYZJE.md`.

**Gotowe, gdy**

- każde kryterium da się sprawdzić testem albo pokazem,
- otwarte pytania są zebrane na jednej liście na końcu, a nie rozsiane po tekście,
- subagent `recenzent` nie znalazł sprzeczności między SPEC, WIZJĄ i METODĄ,
- specyfikacja ma moje wyraźne „tak”.
