// Hand-made controls can be used without a finger and are named for screen readers; small ones get a bigger invisible tap area.
// Covers: week strip (Home/Progress), "This week" header, tick boxes (Bucket list), Must/Want/Someday tag, remove-block button.
const {chromium}=require('playwright');const {session,makeServer}=require('./SYNCLIB');
const PORT=process.env.PORT||8191;const sleep=ms=>new Promise(r=>setTimeout(r,ms));
let fails=0;const ok=(c,m)=>{console.log((c?'PASS ':'FAIL ')+m);if(!c)fails++};
async function open(b,ed){const S=makeServer();const c=await b.newContext({viewport:{width:390,height:760},hasTouch:true,isMobile:true,serviceWorkers:'block'});await c.route(/supabase\.co\//,S.handler);
 const p=await c.newPage();const errs=[];p.on('pageerror',e=>errs.push(String(e).slice(0,120)));
 await p.addInitScript(([s])=>{try{if(!localStorage.getItem('__seeded')){localStorage.setItem('sb-itkuknjylgqhrjysarre-auth-token',JSON.stringify(s));localStorage.setItem('__seeded','1')}}catch(e){}},[session()]);
 await p.goto(`http://localhost:${PORT}/logbook/?l=${ed}`,{waitUntil:'load'});await sleep(1400);
 await p.evaluate(()=>{DB.onboarded=true;saveDBnow()});await p.reload({waitUntil:'load'});await sleep(1600);
 return {c,p,errs}}
(async()=>{const b=await chromium.launch();
 for(const ed of ['hustler','clean-girl']){
  const {c,p,errs}=await open(b,ed);
  const wd=await p.evaluate(()=>[...document.querySelectorAll('.week-day')].map(d=>({r:d.getAttribute('role'),t:d.getAttribute('tabindex'),l:d.getAttribute('aria-label')||'',pr:d.getAttribute('aria-pressed')})));
  ok(wd.length===7&&wd.every(d=>d.r==='button'&&d.t==='0'&&/^[A-Z][a-z]+day, [A-Z][a-z]+ \d+/.test(d.l)),ed+' week strip: 7 days are buttons with full date names ('+(wd[0]&&wd[0].l)+')');
  ok(wd.filter(d=>/, today$/.test(d.l)).length===1,ed+' week strip: exactly one day says "today"');
  const idx=await p.evaluate(()=>[...document.querySelectorAll('.week-day')].findIndex(d=>!d.classList.contains('today')&&!d.classList.contains('selected')&&new Date(d.getAttribute('onclick').match(/\d{4}-\d{2}-\d{2}/)[0]+'T00:00:00')<new Date()));
  await p.evaluate(i=>document.querySelectorAll('.week-day')[i].focus(),idx);await p.keyboard.press('Enter');await sleep(700);
  const sel=await p.evaluate(()=>{const d=document.querySelector('.week-day.selected');return d&&d.getAttribute('aria-pressed')});
  ok(sel==='true',ed+' week strip: Enter on a past day selects it (aria-pressed '+sel+')');
  const pressed=await p.evaluate(()=>[...document.querySelectorAll('.week-day[aria-pressed=true]')].length);
  ok(pressed===1,ed+' week strip: only the chosen day is pressed ('+pressed+')');
  ok(errs.length===0,ed+' no page errors '+errs.slice(0,1).join('|'));await c.close();
 }
 {const {c,p,errs}=await open(b,'hustler');
  await p.evaluate(()=>openPage('bucket'));await sleep(900);
  const cb=await p.evaluate(()=>[...document.querySelectorAll('.checkbox[onclick]')].map(d=>({r:d.getAttribute('role'),t:d.getAttribute('tabindex'),l:d.getAttribute('aria-label'),c:d.getAttribute('aria-checked')})));
  ok(cb.length>0&&cb.every(d=>d.r==='checkbox'&&d.t==='0'&&d.l&&d.c==='false'),'bucket: '+cb.length+' tick boxes have role, focus stop, name and state');
  await p.focus('.checkbox[onclick]');await p.keyboard.press('Space');await sleep(3000);
  const done=await p.evaluate(()=>getMonthlyPage('bucket','2027-01').items.filter(x=>x.done).length);
  ok(done===1,'bucket: Space on a focused tick box marks the goal done ('+done+')');
  await p.evaluate(()=>{const e=document.querySelector('.check-row input.textline');});
  const tp=await p.evaluate(()=>{const e=document.querySelector('.tier-pill');if(!e)return null;const cs=getComputedStyle(e),a=getComputedStyle(e,'::after');return {l:e.getAttribute('aria-label'),fs:cs.fontSize,pos:a.position,top:a.top}});
  ok(tp&&/^Priority: (MUST|WANT|SOMEDAY)\. Tap to change\.$/.test(tp.l),'bucket: priority tag has a name ('+(tp&&tp.l)+')');
  ok(tp&&parseFloat(tp.fs)>=10,'bucket: priority tag text is at least 10px ('+(tp&&tp.fs)+')');
  ok(tp&&tp.pos==='absolute'&&parseFloat(tp.top)<=-10,'bucket: priority tag has a bigger invisible tap area ('+(tp&&tp.top)+')');
  await p.evaluate(()=>nav('home'));await sleep(300);
  await p.evaluate(()=>{window.__navs=[];const n=window.nav;window.nav=function(x){window.__navs.push(x);return n.apply(this,arguments)}});
  await p.evaluate(()=>nav('progress'));await sleep(900);
  const wh=await p.evaluate(()=>{const e=document.querySelector('.week-summary-head');if(!e)return null;const a=getComputedStyle(e,'::after');return {r:e.getAttribute('role'),t:e.getAttribute('tabindex'),l:e.getAttribute('aria-label'),pos:a.position,top:a.top}});
  ok(wh&&wh.r==='button'&&wh.t==='0'&&/This week/.test(wh.l),'progress: "This week" header is a named button');
  ok(wh&&wh.pos==='absolute'&&parseFloat(wh.top)<=-10,'progress: "This week" header has a bigger invisible tap area ('+(wh&&wh.top)+')');
  await p.evaluate(()=>{window.__navs.length=0;document.querySelector('.week-summary-head').focus()});await p.keyboard.press('Enter');await sleep(300);
  const navs=await p.evaluate(()=>window.__navs.slice());
  ok(navs.includes('tracker'),'progress: Enter on "This week" opens the look-back ('+navs.join(',')+')');
  ok(errs.length===0,'hustler no page errors '+errs.slice(0,1).join('|'));await c.close();}
 {const {c,p,errs}=await open(b,'reading-girl');
  await p.evaluate(()=>openPage('timetable'));await sleep(900);
  const rb=await p.evaluate(()=>{const e=document.querySelector('.tt-remove-btn');if(!e)return null;const a=getComputedStyle(e,'::after');return {l:e.getAttribute('aria-label'),pos:a.position,top:a.top}});
  ok(rb&&rb.l&&rb.pos==='absolute'&&parseFloat(rb.top)<=-6,'timetable: remove-block button has a name and a bigger invisible tap area ('+(rb&&rb.top)+')');
  ok(errs.length===0,'reading-girl no page errors '+errs.slice(0,1).join('|'));await c.close();}
 await b.close();console.log(fails?'FAILED '+fails:'ALL PASS');process.exit(fails?1:0)})();
