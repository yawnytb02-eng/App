const {chromium}=require('playwright');
const ed=process.argv[2]||'reading-boy';const N=+process.argv[3]||40;
(async()=>{const b=await chromium.launch();
const c=await b.newContext({viewport:{width:390,height:844},hasTouch:true,isMobile:true,serviceWorkers:'block'});const p=await c.newPage();
await p.addInitScript(()=>{let s=11;Math.random=()=>{s=(s*16807)%2147483647;return s/2147483647}});
const perr=[];p.on('pageerror',e=>perr.push(String(e).slice(0,160)));
await p.goto(`http://localhost:8191/logbook/?l=${ed}&pv=1`,{waitUntil:'load'});await p.waitForTimeout(1500);await p.click('button:has-text("Got it")',{timeout:300}).catch(()=>{});
await p.evaluate(m=>randomFillMonth(m,{skipLoggedDays:false}),'2026-12');await p.evaluate(m=>randomFillMonth(m,{skipLoggedDays:false}),'2026-11');
const res=await p.evaluate(async N=>{
 const base=JSON.stringify(DB);const out={runs:0,crash:{},blank:0,total:0};
 const rnd=n=>Math.floor(Math.random()*n);
 const junk=[null,undefined,'',"x",0,-1,1e9,NaN,[],{},[1],true,{a:1}];
 const paths=o=>{const r=[];(function w(x,p,d){if(d>5||x===null||typeof x!=='object')return;for(const k of Object.keys(x)){r.push([x,k,p+'.'+k]);w(x[k],p+'.'+k,d+1)}})(o,'',0);return r};
 const views=[['home'],['history'],['tracker'],['settings'],['lanelog']];
 const pageIds=()=>{try{return (typeof PAGES!=='undefined'?Object.keys(PAGES):[]).slice(0,40)}catch(e){return []}};
 for(let run=0;run<N;run++){
  const d=JSON.parse(base);const ps=paths(d).filter(x=>true?!/^\.days/.test(x[2]):true);
  const muts=[];const k=1;for(let i=0;i<k;i++){const [o,key,pth]=ps[rnd(ps.length)];const j=junk[rnd(junk.length)];muts.push(pth+'='+(j===undefined?'DEL':JSON.stringify(j)));if(j===undefined)delete o[key];else o[key]=(typeof j==='object'&&j!==null)?JSON.parse(JSON.stringify(j)):j}
  let nd;try{nd=normalizeDB(d)}catch(e){out.crash['normalizeDB: '+String(e.message).slice(0,70)]=(out.crash['normalizeDB: '+String(e.message).slice(0,70)]||0)+1;continue}
  DB=nd;out.runs++;
  const tryView=(label,fn)=>{out.total++;try{ROUTE.date=null;fn();const a=document.getElementById('app');if(!a||a.children.length===0||a.innerText.trim().length<5)out.blank++}catch(e){out.cases=out.cases||[];if(out.cases.length<400)out.cases.push([label,String(e.message).slice(0,40),muts]);const key=label+': '+String(e.message).slice(0,80)+' @'+((e.stack||'').split('\n')[1]||'').trim().slice(0,60);out.crash[key]=(out.crash[key]||0)+1}};
  for(const v of views)tryView(v[0],()=>{ROUTE.view=v[0];if(v[0]==='lanelog')ROUTE.date=todayStr();render()});
  for(const id of ['reading','dashboard'].concat([])){tryView('page:'+id,()=>{ROUTE.view='page';ROUTE.pageId=id;ROUTE.date=null;render()})}
  ROUTE.view='home';
 }
 return out},N);
console.log(JSON.stringify(res.crash,null,1));
// minimal culprit: for each crash class find mutation paths appearing most
const cnt={};for(const [l,m,muts] of res.cases||[]){for(const x of muts){const kk=m+' <= '+x.replace(/\d{4}-\d{2}-\d{2}/g,'DATE');cnt[kk]=(cnt[kk]||0)+1}}
console.log(Object.entries(cnt).sort((a,b)=>b[1]-a[1]).slice(0,40).map(e=>e[1]+' '+e[0]).join('\n'));console.log('pageerrors',perr.length,[...new Set(perr)].slice(0,5));
await b.close()})();
