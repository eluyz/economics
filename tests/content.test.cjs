const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const c=require('../course-content.js');
const html=fs.readFileSync(path.join(__dirname,'..','index.html'),'utf8');
test('core content is mapped to every existing lesson',()=>{
 const script=html.split('<script>')[1].split('</script>')[0];
 const ls=JSON.parse(script.slice(script.indexOf('const lessons=')+14,script.indexOf('const E=')).trim().replace(/;$/,''));
 assert.equal(ls.length,20);
 assert.deepEqual(Object.keys(c.core).sort(),ls.map(l=>l[0]).sort());
 for(const l of Object.values(c.core)){assert.ok(l.goal);assert.ok(l.sections.length>=3);assert.equal(l.case.length,2);assert.ok(l.terms.every(t=>t.includes(' — ')));}
 assert.equal(Object.values(c.core).flatMap(l=>l.terms).length,60);
});
test('extension chapters and questions have unique ids and valid answer keys',()=>{
 assert.equal(c.extension.length,15);
 assert.equal(new Set(c.extension.map(l=>l[0])).size,c.extension.length);
 for(const l of c.extension){assert.ok(l[3]&&l[4]&&l[5]&&l[8]);assert.ok(l[7]>=0&&l[7]<l[6].length);}
 for(const q of c.scenarios){assert.ok(c.core[q[0]]);assert.ok(q[3]>=0&&q[3]<q[2].length);}
 for(const m of c.methods){assert.ok(c.core[m[1]]&&m[2]);}
 assert.equal(c.methods.length,12);assert.equal(c.scenarios.length,25);
});
test('content asset and subject modes are wired into the page',()=>{
 assert.ok(html.includes('src="course-content.js"'));assert.ok(html.includes('id="micro"'));assert.ok(html.includes('id="macro"'));
 assert.ok(html.includes('function compendium()'));assert.ok(html.includes('function flash()'));assert.ok(html.includes('function quizMode('));
});

test('expanded sections cover every textbook chapter',()=>{assert.deepEqual(Object.keys(c.extensionDetails).sort(),c.extension.map(l=>l[0]).sort());for(const sections of Object.values(c.extensionDetails)){assert.equal(sections.length,5);assert.ok(sections.every(x=>x[0]&&x[1]));}assert.equal(Object.values(c.extensionDetails).flat().length,75);});
