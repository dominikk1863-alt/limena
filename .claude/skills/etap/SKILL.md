---
name: etap
description: Prowadzi jeden etap projektu Limena od planu do raportu. Użycie - /etap 3
argument-hint: "[numer etapu 0-11]"
disable-model-invocation: true
---

# Etap $ARGUMENTS

Pliki etapów:

!`ls prompty`

## 1. Zrozum

1. Otwórz plik z `prompty/`, którego nazwa zaczyna się od numeru etapu zapisanego dwiema cyframi (3 → `03-…`). Jeśli numeru brakuje albo nie pasuje, zapytaj, o który etap chodzi.
2. Przeczytaj `docs/PLAN.md`, `docs/DECYZJE.md`, `docs/SPEC.md`, jeśli istnieje, oraz ostatni raport w `docs/raporty/`.
3. Sprawdź, czy bramka poprzedniego etapu jest zaliczona. Jeśli nie, powiedz, czego brakuje, i zapytaj, czy mimo to zaczynamy.
4. Dla bibliotek, których użyjesz w tym etapie, sprawdź w Context7 sposób użycia, a w npm wersje. Porównaj wynik z sekcją „Sprawdzone” i dopisz do planu, co się zmieniło.

## 2. Zaplanuj

Pokaż plan, zanim cokolwiek zmienisz: najwyżej 15 punktów, na jakie pull requesty dzielisz pracę, co jest ryzykowne, czego potrzebujesz ode mnie. Poczekaj na zgodę.

## 3. Zbuduj

- Pracuj na gałęzi `etap-NN-krotka-nazwa`. Małe commity.
- Zacznij od testów, które opisują sekcję „Gotowe, gdy”.
- Jeśli coś w poleceniu okaże się błędne albo niemożliwe, zatrzymaj się i powiedz to. Nie obniżaj kryterium po cichu.

## 4. Sprawdź

- Przejdź sekcję „Gotowe, gdy” punkt po punkcie. Przy każdym zapisz dowód: polecenie z wynikiem albo zrzut.
- Uruchom subagenta `recenzent` na zmianach. Popraw luki, które wpływają na poprawność, bezpieczeństwo albo dane.

## 5. Oddaj

1. Otwórz pull request: co się zmieniło z punktu widzenia użytkownika, zrzuty, jak sprawdzić ręcznie. Nie scalaj.
2. Zapisz `docs/raporty/etap-NN.md` według wzoru:

```markdown
# Raport: etap NN

## Wynik
Dwa zdania.

## Bramka
| Kryterium | Dowód | Spełnione |

## Odstępstwa od polecenia
Co, dlaczego, jaki skutek. Jeśli nie ma, napisz „brak”.

## Do decyzji
Pytania z rekomendacją.

## Dla pilota
Najwyżej 15 wierszy do wklejenia w czacie z Claude: co działa, co nie, pomiary, link do pull requesta, pytanie na dziś.
```

3. Zaktualizuj „Stan” w `docs/PLAN.md` dopiero po moim zatwierdzeniu.
