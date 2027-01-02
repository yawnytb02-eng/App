const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const c=await b.newContext({viewport:{width:320,height:700},hasTouch:true,deviceScaleFactor:2,serviceWorkers:'block'});const p=await c.newPage();
await p.goto('http://localhost:8191/logbook/?l=reading-boy&pv=1',{waitUntil:'load'});await p.waitForTimeout(1300);await p.click('button:has-text("Got it")',{timeout:400}).catch(()=>{});
for(let i=0;i<45;i++){await p.evaluate(i=>{const x=document.querySelectorAll('#app button')[i];x&&x.click()},i);await p.waitForTimeout(900);
 const o=await p.evaluate(()=>{const W=innerWidth;const bad=[...document.querySelectorAll('#app *')].filter(e=>{const r=e.getBoundingClientRect();return r.width>0&&r.right>W+2}).slice(0,3).map(e=>e.className+'|'+(e.textContent||'').trim().slice(0,20)+'|'+Math.round(e.getBoundingClientRect().right));return {sw:document.documentElement.scrollWidth,view:document.documentElement.dataset.view,bad}});
 if(o.sw>321||o.bad.length){console.log(i,JSON.stringify(o));await p.screenshot({path:'/tmp/dmt/r320.png'});break}
 await p.keyboard.press('Escape')}
await b.close()})();
