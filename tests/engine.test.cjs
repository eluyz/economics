const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const html=fs.readFileSync(path.join(__dirname,'..','index.html'),'utf8');
const script=html.split('<script>')[1].split('</script>')[0];
const E=require('../micro-engine.js');
test('browser script syntax',()=>assert.doesNotThrow(()=>new Function(script)));
test('card B independent reference calculations',()=>{
 assert.deepEqual(E.eq(100,2,-50,3),{p:30,q:40});
 assert.equal(E.arc(4,6,110,90),-.5);
 assert.equal(3*40-50-(100-2*40),50);
 assert.equal(6*90-4*110,100);
 assert.deepEqual(E.optimum(18,2,4,[16,12,8,4,2],[32,24,16,8,4]),[{i:3,j:3,cost:18,u:108}]);
});
test('arc is symmetric when direction reverses',()=>assert.equal(E.arc(4,6,110,90),E.arc(6,4,90,110)));
test('numeric parser rejects malformed and nonfinite values',()=>{
 assert.equal(E.parse('−0,5'),-.5);assert.equal(E.parse('1/2'),.5);
 for(const x of ['', 'abc','3x','1/0','Infinity','2+2'])assert.equal(E.match(x,0),false);
});
test('discrete optimum may leave unspent budget; returns all ties',()=>{
 assert.deepEqual(E.optimum(3,2,2,[10],[10]),[{i:0,j:1,cost:2,u:10},{i:1,j:0,cost:2,u:10}]);
});
test('exercise families return valid fields for 3 levels and 70 seeds',()=>{
 const ids=['basics','systems','productivity','ppf','market','shifts','equilibrium','controls','price','arc','revenue','income','cross','supply','budget','utility','optimum','indifference','effects','giffen'];
 for(const id of ids)for(let l=0;l<3;l++)for(let s=1;s<=70;s++){
  const t=E.make(id,l,s);assert.equal(t.topic,id);assert.ok(t.fields.length);
  for(const f of t.fields){if(typeof f.answer==='number')assert.ok(Number.isFinite(f.answer));else assert.ok(f.options.includes(f.answer));}
 }
});
test('income classifications include normal, inferior and luxury',()=>{
 const c=new Set(Array.from({length:70},(_,i)=>E.make('income',1,i+1).fields[1].answer));
 for(const x of ['Normalne podstawowe','Normalne proporcjonalne','Niższego rzędu','Luksusowe'])assert.ok(c.has(x));
});


test('integer answers are exact; rounded decimals and fractions work',()=>{
 assert.equal(E.match('29.999',30),false);
 assert.equal(E.match('30',30),true);
 assert.equal(E.match('0,33',1/3),true);
});
test('tax incidence, market clearing and tax revenue for all slider combinations',()=>{
 for(let b=1;b<=4;b++)for(let d=1;d<=5;d++)for(let t=0;t<=15;t++){
  const z=E.tax(b,d,t);
  assert.ok(z.q>0);
  assert.ok(Math.abs(z.buyer-z.seller-t)<1e-8);
  assert.ok(Math.abs(60+30*b-b*z.buyer-z.q)<1e-8);
  assert.ok(Math.abs(60-30*d+d*z.seller-z.q)<1e-8);
  assert.ok(Math.abs(z.revenue-t*z.q)<1e-8);
 }
});
test('Hicks compensation retains utility and final budget clears',()=>{
 for(let p=2;p<=6;p++){
  const z=E.consumer(24,2,3,p);
  assert.ok(Math.abs(z.B[0]*z.B[1]-z.u)<1e-8);
  assert.ok(Math.abs(z.sub+z.income-z.total)<1e-8);
  assert.ok(Math.abs(p*z.C[0]+3*z.C[1]-24)<1e-8);
  assert.ok(Math.abs(p*z.B[0]+3*z.B[1]-z.comp)<1e-8);
 }
});

test('generated mock exam tests all five source-card skills and unique optimal baskets',()=>{for(let level=0;level<3;level++)for(let seed=1;seed<=105;seed++){const tasks=E.mockExam(level,seed);assert.equal(tasks.length,5);assert.equal(tasks.flatMap(t=>t.groups).length,10);for(const q of tasks){assert.ok(q.groups.every(g=>g.length>0&&g.every(j=>j>=0&&j<q.fields.length)));for(const f of q.fields){if(typeof f.answer==='number')assert.ok(Number.isFinite(f.answer));else assert.ok(f.options.includes(f.answer));}}const k=1+seed%7,m=level+1,n=1+seed%5,px=m+1,py=m+3,I=n*(px+py),rx=[10+k,8+k,6+k,4+k,2+k].map(v=>v*px),ry=[10+k,8+k,6+k,4+k,2+k].map(v=>v*py);let best=-1,winners=[];for(let x=0;x<=5;x++)for(let y=0;y<=5;y++){if(px*x+py*y>I)continue;let u=rx.slice(0,x).reduce((a,b)=>a+b,0)+ry.slice(0,y).reduce((a,b)=>a+b,0);if(u>best){best=u;winners=[]}if(u===best)winners.push([x,y])}assert.deepEqual(winners,[[n,n]]);assert.deepEqual(tasks[4].fields.map(f=>f.answer),winners[0]);assert.equal(tasks[0].fields[0].answer,2+k+m);assert.equal(tasks[0].fields[1].answer,['Osiągalne i nieefektywne','Osiągalne i efektywne','Nieosiągalne'][seed%3]);}});
