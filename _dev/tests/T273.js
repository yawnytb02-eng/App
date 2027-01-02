const {chromium}=require('playwright');
const UA='Mozilla/5.0 (iPhone; CPU iPhone OS 17_4 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.4 Mobile/15E148 Safari/604.1';
const URL='http://localhost:8191/';
function ctxOpts(extra){return Object.assign({viewport:{width:390,height:664},deviceScaleFactor:2,userAgent:UA,hasTouch:true,serviceWorkers:'block'},extra||{})}
async function boxes(p){return p.evaluate(()=>{const q=s=>{const e=document.querySelector(s);if(!e)return null;const r=e.getBoundingClientRect();return [Math.round(r.x),Math.round(r.y),Math.round(r.width),Math.round(r.height)]};return {top:q('header.top'),h1:q('.hero h1'),lede:q('.hero .lede'),cta:q('#hcta'),note:q('.hero .hnote'),price:q('.hero .price'),peek:q('.peek'),hero:q('.hero')}})}
(async()=>{const b=await chromium.launch();let fail=0;const ok=(c,m)=>{console.log((c?'PASS ':'FAIL ')+m);if(!c)fail++};
for(const tone of ['day','night']){
  // full
  let c=await b.newContext(ctxOpts({colorScheme:tone==='night'?'dark':'light'}));let p=await c.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
  await p.goto(URL,{waitUntil:'load'});await p.waitForTimeout(1800);
  const full=await boxes(p);const st=await p.evaluate(()=>({skel:document.getElementById('root').classList.contains('skel'),heroes:document.querySelectorAll('.hero').length,mains:document.querySelectorAll('main#top').length,headers:document.querySelectorAll('header.top').length,footers:document.querySelectorAll('footer.ft').length,pk:getComputedStyle(document.querySelector('.peek')).getPropertyValue('--pk')||document.querySelector('.peek').style.getPropertyValue('--pk'),pkd:document.getElementById('pkd').textContent,pkn:document.getElementById('pkn').textContent,tone:document.documentElement.dataset.tone,try:!!document.getElementById('try'),choose:!!document.getElementById('choose'),create:!!document.getElementById('create'),peekOp:getComputedStyle(document.querySelector('.peek')).opacity,appz:document.documentElement.classList.contains('appz'),sk:typeof window.__SK}));
  console.log(tone,JSON.stringify(st));
  ok(!st.skel,tone+' skel class removed after render');ok(st.heroes===1&&st.mains===1&&st.headers===1&&st.footers===1,tone+' one header/main/hero/footer');
  ok(st.try&&st.choose&&st.create,tone+' sections present');ok(st.pkd.length>5&&/Logbook/.test(st.pkn),tone+' peek filled');ok(st.peekOp==='1',tone+' peek visible');ok(st.tone===tone,tone+' tone applied');
  ok(errs.length===0,tone+' no page errors '+errs.join('|'));
  await p.screenshot({path:`/tmp/dmt/k-full-${tone}.png`});
  // tone toggle works on the kept header
  await p.click('.modebtn');await p.waitForTimeout(300);ok(await p.evaluate(()=>document.documentElement.dataset.tone)!==tone,tone+' mode button toggles');
  await c.close();
  // skeleton only: kill the big script
  c=await b.newContext(ctxOpts({colorScheme:tone==='night'?'dark':'light'}));p=await c.newPage();
  await p.route('**/',async r=>{const resp=await r.fetch();let t=await resp.text();const k="<script>\n(function(){\n  'use strict';\n  var SB =";ok(t.includes(k),'main script marker found');t=t.replace(k,"<script type=\"text/plain\">\n(function(){\n  'use strict';\n  var SB =");await r.fulfill({response:resp,body:t,headers:{...resp.headers(),'content-type':'text/html'}})});
  await p.goto(URL,{waitUntil:'load'});await p.waitForTimeout(600);
  const sk=await boxes(p);const sks=await p.evaluate(()=>({skel:document.getElementById('root').classList.contains('skel'),peekOp:getComputedStyle(document.querySelector('.peek')).opacity,tone:document.documentElement.dataset.tone,bg:getComputedStyle(document.body).backgroundColor}));
  console.log(tone,'skeleton only',JSON.stringify(sks));
  await p.screenshot({path:`/tmp/dmt/k-skel-${tone}.png`});
  for(const k of ['top','h1','lede','cta','note','price','hero']){const a=full[k],s2=sk[k];ok(a&&s2&&a.every((v,i)=>Math.abs(v-s2[i])<=1),`${tone} ${k} same box full ${a} skel ${s2}`)}
  await c.close();
}
// signed-in flag
{const c=await b.newContext(ctxOpts());const p=await c.newPage();await p.addInitScript(()=>{localStorage.setItem('lbs-sess',JSON.stringify({at:'x',rt:'y',exp:1,id:'u',email:'a@b.c'}))});
 await p.route('**/*supabase.co/**',r=>r.abort());
 await p.goto(URL,{waitUntil:'domcontentloaded'});ok(await p.evaluate(()=>window.__SKON===false),'signed-in: skeleton off');await p.waitForTimeout(800);ok(await p.evaluate(()=>!document.querySelector('.hero')),'signed-in: no hero drawn');await c.close()}
await b.close();console.log(fail?'FAILS '+fail:'ALL PASS')})();
