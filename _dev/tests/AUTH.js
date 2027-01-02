const {chromium}=require('playwright');
const mode=process.argv[2]||'hang';const waits=(process.argv[3]||'2,10,30').split(',').map(Number);
(async()=>{const b=await chromium.launch();
const c=await b.newContext({viewport:{width:390,height:844},hasTouch:true,isMobile:true,serviceWorkers:'block'});const p=await c.newPage();
let n=0;
await c.route(/supabase\.co\/(auth|rest)\//,async r=>{const u=r.request().url();
 if(/rpc\/get_flags/.test(u)){return r.fulfill({status:200,contentType:'application/json',body:'{}'})}
 if(!/auth\/v1\/(token|signup)/.test(u)){return r.fulfill({status:200,contentType:'application/json',body:'[]'})}
 n++;
 if(mode==='hang')return; // never answer
 if(mode==='abort')return r.abort('connectionfailed');
 if(mode==='500')return r.fulfill({status:500,contentType:'application/json',body:'{"msg":"boom"}'});
 if(mode==='429')return r.fulfill({status:429,contentType:'application/json',body:'{"msg":"email rate limit exceeded","error_code":"over_email_send_rate_limit"}'});
 if(mode==='badpw')return r.fulfill({status:400,contentType:'application/json',body:'{"error":"invalid_grant","error_description":"Invalid login credentials","error_code":"invalid_credentials","msg":"Invalid login credentials"}'});
 if(mode==='ok'){const b64=o=>Buffer.from(JSON.stringify(o)).toString('base64url');const exp=Math.floor(Date.now()/1000)+3600;const jwt=b64({alg:'HS256',typ:'JWT'})+'.'+b64({sub:'11111111-1111-1111-1111-111111111111',email:'tester@example.com',role:'authenticated',exp,aud:'authenticated'})+'.sig';const user={id:'11111111-1111-1111-1111-111111111111',email:'tester@example.com',aud:'authenticated',role:'authenticated',created_at:'2026-01-01T00:00:00Z',last_sign_in_at:'2026-01-01T00:00:00Z',app_metadata:{},user_metadata:{}};return r.fulfill({status:200,contentType:'application/json',body:JSON.stringify({access_token:jwt,refresh_token:'rt',expires_in:3600,expires_at:exp,token_type:'bearer',user})})}
 if(mode==='slow'){await new Promise(x=>setTimeout(x,8000));return r.fulfill({status:400,contentType:'application/json',body:'{"error_code":"invalid_credentials","msg":"Invalid login credentials"}'})}
 r.abort()});
await p.goto('http://localhost:8191/logbook/?l=reading-boy',{waitUntil:'load'});await p.waitForTimeout(1500);
await p.click('#au-switch');await p.waitForTimeout(300);
await p.fill('#au-email','tester@example.com');await p.fill('#au-pw','Passw0rd!x');
for(const id of ['au-age','au-agree']){const e=await p.$('#'+id);if(e&&await e.isVisible()&&!(await e.isChecked()))await e.check().catch(()=>{})}
const snap=async(label)=>{const s=await p.evaluate(()=>{const g=document.getElementById('au-go');const m=[...document.querySelectorAll('[role=alert],.au2-err,.au2-msg,#au-msg,#au-err,.au2-note')].map(e=>e.textContent.trim()).filter(Boolean);return {btn:g?g.textContent.trim():null,dis:g?g.disabled||g.getAttribute('aria-busy')==='true':null,msgs:m.slice(0,3),phase:CLOUD.phase}});console.log(label.padStart(6),JSON.stringify(s))};
await snap('before');
await p.click('#au-go');
let t=0;for(const w of waits){await p.waitForTimeout((w-t)*1000);t=w;await snap(w+'s')}
// can the user retry / go back?
const retry=await p.evaluate(()=>{const g=document.getElementById('au-go');return g&&!g.disabled});console.log('signed in:',await p.evaluate(()=>CLOUD.signedIn()),'gate gone:',await p.evaluate(()=>!document.getElementById('au-go')),'| button usable again:',retry,'| requests sent:',n);
await b.close()})();
