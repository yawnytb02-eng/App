const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const c=await b.newContext({viewport:{width:390,height:844},serviceWorkers:'block'});const p=await c.newPage();
const eds=['clean-boy','clean-girl','reading-boy','reading-girl','sober-boy','sober-girl','hustler'];
for(const ed of eds){await p.goto(`http://localhost:8191/logbook/?l=${ed}&pv=1`,{waitUntil:'load'});await p.waitForTimeout(1200);await p.click('button:has-text("Got it")',{timeout:250}).catch(()=>{});
 const r=await p.evaluate(()=>{const o={};
  const chk=label=>{const raw=JSON.stringify(DB);__rep=0;const n=normalizeDB(JSON.parse(raw));o[label]={rep:__rep,same:JSON.stringify(n)===raw}};
  chk('fresh');randomFillMonth('2026-12',{skipLoggedDays:false});randomFillMonth('2026-11',{skipLoggedDays:false});chk('filled');
  // add a custom box, a trash item, a side quest
  try{bxsAdd&&0}catch(e){}
  return o});
 console.log(ed.padEnd(12),JSON.stringify(r))}
await b.close()})();
