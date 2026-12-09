/* Deterministic numerical exercises. Answers rounded only for display. */
(function(root){
const F=[
["gdp","PKB metodą wydatkową",(n)=>{const c=400+20*n,i=80+5*n,g=150+10*n,x=90+5*n,m=120+10*n;return [ "C="+c+", I="+i+", G="+g+", X="+x+", M="+m+". Oblicz PKB (mld zł).",c+i+g+x-m,"Y=C+I+G+X−M="+c+"+"+i+"+"+g+"+"+x+"−"+m]}],
["real","PKB realny",(n)=>{const r=400+20*n,d=110+5*n,v=r*d/100;return ["PKB nominalny="+v+" mld zł, deflator="+d+". Oblicz realny PKB (mld zł).",r,v+" / ("+d+"/100)"]}],
["inflation","Dynamika CPI",(n)=>{const a=100+5*n,b=a*(1+(n+1)/100);return ["Indeks CPI wzrósł z "+a+" do "+Number(b.toFixed(2))+". Oblicz inflację w %.",n+1,"100 × (CPI₁/CPI₀−1)"]}],
["consumption","Oszczędności",(n)=>{const y=500+50*n,a=40+5*n,c=(5+n%4)/10;return ["Yd="+y+", C₀="+a+", MPC="+c+". Oblicz oszczędności.",y-a-c*y,"S=Yd−C₀−MPC×Yd"]}],
["cross","Dochód równowagi",(n)=>{const a=100+20*n,c=(5+n%4)/10;return ["AE="+a+"+"+c+"Y. Oblicz dochód równowagi.",a/(1-c),"Y=A/(1−c)"]}],
["tax","Mnożnik z odpływami",(n)=>{const c=.8,t=(1+n%4)/10,m=(1+n%3)/10;return ["MPC=0,8, t="+t+", m="+m+". Oblicz mnożnik zakupów państwa.",1/(1-c*(1-t)+m),"1/[1−c(1−t)+m]"]}],
["budget","Saldo pierwotne",(n)=>{const r=400+10*n,p=410+5*n,i=20+2*n;return ["Dochody="+r+", wydatki ogółem="+(p+i)+", odsetki="+i+". Oblicz saldo pierwotne.",r-p,"Dochody − (wydatki ogółem − odsetki)"]}],
["debt","Dług do PKB",(n)=>{const b=50+2*n,i=4+n%3,g=2+n%4,s=n%3;return ["Dług początkowy="+b+"% PKB, nominalna stopa="+i+"%, nominalny wzrost="+g+"%, nadwyżka pierwotna="+s+"% PKB. Oblicz dług po roku w % PKB.",b*(1+i/100)/(1+g/100)-s,"b₁=b₀(1+i)/(1+g)−s; stopy i, g w ułamkach"]}],
["fisher","Realna stopa procentowa",(n)=>{const i=5+n%5,p=2+n%4;return ["Nominalna stopa="+i+"%, oczekiwana inflacja="+p+"%. Oblicz dokładną realną stopę w %.",100*((1+i/100)/(1+p/100)-1),"100×[(1+i)/(1+πᵉ)−1]"]}],
["unemployment","Stopa bezrobocia",(n)=>{const e=700+10*n,u=60+5*n;return ["Zatrudnieni="+e+" tys., bezrobotni="+u+" tys., bierni=400 tys. Oblicz stopę bezrobocia w %.",100*u/(e+u),"100×U/(E+U); bierni nie są w mianowniku"]}],
["gap","Luka produktu",(n)=>{const p=1000+50*n,y=p-20-10*n;return ["Realny PKB="+y+", potencjalny="+p+". Oblicz lukę produktu w %.",100*(y/p-1),"100×(Y/Y*−1)"]}],
["islm","Równowaga IS-LM",(n)=>{const a=100+10*n,m=20+n*2;return ["IS: 0,5Y="+a+"−10i; LM: "+m+"=0,5Y−10i. Oblicz Y równowagi.",a+m,"Dodaj równania po przeniesieniu −10i: 0,5Y+10i=A; 0,5Y−10i=M/P. Stąd Y=A+M/P."]}],
["phillips","Krzywa Phillipsa",(n)=>{const p=3+n%4,u=4+n%5,ns=5,v=n%2;return ["πᵉ="+p+"%, u="+u+"%, u*="+ns+"%, α=0,5, szok v="+v+" p.p. Oblicz inflację w %.",p-.5*(u-ns)+v,"π=πᵉ−α(u−u*)+v"]}],
["solow","Stan ustalony Solowa",(n)=>{const s=(2+n%4)/10,d=.1;return ["f(k)=√k, s="+s+", δ+n=0,1. Oblicz dodatni stan ustalony kapitału na pracownika.",(s/d)**2,"s√k=(δ+n)k; k*=[s/(δ+n)]²"]}],
["ca","Rachunek bieżący",(n)=>{const x=120+5*n,m=160+2*n,p=-10+n,s=5;return ["Eksport="+x+", import="+m+", dochody pierwotne netto="+p+", wtórne netto="+s+". Oblicz CA.",x-m+p+s,"CA=X−M+dochody pierwotne netto+dochody wtórne netto"]}],
["fx","Cena w PLN",(n)=>{const p=180+5*n,e=4+n/20;return ["Surowiec kosztuje "+p+" USD/t, USD/PLN="+e+". Oblicz cenę PLN/t.",p*e,"Cena PLN/t = cena USD/t × USD/PLN"]}]
];
function generate(id,seed){const f=F.find(x=>x[0]===id);if(!f||!Number.isInteger(seed)||seed<0)throw new RangeError("Niepoprawny typ lub wariant");const n=seed%20+1,[question,answer,solution]=f[2](n);return {id,variant:n,question,answer,solution}}
function check(input,answer){const s=String(input).trim().replace(",",".");if(!/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)$/.test(s)||!Number.isFinite(answer))return false;return Math.abs(Number(s)-answer)<=.005000001}
const api={families:F.map(([id,title])=>({id,title})),generate,check};if(typeof module==="object"&&module.exports)module.exports=api;else root.MACRO_EXERCISES=api;
})(typeof globalThis==="object"?globalThis:this);