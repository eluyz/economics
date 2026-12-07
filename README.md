# Economics · Mikroekonomia od zera

Interaktywny kurs po polsku, inspirowany Focus Studio, Math Tutor i Matematyka od zera (Granice ciągów). Zakres pierwszej wersji: wykłady 1–4, z naciskiem na kartę B. Materiały są autorskim opracowaniem; pliki źródłowe wykładów nie są publikowane.

## Uruchomienie

Pobierz `index.html` i otwórz go w przeglądarce albo uruchom lokalny serwer:
```sh
python -m http.server 8000
```
Otwórz http://localhost:8000. Bez instalowania pakietów, konta, backendu i API. W przypadku hostowania na GitHub Pages wybierz Settings → Pages → Deploy from a branch → main → / (root) → Save. Adres po skutecznym wdrożeniu: https://eluyz.github.io/economics/ . Sam zapis w repozytorium nie oznacza aktywnego wdrożenia.

## Nauka

- 20 krótkich lekcji: podstawy ekonomii, GMP, rynek i ceny urzędowe, elastyczności, konsument.
- Przykłady, wzory, pułapki, krok po kroku, samodzielna praktyka. Zmieniane parametry w zadaniach liczbowych; pytania teoretyczne są na razie stałe lub mają niewiele wariantów.
- 8 laboratoriów: GMP, popyt/podaż, elastyczność łukowa, budżet, optimum dóbr niepodzielnych, krzywe obojętności, dekompozycja Hicksa i podatek.
- Karta B i generowane testy 5 zadań / 10 pkt; klucz po zakończeniu.
- Ściąga i lokalne postępy. Przeczytanie lekcji, odpowiedzi z pomocą i samodzielny sukces są rozdzielone. Powtórki 1/3/7/14 dni; kolejne sukcesy przed terminem nie przyspieszają cyklu.

## Kontrola

```sh
node --test tests/engine.test.cjs
```

Testy silnika sprawdzają wzorcowe przypadki, walidację, warianty i podstawowe własności ekonomiczne. Potrzebne pozostają testy przeglądarkowe, dostępności, wyświetlania na telefonie i potwierdzenie wdrożenia.

## Ograniczenia MVP

- Tylko język polski, bez kont i synchronizacji między urządzeniami; wiele kart może nadpisać zapis. Historia nie jest certyfikatem opanowania.
- Wyniki całkowite sprawdzane dokładnie; dla pozostałych liczb tolerancja ±0,005; wyniki i punktacja treningowe. Warianty nie są niezależnie recenzowane indywidualnie.
- 9 głównych tematów ma 31 ocenianych etapów obliczeń; pozostałe korzystają z odsłaniania rozwiązania. Laboratorium Giffena jeszcze nie istnieje. Modele konsumenta U=X·Y dotyczą dóbr podzielnych normalnych; nie przedstawiają wszystkich preferencji.
- Zakres nie stanowi gwarancji kompletności oficjalnego egzaminu.
