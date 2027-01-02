const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch({args:['--js-flags=--expose-gc']});const c=await b.newContext({viewport:{width:390,height:844},serviceWorkers:'block'});const p=await c.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message.slice(0,90)));
await p.goto('http://localhost:8191/logbook/?pv=1&l=clean-boy');await p.waitForTimeout(1300);
const cdp=await c.newCDPSession(p);await cdp.send('Performance.enable');
await p.evaluate(()=>{randomFillMonth(todayStr().slice(0,7),{});window.__ael=0;for(const T of [document,window]){const o=T.addEventListener;T.addEventListener=function(){window.__ael++;return o.apply(this,arguments)}}});
const snap=async()=>{await cdp.send('HeapProfiler.collectGarbage');const m=await cdp.send('Performance.getMetrics');const g=n=>m.metrics.find(x=>x.name===n).value;return {heapMB:+(g('JSHeapUsedSize')/1048576).toFixed(1),nodes:g('Nodes'),listeners:g('JSEventListeners'),ael:await p.evaluate(()=>window.__ael)}};
console.log('start',JSON.stringify(await snap()));
const pages=await p.evaluate(()=>pagesList(todayStr()).map(x=>x.id));
for(let round=0;round<4;round++){
 for(let i=0;i<40;i++){for(const v of ['home','tracker','history','settings']){await p.evaluate(v=>nav(v),v)}
  for(const id of pages.slice(0,4)){await p.evaluate(id=>{nav('page',id)},id);}
  await p.evaluate(()=>{openDatePicker();closeSheet();nav('home')});}
 await p.waitForTimeout(300);console.log('round',round+1,JSON.stringify(await snap()));}
console.log('errs',errs);await b.close()})();
