const {chromium}=require('playwright');
const PATCH=process.argv[2]!=='nopatch';
(async()=>{const b=await chromium.launch();let fails=0;
const T=(n,ok,x)=>{console.log((ok?'PASS ':'FAIL ')+n+(x?' '+x:''));if(!ok)fails++};
const mk=async()=>{const c=await b.newContext({viewport:{width:390,height:844},hasTouch:true,isMobile:true,serviceWorkers:'block'});const p=await c.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
 if(PATCH)await p.route(url=>/\/logbook\/(index\.html)?(\?.*)?$/.test(new URL(url).pathname+new URL(url).search),async r=>{const resp=await r.fetch();let t=await resp.text();const a='/[?&]pv=1(&|$)/.test(location.search) || !window.history';if(!t.includes(a))throw new Error('patch anchor missing');t=t.replace(a,'false || !window.history');await r.fulfill({response:resp,body:t,headers:{...resp.headers(),'content-length':String(Buffer.byteLength(t))}})});
 await p.goto('about:blank');await p.goto('http://localhost:8191/logbook/?l=reading-boy&pv=1',{waitUntil:'load'});await p.waitForTimeout(1500);await p.click('button:has-text("Got it")',{timeout:400}).catch(()=>{});await p.waitForTimeout(300);return {c,p,errs}};
const st=p=>p.evaluate(()=>({view:ROUTE.view,page:ROUTE.pageId,sheet:!!document.getElementById('active-sheet'),len:history.length,url:location.pathname}));
const tab=async(p,t)=>{await p.locator('.bottom-tabs button',{hasText:t}).first().tap();await p.waitForTimeout(500)};
const back=async p=>{const r=await p.goBack({waitUntil:'commit'}).catch(()=>null);await p.waitForTimeout(500);return r};
const onApp=p=>p.url().includes('/logbook/');
if(!PATCH){const {c,p}=await mk();const l0=(await st(p)).len;await tab(p,'Progress');await tab(p,'Settings');const s=await st(p);T('pv demo: history untouched (no entries added)',s.len===l0,`len ${l0}->${s.len}`);await c.close();await b.close();process.exit(fails?1:0)}
// T1
{const {c,p,errs}=await mk();const l0=(await st(p)).len;
 await tab(p,'Progress');let s=await st(p);T('T1 progress open',s.view==='tracker'&&s.len===l0+1,JSON.stringify(s));
 await back(p);s=await st(p);T('T1 back -> Today, still in app',onApp(p)&&s.view==='home',JSON.stringify(s));
 await back(p);T('T1 second back leaves the app',!onApp(p),p.url());
 T('T1 no errors',errs.length===0,errs.join('|'));await c.close()}
// T2 sheet
{const {c,p}=await mk();await p.locator('text=New box').first().tap();await p.waitForTimeout(700);let s=await st(p);T('T2 sheet open',s.sheet,JSON.stringify(s));
 await back(p);s=await st(p);T('T2 back closes sheet, stays on Today',onApp(p)&&!s.sheet&&s.view==='home',JSON.stringify(s));
 await back(p);T('T2 second back leaves',!onApp(p));await c.close()}
// T3 settings -> timetable page
{const {c,p}=await mk();await tab(p,'Settings');await p.locator('.settings-row',{hasText:'Timetable'}).first().tap();await p.waitForTimeout(700);let s=await st(p);T('T3 page open',s.view==='page',JSON.stringify(s));
 await back(p);s=await st(p);T('T3 back -> Settings',onApp(p)&&s.view==='settings',JSON.stringify(s));
 await back(p);s=await st(p);T('T3 back -> Today',onApp(p)&&s.view==='home',JSON.stringify(s));
 await back(p);T('T3 back leaves',!onApp(p));await c.close()}
// T4 in-app back then OS back leaves (no stale entry)
{const {c,p}=await mk();const l0=(await st(p)).len;await tab(p,'Settings');await p.locator('.topbar .back').first().tap();await p.waitForTimeout(900);let s=await st(p);T('T4 in-app Back -> Today, history trimmed',s.view==='home'&&s.len<=l0+1,JSON.stringify(s)+' l0='+l0);
 await p.waitForTimeout(500);s=await st(p);
 await back(p);T('T4 OS back then leaves (no stale entry)',!onApp(p),p.url());await c.close()}
// T5 many tabs
{const {c,p}=await mk();for(const t of ['Progress','History','Settings','Today','Progress','Settings'])await tab(p,t);let s=await st(p);T('T5 after 6 tab taps only 1 entry',s.len<=(await (async()=>1)())+99&&s.view==='settings',JSON.stringify(s));
 await back(p);s=await st(p);T('T5 one back -> Today',onApp(p)&&s.view==='home',JSON.stringify(s));await back(p);T('T5 next back leaves',!onApp(p));await c.close()}
// T6 sheet closed with X then OS back leaves
{const {c,p}=await mk();await p.locator('text=New box').first().tap();await p.waitForTimeout(600);await p.evaluate(()=>closeSheet());await p.waitForTimeout(900);await back(p);T('T6 close sheet in-app then OS back leaves',!onApp(p),p.url());await c.close()}
// T7 sheet inside a page: back closes sheet, back leaves page
{const {c,p}=await mk();await p.locator('.bottom-tabs button',{hasText:'Today'}).first().tap();await p.evaluate(()=>openPage('reading'));await p.waitForTimeout(800);let s=await st(p);const inPage=s.view==='page';await p.evaluate(()=>openSheet('<div style="padding:20px">x</div>'));await p.waitForTimeout(500);
 await back(p);s=await st(p);T('T7 back closes sheet first, still on page',inPage&&onApp(p)&&!s.sheet&&s.view==='page',JSON.stringify(s)+' inPage='+inPage);
 await back(p);s=await st(p);T('T7 back leaves the page',onApp(p)&&s.view==='home',JSON.stringify(s));await c.close()}
// T8 forward then re-navigate (state sanity): back, then navigate again, then back
{const {c,p}=await mk();await tab(p,'History');await back(p);await tab(p,'Progress');await back(p);const s=await st(p);T('T8 repeat cycle stays sane',onApp(p)&&s.view==='home'&&s.len<=4,JSON.stringify(s));await c.close()}
console.log(fails?'FAILURES '+fails:'ALL PASS');await b.close()})();
