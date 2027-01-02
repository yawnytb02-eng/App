const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();
 for(const tz of ['Asia/Ho_Chi_Minh','America/Los_Angeles','Australia/Sydney']){
  const c=await b.newContext({viewport:{width:390,height:844},timezoneId:tz,serviceWorkers:'block'});const p=await c.newPage();
  await p.goto('http://localhost:8191/logbook/?l=reading-boy&pv=1',{waitUntil:'load'});await p.waitForTimeout(1200);await p.click('button:has-text("Got it")',{timeout:300}).catch(()=>{});
  // DST start dates: LA 2027-03-14, Sydney 2026-10-04 ; use days after
  const cases={'Asia/Ho_Chi_Minh':['2027-03-10','2027-03-16'],'America/Los_Angeles':['2027-03-10','2027-03-16'],'Australia/Sydney':['2026-09-30','2026-10-06']};
  const [d0,d1]=cases[tz];
  const out=await p.evaluate(async([d0,d1])=>{
    const addD=(ds,n)=>{const d=new Date(ds+'T00:00:00');d.setDate(d.getDate()+n);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
    // log 7 consecutive days of reading, 10 pages each, ending d1
    for(let i=0;i<7;i++){const ds=addD(d1,-i);getDay(ds);const dd=DB.days[ds];dd.pages=dd.pages||{};dd.pages.reading={pageFrom:10,pageTo:300,pagesToday:10}}
    SELECTED_DATE=d1;ROUTE={view:'page',pageId:'reading',date:d1};render();
    await new Promise(r=>setTimeout(r,300));
    return {txt:[...document.querySelectorAll('.stat-mini')].map(e=>e.innerText.replace(/\s+/g,' ')).join(' || ')};
  },[d0,d1]);
  console.log(tz,JSON.stringify(out));await c.close()}
 await b.close()})();
