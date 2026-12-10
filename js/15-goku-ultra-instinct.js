/* ===== v16.6 GOKU - ULTRA INSTINCT (Tournament of Power, Goku vs Jiren) =====
   While GOKU is transformed (MUI GOKU) his Special and Ultimate are REPLACED by their Ultra Instinct versions, and he gets a new look + a passive.
   Everything is drawn in code (no image files). It plugs into the existing engine through window.BBSIG (js/13) and window.BBAPI (js/12):
     - js/12 calls BBGOKU.on(f) when the form starts and BBGOKU.off(f) when it ends (swaps f.K.s / f.K.u),
       BBGOKU.dodge(...) from hurt() (autonomous dodge), BBGOKU.aura(...) from aura() (silver flame aura), BBGOKU.cine(...) in the transform cinematic.
   CANON REFERENCE (Dragon Ball Super eps 129-130, Goku vs Jiren):
     - Autonomous dodging: Goku weaves through Jiren's barrage and leaves afterimages.
     - Jiren's Power Impact: Goku appears with the blast in his hand and crushes it.
     - Standing flurry: the body strikes by itself; the first blows in the series to cause real explosions on contact. A hard hit to the chest/stomach.
     - Kamehameha: Goku meets Jiren's blast with one and the final huge Kamehameha drives Jiren into the rubble.
     - Power release looks like a galaxy-like nebula; silver aura, silver eyes.
   TUNING: edit UIK below (T = total damage budget of the move, before the form multipliers) and the PASSIVE numbers. */
(()=>{
const S=window.BBSIG,A=window.BBAPI;if(!S||!S.X||!A||!A.KIT||!A.KIT.GOKU)return;
const {add,hitAt,after,lock,shake,gl,add_,ringP,bolt,text,star,fistP,R,tgt,cl,VW,GY,TAU,sg}=S.X;
const SIL='#dfe9ff',BLU='#8fb8ff',VIO='#b8a6ff',CYN='#a6e8ff';
const tone=(...a)=>{try{A.tone(...a)}catch(e){}};
const isGoku=f=>f&&f.di!=null&&A.RS[f.di]&&A.RS[f.di].name==='GOKU'&&!f.boss;

/* ---------- the two Ultra Instinct moves (same shape the other signature moves use: {k:'sig', sg:<handler>, T:<damage budget>}) ---------- */
const UIK={
 s:{k:'sig',sg:'uiBarrage',T:145,nm:'Instinct Barrage',c:SIL,rg:[0,560],pose:'ui',d:28},
 u:{k:'sig',sg:'uiKame',T:510,nm:'Ultra Instinct Kamehameha',c:'#e6f0ff',rg:[0,780],pose:'ui',d:80}
};
const PASSIVE={chance:.88,lowHpBonus:.09,cooldown:.4,ghostTime:.3,kiGain:5,gap:14};   /* autonomous dodge: blinks BEHIND the attacker. gap = px between the two bodies after the blink */   /* autonomous dodge */

/* ============================== painters ============================== */
/* translucent silver afterimage of a ball fighter (soft body + hair spikes) */
function ghost(cx,x,y,r,a,col){
 cx.save();cx.translate(x,y);
 const g=cx.createRadialGradient(0,0,r*.15,0,0,r*1.2);g.addColorStop(0,'#e4edff');g.addColorStop(.55,col);g.addColorStop(1,col+'00');
 cx.globalAlpha=a*.9;cx.fillStyle=g;cx.beginPath();cx.arc(0,0,r*1.2,0,TAU);cx.fill();
 cx.globalAlpha=a;cx.fillStyle='#e4edff';
 for(let i=-2;i<=2;i++){const an=-Math.PI/2+i*.4,L=r*(1.6-Math.abs(i)*.14);cx.beginPath();cx.moveTo(Math.cos(an-.17)*r*.9,Math.sin(an-.17)*r*.9);cx.lineTo(Math.cos(an)*L,Math.sin(an)*L);cx.lineTo(Math.cos(an+.17)*r*.9,Math.sin(an+.17)*r*.9);cx.fill()}
 cx.restore()}
/* one flame tongue pointing up (-y) from the origin */
function tongue(cx,len,w,sway,col,a){cx.globalAlpha=a;cx.fillStyle=col;cx.beginPath();cx.moveTo(-w,0);cx.quadraticCurveTo(-w*.8+sway*.4,-len*.55,sway,-len);cx.quadraticCurveTo(w*.8+sway*.4,-len*.55,w,0);cx.closePath();cx.fill()}
/* spiral galaxy seen at a slant: the "power released like a nebula" look of ep 129 */
function nebula(cx,x,y,R0,t,a){
 gl(cx,x,y,R0*.55,VIO,a*.16);gl(cx,x,y,R0*.22,'#ffffff',a*.2);
 for(let arm=0;arm<3;arm++)for(let i=0;i<34;i++){
  const u=i/34,an=arm*TAU/3+u*3.2+t*1.4,rr=R0*(.08+u*.92),px=x+Math.cos(an)*rr,py=y+Math.sin(an)*rr*.5,s=1.5+(1-u)*3.2;
  cx.globalAlpha=a*(1-u*.7)*(.45+.55*R(i+arm*40,Math.floor(t*6)));cx.fillStyle=u<.35?'#ffffff':(arm%2?'#9fc2ff':'#c6b4ff');cx.fillRect(px-s/2,py-s/2,s,s)}
 cx.globalAlpha=1}
/* silver "exchange explosion": in the anime these blows caused real explosions when they met */
function boom(x,y,r,big){
 add({dur:big?.5:.3,dr:(cx,e,u,k)=>{add_(cx,1);const q=1-k;
  gl(cx,x,y,r*(.4+.6*k),'#ffffff',q*(big?.38:.2));gl(cx,x,y,r*(.6+.8*k),'#9fc2ff',q*.2);ringP(cx,x,y,r*(.3+1.4*k),5*q+1,'#ffffff',q);
  cx.fillStyle='#ffffff';cx.globalAlpha=q*(big?.9:.55);star(cx,x,y,r*.12,r*(big?.5+.4*q:.3+.25*q),big?10:7,x*.1);cx.fill();
  cx.globalAlpha=q*.8;cx.strokeStyle=SIL;cx.lineWidth=2;
  for(let i=0;i<8;i++){const an=i*TAU/8+x;cx.beginPath();cx.moveTo(x+Math.cos(an)*r*(.5+k),y+Math.sin(an)*r*(.5+k));cx.lineTo(x+Math.cos(an)*r*(1+k*1.4),y+Math.sin(an)*r*(1+k*1.4));cx.stroke()}}});
 A.pt(x,y,SIL,big?12:5,300,.4)}
/* blink: a row of fading afterimages and speed lines between two points */
function streak(f,x0,x1,y){
 add({dur:.42,dr:(cx,e,u,k)=>{add_(cx,1);const q=1-k;
  for(let i=0;i<5;i++){const p=i/4;ghost(cx,x0+(x1-x0)*p,y,f.r,q*.24*(.3+p*.7),'#bcd0ff')}
  cx.strokeStyle='#ffffff';cx.lineWidth=2;cx.lineCap='round';
  for(let i=0;i<6;i++){const yy=y-f.r*.8+i*f.r*.32;cx.globalAlpha=q*.8;cx.beginPath();cx.moveTo(x0,yy);cx.lineTo(x1,yy);cx.stroke()}}});
 A.pt(x1,y,SIL,6,220,.35)}
/* ============================== BODY POSE: real punching / catching / Kamehameha arms ==============================
   js/12 castPose() hands the whole cast pose to BBGOKU.pose() (k:'ui') and the body lunge to BBGOKU.lean(), so the arms you see are the ones that
   actually throw the punches, in sync with the hit timers. State lives in f.uiA = {mode, m0 (mode start time), a:[armL,armR punches], hv (heavy punch), cd}.
   modes: guard | release | catch | charge | fire | recover */
const OUTL='#15101a',HV={wind:.14,drive:.07,hold:.14,back:.26};
const cc=(v,a,b)=>Math.max(a,Math.min(b,v)),lp=(a,b,u)=>a+(b-a)*u,ez=u=>{u=cc(u,0,1);return 1-(1-u)*(1-u)},sm=u=>{u=cc(u,0,1);return u*u*(3-2*u)};
const pext=p=>p<=0||p>=1?0:(p<.35?ez(p/.35):1-sm((p-.35)/.65));      /* punch curve: snaps out in the first third, slower return */
const hvQ=s2=>s2<HV.wind?-ez(s2/HV.wind):s2<HV.wind+HV.drive?ez((s2-HV.wind)/HV.drive):s2<HV.wind+HV.drive+HV.hold?1:1-sm((s2-HV.wind-HV.drive-HV.hold)/HV.back);   /* -1..0 wind-up, 0..1 strike */
const HVT=HV.wind+HV.drive+HV.hold+HV.back;
function begin(f,total,mode,cd){
 f.uiA={mode:mode||'guard',m0:A.G.t,cd:cd||.65,hv:null,a:[{t0:-9,dur:.13,fx:0,fy:0},{t0:-9,dur:.13,fx:0,fy:0}]};
 add({nm:'uiPose',dur:total+.05,up:(dt,e)=>{
  if(!A.OK(f)||!f.uiA){e.dead=1;return}
  if(!f.cps||f.cps.t<=0||f.cps.k!=='ui')f.cps={k:'ui',t:.3,m:.3,c:SIL,orb:false};f.cps.t=Math.max(f.cps.t,.3)},
  end:()=>{f.uiA=null}})}
const setMode=(f,dl,m)=>after(f,dl,()=>{if(f.uiA){f.uiA.mode=m;f.uiA.m0=A.G.t}});
const heavyAt=(f,dl)=>after(f,dl,()=>{if(f.uiA)f.uiA.hv={t0:A.G.t}});
/* body lean / lunge for js/12 draw (translate, rotate, squash-stretch) */
function lean(f){
 const U=f.uiA;if(!U||!f.cps||f.cps.t<=0)return null;
 const G=A.G,t=G.t,r=f.r,d=f.f,s=t-U.m0;let lx=0,rot=0,sx=1,sy=1;
 for(let i=0;i<2;i++){const a=U.a[i],e=pext((t-a.t0)/a.dur);if(e>0){lx+=d*r*.12*e;rot+=d*(i?-1:1)*.11*e;sx+=.02*e;sy-=.015*e}}
 if(U.hv){const q=hvQ(t-U.hv.t0);if(q<0){lx+=d*r*.2*q;rot+=d*.24*q;sx+=.02*q}else if(q>0){lx+=d*r*.3*q;rot+=d*.2*q;sx+=.08*q;sy-=.05*q}}
 if(U.mode==='charge'){const p=ez(s/.3);lx+=-d*r*.1*p+Math.sin(t*70)*1.6*p;rot-=d*.1*p}
 else if(U.mode==='fire'){const p=ez(s/.1);lx+=d*r*.2*p+Math.sin(t*80)*2;rot+=d*.05*p;sx+=.05*p;sy-=.03*p}
 else if(U.mode==='release'){const w=Math.sin(t*14)*.025;sy+=w;sx-=w}
 else if(U.mode==='catch'){const p=ez(s/.15);lx+=d*r*.08*p;rot+=d*.07*p}
 return {lx,rot,sx,sy}}
/* the arms themselves, drawn in body space (origin = body centre, +x*d = facing) */
function pose(cx,f,r,d){
 const U=f.uiA;if(!U)return false;
 const G=A.G,t=G.t,n=A.RS[f.di],sk=n.skin||n.light||'#fff',s=t-U.m0,w=r*.34;
 const arm=()=>{};
 const glow=(x,y,rr,a,c)=>{cx.save();cx.globalCompositeOperation='lighter';gl(cx,x,y,rr,c||SIL,a);cx.restore()};
 const fist=(x,y,rr,g,al)=>{if(g>0)glow(x,y,rr*3.4,g*.9);cx.save();cx.globalAlpha=al==null?1:al;cx.fillStyle=sk;cx.strokeStyle=OUTL;cx.lineWidth=2;cx.beginPath();cx.arc(x,y,rr,0,TAU);cx.fill();cx.stroke();cx.restore()};
 const open=(x,y,rr)=>{cx.save();cx.fillStyle=sk;cx.strokeStyle=OUTL;cx.lineWidth=2;cx.beginPath();cx.arc(x,y,rr,0,TAU);cx.fill();cx.stroke();cx.restore()};
 /* rest positions: [shoulder, chambered fist] per arm */
 const sh=[[d*r*.62,r*.18],[d*r*.12,r*.3]],ch=[[d*r*.75,r*.78],[d*r*.2,r*.84]];
 let tip=[ch[0].slice(),ch[1].slice()],gw=[0,0],fr=[r*.4,r*.4],hand=[0,0],ghost_=[0,0];
 const sway=Math.sin(t*3.2)*r*.04;
 let orb=null;
 const m=U.mode;
 if(m==='guard'||m==='recover'){tip[0][1]+=sway;tip[1][1]-=sway;
  if(m==='recover'){const p=sm(s/.3),fa=[[d*r*1.65,r*.02],[d*r*1.6,r*.32]];for(let i=0;i<2;i++){tip[i]=[lp(fa[i][0],ch[i][0],p),lp(fa[i][1],ch[i][1],p)]}}}
 else if(m==='release'){const pu=Math.sin(t*14);tip[0]=[d*r*(.98+.05*pu),r*.92];tip[1]=[d*r*.4,r*1.02];fr=[r*.42,r*.42];gw=[.45+.2*pu,.45+.2*pu]}
 else if(m==='catch'){const pc=cc(s/.75,0,1),e=ez(pc/.2);tip[0]=[lp(ch[0][0],d*r*1.2,e),lp(ch[0][1],-r*.02,e)];tip[1]=[d*r*.8,lp(r*.66,-r*.4,e)];
  hand[0]=pc<.55?1:2;fr[0]=r*.4;if(pc>=.55){const q=1-(pc-.55)/.2;gw[0]=Math.max(0,q)*1.2}}
 else if(m==='charge'||m==='fire'){
  const bk=[[-d*r*.88,r*.1],[-d*r*1.12,r*.4]],bs=[[-d*r*.3,r*.18],[-d*r*.3,r*.45]],fa=[[d*r*1.65,r*.02],[d*r*1.6,r*.32]],fs=[[d*r*.72,r*.15],[d*r*.6,r*.4]];
  const p=m==='charge'?sm(s/.3):1,q=m==='fire'?ez(s/.1):0,oc0=[-d*r*1.0,r*.25],oc1=[d*r*1.85,r*.17];
  for(let i=0;i<2;i++){const a0=[lp(ch[i][0],bk[i][0],p),lp(ch[i][1],bk[i][1],p)],a1=[lp(bk[i][0],fa[i][0],q),lp(bk[i][1],fa[i][1],q)];tip[i]=m==='fire'?a1:a0;
   const s0=[lp(sh[i][0],bs[i][0],p),lp(sh[i][1],bs[i][1],p)],s1=[lp(bs[i][0],fs[i][0],q),lp(bs[i][1],fs[i][1],q)];sh[i]=m==='fire'?s1:s0}
  fr=[r*.4,r*.4];
  const grow=m==='charge'?cc(s/U.cd,0,1):1,jx=Math.sin(t*60)*1.6*(m==='charge'?1:0),jy=Math.cos(t*53)*1.6*(m==='charge'?1:0);
  orb={x:lp(oc0[0],oc1[0],q)+jx,y:lp(oc0[1],oc1[1],q)+jy,r:r*(m==='charge'?.12+.52*grow:.72-.2*q)};gw=[.5+.5*grow,.5+.5*grow]}
 /* light punches override their arm */
 const act=[0,0];
 for(let i=0;i<2;i++){const a=U.a[i],p=(t-a.t0)/a.dur,e=pext(p);if(e>0){act[i]=e;const tx=d*cc(a.fx,r*1.7,r*2.6),ty=cc(a.fy,-r*.6,r*.7)+(i?r*.08:-r*.08);tip[i]=[lp(ch[i][0],tx,e),lp(ch[i][1],ty,e)];sh[i]=[sh[i][0]+d*r*(i?.42:.12)*e,sh[i][1]-r*.06*e];gw[i]=e;fr[i]=r*(.4+.1*e);hand[i]=0;ghost_[i]=e}}
 for(let i=0;i<2;i++)if(!act[i]&&act[1-i]>0)tip[i]=[tip[i][0]-d*r*.1*act[1-i],tip[i][1]+r*.1*act[1-i]];
 /* heavy shock-wave punch (the "DOON" blow): pull back, drive forward */
 if(U.hv){const s2=t-U.hv.t0,q=hvQ(s2);if(s2>=0&&s2<HVT){const e=tgt(f);let fx=r*1.9,fy=r*.1;if(e){fx=cc((e.x-f.x)*d-e.r*.35,r*1.3,r*2.5);fy=cc(e.y-e.r-(f.y-f.r),-r*.6,r*.7)}
   if(q<0){const wq=-q;tip[0]=[lp(ch[0][0],-d*r*.75,wq),lp(ch[0][1],r*.2,wq)];sh[0]=[lp(sh[0][0],d*r*.2,wq),sh[0][1]];tip[1]=[lp(ch[1][0],d*r*1.15,wq),lp(ch[1][1],r*.12,wq)];fr[0]=r*.42;gw[0]=wq*.5}
   else{const bk0=[-d*r*.75,r*.2];tip[0]=[lp(bk0[0],d*fx,q),lp(bk0[1],fy,q)];sh[0]=[lp(d*r*.2,d*r*.82,q),r*.22];tip[1]=[lp(d*r*1.15,ch[1][0],sm(q)),lp(r*.12,ch[1][1],sm(q))];fr[0]=r*(.42+.14*q);gw[0]=q*1.1;ghost_[0]=q}
   act[0]=1}}
 /* barrage: phantom fists flicker around the real arms, so it reads as dozens of punches per second */
 if(U.bar){for(let k=0;k<5;k++){const aa=t*41+k*1.3,px=d*cc(r*(1.75+.14*k),r*1.6,r*2.6)+Math.sin(aa)*r*.3,py=r*(.0+.17*k)-r*.28+Math.cos(aa*1.3)*r*.42;
  cx.save();cx.globalAlpha=.14+.05*(k%2);cx.strokeStyle=SIL;cx.lineWidth=w*.75;cx.lineCap='round';cx.beginPath();cx.moveTo(sh[k%2][0],sh[k%2][1]);cx.lineTo(px,py);cx.stroke();cx.restore();fist(px,py,r*(.3+.02*(k%3)),.55,.26)}}
 /* draw: back arm first, then the front arm */
 for(const i of[1,0]){
  if(ghost_[i]>.35)for(let g=1;g<=2;g++){const gx=lp(sh[i][0],tip[i][0],1-g*.22),gy=lp(sh[i][1],tip[i][1],1-g*.22);fist(gx,gy,fr[i],0,.22/g)}
  arm(sh[i][0],sh[i][1],tip[i][0],tip[i][1],w);
  if(hand[i]===1)open(tip[i][0],tip[i][1],fr[i]);else fist(tip[i][0],tip[i][1],fr[i],gw[i])}
 if(orb){glow(orb.x,orb.y,orb.r*2.6,.7,BLU);glow(orb.x,orb.y,orb.r*1.4,1,'#ffffff');cx.save();cx.fillStyle='#ffffff';cx.globalAlpha=.95;cx.beginPath();cx.arc(orb.x,orb.y,orb.r*.62,0,TAU);cx.fill();cx.restore()}
 return true}

/* the engine adds a flash disc + ring to EVERY hit; 12 hits in a second stack into one solid white disc over the foe, so the light flurry hits drop those two particle kinds (sparks and speed lines stay) */
const lite=n=>{try{const P=A.PX;if(P)for(let j=P.length-1;j>=n;j--){const k=P[j].k;if(k==='m'||k==='r')P.splice(j,1)}}catch(e){}};
const nPX=()=>{try{return A.PX?A.PX.length:0}catch(e){return 0}};
/* contact flash where a punch lands (the arm itself is drawn by pose()) */
function jab(f,tx,ty,i,d,dur){
 const U=f.uiA;if(U)U.a[i%2]={t0:A.G.t,dur:dur||.13,fx:(tx-f.x)*d,fy:ty-(f.y-f.r)};
 {const sx=f.x+d*f.r*.5,sy=f.y-f.r*.9+(i%2?f.r*.2:-f.r*.1);add({dur:.14,dr:(cx,e,u,k)=>{add_(cx,1);const q=1-k;cx.strokeStyle='#ffffff';cx.lineCap='round';
  for(let j=0;j<3;j++){cx.globalAlpha=q*(.75-j*.2);cx.lineWidth=4-j;cx.beginPath();cx.moveTo(sx,sy+(j-1)*5);cx.lineTo(sx+(tx-sx)*(.55+.45*(1-q)),sy+(ty-sy)*(.55+.45*(1-q))+(j-1)*3);cx.stroke()}
  gl(cx,tx,ty,18+k*16,SIL,q*.45)}})}
 add({dur:.18,dr:(cx,e,u,k)=>{add_(cx,1);const q=1-k;gl(cx,tx,ty,26*(.6+k),'#ffffff',q*.5);cx.strokeStyle=SIL;cx.lineWidth=2.5;cx.globalAlpha=q;
  for(let j=0;j<5;j++){const an=(d>0?0:Math.PI)+(j-2)*.55+(R(i,j)-.5)*.3,r0=8+k*14,r1=r0+18+R(i,j+3)*16;cx.beginPath();cx.moveTo(tx+Math.cos(an)*r0,ty+Math.sin(an)*r0);cx.lineTo(tx+Math.cos(an)*r1,ty+Math.sin(an)*r1);cx.stroke()}}})}
/* ghosts weaving left and right of Goku while he stands and strikes ("the body moves on its own") */
function weave(f,dur){
 add({dur,dr:(cx,e,u,k)=>{add_(cx,1);const a=Math.min(1,u/.15)*Math.min(1,(dur-u)/.2);
  for(let i=0;i<3;i++){const o=Math.sin(u*34+i*2.1)*(34+i*10);ghost(cx,f.x-f.f*(14+i*10)+o,f.y-f.r+Math.sin(u*21+i)*6,f.r,a*(.2-i*.045),'#bcd0ff')}}})}
/* shockwave ring + speed lines from a point (Goku's shock-wave punch) */
function shockwave(x,y,R0,d){
 add({dur:.55,dr:(cx,e,u,k)=>{add_(cx,1);const q=1-k;
  ringP(cx,x,y,R0*(1-q*q),10*q+1,'#ffffff',q);ringP(cx,x,y,R0*.7*(1-q*q),5*q+1,BLU,q*.9);gl(cx,x,y,R0*.3*q,'#ffffff',q*.5);
  cx.strokeStyle=SIL;cx.lineWidth=3;cx.globalAlpha=q*.8;
  for(let i=0;i<14;i++){const an=-Math.PI*.5+(i/13-.5)*Math.PI*1.1+(d>0?0:Math.PI),r0=R0*.25*(1-q*q)+20,r1=R0*(1-q*q)+40;cx.beginPath();cx.moveTo(x+Math.cos(an)*r0,y+Math.sin(an)*r0);cx.lineTo(x+Math.cos(an)*r1,y+Math.sin(an)*r1);cx.stroke()}}});
 A.G.fx.push({k:'cr',x,r:R0*.9,c:SIL,l:.7,m:.7});shake(18);tone(80,.35,'sawtooth',.13,-30)}
/* Jiren's Power Impact: a pale-red blast fired at Goku, caught in his hand and crushed */
function catchOrb(f,e){
 const d=f.f,sx=e.x-d*e.r*.2,sy=e.y-e.r;
 add({dur:.75,dr:(cx,en,u,k)=>{add_(cx,1);const hx=f.x+d*f.r*1.2,hy=f.y-f.r;
  if(k<.55){const p=k/.55,x=sx+(hx-sx)*p,y=sy+(hy-sy)*p;
   for(let i=1;i<6;i++){gl(cx,x-(hx-sx)*.05*i,y-(hy-sy)*.05*i,28-i*3,'#ff7a5a',.5-i*.07)}gl(cx,x,y,36,'#ff8a6a',.9);gl(cx,x,y,15,'#ffffff',1)}
  else{const p=(k-.55)/.45,r=Math.max(2,26*(1-p));gl(cx,hx,hy,r*2,'#ffffff',1-p);ringP(cx,hx,hy,10+p*80,4*(1-p)+1,'#ffffff',1-p);
   for(let i=0;i<12;i++){const an=i*TAU/12,rr=(1-p)*8+p*70;cx.fillStyle=i%2?'#ff9a7a':'#ffffff';cx.globalAlpha=1-p;cx.fillRect(hx+Math.cos(an)*rr-2,hy+Math.sin(an)*rr-2,4,4)}}}})}
/* rubble thrown up when Jiren is driven into the ground */
function rubble(x){
 A.G.fx.push({k:'cr',x,r:280,c:SIL,l:.9,m:.9});
 add({dur:1.4,dr:(cx,e,u,k)=>{
  cx.globalAlpha=Math.max(0,1-k);cx.fillStyle='#14182a';cx.beginPath();cx.ellipse(x,GY+4,86,15,0,0,TAU);cx.fill();
  for(let i=0;i<18;i++){const an=-Math.PI/2+(R(i,1)-.5)*2.3,v=250+R(i,2)*420,px=x+Math.cos(an)*v*u*.85,py=Math.min(GY,GY-8+Math.sin(an)*v*u+720*u*u),s=5+R(i,3)*11,rot=u*(R(i,4)-.5)*14;
   cx.save();cx.translate(px,py);cx.rotate(rot);cx.globalAlpha=Math.max(0,1-k*.7);cx.fillStyle=i%3?'#6b7084':'#8a8fa6';cx.strokeStyle='#23273a';cx.lineWidth=2;
   cx.beginPath();cx.moveTo(-s,s*.4);cx.lineTo(-s*.4,-s);cx.lineTo(s*.9,-s*.5);cx.lineTo(s,s*.6);cx.closePath();cx.fill();cx.stroke();cx.restore()}}})}
/* the Ultra Instinct Kamehameha beam (silver core, blue sheath, violet haze, counter-rotating helix, travelling rings) */
function kameBeam(f,d,BD,W){
 const hx0=()=>f.x+d*f.r*1.7,hy0=()=>f.y-f.r*.95,Lmax=()=>d>0?VW-hx0():hx0();
 add({dur:BD,dr:(cx,e,u,k)=>{
  const x0=hx0(),y0=hy0(),L=Lmax()*Math.min(1,u/.17),fade=Math.min(1,(BD-u)/.28),w=W*(.55+.45*Math.min(1,u/.2))*(1+.05*Math.sin(u*55)),x1=x0+d*L,xa=Math.min(x0,x1);
  add_(cx,0);
  let g=cx.createLinearGradient(0,y0-w*1.5,0,y0+w*1.5);g.addColorStop(0,'#6a5cff00');g.addColorStop(.28,'#6a5cffcc');g.addColorStop(.5,'#ffffff');g.addColorStop(.72,'#4f95ffcc');g.addColorStop(1,'#4f95ff00');
  cx.globalAlpha=.9*fade;cx.fillStyle=g;cx.fillRect(xa,y0-w*1.5,L,w*3);
  g=cx.createLinearGradient(0,y0-w*.5,0,y0+w*.5);g.addColorStop(0,'#ffffff00');g.addColorStop(.5,'#ffffff');g.addColorStop(1,'#ffffff00');
  cx.globalAlpha=fade;cx.fillStyle=g;cx.fillRect(xa,y0-w*.5,L,w);
  cx.lineWidth=3;cx.lineCap='round';
  for(let s=0;s<2;s++){cx.strokeStyle=s?'#7fd8ff':'#f2f6ff';cx.globalAlpha=.8*fade;cx.beginPath();for(let i=0;i<=44;i++){const p=i/44,x=x0+d*L*p,y=y0+Math.sin(p*17-u*30+s*Math.PI)*w*.48;i?cx.lineTo(x,y):cx.moveTo(x,y)}cx.stroke()}
  for(let i=0;i<9;i++){const p=(u*2.2+i/9)%1,x=x0+d*L*p;cx.globalAlpha=.55*fade*(1-p*.5);cx.strokeStyle='#ffffff';cx.lineWidth=3;cx.beginPath();cx.ellipse(x,y0,w*.16,w*.85,0,0,TAU);cx.stroke()}
  for(let i=0;i<16;i++){const q=Math.floor(u*28),p=R(i,q),x=x0+d*L*p,y=y0+(R(i,q+7)-.5)*w*2.6;cx.globalAlpha=fade*.9;cx.fillStyle='#ffffff';cx.fillRect(x-2,y-2,4,4)}
  add_(cx,1);g=cx.createLinearGradient(0,y0-w*.42,0,y0+w*.42);g.addColorStop(0,'#ffffff00');g.addColorStop(.5,'#ffffff');g.addColorStop(1,'#ffffff00');cx.globalAlpha=.8*fade;cx.fillStyle=g;cx.fillRect(xa,y0-w*.42,L,w*.84);
  gl(cx,x0,y0,w*1.7,'#ffffff',fade*.7);gl(cx,x0,y0,w*2.6,BLU,fade*.3);gl(cx,x1,y0,w*1.4,'#ffffff',fade*.7)}})}
/* charge: converging silver motes + glow around the orb held in the cupped hands BEHIND him (the orb sprite itself is drawn by pose()) */
function charge(f,d,dur){
 add({dur,dr:(cx,e,u,k)=>{add_(cx,1);const x=f.x-d*f.r*1.0,y=f.y-f.r*.75,r=8+k*30;
  gl(cx,x,y,r*3,BLU,.35+.3*k);
  cx.fillStyle='#ffffff';for(let i=0;i<16;i++){const an=i*TAU/16+u*8,rr=(1-((u*2.6+i/16)%1))*120+r;cx.globalAlpha=.85;cx.fillRect(x+Math.cos(an)*rr-2,y+Math.sin(an)*rr*.8-2,4,4)}
  ringP(cx,f.x,GY+3,f.r*(2.2-k*1.2),3,SIL,.4+.4*k);
  cx.strokeStyle=SIL;cx.lineWidth=2;for(let i=0;i<8;i++){const px=f.x+(R(i,4)-.5)*f.r*3,sp=.5+R(i,5),yy=GY-((u*sp*300+R(i,6)*100)%150);cx.globalAlpha=.5*k;cx.beginPath();cx.moveTo(px,yy);cx.lineTo(px,yy-24);cx.stroke()}}})}
const word=(f,t,sz,col)=>add({dur:.6,dr:(cx,e,u,k)=>{text(cx,t,f.x,f.y-f.r-58-k*22,sz,col,Math.min(1,(1-k)*2.4))}});

/* ============================== SPECIAL: INSTINCT BARRAGE ==============================
   Goku vanishes (afterimages), appears at the foe's side, the body throws a standing flurry of silver punches that make explosions,
   then one shock-wave punch (the punch he used on Kefla and Jiren) launches the foe. */
S.H.uiBarrage=(f,s,m)=>{try{
 const e0=tgt(f);if(!e0)return;
 const D=s.T*m,N=20,t0=.12,tp=t0+.1;
 /* punches accelerate: slow rhythm at first, then a blur */
 const at=[];let tt=tp;for(let i=0;i<N;i++){at.push(tt);tt+=.082-.044*Math.pow(i/(N-1),.8)}
 const tf=tt+.2;
 let d=sg(e0.x-f.x)||f.f;f.f=d;
 lock(f,tf+.45);f.sa=Math.max(f.sa,tf+.45);f.ic=Math.max(f.ic,.3);
 begin(f,tf+.5,'guard');if(f.uiA)f.uiA.bar=1;heavyAt(f,tf-HV.wind-HV.drive);
 after(f,tf+.02,()=>{if(f.uiA)f.uiA.bar=0});
 const sx=f.x;
 after(f,t0,()=>{const e=tgt(f);if(!e)return;d=sg(e.x-f.x)||d;const nx=cl(e.x-d*(f.r+e.r+34),30,VW-30);f.x=nx;f.vx=0;f.f=sg(e.x-nx)||d;d=f.f;streak(f,sx,nx,f.y-f.r);boom(nx,f.y-f.r,50,0);tone(900,.12,'sine',.06,-500)});
 weave(f,tf-tp+.3);
 /* ground ring that tightens while the flurry builds */
 add({dur:tf-tp+.2,dr:(cx,e,u,k)=>{add_(cx,1);ringP(cx,f.x,GY+3,f.r*(3-k*1.4),3,SIL,.25+.5*k)}});
 for(let i=0;i<N;i++)after(f,at[i],()=>{
  const e=tgt(f);if(!e)return;const hy=e.y-e.r+(R(i,5)-.5)*e.r*1.2,hx=e.x-d*e.r*(.35+R(i,8)*.4);
  const n0=nPX();jab(f,hx,hy,i,d,.1);hitAt(f,s,e.x,e.y-e.r,e.r+50,e.r+70,D*.5/N,45,.3,{hs:{_vt:'wind'}});A.G.hs=Math.min(A.G.hs||0,.01);if(i%3!==0)lite(n0);
  {const ee=tgt(f);if(ee){ee.ht=i%3===0?Math.min(ee.ht,.04):0;ee.x=cl(ee.x+d*1.1,ee.r,VW-ee.r)}}   /* the foe is pushed along by the flurry */
  A.pt(hx,hy,SIL,3,260,.25);
  if(i%3===1){boom(hx,hy,32+R(i,9)*18,0);tone(170+i*14,.06,'square',.06,-90)}
  if(i%4===3){boom(hx+(R(i,2)-.5)*60,hy+(R(i,3)-.5)*50,26,0);shake(2.5)}
  if(i%5===2)A.pt(f.x,GY,SIL,3,160,.3);                                         /* dust kicked up under his feet */
  f.x=cl(f.x+d*1.6,30,VW-30)});
 /* beat of silence + flash, then the finisher */
 after(f,tf-.1,()=>{const e=tgt(f);if(!e)return;add({dur:.2,dr:(cx,en,u,k)=>{add_(cx,1);const q=1-k;gl(cx,e.x,e.y-e.r,e.r*(2+k*3),'#ffffff',q*.55);ringP(cx,e.x,e.y-e.r,e.r*(3-k*2.4),4*q+1,'#ffffff',q)}});tone(300,.18,'sine',.06,500)});
 after(f,tf,()=>{
  const e=tgt(f);if(!e)return;const hx=e.x-d*e.r*.4,hy=e.y-e.r;
  shockwave(hx,hy,280,d);boom(hx,hy,100,1);shake(22);
  hitAt(f,s,e.x,e.y-e.r,e.r+60,e.r+80,D*.5,1000,.8,{hs:{_vt:'fist'},big:1});
  add({dur:.55,dr:(cx,en,u,k)=>{text(cx,'DOON!',hx,hy-70-k*18,38,'#ffffff',(1-k)*1.2,-.08)}})})
}catch(err){S.X.oops('cast','uiBarrage',err)}};

/* ============================== ULTIMATE: ULTRA INSTINCT KAMEHAMEHA ==============================
   0.0 nebula awakening | 0.15-0.9 Jiren's blast is caught and crushed | 1.0 blink in | 1.1-1.8 standing barrage with explosions
   1.95 chest strike | 2.4 blink back | 2.45-3.1 charge KA-ME-HA-ME | 3.1-4.1 the Kamehameha | 4.1 detonation, foe into the rubble */
S.H.uiKame=(f,s,m)=>{try{
 const e0=tgt(f);if(!e0)return;
 const D=s.T*m,T={orb:.15,crush:.9,blink:1,bar:1.12,N:8,gap:.09,strike:1.98,back:2.42,chg:2.45,fire:3.1,BD:1.05,end:4.65};
 let d=sg(e0.x-f.x)||f.f;f.f=d;lock(f,T.end);
 begin(f,T.end,'release',T.fire-T.chg);
 setMode(f,T.orb,'catch');setMode(f,T.orb+.8,'guard');heavyAt(f,T.strike-HV.wind-HV.drive);
 setMode(f,T.back,'guard');setMode(f,T.chg,'charge');setMode(f,T.fire,'fire');setMode(f,T.fire+T.BD,'recover');
 /* awakening: floor nebula + light pillar + rings, over the whole move */
 add({dur:T.end,dr:(cx,e,u,k)=>{add_(cx,1);const a=Math.min(1,u/.5)*Math.min(1,(T.end-u)/.9),nx=f.x+(tgt(f)?(tgt(f).x-f.x)*.5:0);
  nebula(cx,nx,GY-6,150+Math.min(u,1.4)*190,u,a*.7);
  if(u<1){const q=u,w=70*Math.sin(Math.min(1,q)*Math.PI*.9),gg=cx.createLinearGradient(0,0,0,GY);gg.addColorStop(0,'#ffffff00');gg.addColorStop(1,SIL);cx.globalAlpha=.8*(1-q);cx.fillStyle=gg;cx.fillRect(f.x-w/2,0,w,GY)}
  for(let i=0;i<3;i++){const q=((u*1.6+i/3)%1);if(u<1.4)ringP(cx,f.x,f.y-f.r,30+q*320,5*(1-q)+1,i%2?VIO:'#ffffff',(1-q)*.7*Math.min(1,(1.4-u)*2))}}});
 tone(200,.9,'sawtooth',.1,700);
 /* Jiren's blast */
 after(f,T.orb,()=>{const e=tgt(f);if(!e)return;catchOrb(f,e);tone(140,.5,'sawtooth',.08,300)});
 after(f,T.crush,()=>{shake(8);A.SFX.big()});
 /* blink in + barrage */
 after(f,T.blink,()=>{const e=tgt(f);if(!e)return;d=sg(e.x-f.x)||d;const ox=f.x,nx=cl(e.x-d*(f.r+e.r+10),30,VW-30);f.x=nx;f.vx=0;f.f=sg(e.x-nx)||d;d=f.f;streak(f,ox,nx,f.y-f.r);boom(nx,f.y-f.r,60,0)});
 after(f,T.bar-.05,()=>weave(f,T.N*T.gap+.3));
 for(let i=0;i<T.N;i++)after(f,T.bar+i*T.gap,()=>{
  const e=tgt(f);if(!e)return;const hy=e.y-e.r+(R(i,6)-.5)*e.r*1.1,hx=e.x-d*e.r*.55;
  const n0=nPX();jab(f,hx,hy,i,d,.14);hitAt(f,s,e.x,e.y-e.r,e.r+50,e.r+80,D*.2/T.N,40,.35,{hs:{_vt:'wind'}});A.G.hs=Math.min(A.G.hs||0,.012);if(i%2!==0)lite(n0);
  {const ee=tgt(f);if(ee)ee.ht=i%2===0?Math.min(ee.ht,.04):0}
  if(i%2===0)boom(hx,hy,30+R(i,8)*18,i===6);A.pt(hx,hy,SIL,4,260,.3);tone(160+i*22,.08,'square',.07,-100)});
 /* chest strike */
 after(f,T.strike,()=>{const e=tgt(f);if(!e)return;const hx=e.x-d*e.r*.4,hy=e.y-e.r*.9;
  shockwave(hx,hy,300,d);boom(hx,hy,100,1);
  hitAt(f,s,e.x,e.y-e.r,e.r+70,e.r+90,D*.12,520,.9,{hs:{_vt:'fist'},big:1});
  add({dur:.55,dr:(cx,en,u,k)=>{text(cx,'DOON!',hx,hy-80-k*18,40,'#ffffff',(1-k)*1.2,.06)}})});
 /* blink back and charge */
 after(f,T.back,()=>{const e=tgt(f);const ox=f.x;if(e){d=sg(e.x-f.x)||d}const nx=cl((e?e.x:f.x)-d*330,40,VW-40);f.x=nx;f.vx=0;f.f=d;streak(f,ox,nx,f.y-f.r)});
 after(f,T.chg,()=>{charge(f,d,T.fire-T.chg);tone(300,.65,'sine',.08,600)});
 [['KA...',22],['ME...',26],['HA...',30],['ME...',34]].forEach((w,i)=>after(f,T.chg+.04+i*.15,()=>word(f,w[0],w[1],SIL)));
 after(f,T.fire-.02,()=>{word(f,'HAAAA!!!',50,'#ffffff');shake(10)});
 /* the beam */
 after(f,T.fire,()=>{
  kameBeam(f,d,T.BD,54);shake(14);A.G.fl=Math.max(A.G.fl,.35);tone(110,1,'sawtooth',.13,260);
  const hx=f.x+d*f.r*1.7,L=d>0?VW-hx:hx,cxm=hx+d*L/2,hy=f.y-f.r*.95,n=10;
  for(let i=0;i<n;i++)after(f,.12+i*.092,()=>{
   const dm=hitAt(f,s,cxm,hy,L/2,100,D*.38/n,170,.35,{hs:{_vt:'ki'}});
   const e=tgt(f);if(e&&dm){A.pt(e.x,e.y-e.r,'#ffffff',6,320,.35);if(i%3===0)boom(e.x,e.y-e.r,60,0)}shake(6)})});
 /* detonation: foe is driven into the ground */
 after(f,T.fire+T.BD,()=>{const e=tgt(f);if(!e)return;boom(e.x,e.y-e.r,170,1);shockwave(e.x,e.y-e.r,320,d);rubble(e.x);
  hitAt(f,s,e.x,e.y-e.r,e.r+110,e.r+140,D*.3,1100,1,{hs:{_vt:'ki'},big:1});shake(24);A.SFX.big();A.G.fl=Math.max(A.G.fl,.6)})
}catch(err){S.X.oops('cast','uiKame',err)}};

/* ============================== FORM VISUALS ============================== */
/* persistent per-fighter effect while the form lasts: afterimage trail, ground ring, rising silver motes, passive cooldown */
function attach(f){
 if(f.uiEnt&&!f.uiEnt.dead)return;
 f.uiEnt=add({nm:'uiAura',dur:999,trail:[],
  up:(dt,e)=>{
   if(!(f.ui&&f.tf>0&&f.hp>0)){e.dead=1;return}
   f.uiCd=Math.max(0,(f.uiCd||0)-dt);
   const L=e.trail[e.trail.length-1];if(!L||Math.hypot(f.x-L.x,f.y-L.y)>f.r*.55)e.trail.push({x:f.x,y:f.y,a:1});
   for(const p of e.trail)p.a-=dt*3.2;while(e.trail.length&&e.trail[0].a<=0)e.trail.shift();if(e.trail.length>9)e.trail.shift();
   e.ac=(e.ac||0)+dt;if(e.ac>.07){e.ac=0;A.pt(f.x+(R(e.t*9,1)-.5)*f.r*1.8,f.y-R(e.t*9,2)*f.r*1.8,'#ffffff',1,50,.7)}},
  dr:(cx,e)=>{
   const t=A.G.t;add_(cx,1);
   for(const p of e.trail)if(Math.hypot(p.x-f.x,p.y-f.y)>f.r*1.1)ghost(cx,p.x,p.y-f.r,f.r,p.a*.26,'#bcd0ff');
   cx.strokeStyle='#cfe0ff';cx.lineWidth=3;cx.globalAlpha=.5;cx.beginPath();cx.ellipse(f.x,GY+4,f.r*(1.5+.1*Math.sin(t*5)),9,0,0,TAU);cx.stroke();
   const q=(t*.9)%1;cx.globalAlpha=.5*(1-q);cx.lineWidth=2;cx.beginPath();cx.ellipse(f.x,GY+4,f.r*(1.2+q*1.3),7+q*6,0,0,TAU);cx.stroke()}});
}
/* v21.11 silver flame aura, drawn BEHIND the body in place of the generic spiky crown/aura (called from aura() in js/12 with the origin at the body centre).
   Reworked: the old aura was pure additive silver, which vanished against bright skies. Now: a glow that fades into an indigo rim (readable on any background), three flame layers (indigo outline flames, silver flames, white-hot core), an upward light shaft and a few silver sparks. */
function aura(cx,f,q){
 const r=f.r,t=A.G.t;cx.save();
 const g=cx.createRadialGradient(0,0,r*.35,0,0,r*3.1);g.addColorStop(0,'#ffffffe0');g.addColorStop(.25,'#d4e2ffb8');g.addColorStop(.58,'#8296ff5a');g.addColorStop(1,'#5a4cff00');
 cx.globalAlpha=.92*q;cx.fillStyle=g;cx.beginPath();cx.arc(0,0,r*3.1,0,TAU);cx.fill();
 const flames=(n,lenK,wK,col,al,ph,addv)=>{cx.globalCompositeOperation=addv?'lighter':'source-over';
  for(let i=0;i<n;i++){const u=(i+.5)/n,an=-Math.PI*(1.1-1.2*u),dx=Math.cos(an)*.5,dy=Math.sin(an)*.5-.88,rot=Math.atan2(dy,dx)+Math.PI/2,
   fl=.5+.5*Math.sin(t*6.2+i*1.9+ph),len=r*(1.15+.75*fl+Math.max(0,-Math.sin(an))*.7)*lenK,w=r*wK*(.85+.3*fl);
   cx.save();cx.translate(Math.cos(an)*r*.9,Math.sin(an)*r*.9);cx.rotate(rot);tongue(cx,len,w,Math.sin(t*5+i+ph)*r*.2,col,al*q);cx.restore()}};
 flames(9,1.32,.4,'#5f6dff',.6,0,false);
 flames(9,1.05,.32,'#c8d8ff',.82,1.3,false);
 flames(7,.74,.22,'#ffffff',.95,2.6,true);
 cx.globalCompositeOperation='lighter';
 const shaft=cx.createLinearGradient(0,0,0,-r*5);shaft.addColorStop(0,'#e8f0ff90');shaft.addColorStop(1,'#e8f0ff00');cx.globalAlpha=.55*q;cx.fillStyle=shaft;cx.fillRect(-r*.55,-r*5,r*1.1,r*5);
 cx.globalAlpha=q;cx.fillStyle='#ffffff';
 for(let i=0;i<7;i++){const p=(t*.9+R(i,5))%1,x=(R(i,6)-.5)*r*2.4,y=-r*(.6+p*3.2);cx.globalAlpha=(1-p)*.9*q;cx.fillRect(x-1.5,y-1.5,3,3)}
 if(R(Math.floor(t*16),f.di)<.3){const an=R(Math.floor(t*16),3)*TAU;bolt(cx,Math.cos(an)*r,Math.sin(an)*r,Math.cos(an+.5)*r*2.1,Math.sin(an+.5)*r*2.1,t,'#cfd8ff',3,f.di,r*.28)}
 cx.restore();cx.globalAlpha=1}
/* transformation cinematic overlay (world coordinates around Goku; k = 0..1 over the 1.7 s power-up).
   v21.11: calmer nebula (it used to white-out the whole screen), an indigo-silver light shaft behind him, and a flash + shock ring at k~.74, the instant the black hair turns silver. */
function cine(cx,f,k){
 const t=A.G.t,x=f.x,y=f.y-f.r;cx.save();cx.globalCompositeOperation='lighter';
 nebula(cx,x,GY-4,70+k*340,t,Math.min(1,k*2)*.6);
 for(let i=0;i<3;i++){const q=(k*2.2+i/3)%1;ringP(cx,x,y,40+q*380,5*(1-q)+1,i%2?VIO:'#ffffff',(1-q)*.7)}
 const sh=cx.createLinearGradient(0,GY,0,GY-420);sh.addColorStop(0,'#b8c8ff80');sh.addColorStop(1,'#b8c8ff00');cx.globalAlpha=Math.min(1,k*3)*.5;cx.fillStyle=sh;cx.fillRect(x-f.r*.9,GY-420,f.r*1.8,420);
 cx.strokeStyle='#ffffff';cx.lineWidth=2;
 for(let i=0;i<12;i++){const px=x+(R(i,1)-.5)*240,sp=.4+R(i,2),yy=GY-((t*sp*420+R(i,3)*300)%430);cx.globalAlpha=.55*(1-(GY-yy)/430);cx.beginPath();cx.moveTo(px,yy);cx.lineTo(px,yy-30-R(i,4)*40);cx.stroke()}
 const fl=Math.max(0,1-Math.abs(k-.74)/.09);
 if(fl>0){cx.globalAlpha=fl*.9;cx.fillStyle='#ffffff';star(cx,x,y-f.r*.5,f.r*.5,f.r*(2.2+fl*2.6),10,t);cx.fill();ringP(cx,x,y,f.r*(1.2+(1-fl)*5),6*fl+1,'#ffffff',fl)}
 cx.restore();cx.globalAlpha=1}

/* ============================== PASSIVE: AUTONOMOUS DODGE ============================== */
/* called from hurt() before damage is applied; returns true when Goku's body dodges by itself */
function dodge(a,e,d,o){
 const G=A.G;
 if(!e.ui||!(e.tf>0)||!a||a===e||(o&&(o.dot||o.nc))||(e.uiCd||0)>0||e.frz>0||e.st>0||e.sa>0||G.cine)return false;
 if(G.ulf===e||G.ulf===a)return false;
 if(A.rn()>Math.min(.98,PASSIVE.chance+(e.hp<e.mh*.35?PASSIVE.lowHpBonus:0)))return false;
 const ox=e.x,oy=e.y,side=sg(ox-a.x)||-e.f||1;                 /* side of the attacker Goku is standing on */
 let nx=a.x-side*(a.r+e.r+PASSIVE.gap);                         /* the opposite side = directly behind the attacker */
 if(nx<e.r+16||nx>VW-e.r-16){nx=ox+side*95;if(nx<e.r+16||nx>VW-e.r-16)nx=ox-side*95}   /* attacker is against a wall: side-step to the open side instead */
 nx=cl(nx,e.r,VW-e.r);if(!isFinite(nx))return false;/* v21.15 safety: never teleport to a bad position */
 e.uiCd=PASSIVE.cooldown;e.ic=Math.max(e.ic,PASSIVE.ghostTime);
 e.x=nx;e.vx=0;e.f=sg(a.x-nx)||-side;                           /* appear already facing the opponent's back */
 if(e.lk>0)e.lk=0;if(e.at!=null&&e.at>0)e.at=0;                  /* cancel his own recovery so he can act at once */
 streak(e,ox,nx,oy-e.r);                                         /* silver trail between old and new position */
 add({dur:.4,dr:(cx,en,u,k)=>{add_(cx,1);const q=1-k;ghost(cx,ox,oy-e.r,e.r,q*.4,'#bcd0ff');ghost(cx,ox+(nx-ox)*.12,oy-e.r,e.r,q*.2,'#bcd0ff');   /* afterimage left where he stood */
  gl(cx,nx,oy-e.r,e.r*(1+k*1.5),SIL,q*.26);ringP(cx,nx,oy-e.r,e.r*(.8+k*2.6),3*q+1,SIL,q*.8)}});     /* arrival flash */
 add({dur:.22,dr:(cx,en,u,k)=>{add_(cx,1);const q=1-k;cx.strokeStyle='#ffffff';cx.lineWidth=3;cx.globalAlpha=q;const hx=a.x+side*a.r*.8,hy=oy-e.r;for(let i=0;i<3;i++){cx.beginPath();cx.moveTo(hx,hy-8+i*8);cx.lineTo(hx-side*(26+k*22),hy-8+i*8);cx.stroke()}}});   /* the attacker's whiffed swing */
 A.pop(nx,oy-e.r-44,'INSTINCT!',SIL,18);
 A.pt(nx,oy-e.r,SIL,8,260,.3);
 e.en=Math.min(e.em,e.en+PASSIVE.kiGain);tone(1100,.09,'sine',.06,-700);tone(420,.1,'triangle',.04,200);
 return true}

/* ============================== FORM SWITCH ============================== */
function on(f){
 if(!isGoku(f))return;
 f.ui=1;f.K0=f.K;f.K=Object.assign({},f.K,{s:UIK.s,u:UIK.u});f.uiCd=0;attach(f);
 const x=f.x,y=f.y-f.r;
 add({dur:1.5,dr:(cx,e,u,k)=>{add_(cx,1);const q=1-k;
  nebula(cx,x,GY-4,110+u*300,u*2,q*.9);
  for(let i=0;i<3;i++){const p=((u*1.5+i/3)%1);ringP(cx,x,y,30+p*340,6*(1-p)+1,i%2?VIO:'#ffffff',(1-p)*q)}
  const w=90*Math.sin(Math.min(1,k*1.5)*Math.PI*.85),gg=cx.createLinearGradient(0,0,0,GY);gg.addColorStop(0,'#ffffff00');gg.addColorStop(1,SIL);cx.globalAlpha=.85*q;cx.fillStyle=gg;cx.fillRect(x-w/2,0,w,GY)}});
 A.pop(f.x,f.y-f.r-130,'AUTONOMOUS DODGE',SIL,14)}
function off(f){if(f&&f.ui){f.ui=0;if(f.K0){f.K=f.K0;f.K0=null}}}

/* fighter panel rows (shown under "Transformation") */
const rows=()=>{const k=A.KIT.GOKU;return '<div class="mv"><small>UI Special</small><span>'+UIK.s.nm+'<em class="ec">'+Math.round(k.sx*.8)+' KI</em></span></div><div class="mv"><small>UI Ultimate</small><span>'+UIK.u.nm+'<em class="ec">'+Math.round(k.ux*.8)+' KI</em></span></div>'};
window.BBGOKU={on,off,aura,cine,dodge,rows,pose,lean,UIK,PASSIVE,isGoku,ttc:f=>isGoku(f)?'#eaf2ff':null};
})();
