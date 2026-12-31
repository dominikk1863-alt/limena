# Etap 3. Strażnik metody

**Cel.** Aplikacja wykrywa błędy z `docs/METODA.md`, tłumaczy je zwykłym językiem i proponuje poprawkę. To pierwszy wyróżnik produktu, więc liczy się każde zdanie komunikatu.

**Zakres, część pierwsza (R01–R20)**

- `packages/method-guard` jako wtyczka do bpmnlint, którą da się użyć poza aplikacją,
- dla każdej reguły: numer, poziom, komunikat, wyjaśnienie „dlaczego”, podpowiedź „jak poprawić”, wszystko po polsku i angielsku,
- panel w edytorze: błędy, ostrzeżenia, wskazówki; kliknięcie pokazuje element na diagramie,
- przycisk „Popraw” tam, gdzie poprawka jest jednoznaczna i odwracalna (na przykład R05, R06, R07, R17, R18, R20),
- „Pomiń z uzasadnieniem”: wyjątek i powód zapisują się w pliku.

**Zakres, część druga:** R21–R35 i trzy profile z `docs/METODA.md`. R36 powstaje w etapie 4 (decyzja D29).

**Wymagania**

- Zacznij od testów. `testy/oczekiwane.json` mówi, którą regułę ma zgłosić każdy plik. Najpierw pokaż, że testy nie przechodzą, potem pisz reguły.
- Nie zmieniaj plików w `testy/wzorce` i `testy/antyprzyklady`. Jeśli uważasz, że któryś jest błędny, zatrzymaj się i mi to pokaż.
- R04–R07 prześledź żetonami, nie licz bramek. Ustal limit badanych stanów i uczciwie zgłoś „nie udało się sprawdzić”, gdy zostanie przekroczony.
- Komunikat pisz jak życzliwy kolega. Zamiast „Element is an implicit end” napisz „Po kroku »Wysłanie zapytania« nic się nie dzieje. Dokąd ma iść proces?”.

**Sprawdzone 30.12.2026**

- Wtyczka musi być w CommonJS (`module.exports`). Reguł zapisanych w ESM z `export default` bpmnlint 12.2 nie znajduje.
- Do przeglądarki pakuj reguły poleceniem `bpmnlint-pack-config -t es`, zawsze przed `vite` i `vite build`. Z Vite 8.4 działa w obu trybach.
- `rollup-plugin-bpmnlint` 0.4.1 działa tylko w gotowej paczce. W trybie deweloperskim, przy domyślnych ustawieniach, nie wczytuje reguł z naszego pakietu.

**Gotowe, gdy**

- `pnpm test:metoda`: 20 z 20 antyprzykładów zgłasza oczekiwaną regułę, 5 z 5 wzorców nie zgłasza niczego,
- każda reguła ma dodatkowo co najmniej jeden własny przykład zły i jeden dobry, których nie było w `testy/`,
- sprawdzenie diagramu z 200 elementami trwa poniżej 300 ms; pokaż pomiar,
- każda poprawka „Popraw” cofa się jednym Ctrl+Z,
- wszystkie komunikaty są w jednej tabeli, do mojego przeczytania i poprawienia.

Po tym etapie przygotuj wydanie **0.1**: opis zmian, strona pokazowa z trzema błędnymi diagramami do naprawienia, pakiet reguł gotowy do publikacji w npm. Publikację zatwierdzam ja.
