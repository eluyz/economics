const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const c=require('../course-content.js');
const html=fs.readFileSync(path.join(__dirname,'..','index.html'),'utf8');
test('core content is mapped to every existing lesson',()=>{
 const ls=require('../micro-lessons.js').lessons;
 assert.equal(ls.length,20);
 assert.deepEqual(Object.keys(c.core).sort(),ls.map(l=>l[0]).sort());
 for(const l of Object.values(c.core)){assert.ok(l.goal);assert.ok(l.sections.length>=3);assert.equal(l.case.length,2);assert.ok(l.terms.every(t=>t.includes(' — ')));}
 assert.equal(Object.values(c.core).flatMap(l=>l.terms).length,68);
});
test('extension chapters and questions have unique ids and valid answer keys',()=>{
 assert.equal(c.extension.length,15);
 assert.equal(new Set(c.extension.map(l=>l[0])).size,c.extension.length);
 for(const l of c.extension){assert.ok(l[3]&&l[4]&&l[5]&&l[8]);assert.ok(l[7]>=0&&l[7]<l[6].length);}
 for(const q of c.scenarios){assert.ok(c.core[q[0]]||c.extension.some(l=>l[0]===q[0]));assert.ok(q[3]>=0&&q[3]<q[2].length);}
 for(const m of c.methods){assert.ok(c.core[m[1]]&&m[2]);}
 assert.equal(c.methods.length,12);assert.equal(c.scenarios.length,130);
});
test('content asset and subject modes are wired into the page',()=>{
 assert.ok(html.includes('src="course-content.js"'));assert.ok(html.includes('id="micro"'));assert.ok(html.includes('id="macro"'));
 assert.ok(html.includes('function compendium()'));assert.ok(html.includes('function flash()'));assert.ok(html.includes('function quizMode('));
});

test('expanded sections cover every textbook chapter',()=>{assert.deepEqual(Object.keys(c.extensionDetails).sort(),c.extension.map(l=>l[0]).sort());for(const sections of Object.values(c.extensionDetails)){assert.equal(sections.length,5);assert.ok(sections.every(x=>x[0]&&x[1]));}assert.equal(Object.values(c.extensionDetails).flat().length,75);});

test('guided lessons cover all 35 topics and answer choices are valid',()=>{
 const g=require('../micro-lessons.js').GUIDED;
 assert.deepEqual(Object.keys(g).sort(),[...Object.keys(c.core),...c.extension.map(l=>l[0])].sort());
 assert.equal(Object.values(g).reduce((n,x)=>n+x.length-1,0),140);
 for(const [id,steps] of Object.entries(g)){assert.ok(steps.length>=3,id);for(const [label,answer,why,options] of steps.slice(1)){assert.ok(label&&why,id);if(typeof answer==='number')assert.ok(Number.isFinite(answer),id);else assert.ok(options.includes(answer),id);}}
 assert.equal(g.effects[1][1]+g.effects[2][1],g.effects[3][1]);
 assert.equal(6*4,3*8);assert.equal(8*1.5+3*4,24);assert.equal(8*3+3*8,48);assert.equal(8*1.5+3*4,24);
});

test('all 110 flashcards have usable terms and definitions',()=>{assert.deepEqual(Object.keys(c.extensionTerms).sort(),c.extension.map(l=>l[0]).sort());const cards=[...Object.values(c.core).flatMap(l=>l.terms),...Object.values(c.extensionTerms).flat()];assert.equal(cards.length,110);for(const t of cards){const parts=t.split(' — ');assert.ok(parts.length>=2&&parts.every(x=>x.trim()));}});

test('new original questions cover each of 35 topics twice and contain distinct options',()=>{const ids=[...Object.keys(c.core),...c.extension.map(l=>l[0])];for(const id of ids)assert.equal(c.scenarios.slice(60).filter(q=>q[0]===id).length,2);for(const q of c.scenarios.slice(60)){assert.equal(q[2].length,4);assert.equal(new Set(q[2]).size,4);assert.ok(q[4].length>20)}assert.equal(new Set(c.scenarios.map(q=>q[1])).size,c.scenarios.length)});
test('open recall questions cover all topics with usable answers',()=>{assert.deepEqual(c.openQuestions.map(q=>q[0]).sort(),[...Object.keys(c.core),...c.extension.map(l=>l[0])].sort());for(const q of c.openQuestions){assert.equal(q.length,3);assert.ok(q[1].length>20&&q[2].length>50)}});
