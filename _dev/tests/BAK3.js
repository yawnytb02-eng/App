const {chromium,devices}=require('playwright');
(async()=>{const b=await chromium.launch();const c=await b.newContext({...devices['iPhone 14'],serviceWorkers:'block'});const p=await c.newPage();const errs=[];p.on('pageerror',x=>errs.push(x.message));
const u='http://localhost:8191/logbook/?l=clean-boy';const K='cleanboy-logbook-v1';const N='http://localhost:8191/logbook/sw.js';
const seed=async(o)=>{await p.goto(N);await p.evaluate(([k,o])=>{for(const x in o){if(o[x]===null)localStorage.removeItem(k+x);else localStorage.setItem(k+x,o[x])}},[K,o])};
const day=new Date().toDateString();
// A: main corrupt, good bak
await seed({'':'{{corrupt-value-xyz','-bak':JSON.stringify({lane:null,days:{'2026-12-01':{pages:{}}},onboarded:true}),'-rescue':null});
await p.goto(u,{waitUntil:'load'});await p.waitForTimeout(1500);
console.log('A restored lane (marker7):',await p.evaluate(()=>JSON.stringify([DB.onboarded,DB.lane,Object.keys(DB.days).length,(localStorage.getItem(STORAGE_KEY)||'').slice(0,60)])),'| rescue kept:',await p.evaluate(()=>localStorage.getItem(STORAGE_KEY+'-rescue')));
// B: main is an array, no bak
await seed({'':'[1,2,3,4,5,6,7,8,9,10]','-bak':null,'-rescue':null});
await p.goto(u,{waitUntil:'load'});await p.waitForTimeout(1500);
console.log('B streak (0):',await p.evaluate(()=>DB.streak),'rescue:',await p.evaluate(()=>localStorage.getItem(STORAGE_KEY+'-rescue')));
// C: good main, new day -> snapshot of previous
await seed({'':JSON.stringify({streak:4,days:{},onboarded:true}),'-bak':null,'-bakd':'old','-rescue':null});
await p.goto(u,{waitUntil:'load'});await p.waitForTimeout(1200);
await p.evaluate(()=>{DB.streak=5;saveDBchk()});
console.log('C bak streak (4):',await p.evaluate(()=>JSON.parse(localStorage.getItem(STORAGE_KEY+'-bak')).streak));
await p.evaluate(()=>{DB.streak=6;saveDBchk()});
console.log('C same-day second save keeps bak (4):',await p.evaluate(()=>JSON.parse(localStorage.getItem(STORAGE_KEY+'-bak')).streak),'errs',JSON.stringify(errs));await b.close()})();
