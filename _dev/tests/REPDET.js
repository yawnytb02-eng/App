// Rep detector accuracy on simulated phone motion. Pulls the shipped detector straight out of logbook/index.html (between the REPDET markers)
// and runs it on 10 exercise styles (REPSIM.js), plus walking / picking up / lying still, other sample rates, g units, and a flipped sign.
const fs=require('fs'),vm=require('vm'),path=require('path');
const APP=process.env.APP||'/home/claude/app/logbook/index.html';
const html=fs.readFileSync(APP,'utf8');
const a=html.indexOf('/* REPDET:BEGIN */'),b=html.indexOf('/* REPDET:END */');
if(a<0||b<0){console.log('FAIL detector block not found');process.exit(1)}
const ctx={Math,Date,console};ctx.window=ctx;vm.createContext(ctx);vm.runInContext(html.slice(a,b),ctx);
const RD=ctx.RepDet;let fails=0;const ok=(l,c,x)=>{console.log((c?'PASS ':'FAIL ')+l+(x!==undefined?'  '+x:''));if(!c)fails++};
ok('detector block is self-contained (no DOM)',!!RD&&typeof RD.create==='function'&&!/document\.|getElementById/.test(html.slice(a,b)));
// move table straight from the app, so the test uses the same pace priors
const MOV={};const re=/\{ id:'(\w+)', n:'[^']*',\s+gap:[.\d]+,\s+g2:([.\d]+),\s+ty:([.\d]+),/g;let m;while((m=re.exec(html)))MOV[m[1]]={gap:+m[2],typ:+m[3]};
ok('move table has all 7 moves with v2 numbers',Object.keys(MOV).length===7,Object.keys(MOV).join(','));
const {trace,idle,EX}=require(path.join(__dirname,'REPSIM'));
const MAP={squat_pocket:'sq',squat_chest:'sq',pushup_back:'pu',pushup_band:'pu',situp_chest:'su',curl_hand:'cu',pullup_arm:'pl',pullup_pocket:'pl',jj_pocket:'jj',other_hand:'ot'};
function run(ev,o){const d=RD.create(o);let n=0;for(const e of ev)n+=d.feed(e.x,e.y,e.z,e.t);return n}
const N=+process.env.N||30;
function acc(label,tx,hz,minAll,minEach){let tot=0,p1=0,ex=0,bias=0,worst=['',1];
 for(const e of Object.keys(EX)){let q=0;for(let k=0;k<N;k++){const reps=6+Math.floor((k*7)%12);const tr=trace({ex:e,seed:1000+k*17+e.length,reps,hz});const n=run(tx(tr.ev),MOV[MAP[e]]);const d=n-reps;tot++;if(Math.abs(d)<=1){p1++;q++}if(d===0)ex++;bias+=d}
  if(q/N<worst[1])worst=[e,q/N]}
 const all=p1/tot;ok(label+': within 1 rep '+(100*all).toFixed(0)+'%, exact '+(100*ex/tot).toFixed(0)+'%, bias '+(bias/tot).toFixed(2)+' (weakest '+worst[0]+' '+(100*worst[1]).toFixed(0)+'%)',all>=minAll&&worst[1]>=minEach);return all}
const id=e=>e;
acc('60 Hz',id,60,.88,.7);
acc('30 Hz',id,30,.84,.65);
acc('100 Hz',id,100,.88,.7);
acc('units in g',ev=>ev.map(e=>({t:e.t,x:e.x/9.80665,y:e.y/9.80665,z:e.z/9.80665})),60,.88,.7);
acc('sign flipped',ev=>ev.map(e=>({t:e.t,x:-e.x,y:-e.y,z:-e.z})),60,.88,.7);
acc('clock far from zero',ev=>ev.map(e=>({t:e.t+1.7e12,x:e.x,y:e.y,z:e.z})),60,.88,.7);
// nothing should count (slow moves: squats). Quick moves (jumping jacks, "something else") can't tell a shaking phone or a brisk walk from a rep, by design.
for(const [kind,max] of [['still',0],['walk',.2],['pickup',.2],['fidget',9]]){let c=0;for(let k=0;k<20;k++)c+=run(idle(500+k,25,kind).ev,MOV.sq);ok('25 s of '+kind+' with squats open counts '+(c/20).toFixed(2)+' on average (limit '+max+')',c/20<=max)}
{let c=0;for(let k=0;k<20;k++)c+=run(idle(500+k,25,'still').ev,MOV.jj);ok('lying still with jumping jacks open counts nothing',c===0,c)}
// junk input must never throw or count
const d=RD.create({gap:1,typ:3});let bad=0;[[null,1,2,3],[1,null,2,3],[NaN,1,2,3],['a',1,2,3],[1,2,3,-5],[1,2,3,NaN],[1,2,3,undefined]].forEach(a=>{try{bad+=d.feed(a[1],a[2],a[3],a[0]===null?undefined:a[0])||0}catch(e){bad+=100}});ok('bad readings are ignored without throwing',bad===0,bad);
// a long gap (screen off, tab hidden) restarts cleanly and keeps counting afterwards
{const tr=trace({ex:'curl_hand',seed:5,reps:10}),dd=RD.create(MOV.cu);let n=0;const half=Math.floor(tr.ev.length/2);for(let i=0;i<tr.ev.length;i++){const e=tr.ev[i];n+=dd.feed(e.x,e.y,e.z,e.t+(i>=half?30000:0))}
 ok('30 s hole in the middle of a set: still counts both halves',n>=7&&n<=12,n)}
console.log(fails?'FAILED '+fails:'ALL PASS');process.exit(fails?1:0);
