const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const root=path.join(__dirname,'..');
const source=fs.readFileSync(path.join(root,'management-content.js'),'utf8');
const data=vm.runInNewContext(source+'\nMANAGEMENT_TOPICS');
test('management content: seven modules, 31 unique lessons, 62 unique validated questions',()=>{
 assert.equal(data.length,31);
 assert.equal(new Set(data.map(t=>t.id)).size,31);
 assert.equal(new Set(data.map(t=>t.group)).size,7);
 const qs=data.flatMap(t=>t.questions);assert.equal(qs.length,62);assert.equal(new Set(qs.map(q=>q.id)).size,62);
 for(const t of data){for(const k of ['title','body','example','trap','source'])assert.ok(t[k].length>0,t.id);assert.equal(t.questions.length,2);for(const q of t.questions){assert.equal(q.options.length,4);assert.equal(new Set(q.options).size,4);assert.equal(q.options.filter(x=>x===q.answer).length,1);assert.ok(q.prompt&&q.explanation)}}
});
test('management scripts parse and separate storage',()=>{
 const ui=fs.readFileSync(path.join(root,'management.js'),'utf8');
 assert.doesNotThrow(()=>new vm.Script(ui));assert.match(ui,/economics-management-v1/);assert.doesNotMatch(ui,/economics-focus-v1/);
 const index=fs.readFileSync(path.join(root,'index.html'),'utf8');
 assert.match(index,/id="management"/);assert.match(index,/management-content\.js.*management\.js/s);
});
