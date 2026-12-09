# Economics Tutor — plan rozwoju do 1.0

Stan: aktualizacja 0.6/0.8 — 35 lekcji, 70 rodzin zadań, 29 laboratoriów mikroekonomii, 207 fiszek PL/EN, 140 kroków, centrum egzaminacyjne i rysowanie wykresów. Zarządzanie jest odrębnym aktywnym kursem. Wersja 1.0 wymaga zamknięcia bramek jakości; nie jest oficjalnym podręcznikiem uczelni.

## Zasady produktu
- Focus Studio: zachować język wizualny Math Tutor / Granice ciągów. Polski jako pierwszy język; angielski terminologiczny, pełne EN później.
- Nauka na fizycznej kartce: zrozumienie → przykład → wykres (jeśli ma sens) → prowadzenie → wybór metody → samodzielna praktyka → interpretacja → powtórki.
- REUSE FIRST: korzystać z istniejących sprawdzonych treści i modeli; przed przeniesieniem kodu Math Tutor sprawdzić kontrakty, licencję i kompatybilność. Nie kopiować mechanizmów bez audytu.
- Bez kont, backendu, płatnych API i cyfrowego notatnika. Hosting GitHub Pages; minimalny koszt utrzymania. Materiały wykładowe i dane osobiste pozostają poza publicznym repo.
- Trzy przedmioty: Mikroekonomia i Zarządzanie (aktywne), Makroekonomia (plan). Oddzielne postępy. Makro rozwijać dopiero po otrzymaniu materiałów; nie przedstawiać pustego kursu jako gotowego.
- Priorytet: pełne pokrycie przesłanych wykładów 1–4 i karty B. Rozszerzenie podręcznikowe oznaczać osobno; po nowych wykładach aktualizować mapę źródeł.

## Program mikroekonomii
| Moduł | Zawartość | Stan |
|---|---|---|
| M01 Podstawy | rzadkość, alokacja, modele, mikro/makro, wartości realne, produktywność, GMP, koszt alternatywny | teoria + podstawowe ćwiczenia |
| M02 Rynek | popyt/podaż, osie, przesunięcia, statyka porównawcza, równowaga, ceny urzędowe | teoria + praktyka + laboratorium |
| M03 Elastyczności | cenowa, łukowa, utarg, dochodowa, mieszana, podaż, podatki | teoria + praktyka + laboratoria |
| M04 Konsument | budżet, preferencje, UK/UC, Gossen, KSS, optimum, efekty, Giffen/Veblen, popyt rynkowy | teoria + praktyka; dalsze modele do dodania |
| M05 Producent | produkcja, AP/MP, przychody skali, izokwanty/izokoszty, koszty, zysk | rozwinięta teoria, przykłady, ćwiczenia i laboratoria |
| M06 Struktury rynku | konkurencja, monopol, oligopol, teoria gier, konkurencja monopolistyczna | rozwinięta teoria, przykłady, ćwiczenia; dodatkowe modele w planie |
| M07 Dobrobyt i państwo | nadwyżki, podatki, subsydia, DWL, efekty zewnętrzne, dobra publiczne/wspólne, informacja | rozwinięta teoria, ćwiczenia i prowadzenie |
| M08 Zastosowania | rynki czynników, wymiana, ryzyko, zachowania; przykłady agrarne | rozwinięta teoria, ćwiczenia i prowadzenie |

M05–M08 to rozszerzenie z wiedzy ogólnopodręcznikowej, a nie deklaracja zakresu egzaminu. Dodatkowe tematy do analizy po nowych materiałach: decyzje międzyokresowe, dyskryminacja cenowa, równowaga ogólna, sprawiedliwość a efektywność, ekonomia informacji, podstawy dobrobytu. Zakres weryfikować z sylabusem.

## Backlog i bramki akceptacji
| ID | Priorytet | Zadanie / rezultat | Kryterium odbioru | Stan |
|---|---|---|---|---|
| ECO-001 | P0 | Aplikacja statyczna, core i karta B | 20 tematów, test 10 pkt, sprawdzanie odpowiedzi | wykonane |
| ECO-002 | P0 | Pages i CI | zgodny SHA wdrożenia, zielone CI | działa dla 0.2; weryfikować nowe SHA |
| ECO-003 | P0 | Prowadzenie krok po kroku | 35 tematów, 140 ocenianych kroków; pomoc nie jest sukcesem solo | implementacja gotowa, pełna regresja w toku |
| ECO-004 | P0 | Laboratoria bazowe | 8 modeli, obliczenia i punkty zgodne z funkcjami | wykonane; audyt wizualny w planie |
| ECO-005 | P0 | Pokrycie W1–W4 | 20 rozwiniętych lekcji, odniesienia do slajdów, słownik i przykłady; audyt slajd po slajdzie | treści dodane; audyt końcowy otwarty |
| ECO-006 | P0 | Bank zadań | min. 3 rzeczywiście odmienne rodziny na główną umiejętność, 3 poziomy, deterministyczne warianty; poprawne jednostki | częściowo |
| ECO-007 | P0 | Metody, interpretacja, diagnostyka | bank pytań, różne dystraktory, hipotezy błędów i zadania naprawcze | tryby i podstawowa diagnostyka gotowe; rozwijać |
| ECO-008 | P0 | Dowody i powtórki | wersjonowanie, osobne read/help/solo, unikalne warianty, terminy 1/3/7/14, utrwalenie tylko po rzeczywistych powtórkach, odporność na błędy zapisu | pierwsza wersja; dopracować |
| ECO-009 | P1 | Fiszki i teoria | definicje, wzory, interpretacja, pytania jednokrotne/wielokrotne, powtórka błędnych i nieznanych | 207 fiszek PL/EN, 87 pytań dodatkowych; dalszy bank teorii i powtórek otwarty |
| ECO-010 | P0 | UX i mobilność | 360/390/430 px, brak poziomego przewijania poza oznaczonymi tabelami, klawiatura, kontrast, reduced motion; nauka w 1–2 kliknięcia | częściowo |
| ECO-011 | P0 | Testy i audyt | niezależne orakle ekonomiczne, przeglądarkowe testy ścieżek, audyt każdego wykresu i przykładów, brak błędów konsoli | testy silnika; browser i audyt do domknięcia |
| ECO-012 | P0 | Stabilne 1.0 core | wszystkie bramki P0, dokumentacja ograniczeń, akceptacja właściciela, CI + Pages dla tej samej wersji | plan |
| ECO-013 | P0 | Wybór przedmiotu | Mikro aktywne, Makro uczciwie oznaczone plan; brak mieszania postępów | wykonane UI |
| ECO-014 | P1 | Rozbudowa M05–M08 | pełna teoria, przykłady, ćwiczenia, interpretacje, laboratoria, źródła | 15 rozbudowanych rozdziałów, 75 sekcji i generatory; audyt i dalsze rodziny w planie |
| ECO-015 | P1 | Laboratoria rozszerzone | GMP z punktem/technologią, utarg maksymalny, nadwyżki/DWL/subsydia, użyteczność, różne preferencje, Giffen, producent i koszty, monopol | 29 modeli mikro; testy modeli, pełny audyt wizualny otwarty |
| ECO-016 | P1 | Odczyt i rysowanie wykresów | zadania na przecięcia, równowagę, przesunięcia, wybór współrzędnych; poprawność skali | 4 typy odczytu i 6 typów rysowania, w tym przesunięcia D |
| ECO-017 | P1 | Sesje adaptacyjne | 10–15 min, priorytet zaległych powtórek i słabych umiejętności; brak kar za nieobecność | sesja 5 zadań według zaległości i historii; adaptacja trudności w planie |
| ECO-018 | P1 | Dane postępu | eksport/import JSON z walidacją i podglądem; kopia zapasowa; wielokartowość bez utraty danych | kopia JSON, walidacja, potwierdzenie, ostrzeżenie o starej karcie; atomowa synchronizacja w planie |
| ECO-019 | P1 | Architektura | wydzielić content, domain, generators, learning, UI, labs, tests; migracja do TS/React/Vite tylko z parytetem funkcji i zachowaniem Pages | wydzielone treści, silnik, style, dodatkowe modele, egzamin, słownik i rysowanie; UI i persistence do dalszej refaktoryzacji |
| ECO-020 | P2 | Offline/PWA | cache wersjonowany, aktualizacje bez utraty postępów, instalacja i działanie offline | plan |
| ECO-021 | P2 | Ściąga i wydruk | wyszukiwarka, słownik PL/EN, wydruk zestawów i oddzielnych kluczy, eksport PDF przez druk | 207 haseł PL/EN, centrum egzaminacyjne i osobny druk pytań/klucza; pełna ściąga nadal do rozszerzenia |
| ECO-022 | P2 | Makroekonomia | odrębne źródła, curriculum, modele i postępy; aktywacja dopiero po przygotowaniu treści | plan |
| ECO-023 | P1 | Pełne kompendium 1.x | pełne M05–M08, pokrycie wszystkich umiejętności, niezależna weryfikacja ekonomiczna | plan |

## Kolejność wykonania
1. Stabilizacja: ECO-005/006/007/008/010/011, testy przeglądarkowe, poprawki wyników i wykresów; nie rozszerzać zakresu kosztem poprawności.
2. Refaktoryzacja: ECO-019; utrzymać zgodność ze starym zapisem i testem karty B. Osobne PR-y; nie migrować automatycznie produkcji na niesprawdzony build.
3. Pogłębienie: ECO-014/015/016, generatory i pełne lekcje M05–M08. Każda nowa rodzina ma wzorcowe przypadki i niezależną kontrolę.
4. Utrwalanie: ECO-008/009/017/018, w tym ponowna nauka identycznego zadania bez sztucznego zwiększania mastery; zapewnić wystarczającą liczbę wariantów do ukończenia cyklu.
5. Wydanie: ECO-012; następnie PWA, druk i pełne kompendium 1.x. Makro osobnym torem.

## Standard jakości
- Definicje i założenia przed wzorem. Wyjaśnić każdy symbol, jednostkę, zakres i interpretację. Rozróżniać cały koszt przejścia i średni koszt jednostkowy; procenty i moduł; wartość nominalną i realną; zysk i utarg.
- Wykresy generowane z równań lub jawnie opisane jako schemat. Dodatnie ilości/ceny w dziedzinie, właściwe osie (P pionowa, Q pozioma), przecięcia i punkty na funkcji, spójność z tekstem i tabelą.
- Niepodzielne dobra: enumeracja dostępnych koszyków, w tym remisy i niewydany budżet. Nie narzucać równości UK/P jako uniwersalnej.
- Wynik błędny nie dowodzi konkretnego toku rozumowania. Podpowiedź nie zalicza pracy samodzielnej. Nie mylić liczby seedów z liczbą unikalnych zadań.
- Wersjonowane dane i migracje z testami. Nie usuwać danych ani nie zmieniać ustawień hostingu bez potrzeby.
- Release: testy silnika + smoke browser + ręczny audyt mobilny/dostępności + kontrola merytoryczna + zgodny SHA na CI/Pages.

## Aktualizacja 0.4
- 17 alternatywnych rodzin core i 15 rodzin rozszerzających; bazowe 20 zachowane. Liczba rodzin nie jest liczbą niezależnie zrecenzowanych zadań.
- 15 modeli laboratoryjnych; cztery tryby odczytu wykresów. 35 lekcji i rozdziałów, 139 sekcji rozszerzeń teorii. Przegląd materiałów pierwotnych i niezależna weryfikacja pozostają bramkami.
- Utrwalenie wymaga rzeczywistej powtórki po 14 dniach i min. trzech różnych zadań; kolejny odstęp 30 dni. Nie każdy temat ma jeszcze wystarczającą różnorodność.
- Sesja 5 zadań i kopia JSON. Ochrona starej karty oparta o porównanie zapisu, nie transakcja wielokartowa.

## Aktualizacja 0.5 — etap 1 (2026-12-07)
- ECO-003: 26 nowych przykładów prowadzonych, 109 nowych ocenianych kroków, łącznie 35 tematów i 140 kroków. Obsługa pytań wyboru i liczbowych. Zachowano dziewięć dotychczasowych ścieżek.
- Prowadzenie zawsze jest dowodem pracy z pomocą; przykłady nie są losowane. Testy pokrycia i Playwright wszystkich ścieżek dodane. Audyt źródłowy, rozbudowa generatorów, niezależna ocena dydaktyczna i końcowy release pozostają otwarte.

## Aktualizacja 0.5 — etap 2 (kandydat, 2026-12-07)
- ECO-AUDIT-001: [raport cząstkowy](ECO-AUDIT-001.md). Ponownie odczytano materiały W1–W4; 7 nowych sekcji teorii. Nie jest to ukończony audyt wszystkich slajdów i wykresów.
- ECO-006: 70 rodzin (18 nowych), 3 ustawienia poziomu; pełna jakościowa różnorodność poziomów nadal otwarta.
- ECO-009: 110 fiszek, 60 pytań sytuacyjnych + 12 metod + 15 pytań rozdziałów. Powtórka nieznanych fiszek w ramach sesji.
- ECO-017: początkowa adaptacja trudności sesji na podstawie samodzielnych rozwiązań i etapu powtórki.
- 25 grup asercji sprawdzonych w JS. Właściwe CI i browser pozostają bramkami akceptacji. Wdrożenie 0.5 etapu 1 zachowano na main do akceptacji kandydata.

## ECO-015 — rozszerzenie laboratoriów
Kandydat: 29 modeli (15 wcześniejszych + 14 nowych); niezależne testy modeli i kontrola zakresów współrzędnych. Giffen jest przykładem z twardym ograniczeniem żywieniowym; nie ogólną funkcją użyteczności. Pełny audyt wizualny nadal wymagany.

## ECO-021 / egzaminowanie
Kandydat: centrum egzaminacyjne (5/10/20 zadań, poprawa tematów błędów, zakres/dział, teoria/obliczenia, klucz po zakończeniu, druk pytań i klucza osobno). Karta B zachowana. Wyniki treningowe, nie oficjalne egzaminy. Licznik czasu w planie.

## Słownik PL/EN
Kandydat: 207 odrębnych haseł PL/EN z definicjami i odnośnikami do wszystkich 35 tematów. Fiszki wykorzystują nowy słownik (zastępują poprzedni bank 110 kart; dawne definicje pozostają w lekcjach). Nie jest to pełne tłumaczenie interfejsu ani kursu.

## ECO-016 — rysowanie wykresów
Sześć typów zadań (D, S, budżet, równowaga, GMP, przesunięcie D), klik/dotyk i dokładne pola współrzędnych, wzorzec dopiero po sprawdzeniu, niezależne testy równań. Nie nalicza mastery.

## 2026-12-08 — ECO-005, pogłębienie 20 lekcji
Kandydat: 20 autorskich sekcji z konkretnymi rachunkami i interpretacją; 91 sekcji core + 75 rozszerzeń = 166. Pokrycie wszystkich 20 tematów podstawowych, zachowanie identyfikatorów i dotychczasowych ścieżek. Test strukturalny i kontrola wybranych obliczeń; niezależny audyt źródłowy, wizualny i rozbudowa banku rodzin nadal otwarte.

## ECO-AUDIT-002 — 2026-12-08
Kandydat: 197 sekcji mikroekonomii (107 core + 90 rozszerzeń). Integracja 15 sekcji PR #11 i 16 uzupełnień (14 tekstowych i 2 po oględzinach wykresów W2/W4). [Mapa pokrycia](ECO-AUDIT-002.md). Zarządzanie 4.0 zachowane. Kontrola grafik i pełna zgodność egzaminacyjna nadal otwarte.

## ECO-AUDIT-003 — uzupełnienie materiałów i praktyki (2026-12-08)
Mikroekonomia: 197 sekcji teorii, 90 rodzin zadań (20 nowych dla W1–W4), 31 laboratoriów (produkcja niepodjęta i błogostan). Obejrzano źródłowe wykresy W1–W4; raport ECO-AUDIT-002, aktualizacja 003. Zarządzanie: 80 lekcji, 270 sekcji (39 nowych), 311 fiszek, 250 pytań ABCD, 101 pytań otwartych, 18 laboratoriów i 5 symulacji wieloetapowych, w tym 4 rundy kadrowe z końcowym projektem struktury i 4 rundy motywowania H/M. Zintegrowano pełniejsze modele i treści PR #14. Dane ćwiczeń autorskie; nie odtworzono oryginalnych kart. Zachowano ID i zapis postępów. Pełna zgodność karty B z oryginalnym zdjęciem, szczegółowe klasyfikacje książkowe i ręczna ocena wszystkich wariantów wykresów pozostają otwarte. Bez deklaracji 100% pokrycia egzaminu.

## 2026-12-09 — karta B, gotowość do nauki
Ponownie sprawdzono drukowaną kartę B z oryginalnej fotografii (5 zadań, 10 pkt). Uzupełniono wzór elastyczności i warunek konsumenta; rozróżnienie kosztu całkowitego i jednostkowego. Losowane kolokwia zachowują strukturę kompetencji karty, w tym klasyfikację punktu GMP i wybór dwóch ilości koszyka. Oryginał nie jest publikowany. Testy 315 kombinacji. W1–W4 mają mapę pokrycia tekstowego i graficznego; nie deklarujemy pełnej recenzji wszystkich wariantów. Zarządzanie zachowane z PR #15. PWA i dalsza rozbudowa nie są warunkiem rozpoczęcia nauki.

## ECO-FINAL — uzupełnienie klasyfikacji kultury (2026-12-09)
Zarządzanie: 80 lekcji, 289 sekcji (270 + 19), 321 fiszek, 250 ABCD, 101 otwartych, 18 laboratoriów, 5 symulacji i 7 schematów. Uzupełniono szczegółowe klasyfikacje książkowe, 7S, reakcje na zmianę i źródła oporu. Wcześniejsza liczba 271 sekcji była niezgodna z danymi. Mikroekonomia: 197 sekcji, 90 rodzin, 31 laboratoriów; karta B zweryfikowana w PR #16. [Mapa pokrycia](MANAGEMENT-COVERAGE.md). Główne zagadnienia dostępnego zakresu opracowane; brak gwarancji kompletności egzaminacyjnej, pełnego niezależnego audytu i ręcznego odbioru na urządzeniu użytkownika. Nie zmieniano danych zapisu.

## ZAR-FINAL-AUDIT — końcowe uzupełnienie Zarządzania

80 lekcji / 291 sekcji / 325 fiszek / 270 ABCD / 109 otwartych / 18 laboratoriów / 5 symulacji / 7 schematów. Dodatkowe pytania sprawdzają rozróżnienia w ostatnio rozszerzonych lekcjach W7. Kryteria wydania: CI, browser smoke, publikacja zgodnego SHA, ręczny odbiór na telefonie. Dalsza rozbudowa po nowych materiałach albo stwierdzeniu konkretnego braku; otwarte pozostają pełna niezależna recenzja każdego źródła i odbiór użytkownika. Mikroekonomia bez zmian.
