# Economics Tutor — plan rozwoju do 1.0

Stan: 0.3 — kurs podstawowy, rozszerzenie podręcznikowe i pierwsze narzędzia utrwalania. Projekt prywatnej nauki, publiczny kod; nie oficjalny podręcznik uczelni. Wersja 1.0 wymaga przejścia bramek poniżej, nie samego odhaczenia listy.

## Zasady produktu
- Focus Studio: zachować język wizualny Math Tutor / Granice ciągów. Polski jako pierwszy język; angielski terminologiczny, pełne EN później.
- Nauka na fizycznej kartce: zrozumienie → przykład → wykres (jeśli ma sens) → prowadzenie → wybór metody → samodzielna praktyka → interpretacja → powtórki.
- REUSE FIRST: korzystać z istniejących sprawdzonych treści i modeli; przed przeniesieniem kodu Math Tutor sprawdzić kontrakty, licencję i kompatybilność. Nie kopiować mechanizmów bez audytu.
- Bez kont, backendu, płatnych API i cyfrowego notatnika. Hosting GitHub Pages; minimalny koszt utrzymania. Materiały wykładowe i dane osobiste pozostają poza publicznym repo.
- Dwa przedmioty: Mikroekonomia (aktywny), Makroekonomia (plan). Makro rozwijać dopiero po otrzymaniu materiałów; nie przedstawiać pustego kursu jako gotowego.
- Priorytet: pełne pokrycie przesłanych wykładów 1–4 i karty B. Rozszerzenie podręcznikowe oznaczać osobno; po nowych wykładach aktualizować mapę źródeł.

## Program mikroekonomii
| Moduł | Zawartość | Stan |
|---|---|---|
| M01 Podstawy | rzadkość, alokacja, modele, mikro/makro, wartości realne, produktywność, GMP, koszt alternatywny | teoria + podstawowe ćwiczenia |
| M02 Rynek | popyt/podaż, osie, przesunięcia, statyka porównawcza, równowaga, ceny urzędowe | teoria + praktyka + laboratorium |
| M03 Elastyczności | cenowa, łukowa, utarg, dochodowa, mieszana, podaż, podatki | teoria + praktyka + laboratoria |
| M04 Konsument | budżet, preferencje, UK/UC, Gossen, KSS, optimum, efekty, Giffen/Veblen, popyt rynkowy | teoria + praktyka; dalsze modele do dodania |
| M05 Producent | produkcja, AP/MP, przychody skali, izokwanty/izokoszty, koszty, zysk | wprowadzenia i pytania; generatory w planie |
| M06 Struktury rynku | konkurencja, monopol, oligopol, teoria gier, konkurencja monopolistyczna | wprowadzenia i pytania; pełne lekcje w planie |
| M07 Dobrobyt i państwo | nadwyżki, podatki, subsydia, DWL, efekty zewnętrzne, dobra publiczne/wspólne, informacja | wprowadzenia i pytania; pełne lekcje w planie |
| M08 Zastosowania | rynki czynników, wymiana, ryzyko, zachowania; przykłady agrarne | wprowadzenia i pytania; pełne lekcje w planie |

M05–M08 to rozszerzenie z wiedzy ogólnopodręcznikowej, a nie deklaracja zakresu egzaminu. Dodatkowe tematy do analizy po nowych materiałach: decyzje międzyokresowe, dyskryminacja cenowa, równowaga ogólna, sprawiedliwość a efektywność, ekonomia informacji, podstawy dobrobytu. Zakres weryfikować z sylabusem.

## Backlog i bramki akceptacji
| ID | Priorytet | Zadanie / rezultat | Kryterium odbioru | Stan |
|---|---|---|---|---|
| ECO-001 | P0 | Aplikacja statyczna, core i karta B | 20 tematów, test 10 pkt, sprawdzanie odpowiedzi | wykonane |
| ECO-002 | P0 | Pages i CI | zgodny SHA wdrożenia, zielone CI | działa dla 0.2; weryfikować nowe SHA |
| ECO-003 | P0 | Prowadzenie krok po kroku | 9 tematów, 31 ocenianych kroków; pomoc nie jest sukcesem solo | wykonane częściowo (pozostałe tematy) |
| ECO-004 | P0 | Laboratoria bazowe | 8 modeli, obliczenia i punkty zgodne z funkcjami | wykonane; audyt wizualny w planie |
| ECO-005 | P0 | Pokrycie W1–W4 | 20 rozwiniętych lekcji, odniesienia do slajdów, słownik i przykłady; audyt slajd po slajdzie | treści dodane; audyt końcowy otwarty |
| ECO-006 | P0 | Bank zadań | min. 3 rzeczywiście odmienne rodziny na główną umiejętność, 3 poziomy, deterministyczne warianty; poprawne jednostki | częściowo |
| ECO-007 | P0 | Metody, interpretacja, diagnostyka | bank pytań, różne dystraktory, hipotezy błędów i zadania naprawcze | tryby i podstawowa diagnostyka gotowe; rozwijać |
| ECO-008 | P0 | Dowody i powtórki | wersjonowanie, osobne read/help/solo, unikalne warianty, terminy 1/3/7/14, utrwalenie tylko po rzeczywistych powtórkach, odporność na błędy zapisu | pierwsza wersja; dopracować |
| ECO-009 | P1 | Fiszki i teoria | definicje, wzory, interpretacja, pytania jednokrotne/wielokrotne, powtórka błędnych i nieznanych | 60 fiszek i pytania sytuacyjne; rozszerzyć |
| ECO-010 | P0 | UX i mobilność | 360/390/430 px, brak poziomego przewijania poza oznaczonymi tabelami, klawiatura, kontrast, reduced motion; nauka w 1–2 kliknięcia | częściowo |
| ECO-011 | P0 | Testy i audyt | niezależne orakle ekonomiczne, przeglądarkowe testy ścieżek, audyt każdego wykresu i przykładów, brak błędów konsoli | testy silnika; browser i audyt do domknięcia |
| ECO-012 | P0 | Stabilne 1.0 core | wszystkie bramki P0, dokumentacja ograniczeń, akceptacja właściciela, CI + Pages dla tej samej wersji | plan |
| ECO-013 | P0 | Wybór przedmiotu | Mikro aktywne, Makro uczciwie oznaczone plan; brak mieszania postępów | wykonane UI |
| ECO-014 | P1 | Rozbudowa M05–M08 | pełna teoria, przykłady, ćwiczenia, interpretacje, laboratoria, źródła | 15 wprowadzeń z pytaniami; dalsze prace |
| ECO-015 | P1 | Laboratoria rozszerzone | GMP z punktem/technologią, utarg maksymalny, nadwyżki/DWL/subsydia, użyteczność, różne preferencje, Giffen, producent i koszty, monopol | plan, reuse 8 modeli |
| ECO-016 | P1 | Odczyt i rysowanie wykresów | zadania na przecięcia, równowagę, przesunięcia, wybór współrzędnych; poprawność skali | plan |
| ECO-017 | P1 | Sesje adaptacyjne | 10–15 min, priorytet zaległych powtórek i słabych umiejętności; brak kar za nieobecność | plan |
| ECO-018 | P1 | Dane postępu | eksport/import JSON z walidacją i podglądem; kopia zapasowa; wielokartowość bez utraty danych | plan |
| ECO-019 | P1 | Architektura | wydzielić content, domain, generators, learning, UI, labs, tests; migracja do TS/React/Vite tylko z parytetem funkcji i zachowaniem Pages | content wydzielony; reszta plan |
| ECO-020 | P2 | Offline/PWA | cache wersjonowany, aktualizacje bez utraty postępów, instalacja i działanie offline | plan |
| ECO-021 | P2 | Ściąga i wydruk | wyszukiwarka, słownik PL/EN, wydruk zestawów i oddzielnych kluczy, eksport PDF przez druk | wyszukiwarka dodana; reszta plan |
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
