const {chromium}=require('playwright');
function rng(s){return()=>{s=(s*1664525+1013904223)>>>0;return s/4294967296}}
(async()=>{const b=await chromium.launch();const seedBase=+process.argv[2]||1;const N=+process.argv[3]||300;const res=[];
for(const ed of ['clean-boy','sober-girl','reading-boy','hustler','clean-girl']){
 const r=rng(seedBase*7919+ed.length*31);
 const c=await b.newContext({viewport:{width:360,height:740},hasTouch:true,isMobile:true,serviceWorkers:'block',permissions:[]});const p=await c.newPage();const errs=new Map();let blank=0,left=0;
 p.on('pageerror',e=>{const m=e.message.slice(0,110);errs.set(m,(errs.get(m)||0)+1)});
 p.on('dialog',d=>d.dismiss().catch(()=>{}));
 await c.route(/^(?!http:\/\/localhost)/,rt=>rt.abort());
 await p.goto('http://localhost:8191/logbook/?pv=1&l='+ed);await p.waitForTimeout(1200);
 await p.evaluate(MODE=>{randomFillMonth(todayStr().slice(0,7),{});if(MODE==='dark'||MODE==='both'){try{setTheme('dark')}catch(e){document.documentElement.setAttribute('data-theme','dark')}}if(MODE==='assist'||MODE==='both'){try{toggleAssistMode();}catch(e){}}},process.argv[4]||'');
 const log=[];
 for(let i=0;i<N;i++){
  let act;try{act=await p.evaluate(([x,y,z])=>{
   if(!/localhost/.test(location.host)){history.back();return 'left-site'}
   const sel='#app button,#app [onclick],#app .tile,#app input,#app textarea,#app select,#active-sheet button,#active-sheet input,#active-sheet textarea,#active-sheet [onclick]';
   const els=[...document.querySelectorAll(sel)].filter(e=>{if(!e.offsetParent&&e.tagName!=='BODY')return false;const rc=e.getBoundingClientRect();return rc.width>3&&rc.height>3&&rc.bottom>0&&rc.top<innerHeight&&!e.disabled&&e.type!=='file'&&!/sign.?out|log.?out|delete (my )?account/i.test((e.innerText||'')+(e.getAttribute('onclick')||''))});
   if(!els.length)return 'none';
   const e=els[Math.floor(x*els.length)];const t=e.tagName;
   try{ if(t==='INPUT'||t==='TEXTAREA'){ if(e.type==='checkbox'||e.type==='radio'||e.type==='button'||e.type==='submit'){e.click();return 'click '+t} const pool=['','7','-3','99999','Hello world','<b>x</b>','😀','a'.repeat(300),'2026-12-01'];let v=pool[Math.floor(y*pool.length)];if(e.type==='number')v=['','7','-3','99999','1.5'][Math.floor(y*5)];if(e.type==='date')v='2026-12-01';if(e.type==='time')v='07:30';if(e.type==='range'||e.type==='color')return 'skip';e.focus();e.value=v;e.dispatchEvent(new Event('input',{bubbles:true}));e.dispatchEvent(new Event('change',{bubbles:true}));return 'type '+t} if(t==='SELECT'){e.selectedIndex=Math.floor(y*e.options.length);e.dispatchEvent(new Event('change',{bubbles:true}));return 'select'} if(z<0.04){window.scrollTo(0,Math.floor(y*document.body.scrollHeight));return 'scroll'} if(z>0.96){history.back();return 'back'} e.click();return 'click '+t+' '+(e.innerText||'').trim().slice(0,14).replace(/\n/g,' ')}catch(er){return 'err '+er.message.slice(0,40)}
  },[r(),r(),r()]);}catch(e){act='NAVIGATED';left++;try{await p.goto('http://localhost:8191/logbook/?pv=1&l='+ed);await p.waitForTimeout(800);await p.evaluate(()=>randomFillMonth(todayStr().slice(0,7),{}))}catch(x){}}
  log.push(act);
  await p.waitForTimeout(60);
  if(i%25===0){const len=await p.evaluate(()=>(document.getElementById('app')||{innerText:''}).innerText.length);if(len<5){blank++;log.push('!BLANK app at step '+i);await p.evaluate(()=>{try{nav('home')}catch(e){}})}}
 }
 const len=await p.evaluate(()=>(document.getElementById('app')||{innerText:''}).innerText.length);
 res.push(`${ed}: steps ${N}, errors ${errs.size?JSON.stringify([...errs]):'none'}, blank checks ${blank}, navigations away ${left}, final app text ${len}`);
 await c.close();}
console.log(res.join('\n'));await b.close()})();
