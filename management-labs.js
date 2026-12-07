/* Author-created, simplified management models. No external dependencies. */
const MANAGEMENT_LABS = (() => {
  const format=(x,n=2)=>Number(x).toFixed(n);
  const fields=(...f)=>f;
  const rows=(...r)=>r;
  const configs={
    scale:{
      name:"Ekonomika skali · koszt jednostkowy",title:"Rozkład kosztów stałych",fields:fields(["Koszt stały (zł)",1000,0,10000000],["Koszt zmienny (zł/szt.)",5,0,10000,0.1],["Produkcja (szt.)",100,1,1000000],["Produkcja po zmianie (szt.)",200,1,1000000]),
      hint:"Przy stałych kosztach jednostkowych zmiennych i kosztach stałych w badanym zakresie. Nie obejmuje przeciążeń, rabatów ani ograniczeń zdolności produkcyjnej.",
      calc:([fixed,variable,q1,q2])=>{const a=fixed/q1+variable,b=fixed/q2+variable;return {summary:"Koszt jednostkowy przed: "+format(a)+" zł; po: "+format(b)+" zł.",rows:rows(["Koszt całkowity przed",format(fixed+q1*variable)+" zł"],["Koszt całkowity po",format(fixed+q2*variable)+" zł"],["Zmiana KJ",format(b-a)+" zł/szt."],["Wzór","KJ = KS / Q + KZ jednostkowy"]),bars:[["Przed",a],["Po",b]],unit:"zł/szt.",explain:"Większa produkcja rozkłada koszty stałe na więcej sztuk. Nie musi oznaczać niższego kosztu całkowitego."}}
    },
    productivity:{
      name:"Order Flow · produktywność i jakość",title:"Porównanie dwóch organizacji pracy",fields:fields(["Zamówienia A (szt.)",100,1,100000],["Błędne A (szt.)",5,0,100000],["Czas A (roboczogodziny)",4,0.1,10000,0.1],["Zamówienia B (szt.)",120,1,100000],["Błędne B (szt.)",12,0,100000],["Czas B (roboczogodziny)",6,0.1,10000,0.1]),
      hint:"Porównuj poprawne zamówienia na roboczogodzinę, a nie samą liczbę wyprodukowanych sztuk. Czas oznacza sumę godzin wszystkich pracowników.",
      calc:([a,ea,ha,b,eb,hb])=>{if(ea>a||eb>b)return {error:"Liczba błędnych zamówień nie może przekraczać liczby wszystkich zamówień."};const pa=(a-ea)/ha,pb=(b-eb)/hb;return {summary:"A: "+format(pa)+"; B: "+format(pb)+" poprawnych zamówień/h.",rows:rows(["Poprawne zamówienia A / B",(a-ea)+" / "+(b-eb)],["Wadliwość A / B",format(ea/a*100)+"% / "+format(eb/b*100)+"%"],["Zmiana produktywności",pa===0?"Nieokreślona względnie (baza 0)":format((pb-pa)/pa*100)+"%"]),bars:[["A",pa],["B",pb]],unit:"poprawne zamówienia/h",explain:"Wyższa produkcja ogółem nie gwarantuje wyższej produktywności. Uwzględnij jakość i nakład pracy."}}
    },
    pull:{
      name:"Lean · produkcja pchana i ssąca",title:"Zapasy i niezaspokojony popyt",fields:fields(["Zapas początkowy (szt.)",10,0,1000],["Popyt w okresie (szt.)",40,0,1000],["Produkcja planowana push (szt.)",60,0,1000],["Zdolność produkcyjna (szt.)",50,0,1000],["Zapas docelowy pull (szt.)",5,0,1000]),
      hint:"Jednookresowy model, znany popyt, brak czasu dostawy i brak wad. Push realizuje plan do limitu zdolności; pull uzupełnia popyt i zapas docelowy do limitu.",
      calc:([stock,demand,plan,capacity,target])=>{const push=Math.min(plan,capacity),pull=Math.min(capacity,Math.max(0,demand+target-stock));const out=p=>({end:Math.max(0,stock+p-demand),short:Math.max(0,demand-stock-p)}),a=out(push),b=out(pull);return {summary:"Push: produkcja "+push+", zapas "+a.end+"; pull: produkcja "+pull+", zapas "+b.end+".",rows:rows(["Niedobór push / pull",a.short+" / "+b.short+" szt."],["Zapas końcowy push / pull",a.end+" / "+b.end+" szt."],["Produkcja pull","min(zdolność, max(0, popyt + zapas docelowy − zapas początkowy))"]),bars:[["Push — zapas",a.end],["Pull — zapas",b.end]],unit:"szt.",explain:"System ssący ogranicza produkcję bez zapotrzebowania. Przy niewystarczającej zdolności oba systemy mogą nie zaspokoić popytu."}}
    },
    matrix:{
      name:"Decyzje · macierz ważona",title:"Ocena dwóch legalnych wariantów",fields:fields(["Waga ekonomiczności (%)",60,0,100],["Ekonomiczność A (0–10)",8,0,10,0.1],["Szybkość A (0–10)",5,0,10,0.1],["Ekonomiczność B (0–10)",5,0,10,0.1],["Szybkość B (0–10)",9,0,10,0.1]),
      hint:"Oba warianty spełniają obowiązkowe ograniczenia. Oceny są już ujednolicone: wyższa to lepsza. Waga szybkości = 100% − waga ekonomiczności.",
      calc:([w,a1,a2,b1,b2])=>{const a=w/100*a1+(1-w/100)*a2,b=w/100*b1+(1-w/100)*b2;return {summary:Math.abs(a-b)<1e-9?"Remis w modelu.":("Wyższa ocena: wariant "+(a>b?"A":"B")+"."),rows:rows(["Ocena A",format(a)],["Ocena B",format(b)],["Waga szybkości",(100-w)+"%"]),bars:[["A",a],["B",b]],unit:"pkt / 10",explain:"Zmień wagę i sprawdź, czy ranking się odwraca. Wynik nie zastępuje oceny legalności ani ryzyka."}}
    },
    risk:{
      name:"Decyzje · wartość oczekiwana",title:"Wybór przy znanym prawdopodobieństwie",fields:fields(["Prawdopodobieństwo sukcesu (%)",60,0,100],["Wynik A przy sukcesie (zł)",10000,-1000000,1000000],["Wynik A przy niepowodzeniu (zł)",-3000,-1000000,1000000],["Pewny wynik B (zł)",4000,-1000000,1000000]),
      hint:"Model dwóch wzajemnie wykluczających się wyników; prawdopodobieństwa sumują się do 100%. Porównujemy oczekiwane wartości pieniężne, bez awersji do ryzyka.",
      calc:([p,success,loss,safe])=>{const a=p/100*success+(1-p/100)*loss;return {summary:"Wartość oczekiwana A: "+format(a)+" zł; B: "+format(safe)+" zł.",rows:rows(["Wybór według wartości oczekiwanej",Math.abs(a-safe)<1e-9?"Remis":a>safe?"A":"B"],["Prawdopodobieństwo niepowodzenia",(100-p)+"%"],["Wzór","EV = p × wynik sukcesu + (1 − p) × wynik niepowodzenia"]),explain:"Wartość oczekiwana nie jest gwarantowanym wynikiem pojedynczej decyzji. Przy nieznanych prawdopodobieństwach nie należy ich wymyślać."}}
    },
    expectancy:{
      name:"Vroom · oczekiwania i nagroda",title:"Trzy czynniki motywacji",fields:fields(["Oczekiwanie E (0–1)",0.8,0,1,0.1],["Instrumentalność I (0–1)",0.5,0,1,0.1],["Wartościowość V (0–1)",1,0,1,0.1]),
      hint:"Uproszczony dydaktyczny model jednej pozytywnie ocenianej nagrody: E × I × V. Liczby są przyjętymi ocenami, nie pomiarami psychologicznymi.",
      calc:([a,b,c])=>{const v=a*b*c;return {summary:"Indeks modelowy: "+format(v,3)+" (0–1).",rows:rows(["Oczekiwanie",format(a)],["Instrumentalność",format(b)],["Wartościowość",format(c)]),bars:[["E",a],["I",b],["V",c],["Iloczyn",v]],unit:"indeks 0–1",explain:"Jeśli jeden czynnik jest zerowy, iloczyn wynosi zero. Podwyższenie wartości nagrody nie usuwa problemu braku wiary w jej uzyskanie."}}
    },
    arousal:{
      name:"Yerkes–Dodson · pobudzenie i trudność",title:"Schemat dwóch krzywych",fields:fields(["Pobudzenie (skala umowna 0–100)",45,0,100]),
      hint:"Wizualizacja ilustracyjna, nie empiryczna prognoza wykonania ani uniwersalny wzór psychologiczny. Maksimum trudnego zadania ustawiono umownie przy 30, łatwego przy 70.",
      calc:([x])=>{const model=(v,p)=>Math.exp(-((v-p)**2)/(2*23**2))*100;const a=model(x,30),b=model(x,70);return {summary:"Przy pobudzeniu "+x+": trudne "+format(a,1)+", łatwe "+format(b,1)+" (jednostki umowne).",rows:rows(["Umowne optimum trudnego","30"],["Umowne optimum łatwego","70"]),curve:{x,points:Array.from({length:101},(_,i)=>[i,model(i,30),model(i,70)])},explain:"Zwiększanie pobudzenia może początkowo poprawiać wykonanie, a po przekroczeniu optimum pogarszać. Trudne zadania mają na schemacie niższe optimum."}}
    },
    managergrid:{
      name:"Blake i Mouton · siatka kierownicza",title:"Dwie osie stylu kierowania",fields:fields(["Orientacja na zadania (1–9)",9,1,9],["Orientacja na ludzi (1–9)",9,1,9]),
      hint:"Współrzędne: X = zadania, Y = ludzie. Pięć klasycznych pól jest punktami odniesienia; wynik pośredni nie musi należeć do jednej kategorii.",
      calc:([x,y])=>{const names={"1,1":"Minimalna orientacja na oba wymiary","9,1":"Silna orientacja na zadania","1,9":"Silna orientacja na ludzi","5,5":"Kompromis","9,9":"Silna orientacja na oba wymiary"};return {summary:"Pozycja ("+x+", "+y+"): "+(names[x+","+y]||"położenie pośrednie")+".",grid:{x,y},explain:"Siatka opisuje orientację, nie przewiduje automatycznie skuteczności konkretnego kierownika."}}
    },
    controlbudget:{
      name:"Kontrola · wybór działań przy budżecie",title:"Optymalizacja kombinacji inwestycji kontrolnych",fields:fields(["Budżet (zł)",6000,0,100000],["Koszt A (zł)",2500,0,100000],["Uniknięte straty A (zł)",4000,0,100000],["Koszt B (zł)",3500,0,100000],["Uniknięte straty B (zł)",5500,0,100000],["Koszt C (zł)",4500,0,100000],["Uniknięte straty C (zł)",7600,0,100000]),
      hint:"Trzy niezależne, addytywne działania; każde można wybrać najwyżej raz. Maksymalizujemy korzyść netto (uniknięte straty minus koszty) przy ograniczeniu budżetu; brak premii za niewykorzystane środki.",
      calc:([budget,...v])=>{const options=[];for(let mask=0;mask<8;mask++){let cost=0,benefit=0,labels=[];for(let i=0;i<3;i++)if(mask&(1<<i)){cost+=v[2*i];benefit+=v[2*i+1];labels.push("ABC"[i])}if(cost<=budget)options.push({label:labels.join("+")||"Brak",cost,net:benefit-cost})}const max=Math.max(...options.map(o=>o.net)),best=options.filter(o=>o.net===max);return {summary:"Najlepszy wariant: "+best.map(o=>o.label).join(" lub ")+"; korzyść netto "+format(max)+" zł.",rows:options.map(o=>[o.label,"koszt "+format(o.cost)+" zł · netto "+format(o.net)+" zł · pozostaje "+format(budget-o.cost)+" zł"]),explain:"Przy innych regułach punktacji, zależnych efektach lub premii za oszczędność optimum może być inne. Model nie odtwarza oryginalnego ćwiczenia."}}
    }
  };
  return configs;
})();
if(typeof module!=="undefined"&&module.exports)module.exports=MANAGEMENT_LABS;
