# Economics Tutor · Focus Studio

Interaktywny kurs po polsku, inspirowany Focus Studio, Math Tutor i Matematyka od zera (Granice ciągów). Zakres pierwszej wersji: wykłady 1–4, z naciskiem na kartę B. Materiały są autorskim opracowaniem; pliki źródłowe wykładów nie są publikowane.

## Uruchomienie

Pobierz całe repozytorium (HTML, CSS i wszystkie lokalne pliki JS) i otwórz stronę w przeglądarce albo uruchom lokalny serwer:
```sh
python -m http.server 8000
```
Otwórz http://localhost:8000. Bez instalowania pakietów, konta, backendu i API. W przypadku hostowania na GitHub Pages wybierz Settings → Pages → Deploy from a branch → main → / (root) → Save. Adres po skutecznym wdrożeniu: https://eluyz.github.io/economics/ . Sam zapis w repozytorium nie oznacza aktywnego wdrożenia.

## Nauka

- 20 rozbudowanych lekcji (71 sekcji) w zakresie wykładów 1–4, 15 uzupełniających rozdziałów (75 dodatkowych sekcji) z przykładami, pytaniami i generatorami. Przeszukiwalne kompendium. Mikroekonomia, Makroekonomia i Zarządzanie aktywne.
- Przykłady, wzory, pułapki, krok po kroku, samodzielna praktyka. 70 rodzin bazowych i alternatywnych (20 podstawowych + 17 dodatkowych + 15 rozszerzających + 18 nowych); parametry zmieniane deterministycznie, niektóre teoretyczne rodziny mają małą liczbę wariantów. Czytanie wykresów: 4 typy; rysowanie wykresów: 6 typów z punktami wprowadzanymi kliknięciem, dotykiem lub klawiaturą.
- 29 laboratoriów mikroekonomii: 15 wcześniejszych i 14 dodatkowych modeli (użyteczność, elastyczność punktowa, sumowanie popytu, Engel, ścieżka dochodu, Giffen, subsydium, izokwanta, efekty zewnętrzne, handel, ryzyko, Cournot, symulator firmy, przesunięcia krzywych).
- Karta B i generowane kolokwia 5 zadań / 10 pkt; centrum egzaminacyjne 5/10/20 zadań z filtrem działu, teorii/obliczeń i poprawą tematów błędów; osobne wyniki i wydruk pytań oraz klucza.
- 12 pytań wyboru metody, 60 pytań sytuacyjnych, 207 fiszek PL/EN i przeszukiwalny słownik, dziennik błędów i podstawowe dowody opanowania różnych wariantów.
- Ściąga i lokalne postępy. Przeczytanie lekcji, odpowiedzi z pomocą i samodzielny sukces są rozdzielone. Powtórki 1/3/7/14 dni, następnie 30 dni; kolejne sukcesy przed terminem nie przyspieszają cyklu. Sesja 5 zadań według zaległości i postępów. Eksport/import kopii JSON z walidacją i potwierdzeniem zastąpienia danych.

## Kontrola

```sh
node --test tests/*.test.cjs
```

Testy silnika sprawdzają wzorcowe przypadki, walidację, warianty i podstawowe własności ekonomiczne. Testy przeglądarkowe smoke są w osobnym workflow; ręczny audyt dostępności, wyświetlania na telefonie i kontrola wdrożenia pozostają bramkami wydania.

## Ograniczenia MVP

- Interfejs i lekcje po polsku, terminologia PL/EN; bez kont i synchronizacji między urządzeniami; wykrywanie nieaktualnego zapisu w innej karcie blokuje zwykły zapis, lecz nie gwarantuje atomowej synchronizacji równoczesnych zapisów. Historia nie jest certyfikatem opanowania.
- Wyniki całkowite sprawdzane dokładnie; dla pozostałych liczb tolerancja ±0,005; wyniki i punktacja treningowe. Warianty nie są niezależnie recenzowane indywidualnie. Trzy poziomy nie oznaczają trzech niezależnych metod w każdej rodzinie.
- Wszystkie 35 tematów ma 140 ocenianych kroków; są to ustalone przykłady, nie losowane ścieżki prowadzone. Laboratorium Giffena ilustruje mechanizm przy dodatkowym twardym ograniczeniu żywieniowym; nie jest ogólnym modelem preferencji. Modele konsumenta U=X·Y dotyczą dóbr podzielnych normalnych; nie przedstawiają wszystkich preferencji.
- Rozdziały dodatkowe mają rozwiniętą teorię i generatory; wymagają dalszej niezależnej recenzji oraz dodatkowych rodzin. Quizy metody, scenariuszy i fiszek nie podnoszą mastery. W tematach o małej liczbie różnych zadań pełne opanowanie nie jest jeszcze osiągalne.
- Zakres nie stanowi gwarancji kompletności oficjalnego egzaminu.

## Plan rozwoju

[Kompletny roadmap i kryteria odbioru](docs/ROADMAP.md).

## Aktualizacja dydaktyczna 0.5 (etap 1)

Wszystkie 35 tematów otrzymało prowadzone przykłady (140 ocenianych etapów liczbowych i teoretycznych). Prowadzenie nadal liczy się jako nauka z pomocą, nie jako samodzielny sukces. Pełny audyt źródeł i rozbudowa rodzin zadań pozostają otwarte.

## Historia: aktualizacja 0.5 — etap 2

- 70 rodzin ćwiczeń (52 wcześniejsze + 18 nowych), dodatkowe przypadki wiążących i niewiążących cen urzędowych, jednostkowej elastyczności, punktowej elastyczności, kosztów i dobrobytu. Nie oznacza to 70 odrębnych metod na każdym poziomie.
- 35 tematów, 146 sekcji teorii (71 podstawowych + 75 uzupełniających), 140 prowadzonych kroków, 15 laboratoriów.
- 110 kart definicyjnych i powtórka nieznanych w sesji; 60 scenariuszy, 12 pytań wyboru metody i 15 pytań rozdziałów rozszerzających (87 łącznie).
- Adaptacja sesji do trzech ustawień trudności na podstawie historii. Wciąż nie każdy generator ma trzy jakościowo odmienne metody.
- Raport: [ECO-AUDIT-001](docs/ECO-AUDIT-001.md). Niezależny audyt pełnej zawartości i skrajnych parametrów wszystkich wykresów pozostaje otwarty. Bez zmiany schematu danych postępu ani hostingu.

## Zarządzanie — kurs 1.0

31 lekcji w siedmiu modułach wykładowych, 62 autorskie pytania ABCD z wyjaśnieniami, fiszki, wyszukiwarka, powtórki ostatnich błędów, test do 20 pytań z kluczem po zakończeniu, 7 pytań otwartych i 3 uproszczone laboratoria (wąskie gardło, rozpiętość/zasięg, kontrola wadliwości i kosztów). Osobny klucz localStorage `economics-management-v1` nie modyfikuje zapisów mikroekonomii. Pytania są stałe, kolejność i odpowiedzi losowane; powtórki nie mają jeszcze harmonogramu SRS ani eksportu/importu. Źródła: wykłady 1–7, sylabus, teoria ćwiczeń 1–6, wybrane treści rozdziałów 3–4 książki o kulturze. Nie publikujemy plików źródłowych, nazw uczelni ani danych prowadzącego. Symulacje są autorskie, nie są wiernymi kopiami gier zajęciowych. Kurs wymaga dalszej recenzji dydaktycznej.

## Aktualizacja 0.6/0.8 — laboratoria, egzaminy, słownik i wykresy

Silnik `micro-engine.js`, dane `micro-lessons.js`, `app.css` i nowe modele `micro-labs.js`, `micro-assessment.js`, `micro-glossary.js`, `micro-draw.js` są osobnymi modułami. Zarządzanie zachowuje oddzielne postępy. Nie zmieniano hostingu, kluczy zapisu ani istniejących danych. Pełny audyt wizualny, merytoryczny, PWA i rozszerzenie generatorów pozostają otwarte. Wersja nie jest wydaniem 1.0.

## Zarządzanie — kurs 2.0

56 lekcji w siedmiu modułach, 159 sekcji teorii, 221 fiszek (w tym 62 zachowane karty poprzedniej wersji), 112 pytań ABCD, 63 pytania otwarte i 12 laboratoriów. Lekcje mają podsekcje, przykład, rozróżnienia, słownik i pytanie do samodzielnego przypomnienia. Tryb czytania ukrywa nawigację przedmiotową i boczną; ostatnia lekcja zapisywana lokalnie. Fiszki można filtrować po module/lekcji, wybrać wielkość sesji i wrócić do kart znanych lub wymagających powtórki. Istniejące ID lekcji, pytań i 62 kart zachowano. Klucz postępów bez zmian. Nowe laboratoria: koszt skali, produktywność, Lean push/pull, macierz decyzji, wartość oczekiwana, Vroom, Yerkes–Dodson, siatka kierownicza, budżet kontroli. Każdy model zawiera założenia i ograniczenia; symulacje nie są kopiami ćwiczeń. Rozszerzenia podręcznikowe są oznaczone. Brak kont i synchronizacji, kalendarza powtórek oraz gwarancji kompletności egzaminacyjnej.

## Mikroekonomia — nauka w krótkich sesjach (kandydat)

130 pytań sytuacyjnych (70 nowych, po dwa na każdy temat), 35 autorskich pytań otwartych z modelowymi odpowiedziami w lekcjach i osobnym trybie. Bank dodatkowy: 157 pytań (130 sytuacyjnych + 12 metod + 15 rozdziałów). Fiszki i quizy: wybór działu/tematu, 5/10/20 lub cały zakres, powtórka nieznanych kart i błędnych pytań. Samoocena nie zwiększa mastery. Zarządzanie 2.0 pozostaje bez zmian.

## Zarządzanie — kurs 3.0

66 lekcji, 189 sekcji, 251 fiszek, 132 ABCD, 73 pytania otwarte. Dodatkowo 7 schematów organizacyjnych z wyborem stanowiska i opisem relacji, 2 symulacje wieloetapowe oraz powtórki interwałowe (1/3/7/14/30/60 dób, błędna karta po 10 min). Dane wcześniejsze zachowane; starsze oceny kart bez daty nie otrzymują wymyślonej historii i są gotowe do ponownego zaplanowania. Interwały to czas upływający, nie lokalna północ. Symulacje autorskie; brak synchronizacji urządzeń i gwarancji kompletności egzaminacyjnej.

## Mikroekonomia — pogłębione lekcje podstawowe (ECO-005)

20 nowych sekcji z przykładami i interpretacją (po jednej na każdy temat podstawowy): 91 sekcji core i 75 rozszerzeń, 166 łącznie. Między innymi: koszt krańcowy wyboru, realna dynamika dochodu, odwrotna funkcja popytu, równowaga bez wymiany, dwa przesunięcia rynku, klin podatkowy, rozwiązania narożne i kompensacja Hicksa/Slutsky’ego. Treści autorskie; nie zmieniają identyfikatorów, generatorów, punktacji ani postępów. Pełny audyt źródłowy pozostaje otwarty.

## Zarządzanie — kurs 4.0

80 lekcji, 231 sekcji, 307 fiszek, 250 pytań ABCD (132 podstawowe, 63 średnie, 55 trudne), 101 pytań otwartych. 18 laboratoriów, 3 symulacje wieloetapowe i 7 schematów organizacyjnych. Rozszerzenie obejmuje metodykę sześciu ćwiczeń: pomiar Order Flow, przydział pracowników do operacji, reguły zamówień, plan kwartalny, kompetencje kadry, H/M i kontrolę z punktacją. Dane, scenariusze i karty są autorskie; nie publikujemy oryginalnych zestawów. Próbne egzaminy 10/20/40, poziomy, krótkie sesje, porównania, plan i analiza słabych stron, eksport/import JSON z walidacją i potwierdzeniem zastąpienia. Klucz postępów i dotychczasowe identyfikatory zachowane. Brak kont i synchronizacji. Nie deklarujemy 100% pokrycia egzaminacyjnego.

## ECO-AUDIT-002 — 2026-12-08
Kandydat: 197 sekcji mikroekonomii (107 core + 90 rozszerzeń). Integracja 15 sekcji PR #11 i 16 uzupełnień (14 tekstowych i 2 po oględzinach wykresów W2/W4). [Mapa pokrycia](docs/ECO-AUDIT-002.md). Zarządzanie 4.0 zachowane. Kontrola grafik i pełna zgodność egzaminacyjna nadal otwarte.

## ECO-AUDIT-003 — uzupełnienie materiałów i praktyki (2026-12-08)
Mikroekonomia: 197 sekcji teorii, 90 rodzin zadań (20 nowych dla W1–W4), 31 laboratoriów (produkcja niepodjęta i błogostan). Obejrzano źródłowe wykresy W1–W4; raport ECO-AUDIT-002, aktualizacja 003. Zarządzanie: 80 lekcji, 270 sekcji (39 nowych), 311 fiszek, 250 pytań ABCD, 101 pytań otwartych, 18 laboratoriów i 5 symulacji wieloetapowych, w tym 4 rundy kadrowe z końcowym projektem struktury i 4 rundy motywowania H/M. Zintegrowano pełniejsze modele i treści PR #14. Dane ćwiczeń autorskie; nie odtworzono oryginalnych kart. Zachowano ID i zapis postępów. Pełna zgodność karty B z oryginalnym zdjęciem, szczegółowe klasyfikacje książkowe i ręczna ocena wszystkich wariantów wykresów pozostają otwarte. Bez deklaracji 100% pokrycia egzaminu.

## ECO-FINAL — uzupełnienie klasyfikacji kultury (2026-12-09)
Zarządzanie: 80 lekcji, 289 sekcji (270 + 19), 321 fiszek, 250 ABCD, 101 otwartych, 18 laboratoriów, 5 symulacji i 7 schematów. Uzupełniono szczegółowe klasyfikacje książkowe, 7S, reakcje na zmianę i źródła oporu. Wcześniejsza liczba 271 sekcji była niezgodna z danymi. Mikroekonomia: 197 sekcji, 90 rodzin, 31 laboratoriów; karta B zweryfikowana w PR #16. [Mapa pokrycia](docs/MANAGEMENT-COVERAGE.md). Główne zagadnienia dostępnego zakresu opracowane; brak gwarancji kompletności egzaminacyjnej, pełnego niezależnego audytu i ręcznego odbioru na urządzeniu użytkownika. Nie zmieniano danych zapisu.

## ZAR-FINAL-AUDIT — Zarządzanie, uzupełnienie końcowe

80 lekcji, 291 sekcji teorii, 325 fiszek, 270 ABCD (132 podstawowe, 73 średnie, 65 trudnych), 109 otwartych, 18 laboratoriów, 5 symulacji wieloetapowych, 7 schematów. Uzupełniono praktykę dotyczącą klasyfikacji kultury, zmiany, oporu i zaufania, bez zmiany dotychczasowych ID ani postępów. [Mapa pokrycia i ograniczenia](docs/MANAGEMENT-COVERAGE.md). Dane autorskie; nie jest to gwarancja kompletności egzaminu.

## Makroekonomia — kurs podręcznikowy 1.0 (kandydat)

18 działów, 54 krótkie lekcje z przykładami i pułapkami, 162 fiszki (3 na lekcję), 54 autorskie pytania ABCD z wyjaśnieniami, 54 pytania otwarte/obliczeniowe z odpowiedziami, 18 laboratoriów (6 z wykresami), 5 scenariuszy po 3 rundy, wyszukiwarka PL/EN, ściąga i powtórki interwałowe. Osobna strona `macro.html` używa wspólnego `app.css` i osobnego klucza `economics-macro-v1`. Brak zmian w kluczach pozostałych przedmiotów. Zakres podręcznikowy, bez aktualnych materiałów egzaminacyjnych. [Mapa i plan rozwoju](docs/MACRO-COVERAGE.md). Nie deklarujemy kompletności egzaminacyjnej ani niezależnego audytu. Bez kont i synchronizacji.

### MACRO-002 — rozwinięcie dydaktyczne
Dodano 18 pogłębionych sekcji (po jednej na dział), 16 rodzin zadań liczbowych po 20 indeksów wariantów, automatyczną kontrolę wyniku i odsłaniane rozwiązania. Test smoke rozszerzono o rzeczywistą nawigację makro, widoki i zapis. Wyniki pełnej regresji wymagają potwierdzenia na aktualnym HEAD.

## MACRO-003 — materiały tematyczne
78 lekcji, 234 fiszki, 78 ABCD i 78 otwartych, 22 działy. 24 nowe lekcje na podstawie czterech prezentacji. [Mapa pokrycia i plan](docs/MACRO-SLIDES-COVERAGE.md). Dotychczasowe ID zachowane. Pierwsze pokrycie tematyczne; pełny audyt grafik i danych do wykonania.

MACRO-003: dodatkowo 6 laboratoriów (24 łącznie) z wykresami, w tym model IS–LM z Lsa i model Romera.
