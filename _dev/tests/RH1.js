const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();
for(const [w,ed] of [[320,'reading-girl'],[390,'reading-boy']]){
const c=await b.newContext({viewport:{width:w,height:760},hasTouch:true,isMobile:true,serviceWorkers:'block'});const p=await c.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message.slice(0,140)));p.on('dialog',d=>{errs.push('DIALOG '+d.message());d.dismiss()});
await p.goto('http://localhost:8191/logbook/?pv=1&l='+ed);await p.waitForTimeout(1300);
await p.evaluate(()=>{
 const ds=k=>{const d=new Date();d.setDate(d.getDate()-k);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
 const ids=[];for(let i=0;i<14;i++){const id='bk_'+i;ids.push(id);DB.library.books[id]={id,title:(i==3?'<b>Odd</b> '+'Longtitleword'.repeat(8):'Book number '+i),author:'Author '+i,status:i<12?'finished':'reading',pageTotal:200+i*37,pageCurrent:i<12?200+i*37:120,rating:[0,3,5,4][i%4],finishedAt:ds(300-i*25),dailyPages:{},bookedDates:{}}}
 DB.library.currentBookId='bk_13';
 for(let k=0;k<420;k++){ if(k%5==4) continue; const d=ds(k);const bi=Math.min(13,Math.floor((420-k)/32));const pg=Math.round(8+Math.abs(Math.sin(k))*80);
  DB.days[d]={pages:{reading:{_touched:true,pagesToday:String(pg),pageFrom:String(pg*3),baselinePage:String(pg*2),bookId:'bk_'+bi,tm:k%3==0?[{s:Date.now()-k*864e5,e:Date.now()-k*864e5+1800000,sec:1800,tg:1500,aw:0,n:0,ok:1,pts:30,pp:1,pg:[pg*2,pg*3]}]:[]}}};
  const B=DB.library.books['bk_'+bi];B.dailyPages[d]=pg;B.bookedDates[d]=true}
 DB.streak=40;saveDBnow&&saveDBnow();});
const tabs=['Today','Progress','History','Settings'];
for(const t of tabs){const t0=Date.now();
 await p.evaluate(t=>{const b=[...document.querySelectorAll('nav button,.tabbar button,#app button')].find(e=>e.innerText.trim()===t&&e.offsetParent);b&&b.click()},t);await p.waitForTimeout(700);
 const r=await p.evaluate(()=>{const W=innerWidth;const over=[...document.querySelectorAll('#app *')].filter(e=>{const r=e.getBoundingClientRect();return r.width>0&&r.right>W+1&&!e.closest('[style*="overflow-x"],.chips,.scroller,.f6-shelf,.ui-chips')}).slice(0,3).map(e=>(e.className||e.tagName).toString().slice(0,30));
   return {route:ROUTE.view,sw:document.documentElement.scrollWidth,W,over,len:document.getElementById('app').innerText.length,nan:/NaN|undefined|Infinity|\[object/.test(document.getElementById('app').innerText)}});
 console.log(w,ed,t.padEnd(9),JSON.stringify(r),(Date.now()-t0)+'ms');
}
await p.screenshot({path:'/tmp/dmt/rh_'+w+'.png'});
console.log(w,'errs',errs);await c.close()}
await b.close()})();
