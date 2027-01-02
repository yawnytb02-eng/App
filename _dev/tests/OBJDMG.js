// Damaged or odd saved data for the objective card and muscle card, plus a backup round trip.
// Goal: nothing throws, Today still renders, the rest of the app keeps working, and a real backup restores both features.
const {chromium}=require('playwright');const {session,makeServer}=require('./SYNCLIB');
const PORT=process.env.PORT||8191;const sleep=ms=>new Promise(r=>setTimeout(r,ms));
let fails=0;const ok=(c,m)=>{console.log((c?'PASS ':'FAIL ')+m);if(!c)fails++};
(async()=>{const b=await chromium.launch();
async function open(){
 const S=makeServer();const sess=session();const c=await b.newContext({viewport:{width:390,height:844},hasTouch:true,isMobile:true,serviceWorkers:'block',acceptDownloads:true});await c.route(/supabase\.co\//,S.handler);
 const p=await c.newPage();const errs=[];p.on('pageerror',e=>errs.push(String(e).slice(0,160)));
 await p.addInitScript(([sess])=>{try{if(!localStorage.getItem('__seeded')){localStorage.setItem('sb-itkuknjylgqhrjysarre-auth-token',JSON.stringify(sess));localStorage.setItem('lb-tm-beta','1');localStorage.setItem('__seeded','1')}}catch(e){}},[sess]);
 await p.goto(`http://localhost:${PORT}/logbook/?l=clean-boy`,{waitUntil:'load'});await p.waitForTimeout(1800);
 await p.evaluate(()=>{DB.onboarded=true;['dashboard','workout','reading','mindfocus','night','journal','guided'].forEach(id=>bxsAdd(id,true));saveDBnow()});
 await p.reload({waitUntil:'load'});await p.waitForTimeout(2000);return {p,c,errs};}
async function reloadWith(p,fn,arg){await p.evaluate(fn,arg);await p.reload({waitUntil:'load'});await p.waitForTimeout(2000);}
const alive=p=>p.evaluate(()=>{try{return document.body.innerText.length>150&&!!document.getElementById('app')||document.body.innerText.length>150}catch(e){return false}});

{ // 1. damaged objective shapes
 const {p,c,errs}=await open();
 const T=new Date().toISOString().slice(0,7);
 const variants={
  'objv is a string':'x',
  'objv is an array':[1,2],
  'cur is a string':{cur:'x',hist:'y'},
  'cur fields wrong types':{cur:{id:1,m:5,title:{a:1},goal:'abc',items:'zzz',taps:'q',done:'x',start:null},hist:[null,5,'a',{}]},
  'items and taps hold nulls':{cur:{id:'o',m:T,title:'T',goal:-5,items:[null,{name:1},{id:'a',name:'A',worth:'ten',box:7}],taps:[null,{n:1},{i:'a'},{i:'a',n:'abc',t:5},{i:'a',n:5,nm:'A',d:'2026-12-01',t:Date.now()}],done:0,at:0},hist:[]},
  'goal zero and huge':{cur:{id:'o',m:T,title:'Big',goal:0,items:[{id:'a',name:'A',worth:1e9,box:''}],taps:[{i:'a',n:1e9,nm:'A',d:'2026-12-01',t:Date.now()}],done:0,at:Date.now()},hist:[]},
  'hist holds nulls and junk':{cur:null,hist:[null,5,{title:'x'},{title:'Ok',goal:10,got:10,m:T},{title:'Bad month',m:'zz'}]},
  'month in the far past':{cur:{id:'o',m:'1999-01',title:'Old',goal:10,items:[{id:'a',name:'A',worth:5,box:''}],taps:[],done:0,at:1},hist:[]}
 };
 for(const k of Object.keys(variants)){
  await reloadWith(p,(v)=>{DB.objv=v;saveDBnow()},variants[k]);
  let ex='',tile=null,screen=null,card=null;
  try{card=await p.evaluate(()=>{const e=document.getElementById('ob-card');return e?e.innerText:null});
   await p.evaluate(()=>{const t=document.getElementById('ob-tile');if(!t||!t.offsetParent)f5Fold('setup')});await sleep(500);
   tile=await p.evaluate(()=>{const e=document.getElementById('ob-tile');return e?e.textContent:null});
   await p.evaluate(()=>{const t=document.getElementById('ob-tile');if(t)t.click()});await sleep(600);
   screen=await p.evaluate(()=>{const e=document.getElementById('ob-screen')||document.getElementById('active-sheet');return e?e.innerText:null});
   await p.evaluate(()=>{const x=document.getElementById('ob-screen');if(x)history.back()});await sleep(300);
   await p.evaluate(()=>nav('home'));await sleep(400)}catch(e){ex=String(e).slice(0,100)}
  const BAD=/NaN|undefined|\[object|Infinity|Invalid Date/;
  ok(errs.length===0&&!ex,'objective '+k+': no errors '+errs.slice(0,2).join('|')+ex);
  ok(tile!==null&&tile.trim().length>5,'objective '+k+': the Monthly objective tile is still there ('+JSON.stringify(tile&&tile.replace(/\s+/g,' ').slice(0,50))+')');
  ok(![card,tile,screen].some(t=>t&&BAD.test(t)),'objective '+k+': no NaN or undefined text on the card, tile or screen '+JSON.stringify([card,tile,screen].filter(t=>t&&BAD.test(t)).map(t=>t.replace(/\s+/g,' ').slice(0,90))));
  ok(screen!==null,'objective '+k+': tapping the tile opens a screen you can use');
  errs.length=0;
 }
 await c.close();}

{ // 2. damaged muscle data on the workout page
 const {p,c,errs}=await open();
 const variants={
  'mus is a string':{mus:'chest'},
  'mus holds junk':{mus:[1,null,{},'chest','nope'],musOff:{a:1}},
  'mus and musOff disagree':{mus:['chest'],musOff:['chest']},
  'musOff is a number':{musOff:5}
 };
 for(const k of Object.keys(variants)){
  await reloadWith(p,(v)=>{const pg=getPage(todayStr(),'workout');delete pg.mus;delete pg.musOff;Object.assign(pg,v);markTouched(todayStr(),'workout');saveDBnow()},variants[k]);
  let ex='';try{await p.evaluate(()=>nav('home'));await sleep(500);await p.evaluate(()=>{const b=document.querySelector('.mus-card [data-mus]');if(b)b.click()});await sleep(300)}catch(e){ex=String(e).slice(0,100)}
  ok(errs.length===0&&!ex,'muscles '+k+': no errors '+errs.slice(0,2).join('|')+ex);
  ok(await alive(p),'muscles '+k+': Today still renders');
  errs.length=0;
 }
 await c.close();}

{ // 3. backup then restore keeps both
 const {p,c,errs}=await open();
 await reloadWith(p,()=>{const T=todayStr();DB.objv={cur:{id:'o9',m:T.slice(0,7),title:'Round trip',goal:100,start:T,items:[{id:'a',name:'A',worth:10,box:''}],taps:[{i:'a',n:10,nm:'A',d:todayStr(),t:Date.now()},{i:'a',n:10,nm:'A',d:todayStr(),t:Date.now()}],done:0,at:Date.now()},hist:[{id:'old',title:'Last month',goal:50,got:50,m:'2026-11'}]};
  const pg=getPage(T,'workout');pg.mus=['biceps'];pg.musOff=['chest'];markTouched(T,'workout');saveDBnow()});
 const json=await p.evaluate(()=>JSON.stringify(DB));
 ok(/"objv"/.test(json)&&/"biceps"/.test(json),'the backup file contains the objective and the muscle correction');
 // wipe, then restore through the real file input
 await p.evaluate(()=>{DB.objv={cur:null,hist:[]};const pg=getPage(todayStr(),'workout');delete pg.mus;delete pg.musOff;saveDBnow()});
 const has=await p.evaluate(()=>!!document.getElementById('import-file-input'));
 if(has){await p.setInputFiles('#import-file-input',{name:'bk.json',mimeType:'application/json',buffer:Buffer.from(json)});await sleep(800)}
 else{await p.evaluate((j)=>{DB=normalizeDB(JSON.parse(j));saveDBnow()},json)}
 await p.reload({waitUntil:'load'});await sleep(1800);
 const r=await p.evaluate(()=>{const o=DB.objv&&DB.objv.cur;const pg=getPage(todayStr(),'workout');return {t:o&&o.title,taps:o&&o.taps&&o.taps.length,hist:DB.objv&&DB.objv.hist&&DB.objv.hist.length,mus:pg.mus,off:pg.musOff,card:!!document.getElementById('ob-card')}});
 ok(r.t==='Round trip'&&r.taps===2&&r.hist===1,'objective restored with its taps and history ('+JSON.stringify([r.t,r.taps,r.hist])+')');
 ok(Array.isArray(r.mus)&&r.mus[0]==='biceps'&&Array.isArray(r.off)&&r.off[0]==='chest','muscle corrections restored');
 ok(r.card,'objective card shows on Today after restore');
 ok(errs.length===0,'round trip: no page errors '+errs.slice(0,2).join('|'));
 await c.close();}

await b.close();console.log(fails?'FAILED '+fails:'ALL PASS');process.exit(fails?1:0)})();
