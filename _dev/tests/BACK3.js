const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();let fails=0;
const T=(n,ok,x)=>{console.log((ok?'PASS ':'FAIL ')+n+(x?' '+x:''));if(!ok)fails++};
for(const [id,btn,label] of [['tml-view','<button data-tml="vclose" aria-label="Close">x</button>','sketch viewer'],['au-reauth','<button id="au-rc">Cancel</button><button id="au-ro">Confirm</button>','password confirm']]){
const c=await b.newContext({viewport:{width:390,height:844},hasTouch:true,isMobile:true,serviceWorkers:'block'});const p=await c.newPage();
await p.route(url=>/\/logbook\/(index\.html)?(\?.*)?$/.test(new URL(url).pathname+new URL(url).search),async r=>{const resp=await r.fetch();let t=await resp.text();t=t.replace('/[?&]pv=1(&|$)/.test(location.search) || !window.history','false || !window.history');await r.fulfill({response:resp,body:t,headers:{...resp.headers(),'content-length':String(Buffer.byteLength(t))}})});
await p.goto('about:blank');await p.goto('http://localhost:8191/logbook/?l=reading-boy&pv=1',{waitUntil:'load'});await p.waitForTimeout(1400);await p.click('button:has-text("Got it")',{timeout:300}).catch(()=>{});await p.waitForTimeout(300);
await p.evaluate(([id,btn])=>{const d=document.createElement('div');d.id=id;d.style.cssText='position:fixed;inset:0;z-index:9700;background:#fff';d.innerHTML=btn;d.querySelectorAll('button').forEach(x=>{if(/au-rc|vclose/.test(x.id+x.getAttribute('data-tml')))x.onclick=()=>d.remove()});document.body.appendChild(d)},[id,btn]);await p.waitForTimeout(500);
const len0=await p.evaluate(()=>history.length);
await p.goBack({waitUntil:'commit'}).catch(()=>{});await p.waitForTimeout(700);
const o=await p.evaluate(id=>({gone:!document.getElementById(id),view:ROUTE.view}),id);
T(label+': Back closes it (Cancel/Close, never Confirm), still on Today',p.url().includes('/logbook/')&&o.gone&&o.view==='home',JSON.stringify(o)+' len '+len0);
await p.goBack({waitUntil:'commit'}).catch(()=>{});await p.waitForTimeout(400);T(label+': next Back leaves',!p.url().includes('/logbook/'));await c.close()}
console.log(fails?'FAILURES '+fails:'ALL PASS');await b.close()})();
