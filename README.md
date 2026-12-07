# Economics Tutor · Focus Studio

Interaktywny kurs po polsku, inspirowany Focus Studio, Math Tutor i Matematyka od zera (Granice ciągów). Zakres pierwszej wersji: wykłady 1–4, z naciskiem na kartę B. Materiały są autorskim opracowaniem; pliki źródłowe wykładów nie są publikowane.

## Uruchomienie

Pobierz repozytorium (w szczególności `index.html` i `course-content.js`) i otwórz stronę w przeglądarce albo uruchom lokalny serwer:
```sh
python -m http.server 8000
```
Otwórz http://localhost:8000. Bez instalowania pakietów, konta, backendu i API. W przypadku hostowania na GitHub Pages wybierz Settings → Pages → Deploy from a branch → main → / (root) → Save. Adres po skutecznym wdrożeniu: https://eluyz.github.io/economics/ . Sam zapis w repozytorium nie oznacza aktywnego wdrożenia.

## Nauka

- 20 rozbudowanych lekcji (64 sekcje) w zakresie wykładów 1–4, 15 uzupełniających rozdziałów z przykładami i pytaniami. Przeszukiwalne kompendium. Mikroekonomia aktywna, Makroekonomia oznaczona jako przyszły kurs.
- Przykłady, wzory, pułapki, krok po kroku, samodzielna praktyka. Zmieniane parametry w zadaniach liczbowych; pytania teoretyczne są na razie stałe lub mają niewiele wariantów.
- 8 laboratoriów: GMP, popyt/podaż, elastyczność łukowa, budżet, optimum dóbr niepodzielnych, krzywe obojętności, dekompozycja Hicksa i podatek.
- Karta B i generowane testy 5 zadań / 10 pkt; klucz po zakończeniu.
- 12 pytań wyboru metody, 25 pytań sytuacyjnych, 60 fiszek definicyjnych, dziennik błędów i podstawowe dowody opanowania różnych wariantów.
- Ściąga i lokalne postępy. Przeczytanie lekcji, odpowiedzi z pomocą i samodzielny sukces są rozdzielone. Powtórki 1/3/7/14 dni; kolejne sukcesy przed terminem nie przyspieszają cyklu.

## Kontrola

```sh
node --test tests/*.test.cjs
```

Testy silnika sprawdzają wzorcowe przypadki, walidację, warianty i podstawowe własności ekonomiczne. Testy przeglądarkowe smoke są w osobnym workflow; ręczny audyt dostępności, wyświetlania na telefonie i kontrola wdrożenia pozostają bramkami wydania.

## Ograniczenia MVP

- Tylko język polski, bez kont i synchronizacji między urządzeniami; wiele kart może nadpisać zapis. Historia nie jest certyfikatem opanowania.
- Wyniki całkowite sprawdzane dokładnie; dla pozostałych liczb tolerancja ±0,005; wyniki i punktacja treningowe. Warianty nie są niezależnie recenzowane indywidualnie.
- 9 głównych tematów ma 31 ocenianych etapów obliczeń; pozostałe korzystają z odsłaniania rozwiązania. Laboratorium Giffena jeszcze nie istnieje. Modele konsumenta U=X·Y dotyczą dóbr podzielnych normalnych; nie przedstawiają wszystkich preferencji.
- Rozdziały dodatkowe są wprowadzeniami, nie pełnymi kursami z generatorami. Quizy metody, scenariuszy i fiszek nie podnoszą mastery. W tematach o małej liczbie różnych zadań pełne opanowanie nie jest jeszcze osiągalne.
- Zakres nie stanowi gwarancji kompletności oficjalnego egzaminu.

## Plan rozwoju

[Kompletny roadmap i kryteria odbioru](docs/ROADMAP.md).
