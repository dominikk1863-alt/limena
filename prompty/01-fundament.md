# Etap 1. Fundament

**Cel.** Repozytorium, w którym każda zmiana sama się sprawdza, oraz pusta aplikacja dostępna pod publicznym adresem.

**Zakres**

- pnpm workspace: `apps/web`, `packages/model`, `packages/method-guard`; w każdym pakiecie jeden prawdziwy test,
- React, Vite, TypeScript w trybie `strict`,
- interfejs po polsku i angielsku od pierwszego ekranu, przełącznik języka, żadnych napisów wpisanych na stałe w komponentach,
- Vitest, Playwright, ESLint, Prettier,
- skrypt `pnpm check`, który uruchamia wszystko naraz; skrypty `typecheck`, `test`, `test:metoda`, `e2e`,
- GitHub Actions: `pnpm check` i testy przeglądarkowe na każdym pull requeście,
- publikacja strony na GitHub Pages po scaleniu do gałęzi głównej,
- `LICENSE` zgodnie z decyzją D4, krótkie `README.md` ze statusem „w budowie”, `NOTICE` z informacją o bpmn.io i zestawie testów MIWG.

**Wymagania**

- Wersje bibliotek sprawdź w npm, a sposób użycia w Context7. Nie wpisuj ich z pamięci.
- Kierunek wizualny: spokojne narzędzie do pracy, dużo treści, mało ozdób. Zanim napiszesz pierwszy ekran, pokaż mi krótką propozycję kolorów, typografii i odstępów jako zmienne CSS, w wersji jasnej i ciemnej.
- Podaj mi dokładnie, co mam kliknąć w ustawieniach GitHuba: ochrona gałęzi głównej i Pages. Sam tego nie zmieniaj.

**Sprawdzone 30.12.2026**

- typescript-eslint 8.79 nie działa z najnowszym TypeScriptem 7.1, a z 6.0.3 działa. Zostań przy TypeScripcie 6.0, dopóki typescript-eslint nie obsłuży nowszego.

**Poza zakresem:** edytor BPMN, serwer, logowanie, AI.

**Gotowe, gdy**

- `pnpm check` przechodzi lokalnie i w GitHub Actions,
- pull request z celowo zepsutym testem nie daje się scalić; pokaż link, a potem go zamknij,
- strona otwiera się pod publicznym adresem i przełącza język,
- `CLAUDE.md` zawiera prawdziwe polecenia, a nie zapowiedzi.
