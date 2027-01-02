// Timetable consistency: setup pages are not boxes (no "Add a why", no "Share this box"); boxes still have them;
// one vocabulary on the Timetable; the Home card text is not cut off; Monthly objective has its own icon.
const {chromium}=require('playwright');const {session,makeServer}=require('./SYNCLIB');
const PORT=process.env.PORT||8191;const sleep=ms=>new Promise(r=>setTimeout(r,ms));
let fails=0;const ok=(c,m)=>{console.log((c?'PASS ':'FAIL ')+m);if(!c)fails++};
(async()=>{const b=await chromium.launch();
 const S=makeServer();const c=await b.newContext({viewport:{width:390,height:844},hasTouch:true,isMobile:true,serviceWorkers:'block'});await c.route(/supabase\.co\//,S.handler);
 const p=await c.newPage();const errs=[];p.on('pageerror',e=>errs.push(String(e).slice(0,140)));
 await p.addInitScript(([s])=>{try{if(!localStorage.getItem('__seeded')){localStorage.setItem('sb-itkuknjylgqhrjysarre-auth-token',JSON.stringify(s));localStorage.setItem('lb-tm-beta','1');localStorage.setItem('__seeded','1')}}catch(e){}},[session()]);
 await p.goto(`http://localhost:${PORT}/logbook/?l=clean-boy`,{waitUntil:'load'});await sleep(1800);
 await p.evaluate(()=>{DB.onboarded=true;['dashboard','workout','reading','mindfocus','night','journal'].forEach(id=>bxsAdd(id,true));saveDBnow()});
 await p.reload({waitUntil:'load'});await sleep(1800);
 // setup pages
 for(const id of ['timetable','bucket','income']){
  await p.evaluate(id=>openPage(id),id);await sleep(900);
  const r=await p.evaluate(()=>({bar:!!document.getElementById('f6-page'),share:!!document.getElementById('f7-link'),txt:document.body.innerText}));
  ok(!r.bar&&!r.share&&!/Add a why|Share this box|Your usual/.test(r.txt),id+' page: no Add a why, Your usual or Share this box');
  await p.evaluate(()=>nav('home'));await sleep(400);
 }
 // a real box keeps them
 await p.evaluate(()=>openPage('workout'));await sleep(1000);
 const box=await p.evaluate(()=>({bar:!!document.getElementById('f6-page'),t:/Add a why/.test(document.body.innerText)}));
 ok(box.bar&&box.t,'a daily box page still has Add a why');
 // timetable vocabulary
 await p.evaluate(()=>openPage('timetable'));await sleep(900);
 let t=await p.evaluate(()=>document.body.innerText);
 ok(/Painting with:/.test(t)&&!/Brush|chain/i.test(t),'Timetable says "Painting with" and "no box", not Brush or chain');
 for(const mode of ['erase','rename']){
  await p.evaluate(m=>{const e=[...document.querySelectorAll('.ttp-pal button,.ttp-palette button,button')].find(x=>new RegExp('^\\s*'+m,'i').test(x.innerText));if(e)e.click()},mode);await sleep(400);
  t=await p.evaluate(()=>document.body.innerText);ok(!/brush/i.test(t),mode+' mode text has no "brush"');
 }
 // Home idle card not cut off
 await p.evaluate(()=>{DB.timetable.mapping={};saveDBnow()});await p.reload({waitUntil:'load'});await sleep(1800);
 const cut=await p.evaluate(()=>{const s=document.querySelector('.focus-idle-map-link span');if(!s)return null;return {cut:s.scrollWidth>s.clientWidth+1,txt:s.innerText,ws:getComputedStyle(s).whiteSpace}});
 ok(cut!==null&&!cut.cut&&cut.ws==='normal','Home "nothing linked" text is fully visible ('+JSON.stringify(cut&&cut.txt)+')');
 // icons
 await p.evaluate(()=>{const t=document.getElementById('ob-tile');if(!t||!t.offsetParent)f5Fold('setup')});await sleep(500);
 const ic=await p.evaluate(()=>{const o=document.getElementById('ob-tile');const sv=o&&o.querySelector('svg');return {has:!!sv,same:!!sv&&sv.outerHTML===icon('target',22).trim()}});
 ok(ic.has&&!ic.same,'Monthly objective tile has its own icon, not the target icon Vision Board uses');
 ok(errs.length===0,'no page errors '+errs.slice(0,2).join('|'));
 await b.close();console.log(fails?'FAILED '+fails:'ALL PASS');process.exit(fails?1:0)})();
