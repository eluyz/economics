/* Independent educational models. Times in UTC elapsed milliseconds, not calendar days. */
const MANAGEMENT_STUDY=(()=>{
 const DAY=86400000,intervals=[1,3,7,14,30,60];
 function validSchedule(x){return !!x&&Number.isInteger(x.level)&&x.level>=0&&x.level<=intervals.length&&Number.isSafeInteger(x.due)&&x.due>=0&&Number.isSafeInteger(x.last)&&x.last>=0&&x.due>=x.last}
 function schedule(old,known,now){if(!Number.isSafeInteger(now)||now<0)throw Error("Invalid time");const level=known?Math.min(intervals.length,(validSchedule(old)?old.level:0)+1):0;return {level,last:now,due:now+(level?intervals[level-1]*DAY:10*60000)}}
 function due(x,now){return !validSchedule(x)||x.due<=now}
 function priority(cards,schedules,now){return [...cards].sort((a,b)=>{const x=schedules[a.id],y=schedules[b.id];return (validSchedule(x)?0:1)-(validSchedule(y)?0:1)||(validSchedule(x)&&validSchedule(y)?x.due-y.due:0)})}
 const structures={
 line:{name:"Liniowa",nodes:[["d","Dyrektor",170,32],["a","Kierownik A",80,116],["b","Kierownik B",260,116],["w1","Pracownik A",80,205],["w2","Pracownik B",260,205]],edges:[["d","a","line"],["d","b","line"],["a","w1","line"],["b","w2","line"]],note:"Każdy podwładny ma jednego bezpośredniego przełożonego. Zaleta: jasna odpowiedzialność. Ryzyko: przeciążenie kierownika."},
 functional:{name:"Funkcjonalna",nodes:[["d","Dyrektor",170,32],["a","Produkcja",80,116],["b","Jakość",260,116],["w1","Pracownik A",80,205],["w2","Pracownik B",260,205]],edges:[["d","a","line"],["d","b","line"],["a","w1","functional"],["a","w2","functional"],["b","w1","functional"],["b","w2","functional"]],note:"Kierownicy specjalistyczni wydają polecenia w zakresie swoich funkcji. Zaleta: wiedza fachowa. Ryzyko: sprzeczne polecenia."},
 staff:{name:"Liniowo-sztabowa",nodes:[["d","Dyrektor",90,32],["s","Sztab",250,32],["a","Kierownik A",80,116],["b","Kierownik B",260,116],["w1","Pracownik A",80,205],["w2","Pracownik B",260,205]],edges:[["d","a","line"],["d","b","line"],["a","w1","line"],["b","w2","line"],["s","d","advice"]],note:"Sztab doradza dyrektorowi; nie przejmuje automatycznie władzy służbowej. Zaleta: fachowe wsparcie. Ryzyko: niejasny podział odpowiedzialności."},
 division:{name:"Dywizjonalna",nodes:[["d","Centrala",170,32],["a","Produkt A",80,116],["b","Produkt B",260,116],["w1","Operacje A",80,205],["w2","Operacje B",260,205]],edges:[["d","a","line"],["d","b","line"],["a","w1","line"],["b","w2","line"]],note:"Grupowanie wokół produktów lub rynków; każda dywizja może posiadać własne funkcje. Zaleta: odpowiedzialność za produkt. Ryzyko: powielanie funkcji."},
 matrix:{name:"Macierzowa",nodes:[["d","Dyrektor",170,28],["f","Funkcja",80,104],["p","Projekt",260,104],["w1","Specjalista A",80,205],["w2","Specjalista B",260,205]],edges:[["d","f","line"],["d","p","line"],["f","w1","functional"],["f","w2","functional"],["p","w1","project"],["p","w2","project"]],note:"Dwa wymiary koordynacji: funkcja i projekt. Zaleta: dzielenie kompetencji. Ryzyko: konflikty priorytetów."},
 flat:{name:"Płaska",nodes:[["d","Kierownik",170,32],["a","A",44,160],["b","B",128,160],["c","C",212,160],["e","D",296,160]],edges:[["d","a","line"],["d","b","line"],["d","c","line"],["d","e","line"]],note:"Dwa szczeble i czterech bezpośrednich podwładnych. Szeroka rozpiętość wymaga odpowiedniej samodzielności zespołu."},
 tall:{name:"Smukła",nodes:[["d","Dyrektor",170,28],["a","Kierownik",170,93],["b","Brygadzista",170,158],["c","Pracownik",170,223]],edges:[["d","a","line"],["a","b","line"],["b","c","line"]],note:"Więcej szczebli i wąska rozpiętość. Przykład pokazuje tylko zasadę, a nie porównanie liczby zatrudnionych."}
 };
 const relationNames={line:"podległość służbowa",functional:"polecenia funkcjonalne",advice:"doradztwo",project:"koordynacja projektowa"};
 function relations(id,node){const s=structures[id];if(!s||!s.nodes.some(n=>n[0]===node))return [];const label=n=>s.nodes.find(x=>x[0]===n)[1];return s.edges.filter(x=>x[0]===node||x[1]===node).map(([a,b,k])=>({from:label(a),to:label(b),type:relationNames[k]}))}
 // Toy multi-period model: integer demand, capacities, no randomness or hidden scoring.
 const demand=[12,18,8,22,10,16];
 function flowStep(state,capacity,plan,policy){if(!Number.isInteger(capacity)||capacity<0||capacity>30||!Number.isInteger(plan)||plan<0||plan>30||!["push","pull"].includes(policy)||!Number.isInteger(state.round)||state.round<0||state.round>=demand.length||!Number.isInteger(state.stock)||state.stock<0)throw Error("Invalid round");const need=demand[state.round],production=Math.min(capacity,policy==="pull"?Math.max(0,need+3-state.stock):plan),available=state.stock+production,sold=Math.min(available,need),stock=available-sold,short=need-sold,cost=production*2+stock+short*5;return {round:state.round+1,stock,production,sold,short,cost,need}}
 const changeCases=[
 {prompt:"Ludzie nie rozumieją powodu zmiany i obawiają się utraty kompetencji.",options:["Wyjaśnić cel, wysłuchać obaw i zapewnić wsparcie","Wprowadzić natychmiast sankcje bez rozmowy","Zmienić wyłącznie logo"],answer:0,why:"Rozmrożenie obejmuje przygotowanie i poczucie bezpieczeństwa."},
 {prompt:"Zespół zaakceptował potrzebę zmiany, ale nie zna nowego procesu.",options:["Oczekiwać natychmiastowych wyników bez szkolenia","Przećwiczyć proces pilotażowo i zapewnić feedback","Przejść od razu do utrwalania"],answer:1,why:"Wdrożenie wymaga umiejętności, informacji i możliwości uczenia się."},
 {prompt:"Nowe praktyki działają w pilotażu, lecz stary system premii nagradza dawne zachowania.",options:["Zignorować premię","Zrezygnować z kontroli","Dopasować nagrody, procedury i zachowania kierowników"],answer:2,why:"Utrwalanie wymaga spójnych bodźców i praktyk."},
 {prompt:"Pracownik otwarcie wskazuje, że nowe narzędzie pomija ważne dane.",options:["Sprawdzić zarzut i poprawić projekt, jeśli jest zasadny","Uznać każdy sprzeciw za sabotaż","Ukryć wynik testu"],answer:0,why:"Racjonalny opór dostarcza informacji zwrotnej."}
 ];

 const quarterActions=[
 {id:"A",name:"Inwestycja rozwojowa",cash:-2,gains:[2,0,0],delay:2,returnCash:3},
 {id:"B",name:"Usprawnienie stabilności",cash:-1,gains:[0,2,0],delay:1,returnCash:1},
 {id:"C",name:"Rozwój rynku",cash:-2,gains:[0,0,2],delay:3,returnCash:4},
 {id:"D",name:"Zrównoważona poprawa",cash:-2,gains:[1,1,1],delay:0,returnCash:0},
 {id:"E",name:"Redukcja kosztów rozwoju",cash:2,gains:[-1,0,0],delay:0,returnCash:0},
 {id:"F",name:"Utrzymanie działalności",cash:1,gains:[0,0,0],delay:0,returnCash:0}
 ];
 function quarterStart(){return {round:0,cash:10,metrics:[0,0,0],pending:{}}}
 function quarterStep(s,id){const a=quarterActions.find(x=>x.id===id);if(!a||s.round>=12||s.round<0)return {error:"Nieprawidłowa decyzja lub koniec gry."};
 const round=s.round+1,incoming=s.pending[round]||0,available=s.cash+incoming,after=available+a.cash,metrics=s.metrics.map((x,i)=>x+a.gains[i]);
 if(after<(round>=4?1:0))return {error:"Brak środków lub wymaganej rezerwy płynnościowej."};
 if(metrics.some(x=>x<0))return {error:"Wskaźnik nie może spaść poniżej zera."};
 const pending={...s.pending};delete pending[round];if(a.delay&&round+a.delay<=12)pending[round+a.delay]=(pending[round+a.delay]||0)+a.returnCash;
 const milestone=round===4?4:round===8?7:Infinity,bonus=Number(metrics.every(x=>x>=milestone)),success=round===12&&metrics.every(x=>x>=10),finalBonus=success?metrics.filter(x=>x>=11).length:0;
 return {round,cash:after+bonus+finalBonus,metrics,pending,incoming,available,after,bonus,finalBonus,success,action:id};
 }
 const object=x=>!!x&&typeof x==="object"&&!Array.isArray(x);
 const nonnegative=x=>Number.isSafeInteger(x)&&x>=0;
 function validateProgress(raw,topics,questions,cards){
 if(!object(raw))throw Error("Nieprawidłowa struktura zapisu.");
 const result={read:{},answers:{},flash:{},srs:{},exams:[],lastLesson:null};
 for(const k of ["read","answers","flash","srs"])if(!object(raw[k]))throw Error("Brak lub błędna sekcja "+k+".");
 if(!Array.isArray(raw.exams)||raw.exams.length>50)throw Error("Nieprawidłowa historia testów.");
 const topicIds=new Set(topics.map(t=>t.id)),questionIds=new Set(questions.map(q=>q.id)),cardIds=new Set(cards.map(q=>q.id));
 for(const [id,v] of Object.entries(raw.read)){if(!topicIds.has(id)||v!==true)throw Error("Nieznana lub błędna lekcja.");result.read[id]=true}
 for(const [id,v] of Object.entries(raw.answers)){if(!questionIds.has(id)||!object(v)||!nonnegative(v.ok)||!nonnegative(v.wrong)||v.ok+v.wrong>Number.MAX_SAFE_INTEGER-1||typeof v.lastCorrect!=="boolean")throw Error("Błędna odpowiedź w zapisie.");result.answers[id]={ok:v.ok,wrong:v.wrong,lastCorrect:v.lastCorrect}}
 for(const [id,v] of Object.entries(raw.flash)){if(!cardIds.has(id)||!["known","again"].includes(v))throw Error("Błędna ocena fiszki.");result.flash[id]=v}
 for(const [id,v] of Object.entries(raw.srs)){if(!cardIds.has(id)||!validSchedule(v))throw Error("Błędny termin powtórki.");result.srs[id]={level:v.level,due:v.due,last:v.last}}
 for(const v of raw.exams){if(!object(v)||!nonnegative(v.score)||!Number.isInteger(v.count)||v.count<1||v.count>questions.length||v.score>v.count||typeof v.date!=="string"||!Number.isFinite(Date.parse(v.date)))throw Error("Błędny wynik testu.");result.exams.push({date:v.date,score:v.score,count:v.count})}
 if(raw.lastLesson!==null&&!topicIds.has(raw.lastLesson))throw Error("Nieznana ostatnia lekcja.");result.lastLesson=raw.lastLesson;
 return result;
 }
 function learningPlan(topics,questions,cards,state,now){
 const groups=[...new Set(topics.map(t=>t.group))].map(group=>{const qs=questions.filter(q=>q.group===group),answered=qs.filter(q=>state.answers[q.id]),wrong=answered.filter(q=>!state.answers[q.id].lastCorrect);return {group,total:qs.length,answered:answered.length,wrong:wrong.length,accuracy:answered.length?(answered.length-wrong.length)/answered.length:null}});
 const weak=groups.filter(g=>g.wrong>0).sort((a,b)=>b.wrong-a.wrong||a.accuracy-b.accuracy)[0]||null;
 return {next:topics.find(t=>!state.read[t.id])||null,due:cards.filter(q=>due(state.srs[q.id],now)).length,groups,weak};
 }
 return {DAY,intervals,validSchedule,schedule,due,priority,structures,relations,flowStep,demand,changeCases,quarterActions,quarterStart,quarterStep,validateProgress,learningPlan};
})();
if(typeof module!=="undefined"&&module.exports)module.exports=MANAGEMENT_STUDY;
