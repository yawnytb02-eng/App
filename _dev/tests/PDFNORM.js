const {chromium}=require('playwright');const fs=require('fs');
(async()=>{const b=await chromium.launch();
const c=await b.newContext({viewport:{width:390,height:800},hasTouch:true,isMobile:true,serviceWorkers:'block'});const p=await c.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message.slice(0,140)));p.on('dialog',d=>{errs.push('DIALOG '+d.message());d.dismiss()});
await p.goto('http://localhost:8191/logbook/?pv=1&l=clean-boy');await p.waitForTimeout(1300);
await p.evaluate(()=>{window.__imgs=[];const o=HTMLCanvasElement.prototype.toDataURL;HTMLCanvasElement.prototype.toDataURL=function(t,q){const r=o.apply(this,arguments);if(t==='image/jpeg')window.__imgs.push(r);return r};
 
 const words='the quick brown fox jumps over a lazy dog and then writes a long careful note about sleep food and movement for the day '.split(' ');
 for(let k=1;k<=12;k++){const dd='2026-12-'+String(k).padStart(2,'0');const t=[];for(let i=0;i<60+k*7;i++)t.push(words[(i*7+k)%words.length]);DB.days[dd]={pages:{dashboard:{_touched:true,notes:t.join(' ')+' #tag'+k},workout:{_touched:true,notes:'Short '+k},sleep:{_touched:true,notes:t.slice(5).join('  ')+'\nSecond paragraph here.'}}};}
 saveDBnow&&saveDBnow();});
const t0=Date.now();
await p.evaluate(()=>f4Pdf('2026-12'));await p.waitForTimeout(2500);
const r=await p.evaluate(()=>({pdf:window.__f4pdf,imgs:window.__imgs.length}));console.log(JSON.stringify(r),(Date.now()-t0)+'ms');
const imgs=await p.evaluate(()=>window.__imgs);
imgs.forEach((u,i)=>fs.writeFileSync('/tmp/dmt/'+(process.argv[2]||'x')+'_'+i+'.jpg',Buffer.from(u.split(',')[1],'base64')));
console.log('errs',errs);await b.close()})();
