const { chromium }=require('playwright');
const assert=require('node:assert/strict');
const http=require('node:http');
const fs=require('node:fs');
const path=require('node:path');
const root=path.join(__dirname,'..');
const server=http.createServer((req,res)=>{
 const file=['/course-content.js','/extra-practice.js'].includes(req.url)?req.url.slice(1):req.url==='/'?'index.html':null;
 if(!file){res.writeHead(404);res.end();return}
 res.setHeader('content-type',file.endsWith('.js')?'text/javascript; charset=utf-8':'text/html; charset=utf-8');res.end(fs.readFileSync(path.join(root,file)));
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
 await has('Monopol i siła rynkowa');await click('[data-choice="1"]');await has('Poprawnie');await click('#extRead');await click('#view [data-go=practice]');await has('Monopol i siła rynkowa');assert.equal(await page.locator('#form input').count(),3);
 await click('#nav [data-mode=daily]');assert.equal(await page.locator('#dailyForm').isVisible(),true);for(let i=0;i<5;i++)await click('#dailySkip');await has('Sesja zakończona');
 await click('#nav [data-mode=method]');await click('#view [data-answer="0"]');assert.equal(await page.locator('#quizNext').isEnabled(),true);
 await click('#nav [data-mode=scenario]');await click('#view [data-answer="0"]');await click('#quizNext');
 await click('#nav [data-mode=flash]');await click('#reveal');assert.equal(await page.locator('#definition').isVisible(),true);await click('#known');
 await click('#links [data-topic=ppf]');await has('Cel lekcji');await click('#read');
 await click('#view [data-go=guide]');await page.locator('#g0').fill('5');await click('#gf button[type=submit]');await click('#gn');await page.locator('#g0').fill('10');await click('#gf button[type=submit]');await click('#gn');await page.locator('#g0').fill('2');await click('#gf button[type=submit]');await click('#gn');await has('Wszystkie etapy ukończone');
 await click('#nav [data-mode=lab]');for(const opt of ['market','ppf','arc','budget','optimum','indifference','effects','tax','revenueMax','welfare','production','costs','monopoly','preferences','ppfPoint']){await page.locator('#labtype').selectOption(opt);assert.ok((await page.locator('#numbers').innerText()).length>20)}
 await click('#nav [data-mode=graphs]');for(let i=0;i<4;i++){await page.locator('#graphType').selectOption(String(i));assert.equal(await page.locator('#graphForm').isVisible(),true);assert.ok(await page.locator('#view svg').count())}await click('#nav [data-mode=exam]');const vals=['10','Nieosiągalne i nieefektywne','30','40','20','70','50','-0.5','Nieelastyczny','440','540','2','Luksusowe','-0.5','Komplementy','3','3'];
 const inputs=page.locator('#examform input,#examform select');assert.equal(await inputs.count(),vals.length);
 for(let i=0;i<vals.length;i++){const el=inputs.nth(i);if(await el.evaluate(e=>e.tagName)==='SELECT')await el.selectOption({label:vals[i]});else await el.fill(vals[i])}
 await click('#examform button[type=submit]');await has('10/10');
 await page.reload();await click('#nav [data-mode=stats]');await has('10/10');await has('Z pomocą');assert.equal(await page.locator('#backupExport').isVisible(),true);assert.equal(await page.locator('#backupImport').isVisible(),true);
 for(const width of [360,390,430]){await page.setViewportSize({width,height:800});for(const mode of ['home','compendium','learn','lab','graphs','stats']){await click('#nav [data-mode='+mode+']');assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth+2),'overflow '+width+' '+mode)}}
 assert.deepEqual(errors,[]);console.log('PASS: navigation, subject switch, compendium, quizzes, guided steps, fifteen labs, daily session, supplementary exercises, card B, persistence and mobile widths');
 }finally{if(browser)await browser.close();server.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
