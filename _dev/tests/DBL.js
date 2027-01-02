const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();
const c=await b.newContext({viewport:{width:390,height:844},hasTouch:true,isMobile:true,serviceWorkers:'block'});const p=await c.newPage();
const errs=[];p.on('pageerror',e=>errs.push(String(e).slice(0,120)));
await p.goto('http://localhost:8191/logbook/?l=reading-boy&pv=1',{waitUntil:'load'});await p.waitForTimeout(1500);await p.click('button:has-text("Got it")',{timeout:300}).catch(()=>{});
const ok=(n,v,x='')=>console.log((v?'PASS':'FAIL'),n,x);
const cnt=()=>p.evaluate(()=>Object.values(bxDB().boxes).filter(b=>b.custom).length);
const before=await cnt();
await p.evaluate(()=>onboardNewBoxSheet());await p.waitForTimeout(400);await p.fill('#onb-box-name','Double tap box');
await p.evaluate(()=>{const b=[...document.querySelectorAll('button')].find(x=>/Create box/.test(x.textContent));b.click();b.click();b.click()});await p.waitForTimeout(600);
const after=await cnt();ok('D1 triple-tap Create box makes ONE box',after-before===1,`before ${before} after ${after}`);
// side quest / other quick creators: try the Add-to-page "add a box" flow is same. Test timetable + counter double taps
const r=await p.evaluate(async()=>{openPage('reading');await new Promise(r=>setTimeout(r,500));const q=s=>[...document.querySelectorAll(s)];const before=JSON.stringify(DB.days[todayStr()]||{});const btn=q('.counter-btn')[1];const label=btn.textContent.trim();btn.click();btn.click();await new Promise(r=>setTimeout(r,200));const pg=(DB.days[todayStr()]||{}).pages||{};return {label,pages:pg.reading&&pg.reading.pages}});
console.log('   counter double tap:',JSON.stringify(r));
console.log('errs',JSON.stringify(errs));
await b.close()})();
