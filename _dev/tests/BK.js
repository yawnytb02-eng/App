const {chromium}=require('playwright');
const modes={ok:r=>r.fulfill({status:200,contentType:'application/json',body:JSON.stringify({docs:[{title:'Dune',author_name:['Frank Herbert'],number_of_pages_median:412}]})}),
 empty:r=>r.fulfill({status:200,contentType:'application/json',body:'{"docs":[]}'}),
 s500:r=>r.fulfill({status:500,body:'oops'}),html:r=>r.fulfill({status:200,contentType:'text/html',body:'<html>captive portal</html>'}),
 s429:r=>r.fulfill({status:429,body:'slow down'}),abort:r=>r.abort('connectionreset'),hang:r=>{},nojson:r=>r.fulfill({status:200,contentType:'application/json',body:'not json'})};
(async()=>{const b=await chromium.launch();
for(const [m,h] of Object.entries(modes)){
 const c=await b.newContext({viewport:{width:390,height:844},serviceWorkers:'block'});const p=await c.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message.slice(0,90)));
 await c.route(/openlibrary\.org|googleapis\.com\/books|covers\.openlibrary/,h);
 await p.goto('http://localhost:8191/logbook/?pv=1&l=reading-girl');await p.waitForTimeout(1200);
 const hasFind=await p.evaluate(()=>typeof f4Find==='function');
 await p.evaluate(()=>{const d=document.createElement('div');d.id='tt';d.innerHTML='<input id="z-title" value="Dune"><input id="z-author"><input id="z-pages"><span id="z-out"></span>';document.body.appendChild(d);f4Find('z',document.getElementById('z-out'))});
 const seen=[];for(let i=0;i<14;i++){await p.waitForTimeout(1000);const t=await p.evaluate(()=>document.getElementById('z-out').textContent);if(seen[seen.length-1]!==t)seen.push(t);if(i>2&&t!=='Looking…')break;}
 console.log(m.padEnd(7),hasFind,JSON.stringify(seen),'author',await p.evaluate(()=>document.getElementById('z-author').value),'errs',errs);
 await c.close();}
await b.close()})();
