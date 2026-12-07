const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const html=fs.readFileSync(path.join(__dirname,'..','index.html'),'utf8');
const script=html.split('<script>')[1].split('</script>')[0];
const source=script.slice(script.indexOf('const E='),script.indexOf('const $='));
const E=new Function(source+'return E')();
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
