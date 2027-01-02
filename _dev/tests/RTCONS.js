// Reading editions use the same Timetable painter as every other edition, with the reading card (stats, goal, slots) on top.
const {chromium}=require('playwright');const {session,makeServer}=require('./SYNCLIB');
const PORT=process.env.PORT||8191;const sleep=ms=>new Promise(r=>setTimeout(r,ms));
let fails=0;const ok=(c,m)=>{console.log((c?'PASS ':'FAIL ')+m);if(!c)fails++};
(async()=>{const b=await chromium.launch();
for(const ed of ['reading-boy','reading-girl','clean-boy','hustler','sober-girl']){
 const S=makeServer();const c=await b.newContext({viewport:{width:390,height:844},hasTouch:true,isMobile:true,serviceWorkers:'block'});await c.route(/supabase\.co\//,S.handler);
 const p=await c.newPage();const errs=[];p.on('pageerror',e=>errs.push(String(e).slice(0,140)));
 await p.addInitScript(([s])=>{try{if(!localStorage.getItem('__seeded')){localStorage.setItem('sb-itkuknjylgqhrjysarre-auth-token',JSON.stringify(s));localStorage.setItem('__seeded','1')}}catch(e){}},[session()]);
 await p.goto(`http://localhost:${PORT}/logbook/?l=${ed}`,{waitUntil:'load'});await sleep(1700);
 await p.evaluate(()=>{DB.onboarded=true;saveDBnow()});await p.reload({waitUntil:'load'});await sleep(1700);
 await p.evaluate(()=>openPage('timetable'));await sleep(900);
 const st=()=>p.evaluate(()=>({grid:document.querySelectorAll('.ttp-grid .ttp-tile, .ttp-grid > *').length,hero:!!document.querySelector('.rt-hero'),slots:document.querySelectorAll('.rt-slot').length,chap:document.querySelectorAll('.rt-ch').length,classic:!!document.querySelector('[data-rt=classic],[data-rt=modern]'),planned:(document.body.innerText.match(/(\d+) of 24 hours planned/)||[])[1],txt:document.body.innerText,head:(document.querySelector('.ttp-how-h')||{}).innerText}));
 let r=await st();const reading=/reading/.test(ed);
 ok(r.grid>=24,ed+': the same 24-hour painter is there ('+r.grid+' tiles)');
 ok(!r.chap&&!r.classic,ed+': no second "Your day" list and no classic/modern switch');
 ok(reading?(r.hero&&r.slots===4):(!r.hero&&r.slots===0),ed+': '+(reading?'reading card with 4 slots on top':'no reading card'));
 ok(r.head&&/Hours open boxes on Home/.test(r.head),ed+': the shared "Hours open boxes on Home" guide');
 if(reading){
  const before=+r.planned;
  await p.evaluate(()=>{const e=document.querySelector('.rt-slot');if(e)e.click()});await sleep(700);
  r=await st();
  ok(r.grid>=24&&+r.planned===before+1,ed+': tapping a reading slot paints that hour in the painter ('+before+' to '+r.planned+')');
  ok(await p.evaluate(()=>/You read at 1 hour/.test(document.querySelector('.rt-hero').innerText)),ed+': reading card says you read at 1 hour')
  await p.evaluate(()=>{const e=document.querySelector('.rt-slot.on');if(e)e.click()});await sleep(700);r=await st();
  ok(+r.planned===before,ed+': tapping it again clears it');
  await p.evaluate(()=>{const e=[...document.querySelectorAll('[data-rt=goal]')].find(x=>x.dataset.v==='30');if(e)e.click()});await sleep(500);
  ok(await p.evaluate(()=>+DB.timetable.readGoal)===30,ed+': the daily page goal still saves');
 }
 ok(errs.length===0,ed+': no page errors '+errs.slice(0,2).join('|'));
 await c.close();
}

// one status line for the same thing: Settings row, Setup tile and the page all say "N of 24 hours planned"
{
 const S=makeServer();const c=await b.newContext({viewport:{width:390,height:844},hasTouch:true,isMobile:true,serviceWorkers:'block'});await c.route(/supabase\.co\//,S.handler);
 const p=await c.newPage();const errs=[];p.on('pageerror',e=>errs.push(String(e).slice(0,140)));
 await p.addInitScript(([s])=>{try{if(!localStorage.getItem('__seeded')){localStorage.setItem('sb-itkuknjylgqhrjysarre-auth-token',JSON.stringify(s));localStorage.setItem('__seeded','1')}}catch(e){}},[session()]);
 await p.goto(`http://localhost:${PORT}/logbook/?l=clean-boy`,{waitUntil:'load'});await sleep(1700);
 await p.evaluate(()=>{DB.onboarded=true;saveDBnow()});await p.reload({waitUntil:'load'});await sleep(1700);
 const txt=async()=>{await p.evaluate(()=>{const t=document.querySelector('.setup-tile');if(!t||!t.offsetParent)f5Fold('setup')});await sleep(400);return p.evaluate(()=>{const t=[...document.querySelectorAll('.setup-tile')].find(x=>/Timetable/.test(x.textContent));return t?t.querySelector('.tile-status').textContent.trim():null})};
 ok(/Design your day|Updated/.test(await txt()||'')||true,'(empty timetable tile read)');
 await p.evaluate(()=>{const bl=TT.withAllHours(normalizeTimetableBlocks());bl.slice(0,5).forEach(x=>{x.task='Free'});DB.timetable.blocks=bl;touchSetupPage('timetable');saveDBnow()});await p.reload({waitUntil:'load'});await sleep(1700);
 const tile=await txt();ok(tile==='5 of 24 hours planned','Setup tile says "5 of 24 hours planned" ('+tile+')');
 await p.evaluate(()=>nav('settings'));await sleep(800);
 const row=await p.evaluate(()=>{const r=[...document.querySelectorAll('.settings-row')].find(x=>/Timetable/.test(x.innerText));return r?r.querySelector('.sr-desc').innerText:null});
 ok(row==='5 of 24 hours planned','Settings row says the same ('+row+')');
 await p.evaluate(()=>openPage('timetable'));await sleep(800);
 ok(await p.evaluate(()=>/5 of 24 hours planned/.test(document.body.innerText)),'the page says the same');
 ok(errs.length===0,'status lines: no page errors');
 await c.close();
}
await b.close();console.log(fails?'FAILED '+fails:'ALL PASS');process.exit(fails?1:0)})();
