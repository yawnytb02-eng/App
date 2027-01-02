const {chromium}=require('playwright');
const ED=process.argv[2]||'clean-boy';
function offsetAt(ms,tz){const f=new Intl.DateTimeFormat('en-US',{timeZone:tz,hourCycle:'h23',year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',second:'2-digit'});const p=Object.fromEntries(f.formatToParts(new Date(ms)).map(x=>[x.type,x.value]));return Date.UTC(+p.year,p.month-1,+p.day,+p.hour,+p.minute,+p.second)-ms}
function wall(y,m,d,h,mi,tz){let g=Date.UTC(y,m-1,d,h,mi);for(let i=0;i<3;i++)g=Date.UTC(y,m-1,d,h,mi)-offsetAt(g,tz);return g}
const SC=[['LA spring','America/Los_Angeles',[2027,3,16]],['LA fall','America/Los_Angeles',[2027,11,9]],['Sydney spring','Australia/Sydney',[2026,10,6]],['Sydney fall','Australia/Sydney',[2027,4,6]],['London spring','Europe/London',[2027,3,30]],['London fall','Europe/London',[2027,11,2]]];
async function snap(tz,ymd,h,mi){
  const b=await chromium.launch();const c=await b.newContext({viewport:{width:390,height:844},timezoneId:tz,serviceWorkers:'block'});const p=await c.newPage();
  await p.addInitScript(()=>{let s=987654321;Math.random=function(){s=(s*1664525+1013904223)>>>0;return s/4294967296}});
  await p.clock.install({time:wall(ymd[0],ymd[1],ymd[2],h,mi,tz)});
  await p.goto('http://localhost:8191/logbook/?l='+ED+'&pv=1',{waitUntil:'load'});await p.waitForTimeout(1500);await p.click('button:has-text("Got it")',{timeout:300}).catch(()=>{});
  await p.clock.resume().catch(()=>{});
  const out=await p.evaluate(async()=>{
    const t=todayStr();const mk=t.slice(0,7);const prev=(()=>{const d=new Date(t+'T00:00:00');d.setDate(1);d.setMonth(d.getMonth()-1);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')})();
    randomFillMonth(prev,{skipLoggedDays:false});randomFillMonth(mk,{skipLoggedDays:false});
    const o={today:t};
    for(const v of ['home','history','tracker']){try{nav(v);render()}catch(e){}await new Promise(r=>setTimeout(r,250));o[v]=document.getElementById('app').innerText.replace(/\s+/g,' ').trim()}
    return o});
  await b.close();return out}
(async()=>{
 for(const [name,tz,ymd] of SC){for(const [h,mi] of [[0,30],[12,0],[23,45]]){
   const a=await snap(tz,ymd,h,mi);const r=await snap('Asia/Ho_Chi_Minh',ymd,h,mi);
   const diff=[];for(const k of ['today','home','history','tracker']){if(a[k]!==r[k]){const A=(a[k]||'').split(/(?<=[.!?])\s|\s{2,}/),R=(r[k]||'').split(/(?<=[.!?])\s|\s{2,}/);const rs=new Set(R);diff.push(k+': '+A.filter(x=>!rs.has(x)).slice(0,3).join(' ## ').slice(0,200)+'  VS  '+R.filter(x=>!new Set(A).has(x)).slice(0,3).join(' ## ').slice(0,200))}}
   console.log(name,String(h).padStart(2,'0')+':'+String(mi).padStart(2,'0'),a.today,diff.length?'DIFF':'same',diff.join('\n    '));
 }}
})();
