(function(root){const data=[
  {
    "id": "energy",
    "title": "Szok energetyczny i decyzje banku centralnego",
    "intro": "Hipotetyczna mała gospodarka. Inflacja 3%, luka produktu 0%. Każda runda ma własne dane; ćwiczenie ocenia rozumowanie, nie prognozuje wartości wskaźników.",
    "rounds": [
      {
        "context": "Ceny importowanej energii rosną o 40%, produkcja przemysłowa słabnie, CPI przyspiesza.",
        "question": "Jaki szok najlepiej wyjaśnia zestaw danych?",
        "options": [
          "Ujemny szok podażowy",
          "Czysty dodatni szok popytu",
          "Dodatni szok produktywności"
        ],
        "correct": 0,
        "feedback": "Droższa energia przesuwa SRAS w lewo: presja na ceny i niższy produkt. Nie wyklucza to współwystępujących szoków."
      },
      {
        "context": "Inflacja bazowa i oczekiwania rosną, jednocześnie luka produktu staje się ujemna.",
        "question": "Jaki kompromis powinien uwzględnić bank centralny?",
        "options": [
          "Tylko koszt energii i żaden inny wskaźnik",
          "Ryzyko utrwalenia inflacji oraz koszt dalszego osłabienia aktywności",
          "Podwyżka stóp usuwa fizyczny niedobór energii"
        ],
        "correct": 1,
        "feedback": "Restrykcja może ograniczyć popyt i oczekiwania, ale nie produkuje energii. Wybór zależy od perspektyw inflacji, transmisji i mandatu."
      },
      {
        "context": "Ceny energii stabilizują się, miesięczna dynamika CPI spada, ale poziom cen pozostaje wysoki.",
        "question": "Co wolno wywnioskować?",
        "options": [
          "Ceny wróciły automatycznie do wartości sprzed szoku",
          "Deflacja jest pewna",
          "Presja inflacyjna może maleć, lecz poziom cen pozostaje podwyższony"
        ],
        "correct": 2,
        "feedback": "Spadek tempa wzrostu cen to dezinflacja, nie automatyczny spadek poziomu cen."
      }
    ]
  },
  {
    "id": "recession",
    "title": "Recesja i policy mix",
    "intro": "Hipotetyczna gospodarka z cenami sztywnymi w krótkim okresie i niezależnym bankiem centralnym.",
    "rounds": [
      {
        "context": "Realny PKB spada, bezrobocie rośnie, inflacja i oczekiwania słabną. Brak nowego szoku kosztowego.",
        "question": "Która diagnoza jest najbardziej spójna?",
        "options": [
          "Niekorzystny szok popytu",
          "Trwały wzrost potencjalnego produktu jako jedyna przyczyna",
          "Niekorzystny szok podażowy jako pewna jedyna przyczyna"
        ],
        "correct": 0,
        "feedback": "Spadek Y i słabnąca presja cenowa pasują do spadku AD. Potrzebne są dodatkowe dane, by potwierdzić przyczynę."
      },
      {
        "context": "Krańcowa skłonność do konsumpcji wynosi 0,75; w uproszczonym modelu nie ma podatków ani importu.",
        "question": "O ile wzrośnie dochód równowagi po zwiększeniu G o 25?",
        "options": [
          "25",
          "100",
          "18,75"
        ],
        "correct": 1,
        "feedback": "k=1/(1−0,75)=4. ΔY=4×25=100. To wynik statycznego modelu, nie pewna prognoza."
      },
      {
        "context": "W rozszerzonym modelu wzrasta koszt finansowania, a prywatne inwestycje maleją.",
        "question": "Jaki mechanizm opisuje tę zmianę?",
        "options": [
          "Deflacja jako tożsamość",
          "Pełne wyparcie z definicji każdego impulsu",
          "Częściowe wypychanie wydatków prywatnych"
        ],
        "correct": 2,
        "feedback": "W IS-LM wzrost G podnosi i; część I może zostać wyparta. Skala zależy od reakcji banku centralnego i wrażliwości I."
      }
    ]
  },
  {
    "id": "debt",
    "title": "Budżet państwa i stabilność długu",
    "intro": "Dług początkowy 60% PKB; wszystkie dane są przykładowe, a model pomija korekty zasób–strumień.",
    "rounds": [
      {
        "context": "Dochody wynoszą 400, wydatki bez odsetek 390, odsetki 30.",
        "question": "Jakie są salda ogółem i pierwotne?",
        "options": [
          "−20 oraz +10",
          "+10 oraz −20",
          "−30 oraz 0"
        ],
        "correct": 0,
        "feedback": "Saldo ogółem=400−390−30=−20; pierwotne=400−390=10."
      },
      {
        "context": "Nominalna stopa od długu to 5%, nominalny wzrost PKB 2%, saldo pierwotne 0.",
        "question": "Co wynika z prostego równania długu?",
        "options": [
          "Relacja długu do PKB spada do 57%",
          "Relacja długu rośnie do około 61,76%",
          "Relacja długu zawsze pozostaje 60%"
        ],
        "correct": 1,
        "feedback": "60×1,05/1,02≈61,76%. Wyższe i niż g podnosi relację przy zerowym saldzie pierwotnym."
      },
      {
        "context": "Recesja obniża dochody podatkowe bez zmian stawek i zwiększa zasiłki.",
        "question": "Jak interpretować pogorszenie salda?",
        "options": [
          "Dowód nowej uznaniowej ekspansji",
          "Dług nominalny musi natychmiast spaść",
          "Możliwy efekt stabilizatorów automatycznych"
        ],
        "correct": 2,
        "feedback": "Część pogorszenia jest cykliczna. Do oceny decyzji fiskalnych potrzebne jest saldo skorygowane o cykl i inne czynniki."
      }
    ]
  },
  {
    "id": "fx",
    "title": "Waluty i rynek surowców",
    "intro": "Hipotetyczny importer kupuje surowiec w USD. Bez kosztów transportu, marży i hedgingu.",
    "rounds": [
      {
        "context": "Cena światowa wynosi 250 USD/t, USD/PLN=4,00.",
        "question": "Jaka jest wartość w złotych za tonę?",
        "options": [
          "1000 PLN/t",
          "62,50 PLN/t",
          "250 PLN/t"
        ],
        "correct": 0,
        "feedback": "250×4=1000 PLN/t."
      },
      {
        "context": "Cena USD spada o 5%, lecz USD/PLN rośnie do 4,40.",
        "question": "Jaka jest nowa wartość w PLN?",
        "options": [
          "950 PLN/t",
          "1045 PLN/t",
          "1100 PLN/t"
        ],
        "correct": 1,
        "feedback": "237,50×4,40=1045. Spadek ceny dolarowej nie wystarczył do skompensowania osłabienia PLN."
      },
      {
        "context": "Bank centralny podwyższa stopy bardziej, niż oczekiwał rynek; jednocześnie rośnie globalna awersja do ryzyka.",
        "question": "Czy kierunek zmiany USD/PLN jest jednoznaczny?",
        "options": [
          "Tak, USD/PLN zawsze spada",
          "Tak, USD/PLN zawsze rośnie",
          "Nie; kanały mogą działać w przeciwnych kierunkach"
        ],
        "correct": 2,
        "feedback": "Zaskoczenie stopami może wspierać PLN, natomiast globalna awersja do ryzyka może wspierać USD. Znaczenie ma bilans kanałów."
      }
    ]
  },
  {
    "id": "trilemma",
    "title": "Mała gospodarka otwarta i trylemat",
    "intro": "Hipotetyczna gospodarka z wysoką mobilnością kapitału, rozważa zmianę systemu kursowego.",
    "rounds": [
      {
        "context": "Rząd utrzymuje stały kurs i pełną mobilność kapitału.",
        "question": "Który cel jest ograniczony?",
        "options": [
          "Niezależna polityka pieniężna",
          "Istnienie podatków",
          "Pomiar inflacji"
        ],
        "correct": 0,
        "feedback": "Trylemat: pełne utrzymanie dwóch celów ogranicza trzeci. Rezerwy i przejściowe działania nie znoszą ograniczenia w długim okresie."
      },
      {
        "context": "Gospodarka przechodzi na płynny kurs, pozostawiając swobodę kapitału.",
        "question": "Jakie nowe pole manewru uzyskuje bank centralny?",
        "options": [
          "Gwarancję stałej ceny każdej waluty",
          "Większą niezależność stóp od polityki zagranicznej",
          "Możliwość utrzymywania trzech celów w pełni jednocześnie"
        ],
        "correct": 1,
        "feedback": "Płynny kurs pozwala na większą niezależność polityki, choć przepływy kapitału i kurs nadal wpływają na warunki finansowe."
      },
      {
        "context": "Partnerzy handlowi doświadczają recesji, która obniża popyt na eksport krajowy.",
        "question": "Co stanowi prawdopodobny pierwszy kanał transmisji?",
        "options": [
          "Automatyczny wzrost eksportu",
          "Brak oddziaływania na kraj przy płynnym kursie",
          "Spadek popytu zagranicznego i presja na krajową aktywność"
        ],
        "correct": 2,
        "feedback": "Spadek eksportu osłabia AD; kurs może częściowo amortyzować szok, ale nie gwarantuje pełnego wyrównania."
      }
    ]
  }
];if(typeof module==='object'&&module.exports)module.exports=data;else root.MACRO_SIMULATIONS=data;})(typeof globalThis==='object'?globalThis:this);