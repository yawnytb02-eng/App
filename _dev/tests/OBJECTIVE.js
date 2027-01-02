// Monthly objective: set up, tap to fill, linked daily box, completion celebration, month end, edit, screen, reduced motion.
const {chromium}=require('playwright');const {session,makeServer}=require('./SYNCLIB');
const PORT=process.env.PORT||8191;const sleep=ms=>new Promise(r=>setTimeout(r,ms));
let fails=0;const ok=(c,m)=>{console.log((c?'PASS ':'FAIL ')+m);if(!c)fails++};
(async()=>{const b=await chromium.launch();
async function open(o){o=o||{};
 const S=makeServer();const sess=session();const c=await b.newContext({viewport:{width:o.w||390,height:844},hasTouch:true,isMobile:true,serviceWorkers:'block',reducedMotion:o.reduce?'reduce':'no-preference'});await c.route(/supabase\.co\//,S.handler);
 const p=await c.newPage();const errs=[];p.on('pageerror',e=>errs.push(String(e).slice(0,160)));
 await p.addInitScript(([sess])=>{try{if(!localStorage.getItem('__seeded')){localStorage.setItem('sb-itkuknjylgqhrjysarre-auth-token',JSON.stringify(sess));localStorage.setItem('lb-tm-beta','1');localStorage.setItem('__seeded','1')}}catch(e){}
  const real=Date.now.bind(Date);window.__off=0;Date.now=()=>real()+window.__off;window.__vib=[];navigator.vibrate=function(x){window.__vib.push(JSON.stringify(x));return true};},[sess]);
 await p.goto(`http://localhost:${PORT}/logbook/?l=clean-boy`,{waitUntil:'load'});await p.waitForTimeout(1800);
 await p.evaluate((seed)=>{DB.onboarded=true;['dashboard','workout','reading','mindfocus','night','journal','guided'].forEach(id=>bxsAdd(id,true));
  if(seed)DB.objv={cur:Object.assign({id:'o1',m:todayStr().slice(0,7),title:'Get stronger',goal:100,start:todayStr(),items:[{id:'a',name:'Finish Movement',worth:10,box:'workout'},{id:'b',name:'Extra workout',worth:15,box:''},{id:'c',name:'Stretch',worth:5,box:''}],taps:[],done:0,at:Date.now()},seed),hist:[]};
  saveDBnow()},o.seed||null);
 await p.reload({waitUntil:'load'});await p.waitForTimeout(2300);return {p,c,errs};}
const st=p=>p.evaluate(()=>{const o=__obj.cur();return o?{got:__obj.got(o),done:o.done>0,win:!!document.getElementById('ob-win'),taps:o.taps.length}:null});

{ // 1. empty state, setup, validation
 const {p,c,errs}=await open();
 ok(await p.evaluate(()=>!document.getElementById('ob-card')),'no objective: no card on Today');
 await p.evaluate(()=>f5Fold('setup'));await sleep(500);
 ok(await p.evaluate(()=>{const t=document.getElementById('ob-tile');return !!t&&/Monthly objective/.test(t.innerText)&&/Not set yet/.test(t.innerText)}),'monthly pages show the Monthly objective tile ("Not set yet")');
 await p.evaluate(()=>document.getElementById('ob-tile').click());await sleep(700);
 ok(await p.evaluate(()=>!!document.getElementById('ob-sheet')),'tile opens the set-up sheet');
 for(let i=0;i<6;i++){await p.evaluate(()=>{const x=document.querySelector('#ob-rows [data-ob=del]');if(x)x.click()});await sleep(40)}
 await p.evaluate(()=>document.querySelector('[data-ob=save]').click());await sleep(150);
 ok(await p.evaluate(()=>/name/i.test(document.getElementById('ob-err').textContent)),'empty name is refused with a plain message');
 await p.evaluate(()=>{const t=document.getElementById('ob-t');t.value='Run 50 km';t.dispatchEvent(new Event('input',{bubbles:true}))});
 await p.evaluate(()=>document.querySelector('[data-ob=save]').click());await sleep(150);
 ok(await p.evaluate(()=>/at least one/i.test(document.getElementById('ob-err').textContent)),'no things that count is refused');
 await p.evaluate(()=>document.querySelector('[data-ob=addrow]').click());await sleep(100);
 await p.evaluate(()=>{const i=document.querySelector('#ob-rows input[data-f=name]');i.value='Easy run';i.dispatchEvent(new Event('input',{bubbles:true}));document.querySelector('[data-ob=addbox][data-b=workout]').click()});await sleep(100);
 await p.evaluate(()=>{const g=document.getElementById('ob-g');g.value='50';g.dispatchEvent(new Event('input',{bubbles:true}))});
 await p.evaluate(()=>document.querySelector('[data-ob=save]').click());await sleep(1200);
 const o=await p.evaluate(()=>JSON.parse(JSON.stringify(DB.objv.cur)));
 ok(o&&o.title==='Run 50 km'&&o.goal===50&&o.items.length===2&&o.items.some(i=>i.box==='workout')&&o.items.some(i=>i.name==='Easy run'&&i.worth===5),'objective saved with its goal and both things');
 ok(await p.evaluate(()=>{const e=document.getElementById('ob-card');return !!e&&/Run 50 km/.test(e.innerText)&&/0\s*\/\s*50/.test(e.innerText)}),'card appears on Today with 0 / 50');
 ok(errs.length===0,'set-up: no page errors '+errs.join('|'));await c.close();}

{ // 2. taps, undo, bar, buzz, screen
 const {p,c,errs}=await open({seed:{}});
 for(let i=0;i<3;i++){await p.evaluate(()=>document.querySelector('#ob-card [data-ob=tap]').click());await sleep(200)}
 await sleep(1100);
 const r=await p.evaluate(()=>({bar:document.querySelector('#ob-card [data-ob-bar]').style.width,num:document.querySelector('#ob-card [data-ob-num]').textContent,aria:document.querySelector('#ob-card .ob-bar').getAttribute('aria-valuenow'),vib:window.__vib.filter(v=>v==='10').length}));
 ok(r.bar==='45%'&&r.num==='45'&&r.aria==='45','three taps of 15 fill the bar to 45 (bar '+r.bar+', number '+r.num+')');
 ok(r.vib===3,'each tap gives a light buzz');
 await p.evaluate(()=>document.querySelector('#ob-card [data-ob=undo]').click());await sleep(1000);
 ok((await st(p)).got===30,'Undo takes the last tap off');
 await p.evaluate(()=>document.querySelector('#ob-card [data-ob=open]').click());await sleep(700);
 ok(await p.evaluate(()=>!!document.getElementById('ob-screen')&&/Tap to add/.test(document.getElementById('ob-screen').innerText)&&/Counts by itself/.test(document.getElementById('ob-screen').innerText)),'screen opens with tap items and linked boxes');
 await p.evaluate(()=>document.querySelector('#ob-screen [data-ob=edit]').click());await sleep(700);
 ok(await p.evaluate(()=>{const s=document.getElementById('active-sheet');if(!s)return false;const r=s.getBoundingClientRect();const el=document.elementFromPoint(r.width/2,r.height-60);return !!el&&!!el.closest('#active-sheet')}),'edit sheet sits above the screen');
 for(let i=0;i<2;i++){await p.evaluate(()=>document.querySelector('#ob-rows [data-ob="w+"][data-r=b]').click());await sleep(60)}
 await p.evaluate(()=>document.querySelector('[data-ob=save]').click());await sleep(1100);
 const e=await p.evaluate(()=>({worth:__obj.cur().items.filter(i=>i.id==='b')[0].worth,got:__obj.got(__obj.cur()),open:!!document.getElementById('ob-screen')}));
 ok(e.worth===25&&e.got===30&&e.open,'editing a worth keeps old taps at the value they had (worth '+e.worth+', total still '+e.got+')');
 await p.keyboard.press('Escape');await sleep(300);
 ok(await p.evaluate(()=>!document.getElementById('ob-screen')),'Escape closes the screen');
 ok(errs.length===0,'taps/screen: no page errors '+errs.join('|'));await c.close();}

{ // 3. linked daily box + completion
 const {p,c,errs}=await open({seed:{goal:20,items:[{id:'a',name:'Finish Movement',worth:10,box:'workout'},{id:'c',name:'Stretch',worth:5,box:''}]}});
 await p.evaluate(()=>openPage('workout'));await sleep(800);
 ok(await p.evaluate(()=>{const e=document.getElementById('ob-pchip');return !!e&&/\+10/.test(e.innerText)}),'linked box shows "counts toward your objective +10"');
 await p.evaluate(()=>{__tmCore.begin('workout',todayStr(),false,600,{})});await sleep(800);
 await p.evaluate(()=>{window.__off+=605*1000});await sleep(900);
 await p.evaluate(()=>document.querySelector('.tm-ov [data-tm=done]').click());await sleep(3300);
 ok((await st(p)).got===10,'finishing the box adds 10 without any tap');
 await p.evaluate(()=>document.querySelector('.tm-ov [data-tm=close]').click());await sleep(900);
 ok(await p.evaluate(()=>/Objective \+10/.test(document.body.innerText)),'a small "Objective +10" message shows when you come back from the box');
 await p.evaluate(()=>nav('home'));await sleep(1500);
 ok(await p.evaluate(()=>document.querySelector('#ob-card [data-ob-bar]').style.width==='50%'&&/Today: Movement \+10/.test(document.querySelector('#ob-card').innerText)),'Today card shows 50% and "Today: Movement +10"');
 await p.evaluate(()=>{window.__vib.length=0;document.querySelector('#ob-card [data-ob=tap]').click()});await sleep(300);
 await p.evaluate(()=>document.querySelector('#ob-card [data-ob=tap]').click());
 const t0=Date.now();let seen=0;for(let i=0;i<30&&!seen;i++){await sleep(150);seen=await p.evaluate(()=>!!document.getElementById('ob-win'))}
 ok(seen,'completing the bar opens the congratulation screen');
 await sleep(2600);
 const w=await p.evaluate(()=>{const e=document.getElementById('ob-win');return e?{t:e.innerText.replace(/\n+/g,' | '),conf:document.querySelectorAll('#ob-win .ob-conf i').length,vib:window.__vib.filter(v=>v==='[30,60,30,60,140]').length}:null});
 ok(w&&/Objective complete/i.test(w.t)&&/Get stronger/.test(w.t)&&/points/.test(w.t)&&w.conf>20&&w.vib===1,'congratulation shows title, points, days, things done, confetti, and one celebration buzz');
 await p.evaluate(()=>document.querySelector('[data-ob=wclose]').click());await sleep(900);
 ok(await p.evaluate(()=>!document.getElementById('ob-win')&&document.getElementById('ob-card').classList.contains('ob-done')),'closing leaves a "complete" card');
 await p.reload({waitUntil:'load'});await sleep(3500);
 ok(await p.evaluate(()=>!document.getElementById('ob-win')),'the celebration does not replay after a reload');
 await p.evaluate(()=>document.querySelector('#ob-card [data-ob=close]').click());await sleep(600);
 ok(await p.evaluate(()=>!document.getElementById('ob-card')&&DB.objv.cur===null&&DB.objv.hist.length===1&&DB.objv.hist[0].done>0),'Close files the finished objective under Earlier');
 ok(errs.length===0,'linked/completion: no page errors '+errs.join('|'));await c.close();}

{ // 4. month ended
 const {p,c,errs}=await open({seed:{m:'2026-11',start:'2026-11-03',taps:[{i:'b',n:15,nm:'Extra workout',d:'2026-11-05',t:1}]}});
 const r=await p.evaluate(()=>{const e=document.getElementById('ob-card');return {cls:e.className,txt:e.innerText.replace(/\n+/g,' | '),chips:e.querySelectorAll('[data-ob=tap]').length}});
 ok(/ob-ended/.test(r.cls)&&/has ended/i.test(r.txt)&&r.chips===0,'last month\'s objective shows as ended, with no tap chips ('+r.txt.slice(0,80)+')');
 await p.evaluate(()=>document.querySelector('#ob-card [data-ob=new]').click());await sleep(700);
 await p.evaluate(()=>{const t=document.getElementById('ob-t');t.value='Read more';t.dispatchEvent(new Event('input',{bubbles:true}));document.querySelector('[data-ob=save]').click()});await sleep(1200);
 const h=await p.evaluate(()=>({hist:DB.objv.hist.length,cur:DB.objv.cur&&DB.objv.cur.title,m:DB.objv.cur&&DB.objv.cur.m}));
 ok(h.hist===1&&h.cur==='Read more'&&h.m===new Date().toISOString().slice(0,7).replace(/-\d+$/,m=>m)||h.hist===1&&h.cur==='Read more','starting a new one files the old one and starts fresh');
 ok(errs.length===0,'month end: no page errors '+errs.join('|'));await c.close();}

{ // 5. reduced motion, narrow screen
 const {p,c,errs}=await open({seed:{goal:15},reduce:true,w:320});
 await p.evaluate(()=>document.querySelector('#ob-card [data-ob=tap]').click());await sleep(1800);
 const w=await p.evaluate(()=>{const e=document.getElementById('ob-win');if(!e)return null;const g=q=>{const x=e.querySelector(q);return x?+getComputedStyle(x).opacity:-1};return {conf:getComputedStyle(e.querySelector('.ob-conf')).display,tile:g('.ob-wtile'),go:g('.ob-wgo'),num:e.querySelector('#ob-wnum').textContent,over:[...e.querySelectorAll('*')].filter(x=>{const r=x.getBoundingClientRect();return r.width>0&&(r.right>321||r.left<-1)&&!x.closest('.ob-conf')}).length}});
 ok(w&&w.conf==='none'&&w.tile===1&&w.go===1&&w.num==='15'&&w.over===0,'reduced motion at 320 px: everything visible at once, no confetti, nothing overflowing');
 ok(errs.length===0,'reduced motion: no page errors '+errs.join('|'));await c.close();}

{ // 6. demo is untouched
 const S=makeServer();const c=await b.newContext({viewport:{width:390,height:844},serviceWorkers:'block'});await c.route(/supabase\.co\//,S.handler);
 const p=await c.newPage();const errs=[];p.on('pageerror',e=>errs.push(String(e).slice(0,160)));
 await p.goto(`http://localhost:${PORT}/logbook/?pv=1&l=clean-boy`,{waitUntil:'load'});await sleep(2500);
 ok(await p.evaluate(()=>!document.getElementById('ob-card')&&!document.getElementById('ob-tile')&&!document.getElementById('ob-css')),'demo mode shows nothing from the objective feature');
 ok(errs.length===0,'demo: no page errors');await c.close();}
await b.close();console.log(fails?'FAILURES: '+fails:'ALL PASS');process.exit(fails?1:0)})();
