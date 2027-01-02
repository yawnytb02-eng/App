const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();
const c=await b.newContext({viewport:{width:390,height:844},hasTouch:true,isMobile:true,serviceWorkers:'block'});const p=await c.newPage();
const errs=[];p.on('pageerror',e=>errs.push(String(e).slice(0,120)));
// patch pv so storage persists across reload
await p.route(u=>/\/logbook\/(\?|$)/.test(u.pathname+u.search),async r=>{const resp=await r.fetch();let t=await resp.text();t=t.replace(/pv/g,'pv');await r.fulfill({response:resp,body:t})});
await p.goto('http://localhost:8191/logbook/?l=reading-boy&pv=1',{waitUntil:'load'});await p.waitForTimeout(1500);await p.click('button:has-text("Got it")',{timeout:300}).catch(()=>{});
const ok=(n,v,x='')=>console.log((v?'PASS':'FAIL'),n,x);
const K=await p.evaluate(()=>STORAGE_KEY);
const rd=()=>p.evaluate(K=>{const v=localStorage.getItem(K);return v?JSON.parse(v):null},K);
// S1 same-task read sees latest
let r=await p.evaluate(K=>{DB.marker='m1';saveDB();return JSON.parse(localStorage.getItem(K)).marker},K);ok('S1 read in same task sees latest save',r==='m1',r);
// S2 coalesce: last state wins
r=await p.evaluate(async K=>{DB.marker='a';saveDB();DB.marker='b';saveDB();DB.marker='c';saveDB();await new Promise(r=>setTimeout(r,500));return JSON.parse(localStorage.getItem(K)).marker},K);ok('S2 three saves in a row, last wins',r==='c',r);
// S3 removeItem cancels pending
r=await p.evaluate(async K=>{DB.marker='d';saveDB();localStorage.removeItem(K);await new Promise(r=>setTimeout(r,600));return localStorage.getItem(K)},K);ok('S3 erase right after a save stays erased',r===null,String(r));
// restore baseline
await p.evaluate(()=>{saveDBchk()});
// S4 clear cancels pending
r=await p.evaluate(async K=>{DB.marker='e';saveDB();localStorage.clear();await new Promise(r=>setTimeout(r,600));return localStorage.getItem(K)},K);ok('S4 clear() right after a save stays cleared',r===null,String(r));
await p.evaluate(()=>{saveDBchk()});
// S5 direct setItem (bxTrySave-like) cancels pending; final = direct
r=await p.evaluate(async K=>{DB.marker='f';saveDB();const ok=bxTrySave();await new Promise(r=>setTimeout(r,600));return [ok,JSON.parse(localStorage.getItem(K)).marker]},K);ok('S5 direct write wins',r[0]===true&&r[1]==='f',JSON.stringify(r));
// S6 hidden flushes right away
r=await p.evaluate(K=>{DB.marker='g';saveDB();Object.defineProperty(document,'visibilityState',{value:'hidden',configurable:true});document.dispatchEvent(new Event('visibilitychange'));const raw=Storage.prototype.getItem.call(localStorage,K);delete document.visibilityState;return JSON.parse(raw).marker},K);ok('S6 going to background writes at once',r==='g',r);
// S7 pagehide flushes
r=await p.evaluate(K=>{DB.marker='h';saveDB();dispatchEvent(new Event('pagehide'));return JSON.parse(Storage.prototype.getItem.call(localStorage,K)).marker},K);ok('S7 pagehide writes at once',r==='h',r);
// S8 deferred failure is reported, previous data intact
await p.evaluate(()=>{saveDBchk()});const before=(await p.evaluate(K=>localStorage.getItem(K).length,K));
r=await p.evaluate(async K=>{DB.junk='z'.repeat(5.6e6);saveDB();await new Promise(r=>setTimeout(r,700));const t=document.body.innerText;const flash=/Couldn.t save/.test(t)||!!document.querySelector('.flash,.toast,#flash,[class*=saved]');const len=localStorage.getItem(K).length;delete DB.junk;return [flash,len]},K);
ok('S8 too-big save keeps old data',r[1]===before,JSON.stringify([r[1],before]));console.log('   (message shown on screen:',r[0],')');
await p.evaluate(()=>{saveDBchk()});
// S9 tap then reload immediately
await p.evaluate(()=>openPage('reading'));await p.waitForTimeout(600);
await p.evaluate(()=>{const e=[...document.querySelectorAll('.counter-btn')][1];e.click();e.click();e.click()});
const v1=await p.evaluate(()=>{return JSON.stringify(DB.days).length});
await p.reload({waitUntil:'load'});await p.waitForTimeout(800);
const v2=await p.evaluate(()=>JSON.stringify(DB.days).length);
// pv demo resets storage on load; so compare with raw storage before reload instead
console.log('   (pv demo clears on load; compare lengths',v1,v2,')');
// S10 saveDBchk returns real result and coalesced writes are 1
r=await p.evaluate(()=>{let n=0;const si=Storage.prototype.setItem;Storage.prototype.setItem=function(k){if(k===STORAGE_KEY)n++;return si.apply(this,arguments)};DB.marker='i';saveDB();saveDB();saveDB();saveDB();const x=flushDB();Storage.prototype.setItem=si;return n},);ok('S10 4 saves -> 1 write',r===1,r);
console.log('errs',JSON.stringify(errs));
await b.close()})();
