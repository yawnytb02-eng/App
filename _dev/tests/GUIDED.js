// Guided sessions (Breathing x3 patterns, Wind down, Meditate, Stretch) start to finish on a fast clock: pause does not count time, the session ends by itself, the circle stays in range, the day is saved, the calm rating is saved.
const {chromium}=require('playwright');const {session,makeServer}=require('./SYNCLIB');
let fails=0;const ok=(l,c,x)=>{console.log((c?'PASS ':'FAIL ')+l+(x!==undefined?'  '+x:''));if(!c)fails++};
(async()=>{const b=await chromium.launch();
async function open(ed='clean-boy'){const S=makeServer();const sess=session();const c=await b.newContext({viewport:{width:390,height:800},hasTouch:true,isMobile:true,serviceWorkers:'block'});await c.route(/supabase\.co\//,S.handler);
 const p=await c.newPage();const errs=[];p.on('pageerror',e=>errs.push(String(e).slice(0,160)));p.on('dialog',d=>{errs.push('DIALOG '+d.message());d.dismiss()});
 await p.addInitScript(([sess])=>{try{if(!localStorage.getItem('__seeded')){localStorage.setItem('sb-itkuknjylgqhrjysarre-auth-token',JSON.stringify(sess));localStorage.setItem('lb-tm-beta','1');localStorage.setItem('__seeded','1')}}catch(e){}
  const real=Date.now.bind(Date);window.__off=0;Date.now=()=>real()+window.__off;
  window.__beeps=0;const A=window.AudioContext||window.webkitAudioContext;if(A){const oc=A.prototype.createOscillator;A.prototype.createOscillator=function(){window.__beeps++;return oc.call(this)}}},[sess]);
 await p.goto('http://localhost:8191/logbook/?l='+ed,{waitUntil:'load'});await p.waitForTimeout(2000);await p.evaluate(()=>{DB.onboarded=true;saveDBnow()});await p.reload({waitUntil:'load'});await p.waitForTimeout(2000);return {p,errs}}
const clk=(p,sel)=>p.evaluate(s=>{const e=document.querySelector(s);if(!e)return false;e.click();return true},sel);
async function ff(p,sec,step=10){for(let t=0;t<sec;t+=step){await p.evaluate(s=>{window.__off+=s*1000},Math.min(step,sec-t));await p.waitForTimeout(160)}}
for(const [kind,mins,pat] of [['breath',3,'box'],['breath',3,'s478'],['breath',3,'coh'],['wind',8,''],['med',3,''],['stretch',5,'']]){
 const {p,errs}=await open();
 await p.evaluate(()=>openPage('guided'));await p.waitForTimeout(600);
 await clk(p,`[data-gd=kind][data-v=${kind}]`);await p.waitForTimeout(150);
 if(pat)await clk(p,`[data-gd=pat][data-v=${pat}]`);await clk(p,`[data-gd=min][data-v="${mins}"]`);await p.waitForTimeout(150);
 await clk(p,'[data-gd=go]');await p.waitForTimeout(900);
 const label=kind+' '+mins+' min'+(pat?' '+pat:'');
 const seen=new Set();let scaleMin=9,scaleMax=0,empty=0;
 for(let i=0;i<mins*60/12;i++){await ff(p,12,12);const r=await p.evaluate(()=>{const o=document.getElementById('gd-orb'),c=document.getElementById('gd-cue'),s=document.getElementById('gd-sub');if(!o)return null;const m=/scale\(([\d.]+)\)/.exec(o.style.transform);return {c:c&&c.textContent,s:s&&s.textContent,sc:m?+m[1]:null}});
  if(!r)break;if(r.c)seen.add(r.c);else if(kind!=='med')empty++;if(r.sc!==null){scaleMin=Math.min(scaleMin,r.sc);scaleMax=Math.max(scaleMax,r.sc)}
  if(i===Math.floor(mins*5/2)){ // pause and resume in the middle
    await clk(p,'.tm-ov [data-tm=pause]');await p.waitForTimeout(300);
    const before=await p.evaluate(()=>{const S=__tmCore.S();return S.run});
    await p.evaluate(()=>{window.__off+=120000});await p.waitForTimeout(500);   // two minutes pass while paused
    const afterPause=await p.evaluate(()=>{const S=__tmCore.S();return {state:S.state,run:S.run}});
    ok(label+': time does not count while paused',afterPause.state==='pause'&&Math.abs(afterPause.run-before)<1500,JSON.stringify(afterPause)+' vs '+before);
    await clk(p,'.tm-ov [data-tm=resume]');await p.waitForTimeout(300);}}
 await p.waitForTimeout(700);
 const st=await p.evaluate(()=>{const S=__tmCore.S();return S?{state:S.state,gd:S.gd&&S.gd.k}:null});
 ok(label+': ends by itself',st&&st.state==='done',JSON.stringify(st));
 ok(label+': orb stays in range 0.4..1.05',scaleMin>=.4&&scaleMax<=1.06,scaleMin+'..'+scaleMax);
 ok(label+': cues shown',seen.size>=(kind==='med'?0:2),[...seen].slice(0,5).join(' | '));
 const rec=await p.evaluate(()=>{const pg=getPage(todayStr(),'guided');const r=(pg.tm||[]).slice(-1)[0];return r?{ok:r.ok,sec:r.sec,gd:r.gd}:null});
 ok(label+': saved to today',rec&&rec.gd&&rec.gd.k===kind,JSON.stringify(rec));
 ok(label+': "How calm" chips after',await clk(p,'[data-gd=ca][data-v="4"]'));await p.waitForTimeout(300);
 const a=await p.evaluate(()=>{const pg=getPage(todayStr(),'guided');const r=(pg.tm||[]).slice(-1)[0];return r&&r.gd&&r.gd.a});ok(label+': calm rating saved',a===4,a);
 ok(label+': no page errors',errs.length===0,errs.join(' | '));
 await p.context().close();}
await b.close();console.log(fails?'FAILED '+fails:'ALL PASS');})();
