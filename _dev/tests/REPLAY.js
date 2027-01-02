// Replay a motion file saved from the app (Count reps with motion > Motion file on > Save motion file) through the shipped detector.
// usage: node REPLAY.js motion-20261229-1524.json [more files]    (APP=path/to/index.html to use another build)
// Prints, for every set: the move, the true count (the number you fixed it to before tapping Next), what the app counted live, and what this build counts on the same readings.
const fs=require('fs'),vm=require('vm');
const html=fs.readFileSync(process.env.APP||'/home/claude/app/logbook/index.html','utf8');
const a=html.indexOf('/* REPDET:BEGIN */'),b=html.indexOf('/* REPDET:END */');
const ctx={Math,Date,console};ctx.window=ctx;vm.createContext(ctx);vm.runInContext(html.slice(a,b),ctx);
const files=process.argv.slice(2);if(!files.length){console.log('usage: node REPLAY.js <motion file.json> ...');process.exit(1)}
let tot=0,within=0;
for(const f of files){const F=JSON.parse(fs.readFileSync(f,'utf8'));console.log('\n'+f+'  build '+F.app+'  '+(F.ua||'').slice(0,90));
 F.sets.forEach((L,i)=>{const d=ctx.RepDet.create(L.prior||{});const times=[];let n=0;for(const q of L.ev){const k=d.feed(q[1],q[2],q[3],L.t0+q[0]);for(let j=0;j<k;j++)times.push(+(q[0]/1000).toFixed(1));n+=k}
  const live=(L.counts||[]).reduce((s,q)=>s+q[1],0),adj=(L.taps||[]).reduce((s,q)=>s+q[1],0);
  const dur=L.end/1000, hz=L.hz;
  console.log('set '+(i+1)+' '+(L.name||L.move)+': true '+L.final+' | live '+live+' (you adjusted '+(adj>=0?'+':'')+adj+') | replay '+n+' | '+dur.toFixed(0)+' s at '+hz+' Hz | engine '+L.engine);
  console.log('   counted at: '+times.join(' '));
  if(L.taps&&L.taps.length)console.log('   you tapped at: '+L.taps.map(q=>(q[0]/1000).toFixed(1)+'s '+(q[1]>0?'+':'-')).join(' '));
  tot++;if(Math.abs(n-L.final)<=1)within++});}
console.log('\nreplay within 1 rep of the true count: '+within+' of '+tot+' sets');
