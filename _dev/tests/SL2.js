const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();
for(const [ed,w] of [['clean-boy',390],['clean-boy',320],['sober-girl',360],['reading-girl',320]]){
const c=await b.newContext({viewport:{width:w,height:760},hasTouch:true,isMobile:true,serviceWorkers:'block'});const p=await c.newPage();
await p.goto('http://localhost:8191/logbook/?pv=1&l='+ed);await p.waitForTimeout(1300);
await p.evaluate(()=>{[...document.querySelectorAll('button')].find(e=>/New box/i.test(e.innerText)).click()});await p.waitForTimeout(500);
await p.evaluate(()=>{[...document.querySelectorAll('#active-sheet button')].find(e=>/^Add$/.test(e.innerText.trim())).click()});await p.waitForTimeout(800);
const r=async(t)=>console.log(ed,w,t,JSON.stringify(await p.evaluate(()=>[...document.querySelectorAll('.tm-start')].filter(e=>e.offsetParent).map(b=>{const r=b.getBoundingClientRect();return b.innerText.trim()+' '+Math.round(r.width)+'x'+Math.round(r.height)+(b.scrollHeight>b.clientHeight+1?' CLIPPED':'')+(document.documentElement.scrollWidth>innerWidth?' PAGE-WIDE':'')}))));
await r('start');await p.screenshot({path:'/tmp/dmt/sl-'+w+'.png',clip:{x:0,y:50,width:w,height:200}});
if(ed==='clean-boy'&&w===390)await p.screenshot({path:'/tmp/dmt/sl-new.png',clip:{x:0,y:50,width:390,height:260}});
await c.close()}
await b.close()})();
