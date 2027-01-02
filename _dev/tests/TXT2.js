const {chromium}=require('playwright');
const MODES={longword:'W'.repeat(90),mixed:'مرحبا بالعالم 😀👨‍👩‍👧‍👦 Ṫ̷̢̛e̶s̸t̷ 日本語のテキスト',para:'The quick brown fox jumps over the lazy dog. '.repeat(70)};
const KEYS=['breakfast','lunch','dinner','title','author','takeaway','oneword','quote','freewrite','remember','intention','note','product1','brand1','cf_wore','cf_next','cf_occasion','grat1','grat2','grat3','obj1','obj2','obj3','work0','win','log'];
(async()=>{const b=await chromium.launch();const out={};
for(const ed of ['clean-boy','reading-girl','hustler']){for(const [mn,txt] of Object.entries({longword:MODES.longword})){
 const c=await b.newContext({viewport:{width:320,height:700},hasTouch:true,serviceWorkers:'block'});const p=await c.newPage();const errs=new Set();p.on('pageerror',x=>errs.add(x.message.slice(0,80)));
 await p.goto('http://localhost:8191/logbook/?pv=1&l='+ed);await p.waitForTimeout(1200);
 await p.evaluate(([txt,KEYS])=>{randomFillMonth(todayStr().slice(0,7),{});(function w(o,d){if(d>9||!o||typeof o!=='object')return;for(const k in o){if(typeof o[k]==='string'&&KEYS.includes(k))o[k]=txt;else if(typeof o[k]==='object')w(o[k],d+1)}})(DB.days,0);saveDBnow();},[txt,KEYS]);
 const chk=async(tag)=>{const o=await p.evaluate(()=>{const W=innerWidth;const bad=[];document.querySelectorAll('#app *,.sheet *').forEach(e=>{const r=e.getBoundingClientRect();if(r.width>0&&r.height>0&&(r.right>W+2||r.left<-2)){const cs=getComputedStyle(e);if(cs.position!=='fixed'&&!e.closest('[style*="overflow-x"],.ttp-grid,.chips,.scroller,.hscroll,.pill-row'))bad.push((e.className||e.tagName)+'')}});return {sw:document.documentElement.scrollWidth,W,bad:[...new Set(bad)].slice(0,4)}});if(o.sw>o.W+1&&tag==='page:reading'&&!global.__d){global.__d=1;console.log('DUMP',await p.evaluate(()=>{const W=innerWidth;return [...document.querySelectorAll('body *')].filter(e=>e.getBoundingClientRect().right>W+2).slice(0,8).map(e=>e.tagName+'.'+e.className+' L'+Math.round(e.getBoundingClientRect().left)+' w'+Math.round(e.getBoundingClientRect().width)+' in '+(e.closest('#app')?'app':'outside')).join('\n')}));}if(o.sw>o.W+1||o.bad.length)(out[ed+' '+mn]=out[ed+' '+mn]||[]).push(tag+': sw'+o.sw+' '+o.bad.join(','))};
 for(const v of ['home','history','tracker']){await p.evaluate(v=>nav(v),v);await p.waitForTimeout(400);await chk(v);}
 const pages=await p.evaluate(()=>pagesList(todayStr()).map(x=>x.id));
 for(const id of pages){await p.evaluate(id=>{selectDate(todayStr());nav('page',id)},id);await p.waitForTimeout(350);await chk('page:'+id);}
 await p.evaluate(()=>{selectDate(todayStr());nav('home')});await p.waitForTimeout(300);
 // yesterday + history rows
 await p.evaluate(()=>{const d=new Date();d.setDate(d.getDate()-1);selectDate(localDateStr(d));nav('home')});await p.waitForTimeout(300);await chk('yesterday home');
 if(errs.size)(out[ed+' '+mn]=out[ed+' '+mn]||[]).push('ERR '+[...errs].join('|'));
 await c.close();}}
console.log(Object.keys(out).length?JSON.stringify(out,null,1):'no overflow, no errors');await b.close()})();
