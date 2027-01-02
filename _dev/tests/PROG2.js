const {chromium}=require('playwright');
const SC={
 empty:()=>{},
 oneday:()=>{randomFillMonth(todayStr().slice(0,7),{});const k=Object.keys(DB.days).sort();k.slice(1).forEach(x=>delete DB.days[x]);},
 month:()=>{randomFillMonth(todayStr().slice(0,7),{});},
 long:()=>{const n=new Date();for(let i=0;i<14;i++){const d=new Date(n.getFullYear(),n.getMonth()-i,1);randomFillMonth(d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0'),{});}},
 extreme:()=>{randomFillMonth(todayStr().slice(0,7),{});(function w(o,d){if(d>9||!o||typeof o!=='object')return;for(const k in o){const v=o[k];if(typeof v==='number')o[k]=[1e12,-5,0,0.0001,123456789,-1e9][Math.abs(Math.round(v))%6];else if(typeof v==='string'&&/^\d+(\.\d+)?$/.test(v))o[k]=['99999999','-3','0','abc',''][v.length%5];else if(typeof v==='object')w(v,d+1)}})(DB.days,0);},
 future:()=>{randomFillMonth(todayStr().slice(0,7),{});const d=new Date();d.setFullYear(d.getFullYear()+3);randomFillMonth(d.getFullYear()+'-06',{});const e=new Date();e.setFullYear(e.getFullYear()-40);randomFillMonth(e.getFullYear()+'-01',{});},
};
(async()=>{const b=await chromium.launch();const bad=[];
for(const ed of ['clean-boy','sober-girl','reading-boy','hustler']){for(const [sn,fn] of Object.entries(SC)){
 const c=await b.newContext({viewport:{width:320,height:700},hasTouch:true,isMobile:true,serviceWorkers:'block'});const p=await c.newPage();const errs=new Set();p.on('pageerror',e=>errs.add(e.message.slice(0,90)));
 await p.goto('http://localhost:8191/logbook/?pv=1&l='+ed);await p.waitForTimeout(1100);
 try{await p.evaluate(`(${fn.toString()})();saveDBnow();`);}catch(e){bad.push(ed+' '+sn+' SETUP '+e.message.slice(0,60))}
 await p.evaluate(()=>nav('tracker'));await p.waitForTimeout(350);
 const tabs=await p.evaluate(()=>[...document.querySelectorAll('.tracker-tab')].map(e=>e.innerText.trim()));
 for(let i=0;i<tabs.length;i++){
  try{await p.evaluate(i=>document.querySelectorAll('.tracker-tab')[i].click(),i);await p.waitForTimeout(350);}catch(e){errs.add('tab '+tabs[i]+': '+e.message.slice(0,60))}
  const r=await p.evaluate(()=>{const t=document.getElementById('app').innerText;return {bad:(t.match(/NaN|undefined|Infinity|\[object|null\b/g)||[]).slice(0,3),sw:document.documentElement.scrollWidth,len:t.length}});
  if(r.bad.length||r.sw>321||r.len<20)bad.push(`${ed} ${sn} tab[${tabs[i]}]: ${JSON.stringify(r)}`);}
 if(sn==='empty'&&ed==='clean-boy')console.log('tabs:',tabs.join(', '));
 // weekly / insights if present
 if(errs.size)bad.push(`${ed} ${sn} ERR ${[...errs].join(' | ')}`);
 await c.close();}}
console.log(bad.length?bad.join('\n'):'all clean');await b.close()})();
