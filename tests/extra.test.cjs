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

test('18 additional families are deterministic and finite across slider-sized parameter grids',()=>{
 const ids=['ppf','controls','arc','equilibrium','price','budget','optimum','producer','costs','profit','monopoly','welfare','externalities','risk','oligopoly','moncomp','information','behavior'];
 for(const id of ids){const variants=new Set();for(let l=0;l<3;l++)for(let seed=1;seed<=68;seed++){const t=E.advanced(id,l,seed);assert.deepEqual(t,E.advanced(id,l,seed));assert.equal(t.topic,id);assert.ok(t.steps.length);variants.add(t.prompt);for(const f of t.fields){if(typeof f.answer==='number')assert.ok(Number.isFinite(f.answer));else assert.ok(f.options.includes(f.answer));}}assert.ok(variants.size>=4,id);}
});
test('price control binding logic agrees with direct demand and supply evaluations',()=>{
 for(let l=0;l<3;l++)for(let s=1;s<=68;s++){const k=1+s%17,m=l+1,p=20+k,q=60+2*k,b=m,d=m+1,a=q+b*p,c=q-d*p,v=s%4,price=p+(v<2?-3:3),min=v%2===0,expected=min?Math.max(price,p):Math.min(price,p),ans=E.advanced('controls',l,s).fields.map(f=>f.answer);assert.equal(ans[0],expected===p?'Nie':'Tak');assert.equal(ans[1],expected);assert.equal(ans[2],Math.abs((a-b*expected)-(c+d*expected)));assert.equal(ans[3],Math.min(a-b*expected,c+d*expected));}
});
test('new monopoly welfare and profit cases have independent numeric optima',()=>{
 for(let l=0;l<3;l++)for(let s=1;s<=68;s++){const k=1+s%17,m=l+1,a=40+4*k,c=10+2*m,[qc,qm,dwl]=E.advanced('monopoly',l,s).fields.map(f=>f.answer);const pi=q=>(a-q-c)*q;assert.equal(a-qc,c);assert.ok(pi(qm)>pi(qm-1)&&pi(qm)>pi(qm+1));assert.equal(dwl,(qc-qm)*(a-qm-c)/2);const [Q,profit]=E.advanced('profit',l,s).fields.map(f=>f.answer),P=m+2+2*k,FC=k*k+5,tc=q=>FC+(m+2)*q+q*q;assert.equal(profit,P*Q-tc(Q));assert.ok(profit>P*(Q-1)-tc(Q-1)&&profit>P*(Q+1)-tc(Q+1));assert.ok(profit>-FC);}
});
test('unit arc and risk premium checked against independent midpoint and utility calculations',()=>{
 for(let l=0;l<3;l++)for(let s=1;s<=68;s++){const k=1+s%17,p=2+k,p2=p+l+1,q1=12*p2,q2=12*p;const e=((q2-q1)/(q1+q2))/((p2-p)/(p2+p));assert.ok(Math.abs(e-E.advanced('arc',l,s).fields[0].answer)<1e-10);assert.equal(p*q1,p2*q2);const [ev,eu,ce,rp]=E.advanced('risk',l,s).fields.map(f=>f.answer);assert.equal(ev,2*k*k);assert.equal(Math.sqrt(ce),eu);assert.equal(ev-ce,rp);}
});
