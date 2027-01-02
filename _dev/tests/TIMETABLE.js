const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();
const run=async(tz,iso,label)=>{
const c=await b.newContext({viewport:{width:390,height:844},hasTouch:true,isMobile:true,serviceWorkers:'block',timezoneId:tz});const p=await c.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message.slice(0,90)));
await p.clock.install({time:new Date(iso)});
await p.goto('http://localhost:8191/logbook/?pv=1&l=clean-boy');await p.waitForTimeout(1300);
// add a box then plan hours via data model after painting some through UI
await p.evaluate(()=>{[...document.querySelectorAll('button')].find(e=>/New box/i.test(e.innerText)).click()});await p.waitForTimeout(400);
await p.evaluate(()=>{[...document.querySelectorAll('#active-sheet button')].find(e=>/^Add$/.test(e.innerText.trim())).click()});await p.waitForTimeout(600);
await p.evaluate(()=>nav('settings'));await p.waitForTimeout(300);
await p.evaluate(()=>{[...document.querySelectorAll('#app button')].find(e=>/^Timetable/.test(e.innerText.trim())).click()});await p.waitForTimeout(500);
// pick the box chip (named Sleep log) and paint hours 1AM,2AM,3AM,9AM
const chips=await p.evaluate(()=>[...document.querySelectorAll('#app button')].map(e=>e.innerText.trim()).filter(t=>/Sleep log/.test(t)));
await p.evaluate(()=>{const b=[...document.querySelectorAll('#app button')].find(e=>/Sleep log/.test(e.innerText));b&&b.click()});await p.waitForTimeout(200);
for(const h of ['1 AM','2 AM','3 AM','9 AM','11 PM']){await p.evaluate(h=>{const b=[...document.querySelectorAll('#app button')].find(e=>e.innerText.trim().startsWith(h));b&&b.click()},h);await p.waitForTimeout(120)}
const map=await p.evaluate(()=>JSON.stringify(DB.timetable.mapping));
await p.evaluate(()=>nav('home'));await p.waitForTimeout(500);
const home=await p.evaluate(()=>{const t=document.getElementById('app').innerText.replace(/\n+/g,' | ');let bp=null;try{bp=JSON.stringify(bxPinned())}catch(e){bp='ERR '+e.message}return 'pinned='+(bp||'').slice(0,60)+' | mentions Sleep log on Home: '+/Sleep log/.test(t)+' | hour='+new Date().getHours()+' | blocks='+JSON.stringify(DB.timetable.blocks.map(b=>b.time)).slice(0,120)+' | slotIdx='+(typeof currentTimetableSlotIndex==='function'?currentTimetableSlotIndex(nowForApp()):'?')});
console.log(label,'\n  home:',home,'\n  errs',errs);
await c.close()};
await run('Asia/Ho_Chi_Minh','2026-12-27T09:30:00+07:00','9:30 painted (expect box)');
await run('Asia/Ho_Chi_Minh','2026-12-27T23:59:30+07:00','23:59 (11PM painted: box)');
await run('Asia/Ho_Chi_Minh','2026-12-28T00:00:20+07:00','00:00 (12AM unpainted: quote)');
await run('Asia/Ho_Chi_Minh','2026-12-27T08:59:50+07:00','8:59 (8AM unpainted: quote)');
await run('America/Los_Angeles','2026-03-08T01:30:00-08:00','LA spring 1:30 (box)');
await run('America/Los_Angeles','2026-03-08T03:30:00-07:00','LA spring 3:30 (3AM box)');
await run('America/Los_Angeles','2026-11-01T01:30:00-07:00','LA fall first 1:30 (box)');
await run('America/Los_Angeles','2026-11-01T01:30:00-08:00','LA fall second 1:30 (box)');
await run('Pacific/Auckland','2026-09-27T03:30:00+13:00','NZ spring 3:30');
await b.close()})();