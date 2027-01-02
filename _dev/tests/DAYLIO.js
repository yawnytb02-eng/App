const {chromium}=require('playwright');
const HDR='full_date,date,weekday,time,mood,activities,note_title,note\n';
const row=(d,m,a,t,n)=>`${d},x,Mon,10:00,${m},${a},${t},${n}\n`;
const CASES={
 normal:HDR+row('2026-12-01','good','family | friends','Nice','A good day.')+row('2026-12-02','rad','sport','','Ran')+row('2026-12-02','meh','work','','second entry same day')+row('2025-03-09','bad','','',''),
 baddates:HDR+['2026-13-45','0000-00-00','9999-12-31','2026-02-30','1900-01-01','2026-00-10','2026-5-3','2031-01-05'].map(d=>row(d,'good','a','t','n '+d)).join(''),
 hostile:HDR+row('2026-12-03','<img src=x onerror=alert(1)>','<b>x</b> | a"b | c\'d','<script>alert(2)</script>','"quoted ""inner"" text, with comma\nand newline" '+'</div><svg onload=alert(3)>'),
 hugeMood:HDR+row('2026-12-04','M'.repeat(100000),'','','x'),
 hugeNote:HDR+row('2026-12-05','good','','','N'.repeat(6000000)),
 barequote:HDR+row('2026-12-07','good','a"b | c','5" pizza','He said "hi" today')+row('2026-12-08','rad','x','','ok'),
 quoted:HDR+row('2026-12-09','good','"x | y"','"A, B"','"Line one\nline two, with comma"'),
 empty:'',
 headerOnly:HDR,
 oneCol:'a\nb\nc\n',
 semicolon:'full_date;mood;note\n2026-12-01;good;hi\n',
 bomCrlf:'\uFEFF'+HDR.replace(/\n/g,'\r\n')+'2026-12-06,x,Mon,10:00,good,a,t,n\r\n',
 garbage:String.fromCharCode(...Array.from({length:3000},(_,i)=>(i*37+11)%256)),
 many:HDR+Array.from({length:20000},(_,i)=>{const d=new Date(2021,0,1+i%1800);return row(d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0'),['rad','good','meh','bad','awful'][i%5],'a | b','t'+i,'note '+i)}).join('')
};
(async()=>{const b=await chromium.launch();
const only=process.argv[2];
for(const [name,csv] of Object.entries(CASES)){ if(only&&only!==name) continue;
 const c=await b.newContext({viewport:{width:390,height:800},hasTouch:true,isMobile:true,serviceWorkers:'block'});const p=await c.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message.slice(0,120)));p.on('dialog',d=>{errs.push('DIALOG '+d.message());d.dismiss()});
 await p.goto('http://localhost:8191/logbook/?pv=1&l='+(process.env.ED||'clean-boy')+'');await p.waitForTimeout(1200);
 const t0=Date.now();
 const r=await p.evaluate(async csv=>{
   f4DayAsk();await new Promise(r=>setTimeout(r,200));
   const f=new File([csv],'d.csv',{type:'text/csv'});f4DayRead(f);
   for(let i=0;i<40;i++){await new Promise(r=>setTimeout(r,100));if(document.getElementById('f4-dres').innerText.trim())break}
   const msg=document.getElementById('f4-dres').innerText.replace(/\s+/g,' ').slice(0,260);
   let after='';
   if(document.querySelector('#f4-dres .pri')){const t=Date.now();f4DayGo();await new Promise(r=>setTimeout(r,300));after=document.getElementById('f4-dres').innerText.replace(/\s+/g,' ').slice(0,80)}
   const keys=Object.keys(DB.days);const bad=keys.filter(k=>isNaN(new Date(k+'T12:00:00').getTime()));
   const fut=keys.filter(k=>k>todayStr());const old=keys.filter(k=>k<'1990');
   const moods=keys.map(k=>DB.days[k].pages&&DB.days[k].pages.journal&&DB.days[k].pages.journal.mood).filter(Boolean);
   return {msg,after,days:keys.length,badDates:bad.slice(0,5),future:fut.length,old:old.length,maxMood:Math.max(0,...moods.map(m=>String(m).length)),maxText:Math.max(0,...keys.map(k=>{const j=DB.days[k].pages&&DB.days[k].pages.journal;return j&&j.freewrite?j.freewrite.length:0}))}
 },csv);
 // History view check
 await p.evaluate(()=>{const b=[...document.querySelectorAll('#app button')].find(e=>e.innerText.trim()==='History'&&e.offsetParent);b&&b.click()});await p.waitForTimeout(900);
 const hist=await p.evaluate(()=>({bad:/Invalid Date|NaN|undefined|\[object/.test(document.getElementById('app').innerText),inj:!!document.querySelector('#app img[src=x],#app svg[onload],#app script')}));
 console.log(name.padEnd(10),JSON.stringify(r),JSON.stringify(hist),(Date.now()-t0)+'ms',errs.length?errs:'');
 await c.close()}
await b.close()})();
