const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();
const c=await b.newContext({viewport:{width:390,height:844},serviceWorkers:'block'});const p=await c.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('http://localhost:8191/logbook/?pv=1&l=clean-boy');await p.waitForTimeout(1200);
await p.evaluate(()=>{const now=new Date();for(let i=0;i<36;i++){const d=new Date(now.getFullYear(),now.getMonth()-i,1);randomFillMonth(d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0'),{});}});
const total=await p.evaluate(()=>Object.keys(DB.days).filter(e=>dayHasAny(e)).length);
const cdp=await c.newCDPSession(p);await cdp.send('Emulation.setCPUThrottlingRate',{rate:4});
const t=await p.evaluate(async()=>{const t0=performance.now();nav('history');await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));return Math.round(performance.now()-t0)});
console.log('history 4x cpu',t,'ms; rows',await p.evaluate(()=>document.querySelectorAll('.hist-item').length),'of',total,'| button:',await p.evaluate(()=>document.getElementById('hist-more').innerText.replace(/\n/g,' ')));
await p.screenshot({path:'/tmp/dmt/hist1.png'});
let n=0;while(await p.$('#hist-more')){await p.click('#hist-more');await p.waitForTimeout(150);n++;if(n>20)break;}
console.log('clicks',n,'rows now',await p.evaluate(()=>document.querySelectorAll('.hist-item').length),'button gone',!(await p.$('#hist-more')));
const first=await p.evaluate(()=>[...document.querySelectorAll('.hist-item')].map(e=>e.getAttribute('onclick').match(/'(\d{4}-\d\d-\d\d)'/)[1]));
console.log('order ok',first.every((d,i)=>i===0||first[i-1]>d),'unique',new Set(first).size===first.length);
await p.click('.hist-item:nth-child(5)');await p.waitForTimeout(500);console.log('tap row ->',await p.evaluate(()=>ROUTE.view));
// small history: no button
await p.evaluate(()=>{const k=Object.keys(DB.days).sort();k.slice(0,k.length-10).forEach(x=>delete DB.days[x]);nav('history')});await p.waitForTimeout(300);
console.log('small: rows',await p.evaluate(()=>document.querySelectorAll('.hist-item').length),'button',!!(await p.$('#hist-more')));
await p.evaluate(()=>{DB.days={};nav('history')});await p.waitForTimeout(300);console.log('empty note',await p.evaluate(()=>/No days logged yet/.test(document.body.innerText)));
console.log('errs',errs);await b.close()})();
