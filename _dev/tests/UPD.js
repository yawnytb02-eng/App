const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();
const ok=(n,v,x='')=>console.log((v?'PASS':'FAIL'),n,x);
const c=await b.newContext({viewport:{width:390,height:844},hasTouch:true,isMobile:true,serviceWorkers:'allow'});
let served='real';let calls=0;
await c.route('**/logbook/sw.js*',async r=>{calls++;if(served==='fail'){await r.abort();return}const resp=await r.fetch();let t=await resp.text();if(served==='new')t=t.replace(/CACHE = 'lb-\d+'/,"CACHE = 'lb-99'");await r.fulfill({response:resp,body:t,headers:{...resp.headers(),'content-length':String(Buffer.byteLength(t))}})});
const p=await c.newPage();const errs=[];p.on('pageerror',e=>errs.push(String(e).slice(0,100)));
await p.addInitScript(()=>{const n=Date.now.bind(Date);window.__skew=0;Date.now=()=>n()+window.__skew});
await p.goto('http://localhost:8191/logbook/?l=reading-boy',{waitUntil:'load'});await p.waitForTimeout(2500);
console.log('stamp',await p.evaluate(()=>window.LB_BUILD),'controller',await p.evaluate(()=>!!navigator.serviceWorker.controller));
const cycle=async(awayMin,extra)=>{await p.evaluate(m=>{window.__mark=1;Object.defineProperty(document,'visibilityState',{value:'hidden',configurable:true});document.dispatchEvent(new Event('visibilitychange'));window.__skew+=m*60000;delete document.visibilityState;Object.defineProperty(document,'visibilityState',{value:'visible',configurable:true});document.dispatchEvent(new Event('visibilitychange'));delete document.visibilityState},awayMin);
 if(extra)await extra();await p.waitForTimeout(1500);return p.evaluate(()=>window.__mark===1)};  // true = NOT reloaded
await p.evaluate(()=>{DB.onboarded=true});
// U1 same version -> no reload
served='real';ok('U1 same release: stays',await cycle(10));
// U2 short absence with new release -> no reload
served='new';ok('U2 new release but away only 2 min: stays',await cycle(2));
// U3 new release, long away, safe -> reload
let stay=await cycle(10);ok('U3 new release after 10 min away: reloads',!stay);
await p.waitForTimeout(1500);
// after reload page is a new document; LB_BUILD still lb-81 (served html is same) -> next cycle: limiter blocks (done for lb-99)
await p.evaluate(()=>{DB.onboarded=true});
ok('U4 no reload loop (same new release already applied once)',await cycle(10));
// U5 sheet open -> no reload (use a fresh version string to bypass the done-for marker)
await p.evaluate(()=>{sessionStorage.clear()});
await p.evaluate(()=>{DB.onboarded=true;openSheet&&0});
await p.evaluate(()=>{const d=document.createElement('div');d.id='active-sheet';document.body.appendChild(d)});
ok('U5 a sheet is open: stays',await cycle(10));
await p.evaluate(()=>{document.getElementById('active-sheet').remove()});
// U6 focused input
await p.evaluate(()=>{const i=document.createElement('input');i.id='tmpi';document.body.appendChild(i);i.focus()});
ok('U6 typing in a field: stays',await cycle(10));
await p.evaluate(()=>{document.getElementById('tmpi').remove()});
// U7 timer running
await p.evaluate(()=>{localStorage.setItem('lb-tm-run','{"x":1}')});
ok('U7 focus timer running: stays',await cycle(10));
await p.evaluate(()=>{localStorage.removeItem('lb-tm-run')});
// U8 not onboarded
await p.evaluate(()=>{DB.onboarded=false});
ok('U8 first-run setup not finished: stays',await cycle(10));
await p.evaluate(()=>{DB.onboarded=true;sessionStorage.clear()});
// U9 offline / fetch fails -> no reload
served='fail';ok('U9 network down (check cannot run): stays',await cycle(10));served='new';
// U10
await p.evaluate(()=>{sessionStorage.clear();DB.onboarded=true});
stay=await cycle(10);ok('U10 all clear again: reloads',!stay);
console.log('sw.js asked',calls,'times; errs',JSON.stringify(errs));
await b.close()})();
