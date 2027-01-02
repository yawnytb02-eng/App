const {chromium,devices}=require('playwright');
(async()=>{const b=await chromium.launch();const c=await b.newContext({...devices['iPhone 14'],serviceWorkers:'block'});const p=await c.newPage();
await p.goto('http://localhost:8191/logbook/?l=clean-boy&pv=1',{waitUntil:'load'});await p.waitForTimeout(1500);await p.click('button:has-text("Got it")',{timeout:500}).catch(()=>{});
const seen={};const scan=async(tag)=>{const r=await p.evaluate(()=>[...document.querySelectorAll('input:not([type=checkbox]):not([type=radio]):not([type=range]):not([type=hidden]),textarea,select')].filter(e=>e.getClientRects().length).map(e=>[e.tagName+'.'+(e.type||'')+'#'+(e.id||e.className||e.name||'').toString().slice(0,26),parseFloat(getComputedStyle(e).fontSize)]));r.forEach(([k,f])=>{if(f<16)seen[k]=f});};
for(const t of ['Today','Progress','History','Settings']){await p.tap('.bottom-tabs button:has-text("'+t+'")').catch(()=>{});await p.waitForTimeout(500);await scan(t)}
// open every visible button once, scanning for sheets/forms, reload between
const n=await p.evaluate(()=>document.querySelectorAll('#app button').length);
for(let i=0;i<Math.min(n,50);i++){try{await p.evaluate(i=>{document.querySelectorAll('#app button')[i].click()},i);await p.waitForTimeout(250);await scan('b'+i);await p.keyboard.press('Escape');}catch(e){}}
console.log('inputs under 16px (iOS zooms on focus):',JSON.stringify(seen));await b.close()})();
