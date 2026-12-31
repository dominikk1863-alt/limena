# Limena

> **Status: w budowie.** Edytora procesów jeszcze nie ma. Na razie działa pusta strona i automatyczna kontrola zmian.

Limena zamieni rozmowy z pracownikami w sprawdzoną i zatwierdzoną procedurę: po polsku, na własnym serwerze, z czystym plikiem `.bpmn`.

- Strona: <https://dominikk1863-alt.github.io/limena/>
- Po co powstaje: [docs/WIZJA.md](docs/WIZJA.md)
- Co i kiedy: [docs/PLAN.md](docs/PLAN.md)

## Uruchomienie

Potrzebujesz [Node.js](https://nodejs.org) 26 i [pnpm](https://pnpm.io/installation) 12.

```bash
pnpm install
pnpm dev
```

Potem otwórz <http://localhost:5173/limena/>.

## Sprawdzanie zmian

```bash
pnpm check
```

Testy w przeglądarkach wymagają jednorazowego pobrania silników:

```bash
pnpm exec playwright install chromium firefox webkit
pnpm e2e
```

## Licencja

[Apache-2.0](LICENSE). Informacje o cudzych składnikach są w [NOTICE](NOTICE).

---

**In English.** Limena will turn conversations with employees into a verified and approved procedure, stored as a clean BPMN 2.0 file. It is under construction and there is no process editor yet.
