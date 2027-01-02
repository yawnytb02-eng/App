// Nothing is cut off on the smallest phones: at 320px wide, in all seven editions, no text on Home, Progress, History,
// Settings, Timetable, Vision Board or the Setup tiles is clipped with "..." and the page never scrolls sideways.
// Tile statuses, the Home hour line and the goal picker wrap onto a second line instead.
const {chromium}=require('playwright');const {session,makeServer}=require('./SYNCLIB');
const PORT=process.env.PORT||8191;const sleep=ms=>new Promise(r=>setTimeout(r,ms));
let fails=0;const ok=(c,m)=>{console.log((c?'PASS ':'FAIL ')+m);if(!c)fails++};
const eds=['clean-boy','clean-girl','hustler','reading-boy','reading-girl','sober-boy','sober-girl'];
const scan=()=>{const out=[];const de=document.documentElement;if(de.scrollWidth>de.clientWidth+1)out.push('PAGE-OVERFLOW '+de.scrollWidth);
 document.querySelectorAll('body *').forEach(e=>{if(!e.offsetParent&&getComputedStyle(e).position!=='fixed')return;const cs=getComputedStyle(e);
  if(cs.textOverflow==='ellipsis'&&e.scrollWidth>e.clientWidth+1&&e.innerText.trim())out.push('CUT "'+e.innerText.trim().replace(/\s+/g,' ').slice(0,60)+'" in '+(e.className||e.tagName).toString().slice(0,30))});
 return out};
(async()=>{const b=await chromium.launch();const all=[];
 for(const ed of eds){
  const S=makeServer();const c=await b.newContext({viewport:{width:320,height:640},hasTouch:true,isMobile:true,serviceWorkers:'block'});await c.route(/supabase\.co\//,S.handler);
  const p=await c.newPage();const errs=[];p.on('pageerror',e=>errs.push(String(e).slice(0,120)));
  await p.addInitScript(([s])=>{try{if(!localStorage.getItem('__seeded')){localStorage.setItem('sb-itkuknjylgqhrjysarre-auth-token',JSON.stringify(s));localStorage.setItem('__seeded','1')}}catch(e){}},[session()]);
  await p.goto(`http://localhost:${PORT}/logbook/?l=${ed}`,{waitUntil:'load'});await sleep(1500);
  await p.evaluate(()=>{DB.onboarded=true;saveDBnow()});await p.reload({waitUntil:'load'});await sleep(1500);
  const bad=[];const add=(label,r)=>r.forEach(x=>bad.push(label+': '+x));
  add('home',await p.evaluate(scan));
  for(const [label,fn] of [['history',()=>nav('history')],['progress',()=>nav('progress')],['settings',()=>nav('settings')],['timetable',()=>openPage('timetable')],['bucket',()=>openPage('bucket')]]){
   await p.evaluate(fn);await sleep(650);add(label,await p.evaluate(scan));await p.evaluate(()=>nav('home'));await sleep(250);
  }
  await p.evaluate(()=>{const t=document.querySelector('.setup-tile');if(!t||!t.offsetParent)f5Fold('setup')});await sleep(450);
  add('setup tiles',await p.evaluate(scan));
  ok(bad.length===0,ed+' at 320px: nothing cut off, no sideways scroll'+(bad.length?' -> '+[...new Set(bad)].slice(0,4).join(' | '):''));
  if(ed==='hustler'){
   const st=await p.evaluate(()=>{const t=document.querySelector('.page-tile .tile-status');return t&&getComputedStyle(t).whiteSpace});
   ok(st==='normal','tile status wraps (white-space '+st+')');
   const ft=await p.evaluate(()=>{const t=document.querySelector('.focus-task');return t&&getComputedStyle(t).whiteSpace});
   ok(ft!==null&&ft!=='nowrap','Home hour line wraps (white-space '+ft+')');
   await p.evaluate(()=>openPage('bucket'));await sleep(650);
   const gb=await p.evaluate(()=>{const t=document.querySelector('.ls-goalbtn span');return t&&getComputedStyle(t).whiteSpace});
   ok(gb==='normal','goal picker text wraps (white-space '+gb+')');
  }
  ok(errs.length===0,ed+' no page errors '+errs.slice(0,1).join('|'));
  await c.close();
 }
 await b.close();console.log(fails?'FAILED '+fails:'ALL PASS');process.exit(fails?1:0)})();
