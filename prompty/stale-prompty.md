# Prompty, których używasz wielokrotnie

## Początek dnia

```text
Przeczytaj docs/PLAN.md i ostatni plik w docs/raporty/. W pięciu zdaniach: gdzie jesteśmy, co zostało w tym etapie, co proponujesz zrobić teraz i czego potrzebujesz ode mnie.
```

## Zgłoszenie błędu

```text
Kroki: [co po kolei]. Stało się: [co widzę]. Powinno być: [czego oczekuję]. Zrzut: [wklej].
Najpierw odtwórz błąd testem, który nie przechodzi. Potem napraw przyczynę, a nie objaw. Pokaż test przed naprawą i po niej. Sprawdź, czy ten sam błąd nie występuje w innych miejscach.
```

## Przegląd przed scaleniem

```text
Użyj subagenta recenzent. Niech porówna zmiany z docs/SPEC.md i z sekcją "Gotowe, gdy" bieżącego etapu. Interesują mnie tylko luki, które wpływają na poprawność, bezpieczeństwo albo dane użytkownika. Pomiń styl. Przy każdej uwadze podaj plik, wiersz i sposób odtworzenia.
```

## Porządki po każdym wydaniu

```text
Znajdź w repozytorium powielony kod, martwe pliki, nieużywane zależności i miejsca, w których dokumenty nie zgadzają się z kodem. Przygotuj listę: co, dlaczego przeszkadza, ryzyko zmiany. Nic nie zmieniaj, dopóki nie wybiorę.
```

## Zmiana zdania w trakcie

```text
Zmieniam decyzję: [nowa decyzja]. Zanim cokolwiek zmienisz, pokaż mi, których plików, testów i punktów SPEC to dotyczy, co wyrzucamy i co zostaje. Po mojej zgodzie najpierw popraw docs/DECYZJE.md i docs/SPEC.md, potem kod.
```

## Raport dla pilota

```text
Napisz raport etapu do docs/raporty/ według wzoru ze skilla etap. Na końcu dodaj sekcję "Dla pilota": najwyżej 15 wierszy, które wkleję do czatu z Claude, żeby dostać ocenę i następny krok.
```
