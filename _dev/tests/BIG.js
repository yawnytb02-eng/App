const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();
for(const ed of ['clean-boy','reading-girl','hustler']){
const c=await b.newContext({viewport:{width:390,height:844},serviceWorkers:'block'});const p=await c.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message.slice(0,100)));
await p.goto('http://localhost:8191/logbook/?pv=1&l='+ed);await p.waitForTimeout(1200);
const info=await p.evaluate(()=>{const t0=performance.now();const now=new Date();let k=0;
 for(let i=0;i<36;i++){const d=new Date(now.getFullYear(),now.getMonth()-i,1);const mk=d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0');try{randomFillMonth(mk,{});k++}catch(e){}}
 return {months:k,days:Object.keys(DB.days).length,bytes:JSON.stringify(DB).length,fill:Math.round(performance.now()-t0)}});
console.log(ed,JSON.stringify(info));
for(const v of ['home','tracker','history','settings']){
 const t=await p.evaluate(async v=>{const t0=performance.now();nav(v);await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));return Math.round(performance.now()-t0)},v);
 const lt=await p.evaluate(()=>{const t0=performance.now();return new Promise(r=>setTimeout(()=>r(Math.round(performance.now()-t0)),0))});
 console.log('  nav',v,t+'ms','app len',await p.evaluate(()=>document.getElementById('app').innerHTML.length));}
const sv=await p.evaluate(()=>{const t0=performance.now();saveDBnow();return Math.round(performance.now()-t0)});console.log('  saveDBnow',sv+'ms');
const ex=await p.evaluate(()=>{const t0=performance.now();const s=JSON.stringify(DB,null,2);return {ms:Math.round(performance.now()-t0),len:s.length}});console.log('  export stringify',JSON.stringify(ex));
console.log('  errs',errs);await c.close();}
await b.close()})();
