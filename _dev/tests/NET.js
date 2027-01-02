const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();
const c=await b.newContext({viewport:{width:390,height:844},hasTouch:true,isMobile:true,serviceWorkers:'block'});const p=await c.newPage();
const perr=[];p.on('pageerror',e=>perr.push(String(e).slice(0,100)));
const ok=(n,v,x='')=>console.log((v?'PASS':'FAIL'),n,x);
await p.goto('http://localhost:8191/logbook/?l=reading-boy&pv=1',{waitUntil:'load'});await p.waitForTimeout(1500);await p.click('button:has-text("Got it")',{timeout:300}).catch(()=>{});
await p.evaluate(m=>randomFillMonth(m,{skipLoggedDays:false}),'2026-12');await p.evaluate(()=>nav('home'));await p.waitForTimeout(300);
// N1: a page that throws falls back to Today, no card
await p.evaluate(()=>{window.__rp=renderPage;renderPage=function(){throw new Error('boom page')};openPage('reading')});await p.waitForTimeout(400);
let r=await p.evaluate(()=>({view:ROUTE.view,card:!!document.querySelector('.lb-rec'),tabs:!!document.querySelector('.bottom-tabs'),text:document.getElementById('app').innerText.length}));
ok('N1 broken page -> back on Today, no error card',r.view==='home'&&!r.card&&r.text>50,JSON.stringify(r));
await p.evaluate(()=>{renderPage=window.__rp});
// N2: Today itself throws -> card
await p.evaluate(()=>{window.__rh=renderHome;renderHome=function(){throw new Error('boom home')};render()});await p.waitForTimeout(300);
r=await p.evaluate(()=>({card:!!document.querySelector('.lb-rec'),btn:!!document.getElementById('lb-rec-r'),bak:!!document.getElementById('lb-rec-b'),txt:(document.querySelector('.lb-rec')||{}).innerText}));
ok('N2 Today broken -> calm card with Reload',r.card&&r.btn,JSON.stringify(r).slice(0,200));
// N3: fixing the cause and any render recovers
await p.evaluate(()=>{renderHome=window.__rh;render()});await p.waitForTimeout(300);
r=await p.evaluate(()=>({card:!!document.querySelector('.lb-rec'),text:document.getElementById('app').innerText.length}));
ok('N3 next successful render replaces the card',!r.card&&r.text>50,JSON.stringify(r));
// N4: a past day that fails -> falls back to today
await p.evaluate(()=>{SELECTED_DATE='2026-12-02';render()});
await p.evaluate(()=>{window.__rh=renderHome;let n=0;renderHome=function(){if(SELECTED_DATE!==todayStr())throw new Error('past day boom');return window.__rh.apply(this,arguments)};render()});await p.waitForTimeout(300);
r=await p.evaluate(()=>({sel:SELECTED_DATE===todayStr(),card:!!document.querySelector('.lb-rec')}));
ok('N4 failing past day -> returns to today, no card',r.sel&&!r.card,JSON.stringify(r));
await p.evaluate(()=>{renderHome=window.__rh});
console.log('pageerrors (expected: the 3 injected booms):',JSON.stringify(perr));
await b.close()})();
