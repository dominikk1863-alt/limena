# Decyzje

Każdy wiersz ma propozycję startową. Zmień ją, jeśli jest inna, i zmień status na „potwierdzona”. Etap 0 zaczyna się od przejścia tej listy.

| Nr | Pytanie | Propozycja | Dlaczego | Status |
| --- | --- | --- | --- | --- |
| D1 | Dla kogo jest pierwsza wersja? | Specjalista jakości lub właściciel procesu w polskiej firmie 20–250 osób | Duże firmy mają już ADONIS, Signavio lub ARIS | do potwierdzenia |
| D2 | Jaki jest cel projektu? | Otwarty projekt, z możliwością płatnego hostingu później | Nie zamyka żadnej drogi | do potwierdzenia |
| D3 | Jak się nazywa? | Nurt (robocza) | Krótka, kojarzy się z przepływem; 29.12.2026 nazwa była wolna w npm | do potwierdzenia |
| D4 | Jaka licencja? | Apache-2.0 | Zachęca firmy i obejmuje patenty; zgodna z licencjami użytych bibliotek MIT | do potwierdzenia |
| D5 | Repozytorium publiczne czy prywatne? | Publiczne od pierwszego dnia, z dopiskiem „w budowie” | Na darmowym planie GitHuba strona pokazowa i ochrona gałęzi głównej działają tylko w publicznych repozytoriach | do potwierdzenia |
| D6 | Gdzie są dane? | Etapy 1–6: w przeglądarce użytkownika. Od etapu 7: własny serwer w jednym kontenerze | Szybki start bez serwera, potem praca zespołowa | do potwierdzenia |
| D7 | Skąd AI w aplikacji? | Użytkownik podaje własny klucz API; na start Claude, później lokalny model przez Ollamę | Koszt i dane są pod kontrolą użytkownika | do potwierdzenia |
| D8 | Kto przetestuje? | 3 osoby spoza projektu, w tym jedna bez znajomości BPMN | Bez nich nie wiadomo, czy procedura jest zrozumiała | do potwierdzenia |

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
