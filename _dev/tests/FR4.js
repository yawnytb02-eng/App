const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();
for(const ed of ['clean-boy','sober-girl','reading-boy','hustler']){
const c=await b.newContext({viewport:{width:390,height:844},hasTouch:true,isMobile:true,serviceWorkers:'block'});const p=await c.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message.slice(0,90)));
await p.goto('http://localhost:8191/logbook/?pv=1&l='+ed);await p.waitForTimeout(1500);
const log=async(t)=>console.log(' ',t,JSON.stringify(await p.evaluate(()=>({view:ROUTE.view,page:ROUTE.pageId,sheet:!!document.getElementById('active-sheet'),stats:(document.body.innerText.match(/\d+ day streak|\d+\/\d+ today/g)||[]).join(','),fin:[...document.querySelectorAll('button')].filter(e=>e.offsetParent&&/finish|save|done/i.test(e.innerText)).map(e=>e.innerText.trim().slice(0,20)).slice(0,3)}))));
console.log(ed);
await p.evaluate(()=>{[...document.querySelectorAll('button')].find(e=>/New box|Add a box|Add box/i.test(e.innerText)).click()});await p.waitForTimeout(600);
const added=await p.evaluate(()=>{const b=[...document.querySelectorAll('#active-sheet button')].find(e=>/^Add$/.test(e.innerText.trim()));if(!b)return null;const nm=b.closest('div').parentElement.innerText.split('\n')[0];b.click();return nm});await p.waitForTimeout(800);
console.log('  added:',added);await log('after add');
// find the new box on home and open
const opened=await p.evaluate(()=>{if(document.getElementById('active-sheet'))closeSheet();return true});await p.waitForTimeout(300);
await log('home');
const tile=await p.evaluate(()=>{const t=document.querySelector('.page-tile');if(!t)return null;t.click();return t.innerText.replace(/\n/g,' ').slice(0,40)});await p.waitForTimeout(700);console.log('  tile:',tile);await log('page');
await p.screenshot({path:`/tmp/dmt/fr4-${ed}.png`});
// try Finish
const fin=await p.evaluate(()=>{const b=[...document.querySelectorAll('button')].find(e=>e.offsetParent&&/^(finish|finish box|save|done)/i.test(e.innerText.trim()));if(!b)return null;b.click();return b.innerText.trim()});await p.waitForTimeout(900);console.log('  tapped:',fin);await log('after finish');
console.log('  errs',errs);await c.close();}
await b.close()})();
