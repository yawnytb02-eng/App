const {chromium}=require('playwright');const {UID,session,makeServer}=require('./SYNCLIB');
const only=process.argv[2]||'';
(async()=>{const b=await chromium.launch();
const ok=(n,v,x='')=>console.log((v?'PASS':'FAIL'),n,x);
const sess=session();
const device=async(S,id,days)=>{const c=await b.newContext({viewport:{width:390,height:844},serviceWorkers:'block'});await c.route(/supabase\.co\//,S.handler);
 const p=await c.newPage();p.__errs=[];p.on('pageerror',e=>p.__errs.push(String(e).slice(0,100)));
 await p.addInitScript(([sess,id,days,UID])=>{try{if(!localStorage.getItem('__seeded')){localStorage.setItem('sb-itkuknjylgqhrjysarre-auth-token',JSON.stringify(sess));localStorage.setItem('__seeded','1');localStorage.setItem('__seed',JSON.stringify({id,days,UID}))}}catch(e){}},[sess,id,days,UID]);
 await p.goto('http://localhost:8191/logbook/?l=reading-boy',{waitUntil:'load'});await p.waitForTimeout(2200);
 await p.evaluate(()=>{const s=JSON.parse(localStorage.getItem('__seed'));if(localStorage.getItem('__booted'))return;localStorage.setItem('__booted','1');DB.onboarded=true;for(const [d,pg] of Object.entries(s.days))DB.days[d]=pg;saveDBchk();localStorage.setItem(STORAGE_KEY+'-sync',JSON.stringify({on:true,uid:s.UID,rev:0,dirty:true,device:s.id,consent:{v:3},asked:s.UID}))});
 await p.reload({waitUntil:'load'});await p.waitForTimeout(3500);return {c,p}};
const edit=(p,date,pages,t)=>p.evaluate(([d,n,t])=>{DB.days[d]=DB.days[d]||{pages:{}};DB.days[d].pages.reading={pages:n,_touchedAt:t};saveDB()},[date,pages,t]);
const sstate=p=>p.evaluate(()=>SYNC.state());
const base={'2026-12-20':{pages:{reading:{pages:11,_touchedAt:1000}}}};
// ---- A: lost response
if(!only||only==='A'){const S=makeServer();const A=await device(S,'devA0001',base);
 let lost=0;S.afterApply=(ent)=>{if(ent.m==='PATCH'&&lost<1){lost++;return 'lose'}};
 await edit(A.p,'2026-12-21',7,5000);await A.p.waitForTimeout(6500);
 let st=await sstate(A.p);console.log('A after lost reply:',JSON.stringify({err:st.err,dirty:st.dirty,rev:st.rev}),'server rev',S.row.rev);
 await A.p.evaluate(()=>SYNC.now());await A.p.waitForTimeout(2500);st=await sstate(A.p);
 const days=Object.keys(S.row.data.days).sort();const local=await A.p.evaluate(()=>Object.keys(DB.days).sort());
 ok('A lost reply: retry converges, nothing lost or doubled',st.dirty===false&&!st.err&&JSON.stringify(days)===JSON.stringify(local)&&S.row.data.days['2026-12-21'].pages.reading.pages===7&&S.row.data.days['2026-12-20'].pages.reading.pages===11,JSON.stringify({st:{dirty:st.dirty,err:st.err,rev:st.rev},days,srvRev:S.row.rev}));
 console.log('   requests:',S.log.map(x=>x.m+(x.applied?'*':'')).join(' '));console.log('   errs',JSON.stringify(A.p.__errs));await A.c.close()}
// ---- B: two devices, different pages
if(!only||only==='B'){const S=makeServer();const A=await device(S,'devA0001',base);const Bd=await device(S,'devB0002',{});
 // B pulls A's data on first cycle (has no data) -> adopt
 const bdays=await Bd.p.evaluate(()=>Object.keys(DB.days));console.log('B adopted from cloud:',JSON.stringify(bdays));
 await edit(Bd.p,'2026-12-22',30,9000);await Bd.p.waitForTimeout(6500);
 await edit(A.p,'2026-12-23',5,9500);await A.p.waitForTimeout(8000);
 const sd=Object.keys(S.row.data.days).sort();const ad=await A.p.evaluate(()=>Object.keys(DB.days).sort());
 ok('B concurrent edits on different days: both survive on server and on A',['2026-12-20','2026-12-22','2026-12-23'].every(d=>sd.includes(d))&&['2026-12-22','2026-12-23'].every(d=>ad.includes(d)),JSON.stringify({sd,ad,rev:S.row.rev}));
 await Bd.p.evaluate(()=>SYNC.now());await Bd.p.waitForTimeout(2500);const bd=await Bd.p.evaluate(()=>Object.keys(DB.days).sort());
 ok('B device B receives device A\'s edit',bd.includes('2026-12-23'),JSON.stringify(bd));
 console.log('   errs A',JSON.stringify(A.p.__errs),'B',JSON.stringify(Bd.p.__errs));await A.c.close();await Bd.c.close()}
// ---- C: same page conflict, later wins
if(!only||only==='C'){const S=makeServer();const A=await device(S,'devA0001',base);const Bd=await device(S,'devB0002',{});
 await edit(Bd.p,'2026-12-20',40,9000);await Bd.p.waitForTimeout(6500);
 await edit(A.p,'2026-12-20',25,9800);await A.p.waitForTimeout(8000);
 const v=S.row.data.days['2026-12-20'].pages.reading.pages;const lv=await A.p.evaluate(()=>DB.days['2026-12-20'].pages.reading.pages);
 ok('C same page edited on both: the later edit wins everywhere',v===25&&lv===25,JSON.stringify({server:v,A:lv}));
 console.log('   errs A',JSON.stringify(A.p.__errs),'B',JSON.stringify(Bd.p.__errs));await A.c.close();await Bd.c.close()}
// ---- E/F: 401 and 413 do not loop
if(!only||only==='E'){const S=makeServer();const A=await device(S,'devA0001',base);
 S.fail=()=>({status:401,body:{message:'JWT expired'}});const n0=S.log.length;await edit(A.p,'2026-12-21',7,5000);await A.p.waitForTimeout(15000);
 const st=await sstate(A.p);console.log('E state',JSON.stringify({err:st.err,dirty:st.dirty}),'requests in 15s:',S.log.length-n0);
 ok('E 401: plain message, no request storm',/sign-in expired/i.test(st.err)&&S.log.length-n0<=4,JSON.stringify(st.err));
 S.fail=(ent)=>ent.m==='GET'?null:({status:413,body:{}});await edit(A.p,'2026-12-22',8,6000);await A.p.waitForTimeout(6000);const st2=await sstate(A.p);
 ok('F 413: says the logbook is too big',/too big/i.test(st2.err),st2.err);
 S.fail=null;await A.p.evaluate(()=>SYNC.now());await A.p.waitForTimeout(3000);const st3=await sstate(A.p);ok('E/F recovers once the server answers again',!st3.err&&!st3.dirty,JSON.stringify(st3.err));
 await A.c.close()}
// ---- D: server never answers
if(only==='D'){const S=makeServer();const A=await device(S,'devA0001',base);
 S.fail=(ent)=>ent.m==='GET'?null:'hang';await edit(A.p,'2026-12-21',7,5000);
 const t0=Date.now();let st;let sawErrAt=0;
 while(Date.now()-t0<50000){await A.p.waitForTimeout(1000);st=await sstate(A.p);if(st.err&&!sawErrAt)sawErrAt=Math.round((Date.now()-t0)/1000)}
 console.log('D first plain message after',sawErrAt,'s; state',JSON.stringify({busy:st.busy,dirty:st.dirty,err:st.err}));
 ok('D hung server: gives up with a plain message (<= 35 s), phone data kept',sawErrAt>0&&sawErrAt<=35&&await A.p.evaluate(()=>!!DB.days['2026-12-21']));
 S.fail=null;const t1=Date.now();let done=false;while(Date.now()-t1<75000){await A.p.waitForTimeout(2000);st=await sstate(A.p);if(!st.err&&!st.dirty&&!st.busy){done=true;break}}
 ok('D recovers by itself within 75 s of the server answering',done&&S.row.data.days['2026-12-21'].pages.reading.pages===7,Math.round((Date.now()-t1)/1000)+'s '+JSON.stringify(st.err));await A.c.close()}
// ---- G: cloud copy deleted elsewhere
if(!only||only==='G'){const S=makeServer();const A=await device(S,'devA0001',base);
 S.row=null;await A.p.evaluate(()=>SYNC.now());await A.p.waitForTimeout(2500);
 const dlg=await A.p.evaluate(()=>!!document.querySelector('#au-reauth [data-sync]')&&/deleted from your account/.test(document.getElementById('au-reauth').textContent));const keep=await A.p.evaluate(()=>Object.keys(DB.days).length);
 ok('G cloud copy deleted elsewhere: asks first, phone data kept',dlg&&keep>=1,JSON.stringify({dlg,keep}));await A.c.close()}
await b.close()})();
