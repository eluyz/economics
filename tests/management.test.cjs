const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const root=path.join(__dirname,'..');
const source=fs.readFileSync(path.join(root,'management-content.js'),'utf8');
const data=vm.runInNewContext(source+'\nMANAGEMENT_TOPICS');
test('management content: seven modules, 80 unique lessons, 270 unique validated questions',()=>{
 assert.equal(data.length,80);
 assert.equal(new Set(data.map(t=>t.id)).size,80);
 assert.equal(new Set(data.map(t=>t.group)).size,7);
 const qs=data.flatMap(t=>t.questions);assert.equal(qs.length,270);assert.equal(new Set(qs.map(q=>q.id)).size,270);
 for(const t of data){for(const k of ['title','body','example','trap','source'])assert.ok(t[k].length>0,t.id);assert.ok(t.questions.length>=2);for(const q of t.questions){assert.equal(q.options.length,4);assert.equal(new Set(q.options).size,4);assert.equal(q.options.filter(x=>x===q.answer).length,1);assert.ok(q.prompt&&q.explanation)}}
});
test('management scripts parse and separate storage',()=>{
 const ui=fs.readFileSync(path.join(root,'management.js'),'utf8');
 assert.doesNotThrow(()=>new vm.Script(ui));assert.match(ui,/economics-management-v1/);assert.doesNotMatch(ui,/economics-focus-v1/);
 const index=fs.readFileSync(path.join(root,'index.html'),'utf8');
 assert.match(index,/id="management"/);assert.match(index,/management-content\.js.*management\.js/s);
});

test('all lessons have reading sections, recall and open answers; old 62 recall IDs survive',()=>{
 const cards=data.flatMap(t=>[...t.flashcards,...t.questions.slice(0,t.legacyRecall?2:0)]);
 assert.equal(cards.length,325);assert.equal(new Set(cards.map(c=>c.id)).size,325);
 assert.equal(data.filter(t=>t.legacyRecall).length,31);
 assert.equal(data.flatMap(t=>t.sections).length,291);
 for(const t of data){assert.ok(t.sections.length>=2,t.id);assert.ok(t.sections.every(s=>s.length===2&&s[0]&&s[1]));assert.equal(t.open.length,2);assert.ok(t.open.every(Boolean));assert.ok(t.flashcards.length>=2)}
 for(const c of cards)assert.ok(c.prompt&&c.answer);
});
test('new laboratory model syntax and keys',()=>{
 const labs=require('../management-labs.js');
 assert.equal(Object.keys(labs).length,15);
 for(const [id,l] of Object.entries(labs)){assert.ok(l.name&&l.title&&l.hint);const result=l.calc(l.fields.map(f=>f[1]));assert.ok(result.summary&&!result.error,id);assert.doesNotMatch(JSON.stringify(result),/NaN|Infinity/,id);}
});
test('scale and productivity: independent calculations and validation',()=>{
 const l=require('../management-labs.js');
 let r=l.scale.calc([1000,5,100,200]);assert.deepEqual(r.bars,[['Przed',15],['Po',10]]);
 r=l.productivity.calc([100,5,4,120,12,6]);assert.deepEqual(r.bars,[['A',23.75],['B',18]]);
 assert.ok(l.productivity.calc([10,11,1,1,0,1]).error);
 assert.match(l.productivity.calc([1,1,1,1,0,1]).rows[2][1],/baza 0/);
});
test('push-pull: stock balances and capacity shortfall',()=>{
 const l=require('../management-labs.js');
 let r=l.pull.calc([10,40,60,50,5]);assert.deepEqual(r.bars,[['Push — zapas',20],['Pull — zapas',5]]);assert.match(r.summary,/produkcja 35/);
 r=l.pull.calc([0,40,20,10,5]);assert.equal(r.rows[0][1],'30 / 30 szt.');
 r=l.pull.calc([80,20,10,50,5]);assert.match(r.summary,/pull: produkcja 0, zapas 60/);
});
test('decision matrix and expected values: ranking, ties and endpoints',()=>{
 const l=require('../management-labs.js');
 assert.match(l.matrix.calc([100,8,5,5,9]).summary,/wariant A/);
 assert.match(l.matrix.calc([0,8,5,5,9]).summary,/wariant B/);
 assert.match(l.matrix.calc([50,8,4,4,8]).summary,/Remis/);
 assert.match(l.risk.calc([60,10000,-3000,4000]).summary,/4800.00 zł/);
 assert.match(l.risk.calc([0,10000,-3000,4000]).summary,/-3000.00 zł/);
 assert.match(l.risk.calc([100,10000,-3000,4000]).summary,/10000.00 zł/);
});
test('motivation and manager grid: zero product, maxima and coordinates',()=>{
 const l=require('../management-labs.js');
 assert.equal(l.expectancy.calc([0.8,0.5,1]).bars[3][1],0.4);
 assert.equal(l.expectancy.calc([1,0,1]).bars[3][1],0);
 const points=l.arousal.calc([45]).curve.points;
 assert.equal(points.length,101);
 assert.equal(points.reduce((a,b)=>a[1]>b[1]?a:b)[0],30);
 assert.equal(points.reduce((a,b)=>a[2]>b[2]?a:b)[0],70);
 assert.deepEqual(l.managergrid.calc([1,9]).grid,{x:1,y:9});
 assert.match(l.managergrid.calc([4,7]).summary,/położenie pośrednie/);
});
test('budget selection: global optimum, no cost, ties',()=>{
 const l=require('../management-labs.js');
 assert.match(l.controlbudget.calc([6000,2500,4000,3500,5500,4500,7600]).summary,/A\+B; korzyść netto 3500.00/);
 assert.match(l.controlbudget.calc([0,1,2,1,2,1,2]).summary,/Brak; korzyść netto 0.00/);
 assert.match(l.controlbudget.calc([1,1,2,1,2,1,2]).summary,/A lub B lub C/);
});

test('SRS: intervals, overdue cards, reset, invalid data and stable UTC durations',()=>{
 const s=require('../management-study.js'),t=Date.UTC(2026,2,28,12);
 let x=null,now=t;for(const n of [1,3,7,14,30,60,60]){x=s.schedule(x,true,now);assert.equal(x.due-now,n*86400000);assert.equal(s.due(x,x.due-1),false);assert.equal(s.due(x,x.due),true);now=x.due}
 x=s.schedule(x,false,now);assert.equal(x.level,0);assert.equal(x.due-now,600000);
 assert.ok(s.due(undefined,t));assert.ok(s.due({level:90,due:0,last:0},t));
 assert.deepEqual(s.priority([{id:'new'},{id:'old'}],{old:{level:1,last:t-86400000,due:t}},t).map(c=>c.id),['old','new']);
});
test('structural models: unique nodes, valid edges, distinction of relationships',()=>{
 const s=require('../management-study.js');assert.equal(Object.keys(s.structures).length,7);
 for(const m of Object.values(s.structures)){const ids=m.nodes.map(n=>n[0]);assert.equal(new Set(ids).size,ids.length);for(const [a,b] of m.edges)assert.ok(a!==b&&ids.includes(a)&&ids.includes(b))}
 assert.equal(s.relations('line','w1').length,1);assert.deepEqual(s.relations('matrix','w1').map(r=>r.type),['polecenia funkcjonalne','koordynacja projektowa']);assert.equal(s.relations('staff','s')[0].type,'doradztwo');
});
test('six period flow: stock balance, independent totals, zero capacity and invalid round',()=>{
 const s=require('../management-study.js');let state={round:0,stock:5},total=0,sold=0;
 for(let i=0;i<6;i++){const prev=state;state=s.flowStep(state,20,15,'pull');assert.equal(prev.stock+state.production,state.sold+state.stock);assert.equal(state.sold+state.short,state.need);total+=state.cost;sold+=state.sold}
 assert.equal(total,184);assert.equal(sold,86);assert.equal(state.stock,3);
 assert.throws(()=>s.flowStep(state,20,15,'pull'));
 assert.deepEqual(s.flowStep({round:0,stock:0},0,0,'push'),{round:1,stock:0,production:0,sold:0,short:12,cost:60,need:12});
});

test('three difficulty groups and 109 open questions',()=>{
 const qs=data.flatMap(t=>t.questions);
 assert.equal(qs.filter(q=>!q.difficulty||q.difficulty==='easy').length,132);
 assert.equal(qs.filter(q=>q.difficulty==='medium').length,73);
 assert.equal(qs.filter(q=>q.difficulty==='hard').length,65);
 assert.equal(data.length+7+data.flatMap(t=>t.extraOpen||[]).length,109);
 for(const t of data)for(const x of t.extraOpen||[])assert.ok(x.length===2&&x.every(Boolean));
});
test('Order Flow: distinct denominators, empty production and invalid counts',()=>{
 const l=require('../management-labs.js');
 const r=l.ordermetrics.calc([12,10,9,4,5]);assert.match(r.summary,/75.00%; FPY 90.00%/);assert.equal(r.rows[2][1],'0.45 zam./os.-min');
 assert.match(l.ordermetrics.calc([12,0,0,4,5]).summary,/nieokreślony/);
 assert.ok(l.ordermetrics.calc([12,9,10,4,5]).error);
});
test('assignment: independently identified optimum, repeated person and baseline',()=>{
 const l=require('../management-labs.js');
 assert.match(l.assignment.calc([1,2,4,3,5]).summary,/Cykl 16 s; wydajność 225.00/);
 assert.equal(l.assignment.calc([1,2,3,4,5]).rows[2][1],'16 s');
 assert.ok(l.assignment.calc([1,1,2,3,4]).error);
});
test('order rules: priority, boundary and fallback',()=>{
 const l=require('../management-labs.js');
 assert.match(l.orderrules.calc([90,1,3,30,20]).summary,/R1/);
 assert.match(l.orderrules.calc([90,4,1,30,20]).summary,/R2/);
 assert.match(l.orderrules.calc([90,1,2,6,20]).summary,/R3/);
 assert.match(l.orderrules.calc([20,1,2,7,20]).summary,/R4/);
 assert.match(l.orderrules.calc([20,5,1,30,20]).summary,/R5/);
});
test('staffing: feasible capacity, all and none, budget error',()=>{
 const l=require('../management-labs.js');
 assert.match(l.staffing.calc([5,1,1,1,0,0]).summary,/3\/4/);
 assert.match(l.staffing.calc([8,1,1,1,1,1]).summary,/4\/4/);
 assert.match(l.staffing.calc([0,0,0,0,0,0]).summary,/0\/4/);
 assert.ok(l.staffing.calc([1,1,0,0,0,0]).error);
});
test('motivation: H/M conjunction, need match, cap and cost',()=>{
 const l=require('../management-labs.js');
 assert.match(l.motivationcards.calc([6000,1,2,0,0,0]).summary,/2\/3; 8 pkt; koszt 5000/);
 assert.match(l.motivationcards.calc([0,0,0,0,0,0]).summary,/0\/3; 0 pkt/);
 assert.ok(l.motivationcards.calc([10000,2,0,0,0,0]).error);
 assert.ok(l.motivationcards.calc([10000,1,0,1,1,0]).error);
 assert.ok(l.motivationcards.calc([1000,1,0,0,0,0]).error);
});
test('control points: two floors, threshold and savings conditional',()=>{
 const l=require('../management-labs.js');
 const r=l.controlscore.calc([10000,1,1,0,0]);assert.match(r.summary,/12\/20 pkt, 1124 sprawnych/);
 assert.equal(r.rows[3][1],'4 pkt');
 assert.equal(l.controlscore.calc([10000,0,0,0,0]).rows[3][1],'0 pkt');
 assert.equal(l.controlscore.calc([6250,1,1,0,0]).rows[3][1],'4 pkt');
 assert.equal(l.controlscore.calc([6000,1,1,0,0]).rows[3][1],'2 pkt');
 assert.equal(l.controlscore.calc([5000,1,1,0,0]).rows[3][1],'0 pkt');
 assert.ok(l.controlscore.calc([4999,1,1,0,0]).error);
});
test('quarters: no negative indicators, liquidity, delayed cash and full feasible plan',()=>{
 const s=require('../management-study.js');let q=s.quarterStart();
 assert.ok(s.quarterStep(q,'E').error);
 q=s.quarterStep(q,'A');assert.equal(q.cash,8);assert.equal(q.pending[3],3);
 q=s.quarterStep(q,'B');assert.equal(q.cash,7);assert.equal(q.pending[3],4);
 q=s.quarterStep(q,'C');assert.equal(q.incoming,4);assert.equal(q.cash,9);
 for(const a of ['D','D','D','A','B','C','D','D','D']){q=s.quarterStep(q,a);assert.ok(!q.error)}
 assert.deepEqual(q.metrics,[10,10,10]);assert.equal(q.success,true);assert.equal(q.cash,4);assert.ok(s.quarterStep(q,'F').error);
 assert.ok(s.quarterStep({round:3,cash:2,metrics:[3,3,3],pending:{}},'D').error);
 const m=s.quarterStep({round:3,cash:3,metrics:[3,3,3],pending:{}},'D');assert.equal(m.after,1);assert.equal(m.bonus,1);assert.equal(m.cash,2);
});
test('backup: strict known IDs, validation, no prototype injection and independent progress',()=>{
 const s=require('../management-study.js'),qs=data.flatMap(t=>t.questions),cards=data.flatMap(t=>[...t.questions.slice(0,t.legacyRecall?2:0),...t.flashcards]);
 const empty={read:{},answers:{},flash:{},srs:{},exams:[],lastLesson:null};
 const copy={...empty,read:{org:true},lastLesson:'org',answers:{[qs[0].id]:{ok:1,wrong:0,lastCorrect:true}},flash:{[cards[0].id]:'known'},srs:{[cards[0].id]:{level:1,last:0,due:86400000}}};
 assert.deepEqual(s.validateProgress(copy,data,qs,cards),copy);
 assert.throws(()=>s.validateProgress({...copy,read:{unknown:true}},data,qs,cards));
 assert.throws(()=>s.validateProgress({...copy,read:JSON.parse('{"__proto__":true}')},data,qs,cards));
 assert.throws(()=>s.validateProgress({...copy,answers:{[qs[0].id]:{ok:-1,wrong:0,lastCorrect:true}}},data,qs,cards));
 assert.throws(()=>s.validateProgress({...copy,srs:{[cards[0].id]:{level:90,last:0,due:0}}},data,qs,cards));
 const grouped=data.flatMap(t=>t.questions.map(q=>({...q,group:t.group,topic:t.id})));const p=s.learningPlan(data,grouped,cards,{...empty,answers:{[qs[0].id]:{ok:0,wrong:1,lastCorrect:false}}},0);
 assert.equal(p.due,325);assert.equal(p.weak.group,'W1');assert.equal(p.next.id,'org');
});

test('staffing four rounds: budgets, work units, competency matching, retirement and frozen hierarchy',()=>{
 const m=require('../management-study.js'),blank=r=>m.staffTasks[r].map(()=>["",""]);
 let s=m.staffStart();const ids=["A","B","C","D","E","G"],a=[["E","G"],["C","D"],["B","E"],["D","G"],["A","A"],["",""]];
 assert.equal(m.staffRoster(s,ids).cost,9);
 assert.ok(m.staffRoster(s,m.staffPeople.map(p=>p.id)).error);
 assert.ok(m.staffStep(s,ids,[["A","C"],...blank(0).slice(1)]).error);
 assert.ok(m.staffStep(s,ids,[["E",""],...blank(0).slice(1)]).error);
 assert.ok(m.staffStep(s,ids,[...a.slice(0,5),["D","B"]]).error);
 s=m.staffStep(s,ids,a);assert.equal(s.round,1);assert.equal(s.history[0].completed,5);assert.equal(s.history[0].budget,12);
 const team=["A","B","D","E","F","G","H"];assert.ok(m.staffRoster(s,[...ids,"F","H","I"]).error);
 s=m.staffStep(s,team,blank(1));assert.deepEqual(s.retired,["C"]);assert.equal(s.history[1].cost,12);
 assert.ok(m.staffRoster(s,[...team,"C"]).error);assert.equal(m.staffRoster(s,team).budget,14);
 s=m.staffStep(s,team,blank(2));s=m.staffStep(s,team,blank(3));assert.equal(s.round,4);assert.equal(s.history[3].budget,15);assert.ok(m.staffRoster(s,team).error);
 const groups=[{name:"Sprzedaż",lead:"B",members:["B","D","G"]},{name:"Operacje",lead:"E",members:["E","F","H"]}];
 assert.deepEqual(m.staffStructure(s,"A",groups),{ok:true,span:2,reach:6});
 assert.ok(m.staffStructure(s,"B",groups).error);
 assert.ok(m.staffStructure(s,"A",[groups[0],{...groups[1],members:["E","F","B"]}]).error);
 assert.ok(m.staffStructure(s,"A",[{name:"Wszyscy",lead:"B",members:team.slice(1)}]).error);
});
test('motivation four rounds: original exercise constraints, budget, reset and scoring',()=>{
 const m=require('../management-study.js'),blank=()=>Array(18).fill(0);
 assert.deepEqual(m.motivationBudgets,[24000,18000,40000,30000]);
 assert.deepEqual([0,1,2,3].map(r=>m.motivationPeople(r).length),[10,10,14,14]);
 assert.deepEqual(m.motivationPeople(0).map(p=>p.z),m.motivationPeople(3).slice(0,10).map(p=>p.z));
 let a=blank();a[0]=1;let r=m.motivationRound(0,a);
 assert.equal(r.count,1);assert.equal(r.score,1);assert.equal(r.cost,2000);assert.equal(r.rows[0].h,1);assert.equal(r.rows[0].m,0);
 r=m.motivationRound(1,a);assert.equal(r.count,0);assert.equal(r.rows[0].h,0);assert.equal(r.rows[0].m,-1);
 a=blank();a[10]=1;r=m.motivationRound(1,a);assert.equal(r.score,3);assert.equal(r.rows[0].p,2);assert.equal(r.cost,4000);
 a=blank();a[0]=2;assert.ok(m.motivationRound(0,a).error);
 a=blank();a[0]=1;a[5]=1;a[10]=1;assert.ok(m.motivationRound(0,a).error);
 a=m.motivationDeck.map(c=>m.motivationPeople(1).filter(p=>p.need===c.need)[Math.floor((c.id-1)/5)%2].id);assert.ok(m.motivationRound(1,a).error);
 assert.ok(m.motivationRound(4,blank()).error);assert.equal(m.motivationRound(3,blank()).score,0);
});
test('coverage regression: eight named change types, comparative controls and ethics',()=>{
 const get=id=>data.find(t=>t.id===id).sections.map(x=>x[1]).join(" ");
 for(const name of ["samobójca","rzemieślnik","spryciarz","kreatywny indywidualista","grupowy ideowiec","biurokratyczny społecznik","grupowy innowator","zwycięzca"])assert.ok(get("culture-change-axes").includes(name),name);
 assert.match(get("likert"),/8\. Wyniki/);assert.match(get("controlsystem"),/Sześć wymiarów|podporządkowanie \/ zaangażowanie/);
 assert.match(get("culture-trust-ethics"),/Sztompki/);assert.match(get("staffing-capacity"),/12\/13\/14\/15/);
});

test('final culture coverage: comparative models, source conventions and retrieval cards',()=>{
 const expected={
 'culture':'Rozwój badań a trzy sposoby rozumienia kultury',
 'culture-symbols':'Metody badań dopasowane do perspektywy',
 'culture-hatch':'Trzy poziomy u różnych autorów',
 'hofstede':'Interpretacja pięciu wymiarów omawianych w książce',
 'culture-competing':'Macierz wartości konkurujących i miary sukcesu',
 'culture-trompenaars':'Motywowanie, awans i zmiana w czterech typach',
 'culture-sikorski':'Heterogeniczność a wspólne cele',
 'culture-peters-deal':'Ryzyko i szybkość feedbacku — cztery przypadki',
 'culture-three-axis':'Osiem typów w praktyce — kolektywizm',
 'culture-context':'Klasyfikacje czynników według autorów',
 'change':'Granice świadomej zmiany i skutki niedopasowania',
 'culture-change-models':'Model 7S i wzajemna zgodność elementów',
 'culture-change-roles':'Kompetencje lidera — szersza lista',
 'culture-reactions':'Macierz reakcji na zmianę kulturową',
 'culture-opposition':'Przyczyny oporu według Sikorskiego i Stonera z Wanklem'
 };
 for(const [id,title] of Object.entries(expected)){
  const t=data.find(t=>t.id===id);assert.ok(t.sections.some(s=>s[0]===title&&s[1].length>=180),id);
  assert.equal(new Set(t.sections.map(s=>s[0])).size,t.sections.length,id);
 }
 const cards=data.flatMap(t=>t.flashcards).filter(c=>c.id.includes('-final-'));assert.equal(cards.length,10);
 assert.equal(cards.find(c=>c.id==='culture-competing-final-quadrants').answer,'Adhokracja.');
 assert.match(cards.find(c=>c.id==='culture-peters-deal-final-risk-feedback').answer,/zrównoważona/);
 assert.match(cards.find(c=>c.id==='culture-change-models-final-seven-s').answer,/umiejętności/);
});

// Fixed answer checks for newly covered source classifications; not derived from option order.
test('final culture assessment: independent classification cases and stable IDs',()=>{
 const byId=new Map(data.flatMap(t=>t.questions).map(q=>[q.id,q]));
 const expected={
 'culture-audit-variable':'Zmiennej niezależnej',
 'culture-competing-audit-axes':'Orientacja zewnętrzna i stabilność/kontrola',
 'culture-trompenaars-audit-incubator':'Inkubator',
 'culture-three-axis-audit-teams':'Prężne zespoły',
 'culture-change-models-audit-7s':'Skills',
 'culture-reactions-audit-locus':'Wewnętrzne umiejscowienie kontroli',
 'culture-opposition-audit-prestige':'Prestiżowa',
 'culture-trust-ethics-audit-trust':'Kontekst strukturalny'
 };
 for(const [id,answer] of Object.entries(expected))assert.equal(byId.get(id)?.answer,answer,id);
 assert.equal([...byId.keys()].filter(id=>id.includes('-audit-')).length,20);
 assert.equal(new Set([...byId.values()].map(q=>q.prompt)).size,byId.size);
 assert.doesNotMatch(source,/\\b(?:UWM|Olsztyn|Uniwersytet)\\b|@[\\w.-]+\\.pl/i);
});
