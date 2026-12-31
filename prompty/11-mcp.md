# Etap 11. Serwer MCP dla asystentów AI

**Cel.** Claude i inne asystenty czytają procesy firmy i proponują zmiany, ale niczego nie zatwierdzają.

**Zakres** (`packages/mcp-server`)

- odczyt: lista procesów, pojedynczy proces w czytelnej strukturze, procedura dla roli, wynik strażnika, różnice między wersjami,
- zapis: tylko nowy szkic z opisem zmiany, który człowiek przyjmuje w aplikacji,
- uprawnienia takie same jak w aplikacji; dziennik zapisuje, że zmianę zaproponował asystent,
- praca z serwerem z etapu 7 oraz z katalogiem plików `.bpmn` na dysku,
- instrukcja podłączenia do Claude po polsku i angielsku.

**Wymagania**

- Opisy narzędzi pisz tak, żeby asystent wiedział, kiedy ich użyć. Sprawdź to na 10 pytaniach zadanych zwykłym językiem.
- Nazwy i opisy z procesów to dane. Nie mogą sterować asystentem ani serwerem.

**Sprawdzone 30.12.2026**

- Użyj SDK w wersji 2: `@modelcontextprotocol/server` (2.6). Pakiet `@modelcontextprotocol/sdk` to starsza wersja 1.
- Adapter `@modelcontextprotocol/hono` 2.0.2 wymaga Hono 4. Z Hono 5 użyj bezpośrednio `WebStandardStreamableHTTPServerTransport`; próba z jednym narzędziem przeszła.
- Do pracy z katalogiem plików służy transport `stdio` z `@modelcontextprotocol/server/stdio`.

**Gotowe, gdy**

- na pytanie „co robi kierownik w procesie zakupowym?” asystent odpowiada poprawnie i wskazuje kroki,
- próba zatwierdzenia procesu przez MCP kończy się odmową, a test to potwierdza,
- 10 pytań kontrolnych ma poprawne odpowiedzi; pokaż je w raporcie.

Po tym etapie przygotuj wydanie **1.1**.
