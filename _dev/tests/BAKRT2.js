const {chromium}=require('playwright');const fs=require('fs');
(async()=>{const b=await chromium.launch();
async function mk(ed){const c=await b.newContext({viewport:{width:390,height:844},acceptDownloads:true,serviceWorkers:'block'});const p=await c.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('http://localhost:8191/logbook/?pv=1&l='+ed);await p.waitForTimeout(1300);await p.evaluate(()=>nav('settings'));await p.waitForTimeout(400);return {c,p,errs};}
const days=p=>p.evaluate(()=>Object.keys(DB.days).length);
const sheet=p=>p.evaluate(()=>!!document.querySelector('.sheet')&&/Restore this backup/.test(document.body.innerText));
const A=await mk('clean-boy');
await A.p.evaluate(()=>{randomFillMonth(todayStr().slice(0,7),{});});const n1=await days(A.p);
const [dl]=await Promise.all([A.p.waitForEvent('download'),A.p.evaluate(()=>exportData())]);await dl.saveAs('/tmp/dmt/bk-a.json');
const j=JSON.parse(fs.readFileSync('/tmp/dmt/bk-a.json','utf8'));console.log('stamp',j._app,j._edition,!!j._exported,'days',n1);
await A.p.evaluate(()=>{DB.days={};saveDBnow();});
await A.p.setInputFiles('#import-file-input','/tmp/dmt/bk-a.json');await A.p.waitForTimeout(500);
console.log('sheet shown',await sheet(A.p),'days still 0:',await days(A.p));
await A.p.screenshot({path:'/tmp/dmt/restore-sheet.png'});
await A.p.click('text=Cancel');await A.p.waitForTimeout(300);console.log('after cancel',await days(A.p));
await A.p.setInputFiles('#import-file-input','/tmp/dmt/bk-a.json');await A.p.waitForTimeout(400);await A.p.click('text=Replace with backup');await A.p.waitForTimeout(700);
console.log('restored',await days(A.p),'expected',n1,'stamp leaked',await A.p.evaluate(()=>'_edition' in DB),'rescue kept',await A.p.evaluate(()=>!!localStorage.getItem(STORAGE_KEY+'-rescue')));
// cross edition
const B=await mk('reading-girl');await B.p.evaluate(()=>{randomFillMonth(todayStr().slice(0,7),{});});const bd=await days(B.p);
await B.p.setInputFiles('#import-file-input','/tmp/dmt/bk-a.json');await B.p.waitForTimeout(500);
console.log('cross: warns',await B.p.evaluate(()=>/different logbook/.test(document.body.innerText)),'days unchanged',await days(B.p)===bd);
await B.p.click('text=Cancel');await B.p.waitForTimeout(300);
for(const [n,txt] of [['empty',''],['notjson','hello'],['arr','[1,2]'],['nodays','{"a":1}'],['daysnull','{"days":null}'],['daysstr','{"days":"x"}'],['daysarr','{"days":[]}']]){
 fs.writeFileSync('/tmp/dmt/bad.json',txt);
 await B.p.setInputFiles('#import-file-input','/tmp/dmt/bad.json');await B.p.waitForTimeout(400);
 console.log('bad',n,'sheet',await sheet(B.p),'days',await days(B.p)===bd?'kept':'CHANGED','msg',await B.p.evaluate(()=>/not a backup/.test(document.body.innerText)));}
// empty-days backup warns
fs.writeFileSync('/tmp/dmt/empty.json','{"days":{}}');await B.p.setInputFiles('#import-file-input','/tmp/dmt/empty.json');await B.p.waitForTimeout(400);
console.log('empty backup warns',await B.p.evaluate(()=>/no logged days/.test(document.body.innerText)),'days kept',await days(B.p)===bd);
// legacy file without stamp
const leg=Object.assign({},j);delete leg._app;delete leg._edition;delete leg._exported;fs.writeFileSync('/tmp/dmt/leg.json',JSON.stringify(leg));
await B.p.click('text=Cancel');await B.p.waitForTimeout(300);
await B.p.setInputFiles('#import-file-input','/tmp/dmt/leg.json');await B.p.waitForTimeout(400);console.log('legacy file: sheet',await sheet(B.p),'no cross warning',await B.p.evaluate(()=>!/different logbook/.test(document.body.innerText)));
console.log('errs',A.errs,B.errs);await b.close()})();
