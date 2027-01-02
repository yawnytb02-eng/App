const {chromium,devices}=require('playwright');
(async()=>{const b=await chromium.launch();const out=[];const errs=new Set();
for(const [w,h] of [[320,640],[390,844],[768,1024]]){for(const ed of ['clean-boy','reading-girl','sober-boy','hustler']){
 const c=await b.newContext({viewport:{width:w,height:h},hasTouch:w<700,isMobile:w<700,serviceWorkers:'block'});const p=await c.newPage();
 p.on('pageerror',x=>errs.add(w+' '+ed+' '+x.message.slice(0,80)));
 await p.goto('http://localhost:8191/logbook/?l='+ed+'&pv=1',{waitUntil:'load'});await p.waitForTimeout(1200);await p.click('button:has-text("Got it")',{timeout:300}).catch(()=>{});
 for(const call of ["openPage('timetable')","openPage('reading')","openPage('lane')","f6QuestShelf()"]){
  try{await p.evaluate(c=>{eval(c)},call);await p.waitForTimeout(700)}catch(e){errs.add(ed+' '+call+' threw '+e.message.slice(0,50));continue}
  const n=await p.evaluate(()=>document.querySelectorAll('#app button, .sheet button, .modal button').length);
  const m=await p.evaluate(()=>{const W=innerWidth;return {sw:document.documentElement.scrollWidth,W,bad:[...document.querySelectorAll('#app *, .sheet *, .modal *')].filter(e=>{const r=e.getBoundingClientRect();return r.width>0&&r.height>0&&r.right>W+2&&getComputedStyle(e).position!=='fixed'&&!e.closest('[style*="overflow"],.scroller,.hscroll')}).slice(0,3).map(e=>(e.className||e.tagName)+'')}});
  if(m.sw>m.W+1||m.bad.length)out.push(w+' '+ed+' '+call+' '+JSON.stringify(m));
  // tap through up to 25 buttons
  for(let i=0;i<Math.min(n,25);i++){try{await p.evaluate(i=>{const bs=[...document.querySelectorAll('#app button, .sheet button, .modal button')].filter(b=>b.getClientRects().length);const x=bs[i];x&&x.click()},i);await p.waitForTimeout(160)}catch(e){}
   const sw=await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1);if(sw){out.push(w+' '+ed+' '+call+' overflow after tap '+i);break}}
  await p.evaluate(()=>{try{go('home')}catch(e){}});await p.keyboard.press('Escape');await p.waitForTimeout(200)}
 await c.close()}}
console.log(out.length?out.join('\n'):'secondary pages: no overflow');console.log('errs',JSON.stringify([...errs]));await b.close()})();
