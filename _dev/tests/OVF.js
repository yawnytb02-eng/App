const {chromium,devices}=require('playwright');
(async()=>{const b=await chromium.launch();const res={};const errs=new Set();
for(const w of [320,360,375]){for(const ed of ['clean-boy','sober-girl','reading-boy']){
 const c=await b.newContext({viewport:{width:w,height:w<700?700:900},deviceScaleFactor:1,hasTouch:w<700,serviceWorkers:'block'});const p=await c.newPage();
 p.on('pageerror',x=>errs.add(w+' '+ed+' '+x.message.slice(0,80)));
 await p.goto('http://localhost:8191/logbook/?l='+ed+'&pv=1',{waitUntil:'load'});await p.waitForTimeout(1300);await p.click('button:has-text("Got it")',{timeout:400}).catch(()=>{});
 const chk=async(tag)=>{const o=await p.evaluate(()=>{const W=innerWidth;const bad=[];document.querySelectorAll('#app *,.sheet *,.modal *').forEach(e=>{const r=e.getBoundingClientRect();if(r.width>0&&r.height>0&&(r.right>W+2||r.left<-2)){const cs=getComputedStyle(e);if(cs.position!=='fixed'&&!e.closest('[style*="overflow-x"],.ttp-grid,.chips,.scroller,.hscroll'))bad.push((e.className||e.tagName)+'')}});return {sw:document.documentElement.scrollWidth,W,bad:[...new Set(bad)].slice(0,4)}});if(o.sw>o.W+1||o.bad.length){(res[w+' '+ed]=res[w+' '+ed]||[]).push(tag+': sw'+o.sw+' '+o.bad.join(','))}};
 await chk('home');
 const n=await p.evaluate(()=>document.querySelectorAll('#app button').length);
 for(let i=0;i<Math.min(n,45);i++){try{await p.evaluate(i=>{const x=document.querySelectorAll('#app button')[i];x&&x.click()},i);await p.waitForTimeout(700);await chk('btn'+i);await p.keyboard.press('Escape');await p.evaluate(()=>{const c=document.querySelector('.sheet .close,.modal .close,[aria-label=Close]');c&&c.click()})}catch(e){}}
 await c.close()}}
console.log(Object.keys(res).length?JSON.stringify(res,null,1):'no overflow found');console.log('errs',JSON.stringify([...errs]));await b.close()})();
