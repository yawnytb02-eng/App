const {chromium}=require('playwright');const {UID,session,makeServer}=require('./SYNCLIB');
(async()=>{const b=await chromium.launch();const S=makeServer();const sess=session();
const today=new Date().toISOString().slice(0,10);
const HOST=[{id:'abc123',label:'<img src=x onerror="window.__pwn3=1">Eve',scope:'box',owner:'o1',updated_at:new Date().toISOString(),
 payload:{name:'<b onclick=1>Eve</b>',box:'<img src=x onerror="window.__pwn4=1">Box',streak:'<img src=x onerror="window.__pwn1=1">9',days:{[today]:{f:{mood:3,note:'<img src=x onerror="window.__pwn5=1">'}},'");window.__pwn6=1;//':{f:{}}},meta:{mood:{t:'s',m:1000000000,l:'<i>Mood</i>',o:1}}}}];
const c=await b.newContext({viewport:{width:390,height:844},serviceWorkers:'block'});
await c.route(/supabase\.co\//,async r=>{const u=r.request().url();if(r.request().method()==='GET'&&/logbook_shares\?/.test(u)&&/partner=eq/.test(u))return r.fulfill({status:200,contentType:'application/json',body:JSON.stringify(HOST)});return S.handler(r)});
const p=await c.newPage();const errs=[];p.on('pageerror',e=>errs.push(String(e).slice(0,100)));
await p.addInitScript(([sess])=>{try{if(!localStorage.getItem('__seeded')){localStorage.setItem('sb-itkuknjylgqhrjysarre-auth-token',JSON.stringify(sess));localStorage.setItem('__seeded','1')}}catch(e){}},[sess]);
await p.goto('http://localhost:8191/logbook/?l=reading-boy',{waitUntil:'load'});await p.waitForTimeout(2500);
await p.evaluate(()=>{DB.onboarded=true;saveDBnow()});await p.reload({waitUntil:'load'});await p.waitForTimeout(3000);
await p.evaluate(()=>nav('settings'));await p.waitForTimeout(2500);
const flags=()=>p.evaluate(()=>['__pwn1','__pwn2','__pwn3','__pwn4','__pwn5','__pwn6'].filter(k=>window[k]));
console.log('settings row present:',await p.evaluate(()=>!!document.querySelector('#f7-body .f7-row button[onclick^="f7View"]')),'| flags after settings:',JSON.stringify(await flags()));
const t0=Date.now();
try{await p.evaluate(()=>{const bt=document.querySelector('#f7-body button[onclick^="f7View"]');bt&&bt.click()});await p.waitForTimeout(2500);}catch(e){console.log('click error',e.message.slice(0,60))}
let alive=true;try{await p.evaluate(()=>1,{timeout:4000});}catch(e){alive=false}
console.log('page responsive after open:',alive,'ms',Date.now()-t0,'| view',alive?await p.evaluate(()=>ROUTE.view):'-','| flags:',alive?JSON.stringify(await flags()):'-','| dots in scale',alive?await p.evaluate(()=>document.querySelectorAll('.scale-dot').length):'-');
console.log('view html has raw img/b tags:',alive?await p.evaluate(()=>!!document.querySelector('#app img[src=x], #app b[onclick], #app i')):'-','| text:',alive?await p.evaluate(()=>document.querySelector('.f7p-body')&&document.querySelector('.f7p-body').innerText.replace(/\n+/g,' | ').slice(0,260)):'-');console.log('errs',errs);await b.close()})();
