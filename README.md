# Economics Tutor · Focus Studio

Interaktywny kurs po polsku, inspirowany Focus Studio, Math Tutor i Matematyka od zera (Granice ciągów). Zakres pierwszej wersji: wykłady 1–4, z naciskiem na kartę B. Materiały są autorskim opracowaniem; pliki źródłowe wykładów nie są publikowane.

## Uruchomienie

Pobierz repozytorium (w szczególności `index.html`, `course-content.js`, `extra-practice.js`, `management-content.js`, `management-labs.js` i `management.js`) i otwórz stronę w przeglądarce albo uruchom lokalny serwer:
```sh
python -m http.server 8000
```
Otwórz http://localhost:8000. Bez instalowania pakietów, konta, backendu i API. W przypadku hostowania na GitHub Pages wybierz Settings → Pages → Deploy from a branch → main → / (root) → Save. Adres po skutecznym wdrożeniu: https://eluyz.github.io/economics/ . Sam zapis w repozytorium nie oznacza aktywnego wdrożenia.

## Nauka

- 20 rozbudowanych lekcji (64 sekcje) w zakresie wykładów 1–4, 15 uzupełniających rozdziałów (75 dodatkowych sekcji) z przykładami, pytaniami i generatorami. Przeszukiwalne kompendium. Mikroekonomia i Zarządzanie aktywne, Makroekonomia oznaczona jako przyszły kurs.
- Przykłady, wzory, pułapki, krok po kroku, samodzielna praktyka. 52 rodziny bazowe i alternatywne (20 podstawowych + 17 dodatkowych + 15 rozszerzających); parametry zmieniane deterministycznie, niektóre teoretyczne rodziny mają małą liczbę wariantów. Czytanie wykresów: popyt, równowaga, GMP, budżet.
- 15 laboratoriów (w tym 7 nowych modeli): GMP, popyt/podaż, elastyczność łukowa, budżet, optimum dóbr niepodzielnych, krzywe obojętności, dekompozycja Hicksa, podatek, maksymalizacja utargu, dobrobyt, produkcja, koszty, monopol, preferencje i GMP z technologią.
- Karta B i generowane testy 5 zadań / 10 pkt; klucz po zakończeniu.
- 12 pytań wyboru metody, 25 pytań sytuacyjnych, 60 fiszek definicyjnych, dziennik błędów i podstawowe dowody opanowania różnych wariantów.
- Ściąga i lokalne postępy. Przeczytanie lekcji, odpowiedzi z pomocą i samodzielny sukces są rozdzielone. Powtórki 1/3/7/14 dni, następnie 30 dni; kolejne sukcesy przed terminem nie przyspieszają cyklu. Sesja 5 zadań według zaległości i postępów. Eksport/import kopii JSON z walidacją i potwierdzeniem zastąpienia danych.

## Kontrola

```sh
node --test tests/*.test.cjs
```

Testy silnika sprawdzają wzorcowe przypadki, walidację, warianty i podstawowe własności ekonomiczne. Testy przeglądarkowe smoke są w osobnym workflow; ręczny audyt dostępności, wyświetlania na telefonie i kontrola wdrożenia pozostają bramkami wydania.

## Ograniczenia MVP

- Tylko język polski, bez kont i synchronizacji między urządzeniami; wykrywanie nieaktualnego zapisu w innej karcie blokuje zwykły zapis, lecz nie gwarantuje atomowej synchronizacji równoczesnych zapisów. Historia nie jest certyfikatem opanowania.
- Wyniki całkowite sprawdzane dokładnie; dla pozostałych liczb tolerancja ±0,005; wyniki i punktacja treningowe. Warianty nie są niezależnie recenzowane indywidualnie. Trzy poziomy nie oznaczają trzech niezależnych metod w każdej rodzinie.
- Wszystkie 35 tematów ma 140 ocenianych kroków; są to ustalone przykłady, nie losowane ścieżki prowadzone. Laboratorium Giffena jeszcze nie istnieje. Modele konsumenta U=X·Y dotyczą dóbr podzielnych normalnych; nie przedstawiają wszystkich preferencji.
- Rozdziały dodatkowe mają rozwiniętą teorię i generatory; wymagają dalszej niezależnej recenzji oraz dodatkowych rodzin. Quizy metody, scenariuszy i fiszek nie podnoszą mastery. W tematach o małej liczbie różnych zadań pełne opanowanie nie jest jeszcze osiągalne.
- Zakres nie stanowi gwarancji kompletności oficjalnego egzaminu.

## Plan rozwoju

[Kompletny roadmap i kryteria odbioru](docs/ROADMAP.md).

## Aktualizacja dydaktyczna 0.5 (etap 1)

Wszystkie 35 tematów otrzymało prowadzone przykłady (140 ocenianych etapów liczbowych i teoretycznych). Prowadzenie nadal liczy się jako nauka z pomocą, nie jako samodzielny sukces. Pełny audyt źródeł i rozbudowa rodzin zadań pozostają otwarte.

## Zarządzanie — kurs 1.0

31 lekcji w siedmiu modułach wykładowych, 62 autorskie pytania ABCD z wyjaśnieniami, fiszki, wyszukiwarka, powtórki ostatnich błędów, test do 20 pytań z kluczem po zakończeniu, 7 pytań otwartych i 3 uproszczone laboratoria (wąskie gardło, rozpiętość/zasięg, kontrola wadliwości i kosztów). Osobny klucz localStorage `economics-management-v1` nie modyfikuje zapisów mikroekonomii. Pytania są stałe, kolejność i odpowiedzi losowane; powtórki nie mają jeszcze harmonogramu SRS ani eksportu/importu. Źródła: wykłady 1–7, sylabus, teoria ćwiczeń 1–6, wybrane treści rozdziałów 3–4 książki o kulturze. Nie publikujemy plików źródłowych, nazw uczelni ani danych prowadzącego. Symulacje są autorskie, nie są wiernymi kopiami gier zajęciowych. Kurs wymaga dalszej recenzji dydaktycznej.

## Zarządzanie — kurs 2.0

56 lekcji w siedmiu modułach, 159 sekcji teorii, 221 fiszek (w tym 62 zachowane karty poprzedniej wersji), 112 pytań ABCD, 63 pytania otwarte i 12 laboratoriów. Lekcje mają podsekcje, przykład, rozróżnienia, słownik i pytanie do samodzielnego przypomnienia. Tryb czytania ukrywa nawigację przedmiotową i boczną; ostatnia lekcja zapisywana lokalnie. Fiszki można filtrować po module/lekcji, wybrać wielkość sesji i wrócić do kart znanych lub wymagających powtórki. Istniejące ID lekcji, pytań i 62 kart zachowano. Klucz postępów bez zmian. Nowe laboratoria: koszt skali, produktywność, Lean push/pull, macierz decyzji, wartość oczekiwana, Vroom, Yerkes–Dodson, siatka kierownicza, budżet kontroli. Każdy model zawiera założenia i ograniczenia; symulacje nie są kopiami ćwiczeń. Rozszerzenia podręcznikowe są oznaczone. Brak kont i synchronizacji, kalendarza powtórek oraz gwarancji kompletności egzaminacyjnej.
