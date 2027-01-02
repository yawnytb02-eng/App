const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();
const ua='Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0.0.0 Mobile Safari/537.36';
const cfgs=[['phone',{viewport:{width:390,height:844},deviceScaleFactor:2,hasTouch:true,isMobile:true,userAgent:ua},[0,120,220,330]],
 ['small',{viewport:{width:320,height:640},deviceScaleFactor:2,hasTouch:true,isMobile:true,userAgent:ua},[0,150,300,420]],
 ['ipad',{viewport:{width:1180,height:820},deviceScaleFactor:1,hasTouch:true,isMobile:true},[0]],
 ['narrowmouse',{viewport:{width:820,height:900},deviceScaleFactor:1},[0,300,600]],
 ['desktop',{viewport:{width:1440,height:900},deviceScaleFactor:1},[0]]];
for(const [n,o,ys] of cfgs){
 const c=await b.newContext({...o,serviceWorkers:'block'});const p=await c.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message.slice(0,100)));
 await p.goto('http://localhost:8191/');await p.waitForTimeout(5500);
 for(const y of ys){
  await p.evaluate(y=>window.scrollTo(0,y),y);await p.waitForTimeout(450);
  const info=await p.evaluate(()=>{const pk=document.getElementById('peek');const r=pk.getBoundingClientRect();const pf=pk.querySelector('.pf');const cs=getComputedStyle(pf);return {top:Math.round(r.top),w:Math.round(r.width),h:Math.round(r.height),p:pk.style.getPropertyValue('--p'),live:pk.classList.contains('live'),nolive:pk.classList.contains('nolive'),op:(+cs.opacity).toFixed(2),mask:getComputedStyle(pk).webkitMaskImage.slice(0,12),sw:document.documentElement.scrollWidth,iw:innerWidth}});
  console.log(n,'y='+y,JSON.stringify(info));
  await p.screenshot({path:'/tmp/dmt/l2_'+n+'_'+y+'.png'});
 }
 console.log(n,'errs',errs);
 await c.close()}
await b.close()})();
