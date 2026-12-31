# Zacznij tutaj

Ta paczka to początek repozytorium. Zawiera wizję, decyzje, 36 reguł metody, 12 poleceń dla Claude Code i 25 diagramów, które sprawdzą strażnika metody. Kodu aplikacji jeszcze nie ma: powstanie od etapu 1.

## Co potrzebujesz

- komputer z [Git](https://git-scm.com) i [Node.js](https://nodejs.org) w wersji LTS. Brakujące programy, w tym [GitHub CLI](https://cli.github.com), pomoże zainstalować polecenie z kroku 4,
- konto na GitHubie,
- Claude Code w planie Pro, Max, Ultra lub Team. W aplikacji Claude na komputer jest już wbudowany, w karcie **Code**.

## Pierwsze 5 kroków

1. Rozpakuj folder `nurt` tam, gdzie trzymasz projekty, na przykład w folderze `Projekty` w swoim folderze domowym. Omiń Biurko i Dokumenty, jeśli synchronizuje je iCloud lub OneDrive: projekt będzie miał tysiące małych plików. Folder `.claude` i plik `.gitignore` są ukryte, to normalne.
2. Książkę i firmowe dokumenty wrzuć do `nurt/prywatne/`. Git pomija ten folder, więc nic z niego nie trafi na GitHub.
3. Otwórz folder `nurt` w Claude Code:
   - w aplikacji Claude: karta **Code**, środowisko **Local**, potem **Open folder…**,
   - w terminalu: przejdź do folderu i wpisz `claude`.
4. Wklej:

   ```text
   Przeczytaj ZACZNIJ-TUTAJ.md i docs/DECYZJE.md. Sprawdź, czy mam Git, Node.js w wersji LTS i GitHub CLI. Brakujące programy zaproponuj i zainstaluj po mojej zgodzie, a potem przeprowadź mnie przez logowanie do GitHuba w przeglądarce. Gdy wszystko działa, załóż repozytorium git w tym folderze i utwórz na moim GitHubie publiczne repozytorium "nurt". Zanim cokolwiek wyślesz, pokaż mi listę plików, które tam trafią.
   ```

   Jeśli wolisz repozytorium prywatne, zmień to słowo w poleceniu. Skutki opisuje decyzja D5 w `docs/DECYZJE.md`.

5. Gdy repozytorium już jest, wpisz `/etap 0`.

## Wtyczki, przed etapem 1

Potrzebne są dwie: `playwright` i `security-guidance`.

- W aplikacji Claude, w karcie **Code**: przycisk **+** obok pola wiadomości, potem **Add plugins**. Znajdź wtyczkę i wybierz ją dla swojego konta.
- W terminalu wpisz pojedynczo:

  ```text
  /plugin install playwright@claude-plugins-official
  /plugin install security-guidance@claude-plugins-official
  ```

Context7 nie wymaga wtyczki. Masz go jako konektor w claude.ai, a Claude Code wczyta go sam, gdy zalogujesz się tym samym kontem. W terminalu pokaże go polecenie `/mcp`. W tym samym miejscu wyłącz dla tego projektu konektory, których kod nie potrzebuje, na przykład pocztę i kalendarz.

## Rytm

`/etap N` → plan do zatwierdzenia → praca na osobnej gałęzi → pull request i raport → wklejasz część „Dla pilota” do czatu z Claude → dostajesz ocenę i poprawiony następny krok.

Między etapami wpisz `/clear` albo zacznij nową sesję. Nowy etap w czystej rozmowie działa lepiej i zużywa mniej limitu.
