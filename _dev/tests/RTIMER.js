const {chromium}=require('playwright');const {UID,session,makeServer}=require('./SYNCLIB');
(async()=>{const b=await chromium.launch();const S=makeServer();const sess=session();
const c=await b.newContext({viewport:{width:360,height:760},hasTouch:true,isMobile:true,serviceWorkers:'block'});await c.route(/supabase\.co\//,S.handler);
const p=await c.newPage();const errs=[];p.on('pageerror',e=>errs.push(String(e).slice(0,120)));p.on('dialog',d=>{errs.push('DIALOG '+d.message());d.dismiss()});
await p.addInitScript(([sess])=>{try{if(!localStorage.getItem('__seeded')){localStorage.setItem('sb-itkuknjylgqhrjysarre-auth-token',JSON.stringify(sess));localStorage.setItem('lb-tm-beta','1');localStorage.setItem('__seeded','1')}}catch(e){}},[sess]);
await p.goto('http://localhost:8191/logbook/?l=reading-girl',{waitUntil:'load'});await p.waitForTimeout(2500);
await p.evaluate(()=>{DB.onboarded=true;const id='bk_a';DB.library.books[id]={id,title:'Dune',author:'FH',status:'reading',pageTotal:600,pageCurrent:100};DB.library.currentBookId=id;saveDBnow()});
await p.reload({waitUntil:'load'});await p.waitForTimeout(2500);
await p.evaluate(()=>openPage('reading'));await p.waitForTimeout(600);
const txt=(n=240)=>p.evaluate(n=>(document.getElementById('app').innerText).replace(/\n+/g,' | ').slice(0,n),n);
const tap=async(t,sc='#app button')=>{const ok=await p.evaluate(([t,sc])=>{const b=[...document.querySelectorAll(sc)].filter(e=>e.offsetParent).find(e=>e.innerText.trim()===t);if(!b)return false;b.click();return true},[t,sc]);await p.waitForTimeout(250);return ok};
const run=()=>p.evaluate(()=>localStorage.getItem('lb-tm-run'));
console.log('beta on, timer visible:',await p.evaluate(()=>!![...document.querySelectorAll('#app button')].find(e=>/^Time it$/.test(e.innerText.trim()))));
await p.evaluate(()=>{[...document.querySelectorAll('#app button')].filter(e=>/^Time it$/.test(e.innerText.trim())).pop().click()});await p.waitForTimeout(400);
await tap('25');await tap('Paper book');console.log('Start:',await tap('Start'));await p.waitForTimeout(1500);
console.log('run state:',(await run()||'').slice(0,200));
console.log('display:',await p.evaluate(()=>{const e=document.getElementById('tm-ov')||document.querySelector('.tm-pw');return e?e.innerText.replace(/\n+/g,' | ').slice(0,120):'none'}));
await p.screenshot({path:'/tmp/dmt/rt3a.png'});

// simulate: app was closed for 26 minutes mid-session
await p.evaluate(()=>{const S=JSON.parse(localStorage.getItem('lb-tm-run'));const m=26*60000;S.st-=m;S.last-=m;S.seen-=m;localStorage.setItem('lb-tm-run',JSON.stringify(S))});
await p.reload({waitUntil:'load'});await p.waitForTimeout(2500);
console.log('after 26 min away:',(await run()||'').slice(0,230));
console.log('screen:',await p.evaluate(()=>{const o=[...document.querySelectorAll('#tm-ov,.tm-ov,.tm-fin,#active-sheet,.tm-pw')].map(e=>e.id+'.'+e.className+': '+e.innerText.replace(/\n+/g,' | ').slice(0,170));return o.join(' || ')}));
await p.screenshot({path:'/tmp/dmt/rt3b.png'});
console.log('buttons:',await p.evaluate(()=>[...document.querySelectorAll('button')].filter(e=>e.offsetParent).map(e=>e.innerText.trim().replace(/\n/g,' ').slice(0,22)).filter(Boolean).join(' / ')));

await p.evaluate(()=>{[...document.querySelectorAll('#tm-ov button')].find(e=>e.innerText.trim()==='Done').click()});await p.waitForTimeout(800);
console.log('after Done:',await p.evaluate(()=>{const o=document.getElementById('tm-ov');return (o?o.innerText:document.body.innerText).replace(/\n+/g,' | ').slice(0,400)}));
console.log('inputs:',await p.evaluate(()=>[...document.querySelectorAll('#tm-ov input,#tm-ov textarea,#active-sheet input')].map(i=>i.id+':'+i.type+':'+(i.placeholder||'')+'='+i.value).join(' ; ')));
console.log('btns:',await p.evaluate(()=>[...document.querySelectorAll('#tm-ov button,#active-sheet button')].filter(e=>e.offsetParent).map(e=>e.innerText.trim().replace(/\n/g,' ').slice(0,24)).join(' / ')));
await p.screenshot({path:'/tmp/dmt/rt3c.png'});

await p.waitForTimeout(1800);
console.log('From prefilled:',await p.evaluate(()=>document.getElementById('tm-rd-a').value));await p.fill('#tm-rd-b','130');
await p.evaluate(()=>{document.querySelector('[data-tm=pgsave]').click()});await p.waitForTimeout(500);
console.log('saved msg:',await p.evaluate(()=>document.getElementById('tm-rd').innerText.replace(/\n+/g,' | ')));
console.log('DATA page:',await p.evaluate(()=>{const g=DB.days[todayStr()].pages.reading;return JSON.stringify({pageFrom:g.pageFrom,pageTo:g.pageTo,pagesToday:g.pagesToday,baselinePage:g.baselinePage,tm:(g.tm||[]).map(r=>[r.sec,r.pg])})}),'| BOOK:',await p.evaluate(()=>{const b=DB.library.books.bk_a;return JSON.stringify([b.pageCurrent,b.dailyPages])}));
await p.evaluate(()=>{[...document.querySelectorAll('#tm-ov button')].find(e=>e.innerText.trim()==='Close').click()});await p.waitForTimeout(800);
console.log('PAGE after close:',await p.evaluate(()=>{const g=id=>{const e=document.getElementById(id);return e?e.value||e.textContent:'-'};return ['rp-s','rp-e','rp-n','rp-pct','rd-pct','rd-left'].map(i=>i+'='+g(i)).join('  ')}));

// second session same day: tap +10 first? no - do session two straight after
await p.evaluate(()=>openPage('reading'));await p.waitForTimeout(500);
await p.evaluate(()=>{[...document.querySelectorAll('#app button')].filter(e=>/^Time it$/.test(e.innerText.trim())).pop().click()});await p.waitForTimeout(400);
await tap('25');await tap('Paper book');await tap('Start');await p.waitForTimeout(1200);
await p.evaluate(()=>{const S=JSON.parse(localStorage.getItem('lb-tm-run'));const m=12*60000;S.st-=m;S.last-=m;S.seen-=m;localStorage.setItem('lb-tm-run',JSON.stringify(S))});
await p.reload({waitUntil:'load'});await p.waitForTimeout(2500);
await p.evaluate(()=>{[...document.querySelectorAll('#tm-ov button')].find(e=>e.innerText.trim()==='Done').click()});await p.waitForTimeout(2200);
console.log('2nd From prefilled (130):',await p.evaluate(()=>document.getElementById('tm-rd-a').value));
await p.fill('#tm-rd-b','150');await p.evaluate(()=>{document.querySelector('[data-tm=pgsave]').click()});await p.waitForTimeout(500);
console.log('2nd DATA:',await p.evaluate(()=>{const g=DB.days[todayStr()].pages.reading;const b=DB.library.books.bk_a;return JSON.stringify({pageFrom:g.pageFrom,pagesToday:g.pagesToday,baselinePage:g.baselinePage,tm:g.tm.length,book:b.pageCurrent,dp:b.dailyPages})}));
await p.evaluate(()=>{[...document.querySelectorAll('#tm-ov button')].find(e=>e.innerText.trim()==='Close').click()});await p.waitForTimeout(800);
console.log('2nd PAGE:',await p.evaluate(()=>{const g=id=>{const e=document.getElementById(id);return e?e.value||e.textContent:'-'};return ['rp-s','rp-e','rp-n','rd-pct','rd-left','rd-streak'].map(i=>i+'='+g(i)).join('  ')}));
// typing a stopped page by hand afterwards still works
await p.fill('#rp-e','160');await p.waitForTimeout(400);
console.log('typed 160:',await p.evaluate(()=>{const g=DB.days[todayStr()].pages.reading;return JSON.stringify([g.pageFrom,g.pagesToday,g.baselinePage,DB.library.books.bk_a.pageCurrent])+' tiles '+document.getElementById('rd-pct').textContent+'/'+document.getElementById('rd-left').textContent}));
console.log('errs',errs);await b.close()})();
