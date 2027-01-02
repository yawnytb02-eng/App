const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();let fails=0;
const T=(n,ok,x)=>{console.log((ok?'PASS ':'FAIL ')+n+(x?' '+x:''));if(!ok)fails++};
for(const ed of ['reading-boy','clean-boy','hustler']){
const c=await b.newContext({viewport:{width:390,height:844},hasTouch:true,isMobile:true,serviceWorkers:'block'});const p=await c.newPage();
await p.route(url=>/\/logbook\/(index\.html)?(\?.*)?$/.test(new URL(url).pathname+new URL(url).search),async r=>{const resp=await r.fetch();let t=await resp.text();t=t.replace('/[?&]pv=1(&|$)/.test(location.search) || !window.history','false || !window.history');await r.fulfill({response:resp,body:t,headers:{...resp.headers(),'content-length':String(Buffer.byteLength(t))}})});
await p.goto('about:blank');await p.goto(`http://localhost:8191/logbook/?l=${ed}&pv=1`,{waitUntil:'load'});await p.waitForTimeout(1300);await p.click('button:has-text("Got it")',{timeout:300}).catch(()=>{});await p.waitForTimeout(300);
await p.evaluate(()=>{DB.onboarded=false;ONSTEP='welcome';render()});await p.waitForTimeout(500);
const seq=['welcome'];
for(let i=0;i<8;i++){const before=await p.evaluate(()=>ONSTEP);await p.evaluate(()=>{const cta=document.querySelector('.onboard-cta');cta&&!cta.disabled?cta.click():onboardNext()});await p.waitForTimeout(450);const after=await p.evaluate(()=>({s:ONSTEP,on:!DB.onboarded&&!!document.querySelector('.onboard-screen')}));if(!after.on)break;if(after.s!==before)seq.push(after.s);else break}
let ok=true,seen=[seq[seq.length-1]];
for(let i=seq.length-1;i>0;i--){await p.goBack({waitUntil:'commit'}).catch(()=>{});await p.waitForTimeout(500);const s=await p.evaluate(()=>ONSTEP).catch(()=>null);const inApp=p.url().includes('/logbook/');seen.push(s);if(!inApp||s!==seq[i-1]){ok=false;break}}
T(`${ed}: ${seq.length} steps forward, Back walks them in reverse`,ok,seq.join('>')+' | back: '+seen.join('<'));
await p.goBack({waitUntil:'commit'}).catch(()=>{});await p.waitForTimeout(400);T(`${ed}: final Back leaves app`,!p.url().includes('/logbook/'));await c.close()}
console.log(fails?'FAILURES '+fails:'ALL PASS');await b.close()})();
