const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const root=path.join(__dirname,'..');
const source=fs.readFileSync(path.join(root,'management-content.js'),'utf8');
const data=vm.runInNewContext(source+'\nMANAGEMENT_TOPICS');
test('management content: seven modules, 66 unique lessons, 132 unique validated questions',()=>{
 assert.equal(data.length,66);
 assert.equal(new Set(data.map(t=>t.id)).size,66);
 assert.equal(new Set(data.map(t=>t.group)).size,7);
 const qs=data.flatMap(t=>t.questions);assert.equal(qs.length,132);assert.equal(new Set(qs.map(q=>q.id)).size,132);
 for(const t of data){for(const k of ['title','body','example','trap','source'])assert.ok(t[k].length>0,t.id);assert.equal(t.questions.length,2);for(const q of t.questions){assert.equal(q.options.length,4);assert.equal(new Set(q.options).size,4);assert.equal(q.options.filter(x=>x===q.answer).length,1);assert.ok(q.prompt&&q.explanation)}}
});
test('management scripts parse and separate storage',()=>{
 const ui=fs.readFileSync(path.join(root,'management.js'),'utf8');
 assert.doesNotThrow(()=>new vm.Script(ui));assert.match(ui,/economics-management-v1/);assert.doesNotMatch(ui,/economics-focus-v1/);
 const index=fs.readFileSync(path.join(root,'index.html'),'utf8');
 assert.match(index,/id="management"/);assert.match(index,/management-content\.js.*management\.js/s);
});

test('all lessons have reading sections, recall and open answers; old 62 recall IDs survive',()=>{
 const cards=data.flatMap(t=>[...t.flashcards,...(t.legacyRecall?t.questions:[])]);
 assert.equal(cards.length,251);assert.equal(new Set(cards.map(c=>c.id)).size,251);
 assert.equal(data.filter(t=>t.legacyRecall).length,31);
 assert.equal(data.flatMap(t=>t.sections).length,189);
 for(const t of data){assert.ok(t.sections.length>=2,t.id);assert.ok(t.sections.every(s=>s.length===2&&s[0]&&s[1]));assert.equal(t.open.length,2);assert.ok(t.open.every(Boolean));assert.ok(t.flashcards.length>=2)}
 for(const c of cards)assert.ok(c.prompt&&c.answer);
});
test('new laboratory model syntax and keys',()=>{
 const labs=require('../management-labs.js');
 assert.equal(Object.keys(labs).length,9);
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
