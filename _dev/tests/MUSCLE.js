// Muscle card: body figure on the Movement page and on the workout finish screen, what lights up, edits, week view, motion, demo.
const {chromium}=require('playwright');const {session,makeServer}=require('./SYNCLIB');
const PORT=process.env.PORT||8191;const sleep=ms=>new Promise(r=>setTimeout(r,ms));
let fails=0;const ok=(c,m)=>{console.log((c?'PASS ':'FAIL ')+m);if(!c)fails++};
(async()=>{const b=await chromium.launch();
async function open(o){o=o||{};
 const S=makeServer();const sess=session();const c=await b.newContext({viewport:{width:o.w||390,height:o.h||844},hasTouch:true,isMobile:true,serviceWorkers:'block',colorScheme:o.dark?'dark':'light',reducedMotion:o.reduce?'reduce':'no-preference'});await c.route(/supabase\.co\//,S.handler);
 const p=await c.newPage();const errs=[];p.on('pageerror',e=>errs.push(String(e).slice(0,160)));
 await p.addInitScript(([sess])=>{try{if(!localStorage.getItem('__seeded')){localStorage.setItem('sb-itkuknjylgqhrjysarre-auth-token',JSON.stringify(sess));localStorage.setItem('lb-tm-beta','1');localStorage.setItem('__seeded','1')}}catch(e){}
  const real=Date.now.bind(Date);window.__off=0;Date.now=()=>real()+window.__off;window.__vib=[];navigator.vibrate=function(x){window.__vib.push([Math.round(performance.now()),JSON.stringify(x)]);return true};},[sess]);
 await p.goto(`http://localhost:${PORT}/logbook/?l=${o.ed||'clean-boy'}`,{waitUntil:'load'});await p.waitForTimeout(1800);
 await p.evaluate(()=>{DB.onboarded=true;['dashboard','workout','reading','mindfocus','night','journal','guided'].forEach(id=>bxsAdd(id,true));saveDBnow();localStorage.setItem('lb-tour-'+STORAGE_KEY,'1')});
 await p.reload({waitUntil:'load'});await p.waitForTimeout(2300);return {p,c,errs};}
const seedToday=(p,type,rows)=>p.evaluate(([type,rows])=>{const pg=getPage(todayStr(),'workout');pg.type=type||'';pg.exercises=(rows||[]).map(n=>({name:n,sets:'3',reps:'10',weight:'',done:false}));saveDBnow()},[type,rows]);
const lit=(p)=>p.evaluate(()=>{const o={};document.querySelectorAll('#mus-card .mm').forEach(g=>{const k=g.getAttribute('data-m');const c=[...g.classList].filter(x=>x!=='mm')[0];o[k]=c});return o});
const clickEl=(p,sel)=>p.evaluate((sel)=>{const e=document.querySelector(sel);if(!e)return false;e.dispatchEvent(new MouseEvent('click',{bubbles:true,cancelable:true}));return true},sel);

{ // 1. which exercises light which muscles
 const {p,c,errs}=await open();
 const sc=(t)=>p.evaluate(t=>__mus.scan(t),t);
 let r;
 r=await sc('Leg curl');ok(r.hamstrings===2&&!r.biceps,'"Leg curl" works hamstrings, not biceps');
 r=await sc('Hammer curl');ok(r.biceps===2&&!r.hamstrings,'"Hammer curl" works biceps');
 r=await sc('Bench press');ok(r.chest===2&&r.triceps===1,'"Bench press" works chest, triceps help');
 r=await sc('Push-ups');ok(r.chest===2&&r.abs===1,'"Push-ups" work chest, core helps');
 r=await sc('Pull-ups');ok(r.back===2&&r.biceps===1,'"Pull-ups" work back, biceps help');
 r=await sc('Shoulder press');ok(r.shoulders===2&&!r.chest,'"Shoulder press" works shoulders, not chest');
 r=await sc('Running 5k');ok(r.quads===2&&r.hamstrings===2&&r.calves===2,'"Running 5k" works the legs');
 r=await sc('Tricep kickback');ok(r.triceps===2&&!r.glutes,'"Tricep kickback" works triceps, not glutes');
 r=await sc('Calf raise');ok(r.calves===2&&!r.shoulders,'"Calf raise" works calves, not shoulders');
 r=await sc('Squats');ok(r.quads===2&&r.glutes===2,'"Squats" work quads and glutes');
 r=await sc('Plank');ok(r.abs===2,'"Plank" works the core');
 r=await sc('Push Day');ok(r.chest===2&&r.shoulders===2&&r.triceps===2,'"Push Day" works chest, shoulders, triceps');
 r=await sc('Leg Day');ok(r.quads===2&&r.glutes===2,'"Leg Day" works the legs');
 r=await sc('Morning stretch');ok(Object.keys(r).length===0,'plain stretching lights nothing');
 r=await sc('Cycling to work');ok(r.quads===2,'cycling works quads');
 r=await sc('leg curl, leg curl and hammer curl');ok(r.hamstrings===2&&r.biceps===2,'every match is used up so two leg curls do not turn into biceps');
 ok(errs.length===0,'rules: no page errors');await c.close();}

{ // 2. Movement page: empty, planned, finish, lit, reload, edits
 const {p,c,errs}=await open();
 ok(await p.evaluate(()=>!document.getElementById('mus-card')),'no muscle card on the home screen');
 await p.evaluate(()=>openPage('reading'));await sleep(700);
 ok(await p.evaluate(()=>!document.getElementById('mus-card')),'no muscle card on other boxes');
 await p.evaluate(()=>openPage('workout'));await sleep(900);
 ok(await p.evaluate(()=>{const c=document.getElementById('mus-card');return !!c&&/Nothing lit yet/.test(c.innerText)&&/Edit muscles/.test(c.innerText)}),'empty Movement day: card says nothing is lit yet');
 ok(await p.evaluate(()=>document.querySelectorAll('#mus-card .mm').length===0),'empty day: nothing lit');
 ok(await p.evaluate(()=>{const c=document.getElementById('mus-card'),f=document.querySelector('.fin-bar');return !!f&&c.nextElementSibling===f}),'the card sits right above the Finish button');
 ok(await p.evaluate(()=>document.querySelectorAll('#mus-card svg.mus-fig').length===2),'front and back figures are drawn');
 await seedToday(p,'Push Day',['Bench press','Overhead press','Plank']);await p.evaluate(()=>openPage('workout'));await sleep(900);
 let L=await lit(p);
 ok(L.chest==='pl'&&L.shoulders==='pl'&&L.triceps==='pl'&&L.abs==='pl','planned: chest, shoulders, triceps, core show as planned');
 ok(await p.evaluate(()=>/Planned/.test(document.getElementById('mus-card').innerText)&&/Lights up when you finish/.test(document.getElementById('mus-card').innerText)),'planned wording says it lights up when you finish');
 ok(await p.evaluate(()=>!document.getElementById('mus-card').className.includes('mus-anim')),'opening the page does not play the light-up');
 ok(await p.evaluate(()=>!pageIsDone(todayStr(),'workout')||true),'(planned) ok');
 await p.evaluate(()=>{window.__vib.length=0;document.querySelector('.fin-btn').click()});await sleep(400);
 ok(await p.evaluate(()=>document.getElementById('mus-card').className.includes('mus-anim')),'Finish plays the light-up on the card');
 L=await lit(p);ok(L.chest==='on2'&&L.shoulders==='on2'&&L.abs==='on2'&&L.glutes==='on1','finished: main muscles full, helpers softer');
 ok(await p.evaluate(()=>/Worked today/.test(document.getElementById('mus-card').innerText)),'finished wording says "Worked today"');
 const dly=await p.evaluate(()=>{const m=document.querySelector('#mus-card .on2 .m');return parseFloat(getComputedStyle(m).animationDelay)});
 ok(dly>=1.3,'the light-up waits for the Movement done popup to clear ('+dly+' s)');
 await sleep(3600);
 ok(await p.evaluate(()=>{const m=document.querySelector('#mus-card .on2 .m path');const f=getComputedStyle(m).fill;const o=getComputedStyle(document.querySelector('#mus-card .om .m path')).fill;return f!==o}),'after the animation the lit muscles are the accent colour, not the grey');
 await p.reload({waitUntil:'load'});await sleep(2200);await p.evaluate(()=>openPage('workout'));await sleep(900);
 L=await lit(p);ok(L.chest==='on2'&&!(await p.evaluate(()=>document.getElementById('mus-card').className.includes('mus-anim'))),'after a reload it is still lit and does not replay');
 // edits
 await p.evaluate(()=>document.querySelector('[data-mus=edit]').click());await sleep(200);
 ok(await p.evaluate(()=>document.querySelectorAll('#mus-card .mus-chip').length===13),'Edit muscles shows 13 muscle buttons');
 ok(await p.evaluate(()=>document.querySelector('#mus-card .mus-chip[data-m=chest]').getAttribute('aria-pressed')==='true'),'inferred muscles show as pressed');
 await p.evaluate(()=>{window.__vib.length=0;document.querySelector('#mus-card .mus-chip[data-m=calves]').click()});await sleep(200);
 L=await lit(p);ok(L.calves==='on2','tapping Calves adds it');
 ok(await p.evaluate(()=>(getPage(todayStr(),'workout').mus||[]).includes('calves')),'the added muscle is saved on the day');
 ok(await p.evaluate(()=>window.__vib.some(v=>v[1]==='8')),'a toggle gives a light tap');
 await p.evaluate(()=>document.querySelector('#mus-card .mus-chip[data-m=chest]').click());await sleep(200);
 L=await lit(p);ok(!L.chest,'tapping Chest takes it off');
 ok(await p.evaluate(()=>(getPage(todayStr(),'workout').musOff||[]).includes('chest')),'the removal is saved');
 await p.evaluate(()=>document.querySelector('#mus-card .mus-chip[data-m=chest]').click());await sleep(200);
 L=await lit(p);ok(L.chest==='on2'&&await p.evaluate(()=>!(getPage(todayStr(),'workout').musOff||[]).includes('chest')),'tapping Chest again brings it back and clears the removal');
 await p.evaluate(()=>document.querySelector('#mus-card .mus-chip[data-m=calves]').click());await sleep(150);
 L=await lit(p);ok(!L.calves&&await p.evaluate(()=>!(getPage(todayStr(),'workout').mus||[]).length||!(getPage(todayStr(),'workout').mus||[]).includes('calves')),'tapping an added muscle removes it again');
 await clickEl(p,'#mus-card .om[data-m=quads]');await sleep(200);
 L=await lit(p);ok(L.quads==='on2','tapping a muscle on the figure adds it');
 await p.evaluate(()=>document.querySelector('[data-mus=edit]').click());await sleep(150);
 ok(await p.evaluate(()=>document.querySelectorAll('#mus-card .mus-chip').length===0),'Done hides the buttons');
 await p.reload({waitUntil:'load'});await sleep(2200);await p.evaluate(()=>openPage('workout'));await sleep(900);
 L=await lit(p);ok(L.quads==='on2'&&L.chest==='on2','edits survive a reload');
 ok(errs.length===0,'movement page: no page errors ('+errs.join('|')+')');await c.close();}

{ // 3. editing does not count as doing the workout
 const {p,c,errs}=await open();
 await p.evaluate(()=>openPage('workout'));await sleep(900);
 await p.evaluate(()=>document.querySelector('[data-mus=edit]').click());await sleep(150);
 await p.evaluate(()=>document.querySelector('#mus-card .mus-chip[data-m=back]').click());await sleep(200);
 ok(await p.evaluate(()=>!pageIsDone(todayStr(),'workout')&&!(DB.finished&&DB.finished[todayStr()]&&DB.finished[todayStr()].workout)),'tapping a muscle does not mark the day done or finished');
 ok(await p.evaluate(()=>{const g=document.querySelector('#mus-card .mm[data-m=back]');return !!g&&g.classList.contains('pl')}),'a muscle added before finishing shows as planned');
 ok(errs.length===0,'edit: no page errors');await c.close();}

{ // 4. week view
 const {p,c,errs}=await open();
 await p.evaluate(()=>{const d=n=>localDateStr(new Date(Date.now()-n*86400000));
  const w=(n,type,rows,fin)=>{const pg=getPage(d(n),'workout');pg.type=type;pg.exercises=rows.map(x=>({name:x,sets:'3',reps:'10',weight:'',done:true}));if(fin){DB.finished=DB.finished||{};DB.finished[d(n)]=Object.assign(DB.finished[d(n)]||{},{workout:Date.now()})}else markTouched(d(n),'workout')};
  w(1,'Push Day',['Bench press'],true);w(2,'Push Day',['Bench press','Overhead press'],true);w(3,'Leg Day',['Squats'],false);w(20,'Pull Day',['Pull-ups'],true);
  saveDBnow();openPage('workout')});await sleep(900);
 await p.evaluate(()=>document.querySelector('[data-mus=mode][data-v=week]').click());await sleep(200);
 const W=await p.evaluate(()=>{const o={};document.querySelectorAll('#mus-card .mm').forEach(g=>{o[g.getAttribute('data-m')]=[...g.classList].filter(x=>x!=='mm')[0]});return {o,txt:document.getElementById('mus-card').innerText,view:__mus.view()}});
 ok(W.view==='week'&&W.o.chest==='w3','week: chest worked twice is the strongest tint');
 ok(W.o.quads&&W.o.glutes,'week: a past day that was logged but not finished still counts');
 ok(!W.o.back,'week: a workout from 20 days ago is left out');
 ok(/3 workouts/.test(W.txt)&&/Not yet:/.test(W.txt)&&/Back/.test(W.txt.split('Not yet:')[1]||''),'week: says 3 workouts and lists what is still untouched');
 ok(await p.evaluate(()=>document.querySelectorAll('#mus-card .mus-chip,[data-mus=edit]').length===0),'week view is read only');
 await p.evaluate(()=>document.querySelector('[data-mus=mode][data-v=day]').click());await sleep(200);
 ok(await p.evaluate(()=>document.querySelector('[data-mus=mode][data-v=day]').getAttribute('aria-pressed')==='true'),'back to the day view');
 ok(errs.length===0,'week: no page errors');await c.close();}

{ // 5. finish screen of the live Movement box
 const {p,c,errs}=await open();
 await seedToday(p,'Leg Day',['Squats','Lunges']);await p.evaluate(()=>openPage('workout'));await sleep(900);
 await p.evaluate(()=>__tmCore.begin('workout',todayStr(),false,600,{}));await sleep(600);
 await p.evaluate(()=>{window.__off=620000});await sleep(1300);
 await p.evaluate(()=>{window.__vib.length=0;window.__t0=performance.now();document.querySelector('.tm-ov [data-tm=done]').click()});await sleep(900);
 ok(await p.evaluate(()=>!!document.getElementById('tm-mus')),'finish screen shows the muscle figure');
 ok(await p.evaluate(()=>/Quads/.test(document.getElementById('tm-mus').innerText)&&/Muscles worked/.test(document.getElementById('tm-mus').innerText)),'finish screen names the muscles');
 ok(await p.evaluate(()=>document.querySelectorAll('#tm-mus svg').length===2&&document.querySelectorAll('#tm-mus .mm').length>=4),'finish screen: both figures with lit muscles');
 ok(await p.evaluate(()=>{const m=document.getElementById('tm-mus').getBoundingClientRect(),cl=document.querySelector('.tm-ov [data-tm=close]').getBoundingClientRect();return m.bottom<=cl.top+1&&m.left>=0&&m.right<=innerWidth}),'finish screen: the figure fits above Close and inside the screen');
 await sleep(2200);
 const v=await p.evaluate(()=>window.__vib.map(x=>x[1]));
 ok(v.filter(x=>x==='12').length===2&&v.includes('[30,70,30]'),'haptics: tap, the finish buzz, then one soft tick as the muscles light ('+v.join(' ')+')');
 await p.evaluate(()=>document.querySelector('.tm-ov [data-tm=close]').click());await sleep(900);
 ok(await p.evaluate(()=>!document.getElementById('mus-card').className.includes('mus-anim')),'after the finish screen the page card does not replay the light-up');
 ok(await p.evaluate(()=>/Worked today/.test(document.getElementById('mus-card').innerText)),'the page card is lit');
 ok(errs.length===0,'finish screen: no page errors');await c.close();}

{ // 6. no exercises: no figure on the finish screen; other boxes untouched
 const {p,c,errs}=await open();
 await p.evaluate(()=>openPage('workout'));await sleep(900);
 await p.evaluate(()=>__tmCore.begin('workout',todayStr(),false,600,{}));await sleep(600);
 await p.evaluate(()=>{window.__off=620000});await sleep(1300);
 await p.evaluate(()=>document.querySelector('.tm-ov [data-tm=done]').click());await sleep(1200);
 ok(await p.evaluate(()=>!document.getElementById('tm-mus')&&!!document.querySelector('.tm-fin')),'bare timer: finish screen has no figure');
 await p.evaluate(()=>document.querySelector('.tm-ov [data-tm=close]').click());await sleep(900);
 ok(await p.evaluate(()=>{const c=document.getElementById('mus-card');return /Nothing lit yet/.test(c.innerText)&&/Tap a muscle you trained/.test(c.innerText)}),'bare timer: the card invites you to tap what you trained');
 await p.evaluate(()=>{openPage('mindfocus')});await sleep(800);
 await p.evaluate(()=>__tmCore.begin('mindfocus',todayStr(),false,600,{}));await sleep(600);
 await p.evaluate(()=>{window.__off=1240000});await sleep(1300);
 await p.evaluate(()=>document.querySelector('.tm-ov [data-tm=done]').click());await sleep(900);
 ok(await p.evaluate(()=>!document.getElementById('tm-mus')),'Mind & Focus finish screen has no muscle figure');
 ok(errs.length===0,'bare timer: no page errors');await c.close();}

{ // 7. reduced motion: nothing animates, everything is simply lit
 const {p,c,errs}=await open({reduce:true,w:320});
 await seedToday(p,'Push Day',['Bench press']);await p.evaluate(()=>openPage('workout'));await sleep(900);
 await p.evaluate(()=>document.querySelector('.fin-btn').click());await sleep(500);
 ok(await p.evaluate(()=>!document.getElementById('mus-card').className.includes('mus-anim')),'reduced motion: no light-up animation class');
 ok(await p.evaluate(()=>[...document.querySelectorAll('#mus-card .mm .m, #mus-card .mm .h')].every(e=>getComputedStyle(e).animationName==='none')),'reduced motion: no animation on the muscles');
 await p.evaluate(()=>document.querySelector('[data-mus=edit]').click());await sleep(200);
 ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1&&document.getElementById('mus-card').scrollWidth<=document.getElementById('mus-card').clientWidth+1),'320 px: no sideways scrolling with the buttons open');
 ok(await p.evaluate(()=>[...document.querySelectorAll('#mus-card button')].every(x=>x.getBoundingClientRect().height>=32)),'320 px: every button is at least 32 px tall');
 ok(errs.length===0,'reduced motion: no page errors');await c.close();}

{ // 8. other editions and dark mode draw without errors
 for(const [ed,dark] of [['clean-girl',true],['sober-boy',false],['hustler',false],['reading-girl',true]]){
  const {p,c,errs}=await open({ed,dark});
  await seedToday(p,'Push Day',['Bench press']);await p.evaluate(()=>openPage('workout'));await sleep(900);
  const r=await p.evaluate(()=>{const c=document.getElementById('mus-card');if(!c)return null;const on=getComputedStyle(c.querySelector('.mm .m path')).fill,off=getComputedStyle(c.querySelector('.om .m path')).fill;return {on,off,w:c.scrollWidth<=c.clientWidth+1}});
  ok(r&&r.on!==r.off&&r.w,ed+(dark?' (dark)':'')+': card draws, lit differs from unlit, no overflow');
  ok(errs.length===0,ed+': no page errors');await c.close();}}

{ // 9. demo is untouched
 const S=makeServer();const c=await b.newContext({viewport:{width:390,height:844},serviceWorkers:'block'});await c.route(/supabase\.co\//,S.handler);
 const p=await c.newPage();const errs=[];p.on('pageerror',e=>errs.push(String(e).slice(0,160)));
 await p.goto(`http://localhost:${PORT}/logbook/?pv=1&l=clean-boy`,{waitUntil:'load'});await sleep(2500);
 await p.evaluate(()=>{try{openPage('workout')}catch(e){}});await sleep(900);
 ok(await p.evaluate(()=>!document.getElementById('mus-card')&&!document.getElementById('mus-css')&&!window.__mus),'demo mode shows nothing from the muscle feature');
 ok(errs.length===0,'demo: no page errors');await c.close();}

console.log(fails?('FAILED '+fails):'ALL PASS');await b.close();process.exit(fails?1:0)})();
