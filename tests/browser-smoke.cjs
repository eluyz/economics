const { chromium }=require('playwright');
const assert=require('node:assert/strict');
const http=require('node:http');
const fs=require('node:fs');
const path=require('node:path');
const root=path.join(__dirname,'..');
const server=http.createServer((req,res)=>{
 const file=['/app.css','/micro-engine.js','/micro-lessons.js','/micro-labs.js','/micro-assessment.js','/micro-glossary.js','/micro-draw.js','/course-content.js','/extra-practice.js','/management-content.js','/management.js'].includes(req.url)?req.url.slice(1):req.url==='/'?'index.html':null;
 if(!file){res.writeHead(404);res.end();return}
 res.setHeader('content-type',file.endsWith('.js')?'text/javascript; charset=utf-8':file.endsWith('.css')?'text/css; charset=utf-8':'text/html; charset=utf-8');res.end(fs.readFileSync(path.join(root,file)));
});
(async()=>{let browser;
 try{
 await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
 browser=await chromium.launch({headless:true});
 const page=await browser.newPage({viewport:{width:1280,height:800}}),errors=[];
 page.on('pageerror',e=>errors.push(String(e)));
 const base='http://127.0.0.1:'+server.address().port;
 const click=async selector=>{await page.locator(selector).click()};
 const has=async text=>{const actual=await page.locator('#view').innerText();assert.ok(actual.toLocaleLowerCase('pl').includes(text.toLocaleLowerCase('pl')),text+' / '+actual.slice(0,200)+' / errors: '+errors.join('; '))};
 await page.goto(base);
 await has('Mikroekonomia');
 await click('#macro');await has('Kurs nie jest jeszcze dostępny');
 await click('#micro');await click('#nav [data-mode=compendium]');
 await page.locator('#search').fill('monopol');await click('[data-ext=monopoly]');
 await has('Monopol i siła rynkowa');await click('[data-choice="1"]');await has('Poprawnie');await click('#extRead');await click('#view [data-go=practice]');await has('Monopol i siła rynkowa');assert.ok(await page.locator('#form input').count()>=3||await page.locator('#form input').count()===2);
 await click('#nav [data-mode=daily]');assert.equal(await page.locator('#dailyForm').isVisible(),true);for(let i=0;i<5;i++)await click('#dailySkip');await has('Sesja zakończona');
 await click('#nav [data-mode=method]');await click('#view [data-answer="0"]');assert.equal(await page.locator('#quizNext').isEnabled(),true);
 await click('#nav [data-mode=scenario]');await click('#view [data-answer="0"]');await click('#quizNext');
 await click('#nav [data-mode=flash]');await click('#reveal');assert.equal(await page.locator('#definition').isVisible(),true);await click('#known');
 await click('#links [data-topic=ppf]');await has('Cel lekcji');await click('#read');
 await click('#view [data-go=guide]');await page.locator('#g0').fill('5');await click('#gf button[type=submit]');await click('#gn');await page.locator('#g0').fill('10');await click('#gf button[type=submit]');await click('#gn');await page.locator('#g0').fill('2');await click('#gf button[type=submit]');await click('#gn');await has('Wszystkie etapy ukończone');
 const guides=[["ppf",[[5,false],[10,false],[2,false]]],["equilibrium",[[5,false],[150,false],[30,false],[40,false]]],["controls",[[20,false],[70,false],[50,false]]],["arc",[[-20,false],[100,false],[2,false],[5,false],[-0.5,false]]],["income",[[10,false],[2,false]]],["cross",[[-10,false],[-0.5,false]]],["revenue",[[440,false],[540,false],[100,false]]],["budget",[[9,false],[4.5,false],[-0.5,false]]],["optimum",[[8,false],[8,false],[4,false],[4,false],[18,false],[108,false]]],["basics",[["Czas",true],[60,false],["Nie",true]]],["systems",[["Pozytywne",true],["Normatywne",true],["Makroekonomii",true]]],["productivity",[[20,false],[1.2,false],[2000,false]]],["market",[[100,false],[50,false],[0,false],["P",true]]],["shifts",[["Popyt w prawo",true],[30,false],[34,false],[52,false]]],["price",[[-20,false],[-2,false],[2,false],["Elastyczny",true]]],["supply",[[2,false],[10,false],[6,false],[4,false]]],["utility",[[28,false],[36,false],[8,false],["Rośnie wolniej",true]]],["indifference",[[12,false],[4,false],[3,false],[4,false],[4,false]]],["effects",[[-3,false],[-1.5,false],[-4.5,false],["Użyteczność początkową",true]]],["giffen",[[1,false],["Giffena",true],[2,false],[0,false],[2,false]]],["producer",[[8,false],[6,false],[8,false],["Nie",true]]],["isoquant",[[2,false],[4,false],[8,false],[80,false]]],["costs",[[60,false],[40,false],[100,false],[10,false],[6,false]]],["profit",[[12,false],[5,false],[60,false],[85,false],[-25,false],["Tak",true]]],["competition",[[200,false],[160,false],[240,false],[-40,false],[80,false],["Produkować",true]]],["monopoly",[[40,false],[60,false],[1600,false],[80,false],[800,false]]],["oligopoly",[["N",true],["N",true],["N,N",true],[4,false]]],["moncomp",[[1200,false],[1200,false],[0,false],["Tak",true]]],["welfare",[[50,false],[400,false],[16.666666666666668,false],[266.6666666666667,false],[666.6666666666666,false]]],["externalities",[[15,false],[16,false],[12,false],[6,false]]],["information",[["Selekcja negatywna",true],["Pokusa nadużycia",true],["Pokusa nadużycia",true]]],["factors",[[40,false],[10,false],["Tak",true]]],["trade",[[2,false],[1,false],["B",true],[0.5,false],["Tak",true]]],["risk",[[50,false],[10,false],[5,false],[25,false],[25,false]]],["behavior",[["Ramowanie",true],["Kotwiczenie",true],["Awersja do strat",true]]]];
 for(const [id,steps] of guides){await click('#nav [data-mode=guide]');await page.locator('#guideTopic').selectOption(id);for(const [answer,choice] of steps){const field=page.locator('#g0');if(choice)await field.selectOption({label:String(answer)});else await field.fill(String(answer));await click('#gf button[type=submit]');assert.equal(await page.locator('#gn').isEnabled(),true,id);await click('#gn')}await has('Wszystkie etapy ukończone');}
 await click('#nav [data-mode=lab]');for(const opt of ['market','ppf','arc','budget','optimum','indifference','effects','tax','revenueMax','welfare','production','costs','monopoly','preferences','ppfPoint','utility','pointElastic','marketSum','engel','incomePath','giffen','subsidy','isoquant','externality','trade','risk','cournot','profitSim','shifts']){await page.locator('#labtype').selectOption(opt);assert.ok((await page.locator('#numbers').innerText()).length>20)}
 await click('#nav [data-mode=graphs]');for(let i=0;i<4;i++){await page.locator('#graphType').selectOption(String(i));assert.equal(await page.locator('#graphForm').isVisible(),true);assert.ok(await page.locator('#view svg').count())}await click('#nav [data-mode=exam]');const vals=['10','Nieosiągalne','30','40','20','70','50','-0.5','Nieelastyczny','440','540','2','Luksusowe','-0.5','Komplementy','3','3'];
 const inputs=page.locator('#examform input,#examform select');assert.equal(await inputs.count(),vals.length);
 for(let i=0;i<vals.length;i++){const el=inputs.nth(i);if(await el.evaluate(e=>e.tagName)==='SELECT')await el.selectOption({label:vals[i]});else await el.fill(vals[i])}
 await click('#examform button[type=submit]');await has('10/10');
 await click('#nav [data-mode=drawGraph]');for(const opt of ['demand','supply','budget','equilibrium','ppf','shift']){await page.locator('#drawType').selectOption(opt);assert.equal(await page.locator('#drawReveal').isEnabled(),false);await page.locator('#drawX').fill('0');await page.locator('#drawY').fill('0');await click('#drawSet');await click('#drawCheck');assert.equal(await page.locator('#drawReveal').isEnabled(),true);await click('#drawReveal');await has('Wzorzec')}
 await page.locator('#drawType').selectOption('demand');const svg=page.locator('#drawChart svg');await svg.scrollIntoViewIfNeeded();const point=await svg.evaluate(e=>{const p=new DOMPoint(53,262).matrixTransform(e.getScreenCTM());return {x:p.x,y:p.y}});await page.mouse.click(point.x,point.y);assert.equal(await page.locator('#drawX').inputValue(),'0');assert.equal(await page.locator('#drawY').inputValue(),'0');
 await click('#nav [data-mode=glossary]');await page.locator('#glossSearch').fill('deadweight loss');await has('Strata dobrobytu');await page.locator('#glossSearch').fill('nieosiagaln');await has('Punkt nieosiągalny');
 await click('#nav [data-mode=examCenter]');await page.locator('#assessKind').selectOption('theory');await click('#assessStart');assert.equal(await page.locator('#assessForm select').count(),5);assert.equal(await page.locator('#assessKey').count(),0);await page.evaluate(()=>{window.print=()=>{window.__printed=document.getElementById('printSheet').innerText}});await click('#assessPrint');assert.ok((await page.evaluate(()=>window.__printed)).includes('zestaw treningowy'));assert.ok(!(await page.evaluate(()=>window.__printed)).includes('klucz odpowiedzi'));await click('#assessForm button[type=submit]');await has('0/5');await click('#assessKey');assert.ok((await page.evaluate(()=>window.__printed)).includes('klucz odpowiedzi'));
 await page.reload();await click('#nav [data-mode=stats]');await has('10/10');await has('Z pomocą');assert.equal(await page.locator('#backupExport').isVisible(),true);assert.equal(await page.locator('#backupImport').isVisible(),true);
 for(const width of [360,390,430]){await page.setViewportSize({width,height:800});for(const mode of ['home','compendium','learn','guide','lab','graphs','drawGraph','examCenter','glossary','stats']){await click('#nav [data-mode='+mode+']');assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth+2),'overflow '+width+' '+mode)}}
 await page.setViewportSize({width:1280,height:800});
 const microState=await page.evaluate(()=>localStorage.getItem('economics-focus-v1'));
 await click('#management');await has('Zarządzanie od podstaw');assert.equal(await page.locator('#management').getAttribute('aria-pressed'),'true');
 await click('#managementSidebar [data-mgmt-topic=org]');await has('Organizacja i zasoby');await click('#mgRead');
 await click('#mgTopicPractice');await click('#mgStart');
 for(let i=0;i<2;i++){const text=await page.locator('#view h3').innerText();const wrong=text.includes('atrybutowym')?'Konkretny podmiot':'Rzeczowy';await page.locator('[data-mg-answer]').filter({hasText:wrong}).click();await has('Niepoprawnie');await click('#mgNext')}
 await has('Wynik: 0/2');await click('#nav [data-mgmt-mode=review]');await has('Powtórka błędów');
 for(let i=0;i<2;i++){const text=await page.locator('#view h3').innerText();const correct=text.includes('atrybutowym')?'Cecha zorganizowania':'Informacyjny';await page.locator('[data-mg-answer]').filter({hasText:correct}).click();await has('Poprawnie');await click('#mgNext')}await has('Wynik: 2/2');
 await click('#nav [data-mgmt-mode=review]');await has('Nie ma jeszcze błędnych');
 await click('#nav [data-mgmt-mode=compendium]');await page.locator('#mgSearch').fill('Herzberg');await click('#mgResults [data-mgmt-topic=herzberg]');await has('Higiena');
 await click('#nav [data-mgmt-mode=flash]');assert.equal(await page.locator('#mgDefinition').isVisible(),false);await click('#mgReveal');assert.equal(await page.locator('#mgDefinition').isVisible(),true);await click('#mgKnown');
 await click('#nav [data-mgmt-mode=open]');await has('Pytania otwarte');assert.equal(await page.locator('#view details').count(),7);
 await click('#nav [data-mgmt-mode=cases]');await click('#mgLabForm button[type=submit]');await has('80.00 szt./h');await page.locator('#mgLab').selectOption('span');await click('#mgLabForm button[type=submit]');await has('15 osób');await page.locator('#mgLab').selectOption('defects');await click('#mgLabForm button[type=submit]');await has('200.00 zł');
 await click('#nav [data-mgmt-mode=exam]');await page.locator('#mgFilter').selectOption('all');await click('#mgStart');
 for(let i=0;i<20;i++){await click('[data-mg-answer="0"]');assert.equal(await page.locator('[data-mg-answer].correct').count(),0);await click('#mgNext')}await has('/20');
 await page.reload();await click('#management');await click('#nav [data-mgmt-mode=stats]');await has('1/31');assert.equal(await page.evaluate(()=>JSON.parse(localStorage.getItem('economics-management-v1')).exams.length),1);
 for(const width of [360,390,430]){await page.setViewportSize({width,height:800});for(const m of ['home','learn','practice','flash','exam','cases','open','compendium','stats']){await click('#nav [data-mgmt-mode='+m+']');assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth+2),'management overflow '+width+' '+m)}}
 await click('#macro');await has('Kurs nie jest jeszcze dostępny');assert.equal(await page.locator('#managementSidebar').isVisible(),false);await click('#micro');await has('Mikroekonomia');assert.equal(await page.locator('#management').getAttribute('aria-pressed'),'false');assert.equal(await page.evaluate(()=>localStorage.getItem('economics-focus-v1')),microState);
 assert.deepEqual(errors,[]);console.log('PASS: navigation, subject switch, compendium, quizzes, guided steps, fifteen labs, daily session, supplementary exercises, card B, persistence and mobile widths');
 }finally{if(browser)await browser.close();server.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
