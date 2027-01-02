const {chromium}=require('playwright');
const HDR='full_date,date,weekday,time,mood,activities,note_title,note\n';
(async()=>{const b=await chromium.launch();
const c=await b.newContext({viewport:{width:390,height:800},hasTouch:true,isMobile:true,serviceWorkers:'block'});const p=await c.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message.slice(0,120)));p.on('dialog',d=>{errs.push('DIALOG '+d.message());d.dismiss()});
await p.goto('http://localhost:8191/logbook/?pv=1&l=clean-boy');await p.waitForTimeout(1200);
const csv=HDR+'2026-12-07,x,Mon,10:00,good,"a\"b | c",5" pizza,"He said ""hi"" today"\n'+'2026-12-09,x,Mon,10:00,<img src=x onerror=alert(1)>,"x | y","A, B","Line one\nline two, with comma"\n';
const r=await p.evaluate(async csv=>{f4DayAsk();await new Promise(r=>setTimeout(r,200));f4DayRead(new File([csv],'d.csv'));await new Promise(r=>setTimeout(r,500));f4DayGo();await new Promise(r=>setTimeout(r,300));
 const g=k=>JSON.stringify(DB.days[k].pages.journal);return [g('2026-12-07'),g('2026-12-09')]},csv);
console.log(r.join('\n'));
// open the journal page for the hostile day
await p.evaluate(()=>{closeSheet();SELECTED_DATE='2026-12-09';nav('page','journal')});await p.waitForTimeout(900);
const v=await p.evaluate(()=>({inj:!!document.querySelector('#app img[src=x]'),sw:document.documentElement.scrollWidth,W:innerWidth,txt:document.getElementById('app').innerText.replace(/\s+/g,' ').slice(0,260)}));
console.log(JSON.stringify(v));console.log('errs',errs);await b.close()})();
