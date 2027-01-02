const {chromium,devices}=require('playwright');
(async()=>{const b=await chromium.launch();
// Android: count calls per tap
let c=await b.newContext({...devices['Pixel 7'],serviceWorkers:'block'});let p=await c.newPage();const e=[];p.on('pageerror',x=>e.push(x.message));
await p.addInitScript(()=>{window.__v=[];const o=function(x){window.__v.push(x);return true};Object.defineProperty(navigator,'vibrate',{value:o,writable:true,configurable:true})});
await p.goto('http://localhost:8191/logbook/?l=clean-boy&pv=1',{waitUntil:'load'});await p.waitForTimeout(2500);
await p.click('.bottom-tabs button:has-text("Progress")');await p.waitForTimeout(300);
console.log('android calls for one nav tap:',await p.evaluate(()=>window.__v.length));
await p.click('.bottom-tabs button:has-text("Today")');await p.waitForTimeout(300);
// iOS: count switch-label clicks
c=await b.newContext({...devices['iPhone 14'],serviceWorkers:'block'});p=await c.newPage();p.on('pageerror',x=>e.push(x.message));
await p.addInitScript(()=>{try{delete Navigator.prototype.vibrate}catch(e){}window.__c=0;document.addEventListener('click',ev=>{if(ev.target&&ev.target.closest&&ev.target.closest('label[aria-hidden]'))window.__c++},true)});
await p.goto('http://localhost:8191/logbook/?l=clean-boy&pv=1',{waitUntil:'load'});await p.waitForTimeout(2500);
console.log('has vibrate on ios ctx:',await p.evaluate(()=>!!navigator.vibrate));
await p.tap('.bottom-tabs button:has-text("Progress")');await p.waitForTimeout(300);
await p.tap('.bottom-tabs button:has-text("History")');await p.waitForTimeout(300);
console.log('ios taps fired:',await p.evaluate(()=>window.__c),'errs',JSON.stringify(e));await b.close()})();
