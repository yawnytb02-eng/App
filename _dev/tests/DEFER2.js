const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();
const c=await b.newContext({viewport:{width:390,height:844},hasTouch:true,isMobile:true,serviceWorkers:'block'});const p=await c.newPage();
await p.goto('http://localhost:8191/logbook/?l=reading-boy',{waitUntil:'load'});await p.waitForTimeout(1500);
const K=await p.evaluate(()=>STORAGE_KEY);
const ok=(n,v,x='')=>console.log((v?'PASS':'FAIL'),n,x);
// reload straight after a save, in the same task
await p.evaluate(()=>{DB.days['2026-03-03']={pages:{reading:{pages:77}}};saveDB();setTimeout(()=>location.reload(),0)});
await p.waitForLoadState('load');await p.waitForTimeout(1200);
let r=await p.evaluate(K=>{const v=localStorage.getItem(K)||'';return [v.indexOf('"2026-03-03"')>=0, !!(DB.days&&DB.days['2026-03-03'])]},K);ok('R1 save then reload keeps the entry',r[0]&&r[1],JSON.stringify(r));
// navigate away right after a save (pagehide path)
await p.evaluate(()=>{DB.days['2026-03-04']={pages:{reading:{pages:12}}};saveDB();location.href='about:blank'});
await p.waitForTimeout(800);await p.goto('http://localhost:8191/logbook/?l=reading-boy',{waitUntil:'load'});await p.waitForTimeout(1200);
r=await p.evaluate(()=>!!(DB.days&&DB.days['2026-03-04']));ok('R2 save then leave the page keeps the entry',r,String(r));
await b.close()})();
