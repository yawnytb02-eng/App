const {chromium}=require('playwright');const path=require('path');

const {UID,session,makeServer}=require('./SYNCLIB');
const {trace}=require('./REPSIM');
const URL='http://localhost:8191/logbook/?l=clean-boy';
let fails=0;const ok=(label,cond,extra)=>{console.log((cond?'PASS ':'FAIL ')+label+(extra!==undefined?'  '+extra:''));if(!cond)fails++};
(async()=>{
 const b=await chromium.launch();
 async function open(){
  const S=makeServer();const sess=session();
  const c=await b.newContext({viewport:{width:390,height:800},hasTouch:true,isMobile:true,serviceWorkers:'block'});await c.route(/supabase\.co\//,S.handler);
  const p=await c.newPage();const errs=[];p.on('pageerror',e=>errs.push(String(e).slice(0,160)));p.on('dialog',d=>{errs.push('DIALOG '+d.message());d.dismiss()});
  await p.addInitScript(([sess])=>{try{if(!localStorage.getItem('__seeded')){localStorage.setItem('sb-itkuknjylgqhrjysarre-auth-token',JSON.stringify(sess));localStorage.setItem('lb-tm-beta','1');localStorage.setItem('__seeded','1')}}catch(e){}
    const real=Date.now.bind(Date);window.__t=null;Date.now=()=>window.__t!=null?window.__t:real();
    window.__said=[];try{window.SpeechSynthesisUtterance=function(t){this.text=t};Object.defineProperty(window,'speechSynthesis',{value:{cancel(){},speak(u){window.__said.push(u.text)}},configurable:true})}catch(e){}
  },[sess]);
  await p.goto(URL,{waitUntil:'load'});await p.waitForTimeout(2200);
  await p.evaluate(()=>{DB.onboarded=true;saveDBnow()});await p.reload({waitUntil:'load'});await p.waitForTimeout(2200);
  return {p,errs,c};
 }
 const click=async(p,sel)=>p.evaluate(sel=>{const e=document.querySelector(sel);if(!e)return false;e.click();return true},sel);
 const clickText=async(p,t,sc='button')=>{const r=await p.evaluate(([t,sc])=>{const b=[...document.querySelectorAll(sc)].filter(e=>e.offsetParent).find(e=>e.innerText.trim()===t);if(!b)return false;b.click();return true},[t,sc]);await p.waitForTimeout(250);return r};
 async function startReps(p,{moves=['Squats'],say=0,auto=0,log=0}={}){
  await p.evaluate(()=>openPage('workout'));await p.waitForTimeout(700);
  ok('"Count reps with motion" button is on the Movement page',await click(p,'.rp-open'));await p.waitForTimeout(400);
  for(const m of moves) await click(p,`[data-rep=add][data-v="${m}"]`);
  await p.evaluate(([say,auto,log])=>{__rep.opt.say=say;__rep.opt.auto=auto;__rep.opt.log=log},[say,auto,log]);
  await p.waitForTimeout(150);ok('Start tapped',await click(p,'[data-rep=start]'));await p.waitForTimeout(900);
 }
 async function play(p,tr,tail){
  return p.evaluate(([ev,tail])=>{const base=Math.floor(Date.now()/1000)*1000;let last=0; /* whole seconds: the detector's 25 Hz bins then start at the same phase every run */for(const e of ev){window.__t=base+e.t;last=e.t;window.dispatchEvent(new DeviceMotionEvent('devicemotion',{accelerationIncludingGravity:{x:e.x,y:e.y,z:e.z}}))}window.__t=base+last+(tail||0);return {cur:__rep.state().cur,engine:__rep.engine()}},[tr.ev,tail||0]);
 }
 // 1. a squat set: counts, shows the meter, pops the number, learns the pace
 {
  const {p,errs}=await open();await startReps(p,{moves:['Squats']});
  const tr=trace({ex:'squat_chest',seed:4242,reps:10});
  const r=await play(p,tr,0);
  ok('squat set (10 simulated reps) counted within 1',Math.abs(r.cur-10)<=1,'got '+r.cur);
  ok('new engine is the one counting',r.engine==='repdet',r.engine);
  ok('big number shows the count',(await p.evaluate(()=>document.getElementById('rp-big').textContent))===String(r.cur));
  ok('number popped',await p.evaluate(()=>document.getElementById('rp-big').classList.contains('rp-pop')));
  ok('movement bar moved',await p.evaluate(()=>{const t=document.getElementById('rp-sigi').style.transform;return /scaleX\(/.test(t)&&parseFloat(t.slice(7))>.05}),await p.evaluate(()=>document.getElementById('rp-sigi').style.transform));
  await p.waitForTimeout(700);
  const h1=await p.evaluate(()=>document.getElementById('rp-hint').textContent);ok('hint follows the pace',/Following your pace, about [\d.]+ s a rep/.test(h1),h1);
  await p.evaluate(()=>{window.__t+=14000});await p.waitForTimeout(900);
  const h2=await p.evaluate(()=>document.getElementById('rp-hint').textContent);ok('hint says you stopped',/Looks like you stopped\. Tap Next/.test(h2),h2);
  await p.screenshot({path:'/tmp/dmt/repui_set.png'});
  await click(p,'[data-rep=end]');await p.waitForTimeout(400);
  const st=await p.evaluate(()=>__rep.state());ok('set logged with pace',st.sets.length===1&&st.sets[0].p>1&&st.sets[0].p<9,JSON.stringify(st.sets[0]));
  const tp=await p.evaluate(()=>JSON.stringify(__rep.tempo()));ok('pace learned for squats',/"sq":\d/.test(tp),tp);
  ok('no page errors',errs.length===0,errs.join(' | '));
 }
 // 2. say the count + next set by itself
 {
  const {p,errs}=await open();await startReps(p,{moves:['Push-ups','Curls'],say:1,auto:1});
  const tr=trace({ex:'curl_hand',seed:77,reps:8});
  await p.evaluate(()=>{__rep.opt.auto=1});
  const r=await play(p,tr,0);
  ok('curl set counted within 1',Math.abs(r.cur-8)<=1,'got '+r.cur);
  const said=await p.evaluate(()=>window.__said);ok('said the numbers out loud',said.length>=6&&said[said.length-1]===String(r.cur),said.join(','));
  await p.evaluate(()=>{window.__t+=22000});await p.waitForTimeout(1300);
  const st=await p.evaluate(()=>__rep.state());ok('moved on to rest by itself',st.ph==='rest'&&st.sets.length===1,st.ph+' sets '+st.sets.length);
  ok('no page errors',errs.length===0,errs.join(' | '));
 }
 // 3. the old counter takes over if the new one ever throws
 {
  const {p,errs}=await open();await startReps(p,{moves:['Jumping jacks']});
  await p.evaluate(()=>{window.RepDet.create=function(){throw new Error('boom')}});
  const tr=trace({ex:'jj_pocket',seed:9,reps:12});
  const r=await play(p,tr,0);
  ok('backup counter used after a failure',r.engine==='backup',r.engine);
  ok('backup still counts jumping jacks',r.cur>=7&&r.cur<=15,'got '+r.cur);
  ok('hint falls back to the plain text',/Counting by motion\. Fix the number/.test(await p.evaluate(()=>document.getElementById('rp-hint').textContent)));
  ok('no page errors',errs.length===0,errs.join(' | '));
 }
 // 4. walking around with the set open adds nothing
 {
  const {p,errs}=await open();await startReps(p,{moves:['Squats']});
  const {idle}=require('./REPSIM');
  const w=idle(33,25,'walk');const r=await play(p,{ev:w.ev},0);
  ok('walking with the set open counts nothing',r.cur===0,'got '+r.cur);
  await p.waitForTimeout(700);
  ok('no page errors',errs.length===0,errs.join(' | '));
 }

 // 5. motion file (opt-in): off by default, records only when switched on, saves a file you can replay
 {
  const {p,errs}=await open();
  await p.evaluate(()=>openPage('workout'));await p.waitForTimeout(600);await click(p,'.rp-open');await p.waitForTimeout(300);
  ok('motion file is off by default',(await p.evaluate(()=>document.querySelector('[data-rep=log]').getAttribute('aria-pressed')))==='false');
  await click(p,'[data-rep=close]');await p.waitForTimeout(200);
  // first run without the switch: nothing is kept and there is no save button
  await startReps(p,{moves:['Squats']});
  const tr0=trace({ex:'squat_pocket',seed:31,reps:6});await play(p,tr0,0);
  await click(p,'[data-rep=end]');await p.waitForTimeout(300);
  ok('switch off: nothing recorded',(await p.evaluate(()=>__rep.logs().length))===0&&!(await p.evaluate(()=>!!document.querySelector('[data-rep=savelog]'))));
 }
 {
  const b2=await chromium.launch();const S=makeServer();const sess=session();
  const c=await b2.newContext({viewport:{width:390,height:800},hasTouch:true,isMobile:true,acceptDownloads:true,serviceWorkers:'block'});await c.route(/supabase\.co\//,S.handler);
  const p=await c.newPage();const errs=[];p.on('pageerror',e=>errs.push(String(e).slice(0,160)));
  await p.addInitScript(([sess])=>{try{if(!localStorage.getItem('__seeded')){localStorage.setItem('sb-itkuknjylgqhrjysarre-auth-token',JSON.stringify(sess));localStorage.setItem('lb-tm-beta','1');localStorage.setItem('__seeded','1')}}catch(e){}
    const real=Date.now.bind(Date);window.__t=null;Date.now=()=>window.__t!=null?window.__t:real();},[sess]);
  await p.goto(URL,{waitUntil:'load'});await p.waitForTimeout(2200);await p.evaluate(()=>{DB.onboarded=true;saveDBnow()});await p.reload({waitUntil:'load'});await p.waitForTimeout(2200);
  await startReps(p,{moves:['Squats','Curls'],log:1});
  const tr=trace({ex:'squat_chest',seed:4242,reps:10});const r=await play(p,tr,0);
  await click(p,'[data-rep=adj][data-v="1"]');await p.waitForTimeout(100);
  const shown=await p.evaluate(()=>__rep.state().cur);
  await click(p,'[data-rep=end]');await p.waitForTimeout(400);
  ok('switch on: a set is kept in memory',(await p.evaluate(()=>__rep.logs().length))===1);
  const [dl]=await Promise.all([p.waitForEvent('download',{timeout:8000}),click(p,'[data-rep=savelog]')]);
  const fs=require('fs');const file=JSON.parse(fs.readFileSync(await dl.path(),'utf8'));
  ok('file name looks right',/^motion-\d{8}-\d{4}\.json$/.test(dl.suggestedFilename()),dl.suggestedFilename());
  const L=file.sets[0];
  ok('file holds the set: move, readings, counts, taps, final',file.v===1&&L.move==='sq'&&L.ev.length>1500&&L.counts.length>=5&&L.taps.length===1&&L.final===shown&&typeof L.t0==='number'&&L.prior&&L.prior.typ>0,JSON.stringify({n:L.ev.length,counts:L.counts.length,taps:L.taps,final:L.final,shown,hz:L.hz}));
  ok('sample rate is written down',L.hz>=40&&L.hz<=80,L.hz);
  // replay through the shipped detector with the same clock: same count as it showed live
  const vm=require('vm'),html=fs.readFileSync(process.env.APP||'/home/claude/app/logbook/index.html','utf8');
  const a=html.indexOf('/* REPDET:BEGIN */'),e2=html.indexOf('/* REPDET:END */');const ctx={Math,Date,console};ctx.window=ctx;vm.createContext(ctx);vm.runInContext(html.slice(a,e2),ctx);
  const d=ctx.RepDet.create(L.prior);let n=0;for(const q of L.ev)n+=d.feed(q[1],q[2],q[3],L.t0+q[0]);
  const live=L.counts.reduce((s,q)=>s+q[1],0);
  ok('replaying the file gives the live count exactly',n===live&&live===r.cur,'replay '+n+' live '+live+' first '+r.cur);
  ok('no page errors',errs.length===0,errs.join(' | '));
  await b2.close();
 }

 // 6. motion access refused (iPhone asks first): says so plainly, counting with + still works
 {
  const {p,errs}=await open();
  await p.evaluate(()=>{DeviceMotionEvent.requestPermission=()=>Promise.resolve('denied')});
  await startReps(p,{moves:['Squats']});
  const h=await p.evaluate(()=>document.getElementById('rp-hint').textContent);
  ok('refused access gets its own plain hint',/Motion access was refused\. Count with \+/.test(h),h);
  await click(p,'[data-rep=adj][data-v="1"]');await p.waitForTimeout(150);
  ok('counting with + still works',(await p.evaluate(()=>__rep.state().cur))===1);
  await click(p,'[data-rep=end]');await p.waitForTimeout(300);
  ok('the set still goes in the log',(await p.evaluate(()=>__rep.state().sets.length))===1);
  ok('no page errors',errs.length===0,errs.join(' | '));
 }
 // 7. a granted iPhone permission goes on to listen
 {
  const {p,errs}=await open();
  await p.evaluate(()=>{DeviceMotionEvent.requestPermission=()=>Promise.resolve('granted')});
  await startReps(p,{moves:['Squats']});
  ok('granted access waits for the sensor',(await p.evaluate(()=>document.getElementById('rp-hint').textContent))==='Looking for the motion sensor…');
  const tr=trace({ex:'curl_hand',seed:77,reps:8});const r=await play(p,tr,0);
  ok('and then counts',Math.abs(r.cur-8)<=1,'got '+r.cur);
  ok('no page errors',errs.length===0,errs.join(' | '));
 }

 await b.close();
 console.log(fails?('FAILED '+fails):'ALL PASS');process.exit(fails?1:0);
})();
