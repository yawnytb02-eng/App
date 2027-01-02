// Finish animation of the live boxes (Movement, Reading, Mind & Focus, Guided):
// no confetti before launch, no ghost ring/rays, buzz when the check lands, goal-time pulse, reduced motion.
const {chromium}=require('playwright');const {session,makeServer}=require('./SYNCLIB');
let fails=0;const ok=(c,m)=>{console.log((c?'PASS ':'FAIL ')+m);if(!c)fails++};
(async()=>{const b=await chromium.launch();
async function open(box,ed,reduce){
 const S=makeServer();const sess=session();const c=await b.newContext({viewport:{width:390,height:800},hasTouch:true,isMobile:true,serviceWorkers:'block',reducedMotion:reduce?'reduce':'no-preference'});await c.route(/supabase\.co\//,S.handler);
 const p=await c.newPage();const errs=[];p.on('pageerror',e=>errs.push(String(e).slice(0,160)));
 await p.addInitScript(([sess])=>{try{if(!localStorage.getItem('__seeded')){localStorage.setItem('sb-itkuknjylgqhrjysarre-auth-token',JSON.stringify(sess));localStorage.setItem('lb-tm-beta','1');localStorage.setItem('__seeded','1')}}catch(e){}
  const real=Date.now.bind(Date);window.__off=0;Date.now=()=>real()+window.__off;window.__vib=[];navigator.vibrate=function(x){window.__vib.push([Math.round(performance.now()),JSON.stringify(x)]);return true};},[sess]);
 await p.goto('http://localhost:8191/logbook/?l='+ed,{waitUntil:'load'});await p.waitForTimeout(2000);
 await p.evaluate(()=>{DB.onboarded=true;['dashboard','workout','reading','mindfocus','night','journal','guided'].forEach(id=>bxsAdd(id,true));saveDBnow()});await p.reload({waitUntil:'load'});await p.waitForTimeout(2200);
 await p.evaluate(b=>openPage(b),box);await p.waitForTimeout(600);
 await p.evaluate(([box])=>{__tmCore.begin(box,todayStr(),false,600,{})},[box]);await p.waitForTimeout(700);
 return {p,c,errs};}
for(const [box,ed] of [['workout','clean-boy'],['reading','reading-boy'],['mindfocus','clean-boy']]){
 const {p,c,errs}=await open(box,ed,false);
 await p.evaluate(()=>{window.__off+=595*1000});await p.waitForTimeout(800);
 await p.evaluate(()=>{window.__vib.length=0;window.__off+=8*1000});await p.waitForTimeout(900);
 ok(await p.evaluate(()=>document.getElementById('tm-ov').classList.contains('tm-hit')),box+': goal-time pulse class is set');
 ok(await p.evaluate(()=>window.__vib.some(v=>v[1]==='[120,80,120]')),box+': goal-time buzz fired');
 await p.waitForTimeout(1800);
 ok(!(await p.evaluate(()=>document.getElementById('tm-ov').classList.contains('tm-hit'))),box+': pulse class clears itself');
 const r=await p.evaluate(()=>new Promise(res=>{const e=document.querySelector('.tm-ov [data-tm=done]');window.__vib.length=0;e.click();const t0=performance.now();let tFin=0,earlyConf=0,earlyRays=0,earlyShock=0,minRing=9,buzzAt=0;
 (function f(){const t=performance.now()-t0;const fin=document.querySelector('.tm-fin');
  if(fin){if(!tFin)tFin=t;const since=t-tFin;
   if(since<700){earlyConf=Math.max(earlyConf,[...document.querySelectorAll('.tm-conf i')].filter(i=>+getComputedStyle(i).opacity>.05).length);
    const rw=document.querySelector('.tm-ringw');if(rw){earlyRays=Math.max(earlyRays,+getComputedStyle(rw,'::before').opacity);earlyShock=Math.max(earlyShock,+getComputedStyle(rw,'::after').opacity);const sc=new DOMMatrix(getComputedStyle(rw).transform).a;minRing=Math.min(minRing,sc)}}}
  if(t<3000)requestAnimationFrame(f);else res({tFin,earlyConf,earlyRays,earlyShock,minRing,vib:window.__vib.slice(),t0})})()}));
 ok(r.tFin>0,box+': finish screen appears');
 ok(r.earlyConf===0,box+': no confetti showing before launch (saw '+r.earlyConf+')');
 ok(r.earlyRays<.05&&r.earlyShock<.05,box+': no ghost rays or shock ring before the check lands');
 ok(r.minRing>.95,box+': ring is full size while it draws (min scale '+r.minRing.toFixed(2)+')');
 const fb=r.vib.find(v=>v[1]==='[30,70,30]');
 ok(!!fb,box+': celebration buzz fired');
 if(fb){const afterFin=fb[0]-(r.t0+r.tFin)-0;ok(afterFin>=700&&afterFin<=1200,box+': buzz lands with the check, '+Math.round(afterFin)+' ms after the finish screen shows')}
 ok(errs.length===0,box+': no page errors '+errs.join('|'));
 await c.close();}
{const {p,c,errs}=await open('workout','clean-boy',true);
 await p.evaluate(()=>{window.__off+=605*1000});await p.waitForTimeout(800);
 await p.evaluate(()=>{document.querySelector('.tm-ov [data-tm=done]').click()});await p.waitForTimeout(300);
 const o=await p.evaluate(()=>{const g=q=>{const e=document.querySelector(q);return e?+getComputedStyle(e).opacity:-1};return {fin:!!document.querySelector('.tm-fin'),ft:g('.tm-ft'),tile:g('.tm-tile'),close:g('.tm-ov [data-tm=close]'),txt:document.querySelector('.tm-fbig')?document.querySelector('.tm-fbig').textContent:''}});
 ok(o.fin&&o.ft===1&&o.tile===1&&o.close===1,'reduced motion: everything visible straight away');ok(/10 min/.test(o.txt),'reduced motion: final number shown ('+o.txt+')');
 ok(errs.length===0,'reduced motion: no page errors');await c.close();}
await b.close();console.log(fails?'FAILURES: '+fails:'ALL PASS');process.exit(fails?1:0)})();
