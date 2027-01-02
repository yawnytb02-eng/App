const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const bad=[];
for(const ed of ['clean-boy','reading-girl','hustler']){for(const w of [320,360]){
 const c=await b.newContext({viewport:{width:w,height:700},hasTouch:true,isMobile:true,serviceWorkers:'block'});const p=await c.newPage();const errs=new Set();p.on('pageerror',e=>errs.add(e.message.slice(0,80)));
 await p.goto('http://localhost:8191/logbook/?pv=1&l='+ed);await p.waitForTimeout(1200);
 await p.evaluate(()=>{randomFillMonth(todayStr().slice(0,7),{});toggleAssistMode()});await p.waitForTimeout(500);
 const on=await p.evaluate(()=>document.documentElement.className+' '+document.body.className);
 const chk=async(t)=>{const o=await p.evaluate(()=>{const W=innerWidth;const off=[];document.querySelectorAll('#app *').forEach(e=>{const r=e.getBoundingClientRect();if(r.width>0&&r.right>W+2&&!e.closest('.pill-row,.chips,[style*="overflow-x"],.ttp-grid'))off.push((e.className||e.tagName)+'')});return {sw:document.documentElement.scrollWidth,W,off:[...new Set(off)].slice(0,3),tabs:document.querySelectorAll('.bottom-tabs').length,tabH:(document.querySelector('.bottom-tabs')||{getBoundingClientRect:()=>({height:0})}).getBoundingClientRect().height}});if(o.sw>o.W+1||o.off.length)bad.push(`${ed} ${w} ${t}: ${JSON.stringify(o)}`)};
 for(const v of ['home','tracker','history','settings']){await p.evaluate(v=>nav(v),v);await p.waitForTimeout(350);await chk(v)}
 const pages=await p.evaluate(()=>pagesList(todayStr()).map(x=>x.id));
 for(const id of pages){await p.evaluate(id=>nav('page',id),id);await p.waitForTimeout(300);await chk('page:'+id)}
 if(errs.size)bad.push(ed+' '+w+' ERR '+[...errs]);
 if(ed==='clean-boy'&&w===360){await p.evaluate(()=>nav('home'));await p.waitForTimeout(300);await p.screenshot({path:'/tmp/dmt/assist-home.png'})}
 await c.close()}}
console.log(bad.length?bad.join('\n'):'assist mode: no overflow, no errors');await b.close()})();
