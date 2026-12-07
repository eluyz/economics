# ECO-AUDIT-001 — raport cząstkowy i poprawki
Data: 2026-12-07. Baza: 724e6040f52b12026ef172d77e804c55363ae0df. Prace na odrębnej gałęzi eco-005-audit-and-practice.
## Zakres faktycznie zrealizowany
- Ponownie odczytano tekst czterech oryginalnych PDF wykładów 1–4 (22, 24, 25 i 38 slajdów). Porównano wybrane tematy z course-content.js i index.html. Nie publikowano plików źródłowych ani danych prowadzącego.
- Przejrzano implementację istniejących generatorów, obsługi ćwiczeń, karty B, 15 laboratoriów w kodzie oraz zapisu i powtórek. Sprawdzono programowo 10 710 wywołań pierwotnego selektora (35 tematów × 3 poziomy × 102 seedy) pod kątem skończonych odpowiedzi i pokrycia. Nie jest to dowód poprawności każdego zadania.
- Wykryte braki w teorii: dochód na mieszkańca i podział dochodu (W1 slajd 6), prawa behawioralne i ekonomiczne (W1 19–22), regulacje przesuwające podaż (W2 18–19), popyt na produkt pojedynczego cenobiorcy a rynek zboża (W3 16), skrajne przypadki podaży (W3 23), ścieżka dochodu (W4 24), efekty względem drugiego dobra (W4 33–37). Dodano wyjaśnienia. Krzywa Engla jawnie oznaczona jako rozszerzenie.
- Poprawiono nieprecyzyjne sformułowanie klasyfikacji punktu nieosiągalnego, cenę graniczną popytu, zakres tabeli użyteczności, podzielność dóbr i zasięg linii podaży z podatkiem w laboratorium dobrobytu.
- 4 uzupełniające tematy miały tylko 3 różne polecenia: oligopol, konkurencja monopolistyczna, informacja, zachowania. Dodano rodzinę do każdego. Łącznie 18 nowych rodzin, w tym niewiążące regulacje, elastyczność jednostkowa, przesunięcia podaży, optimum, przychody skali, koszty, zysk, monopole, dobrobyt i ryzyko.
- 3672 wywołania nowych rodzin (18 × 3 × 68) sprawdzone pod kątem skończoności i kluczy; 7140 wywołań nowego selektora (35 × 204) sprawdzonych pod kątem pokrycia. Nie utożsamiać seedów z unikalnymi zadaniami.
- Dodano niezależne kontrole funkcji popytu/podaży, sąsiednich wartości zysku, DWL, elastyczności łukowej i premii za ryzyko. 25/25 grup asercji wykonanych w środowisku JS z adapterem modułów Node; właściwe Node CI i Playwright mają osobny wynik.
## Stan obszarów (PARTIAL oznacza niepełną weryfikację)
| Obszar | Status | Pozostałe ryzyko |
|---|---|---|
| Wykłady 1–4 | PARTIAL | Szczegółowa mapa każdego slajdu i kontrola rysunków z PDF nieukończona |
| Rozszerzenia 15 tematów | PARTIAL | Autorskie treści ogólnopodręcznikowe, niezależna recenzja zewnętrzna nieprzeprowadzona |
| 70 rodzin | PARTIAL | Testy struktury i wybranych orakli; pełne orakle każdego modelu oraz rzeczywiście odmienne poziomy jeszcze niegotowe |
| 15 laboratoriów | PARTIAL | Przegląd kodu; nie wykonano pełnej kontroli wizualnej wszystkich ustawień i skrajnych kombinacji |
| 35 ścieżek prowadzenia | PARTIAL | Poprzedni Playwright 140 kroków PASS; niezależna kontrola dydaktyczna i losowane prowadzenie otwarte |
| Zapis i mastery | PARTIAL | Zabezpieczenie przed starą kartą nie jest transakcją; kryterium opanowania nie obejmuje jeszcze osobnych kompetencji teoria/interpretacja |
| UX/mobile | PARTIAL | Poprzedni smoke PASS; nowa regresja wymaga potwierdzenia |
| Materiały i prywatność | PASS (zakres tej zmiany) | Nie dodano oryginalnych wykładów, danych uczelni ani kont |
## Kolejność dalsza
P0: potwierdzić CI i browser dla bieżącego SHA; rozdzielić kod modeli, generatorów, UI i danych; sprawdzić pełną mapę źródeł i wszystkie wykresy. P1: kolejne jakościowo odmienne rodziny, pełne testy orakli, rozszerzenie laboratoriów, adaptacja i powtórki, pytania/egzaminy. P2: PWA i druk. Nie deklarować 1.0 ani kompletności programu uczelni przed zamknięciem bramek.
