const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();
async function run(ed,label,seed){
 const c=await b.newContext({viewport:{width:360,height:760},hasTouch:true,isMobile:true,serviceWorkers:'block'});const p=await c.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message.slice(0,140)));
 await p.goto('http://localhost:8191/logbook/?pv=1&l='+ed);await p.waitForTimeout(1300);
 await p.evaluate(seed);
 await p.evaluate(()=>{const b=[...document.querySelectorAll('nav button,.tabbar button,#app button')].find(e=>e.innerText.trim()==='Progress'&&e.offsetParent);b&&b.click()});await p.waitForTimeout(800);
 const t=await p.evaluate(()=>[...document.querySelectorAll('.in-best')].map(e=>e.innerText.replace(/\n+/g,' / ')));
 console.log(label.padEnd(26),JSON.stringify(t),errs.length?errs:'');await c.close()}
const D=k=>`(()=>{const d=new Date();d.setDate(d.getDate()-${k});return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')})()`;
const rd=(k,pg)=>`DB.days[${D(k)}]={pages:{reading:{_touched:true,pagesToday:'${pg}',pageFrom:'${pg}',baselinePage:'0'}}};`;
await run('reading-girl','1 page, this year',new Function(rd(2,1)+rd(3,1)+rd(4,1)+rd(5,1)+'saveDBnow&&saveDBnow();'));
await run('reading-girl','88 pages, 1 box',new Function(rd(2,88)+rd(3,5)+rd(4,9)+rd(5,9)+'saveDBnow&&saveDBnow();'));
await run('reading-girl','last year only',new Function(`DB.days['2025-03-09']={pages:{reading:{_touched:true,pagesToday:'1',pageFrom:'1',baselinePage:'0'}}};DB.days['2025-03-11']={pages:{reading:{_touched:true,pagesToday:'2',pageFrom:'3',baselinePage:'1'}}};DB.days['2025-03-12']={pages:{reading:{_touched:true,pagesToday:'3',pageFrom:'6',baselinePage:'3'}}};DB.days['2025-03-10']={pages:{reading:{_touched:true,pagesToday:'7',pageFrom:'8',baselinePage:'1'}}};saveDBnow&&saveDBnow();`));
await run('clean-boy','3 pages touched',new Function(`const d=${D(2)};for(const k of [2,3,4,5]){const x=new Date();x.setDate(x.getDate()-k);const e=x.getFullYear()+'-'+String(x.getMonth()+1).padStart(2,'0')+'-'+String(x.getDate()).padStart(2,'0');DB.days[e]={pages:{dashboard:{_touched:true},workout:{_touched:true,steps:'5000'}}};}DB.days[d]={pages:{dashboard:{_touched:true},workout:{_touched:true,steps:'5000'},sleep:{_touched:true}}};saveDBnow&&saveDBnow();`));
await b.close()})();
