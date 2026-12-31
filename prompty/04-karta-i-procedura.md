# Etap 4. Karta procesu i procedura

**Cel.** Z jednego modelu powstają dwa widoki: diagram dla analityka i czytelna procedura dla pracownika.

**Zakres**

- karta procesu: cel, właściciel, wyzwalacz, rezultat, zakres (co jest poza nim), mierniki, data następnego przeglądu; reguła R36 pilnuje kompletności,
- karta kroku: opis, system, dokument, RACI, czas, koszt, ryzyko i kontrola; wszystkie pola opcjonalne, ale widać, czego brakuje,
- widok „Procedura”: kroki po kolei, decyzje jako „jeśli… to…”, linki do dokumentów,
- widok „Moje kroki”: wybieram rolę i widzę tylko swoją pracę, a do tego skąd dostaję sprawę i komu ją przekazuję,
- macierz RACI złożona automatycznie,
- eksport do Worda, PDF i pojedynczej strony HTML, z wersją i datą na każdej stronie,
- tryb czytania dla kogoś, kto nie zna BPMN: dotknięcie elementu wyjaśnia, co oznacza.

**Wymagania**

- Dodatkowe dane zapisujemy w pliku `.bpmn` jako rozszerzenie z własną przestrzenią nazw. Plik nadal otwiera się w innych narzędziach.
- Procedura powstaje z modelu. Nie ma drugiego tekstu, który trzeba osobno aktualizować.
- Widoki „Procedura” i „Moje kroki” projektuj najpierw na telefon.

**Gotowe, gdy**

- dla `testy/wzorce/W1-wniosek-zakupowy.bpmn` widok roli „Kierownik” pokazuje dokładnie jego krok, decyzję i oba dalsze ciągi,
- plik z wypełnioną kartą otwiera się w czystym bpmn-js bez ostrzeżeń, a po powrocie nic nie ginie,
- plik Word otwiera się poprawnie z polskimi znakami; pokaż wyrenderowane strony,
- masz gotowy scenariusz testu dla 3 osób: 5 pytań o proces i miejsce na odpowiedzi. Test przeprowadzę ja, a Ty poprawisz to, czego nie zrozumiały.
