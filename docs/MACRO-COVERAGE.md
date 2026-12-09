# MACRO-001 — zakres i kryteria odbioru

Kurs autorski, przygotowany bez materiałów zajęciowych. 18 działów z trzema lekcjami każdy. Zakres wstępny, nie oficjalny sylabus. Bez publikowania nazw uczelni, prowadzących lub materiałów prywatnych.

## Punkty odniesienia
- [OpenStax, Principles of Macroeconomics 3e — indeks](https://openstax.org/books/principles-macroeconomics-3e/pages/index) i [wprowadzenie](https://openstax.org/books/principles-macroeconomics-3e/pages/preface): zakres typowego kursu.
- [IMF, Monetary Policy: Stabilizing Prices and Output](https://www.imf.org/en/Publications/fandd/issues/Series/Back-to-Basics/Monetary-Policy): kanały i ograniczenia polityki pieniężnej.

Powyższe publiczne źródła służą orientacji programowej; przykłady, pytania i kod są autorskie. Nie przeprowadzono pełnego audytu podręczników strona po stronie. Dalsza weryfikacja powinna korzystać także z metodologii GUS/Eurostatu, NBP, EBC i IMF BPM. Nie ma aktualnych materiałów egzaminacyjnych.

| Dział | Lekcje | Laboratorium |
|---|---:|---|
| Podstawy | 3 | — |
| Rachunki narodowe | 3 | PKB, deflator |
| Konsumpcja i oszczędności | 3 | Konsumpcja |
| Keynes | 3 | Krzyż, mnożnik |
| Finanse publiczne | 3 | Budżet, dług |
| Polityka fiskalna | 3 | Mnożnik, IS-LM (wspólne) |
| Pieniądz i banki | 3 | Mnożnik teoretyczny |
| Polityka pieniężna | 3 | Fisher, IS-LM (wspólne) |
| Inflacja | 3 | CPI |
| Rynek pracy | 3 | Rynek pracy, Okun |
| IS-LM | 3 | IS-LM |
| AD-AS | 3 | AD-AS |
| Phillips | 3 | Phillips |
| Cykle | 3 | Okun (wspólne) |
| Wzrost | 3 | Solow |
| Gospodarka otwarta | 3 | Rachunek bieżący |
| Kursy walutowe | 3 | FX |
| Integracja i zastosowania | 3 | FX (wspólne) |

Każda lekcja: teoria, przykład, pułapka, termin angielski, pytanie otwarte z odpowiedzią i ABCD. Trzy fiszki na lekcję, z czego jedna oparta na pytaniu ABCD i jedna na pułapce. Nie są to 162 niezależne pojęcia. 18 laboratoriów to modele parametryczne; 6 ma wykresy. Dodatkowo 5 sytuacyjnych scenariuszy po 3 rundy (energia, recesja, dług, FX, trylemat); rundy nie tworzą modelu dynamicznego i wybory nie zmieniają kolejnych danych. Wszystkie przykłady liczbowe są hipotetyczne.

## Kolejne etapy
1. Dodano 18 pogłębionych sekcji (po jednej na dział), m.in. paradoks oszczędzania, mnożnik budżetu zrównoważonego, ilościową teorię pieniądza, Mundella–Fleminga, parytet stóp i Solowa z technologią. Rozbudować pozostałe 36 lekcji o wyprowadzenia, warunki i przypadki brzegowe.
2. Rozszerzyć bank o niezależne pytania, warianty obliczeniowe z kontrolą odpowiedzi, dodatkowe karty pojęciowe i testy egzaminacyjne bez natychmiastowego klucza.
3. Rozwinąć scenariusze sytuacyjne w symulacje ze stanem gospodarki zależnym od decyzji i wielorundową ścieżką wskaźników.
4. Przykłady z rzeczywistych, datowanych danych GUS/NBP/Eurostatu/FRED, z rozróżnieniem scenariusza od prognozy.
5. Niezależny audyt merytoryczny, testy modeli, przegląd przeglądarkowy (320/375/1280 px, klawiatura), regresja mikro i zarządzania, kontrola zapisu postępów i zgodności z aktualnym sylabusem, gdy zostanie udostępniony.

Stan: fundament 1.0, kandydat do przeglądu, nie gotowe wydanie. Brak kont i synchronizacji; osobna strona współdzieli styl, a nie silnik postępu. Bez merge i wdrożenia w ramach pierwszej implementacji.

## MACRO-002
Dodano 16 rodzin zadań liczbowych, 320 indeksów wariantów; nie są to 320 niezależnych metod. Sprawdzenie odpowiedzi przy tolerancji 0,005, brak mastery za obliczenia. Rozwiązanie odsłaniane na żądanie. Testy: integralność 18 nowych sekcji i wariantów. Test przeglądarkowy wcześniej zawiódł na nieaktualnym oczekiwaniu planszy kursu w przygotowaniu i nieobsługiwanej ścieżce macro.html; rozszerzono allowlistę i asercje, zachowując istniejące regresje. Pełny retest pozostaje bramką merge.
