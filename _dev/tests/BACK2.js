const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();let fails=0;
const T=(n,ok,x)=>{console.log((ok?'PASS ':'FAIL ')+n+(x?' '+x:''));if(!ok)fails++};
const mk=async()=>{const c=await b.newContext({viewport:{width:390,height:844},hasTouch:true,isMobile:true,serviceWorkers:'block'});const p=await c.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
 await p.route(url=>/\/logbook\/(index\.html)?(\?.*)?$/.test(new URL(url).pathname+new URL(url).search),async r=>{const resp=await r.fetch();let t=await resp.text();t=t.replace('/[?&]pv=1(&|$)/.test(location.search) || !window.history','false || !window.history');await r.fulfill({response:resp,body:t,headers:{...resp.headers(),'content-length':String(Buffer.byteLength(t))}})});
 await p.goto('about:blank');await p.addInitScript(()=>{try{if(!sessionStorage.__init){localStorage.setItem('lb-tm-beta','1');sessionStorage.__init=1}}catch(e){}});await p.goto('http://localhost:8191/logbook/?l=reading-boy&pv=1',{waitUntil:'load'});await p.waitForTimeout(1500);await p.click('button:has-text("Got it")',{timeout:400}).catch(()=>{});await p.waitForTimeout(300);return {c,p,errs}};
const st=p=>p.evaluate(()=>({view:ROUTE.view,sheet:!!document.getElementById('active-sheet'),pal:!!document.querySelector('.f5-pal-bg'),tm:!!document.querySelector('#tm-ov:not([hidden])'),pill:!!document.querySelector('#tm-pill:not([hidden])'),sq:!!document.getElementById('sq-screen'),len:history.length}));
const back=async p=>{await p.goBack({waitUntil:'commit'}).catch(()=>null);await p.waitForTimeout(600)};
const onApp=p=>p.url().includes('/logbook/');
// search palette
{const {c,p,errs}=await mk();await p.evaluate(()=>f5Search());await p.waitForTimeout(500);let s=await st(p);T('search open',s.pal,JSON.stringify(s));
 await back(p);s=await st(p);T('back closes search, stays on Today',onApp(p)&&!s.pal&&s.view==='home',JSON.stringify(s));await back(p);T('next back leaves',!onApp(p));T('no errors',!errs.length,errs.join('|'));await c.close()}
// timer on a page
{const {c,p,errs}=await mk();await p.evaluate(()=>openPage('reading'));await p.waitForTimeout(900);
 const hasGo=await p.locator('[data-tm="igo"]').count();T('timer start control present',hasGo>0,'count '+hasGo);
 if(hasGo){await p.locator('[data-tm="top"]').first().tap();await p.waitForTimeout(600);let s0=await st(p);console.log('after Time it:',JSON.stringify(s0));if(!(await p.locator('[data-tm="igo"]:visible').count())){await p.locator('[data-tm="mini"]').first().tap().catch(()=>{});await p.waitForTimeout(500)}await p.locator('[data-tm="igo"]:visible').first().tap();await p.waitForTimeout(900);let s=await st(p);T('timer overlay running',s.tm,JSON.stringify(s));
  await back(p);s=await st(p);T('back MINIMISES the timer (still running as pill), stays on page',onApp(p)&&!s.tm&&s.pill&&s.view==='page',JSON.stringify(s));
  const run=await p.evaluate(()=>!!document.querySelector('#tm-pill:not([hidden])'));T('timer not cancelled',run);
  await back(p);s=await st(p);T('next back leaves the page',onApp(p)&&s.view==='home',JSON.stringify(s));
  await back(p);T('next back leaves the app',!onApp(p));}
 T('no errors',!errs.length,errs.join('|'));await c.close()}
// side quests
{const {c,p}=await mk();await p.evaluate(()=>{try{f6QuestsOpen()}catch(e){}});await p.waitForTimeout(700);let s=await st(p);if(s.sq){await back(p);s=await st(p);T('back closes side quests',onApp(p)&&!s.sq&&s.view==='home',JSON.stringify(s));await back(p);T('then leaves',!onApp(p))}else console.log('SKIP side quests (not openable here)');await c.close()}
// overlay that refuses to close never traps: fake overlay
{const {c,p}=await mk();await p.evaluate(()=>{const d=document.createElement('div');d.className='f5-pal-bg';d.style.cssText='position:fixed;inset:0;background:#fff;z-index:2100';document.body.appendChild(d)});await p.waitForTimeout(400);let s=await st(p);T('fake stubborn overlay counted',s.pal,JSON.stringify(s));
 await back(p);await p.waitForTimeout(1000);s=await st(p);T('stubborn overlay: app still open after one dead back',onApp(p)&&s.pal,JSON.stringify(s));
 await back(p);T('stubborn overlay: next back is NOT trapped (leaves app)',!onApp(p),p.url());await c.close()}
console.log(fails?'FAILURES '+fails:'ALL PASS');await b.close()})();
