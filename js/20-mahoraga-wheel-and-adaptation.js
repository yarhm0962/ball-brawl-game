/* ===== v21.14 MAHORAGA - 3D Wheel of Dharma + ADAPTATION PASSIVE =====
   Fighter id is MIMIC (display name MAHORAGA).
   PASSIVE "Adaptation": every time Mahoraga is hit, there is a 30% chance he ADAPTS to that attack. The wheel above his head spins up and flashes, and from then on
   that attack (or ability) deals no damage to him for the rest of the match. The hit that triggers the adaptation still lands.
   What counts as "one attack": the attacker + (basic attack | the special/ultimate it is casting, by name). Damage-over-time ticks are cancelled once he has adapted to any ability of that attacker.
   Hooks: js/12 hurt() calls BBMAH.hit(a,e,d,o) (return true = no damage), body() calls BBMAH.body(cx,f,r) before the sprite is drawn, stageDraw() calls BBMAH.stage(...).
   BBMAH.wheel(g,x,y,r,s) draws the wheel anywhere (used by the ultimate aura, cinematic and Dharma special in js/04, js/14, js/17). r = ball radius, s = {ang,lit,glow,flash,form,spin,alpha,K,roll,pulse}.
   v21.14: the wheel is a lit, perspective-projected 3D object (see the block below). BBMAH.pose(f) / BBMAH.holding(f) let js/21's sword rig lean the body and hide the plain hand circles while he holds the blade (js/12 body() calls them). */
(()=>{
const A=window.BBAPI;if(!A||!A.RS)return;
const TAU=Math.PI*2,CHANCE=.30,NAME='MIMIC';
const isMah=f=>!!f&&f.di!=null&&!!A.RS[f.di]&&A.RS[f.di].name===NAME;
const st=f=>f.mwd||(f.mwd={set:new Set(),n:0,ang:Math.random()*TAU,spin:0,flash:0,pulse:0,lt:null,nt:-9});

/* ---------- the wheel (v21.14): a real 3D object, projected with perspective ----------
   Gold dharma wheel: a faceted bevelled ring, 8 spokes that pass through it and end in handle spheres, a raised hub dome on a hub plate, and a boss on the ring at every spoke.
   Geometry is built in 3D (x right, y up, z toward the viewer), tilted down by the camera elevation (s.K = sin of it), rolled by s.roll and drawn back-to-front with perspective, so the near
   side of the wheel is larger and lower than the far side. Every face / tube / sphere is lit by one fixed light (upper left, front) with a specular glint, so metal reads as metal while it spins. */
const clamp=(v,a,b)=>v<a?a:v>b?b:v;
const L3=(()=>{const x=-.42,y=.74,z=.52,m=Math.hypot(x,y,z);return[x/m,y/m,z/m]})();
const HV=(()=>{const x=L3[0],y=L3[1],z=L3[2]+1,m=Math.hypot(x,y,z);return[x/m,y/m,z/m]})();
const PAL={n:{d:[46,23,4],m:[192,128,30],l:[252,216,122]},f:{d:[108,72,16],m:[238,192,84],l:[255,247,208]}};
const INK='#1d1105';
const rgb=c=>'rgb('+(c[0]|0)+','+(c[1]|0)+','+(c[2]|0)+')';
function shade(pal,nx,ny,nz,gl){
 const df=Math.max(0,nx*L3[0]+ny*L3[1]+nz*L3[2]),sp=Math.pow(Math.max(0,nx*HV[0]+ny*HV[1]+nz*HV[2]),gl||34),t=clamp(.1+.72*df+.14*(.5+.5*ny),0,1);
 let c;if(t<.55){const u=t/.55;c=[pal.d[0]+(pal.m[0]-pal.d[0])*u,pal.d[1]+(pal.m[1]-pal.d[1])*u,pal.d[2]+(pal.m[2]-pal.d[2])*u]}
 else{const u=(t-.55)/.45;c=[pal.m[0]+(pal.l[0]-pal.m[0])*u,pal.m[1]+(pal.l[1]-pal.m[1])*u,pal.m[2]+(pal.l[2]-pal.m[2])*u]}
 const w=sp*.9;return rgb([c[0]+(255-c[0])*w,c[1]+(255-c[1])*w,c[2]+(255-c[2])*w])}
/* lit sphere: highlight sits on the light side, dark rim opposite, soft additive glow when "lit" */
function ball(g,x,y,rad,pal,lit){
 if(rad<.6)return;
 if(lit>0){g.save();g.globalCompositeOperation='lighter';const q=rad*2.5,gr=g.createRadialGradient(x,y,rad*.5,x,y,q);gr.addColorStop(0,'rgba(255,214,120,'+(.55*Math.min(1,lit))+')');gr.addColorStop(1,'rgba(255,200,80,0)');g.fillStyle=gr;g.beginPath();g.arc(x,y,q,0,TAU);g.fill();g.restore()}
 const fx=x+L3[0]*rad*.46,fy=y-L3[1]*rad*.46,gr=g.createRadialGradient(fx,fy,rad*.04,x,y,rad*1.04);
 gr.addColorStop(0,'rgb(255,252,236)');gr.addColorStop(.2,rgb(pal.l));gr.addColorStop(.58,rgb(pal.m));gr.addColorStop(1,rgb(pal.d));
 g.fillStyle=gr;g.strokeStyle=INK;g.lineWidth=Math.max(.8,rad*.12);g.beginPath();g.arc(x,y,rad,0,TAU);g.fill();g.stroke();
 g.fillStyle='rgba(255,255,255,.9)';g.beginPath();g.ellipse(fx-L3[0]*rad*.05,fy+L3[1]*rad*.02,rad*.2,rad*.13,-.6,0,TAU);g.fill();
 if(lit>0){g.save();g.globalCompositeOperation='lighter';g.fillStyle='rgba(255,236,170,'+(.24*Math.min(1,lit))+')';g.beginPath();g.arc(x,y,rad*.86,0,TAU);g.fill();g.restore()}}
/* lit cylinder between two projected points (a: view-space axis, w0/w1: screen widths) */
function tube(g,p0,p1,w0,w1,pal){
 const dx=p1.x-p0.x,dy=p1.y-p0.y,len=Math.hypot(dx,dy);if(len<.3)return;
 const ax=p1.v[0]-p0.v[0],ay=p1.v[1]-p0.v[1],az=p1.v[2]-p0.v[2],am=Math.hypot(ax,ay,az)||1,a=[ax/am,ay/am,az/am],dl=L3[0]*a[0]+L3[1]*a[1]+L3[2]*a[2];
 let lx=L3[0]-dl*a[0],ly=L3[1]-dl*a[1],lz=L3[2]-dl*a[2];const lm=Math.hypot(lx,ly,lz)||1;lx/=lm;ly/=lm;lz/=lm;
 const w=(w0+w1)/2,col=shade(pal,lx,ly,lz,26),hx=lx*w*.2,hy=-ly*w*.2;
 g.lineCap='round';
 g.strokeStyle=INK;g.lineWidth=w+2.2;g.beginPath();g.moveTo(p0.x,p0.y);g.lineTo(p1.x,p1.y);g.stroke();
 g.strokeStyle=shade(pal,-lx*.6,-ly*.6,.3,10);g.lineWidth=w;g.beginPath();g.moveTo(p0.x,p0.y);g.lineTo(p1.x,p1.y);g.stroke();
 g.strokeStyle=col;g.lineWidth=w*.66;g.beginPath();g.moveTo(p0.x+hx*.5,p0.y+hy*.5);g.lineTo(p1.x+hx*.5,p1.y+hy*.5);g.stroke();
 g.strokeStyle='rgba(255,250,225,.85)';g.lineWidth=Math.max(.7,w*.2);g.beginPath();g.moveTo(p0.x+hx,p0.y+hy);g.lineTo(p1.x+hx,p1.y+hy);g.stroke()}
const PROF=(a,b)=>[[a,-b*.55],[a,b*.55],[a*.55,b],[-a*.55,b],[-a,b*.55],[-a,-b*.55]],FN=[[1,0],[.62,.78],[0,1],[-.62,.78],[-1,0]];
function core(g,X,Y,r,s,ang,mode){
 const Kv=s.kv!=null?s.kv:s.K==null?.6:clamp(.42+(s.K-.3)*.62,.4,.8),ce=Math.sqrt(1-Kv*Kv),se=Kv,roll=s.roll==null?0:s.roll,cr=Math.cos(roll),sr=Math.sin(roll);
 const Rw=.82*r,D=Rw*4.8,form=!!s.form,pal=form?PAL.f:PAL.n,lit=s.lit||0,pul=s.pulse||0,t=s.t||0,full=mode===0;
 const ln=s.lean==null?0:s.lean,lc=Math.cos(ln),ls=Math.sin(ln);
 const V=(ax,ay,pz)=>{const px=ax*lc-ay*ls,py=ax*ls+ay*lc,yu=py*ce-pz*se,zd=pz*ce+py*se;return[px*cr-yu*sr,px*sr+yu*cr,zd]};
 const Pj=v=>{const k=D/(D-v[2]);return{x:X+v[0]*k,y:Y-v[1]*k,z:v[2],k,v}};
 const P=(px,py,pz)=>Pj(V(px,py,pz));
 const ra=.075*r,rb=.06*r,prof=PROF(ra,rb),N=A.QL>1?clamp(Math.round(r*.5)+28,36,76):24,SR=.155*Rw,items=[];
 /* --- ring: two blocks (far half, near half), each drawn as an ink pass then lit faces --- */
 if(full){
  const rows=[];for(let i=0;i<=N;i++){const th=i*TAU/N,c=Math.cos(th),n=Math.sin(th);rows.push(prof.map(q=>P((Rw+q[0])*c,q[1],(Rw+q[0])*n)))}
  const segs=[];for(let i=0;i<N;i++){const th=(i+.5)*TAU/N,c=Math.cos(th),n=Math.sin(th);segs.push({i,c,n,z:n*ce})}
  const block=(list,z)=>items.push({z,d:()=>{
   list.sort((p,q)=>p.z-q.z);
   g.lineJoin='round';g.fillStyle=INK;g.strokeStyle=INK;g.lineWidth=Math.max(1.6,r*.075);
   for(const sg of list){const A0=rows[sg.i],A1=rows[sg.i+1];for(let f=0;f<5;f++){const nv=V(FN[f][0]*sg.c,FN[f][1],FN[f][0]*sg.n);if(nv[2]<=-.03)continue;g.beginPath();g.moveTo(A0[f].x,A0[f].y);g.lineTo(A0[f+1].x,A0[f+1].y);g.lineTo(A1[f+1].x,A1[f+1].y);g.lineTo(A1[f].x,A1[f].y);g.closePath();g.fill();g.stroke()}}
   g.lineWidth=.8;
   for(const sg of list){const A0=rows[sg.i],A1=rows[sg.i+1];for(let f=0;f<5;f++){const nv=V(FN[f][0]*sg.c,FN[f][1],FN[f][0]*sg.n);if(nv[2]<=-.03)continue;const col=shade(pal,nv[0],nv[1],nv[2],44);g.fillStyle=col;g.strokeStyle=col;g.beginPath();g.moveTo(A0[f].x,A0[f].y);g.lineTo(A0[f+1].x,A0[f+1].y);g.lineTo(A1[f+1].x,A1[f+1].y);g.lineTo(A1[f].x,A1[f].y);g.closePath();g.fill();g.stroke()}}}});
  block(segs.filter(q=>q.n<0),-Rw*ce*.7);block(segs.filter(q=>q.n>=0),Rw*ce*.7)}
 /* --- spokes, handles, spheres --- */
 const hubH=.075*r,hub=P(0,hubH,0),hubR=(.2*Rw+SR*.35)*hub.k;
 const bosses=[];
 for(let i=0;i<8;i++){
  const a=ang+i*TAU/8,c=Math.cos(a),n=Math.sin(a),on=(i<lit?1:0)*(.75+.25*Math.sin(t*6+i))+pul*.5;
  const q0=P(c*.16*Rw,hubH*.9,n*.16*Rw),q1=P(c*(Rw-ra),rb*.4,n*(Rw-ra)),q2=P(c*(Rw+ra),rb*.4,n*(Rw+ra)),q3=P(c*Rw*1.42,rb*.3,n*Rw*1.42),qb=P(c*Rw*1.16,rb*.3,n*Rw*1.16),qt=P(c*Rw,rb*1.1,n*Rw);
  const sw=Math.max(1.6,.075*r);
  items.push({z:(q0.z+q1.z)/2,d:()=>tube(g,q0,q1,sw*q0.k,sw*q1.k,pal)});
  if(full||mode===1)items.push({z:(q2.z+q3.z)/2-.01,d:()=>{tube(g,q2,q3,sw*1.05*q2.k,sw*1.05*q3.k,pal);ball(g,qb.x,qb.y,SR*.42*qb.k,pal,0)}});
  items.push({z:q3.z,d:()=>ball(g,q3.x,q3.y,SR*q3.k,pal,on)});
  bosses.push({p:qt,on})}
 if(full){
  const plate=[];for(let i=0;i<24;i++){const a=i*TAU/24;plate.push(P(Math.cos(a)*.34*Rw,0,Math.sin(a)*.34*Rw))}
  items.push({z:hub.z-.05,d:()=>{g.fillStyle=shade(pal,...V(0,1,0),20);g.strokeStyle=INK;g.lineWidth=Math.max(1,r*.05);g.beginPath();plate.forEach((p,i)=>i?g.lineTo(p.x,p.y):g.moveTo(p.x,p.y));g.closePath();g.fill();g.stroke()}});
  items.push({z:hub.z,d:()=>ball(g,hub.x,hub.y,hubR,pal,lit>0?.5:0)})}
 items.sort((p,q)=>p.z-q.z);for(const it of items)it.d();
 if(full)for(const b of bosses)ball(g,b.p.x,b.p.y,SR*.5*b.p.k,pal,b.on*.6);
 return{P,V,Rw,Kv}}
function wheel(g,x,y,r,s){
 s=s||{};s.t=s.t==null?performance.now()/1000:s.t;
 const ga=g.globalAlpha,al=s.alpha==null?1:s.alpha,form=!!s.form,gl=Math.max(0,Math.min(1,s.glow||0)),fl=Math.max(0,Math.min(1,s.flash||0)),ang=s.ang||0;
 g.save();g.lineJoin='round';
 const roll=s.roll==null?0:s.roll,Kv=s.kv!=null?s.kv:s.K==null?.6:clamp(.42+(s.K-.3)*.62,.4,.8);
 if(gl>0||form||fl>0){g.globalAlpha=ga*al;g.globalCompositeOperation='lighter';const q=r*(1.6+fl*.8),gr=g.createRadialGradient(x,y,r*.2,x,y,q);const k=.1*gl+(form?.1:0)+.5*fl;gr.addColorStop(0,'rgba(255,214,110,'+k+')');gr.addColorStop(1,'rgba(255,190,70,0)');g.fillStyle=gr;g.beginPath();g.ellipse(x,y,q,q*Math.min(1,.4+Kv*.7),roll,0,TAU);g.fill();g.globalCompositeOperation='source-over'}
 if((s.spin||0)>5){for(let j=3;j>=1;j--){g.globalAlpha=ga*al*(.22-.045*j);core(g,x,y,r,s,ang-j*Math.min(.5,(s.spin||0)*.022),1)}}
 g.globalAlpha=ga*al;const C=core(g,x,y,r,s,ang,0);
 if(fl>0){g.globalCompositeOperation='lighter';g.strokeStyle='rgba(255,236,170,'+(.8*fl)+')';g.lineWidth=Math.max(1.5,r*.07)*fl+1;flatRing(g,C,x,y,C.Rw*(.84+(1-fl)*1.6),r);g.stroke()}
 g.restore()}
/* path of a circle lying in the wheel's plane (for pulses and flashes); the caller strokes it */
function flatRing(g,C,x,y,rad,r){
 const D=C.Rw*4.8;g.beginPath();for(let i=0;i<=40;i++){const a=i*TAU/40,v=C.V(Math.cos(a)*rad,0,Math.sin(a)*rad),k=D/(D-v[2]);const px=x+v[0]*k,py=y-v[1]*k;i?g.lineTo(px,py):g.moveTo(px,py)}}
function ringPulse(g,x,y,r,s,rad){s=s||{};const ln=s.lean==null?0:s.lean,lc=Math.cos(ln),ls=Math.sin(ln),Kv=s.kv!=null?s.kv:s.K==null?.6:clamp(.42+(s.K-.3)*.62,.4,.8),ce=Math.sqrt(1-Kv*Kv),se=Kv,roll=s.roll==null?0:s.roll,cr=Math.cos(roll),sr=Math.sin(roll),D=.82*r*4.8;
 g.beginPath();for(let i=0;i<=40;i++){const a=i*TAU/40,ax=Math.cos(a)*rad,pz=Math.sin(a)*rad,px=ax*lc,py=ax*ls,yu=py*ce-pz*se,zd=pz*ce+py*se,vx=px*cr-yu*sr,vy=px*sr+yu*cr,k=D/(D-zd);const X=x+vx*k,Y=y-vy*k;i?g.lineTo(X,Y):g.moveTo(X,Y)}}

/* ---------- per-fighter state: baseline slow spin, burst on adaptation ---------- */
function tick(f){
 const s=st(f),t=A.G.t||0;let dt=s.lt==null?0:t-s.lt;s.lt=t;dt=Math.max(0,Math.min(.1,dt));
 s.ang+=((f.tf>0?1.5:.75)+s.spin)*dt;s.spin*=Math.exp(-2.4*dt);if(s.spin<.05)s.spin=0;
 s.flash=Math.max(0,s.flash-dt*1.5);s.pulse=Math.max(0,s.pulse-dt*3.2);
 return s}
function body(g,f,r){
 if(!isMah(f))return;
 tick(f)}
/* v2.9.7: the wheel is an OVERLAY on his body: front-facing (kv ~ edge-on to the camera elevation), floating above his head and drawn AFTER the sprite (js/12 calls BBMAH.over). */
function over(g,f,r){
 if(!isMah(f))return;
 const s=st(f),t=A.G.t||0;
 if(s.hideT>t)return;/* the big ultimate wheel is on screen */
 wheel(g,0,-r*1.5+Math.sin(t*2.1)*r*.05,r*1.12,{ang:s.ang,lit:Math.min(8,s.n),glow:Math.min(1,s.n/8)*.6+(f.tf>0?.4:0),flash:s.flash,pulse:s.pulse,form:f.tf>0,spin:s.spin,t,kv:.33,lean:0,alpha:1})}
function stage(g,cx,top,r,form){const t=performance.now()/1000;wheel(g,cx,top-r*.62,r,{ang:t*(form?1.5:.75),glow:form?1:.25,form:!!form,t,K:.5,lean:-.06,roll:0})}

/* ---------- sword rig registry (js/21 registers the active swing; js/12 asks for the body pose) ---------- */
function rigOf(f){const s=f&&f.mwd,r=s&&s.rig;if(!r)return null;const e=r.eff;if(!e||e.dead||r.G!==A.G||(e.t-(e.dl||0))>=e.dur){s.rig=null;return null}return r}
const holding=f=>!!rigOf(f);
function pose(f){const r=rigOf(f);if(!r)return null;return r.pose(Math.max(0,r.eff.t-(r.eff.dl||0)))}
function setRig(f,eff,poseFn){st(f).rig={eff,pose:poseFn,G:A.G}}

/* ---------- the passive ---------- */
function hit(a,e,d,o){
 if(!isMah(e)||!a||a===e||e.hp<=0||A.G.over)return false;
 o=o||{};const s=st(e),id=a.di!=null?a.di:'x',G=A.G;
 if(o.dot){for(const k of s.set)if(k.indexOf(id+'|')===0&&k!==id+'|basic')return true;return false}
 const key=id+'|'+(o.pu?'basic':(a.cn||('abil:'+(o.th||'x'))));
 if(s.set.has(key)){
  s.pulse=1;
  if((G.t||0)-s.nt>.4){s.nt=G.t||0;A.pop(e.x,e.y-e.r-52,'ADAPTED','#ffe08a',17);A.pt(e.x+(a.x<e.x?-1:1)*e.r*.8,e.y-e.r,'#ffe08a',6,170,.3)}
  return true}
 if(!o.dot&&A.rn()<CHANCE){
  s.set.add(key);s.n++;s.spin=26;s.flash=1;s.pulse=1;s.nt=G.t||0;
  A.pop(e.x,e.y-e.r-56,'ADAPTED!','#ffe08a',24);
  A.ring(e.x,e.y-e.r*2.5,e.r*2.2,'#ffe08a',.45);A.pt(e.x,e.y-e.r*2.5,'#fff3b0',14,260,.5);
  try{A.SFX.big()}catch(_){}
  G.sh=Math.max(G.sh||0,5)}
 return false}

window.BBMAH={wheel,body,over,stage,hit,isMah,state:st,CHANCE,ringPulse,holding,pose,setRig};
})();
