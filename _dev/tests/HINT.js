const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const c=await b.newContext({viewport:{width:390,height:844},hasTouch:true,isMobile:true,serviceWorkers:'block'});const p=await c.newPage();
await c.route(/supabase\.co\/(auth|rest)\//,async r=>{const u=r.request().url();if(/rpc\/get_flags/.test(u))return r.fulfill({status:200,contentType:'application/json',body:'{}'});if(!/auth\/v1\/(token|signup)/.test(u))return r.fulfill({status:200,contentType:'application/json',body:'[]'});});
await p.goto('http://localhost:8191/logbook/?l=reading-boy',{waitUntil:'load'});await p.waitForTimeout(1500);
await p.click('#au-switch');await p.fill('#au-email','tester@example.com');await p.fill('#au-pw','Passw0rd!x');
for(const id of ['au-age','au-agree']){const e=await p.$('#'+id);if(e&&await e.isVisible()&&!(await e.isChecked()))await e.check().catch(()=>{})}
await p.click('#au-go');await p.waitForTimeout(10000);
console.log('hint at 10s:',await p.evaluate(()=>(document.getElementById('au-slowhint')||{}).textContent));await p.screenshot({path:'/tmp/dmt/hint.png'});
await p.waitForTimeout(18000);console.log('at 28s hint:',await p.evaluate(()=>!!document.getElementById('au-slowhint')),'msg',await p.evaluate(()=>(document.querySelector('.au2-err')||{}).textContent));await b.close()})();
