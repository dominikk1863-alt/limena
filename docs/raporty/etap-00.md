# Raport: etap 00

## Wynik

Powstała specyfikacja `docs/SPEC.md` z 40 historyjkami i 120 kryteriami, a właściciel projektu zatwierdził ją 31.12.2026. Kod nie powstał, zgodnie z zakresem etapu.

## Bramka

| Kryterium | Dowód | Spełnione |
| --- | --- | --- |
| Każde kryterium da się sprawdzić testem albo pokazem | Skrypt sprawdził formę wszystkich 120 kryteriów: każde ma „Zakładając, gdy, wtedy” i znacznik. 110 to testy, 10 to pokazy | tak |
| Otwarte pytania są na jednej liście na końcu | `docs/SPEC.md`, punkt 11: 9 pytań z rekomendacją i terminem | tak |
| Recenzent nie znalazł sprzeczności między SPEC, WIZJĄ i METODĄ | Dwie recenzje: 27 i 24 uwagi, poprawki naniesione. Druga potwierdziła zgodność progów z planem, poziomów uwag z METODĄ i listy „czego nie robimy” z WIZJĄ | tak, z zastrzeżeniem: poprawek po drugiej recenzji recenzent nie sprawdzał |
| Specyfikacja ma wyraźne „tak” | Odpowiedź właściciela projektu: „Tak, zatwierdzam” | tak |

## Odstępstwa od polecenia

- **R36 przeniesiona z etapu 3 do 4** (D29), bo wcześniej nie ma karty procesu. Zmienione: `docs/METODA.md` i `prompty/03-straznik-metody.md`.
- **Zamknięcie karty może zgubić jedną niedokończoną czynność** (D30), a polecenie etapu 2 mówi „nic”. Samego polecenia nie zmieniono.
- **Kopia serwera nie zawiera klucza AI firmy** (D34), a etap 7 wymaga kopii identycznej z oryginałem. Po odtworzeniu klucz trzeba podać ponownie.
- **Repozytorium jest na razie prywatne** (D5). Skutek: bramki etapu 1 nie da się zaliczyć, dopóki nie stanie się publiczne.

## Do decyzji

1. Nazwa repozytorium (O10), przed etapem 1. Rekomendacja: zmienić `nurt` na `limena`.
2. Przełączenie repozytorium na publiczne, przed etapem 1. Rekomendacja: tak, zgodnie z D5.

## Dla pilota

```text
Etap 0 zakończony, specyfikacja zatwierdzona. Kodu jeszcze nie ma.
Powstało: docs/SPEC.md (40 historyjek, 120 kryteriów: 110 testów, 10 pokazów).
Decyzje: 8 z 8 startowych potwierdzonych, 27 nowych (D9–D35). Nazwa: Limena.
Recenzje: dwie, 27 i 24 uwagi, wszystkie z naniesionymi poprawkami.
Nie sprawdzono: poprawek po drugiej recenzji, znaków podobnych do Limeny, ochrony danych.
Zmiana planu: reguła R36 przechodzi z etapu 3 do 4.
Kluczowe zasady: błędu strażnika nie da się pominąć, zatwierdza tylko właściciel,
pełny wywiad widzą tylko rozmówca i prowadzący.
Przed etapem 1: zmienić nazwę repozytorium i przełączyć je na publiczne.
Pull request: https://github.com/dominikk1863-alt/nurt/pull/1
Pytanie na dziś: czy nazwa „Limena” pasuje do produktu?
```
