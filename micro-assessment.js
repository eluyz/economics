/* Pure assessment builder and grader. No storage, no browser APIs. */
(function(root){
function rng(seed){let x=seed>>>0;return ()=>{x=(Math.imul(x,1664525)+1013904223)>>>0;return x/4294967296}}
function shuffle(list,r){const a=[...list];for(let i=a.length-1;i>0;i--){let j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function theoryBank(content){return [...content.scenarios.map(([topic,prompt,options,i,why],n)=>({id:"scenario-"+n,topic,prompt,fields:[{label:"Odpowiedź",answer:options[i],options}],steps:[why],kind:"theory"})),...content.extension.map(l=>({id:"chapter-"+l[0],topic:l[0],prompt:l[5],fields:[{label:"Odpowiedź",answer:l[6][l[7]],options:l[6]}],steps:[l[8]],kind:"theory"}))]}
function build({topics,count,kind="mixed",level=1,seed=1,content,make}){
 if(!["mixed","theory","calculation"].includes(kind)||![5,10,20].includes(count)||!Array.isArray(topics)||!topics.length)throw Error("Niepoprawna konfiguracja.");
 const r=rng(seed),allowed=new Set(topics),theory=shuffle(theoryBank(content).filter(t=>allowed.has(t.topic)),r),calc=[],seen=new Set();let order=shuffle([...allowed],r);
 for(let round=0;round<24&&calc.length<Math.max(count*3,30);round++)for(const id of order){const t=make(id,level,seed+round*order.length+order.indexOf(id)+1);if(t.fields.some(f=>typeof f.answer==="number")&&!seen.has(t.prompt)){calc.push({...t,kind:"calculation"});seen.add(t.prompt)}}
 const banks={theory,calculation:calc},selected=[],used=new Set();
 const take=k=>{while(banks[k].length){let t=banks[k].shift();if(used.has(t.prompt))continue;used.add(t.prompt);selected.push({...t,fields:t.fields.map(f=>({...f,options:f.options?shuffle(f.options,r):undefined}))});return true}return false};
 for(let i=0;i<count;i++){const k=kind==="mixed"?(i%2?"calculation":"theory"):kind;if(!take(k)&&(kind!=="mixed"||!take(k==="theory"?"calculation":"theory")))break}
 return selected
}
function grade(tasks,responses,match){if(tasks.length!==responses.length)throw Error("Niezgodne odpowiedzi");const byKind={theory:{score:0,count:0},calculation:{score:0,count:0}},rows=tasks.map((t,i)=>{const correct=t.fields.map((f,j)=>match(responses[i]?.[j]??"",f.answer)),ok=correct.every(Boolean);byKind[t.kind].count++;if(ok)byKind[t.kind].score++;return {correct,ok}});return {rows,score:rows.filter(r=>r.ok).length,count:tasks.length,byKind}}
const api={build,grade,theoryBank};if(typeof module!=="undefined")module.exports=api;else root.ECON_ASSESS=api;
})(typeof globalThis!=="undefined"?globalThis:this);
