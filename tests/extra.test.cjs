const {test}=require('node:test');
const assert=require('node:assert/strict');
const E=require('../extra-practice.js'),C=require('../course-content.js');
test('all supplementary generators have finite answers, stable variants and supported choices',()=>{
 for(const [id] of C.extension){const unique=new Set();for(let level=0;level<3;level++)for(let seed=1;seed<=51;seed++){const t=E.make(id,level,seed);assert.deepEqual(t,E.make(id,level,seed));assert.equal(t.topic,id);assert.ok(t.steps.length);unique.add(t.prompt);for(const f of t.fields){if(typeof f.answer==='number')assert.ok(Number.isFinite(f.answer));else assert.ok(f.options.includes(f.answer));}}assert.ok(unique.size>=3,id);}
});
test('monopoly reference checked independently by comparing profit at neighboring quantities',()=>{
 for(let l=0;l<3;l++)for(let seed=1;seed<=51;seed++){let t=E.make('monopoly',l,seed);const [q,p,profit]=t.fields.map(x=>x.answer),k=1+seed%17,b=l+1,mc=10+k,a=mc+2*b*(k+5);const pi=x=>(a-b*x-mc)*x;assert.equal(p,a-b*q);assert.equal(profit,pi(q));assert.ok(pi(q)>pi(q-1)&&pi(q)>pi(q+1));}
});
test('cost identities and positive surplus areas',()=>{
 for(let seed=1;seed<=51;seed++){const t=E.make('costs',1,seed),[tc,afc,avc,atc]=t.fields.map(x=>x.answer);assert.ok(tc>0);assert.ok(Math.abs(afc+avc-atc)<1e-10);const w=E.make('welfare',1,seed);assert.ok(w.fields.every(f=>f.answer>0));}
});
test('cost minimization exercises include both true and false outcomes',()=>{
 const answers=new Set(Array.from({length:9},(_,i)=>E.make('isoquant',1,i+1).fields[2].answer));assert.equal(answers.size,2);
});

test('17 additional core families are reproducible and produce finite answers',()=>{
 const ids=['basics','systems','productivity','market','shifts','equilibrium','price','revenue','income','cross','supply','budget','utility','optimum','indifference','effects','giffen'];
 for(const id of ids){const signatures=new Set();for(let l=0;l<3;l++)for(let seed=1;seed<=51;seed++){const t=E.core(id,l,seed);assert.deepEqual(t,E.core(id,l,seed));assert.ok(t.steps.length);signatures.add(t.prompt);for(const f of t.fields){if(typeof f.answer==='number')assert.ok(Number.isFinite(f.answer));else assert.ok(f.options.includes(f.answer));}}assert.ok(signatures.size>=4,id);}
});
