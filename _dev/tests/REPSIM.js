/* Synthetic phone-motion generator for rep counting tests.
   Produces what devicemotion's accelerationIncludingGravity would report (device frame, m/s^2),
   for a person doing N reps of an exercise with the phone mounted somewhere on the body. */
function rng(seed){ let a=seed>>>0; return function(){ a|=0; a=a+0x6D2B79F5|0; let t=Math.imul(a^a>>>15,1|a); t=t+Math.imul(t^t>>>7,61|t)^t; return ((t^t>>>14)>>>0)/4294967296; }; }
function gauss(r){ let u=0; while(u===0) u=r(); const v=r(); return Math.sqrt(-2*Math.log(u))*Math.cos(2*Math.PI*v); }
const ease=x=>0.5*(1-Math.cos(Math.PI*Math.min(1,Math.max(0,x))));
const RAD=Math.PI/180;
/* exercise presets: displacement (m) of the phone, pitch (deg) of the body part it sits on, timing ranges (s) */
const EX={
  squat_pocket:{az:.45,th:70,te:[1.2,2.4],pb:[0,.6],tc:[.9,1.7],pt:[.2,1.0],sway:.02},
  squat_chest: {az:.45,th:14,te:[1.2,2.4],pb:[0,.6],tc:[.9,1.7],pt:[.2,1.0],sway:.04},
  pushup_back: {az:.12,th:5, te:[.8,1.7],pb:[0,.3],tc:[.8,1.5],pt:[0,.4],sway:.01},
  pushup_band: {az:.25,th:7, te:[.8,1.7],pb:[0,.3],tc:[.8,1.5],pt:[0,.4],sway:.01},
  situp_chest: {az:.25,th:55,te:[1.0,2.0],pb:[0,.5],tc:[1.0,2.0],pt:[0,.7],sway:.02},
  curl_hand:   {az:.08,th:115,te:[1.2,2.2],pb:[0,.3],tc:[.8,1.5],pt:[.1,.6],sway:.02},
  pullup_arm:  {az:.5,th:8,te:[1.4,2.6],pb:[.2,.6],tc:[.8,1.6],pt:[.4,1.0],sway:.06},
  pullup_pocket:{az:.5,th:18,te:[1.4,2.6],pb:[.2,.6],tc:[.8,1.6],pt:[.4,1.0],sway:.05},
  jj_pocket:   {hop:true,az:.11,th:4,T:[.55,1.0],sway:.05},
  other_hand:  {az:.2,th:35,te:[1.0,2.0],pb:[0,.4],tc:[.9,1.6],pt:[.1,.8],sway:.03},
};
function between(r,rg){ return rg[0]+(rg[1]-rg[0])*r(); }
/* build a position/angle timeline sampled at fs (200 Hz) */
function build(opts){
  const r=rng(opts.seed), e=EX[opts.ex], fs=200;
  const lead=opts.lead==null?2+3*r():opts.lead, tail=opts.tail==null?5:opts.tail;
  const reps=opts.reps, tempoSkew=opts.skew||1;
  const evs=[]; let t=lead; const marks=[];
  const fatigue=opts.fatigue==null?(.1+.15*r()):opts.fatigue;
  const base={te:between(r,e.te||[1,1]),pb:between(r,e.pb||[0,0]),tc:between(r,e.tc||[1,1]),pt:between(r,e.pt||[0,0]),T:e.T?between(r,e.T):0};
  for(let i=0;i<reps;i++){
    const f=1+fatigue*i/Math.max(1,reps-1), j=()=>1+.08*gauss(r);
    let seg;
    if(e.hop){ const T=base.T*tempoSkew*f*j(); seg={T,te:T,pb:0,tc:0,pt:0}; }
    else { seg={te:base.te*tempoSkew*f*j(),pb:base.pb*j(),tc:base.tc*tempoSkew*f*j(),pt:base.pt*j()}; seg.T=seg.te+seg.pb+seg.tc+seg.pt; }
    const amp=1+.12*gauss(r);
    evs.push({t0:t,seg,amp}); marks.push(t); t+=seg.T;
  }
  const end=t+tail, n=Math.ceil(end*fs);
  const s=new Float64Array(n), z=new Float64Array(n), hx=new Float64Array(n), imp=new Float64Array(n);
  for(const ev of evs){
    const {seg,amp}=ev; const i0=Math.round(ev.t0*fs), i1=Math.min(n,Math.round((ev.t0+seg.T)*fs));
    for(let i=i0;i<i1;i++){
      const tt=i/fs-ev.t0; let v;
      if(e.hop){ const p=tt/seg.T; v=Math.sin(Math.PI*p); v=v*v; }
      else if(tt<seg.te) v=ease(tt/seg.te);
      else if(tt<seg.te+seg.pb) v=1;
      else if(tt<seg.te+seg.pb+seg.tc) v=1-ease((tt-seg.te-seg.pb)/seg.tc);
      else v=0;
      s[i]=v*amp;
      if(e.hop){ const p=tt/seg.T; hx[i]=e.sway*Math.sin(2*Math.PI*p)*amp; }
      else hx[i]=e.sway*Math.sin(Math.PI*v)*amp*(r()<0?1:1);
    }
    if(e.hop){ const ii=Math.round((ev.t0+seg.T)*fs); for(let k=-8;k<=8;k++){ if(ii+k>=0&&ii+k<n) imp[ii+k]+=(7+7*r())*Math.exp(-(k*k)/18)*amp; } }
  }
  return {fs,n,s,hx,imp,marks,lead,end,e,r,reps,evs};
}
function lpf(x,fs,fc){ const a=Math.exp(-2*Math.PI*fc/fs); const y=new Float64Array(x.length); let p=x[0]; for(let i=0;i<x.length;i++){ p=a*p+(1-a)*x[i]; y[i]=p; } return y; }
function d2(x,fs){ const y=new Float64Array(x.length); for(let i=1;i<x.length-1;i++) y[i]=(x[i+1]-2*x[i]+x[i-1])*fs*fs; return y; }
function rotX(a){ const c=Math.cos(a),s=Math.sin(a); return [[1,0,0],[0,c,-s],[0,s,c]]; }
function randRot(r){ // uniform-ish random rotation matrix via random axis-angle
  let ax=[gauss(r),gauss(r),gauss(r)]; const n=Math.hypot(...ax); ax=ax.map(v=>v/n); const an=r()*2*Math.PI, c=Math.cos(an), s=Math.sin(an), C=1-c, [x,y,z]=ax;
  return [[c+x*x*C,x*y*C-z*s,x*z*C+y*s],[y*x*C+z*s,c+y*y*C,y*z*C-x*s],[z*x*C-y*s,z*y*C+x*s,c+z*z*C]]; }
function mv(M,v){ return [M[0][0]*v[0]+M[0][1]*v[1]+M[0][2]*v[2],M[1][0]*v[0]+M[1][1]*v[1]+M[1][2]*v[2],M[2][0]*v[0]+M[2][1]*v[1]+M[2][2]*v[2]]; }
/* produce device events [{t,x,y,z}] at ~hz with timing jitter */
function trace(opts){
  const T=build(opts), {fs,n,r,e}=T; const noise=opts.noise==null?.05+.08*r():opts.noise;
  const zpos=new Float64Array(n), hpos=new Float64Array(n), th=new Float64Array(n);
  for(let i=0;i<n;i++){ zpos[i]=-e.az*T.s[i]; hpos[i]=T.hx[i]; th[i]=e.th*RAD*T.s[i]*(e.hop?.2:1); }
  const zs=lpf(zpos,fs,15), hs=lpf(hpos,fs,15), az=d2(zs,fs), ah=d2(hs,fs);
  const Q=opts.Q||randRot(r); const mount=[1,0,0][0];
  // fidgets: random bursts
  const fid=new Float64Array(n*3); const nf=opts.fidgets==null?Math.floor((T.end/12)*r()*2):opts.fidgets;
  for(let k=0;k<nf;k++){ const c=Math.floor(r()*n), w=Math.floor((.3+.6*r())*fs), amp=1+2.5*r(), dir=[gauss(r),gauss(r),gauss(r)]; const dn=Math.hypot(...dir)||1;
    for(let i=Math.max(0,c-w);i<Math.min(n,c+w);i++){ const ww=Math.sin(Math.PI*(i-c+w)/(2*w)); for(let a=0;a<3;a++) fid[i*3+a]+=amp*ww*Math.sin(2*Math.PI*(3+4*r())*i/fs)*dir[a]/dn; } }
  // slow orientation drift
  let dr=[0,0,0]; const out=[]; const hz=opts.hz||60; let tt=0;
  const tremF=8+4*r(), tremA=.03+.1*r(), tremP=r()*6.28;
  const drift=new Float64Array(n); let dv=0; for(let i=0;i<n;i++){ dv+=gauss(r)*.0004; drift[i]=dv; }
  while(tt<T.end){
    const i=Math.min(n-1,Math.floor(tt*fs)); const a_world=[ah[i]+0, 0, az[i]+T.imp[i]]; // lateral x, up z
    const R=rotX(th[i]+drift[i]*.3);
    const g=[a_world[0], a_world[1], 9.80665+a_world[2]]; // specific force in world (what an accelerometer measures)
    const body=mv([[1,0,0],[0,Math.cos(th[i]),Math.sin(th[i])],[0,-Math.sin(th[i]),Math.cos(th[i])]],g);
    const dev=mv(Q,body);
    const tr=tremA*Math.sin(2*Math.PI*tremF*tt+tremP);
    out.push({t:Math.round(tt*1000+(opts.t0||0)), x:dev[0]+noise*gauss(r)+tr+fid[i*3], y:dev[1]+noise*gauss(r)+fid[i*3+1], z:dev[2]+noise*gauss(r)+fid[i*3+2]});
    tt+=(1/hz)*(1+.04*gauss(r)); }
  return {ev:out,truth:opts.reps,marks:T.marks,lead:T.lead,end:T.end};
}
/* negative traces: nothing that should count */
function idle(seed,secs,kind){
  const r=rng(seed), out=[]; const Q=randRot(r); let tt=0; const hz=60; const noise=.03+.05*r();
  const wf=1.6+.5*r(), wa=2.5+2.5*r();
  while(tt<secs){ let a=[0,0,9.80665];
    if(kind==='walk'){ a=[0.8*Math.sin(2*Math.PI*wf*tt*.5)*wa*.3, .6*Math.sin(2*Math.PI*wf*tt+1)*wa*.3, 9.80665+wa*Math.sin(2*Math.PI*wf*tt)]; }
    else if(kind==='fidget'){ const ph=Math.floor(tt/3); const rr=rng(seed*7+ph); if(rr()<.5){ const f=.5+rr()*2; a=[1.5*Math.sin(2*Math.PI*f*tt),1.2*Math.sin(2*Math.PI*f*tt+1),9.80665+.8*Math.sin(2*Math.PI*f*tt+2)]; } }
    else if(kind==='pickup'){ const x=tt/secs; const ang=Math.PI/2*ease(Math.min(1,x*3))*(x<.8?1:1-ease((x-.8)*5)); a=[0, 9.80665*Math.sin(ang)+(x<.3?2*Math.sin(tt*9):0), 9.80665*Math.cos(ang)]; }
    const d=mv(Q,a); out.push({t:Math.round(tt*1000),x:d[0]+noise*gauss(r),y:d[1]+noise*gauss(r),z:d[2]+noise*gauss(r)}); tt+=(1/hz)*(1+.04*gauss(r)); }
  return {ev:out,truth:0};
}
module.exports={rng,gauss,EX,trace,idle,randRot};
