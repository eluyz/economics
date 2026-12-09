/* Autorskie opracowanie wiedzy. */
const MANAGEMENT_TOPICS = [
  {
    "id": "org",
    "group": "W1",
    "groupTitle": "Istota i funkcje zarządzania",
    "title": "Organizacja i zasoby",
    "body": "Organizacja to ludzie współdziałający w uporządkowany sposób dla wspólnych celów. Zarządzanie obejmuje działania na zasobach ludzkich, finansowych, rzeczowych i informacyjnych, aby realizować cele sprawnie i skutecznie. Organizacja w znaczeniu rzeczowym to podmiot, czynnościowym — proces organizowania, a atrybutowym — cecha zorganizowania.",
    "example": "Firma korzysta z pracowników, budżetu, sprzętu i danych. Każdy z tych zasobów trzeba skoordynować.",
    "trap": "Nie każda grupa ludzi jest organizacją; znaczenie ma wspólny cel i koordynacja.",
    "source": "W1, s. 2, 6–8; ćw. 1 – Teoria istoty zarządzania",
    "questions": [
      {
        "id": "org-1",
        "prompt": "Co oznacza organizacja w znaczeniu atrybutowym?",
        "answer": "Cecha zorganizowania",
        "options": [
          "Cecha zorganizowania",
          "Konkretny podmiot",
          "Proces tworzenia struktury",
          "Zasób finansowy"
        ],
        "explanation": "Atrybut oznacza cechę, np. dobrze zorganizowaną pracę."
      },
      {
        "id": "org-2",
        "prompt": "Baza danych klientów to zasób:",
        "answer": "Informacyjny",
        "options": [
          "Informacyjny",
          "Rzeczowy",
          "Finansowy",
          "Ludzki"
        ],
        "explanation": "Dane dostarczają informacji niezbędnej do decyzji."
      }
    ],
    "sections": [
      [
        "Podstawy",
        "Organizacja to ludzie współdziałający w uporządkowany sposób dla wspólnych celów. Zarządzanie obejmuje działania na zasobach ludzkich, finansowych, rzeczowych i informacyjnych, aby realizować cele sprawnie i skutecznie. Organizacja w znaczeniu rzeczowym to podmiot, czynnościowym — proces organizowania, a atrybutowym — cecha zorganizowania."
      ],
      [
        "Trzy znaczenia organizacji",
        "W znaczeniu rzeczowym organizacja jest określonym podmiotem (np. firma), w czynnościowym — procesem organizowania, a w atrybutowym — cechą zorganizowania. Zasoby obejmują ludzi, środki finansowe, rzeczy oraz informacje. Zasoby same nie tworzą wyniku: potrzebna jest koordynacja, cel i odpowiedzialność."
      ],
      [
        "Cechy organizacji",
        "Organizacja ma celowo zaprojektowany podział pracy, władzy i przepływu informacji, jeden lub więcej ośrodków władzy oraz możliwość zastępowania członków bez utraty ciągłości działania. Nie oznacza to, że każdy specjalista jest łatwo zastępowalny w krótkim czasie."
      ]
    ],
    "flashcards": [
      {
        "id": "org-f1",
        "prompt": "Organizacja rzeczowa",
        "answer": "Podmiot o określonych celach i strukturze.",
        "explanation": ""
      },
      {
        "id": "org-f2",
        "prompt": "Organizacja czynnościowa",
        "answer": "Proces porządkowania i koordynowania działań.",
        "explanation": ""
      },
      {
        "id": "org-f3",
        "prompt": "Substytucyjność personelu",
        "answer": "Możliwość wymiany członków przy zachowaniu ciągłości organizacji.",
        "explanation": ""
      }
    ],
    "open": [
      "Wyjaśnij trzy znaczenia organizacji na jednym przykładzie.",
      "Firma jako podmiot, projektowanie jej pracy jako czynność, uporządkowanie jako cecha."
    ],
    "legacyRecall": true
  },
  {
    "id": "eff",
    "group": "W1",
    "groupTitle": "Istota i funkcje zarządzania",
    "title": "Sprawność i skuteczność",
    "body": "Skuteczność oznacza osiąganie zamierzonych celów, a sprawność — rozsądne wykorzystanie zasobów bez marnotrawstwa. Podział pracy rozdziela zadania na prostsze czynności; koncentracja łączy wyspecjalizowane komórki we współdziałający układ.",
    "example": "Zespół wykonał 12 poprawnych zamówień, ale zużył dwa razy więcej czasu niż potrzebował. Osiągnął cel, lecz mógł działać sprawniej. Przykład autorski inspirowany Order Flow.",
    "trap": "Szybkie wykonanie błędnego zamówienia nie świadczy o skuteczności.",
    "source": "W1; W2, s. 3 i 9–10; ćw. 1–2",
    "questions": [
      {
        "id": "eff-1",
        "prompt": "Zespół dostarczył wszystkie poprawne zamówienia, lecz zmarnował dużo materiału. Jak ocenić działanie?",
        "answer": "Skuteczne, ale mało sprawne",
        "options": [
          "Skuteczne, ale mało sprawne",
          "Sprawne, lecz nieskuteczne",
          "Ani skuteczne, ani sprawne z definicji",
          "Skuteczność i sprawność są tym samym"
        ],
        "explanation": "Cel osiągnięto, ale zasoby wykorzystano nieracjonalnie."
      },
      {
        "id": "eff-2",
        "prompt": "Przydzielenie osobno wyszukiwania kart, układania i weryfikacji to przykład:",
        "answer": "Podziału pracy",
        "options": [
          "Podziału pracy",
          "Kontroli zewnętrznej",
          "Centralizacji kapitału",
          "Wygaszania zachowania"
        ],
        "explanation": "Rozdzielono proces na wyspecjalizowane czynności."
      },
      {
        "id": "eff-case1",
        "prompt": "Firma osiągnęła cel 100 raportów, ale potrzebowała dwa razy więcej godzin niż plan. Ocena?",
        "answer": "Skuteczna, mniej sprawna w wykorzystaniu czasu",
        "options": [
          "Skuteczna, mniej sprawna w wykorzystaniu czasu",
          "Nieskuteczna i sprawna",
          "Skuteczna i zawsze sprawna",
          "Nie można ocenić skuteczności"
        ],
        "explanation": "Cel osiągnięto, ale nakład czasu przekroczył plan.",
        "difficulty": "medium"
      },
      {
        "id": "eff-case2",
        "prompt": "Dwa zespoły dostarczają po 90 raportów przy celu 100. A zużywa 30 h, B 45 h. Który wniosek jest uzasadniony?",
        "answer": "A ma wyższą wydajność pracy, oba mają 90% skuteczności",
        "options": [
          "A ma wyższą wydajność pracy, oba mają 90% skuteczności",
          "B ma wyższą skuteczność",
          "A ma 100% skuteczności",
          "Oba mają identyczną wydajność"
        ],
        "explanation": "90/30=3, 90/45=2 raporty/h; realizacja celu 90%.",
        "difficulty": "hard"
      }
    ],
    "sections": [
      [
        "Podstawy",
        "Skuteczność oznacza osiąganie zamierzonych celów, a sprawność — rozsądne wykorzystanie zasobów bez marnotrawstwa. Podział pracy rozdziela zadania na prostsze czynności; koncentracja łączy wyspecjalizowane komórki we współdziałający układ."
      ],
      [
        "Ocena wyniku i nakładów",
        "Rozróżnij skuteczność od oszczędności zasobów. Można osiągnąć cel, ponosząc nadmierne koszty, albo działać oszczędnie, lecz wytworzyć niepotrzebny rezultat. Podział pracy i koncentracja wspierają sprawność, jeśli przepływ między stanowiskami jest skoordynowany."
      ]
    ],
    "flashcards": [
      {
        "id": "eff-f1",
        "prompt": "Skuteczność",
        "answer": "Stopień osiągnięcia celu.",
        "explanation": ""
      },
      {
        "id": "eff-f2",
        "prompt": "Koncentracja pracy",
        "answer": "Skupianie podobnych czynności i zasobów.",
        "explanation": ""
      }
    ],
    "open": [
      "Podaj przykład działania skutecznego, lecz mało sprawnego.",
      "Cel osiągnięty, ale kosztem nadmiernego czasu, materiału lub pieniędzy."
    ],
    "legacyRecall": true
  },
  {
    "id": "functions",
    "group": "W1",
    "groupTitle": "Istota i funkcje zarządzania",
    "title": "Funkcje zarządzania i cykl Le Chateliera",
    "body": "Współczesne funkcje: planowanie i decyzje, organizowanie, przewodzenie (kierowanie i motywowanie), kontrolowanie. Cykl działania zorganizowanego: ustalenie celu → zbadanie środków i metod → zgromadzenie zasobów → wykonanie → kontrola wyników. Planowanie wskazuje cel i sposób działania. Organizowanie rozdziela zadania i zasoby. Motywowanie wspiera gotowość ludzi do pracy. Kontrolowanie porównuje wynik z planem i inicjuje korekty. Klasyczny cykl Le Chateliera rozpoczyna się od celu, kończy kontrolą wyników i może prowadzić do kolejnego cyklu. W ujęciu Griffina planowanie obejmuje także podejmowanie decyzji, a przewodzenie obejmuje kierowanie ludźmi i motywowanie. Cztery grupy funkcji to planowanie i decyzje, organizowanie, przewodzenie oraz kontrolowanie. W skróconym ujęciu dydaktycznym trzecią funkcję często nazywa się motywowaniem.",
    "example": "Przed raportem określasz cel, wybierasz źródła, przygotowujesz narzędzia, wykonujesz analizę i sprawdzasz wynik.",
    "trap": "Cykl ma pięć etapów; nie jest to lista czterech funkcji zarządzania.",
    "source": "W1; ćw. 6, s. 2–3",
    "questions": [
      {
        "id": "functions-1",
        "prompt": "Co następuje bezpośrednio po zbadaniu środków i metod w cyklu Le Chateliera?",
        "answer": "Zgromadzenie zasobów",
        "options": [
          "Zgromadzenie zasobów",
          "Kontrola wyników",
          "Ustalenie celu",
          "Ocena pracowników"
        ],
        "explanation": "Najpierw wybieramy metody, potem zapewniamy zasoby."
      },
      {
        "id": "functions-2",
        "prompt": "Przydzielenie zadań i zasobów jest przede wszystkim:",
        "answer": "Organizowaniem",
        "options": [
          "Organizowaniem",
          "Planowaniem",
          "Motywowaniem",
          "Kontrolowaniem"
        ],
        "explanation": "Organizowanie ustala podział pracy i koordynację."
      },
      {
        "id": "functions-case1",
        "prompt": "Przydzielenie zadań i uprawnień po ustaleniu celu jest przede wszystkim:",
        "answer": "Organizowaniem",
        "options": [
          "Organizowaniem",
          "Kontrolowaniem",
          "Prognozowaniem",
          "Motywowaniem"
        ],
        "explanation": "Organizowanie ustala zadania i odpowiedzialność.",
        "difficulty": "medium"
      },
      {
        "id": "functions-case2",
        "prompt": "Po porównaniu wyniku z planem wykryto błąd prognozy. Co dalej w cyklu?",
        "answer": "Wnioski i korekta kolejnego planu",
        "options": [
          "Wnioski i korekta kolejnego planu",
          "Zawsze powtórzyć identyczny plan",
          "Pominąć kontrolę następnym razem",
          "Zmienić wyłącznie hierarchię"
        ],
        "explanation": "Kontrola tworzy sprzężenie zwrotne do planowania.",
        "difficulty": "hard"
      }
    ],
    "sections": [
      [
        "Podstawy",
        "Współczesne funkcje: planowanie i decyzje, organizowanie, przewodzenie (kierowanie i motywowanie), kontrolowanie. Cykl działania zorganizowanego: ustalenie celu → zbadanie środków i metod → zgromadzenie zasobów → wykonanie → kontrola wyników."
      ],
      [
        "Funkcje tworzą cykl",
        "Planowanie wskazuje cel i sposób działania. Organizowanie rozdziela zadania i zasoby. Motywowanie wspiera gotowość ludzi do pracy. Kontrolowanie porównuje wynik z planem i inicjuje korekty. Klasyczny cykl Le Chateliera rozpoczyna się od celu, kończy kontrolą wyników i może prowadzić do kolejnego cyklu."
      ],
      [
        "Terminologia funkcji",
        "W ujęciu Griffina planowanie obejmuje także podejmowanie decyzji, a przewodzenie obejmuje kierowanie ludźmi i motywowanie. Cztery grupy funkcji to planowanie i decyzje, organizowanie, przewodzenie oraz kontrolowanie. W skróconym ujęciu dydaktycznym trzecią funkcję często nazywa się motywowaniem."
      ]
    ],
    "flashcards": [
      {
        "id": "functions-f1",
        "prompt": "Organizowanie",
        "answer": "Podział zadań, zasobów i koordynacja.",
        "explanation": ""
      },
      {
        "id": "functions-f2",
        "prompt": "Kontrolowanie",
        "answer": "Porównanie wyników z założeniami i korekta.",
        "explanation": ""
      }
    ],
    "open": [
      "Wyjaśnij, jak cztery funkcje wspierają się wzajemnie.",
      "Cel → przydział zadań → zaangażowanie → pomiar i korekta planu."
    ],
    "legacyRecall": true
  },
  {
    "id": "manager",
    "group": "W1",
    "groupTitle": "Istota i funkcje zarządzania",
    "title": "Style, role i umiejętności kierownicze",
    "body": "Styl potencjalny to preferowany sposób kierowania; rzeczywisty uwzględnia warunki. Style: autokratyczny, paternalistyczny, demokratyczny, leseferystyczny. Mintzberg: interpersonalne (reprezentant, przywódca, łącznik), informacyjne (obserwator, propagator, rzecznik), decyzyjne (przedsiębiorca, przeciwdziałający zakłóceniom, dysponent zasobów, negocjator). Umiejętności techniczne, społeczne, koncepcyjne; siatka Blake’a i Mouton łączy orientację na ludzi i zadania.",
    "example": "Kierownik negocjuje kontrakt, a później informuje zespół o warunkach: realizuje różne role.",
    "trap": "Rola decyzyjna nie jest tym samym co styl kierowania. Wysoka orientacja na ludzi nie wyklucza wysokiej orientacji na zadania.",
    "source": "W1, s. 3–5; ćw. 1",
    "questions": [
      {
        "id": "manager-1",
        "prompt": "Negocjator według Mintzberga należy do ról:",
        "answer": "Decyzyjnych",
        "options": [
          "Decyzyjnych",
          "Interpersonalnych",
          "Informacyjnych",
          "Technicznych"
        ],
        "explanation": "Negocjacje są jedną z czterech ról decyzyjnych."
      },
      {
        "id": "manager-2",
        "prompt": "Kierownik zwykle konsultuje decyzje, ale przy awarii wydaje polecenia. Zmienia się jego styl:",
        "answer": "Rzeczywisty",
        "options": [
          "Rzeczywisty",
          "Potencjalny z definicji",
          "Leseferystyczny z definicji",
          "Informacyjny"
        ],
        "explanation": "Styl rzeczywisty zależy od aktualnych celów i warunków."
      },
      {
        "id": "manager-case1",
        "prompt": "Kierownik zespołu konsultuje decyzję z pracownikami, a następnie ją podejmuje. Najbliższy styl?",
        "answer": "Demokratyczny",
        "options": [
          "Demokratyczny",
          "Leseferystyczny",
          "Wyłącznie autokratyczny",
          "Biurokratyczny z definicji"
        ],
        "explanation": "Konsultowanie i udział grupy wyróżniają styl demokratyczny.",
        "difficulty": "medium"
      },
      {
        "id": "manager-case2",
        "prompt": "Dyrektor ocenia wpływ zmian w sprzedaży na logistykę i finanse. Dominuje umiejętność:",
        "answer": "Koncepcyjna",
        "options": [
          "Koncepcyjna",
          "Manualna",
          "Wyłącznie techniczna",
          "Wykonawcza"
        ],
        "explanation": "Analiza współzależności całej organizacji jest umiejętnością koncepcyjną.",
        "difficulty": "hard"
      }
    ],
    "sections": [
      [
        "Podstawy",
        "Styl potencjalny to preferowany sposób kierowania; rzeczywisty uwzględnia warunki. Style: autokratyczny, paternalistyczny, demokratyczny, leseferystyczny. Mintzberg: interpersonalne (reprezentant, przywódca, łącznik), informacyjne (obserwator, propagator, rzecznik), decyzyjne (przedsiębiorca, przeciwdziałający zakłóceniom, dysponent zasobów, negocjator). Umiejętności techniczne, społeczne, koncepcyjne; siatka Blake’a i Mouton łączy orientację na ludzi i zadania."
      ],
      [
        "Style i role to różne wymiary",
        "Styl autokratyczny akcentuje decyzję kierownika, paternalistyczny łączy jego dominację z opieką, demokratyczny angażuje grupę, leseferystyczny pozostawia dużą swobodę. Mintzberg opisuje role interpersonalne, informacyjne i decyzyjne, nie style kierowania. Kierownik może w różnych sytuacjach wykonywać wiele ról."
      ],
      [
        "Kierowanie i administrowanie",
        "Mary Parker Follett ujmowała kierowanie jako osiąganie rezultatów za pośrednictwem innych ludzi. Administrowanie reguluje działanie względnie trwale zorganizowanej instytucji i pośrednio wspiera jej podstawowy cel. Zarządzanie jest szerszym procesem wykorzystania zasobów do realizacji celów."
      ]
    ],
    "flashcards": [
      {
        "id": "manager-f1",
        "prompt": "Role informacyjne Mintzberga",
        "answer": "Obserwator, propagator informacji, rzecznik.",
        "explanation": ""
      },
      {
        "id": "manager-f2",
        "prompt": "Styl demokratyczny",
        "answer": "Udział zespołu w procesie podejmowania decyzji.",
        "explanation": ""
      },
      {
        "id": "manager-f3",
        "prompt": "Administrowanie",
        "answer": "Regulowanie funkcjonowania względnie trwałej instytucji.",
        "explanation": ""
      }
    ],
    "open": [
      "Porównaj trzy grupy ról Mintzberga.",
      "Interpersonalne — relacje; informacyjne — informacje; decyzyjne — wybory i zasoby."
    ],
    "legacyRecall": true
  },
  {
    "id": "system",
    "group": "W1",
    "groupTitle": "Istota i funkcje zarządzania",
    "title": "Organizacja jako system otwarty",
    "body": "Organizację tworzą współzależne cele, ludzie, struktura, zasoby i technologia. Wyodrębnienie organizacyjne dotyczy zasad współdziałania, ekonomiczne — dysponowania zasobami, prawne — statusu i uprawnień. Zasoby i informacje wchodzą do systemu, procesy przekształcają je w produkty i usługi, a sprzężenie zwrotne umożliwia korektę. Sprawność jednego działu nie gwarantuje sprawności całości. Klienci, dostawcy i konkurenci należą do otoczenia bliższego, a warunki gospodarcze, technologiczne, prawne i społeczne do dalszego.",
    "sections": [
      [
        "Elementy i granice",
        "Organizację tworzą współzależne cele, ludzie, struktura, zasoby i technologia. Wyodrębnienie organizacyjne dotyczy zasad współdziałania, ekonomiczne — dysponowania zasobami, prawne — statusu i uprawnień."
      ],
      [
        "Wejście, transformacja, wyjście",
        "Zasoby i informacje wchodzą do systemu, procesy przekształcają je w produkty i usługi, a sprzężenie zwrotne umożliwia korektę. Sprawność jednego działu nie gwarantuje sprawności całości."
      ],
      [
        "Otoczenie",
        "Klienci, dostawcy i konkurenci należą do otoczenia bliższego, a warunki gospodarcze, technologiczne, prawne i społeczne do dalszego."
      ],
      [
        "Charakterystyka systemu",
        "Granica oddziela system od otoczenia. Cele określają oczekiwane rezultaty. Elementy i relacje tworzą strukturę. Integralność oznacza, że usunięcie istotnej części zmienia tożsamość lub działanie całości. Wejścia i wyjścia to zmienne przekraczające granicę systemu."
      ]
    ],
    "example": "Dane i czas analityka to wejście, obliczenia to transformacja, raport to wyjście, opinia odbiorcy to sprzężenie zwrotne.",
    "trap": "Nie utożsamiaj systemu z samym schematem stanowisk.",
    "source": "Rozwinięcie modułu W1",
    "flashcards": [
      {
        "id": "system-f1",
        "prompt": "Sprzężenie zwrotne",
        "answer": "Informacja służąca korekcie działania.",
        "explanation": ""
      },
      {
        "id": "system-f2",
        "prompt": "Otoczenie bliższe",
        "answer": "Klienci, dostawcy, konkurenci.",
        "explanation": ""
      },
      {
        "id": "system-f3",
        "prompt": "Transformacja",
        "answer": "Przekształcanie wejść w rezultaty.",
        "explanation": ""
      },
      {
        "id": "system-f4",
        "prompt": "Integralność systemu",
        "answer": "Całość zależy od powiązanych elementów; usunięcie części zmienia całość.",
        "explanation": ""
      }
    ],
    "open": [
      "Omów model systemu otwartego.",
      "Wejścia, transformacja, wyjścia, sprzężenie zwrotne, granice i otoczenie; podaj przykład."
    ],
    "questions": [
      {
        "id": "system-1",
        "prompt": "Który element służy korekcie na podstawie wyniku?",
        "answer": "Sprzężenie zwrotne",
        "options": [
          "Sprzężenie zwrotne",
          "Wyłącznie wejście rzeczowe",
          "Granica prawna",
          "Hierarchia"
        ],
        "explanation": "Informacja o wyniku pozwala skorygować proces."
      },
      {
        "id": "system-2",
        "prompt": "Który element stanowi otoczenie bliższe?",
        "answer": "Dostawca",
        "options": [
          "Dostawca",
          "Inflacja w całej gospodarce",
          "Ogólna polityka fiskalna",
          "Globalny trend demograficzny"
        ],
        "explanation": "Dostawca jest bezpośrednio związany z działalnością organizacji."
      },
      {
        "id": "system-case1",
        "prompt": "Produkcja zwiększa liczbę sztuk, magazyn się zapełnia, sprzedaż bez zmian. Co pokazuje sytuacja?",
        "answer": "Lokalna poprawa nie musi poprawiać całego systemu",
        "options": [
          "Lokalna poprawa nie musi poprawiać całego systemu",
          "Wydajność całego systemu zawsze rośnie",
          "Magazyn nie należy do systemu",
          "Sprzężenie zwrotne jest zbędne"
        ],
        "explanation": "Podsystemy są współzależne.",
        "difficulty": "medium"
      },
      {
        "id": "system-case2",
        "prompt": "Zmiana prawa pracy wpływa na wszystkie firmy w branży. To przede wszystkim:",
        "answer": "Otoczenie dalsze",
        "options": [
          "Otoczenie dalsze",
          "Transformacja wewnętrzna",
          "Zasób rzeczowy",
          "Wyłącznie otoczenie dostawców"
        ],
        "explanation": "Warunki prawne należą do otoczenia makro.",
        "difficulty": "hard"
      }
    ],
    "legacyRecall": false
  },
  {
    "id": "drucker",
    "group": "W1",
    "groupTitle": "Istota i funkcje zarządzania",
    "title": "Drucker: rezultaty, cele i odpowiedzialność",
    "body": "Zarządzanie biznesem, menedżerami oraz pracownikami i pracą. Pierwszy dotyczy celów i wartości dla klienta, drugi współdziałania kierowników, trzeci organizacji zadań i odpowiedzialności. Cele nadają sens pracy. Liczba wykonanych czynności nie jest automatycznie miarą sukcesu, jeśli nie prowadzą do zamierzonego rezultatu. Cele organizacji przekłada się na cele jednostek i ludzi. Uzgodnienie celu, zasoby, samokontrola i regularna ocena pozwalają uniknąć mechanicznego narzucania wskaźników. Działać celowo, nie unikać każdego ryzyka, podejmować decyzje strategiczne, tworzyć zintegrowany zespół, komunikować się jasno i szybko, rozumieć miejsce pracy w całym przedsiębiorstwie oraz zależność przedsiębiorstwa od otoczenia. Świadome ryzyko nie jest równoznaczne z lekkomyślnością. Zarządzanie biznesem wiąże cele, tworzenie klienteli i kontrolę zasobów tworzących bogactwo. Zarządzanie menedżerami przekształca zasoby w produktywne przedsiębiorstwo. Zarządzanie pracownikami i pracą obejmuje analizę stanowiska do poziomu prostych czynności oraz samodzielne planowanie i odpowiedzialność za wyniki.",
    "sections": [
      [
        "Trzy obszary",
        "Zarządzanie biznesem, menedżerami oraz pracownikami i pracą. Pierwszy dotyczy celów i wartości dla klienta, drugi współdziałania kierowników, trzeci organizacji zadań i odpowiedzialności."
      ],
      [
        "Wyniki zamiast aktywności",
        "Cele nadają sens pracy. Liczba wykonanych czynności nie jest automatycznie miarą sukcesu, jeśli nie prowadzą do zamierzonego rezultatu."
      ],
      [
        "Zarządzanie przez cele",
        "Cele organizacji przekłada się na cele jednostek i ludzi. Uzgodnienie celu, zasoby, samokontrola i regularna ocena pozwalają uniknąć mechanicznego narzucania wskaźników."
      ],
      [
        "Siedem zasad Druckera",
        "Działać celowo, nie unikać każdego ryzyka, podejmować decyzje strategiczne, tworzyć zintegrowany zespół, komunikować się jasno i szybko, rozumieć miejsce pracy w całym przedsiębiorstwie oraz zależność przedsiębiorstwa od otoczenia. Świadome ryzyko nie jest równoznaczne z lekkomyślnością."
      ],
      [
        "Treść trzech funkcji",
        "Zarządzanie biznesem wiąże cele, tworzenie klienteli i kontrolę zasobów tworzących bogactwo. Zarządzanie menedżerami przekształca zasoby w produktywne przedsiębiorstwo. Zarządzanie pracownikami i pracą obejmuje analizę stanowiska do poziomu prostych czynności oraz samodzielne planowanie i odpowiedzialność za wyniki."
      ]
    ],
    "example": "Dziesięć nieprzydatnych raportów może dać mniej wartości niż jeden odpowiadający potrzebom klienta.",
    "trap": "Trzech obszarów nie myl z czterema współczesnymi funkcjami zarządzania.",
    "source": "Rozwinięcie modułu W1",
    "flashcards": [
      {
        "id": "drucker-f1",
        "prompt": "Trzy obszary Druckera",
        "answer": "Biznes, menedżerowie, pracownicy i praca.",
        "explanation": ""
      },
      {
        "id": "drucker-f2",
        "prompt": "ZPC",
        "answer": "Powiązanie celów organizacji z celami jej jednostek i członków.",
        "explanation": ""
      },
      {
        "id": "drucker-f3",
        "prompt": "Rezultat",
        "answer": "Efekt względem celu, a nie liczba czynności.",
        "explanation": ""
      },
      {
        "id": "drucker-f4",
        "prompt": "Zasady Druckera — zespół i komunikacja",
        "answer": "Budować zintegrowany zespół i przekazywać informacje szybko oraz jasno.",
        "explanation": ""
      }
    ],
    "open": [
      "Wyjaśnij trzy obszary Druckera.",
      "Biznes i klient, współdziałanie menedżerów, organizacja pracy i odpowiedzialność pracowników."
    ],
    "questions": [
      {
        "id": "drucker-1",
        "prompt": "Który zestaw odpowiada trzem obszarom Druckera?",
        "answer": "Biznes, menedżerowie, pracownicy i praca",
        "options": [
          "Biznes, menedżerowie, pracownicy i praca",
          "Planowanie, organizowanie, kontrolowanie",
          "Płaca, potrzeby, hierarchia",
          "Produkcja, marketing, księgowość"
        ],
        "explanation": "To obszary odpowiedzialności, nie lista funkcji."
      },
      {
        "id": "drucker-2",
        "prompt": "Na czym opiera się ocena w zarządzaniu przez cele?",
        "answer": "Realizacji uzgodnionych celów",
        "options": [
          "Realizacji uzgodnionych celów",
          "Liczbie wydanych poleceń",
          "Liczbie szczebli",
          "Czasie pracy bez względu na wynik"
        ],
        "explanation": "Rezultat jest oceniany wobec celu."
      },
      {
        "id": "drucker-case1",
        "prompt": "Menedżer ocenia sukces wyłącznie po liczbie spotkań. Co powinien zmienić?",
        "answer": "Powiązać działania z uzgodnionymi rezultatami",
        "options": [
          "Powiązać działania z uzgodnionymi rezultatami",
          "Zwiększyć liczbę spotkań niezależnie od celu",
          "Zrezygnować z oceny",
          "Oceniać tylko staż"
        ],
        "explanation": "Drucker akcentuje wyniki i cele.",
        "difficulty": "medium"
      },
      {
        "id": "drucker-case2",
        "prompt": "Cele dwóch działów wzajemnie się wykluczają. W duchu ZPC należy:",
        "answer": "Uzgodnić spójne cele wspierające cel organizacji",
        "options": [
          "Uzgodnić spójne cele wspierające cel organizacji",
          "Dodać jeszcze sprzeczne wskaźniki",
          "Nagradzać każdy dział bez względu na efekt całości",
          "Zlikwidować informację zwrotną"
        ],
        "explanation": "Kaskada wymaga spójności poziomej i pionowej.",
        "difficulty": "hard"
      }
    ],
    "legacyRecall": false
  },
  {
    "id": "authority",
    "group": "W1",
    "groupTitle": "Istota i funkcje zarządzania",
    "title": "Źródła władzy i autorytet",
    "body": "Władza to możliwość wpływania na zachowanie innych. Formalne stanowisko daje uprawnienia, ale autorytet może wynikać z wiedzy i zaufania. Władza prawomocna wynika z roli, nagradzania z możliwości przyznawania korzyści, przymusu z sankcji, ekspercka z wiedzy, odniesienia z identyfikacji i szacunku. Autokratyczny styl przyspiesza decyzje, ale ogranicza uczestnictwo. Demokratyczny angażuje ludzi, lecz wymaga czasu. Leseferystyczny daje dużą swobodę; brak koordynacji stanowi ryzyko.",
    "sections": [
      [
        "Władza i kierowanie",
        "Władza to możliwość wpływania na zachowanie innych. Formalne stanowisko daje uprawnienia, ale autorytet może wynikać z wiedzy i zaufania."
      ],
      [
        "French i Raven — uzupełnienie",
        "Władza prawomocna wynika z roli, nagradzania z możliwości przyznawania korzyści, przymusu z sankcji, ekspercka z wiedzy, odniesienia z identyfikacji i szacunku."
      ],
      [
        "Dobór stylu",
        "Autokratyczny styl przyspiesza decyzje, ale ogranicza uczestnictwo. Demokratyczny angażuje ludzi, lecz wymaga czasu. Leseferystyczny daje dużą swobodę; brak koordynacji stanowi ryzyko."
      ]
    ],
    "example": "Pracownicy zwracają się do eksperta, choć nie ma stanowiska kierowniczego.",
    "trap": "Formalne uprawnienia nie gwarantują autorytetu osobistego.",
    "source": "Uzupełnienie podręcznikowe",
    "flashcards": [
      {
        "id": "authority-f1",
        "prompt": "Władza ekspercka",
        "answer": "Wynika z kompetencji.",
        "explanation": ""
      },
      {
        "id": "authority-f2",
        "prompt": "Władza prawomocna",
        "answer": "Wynika z formalnie uznanej roli.",
        "explanation": ""
      },
      {
        "id": "authority-f3",
        "prompt": "Władza odniesienia",
        "answer": "Wynika z identyfikacji i szacunku.",
        "explanation": ""
      }
    ],
    "open": [
      "Omów źródła władzy.",
      "Prawomocna, nagradzania, przymusu, ekspercka, odniesienia; stanowisko nie gwarantuje szacunku."
    ],
    "questions": [
      {
        "id": "authority-1",
        "prompt": "Specjalista bez stanowiska kierowniczego wpływa na decyzję dzięki wiedzy. To władza:",
        "answer": "Ekspercka",
        "options": [
          "Ekspercka",
          "Prawomocna",
          "Przymusu",
          "Nagradzania"
        ],
        "explanation": "Źródłem wpływu są kompetencje."
      },
      {
        "id": "authority-2",
        "prompt": "Władza nagradzania opiera się na:",
        "answer": "Możliwości przyznawania korzyści",
        "options": [
          "Możliwości przyznawania korzyści",
          "Wiedzy specjalistycznej",
          "Identyfikacji z liderem",
          "Możliwości stosowania sankcji"
        ],
        "explanation": "Źródłem wpływu jest przyznanie korzyści."
      },
      {
        "id": "authority-case1",
        "prompt": "Pracownicy wykonują polecenia, bo obawiają się sankcji. Źródło władzy?",
        "answer": "Przymus",
        "options": [
          "Przymus",
          "Eksperckość",
          "Odniesienie",
          "Nagradzanie"
        ],
        "explanation": "Sankcja jest podstawą władzy przymusu.",
        "difficulty": "medium"
      },
      {
        "id": "authority-case2",
        "prompt": "Nieformalny lider jest naśladowany z powodu szacunku, nie specjalistycznej wiedzy. To głównie:",
        "answer": "Władza odniesienia",
        "options": [
          "Władza odniesienia",
          "Władza prawomocna",
          "Władza przymusu",
          "Władza nagradzania"
        ],
        "explanation": "Źródłem wpływu jest identyfikacja i szacunek.",
        "difficulty": "hard"
      }
    ],
    "legacyRecall": false
  },
  {
    "id": "grid",
    "group": "W1",
    "groupTitle": "Istota i funkcje zarządzania",
    "title": "Siatka kierownicza i umiejętności",
    "body": "Techniczne dotyczą metod i narzędzi, społeczne współpracy i komunikacji, koncepcyjne ujmowania organizacji jako całości. Koncepcyjne zwykle zyskują znaczenie na wyższych szczeblach. Dwie niezależne osie mają skalę 1–9. Pierwsza współrzędna to zadania, druga ludzie. (1,1) oznacza niską orientację na oba, (9,1) zadania, (1,9) ludzi, (5,5) kompromis, (9,9) wysoką orientację na oba. Siatka pomaga rozmawiać o stylu kierowania, lecz nie gwarantuje wyniku ani nie rozstrzyga, jaki styl będzie właściwy w każdych warunkach.",
    "sections": [
      [
        "Umiejętności",
        "Techniczne dotyczą metod i narzędzi, społeczne współpracy i komunikacji, koncepcyjne ujmowania organizacji jako całości. Koncepcyjne zwykle zyskują znaczenie na wyższych szczeblach."
      ],
      [
        "Blake i Mouton",
        "Dwie niezależne osie mają skalę 1–9. Pierwsza współrzędna to zadania, druga ludzie. (1,1) oznacza niską orientację na oba, (9,1) zadania, (1,9) ludzi, (5,5) kompromis, (9,9) wysoką orientację na oba."
      ],
      [
        "Interpretacja",
        "Siatka pomaga rozmawiać o stylu kierowania, lecz nie gwarantuje wyniku ani nie rozstrzyga, jaki styl będzie właściwy w każdych warunkach."
      ]
    ],
    "example": "Kierownik wymaga jakości i jednocześnie zapewnia wsparcie zespołu — orientacja na oba wymiary.",
    "trap": "Wysoka troska o ludzi nie wyklucza wysokiej troski o wyniki.",
    "source": "Rozwinięcie modułu W1",
    "flashcards": [
      {
        "id": "grid-f1",
        "prompt": "Osie siatki",
        "answer": "Zadania i ludzie.",
        "explanation": ""
      },
      {
        "id": "grid-f2",
        "prompt": "Pole (9,9)",
        "answer": "Wysoka orientacja na oba wymiary.",
        "explanation": ""
      },
      {
        "id": "grid-f3",
        "prompt": "Umiejętności koncepcyjne",
        "answer": "Rozumienie organizacji jako całości.",
        "explanation": ""
      }
    ],
    "open": [
      "Wyjaśnij pięć charakterystycznych pól siatki.",
      "(1,1), (9,1), (1,9), (5,5), (9,9) oraz ich interpretacja na obu osiach."
    ],
    "questions": [
      {
        "id": "grid-1",
        "prompt": "Wysoka orientacja na oba wymiary to:",
        "answer": "(9,9)",
        "options": [
          "(9,9)",
          "(1,1)",
          "(9,1)",
          "(1,9)"
        ],
        "explanation": "Obie osie osiągają wysoką wartość."
      },
      {
        "id": "grid-2",
        "prompt": "Które umiejętności dotyczą ujmowania firmy jako całości?",
        "answer": "Koncepcyjne",
        "options": [
          "Koncepcyjne",
          "Techniczne",
          "Manualne",
          "Wyłącznie interpersonalne"
        ],
        "explanation": "Koncepcyjne pozwalają dostrzec zależności systemowe."
      },
      {
        "id": "grid-case1",
        "prompt": "Kierownik ma orientację na zadania 9 i na ludzi 1. Która pozycja?",
        "answer": "(9,1)",
        "options": [
          "(9,1)",
          "(1,9)",
          "(5,5)",
          "(9,9)"
        ],
        "explanation": "Pierwsza współrzędna dotyczy zadań.",
        "difficulty": "medium"
      },
      {
        "id": "grid-case2",
        "prompt": "Dwa zespoły wykonują różne zadania i mają inną samodzielność. Czy punkt (9,9) gwarantuje najlepszy wynik obu?",
        "answer": "Nie, model opisuje orientacje, nie gwarantuje wyniku",
        "options": [
          "Nie, model opisuje orientacje, nie gwarantuje wyniku",
          "Tak, niezależnie od sytuacji",
          "Tak, tylko dlatego że suma wynosi 18",
          "Nie, bo model opisuje wyłącznie koszty"
        ],
        "explanation": "Skuteczność zależy również od kontekstu.",
        "difficulty": "hard"
      }
    ],
    "legacyRecall": false
  },
  {
    "id": "modern",
    "group": "W1",
    "groupTitle": "Istota i funkcje zarządzania",
    "title": "Organizacja współczesna i AI",
    "body": "Model współczesnej organizacji akcentuje elastyczność, przepływ informacji, procesy, współpracę i orientację na klienta. To tendencja, nie opis każdej firmy. Wiedza, dane i metody pozwalają analizować problemy. Praktyczne kierowanie wymaga również osądu, komunikacji i dostosowania do warunków. AI wspiera prognozy, raportowanie, dokumentację i wykrywanie odchyleń. Jakość danych, ryzyko błędów, prywatność i nadzór człowieka pozostają istotne. W modelowym porównaniu XX i XXI wieku piramidę zastępuje sieć, koncentrację na wnętrzu — na zewnątrz, sztywność — elastyczność, stabilne źródła siły — zmienne, samowystarczalność — współzależność, aktywa fizyczne — informacja, integrację pionową — wirtualna, produkt masowy — dopasowany, zasięg krajowy — globalny. Byrne akcentuje organizowanie wokół procesu, płaską hierarchię, zespoły zarządzające całością, wpływ klienta na wydajność, nagradzanie wyników zespołowych, kontakt z dostawcami i klientami oraz informowanie i szkolenie ludzi. Oprócz prognoz i automatyzacji dokumentów: generowanie treści, wsparcie rekrutacji, personalizacja szkoleń i obsługi klienta. Nowe kompetencje menedżera obejmują ocenę danych, zrozumienie technologii i współpracę ludzi z AI. Kontrola predykcyjna pozwala wcześniej identyfikować zagrożenia. Odpowiedzialność człowieka i ocena ryzyka pozostają konieczne.",
    "sections": [
      [
        "Od piramidy do sieci",
        "Model współczesnej organizacji akcentuje elastyczność, przepływ informacji, procesy, współpracę i orientację na klienta. To tendencja, nie opis każdej firmy."
      ],
      [
        "Nauka i sztuka",
        "Wiedza, dane i metody pozwalają analizować problemy. Praktyczne kierowanie wymaga również osądu, komunikacji i dostosowania do warunków."
      ],
      [
        "AI w zarządzaniu",
        "AI wspiera prognozy, raportowanie, dokumentację i wykrywanie odchyleń. Jakość danych, ryzyko błędów, prywatność i nadzór człowieka pozostają istotne."
      ],
      [
        "Model Sułkowskiego i cechy Byrne’a",
        "W modelowym porównaniu XX i XXI wieku piramidę zastępuje sieć, koncentrację na wnętrzu — na zewnątrz, sztywność — elastyczność, stabilne źródła siły — zmienne, samowystarczalność — współzależność, aktywa fizyczne — informacja, integrację pionową — wirtualna, produkt masowy — dopasowany, zasięg krajowy — globalny. Byrne akcentuje organizowanie wokół procesu, płaską hierarchię, zespoły zarządzające całością, wpływ klienta na wydajność, nagradzanie wyników zespołowych, kontakt z dostawcami i klientami oraz informowanie i szkolenie ludzi."
      ],
      [
        "Obszary wykorzystania AI",
        "Oprócz prognoz i automatyzacji dokumentów: generowanie treści, wsparcie rekrutacji, personalizacja szkoleń i obsługi klienta. Nowe kompetencje menedżera obejmują ocenę danych, zrozumienie technologii i współpracę ludzi z AI. Kontrola predykcyjna pozwala wcześniej identyfikować zagrożenia. Odpowiedzialność człowieka i ocena ryzyka pozostają konieczne."
      ]
    ],
    "example": "Model wykrywa opóźnienie zamówień. Menedżer sprawdza dane i przyczynę, zanim zmieni proces.",
    "trap": "Prognoza nie jest pewnością, a automatyzacja nie przenosi odpowiedzialności na narzędzie.",
    "source": "Rozwinięcie modułu W1",
    "flashcards": [
      {
        "id": "modern-f1",
        "prompt": "Organizacja procesowa",
        "answer": "Koordynuje cały przebieg pracy.",
        "explanation": ""
      },
      {
        "id": "modern-f2",
        "prompt": "Nadzór człowieka",
        "answer": "Weryfikacja wyników i odpowiedzialność za decyzje.",
        "explanation": ""
      },
      {
        "id": "modern-f3",
        "prompt": "Zarządzanie jako sztuka",
        "answer": "Praktyczny osąd i dostosowanie metod do sytuacji.",
        "explanation": ""
      },
      {
        "id": "modern-f4",
        "prompt": "Cechy Byrne’a",
        "answer": "Procesy, płaska struktura, zespoły, klient, nagrody zespołowe, kontakt i szkolenie.",
        "explanation": ""
      }
    ],
    "open": [
      "Omów zarządzanie jako naukę i sztukę oraz rolę AI.",
      "Metody, dane, praktyczny osąd, komunikacja, nadzór i weryfikacja."
    ],
    "questions": [
      {
        "id": "modern-1",
        "prompt": "Co należy zrobić przed wykorzystaniem wyniku AI w ważnej decyzji?",
        "answer": "Sprawdzić dane i wynik",
        "options": [
          "Sprawdzić dane i wynik",
          "Uznać prognozę za gwarancję",
          "Zrezygnować z kontroli",
          "Oceniać tylko szybkość działania"
        ],
        "explanation": "Nadzór pozwala wykryć błędy i ograniczyć ryzyko."
      },
      {
        "id": "modern-2",
        "prompt": "Według Byrne’a współczesna organizacja powinna akcentować:",
        "answer": "Procesy, zespoły i potrzeby klientów",
        "options": [
          "Procesy, zespoły i potrzeby klientów",
          "Wyłącznie pojedyncze zadania",
          "Rozbudowę szczebli jako cel",
          "Wyłącznie nagrody indywidualne"
        ],
        "explanation": "Cechy Byrne’a koncentrują się na całości procesu i współpracy."
      },
      {
        "id": "modern-case1",
        "prompt": "Firma organizuje pracę wokół realizacji zamówienia od początku do końca. To:",
        "answer": "Orientacja procesowa",
        "options": [
          "Orientacja procesowa",
          "Wyłącznie specjalizacja stanowisk",
          "Wyłącznie centralizacja",
          "Wzrost formalizacji z definicji"
        ],
        "explanation": "Proces łączy czynności tworzące rezultat.",
        "difficulty": "medium"
      },
      {
        "id": "modern-case2",
        "prompt": "Algorytm generuje prognozę z niekompletnych danych. Menedżer powinien przede wszystkim:",
        "answer": "Zweryfikować jakość danych i ograniczenia prognozy",
        "options": [
          "Zweryfikować jakość danych i ograniczenia prognozy",
          "Automatycznie wdrożyć decyzję",
          "Usunąć nadzór",
          "Zastąpić cel firmy wskaźnikiem modelu"
        ],
        "explanation": "Narzędzie wspiera, ale nie zastępuje odpowiedzialności.",
        "difficulty": "hard"
      }
    ],
    "legacyRecall": false
  },
  {
    "id": "order-metrics",
    "group": "W1",
    "groupTitle": "Istota i funkcje zarządzania",
    "title": "Order Flow: skuteczność, FPY i wydajność pracy",
    "source": "Rozwinięcie modułu W1 · autorskie przykłady",
    "sections": [
      [
        "Pięć miar",
        "Skuteczność = poprawne zamówienia / cel × 100%. Wydajność procesu = poprawne zamówienia / minuty. Osobominuty = liczba osób × minuty. Wydajność pracy = poprawne / osobominuty. FPY = poprawne / ukończone × 100%. FPY nie jest określony, gdy nie ukończono żadnego zamówienia."
      ],
      [
        "Przykład",
        "Cztery osoby przez 5 minut ukończyły 10 zamówień, z czego 9 poprawnie, przy celu 12. Skuteczność 75%, FPY 90%, wydajność procesu 1,8 zam./min, 20 osobominut, wydajność pracy 0,45 zam./os.-min."
      ],
      [
        "Organizacja i zmiana",
        "Najpierw zmierz wynik wyjściowy, następnie zaplanuj podział pracy, zbadaj przepływ i jakość. Po zmianie warunków dostosuj organizację. Nie oceniaj usprawnienia wyłącznie po liczbie ukończonych zadań."
      ]
    ],
    "body": "Skuteczność = poprawne zamówienia / cel × 100%. Wydajność procesu = poprawne zamówienia / minuty. Osobominuty = liczba osób × minuty. Wydajność pracy = poprawne / osobominuty. FPY = poprawne / ukończone × 100%. FPY nie jest określony, gdy nie ukończono żadnego zamówienia. Cztery osoby przez 5 minut ukończyły 10 zamówień, z czego 9 poprawnie, przy celu 12. Skuteczność 75%, FPY 90%, wydajność procesu 1,8 zam./min, 20 osobominut, wydajność pracy 0,45 zam./os.-min. Najpierw zmierz wynik wyjściowy, następnie zaplanuj podział pracy, zbadaj przepływ i jakość. Po zmianie warunków dostosuj organizację. Nie oceniaj usprawnienia wyłącznie po liczbie ukończonych zadań.",
    "example": "Przy tych samych dziewięciu poprawnych zamówieniach krótszy czas podnosi wydajność procesu, ale skuteczność jest identyczna.",
    "trap": "FPY ma mianownik ukończone, skuteczność ma mianownik cel.",
    "flashcards": [
      {
        "id": "order-metrics-f1",
        "prompt": "FPY",
        "answer": "Poprawne / ukończone × 100%.",
        "explanation": ""
      },
      {
        "id": "order-metrics-f2",
        "prompt": "Osobominuty",
        "answer": "Liczba osób × czas w minutach.",
        "explanation": ""
      },
      {
        "id": "order-metrics-f3",
        "prompt": "Wydajność procesu",
        "answer": "Poprawne zamówienia / minuty.",
        "explanation": ""
      },
      {
        "id": "order-metrics-f4",
        "prompt": "Wydajność pracy",
        "answer": "Poprawne / osobominuty.",
        "explanation": ""
      }
    ],
    "questions": [
      {
        "id": "order-metrics-1",
        "prompt": "9 poprawnych z 10 ukończonych, cel 12. FPY?",
        "answer": "90%",
        "options": [
          "90%",
          "75%",
          "83,3%",
          "120%"
        ],
        "explanation": "FPY = 9/10 × 100%.",
        "difficulty": "medium"
      },
      {
        "id": "order-metrics-2",
        "prompt": "4 osoby, 5 min, 9 poprawnych. Wydajność pracy?",
        "answer": "0,45 zam./os.-min",
        "options": [
          "0,45 zam./os.-min",
          "1,8 zam./min",
          "20 zam./os.-min",
          "2,25 zam./os.-min"
        ],
        "explanation": "9/(4×5) = 0,45.",
        "difficulty": "hard"
      }
    ],
    "open": [
      "Omów różnicę między skutecznością a FPY.",
      "Pierwsza odnosi się do celu, druga do wykonanych zamówień; podaj oba mianowniki."
    ],
    "extraOpen": [
      [
        "Jak porównać dwie rundy o różnej liczbie osób?",
        "Porównaj poprawne zamówienia względem celu, czasu, osobominut i jakości."
      ]
    ],
    "legacyRecall": false
  },
  {
    "id": "mintzberg-ten",
    "group": "W1",
    "groupTitle": "Istota i funkcje zarządzania",
    "title": "Dziesięć ról menedżerskich Mintzberga",
    "source": "Rozwinięcie modułu W1 · autorskie przykłady",
    "sections": [
      [
        "Interpersonalne",
        "Reprezentant wykonuje obowiązki reprezentacyjne; przywódca rozwija i motywuje zespół; łącznik utrzymuje kontakty między grupami i otoczeniem."
      ],
      [
        "Informacyjne",
        "Obserwator pozyskuje informacje; propagator przekazuje je wewnątrz; rzecznik komunikuje informacje na zewnątrz."
      ],
      [
        "Decyzyjne",
        "Przedsiębiorca inicjuje usprawnienia; przeciwdziałający zakłóceniom rozwiązuje problemy; dysponent zasobów rozdziela środki; negocjator uzgadnia warunki. Role mogą występować jednocześnie."
      ]
    ],
    "body": "Reprezentant wykonuje obowiązki reprezentacyjne; przywódca rozwija i motywuje zespół; łącznik utrzymuje kontakty między grupami i otoczeniem. Obserwator pozyskuje informacje; propagator przekazuje je wewnątrz; rzecznik komunikuje informacje na zewnątrz. Przedsiębiorca inicjuje usprawnienia; przeciwdziałający zakłóceniom rozwiązuje problemy; dysponent zasobów rozdziela środki; negocjator uzgadnia warunki. Role mogą występować jednocześnie.",
    "example": "Kierownik czyta raport konkurencji jako obserwator, przesyła wnioski zespołowi jako propagator, a negocjuje cenę jako negocjator.",
    "trap": "Rzecznik i propagator różnią się kierunkiem komunikacji.",
    "flashcards": [
      {
        "id": "mintzberg-ten-f1",
        "prompt": "Rzecznik",
        "answer": "Komunikuje informacje na zewnątrz.",
        "explanation": ""
      },
      {
        "id": "mintzberg-ten-f2",
        "prompt": "Propagator",
        "answer": "Przekazuje informacje wewnątrz organizacji.",
        "explanation": ""
      },
      {
        "id": "mintzberg-ten-f3",
        "prompt": "Dysponent zasobów",
        "answer": "Rozdziela środki między zadania i jednostki.",
        "explanation": ""
      },
      {
        "id": "mintzberg-ten-f4",
        "prompt": "Przedsiębiorca",
        "answer": "Inicjuje zmiany i usprawnienia.",
        "explanation": ""
      }
    ],
    "questions": [
      {
        "id": "mintzberg-ten-1",
        "prompt": "Kierownik przekazuje zespołowi nową procedurę. Jaka rola?",
        "answer": "Propagator",
        "options": [
          "Propagator",
          "Rzecznik",
          "Reprezentant",
          "Negocjator"
        ],
        "explanation": "Informacja trafia do wnętrza organizacji.",
        "difficulty": "medium"
      },
      {
        "id": "mintzberg-ten-2",
        "prompt": "Rozdziela budżet między dwa projekty. Rola?",
        "answer": "Dysponent zasobów",
        "options": [
          "Dysponent zasobów",
          "Łącznik",
          "Obserwator",
          "Reprezentant"
        ],
        "explanation": "Rozdział ograniczonych środków to decyzja alokacyjna.",
        "difficulty": "medium"
      }
    ],
    "open": [
      "Wymień dziesięć ról w trzech grupach.",
      "Interpersonalne: reprezentant, przywódca, łącznik; informacyjne: obserwator, propagator, rzecznik; decyzyjne: przedsiębiorca, przeciwdziałający zakłóceniom, dysponent zasobów, negocjator."
    ],
    "extraOpen": [
      [
        "Czy jedna czynność może realizować kilka ról?",
        "Tak, klasyfikacja zależy od dominującego celu działania; np. spotkanie może łączyć komunikację i negocjacje."
      ]
    ],
    "legacyRecall": false
  },
  {
    "id": "taylor",
    "group": "W2",
    "groupTitle": "Rozwój myśli o zarządzaniu",
    "title": "Smith, Taylor i Adamiecki",
    "body": "Smith akcentował podział pracy i specjalizację. Taylor: naukowe badanie pracy, dobór i szkolenie pracowników, standaryzacja, rozdzielenie planowania i wykonania, bodźcowe wynagrodzenia. Adamiecki: prawa podziału, koncentracji i harmonii; chronometraż. Harmonia doboru dotyczy dopasowania możliwości stanowisk, harmonia działania — synchronizacji w czasie.",
    "example": "W fabryce przypisanie pracowników do operacji według ich umiejętności i pomiar czasu pokazują, jak ograniczyć przestoje. Przykład inspirowany ćw. Fabryka 1910.",
    "trap": "Optymalizacja pojedynczego stanowiska nie musi zwiększać przepustowości całej linii.",
    "source": "W2, s. 2–3, 9; ćw. 2–3",
    "questions": [
      {
        "id": "taylor-1",
        "prompt": "Standaryzacja metod pracy i pomiar czasu są charakterystyczne dla:",
        "answer": "Naukowego zarządzania Taylora",
        "options": [
          "Naukowego zarządzania Taylora",
          "Teorii sprawiedliwości Adamsa",
          "Modelu kultury Scheina",
          "Teorii potrzeb McClellanda"
        ],
        "explanation": "Taylor szukał racjonalnych, mierzalnych metod wykonywania pracy."
      },
      {
        "id": "taylor-2",
        "prompt": "Dopasowanie zdolności produkcyjnych współpracujących stanowisk to:",
        "answer": "Harmonia doboru",
        "options": [
          "Harmonia doboru",
          "Harmonia działania",
          "Teoria X",
          "Kontrola końcowa"
        ],
        "explanation": "Dobór odnosi się do dopasowania elementów; działanie do ich synchronizacji."
      },
      {
        "id": "taylor-case1",
        "prompt": "Kierownik porównuje metody pracy i opracowuje standard czynności. To najbliższe:",
        "answer": "Naukowemu zarządzaniu Taylora",
        "options": [
          "Naukowemu zarządzaniu Taylora",
          "Teorii potrzeb Maslowa",
          "Teorii sprawiedliwości Adamsa",
          "Modelowi Hatch"
        ],
        "explanation": "Taylor badał i standaryzował metody pracy.",
        "difficulty": "medium"
      },
      {
        "id": "taylor-case2",
        "prompt": "Dwa współpracujące stanowiska produkują 100 i 60 szt./h. Dopasowanie ich zdolności to u Adamieckiego:",
        "answer": "Harmonia doboru",
        "options": [
          "Harmonia doboru",
          "Wyłącznie harmonia działania",
          "Reguła przekory",
          "Władza ekspercka"
        ],
        "explanation": "Dobór odnosi się do zdolności elementów.",
        "difficulty": "hard"
      }
    ],
    "sections": [
      [
        "Podstawy",
        "Smith akcentował podział pracy i specjalizację. Taylor: naukowe badanie pracy, dobór i szkolenie pracowników, standaryzacja, rozdzielenie planowania i wykonania, bodźcowe wynagrodzenia. Adamiecki: prawa podziału, koncentracji i harmonii; chronometraż. Harmonia doboru dotyczy dopasowania możliwości stanowisk, harmonia działania — synchronizacji w czasie."
      ],
      [
        "Praktyczne skutki naukowego zarządzania",
        "Pomiar czasu i standard pracy pozwalają porównywać metody. Dobór i szkolenie pracowników umożliwiają realizację standardu. Taylor rozdzielał planowanie od wykonania, natomiast Adamiecki akcentował dopasowanie i synchronizację współpracujących elementów. Współczesna ocena musi uwzględnić również bezpieczeństwo, jakość i warunki pracy."
      ]
    ],
    "flashcards": [
      {
        "id": "taylor-f1",
        "prompt": "Harmonia doboru",
        "answer": "Dopasowanie zdolności elementów.",
        "explanation": ""
      },
      {
        "id": "taylor-f2",
        "prompt": "Harmonia działania",
        "answer": "Synchronizacja pracy elementów w czasie.",
        "explanation": ""
      }
    ],
    "open": [
      "Porównaj Taylora i Adamieckiego.",
      "Naukowe badanie i standaryzacja pracy kontra harmonizacja współdziałających elementów."
    ],
    "legacyRecall": true
  },
  {
    "id": "fayol",
    "group": "W2",
    "groupTitle": "Rozwój myśli o zarządzaniu",
    "title": "Fayol – administracja i zasady",
    "body": "Fayol wyróżniał planowanie, organizowanie, kierowanie, koordynowanie i kontrolowanie. Czternaście zasad: podział pracy, autorytet, dyscyplina, jedność rozkazodawstwa, jedność kierownictwa, podporządkowanie interesu osobistego ogółowi, wynagrodzenie, centralizacja, hierarchia, ład, sprawiedliwość, stabilizacja personelu, inicjatywa, harmonia zespołu (esprit de corps).",
    "example": "Dla jednego celu powstaje jeden plan i kierownictwo, a pracownik otrzymuje polecenia od jednego przełożonego.",
    "trap": "Jedność rozkazodawstwa dotyczy podwładnego i przełożonego; jedność kierownictwa — wspólnego celu i planu.",
    "source": "W2, s. 4; ćw. 2",
    "questions": [
      {
        "id": "fayol-1",
        "prompt": "Jeden przełożony wydający polecenia pracownikowi to zasada:",
        "answer": "Jedności rozkazodawstwa",
        "options": [
          "Jedności rozkazodawstwa",
          "Jedności kierownictwa",
          "Koncentracji",
          "Harmonii doboru"
        ],
        "explanation": "Chodzi o źródło poleceń, nie o wspólny plan."
      },
      {
        "id": "fayol-2",
        "prompt": "Który element należy do pięciu funkcji Fayola, a nie występuje jako odrębna funkcja w typowym współczesnym zestawie czterech?",
        "answer": "Koordynowanie",
        "options": [
          "Koordynowanie",
          "Organizowanie",
          "Planowanie",
          "Kontrolowanie"
        ],
        "explanation": "Fayol wymienia koordynowanie osobno."
      },
      {
        "id": "fayol-case1",
        "prompt": "Dwa działy realizują jeden cel według sprzecznych planów. Zagrożona zasada?",
        "answer": "Jedność kierownictwa",
        "options": [
          "Jedność kierownictwa",
          "Wyłącznie wynagrodzenie",
          "Porządek materialny z definicji",
          "Władza odniesienia"
        ],
        "explanation": "Jedność kierownictwa zakłada wspólny plan i kierunek.",
        "difficulty": "medium"
      },
      {
        "id": "fayol-case2",
        "prompt": "Pracownik otrzymuje sprzeczne polecenia od dwóch przełożonych. Która zasada Fayola jest bezpośrednio naruszona?",
        "answer": "Jedność rozkazodawstwa",
        "options": [
          "Jedność rozkazodawstwa",
          "Jedność kierownictwa jako jedyna możliwa",
          "Stabilność personelu",
          "Centralizacja bez wyjątku"
        ],
        "explanation": "Jedność rozkazodawstwa dotyczy źródła poleceń dla osoby.",
        "difficulty": "hard"
      }
    ],
    "sections": [
      [
        "Podstawy",
        "Fayol wyróżniał planowanie, organizowanie, kierowanie, koordynowanie i kontrolowanie. Czternaście zasad: podział pracy, autorytet, dyscyplina, jedność rozkazodawstwa, jedność kierownictwa, podporządkowanie interesu osobistego ogółowi, wynagrodzenie, centralizacja, hierarchia, ład, sprawiedliwość, stabilizacja personelu, inicjatywa, harmonia zespołu (esprit de corps)."
      ],
      [
        "Zasady i funkcje",
        "Fayol analizował zarządzanie na poziomie całego przedsiębiorstwa. Jedność rozkazodawstwa dotyczy poleceń dla pracownika, jedność kierownictwa wspólnego celu i planu. Koordynowanie synchronizuje działania, dlatego w pięciu funkcjach Fayola występuje jako odrębna funkcja."
      ]
    ],
    "flashcards": [
      {
        "id": "fayol-f1",
        "prompt": "Jedność rozkazodawstwa",
        "answer": "Jeden przełożony wydaje polecenia podwładnemu.",
        "explanation": ""
      },
      {
        "id": "fayol-f2",
        "prompt": "Jedność kierownictwa",
        "answer": "Jeden plan i kierownictwo dla wspólnego celu.",
        "explanation": ""
      }
    ],
    "open": [
      "Porównaj pięć funkcji Fayola z czterema współczesnymi.",
      "Planowanie, organizowanie, kierowanie, koordynowanie, kontrolowanie; koordynowanie współcześnie zwykle nie jest odrębną funkcją."
    ],
    "legacyRecall": true
  },
  {
    "id": "weber",
    "group": "W2",
    "groupTitle": "Rozwój myśli o zarządzaniu",
    "title": "Weber – biurokracja",
    "body": "Idealny typ biurokracji opiera się na formalnej hierarchii, jasno wyznaczonych kompetencjach, specjalizacji, bezosobowym stosowaniu reguł, kwalifikacjach przy naborze, ustalonych zasadach awansu i wynagrodzenia oraz dokumentowaniu działań. Zaletą jest przewidywalność, wadą może być sztywność. Formalna hierarchia, kwalifikacje i bezosobowość reguł mają ograniczać arbitralność. Dokumentowanie ułatwia ciągłość działania i kontrolę. Wadą może być nadmierne przywiązanie do procedur mimo zmiany warunków. Idealny typ służy analizie, nie oznacza doskonałej organizacji. W idealnym typie Webera kryteria naboru są uniwersalne, awanse mają wcześniej ustalone zasady, a wynagrodzenie, premie i nagrody określa się z góry. Kompetencje urzędników są wyraźnie ograniczone zakresem funkcji; działalność podlega dokumentowaniu.",
    "example": "Dwa podobne zamówienia ocenia się według identycznych kryteriów, zamiast według humoru pracownika. Przykład inspirowany ćw. Fabryka 1930.",
    "trap": "Biurokracja w ujęciu Webera nie oznacza z definicji nieefektywności.",
    "source": "W2, s. 4; W4, s. 7; ćw. 2",
    "questions": [
      {
        "id": "weber-1",
        "prompt": "Która cecha odpowiada modelowi Webera?",
        "answer": "Rekrutacja na podstawie kwalifikacji",
        "options": [
          "Rekrutacja na podstawie kwalifikacji",
          "Dowolny awans bez kryteriów",
          "Brak pisemnych procedur",
          "Brak wyodrębnionych kompetencji"
        ],
        "explanation": "Meritokratyczny dobór i jasne procedury ograniczają arbitralność."
      },
      {
        "id": "weber-2",
        "prompt": "Potencjalna wada biurokracji to:",
        "answer": "Skostnienie i niska elastyczność",
        "options": [
          "Skostnienie i niska elastyczność",
          "Brak reguł działania",
          "Brak hierarchii",
          "Brak dokumentowania"
        ],
        "explanation": "Formalne reguły mogą utrudniać szybką adaptację."
      },
      {
        "id": "weber-case1",
        "prompt": "Zatrudnienie według kwalifikacji zamiast znajomości odpowiada:",
        "answer": "Biurokracji Webera",
        "options": [
          "Biurokracji Webera",
          "Teorii X z definicji",
          "Kulturze władzy z definicji",
          "Wyłącznie Lean"
        ],
        "explanation": "Formalne kompetencje i bezosobowość ograniczają arbitralność.",
        "difficulty": "medium"
      },
      {
        "id": "weber-case2",
        "prompt": "Procedura nie pozwala rozwiązać nowego problemu mimo dowodów. Przykład ryzyka:",
        "answer": "Nadmiernej sztywności formalnej",
        "options": [
          "Nadmiernej sztywności formalnej",
          "Braku jakichkolwiek reguł",
          "Zawsze decentralizacji",
          "Braku podziału pracy"
        ],
        "explanation": "Procedura może utrudniać adaptację, gdy stosuje się ją mechanicznie.",
        "difficulty": "hard"
      }
    ],
    "sections": [
      [
        "Podstawy",
        "Idealny typ biurokracji opiera się na formalnej hierarchii, jasno wyznaczonych kompetencjach, specjalizacji, bezosobowym stosowaniu reguł, kwalifikacjach przy naborze, ustalonych zasadach awansu i wynagrodzenia oraz dokumentowaniu działań. Zaletą jest przewidywalność, wadą może być sztywność."
      ],
      [
        "Biurokracja jako idealny typ",
        "Formalna hierarchia, kwalifikacje i bezosobowość reguł mają ograniczać arbitralność. Dokumentowanie ułatwia ciągłość działania i kontrolę. Wadą może być nadmierne przywiązanie do procedur mimo zmiany warunków. Idealny typ służy analizie, nie oznacza doskonałej organizacji."
      ],
      [
        "Nabór, awans i wynagradzanie",
        "W idealnym typie Webera kryteria naboru są uniwersalne, awanse mają wcześniej ustalone zasady, a wynagrodzenie, premie i nagrody określa się z góry. Kompetencje urzędników są wyraźnie ograniczone zakresem funkcji; działalność podlega dokumentowaniu."
      ]
    ],
    "flashcards": [
      {
        "id": "weber-f1",
        "prompt": "Bezosobowość",
        "answer": "Stosowanie reguł niezależnie od osobistych sympatii.",
        "explanation": ""
      },
      {
        "id": "weber-f2",
        "prompt": "Idealny typ",
        "answer": "Model analityczny uwydatniający charakterystyczne cechy.",
        "explanation": ""
      }
    ],
    "open": [
      "Dlaczego Weber nie utożsamiał biurokracji z papierologią?",
      "Formalne kompetencje, reguły i kwalifikacje zwiększają przewidywalność; sztywność jest możliwą wadą."
    ],
    "legacyRecall": true
  },
  {
    "id": "schools",
    "group": "W2",
    "groupTitle": "Rozwój myśli o zarządzaniu",
    "title": "Nurty behawioralny, ilościowy i integrujący",
    "body": "Nurt behawioralny bada postawy, zachowania i grupy; Hawthorne/Mayo podkreśla relacje społeczne. Maslow bada potrzeby, McGregor założenia X i Y. Nurt ilościowy wykorzystuje modele matematyczne, efektywność i zarządzanie operacyjne. Systemowy traktuje organizację jako powiązaną całość: wejścia, transformacja, wyjścia i sprzężenie zwrotne. Sytuacyjny dobiera rozwiązanie do warunków. Problem monotonii można badać behawioralnie, rozkład pracy optymalizować ilościowo, przepływ między działami analizować systemowo. Podejście sytuacyjne pomaga zdecydować, które z tych metod pasują do danego otoczenia, technologii i pracowników. Wyniki badań Hawthorne nie dowodzą, że sama obserwacja zawsze podnosi wydajność. Psychologia przemysłowa oraz badania w Hawthorne wspierały rozwój podejścia behawioralnego. Zachowania organizacyjne obejmują stres, satysfakcję, dynamikę grup, konflikt, przywództwo i politykę organizacyjną. Podejście ilościowe obejmuje ilościową teorię zarządzania (modele systemów i decyzji) oraz zarządzanie operacyjne (organizacja procesów i zasobów).",
    "example": "Model optymalizacji obsady to podejście ilościowe; badanie wpływu zespołu na pracownika — behawioralne.",
    "trap": "Podejście sytuacyjne nie zakłada jednego najlepszego sposobu dla wszystkich organizacji.",
    "source": "W2, s. 5–9",
    "questions": [
      {
        "id": "schools-1",
        "prompt": "Wykorzystanie modelu matematycznego do przydziału ekip jest przykładem podejścia:",
        "answer": "Ilościowego",
        "options": [
          "Ilościowego",
          "Behawioralnego",
          "Paternalistycznego",
          "Antropologicznego"
        ],
        "explanation": "Modele matematyczne są charakterystyczne dla nurtu ilościowego."
      },
      {
        "id": "schools-2",
        "prompt": "Dobór struktury zależnie od techniki i otoczenia wynika z podejścia:",
        "answer": "Sytuacyjnego",
        "options": [
          "Sytuacyjnego",
          "Uniwersalnego",
          "Wyłącznie klasycznego",
          "Teorii wzmocnienia"
        ],
        "explanation": "Rozwiązanie zależy od okoliczności."
      },
      {
        "id": "schools-case1",
        "prompt": "Badanie wpływu relacji grupowych na wydajność należy przede wszystkim do nurtu:",
        "answer": "Behawioralnego",
        "options": [
          "Behawioralnego",
          "Ilościowego z definicji",
          "Biurokratycznego",
          "Wyłącznie administracyjnego"
        ],
        "explanation": "Nurt behawioralny analizuje ludzi i grupy.",
        "difficulty": "medium"
      },
      {
        "id": "schools-case2",
        "prompt": "Zespół porównuje harmonogramy przy ograniczeniach zasobów za pomocą modelu matematycznego. Nurt?",
        "answer": "Ilościowy",
        "options": [
          "Ilościowy",
          "Wyłącznie behawioralny",
          "Kulturowy z definicji",
          "Wyłącznie klasyczny"
        ],
        "explanation": "Modele ilościowe wspierają wybory i optymalizację.",
        "difficulty": "hard"
      }
    ],
    "sections": [
      [
        "Podstawy",
        "Nurt behawioralny bada postawy, zachowania i grupy; Hawthorne/Mayo podkreśla relacje społeczne. Maslow bada potrzeby, McGregor założenia X i Y. Nurt ilościowy wykorzystuje modele matematyczne, efektywność i zarządzanie operacyjne. Systemowy traktuje organizację jako powiązaną całość: wejścia, transformacja, wyjścia i sprzężenie zwrotne. Sytuacyjny dobiera rozwiązanie do warunków."
      ],
      [
        "Jak wybrać podejście",
        "Problem monotonii można badać behawioralnie, rozkład pracy optymalizować ilościowo, przepływ między działami analizować systemowo. Podejście sytuacyjne pomaga zdecydować, które z tych metod pasują do danego otoczenia, technologii i pracowników. Wyniki badań Hawthorne nie dowodzą, że sama obserwacja zawsze podnosi wydajność."
      ],
      [
        "Gałęzie i geneza",
        "Psychologia przemysłowa oraz badania w Hawthorne wspierały rozwój podejścia behawioralnego. Zachowania organizacyjne obejmują stres, satysfakcję, dynamikę grup, konflikt, przywództwo i politykę organizacyjną. Podejście ilościowe obejmuje ilościową teorię zarządzania (modele systemów i decyzji) oraz zarządzanie operacyjne (organizacja procesów i zasobów)."
      ]
    ],
    "flashcards": [
      {
        "id": "schools-f1",
        "prompt": "Podejście systemowe",
        "answer": "Organizacja jako powiązana całość.",
        "explanation": ""
      },
      {
        "id": "schools-f2",
        "prompt": "Podejście sytuacyjne",
        "answer": "Dobór rozwiązania do warunków.",
        "explanation": ""
      }
    ],
    "open": [
      "Porównaj podejście systemowe i sytuacyjne.",
      "Systemowe bada współzależności; sytuacyjne dobiera rozwiązanie do konkretnych warunków."
    ],
    "legacyRecall": true
  },
  {
    "id": "laws",
    "group": "W2",
    "groupTitle": "Rozwój myśli o zarządzaniu",
    "title": "Prawa organizacji i wąskie gardło",
    "body": "Prawo podziału pracy: specjalizacja może ograniczać nakłady. Prawo koncentracji: połączenie podobnych czynności ułatwia wykorzystanie zasobów. Prawo harmonii: dopasowanie i synchronizacja elementów. Prawo wzrastającej produkcji: koszt jednostkowy może maleć do optimum. Prawo przekory: układ reaguje na zakłócenie dążeniem do ograniczenia jego skutków.",
    "example": "Trzy stanowiska mają czasy 20, 45 i 30 s/szt. W ustalonym rytmie linii ograniczenie stanowi 45 s/szt.; poprawa szybszego etapu nie usuwa wąskiego gardła.",
    "trap": "Większa skala nie zapewnia nieograniczonego spadku kosztu jednostkowego.",
    "source": "W2, s. 9–10; ćw. 2–3; przykład autorski",
    "questions": [
      {
        "id": "laws-1",
        "prompt": "Które prawo akcentuje synchronizację współpracujących elementów?",
        "answer": "Harmonii",
        "options": [
          "Harmonii",
          "Przekory",
          "Wzrastającej produkcji",
          "Sprawiedliwości"
        ],
        "explanation": "Harmonia dotyczy dopasowania i synchronizacji."
      },
      {
        "id": "laws-2",
        "prompt": "Linia ma czasy etapów 20, 45, 30 s/szt. Który etap ogranicza przepustowość przy pracy potokowej?",
        "answer": "Drugi",
        "options": [
          "Drugi",
          "Pierwszy",
          "Trzeci",
          "Żaden"
        ],
        "explanation": "Najdłuższy czas cyklu (45 s) ogranicza przepustowość."
      },
      {
        "id": "laws-case1",
        "prompt": "Dział A 100 szt./h, B 80, C 120. Przepustowość ustalonej linii?",
        "answer": "80 szt./h",
        "options": [
          "80 szt./h",
          "100 szt./h",
          "300 szt./h",
          "120 szt./h"
        ],
        "explanation": "Najwolniejszy etap ogranicza całość.",
        "difficulty": "medium"
      },
      {
        "id": "laws-case2",
        "prompt": "A 80, B 80, C 110 szt./h. Poprawiono tylko A do 100. Efekt?",
        "answer": "Przepustowość pozostaje 80 szt./h",
        "options": [
          "Przepustowość pozostaje 80 szt./h",
          "Rośnie do 100 szt./h",
          "Rośnie do 110 szt./h",
          "Spada do 20 szt./h"
        ],
        "explanation": "B pozostaje wąskim gardłem.",
        "difficulty": "hard"
      }
    ],
    "sections": [
      [
        "Podstawy",
        "Prawo podziału pracy: specjalizacja może ograniczać nakłady. Prawo koncentracji: połączenie podobnych czynności ułatwia wykorzystanie zasobów. Prawo harmonii: dopasowanie i synchronizacja elementów. Prawo wzrastającej produkcji: koszt jednostkowy może maleć do optimum. Prawo przekory: układ reaguje na zakłócenie dążeniem do ograniczenia jego skutków."
      ],
      [
        "Przepustowość i synchronizacja",
        "Przy pracy potokowej o zdolności całego układu decyduje najwolniejszy etap. Dostosowanie zdolności produkcyjnych to harmonia doboru, ustalenie kolejności i czasu współpracy to harmonia działania. Poprawa etapu, który nie ogranicza przepływu, może jedynie zwiększyć zapasy przed ograniczeniem."
      ],
      [
        "Reguła przekory",
        "W modelowym ujęciu Le Chateliera i Adamieckiego układ w równowadze poddany nowemu czynnikowi zewnętrznemu dąży do ograniczenia jego wpływu i nowej równowagi zbliżonej do poprzedniej. Nie gwarantuje to powrotu do identycznego stanu i w zarządzaniu jest analogią, nie prawem fizycznym dla każdej firmy."
      ]
    ],
    "flashcards": [
      {
        "id": "laws-f1",
        "prompt": "Wąskie gardło",
        "answer": "Etap ograniczający przepustowość układu.",
        "explanation": ""
      },
      {
        "id": "laws-f2",
        "prompt": "Prawo harmonii",
        "answer": "Dopasowanie i synchronizacja współpracujących elementów.",
        "explanation": ""
      },
      {
        "id": "laws-f3",
        "prompt": "Reguła przekory",
        "answer": "Układ reaguje na zakłócenie dążeniem do ograniczenia jego wpływu.",
        "explanation": ""
      }
    ],
    "open": [
      "Wyjaśnij, dlaczego poprawa szybkiego stanowiska może nie zwiększyć przepustowości.",
      "Najwolniejszy etap pozostaje ograniczeniem; szybszy etap może wytwarzać zapas."
    ],
    "legacyRecall": true
  },
  {
    "id": "scale",
    "group": "W2",
    "groupTitle": "Rozwój myśli o zarządzaniu",
    "title": "Specjalizacja, koncentracja i koszt skali",
    "body": "Rozbijanie zadań pozwala rozwijać wprawę i ograniczać czas zmiany czynności. Nadmierna specjalizacja może powodować monotonię i problemy koordynacyjne. Skupienie podobnych czynności i zasobów ułatwia wykorzystanie wyposażenia. Harmonizacja uwzględnia zdolności stanowisk i czas ich współpracy. Koszty stałe rozkładają się na więcej jednostek, ale przeciążenia mogą zwiększać koszt. Przy stałych parametrach KJ = KS/Q + KZ jednostkowy.",
    "sections": [
      [
        "Podział pracy",
        "Rozbijanie zadań pozwala rozwijać wprawę i ograniczać czas zmiany czynności. Nadmierna specjalizacja może powodować monotonię i problemy koordynacyjne."
      ],
      [
        "Koncentracja",
        "Skupienie podobnych czynności i zasobów ułatwia wykorzystanie wyposażenia. Harmonizacja uwzględnia zdolności stanowisk i czas ich współpracy."
      ],
      [
        "Koszt jednostkowy",
        "Koszty stałe rozkładają się na więcej jednostek, ale przeciążenia mogą zwiększać koszt. Przy stałych parametrach KJ = KS/Q + KZ jednostkowy."
      ]
    ],
    "example": "KS = 1000 zł, KZ = 5 zł/szt. Dla 100 sztuk KJ = 15 zł, dla 200 sztuk = 10 zł.",
    "trap": "Koncentracja czynności i centralizacja decyzji to różne pojęcia.",
    "source": "Rozwinięcie modułu W2",
    "flashcards": [
      {
        "id": "scale-f1",
        "prompt": "Specjalizacja",
        "answer": "Podział pracy na wyspecjalizowane zadania.",
        "explanation": ""
      },
      {
        "id": "scale-f2",
        "prompt": "Koncentracja",
        "answer": "Skupienie podobnych działań lub zasobów.",
        "explanation": ""
      },
      {
        "id": "scale-f3",
        "prompt": "Koszt jednostkowy",
        "answer": "Koszt całkowity podzielony przez ilość.",
        "explanation": ""
      }
    ],
    "open": [
      "Omów korzyści i ograniczenia specjalizacji oraz koncentracji.",
      "Wprawa, wykorzystanie zasobów, monotonia, koordynacja, skala i wąskie gardło."
    ],
    "questions": [
      {
        "id": "scale-1",
        "prompt": "KS 1000 zł, KZ 5 zł/szt., Q 200 szt. Koszt jednostkowy?",
        "answer": "10 zł",
        "options": [
          "10 zł",
          "5 zł",
          "15 zł",
          "20 zł"
        ],
        "explanation": "(1000 + 5 × 200) / 200 = 10."
      },
      {
        "id": "scale-2",
        "prompt": "Co może być skutkiem nadmiernej specjalizacji?",
        "answer": "Większa potrzeba koordynacji",
        "options": [
          "Większa potrzeba koordynacji",
          "Zanik kosztów stałych",
          "Brak potrzeby kontroli",
          "Automatyczna poprawa jakości"
        ],
        "explanation": "Wyspecjalizowane etapy wymagają synchronizacji."
      },
      {
        "id": "scale-case1",
        "prompt": "Koszt stały 600 zł, koszt zmienny 4 zł/szt., Q=100. KJ?",
        "answer": "10 zł",
        "options": [
          "10 zł",
          "6 zł",
          "4 zł",
          "604 zł"
        ],
        "explanation": "600/100+4=10.",
        "difficulty": "medium"
      },
      {
        "id": "scale-case2",
        "prompt": "Po podwojeniu Q koszt jednostkowy spada, ale całkowity rośnie. Czy możliwe?",
        "answer": "Tak, przy dodatnim koszcie zmiennym",
        "options": [
          "Tak, przy dodatnim koszcie zmiennym",
          "Nie, są to zawsze te same kierunki",
          "Tylko gdy koszt stały jest zerowy",
          "Nie, bo KJ=KC"
        ],
        "explanation": "Koszt stały na sztukę spada, zmienne koszty sumaryczne rosną.",
        "difficulty": "hard"
      }
    ],
    "legacyRecall": false
  },
  {
    "id": "tps",
    "group": "W2",
    "groupTitle": "Rozwój myśli o zarządzaniu",
    "title": "Toyota Production System i Lean Management",
    "body": "Just-in-Time: potrzebny element, potrzebna ilość i czas. Jidoka: ujawnienie nieprawidłowości i zatrzymanie procesu, aby nie przekazywać wad dalej. Standaryzacja i stabilność wspierają doskonalenie. Wartość dla klienta, strumień wartości, przepływ, system ssący i doskonalenie. Siedem klasycznych strat: nadprodukcja, oczekiwanie, transport, nadmierne przetwarzanie, zapasy, zbędny ruch, wady. Często dodaje się niewykorzystanie potencjału ludzi. Kaizen to ciągłe usprawnianie. Kanban sygnalizuje potrzebę uzupełnienia zapasu lub pracy. 5S porządkuje stanowisko. Zmniejszanie zapasów bez stabilnych dostaw może zwiększyć ryzyko przestojów.",
    "sections": [
      [
        "Filary TPS",
        "Just-in-Time: potrzebny element, potrzebna ilość i czas. Jidoka: ujawnienie nieprawidłowości i zatrzymanie procesu, aby nie przekazywać wad dalej. Standaryzacja i stabilność wspierają doskonalenie."
      ],
      [
        "Lean",
        "Wartość dla klienta, strumień wartości, przepływ, system ssący i doskonalenie. Siedem klasycznych strat: nadprodukcja, oczekiwanie, transport, nadmierne przetwarzanie, zapasy, zbędny ruch, wady. Często dodaje się niewykorzystanie potencjału ludzi."
      ],
      [
        "Narzędzia",
        "Kaizen to ciągłe usprawnianie. Kanban sygnalizuje potrzebę uzupełnienia zapasu lub pracy. 5S porządkuje stanowisko. Zmniejszanie zapasów bez stabilnych dostaw może zwiększyć ryzyko przestojów."
      ]
    ],
    "example": "Zamiast produkować bez zamówienia, zespół uzupełnia małe partie po sygnale popytu i zatrzymuje proces przy wadzie.",
    "trap": "Lean nie oznacza po prostu redukcji etatów ani maksymalnego wykorzystania każdego stanowiska.",
    "source": "Uzupełnienie podręcznikowe",
    "flashcards": [
      {
        "id": "tps-f1",
        "prompt": "Dwa filary TPS",
        "answer": "Just-in-Time i jidoka.",
        "explanation": ""
      },
      {
        "id": "tps-f2",
        "prompt": "Kaizen",
        "answer": "Ciągłe doskonalenie.",
        "explanation": ""
      },
      {
        "id": "tps-f3",
        "prompt": "Kanban",
        "answer": "Sygnał zapotrzebowania na uzupełnienie lub pracę.",
        "explanation": ""
      }
    ],
    "open": [
      "Omów TPS, jego filary i relację do Lean.",
      "JIT, jidoka, stabilność, wartość dla klienta, przepływ, eliminacja strat, kaizen."
    ],
    "questions": [
      {
        "id": "tps-1",
        "prompt": "Zatrzymanie procesu przy wadzie ilustruje:",
        "answer": "Jidoka",
        "options": [
          "Jidoka",
          "Nadprodukcję",
          "Centralizację",
          "Partiowanie"
        ],
        "explanation": "Jidoka pozwala reagować na nieprawidłowość u źródła."
      },
      {
        "id": "tps-2",
        "prompt": "Która praktyka odpowiada systemowi ssącemu?",
        "answer": "Uzupełnianie po sygnale popytu",
        "options": [
          "Uzupełnianie po sygnale popytu",
          "Produkcja maksymalnej partii bez sygnału",
          "Stałe zwiększanie zapasów",
          "Produkcja bez uwzględnienia odbiorcy"
        ],
        "explanation": "Popyt uruchamia uzupełnianie."
      },
      {
        "id": "tps-case1",
        "prompt": "Pracownik zatrzymuje linię po wykryciu wady. Jaka zasada?",
        "answer": "Jidoka",
        "options": [
          "Jidoka",
          "Produkcja pchana",
          "Decentralizacja formalna",
          "ZPC"
        ],
        "explanation": "Jidoka pozwala nie przekazywać wady dalej.",
        "difficulty": "medium"
      },
      {
        "id": "tps-case2",
        "prompt": "Linia bez potrzeby wytwarza więcej, niż odbiorca może wykorzystać. Jaka strata Lean?",
        "answer": "Nadprodukcja",
        "options": [
          "Nadprodukcja",
          "Wyłącznie zbędny ruch",
          "Wyłącznie transport",
          "Wyłącznie oczekiwanie"
        ],
        "explanation": "Powstają produkty bez aktualnego zapotrzebowania.",
        "difficulty": "hard"
      }
    ],
    "legacyRecall": false
  },
  {
    "id": "teal",
    "group": "W2",
    "groupTitle": "Rozwój myśli o zarządzaniu",
    "title": "Holakracja, Zappos i zarządzanie turkusowe",
    "body": "Formalny system rozdzielenia odpowiedzialności na role i kręgi. Role mają zakres odpowiedzialności, a reguły określają proces zmiany ról i decyzji. Zappos to historyczny przykład wdrażania holakracji. Samozarządzanie, pełnia (możliwość bycia sobą w pracy) oraz ewolucyjny cel. Autonomia wymaga koordynacji i odpowiedzialności. To koncepcja zarządcza, a nie uniwersalnie potwierdzone prawo rozwoju organizacji. Holakracja jest konkretnym systemem reguł zarządzania rolami. Turkus jest szerszą filozofią. Można decentralizować decyzje bez przyjęcia holakracji i bez określania się jako organizacja turkusowa.",
    "sections": [
      [
        "Holakracja",
        "Formalny system rozdzielenia odpowiedzialności na role i kręgi. Role mają zakres odpowiedzialności, a reguły określają proces zmiany ról i decyzji. Zappos to historyczny przykład wdrażania holakracji."
      ],
      [
        "Turkus według Laloux",
        "Samozarządzanie, pełnia (możliwość bycia sobą w pracy) oraz ewolucyjny cel. Autonomia wymaga koordynacji i odpowiedzialności. To koncepcja zarządcza, a nie uniwersalnie potwierdzone prawo rozwoju organizacji."
      ],
      [
        "Porównanie",
        "Holakracja jest konkretnym systemem reguł zarządzania rolami. Turkus jest szerszą filozofią. Można decentralizować decyzje bez przyjęcia holakracji i bez określania się jako organizacja turkusowa."
      ]
    ],
    "example": "Zespół przydziela odpowiedzialność za dane, jakość i obsługę do ról, a zmiany ról ustala w określonym procesie.",
    "trap": "Samozarządzanie nie oznacza braku zasad, koordynacji ani odpowiedzialności.",
    "source": "Uzupełnienie podręcznikowe",
    "flashcards": [
      {
        "id": "teal-f1",
        "prompt": "Holakracja",
        "answer": "System ról, kręgów i rozproszonej władzy.",
        "explanation": ""
      },
      {
        "id": "teal-f2",
        "prompt": "Turkus — trzy wyróżniki",
        "answer": "Samozarządzanie, pełnia, ewolucyjny cel.",
        "explanation": ""
      },
      {
        "id": "teal-f3",
        "prompt": "Zappos",
        "answer": "Historyczny przykład wdrożenia holakracji.",
        "explanation": ""
      }
    ],
    "open": [
      "Porównaj holakrację i turkus, uwzględnij Zappos.",
      "Role, kręgi, reguły; samozarządzanie, pełnia, cel; Zappos jako przykład historyczny."
    ],
    "questions": [
      {
        "id": "teal-1",
        "prompt": "Które zdanie odróżnia holakrację od turkusu?",
        "answer": "Holakracja to system reguł, turkus szersza filozofia",
        "options": [
          "Holakracja to system reguł, turkus szersza filozofia",
          "Turkus zawsze wymaga holakracji",
          "Holakracja nie ma procedur",
          "Pojęcia są synonimami"
        ],
        "explanation": "Samozarządzanie może istnieć w różnych formach."
      },
      {
        "id": "teal-2",
        "prompt": "Który element należy do wyróżników turkusu u Laloux?",
        "answer": "Ewolucyjny cel",
        "options": [
          "Ewolucyjny cel",
          "Jedność rozkazodawstwa",
          "Akord indywidualny",
          "Centralny plan produkcji"
        ],
        "explanation": "Laloux akcentuje samozarządzanie, pełnię i ewolucyjny cel."
      },
      {
        "id": "teal-case1",
        "prompt": "Pracownik posiada kilka ról o odrębnych odpowiedzialnościach. Najbliższa koncepcja?",
        "answer": "Holakracja",
        "options": [
          "Holakracja",
          "Biurokracja Webera z definicji",
          "Akord Taylora",
          "Teoria ERG"
        ],
        "explanation": "Holakracja operuje rolami i kręgami.",
        "difficulty": "medium"
      },
      {
        "id": "teal-case2",
        "prompt": "Zespół sam podejmuje decyzje, ale nie ustala odpowiedzialności ani zasad współpracy. Czy to wystarczy do samozarządzania?",
        "answer": "Nie, autonomia wymaga odpowiedzialności i koordynacji",
        "options": [
          "Nie, autonomia wymaga odpowiedzialności i koordynacji",
          "Tak, brak zasad jest warunkiem",
          "Tak, jeśli brak przełożonego",
          "Tak, jeśli ludzie mają tę samą płacę"
        ],
        "explanation": "Rozproszenie władzy nie oznacza chaosu.",
        "difficulty": "hard"
      }
    ],
    "legacyRecall": false
  },
  {
    "id": "history",
    "group": "W2",
    "groupTitle": "Rozwój myśli o zarządzaniu",
    "title": "Nauka zarządzania: szkoły, historia i zastosowanie",
    "body": "Rozwój myśli kształtują warunki społeczne, polityczne i ekonomiczne. Metody powstałe w fabryce masowej nie zawsze są odpowiednie dla zespołu twórczego. Klasyczny bada efektywność pracy i administrację, behawioralny zachowania i grupy, ilościowy stosuje modele matematyczne, integrujący łączy perspektywę systemową i sytuacyjną. Nie ma jednej struktury odpowiedniej dla każdego biznesu ani jednej najlepszej metody zarządzania ludźmi. Technologie i rynki się przenikają, a organizacja musi obserwować otoczenie.",
    "sections": [
      [
        "Dlaczego historia",
        "Rozwój myśli kształtują warunki społeczne, polityczne i ekonomiczne. Metody powstałe w fabryce masowej nie zawsze są odpowiednie dla zespołu twórczego."
      ],
      [
        "Cztery nurty",
        "Klasyczny bada efektywność pracy i administrację, behawioralny zachowania i grupy, ilościowy stosuje modele matematyczne, integrujący łączy perspektywę systemową i sytuacyjną."
      ],
      [
        "Paradygmaty Druckera",
        "Nie ma jednej struktury odpowiedniej dla każdego biznesu ani jednej najlepszej metody zarządzania ludźmi. Technologie i rynki się przenikają, a organizacja musi obserwować otoczenie."
      ],
      [
        "Paradygmaty — rozwinięcie",
        "Drucker podkreśla także znaczenie struktur hybrydowych, malejące znaczenie lokalizacji w globalnej gospodarce i odchodzenie od wyłącznie nakazowego kierowania. Zmiana technologii i rynków wymaga obserwowania zarówno wnętrza, jak i otoczenia oraz definiowania celów w kontekście potrzeb klienta. Zachowania organizacyjne czerpią m.in. z psychologii, socjologii, antropologii i ekonomii."
      ]
    ],
    "example": "Fabryka poprawia normy pracy, analizuje absencję, optymalizuje zmiany i dopasowuje całość do sytuacji.",
    "trap": "Podejścia nie wykluczają się i nie tworzą prostej hierarchii jakości.",
    "source": "Rozwinięcie modułu W2",
    "flashcards": [
      {
        "id": "history-f1",
        "prompt": "Nurt ilościowy",
        "answer": "Modele matematyczne wspierające decyzje.",
        "explanation": ""
      },
      {
        "id": "history-f2",
        "prompt": "Nurt behawioralny",
        "answer": "Zachowania, motywacja i grupy.",
        "explanation": ""
      },
      {
        "id": "history-f3",
        "prompt": "Podejście sytuacyjne",
        "answer": "Dobór rozwiązania do warunków.",
        "explanation": ""
      },
      {
        "id": "history-f4",
        "prompt": "Zachowania organizacyjne",
        "answer": "Badanie procesów indywidualnych, grupowych i organizacyjnych.",
        "explanation": ""
      }
    ],
    "open": [
      "Porównaj cztery nurty myśli o zarządzaniu.",
      "Klasyczny, behawioralny, ilościowy i integrujący; przykłady zastosowania."
    ],
    "questions": [
      {
        "id": "history-1",
        "prompt": "Który nurt wykorzystuje modele optymalizacji?",
        "answer": "Ilościowy",
        "options": [
          "Ilościowy",
          "Behawioralny",
          "Wyłącznie biurokratyczny",
          "Wyłącznie kulturowy"
        ],
        "explanation": "Modele ilościowe pozwalają porównywać warianty."
      },
      {
        "id": "history-2",
        "prompt": "Które podejście odrzuca jeden najlepszy sposób zarządzania?",
        "answer": "Sytuacyjne",
        "options": [
          "Sytuacyjne",
          "Uniwersalne",
          "Wyłącznie klasyczne",
          "Wyłącznie administracyjne"
        ],
        "explanation": "Rozwiązanie zależy od cech sytuacji."
      }
    ],
    "legacyRecall": false
  },
  {
    "id": "factory-assignment",
    "group": "W2",
    "groupTitle": "Rozwój myśli o zarządzaniu",
    "title": "Fabryka: dobór pracowników do operacji",
    "source": "Rozwinięcie modułu W2 · autorskie przykłady",
    "sections": [
      [
        "Praca indywidualna",
        "Gdy każdy pracownik wykonuje cały produkt, sumujemy czasy operacji dla danej osoby. Wydajność teoretyczna osoby to 3600 / suma sekund. Łączna wydajność jest sumą wydajności osób pracujących równolegle."
      ],
      [
        "Linia potokowa",
        "Każda operacja ma przypisanego pracownika. Najdłuższy czas operacji wyznacza cykl. Wydajność ustalonej linii wynosi 3600 / maksimum czasów. Pierwszy produkt wymaga przejścia przez wszystkie etapy; wzór dotyczy ustalonego przepływu."
      ],
      [
        "Optymalizacja doboru",
        "Nie wystarczy wybrać na każdą operację najszybszą osobę, jeśli ta sama osoba miałaby wykonywać kilka operacji. Szukamy dopuszczalnego przypisania minimalizującego maksimum czasów, a po usprawnieniu ponownie sprawdzamy ograniczenie."
      ]
    ],
    "body": "Gdy każdy pracownik wykonuje cały produkt, sumujemy czasy operacji dla danej osoby. Wydajność teoretyczna osoby to 3600 / suma sekund. Łączna wydajność jest sumą wydajności osób pracujących równolegle. Każda operacja ma przypisanego pracownika. Najdłuższy czas operacji wyznacza cykl. Wydajność ustalonej linii wynosi 3600 / maksimum czasów. Pierwszy produkt wymaga przejścia przez wszystkie etapy; wzór dotyczy ustalonego przepływu. Nie wystarczy wybrać na każdą operację najszybszą osobę, jeśli ta sama osoba miałaby wykonywać kilka operacji. Szukamy dopuszczalnego przypisania minimalizującego maksimum czasów, a po usprawnieniu ponownie sprawdzamy ograniczenie.",
    "example": "Trzy osoby mają czasy 18, 30, 20 s na przypisanych etapach. Cykl 30 s, 120 szt./h. Skrócenie pierwszego etapu do 12 s nie zwiększa wydajności.",
    "trap": "Czas przejścia produktu przez linię i cykl wyjścia kolejnych produktów to różne miary.",
    "flashcards": [
      {
        "id": "factory-assignment-f1",
        "prompt": "Cykl linii",
        "answer": "Maksymalny czas stanowiska.",
        "explanation": ""
      },
      {
        "id": "factory-assignment-f2",
        "prompt": "Wydajność potoku",
        "answer": "3600 / cykl w sekundach.",
        "explanation": ""
      },
      {
        "id": "factory-assignment-f3",
        "prompt": "Praca równoległa",
        "answer": "Suma indywidualnych wydajności pełnych produktów.",
        "explanation": ""
      },
      {
        "id": "factory-assignment-f4",
        "prompt": "Dobór pracowników",
        "answer": "Każdy przypisany do jednej operacji, każda operacja obsadzona.",
        "explanation": ""
      }
    ],
    "questions": [
      {
        "id": "factory-assignment-1",
        "prompt": "Czasy 18, 30, 20 s. Wydajność ustalonego potoku?",
        "answer": "120 szt./h",
        "options": [
          "120 szt./h",
          "52,94 szt./h",
          "200 szt./h",
          "180 szt./h"
        ],
        "explanation": "3600/30 = 120.",
        "difficulty": "medium"
      },
      {
        "id": "factory-assignment-2",
        "prompt": "Po skróceniu czasu 30 s do 16 s przy pozostałych 18 i 20 s cykl wynosi:",
        "answer": "20 s",
        "options": [
          "20 s",
          "16 s",
          "18 s",
          "54 s"
        ],
        "explanation": "Nowym ograniczeniem jest etap 20 s.",
        "difficulty": "hard"
      }
    ],
    "open": [
      "Porównaj indywidualny i potokowy sposób obliczania wydajności.",
      "Indywidualny: suma 3600/suma czasów osoby; potokowy: 3600/maksimum czasów stanowisk."
    ],
    "extraOpen": [
      [
        "Jak ocenić dwa usprawnienia?",
        "Sprawdź wykonalność przypisania, nowe maksimum czasów, wydajność i zmianę względem wartości bazowej."
      ]
    ],
    "legacyRecall": false
  },
  {
    "id": "rules-orders",
    "group": "W2",
    "groupTitle": "Rozwój myśli o zarządzaniu",
    "title": "Formalne reguły przyjmowania zamówień",
    "source": "Rozwinięcie modułu W2 · autorskie przykłady",
    "sections": [
      [
        "Dane decyzji",
        "Wartość sprzedaży, przewidywana marża, wiarygodność płatnicza, warunki realizacji oraz termin. Wysoka wartość nie oznacza wysokiego zysku ani niskiego ryzyka."
      ],
      [
        "Reguły i kolejność",
        "Ustal warunki w kolejności priorytetów. Pierwsza pasująca reguła rozstrzyga przypadek. Dodaj regułę domyślną, aby przypadek nie pozostał bez decyzji. Reguły mają stosować się jednakowo do podobnych danych."
      ],
      [
        "Test niezależny",
        "Sprawdź reguły na nowych zamówieniach, bez zmieniania ich po poznaniu wyniku. Oddziel zgodność z procedurą od jakości biznesowej decyzji. Procedura może być konsekwentna, ale nietrafna."
      ]
    ],
    "body": "Wartość sprzedaży, przewidywana marża, wiarygodność płatnicza, warunki realizacji oraz termin. Wysoka wartość nie oznacza wysokiego zysku ani niskiego ryzyka. Ustal warunki w kolejności priorytetów. Pierwsza pasująca reguła rozstrzyga przypadek. Dodaj regułę domyślną, aby przypadek nie pozostał bez decyzji. Reguły mają stosować się jednakowo do podobnych danych. Sprawdź reguły na nowych zamówieniach, bez zmieniania ich po poznaniu wyniku. Oddziel zgodność z procedurą od jakości biznesowej decyzji. Procedura może być konsekwentna, ale nietrafna.",
    "example": "Reguła 1 odrzuca zlecenie z niedostępnymi częściami; reguła 2 akceptuje marżę ≥ 20%. Zamówienie z marżą 30% i brakami odrzucamy zgodnie z pierwszą regułą.",
    "trap": "Nie należy mylić zgodności z regułą z poprawnością ekonomiczną.",
    "flashcards": [
      {
        "id": "rules-orders-f1",
        "prompt": "Pierwsza pasująca reguła",
        "answer": "Rozstrzyga przypadek zgodnie z ustalonym priorytetem.",
        "explanation": ""
      },
      {
        "id": "rules-orders-f2",
        "prompt": "Reguła domyślna",
        "answer": "Rozstrzyga przypadek nieobjęty wcześniejszymi warunkami.",
        "explanation": ""
      },
      {
        "id": "rules-orders-f3",
        "prompt": "Test nowych przypadków",
        "answer": "Sprawdza uogólnienie reguł bez zmiany ich po wyniku.",
        "explanation": ""
      },
      {
        "id": "rules-orders-f4",
        "prompt": "Marża brutto",
        "answer": "Relacja zysku brutto na sprzedaży do wartości sprzedaży, według przyjętej definicji kosztu.",
        "explanation": ""
      }
    ],
    "questions": [
      {
        "id": "rules-orders-1",
        "prompt": "Dwie reguły pasują i mają różne decyzje. Co rozstrzyga w modelu?",
        "answer": "Pierwsza w ustalonej kolejności",
        "options": [
          "Pierwsza w ustalonej kolejności",
          "Wyższa wartość sprzedaży zawsze",
          "Ostatnia reguła zawsze",
          "Losowanie"
        ],
        "explanation": "Priorytet jest częścią procedury.",
        "difficulty": "medium"
      },
      {
        "id": "rules-orders-2",
        "prompt": "Procedura jest stosowana poprawnie, ale akceptuje nierentowne zlecenie. Co wynika?",
        "answer": "Zgodność nie gwarantuje trafności",
        "options": [
          "Zgodność nie gwarantuje trafności",
          "Procedura na pewno nie została zastosowana",
          "Wszystkie reguły trzeba usunąć",
          "Marża nie ma znaczenia"
        ],
        "explanation": "Ocena zgodności i skutków jest odrębna.",
        "difficulty": "hard"
      }
    ],
    "open": [
      "Zaprojektuj trzy reguły i regułę domyślną.",
      "Np. odrzuć istotne braki, odrzuć poważne ryzyko płatnicze, zaakceptuj marżę powyżej progu, w pozostałych przypadkach eskaluj."
    ],
    "extraOpen": [
      [
        "Jak zbadać skuteczność reguł?",
        "Zastosuj je do nowych danych, sprawdź zgodność i oddzielnie wynik ekonomiczny."
      ]
    ],
    "legacyRecall": false
  },
  {
    "id": "plans",
    "group": "W3",
    "groupTitle": "Planowanie i decyzje",
    "title": "Misja, cele i rodzaje planów",
    "body": "Planowanie to świadome określanie przyszłych celów i sposobów ich osiągania. Misja wyznacza kierunek i przesłanki istnienia. Cele strategiczne dotyczą całej organizacji, taktyczne przekładają strategię na działania jednostek, operacyjne dotyczą realizacji zadań. Plany powinny się wzajemnie wspierać.",
    "example": "Strategiczny: rozwój nowej usługi. Taktyczny: przygotowanie zespołu i narzędzi. Operacyjny: test prototypu w piątek.",
    "trap": "Nie odróżniaj planów wyłącznie po liczbie miesięcy — znaczenie ma poziom i zakres.",
    "source": "W3, s. 2–3; ćw. 3",
    "questions": [
      {
        "id": "plans-1",
        "prompt": "Plan operacyjny służy przede wszystkim:",
        "answer": "Realizacji konkretnych zadań wynikających z planów wyższego rzędu",
        "options": [
          "Realizacji konkretnych zadań wynikających z planów wyższego rzędu",
          "Ustaleniu wyłącznie misji",
          "Zastąpieniu wszystkich planów strategicznych",
          "Wyłącznie kontroli zewnętrznej"
        ],
        "explanation": "Cele operacyjne konkretyzują działanie na niższym szczeblu."
      },
      {
        "id": "plans-2",
        "prompt": "Który porządek jest prawidłowy?",
        "answer": "Misja → strategiczne → taktyczne → operacyjne",
        "options": [
          "Misja → strategiczne → taktyczne → operacyjne",
          "Operacyjne → misja → taktyczne → strategiczne",
          "Taktyczne → operacyjne → misja",
          "Strategiczne → misja → operacyjne"
        ],
        "explanation": "Cele są uszczegóławiane od ogólnych do konkretnych."
      },
      {
        "id": "plans-case1",
        "prompt": "Plan działu sprzedaży na realizację strategii firmy jest przede wszystkim:",
        "answer": "Taktyczny",
        "options": [
          "Taktyczny",
          "Strategiczny zawsze",
          "Wyłącznie operacyjny",
          "Nie jest planem"
        ],
        "explanation": "Plan taktyczny przekłada strategię na działanie jednostki.",
        "difficulty": "medium"
      },
      {
        "id": "plans-case2",
        "prompt": "Firma zmienia hasło misji, ale nie określa priorytetów ani zasobów. Czego brakuje?",
        "answer": "Strategii i konkretnego planu",
        "options": [
          "Strategii i konkretnego planu",
          "Wyłącznie logo",
          "Jedynie nowej hierarchii",
          "Wszystkich artefaktów"
        ],
        "explanation": "Misja opisuje powód istnienia, nie zastępuje strategii.",
        "difficulty": "hard"
      }
    ],
    "sections": [
      [
        "Podstawy",
        "Planowanie to świadome określanie przyszłych celów i sposobów ich osiągania. Misja wyznacza kierunek i przesłanki istnienia. Cele strategiczne dotyczą całej organizacji, taktyczne przekładają strategię na działania jednostek, operacyjne dotyczą realizacji zadań. Plany powinny się wzajemnie wspierać."
      ],
      [
        "Od misji do harmonogramu",
        "Misja opisuje powód istnienia i ogólny kierunek, strategia określa priorytety i alokację zasobów, plany taktyczne przekładają strategię na działania jednostek, a operacyjne wyznaczają konkretne czynności. Horyzont jest pomocniczy: plan klasyfikujemy także według zakresu i poziomu odpowiedzialności."
      ]
    ],
    "flashcards": [
      {
        "id": "plans-f1",
        "prompt": "Plan strategiczny",
        "answer": "Priorytety i alokacja zasobów dla celów całej organizacji.",
        "explanation": ""
      },
      {
        "id": "plans-f2",
        "prompt": "Plan taktyczny",
        "answer": "Realizacja elementów strategii przez jednostki.",
        "explanation": ""
      }
    ],
    "open": [
      "Zbuduj hierarchię planów dla poprawy obsługi klienta.",
      "Misja, strategiczna poprawa jakości, taktyczny projekt działu, operacyjne zadania i mierniki."
    ],
    "legacyRecall": true
  },
  {
    "id": "planning",
    "group": "W3",
    "groupTitle": "Planowanie i decyzje",
    "title": "Etapy i zasady planowania",
    "body": "Etapy: ustalenie celów, identyfikacja problemu, poszukiwanie alternatyw, ocena konsekwencji, wybór, wdrażanie, kontrola. Zasady: celowość, prymat planowania, kompletność (każdy menedżer), skuteczność wdrożenia. Sporządzanie planów wymaga chronologii, hierarchii, współdziałania, poparcia kierownictwa, integracji z kontrolą i adekwatności do warunków. Prymat planowania oznacza, że pozostałe funkcje odnoszą się do planu. Kompletność dotyczy wszystkich szczebli. Celowość wymaga podporządkowania działań celowi, a skuteczność wdrożenia oceny wyniku i skutków ubocznych. Gdy warunki się zmieniają, korekta planu może być racjonalna. W zależności od organizacji uczestniczą zarząd, dyrektor naczelny, komitet dyrektorów, personel planistyczny, zespół zadaniowy i kierownicy pierwszej linii. Zasady sporządzania planów obejmują chronologię, hierarchię, współdziałanie kompetentnych osób, poparcie najwyższego kierownictwa, powiązanie planowania z kontrolą oraz adekwatność do przewidywanych warunków. Koźmiński i Piotrowski: świadomy wybór kierunku na podstawie celów, faktów i ocen. Krupski: antycypacyjne decyzje, zanim nadejdzie moment działania. Robbins: cele, strategia i spójna hierarchia planów koordynujących działania. W każdym ujęciu planowanie poprzedza wykonanie.",
    "example": "Zanim kupisz narzędzie, określ problem i porównaj kilka możliwych rozwiązań.",
    "trap": "Planowanie nie kończy się na wyborze: obejmuje wdrożenie i kontrolę.",
    "source": "W3, s. 3–4",
    "questions": [
      {
        "id": "planning-1",
        "prompt": "Co poprzedza dokonanie wyboru w modelu planowania?",
        "answer": "Ocena konsekwencji alternatyw",
        "options": [
          "Ocena konsekwencji alternatyw",
          "Kontrola realizacji",
          "Wdrażanie planu",
          "Zamrożenie kultury"
        ],
        "explanation": "Alternatywy trzeba porównać przed wyborem."
      },
      {
        "id": "planning-2",
        "prompt": "Kompletność planowania oznacza, że:",
        "answer": "Planują menedżerowie na wszystkich szczeblach",
        "options": [
          "Planują menedżerowie na wszystkich szczeblach",
          "Plan sporządza tylko zarząd",
          "Każdy plan musi zawierać wszystkie przyszłe zdarzenia",
          "Planowania nie można korygować"
        ],
        "explanation": "Jest to funkcja każdego menedżera, nie tylko zarządu."
      },
      {
        "id": "planning-case1",
        "prompt": "Plan zakłada popyt 100, a wiarygodne dane wskazują 60. Która zasada uzasadnia korektę?",
        "answer": "Adekwatność do warunków",
        "options": [
          "Adekwatność do warunków",
          "Zakaz zmian planów",
          "Jedność rozkazodawstwa",
          "Wzmocnienie negatywne"
        ],
        "explanation": "Plan powinien odpowiadać przewidywanym warunkom.",
        "difficulty": "medium"
      },
      {
        "id": "planning-case2",
        "prompt": "Dwa działy planują użycie tej samej maszyny w tym samym czasie. Co zaniedbano?",
        "answer": "Koordynację planów",
        "options": [
          "Koordynację planów",
          "Wyłącznie ocenę osobowości",
          "Wyłącznie kontrolę końcową",
          "Decentralizację z definicji"
        ],
        "explanation": "Plany muszą być spójne z dostępnymi zasobami.",
        "difficulty": "hard"
      }
    ],
    "sections": [
      [
        "Podstawy",
        "Etapy: ustalenie celów, identyfikacja problemu, poszukiwanie alternatyw, ocena konsekwencji, wybór, wdrażanie, kontrola. Zasady: celowość, prymat planowania, kompletność (każdy menedżer), skuteczność wdrożenia. Sporządzanie planów wymaga chronologii, hierarchii, współdziałania, poparcia kierownictwa, integracji z kontrolą i adekwatności do warunków."
      ],
      [
        "Planowanie wymaga aktualizacji",
        "Prymat planowania oznacza, że pozostałe funkcje odnoszą się do planu. Kompletność dotyczy wszystkich szczebli. Celowość wymaga podporządkowania działań celowi, a skuteczność wdrożenia oceny wyniku i skutków ubocznych. Gdy warunki się zmieniają, korekta planu może być racjonalna."
      ],
      [
        "Odpowiedzialność za planowanie",
        "W zależności od organizacji uczestniczą zarząd, dyrektor naczelny, komitet dyrektorów, personel planistyczny, zespół zadaniowy i kierownicy pierwszej linii. Zasady sporządzania planów obejmują chronologię, hierarchię, współdziałanie kompetentnych osób, poparcie najwyższego kierownictwa, powiązanie planowania z kontrolą oraz adekwatność do przewidywanych warunków."
      ],
      [
        "Trzy ujęcia planowania",
        "Koźmiński i Piotrowski: świadomy wybór kierunku na podstawie celów, faktów i ocen. Krupski: antycypacyjne decyzje, zanim nadejdzie moment działania. Robbins: cele, strategia i spójna hierarchia planów koordynujących działania. W każdym ujęciu planowanie poprzedza wykonanie."
      ]
    ],
    "flashcards": [
      {
        "id": "planning-f1",
        "prompt": "Prymat planowania",
        "answer": "Planowanie stanowi podstawę pozostałych funkcji.",
        "explanation": ""
      },
      {
        "id": "planning-f2",
        "prompt": "Kompletność planowania",
        "answer": "Planowanie jest funkcją każdego menedżera.",
        "explanation": ""
      },
      {
        "id": "planning-f3",
        "prompt": "Adekwatność planowania",
        "answer": "Dostosowanie planu do przewidywanych warunków.",
        "explanation": ""
      }
    ],
    "open": [
      "Omów siedem etapów planowania na przykładzie spóźnionych raportów.",
      "Cel, diagnoza problemu, alternatywy, konsekwencje, wybór, wdrożenie, kontrola."
    ],
    "legacyRecall": true
  },
  {
    "id": "mbo",
    "group": "W3",
    "groupTitle": "Planowanie i decyzje",
    "title": "Zarządzanie przez cele (ZPC)",
    "body": "ZPC/MBO przekształca cele ogólne w cele jednostek i pracowników. Kaskada: organizacja → zakłady → działy → pracownicy. Cele powinny być konkretne, uzgadniane, możliwe do oceny, wspierane informacją zwrotną. Bariery: niejasne cele, nieodpowiednie nagrody, opór, ograniczenia i zmienne otoczenie. Pomagają uczestnictwo, przeglądy i korekty.",
    "example": "Cel organizacji: poprawić jakość obsługi. Zespół uzgadnia mierzalne zadanie, otrzymuje zasoby i regularnie ocenia postępy.",
    "trap": "ZPC nie oznacza wyłącznie narzucenia wskaźników z góry.",
    "source": "W3, s. 4–6; ćw. 3 – Drucker",
    "questions": [
      {
        "id": "mbo-1",
        "prompt": "Co jest istotą ZPC?",
        "answer": "Powiązanie celów jednostek i pracowników z celami organizacji",
        "options": [
          "Powiązanie celów jednostek i pracowników z celami organizacji",
          "Wyłącznie kontrola po zakończeniu pracy",
          "Zakaz samokontroli",
          "Zastąpienie celów premią"
        ],
        "explanation": "Cele są kaskadowane, uzgadniane i weryfikowane."
      },
      {
        "id": "mbo-2",
        "prompt": "Jak ograniczyć bariery planowania?",
        "answer": "Uczestnictwo pracowników i regularna korekta planów",
        "options": [
          "Uczestnictwo pracowników i regularna korekta planów",
          "Ukrywanie celów",
          "Brak informacji zwrotnej",
          "Nagrody sprzeczne z celami"
        ],
        "explanation": "Komunikacja, spójność i przeglądy wspierają realizację."
      },
      {
        "id": "mbo-case1",
        "prompt": "Pracownik ma ustalony cel, ale nie ma zasobów ani prawa decyzji. Co należy poprawić?",
        "answer": "Zapewnić warunki i uprawnienia do realizacji",
        "options": [
          "Zapewnić warunki i uprawnienia do realizacji",
          "Podwyższyć cel bez wsparcia",
          "Znieść przeglądy",
          "Ukryć cel"
        ],
        "explanation": "ZPC wymaga wykonalnych uzgodnień i zasobów.",
        "difficulty": "medium"
      },
      {
        "id": "mbo-case2",
        "prompt": "Wskaźnik liczby zamówień zwiększył liczbę reklamacji. Jak skorygować ZPC?",
        "answer": "Połączyć ilość z jakością i przeglądać skutki",
        "options": [
          "Połączyć ilość z jakością i przeglądać skutki",
          "Nagradzać jeszcze wyższą ilość",
          "Nie mierzyć jakości",
          "Zastąpić cel liczbą spotkań"
        ],
        "explanation": "Mierniki powinny wspierać rzeczywisty cel, a nie zachęcać do obchodzenia.",
        "difficulty": "hard"
      }
    ],
    "sections": [
      [
        "Podstawy",
        "ZPC/MBO przekształca cele ogólne w cele jednostek i pracowników. Kaskada: organizacja → zakłady → działy → pracownicy. Cele powinny być konkretne, uzgadniane, możliwe do oceny, wspierane informacją zwrotną. Bariery: niejasne cele, nieodpowiednie nagrody, opór, ograniczenia i zmienne otoczenie. Pomagają uczestnictwo, przeglądy i korekty."
      ],
      [
        "ZPC w codziennej pracy",
        "Wspólne uzgodnienie celów i planów zwiększa jasność odpowiedzialności. Pracownik potrzebuje zasobów oraz sprawdzalnych kryteriów. Przeglądy służą ocenie i korekcie, a nie tylko rozliczeniu. Nagradzać należy działania zgodne z celem, aby nie promować obchodzenia miernika."
      ],
      [
        "Przebieg programu ZPC",
        "Uruchomienie programu, ustalenie i przekazanie celów oraz planów organizacji, wspólne uzgodnienie celów i planów jednostek, okresowe przeglądy i ocena. Spotkania, doradztwo, zasoby oraz sprawdzalne cele pomagają utrzymać spójność programu."
      ]
    ],
    "flashcards": [
      {
        "id": "mbo-f1",
        "prompt": "ZPC / MBO",
        "answer": "Zarządzanie przez cele.",
        "explanation": ""
      },
      {
        "id": "mbo-f2",
        "prompt": "Kaskada celów",
        "answer": "Przekładanie celów ogólnych na cele niższych poziomów.",
        "explanation": ""
      },
      {
        "id": "mbo-f3",
        "prompt": "Przegląd ZPC",
        "answer": "Okresowa ocena postępu i korekta uzgodnionych planów.",
        "explanation": ""
      }
    ],
    "open": [
      "Co musi wystąpić oprócz kaskady w ZPC?",
      "Udział pracowników, zasoby, jasne mierniki, przeglądy i informacja zwrotna."
    ],
    "legacyRecall": true
  },
  {
    "id": "decision",
    "group": "W3",
    "groupTitle": "Planowanie i decyzje",
    "title": "Racjonalność i warunki decyzji",
    "body": "Decyzja jest celowym wyborem co najmniej jednej z dwóch lub więcej alternatyw. Decyzje programowane dotyczą powtarzalnych sytuacji; nieprogramowane — nowych problemów. Pewność: znane skutki; ryzyko: można oszacować prawdopodobieństwa; niepewność: brak wystarczających podstaw do ich ustalenia. Simon: ograniczona racjonalność, poziom aspiracji i rozwiązanie satysfakcjonujące. Decyzje programowane można powtarzać zgodnie z procedurą. Nieprogramowane wymagają diagnozy nowego problemu. Ryzyko oznacza możliwość oszacowania prawdopodobieństw, niepewność brak odpowiedniej podstawy do takiej oceny. Simon wyjaśnia wybór wariantu satysfakcjonującego przy ograniczeniach informacji i czasu. Decyzje strategiczne są zwykle podejmowane wysoko, mają długi horyzont i słabo ustrukturalizowany charakter. Dylemat może oznaczać wybór między równie atrakcyjnymi alternatywami, równie niezadowalającymi alternatywami lub wariantami łączącymi korzyści ze skutkami negatywnymi. Decyzje w warunkach konfliktu i kryzysu są odrębnymi przykładami trudnych warunków. Poziom aspiracji jest granicą oczekiwanych efektów, przy której wariant uznaje się za wystarczająco dobry. Przy ograniczonej racjonalności człowiek często kończy poszukiwanie na takim wariancie, zamiast badać każdą możliwość. Poziom można dostosować do informacji o realnych warunkach.",
    "example": "Przy wyborze dostawcy nie zawsze da się przeanalizować wszystkie oferty; można wybrać pierwszą spełniającą uzgodnione wymagania.",
    "trap": "Decyzja satysfakcjonująca nie oznacza losowej decyzji. Ryzyko i niepewność nie są tożsame.",
    "source": "W3, s. 7–10; ćw. 3 – Simon",
    "questions": [
      {
        "id": "decision-1",
        "prompt": "Prawdopodobieństwa skutków można oszacować. To warunki:",
        "answer": "Ryzyka",
        "options": [
          "Ryzyka",
          "Pewności",
          "Niepewności bez danych",
          "Braku alternatyw"
        ],
        "explanation": "Ryzyko odróżnia się od niepewności możliwością oszacowania prawdopodobieństw."
      },
      {
        "id": "decision-2",
        "prompt": "Wybór pierwszego wariantu spełniającego wymagania to koncepcja:",
        "answer": "Decyzji satysfakcjonującej Simona",
        "options": [
          "Decyzji satysfakcjonującej Simona",
          "Pełnej optymalizacji",
          "Biurokracji Webera",
          "Teorii ERG"
        ],
        "explanation": "Ograniczenia informacji i czasu uzasadniają wybór wystarczająco dobry."
      },
      {
        "id": "decision-case1",
        "prompt": "Powtarzalne zatwierdzanie faktur według procedury to decyzja:",
        "answer": "Programowana",
        "options": [
          "Programowana",
          "Nieprogramowana",
          "Strategiczna z definicji",
          "Podejmowana wyłącznie w niepewności"
        ],
        "explanation": "Powtarzalny problem ma regułę postępowania.",
        "difficulty": "medium"
      },
      {
        "id": "decision-case2",
        "prompt": "Dostępne są wiarygodne prawdopodobieństwa dwóch skutków decyzji. Warunki?",
        "answer": "Ryzyko",
        "options": [
          "Ryzyko",
          "Pewność",
          "Niepewność bez możliwości oszacowania",
          "Brak alternatyw"
        ],
        "explanation": "Ryzyko zakłada możliwość oszacowania prawdopodobieństw.",
        "difficulty": "hard"
      }
    ],
    "sections": [
      [
        "Podstawy",
        "Decyzja jest celowym wyborem co najmniej jednej z dwóch lub więcej alternatyw. Decyzje programowane dotyczą powtarzalnych sytuacji; nieprogramowane — nowych problemów. Pewność: znane skutki; ryzyko: można oszacować prawdopodobieństwa; niepewność: brak wystarczających podstaw do ich ustalenia. Simon: ograniczona racjonalność, poziom aspiracji i rozwiązanie satysfakcjonujące."
      ],
      [
        "Warunki decyzji i ograniczenia",
        "Decyzje programowane można powtarzać zgodnie z procedurą. Nieprogramowane wymagają diagnozy nowego problemu. Ryzyko oznacza możliwość oszacowania prawdopodobieństw, niepewność brak odpowiedniej podstawy do takiej oceny. Simon wyjaśnia wybór wariantu satysfakcjonującego przy ograniczeniach informacji i czasu."
      ],
      [
        "Trudne decyzje i dylematy",
        "Decyzje strategiczne są zwykle podejmowane wysoko, mają długi horyzont i słabo ustrukturalizowany charakter. Dylemat może oznaczać wybór między równie atrakcyjnymi alternatywami, równie niezadowalającymi alternatywami lub wariantami łączącymi korzyści ze skutkami negatywnymi. Decyzje w warunkach konfliktu i kryzysu są odrębnymi przykładami trudnych warunków."
      ],
      [
        "Poziom aspiracji Simona",
        "Poziom aspiracji jest granicą oczekiwanych efektów, przy której wariant uznaje się za wystarczająco dobry. Przy ograniczonej racjonalności człowiek często kończy poszukiwanie na takim wariancie, zamiast badać każdą możliwość. Poziom można dostosować do informacji o realnych warunkach."
      ]
    ],
    "flashcards": [
      {
        "id": "decision-f1",
        "prompt": "Decyzja programowana",
        "answer": "Powtarzalna sytuacja obsługiwana ustaloną procedurą.",
        "explanation": ""
      },
      {
        "id": "decision-f2",
        "prompt": "Decyzja satysfakcjonująca",
        "answer": "Wariant spełniający przyjęty poziom wymagań.",
        "explanation": ""
      },
      {
        "id": "decision-f3",
        "prompt": "Dylemat decyzyjny",
        "answer": "Wybór między alternatywami, których korzyści i wady utrudniają rozstrzygnięcie.",
        "explanation": ""
      }
    ],
    "open": [
      "Rozróżnij pewność, ryzyko i niepewność.",
      "Znane skutki, szacowalne prawdopodobieństwa, brak podstaw do ich wiarygodnego szacowania."
    ],
    "legacyRecall": true
  },
  {
    "id": "rationality",
    "group": "W3",
    "groupTitle": "Planowanie i decyzje",
    "title": "Racjonalność metodologiczna i rzeczowa",
    "body": "Oceniamy sposób podjęcia decyzji: wykorzystanie dostępnych informacji, zdefiniowanie problemu i porównanie alternatyw zgodnie z regułami decyzyjnymi. Oceniamy, czy realizacja wybranego wariantu prowadzi do celu. Dobrze przygotowana decyzja może nie osiągnąć celu wskutek nieprzewidzianych zdarzeń. Rozpoznanie sytuacji, identyfikacja możliwości, ocena wykonalności i konsekwencji, wybór i wdrożenie, obserwacja rezultatów. Ograniczenia informacji i czasu mogą uniemożliwić pełną optymalizację.",
    "sections": [
      [
        "Metodologiczna",
        "Oceniamy sposób podjęcia decyzji: wykorzystanie dostępnych informacji, zdefiniowanie problemu i porównanie alternatyw zgodnie z regułami decyzyjnymi."
      ],
      [
        "Rzeczowa",
        "Oceniamy, czy realizacja wybranego wariantu prowadzi do celu. Dobrze przygotowana decyzja może nie osiągnąć celu wskutek nieprzewidzianych zdarzeń."
      ],
      [
        "Proces",
        "Rozpoznanie sytuacji, identyfikacja możliwości, ocena wykonalności i konsekwencji, wybór i wdrożenie, obserwacja rezultatów. Ograniczenia informacji i czasu mogą uniemożliwić pełną optymalizację."
      ]
    ],
    "example": "Firma rzetelnie oceniła dostawców, lecz wybrany dostawca doznał nieprzewidzianej awarii. Metoda mogła być racjonalna mimo nieosiągnięcia celu.",
    "trap": "Wynik decyzji i jakość procesu trzeba oceniać oddzielnie.",
    "source": "Rozwinięcie modułu W3",
    "flashcards": [
      {
        "id": "rationality-f1",
        "prompt": "Racjonalność metodologiczna",
        "answer": "Jakość metody i wykorzystania informacji.",
        "explanation": ""
      },
      {
        "id": "rationality-f2",
        "prompt": "Racjonalność rzeczowa",
        "answer": "Czy realizacja wariantu prowadzi do celu.",
        "explanation": ""
      },
      {
        "id": "rationality-f3",
        "prompt": "Ograniczona racjonalność",
        "answer": "Ograniczenia informacji, czasu i poznania.",
        "explanation": ""
      }
    ],
    "open": [
      "Porównaj oba rodzaje racjonalności na przykładzie.",
      "Metoda wyboru wobec dostępnych informacji oraz wynik wobec celu; możliwe rozbieżności."
    ],
    "questions": [
      {
        "id": "rationality-1",
        "prompt": "Rzetelny wybór, który nie osiągnął celu z powodu nieprzewidzianego zdarzenia, może być racjonalny:",
        "answer": "Metodologicznie",
        "options": [
          "Metodologicznie",
          "Rzeczowo z definicji",
          "Wyłącznie losowo",
          "W obu znaczeniach z definicji"
        ],
        "explanation": "Metodologiczna dotyczy sposobu wyboru."
      },
      {
        "id": "rationality-2",
        "prompt": "Co ocenia racjonalność rzeczowa?",
        "answer": "Czy realizacja wariantu prowadzi do celu",
        "options": [
          "Czy realizacja wariantu prowadzi do celu",
          "Wyłącznie liczbę informacji",
          "Wyłącznie czas analizy",
          "Formalny szczebel decydenta"
        ],
        "explanation": "Rzeczowa dotyczy wyniku względem celu."
      },
      {
        "id": "rationality-case1",
        "prompt": "Wybór dokonany losowo przypadkiem osiąga cel. Co można stwierdzić?",
        "answer": "Może być rzeczowo racjonalny, nie dowodzi racjonalności metodologicznej",
        "options": [
          "Może być rzeczowo racjonalny, nie dowodzi racjonalności metodologicznej",
          "Zawsze jest metodologicznie racjonalny",
          "Nie może osiągnąć celu",
          "Losowość dowodzi optymalności"
        ],
        "explanation": "Wynik i jakość procedury są odrębne.",
        "difficulty": "medium"
      },
      {
        "id": "rationality-case2",
        "prompt": "Menedżer użył wiarygodnych danych, porównał warianty, ale wystąpił nieprzewidywalny szok. Co ocenić osobno?",
        "answer": "Metodę wyboru i osiągnięcie celu",
        "options": [
          "Metodę wyboru i osiągnięcie celu",
          "Wyłącznie wynik",
          "Wyłącznie liczbę alternatyw",
          "Wyłącznie szczebel decydenta"
        ],
        "explanation": "Racjonalność metodologiczna i rzeczowa mogą się różnić.",
        "difficulty": "hard"
      }
    ],
    "legacyRecall": false
  },
  {
    "id": "criteria",
    "group": "W3",
    "groupTitle": "Planowanie i decyzje",
    "title": "Kryteria oceny decyzji",
    "body": "Trafność: rozwiązanie problemu. Ekonomiczność: korzystna relacja efektów do nakładów. Łatwość: dopasowanie do warunków. Legalność: zgodność z przepisami. Ograniczone ryzyko: unikanie nadmiernej niepewności. Szybkość: czas realizacji. Najszybsze rozwiązanie może być droższe, a najtańsze mniej bezpieczne. Najpierw odrzuca się warianty niespełniające obowiązkowych ograniczeń. Przy wspólnej skali ocen i uzgodnionych wagach można obliczyć sumę ważoną. Wynik zależy od wag i ocen. Legalności nie należy kompensować wysoką punktacją innych kryteriów.",
    "sections": [
      [
        "Sześć kryteriów",
        "Trafność: rozwiązanie problemu. Ekonomiczność: korzystna relacja efektów do nakładów. Łatwość: dopasowanie do warunków. Legalność: zgodność z przepisami. Ograniczone ryzyko: unikanie nadmiernej niepewności. Szybkość: czas realizacji."
      ],
      [
        "Konflikty kryteriów",
        "Najszybsze rozwiązanie może być droższe, a najtańsze mniej bezpieczne. Najpierw odrzuca się warianty niespełniające obowiązkowych ograniczeń."
      ],
      [
        "Macierz oceny — uzupełnienie",
        "Przy wspólnej skali ocen i uzgodnionych wagach można obliczyć sumę ważoną. Wynik zależy od wag i ocen. Legalności nie należy kompensować wysoką punktacją innych kryteriów."
      ]
    ],
    "example": "Dwie legalne oferty różnią się ceną i czasem. Przy pilnym zamówieniu większą wagę można nadać terminowi.",
    "trap": "Ważona ocena nie usuwa odpowiedzialności za przyjęte założenia.",
    "source": "Rozwinięcie modułu W3",
    "flashcards": [
      {
        "id": "criteria-f1",
        "prompt": "Trafność",
        "answer": "Stopień rozwiązania problemu.",
        "explanation": ""
      },
      {
        "id": "criteria-f2",
        "prompt": "Ekonomiczność",
        "answer": "Relacja efektów do nakładów.",
        "explanation": ""
      },
      {
        "id": "criteria-f3",
        "prompt": "Legalność",
        "answer": "Zgodność z obowiązującymi regułami prawnymi.",
        "explanation": ""
      }
    ],
    "open": [
      "Wymień sześć kryteriów i wyjaśnij ich konflikty.",
      "Trafność, ekonomiczność, łatwość, legalność, ryzyko, szybkość; przykład kompromisu."
    ],
    "questions": [
      {
        "id": "criteria-1",
        "prompt": "Które kryterium dotyczy zgodności z przepisami?",
        "answer": "Legalność",
        "options": [
          "Legalność",
          "Szybkość",
          "Ekonomiczność",
          "Trafność"
        ],
        "explanation": "Legalność jest warunkiem zgodności działania z prawem."
      },
      {
        "id": "criteria-2",
        "prompt": "Które kryterium dotyczy dopasowania wariantu do warunków wykonania?",
        "answer": "Łatwość realizacji",
        "options": [
          "Łatwość realizacji",
          "Legalność",
          "Szybkość",
          "Trafność"
        ],
        "explanation": "Chodzi o wykonalność w danych warunkach."
      },
      {
        "id": "criteria-case1",
        "prompt": "Oferta jest szybka i tania, lecz nielegalna. W poprawnym procesie:",
        "answer": "Odrzucamy ją przed porównaniem dopuszczalnych ofert",
        "options": [
          "Odrzucamy ją przed porównaniem dopuszczalnych ofert",
          "Legalność kompensujemy niższą ceną",
          "Zawsze wybieramy najtańszą",
          "Zwiększamy wagę szybkości do 100%"
        ],
        "explanation": "Obowiązkowe ograniczenia nie podlegają kompensacji.",
        "difficulty": "medium"
      },
      {
        "id": "criteria-case2",
        "prompt": "Oceny A=8 i 4, B=5 i 9; wagi 75% i 25%. Wygrywa:",
        "answer": "A, 7 pkt wobec 6 pkt",
        "options": [
          "A, 7 pkt wobec 6 pkt",
          "B, 9 pkt wobec 8 pkt",
          "Remis 6 pkt",
          "B, 7 pkt wobec 6 pkt"
        ],
        "explanation": "A=6+1=7; B=3,75+2,25=6.",
        "difficulty": "hard"
      }
    ],
    "legacyRecall": false
  },
  {
    "id": "goals",
    "group": "W3",
    "groupTitle": "Planowanie i decyzje",
    "title": "Funkcje celów, bariery i kaskada",
    "body": "Nadają kierunek, wpływają na plany, motywują i umożliwiają ocenę oraz kontrolę. Misja opisuje powód istnienia, a cele określają rezultaty. Cele organizacji konkretyzuje się na poziomie jednostek, działów i pracowników. Ustalaj kluczowe zadania, wyzwania, priorytety, uczestnictwo pracownika, informację zwrotną oraz powiązanie nagród z wynikiem. Niewłaściwe cele i nagrody, zmienne otoczenie, opór oraz ograniczone zasoby. Pomagają wspólne ustalenia, spójność między szczeblami i regularne przeglądy. SMART jest pomocniczym narzędziem, nie całą metodą ZPC.",
    "sections": [
      [
        "Po co cele",
        "Nadają kierunek, wpływają na plany, motywują i umożliwiają ocenę oraz kontrolę. Misja opisuje powód istnienia, a cele określają rezultaty."
      ],
      [
        "Kaskada ZPC",
        "Cele organizacji konkretyzuje się na poziomie jednostek, działów i pracowników. Ustalaj kluczowe zadania, wyzwania, priorytety, uczestnictwo pracownika, informację zwrotną oraz powiązanie nagród z wynikiem."
      ],
      [
        "Bariery",
        "Niewłaściwe cele i nagrody, zmienne otoczenie, opór oraz ograniczone zasoby. Pomagają wspólne ustalenia, spójność między szczeblami i regularne przeglądy. SMART jest pomocniczym narzędziem, nie całą metodą ZPC."
      ]
    ],
    "example": "Cel strategiczny: poprawić obsługę. Cel działu: skrócić czas odpowiedzi. Zadanie: ustalić dyżury i mierzyć czas realizacji.",
    "trap": "Cel liczbowy bez kontroli jakości może wywołać zachowania sprzeczne z misją.",
    "source": "Rozwinięcie modułu W3",
    "flashcards": [
      {
        "id": "goals-f1",
        "prompt": "Funkcje celów",
        "answer": "Kierunek, planowanie, motywacja, ocena i kontrola.",
        "explanation": ""
      },
      {
        "id": "goals-f2",
        "prompt": "Kaskada",
        "answer": "Od celów ogólnych do celów jednostek i pracowników.",
        "explanation": ""
      },
      {
        "id": "goals-f3",
        "prompt": "Bariera ZPC",
        "answer": "Np. niespójny system nagród.",
        "explanation": ""
      }
    ],
    "open": [
      "Wyjaśnij kaskadę celów i bariery ZPC.",
      "Cele strategiczne, taktyczne, operacyjne; współudział, spójność, feedback i nagrody."
    ],
    "questions": [
      {
        "id": "goals-1",
        "prompt": "Które działanie przeciwdziała barierom planowania?",
        "answer": "Przeglądy i korekty celów",
        "options": [
          "Przeglądy i korekty celów",
          "Ukrywanie celu przed wykonawcą",
          "Nagradzanie sprzeczne z celem",
          "Zakaz informacji zwrotnej"
        ],
        "explanation": "Przeglądy pozwalają dostosować cele do zmian."
      },
      {
        "id": "goals-2",
        "prompt": "Która funkcja celów umożliwia porównanie wyniku z oczekiwaniem?",
        "answer": "Ocena i kontrola",
        "options": [
          "Ocena i kontrola",
          "Wyłącznie integracja",
          "Wyłącznie komunikacja",
          "Wyłącznie podział pracy"
        ],
        "explanation": "Cel stanowi punkt odniesienia do oceny."
      },
      {
        "id": "goals-case1",
        "prompt": "Cel 'poprawić obsługę' nie ma miernika ani terminu. Czego brakuje do kontroli?",
        "answer": "Sprawdzalnego rezultatu i ram czasowych",
        "options": [
          "Sprawdzalnego rezultatu i ram czasowych",
          "Większej liczby szczebli",
          "Władzy eksperckiej zawsze",
          "Tylko motywatora finansowego"
        ],
        "explanation": "Jasne kryterium ułatwia ocenę realizacji.",
        "difficulty": "medium"
      },
      {
        "id": "goals-case2",
        "prompt": "Dwa cele są możliwe, ale konkurują o ten sam budżet. Co robić?",
        "answer": "Ustalić priorytet i wykonalną alokację",
        "options": [
          "Ustalić priorytet i wykonalną alokację",
          "Uznać każdy cel za nadrzędny",
          "Nie informować wykonawców",
          "Zlikwidować kontrolę"
        ],
        "explanation": "Hierarchia celów ułatwia rozwiązywanie konfliktów zasobowych.",
        "difficulty": "hard"
      }
    ],
    "legacyRecall": false
  },
  {
    "id": "quarter-plan",
    "group": "W3",
    "groupTitle": "Planowanie i decyzje",
    "title": "Planowanie 12 kwartałów: kapitał i efekty odroczone",
    "source": "Rozwinięcie modułu W3 · autorskie przykłady",
    "sections": [
      [
        "Trzy wskaźniki",
        "Rozwój, stabilność i rynek opisują różne cele strategiczne. W modelu ćwiczeniowym wszystkie mają osiągnąć co najmniej 10 po 12 turach. Maksymalizacja samego kapitału nie wystarcza."
      ],
      [
        "Rozliczenie kwartalne",
        "Najpierw rozlicz efekty wcześniejszych inwestycji przypadające na bieżący okres. Potem sprawdź dostępność i warunki działania, wybierz jedną decyzję, przelicz kapitał oraz wskaźniki. Nie wolno pożyczać ani zejść poniżej zera; od czwartego kwartału po decyzji musi pozostać co najmniej 1 jednostka kapitału."
      ],
      [
        "Kamienie milowe",
        "Po kwartale 4 wskaźniki ≥4/4/4, po kwartale 8 ≥7/7/7 dają po 1 jednostce premii kapitałowej. To cele dobrowolne. Cel końcowy jest obowiązkowy; premia końcowa +1 za każdy wskaźnik ≥11. Plan trzeba korygować po zmianie warunków."
      ]
    ],
    "body": "Rozwój, stabilność i rynek opisują różne cele strategiczne. W modelu ćwiczeniowym wszystkie mają osiągnąć co najmniej 10 po 12 turach. Maksymalizacja samego kapitału nie wystarcza. Najpierw rozlicz efekty wcześniejszych inwestycji przypadające na bieżący okres. Potem sprawdź dostępność i warunki działania, wybierz jedną decyzję, przelicz kapitał oraz wskaźniki. Nie wolno pożyczać ani zejść poniżej zera; od czwartego kwartału po decyzji musi pozostać co najmniej 1 jednostka kapitału. Po kwartale 4 wskaźniki ≥4/4/4, po kwartale 8 ≥7/7/7 dają po 1 jednostce premii kapitałowej. To cele dobrowolne. Cel końcowy jest obowiązkowy; premia końcowa +1 za każdy wskaźnik ≥11. Plan trzeba korygować po zmianie warunków.",
    "example": "Kapitał 5, zaplanowany wpływ 2, koszt decyzji 4: po rozliczeniu 7, po decyzji 3 przed ewentualną premią.",
    "trap": "Premia końcowa nie finansuje wcześniejszej decyzji.",
    "flashcards": [
      {
        "id": "quarter-plan-f1",
        "prompt": "Rezerwa płynnościowa",
        "answer": "Od T4 po decyzji minimum 1 jednostka kapitału.",
        "explanation": ""
      },
      {
        "id": "quarter-plan-f2",
        "prompt": "Efekt odroczony",
        "answer": "Skutek wcześniejszej decyzji rozliczany w zaplanowanym okresie.",
        "explanation": ""
      },
      {
        "id": "quarter-plan-f3",
        "prompt": "Cel obowiązkowy",
        "answer": "Po T12 wszystkie trzy wskaźniki ≥10.",
        "explanation": ""
      },
      {
        "id": "quarter-plan-f4",
        "prompt": "Kamień milowy",
        "answer": "Po T4 ≥4/4/4, po T8 ≥7/7/7; premia 1.",
        "explanation": ""
      }
    ],
    "questions": [
      {
        "id": "quarter-plan-1",
        "prompt": "Kapitał 5, wpływ odroczony 2, koszt 4. Kapitał po decyzji?",
        "answer": "3",
        "options": [
          "3",
          "1",
          "7",
          "11"
        ],
        "explanation": "5+2−4 = 3.",
        "difficulty": "medium"
      },
      {
        "id": "quarter-plan-2",
        "prompt": "Po T12 wskaźniki 12/9/12, wysoki kapitał. Czy cel obowiązkowy spełniony?",
        "answer": "Nie, stabilność poniżej 10",
        "options": [
          "Nie, stabilność poniżej 10",
          "Tak, suma przekracza 30",
          "Tak, dwa przekraczają 11",
          "Tak, kapitał wystarczy"
        ],
        "explanation": "Każdy wskaźnik musi osiągnąć próg.",
        "difficulty": "hard"
      }
    ],
    "open": [
      "Wyjaśnij kolejność rozliczeń kwartału.",
      "Wpływy odroczone, warunki, jedna decyzja, aktualizacja kapitału i wskaźników, ewentualna premia."
    ],
    "extraOpen": [
      [
        "Dlaczego maksymalizacja kapitału w każdym kwartale może być zła?",
        "Może pozbawić organizację przyszłych efektów inwestycji i uniemożliwić osiągnięcie celów."
      ]
    ],
    "legacyRecall": false
  },
  {
    "id": "structure",
    "group": "W4",
    "groupTitle": "Struktury organizacyjne",
    "title": "Struktura, schemat i więzi",
    "body": "Struktura to układ elementów i więzi koordynujących podział zadań. Schemat jest graficznym modelem, nie całą rzeczywistością. Więzi: hierarchiczne (podległość), specjalistyczne (wiedza i doradztwo), techniczne (zależność procesu), informacyjne (przepływ danych), przestrzenne (rozmieszczenie).",
    "example": "Dział przygotowuje dane dla drugiego działu: więź informacyjna, a gdy etap zależy od zakończenia poprzedniego — także techniczna.",
    "trap": "Struktura i schemat nie są synonimami.",
    "source": "W4, s. 2–3; ćw. 4",
    "questions": [
      {
        "id": "structure-1",
        "prompt": "Przepływ danych między komórkami to więź:",
        "answer": "Informacyjna",
        "options": [
          "Informacyjna",
          "Hierarchiczna",
          "Przestrzenna",
          "Wyłącznie finansowa"
        ],
        "explanation": "Więź informacyjna dotyczy przekazywania informacji."
      },
      {
        "id": "structure-2",
        "prompt": "Graficzny model budowy organizacji to:",
        "answer": "Schemat organizacyjny",
        "options": [
          "Schemat organizacyjny",
          "Misja",
          "System nagród",
          "Norma kontroli"
        ],
        "explanation": "Schemat przedstawia części i zależności organizacji."
      },
      {
        "id": "structure-case1",
        "prompt": "Etap pakowania czeka na zakończenie montażu. Dominująca więź:",
        "answer": "Techniczna",
        "options": [
          "Techniczna",
          "Hierarchiczna zawsze",
          "Przestrzenna z definicji",
          "Wyłącznie informacyjna"
        ],
        "explanation": "Zależność wynika z kolejności procesu.",
        "difficulty": "medium"
      },
      {
        "id": "structure-case2",
        "prompt": "Dwa działy wymieniają dane bez formalnej podległości. Przykład więzi:",
        "answer": "Informacyjnej",
        "options": [
          "Informacyjnej",
          "Hierarchicznej z definicji",
          "Wyłącznie prawnej",
          "Władzy przymusu"
        ],
        "explanation": "Przepływ danych tworzy więź informacyjną.",
        "difficulty": "hard"
      }
    ],
    "sections": [
      [
        "Podstawy",
        "Struktura to układ elementów i więzi koordynujących podział zadań. Schemat jest graficznym modelem, nie całą rzeczywistością. Więzi: hierarchiczne (podległość), specjalistyczne (wiedza i doradztwo), techniczne (zależność procesu), informacyjne (przepływ danych), przestrzenne (rozmieszczenie)."
      ],
      [
        "Więzi formalne i rzeczywiste",
        "Więź hierarchiczna opisuje podległość, specjalistyczna współpracę opartą na kompetencjach, techniczna zależność etapów, informacyjna przepływ danych, przestrzenna rozmieszczenie. Jedno powiązanie może mieć kilka aspektów. Schemat formalny nie pokazuje wszystkich relacji nieformalnych."
      ]
    ],
    "flashcards": [
      {
        "id": "structure-f1",
        "prompt": "Więź techniczna",
        "answer": "Zależność wynikająca z przebiegu procesu pracy.",
        "explanation": ""
      },
      {
        "id": "structure-f2",
        "prompt": "Więź specjalistyczna",
        "answer": "Powiązanie wynikające z kompetencji i specjalizacji.",
        "explanation": ""
      }
    ],
    "open": [
      "Podaj pięć rodzajów więzi z przykładami.",
      "Hierarchiczna, specjalistyczna, techniczna, informacyjna, przestrzenna."
    ],
    "legacyRecall": true
  },
  {
    "id": "span",
    "group": "W4",
    "groupTitle": "Struktury organizacyjne",
    "title": "Hierarchia, rozpiętość i zasięg",
    "body": "Hierarchia służbowa porządkuje podległość i odpowiedzialność. Jedność kierownictwa ogranicza sprzeczność kierowania. Rozpiętość kierowania to liczba bezpośrednich podwładnych, zasięg — liczba bezpośrednich i pośrednich. Rozpiętość formalna wynika ze struktury, rzeczywista z praktyki, potencjalna z możliwości kierownika. Rozpiętość formalna wynika z dokumentów, rzeczywista z realnej podległości, potencjalna opisuje liczbę osób, którymi kierownik może sprawnie kierować. Zasięg obejmuje też podwładnych pośrednich. Szeroka rozpiętość nie zawsze jest lepsza: zależy od samodzielności zespołu, trudności zadań i informacji. W materiale ćwiczeniowym potencjalna rozpiętość jest określana orientacyjnie jako kilka do kilkunastu osób, średnio około siedmiu. Nie jest to uniwersalny limit. W grze kadrowej obowiązuje odrębna reguła maksymalnie czterech bezpośrednich podwładnych.",
    "example": "Dyrektor ma 3 kierowników, każdy po 4 pracowników. Rozpiętość dyrektora = 3, zasięg = 15 osób.",
    "trap": "Zasięg nie jest liczbą szczebli. Optymalna rozpiętość zależy od sytuacji.",
    "source": "W4, s. 4–6; ćw. 4, s. 1",
    "questions": [
      {
        "id": "span-1",
        "prompt": "Dyrektor ma 2 kierowników, każdy 5 podwładnych. Jaka jest rozpiętość dyrektora?",
        "answer": "2",
        "options": [
          "2",
          "10",
          "12",
          "5"
        ],
        "explanation": "Rozpiętość liczy jedynie bezpośrednich podwładnych."
      },
      {
        "id": "span-2",
        "prompt": "Jaki jest zasięg dyrektora w tym samym przykładzie?",
        "answer": "12",
        "options": [
          "12",
          "2",
          "10",
          "5"
        ],
        "explanation": "Zasięg to 2 kierowników i 10 pracowników."
      },
      {
        "id": "span-case1",
        "prompt": "Dyrektor ma 3 kierowników, każdy po 5 rozłącznych podwładnych. Zasięg?",
        "answer": "18",
        "options": [
          "18",
          "3",
          "15",
          "19"
        ],
        "explanation": "3+3×5=18, bez samego dyrektora.",
        "difficulty": "medium"
      },
      {
        "id": "span-case2",
        "prompt": "Rozpiętość formalna wynosi 6, lecz dwie osoby realnie raportują gdzie indziej. Rozpiętość rzeczywista?",
        "answer": "4, przy opisanym stanie",
        "options": [
          "4, przy opisanym stanie",
          "6 zawsze",
          "8",
          "Nie może się różnić"
        ],
        "explanation": "Rozpiętość rzeczywista dotyczy faktycznej podległości.",
        "difficulty": "hard"
      }
    ],
    "sections": [
      [
        "Podstawy",
        "Hierarchia służbowa porządkuje podległość i odpowiedzialność. Jedność kierownictwa ogranicza sprzeczność kierowania. Rozpiętość kierowania to liczba bezpośrednich podwładnych, zasięg — liczba bezpośrednich i pośrednich. Rozpiętość formalna wynika ze struktury, rzeczywista z praktyki, potencjalna z możliwości kierownika."
      ],
      [
        "Rozpiętość w praktyce",
        "Rozpiętość formalna wynika z dokumentów, rzeczywista z realnej podległości, potencjalna opisuje liczbę osób, którymi kierownik może sprawnie kierować. Zasięg obejmuje też podwładnych pośrednich. Szeroka rozpiętość nie zawsze jest lepsza: zależy od samodzielności zespołu, trudności zadań i informacji."
      ],
      [
        "Rozpiętość a zadania",
        "W materiale ćwiczeniowym potencjalna rozpiętość jest określana orientacyjnie jako kilka do kilkunastu osób, średnio około siedmiu. Nie jest to uniwersalny limit. W grze kadrowej obowiązuje odrębna reguła maksymalnie czterech bezpośrednich podwładnych."
      ]
    ],
    "flashcards": [
      {
        "id": "span-f1",
        "prompt": "Rozpiętość formalna",
        "answer": "Liczba podwładnych określona strukturą.",
        "explanation": ""
      },
      {
        "id": "span-f2",
        "prompt": "Zasięg kierowania",
        "answer": "Podwładni bezpośredni i pośredni.",
        "explanation": ""
      }
    ],
    "open": [
      "Dyrektor ma 4 kierowników po 6 pracowników. Oblicz rozpiętość i zasięg.",
      "Rozpiętość 4; zasięg 4 + 24 = 28, przy rozłącznych zespołach."
    ],
    "legacyRecall": true
  },
  {
    "id": "design",
    "group": "W4",
    "groupTitle": "Struktury organizacyjne",
    "title": "Projektowanie, centralizacja i formalizacja",
    "body": "Organizowanie: ustalenie zadań, podział czynności, grupowanie komórek, przydział zasobów, koordynacja, dobór kadry, kontrola. Grupowanie funkcjonalne według wiedzy, procesów lub funkcji; rynkowe według produktu, klienta, regionu lub czasu. Centralizacja skupia decyzje wyżej, decentralizacja je deleguje. Formalizacja określa pisemnie zadania, uprawnienia, odpowiedzialność i wzorce działania. Najpierw ustala się zadania i dzieli pracę, potem grupuje czynności, przydziela zasoby, ustala koordynację, dobiera kierowników i koryguje strukturę. Grupowanie funkcjonalne akcentuje wspólne kompetencje lub funkcje, rynkowe produkty, klientów i regiony. Centralizacja i formalizacja są odrębnymi wymiarami. Cztery odrębne kryteria to liczba szczebli i rozpiętość kierowania, stopień centralizacji, stopień formalizacji oraz zróżnicowanie części organizacji. Według więzi wyróżnia się struktury hierarchiczne (liniowe, funkcjonalne, liniowo-sztabowe); według zdolności adaptacji elastyczne (dywizjonalne, macierzowe, hybrydowe); według spiętrzenia — smukłe i płaskie.",
    "example": "Kierownik sklepu może zatwierdzać zamówienia samodzielnie do limitu: przykład decentralizacji ograniczonej regułą.",
    "trap": "Formalizacja to nie to samo co centralizacja. Można formalnie określić zdecentralizowane uprawnienia.",
    "source": "W4, s. 3–5; ćw. 4",
    "questions": [
      {
        "id": "design-1",
        "prompt": "Przekazanie uprawnień decyzyjnych niższym szczeblom to:",
        "answer": "Decentralizacja",
        "options": [
          "Decentralizacja",
          "Formalizacja",
          "Koncentracja pracy",
          "Kontrola końcowa"
        ],
        "explanation": "Decyzje zostają przesunięte bliżej wykonawców."
      },
      {
        "id": "design-2",
        "prompt": "Dział finansów, marketingu i produkcji to grupowanie według:",
        "answer": "Funkcji",
        "options": [
          "Funkcji",
          "Regionu",
          "Klienta",
          "Czasu pracy"
        ],
        "explanation": "Jednostki są grupowane według specjalizacji funkcjonalnej."
      },
      {
        "id": "design-case1",
        "prompt": "Grupowanie według regionów jest kryterium:",
        "answer": "Rynkowym",
        "options": [
          "Rynkowym",
          "Wyłącznie technicznym",
          "Funkcjonalnym z definicji",
          "Behawioralnym z definicji"
        ],
        "explanation": "Region odpowiada rynkowi.",
        "difficulty": "medium"
      },
      {
        "id": "design-case2",
        "prompt": "Firma projektuje strukturę przed rozpoznaniem zadań. Co jest pierwszym krokiem do poprawy?",
        "answer": "Określić cele i zadania",
        "options": [
          "Określić cele i zadania",
          "Wyznaczyć liczbę szczebli przypadkowo",
          "Zacząć od awansów",
          "Usunąć wszystkie procedury"
        ],
        "explanation": "Struktura powinna wynikać z zadań.",
        "difficulty": "hard"
      }
    ],
    "sections": [
      [
        "Podstawy",
        "Organizowanie: ustalenie zadań, podział czynności, grupowanie komórek, przydział zasobów, koordynacja, dobór kadry, kontrola. Grupowanie funkcjonalne według wiedzy, procesów lub funkcji; rynkowe według produktu, klienta, regionu lub czasu. Centralizacja skupia decyzje wyżej, decentralizacja je deleguje. Formalizacja określa pisemnie zadania, uprawnienia, odpowiedzialność i wzorce działania."
      ],
      [
        "Od zadań do struktury",
        "Najpierw ustala się zadania i dzieli pracę, potem grupuje czynności, przydziela zasoby, ustala koordynację, dobiera kierowników i koryguje strukturę. Grupowanie funkcjonalne akcentuje wspólne kompetencje lub funkcje, rynkowe produkty, klientów i regiony. Centralizacja i formalizacja są odrębnymi wymiarami."
      ],
      [
        "Kryteria klasyfikacji struktur",
        "Cztery odrębne kryteria to liczba szczebli i rozpiętość kierowania, stopień centralizacji, stopień formalizacji oraz zróżnicowanie części organizacji. Według więzi wyróżnia się struktury hierarchiczne (liniowe, funkcjonalne, liniowo-sztabowe); według zdolności adaptacji elastyczne (dywizjonalne, macierzowe, hybrydowe); według spiętrzenia — smukłe i płaskie."
      ]
    ],
    "flashcards": [
      {
        "id": "design-f1",
        "prompt": "Departamentalizacja",
        "answer": "Grupowanie stanowisk w komórki organizacyjne.",
        "explanation": ""
      },
      {
        "id": "design-f2",
        "prompt": "Decentralizacja",
        "answer": "Przenoszenie uprawnień decyzyjnych niżej.",
        "explanation": ""
      }
    ],
    "open": [
      "Wyjaśnij etapy projektowania struktury.",
      "Zadania, podział, grupowanie, zasoby, koordynacja, kadra, kontrola i poprawki."
    ],
    "legacyRecall": true
  },
  {
    "id": "types",
    "group": "W4",
    "groupTitle": "Struktury organizacyjne",
    "title": "Typy struktur i nowe formy",
    "body": "Liniowa: jeden przełożony w łańcuchu hierarchii. Funkcjonalna: specjalistyczne kierownictwo. Liniowo-sztabowa: linia z doradczymi sztabami. Dywizjonalna: jednostki według produktów lub rynków. Macierzowa: dwa wymiary, np. funkcja i projekt; hybrydowa łączy rozwiązania. Smukła ma więcej szczebli i małą rozpiętość, płaska odwrotnie. Organizacja wirtualna i ucząca się to nowe formy.",
    "example": "Analityk podlega menedżerowi funkcjonalnemu i kierownikowi projektu: macierz.",
    "trap": "Sztab doradza; nie musi przejmować władzy liniowej.",
    "source": "W4, s. 9–12; ćw. 4, s. 2–10",
    "questions": [
      {
        "id": "types-1",
        "prompt": "Podległość kierownikowi funkcji i projektu jest typowa dla:",
        "answer": "Struktury macierzowej",
        "options": [
          "Struktury macierzowej",
          "Liniowej",
          "Wyłącznie sztabowej",
          "Smukłej z definicji"
        ],
        "explanation": "Macierz łączy dwa wymiary odpowiedzialności."
      },
      {
        "id": "types-2",
        "prompt": "Mało szczebli i szeroka rozpiętość to struktura:",
        "answer": "Płaska",
        "options": [
          "Płaska",
          "Smukła",
          "Zawsze macierzowa",
          "Zawsze liniowo-sztabowa"
        ],
        "explanation": "Płaskość opisuje liczbę szczebli i rozpiętość, a nie rodzaj więzi."
      },
      {
        "id": "types-case1",
        "prompt": "Specjalista podlega kierownikowi funkcji i koordynatorowi projektu. Struktura?",
        "answer": "Macierzowa",
        "options": [
          "Macierzowa",
          "Wyłącznie liniowa",
          "Wyłącznie smukła",
          "Liniowo-sztabowa z definicji"
        ],
        "explanation": "Dwa wymiary odpowiedzialności wyróżniają macierz.",
        "difficulty": "medium"
      },
      {
        "id": "types-case2",
        "prompt": "Firma tworzy odrębne działy sprzedaży w każdej dywizji produktu. Typowy koszt?",
        "answer": "Powielanie funkcji",
        "options": [
          "Powielanie funkcji",
          "Zawsze brak autonomii",
          "Brak odpowiedzialności za produkt",
          "Zanik kosztów koordynacji"
        ],
        "explanation": "Dywizje mogą utrzymywać podobne funkcje osobno.",
        "difficulty": "hard"
      }
    ],
    "sections": [
      [
        "Podstawy",
        "Liniowa: jeden przełożony w łańcuchu hierarchii. Funkcjonalna: specjalistyczne kierownictwo. Liniowo-sztabowa: linia z doradczymi sztabami. Dywizjonalna: jednostki według produktów lub rynków. Macierzowa: dwa wymiary, np. funkcja i projekt; hybrydowa łączy rozwiązania. Smukła ma więcej szczebli i małą rozpiętość, płaska odwrotnie. Organizacja wirtualna i ucząca się to nowe formy."
      ],
      [
        "Porównanie struktur",
        "Liniowa zapewnia jasną podległość, ale może przeciążać kierownika. Funkcjonalna wykorzystuje specjalistów, lecz może tworzyć konflikt poleceń. Liniowo-sztabowa łączy linię z doradztwem. Dywizjonalna zbliża decyzje do rynku kosztem powielania funkcji. Macierzowa łączy dwa wymiary, co zwiększa potrzebę uzgodnień."
      ]
    ],
    "flashcards": [
      {
        "id": "types-f1",
        "prompt": "Struktura liniowo-sztabowa",
        "answer": "Linia hierarchiczna wspierana przez sztaby doradcze.",
        "explanation": ""
      },
      {
        "id": "types-f2",
        "prompt": "Struktura płaska",
        "answer": "Mało szczebli, zwykle szersza rozpiętość.",
        "explanation": ""
      }
    ],
    "open": [
      "Porównaj zalety i wady struktur liniowej i macierzowej.",
      "Jasna podległość kontra elastyczne wykorzystanie kompetencji i większa potrzeba koordynacji."
    ],
    "legacyRecall": true
  },
  {
    "id": "likert",
    "group": "W4",
    "groupTitle": "Struktury organizacyjne",
    "title": "Weber, Likert i podejście sytuacyjne",
    "body": "Model biurokratyczny opiera się na formalnych uprawnieniach. Likert: system 1 — brak zaufania, decyzje na szczycie, scentralizowana kontrola; system 4 — partycypacja, zaufanie, komunikacja w obie strony i samokontrola. Osiem procesów: przywództwo, motywacja, komunikacja, interakcje, decyzje, cele, kontrola, wyniki. Podejście sytuacyjne uwzględnia technikę, otoczenie, rozmiary i cykl życia. Przywództwo, motywacja, komunikacja, interakcje, decyzje, cele, kontrola i wyniki. System 1 akcentuje niski poziom zaufania i koncentrację decyzji; system 4 zaufanie, uczestnictwo, obieg informacji w obu kierunkach i samokontrolę. Model sytuacyjny nie zakłada wyższości jednego systemu we wszystkich okolicznościach. 1. Przywództwo: brak zaufania / zaufanie. 2. Motywacja: potrzeby fizyczne i bezpieczeństwa / uczestnictwo. 3. Komunikacja: zniekształcony przepływ w dół / swobodny dwukierunkowy. 4. Interakcje: zamknięte / otwarte. 5. Decyzje: na szczycie / grupowe na szczeblach. 6. Cele: narzucone z góry / ustalane z udziałem grup. 7. Kontrola: centralna / rozproszona i samokontrola. 8. Wyniki: brak zaangażowania w rozwój kadr / pełne zaangażowanie. Zaletą modelu behawioralnego jest docenienie ludzi; słabością założenie o uniwersalnej przewadze systemu 4.",
    "example": "W dojrzałym zespole eksperckim wspólne cele i rozproszona kontrola przypominają system 4.",
    "trap": "System 4 nie jest bezwarunkowo najlepszym rozwiązaniem dla każdego kontekstu.",
    "source": "W4, s. 6–9",
    "questions": [
      {
        "id": "likert-1",
        "prompt": "System 4 Likerta wyróżnia:",
        "answer": "Uczestnictwo, zaufanie i samokontrola",
        "options": [
          "Uczestnictwo, zaufanie i samokontrola",
          "Brak zaufania i decyzje na szczycie",
          "Wyłącznie wynagrodzenie akordowe",
          "Brak komunikacji w górę"
        ],
        "explanation": "System 4 jest partycypacyjny."
      },
      {
        "id": "likert-2",
        "prompt": "Który zestaw obejmuje czynniki sytuacyjne projektowania struktury?",
        "answer": "Technika, otoczenie, rozmiar, cykl życia",
        "options": [
          "Technika, otoczenie, rozmiar, cykl życia",
          "Płaca, uznanie, kara, nagroda",
          "Artefakty, normy, wartości, mity",
          "Cena, popyt, podaż, utarg"
        ],
        "explanation": "To cztery czynniki wymienione w wykładzie."
      },
      {
        "id": "likert-case1",
        "prompt": "System kierowania z niskim zaufaniem, decyzjami na szczycie i odgórną komunikacją przypomina:",
        "answer": "System 1 Likerta",
        "options": [
          "System 1 Likerta",
          "System 4 Likerta",
          "Model turkusowy",
          "Holakrację"
        ],
        "explanation": "System 1 akcentuje kontrolę i autorytaryzm.",
        "difficulty": "medium"
      },
      {
        "id": "likert-case2",
        "prompt": "Kierownicy angażują zespół w cele i samokontrolę. Najbliższy system?",
        "answer": "4 Likerta",
        "options": [
          "4 Likerta",
          "1 Likerta",
          "Biurokracja bez udziału",
          "Wyłącznie akord"
        ],
        "explanation": "System 4 akcentuje partycypację.",
        "difficulty": "hard"
      }
    ],
    "sections": [
      [
        "Podstawy",
        "Model biurokratyczny opiera się na formalnych uprawnieniach. Likert: system 1 — brak zaufania, decyzje na szczycie, scentralizowana kontrola; system 4 — partycypacja, zaufanie, komunikacja w obie strony i samokontrola. Osiem procesów: przywództwo, motywacja, komunikacja, interakcje, decyzje, cele, kontrola, wyniki. Podejście sytuacyjne uwzględnia technikę, otoczenie, rozmiary i cykl życia."
      ],
      [
        "Osiem procesów Likerta",
        "Przywództwo, motywacja, komunikacja, interakcje, decyzje, cele, kontrola i wyniki. System 1 akcentuje niski poziom zaufania i koncentrację decyzji; system 4 zaufanie, uczestnictwo, obieg informacji w obu kierunkach i samokontrolę. Model sytuacyjny nie zakłada wyższości jednego systemu we wszystkich okolicznościach."
      ],
      [
        "Pełne porównanie ośmiu procesów",
        "1. Przywództwo: brak zaufania / zaufanie. 2. Motywacja: potrzeby fizyczne i bezpieczeństwa / uczestnictwo. 3. Komunikacja: zniekształcony przepływ w dół / swobodny dwukierunkowy. 4. Interakcje: zamknięte / otwarte. 5. Decyzje: na szczycie / grupowe na szczeblach. 6. Cele: narzucone z góry / ustalane z udziałem grup. 7. Kontrola: centralna / rozproszona i samokontrola. 8. Wyniki: brak zaangażowania w rozwój kadr / pełne zaangażowanie. Zaletą modelu behawioralnego jest docenienie ludzi; słabością założenie o uniwersalnej przewadze systemu 4."
      ]
    ],
    "flashcards": [
      {
        "id": "likert-f1",
        "prompt": "System 1 Likerta",
        "answer": "Niskie zaufanie, decyzje na szczycie.",
        "explanation": ""
      },
      {
        "id": "likert-f2",
        "prompt": "System 4 Likerta",
        "answer": "Partycypacja, zaufanie i samokontrola.",
        "explanation": ""
      },
      {
        "id": "likert-f3",
        "prompt": "System 1 a 4: motywacja",
        "answer": "Potrzeby fizyczne i bezpieczeństwa / uczestnictwo.",
        "explanation": ""
      }
    ],
    "open": [
      "Porównaj system 1 i system 4 w czterech procesach.",
      "Np. przywództwo, komunikacja, decyzje i kontrola: centralizacja kontra udział i zaufanie."
    ],
    "legacyRecall": true
  },
  {
    "id": "design-rules",
    "group": "W4",
    "groupTitle": "Struktury organizacyjne",
    "title": "Projektowanie struktury: zasady i stanowiska",
    "body": "Hierarchia służbowa porządkuje podległość. Jedność kierownictwa zapobiega sprzecznym kierunkom działania. Właściwa rozpiętość kierowania dopasowuje liczbę bezpośrednich podwładnych do rodzaju zadań i możliwości kierownika. Celowość, optymalna specjalizacja, należyta szczegółowość, przystosowalność, minimum decentralizacji na wstępnym etapie projektowania, decyzje blisko źródła informacji oraz równowaga zadań, uprawnień i odpowiedzialności. Kierownicze mają zadania decyzyjne, sztabowe wspierają wiedzą i doradztwem, wykonawcze realizują pracę.",
    "sections": [
      [
        "Trzy zasady",
        "Hierarchia służbowa porządkuje podległość. Jedność kierownictwa zapobiega sprzecznym kierunkom działania. Właściwa rozpiętość kierowania dopasowuje liczbę bezpośrednich podwładnych do rodzaju zadań i możliwości kierownika."
      ],
      [
        "Zasady uniwersalne",
        "Celowość, optymalna specjalizacja, należyta szczegółowość, przystosowalność, minimum decentralizacji na wstępnym etapie projektowania, decyzje blisko źródła informacji oraz równowaga zadań, uprawnień i odpowiedzialności."
      ],
      [
        "Stanowiska",
        "Kierownicze mają zadania decyzyjne, sztabowe wspierają wiedzą i doradztwem, wykonawcze realizują pracę."
      ]
    ],
    "example": "Pracownik odpowiada za termin dostawy, lecz nie może kontaktować się z dostawcą. Zakres odpowiedzialności nie odpowiada uprawnieniom.",
    "trap": "Nie każda funkcja doradcza ma prawo wydawać polecenia.",
    "source": "Rozwinięcie modułu W4",
    "flashcards": [
      {
        "id": "design-rules-f1",
        "prompt": "Rozpiętość kierowania",
        "answer": "Liczba bezpośrednich podwładnych.",
        "explanation": ""
      },
      {
        "id": "design-rules-f2",
        "prompt": "Stanowisko sztabowe",
        "answer": "Doradza i wspiera wiedzą.",
        "explanation": ""
      },
      {
        "id": "design-rules-f3",
        "prompt": "Równowaga uprawnień",
        "answer": "Zadania, uprawnienia i odpowiedzialność powinny być zgodne.",
        "explanation": ""
      }
    ],
    "open": [
      "Omów trzy zasady projektowania organizacji i rodzaje stanowisk.",
      "Hierarchia, jedność, rozpiętość; stanowiska kierownicze, sztabowe i wykonawcze."
    ],
    "questions": [
      {
        "id": "design-rules-1",
        "prompt": "Które stanowisko przede wszystkim wspiera decyzje fachową wiedzą?",
        "answer": "Sztabowe",
        "options": [
          "Sztabowe",
          "Wykonawcze z definicji",
          "Liniowe z definicji",
          "Właścicielskie"
        ],
        "explanation": "Sztab pełni funkcję doradczą."
      },
      {
        "id": "design-rules-2",
        "prompt": "Która zasada wymaga dopasowania zakresu decyzji do zadań?",
        "answer": "Równowaga zadań, uprawnień i odpowiedzialności",
        "options": [
          "Równowaga zadań, uprawnień i odpowiedzialności",
          "Maksymalna specjalizacja",
          "Maksymalna liczba szczebli",
          "Całkowita centralizacja"
        ],
        "explanation": "Odpowiedzialność wymaga odpowiednich możliwości działania."
      },
      {
        "id": "design-rules-case1",
        "prompt": "Osoba odpowiada za jakość dostawy, ale nie może odrzucić wadliwego towaru. Problem?",
        "answer": "Brak równowagi odpowiedzialności i uprawnień",
        "options": [
          "Brak równowagi odpowiedzialności i uprawnień",
          "Zbyt szeroki zasięg z definicji",
          "Nadmierna autonomia",
          "Brak specjalizacji z definicji"
        ],
        "explanation": "Odpowiedzialność wymaga środków decyzyjnych.",
        "difficulty": "medium"
      },
      {
        "id": "design-rules-case2",
        "prompt": "Doradca sztabowy analizuje ryzyko, decyzję podejmuje dyrektor. Jaką funkcję ma doradca?",
        "answer": "Wsparcie eksperckie bez automatycznej władzy liniowej",
        "options": [
          "Wsparcie eksperckie bez automatycznej władzy liniowej",
          "Zawsze bezpośrednie rozkazodawstwo",
          "Władza nad każdym pracownikiem",
          "Wyłącznie wykonanie operacji"
        ],
        "explanation": "Sztab wspiera linię wiedzą.",
        "difficulty": "hard"
      }
    ],
    "legacyRecall": false
  },
  {
    "id": "structure-context",
    "group": "W4",
    "groupTitle": "Struktury organizacyjne",
    "title": "Centralizacja, formalizacja i dopasowanie struktury",
    "body": "Sprzyjają jej mały rozmiar, zwartość terytorialna, stabilne otoczenie, zależność etapów, niski poziom kwalifikacji wykonawców i sprawny przepływ informacji do centrum. Nie są to bezwzględne reguły. Ustala cele i zadania, uprawnienia, odpowiedzialność oraz wzorce postępowania. Zwiększa przewidywalność, ale nadmierna sztywność może utrudniać adaptację. Technika, otoczenie, wielkość i cykl życia wpływają na projekt. Struktura mechanistyczna akcentuje formalne zależności, organiczna elastyczność i współpracę.",
    "sections": [
      [
        "Centralizacja",
        "Sprzyjają jej mały rozmiar, zwartość terytorialna, stabilne otoczenie, zależność etapów, niski poziom kwalifikacji wykonawców i sprawny przepływ informacji do centrum. Nie są to bezwzględne reguły."
      ],
      [
        "Formalizacja",
        "Ustala cele i zadania, uprawnienia, odpowiedzialność oraz wzorce postępowania. Zwiększa przewidywalność, ale nadmierna sztywność może utrudniać adaptację."
      ],
      [
        "Sytuacja",
        "Technika, otoczenie, wielkość i cykl życia wpływają na projekt. Struktura mechanistyczna akcentuje formalne zależności, organiczna elastyczność i współpracę."
      ]
    ],
    "example": "Oddział może zatwierdzać zamówienia do limitu określonego formalną procedurą: jednocześnie decentralizacja i formalizacja.",
    "trap": "Mała liczba szczebli nie przesądza o decentralizacji.",
    "source": "Rozwinięcie modułu W4",
    "flashcards": [
      {
        "id": "structure-context-f1",
        "prompt": "Centralizacja",
        "answer": "Skupienie decyzji na wyższych szczeblach.",
        "explanation": ""
      },
      {
        "id": "structure-context-f2",
        "prompt": "Formalizacja",
        "answer": "Określenie reguł, ról i odpowiedzialności.",
        "explanation": ""
      },
      {
        "id": "structure-context-f3",
        "prompt": "Czynniki sytuacyjne",
        "answer": "Technika, otoczenie, rozmiar, cykl życia.",
        "explanation": ""
      }
    ],
    "open": [
      "Wyjaśnij różnicę między centralizacją i formalizacją.",
      "Miejsce decyzji kontra zakres reguł; przykład formalnie delegowanego uprawnienia."
    ],
    "questions": [
      {
        "id": "structure-context-1",
        "prompt": "Co sprzyja centralizacji w modelowym ujęciu?",
        "answer": "Stabilne, mało złożone otoczenie",
        "options": [
          "Stabilne, mało złożone otoczenie",
          "Duża autonomia ekspertów jako cel",
          "Silnie zróżnicowane lokalne rynki",
          "Brak łączności z centrum"
        ],
        "explanation": "Stabilność może ułatwiać jednolite decyzje."
      },
      {
        "id": "structure-context-2",
        "prompt": "Przepisy określają limity samodzielnych decyzji oddziałów. To połączenie:",
        "answer": "Formalizacji i decentralizacji",
        "options": [
          "Formalizacji i decentralizacji",
          "Formalizacji i całkowitej centralizacji",
          "Braku formalizacji i centralizacji",
          "Braku odpowiedzialności i kontroli"
        ],
        "explanation": "Reguły mogą formalnie delegować uprawnienia."
      },
      {
        "id": "structure-context-case1",
        "prompt": "Oddział sam zatwierdza zakupy do limitu zapisanej procedury. Przykład:",
        "answer": "Decentralizacji połączonej z formalizacją",
        "options": [
          "Decentralizacji połączonej z formalizacją",
          "Braku formalizacji",
          "Całkowitej centralizacji",
          "Braku uprawnień"
        ],
        "explanation": "Formalna procedura deleguje decyzje.",
        "difficulty": "medium"
      },
      {
        "id": "structure-context-case2",
        "prompt": "Firma działa w szybko zmieniającym się otoczeniu z samodzielnymi ekspertami. Która tendencja może pomóc?",
        "answer": "Elastyczna koordynacja i decyzje blisko informacji",
        "options": [
          "Elastyczna koordynacja i decyzje blisko informacji",
          "Zawsze maksimum formalizacji i centralizacji",
          "Zawsze brak kontroli",
          "Wyłącznie zwiększenie liczby szczebli"
        ],
        "explanation": "Dopasowanie struktury zależy od sytuacji.",
        "difficulty": "hard"
      }
    ],
    "legacyRecall": false
  },
  {
    "id": "new-forms",
    "group": "W4",
    "groupTitle": "Struktury organizacyjne",
    "title": "Struktury projektowe, sieciowe i organizacja ucząca się",
    "body": "Projektowa skupia zasoby wokół określonego przedsięwzięcia. Macierzowa łączy dwa wymiary, zwykle funkcję i projekt. Zwiększa wykorzystanie kompetencji, lecz wymaga uzgadniania priorytetów. Dywizja grupuje funkcje wokół produktu, regionu lub klienta. Sieć koordynuje względnie autonomiczne jednostki i partnerów. Organizacja wirtualna wykorzystuje komunikację cyfrową oraz współpracę rozproszoną. Organizacja ucząca się rozwija zdolność dostrzegania błędów, przekazywania wiedzy i zmiany sposobów działania. Nie ogranicza się do szkoleń.",
    "sections": [
      [
        "Projektowa i macierzowa",
        "Projektowa skupia zasoby wokół określonego przedsięwzięcia. Macierzowa łączy dwa wymiary, zwykle funkcję i projekt. Zwiększa wykorzystanie kompetencji, lecz wymaga uzgadniania priorytetów."
      ],
      [
        "Dywizje i sieci",
        "Dywizja grupuje funkcje wokół produktu, regionu lub klienta. Sieć koordynuje względnie autonomiczne jednostki i partnerów. Organizacja wirtualna wykorzystuje komunikację cyfrową oraz współpracę rozproszoną."
      ],
      [
        "Uczenie się",
        "Organizacja ucząca się rozwija zdolność dostrzegania błędów, przekazywania wiedzy i zmiany sposobów działania. Nie ogranicza się do szkoleń."
      ],
      [
        "Organizacja hybrydowa",
        "Łączy właściwości kilku typów struktur, np. funkcjonalnej i dywizjonalnej. Organizacja wirtualna może mieć ograniczoną formalną strukturę i wykorzystywać sieciową współpracę rozproszoną. Sam fakt używania komunikatora nie czyni firmy organizacją wirtualną."
      ]
    ],
    "example": "Firma z oddzielnymi dywizjami produktów ma powtarzające się działy marketingu i operacji, ale większą odpowiedzialność za wynik produktu.",
    "trap": "Macierz, płaskość i decentralizacja opisują różne cechy struktury.",
    "source": "Rozwinięcie modułu W4",
    "flashcards": [
      {
        "id": "new-forms-f1",
        "prompt": "Dywizja",
        "answer": "Jednostka według produktu, regionu lub klienta.",
        "explanation": ""
      },
      {
        "id": "new-forms-f2",
        "prompt": "Macierz",
        "answer": "Dwa wymiary odpowiedzialności.",
        "explanation": ""
      },
      {
        "id": "new-forms-f3",
        "prompt": "Organizacja ucząca się",
        "answer": "Systematycznie zdobywa, wykorzystuje i przekazuje wiedzę.",
        "explanation": ""
      },
      {
        "id": "new-forms-f4",
        "prompt": "Struktura hybrydowa",
        "answer": "Łączy cechy kilku typów struktur.",
        "explanation": ""
      }
    ],
    "open": [
      "Porównaj macierz, dywizje i sieć.",
      "Wymiary odpowiedzialności, grupowanie rynkowe, współpraca jednostek, zalety i ryzyka."
    ],
    "questions": [
      {
        "id": "new-forms-1",
        "prompt": "Która struktura łączy kierowanie funkcją i projektem?",
        "answer": "Macierzowa",
        "options": [
          "Macierzowa",
          "Liniowa",
          "Wyłącznie dywizjonalna",
          "Wyłącznie sztabowa"
        ],
        "explanation": "Dwa wymiary są charakterystyczne dla macierzy."
      },
      {
        "id": "new-forms-2",
        "prompt": "Co może być wadą dywizjonalizacji?",
        "answer": "Powielanie funkcji w dywizjach",
        "options": [
          "Powielanie funkcji w dywizjach",
          "Brak odpowiedzialności za produkty z definicji",
          "Zawsze brak autonomii",
          "Brak podziału organizacji"
        ],
        "explanation": "Dywizje mogą utrzymywać własne podobne funkcje."
      },
      {
        "id": "new-forms-case1",
        "prompt": "Kilkanaście autonomicznych firm współpracuje w ramach wspólnego projektu. Najbliższa forma?",
        "answer": "Sieciowa",
        "options": [
          "Sieciowa",
          "Wyłącznie liniowa",
          "Wyłącznie biurokratyczna",
          "Piramida z definicji"
        ],
        "explanation": "Sieć koordynuje względnie autonomicznych partnerów.",
        "difficulty": "medium"
      },
      {
        "id": "new-forms-case2",
        "prompt": "Firma rejestruje błędy, analizuje ich przyczyny i aktualizuje standardy. To przejaw:",
        "answer": "Organizacji uczącej się",
        "options": [
          "Organizacji uczącej się",
          "Wyłącznie szkolenia formalnego",
          "Braku kontroli",
          "Kultury władzy z definicji"
        ],
        "explanation": "Uczenie się obejmuje zmianę praktyk na podstawie doświadczenia.",
        "difficulty": "hard"
      }
    ],
    "legacyRecall": false
  },
  {
    "id": "staffing-capacity",
    "group": "W4",
    "groupTitle": "Struktury organizacyjne",
    "title": "Projektowanie zespołu: kompetencje, obciążenie i hierarchia",
    "source": "Rozwinięcie modułu W4 · autorskie przykłady",
    "sections": [
      [
        "Zasoby i kompetencje",
        "W ćwiczeniu pracownik ma dwie jednostki pracy na turę. Zadanie wymaga dwóch kompetencji, każda zużywa jednostkę. Jedna osoba może wykonać całe zadanie, jeśli ma obie kompetencje i dwie wolne jednostki."
      ],
      [
        "Ograniczenia kadrowe",
        "Koszty zatrudnienia wynoszą 1 lub 2 żetony. Limit rośnie 12, 13, 14, 15. Między turami najwyżej dwa zatrudnienia; zwolnienie uwalnia koszt, lecz zwolniona osoba nie wraca. Dostępność pracy odnawia się co turę."
      ],
      [
        "Projekt końcowy",
        "Po czwartej turze skład jest zamrożony. Kierownik ma kompetencję operacyjną; pozostałych grupujemy w 2–4 komórki z osobami odpowiedzialnymi. Każdy zajmuje jedno formalne miejsce, maksymalna rozpiętość wynosi 4. Struktura wynika z zadań i kompetencji."
      ],
      [
        "Cztery rundy i zamrożenie składu",
        "Kolejne etapy: pilotaż, rozszerzenie działalności, bardziej złożone zadania, etap docelowy. Budżety 12/13/14/15. Skład pozostaje między rundami, zwolnione osoby nie mogą powrócić, po T1 można zatrudnić maksymalnie dwie nowe osoby w przejściu między turami. Po T4 projekt struktury bez dalszych zmian kadrowych. Potrzebne kompetencje: operacje, finanse, logistyka, oferta, marketing, technologia, obsługa klienta."
      ]
    ],
    "body": "W ćwiczeniu pracownik ma dwie jednostki pracy na turę. Zadanie wymaga dwóch kompetencji, każda zużywa jednostkę. Jedna osoba może wykonać całe zadanie, jeśli ma obie kompetencje i dwie wolne jednostki. Koszty zatrudnienia wynoszą 1 lub 2 żetony. Limit rośnie 12, 13, 14, 15. Między turami najwyżej dwa zatrudnienia; zwolnienie uwalnia koszt, lecz zwolniona osoba nie wraca. Dostępność pracy odnawia się co turę. Po czwartej turze skład jest zamrożony. Kierownik ma kompetencję operacyjną; pozostałych grupujemy w 2–4 komórki z osobami odpowiedzialnymi. Każdy zajmuje jedno formalne miejsce, maksymalna rozpiętość wynosi 4. Struktura wynika z zadań i kompetencji. Kolejne etapy: pilotaż, rozszerzenie działalności, bardziej złożone zadania, etap docelowy. Budżety 12/13/14/15. Skład pozostaje między rundami, zwolnione osoby nie mogą powrócić, po T1 można zatrudnić maksymalnie dwie nowe osoby w przejściu między turami. Po T4 projekt struktury bez dalszych zmian kadrowych. Potrzebne kompetencje: operacje, finanse, logistyka, oferta, marketing, technologia, obsługa klienta.",
    "example": "Osoba z kompetencjami obsługa i logistyka wykonuje zadanie wymagające obu — zużywa dwie jednostki i nie ma pozostałej zdolności.",
    "trap": "Koszt pracownika nie jest liczbą jego jednostek pracy.",
    "flashcards": [
      {
        "id": "staffing-capacity-f1",
        "prompt": "Jednostka pracy",
        "answer": "Jedna wymagana kompetencja w zadaniu.",
        "explanation": ""
      },
      {
        "id": "staffing-capacity-f2",
        "prompt": "Podwójna kompetencja",
        "answer": "Jedna osoba może wykonać obie części zadania kosztem dwóch jednostek.",
        "explanation": ""
      },
      {
        "id": "staffing-capacity-f3",
        "prompt": "Limit zatrudnień",
        "answer": "Między turami najwyżej dwa nowe zatrudnienia.",
        "explanation": ""
      },
      {
        "id": "staffing-capacity-f4",
        "prompt": "Rozpiętość w ćwiczeniu",
        "answer": "Maksymalnie 4 bezpośrednich podwładnych.",
        "explanation": ""
      }
    ],
    "questions": [
      {
        "id": "staffing-capacity-1",
        "prompt": "Osoba ma obie kompetencje i jedną wolną jednostkę. Wykona samodzielnie całe zadanie?",
        "answer": "Nie, potrzebuje dwóch jednostek",
        "options": [
          "Nie, potrzebuje dwóch jednostek",
          "Tak, jedna wystarczy",
          "Tak, jeżeli kosztuje 2 żetony",
          "Tak, zawsze"
        ],
        "explanation": "Dwie wymagane kompetencje zużywają dwie jednostki.",
        "difficulty": "medium"
      },
      {
        "id": "staffing-capacity-2",
        "prompt": "Kierownik ma 5 bezpośrednich podwładnych. W tym ćwiczeniu:",
        "answer": "Narusza limit rozpiętości",
        "options": [
          "Narusza limit rozpiętości",
          "Spełnia limit 4",
          "Ma zasięg 4",
          "Ma dwa szczeble z definicji"
        ],
        "explanation": "Limit to cztery osoby bezpośrednio.",
        "difficulty": "hard"
      }
    ],
    "open": [
      "Jak dobrać skład do zadań?",
      "Sprawdź kompetencje, jednostki pracy, budżet, przyszłe potrzeby i koszt zmian."
    ],
    "extraOpen": [
      [
        "Jak zaprojektować strukturę po ostatniej turze?",
        "Kierownik z operacjami, 2–4 komórki, odpowiedzialni, jedno miejsce osoby i maksymalnie 4 podwładnych."
      ]
    ],
    "legacyRecall": false
  },
  {
    "id": "motivation",
    "group": "W5",
    "groupTitle": "Motywowanie",
    "title": "Motywacja i prawa Yerkesa–Dodsona",
    "body": "Wynik pracy zależy od motywacji (chęci), możliwości (zdolności) i środowiska (zasobów). Schemat: potrzeba → poszukiwanie sposobu → wybór zachowania → ocena zaspokojenia → kolejne potrzeby. Pierwsze prawo: wykonanie rośnie do optimum pobudzenia, potem spada. Drugie: optimum jest niższe przy trudnych zadaniach niż przy łatwych.",
    "example": "Presja może utrudnić skomplikowaną analizę; brak dostępu do danych nie znika po zwiększeniu premii.",
    "trap": "Wykres Yerkesa–Dodsona jest schematyczny, nie daje uniwersalnej liczbowej normy.",
    "source": "W5, s. 2–3",
    "questions": [
      {
        "id": "motivation-1",
        "prompt": "Który zestaw opisuje trzy czynniki wyniku pracy?",
        "answer": "Motywacja, możliwości, środowisko",
        "options": [
          "Motywacja, możliwości, środowisko",
          "Motywacja, kultura, kontrola zewnętrzna",
          "Wyłącznie motywacja i płaca",
          "Cele, hierarchia, formalizacja"
        ],
        "explanation": "Pracownik musi chcieć, umieć i mieć warunki."
      },
      {
        "id": "motivation-2",
        "prompt": "Według drugiego prawa Yerkesa–Dodsona optimum pobudzenia dla trudnego zadania jest:",
        "answer": "Niższe niż dla łatwego",
        "options": [
          "Niższe niż dla łatwego",
          "Zawsze wyższe",
          "Zawsze takie samo",
          "Równe zeru"
        ],
        "explanation": "Trudne zadania mają niższe optimum."
      },
      {
        "id": "motivation-case1",
        "prompt": "Zadanie trudne wykonywane pod coraz większą presją zaczyna być wykonywane gorzej. Najbliższe wyjaśnienie?",
        "answer": "Przekroczenie optimum pobudzenia",
        "options": [
          "Przekroczenie optimum pobudzenia",
          "Brak jakiegokolwiek wpływu pobudzenia",
          "Zawsze brak kompetencji",
          "Wyłącznie teoria biurokracji"
        ],
        "explanation": "W modelu Yerkesa–Dodsona po optimum wykonanie spada.",
        "difficulty": "medium"
      },
      {
        "id": "motivation-case2",
        "prompt": "Pracownik chce wykonać zadanie, lecz nie ma narzędzi. Najpierw:",
        "answer": "Usunąć ograniczenie zasobów",
        "options": [
          "Usunąć ograniczenie zasobów",
          "Zwiększyć karę",
          "Założyć brak motywacji",
          "Zmienić nazwę stanowiska"
        ],
        "explanation": "Wynik zależy również od środowiska.",
        "difficulty": "hard"
      }
    ],
    "sections": [
      [
        "Podstawy",
        "Wynik pracy zależy od motywacji (chęci), możliwości (zdolności) i środowiska (zasobów). Schemat: potrzeba → poszukiwanie sposobu → wybór zachowania → ocena zaspokojenia → kolejne potrzeby. Pierwsze prawo: wykonanie rośnie do optimum pobudzenia, potem spada. Drugie: optimum jest niższe przy trudnych zadaniach niż przy łatwych."
      ],
      [
        "Motywacja nie zastąpi możliwości",
        "Wynik pracy zależy również od umiejętności i środowiska. Prawa Yerkesa–Dodsona opisują schematyczną zależność pobudzenia od wykonania: po przekroczeniu optimum wynik może się pogarszać, a optimum przy zadaniu trudnym jest zwykle niższe. Nie jest to uniwersalny liczbowy wzór motywacji."
      ]
    ],
    "flashcards": [
      {
        "id": "motivation-f1",
        "prompt": "Pierwsze prawo Yerkesa–Dodsona",
        "answer": "Wykonanie rośnie do optimum pobudzenia, następnie spada.",
        "explanation": ""
      },
      {
        "id": "motivation-f2",
        "prompt": "Drugie prawo Yerkesa–Dodsona",
        "answer": "Optimum pobudzenia jest niższe dla trudniejszych zadań.",
        "explanation": ""
      }
    ],
    "open": [
      "Wyjaśnij, dlaczego zwiększenie presji nie zawsze poprawia wynik.",
      "Pobudzenie może przekroczyć optimum, a wynik zależy też od możliwości i zasobów."
    ],
    "legacyRecall": true
  },
  {
    "id": "needs",
    "group": "W5",
    "groupTitle": "Motywowanie",
    "title": "Maslow, ERG i McClelland",
    "body": "Maslow: potrzeby fizjologiczne → bezpieczeństwa → przynależności → uznania → samorealizacji. ERG Alderfera: egzystencja, kontakty społeczne, wzrost/rozwój. McClelland: nabywane potrzeby osiągnięć, przynależności, władzy. Teorie treści pytają, co motywuje. Maslow porządkuje pięć kategorii potrzeb. Alderfer grupuje je w trzy kategorie, dopuszczając równoczesne oddziaływanie. McClelland zwraca uwagę na nabyte potrzeby osiągnięć, afiliacji i władzy. Teorie te pomagają diagnozować potrzeby, ale nie pozwalają automatycznie przypisać każdej osobie identycznego porządku motywacji. Fizjologiczne: płaca pozwalająca zaspokoić podstawowe potrzeby i warunki pracy. Bezpieczeństwo: stabilność zatrudnienia i ubezpieczenie. Przynależność: lubiany zespół i relacje. Uznanie: pochwały, symbole statusu i kontakty. Samorealizacja: wyzwania, innowacje, uczenie się. W zestawieniu ERG potrzeba szacunku innych wiąże się z relacjami, a szacunek do siebie z rozwojem.",
    "example": "Praca nad trudnym projektem może odpowiadać na potrzebę osiągnięć; stabilna umowa — bezpieczeństwa.",
    "trap": "Nie myl potrzeb władzy z poziomami piramidy Maslowa.",
    "source": "W5, s. 4–5; ćw. 5, s. 2–3",
    "questions": [
      {
        "id": "needs-1",
        "prompt": "Która potrzeba jest najwyżej w hierarchii Maslowa?",
        "answer": "Samorealizacji",
        "options": [
          "Samorealizacji",
          "Bezpieczeństwa",
          "Fizjologiczna",
          "Przynależności"
        ],
        "explanation": "Samorealizacja znajduje się na szczycie modelu."
      },
      {
        "id": "needs-2",
        "prompt": "ERG oznacza:",
        "answer": "Egzystencję, kontakty społeczne, rozwój",
        "options": [
          "Egzystencję, kontakty społeczne, rozwój",
          "Efektywność, ryzyko, gospodarność",
          "Emocje, relacje, gospodarkę",
          "Egzystencję, regulację, granice"
        ],
        "explanation": "ERG grupuje potrzeby w trzy kategorie."
      },
      {
        "id": "needs-case1",
        "prompt": "Pracownik szuka odpowiedzialności za ambitne zadania i informacji o wyniku. Potrzeba McClellanda?",
        "answer": "Osiągnięć",
        "options": [
          "Osiągnięć",
          "Afiliacji",
          "Wyłącznie bezpieczeństwa",
          "Fizjologiczna"
        ],
        "explanation": "Osiągnięcia obejmują wyzwania i feedback.",
        "difficulty": "medium"
      },
      {
        "id": "needs-case2",
        "prompt": "Brak rozwoju skłania do większego nacisku na płacę. Model?",
        "answer": "Frustracja-regresja Alderfera",
        "options": [
          "Frustracja-regresja Alderfera",
          "Jedność rozkazodawstwa",
          "Kontrola akceptująca",
          "Jidoka"
        ],
        "explanation": "ERG dopuszcza wzrost znaczenia niższych potrzeb.",
        "difficulty": "hard"
      }
    ],
    "sections": [
      [
        "Podstawy",
        "Maslow: potrzeby fizjologiczne → bezpieczeństwa → przynależności → uznania → samorealizacji. ERG Alderfera: egzystencja, kontakty społeczne, wzrost/rozwój. McClelland: nabywane potrzeby osiągnięć, przynależności, władzy. Teorie treści pytają, co motywuje."
      ],
      [
        "Teorie treści: co motywuje?",
        "Maslow porządkuje pięć kategorii potrzeb. Alderfer grupuje je w trzy kategorie, dopuszczając równoczesne oddziaływanie. McClelland zwraca uwagę na nabyte potrzeby osiągnięć, afiliacji i władzy. Teorie te pomagają diagnozować potrzeby, ale nie pozwalają automatycznie przypisać każdej osobie identycznego porządku motywacji."
      ],
      [
        "Przykłady zaspokajania potrzeb",
        "Fizjologiczne: płaca pozwalająca zaspokoić podstawowe potrzeby i warunki pracy. Bezpieczeństwo: stabilność zatrudnienia i ubezpieczenie. Przynależność: lubiany zespół i relacje. Uznanie: pochwały, symbole statusu i kontakty. Samorealizacja: wyzwania, innowacje, uczenie się. W zestawieniu ERG potrzeba szacunku innych wiąże się z relacjami, a szacunek do siebie z rozwojem."
      ]
    ],
    "flashcards": [
      {
        "id": "needs-f1",
        "prompt": "Potrzeba afiliacji",
        "answer": "Dążenie do bliskich relacji i akceptacji.",
        "explanation": ""
      },
      {
        "id": "needs-f2",
        "prompt": "Potrzeba osiągnięć",
        "answer": "Dążenie do realizacji wyzwań i poprawy wyników.",
        "explanation": ""
      }
    ],
    "open": [
      "Podaj przykład wsparcia trzech potrzeb McClellanda.",
      "Wyzwania i feedback, współpraca i relacje, odpowiedzialność i wpływ."
    ],
    "legacyRecall": true
  },
  {
    "id": "herzberg",
    "group": "W5",
    "groupTitle": "Motywowanie",
    "title": "Herzberg – higiena i motywatory",
    "body": "Czynniki higieny: płaca, warunki pracy, polityka firmy, bezpieczeństwo, relacje i nadzór; ich braki powodują niezadowolenie. Motywatory: osiągnięcia, uznanie, treść pracy, odpowiedzialność, rozwój i awans — budują satysfakcję. Są to dwa różne zestawy czynników.",
    "example": "Naprawa wadliwego sprzętu usuwa frustrację; ciekawszy projekt z odpowiedzialnością może zwiększyć satysfakcję.",
    "trap": "Usunięcie niezadowolenia nie musi oznaczać wzrostu zadowolenia. W modelu płaca jest czynnikiem higieny, nie jest jednak bez znaczenia.",
    "source": "W5, s. 6; ćw. 5, s. 4",
    "questions": [
      {
        "id": "herzberg-1",
        "prompt": "Który element jest motywatorem Herzberga?",
        "answer": "Uznanie za osiągnięcia",
        "options": [
          "Uznanie za osiągnięcia",
          "Warunki techniczne pracy",
          "Bezpieczeństwo zatrudnienia",
          "Polityka firmy"
        ],
        "explanation": "Uznanie należy do czynników motywujących."
      },
      {
        "id": "herzberg-2",
        "prompt": "Poprawa warunków pracy według Herzberga przede wszystkim:",
        "answer": "Ogranicza niezadowolenie",
        "options": [
          "Ogranicza niezadowolenie",
          "Gwarantuje maksymalne zaangażowanie",
          "Usuwa potrzebę motywatorów",
          "Jest karą"
        ],
        "explanation": "Higiena ogranicza niezadowolenie, nie zastępuje motywatorów."
      },
      {
        "id": "herzberg-case1",
        "prompt": "Poprawa warunków pracy usuwa źródło niezadowolenia. W modelu Herzberga jest to:",
        "answer": "Czynnik higieny",
        "options": [
          "Czynnik higieny",
          "Motywator z definicji",
          "Instrumentalność",
          "Potrzeba władzy"
        ],
        "explanation": "Warunki otaczają pracę, nie są tym samym co jej treść.",
        "difficulty": "medium"
      },
      {
        "id": "herzberg-case2",
        "prompt": "Pracownik ma dobre warunki, lecz nie ma wyzwań ani uznania. Działanie zgodne z Herzbergiem?",
        "answer": "Wzbogacić treść pracy i dać odpowiedzialność",
        "options": [
          "Wzbogacić treść pracy i dać odpowiedzialność",
          "Wyłącznie ponownie poprawić oświetlenie",
          "Zwiększyć nadzór bez diagnozy",
          "Ograniczyć rozwój"
        ],
        "explanation": "Motywatory dotyczą osiągnięć, treści i odpowiedzialności.",
        "difficulty": "hard"
      }
    ],
    "sections": [
      [
        "Podstawy",
        "Czynniki higieny: płaca, warunki pracy, polityka firmy, bezpieczeństwo, relacje i nadzór; ich braki powodują niezadowolenie. Motywatory: osiągnięcia, uznanie, treść pracy, odpowiedzialność, rozwój i awans — budują satysfakcję. Są to dwa różne zestawy czynników."
      ],
      [
        "Dwa niezależne zestawy czynników",
        "Czynniki higieny dotyczą warunków otaczających pracę: płacy, bezpieczeństwa, polityki i relacji. Motywatory dotyczą treści pracy, odpowiedzialności, uznania i rozwoju. Poprawa warunków może usunąć niezadowolenie, ale w modelu nie jest tym samym co budowanie satysfakcji. To nie oznacza, że płaca nie wpływa na rzeczywiste zachowania."
      ]
    ],
    "flashcards": [
      {
        "id": "herzberg-f1",
        "prompt": "Czynniki higieny",
        "answer": "Warunki pracy, płaca, polityka i bezpieczeństwo.",
        "explanation": ""
      },
      {
        "id": "herzberg-f2",
        "prompt": "Motywatory Herzberga",
        "answer": "Osiągnięcia, uznanie, treść pracy, odpowiedzialność i rozwój.",
        "explanation": ""
      }
    ],
    "open": [
      "Wyjaśnij różnicę między brakiem niezadowolenia a satysfakcją.",
      "Higiena ogranicza niezadowolenie; motywatory wspierają zadowolenie i zaangażowanie."
    ],
    "legacyRecall": true
  },
  {
    "id": "xy",
    "group": "W5",
    "groupTitle": "Motywowanie",
    "title": "McGregor i dawne modele motywowania",
    "body": "Model tradycyjny: bodźce finansowe i kontrola. Model stosunków międzyludzkich: relacje i zadowolenie. Model zasobów ludzkich: samodzielność i wykorzystanie potencjału. Teoria X zakłada unikanie pracy i potrzebę nadzoru; Y zakłada możliwość samokierowania i przyjmowania odpowiedzialności. Teoria X zakłada konieczność zewnętrznego nadzoru, teoria Y możliwość samokierowania i odpowiedzialności przy właściwych warunkach. Nie są to trwałe typy pracowników. Model tradycyjny akcentował bodźce finansowe, stosunków międzyludzkich relacje, zasobów ludzkich wykorzystanie potencjału. Tradycyjny (tayloryści): niezawodne wykonanie powtarzalnych zadań, wąska specjalizacja i autokratyzm, dobór według przydatności, płaca za normę, sankcja za brak normy, człowiek jako element procesu. Stosunki międzyludzkie (Mayo): wydajność przez zadowolenie, instrukcje ramowe i paternalizm, dobór do grupy, relacje i socjotechniki, cofnięcie zainteresowania jako sankcja, człowiek jako uczestnik grupy. Zasoby ludzkie (McGregor, Likert): wykorzystanie potencjału intelektualnego, delegowanie i samodzielność, kreatywność, nagrody powiązane z wynikiem firmy, zawężenie uprawnień jako sankcja, człowiek jako kluczowy zasób. To opis historycznych modeli, nie rekomendacja stosowania wszystkich sankcji.",
    "example": "Menedżer deleguje odpowiedzialność i zapewnia wsparcie, wychodząc z założeń Y.",
    "trap": "X i Y to założenia kierownika o pracownikach, nie sztywne kategorie osobowości.",
    "source": "W2, s. 5; W5, s. 3–4; ćw. 5, s. 5",
    "questions": [
      {
        "id": "xy-1",
        "prompt": "Teoria Y akcentuje:",
        "answer": "Możliwość samokierowania i odpowiedzialności",
        "options": [
          "Możliwość samokierowania i odpowiedzialności",
          "Konieczność ciągłego przymusu",
          "Brak motywacji wewnętrznej",
          "Wyłącznie wynagrodzenie akordowe"
        ],
        "explanation": "Y zakłada, że ludzie mogą angażować się i działać samodzielnie."
      },
      {
        "id": "xy-2",
        "prompt": "Model stosunków międzyludzkich wiąże się przede wszystkim z:",
        "answer": "Mayo",
        "options": [
          "Mayo",
          "Weberem",
          "Simonem",
          "Vroomem"
        ],
        "explanation": "Mayo podkreślał znaczenie relacji społecznych."
      },
      {
        "id": "xy-case1",
        "prompt": "Kierownik zakłada, że ludzie unikają wysiłku i potrzebują kontroli. Teoria?",
        "answer": "X",
        "options": [
          "X",
          "Y",
          "ERG",
          "ZPC"
        ],
        "explanation": "X opisuje takie założenia kierownicze.",
        "difficulty": "medium"
      },
      {
        "id": "xy-case2",
        "prompt": "Kierownik tworzy warunki do samokierowania i odpowiedzialności. Teoria?",
        "answer": "Y",
        "options": [
          "Y",
          "X",
          "Wyłącznie teoria kary",
          "Biurokracja z definicji"
        ],
        "explanation": "Y zakłada możliwość odpowiedzialnego samokierowania.",
        "difficulty": "hard"
      }
    ],
    "sections": [
      [
        "Podstawy",
        "Model tradycyjny: bodźce finansowe i kontrola. Model stosunków międzyludzkich: relacje i zadowolenie. Model zasobów ludzkich: samodzielność i wykorzystanie potencjału. Teoria X zakłada unikanie pracy i potrzebę nadzoru; Y zakłada możliwość samokierowania i przyjmowania odpowiedzialności."
      ],
      [
        "Założenia kierownika kształtują praktykę",
        "Teoria X zakłada konieczność zewnętrznego nadzoru, teoria Y możliwość samokierowania i odpowiedzialności przy właściwych warunkach. Nie są to trwałe typy pracowników. Model tradycyjny akcentował bodźce finansowe, stosunków międzyludzkich relacje, zasobów ludzkich wykorzystanie potencjału."
      ],
      [
        "Porównanie dawnych modeli w sześciu wymiarach",
        "Tradycyjny (tayloryści): niezawodne wykonanie powtarzalnych zadań, wąska specjalizacja i autokratyzm, dobór według przydatności, płaca za normę, sankcja za brak normy, człowiek jako element procesu. Stosunki międzyludzkie (Mayo): wydajność przez zadowolenie, instrukcje ramowe i paternalizm, dobór do grupy, relacje i socjotechniki, cofnięcie zainteresowania jako sankcja, człowiek jako uczestnik grupy. Zasoby ludzkie (McGregor, Likert): wykorzystanie potencjału intelektualnego, delegowanie i samodzielność, kreatywność, nagrody powiązane z wynikiem firmy, zawężenie uprawnień jako sankcja, człowiek jako kluczowy zasób. To opis historycznych modeli, nie rekomendacja stosowania wszystkich sankcji."
      ]
    ],
    "flashcards": [
      {
        "id": "xy-f1",
        "prompt": "Teoria X",
        "answer": "Założenie potrzeby nadzoru i kontroli.",
        "explanation": ""
      },
      {
        "id": "xy-f2",
        "prompt": "Teoria Y",
        "answer": "Założenie możliwości samokierowania i odpowiedzialności.",
        "explanation": ""
      }
    ],
    "open": [
      "Porównaj trzy dawne podejścia do motywowania.",
      "Tradycyjne — płaca; stosunki międzyludzkie — relacje; zasoby ludzkie — potencjał i udział."
    ],
    "legacyRecall": true
  },
  {
    "id": "process",
    "group": "W5",
    "groupTitle": "Motywowanie",
    "title": "Vroom, Adams i teoria celów",
    "body": "Vroom: oczekiwanie (wysiłek → wynik), instrumentalność (wynik → nagroda), wartościowość (atrakcyjność nagrody). Adams: porównanie relacji korzyści do wkładu własnego i innych. Teoria wyznaczania celów: konkretne, ambitne i akceptowane cele, informacja zwrotna oraz odpowiednie warunki. Vroom analizuje oczekiwanie, instrumentalność i wartościowość. Adams bada ocenę proporcji korzyści do wkładu. Teoria celów podkreśla konkretność, wyzwanie, akceptację i informację zwrotną. Teorie procesu pytają, w jaki sposób dochodzi do wyboru zachowania, a nie tylko, jaka potrzeba je inicjuje. Zachowanie zależy od jednostki i otoczenia; ludzie wybierają działania, mają różne potrzeby i oceniają związek zachowania z celem. W modelu wyznaczania celów trudność, konkretność, akceptacja i zaangażowanie kształtują wysiłek; zdolności i wsparcie organizacji wpływają na wynik, a nagrody wewnętrzne i zewnętrzne na zadowolenie.",
    "example": "Pracownik nie wierzy, że dobry wynik przyniesie obiecaną premię — problem instrumentalności.",
    "trap": "Równe nagrody nie zawsze oznaczają sprawiedliwość, gdy wkłady są różne.",
    "source": "W5, s. 7–9; ćw. 5, s. 6–8",
    "questions": [
      {
        "id": "process-1",
        "prompt": "Przekonanie, że osiągnięty wynik doprowadzi do nagrody, to:",
        "answer": "Instrumentalność",
        "options": [
          "Instrumentalność",
          "Oczekiwanie",
          "Wartościowość",
          "Potrzeba egzystencji"
        ],
        "explanation": "Instrumentalność łączy wynik z nagrodą."
      },
      {
        "id": "process-2",
        "prompt": "Adams wyjaśnia motywację przez porównywanie:",
        "answer": "Relacji korzyści do wkładu",
        "options": [
          "Relacji korzyści do wkładu",
          "Liczby szczebli organizacji",
          "Wartości nagrody bez wkładu",
          "Wyłącznie potrzeb fizjologicznych"
        ],
        "explanation": "Pracownik porównuje proporcje, nie tylko płacę."
      },
      {
        "id": "process-case1",
        "prompt": "Premia jest atrakcyjna, pracownik ufa systemowi, ale nie wierzy w osiągnięcie wyniku. Niski czynnik?",
        "answer": "Oczekiwanie",
        "options": [
          "Oczekiwanie",
          "Instrumentalność",
          "Wartościowość",
          "Potrzeba afiliacji"
        ],
        "explanation": "Oczekiwanie łączy wysiłek z wynikiem.",
        "difficulty": "medium"
      },
      {
        "id": "process-case2",
        "prompt": "Pracownik porównuje swoją płacę względem wkładu z kolegą. Teoria?",
        "answer": "Sprawiedliwości Adamsa",
        "options": [
          "Sprawiedliwości Adamsa",
          "Dwuczynnikowa Herzberga",
          "ERG",
          "Siatka kierownicza"
        ],
        "explanation": "Adams bada relacje korzyści do wkładu.",
        "difficulty": "hard"
      }
    ],
    "sections": [
      [
        "Podstawy",
        "Vroom: oczekiwanie (wysiłek → wynik), instrumentalność (wynik → nagroda), wartościowość (atrakcyjność nagrody). Adams: porównanie relacji korzyści do wkładu własnego i innych. Teoria wyznaczania celów: konkretne, ambitne i akceptowane cele, informacja zwrotna oraz odpowiednie warunki."
      ],
      [
        "Trzy mechanizmy procesu",
        "Vroom analizuje oczekiwanie, instrumentalność i wartościowość. Adams bada ocenę proporcji korzyści do wkładu. Teoria celów podkreśla konkretność, wyzwanie, akceptację i informację zwrotną. Teorie procesu pytają, w jaki sposób dochodzi do wyboru zachowania, a nie tylko, jaka potrzeba je inicjuje."
      ],
      [
        "Przesłanki oczekiwań i model celów",
        "Zachowanie zależy od jednostki i otoczenia; ludzie wybierają działania, mają różne potrzeby i oceniają związek zachowania z celem. W modelu wyznaczania celów trudność, konkretność, akceptacja i zaangażowanie kształtują wysiłek; zdolności i wsparcie organizacji wpływają na wynik, a nagrody wewnętrzne i zewnętrzne na zadowolenie."
      ]
    ],
    "flashcards": [
      {
        "id": "process-f1",
        "prompt": "Instrumentalność",
        "answer": "Przekonanie, że wynik doprowadzi do nagrody.",
        "explanation": ""
      },
      {
        "id": "process-f2",
        "prompt": "Teoria sprawiedliwości",
        "answer": "Porównywanie proporcji korzyści do wkładu.",
        "explanation": ""
      }
    ],
    "open": [
      "Co odróżnia teorię treści od teorii procesu?",
      "Treść — co motywuje; proces — jak powstaje wybór działania i ocena jego konsekwencji."
    ],
    "legacyRecall": true
  },
  {
    "id": "reinforcement",
    "group": "W5",
    "groupTitle": "Motywowanie",
    "title": "Skinner i system nagradzania",
    "body": "Wzmocnienie pozytywne dodaje pożądaną konsekwencję; negatywne usuwa lub pozwala uniknąć nieprzyjemnego bodźca. Oba zwiększają prawdopodobieństwo zachowania. Kara ma je zmniejszyć, wygaszanie polega na zaprzestaniu wzmacniania. Nagrody finansowe i pozafinansowe (materialne lub niematerialne) powinny wspierać cele i uwzględniać potrzeby pracowników.",
    "example": "Po wdrożeniu samodzielnej kontroli kierownik rezygnuje z uciążliwego dodatkowego raportowania: przykład wzmocnienia negatywnego, jeśli zwiększa ono pożądane zachowanie.",
    "trap": "Wzmocnienie negatywne nie jest karą. Premia za liczbę sztuk może zniechęcać do jakości, jeśli pomija wady.",
    "source": "W5, s. 9–11; ćw. 5, s. 1, 9",
    "questions": [
      {
        "id": "reinforcement-1",
        "prompt": "Wzmocnienie negatywne ma:",
        "answer": "Zwiększać prawdopodobieństwo zachowania przez usunięcie nieprzyjemnego bodźca",
        "options": [
          "Zwiększać prawdopodobieństwo zachowania przez usunięcie nieprzyjemnego bodźca",
          "Zmniejszać zachowanie przez karę",
          "Zawsze zmniejszać wynagrodzenie",
          "Eliminować wszystkie nagrody"
        ],
        "explanation": "Negatywne oznacza usunięcie bodźca, nie negatywny cel."
      },
      {
        "id": "reinforcement-2",
        "prompt": "Premiowanie tylko liczby sztuk może prowadzić do:",
        "answer": "Pogorszenia jakości, jeśli system ignoruje wady",
        "options": [
          "Pogorszenia jakości, jeśli system ignoruje wady",
          "Automatycznej poprawy wszystkich celów",
          "Braku wpływu na zachowanie",
          "Wyeliminowania potrzeby kontroli"
        ],
        "explanation": "Bodźce mogą przesuwać wysiłek na premiowany miernik."
      },
      {
        "id": "reinforcement-case1",
        "prompt": "Po terminowym raporcie kierownik rezygnuje z dodatkowego uciążliwego nadzoru, a terminowość rośnie. Mechanizm?",
        "answer": "Wzmocnienie negatywne",
        "options": [
          "Wzmocnienie negatywne",
          "Kara",
          "Wygaszanie zawsze",
          "Wzmocnienie pozytywne"
        ],
        "explanation": "Usunięcie nieprzyjemnej konsekwencji zwiększa zachowanie.",
        "difficulty": "medium"
      },
      {
        "id": "reinforcement-case2",
        "prompt": "Przestano nagradzać zachowanie, które wcześniej było wzmacniane, i jego częstość maleje. To:",
        "answer": "Wygaszanie",
        "options": [
          "Wygaszanie",
          "Wzmocnienie negatywne",
          "Wzmocnienie pozytywne",
          "ZPC"
        ],
        "explanation": "Usunięto dotychczasowe wzmocnienie.",
        "difficulty": "hard"
      }
    ],
    "sections": [
      [
        "Podstawy",
        "Wzmocnienie pozytywne dodaje pożądaną konsekwencję; negatywne usuwa lub pozwala uniknąć nieprzyjemnego bodźca. Oba zwiększają prawdopodobieństwo zachowania. Kara ma je zmniejszyć, wygaszanie polega na zaprzestaniu wzmacniania. Nagrody finansowe i pozafinansowe (materialne lub niematerialne) powinny wspierać cele i uwzględniać potrzeby pracowników."
      ],
      [
        "Cztery sposoby oddziaływania",
        "Wzmocnienie pozytywne dodaje pożądaną konsekwencję, negatywne usuwa nieprzyjemną; oba zwiększają częstość zachowania. Kara zmniejsza zachowanie przez konsekwencję, wygaszanie usuwa dotychczasowe wzmocnienie. Klasyfikacja zależy od funkcji konsekwencji, nie od intencji kierownika."
      ],
      [
        "Dwanaście zasad wydobywania potencjału",
        "Oczekiwać dobrych wyników; zauważać potrzeby ludzi; wyznaczać ambitne standardy; pozwalać uczyć się na niepowodzeniach; wspierać zbieżne dążenia; wykorzystywać dobre wzorce; chwalić osiągnięcia; stosować odpowiednie wzmocnienia; umiarkowanie wykorzystywać rywalizację; nagradzać współpracę; dopuszczać konstruktywny spór; dbać o własną motywację. W terminologii wzmocnień unikanie jest przykładem wzmocnienia negatywnego, eliminacja odpowiada wygaszaniu."
      ]
    ],
    "flashcards": [
      {
        "id": "reinforcement-f1",
        "prompt": "Wzmocnienie negatywne",
        "answer": "Usunięcie nieprzyjemnego bodźca zwiększające zachowanie.",
        "explanation": ""
      },
      {
        "id": "reinforcement-f2",
        "prompt": "Wygaszanie",
        "answer": "Zaprzestanie dotychczasowego wzmacniania zachowania.",
        "explanation": ""
      },
      {
        "id": "reinforcement-f3",
        "prompt": "Unikanie — teoria wzmocnień",
        "answer": "Zachowanie wzmacnia się, bo pozwala uniknąć nieprzyjemnej konsekwencji.",
        "explanation": ""
      }
    ],
    "open": [
      "Porównaj wzmocnienie negatywne z karą.",
      "Wzmocnienie zwiększa, kara zmniejsza prawdopodobieństwo zachowania."
    ],
    "legacyRecall": true
  },
  {
    "id": "erg",
    "group": "W5",
    "groupTitle": "Motywowanie",
    "title": "ERG, Maslow i potrzeby nabyte — porównanie",
    "body": "Pięć kategorii: fizjologia, bezpieczeństwo, przynależność, uznanie, samorealizacja. W klasycznym ujęciu niższe potrzeby mają pierwszeństwo, lecz model nie jest niezmiennym prawem empirycznym. Egzystencja obejmuje potrzeby materialne i bezpieczeństwo, relacje kontakty społeczne, rozwój wzrost i samorealizację. Kilka potrzeb może działać jednocześnie. Frustracja potrzeby wyższego rzędu może zwiększać znaczenie niższej. Potrzeby osiągnięć, afiliacji i władzy są nabywane i mają różne natężenie. Cele i zadania mogą uwzględniać te różnice.",
    "sections": [
      [
        "Maslow",
        "Pięć kategorii: fizjologia, bezpieczeństwo, przynależność, uznanie, samorealizacja. W klasycznym ujęciu niższe potrzeby mają pierwszeństwo, lecz model nie jest niezmiennym prawem empirycznym."
      ],
      [
        "ERG Alderfera",
        "Egzystencja obejmuje potrzeby materialne i bezpieczeństwo, relacje kontakty społeczne, rozwój wzrost i samorealizację. Kilka potrzeb może działać jednocześnie. Frustracja potrzeby wyższego rzędu może zwiększać znaczenie niższej."
      ],
      [
        "McClelland",
        "Potrzeby osiągnięć, afiliacji i władzy są nabywane i mają różne natężenie. Cele i zadania mogą uwzględniać te różnice."
      ]
    ],
    "example": "Brak możliwości rozwoju może skłonić pracownika do większego nacisku na płacę lub relacje.",
    "trap": "ERG nie jest po prostu piramidą Maslowa z inną nazwą.",
    "source": "Rozwinięcie modułu W5",
    "flashcards": [
      {
        "id": "erg-f1",
        "prompt": "ERG",
        "answer": "Egzystencja, relacje, rozwój.",
        "explanation": ""
      },
      {
        "id": "erg-f2",
        "prompt": "Frustracja-regresja",
        "answer": "Niezaspokojenie wyższej potrzeby może wzmacniać niższą.",
        "explanation": ""
      },
      {
        "id": "erg-f3",
        "prompt": "McClelland",
        "answer": "Osiągnięcia, afiliacja, władza.",
        "explanation": ""
      }
    ],
    "open": [
      "Porównaj Maslowa, ERG i McClellanda.",
      "Pięć kategorii, trzy grupy ERG i frustracja-regresja, trzy potrzeby nabyte."
    ],
    "questions": [
      {
        "id": "erg-1",
        "prompt": "Która koncepcja akcentuje frustrację-regresję?",
        "answer": "ERG",
        "options": [
          "ERG",
          "Herzberg",
          "Weber",
          "Vroom"
        ],
        "explanation": "ERG dopuszcza powrót do większej wagi potrzeb niższych."
      },
      {
        "id": "erg-2",
        "prompt": "Który zestaw odpowiada McClellandowi?",
        "answer": "Osiągnięcia, afiliacja, władza",
        "options": [
          "Osiągnięcia, afiliacja, władza",
          "Egzystencja, relacje, rozwój",
          "Higiena, motywatory, kara",
          "Oczekiwanie, instrumentalność, wartościowość"
        ],
        "explanation": "To trzy nabyte potrzeby."
      },
      {
        "id": "erg-case1",
        "prompt": "Pracownik równocześnie dba o relacje i rozwój. Czy ERG to dopuszcza?",
        "answer": "Tak, potrzeby mogą działać jednocześnie",
        "options": [
          "Tak, potrzeby mogą działać jednocześnie",
          "Nie, tylko jedna potrzeba",
          "Nie, rozwój wyklucza relacje",
          "Tylko po pełnym zaspokojeniu wszystkich potrzeb"
        ],
        "explanation": "ERG nie wymaga sztywnej kolejności.",
        "difficulty": "medium"
      },
      {
        "id": "erg-case2",
        "prompt": "Pracownik chce budować bliskie więzi z zespołem. Kategoria ERG?",
        "answer": "Relacje",
        "options": [
          "Relacje",
          "Egzystencja",
          "Wyłącznie rozwój",
          "Władza"
        ],
        "explanation": "Relacje obejmują kontakty społeczne.",
        "difficulty": "hard"
      }
    ],
    "legacyRecall": false
  },
  {
    "id": "expectancy",
    "group": "W5",
    "groupTitle": "Motywowanie",
    "title": "Teorie procesu: oczekiwania, sprawiedliwość i cele",
    "body": "Oczekiwanie dotyczy relacji wysiłek–wynik, instrumentalność wynik–nagroda, wartościowość atrakcyjności nagrody. W uproszczonym modelu z jedną nagrodą M = E × I × V; jeśli któryś składnik wynosi zero, motywacja do danego działania w modelu znika. Pracownik porównuje relację otrzymanych korzyści do wkładu z odpowiednią relacją u innych. Postrzegana niesprawiedliwość może skłaniać do zmiany wysiłku, oczekiwań, punktu odniesienia lub odejścia. Konkretne, ambitne, akceptowane cele wraz z informacją zwrotną i odpowiednimi zasobami mogą wspierać wykonanie. Cele nie powinny ignorować jakości. O oznacza otrzymane korzyści, I wkład; P osobę badaną, RP osobę odniesienia. Przy dodatnich wkładach OP/IP = ORP/IRP oznacza postrzeganą równowagę, mniejsza relacja oznacza niedowartościowanie, większa — przewartościowanie. Oba rodzaje nierównowagi mogą wywoływać reakcje. Liczy się percepcja, nie tylko obiektywna kwota.",
    "sections": [
      [
        "Vroom",
        "Oczekiwanie dotyczy relacji wysiłek–wynik, instrumentalność wynik–nagroda, wartościowość atrakcyjności nagrody. W uproszczonym modelu z jedną nagrodą M = E × I × V; jeśli któryś składnik wynosi zero, motywacja do danego działania w modelu znika."
      ],
      [
        "Adams",
        "Pracownik porównuje relację otrzymanych korzyści do wkładu z odpowiednią relacją u innych. Postrzegana niesprawiedliwość może skłaniać do zmiany wysiłku, oczekiwań, punktu odniesienia lub odejścia."
      ],
      [
        "Cele",
        "Konkretne, ambitne, akceptowane cele wraz z informacją zwrotną i odpowiednimi zasobami mogą wspierać wykonanie. Cele nie powinny ignorować jakości."
      ],
      [
        "Trzy wyniki porównania Adamsa",
        "O oznacza otrzymane korzyści, I wkład; P osobę badaną, RP osobę odniesienia. Przy dodatnich wkładach OP/IP = ORP/IRP oznacza postrzeganą równowagę, mniejsza relacja oznacza niedowartościowanie, większa — przewartościowanie. Oba rodzaje nierównowagi mogą wywoływać reakcje. Liczy się percepcja, nie tylko obiektywna kwota."
      ]
    ],
    "example": "Pracownik ceni premię i wierzy w swoje umiejętności, ale nie wierzy, że firma wypłaci nagrodę za wynik.",
    "trap": "Instrumentalność nie oznacza oczekiwania, a sprawiedliwość nie oznacza identycznej płacy.",
    "source": "Rozwinięcie modułu W5",
    "flashcards": [
      {
        "id": "expectancy-f1",
        "prompt": "Oczekiwanie",
        "answer": "Wysiłek prowadzi do wyniku.",
        "explanation": ""
      },
      {
        "id": "expectancy-f2",
        "prompt": "Instrumentalność",
        "answer": "Wynik prowadzi do nagrody.",
        "explanation": ""
      },
      {
        "id": "expectancy-f3",
        "prompt": "Wartościowość",
        "answer": "Atrakcyjność nagrody.",
        "explanation": ""
      }
    ],
    "open": [
      "Porównaj Vrooma i Adamsa.",
      "Wysiłek–wynik–nagroda i atrakcyjność kontra porównanie relacji korzyści do wkładu."
    ],
    "questions": [
      {
        "id": "expectancy-1",
        "prompt": "Pracownik nie wierzy w wypłatę obiecanej premii za wynik. Który element jest niski?",
        "answer": "Instrumentalność",
        "options": [
          "Instrumentalność",
          "Oczekiwanie",
          "Wartościowość",
          "Potrzeba afiliacji"
        ],
        "explanation": "Problem dotyczy związku wyniku z nagrodą."
      },
      {
        "id": "expectancy-2",
        "prompt": "W uproszczonym modelu E × I × V, E=0,8, I=0,5, V=1. Wynik wynosi:",
        "answer": "0,4",
        "options": [
          "0,4",
          "0,8",
          "0,5",
          "1,3"
        ],
        "explanation": "0,8 × 0,5 × 1 = 0,4."
      },
      {
        "id": "expectancy-case1",
        "prompt": "E=0,9, I=0, V=1. Indeks?",
        "answer": "0",
        "options": [
          "0",
          "0,9",
          "1",
          "1,9"
        ],
        "explanation": "Iloczyn z zerem daje zero.",
        "difficulty": "medium"
      },
      {
        "id": "expectancy-case2",
        "prompt": "E=0,5, I=0,8, V=0,5. Indeks?",
        "answer": "0,2",
        "options": [
          "0,2",
          "0,4",
          "0,8",
          "1,8"
        ],
        "explanation": "0,5×0,8×0,5=0,2.",
        "difficulty": "hard"
      }
    ],
    "legacyRecall": false
  },
  {
    "id": "reward-system",
    "group": "W5",
    "groupTitle": "Motywowanie",
    "title": "Projektowanie systemu motywacyjnego",
    "body": "Sprawdź, czy problem wynika z chęci, umiejętności czy zasobów. Premia nie zastąpi szkolenia, sprzętu ani usunięcia konfliktu procesowego. Finansowe: wynagrodzenia, premie. Pozafinansowe materialne: benefity. Niematerialne: uznanie, autonomia, rozwój, informacja zwrotna. Dopasowanie zależy od potrzeb i zadania. Miernik powinien wspierać cel organizacji. Premiowanie wyłącznie liczby sztuk może obniżyć jakość, dlatego warto łączyć kryteria. Jasność reguł i terminowy feedback wspierają wiarygodność systemu. Nie nagradzaj wszystkich jednakowo bez względu na wyniki; pamiętaj, że brak reakcji zmienia zachowanie; wyjaśnij warunki nagrody; daj konkretny feedback o błędach; nie karz publicznie; zachowaj sprawiedliwość. System nagradzania powinien być celowy, spójny, prosty, sprawiedliwy i powiązany czasowo z wynikiem. System nagradzania obejmuje formalne i nieformalne mechanizmy definiowania, oceniania i nagradzania wyników. Zadowolenie zależy od nagrody otrzymanej, oczekiwanej i porównania z innymi; pracownicy mogą błędnie oceniać cudze nagrody. Nagrody wewnętrzne i zewnętrzne mają znaczenie. System powinien zaspokajać potrzeby elementarne, sprawiedliwie rozdzielać korzyści, uwzględniać różnice potrzeb i pozostawać konkurencyjny względem podobnych organizacji.",
    "sections": [
      [
        "Diagnoza",
        "Sprawdź, czy problem wynika z chęci, umiejętności czy zasobów. Premia nie zastąpi szkolenia, sprzętu ani usunięcia konfliktu procesowego."
      ],
      [
        "Bodźce",
        "Finansowe: wynagrodzenia, premie. Pozafinansowe materialne: benefity. Niematerialne: uznanie, autonomia, rozwój, informacja zwrotna. Dopasowanie zależy od potrzeb i zadania."
      ],
      [
        "Spójność",
        "Miernik powinien wspierać cel organizacji. Premiowanie wyłącznie liczby sztuk może obniżyć jakość, dlatego warto łączyć kryteria. Jasność reguł i terminowy feedback wspierają wiarygodność systemu."
      ],
      [
        "Sześć reguł Hamnera",
        "Nie nagradzaj wszystkich jednakowo bez względu na wyniki; pamiętaj, że brak reakcji zmienia zachowanie; wyjaśnij warunki nagrody; daj konkretny feedback o błędach; nie karz publicznie; zachowaj sprawiedliwość. System nagradzania powinien być celowy, spójny, prosty, sprawiedliwy i powiązany czasowo z wynikiem."
      ],
      [
        "Warunki i skutki nagradzania",
        "System nagradzania obejmuje formalne i nieformalne mechanizmy definiowania, oceniania i nagradzania wyników. Zadowolenie zależy od nagrody otrzymanej, oczekiwanej i porównania z innymi; pracownicy mogą błędnie oceniać cudze nagrody. Nagrody wewnętrzne i zewnętrzne mają znaczenie. System powinien zaspokajać potrzeby elementarne, sprawiedliwie rozdzielać korzyści, uwzględniać różnice potrzeb i pozostawać konkurencyjny względem podobnych organizacji."
      ]
    ],
    "example": "Premia za prawidłowe zamówienia i terminowość lepiej odzwierciedla cel niż nagroda za samą liczbę kliknięć.",
    "trap": "Nie zakładaj, że ten sam bodziec motywuje wszystkich jednakowo.",
    "source": "Rozwinięcie modułu W5",
    "flashcards": [
      {
        "id": "reward-system-f1",
        "prompt": "Motywator niematerialny",
        "answer": "Np. uznanie lub rozwój.",
        "explanation": ""
      },
      {
        "id": "reward-system-f2",
        "prompt": "Diagnoza wyników",
        "answer": "Chęci, umiejętności i środowisko.",
        "explanation": ""
      },
      {
        "id": "reward-system-f3",
        "prompt": "Spójność bodźców",
        "answer": "Nagrody wspierają rzeczywiste cele.",
        "explanation": ""
      },
      {
        "id": "reward-system-f4",
        "prompt": "Reguła Hamnera — brak reakcji",
        "answer": "Brak reakcji także może zmieniać zachowanie.",
        "explanation": ""
      }
    ],
    "open": [
      "Zaprojektuj system motywacyjny dla zespołu zamówień.",
      "Diagnoza przyczyny, mierniki jakości i terminu, jasne reguły, bodźce, feedback i ocena."
    ],
    "questions": [
      {
        "id": "reward-system-1",
        "prompt": "Który środek usuwa problem braku kompetencji?",
        "answer": "Szkolenie i praktyka",
        "options": [
          "Szkolenie i praktyka",
          "Wyłącznie wyższa premia",
          "Zwiększenie kar bez diagnozy",
          "Zmiana nazwy stanowiska"
        ],
        "explanation": "Brak umiejętności wymaga rozwoju kompetencji."
      },
      {
        "id": "reward-system-2",
        "prompt": "Który przykład to nagroda niematerialna?",
        "answer": "Uznanie za osiągnięcie",
        "options": [
          "Uznanie za osiągnięcie",
          "Premia pieniężna",
          "Voucher zakupowy",
          "Samochód służbowy"
        ],
        "explanation": "Uznanie nie jest materialnym świadczeniem."
      },
      {
        "id": "reward-system-case1",
        "prompt": "Premia za liczbę sztuk powoduje więcej wad. Najlepsza korekta?",
        "answer": "Uwzględnić jakość i ilość w systemie nagród",
        "options": [
          "Uwzględnić jakość i ilość w systemie nagród",
          "Nagradzać wyłącznie ilość jeszcze mocniej",
          "Przestać mierzyć wady",
          "Ukryć normy"
        ],
        "explanation": "Bodźce powinny wspierać rzeczywisty wynik.",
        "difficulty": "medium"
      },
      {
        "id": "reward-system-case2",
        "prompt": "Zespół nie zna warunków premii. Która cecha systemu wymaga poprawy?",
        "answer": "Przejrzystość zasad",
        "options": [
          "Przejrzystość zasad",
          "Zasięg kierowania",
          "Koszt stały",
          "Formalna struktura zawsze"
        ],
        "explanation": "Niejasne reguły osłabiają wiarygodność nagród.",
        "difficulty": "hard"
      }
    ],
    "legacyRecall": false
  },
  {
    "id": "motivation-budget",
    "group": "W5",
    "groupTitle": "Motywowanie",
    "title": "Laboratorium motywacji: H, M, znaczenie i pilność",
    "source": "Rozwinięcie modułu W5 · autorskie przykłady",
    "sections": [
      [
        "Dwa niezależne wyniki",
        "H oznacza ograniczenie niezadowolenia, M motywację. W ćwiczeniu skuteczna interwencja wymaga H≥0 i M≥0. Nadwyżka ponad zero nie zwiększa punktów. Karty są uproszczonym modelem dydaktycznym, nie empiryczną skalą psychologiczną."
      ],
      [
        "Wybór działań",
        "Karta pasuje do dominującej potrzeby Maslowa, jest jednorazowa w turze i ma koszt. Maksymalnie dwie karty na osobę. Sumujemy ich efekty H/M, pilnujemy budżetu; w nowej turze dane audytu i dostępność kart są odnawiane."
      ],
      [
        "Priorytety",
        "W pierwszej turze liczy się liczba skutecznych interwencji. Później punkty to znaczenie Z + pilność P tylko przy spełnieniu obu progów. P=1 przy deficycie 0–3, P=2 przy 4–5, P=3 przy ≥6. Remis rozstrzyga niższy koszt."
      ],
      [
        "Pełna mechanika czterech tur",
        "T1: 10 osób i fundusz 24 000 zł, liczy się liczba skutecznych interwencji. T2: 10 osób, 18 000 zł, punktacja Z+P. T3: 14 osób, 40 000 zł, nowy audyt H/M. T4: 14 osób, 30 000 zł, kryzys finansowy. Każda runda jest niezależna; karty wracają do puli, Z pozostaje stałe dla osoby, P wyznacza aktualny deficyt. Remisy rozstrzyga niższy koszt."
      ]
    ],
    "body": "H oznacza ograniczenie niezadowolenia, M motywację. W ćwiczeniu skuteczna interwencja wymaga H≥0 i M≥0. Nadwyżka ponad zero nie zwiększa punktów. Karty są uproszczonym modelem dydaktycznym, nie empiryczną skalą psychologiczną. Karta pasuje do dominującej potrzeby Maslowa, jest jednorazowa w turze i ma koszt. Maksymalnie dwie karty na osobę. Sumujemy ich efekty H/M, pilnujemy budżetu; w nowej turze dane audytu i dostępność kart są odnawiane. W pierwszej turze liczy się liczba skutecznych interwencji. Później punkty to znaczenie Z + pilność P tylko przy spełnieniu obu progów. P=1 przy deficycie 0–3, P=2 przy 4–5, P=3 przy ≥6. Remis rozstrzyga niższy koszt. T1: 10 osób i fundusz 24 000 zł, liczy się liczba skutecznych interwencji. T2: 10 osób, 18 000 zł, punktacja Z+P. T3: 14 osób, 40 000 zł, nowy audyt H/M. T4: 14 osób, 30 000 zł, kryzys finansowy. Każda runda jest niezależna; karty wracają do puli, Z pozostaje stałe dla osoby, P wyznacza aktualny deficyt. Remisy rozstrzyga niższy koszt.",
    "example": "H=−2, M=−3, Z=3; karta +2/+1 daje 0/−2, więc sama nie wystarcza. Druga +0/+2 doprowadza do 0/0, P=2 i wynik 5.",
    "trap": "Nie punktujemy samego dodatniego H ani samego dodatniego M.",
    "flashcards": [
      {
        "id": "motivation-budget-f1",
        "prompt": "Warunek skutecznej interwencji",
        "answer": "H ≥ 0 i M ≥ 0.",
        "explanation": ""
      },
      {
        "id": "motivation-budget-f2",
        "prompt": "Pilność P",
        "answer": "Deficyt 0–3:1, 4–5:2, ≥6:3.",
        "explanation": ""
      },
      {
        "id": "motivation-budget-f3",
        "prompt": "Punktacja ważona",
        "answer": "Z+P tylko przy osiągnięciu obu progów.",
        "explanation": ""
      },
      {
        "id": "motivation-budget-f4",
        "prompt": "Ograniczenie kart",
        "answer": "Jednorazowość w turze, maks. dwie na osobę, zgodność potrzeby.",
        "explanation": ""
      }
    ],
    "questions": [
      {
        "id": "motivation-budget-1",
        "prompt": "H=−2, M=−3. Pilność?",
        "answer": "2",
        "options": [
          "2",
          "1",
          "3",
          "5"
        ],
        "explanation": "Suma deficytów 5 oznacza P=2.",
        "difficulty": "medium"
      },
      {
        "id": "motivation-budget-2",
        "prompt": "Po interwencji H=2, M=−1, Z=3, P=3. Punkty?",
        "answer": "0",
        "options": [
          "0",
          "6",
          "3",
          "5"
        ],
        "explanation": "Oba progi muszą być spełnione.",
        "difficulty": "hard"
      }
    ],
    "open": [
      "Jak ustala się pilność i wynik interwencji?",
      "Zsumuj deficyty do zera, przypisz P, sprawdź H/M po kartach i dopiero przy obu progach dodaj Z+P."
    ],
    "extraOpen": [
      [
        "Dlaczego droższa karta nie zawsze jest lepsza?",
        "Może dawać zbędną nadwyżkę H/M, blokować budżet albo nie odpowiadać potrzebie."
      ]
    ],
    "legacyRecall": false
  },
  {
    "id": "control",
    "group": "W6",
    "groupTitle": "Kontrolowanie",
    "title": "Istota, funkcje i etapy kontroli",
    "body": "Kontrola identyfikuje odchylenia między stanem założonym a rzeczywistym. Etapy: normy i metody pomiaru → pomiar → porównanie → ocena i ewentualna korekta. Funkcje: ochronna, kreatywna, informacyjna, profilaktyczna, instruktażowa, pobudzająca. Węższe ujęcie koncentruje się na pomiarze, porównaniu i zaleceniach; szersze obejmuje działania regulacyjne.",
    "example": "Cel: 100 sztuk, tolerancja ±5. Wynik 92 oznacza odchylenie −8, poza tolerancją; trzeba ocenić przyczynę i zdecydować o korekcie.",
    "trap": "Odchylenie nie zawsze wymaga korekty: znaczenie ma tolerancja oraz przyczyna.",
    "source": "W6, s. 2–4; ćw. 6, s. 4",
    "questions": [
      {
        "id": "control-1",
        "prompt": "Pierwszym etapem systemu kontroli jest:",
        "answer": "Ustalenie norm i metod pomiaru",
        "options": [
          "Ustalenie norm i metod pomiaru",
          "Pomiar bez wzorca",
          "Karanie pracowników",
          "Porównanie bez normy"
        ],
        "explanation": "Bez normy nie wiadomo, względem czego oceniać wynik."
      },
      {
        "id": "control-2",
        "prompt": "Zapobieganie błędom to funkcja:",
        "answer": "Profilaktyczna",
        "options": [
          "Profilaktyczna",
          "Tożsamościowa",
          "Strategiczna z definicji",
          "Leseferystyczna"
        ],
        "explanation": "Profilaktyka polega na zapobieganiu nieprawidłowościom."
      },
      {
        "id": "control-case1",
        "prompt": "Norma 100 sztuk, wynik 92. Pierwsze obliczenie odchylenia?",
        "answer": "−8 sztuk",
        "options": [
          "−8 sztuk",
          "8% bez podania bazy",
          "192 sztuki",
          "92 sztuki"
        ],
        "explanation": "Wynik minus norma: 92−100.",
        "difficulty": "medium"
      },
      {
        "id": "control-case2",
        "prompt": "Wynik jest w granicy uzgodnionej tolerancji. Czy korekta jest zawsze konieczna?",
        "answer": "Nie, zależy od norm i znaczenia odchylenia",
        "options": [
          "Nie, zależy od norm i znaczenia odchylenia",
          "Tak, każde odchylenie jest błędem",
          "Tak, bez względu na koszt",
          "Nie, kontroli nigdy nie potrzeba"
        ],
        "explanation": "System kontroli powinien uwzględniać tolerancję i ryzyko.",
        "difficulty": "hard"
      }
    ],
    "sections": [
      [
        "Podstawy",
        "Kontrola identyfikuje odchylenia między stanem założonym a rzeczywistym. Etapy: normy i metody pomiaru → pomiar → porównanie → ocena i ewentualna korekta. Funkcje: ochronna, kreatywna, informacyjna, profilaktyczna, instruktażowa, pobudzająca. Węższe ujęcie koncentruje się na pomiarze, porównaniu i zaleceniach; szersze obejmuje działania regulacyjne."
      ],
      [
        "Cztery etapy i sześć funkcji",
        "Norma i metoda pomiaru określają oczekiwany wynik; następnie mierzymy, porównujemy, oceniamy i korygujemy. Funkcja ochronna zabezpiecza zasoby, kreatywna wskazuje usprawnienia, informacyjna dostarcza danych, profilaktyczna zapobiega błędom, instruktażowa wspiera wykonawców, pobudzająca mobilizuje."
      ]
    ],
    "flashcards": [
      {
        "id": "control-f1",
        "prompt": "Funkcja profilaktyczna",
        "answer": "Zapobieganie błędom i nieprawidłowościom.",
        "explanation": ""
      },
      {
        "id": "control-f2",
        "prompt": "Funkcja instruktażowa",
        "answer": "Pomoc w prawidłowym wykonywaniu zadań.",
        "explanation": ""
      }
    ],
    "open": [
      "Omów cztery etapy kontroli i przykład tolerancji.",
      "Normy, pomiar, porównanie, ocena/korekta; odchylenie w tolerancji nie musi wymagać działania."
    ],
    "legacyRecall": true
  },
  {
    "id": "controltypes",
    "group": "W6",
    "groupTitle": "Kontrolowanie",
    "title": "Rodzaje i formy kontroli",
    "body": "Wstępna sprawdza zasoby i plany przed pracą; sterująca koryguje odchylenia podczas pracy; akceptująca decyduje o dopuszczeniu wyniku etapu; końcowa ocenia wynik po zakończeniu. Wewnętrzna jest prowadzona w organizacji, zewnętrzna przez podmiot spoza niej. Według przedmiotu: operacji, organizacyjna (system kontroli) i strategiczna (cele strategiczne).",
    "example": "Sprawdzenie papieru przed drukiem — wstępna; korekta barwy podczas druku — sterująca; dopuszczenie półproduktu — akceptująca; sprawdzenie gotowego wyrobu — końcowa.",
    "trap": "Wewnętrzna/zewnętrzna oraz moment kontroli to różne kryteria klasyfikacji.",
    "source": "W6, s. 2, 4–5; ćw. 6",
    "questions": [
      {
        "id": "controltypes-1",
        "prompt": "Czujnik koryguje odchylenie podczas produkcji. Jaki to rodzaj kontroli?",
        "answer": "Sterująca",
        "options": [
          "Sterująca",
          "Wstępna",
          "Końcowa",
          "Wyłącznie strategiczna"
        ],
        "explanation": "Korekta następuje w czasie procesu."
      },
      {
        "id": "controltypes-2",
        "prompt": "Zatwierdzenie wyniku etapu przed przekazaniem go dalej to kontrola:",
        "answer": "Akceptująca",
        "options": [
          "Akceptująca",
          "Wstępna",
          "Wyłącznie zewnętrzna",
          "Strategiczna"
        ],
        "explanation": "Akceptacja jest punktem dopuszczenia rezultatu."
      },
      {
        "id": "controltypes-case1",
        "prompt": "Sprawdzenie jakości surowca przed rozpoczęciem produkcji jest przede wszystkim kontrolą:",
        "answer": "Wstępną",
        "options": [
          "Wstępną",
          "Końcową",
          "Sterującą zawsze",
          "Strategiczną zawsze"
        ],
        "explanation": "Kontrola następuje przed procesem.",
        "difficulty": "medium"
      },
      {
        "id": "controltypes-case2",
        "prompt": "Czujnik wykrywa odchylenie w trakcie procesu i uruchamia korektę. Rodzaj?",
        "answer": "Sterująca",
        "options": [
          "Sterująca",
          "Wyłącznie końcowa",
          "Wstępna",
          "Akceptująca z definicji"
        ],
        "explanation": "Bieżąca korekta jest kontrolą sterującą.",
        "difficulty": "hard"
      }
    ],
    "sections": [
      [
        "Podstawy",
        "Wstępna sprawdza zasoby i plany przed pracą; sterująca koryguje odchylenia podczas pracy; akceptująca decyduje o dopuszczeniu wyniku etapu; końcowa ocenia wynik po zakończeniu. Wewnętrzna jest prowadzona w organizacji, zewnętrzna przez podmiot spoza niej. Według przedmiotu: operacji, organizacyjna (system kontroli) i strategiczna (cele strategiczne)."
      ],
      [
        "Różne kryteria klasyfikacji",
        "Moment: wstępna, sterująca, akceptująca, końcowa. Podmiot: wewnętrzna i zewnętrzna. Przedmiot: operacji, organizacyjna, strategiczna. Jedno działanie można opisać według kilku kryteriów naraz, np. wewnętrzna kontrola sterująca operacji produkcyjnej."
      ]
    ],
    "flashcards": [
      {
        "id": "controltypes-f1",
        "prompt": "Kontrola akceptująca",
        "answer": "Dopuszczenie wyniku etapu do dalszej pracy.",
        "explanation": ""
      },
      {
        "id": "controltypes-f2",
        "prompt": "Kontrola sterująca",
        "answer": "Bieżące porównywanie i korygowanie przebiegu.",
        "explanation": ""
      }
    ],
    "open": [
      "Rozróżnij kontrolę według momentu i przedmiotu.",
      "Moment opisuje kiedy; przedmiot opisuje co jest kontrolowane."
    ],
    "legacyRecall": true
  },
  {
    "id": "controlsystem",
    "group": "W6",
    "groupTitle": "Kontrolowanie",
    "title": "Projektowanie i efektywność kontroli",
    "body": "Kontrola biurokratyczna opiera się na regułach i hierarchii, angażująca pracowników — na uczestnictwie, normach i samokontroli. Kontrola strategiczna bada skuteczność strategii. System powinien być dokładny, aktualny, zrozumiały, elastyczny i ekonomiczny; koszt kontroli trzeba zestawiać z korzyściami. Kontrola nie powinna naruszać godności pracowników. Kontrola biurokratyczna opiera się głównie na formalnych regułach i hierarchii. Angażująca wykorzystuje uczestnictwo, normy grupowe i samokontrolę. System musi być proporcjonalny: koszt pomiaru i reakcji powinien być uzasadniony wartością informacji oraz ograniczeniem strat. Ścisłość danych, aktualność, obiektywizm i zrozumiałość, koncentracja na punktach o wysokim ryzyku szkody, realizm ekonomiczny i organizacyjny, koordynacja z tokiem pracy, elastyczność, normatywność i operatywność (wskazywanie korekt), akceptacja pracowników. Warunki efektywnej kontroli: autonomia decyzyjna organu kontrolnego, działania po kontroli, proporcjonalna struktura kontrolna i odpowiedzialność kierownictwa w małych organizacjach. Biurokratyczna / angażująca: cel — podporządkowanie / zaangażowanie; formalizacja — ścisłe reguły i hierarchia / normy grupowe i samokontrola; wynik — minimum normy / dążenie do przekroczenia minimum; struktura — smukła i odgórna / płaska i rozproszona; nagrody — indywidualne / grupowe; uczestnictwo — ograniczone formalne / szerokie nieformalne. W praktyce modele współistnieją. Zarządzanie kontrolą oznacza ustanowienie systemu, porównanie jego rzeczywistego działania z założeniami i doskonalenie bez naruszania strategii kontroli. Uzupełnienie praktyczne do zagadnienia etyki: kontroluj tylko to, co służy uzasadnionemu celowi; jasno informuj o miernikach, ogranicz zbieranie danych do potrzebnej informacji, stosuj jednolite kryteria i umożliwiaj wyjaśnienie odchylenia. Unikaj publicznego zawstydzania i automatycznej kary bez sprawdzenia przyczyny. Kontrola etyczna ocenia również sposób działania, nie tylko rezultat. To autorskie zastosowanie zasad godności, sprawiedliwości i proporcjonalności z materiałów.",
    "example": "Wadliwość spada z 2,0% do 1,5%, czyli o 0,5 punktu procentowego (25% względnie). Oszczędności trzeba porównać z kosztami kontroli. Przykład autorski inspirowany ćw. Eksperci ds. kontroli.",
    "trap": "Punkty procentowe i procentowa zmiana względna nie są tym samym.",
    "source": "W6, s. 6–11; ćw. 6",
    "questions": [
      {
        "id": "controlsystem-1",
        "prompt": "Wadliwość spada z 2,0% do 1,5%. O ile punktów procentowych?",
        "answer": "0,5 p.p.",
        "options": [
          "0,5 p.p.",
          "25 p.p.",
          "1,5 p.p.",
          "0,25 p.p."
        ],
        "explanation": "2,0 − 1,5 = 0,5 p.p.; względnie to 25%."
      },
      {
        "id": "controlsystem-2",
        "prompt": "Kontrola angażująca pracowników akcentuje:",
        "answer": "Samokontrolę i udział pracowników",
        "options": [
          "Samokontrolę i udział pracowników",
          "Wyłącznie formalny nadzór",
          "Brak jakichkolwiek norm",
          "Wyłącznie kontrolę zewnętrzną"
        ],
        "explanation": "Uczestnictwo i odpowiedzialność są jej podstawą."
      },
      {
        "id": "controlsystem-case1",
        "prompt": "Pomiar kosztuje 1000 zł, przewidywane uniknięte straty 300 zł, brak innych korzyści. Wniosek?",
        "answer": "W tym modelu kontrola nie jest ekonomicznie uzasadniona",
        "options": [
          "W tym modelu kontrola nie jest ekonomicznie uzasadniona",
          "Kontrola zawsze się opłaca",
          "Korzyść netto 1300 zł",
          "Korzyść netto 700 zł"
        ],
        "explanation": "300−1000=−700 zł.",
        "difficulty": "medium"
      },
      {
        "id": "controlsystem-case2",
        "prompt": "Raport kontroli trafia miesiąc po decyzji, której dotyczył. Główna wada?",
        "answer": "Brak aktualności informacji",
        "options": [
          "Brak aktualności informacji",
          "Brak formalizacji zawsze",
          "Zbyt szeroka rozpiętość",
          "Brak motywatorów"
        ],
        "explanation": "Informacja musi być dostępna w czasie umożliwiającym reakcję.",
        "difficulty": "hard"
      }
    ],
    "sections": [
      [
        "Podstawy",
        "Kontrola biurokratyczna opiera się na regułach i hierarchii, angażująca pracowników — na uczestnictwie, normach i samokontroli. Kontrola strategiczna bada skuteczność strategii. System powinien być dokładny, aktualny, zrozumiały, elastyczny i ekonomiczny; koszt kontroli trzeba zestawiać z korzyściami. Kontrola nie powinna naruszać godności pracowników."
      ],
      [
        "Kontrola i koszt jej stosowania",
        "Kontrola biurokratyczna opiera się głównie na formalnych regułach i hierarchii. Angażująca wykorzystuje uczestnictwo, normy grupowe i samokontrolę. System musi być proporcjonalny: koszt pomiaru i reakcji powinien być uzasadniony wartością informacji oraz ograniczeniem strat."
      ],
      [
        "Dziesięć cech skutecznego systemu",
        "Ścisłość danych, aktualność, obiektywizm i zrozumiałość, koncentracja na punktach o wysokim ryzyku szkody, realizm ekonomiczny i organizacyjny, koordynacja z tokiem pracy, elastyczność, normatywność i operatywność (wskazywanie korekt), akceptacja pracowników. Warunki efektywnej kontroli: autonomia decyzyjna organu kontrolnego, działania po kontroli, proporcjonalna struktura kontrolna i odpowiedzialność kierownictwa w małych organizacjach."
      ],
      [
        "Sześć wymiarów kontroli organizacyjnej",
        "Biurokratyczna / angażująca: cel — podporządkowanie / zaangażowanie; formalizacja — ścisłe reguły i hierarchia / normy grupowe i samokontrola; wynik — minimum normy / dążenie do przekroczenia minimum; struktura — smukła i odgórna / płaska i rozproszona; nagrody — indywidualne / grupowe; uczestnictwo — ograniczone formalne / szerokie nieformalne. W praktyce modele współistnieją. Zarządzanie kontrolą oznacza ustanowienie systemu, porównanie jego rzeczywistego działania z założeniami i doskonalenie bez naruszania strategii kontroli."
      ],
      [
        "Etyka kontroli — zastosowanie zasad sprawiedliwości",
        "Uzupełnienie praktyczne do zagadnienia etyki: kontroluj tylko to, co służy uzasadnionemu celowi; jasno informuj o miernikach, ogranicz zbieranie danych do potrzebnej informacji, stosuj jednolite kryteria i umożliwiaj wyjaśnienie odchylenia. Unikaj publicznego zawstydzania i automatycznej kary bez sprawdzenia przyczyny. Kontrola etyczna ocenia również sposób działania, nie tylko rezultat. To autorskie zastosowanie zasad godności, sprawiedliwości i proporcjonalności z materiałów."
      ]
    ],
    "flashcards": [
      {
        "id": "controlsystem-f1",
        "prompt": "Kontrola angażująca",
        "answer": "Uczestnictwo pracowników i samokontrola.",
        "explanation": ""
      },
      {
        "id": "controlsystem-f2",
        "prompt": "Koszt kontroli",
        "answer": "Nakłady na pomiar, ocenę i reakcję.",
        "explanation": ""
      },
      {
        "id": "controlsystem-f3",
        "prompt": "Normatywność i operatywność kontroli",
        "answer": "System po wykryciu odchylenia wskazuje potrzebne działania korygujące.",
        "explanation": ""
      },
      {
        "id": "controlsystem-ethics-f1",
        "prompt": "Etyka kontroli",
        "answer": "Sprawiedliwość, godność, jawność kryteriów i proporcjonalność.",
        "explanation": ""
      }
    ],
    "open": [
      "Jak ocenić ekonomiczność kontroli jakości?",
      "Porównać uniknięte straty i inne korzyści z kosztami kontroli i działań korygujących."
    ],
    "legacyRecall": true
  },
  {
    "id": "efficiency",
    "group": "W6",
    "groupTitle": "Kontrolowanie",
    "title": "Skuteczność, sprawność, efektywność i produktywność",
    "body": "Skuteczność dotyczy osiągnięcia celu. Sprawność w ujęciu menedżerskim akcentuje racjonalne wykorzystanie zasobów. Efektywność łączy oba aspekty; w innych ujęciach efektywność ekonomiczna bywa definiowana jako relacja efektów do nakładów. W szerszych ujęciach prakseologicznych sprawność może obejmować skuteczność. Produkcja / nakład, np. poprawne sztuki / roboczogodziny. Trzeba podać jednostki i konsekwentnie definiować wynik. Wzrost produkcji ogółem nie musi oznaczać wzrostu produktywności. Odchylenie bezwzględne = wynik − plan. Stopień realizacji = wynik / plan × 100% przy dodatnim planie. Względna zmiana = (nowa − stara)/stara × 100% przy niezerowej bazie. W ujęciu dydaktycznym tego modułu efektywność łączy skuteczność i sprawność: osiąganie celów przy racjonalnym wykorzystaniu zasobów. Rentowność mierzy zysk względem podstawy, np. przychodów (ROS = zysk / przychody × 100% przy dodatnich przychodach) albo kapitału. Produktywność to ilościowy wynik na jednostkę nakładu. Ocena powinna odnosić się do norm, jakości i odpowiednio dobranych mierników.",
    "sections": [
      [
        "Rozróżnienie",
        "Skuteczność dotyczy osiągnięcia celu. Sprawność w ujęciu menedżerskim akcentuje racjonalne wykorzystanie zasobów. Efektywność łączy oba aspekty; w innych ujęciach efektywność ekonomiczna bywa definiowana jako relacja efektów do nakładów. W szerszych ujęciach prakseologicznych sprawność może obejmować skuteczność."
      ],
      [
        "Produktywność",
        "Produkcja / nakład, np. poprawne sztuki / roboczogodziny. Trzeba podać jednostki i konsekwentnie definiować wynik. Wzrost produkcji ogółem nie musi oznaczać wzrostu produktywności."
      ],
      [
        "Odchylenia",
        "Odchylenie bezwzględne = wynik − plan. Stopień realizacji = wynik / plan × 100% przy dodatnim planie. Względna zmiana = (nowa − stara)/stara × 100% przy niezerowej bazie."
      ],
      [
        "Efektywność i rentowność",
        "W ujęciu dydaktycznym tego modułu efektywność łączy skuteczność i sprawność: osiąganie celów przy racjonalnym wykorzystaniu zasobów. Rentowność mierzy zysk względem podstawy, np. przychodów (ROS = zysk / przychody × 100% przy dodatnich przychodach) albo kapitału. Produktywność to ilościowy wynik na jednostkę nakładu. Ocena powinna odnosić się do norm, jakości i odpowiednio dobranych mierników."
      ]
    ],
    "example": "120 poprawnych zamówień w 6 h = 20/h. Wcześniej 100 w 4 h = 25/h. Produkcja wzrosła, produktywność spadła o 20%.",
    "trap": "Punkt procentowy nie jest tym samym co procent względny.",
    "source": "Rozwinięcie modułu W6",
    "flashcards": [
      {
        "id": "efficiency-f1",
        "prompt": "Produktywność",
        "answer": "Efekt ilościowy / nakład.",
        "explanation": ""
      },
      {
        "id": "efficiency-f2",
        "prompt": "Skuteczność",
        "answer": "Osiągnięcie zamierzonego celu.",
        "explanation": ""
      },
      {
        "id": "efficiency-f3",
        "prompt": "Odchylenie",
        "answer": "Wynik rzeczywisty minus plan.",
        "explanation": ""
      },
      {
        "id": "efficiency-f4",
        "prompt": "Rentowność sprzedaży (ROS)",
        "answer": "Zysk / przychody × 100%, przy dodatnich przychodach.",
        "explanation": ""
      }
    ],
    "open": [
      "Porównaj skuteczność, sprawność i produktywność.",
      "Cel, zasoby, relacja wyniku do nakładu; przykład poprawy jednego miernika bez poprawy drugiego."
    ],
    "questions": [
      {
        "id": "efficiency-1",
        "prompt": "120 poprawnych zamówień w 6 h to:",
        "answer": "20 zamówień/h",
        "options": [
          "20 zamówień/h",
          "25 zamówień/h",
          "720 zamówień/h",
          "6 zamówień/h"
        ],
        "explanation": "120 / 6 = 20."
      },
      {
        "id": "efficiency-2",
        "prompt": "Zysk 20 tys. zł, przychody 200 tys. zł. Rentowność sprzedaży wynosi:",
        "answer": "10%",
        "options": [
          "10%",
          "20%",
          "0,1%",
          "100%"
        ],
        "explanation": "20/200 × 100% = 10%."
      },
      {
        "id": "efficiency-case1",
        "prompt": "Produkcja z 80 w 4 h wzrosła do 100 w 5 h. Produktywność?",
        "answer": "Bez zmian, 20 szt./h",
        "options": [
          "Bez zmian, 20 szt./h",
          "Wzrosła o 25%",
          "Spadła o 20%",
          "Wzrosła do 25 szt./h"
        ],
        "explanation": "80/4=100/5=20.",
        "difficulty": "medium"
      },
      {
        "id": "efficiency-case2",
        "prompt": "Wadliwość spada z 5% do 4%. Zmiana w p.p. i względna?",
        "answer": "−1 p.p. i −20%",
        "options": [
          "−1 p.p. i −20%",
          "−1% i −1 p.p. względnie",
          "−20 p.p. i −1%",
          "−4 p.p. i −80%"
        ],
        "explanation": "4−5=−1 p.p.; −1/5=−20%.",
        "difficulty": "hard"
      }
    ],
    "legacyRecall": false
  },
  {
    "id": "strategic-control",
    "group": "W6",
    "groupTitle": "Kontrolowanie",
    "title": "Kontrola strategiczna i obszary kontroli",
    "body": "Ocenia, czy strategia prowadzi do celu i czy założenia pozostają aktualne. Wymaga obserwacji otoczenia, wyników oraz reakcji na zmiany. Kontrola marketingu obejmuje sprzedaż, produkty, klientów, obszary rynku i koszty. Kontrola finansowa ocenia koszty, równowagę, inwestycje, potrzeby krótkiego i długiego okresu oraz odchylenia od planów. Powinien być powiązany z planem, aktualny, dokładny, zrozumiały, elastyczny i ekonomiczny. Nieprawidłowość trzeba diagnozować, a nie automatycznie karać wykonawcę. Kontrola działa na poziomie całej organizacji, strategicznych jednostek biznesu i funkcji. Koncentruje się na głównych problemach i zdolności rozwojowej, stanowi system wczesnego ostrzegania. Analiza strategiczna jest narzędziem badawczym, controlling strategiczny rozwiniętą formą wspierania zarządzania. Pomiar ilościowy i jakościowy porównuje się z celami i standardami; działania mogą dotyczyć sposobu działania, celów, procesu strategii lub kontroli. Marketing: obszary handlu, penetracja rynku, sprzedaż produktów, wyniki zbytu i akwizycji, klienci i koszty. Wnioski powiązane z produkcją i finansami mogą prowadzić do ograniczenia produkcji. Całościowa kontrola finansowa: podział zysków między rozwój i dywidendy, koszty a możliwości płatnicze klientów, równowaga krótkiego i długiego okresu, koszty kontroli wewnętrznej wobec wymagań otoczenia. Kontrola strategiczna działa stale i równolegle z formułowaniem oraz realizacją strategii.",
    "sections": [
      [
        "Strategiczna",
        "Ocenia, czy strategia prowadzi do celu i czy założenia pozostają aktualne. Wymaga obserwacji otoczenia, wyników oraz reakcji na zmiany."
      ],
      [
        "Marketing i finanse",
        "Kontrola marketingu obejmuje sprzedaż, produkty, klientów, obszary rynku i koszty. Kontrola finansowa ocenia koszty, równowagę, inwestycje, potrzeby krótkiego i długiego okresu oraz odchylenia od planów."
      ],
      [
        "Dobry system",
        "Powinien być powiązany z planem, aktualny, dokładny, zrozumiały, elastyczny i ekonomiczny. Nieprawidłowość trzeba diagnozować, a nie automatycznie karać wykonawcę."
      ],
      [
        "Poziomy i proces kontroli strategicznej",
        "Kontrola działa na poziomie całej organizacji, strategicznych jednostek biznesu i funkcji. Koncentruje się na głównych problemach i zdolności rozwojowej, stanowi system wczesnego ostrzegania. Analiza strategiczna jest narzędziem badawczym, controlling strategiczny rozwiniętą formą wspierania zarządzania. Pomiar ilościowy i jakościowy porównuje się z celami i standardami; działania mogą dotyczyć sposobu działania, celów, procesu strategii lub kontroli."
      ],
      [
        "Marketing i całościowa kontrola finansowa",
        "Marketing: obszary handlu, penetracja rynku, sprzedaż produktów, wyniki zbytu i akwizycji, klienci i koszty. Wnioski powiązane z produkcją i finansami mogą prowadzić do ograniczenia produkcji. Całościowa kontrola finansowa: podział zysków między rozwój i dywidendy, koszty a możliwości płatnicze klientów, równowaga krótkiego i długiego okresu, koszty kontroli wewnętrznej wobec wymagań otoczenia. Kontrola strategiczna działa stale i równolegle z formułowaniem oraz realizacją strategii."
      ]
    ],
    "example": "Sprzedaż osiąga cel, lecz rynek się kurczy i koszty rosną. Kontrola strategiczna powinna ocenić zasadność dalszego kierunku.",
    "trap": "Strategiczna opisuje przedmiot kontroli, końcowa jej moment.",
    "source": "Rozwinięcie modułu W6",
    "flashcards": [
      {
        "id": "strategic-control-f1",
        "prompt": "Kontrola strategiczna",
        "answer": "Ocena realizacji i aktualności strategii.",
        "explanation": ""
      },
      {
        "id": "strategic-control-f2",
        "prompt": "Kontrola finansowa",
        "answer": "Ocena kosztów, planów i równowagi finansowej.",
        "explanation": ""
      },
      {
        "id": "strategic-control-f3",
        "prompt": "Ekonomiczność kontroli",
        "answer": "Korzyści powinny uzasadniać nakłady.",
        "explanation": ""
      },
      {
        "id": "strategic-control-f4",
        "prompt": "Analiza strategiczna",
        "answer": "Narzędzie oceny otoczenia, zasobów i strategii w kontroli strategicznej.",
        "explanation": ""
      }
    ],
    "open": [
      "Omów kontrolę strategiczną, marketingową i finansową.",
      "Strategia i otoczenie; sprzedaż, klienci, koszty; równowaga finansowa i horyzonty decyzji."
    ],
    "questions": [
      {
        "id": "strategic-control-1",
        "prompt": "Która kontrola ocenia aktualność założeń strategii?",
        "answer": "Strategiczna",
        "options": [
          "Strategiczna",
          "Wyłącznie końcowa",
          "Wyłącznie akceptująca",
          "Wyłącznie wstępna"
        ],
        "explanation": "Przedmiotem jest strategia i jej cele."
      },
      {
        "id": "strategic-control-2",
        "prompt": "Które narzędzie jest podstawowym instrumentem badawczym kontroli strategicznej w tym ujęciu?",
        "answer": "Analiza strategiczna",
        "options": [
          "Analiza strategiczna",
          "Wyłącznie ewidencja czasu",
          "Wyłącznie lista obecności",
          "Wyłącznie pomiar liczby sztuk"
        ],
        "explanation": "Analiza strategiczna pozwala ocenić zasadność strategii."
      },
      {
        "id": "strategic-control-case1",
        "prompt": "Firma realizuje plan, ale zmieniają się potrzeby klientów. Jakiej kontroli szczególnie potrzeba?",
        "answer": "Strategicznej",
        "options": [
          "Strategicznej",
          "Wyłącznie końcowej jakości",
          "Wyłącznie czasu pracy",
          "Wyłącznie ewidencji materiału"
        ],
        "explanation": "Strategiczna ocenia aktualność założeń.",
        "difficulty": "medium"
      },
      {
        "id": "strategic-control-case2",
        "prompt": "Kontrola wykazuje, że cele strategiczne oparto na nieaktualnych danych. Co dalej?",
        "answer": "Zweryfikować założenia i ewentualnie strategię",
        "options": [
          "Zweryfikować założenia i ewentualnie strategię",
          "Zawsze utrzymywać pierwotny cel",
          "Ukryć dane",
          "Skupić się tylko na karach"
        ],
        "explanation": "Kontrola strategiczna umożliwia korektę kierunku.",
        "difficulty": "hard"
      }
    ],
    "legacyRecall": false
  },
  {
    "id": "control-scoring",
    "group": "W6",
    "groupTitle": "Kontrolowanie",
    "title": "Eksperci kontroli: wydajność, wady i premia budżetowa",
    "source": "Rozwinięcie modułu W6 · autorskie przykłady",
    "sections": [
      [
        "Obliczenia w 8 godzin",
        "C = maksimum końcowych czasów stanowisk. N = floor(28800/C). W modelu gry wady stanowisk są rozłączne, więc p jest sumą ich wartości procentowych. S = floor(N × (1 − p/100)). Instrukcja zawiera też skrócony zapis bez pierwszego zaokrąglenia; tutaj stosujemy wyraźnie opisaną kolejność i przykład."
      ],
      [
        "Karty i ograniczenia",
        "Każda karta może być kupiona raz w danej fabryce. Sumujemy zmiany na stanowisku, czas nie może spaść poniżej 1 s, wadliwość poniżej zera. Budżet każdej fabryki jest odrębny. Spadek o 0,5 p.p. z 1,4% daje 0,9%."
      ],
      [
        "Punktacja",
        "4 pkt za podstawowy cel S, kolejne 4 za premium; analogicznie dla wadliwości. Jeśli oba cele podstawowe są spełnione, premia za niewydanie ≥10% wynosi 2, a ≥20% wynosi 4 (nie sumujemy). Maksymalnie 20 pkt."
      ]
    ],
    "body": "C = maksimum końcowych czasów stanowisk. N = floor(28800/C). W modelu gry wady stanowisk są rozłączne, więc p jest sumą ich wartości procentowych. S = floor(N × (1 − p/100)). Instrukcja zawiera też skrócony zapis bez pierwszego zaokrąglenia; tutaj stosujemy wyraźnie opisaną kolejność i przykład. Każda karta może być kupiona raz w danej fabryce. Sumujemy zmiany na stanowisku, czas nie może spaść poniżej 1 s, wadliwość poniżej zera. Budżet każdej fabryki jest odrębny. Spadek o 0,5 p.p. z 1,4% daje 0,9%. 4 pkt za podstawowy cel S, kolejne 4 za premium; analogicznie dla wadliwości. Jeśli oba cele podstawowe są spełnione, premia za niewydanie ≥10% wynosi 2, a ≥20% wynosi 4 (nie sumujemy). Maksymalnie 20 pkt.",
    "example": "Przy C=25 s, p=2%: N=1152, S=floor(1128,96)=1128. Jeżeli oba cele spełnione i zostało 20% budżetu, premia wynosi 4.",
    "trap": "Nie zaokrąglaj sprawnych sztuk do najbliższej liczby; stosuj zaokrąglenie w dół.",
    "flashcards": [
      {
        "id": "control-scoring-f1",
        "prompt": "Czas zmiany",
        "answer": "8 h = 28 800 sekund.",
        "explanation": ""
      },
      {
        "id": "control-scoring-f2",
        "prompt": "N",
        "answer": "floor(28800/C), wszystkie sztuki.",
        "explanation": ""
      },
      {
        "id": "control-scoring-f3",
        "prompt": "S",
        "answer": "floor(N × (1 − p/100)), sprawne sztuki.",
        "explanation": ""
      },
      {
        "id": "control-scoring-f4",
        "prompt": "Premia budżetowa",
        "answer": "2 za ≥10% lub 4 za ≥20%, pod warunkiem obu podstawowych celów.",
        "explanation": ""
      }
    ],
    "questions": [
      {
        "id": "control-scoring-1",
        "prompt": "C=25 s, p=2%. Liczba sprawnych sztuk?",
        "answer": "1128",
        "options": [
          "1128",
          "1129",
          "1152",
          "576"
        ],
        "explanation": "floor(1152×0,98)=1128.",
        "difficulty": "hard"
      },
      {
        "id": "control-scoring-2",
        "prompt": "Zostało 25% budżetu, ale nie spełniono normy wadliwości. Premia budżetowa?",
        "answer": "0",
        "options": [
          "0",
          "2",
          "4",
          "6"
        ],
        "explanation": "Oba cele podstawowe są konieczne.",
        "difficulty": "medium"
      }
    ],
    "open": [
      "Wyprowadź S dla C=32 s i p=3%.",
      "N=900, S=floor(900×0,97)=873."
    ],
    "extraOpen": [
      [
        "Jak porównać kombinacje kart?",
        "Zastosuj efekty i ograniczenia, oblicz C,N,p,S, podstawowe i dodatkowe punkty oraz warunek premii."
      ]
    ],
    "legacyRecall": false
  },
  {
    "id": "culture",
    "group": "W7",
    "groupTitle": "Kultura organizacyjna i zmiana",
    "title": "Pojęcie kultury i model Scheina",
    "body": "Kultura obejmuje wspólne wzorce myślenia i działania. Trzy ujęcia: zmienna niezależna (wpływ zewnętrzny), zależna (element organizacji), podstawowa metafora (organizacja jest kulturą). Schein: wyuczone wzorce rozwiązujące problemy integracji i adaptacji; poziomy — artefakty (widoczne), podzielane wartości i normy (częściowo widoczne), podstawowe założenia (głębokie, często nieświadome). Artefakty są obserwowalne, lecz bywają trudne do interpretacji. Wartości i normy opisują uznawane zasady, a podstawowe założenia to głębokie przekonania przyjmowane jako oczywiste. Rozbieżność między deklaracjami a zachowaniem może wskazywać na inne założenia niż oficjalne hasła. Badania Mayo, Jaques’a i Blau zwracały uwagę na społeczne aspekty organizacji; Pettigrew rozwijał badanie kultur, Peters i Waterman związek kultury z funkcjonowaniem firmy, Bate metaforę spoiwa, a Schein model poziomów. Smircich wyróżnia ujęcie kultury jako zmiennej niezależnej, zależnej lub podstawowej metafory organizacji. Kultura może istnieć na poziomie narodowym, regionalnym, przedsiębiorstwa, zawodu, działu i grupy. W tabeli książkowej wyróżniono perspektywę neopozytywistyczno-funkcjonalistyczno-systemową (spójność, holizm, pomiar ilościowy), interpretatywno-symboliczną (znaczenia, różnorodność, metody jakościowe), krytyczną (dominacja i ukryta władza) oraz postmodernizm (względność i subiektywizm interpretacji). Tekst zapowiada pięć paradygmatów, ale tabela ma cztery kolumny; nie dopisujemy piątego bez podstawy.",
    "example": "Widoczny rytuał cotygodniowego spotkania to artefakt. Deklarowana współpraca jest wartością, a przekonanie, że błędy są niedopuszczalne, może być głębokim założeniem.",
    "trap": "Widoczny artefakt nie wystarcza do ustalenia jego znaczenia.",
    "source": "W7, s. 2–4; książka, rozdz. 3",
    "questions": [
      {
        "id": "culture-1",
        "prompt": "Najgłębszy poziom kultury Scheina to:",
        "answer": "Podstawowe założenia",
        "options": [
          "Podstawowe założenia",
          "Artefakty",
          "Schemat organizacyjny",
          "Nagrody pieniężne"
        ],
        "explanation": "Założenia są często nieuświadomione i traktowane jako oczywiste."
      },
      {
        "id": "culture-2",
        "prompt": "Przykład artefaktu to:",
        "answer": "Widoczny rytuał spotkań zespołu",
        "options": [
          "Widoczny rytuał spotkań zespołu",
          "Nieuświadomione przekonanie",
          "Ukryte założenie o naturze człowieka",
          "Poziom aspiracji"
        ],
        "explanation": "Rytuały należą do obserwowalnych przejawów kultury."
      },
      {
        "id": "culture-audit-perspective",
        "prompt": "Badacz obserwuje rytuały i interpretuje znaczenia nadawane im przez pracowników. Które podejście najlepiej opisuje tę metodę?",
        "answer": "Interpretatywno-symboliczne",
        "options": [
          "Interpretatywno-symboliczne",
          "Funkcjonalistyczne oparte wyłącznie na pomiarze",
          "Krytyczne skoncentrowane na dominacji",
          "Analiza kosztów i korzyści"
        ],
        "explanation": "Podejście interpretatywne bada znaczenia tworzone przez uczestników.",
        "difficulty": "medium"
      },
      {
        "id": "culture-audit-variable",
        "prompt": "Porównanie wpływu odmiennych kultur społecznych na praktyki przedsiębiorstw odpowiada ujęciu kultury jako:",
        "answer": "Zmiennej niezależnej",
        "options": [
          "Zmiennej niezależnej",
          "Zmiennej zależnej",
          "Metafory rdzennej",
          "Artefaktu fizycznego"
        ],
        "explanation": "W tym ujęciu kultura otoczenia jest czynnikiem objaśniającym różnice między organizacjami.",
        "difficulty": "hard"
      }
    ],
    "sections": [
      [
        "Podstawy",
        "Kultura obejmuje wspólne wzorce myślenia i działania. Trzy ujęcia: zmienna niezależna (wpływ zewnętrzny), zależna (element organizacji), podstawowa metafora (organizacja jest kulturą). Schein: wyuczone wzorce rozwiązujące problemy integracji i adaptacji; poziomy — artefakty (widoczne), podzielane wartości i normy (częściowo widoczne), podstawowe założenia (głębokie, często nieświadome)."
      ],
      [
        "Trzy poziomy nie są trzema osobnymi kulturami",
        "Artefakty są obserwowalne, lecz bywają trudne do interpretacji. Wartości i normy opisują uznawane zasady, a podstawowe założenia to głębokie przekonania przyjmowane jako oczywiste. Rozbieżność między deklaracjami a zachowaniem może wskazywać na inne założenia niż oficjalne hasła."
      ],
      [
        "Historia i trzy ujęcia",
        "Badania Mayo, Jaques’a i Blau zwracały uwagę na społeczne aspekty organizacji; Pettigrew rozwijał badanie kultur, Peters i Waterman związek kultury z funkcjonowaniem firmy, Bate metaforę spoiwa, a Schein model poziomów. Smircich wyróżnia ujęcie kultury jako zmiennej niezależnej, zależnej lub podstawowej metafory organizacji. Kultura może istnieć na poziomie narodowym, regionalnym, przedsiębiorstwa, zawodu, działu i grupy."
      ],
      [
        "Cztery perspektywy w tabeli Sułkowskiego",
        "W tabeli książkowej wyróżniono perspektywę neopozytywistyczno-funkcjonalistyczno-systemową (spójność, holizm, pomiar ilościowy), interpretatywno-symboliczną (znaczenia, różnorodność, metody jakościowe), krytyczną (dominacja i ukryta władza) oraz postmodernizm (względność i subiektywizm interpretacji). Tekst zapowiada pięć paradygmatów, ale tabela ma cztery kolumny; nie dopisujemy piątego bez podstawy."
      ],
      [
        "Rozwój badań a trzy sposoby rozumienia kultury",
        "Nurt human relations zwrócił uwagę na nieformalne grupy, normy i komunikację; badania Hawthorne stały się ważnym punktem historycznym, choć ich interpretacje są przedmiotem sporów. W podejściu kultury jako zmiennej niezależnej porównuje się wpływ otoczenia społecznego na organizacje. Zmienna zależna oznacza badanie kultury rozwijanej w samej organizacji. Perspektywa metafory traktuje organizację jako system tworzonych przez ludzi znaczeń, a nie tylko obiekt posiadający kulturę."
      ]
    ],
    "flashcards": [
      {
        "id": "culture-f1",
        "prompt": "Artefakty",
        "answer": "Widoczne struktury, zachowania i symbole.",
        "explanation": ""
      },
      {
        "id": "culture-f2",
        "prompt": "Podstawowe założenia",
        "answer": "Głębokie, często nieuświadomione przekonania.",
        "explanation": ""
      },
      {
        "id": "culture-f3",
        "prompt": "Kultura jako podstawowa metafora",
        "answer": "Organizacja sama jest wspólnym światem znaczeń.",
        "explanation": ""
      }
    ],
    "open": [
      "Zastosuj model Scheina do reakcji na błąd.",
      "Widoczna reakcja lidera, deklarowana wartość uczenia się, głębokie przekonanie o dopuszczalności błędu."
    ],
    "legacyRecall": true,
    "extraOpen": [
      [
        "Porównaj trzy ujęcia kultury: zmienna niezależna, zależna i metafora.",
        "Niezależna: otoczenie kulturowe pomaga wyjaśnić zachowania organizacji. Zależna: badamy kulturę kształtowaną wewnątrz. Metafora: organizacja jest systemem znaczeń współtworzonych przez ludzi."
      ]
    ]
  },
  {
    "id": "hofstede",
    "group": "W7",
    "groupTitle": "Kultura organizacyjna i zmiana",
    "title": "Hofstede i funkcje kultury",
    "body": "Poziomy programowania: natura ludzka (uniwersalna, dziedziczona), kultura (grupowa, nabyta), osobowość (indywidualna, dziedziczona i nabyta). Wymiary kultury: dystans władzy, indywidualizm–kolektywizm, męskość–kobiecość, unikanie niepewności, orientacja długoterminowa, pobłażliwość–powściągliwość. Funkcje kultury: integracyjna, adaptacyjna, tożsamościowa, poznawcza, motywacyjna, regulacyjna. W ujęciu omawianym w książce orientacja krótkoterminowa podkreśla bieżące zobowiązania społeczne, zachowanie twarzy i stabilizację. Długoterminowa sprzyja wytrwałości, oszczędności i inwestowaniu z myślą o przyszłych korzyściach. Przykład: decyzja o szkoleniu mimo chwilowego spadku wydajności może ilustrować długoterminową orientację. To tendencje modelowe, nie reguły dla każdej osoby.",
    "example": "Wysoki dystans władzy oznacza większą akceptację nierówności władzy w badanej kulturze.",
    "trap": "Wymiary kultury narodowej nie służą do automatycznego oceniania konkretnej osoby.",
    "source": "W7, s. 3–5; książka, rozdz. 3",
    "questions": [
      {
        "id": "hofstede-1",
        "prompt": "Dystans władzy oznacza:",
        "answer": "Stopień akceptacji nierównego podziału władzy",
        "options": [
          "Stopień akceptacji nierównego podziału władzy",
          "Liczbę biur kierownictwa",
          "Odległość między krajami",
          "Poziom wynagrodzenia"
        ],
        "explanation": "Jest to wymiar kulturowy dotyczący akceptacji nierówności."
      },
      {
        "id": "hofstede-2",
        "prompt": "Spajanie członków wokół wspólnych wartości to funkcja:",
        "answer": "Integracyjna",
        "options": [
          "Integracyjna",
          "Adaptacyjna",
          "Profilaktyczna",
          "Kontrolna wstępna"
        ],
        "explanation": "Integracja dotyczy budowania wspólnoty wewnętrznej."
      },
      {
        "id": "hofstede-audit-time",
        "prompt": "Które zachowanie najlepiej ilustruje orientację długoterminową Hofstedego?",
        "answer": "Inwestowanie w kompetencje mimo odroczonych korzyści",
        "options": [
          "Inwestowanie w kompetencje mimo odroczonych korzyści",
          "Nacisk na zachowanie twarzy w bieżącym sporze",
          "Preferowanie natychmiastowych nagród",
          "Ochrona statusu niezależnie od przyszłego wyniku"
        ],
        "explanation": "Wytrwałość i odroczone rezultaty są cechami orientacji długoterminowej.",
        "difficulty": "medium"
      }
    ],
    "sections": [
      [
        "Podstawy",
        "Poziomy programowania: natura ludzka (uniwersalna, dziedziczona), kultura (grupowa, nabyta), osobowość (indywidualna, dziedziczona i nabyta). Wymiary kultury: dystans władzy, indywidualizm–kolektywizm, męskość–kobiecość, unikanie niepewności, orientacja długoterminowa, pobłażliwość–powściągliwość. Funkcje kultury: integracyjna, adaptacyjna, tożsamościowa, poznawcza, motywacyjna, regulacyjna."
      ],
      [
        "Wymiary kultury i ograniczenia",
        "Dystans władzy, indywidualizm–kolektywizm, męskość–kobiecość, unikanie niepewności, orientacja długoterminowa, pobłażliwość–powściągliwość opisują tendencje na poziomie zbiorowości. Nie pozwalają automatycznie przypisać jednostce cechy grupy. Kultura może integrować i ułatwiać adaptację, ale także utrwalać szkodliwe wzorce."
      ],
      [
        "Programowanie umysłu i funkcje kultury",
        "Natura ludzka jest uniwersalna i dziedziczona; kultura jest nabyta i właściwa grupie; osobowość indywidualna łączy elementy dziedziczone i nabyte. Funkcje podstawowe to integracja, adaptacja, tożsamość, poznanie, motywacja i regulacja. W ujęciu Zbiegień-Maciąg: integrująca, poznawczo-informacyjna i adaptacyjna."
      ],
      [
        "Interpretacja pięciu wymiarów omawianych w książce",
        "Duży dystans władzy oznacza większą akceptację nierówności wpływu; mały — większe oczekiwanie konsultacji i ograniczeń władzy. Indywidualizm akcentuje cele jednostki, kolektywizm więzi i zobowiązania grupowe. Męskość–kobiecość opisuje nacisk na rywalizację i osiągnięcia albo współpracę i jakość życia, nie płeć pracownika. Silne unikanie niepewności odpowiada niższej tolerancji niejednoznaczności. Orientacja długoterminowa akcentuje wytrwałość, oszczędność i przyszłe rezultaty. Szósty wymiar, pobłażliwość–powściągliwość, to rozszerzenie modelu."
      ],
      [
        "Orientacja krótko- i długoterminowa",
        "W ujęciu omawianym w książce orientacja krótkoterminowa podkreśla bieżące zobowiązania społeczne, zachowanie twarzy i stabilizację. Długoterminowa sprzyja wytrwałości, oszczędności i inwestowaniu z myślą o przyszłych korzyściach. Przykład: decyzja o szkoleniu mimo chwilowego spadku wydajności może ilustrować długoterminową orientację. To tendencje modelowe, nie reguły dla każdej osoby."
      ]
    ],
    "flashcards": [
      {
        "id": "hofstede-f1",
        "prompt": "Dystans władzy",
        "answer": "Stopień akceptacji nierównego podziału władzy.",
        "explanation": ""
      },
      {
        "id": "hofstede-f2",
        "prompt": "Unikanie niepewności",
        "answer": "Stopień dyskomfortu wobec niejednoznacznych sytuacji.",
        "explanation": ""
      },
      {
        "id": "hofstede-f3",
        "prompt": "Trzy poziomy Hofstedego",
        "answer": "Natura ludzka, kultura i osobowość.",
        "explanation": ""
      },
      {
        "id": "hofstede-final-uncertainty-inverse",
        "prompt": "Unikanie niepewności a tolerancja niepewności",
        "answer": "Silne unikanie odpowiada niższej tolerancji niejednoznaczności.",
        "explanation": "Szczegóły i przykład znajdują się w lekcji."
      },
      {
        "id": "hofstede-audit-time-f",
        "prompt": "Orientacja krótkoterminowa",
        "answer": "Bieżące zobowiązania społeczne, zachowanie twarzy i stabilizacja.",
        "explanation": "Szczegóły w lekcji."
      }
    ],
    "open": [
      "Omów sześć wymiarów Hofstedego i ograniczenia modelu.",
      "Wymień sześć wymiarów; opis grupowy nie determinuje zachowania jednostki."
    ],
    "legacyRecall": true
  },
  {
    "id": "profiles",
    "group": "W7",
    "groupTitle": "Kultura organizacyjna i zmiana",
    "title": "Profile kultury i socjalizacja",
    "body": "Kultura silna ma wyraziste i upowszechnione wzorce oraz silne sankcje za odstępstwa; słaba — mniej wspólnych wzorców. Harrison i Handy: kultura władzy, roli, zadania i osoby. Socjalizacja przekazuje nowym członkom normy i wzorce. Wartości deklarowane trzeba odróżniać od wartości realizowanych. Siłę opisują wyrazistość norm, ich upowszechnienie i sposób podtrzymywania. Silna kultura może wspierać tożsamość i koordynację, ale też utrudniać zmianę. Harrison i Handy wyróżniają typy władzy, roli, zadania i osoby; nie należy ich traktować jako rankingu dobrych i złych organizacji. Wspólne wartości mogą ułatwiać realizację celów, rekrutację, budowanie więzi i wizerunku, a pośrednio wspierać sprzedaż oraz wynik ekonomiczny. Silna kultura może również tłumić krytykę, wzmacniać konformizm i utrudniać adaptację. To potencjalne skutki, nie gwarancja rentowności. Wyrazistość norm, ich upowszechnienie, sposób podtrzymywania przez sankcje, zakres obowiązywania (również normy niepisane lub głównie przepisy formalne), stabilność struktury i atmosfera pracy. W ujęciu Sikorskiego głębokość zakorzenienia ocenia się także przez zgodność deklaracji z zachowaniem. Silna kultura może ograniczać koszt formalnej kontroli, ale nie musi być pożądana.",
    "example": "Firma deklaruje otwartość, lecz pracownicy obawiają się zgłaszać błędy. Deklaracja nie wystarcza do diagnozy kultury.",
    "trap": "Silna kultura nie musi być dobra: może utrwalać wzorce niezgodne ze strategią.",
    "source": "W7, s. 6–10; książka, rozdz. 3",
    "questions": [
      {
        "id": "profiles-1",
        "prompt": "Kultura roli akcentuje przede wszystkim:",
        "answer": "Reguły, procedury i określone stanowiska",
        "options": [
          "Reguły, procedury i określone stanowiska",
          "Brak jakichkolwiek ról",
          "Wyłącznie władzę jednej osoby",
          "Wyłącznie autonomię jednostki"
        ],
        "explanation": "Rola i formalne reguły organizują działanie."
      },
      {
        "id": "profiles-2",
        "prompt": "Silna kultura oznacza przede wszystkim:",
        "answer": "Wysoki stopień podzielania wyrazistych wzorców",
        "options": [
          "Wysoki stopień podzielania wyrazistych wzorców",
          "Zawsze wysoką rentowność",
          "Brak norm",
          "Brak subkultur z definicji"
        ],
        "explanation": "Siła opisuje upowszechnienie wzorców, nie ich wartość."
      },
      {
        "id": "profiles-audit-strength",
        "prompt": "Wszyscy podzielają normy, lecz odrzucają informacje podważające dawną strategię. Co wynika z tej obserwacji?",
        "answer": "Silna kultura może ograniczać adaptację",
        "options": [
          "Silna kultura może ograniczać adaptację",
          "Silna kultura gwarantuje prawidłowe decyzje",
          "Kultura jest słaba, ponieważ występuje ryzyko",
          "Organizacja nie ma wspólnych wartości"
        ],
        "explanation": "Siła kultury i jej dopasowanie do otoczenia to odrębne cechy.",
        "difficulty": "medium"
      }
    ],
    "sections": [
      [
        "Podstawy",
        "Kultura silna ma wyraziste i upowszechnione wzorce oraz silne sankcje za odstępstwa; słaba — mniej wspólnych wzorców. Harrison i Handy: kultura władzy, roli, zadania i osoby. Socjalizacja przekazuje nowym członkom normy i wzorce. Wartości deklarowane trzeba odróżniać od wartości realizowanych."
      ],
      [
        "Siła kultury a jej dopasowanie",
        "Siłę opisują wyrazistość norm, ich upowszechnienie i sposób podtrzymywania. Silna kultura może wspierać tożsamość i koordynację, ale też utrudniać zmianę. Harrison i Handy wyróżniają typy władzy, roli, zadania i osoby; nie należy ich traktować jako rankingu dobrych i złych organizacji."
      ],
      [
        "Korzyści i ryzyka spójnych wartości",
        "Wspólne wartości mogą ułatwiać realizację celów, rekrutację, budowanie więzi i wizerunku, a pośrednio wspierać sprzedaż oraz wynik ekonomiczny. Silna kultura może również tłumić krytykę, wzmacniać konformizm i utrudniać adaptację. To potencjalne skutki, nie gwarancja rentowności."
      ],
      [
        "Sześć kryteriów kultury silnej i słabej",
        "Wyrazistość norm, ich upowszechnienie, sposób podtrzymywania przez sankcje, zakres obowiązywania (również normy niepisane lub głównie przepisy formalne), stabilność struktury i atmosfera pracy. W ujęciu Sikorskiego głębokość zakorzenienia ocenia się także przez zgodność deklaracji z zachowaniem. Silna kultura może ograniczać koszt formalnej kontroli, ale nie musi być pożądana."
      ]
    ],
    "flashcards": [
      {
        "id": "profiles-f1",
        "prompt": "Silna kultura",
        "answer": "Wyraziste, szeroko podzielane wzorce.",
        "explanation": ""
      },
      {
        "id": "profiles-f2",
        "prompt": "Kultura roli",
        "answer": "Dominacja reguł, procedur i stanowisk.",
        "explanation": ""
      },
      {
        "id": "profiles-f3",
        "prompt": "Ryzyko silnej kultury",
        "answer": "Konformizm, blokowanie krytyki, sztywność i opór wobec zmian.",
        "explanation": ""
      }
    ],
    "open": [
      "Czy silna kultura zawsze pomaga?",
      "Nie; wpływ zależy od tego, jakie wzorce utrwala i czy pasują do celów."
    ],
    "legacyRecall": true
  },
  {
    "id": "change",
    "group": "W7",
    "groupTitle": "Kultura organizacyjna i zmiana",
    "title": "Zmiana kultury i opór",
    "body": "Zmiana może być reaktywna lub proaktywna, ewolucyjna lub radykalna. Trzy etapy: rozmrożenie (przygotowanie), wdrożenie, zamrożenie (utrwalenie). Korekta kursu Czerskiej: strategia, kultura pożądana, diagnoza aktualnej, luka, projekt, interwencja, kontrola. Opór może być racjonalny, emocjonalny lub polityczny; pomaga komunikacja, uczestnictwo, szkolenie i wsparcie. Lider powinien działać zgodnie z deklarowanymi wartościami. Zmiana reaktywna odpowiada na zdarzenia, proaktywna je uprzedza. Ewolucyjna przebiega stopniowo, radykalna wprowadza głęboką zmianę. Model Lewina opisuje przygotowanie, wdrożenie i utrwalenie; model korekty kursu akcentuje diagnozę luki kulturowej. Opór może sygnalizować realny problem. Czerska rozróżnia zmiany kontaktów z otoczeniem (klienci, partnerzy, reguły), działań wewnętrznych (koordynacja, komunikacja, relacje, rozwiązywanie problemów) oraz kultury jednostek (integracja, lojalność, miejsce pracy w hierarchii wartości). Zmiana dotyczy wzorców i ich znaczenia, nie tylko wyglądu organizacji. Przyczyna: dobrowolna (dostrzeżona szansa) lub przymusowa (konieczność reakcji). Tempo i skala: ewolucyjna albo radykalna. Relacja do otoczenia: reaktywna po zdarzeniu albo proaktywna przed nim. Poziom innowacyjności: regresywna (cofnięcie rozwiązań), adaptacyjna (dostosowanie) lub innowacyjna (nowe rozwiązanie). Jedna zmiana może należeć do kilku kategorii naraz, np. dobrowolna, ewolucyjna, proaktywna i innowacyjna.",
    "example": "Przed automatyzacją procesu zespół poznaje cel, testuje narzędzie, otrzymuje szkolenie, a nowy sposób pracy utrwala dokumentacją i praktyką.",
    "trap": "Zamrożenie nie oznacza zakazu dalszych zmian. Krytyka może ujawniać realne wady projektu.",
    "source": "W7; książka, rozdz. 4; opracowanie, s. 30–32",
    "questions": [
      {
        "id": "change-1",
        "prompt": "Utrwalenie nowych wzorców w modelu trzyetapowym to:",
        "answer": "Zamrożenie",
        "options": [
          "Zamrożenie",
          "Rozmrożenie",
          "Diagnoza wstępna",
          "Wygaszanie potrzeb"
        ],
        "explanation": "Zamrożenie stabilizuje nowe zachowania."
      },
      {
        "id": "change-2",
        "prompt": "Pracownik obawia się utraty pozycji i wpływu. Jaki rodzaj oporu może występować?",
        "answer": "Polityczny",
        "options": [
          "Polityczny",
          "Wyłącznie techniczny",
          "Wyłącznie racjonalny",
          "Brak oporu"
        ],
        "explanation": "Utrata statusu i wpływu jest typowym źródłem oporu politycznego."
      },
      {
        "id": "change-audit-proactive",
        "prompt": "Firma zmienia model obsługi przed przewidywanym wejściem konkurenta, choć sprzedaż jeszcze nie spadła. Jest to zmiana:",
        "answer": "Proaktywna",
        "options": [
          "Proaktywna",
          "Reaktywna",
          "Z definicji przymusowa",
          "Z definicji radykalna"
        ],
        "explanation": "Proaktywność odnosi się do wyprzedzania zmian otoczenia; nie przesądza o skali ani dobrowolności.",
        "difficulty": "medium"
      }
    ],
    "sections": [
      [
        "Podstawy",
        "Zmiana może być reaktywna lub proaktywna, ewolucyjna lub radykalna. Trzy etapy: rozmrożenie (przygotowanie), wdrożenie, zamrożenie (utrwalenie). Korekta kursu Czerskiej: strategia, kultura pożądana, diagnoza aktualnej, luka, projekt, interwencja, kontrola. Opór może być racjonalny, emocjonalny lub polityczny; pomaga komunikacja, uczestnictwo, szkolenie i wsparcie. Lider powinien działać zgodnie z deklarowanymi wartościami."
      ],
      [
        "Zmiana to proces, nie hasło",
        "Zmiana reaktywna odpowiada na zdarzenia, proaktywna je uprzedza. Ewolucyjna przebiega stopniowo, radykalna wprowadza głęboką zmianę. Model Lewina opisuje przygotowanie, wdrożenie i utrwalenie; model korekty kursu akcentuje diagnozę luki kulturowej. Opór może sygnalizować realny problem."
      ],
      [
        "Trzy obszary zmiany kulturowej",
        "Czerska rozróżnia zmiany kontaktów z otoczeniem (klienci, partnerzy, reguły), działań wewnętrznych (koordynacja, komunikacja, relacje, rozwiązywanie problemów) oraz kultury jednostek (integracja, lojalność, miejsce pracy w hierarchii wartości). Zmiana dotyczy wzorców i ich znaczenia, nie tylko wyglądu organizacji."
      ],
      [
        "Granice świadomej zmiany i skutki niedopasowania",
        "Spór dotyczy tego, czy kulturą da się bezpośrednio zarządzać. Podejście korekty kursu dopuszcza zmianę stopniową, silniej oddziałującą na praktyki i artefakty niż na nieświadome założenia. W ujęciu Scheina niedopasowanie kultury do nowych warunków może utrudniać strategię, połączenia i alianse, zmianę technologii lub struktury, komunikację, socjalizację, współpracę grup i sprawność pracy. Dlatego nie należy mylić wymiany symboli z trwałą zmianą wartości."
      ],
      [
        "Cztery kryteria klasyfikacji zmian",
        "Przyczyna: dobrowolna (dostrzeżona szansa) lub przymusowa (konieczność reakcji). Tempo i skala: ewolucyjna albo radykalna. Relacja do otoczenia: reaktywna po zdarzeniu albo proaktywna przed nim. Poziom innowacyjności: regresywna (cofnięcie rozwiązań), adaptacyjna (dostosowanie) lub innowacyjna (nowe rozwiązanie). Jedna zmiana może należeć do kilku kategorii naraz, np. dobrowolna, ewolucyjna, proaktywna i innowacyjna."
      ]
    ],
    "flashcards": [
      {
        "id": "change-f1",
        "prompt": "Zmiana proaktywna",
        "answer": "Zmiana wyprzedzająca przewidywane warunki.",
        "explanation": ""
      },
      {
        "id": "change-f2",
        "prompt": "Zmiana ewolucyjna",
        "answer": "Stopniowe przekształcenie wzorców i działań.",
        "explanation": ""
      },
      {
        "id": "change-audit-types-f",
        "prompt": "Cztery kryteria klasyfikacji zmian",
        "answer": "Przyczyna, tempo i skala, relacja do otoczenia, poziom innowacyjności.",
        "explanation": "Szczegóły w lekcji."
      }
    ],
    "open": [
      "Porównaj zmianę reaktywną i proaktywną oraz stopniową i radykalną.",
      "Pierwsza para dotyczy inicjowania zmiany, druga jej tempa i głębokości."
    ],
    "legacyRecall": true
  },
  {
    "id": "culture-symbols",
    "group": "W7",
    "groupTitle": "Kultura organizacyjna i zmiana",
    "title": "Przejawy i badanie kultury",
    "body": "Antropologiczna bada wspólnotę znaczeń, menedżerska analizuje kulturę jako czynnik działania, krytyczna pyta o władzę i dominację. Logo, język, sposób powitania, spotkania i świętowanie sukcesów są widocznymi przejawami. Mity i opowieści przekazują wzorce i bohaterów, tabu wyznaczają tematy unikane, stereotypy upraszczają obraz rzeczywistości. Obserwuj decyzje, zachowania, nagradzanie, reakcje na błędy oraz wypowiedzi ludzi. Artefakt może mieć różne znaczenie w różnych grupach. Archetyp w ujęciu Junga to pierwotny wzorzec z nieświadomości zbiorowej; Kostera omawia jego rolę w narracji, komunikacji i pobudzaniu wyobraźni. Stereotyp upraszcza postrzeganie, może utrwalać automatyczne oceny. Wartość określa to, co cenione, norma wskazuje oczekiwane zachowanie, postawa wyraża nastawienie. Zwyczaje i obyczaje utrwalają powtarzalne praktyki.",
    "sections": [
      [
        "Perspektywy",
        "Antropologiczna bada wspólnotę znaczeń, menedżerska analizuje kulturę jako czynnik działania, krytyczna pyta o władzę i dominację."
      ],
      [
        "Symbole i rytuały",
        "Logo, język, sposób powitania, spotkania i świętowanie sukcesów są widocznymi przejawami. Mity i opowieści przekazują wzorce i bohaterów, tabu wyznaczają tematy unikane, stereotypy upraszczają obraz rzeczywistości."
      ],
      [
        "Diagnoza",
        "Obserwuj decyzje, zachowania, nagradzanie, reakcje na błędy oraz wypowiedzi ludzi. Artefakt może mieć różne znaczenie w różnych grupach."
      ],
      [
        "Archetypy, stereotypy, normy i postawy",
        "Archetyp w ujęciu Junga to pierwotny wzorzec z nieświadomości zbiorowej; Kostera omawia jego rolę w narracji, komunikacji i pobudzaniu wyobraźni. Stereotyp upraszcza postrzeganie, może utrwalać automatyczne oceny. Wartość określa to, co cenione, norma wskazuje oczekiwane zachowanie, postawa wyraża nastawienie. Zwyczaje i obyczaje utrwalają powtarzalne praktyki."
      ],
      [
        "Metody badań dopasowane do perspektywy",
        "Badanie funkcjonalistyczne może wykorzystywać ankietę i porównania profili, podejście interpretatywne — obserwację, wywiady, język i opowieści, a krytyczne — badanie mechanizmów dominacji i wspólne poszukiwanie zmian. Postmodernizm zwraca uwagę na wielość interpretacji i ograniczenia uniwersalnych modeli. Przykład: ankieta wykazuje wysoką zgodność z hasłem współpracy, ale obserwacja pokazuje ukryte konflikty między działami. Warto zestawiać różne metody i odróżniać deklaracje od zachowań."
      ]
    ],
    "example": "Firma deklaruje otwartość, ale krytykuje osoby zgłaszające błędy. Deklarowane i realizowane wartości są niespójne.",
    "trap": "Z samego widocznego symbolu nie można pewnie odczytać głębokich założeń.",
    "source": "Rozwinięcie modułu W7",
    "flashcards": [
      {
        "id": "culture-symbols-f1",
        "prompt": "Rytuał",
        "answer": "Powtarzalne działanie o znaczeniu symbolicznym.",
        "explanation": ""
      },
      {
        "id": "culture-symbols-f2",
        "prompt": "Tabu",
        "answer": "Temat lub zachowanie, którego grupa unika.",
        "explanation": ""
      },
      {
        "id": "culture-symbols-f3",
        "prompt": "Wartości realizowane",
        "answer": "Wartości widoczne w rzeczywistych decyzjach.",
        "explanation": ""
      }
    ],
    "open": [
      "Omów sposoby badania kultury i jej przejawy.",
      "Perspektywa antropologiczna, menedżerska, krytyczna; symbole, rytuały, mity, tabu; obserwacja praktyki."
    ],
    "questions": [
      {
        "id": "culture-symbols-1",
        "prompt": "Który przykład jest rytuałem?",
        "answer": "Cotygodniowe wspólne świętowanie sukcesów",
        "options": [
          "Cotygodniowe wspólne świętowanie sukcesów",
          "Ukryte przekonanie o człowieku",
          "Nieuświadomiona norma",
          "Wartość księgowa"
        ],
        "explanation": "Rytuał jest powtarzalnym zachowaniem o znaczeniu symbolicznym."
      },
      {
        "id": "culture-symbols-2",
        "prompt": "Które podejście bada władzę i dominację w kulturze?",
        "answer": "Krytyczne",
        "options": [
          "Krytyczne",
          "Wyłącznie ilościowe",
          "Wyłącznie techniczne",
          "Wyłącznie klasyczne"
        ],
        "explanation": "Perspektywa krytyczna analizuje relacje władzy."
      },
      {
        "id": "culture-symbols-audit-norm",
        "prompt": "Firma uważa uczciwość za ważną i wymaga zgłaszania konfliktów interesów. Czym jest sam wymóg zgłoszenia?",
        "answer": "Normą",
        "options": [
          "Normą",
          "Wartością",
          "Archetypem",
          "Postawą"
        ],
        "explanation": "Wartość określa, co cenimy; norma przekłada to na oczekiwane zachowanie.",
        "difficulty": "medium"
      }
    ],
    "legacyRecall": false
  },
  {
    "id": "typologies",
    "group": "W7",
    "groupTitle": "Kultura organizacyjna i zmiana",
    "title": "Typologie kultur i macierz Handy’ego",
    "body": "Silna–słaba, pozytywna–negatywna, introwertyczna–ekstrawertyczna, konserwatywna–innowacyjna, biurokratyczna–pragmatyczna. Każda porównuje inną cechę. Kultura władzy skupia wpływ w centrum, roli akcentuje procedury i stanowiska, zadania rozwiązywanie problemów przez zespoły, osoby autonomię jednostki. Typy idealne pomagają opisywać wzorce, ale w praktyce mogą się mieszać. Na początku silny wpływ ma założyciel, w okresie rozwoju powstają subkultury i nowe normy, dojrzałość wymaga zdolności adaptacji.",
    "sections": [
      [
        "Typologie jednowymiarowe",
        "Silna–słaba, pozytywna–negatywna, introwertyczna–ekstrawertyczna, konserwatywna–innowacyjna, biurokratyczna–pragmatyczna. Każda porównuje inną cechę."
      ],
      [
        "Harrison i Handy",
        "Kultura władzy skupia wpływ w centrum, roli akcentuje procedury i stanowiska, zadania rozwiązywanie problemów przez zespoły, osoby autonomię jednostki. Typy idealne pomagają opisywać wzorce, ale w praktyce mogą się mieszać."
      ],
      [
        "Cykl życia",
        "Na początku silny wpływ ma założyciel, w okresie rozwoju powstają subkultury i nowe normy, dojrzałość wymaga zdolności adaptacji."
      ],
      [
        "Macierz Harrisona i Handy’ego",
        "Na osi poziomej: centralizacja po lewej i decentralizacja po prawej. Na pionowej: wysoka formalizacja u góry, niska na dole. Apollo — rola (centralizacja, wysoka formalizacja), Atena — zadanie (decentralizacja, wysoka formalizacja w tym modelu), Zeus — władza (centralizacja, niska formalizacja), Dionizos — osoba (decentralizacja, niska formalizacja). Jest to schemat typologiczny, nie pomiar każdej rzeczywistej organizacji."
      ],
      [
        "Pięć osi jednowymiarowych — jak je odróżniać",
        "Siła kultury dotyczy stopnia zgodności i przywiązania do norm; pozytywność dotyczy wspierania długofalowych celów. Introwersja oznacza zamknięcie na otoczenie, ekstrawersja większą otwartość. Konserwatyzm chroni utrwalone wzorce, innowacyjność sprzyja próbom nowych rozwiązań. Biurokratyczność akcentuje procedury i hierarchię, pragmatyzm rezultat oraz elastyczny dobór środków. Silna kultura może być negatywna lub innowacyjna — te osie nie są synonimami."
      ],
      [
        "Syndromy kultury negatywnej",
        "Przydatne sygnały diagnostyczne to unikanie emocji, bezosobowość relacji, bierne oczekiwanie na polecenia, sztywność wobec zmian, izolowanie się w ramach własnych obowiązków i traktowanie innych jako przeciwników. Ich przeciwieństwa to m.in. samodzielna aktywność, elastyczność i współpraca. W ujęciu Hodgsona problemem jest także brak jasności zadań, mikrozarządzanie ekspertami, nieadekwatne nagrody i obciążanie liderów zbędnymi czynnościami administracyjnymi. To wskaźniki wymagające diagnozy, nie automatyczne etykiety."
      ],
      [
        "Typologia a ocena dopasowania",
        "Typologia klasyfikuje według określonej cechy, a niekoniecznie ocenia kulturę jako dobrą lub złą. Przykład: organizacja może mieć silną kulturę opartą na regułach, która sprzyja niezawodności, lecz utrudnia szybkie eksperymenty. Ocena dopasowania wymaga uwzględnienia strategii, zadań, otoczenia i subkultur. Nie utożsamiaj wysokiej formalizacji z nieetycznością ani niskiej z efektywnością."
      ]
    ],
    "example": "Zespół ekspertów tworzący projekty według potrzeb klientów może przypominać kulturę zadania.",
    "trap": "Kultura silna nie musi być pozytywna ani innowacyjna.",
    "source": "Rozwinięcie modułu W7",
    "flashcards": [
      {
        "id": "typologies-f1",
        "prompt": "Kultura władzy",
        "answer": "Wpływ skupiony wokół centrum.",
        "explanation": ""
      },
      {
        "id": "typologies-f2",
        "prompt": "Kultura zadania",
        "answer": "Zespołowe rozwiązywanie problemów.",
        "explanation": ""
      },
      {
        "id": "typologies-f3",
        "prompt": "Kultura osoby",
        "answer": "Autonomia i interes jednostki.",
        "explanation": ""
      },
      {
        "id": "typologies-f4",
        "prompt": "Zeus, Apollo, Atena, Dionizos",
        "answer": "Kultura władzy, roli, zadania i osoby.",
        "explanation": ""
      }
    ],
    "open": [
      "Porównaj cztery typy Handy’ego i wyjaśnij ograniczenia typologii.",
      "Władza, rola, zadanie, osoba; typy idealne, mieszane wzorce i zależność od sytuacji."
    ],
    "questions": [
      {
        "id": "typologies-1",
        "prompt": "Który typ akcentuje procedury i formalne role?",
        "answer": "Roli",
        "options": [
          "Roli",
          "Zadania",
          "Osoby",
          "Władzy"
        ],
        "explanation": "Procedury i stanowiska są charakterystyczne dla kultury roli."
      },
      {
        "id": "typologies-2",
        "prompt": "Któremu typowi w macierzy Harrisona i Handy’ego odpowiada Zeus?",
        "answer": "Władzy",
        "options": [
          "Władzy",
          "Roli",
          "Zadania",
          "Osoby"
        ],
        "explanation": "Zeus reprezentuje kulturę władzy."
      },
      {
        "id": "typologies-audit-pragmatic",
        "prompt": "Zespół ekspertów dobiera sposób działania do problemu, a nie do szczegółowej instrukcji. Który biegun typologii biurokratyczna–pragmatyczna ilustruje?",
        "answer": "Pragmatyczny",
        "options": [
          "Pragmatyczny",
          "Biurokratyczny",
          "Introwertyczny",
          "Silny"
        ],
        "explanation": "Pragmatyzm dotyczy elastyczności reguł i skuteczności, nie siły kultury czy otwartości na ludzi.",
        "difficulty": "medium"
      }
    ],
    "legacyRecall": false
  },
  {
    "id": "socialization",
    "group": "W7",
    "groupTitle": "Kultura organizacyjna i zmiana",
    "title": "Socjalizacja i uwarunkowania kultury",
    "body": "Kulturę kształtują historia, założyciele, otoczenie, technologia, rodzaj zadań, struktura, nagrody i doświadczenia grup. Nowi członkowie uczą się norm przez obserwację, instrukcje, opowieści, feedback i uczestnictwo. Uczą się także reguł niepisanych. Subkultury mogą rozwijać się w działach lub grupach zawodowych. Praca zdalna ogranicza przypadkową obserwację i nieformalne rozmowy, dlatego pomagają jasne reguły, dostępna wiedza, rytuały i zaufanie.",
    "sections": [
      [
        "Uwarunkowania",
        "Kulturę kształtują historia, założyciele, otoczenie, technologia, rodzaj zadań, struktura, nagrody i doświadczenia grup."
      ],
      [
        "Socjalizacja",
        "Nowi członkowie uczą się norm przez obserwację, instrukcje, opowieści, feedback i uczestnictwo. Uczą się także reguł niepisanych. Subkultury mogą rozwijać się w działach lub grupach zawodowych."
      ],
      [
        "Praca rozproszona",
        "Praca zdalna ogranicza przypadkową obserwację i nieformalne rozmowy, dlatego pomagają jasne reguły, dostępna wiedza, rytuały i zaufanie."
      ],
      [
        "Trzy etapy socjalizacji",
        "Przedwstępny: informacje o oczekiwaniach, ich konfrontacja i selekcja. Zetknięcie: poznawanie organizacji, zespołu, wartości i norm. Metamorfoza: identyfikacja z kulturą i wzmacnianie wspólnych rytuałów oraz opowieści. Proces nie zawsze przebiega liniowo, a identyfikacja może być niepełna."
      ]
    ],
    "example": "Nowy pracownik dostaje instrukcję, lecz dopiero z reakcji zespołu dowiaduje się, czy zgłaszanie błędów jest akceptowane.",
    "trap": "Socjalizacja nie polega wyłącznie na formalnym szkoleniu.",
    "source": "Rozwinięcie modułu W7",
    "flashcards": [
      {
        "id": "socialization-f1",
        "prompt": "Socjalizacja",
        "answer": "Uczenie się norm i wzorców grupy.",
        "explanation": ""
      },
      {
        "id": "socialization-f2",
        "prompt": "Subkultura",
        "answer": "Wzorce charakterystyczne dla części organizacji.",
        "explanation": ""
      },
      {
        "id": "socialization-f3",
        "prompt": "Uwarunkowania kultury",
        "answer": "Historia, ludzie, otoczenie, struktura, technologia i nagrody.",
        "explanation": ""
      },
      {
        "id": "socialization-f4",
        "prompt": "Etapy socjalizacji",
        "answer": "Przedwstępny, zetknięcie z organizacją, metamorfoza.",
        "explanation": ""
      }
    ],
    "open": [
      "Omów socjalizację i czynniki kształtujące kulturę.",
      "Historia, założyciele, otoczenie, zadania, struktura, nagrody; uczenie norm przez praktykę i feedback."
    ],
    "questions": [
      {
        "id": "socialization-1",
        "prompt": "Które działanie wspiera socjalizację?",
        "answer": "Obserwacja i feedback doświadczonych członków",
        "options": [
          "Obserwacja i feedback doświadczonych członków",
          "Wyłącznie zmiana logo",
          "Brak kontaktu z zespołem",
          "Wyłącznie formalny schemat"
        ],
        "explanation": "Normy poznaje się również w codziennym współdziałaniu."
      },
      {
        "id": "socialization-2",
        "prompt": "Który etap socjalizacji wiąże się z identyfikacją z kulturą?",
        "answer": "Metamorfoza",
        "options": [
          "Metamorfoza",
          "Przedwstępny",
          "Wyłącznie selekcja",
          "Wyłącznie kontakt rekrutacyjny"
        ],
        "explanation": "Metamorfoza dotyczy identyfikacji i wzmacniania wzorców."
      }
    ],
    "legacyRecall": false
  },
  {
    "id": "change-course",
    "group": "W7",
    "groupTitle": "Kultura organizacyjna i zmiana",
    "title": "Zmiana kultury: model etapów i korekta kursu",
    "body": "Przygotowanie ludzi do zmiany, diagnoza przyczyn, wyjaśnienie sensu i stworzenie warunków do uczenia się. Wdrożenie obejmuje eksperymenty, szkolenie, nowe procedury i praktyki. Zamrożenie stabilizuje nowe zachowania przez spójność nagród, zasad i działań liderów. Nie oznacza zakazu przyszłych zmian. Model Czerskiej łączy strategię, pożądaną kulturę, diagnozę aktualnego stanu, określenie luki, projekt działań, interwencję i kontrolę. Błędne koło: dotychczasowe wartości wzmacniają zachowania, które ponownie wzmacniają kulturę. Rewolucja kulturowa: szybka głęboka zmiana wartości i założeń, czasem związana z wymianą kadry. Ewolucja: stopniowe rozwijanie wzorców. Czerska grupuje narzędzia korekty kursu w HR (rekrutacja, oceny, szkolenia, motywacja, outplacement), rozwiązania organizacyjne (struktura, decentralizacja, formalizacja, partycypacja, komunikacja) i pracę kierownika (misja, artefakty, przykład, styl i kontrola). Interwencja Czerskiej: akceptacja projektu przez decydentów i członków organizacji, przygotowanie warunków organizacyjnych, technicznych oraz finansowych, wdrożenie. Metodę dobiera się do rodzaju i wielkości organizacji, głębokości zmian, zasobów i czasu. Kontrola bada poprawność wdrożenia, faktyczny kierunek i zakres zmiany oraz monitoruje nową kulturę.",
    "sections": [
      [
        "Rozmrożenie",
        "Przygotowanie ludzi do zmiany, diagnoza przyczyn, wyjaśnienie sensu i stworzenie warunków do uczenia się."
      ],
      [
        "Wdrożenie i zamrożenie",
        "Wdrożenie obejmuje eksperymenty, szkolenie, nowe procedury i praktyki. Zamrożenie stabilizuje nowe zachowania przez spójność nagród, zasad i działań liderów. Nie oznacza zakazu przyszłych zmian."
      ],
      [
        "Korekta kursu",
        "Model Czerskiej łączy strategię, pożądaną kulturę, diagnozę aktualnego stanu, określenie luki, projekt działań, interwencję i kontrolę."
      ],
      [
        "Gagliardi i narzędzia korekty kursu",
        "Błędne koło: dotychczasowe wartości wzmacniają zachowania, które ponownie wzmacniają kulturę. Rewolucja kulturowa: szybka głęboka zmiana wartości i założeń, czasem związana z wymianą kadry. Ewolucja: stopniowe rozwijanie wzorców. Czerska grupuje narzędzia korekty kursu w HR (rekrutacja, oceny, szkolenia, motywacja, outplacement), rozwiązania organizacyjne (struktura, decentralizacja, formalizacja, partycypacja, komunikacja) i pracę kierownika (misja, artefakty, przykład, styl i kontrola)."
      ],
      [
        "Interwencja i kontrola korekty kursu",
        "Interwencja Czerskiej: akceptacja projektu przez decydentów i członków organizacji, przygotowanie warunków organizacyjnych, technicznych oraz finansowych, wdrożenie. Metodę dobiera się do rodzaju i wielkości organizacji, głębokości zmian, zasobów i czasu. Kontrola bada poprawność wdrożenia, faktyczny kierunek i zakres zmiany oraz monitoruje nową kulturę."
      ]
    ],
    "example": "Firma chce otwartości na błędy: diagnozuje obawy, wdraża bezpieczne zgłaszanie i utrwala reakcje liderów na zgłoszenia.",
    "trap": "Deklaracja wartości nie jest dowodem zmiany kultury.",
    "source": "Rozwinięcie modułu W7",
    "flashcards": [
      {
        "id": "change-course-f1",
        "prompt": "Rozmrożenie",
        "answer": "Przygotowanie do zmiany.",
        "explanation": ""
      },
      {
        "id": "change-course-f2",
        "prompt": "Zamrożenie",
        "answer": "Utrwalenie nowych wzorców.",
        "explanation": ""
      },
      {
        "id": "change-course-f3",
        "prompt": "Luka kulturowa",
        "answer": "Różnica między kulturą aktualną i pożądaną.",
        "explanation": ""
      },
      {
        "id": "change-course-f4",
        "prompt": "Gagliardi — strategie zmiany",
        "answer": "Błędne koło, rewolucja kulturowa i ewolucja kulturowa.",
        "explanation": ""
      }
    ],
    "open": [
      "Omów trzy etapy zmiany i model korekty kursu.",
      "Rozmrożenie, wdrożenie, zamrożenie; strategia, kultura pożądana i aktualna, luka, projekt, interwencja, kontrola."
    ],
    "questions": [
      {
        "id": "change-course-1",
        "prompt": "Który etap stabilizuje nowe zachowania?",
        "answer": "Zamrożenie",
        "options": [
          "Zamrożenie",
          "Rozmrożenie",
          "Diagnoza wstępna",
          "Odrzucenie planu"
        ],
        "explanation": "Zamrożenie utrwala nowy sposób działania."
      },
      {
        "id": "change-course-2",
        "prompt": "Która strategia Gagliardiego oznacza stopniowe rozwijanie istniejących wzorców?",
        "answer": "Ewolucja kulturowa",
        "options": [
          "Ewolucja kulturowa",
          "Rewolucja kulturowa",
          "Błędne koło",
          "Zamrożenie struktury"
        ],
        "explanation": "Ewolucja wprowadza stopniowe zmiany."
      },
      {
        "id": "change-course-audit-intervention",
        "prompt": "W korekcie kursu Czerskiej diagnoza i projekt są gotowe. Zespół uzyskuje akceptację, zabezpiecza zasoby i wdraża działania. Jaki to etap?",
        "answer": "Interwencja",
        "options": [
          "Interwencja",
          "Diagnoza aktualnej kultury",
          "Ustalenie luki",
          "Kontrola po wdrożeniu"
        ],
        "explanation": "Interwencja obejmuje przygotowanie warunków i wdrożenie projektu.",
        "difficulty": "hard"
      }
    ],
    "legacyRecall": false
  },
  {
    "id": "resistance",
    "group": "W7",
    "groupTitle": "Kultura organizacyjna i zmiana",
    "title": "Opór, liderzy, zaufanie i etyka",
    "body": "Racjonalny: obawa o koszty lub wykonalność. Emocjonalny: lęk i niepewność. Polityczny: zagrożenie pozycji, interesów lub wpływu. W praktyce źródła mogą się nakładać. Komunikowanie sensu, słuchanie, uczestnictwo pracowników, szkolenie, wsparcie i usuwanie realnych przeszkód. Własne zachowanie kierownika musi odpowiadać deklarowanym wartościom. Przejrzyste decyzje, dotrzymywanie ustaleń, szacunek i możliwość zgłoszenia problemu wzmacniają zaufanie. Zmiana kultury nie usprawiedliwia manipulacji ani naruszania godności.",
    "sections": [
      [
        "Źródła oporu",
        "Racjonalny: obawa o koszty lub wykonalność. Emocjonalny: lęk i niepewność. Polityczny: zagrożenie pozycji, interesów lub wpływu. W praktyce źródła mogą się nakładać."
      ],
      [
        "Rola lidera",
        "Komunikowanie sensu, słuchanie, uczestnictwo pracowników, szkolenie, wsparcie i usuwanie realnych przeszkód. Własne zachowanie kierownika musi odpowiadać deklarowanym wartościom."
      ],
      [
        "Zaufanie i etyka",
        "Przejrzyste decyzje, dotrzymywanie ustaleń, szacunek i możliwość zgłoszenia problemu wzmacniają zaufanie. Zmiana kultury nie usprawiedliwia manipulacji ani naruszania godności."
      ]
    ],
    "example": "Zespół krytykuje automatyzację, bo narzędzie nie uwzględnia części danych. Krytyka może ujawnić realną wadę.",
    "trap": "Nie każdy opór jest irracjonalny ani niepożądany.",
    "source": "Rozwinięcie modułu W7",
    "flashcards": [
      {
        "id": "resistance-f1",
        "prompt": "Opór racjonalny",
        "answer": "Obawy dotyczące wykonalności lub skutków.",
        "explanation": ""
      },
      {
        "id": "resistance-f2",
        "prompt": "Opór polityczny",
        "answer": "Obawa o interesy, pozycję lub władzę.",
        "explanation": ""
      },
      {
        "id": "resistance-f3",
        "prompt": "Zaufanie",
        "answer": "Oczekiwanie rzetelnego i przewidywalnego działania.",
        "explanation": ""
      }
    ],
    "open": [
      "Omów źródła oporu i etyczne sposoby zarządzania zmianą.",
      "Racjonalne, emocjonalne, polityczne źródła; komunikacja, udział, szkolenie, zaufanie i szacunek."
    ],
    "questions": [
      {
        "id": "resistance-1",
        "prompt": "Obawa przed utratą wpływu to przede wszystkim opór:",
        "answer": "Polityczny",
        "options": [
          "Polityczny",
          "Wyłącznie techniczny",
          "Wyłącznie racjonalny",
          "Wyłącznie emocjonalny"
        ],
        "explanation": "Utrata pozycji i wpływu jest źródłem politycznym."
      },
      {
        "id": "resistance-2",
        "prompt": "Które działanie może ograniczyć opór wynikający z braku umiejętności?",
        "answer": "Szkolenie i wsparcie",
        "options": [
          "Szkolenie i wsparcie",
          "Ukrywanie informacji",
          "Zwiększenie presji bez diagnozy",
          "Ignorowanie zgłoszeń"
        ],
        "explanation": "Szkolenie odpowiada na brak kompetencji."
      }
    ],
    "legacyRecall": false
  },
  {
    "id": "culture-hatch",
    "group": "W7",
    "groupTitle": "Kultura organizacyjna i zmiana",
    "title": "Modele kultury: Hatch i góra lodowa",
    "source": "Rozszerzenie kultury · 3.3, strony PDF 13–18",
    "sections": [
      [
        "Cztery rodzaje artefaktów",
        "Językowe obejmują język, żargon, mity i opowieści; behawioralne — rytuały, ceremonie i tabu; fizyczne — wystrój, ubiór i symbole materialne; osobowe — bohaterów organizacyjnych będących wzorami postępowania."
      ],
      [
        "Model Mary Jo Hatch",
        "Założenia, wartości, artefakty i symbole są powiązane dynamicznie. Manifestacja łączy założenia z wartościami, realizacja wartości z artefaktami, symbolizacja artefakty z symbolami, a interpretacja symbole z założeniami. Kultura nie jest wyłącznie statyczną piramidą."
      ],
      [
        "Góra lodowa",
        "Widoczne wzorce zachowań i symbole są łatwiejsze do obserwacji. Głębiej ukryte wartości i normy nadają im znaczenie. Zmiana dekoracji nie wystarcza do zmiany głębokich przekonań. Modele są narzędziami interpretacji, a nie pełnym opisem rzeczywistości."
      ],
      [
        "Trzy poziomy u różnych autorów",
        "Sikorski wyróżnia postawy i normy, wartości oraz założenia. Schein: artefakty, wartości i przekonania, podstawowe założenia. Dyer: perspektywy kulturowe, wartości, założenia kulturowe. Hunt i Ott: artefakty i wzorce zachowań, wierzenia i wartości, podstawowe założenia. Modele mają podobną logikę głębokości, lecz ich kategorie nie są identyczne. W modelu góry lodowej Kottera i Hesketta widoczne praktyki oddziela się od mniej widocznych wspólnych wartości; zmiany na obu poziomach mogą się wzajemnie wspierać."
      ]
    ],
    "body": "Językowe obejmują język, żargon, mity i opowieści; behawioralne — rytuały, ceremonie i tabu; fizyczne — wystrój, ubiór i symbole materialne; osobowe — bohaterów organizacyjnych będących wzorami postępowania. Założenia, wartości, artefakty i symbole są powiązane dynamicznie. Manifestacja łączy założenia z wartościami, realizacja wartości z artefaktami, symbolizacja artefakty z symbolami, a interpretacja symbole z założeniami. Kultura nie jest wyłącznie statyczną piramidą. Widoczne wzorce zachowań i symbole są łatwiejsze do obserwacji. Głębiej ukryte wartości i normy nadają im znaczenie. Zmiana dekoracji nie wystarcza do zmiany głębokich przekonań. Modele są narzędziami interpretacji, a nie pełnym opisem rzeczywistości.",
    "example": "Zespół wprowadza rytuał omawiania błędów. Dopiero jego rzeczywiste znaczenie dla pracowników pozwala ocenić, czy wspiera uczenie się.",
    "trap": "Symbolu nie należy interpretować bez kontekstu.",
    "flashcards": [
      {
        "id": "culture-hatch-f1",
        "prompt": "Cztery rodzaje artefaktów",
        "answer": "Językowe, behawioralne, fizyczne, osobowe.",
        "explanation": ""
      },
      {
        "id": "culture-hatch-f2",
        "prompt": "Procesy w modelu Hatch",
        "answer": "Manifestacja, realizacja, symbolizacja, interpretacja.",
        "explanation": ""
      },
      {
        "id": "culture-hatch-f3",
        "prompt": "Góra lodowa",
        "answer": "Widoczne przejawy oraz ukryte wartości i normy.",
        "explanation": ""
      },
      {
        "id": "culture-hatch-final-levels-comparison",
        "prompt": "Dyer — trzy poziomy kultury",
        "answer": "Perspektywy kulturowe, wartości, założenia kulturowe.",
        "explanation": "Szczegóły i przykład znajdują się w lekcji."
      }
    ],
    "questions": [
      {
        "id": "culture-hatch-1",
        "prompt": "Bohater organizacyjny jest artefaktem:",
        "answer": "Osobowym",
        "options": [
          "Osobowym",
          "Fizycznym",
          "Finansowym",
          "Technicznym"
        ],
        "explanation": "Stanowi wzór postępowania."
      },
      {
        "id": "culture-hatch-2",
        "prompt": "Który model przedstawia dynamiczne sprzężenia założeń, wartości, artefaktów i symboli?",
        "answer": "Hatch",
        "options": [
          "Hatch",
          "Webera",
          "Vrooma",
          "Taylora"
        ],
        "explanation": "Hatch pokazuje powiązania i procesy między składnikami."
      },
      {
        "id": "culture-hatch-audit-levels",
        "prompt": "Która kolejność od najbardziej dostępnej obserwacji do najgłębszego poziomu odpowiada modelowi Scheina?",
        "answer": "Artefakty → wartości i przekonania → podstawowe założenia",
        "options": [
          "Artefakty → wartości i przekonania → podstawowe założenia",
          "Wartości → artefakty → podstawowe założenia",
          "Podstawowe założenia → artefakty → wartości",
          "Artefakty → podstawowe założenia → wartości"
        ],
        "explanation": "Artefakty są widoczne; podstawowe założenia bywają nieuświadomione.",
        "difficulty": "medium"
      }
    ],
    "open": [
      "Porównaj Scheina, Hatch i górę lodową.",
      "Schein: trzy poziomy; Hatch: dynamiczne powiązania i symbole; góra lodowa: widoczne przejawy i niewidoczny rdzeń."
    ],
    "legacyRecall": false
  },
  {
    "id": "culture-functions",
    "group": "W7",
    "groupTitle": "Kultura organizacyjna i zmiana",
    "title": "Funkcje kultury według Scheina i Sikorskiego",
    "source": "Rozszerzenie kultury · 3.4, strony PDF 18–21",
    "sections": [
      [
        "Integracja wewnętrzna",
        "Wspólny język, granice grupy, zasady statusu i władzy, poczucie bezpieczeństwa i przynależności, reguły nagród i sankcji. Kultura pomaga przewidywać zachowania innych."
      ],
      [
        "Adaptacja zewnętrzna",
        "Wspólne rozumienie misji, celów, metod działania, kryteriów oceny oraz sposobów korygowania działań wobec zmian otoczenia."
      ],
      [
        "Sikorski",
        "Funkcja integracyjna spaja grupę; percepcyjna dostarcza wspólnego sposobu interpretacji świata; adaptacyjna ułatwia dostosowanie. Wspólne interpretacje mogą też ograniczać dostrzeganie nowych informacji."
      ],
      [
        "Dodatkowe funkcje i skutki świadomości kulturowej",
        "Sułkowski wyróżnia także budowanie tożsamości grupowej i stymulowanie zmian przez ujawnianie oraz regulowanie konfliktów. Kultura może oddziaływać na otoczenie przez przekazywanie własnych wzorców i jednocześnie reagować na jego oczekiwania (Zbiegień-Maciąg). W ujęciu Sikorskiego wysoka świadomość wzorców ułatwia krytyczną ocenę własnych interpretacji i dostosowanie do nowych warunków; niska sprzyja stereotypom i próbom wymuszenia zgodności otoczenia z własną kulturą. Silna integracja może więc zarówno wspierać koordynację, jak i tworzyć podziały «my–oni»."
      ],
      [
        "Korzyści i ryzyka silnego wspólnego systemu",
        "Wspólne normy mogą redukować złożoność decyzji, usprawniać przepływ informacji, przyspieszać realizację planów, ograniczać formalną kontrolę i wzmacniać lojalność. Jednocześnie utrwalanie dawnych wzorców sukcesu, izolacja, zbiorowe unikanie odpowiedzialności i zamknięcie na nowe informacje ograniczają adaptację. Przykład: zespół szybko uzgadnia standardowe zamówienia, ale odrzuca ostrzeżenia o zmianie potrzeb klientów. Korzyści z integracji nie eliminują ryzyka konformizmu."
      ]
    ],
    "body": "Wspólny język, granice grupy, zasady statusu i władzy, poczucie bezpieczeństwa i przynależności, reguły nagród i sankcji. Kultura pomaga przewidywać zachowania innych. Wspólne rozumienie misji, celów, metod działania, kryteriów oceny oraz sposobów korygowania działań wobec zmian otoczenia. Funkcja integracyjna spaja grupę; percepcyjna dostarcza wspólnego sposobu interpretacji świata; adaptacyjna ułatwia dostosowanie. Wspólne interpretacje mogą też ograniczać dostrzeganie nowych informacji.",
    "example": "Zespół uzgadnia definicję błędu i sposób reakcji, dzięki czemu wspólnie ocenia wyniki.",
    "trap": "Integracja nie gwarantuje prawidłowej adaptacji.",
    "flashcards": [
      {
        "id": "culture-functions-f1",
        "prompt": "Funkcja percepcyjna",
        "answer": "Wspólny sposób interpretacji rzeczywistości.",
        "explanation": ""
      },
      {
        "id": "culture-functions-f2",
        "prompt": "Adaptacja zewnętrzna",
        "answer": "Uzgodnienie celów i sposobów dostosowania do otoczenia.",
        "explanation": ""
      },
      {
        "id": "culture-functions-f3",
        "prompt": "Integracja wewnętrzna",
        "answer": "Wspólny język, reguły i więzi.",
        "explanation": ""
      }
    ],
    "questions": [
      {
        "id": "culture-functions-1",
        "prompt": "Która funkcja dostarcza wspólnego sposobu interpretacji sytuacji?",
        "answer": "Percepcyjna",
        "options": [
          "Percepcyjna",
          "Wyłącznie finansowa",
          "Techniczna",
          "Formalna"
        ],
        "explanation": "Dotyczy postrzegania i interpretacji."
      },
      {
        "id": "culture-functions-2",
        "prompt": "Uzgodnienie kryteriów oceny strategii wobec zmian rynku wspiera:",
        "answer": "Adaptację zewnętrzną",
        "options": [
          "Adaptację zewnętrzną",
          "Wyłącznie hierarchię",
          "Podział pracy",
          "Wyłącznie socjalizację"
        ],
        "explanation": "Adaptacja wiąże kulturę z otoczeniem."
      },
      {
        "id": "culture-functions-audit-awareness",
        "prompt": "Zespół zauważa, że jego własne normy nie są uniwersalne, i zmienia sposób współpracy z partnerem. Co najbardziej sprzyja temu według Sikorskiego?",
        "answer": "Wysoka świadomość wzorców kulturowych",
        "options": [
          "Wysoka świadomość wzorców kulturowych",
          "Niska świadomość wzorców",
          "Hermetyczność grupy",
          "Bezkrytyczne stosowanie stereotypów"
        ],
        "explanation": "Świadomość ułatwia zdystansowanie się od własnych interpretacji i adaptację.",
        "difficulty": "hard"
      }
    ],
    "open": [
      "Omów integrację, percepcję i adaptację.",
      "Wyjaśnij wspólnotę, interpretację świata i dostosowanie do warunków oraz możliwe ograniczenia."
    ],
    "legacyRecall": false
  },
  {
    "id": "culture-competing",
    "group": "W7",
    "groupTitle": "Kultura organizacyjna i zmiana",
    "title": "Cameron i Quinn: wartości konkurujące",
    "source": "Rozszerzenie kultury · 3.5, strony PDF 34–35",
    "sections": [
      [
        "Dwa wymiary",
        "Elastyczność–stabilność oraz orientacja wewnętrzna–zewnętrzna. Model pomaga zrozumieć napięcia między różnymi kryteriami efektywności."
      ],
      [
        "Cztery typy",
        "Klan podkreśla wspólnotę, mentoring i pracę zespołową. Adhokracja — eksperymentowanie, przedsiębiorczość i innowacje. Hierarchia — formalne reguły, koordynację i stabilność. Rynek — wyniki, konkurencję i pozycję rynkową."
      ],
      [
        "Diagnoza",
        "Typy są idealizacjami; organizacja może łączyć ich elementy. W materiale opis typów i układ podpisów na schemacie nie są spójne, dlatego uczymy się charakterystyk i wymiarów, nie odtwarzamy tego układu graficznego."
      ],
      [
        "Macierz wartości konkurujących i miary sukcesu",
        "Klan = wewnętrzna orientacja i elastyczność (rozwój ludzi, spójność); adhokracja = zewnętrzna orientacja i elastyczność (nowość, eksperymenty); hierarchia = wewnętrzna orientacja i stabilność (niezawodność, sprawność); rynek = zewnętrzna orientacja i stabilność (wynik, pozycja konkurencyjna). To standardowe przyporządkowanie, nie błędny układ podpisów z jednego schematu w materiale. Przykład: kontrola procedur bezpiecznej produkcji i szybkie eksperymentowanie w dziale badań mogą współistnieć."
      ]
    ],
    "body": "Elastyczność–stabilność oraz orientacja wewnętrzna–zewnętrzna. Model pomaga zrozumieć napięcia między różnymi kryteriami efektywności. Klan podkreśla wspólnotę, mentoring i pracę zespołową. Adhokracja — eksperymentowanie, przedsiębiorczość i innowacje. Hierarchia — formalne reguły, koordynację i stabilność. Rynek — wyniki, konkurencję i pozycję rynkową. Typy są idealizacjami; organizacja może łączyć ich elementy. W materiale opis typów i układ podpisów na schemacie nie są spójne, dlatego uczymy się charakterystyk i wymiarów, nie odtwarzamy tego układu graficznego.",
    "example": "Firma badawcza może wspierać eksperymenty w projektach, ale wymagać formalnej kontroli bezpieczeństwa.",
    "trap": "Adhokracja nie oznacza braku odpowiedzialności.",
    "flashcards": [
      {
        "id": "culture-competing-f1",
        "prompt": "Klan",
        "answer": "Wspólnota, mentoring, współpraca.",
        "explanation": ""
      },
      {
        "id": "culture-competing-f2",
        "prompt": "Adhokracja",
        "answer": "Innowacyjność, eksperymenty, przedsiębiorczość.",
        "explanation": ""
      },
      {
        "id": "culture-competing-f3",
        "prompt": "Hierarchia a rynek",
        "answer": "Reguły i stabilność kontra wyniki i konkurencja.",
        "explanation": ""
      },
      {
        "id": "culture-competing-final-quadrants",
        "prompt": "Cameron i Quinn: zewnętrzna orientacja + elastyczność",
        "answer": "Adhokracja.",
        "explanation": "Szczegóły i przykład znajdują się w lekcji."
      }
    ],
    "questions": [
      {
        "id": "culture-competing-1",
        "prompt": "Który typ akcentuje eksperymentowanie?",
        "answer": "Adhokracja",
        "options": [
          "Adhokracja",
          "Hierarchia",
          "Klan",
          "Rynek"
        ],
        "explanation": "Adhokracja ceni innowacyjność i elastyczność."
      },
      {
        "id": "culture-competing-2",
        "prompt": "Który typ akcentuje formalne reguły i koordynację?",
        "answer": "Hierarchia",
        "options": [
          "Hierarchia",
          "Adhokracja",
          "Klan",
          "Rynek"
        ],
        "explanation": "Hierarchia opiera się na przewidywalności i regułach."
      },
      {
        "id": "culture-competing-audit-axes",
        "prompt": "Organizacja ceni szybkie eksperymenty, ale głównym kryterium sukcesu jest wynik na tle konkurencji. Która kombinacja opisuje typ rynku, a nie adhokrację?",
        "answer": "Orientacja zewnętrzna i stabilność/kontrola",
        "options": [
          "Orientacja zewnętrzna i stabilność/kontrola",
          "Orientacja zewnętrzna i elastyczność",
          "Orientacja wewnętrzna i stabilność/kontrola",
          "Orientacja wewnętrzna i elastyczność"
        ],
        "explanation": "W modelu Cameron–Quinn oba typy są zorientowane zewnętrznie, ale rynek kładzie nacisk na stabilność i kontrolę.",
        "difficulty": "hard"
      }
    ],
    "open": [
      "Porównaj cztery typy Camerona i Quinna.",
      "Klan — ludzie; adhokracja — innowacje; hierarchia — reguły; rynek — wyniki i konkurencja."
    ],
    "legacyRecall": false,
    "extraOpen": [
      [
        "Odtwórz macierz Cameron–Quinn i podaj kryterium sukcesu każdego typu.",
        "Wewnętrzna/elastyczna: klan, rozwój ludzi. Zewnętrzna/elastyczna: adhokracja, innowacja. Wewnętrzna/stabilna: hierarchia, niezawodność. Zewnętrzna/stabilna: rynek, wynik i konkurencyjność."
      ]
    ]
  },
  {
    "id": "culture-trompenaars",
    "group": "W7",
    "groupTitle": "Kultura organizacyjna i zmiana",
    "title": "Trompenaars i Hampden-Turner: cztery kultury",
    "source": "Rozszerzenie kultury · 3.5, strony PDF 30–33",
    "sections": [
      [
        "Osie",
        "Egalitaryzm–hierarchia oraz orientacja na osobę–zadanie. Rodzina łączy hierarchię z orientacją osobową; wieża Eiffla hierarchię z zadaniem."
      ],
      [
        "Dwa pozostałe typy",
        "Pocisk sterowany to egalitarny model zadaniowy, nastawiony na cel i zespoły specjalistów. Inkubator jest egalitarny i osobowy, wspiera rozwój oraz twórczość jednostek."
      ],
      [
        "Konsekwencje",
        "Rodzina opiera się na osobistych więziach i autorytecie; wieża na rolach i procedurach; pocisk na czasowych projektach; inkubator na autonomii. Każdy typ wiąże się z innymi sposobami motywowania i zmian."
      ],
      [
        "Motywowanie, awans i zmiana w czterech typach",
        "W rodzinie znaczenie mają osobiste więzi, uznanie i autorytet lidera; zmiana często płynie od góry. Wieża Eiffla premiuje kwalifikacje i jasno określone role, a reorganizacja wymaga zmiany reguł. Pocisk sterowany skupia specjalistów wokół mierzalnego celu, premiuje rezultat projektu i pozwala szybko zmieniać zespoły. Inkubator ceni twórczy rozwój i swobodę działania, a wpływ wynika z kompetencji i inspiracji. Nie myl osobowego inkubatora z zadaniowym pociskiem."
      ]
    ],
    "body": "Egalitaryzm–hierarchia oraz orientacja na osobę–zadanie. Rodzina łączy hierarchię z orientacją osobową; wieża Eiffla hierarchię z zadaniem. Pocisk sterowany to egalitarny model zadaniowy, nastawiony na cel i zespoły specjalistów. Inkubator jest egalitarny i osobowy, wspiera rozwój oraz twórczość jednostek. Rodzina opiera się na osobistych więziach i autorytecie; wieża na rolach i procedurach; pocisk na czasowych projektach; inkubator na autonomii. Każdy typ wiąże się z innymi sposobami motywowania i zmian.",
    "example": "Interdyscyplinarny zespół realizujący czasowy projekt przypomina pocisk sterowany.",
    "trap": "Rodzina nie jest egalitarna tylko dlatego, że relacje są bliskie.",
    "flashcards": [
      {
        "id": "culture-trompenaars-f1",
        "prompt": "Rodzina",
        "answer": "Hierarchia i osoba.",
        "explanation": ""
      },
      {
        "id": "culture-trompenaars-f2",
        "prompt": "Wieża Eiffla",
        "answer": "Hierarchia i zadanie.",
        "explanation": ""
      },
      {
        "id": "culture-trompenaars-f3",
        "prompt": "Pocisk sterowany i inkubator",
        "answer": "Egalitaryzm; odpowiednio zadanie i osoba.",
        "explanation": ""
      }
    ],
    "questions": [
      {
        "id": "culture-trompenaars-1",
        "prompt": "Hierarchia i orientacja zadaniowa to:",
        "answer": "Wieża Eiffla",
        "options": [
          "Wieża Eiffla",
          "Rodzina",
          "Inkubator",
          "Pocisk sterowany"
        ],
        "explanation": "Formalne role i obowiązki."
      },
      {
        "id": "culture-trompenaars-2",
        "prompt": "Egalitaryzm i zadanie to:",
        "answer": "Pocisk sterowany",
        "options": [
          "Pocisk sterowany",
          "Wieża Eiffla",
          "Rodzina",
          "Inkubator"
        ],
        "explanation": "Zespoły skupiają się na celu."
      },
      {
        "id": "culture-trompenaars-audit-incubator",
        "prompt": "Samodzielny rozwój twórczy specjalistów jest celem, a wpływ wynika z inspiracji i kompetencji. Który typ Trompenaarsa i Hampden-Turnera?",
        "answer": "Inkubator",
        "options": [
          "Inkubator",
          "Pocisk sterowany",
          "Wieża Eiffla",
          "Rodzina"
        ],
        "explanation": "Inkubator łączy egalitaryzm i orientację na osobę; pocisk jest egalitarny, ale zadaniowy.",
        "difficulty": "hard"
      }
    ],
    "open": [
      "Omów cztery typy Trompenaarsa i Hampden-Turnera.",
      "Dwie osie, cztery kombinacje, cechy przywództwa, ról i motywowania."
    ],
    "legacyRecall": false
  },
  {
    "id": "culture-sikorski",
    "group": "W7",
    "groupTitle": "Kultura organizacyjna i zmiana",
    "title": "Sikorski: dysonans kulturowy i relacje",
    "source": "Rozszerzenie kultury · 3.5, strony PDF 33–34",
    "sections": [
      [
        "Dysonans kulturowy",
        "Różnice między wzorami myślenia i działania. Model zestawia akceptację lub odrzucenie dysonansu z relacjami antagonistycznymi lub nieantagonistycznymi."
      ],
      [
        "Rywalizacja i dominacja",
        "Rywalizacja: akceptacja różnic przy antagonistycznych relacjach. Dominacja: brak akceptacji różnic przy antagonistycznych relacjach; wspólny wzorzec dominuje."
      ],
      [
        "Współdziałanie i adaptacja",
        "Współdziałanie: akceptacja różnic i nieantagonistyczne relacje. Adaptacja: nieantagonistyczne relacje przy dążeniu do wspólnych wzorców i formalnych celów."
      ],
      [
        "Heterogeniczność a wspólne cele",
        "Rywalizacja dopuszcza odmienne wzory, ale prowadzi do konkurowania subkultur; dominacja podporządkowuje różnice jednemu wzorcowi. Współdziałanie dopuszcza różnorodność, autonomię i współpracę. Adaptacja polega na uzgadnianiu wspólnych reguł dla sprawnego działania organizacji, bez konieczności przyjęcia każdego wcześniejszego nawyku pracowników. Przykład: przy połączeniu działów wspólne uzgodnienie zasad obsługi klienta różni się od narzucenia wszystkich zwyczajów jednego działu drugiemu."
      ]
    ],
    "body": "Różnice między wzorami myślenia i działania. Model zestawia akceptację lub odrzucenie dysonansu z relacjami antagonistycznymi lub nieantagonistycznymi. Rywalizacja: akceptacja różnic przy antagonistycznych relacjach. Dominacja: brak akceptacji różnic przy antagonistycznych relacjach; wspólny wzorzec dominuje. Współdziałanie: akceptacja różnic i nieantagonistyczne relacje. Adaptacja: nieantagonistyczne relacje przy dążeniu do wspólnych wzorców i formalnych celów.",
    "example": "Różne zespoły zachowują własne metody, a zarazem współpracują bez konfliktu — przykład współdziałania.",
    "trap": "Akceptacja różnic nie oznacza automatycznie rywalizacji.",
    "flashcards": [
      {
        "id": "culture-sikorski-f1",
        "prompt": "Dysonans kulturowy",
        "answer": "Różnice we wzorcach myślenia i działania.",
        "explanation": ""
      },
      {
        "id": "culture-sikorski-f2",
        "prompt": "Współdziałanie",
        "answer": "Akceptacja dysonansu i relacje nieantagonistyczne.",
        "explanation": ""
      },
      {
        "id": "culture-sikorski-f3",
        "prompt": "Dominacja",
        "answer": "Brak akceptacji dysonansu i relacje antagonistyczne.",
        "explanation": ""
      }
    ],
    "questions": [
      {
        "id": "culture-sikorski-1",
        "prompt": "Akceptacja różnic i nieantagonistyczne relacje oznaczają:",
        "answer": "Współdziałanie",
        "options": [
          "Współdziałanie",
          "Dominację",
          "Rywalizację",
          "Adaptację"
        ],
        "explanation": "Współdziałanie dopuszcza różnorodność."
      },
      {
        "id": "culture-sikorski-2",
        "prompt": "Brak akceptacji dysonansu i antagonistyczne relacje oznaczają:",
        "answer": "Dominację",
        "options": [
          "Dominację",
          "Adaptację",
          "Współdziałanie",
          "Rywalizację"
        ],
        "explanation": "Takie są dwa wymiary dominacji w modelu."
      },
      {
        "id": "culture-sikorski-audit-adapt",
        "prompt": "Po połączeniu działów pracownicy bez konfliktu uzgadniają jednolite standardy dla wspólnego celu. Który typ relacji najtrafniej opisuje dążenie do wspólnych wzorców?",
        "answer": "Adaptacja",
        "options": [
          "Adaptacja",
          "Współdziałanie zachowujące różnice",
          "Rywalizacja",
          "Dominacja"
        ],
        "explanation": "Adaptacja łączy nieantagonistyczne relacje z dążeniem do wspólnych zasad; współdziałanie akceptuje trwałą różnorodność.",
        "difficulty": "hard"
      }
    ],
    "open": [
      "Porównaj cztery typy Sikorskiego.",
      "Dwie osie: akceptacja dysonansu oraz charakter relacji. Wyjaśnij każdą kombinację."
    ],
    "legacyRecall": false
  },
  {
    "id": "culture-peters-deal",
    "group": "W7",
    "groupTitle": "Kultura organizacyjna i zmiana",
    "title": "Peters, Deal i Kennedy: wyniki, ryzyko i informacja",
    "source": "Rozszerzenie kultury · 3.5, strony PDF 36–41",
    "sections": [
      [
        "Peters",
        "Innowacja łączy orientację zewnętrzną i jakościową; działanie — zewnętrzną i ilościową; harmonia — wewnętrzną i jakościową; kontrola — wewnętrzną i ilościową. Innowacja sprzyja zmianom, działanie premiuje wyniki, harmonia współpracę, kontrola przewidywalność."
      ],
      [
        "Deal i Kennedy",
        "Dwa wymiary to poziom ryzyka i szybkość informacji zwrotnej. Opisane typy to kultura indywidualistów, hazardzistów (pracuj ciężko i baw się), rutyniarzy i zrównoważona. Pierwsza akcentuje sukces i ryzyko, druga intensywność działań i kontakty, trzecia procedury, czwarta długofalowe planowanie."
      ],
      [
        "Uwaga do materiału",
        "W opisie typów i podpisach schematu Deal–Kennedy występuje niespójność. Nie przypisujemy w tym kursie ćwiartek na podstawie tego schematu. Zapamiętaj kryteria oraz charakterystyki."
      ],
      [
        "Ryzyko i szybkość feedbacku — cztery przypadki",
        "W standardowym modelu Deala i Kennedy’ego indywidualiści (tough-guy/macho) działają przy dużym ryzyku i szybkim feedbacku; hazardziści w nazewnictwie materiału (work hard/play hard) przy mniejszym ryzyku i szybkim feedbacku; zrównoważona (bet-your-company) przy dużym ryzyku i powolnym feedbacku; rutyniarze (process) przy mniejszym ryzyku i powolnym feedbacku. Polska etykieta hazardziści bywa myląca — rozstrzygają opis i obie osie. Uwaga: źródłowy schemat ma niespójne podpisy, więc nie odtwarzamy jego błędu."
      ],
      [
        "Korzyści i słabości typów Petersa",
        "Innowacja ułatwia przyjmowanie nowości, lecz może prowadzić do chaosu. Działanie sprzyja szybkim wynikom, lecz może utrudniać delegowanie i otwartą rozmowę o błędach. Kontrola zwiększa przewidywalność przy stabilnych zadaniach, lecz może ograniczać eksperymenty. Harmonia wspiera rozwój zespołu i komunikację, ale nadmierne skupienie na wnętrzu utrudnia zmianę. Dla każdej organizacji oceniaj dopasowanie, a nie samą nazwę typu."
      ]
    ],
    "body": "Innowacja łączy orientację zewnętrzną i jakościową; działanie — zewnętrzną i ilościową; harmonia — wewnętrzną i jakościową; kontrola — wewnętrzną i ilościową. Innowacja sprzyja zmianom, działanie premiuje wyniki, harmonia współpracę, kontrola przewidywalność. Dwa wymiary to poziom ryzyka i szybkość informacji zwrotnej. Opisane typy to kultura indywidualistów, hazardzistów (pracuj ciężko i baw się), rutyniarzy i zrównoważona. Pierwsza akcentuje sukces i ryzyko, druga intensywność działań i kontakty, trzecia procedury, czwarta długofalowe planowanie. W opisie typów i podpisach schematu Deal–Kennedy występuje niespójność. Nie przypisujemy w tym kursie ćwiartek na podstawie tego schematu. Zapamiętaj kryteria oraz charakterystyki.",
    "example": "Zespół oceniany wyłącznie za wynik przypomina kulturę działania w typologii Petersa.",
    "trap": "Nie utożsamiaj dwóch typologii tylko dlatego, że obie dotyczą wyników.",
    "flashcards": [
      {
        "id": "culture-peters-deal-f1",
        "prompt": "Osie Petersa",
        "answer": "Orientacja wewnętrzna–zewnętrzna, podejście jakościowe–ilościowe.",
        "explanation": ""
      },
      {
        "id": "culture-peters-deal-f2",
        "prompt": "Osie Deal–Kennedy",
        "answer": "Ryzyko i szybkość informacji zwrotnej.",
        "explanation": ""
      },
      {
        "id": "culture-peters-deal-f3",
        "prompt": "Kultura rutyniarzy",
        "answer": "Procedury, dokumentowanie, solidność i proces.",
        "explanation": ""
      },
      {
        "id": "culture-peters-deal-final-risk-feedback",
        "prompt": "Deal i Kennedy: wysokie ryzyko, wolny feedback",
        "answer": "Kultura zrównoważona (bet-your-company).",
        "explanation": "Szczegóły i przykład znajdują się w lekcji."
      }
    ],
    "questions": [
      {
        "id": "culture-peters-deal-1",
        "prompt": "Jakie kryteria stosują Deal i Kennedy?",
        "answer": "Ryzyko i szybkość informacji zwrotnej",
        "options": [
          "Ryzyko i szybkość informacji zwrotnej",
          "Centralizacja i formalizacja",
          "Osoba i zadanie",
          "Władza i wynagrodzenie"
        ],
        "explanation": "Model opiera się na ryzyku i feedbacku."
      },
      {
        "id": "culture-peters-deal-2",
        "prompt": "Orientacja wewnętrzna i jakościowa w modelu Petersa to:",
        "answer": "Harmonia",
        "options": [
          "Harmonia",
          "Działanie",
          "Innowacja",
          "Kontrola"
        ],
        "explanation": "Harmonia akcentuje ludzi i współpracę."
      },
      {
        "id": "culture-peters-deal-audit-risk",
        "prompt": "W branży duże nakłady są ryzykowne, a o powodzeniu projektu wiadomo dopiero po kilku latach. Jaki typ Deala i Kennedy’ego?",
        "answer": "Bet-your-company (zrównoważona w terminologii lekcji)",
        "options": [
          "Bet-your-company (zrównoważona w terminologii lekcji)",
          "Tough-guy/macho (indywidualiści)",
          "Work hard/play hard",
          "Process (rutyniarze)"
        ],
        "explanation": "Duże ryzyko i powolne sprzężenie zwrotne wyznaczają typ bet-your-company.",
        "difficulty": "hard"
      }
    ],
    "open": [
      "Porównaj kryteria Petersa i Deal–Kennedy.",
      "Peters: orientacja i podejście jakościowe/ilościowe; Deal–Kennedy: ryzyko i tempo feedbacku."
    ],
    "legacyRecall": false,
    "extraOpen": [
      [
        "Porównaj cztery typy Deala i Kennedy’ego na podstawie ryzyka i szybkości informacji zwrotnej.",
        "Duże ryzyko/szybki feedback: tough-guy; małe/szybki: work hard/play hard; duże/wolny: bet-your-company; małe/wolny: process. Polskie nazwy mogą być mylące; najważniejsze są osie."
      ]
    ]
  },
  {
    "id": "culture-three-axis",
    "group": "W7",
    "groupTitle": "Kultura organizacyjna i zmiana",
    "title": "Sułkowski: osiem typów kultury",
    "source": "Rozszerzenie kultury · 3.5, strony PDF 41–44",
    "sections": [
      [
        "Trzy wymiary",
        "Indywidualizm–kolektywizm, hierarchia–równość oraz wysoka–niska tolerancja niepewności. Dwie wartości na każdej z trzech osi dają osiem kombinacji."
      ],
      [
        "Typy indywidualistyczne",
        "Skostniałe kierowanie: hierarchia i niska tolerancja; indywidualne korzyści: równość i niska tolerancja; przywództwo transformacyjne: hierarchia i wysoka tolerancja; śmiałkowie: równość i wysoka tolerancja."
      ],
      [
        "Typy kolektywistyczne",
        "Stabilizator: hierarchia i niska tolerancja; konserwatywna wspólnota: równość i niska tolerancja; prężne zespoły: hierarchia i wysoka tolerancja; dynamiczna wspólnota: równość i wysoka tolerancja. Typy idealne nie są oceną pracowników."
      ],
      [
        "Osiem typów w praktyce — indywidualizm",
        "Skostniałe kierowanie łączy centralną władzę z ochroną dotychczasowych reguł; indywidualne korzyści — osobiste interesy z bardziej rozproszonym wpływem i ostrożnością. Przywództwo transformacyjne dopuszcza zmiany, ale skupia ich inicjowanie w rękach lidera. Śmiałkowie łączą autonomię jednostki, równość i gotowość do eksperymentów. Przykładowo grupa specjalistów samodzielnie rozwijających innowacje odpowiada ostatniemu typowi lepiej niż organizacja zależna od wizji jednego przywódcy."
      ],
      [
        "Osiem typów w praktyce — kolektywizm",
        "Stabilizator chroni wspólnotę, tradycję i hierarchię; konserwatywna wspólnota chroni wspólne interesy przy bardziej egalitarnych relacjach. Prężne zespoły łączą orientację grupową i otwartość na zmianę z hierarchicznym układem wpływu. Dynamiczna wspólnota stawia na współpracę, decentralizację i inicjatywy oddolne. Zespół, w którym sukcesy grupy są nagradzane, a decyzje o kierunku nadal podejmuje centrala, może odpowiadać prężnym zespołom, nie dynamicznej wspólnocie."
      ]
    ],
    "body": "Indywidualizm–kolektywizm, hierarchia–równość oraz wysoka–niska tolerancja niepewności. Dwie wartości na każdej z trzech osi dają osiem kombinacji. Skostniałe kierowanie: hierarchia i niska tolerancja; indywidualne korzyści: równość i niska tolerancja; przywództwo transformacyjne: hierarchia i wysoka tolerancja; śmiałkowie: równość i wysoka tolerancja. Stabilizator: hierarchia i niska tolerancja; konserwatywna wspólnota: równość i niska tolerancja; prężne zespoły: hierarchia i wysoka tolerancja; dynamiczna wspólnota: równość i wysoka tolerancja. Typy idealne nie są oceną pracowników.",
    "example": "Zespoły współpracują, mają autonomię i akceptują eksperymenty — przypomina dynamiczną wspólnotę.",
    "trap": "Nie myl kolektywizmu z hierarchią; to niezależne osie.",
    "flashcards": [
      {
        "id": "culture-three-axis-f1",
        "prompt": "Trzy osie Sułkowskiego",
        "answer": "Indywidualizm/kolektywizm, hierarchia/równość, tolerancja niepewności.",
        "explanation": ""
      },
      {
        "id": "culture-three-axis-f2",
        "prompt": "Dynamiczna wspólnota",
        "answer": "Kolektywizm, równość, wysoka tolerancja.",
        "explanation": ""
      },
      {
        "id": "culture-three-axis-f3",
        "prompt": "Stabilizator",
        "answer": "Kolektywizm, hierarchia, niska tolerancja.",
        "explanation": ""
      },
      {
        "id": "culture-three-axis-final-dynamic-community",
        "prompt": "Dynamiczna wspólnota — trzy osie",
        "answer": "Kolektywizm, równość, wysoka tolerancja niepewności.",
        "explanation": "Szczegóły i przykład znajdują się w lekcji."
      }
    ],
    "questions": [
      {
        "id": "culture-three-axis-1",
        "prompt": "Ile kombinacji tworzą trzy dwuwartościowe osie?",
        "answer": "8",
        "options": [
          "8",
          "3",
          "6",
          "9"
        ],
        "explanation": "2 × 2 × 2 = 8."
      },
      {
        "id": "culture-three-axis-2",
        "prompt": "Kolektywizm, równość i wysoka tolerancja to:",
        "answer": "Dynamiczna wspólnota",
        "options": [
          "Dynamiczna wspólnota",
          "Stabilizator",
          "Skostniałe kierowanie",
          "Indywidualne korzyści"
        ],
        "explanation": "Te trzy wartości definiują ten typ."
      },
      {
        "id": "culture-three-axis-audit-teams",
        "prompt": "W typologii Sułkowskiego pracownicy działają zespołowo, akceptują niepewność, lecz kierunek zmian ustala centralna władza. Który typ?",
        "answer": "Prężne zespoły",
        "options": [
          "Prężne zespoły",
          "Dynamiczna wspólnota",
          "Stabilizator",
          "Śmiałkowie"
        ],
        "explanation": "Kolektywizm, hierarchia i wysoka tolerancja niepewności odpowiadają prężnym zespołom.",
        "difficulty": "hard"
      }
    ],
    "open": [
      "Wymień osiem typów i wyjaśnij osie.",
      "Cztery typy indywidualistyczne i cztery kolektywistyczne, połączenia hierarchii/równości i tolerancji niepewności."
    ],
    "legacyRecall": false,
    "extraOpen": [
      [
        "Jak z trzech dwuwartościowych osi powstaje osiem kultur Sułkowskiego? Podaj dwa przykłady różniące się hierarchią.",
        "2×2×2=8; np. prężne zespoły: kolektywizm, hierarchia, wysoka tolerancja niepewności; dynamiczna wspólnota: kolektywizm, równość, wysoka tolerancja."
      ]
    ]
  },
  {
    "id": "culture-change-models",
    "group": "W7",
    "groupTitle": "Kultura organizacyjna i zmiana",
    "title": "Modele zmian: podejście systemowe, OD i Dyer",
    "source": "Rozszerzenie kultury · 4.1–4.2, strony PDF 52–63",
    "sections": [
      [
        "Trzy nurty",
        "Systemowy traktuje strukturę, technologię i ludzi jako powiązane elementy (Leavitt). Behawioralny akcentuje planowany rozwój organizacji (OD), postawy, relacje i rozwój kadr. Zintegrowany łączy strategię, kompetencje, uczenie się i udział ludzi."
      ],
      [
        "Kilmann",
        "Ujawnienie norm, wyznaczenie kierunku, ustalenie nowych norm, rozpoznanie luki i jej eliminacja. Zmiana może być dobrowolna lub przymusowa, radykalna lub ewolucyjna, reaktywna lub proaktywna, regresywna, adaptacyjna lub innowacyjna."
      ],
      [
        "Dyer",
        "Stare wzorce prowadzą do kryzysu; symbole tracą wiarygodność; pojawiają się nowe wzory; dochodzi do konfliktu; skuteczne nowe orientacje uzyskują akceptację; powstają nowe symbole i rytuały. Kolejny kryzys może rozpocząć nowy cykl."
      ],
      [
        "Model 7S i wzajemna zgodność elementów",
        "Standardowy model 7S obejmuje strategy (strategię), structure (strukturę), systems (systemy), shared values (wspólne wartości), style (styl kierowania), staff (ludzi) i skills (umiejętności). Materiał książkowy stosuje odmienną polską listę: strategia, struktura, systemy, symbole, społeczność, styl przywództwa, skuteczność zarządzania. Rozpoznawaj obie konwencje, nie utożsamiaj mechanicznie symboli z wartościami ani skuteczności z umiejętnościami. W obu ujęciach istotne jest dopasowanie elementów, np. szkolenie ludzi i zmiana nagród wraz z nową strategią."
      ]
    ],
    "body": "Systemowy traktuje strukturę, technologię i ludzi jako powiązane elementy (Leavitt). Behawioralny akcentuje planowany rozwój organizacji (OD), postawy, relacje i rozwój kadr. Zintegrowany łączy strategię, kompetencje, uczenie się i udział ludzi. Ujawnienie norm, wyznaczenie kierunku, ustalenie nowych norm, rozpoznanie luki i jej eliminacja. Zmiana może być dobrowolna lub przymusowa, radykalna lub ewolucyjna, reaktywna lub proaktywna, regresywna, adaptacyjna lub innowacyjna. Stare wzorce prowadzą do kryzysu; symbole tracą wiarygodność; pojawiają się nowe wzory; dochodzi do konfliktu; skuteczne nowe orientacje uzyskują akceptację; powstają nowe symbole i rytuały. Kolejny kryzys może rozpocząć nowy cykl.",
    "example": "Nowa technologia wymaga zmiany zadań, kompetencji i sposobu współpracy.",
    "trap": "Model faz nie jest nieodwracalnym harmonogramem.",
    "flashcards": [
      {
        "id": "culture-change-models-f1",
        "prompt": "OD",
        "answer": "Planowany rozwój organizacji i jakości relacji.",
        "explanation": ""
      },
      {
        "id": "culture-change-models-f2",
        "prompt": "Kilmann",
        "answer": "Ujawnienie norm, kierunek, nowe normy, luka, eliminacja luki.",
        "explanation": ""
      },
      {
        "id": "culture-change-models-f3",
        "prompt": "Dyer",
        "answer": "Cykl kryzysu, konfliktu wzorców i akceptacji nowych orientacji.",
        "explanation": ""
      },
      {
        "id": "culture-change-models-final-seven-s",
        "prompt": "Standardowe 7S",
        "answer": "Strategia, struktura, systemy, wspólne wartości, styl, ludzie, umiejętności.",
        "explanation": "Szczegóły i przykład znajdują się w lekcji."
      }
    ],
    "questions": [
      {
        "id": "culture-change-models-1",
        "prompt": "Który nurt skupia się na rozwoju postaw i relacji?",
        "answer": "Behawioralny OD",
        "options": [
          "Behawioralny OD",
          "Wyłącznie ilościowy",
          "Klasyczny",
          "Wyłącznie techniczny"
        ],
        "explanation": "OD akcentuje ludzi i relacje."
      },
      {
        "id": "culture-change-models-2",
        "prompt": "Co poprzedza eliminację luki u Kilmannа?",
        "answer": "Identyfikacja luki",
        "options": [
          "Identyfikacja luki",
          "Zamrożenie bez diagnozy",
          "Wybór logo",
          "Pomiar kosztu skali"
        ],
        "explanation": "Najpierw rozpoznaje się rozbieżność."
      },
      {
        "id": "culture-change-models-audit-7s",
        "prompt": "W standardowym 7S firma zmienia strategię, ale zaniedbuje kompetencje pracowników. Który element wymaga bezpośrednio uzupełnienia?",
        "answer": "Skills",
        "options": [
          "Skills",
          "Structure",
          "Shared values",
          "Systems"
        ],
        "explanation": "Skills oznacza umiejętności; staff oznacza ludzi, a systems procesy i systemy.",
        "difficulty": "medium"
      }
    ],
    "open": [
      "Porównaj modele Lewina, Dyera i Kilmanna.",
      "Lewin — trzy etapy, Dyer — cykl konfliktu i stabilizacji, Kilmann — normy i luka."
    ],
    "legacyRecall": false,
    "extraOpen": [
      [
        "Wymień siedem elementów standardowego 7S i wyjaśnij, dlaczego sama zmiana strategii nie wystarcza.",
        "Strategy, structure, systems, shared values, style, staff, skills. Elementy powinny być spójne, np. strategia innowacji wymaga kompetencji, odpowiednich nagród i stylu kierowania."
      ]
    ]
  },
  {
    "id": "culture-life-tools",
    "group": "W7",
    "groupTitle": "Kultura organizacyjna i zmiana",
    "title": "Rozwój kultury i narzędzia jej kształtowania",
    "source": "Rozszerzenie kultury · 4.3–4.5, strony PDF 63–70",
    "sections": [
      [
        "Fazy Gagliardiego",
        "Formułowanie założeń, rozwój, funkcjonowanie i dojrzałość. Założyciel wnosi wizję, grupa konfrontuje ją z doświadczeniem, wartości stabilizują się, a dojrzała kultura może utrwalać status quo."
      ],
      [
        "Narzędzia",
        "Redefinicja wartości, norm, symboli i misji; zmiana komunikacji, władzy, opisów stanowisk, szkoleń, motywacji i selekcji. Czerska grupuje metody w zarządzanie ludźmi, rozwiązania organizacyjne i pracę kierownika."
      ],
      [
        "Społeczne uwarunkowania",
        "Zmiana wymaga udziału ludzi, komunikacji i konsekwencji lidera. Kaskadowość oznacza przykład płynący z góry; zmiana zachowania i norm wymaga czasu. Nie można w pełni kontrolować wszystkich skutków kulturowych."
      ]
    ],
    "body": "Formułowanie założeń, rozwój, funkcjonowanie i dojrzałość. Założyciel wnosi wizję, grupa konfrontuje ją z doświadczeniem, wartości stabilizują się, a dojrzała kultura może utrwalać status quo. Redefinicja wartości, norm, symboli i misji; zmiana komunikacji, władzy, opisów stanowisk, szkoleń, motywacji i selekcji. Czerska grupuje metody w zarządzanie ludźmi, rozwiązania organizacyjne i pracę kierownika. Zmiana wymaga udziału ludzi, komunikacji i konsekwencji lidera. Kaskadowość oznacza przykład płynący z góry; zmiana zachowania i norm wymaga czasu. Nie można w pełni kontrolować wszystkich skutków kulturowych.",
    "example": "Kierownictwo samo stosuje nowe zasady feedbacku, a system nagród je wspiera.",
    "trap": "Nie myl faz rozwoju kultury z trzema strategiami zmiany Gagliardiego.",
    "flashcards": [
      {
        "id": "culture-life-tools-f1",
        "prompt": "Fazy rozwoju Gagliardiego",
        "answer": "Założenia, rozwój, funkcjonowanie, dojrzałość.",
        "explanation": ""
      },
      {
        "id": "culture-life-tools-f2",
        "prompt": "Kaskadowość",
        "answer": "Przykład zmiany płynie od kadry kierowniczej.",
        "explanation": ""
      },
      {
        "id": "culture-life-tools-f3",
        "prompt": "Narzędzia korekty",
        "answer": "HR, rozwiązania organizacyjne i praca kierownika.",
        "explanation": ""
      }
    ],
    "questions": [
      {
        "id": "culture-life-tools-1",
        "prompt": "Który etap rozwoju kultury wiąże się z silną stabilizacją wartości?",
        "answer": "Dojrzałość",
        "options": [
          "Dojrzałość",
          "Formułowanie założeń",
          "Początkowy dobór zespołu",
          "Rozmrożenie"
        ],
        "explanation": "Dojrzała kultura może bronić status quo."
      },
      {
        "id": "culture-life-tools-2",
        "prompt": "Kaskadowość zmian oznacza:",
        "answer": "Przykład płynący z góry",
        "options": [
          "Przykład płynący z góry",
          "Wyłącznie zmianę logo",
          "Zakaz uczenia się liderów",
          "Brak udziału kierownictwa"
        ],
        "explanation": "Kierownicy powinni sami stosować nowe wzorce."
      }
    ],
    "open": [
      "Omów fazy Gagliardiego i narzędzia kształtowania kultury.",
      "Cztery fazy rozwoju, wartości i normy, HR, struktura, komunikacja, praktyka kierownika."
    ],
    "legacyRecall": false
  },
  {
    "id": "culture-reactions",
    "group": "W7",
    "groupTitle": "Kultura organizacyjna i zmiana",
    "title": "Reakcje pracowników i jawność oporu",
    "source": "Rozszerzenie kultury · 4.6–4.7, strony PDF 71–75",
    "sections": [
      [
        "Krzywa okresu przejściowego",
        "W modelu Hopsona opisywane są unieruchomienie, minimalizacja, obniżenie nastroju, akceptacja, testowanie, poszukiwanie znaczenia i internalizacja. To model opisowy, nie obowiązkowa kolejność doświadczeń każdej osoby."
      ],
      [
        "Postawy i zachowania",
        "Można rozróżnić przeciwników, tradycjonalistów, obojętnych, widzów i amatorów zmian. Nastawienie wewnętrzne nie musi być identyczne z działaniem na zewnątrz."
      ],
      [
        "O’Connor i Sikorski",
        "Opór czynny utrudnia zmianę, bierny polega na powstrzymywaniu się od działań. O’Connor rozróżnia opór świadomy/nieświadomy oraz jawny/ukryty: sabotażysta — świadomy ukryty, oponent — świadomy jawny, osoba tkwiąca w miejscu — nieświadomy ukryty, typ określany jako zombi — nieświadomy jawny. Nazwy odnoszą się do modelu zachowań, nie etykiet ludzi."
      ],
      [
        "Umiejscowienie kontroli i reakcje na zmianę",
        "Wewnętrzne umiejscowienie kontroli oznacza przekonanie, że własne działania mają wpływ na wyniki; zewnętrzne — silniejszą zależność wyników od innych ludzi, przypadku lub okoliczności. Nie są to sztywne typy i nie przesądzają o akceptacji zmian. Materiał zawiera niespójne zdanie zamieniające te określenia; zapamiętaj ich znaczenie, nie kolejność zdań. Reakcje mogą obejmować entuzjazm, uczenie się i nadzieję, ale też nieufność, stres, dezorientację i utratę poczucia bezpieczeństwa."
      ],
      [
        "Macierz reakcji na zmianę kulturową",
        "W ujęciu Sułkowskiego inspirowanym Mertonem konformizm oznacza przyjęcie nowych celów i wartości, rytualizm — deklarowaną akceptację celów przy zachowaniu dawnych wzorców, innowacja — proponowanie alternatywnych rozwiązań zamiast bezkrytycznej akceptacji nowych wzorców. Wycofanie i rebelia wiążą się z odrzucaniem zmiany, odpowiednio przez bierność i jawny sprzeciw. Źródłowy diagram i opis innowacji są niespójne; ucz się charakterystyk opisowych. Nie przypisuj reakcji automatycznie na podstawie wieku czy stażu."
      ]
    ],
    "body": "W modelu Hopsona opisywane są unieruchomienie, minimalizacja, obniżenie nastroju, akceptacja, testowanie, poszukiwanie znaczenia i internalizacja. To model opisowy, nie obowiązkowa kolejność doświadczeń każdej osoby. Można rozróżnić przeciwników, tradycjonalistów, obojętnych, widzów i amatorów zmian. Nastawienie wewnętrzne nie musi być identyczne z działaniem na zewnątrz. Opór czynny utrudnia zmianę, bierny polega na powstrzymywaniu się od działań. O’Connor rozróżnia opór świadomy/nieświadomy oraz jawny/ukryty: sabotażysta — świadomy ukryty, oponent — świadomy jawny, osoba tkwiąca w miejscu — nieświadomy ukryty, typ określany jako zombi — nieświadomy jawny. Nazwy odnoszą się do modelu zachowań, nie etykiet ludzi.",
    "example": "Pracownik otwarcie przedstawia argumenty o ryzyku błędów; warto je przeanalizować.",
    "trap": "Jawny opór nie musi być destrukcyjny.",
    "flashcards": [
      {
        "id": "culture-reactions-f1",
        "prompt": "Opór czynny",
        "answer": "Działania utrudniające zmianę.",
        "explanation": ""
      },
      {
        "id": "culture-reactions-f2",
        "prompt": "Opór bierny",
        "answer": "Powstrzymanie się od działań wdrażających zmianę.",
        "explanation": ""
      },
      {
        "id": "culture-reactions-f3",
        "prompt": "Oponent u O’Connora",
        "answer": "Świadomy i jawny opór.",
        "explanation": ""
      },
      {
        "id": "culture-reactions-final-locus",
        "prompt": "Wewnętrzne umiejscowienie kontroli",
        "answer": "Przekonanie o wpływie własnych działań na wyniki.",
        "explanation": "Szczegóły i przykład znajdują się w lekcji."
      },
      {
        "id": "culture-reactions-final-ritualism",
        "prompt": "Rytualizm przy zmianie kultury",
        "answer": "Akceptacja celów przy pozostaniu przy starych wzorcach.",
        "explanation": "Szczegóły i przykład znajdują się w lekcji."
      }
    ],
    "questions": [
      {
        "id": "culture-reactions-1",
        "prompt": "Świadome i jawne zgłaszanie zastrzeżeń to w modelu O’Connora:",
        "answer": "Oponent",
        "options": [
          "Oponent",
          "Sabotażysta",
          "Osoba tkwiąca w miejscu",
          "Typ nieświadomy jawny"
        ],
        "explanation": "Oponent działa otwarcie i świadomie."
      },
      {
        "id": "culture-reactions-2",
        "prompt": "Powstrzymywanie się od czynności potrzebnych do wdrożenia to:",
        "answer": "Opór bierny",
        "options": [
          "Opór bierny",
          "Opór czynny z definicji",
          "Internalizacja",
          "Adaptacja z definicji"
        ],
        "explanation": "Brak działania jest formą oporu biernego."
      },
      {
        "id": "culture-reactions-audit-locus",
        "prompt": "Pracownik uważa, że własne działania mogą wpłynąć na wynik wdrożenia. Co opisuje takie przekonanie?",
        "answer": "Wewnętrzne umiejscowienie kontroli",
        "options": [
          "Wewnętrzne umiejscowienie kontroli",
          "Zewnętrzne umiejscowienie kontroli",
          "Zewnętrzną motywację w każdym przypadku",
          "Konformizm z definicji"
        ],
        "explanation": "Umiejscowienie kontroli dotyczy postrzeganego wpływu własnego działania, nie automatycznej akceptacji zmian.",
        "difficulty": "medium"
      }
    ],
    "open": [
      "Porównaj postawę, zachowanie oraz cztery typy oporu O’Connora.",
      "Postawa to nastawienie, zachowanie to działanie; dwie osie oporu i cztery kombinacje."
    ],
    "legacyRecall": false
  },
  {
    "id": "culture-hofstede-types",
    "group": "W7",
    "groupTitle": "Kultura organizacyjna i zmiana",
    "title": "Hofstede: orientacje organizacyjne",
    "source": "Rozwinięcie modułu W7 · autorskie przykłady",
    "sections": [
      [
        "Cztery orientacje",
        "W typologii opartej na strukturze–ludziach i rywalizacji–kooperacji wyróżnia się stabilizację i bezpieczeństwo, strukturę i rutynowe procedury, wspieranie inicjatyw jednostek i małych grup oraz realizację zadań."
      ],
      [
        "Porównanie",
        "Stabilizacja akcentuje kontrolę i reguły. Rutynowe procedury łączą uporządkowanie z relacjami współpracy. Inicjatywy akcentują twórcze rozwiązania i rywalizację. Realizacja zadań podkreśla elastyczność, decentralizację i współpracę."
      ],
      [
        "Ograniczenia",
        "Nie należy mieszać osi tej typologii z sześcioma wymiarami kultury narodowej ani wyciągać wniosków o pojedynczej osobie z klasyfikacji grupowej."
      ]
    ],
    "body": "W typologii opartej na strukturze–ludziach i rywalizacji–kooperacji wyróżnia się stabilizację i bezpieczeństwo, strukturę i rutynowe procedury, wspieranie inicjatyw jednostek i małych grup oraz realizację zadań. Stabilizacja akcentuje kontrolę i reguły. Rutynowe procedury łączą uporządkowanie z relacjami współpracy. Inicjatywy akcentują twórcze rozwiązania i rywalizację. Realizacja zadań podkreśla elastyczność, decentralizację i współpracę. Nie należy mieszać osi tej typologii z sześcioma wymiarami kultury narodowej ani wyciągać wniosków o pojedynczej osobie z klasyfikacji grupowej.",
    "example": "Zespół ma elastyczną strukturę, podejmuje decyzje lokalnie i współpracuje wokół celów: orientacja na realizację zadań.",
    "trap": "Typy organizacyjne i wymiary kultury narodowej to różne ujęcia.",
    "flashcards": [
      {
        "id": "culture-hofstede-types-f1",
        "prompt": "Osie typologii",
        "answer": "Struktura/ludzie, rywalizacja/kooperacja.",
        "explanation": ""
      },
      {
        "id": "culture-hofstede-types-f2",
        "prompt": "Stabilizacja",
        "answer": "Kontrola, reguły i bezpieczeństwo.",
        "explanation": ""
      },
      {
        "id": "culture-hofstede-types-f3",
        "prompt": "Inicjatywy",
        "answer": "Twórcze rozwiązania jednostek i małych grup.",
        "explanation": ""
      },
      {
        "id": "culture-hofstede-types-f4",
        "prompt": "Realizacja zadań",
        "answer": "Elastyczność, decentralizacja i współpraca.",
        "explanation": ""
      }
    ],
    "questions": [
      {
        "id": "culture-hofstede-types-1",
        "prompt": "Która orientacja akcentuje twórcze inicjatywy jednostek?",
        "answer": "Wspieranie inicjatyw",
        "options": [
          "Wspieranie inicjatyw",
          "Stabilizacja",
          "Rutynowe procedury",
          "Wyłącznie hierarchia"
        ],
        "explanation": "To odrębna orientacja w typologii.",
        "difficulty": "medium"
      },
      {
        "id": "culture-hofstede-types-2",
        "prompt": "Czy typologia organizacyjna pozwala określić osobowość pracownika?",
        "answer": "Nie",
        "options": [
          "Nie",
          "Tak, zawsze",
          "Tak, gdy jest kierownikiem",
          "Tak, przy dużej próbie bez dodatkowych danych"
        ],
        "explanation": "Model dotyczy organizacji, nie determinuje jednostki.",
        "difficulty": "medium"
      }
    ],
    "open": [
      "Wymień cztery orientacje.",
      "Stabilizacja, struktura i rutyna, inicjatywy, realizacja zadań."
    ],
    "extraOpen": [
      [
        "Porównaj orientację na inicjatywy z realizacją zadań.",
        "Obie mogą sprzyjać elastyczności, ale pierwsza akcentuje rywalizację i jednostki, druga współpracę i zadania."
      ]
    ],
    "legacyRecall": false
  },
  {
    "id": "culture-change-axes",
    "group": "W7",
    "groupTitle": "Kultura organizacyjna i zmiana",
    "title": "Zarębska: trzy wymiary gotowości do zmiany",
    "source": "Rozwinięcie modułu W7 · autorskie przykłady",
    "sections": [
      [
        "Trzy cechy",
        "Innowacyjność i kreatywność (X), zespołowość (Y), bezpieczeństwo socjalne (Z). Każda cecha w modelu ma poziom niski 0 lub wysoki 1, co tworzy osiem kombinacji."
      ],
      [
        "Diagnoza",
        "Wysoka kreatywność nie wystarcza przy słabej współpracy; silne zespoły mogą nie tworzyć nowych rozwiązań. Niskie bezpieczeństwo może nasilać obawy. Działania powinny odpowiadać na rzeczywistą lukę."
      ],
      [
        "Strategia",
        "Model 1/1/1 oznacza korzystną kombinację, nie gwarancję sukcesu. Przy 1/0/1 warto rozwijać zespołowość, przy 0/1/1 kreatywność; przy 1/1/0 ograniczać przyczyny oporu i obaw. Zmiana jest procesem ciągłym, można wrócić do wcześniejszego etapu."
      ],
      [
        "Osiem wariantów modelu Zarębskiej",
        "Kolejność X/Y/Z: 000 — samobójca, potencjalna porażka; 001 — rzemieślnik, budowa zespołów i kreatywności; 100 — spryciarz, ograniczanie oporu i rozwój zespołowości; 101 — kreatywny indywidualista, budowanie zespołów; 010 — grupowy ideowiec, ograniczanie oporu i rozwój kreatywności; 011 — biurokratyczny społecznik, wzrost kreatywności; 110 — grupowy innowator, ograniczanie oporu; 111 — zwycięzca, potencjalny sukces. Są to historyczne etykiety kombinacji w modelu, nie określenia rzeczywistych osób."
      ]
    ],
    "body": "Innowacyjność i kreatywność (X), zespołowość (Y), bezpieczeństwo socjalne (Z). Każda cecha w modelu ma poziom niski 0 lub wysoki 1, co tworzy osiem kombinacji. Wysoka kreatywność nie wystarcza przy słabej współpracy; silne zespoły mogą nie tworzyć nowych rozwiązań. Niskie bezpieczeństwo może nasilać obawy. Działania powinny odpowiadać na rzeczywistą lukę. Model 1/1/1 oznacza korzystną kombinację, nie gwarancję sukcesu. Przy 1/0/1 warto rozwijać zespołowość, przy 0/1/1 kreatywność; przy 1/1/0 ograniczać przyczyny oporu i obaw. Zmiana jest procesem ciągłym, można wrócić do wcześniejszego etapu. Kolejność X/Y/Z: 000 — samobójca, potencjalna porażka; 001 — rzemieślnik, budowa zespołów i kreatywności; 100 — spryciarz, ograniczanie oporu i rozwój zespołowości; 101 — kreatywny indywidualista, budowanie zespołów; 010 — grupowy ideowiec, ograniczanie oporu i rozwój kreatywności; 011 — biurokratyczny społecznik, wzrost kreatywności; 110 — grupowy innowator, ograniczanie oporu; 111 — zwycięzca, potencjalny sukces. Są to historyczne etykiety kombinacji w modelu, nie określenia rzeczywistych osób.",
    "example": "Zespół ma pomysły i współpracuje, ale boi się utraty pracy. Priorytetem jest rzetelne wyjaśnienie skutków i wsparcie.",
    "trap": "Ocena 0/1 jest uproszczeniem, nie pomiarem psychometrycznym.",
    "flashcards": [
      {
        "id": "culture-change-axes-f1",
        "prompt": "X",
        "answer": "Innowacyjność i kreatywność.",
        "explanation": ""
      },
      {
        "id": "culture-change-axes-f2",
        "prompt": "Y",
        "answer": "Zespołowość działań.",
        "explanation": ""
      },
      {
        "id": "culture-change-axes-f3",
        "prompt": "Z",
        "answer": "Bezpieczeństwo socjalne.",
        "explanation": ""
      },
      {
        "id": "culture-change-axes-f4",
        "prompt": "1/1/1",
        "answer": "Korzystna kombinacja trzech wysokich cech, nie gwarancja.",
        "explanation": ""
      },
      {
        "id": "culture-change-axes-f5",
        "prompt": "Wariant 011 u Zarębskiej",
        "answer": "Biurokratyczny społecznik — wzrost kreatywności.",
        "explanation": ""
      },
      {
        "id": "culture-change-axes-f6",
        "prompt": "Wariant 110 u Zarębskiej",
        "answer": "Grupowy innowator — przełamywanie oporów.",
        "explanation": ""
      },
      {
        "id": "culture-change-axes-audit-110-f",
        "prompt": "Zarębska: X=1, Y=1, Z=0",
        "answer": "Grupowy innowator; rozwijać bezpieczeństwo socjalne i ograniczać przyczyny oporu.",
        "explanation": "Szczegóły w lekcji."
      }
    ],
    "questions": [
      {
        "id": "culture-change-axes-1",
        "prompt": "Która cecha odpowiada za zespołowość?",
        "answer": "Y",
        "options": [
          "Y",
          "X",
          "Z",
          "Żadna"
        ],
        "explanation": "Y opisuje współpracę.",
        "difficulty": "medium"
      },
      {
        "id": "culture-change-axes-2",
        "prompt": "X=1,Y=0,Z=1. Najbardziej bezpośredni obszar poprawy?",
        "answer": "Zespołowość",
        "options": [
          "Zespołowość",
          "Wyłącznie kreatywność",
          "Zmniejszenie bezpieczeństwa",
          "Zwiększenie centralizacji zawsze"
        ],
        "explanation": "Słaba jest współpraca.",
        "difficulty": "hard"
      },
      {
        "id": "culture-change-axes-audit-110",
        "prompt": "W modelu Zarębskiej X=1, Y=1, Z=0. Które działanie odpowiada brakującej cesze?",
        "answer": "Zwiększenie poczucia bezpieczeństwa i ograniczenie obaw",
        "options": [
          "Zwiększenie poczucia bezpieczeństwa i ograniczenie obaw",
          "Rozwijanie wyłącznie kreatywności",
          "Budowa zespołów od podstaw mimo silnej współpracy",
          "Ograniczenie innowacyjności"
        ],
        "explanation": "X to kreatywność, Y to zespołowość, Z to bezpieczeństwo socjalne. Niska wartość Z wskazuje obszar interwencji.",
        "difficulty": "hard"
      }
    ],
    "open": [
      "Omów trzy osie Zarębskiej.",
      "Kreatywność, zespołowość, bezpieczeństwo; osiem kombinacji, diagnoza i dobór działań."
    ],
    "extraOpen": [
      [
        "Co zrobić przy X=0,Y=1,Z=1?",
        "Rozwijać kreatywność: bezpieczne eksperymenty, uczenie się i udział w poszukiwaniu rozwiązań."
      ]
    ],
    "legacyRecall": false
  },
  {
    "id": "culture-change-roles",
    "group": "W7",
    "groupTitle": "Kultura organizacyjna i zmiana",
    "title": "Uczestnicy zmian i kompetencje lidera",
    "source": "Rozwinięcie modułu W7 · autorskie przykłady",
    "sections": [
      [
        "Role w procesie",
        "Inspiratorzy na najwyższym szczeblu formułują przesłanie i koordynują. Orędownicy komunikują wizję. Propagatorzy o nieformalnym autorytecie pomagają wdrażać zmianę i oceniać gotowość. Adresaci to ludzie, których zmiana dotyczy."
      ],
      [
        "Przywódcy",
        "W typologii Czerskiej rzemieślnik usprawnia procedury i produkty, wojownik dżungli koncentruje się na władzy, człowiek firmy na stabilności i lojalności, hazardzista na zdecydowaniu i ryzyku. To modelowe wzorce, nie etykiety osób."
      ],
      [
        "Kompetencje",
        "Zarządzanie uwagą: jasny kierunek. Zarządzanie rozumieniem: zrozumiałe komunikaty. Zarządzanie zaufaniem: konsekwencja. Samoświadomość i samokontrola: rozpoznawanie własnych możliwości. Superlider wspiera samodzielne kierowanie sobą."
      ],
      [
        "Kompetencje lidera — szersza lista",
        "Wśród czternastu kompetencji omawianych w literaturze można pogrupować: globalną perspektywę i przewidywanie możliwości; wspólną wizję, rozwój i upełnomocnienie ludzi; akceptację różnic, partnerstwo i pracę zespołową; sprzyjanie zmianom, technologii i konstruktywnym wyzwaniom; dbałość o klienta i przewagę konkurencyjną; siłę i kompetencje osobiste, dzielenie przywództwa oraz zgodność działania z wartościami. Przykład: lider nie tylko ogłasza cel, lecz daje zespołowi uprawnienia, zasoby i informację zwrotną."
      ]
    ],
    "body": "Inspiratorzy na najwyższym szczeblu formułują przesłanie i koordynują. Orędownicy komunikują wizję. Propagatorzy o nieformalnym autorytecie pomagają wdrażać zmianę i oceniać gotowość. Adresaci to ludzie, których zmiana dotyczy. W typologii Czerskiej rzemieślnik usprawnia procedury i produkty, wojownik dżungli koncentruje się na władzy, człowiek firmy na stabilności i lojalności, hazardzista na zdecydowaniu i ryzyku. To modelowe wzorce, nie etykiety osób. Zarządzanie uwagą: jasny kierunek. Zarządzanie rozumieniem: zrozumiałe komunikaty. Zarządzanie zaufaniem: konsekwencja. Samoświadomość i samokontrola: rozpoznawanie własnych możliwości. Superlider wspiera samodzielne kierowanie sobą.",
    "example": "Nieformalny ekspert przekonuje grupę do pilotażu i zgłasza jej obawy kierownictwu: propagator.",
    "trap": "Formalne stanowisko nie jest tożsame z nieformalnym wpływem.",
    "flashcards": [
      {
        "id": "culture-change-roles-f1",
        "prompt": "Inspirator",
        "answer": "Nadaje kierunek i koordynuje zmianę.",
        "explanation": ""
      },
      {
        "id": "culture-change-roles-f2",
        "prompt": "Orędownik",
        "answer": "Komunikuje wizję zmiany.",
        "explanation": ""
      },
      {
        "id": "culture-change-roles-f3",
        "prompt": "Propagator",
        "answer": "Wspiera wdrożenie dzięki nieformalnemu autorytetowi.",
        "explanation": ""
      },
      {
        "id": "culture-change-roles-f4",
        "prompt": "Superlider",
        "answer": "Rozwija zdolność ludzi do samokierowania.",
        "explanation": ""
      }
    ],
    "questions": [
      {
        "id": "culture-change-roles-1",
        "prompt": "Która rola wykorzystuje nieformalny autorytet do wdrażania?",
        "answer": "Propagator",
        "options": [
          "Propagator",
          "Adresat z definicji",
          "Wyłącznie inspirator",
          "Wyłącznie rzecznik"
        ],
        "explanation": "Propagator wspiera praktyczne wdrożenie.",
        "difficulty": "medium"
      },
      {
        "id": "culture-change-roles-2",
        "prompt": "Konsekwencja zachowań lidera wspiera przede wszystkim:",
        "answer": "Zarządzanie zaufaniem",
        "options": [
          "Zarządzanie zaufaniem",
          "Wyłącznie zarządzanie kapitałem",
          "Rozpiętość kierowania",
          "Kontrolę końcową"
        ],
        "explanation": "Przewidywalność buduje zaufanie.",
        "difficulty": "medium"
      }
    ],
    "open": [
      "Porównaj role uczestników zmian.",
      "Inspirator — kierunek, orędownik — komunikacja, propagator — wdrożenie, adresaci — uczestnictwo."
    ],
    "extraOpen": [
      [
        "Jak lider może wspierać zmianę bez przymusu?",
        "Komunikacja, przykład, wsparcie, rozwój kompetencji, udział i konsekwencja."
      ]
    ],
    "legacyRecall": false
  },
  {
    "id": "culture-opposition",
    "group": "W7",
    "groupTitle": "Kultura organizacyjna i zmiana",
    "title": "Diagnoza oporu i dobór interwencji",
    "source": "Rozwinięcie modułu W7 · autorskie przykłady",
    "sections": [
      [
        "Rozpoznanie",
        "Opór może wskazywać brak informacji, realne zagrożenie, niepewność, brak umiejętności lub utratę wpływów. Rozróżnij przyczynę, jawność i świadomość; nie przypisuj wszystkim tej samej motywacji."
      ],
      [
        "Metody",
        "Informacyjna wyjaśnia zmianę, stymulacyjna pokazuje możliwe korzyści, edukacyjna rozwija kompetencje, partycypacyjna włącza pracowników. Można wykorzystać wsparcie nieformalnych liderów, konstruktywny spór i pilotaż."
      ],
      [
        "Ograniczenia etyczne",
        "W literaturze opisano również manipulowanie uwagą czy wywoływanie kryzysu. Nie są to zalecenia tego kursu: ukrywanie informacji i sztuczny kryzys mogą naruszyć zaufanie. Preferuj przejrzystą komunikację, wsparcie osób narażonych na skutki i uczciwą ocenę projektu."
      ],
      [
        "Dodatkowe metody i horyzont interwencji",
        "Metody opisane w rozdziale obejmują także kreatywną selekcję kadr kierowniczych, rotację stanowisk, wspieranie postaw twórczych, współpracę z nieformalnymi liderami i osobami niezdecydowanymi. Działania bieżące odpowiadają konkretnej zmianie; długofalowe rozwijają zdolność organizacji do adaptacji. Stoner i Wankel akcentują niepewność skutków oraz obawy o utratę przywilejów. Masłyk-Musiał zwraca uwagę m.in. na utratę kontroli, niedostatek informacji, zaskakiwanie i kumulację kosztów zmian."
      ],
      [
        "Sygnały oporu i zakres interwencji",
        "Wzrost absencji, rotacji, plotek, unikania odpowiedzi i rozbieżności między deklaracjami a zachowaniem mogą sygnalizować opór, lecz nie stanowią dowodu jego przyczyny. Diagnoza obejmuje przewidywane zachowania, źródła, nasilenie i uczestników. Działania bieżące dotyczą konkretnej zmiany, np. szkolenia i wsparcie; długofalowe rozwijają postawy, komunikację i bezpieczeństwo psychologiczne."
      ],
      [
        "Klasyfikacje metod ograniczania oporu",
        "Sobczak rozróżnia metody manipulacyjne, sposoby realizacji zmiany, partycypację i długofalowe oddziaływanie na postawy. Praktyczne działania obejmują rzetelną informację, szkolenia, selekcję liderów sprzyjających zmianie, rotację rozwijającą rozumienie pracy, wspieranie twórczości, dialog z nieformalnymi liderami i współprojektowanie programu. Manipulacja lub sztuczny kryzys są opisywanymi metodami, lecz niosą ryzyko utraty zaufania i nie są zalecane. Dobieraj działania do przyczyn, nie wyłącznie objawów."
      ],
      [
        "Przygotowanie i utrwalanie zmian",
        "Z wyprzedzeniem wyjaśnij cele i skutki, włącz szczególnie zainteresowane osoby, zapewnij możliwość zgłaszania problemów, szanuj istniejące relacje i wspieraj osoby ponoszące koszty zmian. Małe wczesne sukcesy mogą wzmacniać motywację; następnie utrwal nowe zachowania, monitoruj efekty i koryguj plan. Przykład: pilotaż nowego systemu z pomocą mentorów zamiast wymuszania natychmiastowej zmiany u wszystkich."
      ],
      [
        "Przyczyny oporu według Sikorskiego i Stonera z Wanklem",
        "Cztery kategorie Sikorskiego: ekonomiczna (dochód lub praca), koleżeńska (utrata więzi), prestiżowa (status), ambicjonalna (niedocenienie wkładu). Stoner i Wankel akcentują niepewność skutków, utratę przywilejów i dostrzeganie wad projektu. Przykład: obawa o utratę dodatku jest ekonomiczna, sprzeciw wobec rozwiązania zespołu — koleżeński, a wskazanie ryzyka błędu systemu może być wartościowym feedbackiem. Nie każdy opór jest nieuzasadniony."
      ]
    ],
    "body": "Opór może wskazywać brak informacji, realne zagrożenie, niepewność, brak umiejętności lub utratę wpływów. Rozróżnij przyczynę, jawność i świadomość; nie przypisuj wszystkim tej samej motywacji. Informacyjna wyjaśnia zmianę, stymulacyjna pokazuje możliwe korzyści, edukacyjna rozwija kompetencje, partycypacyjna włącza pracowników. Można wykorzystać wsparcie nieformalnych liderów, konstruktywny spór i pilotaż. W literaturze opisano również manipulowanie uwagą czy wywoływanie kryzysu. Nie są to zalecenia tego kursu: ukrywanie informacji i sztuczny kryzys mogą naruszyć zaufanie. Preferuj przejrzystą komunikację, wsparcie osób narażonych na skutki i uczciwą ocenę projektu. Metody opisane w rozdziale obejmują także kreatywną selekcję kadr kierowniczych, rotację stanowisk, wspieranie postaw twórczych, współpracę z nieformalnymi liderami i osobami niezdecydowanymi. Działania bieżące odpowiadają konkretnej zmianie; długofalowe rozwijają zdolność organizacji do adaptacji. Stoner i Wankel akcentują niepewność skutków oraz obawy o utratę przywilejów. Masłyk-Musiał zwraca uwagę m.in. na utratę kontroli, niedostatek informacji, zaskakiwanie i kumulację kosztów zmian.",
    "example": "Zespół nie akceptuje systemu, bo nie wie, jak obsłużyć wyjątki. Szkolenie i wspólne testy są lepszym pierwszym krokiem niż sankcje.",
    "trap": "Przed wyborem metody zdiagnozuj przyczynę oporu.",
    "flashcards": [
      {
        "id": "culture-opposition-f1",
        "prompt": "Metoda informacyjna",
        "answer": "Wyjaśnia cele, przebieg i skutki zmiany.",
        "explanation": ""
      },
      {
        "id": "culture-opposition-f2",
        "prompt": "Metoda edukacyjna",
        "answer": "Rozwija umiejętności potrzebne po zmianie.",
        "explanation": ""
      },
      {
        "id": "culture-opposition-f3",
        "prompt": "Partycypacja",
        "answer": "Włącza ludzi w projektowanie i wdrażanie.",
        "explanation": ""
      },
      {
        "id": "culture-opposition-f4",
        "prompt": "Opór jako feedback",
        "answer": "Może ujawnić realną wadę projektu.",
        "explanation": ""
      },
      {
        "id": "culture-opposition-final-sikorski-causes",
        "prompt": "Cztery przyczyny oporu według Sikorskiego",
        "answer": "Ekonomiczne, koleżeńskie, prestiżowe, ambicjonalne.",
        "explanation": "Szczegóły i przykład znajdują się w lekcji."
      }
    ],
    "questions": [
      {
        "id": "culture-opposition-1",
        "prompt": "Przyczyną oporu jest brak umiejętności. Działanie?",
        "answer": "Szkolenie i praktyka",
        "options": [
          "Szkolenie i praktyka",
          "Ukrywanie informacji",
          "Sankcja bez diagnozy",
          "Wymiana logo"
        ],
        "explanation": "Edukacja odpowiada na brak kompetencji.",
        "difficulty": "medium"
      },
      {
        "id": "culture-opposition-2",
        "prompt": "Pracownicy przedstawili dowody błędów nowego procesu. Co zrobić?",
        "answer": "Zweryfikować i w razie potrzeby skorygować plan",
        "options": [
          "Zweryfikować i w razie potrzeby skorygować plan",
          "Zignorować dowody",
          "Uznać każdy sprzeciw za sabotaż",
          "Wyłączyć kanał zgłoszeń"
        ],
        "explanation": "Opór może sygnalizować realny problem.",
        "difficulty": "hard"
      },
      {
        "id": "culture-opposition-audit-prestige",
        "prompt": "Pracownik sprzeciwia się zmianie, ponieważ utraci tytuł stanowiska i związany z nim status, mimo zachowania dochodu. Jaka przyczyna według Sikorskiego?",
        "answer": "Prestiżowa",
        "options": [
          "Prestiżowa",
          "Ekonomiczna",
          "Koleżeńska",
          "Ambicjonalna związana z niedocenieniem wkładu"
        ],
        "explanation": "Utrata pozycji i prestiżu różni się od utraty dochodu, więzi lub niedocenienia osiągnięć.",
        "difficulty": "hard"
      }
    ],
    "open": [
      "Porównaj trzy metody ograniczania oporu.",
      "Informacyjna, edukacyjna i partycypacyjna; dobór do przyczyny."
    ],
    "extraOpen": [
      [
        "Dlaczego manipulacja może być przeciwskuteczna?",
        "Podważa wiarygodność, zaufanie i możliwość rzetelnej diagnozy."
      ],
      [
        "Porównaj cztery przyczyny oporu Sikorskiego na przykładzie reorganizacji.",
        "Ekonomiczna: obawa o dochód lub pracę; koleżeńska: utrata więzi; prestiżowa: utrata statusu; ambicjonalna: niedocenienie wysiłku. Interwencję dobiera się do rzeczywistej przyczyny."
      ]
    ],
    "legacyRecall": false
  },
  {
    "id": "culture-trust-ethics",
    "group": "W7",
    "groupTitle": "Kultura organizacyjna i zmiana",
    "title": "Zaufanie, etyka i odpowiedzialność organizacji",
    "source": "Rozwinięcie modułu W7 · autorskie przykłady",
    "sections": [
      [
        "Zaufanie",
        "Zaufanie jest oczekiwaniem, że druga strona postąpi rzetelnie i uwzględni nasze interesy. Warunki obejmują wiarygodność, życzliwość i przestrzeganie zasad. Zaufanie kształtuje kulturę i jest przez nią kształtowane."
      ],
      [
        "Etyka",
        "Kodeksy postępowania, procedury, szkolenia, kontrola etyczna i programy etyczne wspierają zgodność działań z wartościami. Sam dokument nie wystarcza: potrzebne są zachowania liderów, mechanizmy zgłaszania problemów i rzeczywista reakcja."
      ],
      [
        "Budowa zaufania",
        "To długofalowy proces, zależny od historii, stabilności reguł, doświadczeń oraz współpracy ludzi. Może ułatwiać dzielenie wiedzy, podejmowanie inicjatyw i ograniczać zbędną kontrolę. Nie znosi potrzeby proporcjonalnej kontroli ani odpowiedzialności."
      ],
      [
        "Program etyczny — elementy i zastosowanie",
        "Kodeks wskazuje standardy i granice zachowania; procedury przekładają je na konkretne decyzje, kontrola etyczna bada praktykę i uzasadnienia, szkolenia pozwalają przećwiczyć dylematy. Program etyczny łączy misję, wizję, wartości, reguły organizacyjne, kodeks, strategię, standardy zachowania, procedury, ocenę i raportowanie rozwiązanych problemów. Przykład: procedura konfliktu interesów wymaga ujawnienia powiązania, odsunięcia od decyzji i udokumentowania rozstrzygnięcia. Sam kodeks bez działania nie gwarantuje uczciwości."
      ],
      [
        "Model zaufania Sztompki i zastosowanie organizacyjne",
        "Model zaufania Piotra Sztompki rozróżnia dziedzictwo historyczne, kontekst strukturalny oraz wyposażenie podmiotowe (cechy i zasoby społeczne). Kontekst obejmuje stabilność norm, przewidywalność porządku, przejrzystość działania, podporządkowanie władzy regułom oraz egzekwowanie praw i obowiązków. W organizacji można poprawiać jasność zasad, dostęp do informacji, możliwość odwołania, konsekwencję decyzji i kompetencje społeczne. Nie można wymazać historii, ale można budować nowe doświadczenia współpracy."
      ],
      [
        "Zaufanie w obu kierunkach",
        "Kierownik może ufać kompetencjom i rzetelności pracownika, delegując decyzje; pracownik może ufać uczciwości lidera oraz realności deklarowanych celów. Przejrzysta rekrutacja, wynagrodzenia, oceny i udział w decyzjach wspierają wiarygodność. Budowa zaufania wymaga czasu, współpracy, dopasowania do dojrzałości organizacji i rozwoju umiejętności kierowniczych. Zaufanie może ograniczyć zbędną kontrolę, ale nie jest gwarancją wydajności ani podstawą do rezygnacji ze wszystkich zabezpieczeń."
      ]
    ],
    "body": "Zaufanie jest oczekiwaniem, że druga strona postąpi rzetelnie i uwzględni nasze interesy. Warunki obejmują wiarygodność, życzliwość i przestrzeganie zasad. Zaufanie kształtuje kulturę i jest przez nią kształtowane. Kodeksy postępowania, procedury, szkolenia, kontrola etyczna i programy etyczne wspierają zgodność działań z wartościami. Sam dokument nie wystarcza: potrzebne są zachowania liderów, mechanizmy zgłaszania problemów i rzeczywista reakcja. To długofalowy proces, zależny od historii, stabilności reguł, doświadczeń oraz współpracy ludzi. Może ułatwiać dzielenie wiedzy, podejmowanie inicjatyw i ograniczać zbędną kontrolę. Nie znosi potrzeby proporcjonalnej kontroli ani odpowiedzialności. Program etyczny według Zbiegień-Maciąg łączy wizję, misję, wartości, zasady organizacyjne, kodeks, strategię, standardy zachowań, procedury, ocenę etyczną i raporty o rozwiązanych problemach. Model Sztompki wyróżnia dziedzictwo historyczne, kontekst strukturalny (stabilność norm i porządku, przejrzystość, władza podporządkowana prawu, egzekwowanie praw i obowiązków) oraz wyposażenie podmiotowe (cechy osobowości i kapitał społeczny). Czajkowska odnosi ten model do organizacji. Zaufanie wspierają jasne reguły, rzetelne informacje i spójność deklaracji z działaniami.",
    "example": "Firma deklaruje uczciwość, ale zataja błędy jakościowe. Przejrzyste raportowanie i naprawa problemu są warunkiem wiarygodności.",
    "trap": "Zaufanie nie oznacza rezygnacji z wszystkich zabezpieczeń.",
    "flashcards": [
      {
        "id": "culture-trust-ethics-f1",
        "prompt": "Warunki zaufania",
        "answer": "Wiarygodność, życzliwość, przestrzeganie zasad.",
        "explanation": ""
      },
      {
        "id": "culture-trust-ethics-f2",
        "prompt": "Kodeks etyczny",
        "answer": "Spis norm i zasad postępowania.",
        "explanation": ""
      },
      {
        "id": "culture-trust-ethics-f3",
        "prompt": "Kultura zaufania",
        "answer": "Wzorce sprzyjające rzetelności i współpracy.",
        "explanation": ""
      },
      {
        "id": "culture-trust-ethics-f4",
        "prompt": "Podwójna zależność",
        "answer": "Kultura kształtuje zaufanie, zaufanie kształtuje kulturę.",
        "explanation": ""
      },
      {
        "id": "culture-trust-ethics-audit-sztompka-f",
        "prompt": "Trzy grupy czynników zaufania Sztompki",
        "answer": "Dziedzictwo historyczne, kontekst strukturalny, wyposażenie podmiotowe.",
        "explanation": "Szczegóły w lekcji."
      }
    ],
    "questions": [
      {
        "id": "culture-trust-ethics-1",
        "prompt": "Czy kodeks sam gwarantuje etyczne zachowanie?",
        "answer": "Nie, musi być stosowany",
        "options": [
          "Nie, musi być stosowany",
          "Tak, jeśli jest długi",
          "Tak, bez względu na liderów",
          "Tak, jeśli ma logo"
        ],
        "explanation": "Istotna jest praktyka i egzekwowanie zasad.",
        "difficulty": "medium"
      },
      {
        "id": "culture-trust-ethics-2",
        "prompt": "Zaufanie pozwala:",
        "answer": "Ograniczać zbędną kontrolę przy zachowaniu odpowiedzialności",
        "options": [
          "Ograniczać zbędną kontrolę przy zachowaniu odpowiedzialności",
          "Zawsze zlikwidować wszystkie zabezpieczenia",
          "Gwarantować zysk",
          "Pominąć ocenę ryzyka"
        ],
        "explanation": "Zaufanie i proporcjonalna kontrola mogą współistnieć.",
        "difficulty": "hard"
      },
      {
        "id": "culture-trust-ethics-audit-trust",
        "prompt": "Firma wprowadza jawne kryteria awansu, przewidywalne procedury i możliwość odwołania. Który składnik modelu Sztompki zmienia bezpośrednio?",
        "answer": "Kontekst strukturalny",
        "options": [
          "Kontekst strukturalny",
          "Dziedzictwo historyczne",
          "Wrodzone cechy osobowości",
          "Indywidualną tolerancję niepewności"
        ],
        "explanation": "Jasne reguły, przejrzystość oraz egzekwowanie praw są elementami kontekstu strukturalnego.",
        "difficulty": "medium"
      }
    ],
    "open": [
      "Jak zaufanie wspiera zmianę?",
      "Ogranicza niepewność, sprzyja współpracy, zgłaszaniu problemów i uczeniu się."
    ],
    "extraOpen": [
      [
        "Jak wdrożyć kodeks etyczny w praktyce?",
        "Jasne normy, szkolenie, przykład lidera, bezpieczne zgłoszenia i konsekwentne reakcje."
      ],
      [
        "Wymień trzy grupy czynników zaufania w modelu Sztompki i zaproponuj działanie organizacji.",
        "Dziedzictwo historyczne, kontekst strukturalny, wyposażenie podmiotowe. Jasne reguły odwołań, konsekwentne decyzje i przejrzysta informacja wzmacniają kontekst strukturalny; nie wymazują przeszłości."
      ]
    ],
    "legacyRecall": false
  },
  {
    "id": "culture-context",
    "group": "W7",
    "groupTitle": "Kultura organizacyjna i zmiana",
    "title": "Czynniki kulturotwórcze i przyczyny zmian",
    "source": "Rozwinięcie modułu W7 · autorskie przykłady",
    "sections": [
      [
        "Zewnętrzne",
        "Kultura społeczna, warunki ekonomiczne, prawne i technologiczne, rynek pracy, konkurencja i klienci wpływają na wartości i praktyki organizacji. Wpływ nie jest mechaniczny; firmy w podobnym otoczeniu mogą mieć różne kultury."
      ],
      [
        "Wewnętrzne",
        "Założyciele, historia, liderzy, interakcje społeczne, struktura, zadania, technologia i system nagradzania kształtują wzorce. Nowi ludzie wnoszą doświadczenia i mogą tworzyć subkultury."
      ],
      [
        "Inicjowanie zmiany",
        "Sygnały zewnętrzne obejmują zmianę popytu, technologii lub regulacji. Wewnętrzne to np. spadek jakości, problemy koordynacji i konflikt norm z celami. Zmiana celowa powinna być możliwa do oceny i utrwalenia; nie każda modyfikacja symbolu jest zmianą kultury."
      ],
      [
        "Trzy grupy uwarunkowań",
        "Otoczenie: społeczeństwo, gospodarka, prawo, technologia, branża, konkurencja, kultura narodowa/regionalna/lokalna. Organizacja: misja, historia, wielkość, strategia, struktura, technologia i styl kierowania. Uczestnicy: wartości, postawy, potrzeby, wykształcenie, doświadczenie, wiek i płeć, więzi emocjonalne. Żadna cecha demograficzna nie przesądza o zachowaniu jednostki."
      ],
      [
        "Klasyfikacje czynników według autorów",
        "Sikorski rozróżnia otoczenie oraz wewnętrzne interakcje, rozwiązania formalne i wpływ kierownika. Czerska zestawia cechy organizacji, uczestników i technologii z cechami społeczności, rynku i rozwoju techniki. Koźmiński i Piotrowski wyróżniają typ otoczenia, cechy organizacji, typ organizacji i cechy uczestników. Aniszewska podkreśla kulturę społeczności, otoczenie biznesowe ze wspólnymi wartościami oraz założenia założycieli lub liderów. We wczesnym okresie rozwoju wpływ twórców bywa szczególnie silny, a później wzrasta znaczenie otoczenia."
      ],
      [
        "Sześć grup bodźców do zmiany",
        "Potencjał jednostki (awanse, mobilność, nowe grupy), trendy społeczne, technologia, konkurencja, wstrząsy gospodarcze i polityka mogą inicjować przekształcenia. Przykład: automatyzacja wpływa na kompetencje, podział obowiązków i normy komunikacji, zaś utrata odbiorców może wymagać zmiany strategii i sposobu pracy. Zależność jest dwustronna: organizacja reaguje na otoczenie, ale sama może upowszechniać nowe praktyki."
      ]
    ],
    "body": "Kultura społeczna, warunki ekonomiczne, prawne i technologiczne, rynek pracy, konkurencja i klienci wpływają na wartości i praktyki organizacji. Wpływ nie jest mechaniczny; firmy w podobnym otoczeniu mogą mieć różne kultury. Założyciele, historia, liderzy, interakcje społeczne, struktura, zadania, technologia i system nagradzania kształtują wzorce. Nowi ludzie wnoszą doświadczenia i mogą tworzyć subkultury. Sygnały zewnętrzne obejmują zmianę popytu, technologii lub regulacji. Wewnętrzne to np. spadek jakości, problemy koordynacji i konflikt norm z celami. Zmiana celowa powinna być możliwa do oceny i utrwalenia; nie każda modyfikacja symbolu jest zmianą kultury. Otoczenie: społeczeństwo, gospodarka, prawo, technologia, branża, konkurencja, kultura narodowa/regionalna/lokalna. Organizacja: misja, historia, wielkość, strategia, struktura, technologia i styl kierowania. Uczestnicy: wartości, postawy, potrzeby, wykształcenie, doświadczenie, wiek i płeć, więzi emocjonalne. Żadna cecha demograficzna nie przesądza o zachowaniu jednostki.",
    "example": "Nowe wymagania klientów i powtarzalne reklamacje uruchamiają potrzebę zmiany praktyk jakościowych.",
    "trap": "Przyczyna zmiany może być zewnętrzna, a sposób reakcji zależy od wnętrza organizacji.",
    "flashcards": [
      {
        "id": "culture-context-f1",
        "prompt": "Czynnik egzogeniczny",
        "answer": "Pochodzi z otoczenia.",
        "explanation": ""
      },
      {
        "id": "culture-context-f2",
        "prompt": "Czynnik endogeniczny",
        "answer": "Pochodzi z wnętrza organizacji.",
        "explanation": ""
      },
      {
        "id": "culture-context-f3",
        "prompt": "Subkultura",
        "answer": "Odrębne wzorce części organizacji.",
        "explanation": ""
      },
      {
        "id": "culture-context-f4",
        "prompt": "Sygnał zmiany",
        "answer": "Rozbieżność między aktualnymi warunkami, celami i praktykami.",
        "explanation": ""
      },
      {
        "id": "culture-context-final-aniszewska",
        "prompt": "Trzy determinanty kultury według Aniszewskiej",
        "answer": "Kultura społeczności, otoczenie biznesowe i wspólne wartości, założenia założycieli/liderów.",
        "explanation": "Szczegóły i przykład znajdują się w lekcji."
      }
    ],
    "questions": [
      {
        "id": "culture-context-1",
        "prompt": "Zmiana technologii dostępnej na rynku jest czynnikiem:",
        "answer": "Egzogenicznym",
        "options": [
          "Egzogenicznym",
          "Wyłącznie endogenicznym",
          "Wyłącznie behawioralnym",
          "Z definicji artefaktem osobowym"
        ],
        "explanation": "Pochodzi z otoczenia.",
        "difficulty": "medium"
      },
      {
        "id": "culture-context-2",
        "prompt": "Nagradzanie ilości kosztem jakości to czynnik:",
        "answer": "Wewnętrzny",
        "options": [
          "Wewnętrzny",
          "Wyłącznie zewnętrzny",
          "Demograficzny z definicji",
          "Niezależny od kultury"
        ],
        "explanation": "System nagród tworzy wzorce zachowań.",
        "difficulty": "medium"
      }
    ],
    "open": [
      "Porównaj czynniki endogeniczne i egzogeniczne.",
      "Wnętrze: ludzie, historia, struktura, nagrody; otoczenie: rynek, technologia, prawo, społeczeństwo."
    ],
    "extraOpen": [
      [
        "Jak rozpoznać potrzebę zmiany kultury?",
        "Szukaj rozbieżności wartości, zachowań i celów oraz sygnałów z otoczenia."
      ],
      [
        "Porównaj uwarunkowania kultury według Aniszewskiej z podziałem na otoczenie, organizację i uczestników.",
        "Aniszewska akcentuje kulturę społeczności, otoczenie biznesowe i wspólne wartości oraz założenia założycieli/liderów. Podział trzygrupowy rozróżnia ponadto cechy organizacji i samych uczestników. Klasyfikacje nie są identyczne."
      ]
    ],
    "legacyRecall": false
  }
];
