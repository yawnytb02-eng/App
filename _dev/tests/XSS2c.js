const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();
for(const ed of ['clean-boy','sober-girl','reading-boy','hustler']){
 const c=await b.newContext({viewport:{width:390,height:844},hasTouch:true,serviceWorkers:'block'});const p=await c.newPage();
 await p.goto('http://localhost:8191/logbook/?l='+ed+'&pv=1',{waitUntil:'load'});await p.waitForTimeout(1200);await p.click('button:has-text("Got it")',{timeout:300}).catch(()=>{});
 const res=await p.evaluate(async()=>{
  randomFillMonth(todayStr().slice(0,7),{skipLoggedDays:false});
  const skip=/^(\d{4}-\d\d(-\d\d)?|#[0-9a-f]{3,8}|[a-z]+_[a-z0-9]+|[a-z0-9]{1,14})$/i;
  (function walk(o,path){ if(o&&typeof o==='object'){for(const k of Object.keys(o)){const v=o[k];const pp=path+'.'+k;
     if(typeof v==='string'&&v.length>2&&!skip.test(v)&&!/^(id|ds|date|icon|color|colour|kind|type|from|until|lane|theme|font|accent|edition)$/i.test(k)){o[k]='"><img src=x data-p="'+pp.replace(/"/g,'')+'">'}
     else walk(v,pp)}}})(DB,'DB');
  const found=new Set();
  const views=['home','history','settings','boxes','tracker','lookback','lanelog','account','legal'];
  const scan=(tag)=>{document.querySelectorAll('img[data-p]').forEach(i=>{if(tag==='tracker'&&!found.size){let e=i;for(let k=0;k<4;k++)e=e.parentElement||e;found.add('CTX '+e.outerHTML.replace(/\s+/g,' ').slice(0,700))}found.add(tag+' '+i.getAttribute('data-p').replace(/\.\d{4}-\d\d-\d\d/g,'.<date>').replace(/\.\d+\b/g,'.#'))})};
  for(const v of views){try{nav(v);render()}catch(e){}await new Promise(r=>setTimeout(r,60));scan(v)}
  const ids=(typeof CORE_PAGES!=='undefined'?CORE_PAGES.map(x=>x.id):[]).concat(Object.keys(bxDB().boxes||{}));
  for(const id of ids){try{nav('page',id);render()}catch(e){}await new Promise(r=>setTimeout(r,40));scan('page:'+id)}
  flashSaved('Added "><img src=x data-p="toast"> & more');await new Promise(r=>setTimeout(r,50));const tt=document.querySelector('.save-toast');if(tt&&tt.querySelector('img'))found.add('TOAST UNESCAPED');if(tt)found.add('toast text: '+tt.textContent);return [...found];
 });
 console.log(ed,JSON.stringify(res,null,0));
 await c.close()}
await b.close()})();
