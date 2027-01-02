const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();
const c=await b.newContext({viewport:{width:320,height:760},hasTouch:true,isMobile:true,serviceWorkers:'block'});const p=await c.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message.slice(0,140)));
await p.goto('http://localhost:8191/logbook/?pv=1&l=reading-girl');await p.waitForTimeout(1300);
const tiles=()=>p.evaluate(()=>['rd-pct','rd-left','rd-eta','rd-etal','rd-streak'].map(i=>document.getElementById(i).textContent).join(' | '));
const open=async()=>{await p.evaluate(()=>nav('home'));await p.waitForTimeout(250);await p.evaluate(()=>openPage('reading'));await p.waitForTimeout(500)};
// 1 no book
await open();console.log('no book     :',await tiles());
// 2 book + 3 earlier days of 20 pages
await p.evaluate(()=>{const id='bk_a';DB.library.books[id]={id,title:'Dune',author:'FH',status:'reading',pageTotal:600,pageCurrent:100};DB.library.currentBookId=id;
 for(let k=1;k<=3;k++){const d=new Date();d.setDate(d.getDate()-k);const ds=d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');DB.days[ds]={pages:{reading:{pagesToday:20,_touched:true}}}}saveDBnow&&saveDBnow()});
await open();console.log('book 100/600:',await tiles());
// 3 type To p. 130 live
await p.fill('#rp-e','130');await p.waitForTimeout(400);console.log('typed 130   :',await tiles(),' | book',await p.evaluate(()=>DB.library.books.bk_a.pageCurrent));
await p.fill('#rp-e','700');await p.waitForTimeout(400);console.log('typed 700   :',await tiles());
await p.fill('#rp-e','');await p.waitForTimeout(400);console.log('cleared     :',await tiles());
// 4 odd data
for(const [t,c] of [[0,0],['abc',5],[-5,3],[1e21,5],[300,99999],[300,'x'],[null,null],[NaN,1],[300.7,10.9]]){
 await p.evaluate(([t,c])=>{const b=DB.library.books.bk_a;b.pageTotal=t;b.pageCurrent=c;saveDBnow&&saveDBnow()},[t,c]);await open();
 console.log('odd',JSON.stringify([t,c]).padEnd(16),':',await tiles());
}
console.log('overflow',await p.evaluate(()=>document.documentElement.scrollWidth+'/'+innerWidth),'errs',errs);
await p.screenshot({path:'/tmp/dmt/rl4.png'});
await b.close()})();
