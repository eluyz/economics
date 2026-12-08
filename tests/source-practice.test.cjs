
const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const X=require('../extra-practice.js');
const {lessons}=require('../micro-lessons.js');
test('20 source-aligned families are deterministic, valid, and have distinct attempt namespace',()=>{
 for(const [id] of lessons)for(let l=0;l<3;l++)for(let s=0;s<68;s++){
  const t=X.source(id,l,s);assert.ok(t,id);assert.deepEqual(t,X.source(id,l,s));assert.equal(t.topic,id);assert.match(t.id,/-source-/);assert.ok(t.fields.length&&t.steps.length&&t.hint);
  for(const f of t.fields){assert.ok(f.label);if(typeof f.answer==='number')assert.ok(Number.isFinite(f.answer),id);else assert.ok(f.options.includes(f.answer),id)}
 }
 const html=fs.readFileSync(path.join(__dirname,'..','index.html'),'utf8');assert.match(html,/ECON_EXTRA\.source\(id,l,Math\.floor\(s\/5\)\)/);
});
test('source families independent numeric oracles at seed 0, level 1',()=>{
 const expected={basics:[63],systems:[200,5],productivity:[110/1.2,(110/1.2/100-1)*100],ppf:[2,4,0.5],market:[4,-1/3,2],shifts:[31,73],equilibrium:[6,8,0],controls:[46,14,322],price:[-1,120,120],arc:[-2/3,-1],revenue:[40,36,-4],income:[-0.5,10,2.5,'Niższego rzędu'],cross:[-2,-1,'Komplementy'],supply:[21,17,128],budget:[6,2,1.5],utility:[0,-1,2],optimum:[11,12,2],indifference:[1,1,1],effects:[60,3.75,-2.25,-2.25],giffen:[2,0,2]};
 for(const [id,answers] of Object.entries(expected)){const t=X.source(id,1,0);assert.equal(t.fields.length,answers.length,id);t.fields.forEach((f,i)=>{const a=answers[i];if(typeof a==='number')assert.ok(Math.abs(f.answer-a)<1e-8,id+' '+i+': '+f.answer+' != '+a);else assert.equal(f.answer,a,id)});}
});
test('source exercise identities across parameter ranges',()=>{
 for(let l=0;l<3;l++)for(let s=0;s<68;s++){
  const get=id=>X.source(id,l,s).fields.map(f=>f.answer);
  const a=get('arc');assert.ok(Math.abs(a[0]+2/3)<1e-10&&a[1]===-1);
  const [loss,gain,net]=get('revenue');assert.equal(gain-loss,net);
  const [pc,ps,rev]=get('supply');assert.equal(pc-ps,2*(l+1));assert.ok(rev>0);
  const [comp,x,sub,inc]=get('effects');assert.equal(x,comp/16);assert.ok(sub<=0&&inc<=0);
  const [q1,q2,q]=get('giffen');assert.equal(q,q1+q2);
  assert.ok(get('controls')[0]>=0);
 }
});
