const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();
const c=await b.newContext({viewport:{width:390,height:844},serviceWorkers:'block'});const p=await c.newPage();
await p.goto('http://localhost:8191/logbook/?pv=1&l=clean-boy');await p.waitForTimeout(1200);
await p.evaluate(()=>{const now=new Date();for(let i=0;i<36;i++){const d=new Date(now.getFullYear(),now.getMonth()-i,1);randomFillMonth(d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0'),{});}});
const cdp=await c.newCDPSession(p);await cdp.send('Emulation.setCPUThrottlingRate',{rate:4});
for(const v of ['history','home','tracker']){const t=await p.evaluate(async v=>{const t0=performance.now();nav(v);await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));return Math.round(performance.now()-t0)},v);console.log(v,'4x slower CPU:',t,'ms')}
await p.evaluate(()=>nav('history'));await p.waitForTimeout(500);
console.log(await p.evaluate(()=>({nodes:document.getElementById('app').querySelectorAll('*').length,cards:document.querySelectorAll('#app > *').length,first:document.getElementById('app').innerText.slice(0,200).replace(/\n/g,' | ')})));
await b.close()})();
