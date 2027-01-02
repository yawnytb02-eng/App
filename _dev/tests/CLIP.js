const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();
for(const [label,perm,mode] of [['denied',[],'deny'],['allowed',['clipboard-read','clipboard-write'],'ok']]){
 const c=await b.newContext({viewport:{width:390,height:844},serviceWorkers:'block',permissions:perm});const p=await c.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message.slice(0,80)));
 await p.addInitScript(()=>{const n=Object.getOwnPropertyDescriptor(Navigator.prototype,'share');try{Object.defineProperty(navigator,'share',{value:undefined,configurable:true})}catch(e){}});
 await p.goto('http://localhost:8191/logbook/?pv=1&l=clean-boy');await p.waitForTimeout(1300);
 await p.evaluate(()=>randomFillMonth(todayStr().slice(0,7),{}));
 const msg=async()=>{await p.waitForTimeout(500);return p.evaluate(()=>{const t=[...document.querySelectorAll('.toast,#toast,.flash,[class*=saved],[role=status]')].map(e=>e.innerText.trim()).filter(Boolean);return t.slice(-2).join('|')})};
 await p.evaluate(()=>{window.__fs=[];const o=window.flashSaved;window.flashSaved=function(m){window.__fs.push(m);return o.apply(this,arguments)};try{lbRecapShare()}catch(e){window.__fs.push('EXC '+e.message)}});await p.waitForTimeout(600);
 console.log(label,'recap share ->',JSON.stringify(await p.evaluate(()=>window.__fs)),'errs',errs);
 await c.close()}
await b.close()})();
