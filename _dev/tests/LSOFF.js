const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();
for(const mode of ['throws','setItemThrows']){
const c=await b.newContext({viewport:{width:390,height:844},serviceWorkers:'block'});const p=await c.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message.slice(0,90)));
await p.addInitScript(m=>{if(m==='throws'){Object.defineProperty(window,'localStorage',{get(){throw new DOMException('denied','SecurityError')}});}else{const o=Storage.prototype.setItem;Storage.prototype.setItem=function(){throw new DOMException('full','QuotaExceededError')};}},mode);
await p.goto('http://localhost:8191/logbook/?pv=1&l=clean-boy');await p.waitForTimeout(1800);
const r=await p.evaluate(()=>({app:document.getElementById('app').innerText.length,txt:document.body.innerText.slice(0,160).replace(/\n/g,' | ')}));
console.log(mode,JSON.stringify(r));
try{await p.evaluate(()=>{randomFillMonth(todayStr().slice(0,7),{});nav('tracker')});await p.waitForTimeout(400);await p.evaluate(()=>nav('history'));await p.waitForTimeout(300);await p.evaluate(()=>nav('settings'));await p.waitForTimeout(300);console.log(' navigates ok; warning visible:',await p.evaluate(()=>/can.t save|not saving|storage|private/i.test(document.body.innerText)));}catch(e){console.log(' nav error',e.message.slice(0,80))}
console.log(' errs',errs);await c.close()}
await b.close()})();
