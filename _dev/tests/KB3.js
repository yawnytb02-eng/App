const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const c=await b.newContext({viewport:{width:1100,height:800},serviceWorkers:'block'});const p=await c.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('http://localhost:8191/logbook/?pv=1&l=clean-boy');await p.waitForTimeout(1300);
await p.evaluate(()=>randomFillMonth(todayStr().slice(0,7),{}));
await p.evaluate(()=>nav('home'));await p.waitForTimeout(400);
// date picker sheet opened via keyboard
const sel=await p.evaluate(()=>{const e=[...document.querySelectorAll('button')].find(x=>/openDatePicker/.test(x.getAttribute('onclick')||''));if(!e)return null;e.setAttribute('data-t','1');return 'button[data-t="1"]'});
console.log('opener',sel);
await p.focus(sel);await p.keyboard.press('Enter');await p.waitForTimeout(500);
const st=()=>p.evaluate(()=>{const b=document.getElementById('active-sheet');return JSON.stringify({open:!!b,inSheet:!!(b&&b.contains(document.activeElement)),active:document.activeElement.tagName+'.'+(document.activeElement.className+'').slice(0,20)})});
console.log('open',await st());
let escaped=0;for(let i=0;i<40;i++){await p.keyboard.press('Tab');if(!(await p.evaluate(()=>!!document.getElementById('active-sheet').contains(document.activeElement))))escaped++;}
console.log('40 Tabs, focus left sheet',escaped,'times');
for(let i=0;i<10;i++){await p.keyboard.press('Shift+Tab');if(!(await p.evaluate(()=>document.getElementById('active-sheet').contains(document.activeElement))))escaped++;}
console.log('after Shift+Tab, escaped',escaped);
await p.keyboard.press('Escape');await p.waitForTimeout(400);
console.log('closed',await st(),'back on opener',await p.evaluate(()=>document.activeElement.getAttribute('data-t')==='1'));
// sheet replacing sheet keeps the original opener
await p.evaluate(()=>{document.querySelector('[data-t="1"]').focus();openSheet('<button id=a1>one</button>');});await p.waitForTimeout(200);
await p.evaluate(()=>openSheet('<button id=a2>two</button>'));await p.waitForTimeout(200);console.log('second sheet focus in sheet',await st());
await p.evaluate(()=>closeSheet());await p.waitForTimeout(200);console.log('opener restored',await p.evaluate(()=>document.activeElement.getAttribute('data-t')==='1'));
// opener removed by re-render: no crash
await p.evaluate(()=>{document.querySelector('[data-t="1"]').focus();openSheet('<button>x</button>');nav('tracker')});await p.waitForTimeout(200);await p.evaluate(()=>closeSheet());await p.waitForTimeout(200);
// backdrop tap
await p.evaluate(()=>openSheet('<button>x</button>'));await p.click('#active-sheet',{position:{x:5,y:5}});await p.waitForTimeout(300);console.log('backdrop closes',await p.evaluate(()=>!document.getElementById('active-sheet')));
console.log('errs',errs);await b.close()})();
