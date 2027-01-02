const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();
const run=async(w,label,N)=>{
const c=await b.newContext({viewport:{width:w,height:800},hasTouch:true,isMobile:true,serviceWorkers:'block'});const p=await c.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message.slice(0,120)));p.on('dialog',d=>{errs.push('DIALOG '+d.message());d.dismiss()});
await p.goto('http://localhost:8191/logbook/?pv=1&l=reading-girl');await p.waitForTimeout(1300);
await p.evaluate(N=>{
 const odd=['A'.repeat(180),'Supercalifragilisticexpialidocious'.repeat(6),'<img src=x onerror=window.__pwn=1>','"><svg onload=window.__pwn=1>',"'+alert(1)+'",'📚📖✨ emoji title','كتاب طويل جدا بالعربية عن الحياة','日本語のタイトルがとても長い本です'.repeat(4),'   ','','Ünï cödé — “quotes” & <b>bold</b>',"line\nbreak\ttab",'\u202Eevil rtl','0','null','undefined','constructor','__proto__'];
 const st=['reading','paused','toread','finished','dnf','weird',undefined,null,5];
 const pages=[0,-5,1,300,99999999,'abc',null,undefined,1e21,NaN,'12','1e3'];
 for(let i=0;i<N;i++){const id='bk_t'+i;DB.library.books[id]={id,title:odd[i%odd.length]+(i>=odd.length?' #'+i:''),author:odd[(i*3+1)%odd.length],genre:odd[(i*5+2)%odd.length],status:st[i%st.length],pageTotal:pages[i%pages.length],pageCurrent:pages[(i*7)%pages.length],rating:[0,3,10,15,-2,'x',null][i%7],finishedAt:[null,'2026-12-01','<b>x</b>','',undefined][i%5],added:'2026-12-0'+(1+i%9)}}
 DB.library.currentBookId='bk_t3';saveDBnow&&saveDBnow();
},N);
await p.evaluate(()=>nav('settings'));await p.waitForTimeout(300);
await p.evaluate(()=>{[...document.querySelectorAll('#app button')].find(e=>/^Book vault/.test(e.innerText.trim())).click()});await p.waitForTimeout(800);
const out=[];
for(const tab of ['reading','finished','toread','dnf']){
 const t0=Date.now();
 await p.evaluate(t=>{const x=document.querySelector('[data-rd="tab"][data-v="'+t+'"]');x&&x.click()},tab);await p.waitForTimeout(250);
 const r=await p.evaluate(()=>{const d=document.documentElement;const cards=document.querySelectorAll('.bk-card').length;
  const over=[...document.querySelectorAll('#app *')].filter(e=>{const r=e.getBoundingClientRect();return r.width>0&&(r.right>innerWidth+1||r.left<-1)}).slice(0,3).map(e=>e.className+':'+Math.round(e.getBoundingClientRect().right));
  return {sw:d.scrollWidth,iw:innerWidth,cards,over,pwn:!!window.__pwn,imgs:document.querySelectorAll('#app img,#app svg[onload]').length}});
 out.push(tab+': '+JSON.stringify(r)+' '+(Date.now()-t0)+'ms');
}
console.log(label+'\n  '+out.join('\n  ')+'\n  errs',errs);
await p.screenshot({path:'/tmp/dmt/vault_'+w+'.png',fullPage:false});
await c.close()};
await run(390,'390 x60',60);
await run(320,'320 x60',60);
await run(360,'360 x400',400);
await b.close()})();
