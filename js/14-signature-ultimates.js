/* ===== v16 SIGNATURE ULTIMATES =====
   Every fighter's ULTIMATE is now its own canon move: its own mechanic + its own hand-drawn animation (nothing is only recoloured any more).
   How it works: js/13 exports its helpers as BBSIG.X. This file builds ~25 move "engines" (beam, orb, rain, pillars, barrage, field, wave, summon ...),
   each with a table of painters, then the ULTS table at the bottom assigns every fighter its own engine + painter + colours + canon details.
   Damage: every ultimate gets exactly the total damage budget the old ultimate had (BBSIG.budget) x ULTRIM[id]. Name, colour, KI cost, AI range stay the fighter's own.
   GOKU (Spirit Bomb + Kaioken) and SAITAMA (Serious Punch) keep their hand-made ultimates. Edit ULTS / ULTRIM at the bottom to retune. */
(()=>{
const S=window.BBSIG,A=window.BBAPI;if(!S||!S.X||!A)return;
const {mover,add,hitAt,after,lock,shake,gl,add_,ringP,ellRing,slashLine,crescent,bolt,drop,flameBall,snow,rune,star,shard,leaf,heart,spiral,fistP,text,burst,ground,fade,hand,tgt,ahead,foeX,every,R,toward,aimOf,swordP,sunP,budget,cl,VW,GY,TAU,sg,oops}=S.X;
const U={};              /* engines: name -> (opts)=>handler(f,s,m) */
const ER=window.BBSIGERR=window.BBSIGERR||[];
const G=()=>A.G;
const rr=(cx,x,y,L,h,d)=>cx.fillRect(d>0?x:x-L,y-h/2,L,h);
const foesOf=f=>A.foes(f);
const nearOf=f=>A.near(f);
const L2=(cx,x0,y0,x1,y1,w,c)=>{cx.strokeStyle=c;cx.lineWidth=w;cx.beginPath();cx.moveTo(x0,y0);cx.lineTo(x1,y1);cx.stroke()};
const freezeAll=(f,dur,col,tint)=>{const g=A.G;g.tsT=dur;g.tsC=tint||'#222244';g.fl=Math.max(g.fl,.5);g.sh=Math.max(g.sh,10);for(const e of foesOf(f)){e.frz=Math.max(e.frz||0,e.boss?dur*.4:dur);e.frc=col}f.ic=Math.max(f.ic,dur+.25)};
const buffOn=(f,o)=>{f.bu={t:o.t||6,rage:o.rage||1.3,haste:o.haste||1.1,arm:o.arm||0,c:o.c||'#fff'};if(o.heal){f.hp=Math.min(f.mh,f.hp+f.mh*o.heal);A.pop(f.x,f.y-100,'+'+Math.round(o.heal*100)+'% HP','#6aff9a',16)}};
const vt=o=>({_vt:o||'ki'});
const dragonHead=(cx,x,y,s,d,t,c1,c2)=>{cx.save();cx.translate(x,y);cx.scale(d,1);gl(cx,0,0,s*1.4,c1,.55);cx.fillStyle=c1;cx.beginPath();cx.moveTo(-s*.9,-s*.3);cx.lineTo(-s*.5,-s*1.1);cx.lineTo(-s*.1,-s*.55);cx.lineTo(s*.5,-s*.8);cx.lineTo(s*.35,-s*.2);cx.lineTo(s*1.1,-s*.1);cx.lineTo(s*1.2,s*.15);cx.lineTo(s*.4,s*.25);cx.lineTo(s*.6,s*.7);cx.lineTo(-s*.2,s*.45);cx.lineTo(-s*.9,s*.5);cx.closePath();cx.fill();cx.fillStyle=c2;cx.beginPath();cx.moveTo(s*.1,-s*.1);cx.lineTo(s*.8,-s*.02);cx.lineTo(s*.1,s*.15);cx.fill();cx.fillStyle='#fff';cx.beginPath();cx.arc(s*.1,-s*.28,s*.1,0,TAU);cx.fill();for(let i=0;i<4;i++){cx.beginPath();cx.moveTo(s*(.5+i*.15),s*.2);cx.lineTo(s*(.55+i*.15),s*.38);cx.lineTo(s*(.6+i*.15),s*.2);cx.fillStyle='#fff';cx.fill()}cx.restore()};
const converge=(cx,x,y,u,k,c1,n=7,R0=70)=>{gl(cx,x,y,18+k*30,c1,.9);cx.fillStyle='#fff';cx.beginPath();cx.arc(x,y,5+k*9,0,TAU);cx.fill();for(let i=0;i<n;i++){const a=u*4+i*TAU/n,q=(1-k)*R0+8;cx.globalAlpha=.8;cx.fillStyle=c1;cx.fillRect(x+Math.cos(a)*q-2,y+Math.sin(a)*q-2,4,4)}cx.globalAlpha=1};
const ring2=(x,y,r,c,l=.35)=>A.ring(x,y,r,c,l);

/* ============================ ENGINE 1: BEAM ============================ */
const BEAMS={
 ki:(cx,x,y,L,w,u,a,d,c1,c2)=>{cx.globalAlpha=a*.45;cx.fillStyle=c1;rr(cx,x,y,L,w*1.5,d);cx.globalAlpha=a;rr(cx,x,y,L,w,d);cx.fillStyle='#fff';rr(cx,x,y,L,w*.5,d);for(let i=0;i<7;i++){const q=((u*3+i/7)%1);ringP(cx,x+d*L*q,y,w*.45,3,'#fff',a*.6*(1-q))}gl(cx,x+d*L,y,w*1.3,c1,a);gl(cx,x,y,w*1.5,c1,a)},
 final:(cx,x,y,L,w,u,a,d,c1,c2)=>{gl(cx,x,y,w*2.4,c1,a);cx.globalAlpha=a*.6;cx.fillStyle=c2||'#ff9a2a';rr(cx,x,y,L,w*1.7,d);cx.globalAlpha=a;cx.fillStyle=c1;rr(cx,x,y,L,w*1.1,d);cx.fillStyle='#fff';rr(cx,x,y,L,w*.55,d);for(let i=0;i<10;i++){const px=x+d*L*R(i,Math.floor(u*20)),py=y+(R(i,4)-.5)*w*2;cx.fillStyle='#fff7b0';cx.fillRect(px,py,5,2)}gl(cx,x+d*L,y,w*1.6,c1,a)},
 cero:(cx,x,y,L,w,u,a,d,c1,c2)=>{cx.globalAlpha=a;cx.fillStyle=c1||'#ff2040';cx.beginPath();const n=14;cx.moveTo(x,y-w*.6);for(let i=0;i<=n;i++){const q=i/n;cx.lineTo(x+d*L*q,y-w*(.65+.2*Math.sin(u*40+i*2)*(i%2?1:-1)))}for(let i=n;i>=0;i--){const q=i/n;cx.lineTo(x+d*L*q,y+w*(.65+.2*Math.sin(u*40+i*2.3)*(i%2?1:-1)))}cx.closePath();cx.fill();cx.fillStyle=c2||'#12040a';rr(cx,x,y,L,w*.9,d);cx.fillStyle='#ffd0d8';rr(cx,x,y,L,w*.25,d);gl(cx,x+d*L,y,w*1.2,c1||'#ff2040',a)},
 solar:(cx,x,y,L,w,u,a,d,c1,c2)=>{cx.globalAlpha=a;for(let i=0;i<22;i++){const q=i/22,px=x+d*L*q,py=y+Math.sin(u*14+i)*w*.18;drop(cx,px,py,w*(1.1-.3*q),w*.5*(1.1-.4*q),d>0?0:Math.PI,i%2?c1:c2||'#ff7a1f')}cx.fillStyle='#fff3c0';rr(cx,x,y,L,w*.35,d);gl(cx,x+d*L,y,w*1.5,c1,a);gl(cx,x,y,w*1.8,c1,a)},
 dragon:(cx,x,y,L,w,u,a,d,c1,c2)=>{cx.globalAlpha=a;for(let i=0;i<20;i++){const q=i/20,px=x+d*L*q,py=y+Math.sin(u*16+i*.8)*w*.2*q;drop(cx,px,py,w*(.7+q*.6),w*.5,d>0?0:Math.PI,i%3?c1:c2)}cx.fillStyle='#fff';cx.globalAlpha=a*.7;rr(cx,x,y,L*.9,w*.25,d);cx.globalAlpha=a;dragonHead(cx,x+d*L,y,w*.95,d,u,c1,c2);gl(cx,x+d*L,y,w*1.3,c1,a*.8)},
 enuma:(cx,x,y,L,w,u,a,d,c1,c2)=>{cx.globalAlpha=a*.5;cx.fillStyle=c1;rr(cx,x,y,L,w*1.5,d);cx.globalAlpha=a;cx.fillStyle=c2||'#ffd84a';rr(cx,x,y,L,w*.9,d);for(let i=0;i<12;i++){const q=(u*2.5+i/12)%1,px=x+d*L*q,sq=Math.abs(Math.sin(u*20+i));cx.strokeStyle=c1;cx.lineWidth=5;cx.beginPath();cx.ellipse(px,y,w*.18,w*(.7+.3*sq),0,0,TAU);cx.stroke()}cx.fillStyle='#fff';rr(cx,x,y,L,w*.25,d);gl(cx,x+d*L,y,w*1.5,c2||'#ffd84a',a)},
 rose:(cx,x,y,L,w,u,a,d,c1,c2)=>{cx.globalAlpha=a*.7;cx.fillStyle=c2||'#ff4aa0';rr(cx,x,y,L,w*1.6,d);cx.globalAlpha=a;cx.fillStyle=c1||'#2a1040';rr(cx,x,y,L,w*1.05,d);cx.fillStyle='#ffd0f0';rr(cx,x,y,L,w*.28,d);for(let i=0;i<9;i++){const q=(u*2+i/9)%1;ringP(cx,x+d*L*q,y,w*.55,3,c2||'#ff4aa0',a*(1-q))}gl(cx,x+d*L,y,w*1.5,c2||'#ff4aa0',a)},
 light:(cx,x,y,L,w,u,a,d,c1,c2)=>{cx.globalAlpha=a*.5;cx.fillStyle=c1;rr(cx,x,y,L,w*1.8,d);cx.globalAlpha=a;cx.fillStyle='#fffbe0';rr(cx,x,y,L,w*.9,d);for(let i=0;i<14;i++){const q=R(i,2),px=x+d*L*q,py=y+Math.sin(u*9+i*3)*w*.8;cx.fillStyle=c1;cx.globalAlpha=a;star(cx,px,py,2,6,4,u*4);cx.fill()}gl(cx,x+d*L,y,w*1.6,c1,a)},
 father:(cx,x,y,L,w,u,a,d,c1,c2)=>{BEAMS.ki(cx,x,y,L,w,u,a,d,c1,c2);cx.globalAlpha=a*.35;cx.fillStyle='#ffb040';cx.beginPath();cx.arc(x-d*40,y-70,26,0,TAU);cx.fill();cx.fillRect(x-d*62,y-48,44,86);cx.fillStyle='#ffd84a';cx.beginPath();cx.moveTo(x-d*54,y-92);cx.lineTo(x-d*40,y-125);cx.lineTo(x-d*26,y-92);cx.fill();cx.globalAlpha=1},
 lightning:(cx,x,y,L,w,u,a,d,c1,c2)=>{gl(cx,x+d*L*.5,y,w*2,c1,a*.5);for(let i=0;i<4;i++){cx.globalAlpha=a;bolt(cx,x,y+(i-1.5)*w*.3,x+d*L,y+(i-1.5)*w*.3,u,i%2?c1:'#ffffff',4,i*5,w*.45)}gl(cx,x+d*L,y,w*1.3,c1,a)},
 laser:(cx,x,y,L,w,u,a,d,c1,c2)=>{cx.globalAlpha=a;cx.fillStyle=c1;rr(cx,x,y,L,w*.7,d);cx.fillStyle='#fff';rr(cx,x,y,L,w*.25,d);for(let i=0;i<5;i++){cx.globalAlpha=a*.5;rr(cx,x,y+(i-2)*w*.5,L*(.5+R(i,1)*.5),3,d)}gl(cx,x,y,w*1.3,c1,a);gl(cx,x+d*L,y,w,c1,a)},
 twin:(cx,x,y,L,w,u,a,d,c1,c2)=>{cx.globalAlpha=a*.35;cx.fillStyle=c1;rr(cx,x,y,L,w*1.2,d);for(const sgn of[1,-1]){cx.strokeStyle=sgn>0?c1:c2;cx.lineWidth=w*.28;cx.globalAlpha=a;cx.beginPath();for(let i=0;i<=40;i++){const q=i/40;cx.lineTo(x+d*L*q,y+Math.sin(u*18+q*14)*sgn*w*.4)}cx.stroke()}cx.fillStyle='#fff';cx.globalAlpha=a;rr(cx,x,y,L,w*.2,d);gl(cx,x+d*L,y,w,c1,a)}
};
const preOrb=(c1)=>(cx,x,y,u,k)=>converge(cx,x,y,u,k,c1);
U.beam=o=>(f,s,m)=>{const D=s.T*m,d=f.f,ch=o.ch==null?.5:o.ch,dur=o.dur||.9,len=o.len||820,w=o.w||60,n=Math.max(4,Math.round(dur/.09)),hs=o.hs||vt(o.vt);lock(f,ch+dur+.3);
 add({dur:ch,dr:(cx,e,u,k)=>{add_(cx,1);(o.pre||preOrb(o.c1))(cx,f.x+d*(f.r+16),f.y-f.r,u,k,o.c1,o.c2,d,f)}});
 after(f,ch,()=>{if(o.sh)shake(o.sh);G().fl=Math.max(G().fl,.3);
  add({dur,dr:(cx,e,u,k)=>{const a=fade(k,.08,.22),L=Math.min(len,u*len*6);add_(cx,1);BEAMS[o.style||'ki'](cx,f.x+d*(f.r+10),f.y-f.r*.9,L,w*(.55+.45*a),u,a,d,o.c1,o.c2)},
   up:(dt,e)=>{if(f.st>0||f.hp<=0){e.dead=1;return}every(e,dt,dur/n,()=>{e.n=(e.n||0)+1;const L=Math.min(len,e.u*len*6);hitAt(f,s,f.x+d*(f.r+L/2),f.y-f.r*.9,L/2,w*.55,D/n,e.n>=n-1?(o.kbL||700):(o.kb||110),e.n>=n-1?.7:.12,{hs,big:e.n>=n-1});if(e.n%3===0)shake(o.sh?o.sh*.5:4)})},
   end:e=>{if(o.end)o.end(f,d,len)}})});};

/* ============================ ENGINE 2: ORB / BOMB ============================ */
const ORBS={
 sun:(cx,x,y,r,u,c1,c2)=>{gl(cx,x,y,r*2.6,c1,.55);cx.fillStyle=c1;cx.beginPath();cx.arc(x,y,r,0,TAU);cx.fill();cx.fillStyle='#fff';cx.beginPath();cx.arc(x,y,r*.65,0,TAU);cx.fill();for(let i=0;i<10;i++){const a=u*3+i*TAU/10;ringP(cx,x,y,r*(1.1+.15*Math.sin(u*9+i)),2,c1,.5);cx.fillStyle=c1;cx.fillRect(x+Math.cos(a)*r*1.5-2,y+Math.sin(a)*r*1.5-2,4,4)}},
 purple:(cx,x,y,r,u,c1,c2)=>{gl(cx,x,y,r*3,'#b06bff',.6);cx.fillStyle='#d8a8ff';cx.beginPath();cx.arc(x,y,r,0,TAU);cx.fill();cx.fillStyle='#14041f';cx.beginPath();cx.arc(x,y,r*.82,0,TAU);cx.fill();cx.strokeStyle='#fff';cx.lineWidth=2;for(let i=0;i<3;i++){cx.beginPath();cx.arc(x,y,r*(.4+i*.18),u*4+i,u*4+i+2.4);cx.stroke()}},
 death:(cx,x,y,r,u,c1,c2)=>{gl(cx,x,y,r*3,c1,.6);cx.fillStyle=c1;cx.beginPath();cx.arc(x,y,r,0,TAU);cx.fill();cx.fillStyle=c2||'#ff9a9a';cx.beginPath();cx.arc(x,y,r*.7,0,TAU);cx.fill();cx.fillStyle='#fff';cx.beginPath();cx.arc(x-r*.15,y-r*.15,r*.35,0,TAU);cx.fill();for(let i=0;i<3;i++)ringP(cx,x,y,r*(1.2+((u*1.5+i/3)%1)*.8),3,c1,1-((u*1.5+i/3)%1))},
 void:(cx,x,y,r,u,c1,c2)=>{gl(cx,x,y,r*2.8,c1,.55);cx.fillStyle='#05020a';cx.beginPath();cx.arc(x,y,r,0,TAU);cx.fill();cx.strokeStyle=c1;cx.lineWidth=3;for(let i=0;i<4;i++){cx.beginPath();cx.ellipse(x,y,r*(1.2+i*.2),r*(.4+i*.08),u*3+i,0,TAU);cx.stroke()}},
 planet:(cx,x,y,r,u,c1,c2)=>{cx.fillStyle=c2||'#5a4a3a';cx.beginPath();for(let i=0;i<=24;i++){const a=i*TAU/24,q=r*(.88+R(i,7)*.28);cx.lineTo(x+Math.cos(a)*q,y+Math.sin(a)*q)}cx.closePath();cx.fill();cx.strokeStyle=c1;cx.lineWidth=3;cx.stroke();cx.fillStyle='#00000055';for(let i=0;i<6;i++){cx.beginPath();cx.arc(x+(R(i,1)-.5)*r,y+(R(i,2)-.5)*r,r*(.08+R(i,3)*.12),0,TAU);cx.fill()}for(let i=0;i<9;i++){const a=u*2+i*TAU/9,q=r*(1.4+.3*Math.sin(u*5+i));cx.fillStyle=c2||'#5a4a3a';cx.fillRect(x+Math.cos(a)*q-5,y+Math.sin(a)*q*.6-5,10,10)}},
 galaxy:(cx,x,y,r,u,c1,c2)=>{gl(cx,x,y,r*2.6,c1,.6);for(let a=0;a<3;a++)spiral(cx,x,y,r*1.2,u+a*.2,2.2,a%2?c1:c2||'#ffffff',4,1);cx.fillStyle='#fff';cx.beginPath();cx.arc(x,y,r*.3,0,TAU);cx.fill();for(let i=0;i<14;i++){const a=i*2.4+u,q=r*R(i,5)*1.3;cx.fillRect(x+Math.cos(a)*q,y+Math.sin(a)*q,2,2)}},
 fire:(cx,x,y,r,u,c1,c2)=>{flameBall(cx,x,y,r*.9,u,c1,c2);for(let i=0;i<6;i++){const a=u*4+i*TAU/6;flameBall(cx,x+Math.cos(a)*r*1.2,y+Math.sin(a)*r*1.2,r*.3,u+i,c1,c2,i)}},
 grenade:(cx,x,y,r,u,c1,c2)=>{gl(cx,x,y,r*2.4,c1,.6);cx.fillStyle=c1;cx.beginPath();cx.arc(x,y,r,0,TAU);cx.fill();cx.strokeStyle=c2||'#fff3a0';cx.lineWidth=3;for(let i=0;i<8;i++){const a=i*TAU/8+u*2;cx.beginPath();cx.moveTo(x+Math.cos(a)*r*.2,y+Math.sin(a)*r*.2);cx.lineTo(x+Math.cos(a)*r*1.4,y+Math.sin(a)*r*1.4);cx.stroke()}cx.fillStyle='#fff';cx.beginPath();cx.arc(x,y,r*.45,0,TAU);cx.fill()},
 shuriken:(cx,x,y,r,u,c1,c2)=>{gl(cx,x,y,r*2.2,c1,.5);cx.save();cx.translate(x,y);cx.rotate(u*16);cx.fillStyle=c1;for(let i=0;i<4;i++){cx.rotate(TAU/4);cx.beginPath();cx.moveTo(0,0);cx.quadraticCurveTo(r*.6,-r*.2,r*1.5,-r*.05);cx.quadraticCurveTo(r*.7,r*.55,0,r*.3);cx.fill()}cx.fillStyle='#fff';cx.beginPath();cx.arc(0,0,r*.5,0,TAU);cx.fill();cx.restore();ringP(cx,x,y,r*1.5,2,'#fff',.6)},
 clay:(cx,x,y,r,u,c1,c2)=>{cx.fillStyle='#f4ecd8';cx.strokeStyle='#2a1a10';cx.lineWidth=3;cx.beginPath();cx.ellipse(x,y,r*1.3,r*.75,0,0,TAU);cx.fill();cx.stroke();cx.beginPath();cx.moveTo(x+r*1.1,y);cx.lineTo(x+r*1.9,y-r*.5);cx.lineTo(x+r*1.5,y+r*.2);cx.fill();cx.stroke();cx.fillStyle='#2a1a10';for(let i=-1;i<=1;i++)cx.fillRect(x+i*r*.6-3,y-3,6,6);cx.fillStyle=c1;cx.beginPath();cx.arc(x-r*.3,y-r*.1,r*.18,0,TAU);cx.fill()},
 pink:(cx,x,y,r,u,c1,c2)=>{gl(cx,x,y,r*2.8,c1,.6);cx.fillStyle=c1;cx.beginPath();cx.arc(x,y,r,0,TAU);cx.fill();cx.fillStyle='#fff';cx.beginPath();cx.arc(x,y,r*.55,0,TAU);cx.fill();for(let i=0;i<6;i++){const a=u*3+i*TAU/6;heart(cx,x+Math.cos(a)*r*1.5,y+Math.sin(a)*r*1.5,5);cx.fillStyle=c1;cx.fill()}},
 roller:(cx,x,y,r,u,c1,c2)=>{cx.fillStyle=c1||'#ffd84a';cx.strokeStyle='#2a2000';cx.lineWidth=3;cx.fillRect(x-r*1.3,y-r*.9,r*1.6,r*1.1);cx.strokeRect(x-r*1.3,y-r*.9,r*1.6,r*1.1);cx.fillRect(x+r*.3,y-r*.5,r*.8,r*.7);cx.strokeRect(x+r*.3,y-r*.5,r*.8,r*.7);cx.fillStyle='#555';cx.beginPath();cx.arc(x-r*.2,y+r*.25,r*.75,0,TAU);cx.fill();cx.stroke();cx.fillStyle='#999';cx.beginPath();cx.arc(x-r*.2,y+r*.25,r*.25,0,TAU);cx.fill();cx.fillStyle=c2||'#fff';text(cx,'ROAD ROLLER',x-r*.4,y-r*1.2,16,c2||'#fff',.9)},
 chaos:(cx,x,y,r,u,c1,c2)=>{gl(cx,x,y,r*2.4,c1,.5);cx.fillStyle='#0a0510';cx.beginPath();cx.arc(x,y,r,0,TAU);cx.fill();for(let i=0;i<8;i++){const a=u*(i%2?3:-3)+i,q=r*(1+(i%3)*.25);cx.strokeStyle=i%2?c1:c2||'#fff';cx.lineWidth=3;cx.beginPath();cx.arc(x,y,q,a,a+1.3);cx.stroke()}}
};
U.orb=o=>(f,s,m)=>{const D=s.T*m,d=f.f,mode=o.mode||'throw',r=o.r||52,hs=o.hs||vt(o.vt),ch=o.ch||.7,rad=o.rad||240;lock(f,ch+(o.after||.8));
 const P=ORBS[o.style||'sun'];
 const boom=(x,y)=>{ring2(x,y,rad,o.c1,.5);burst(x,y,o.c1,rad,.6,{star:1});shake(18);G().fl=Math.max(G().fl,.5);ground(x,o.c1,rad,.6);hitAt(f,s,x,y,rad,rad*.8,D*(o.lingerW?1-o.lingerW:.75),o.kbL||1000,.9,{hs,big:1});if(o.boom)o.boom(f,x,y,s,m);
  if(o.linger){add({x,y,dur:o.linger,dr:(cx,e,u,k)=>{const a=fade(k,.1,.4);add_(cx,1);gl(cx,x,y,rad*.8,o.c1,.4*a);P(cx,x,y,rad*.3*a,u*2,o.c1,o.c2)},up:(dt,e)=>{if(o.pull)for(const v of foesOf(f)){const dx=x-v.x;if(Math.abs(dx)<rad*1.6){v.vx=sg(dx)*Math.min(700,Math.abs(dx)*6);v.st=Math.max(v.st,.1)}}every(e,dt,.12,()=>{hitAt(f,s,x,y,rad*.8,rad*.6,D*(o.lingerW||.25)*.12/o.linger,120,.1,{hs})})}})}};
 if(mode==='foe'||mode==='self'){const t0=nearOf(f),bx=mode==='self'?f.x:cl(t0?t0.x:f.x+d*240,70,VW-70),by=mode==='self'?f.y-f.r-20:GY-110;
  add({dur:ch,dr:(cx,e,u,k)=>{add_(cx,1);if(o.pre)o.pre(cx,f,u,k,d);converge(cx,f.x+d*f.r,f.y-f.r,u,k,o.c1)}});
  after(f,ch,()=>{const t=nearOf(f),x2=mode==='self'?f.x:cl(t?t.x:bx,70,VW-70);add({dur:.6,dr:(cx,e,u,k)=>{add_(cx,1);P(cx,x2,by,r*(.3+.9*Math.min(1,u/.5)),u,o.c1,o.c2);if(mode==='foe'){cx.globalAlpha=.5;ellRing(cx,x2,GY-6,rad*k,14,3,o.c1,1)}}});
   after(f,.55,()=>boom(x2,by))});return}
 if(mode==='merge'){/* two orbs (left/right) converge to one in front, then fly (Hollow Purple) */
  const hx=f.x+d*(f.r+60),hy=f.y-f.r-20;add({dur:ch,dr:(cx,e,u,k)=>{add_(cx,1);const sp=(1-k)*110;ORBS.sun(cx,hx,hy-sp*.4,16+k*8,u,o.cA||o.c1,o.cA||o.c1);ORBS.sun(cx,hx,hy+sp*.4+10,16+k*8,u,o.cB||o.c2||o.c1,o.cB||o.c2||o.c1)}});
  after(f,ch,()=>{mover(f,s,Object.assign(toward({x:hx,y:hy},aimOf(f),o.sp||620),{x:hx,y:hy,r:r*.9,flat:1.3,dur:1.5,d:D*.35,kb:600,st:.5,multi:0,stop:1,hsx:hs,dr:(cx,e,u)=>{add_(cx,1);P(cx,e.x,e.y,r,u,o.c1,o.c2)},end:e=>boom(e.x,e.y)}))});return}
 if(mode==='drop'){const e0=nearOf(f),x=cl(e0?e0.x:f.x+d*240,60,VW-60);
  add({dur:ch,dr:(cx,e,u,k)=>{add_(cx,1);if(o.pre)o.pre(cx,f,u,k,d);P(cx,f.x,f.y-f.r-90-r*.4,(8+k*r)*.9,u,o.c1,o.c2);converge(cx,f.x,f.y-f.r-90,u,k,o.c1)}});
  after(f,ch,()=>{const t=nearOf(f),xx=cl(t?t.x:x,60,VW-60);mover(f,s,{x:xx,y:-90,vx:0,vy:o.sp||560,r:r,flat:1,dur:2.4,gnd:1,gndEnd:0,d:D*.25,kb:500,st:.5,stop:0,hsx:hs,dr:(cx,e,u)=>{add_(cx,1);P(cx,e.x,e.y,r,u+e.x,o.c1,o.c2);cx.globalAlpha=.4;L2(cx,e.x,e.y-r,e.x,e.y-r-260,r*.7,o.c1)},fn:e=>{if(e.y>GY-r*.8){e.dead=1;boom(e.x,GY-r)}}})});return}
 /* throw (default): held at the hand, grows, then flies */
 const hx=f.x+d*(f.r+40),hy=f.y-f.r-(o.lift||0);
 add({dur:ch,dr:(cx,e,u,k)=>{add_(cx,1);if(o.pre)o.pre(cx,f,u,k,d);P(cx,hx,hy,8+k*r*.8,u,o.c1,o.c2);converge(cx,hx,hy,u,k,o.c1)}});
 after(f,ch,()=>{mover(f,s,Object.assign(toward({x:hx,y:hy},aimOf(f),o.sp||640),{x:hx,y:hy,r:r,flat:1.2,dur:1.6,d:D*.25,kb:500,st:.5,stop:1,hsx:hs,dr:(cx,e,u)=>{add_(cx,1);P(cx,e.x,e.y,r,u,o.c1,o.c2)},end:e=>boom(e.x,e.y)}))})};

/* ============================ ENGINE 3: RAIN (things fall / fly in) ============================ */
const RAINS={
 sword:(cx,x,y,a,r,u,c1,c2)=>{swordP(cx,x,y,r*3.2,r*.28,a,c1,c2||'#fff')},
 spear:(cx,x,y,a,r,u,c1,c2)=>{cx.save();cx.translate(x,y);cx.rotate(a);cx.strokeStyle=c2||'#333';cx.lineWidth=4;cx.beginPath();cx.moveTo(-r*3,0);cx.lineTo(r*2,0);cx.stroke();cx.fillStyle=c1;cx.beginPath();cx.moveTo(r*3.2,0);cx.lineTo(r*1.8,-r*.5);cx.lineTo(r*1.8,r*.5);cx.fill();cx.restore()},
 meteor:(cx,x,y,a,r,u,c1,c2)=>{cx.save();cx.translate(x,y);cx.rotate(a);for(let i=0;i<6;i++){cx.globalAlpha=.5*(1-i/6);cx.fillStyle=c1;cx.beginPath();cx.arc(-i*r*.9,0,r*(1-i*.1),0,TAU);cx.fill()}cx.globalAlpha=1;cx.fillStyle=c2||'#5a3a2a';cx.beginPath();for(let i=0;i<=10;i++){const q=i*TAU/10;cx.lineTo(Math.cos(q)*r*(.8+R(i,9)*.4),Math.sin(q)*r*(.8+R(i,9)*.4))}cx.fill();cx.restore()},
 petal:(cx,x,y,a,r,u,c1,c2)=>{cx.save();cx.translate(x,y);cx.rotate(a+u*5);cx.fillStyle=c1;cx.beginPath();cx.moveTo(0,-r*.3);cx.quadraticCurveTo(r*1.6,-r*.9,r*2.2,0);cx.quadraticCurveTo(r*1.6,r*.9,0,r*.3);cx.fill();cx.strokeStyle=c2||'#fff';cx.lineWidth=1.5;cx.stroke();cx.restore()},
 bolt:(cx,x,y,a,r,u,c1)=>{bolt(cx,x-Math.cos(a)*r*5,y-Math.sin(a)*r*5,x,y,u,c1,4,Math.floor(x),8)},
 icicle:(cx,x,y,a,r,u,c1,c2)=>{shard(cx,x,y,r*3,r*.5,a,c1,c2||'#fff')},
 arrow:(cx,x,y,a,r,u,c1,c2)=>{cx.save();cx.translate(x,y);cx.rotate(a);gl(cx,0,0,r*3,c1,.5);cx.fillStyle=c1;cx.beginPath();cx.moveTo(r*3,0);cx.lineTo(0,-r*.7);cx.lineTo(r*.6,0);cx.lineTo(0,r*.7);cx.fill();cx.fillStyle='#fff';cx.fillRect(-r*3,-1.5,r*3,3);cx.restore()},
 kunai:(cx,x,y,a,r,u,c1,c2)=>{cx.save();cx.translate(x,y);cx.rotate(a);cx.fillStyle=c1;cx.beginPath();cx.moveTo(r*2.2,0);cx.lineTo(0,-r*.7);cx.lineTo(-r*.4,0);cx.lineTo(0,r*.7);cx.fill();cx.strokeStyle=c2||'#222';cx.lineWidth=3;cx.beginPath();cx.moveTo(-r*.4,0);cx.lineTo(-r*1.5,0);cx.stroke();cx.beginPath();cx.arc(-r*1.8,0,r*.35,0,TAU);cx.stroke();cx.restore()},
 fist:(cx,x,y,a,r,u,c1,c2)=>{cx.save();cx.translate(x,y);cx.rotate(a);gl(cx,0,0,r*2.4,c1,.5);fistP(cx,0,0,r*1.6,1,c2||'#ffcfa0');cx.restore()},
 beam:(cx,x,y,a,r,u,c1)=>{cx.save();cx.translate(x,y);cx.rotate(a);cx.fillStyle=c1;cx.globalAlpha=.4;cx.fillRect(-r*14,-r*.9,r*14,r*1.8);cx.globalAlpha=1;cx.fillStyle=c1;cx.fillRect(-r*14,-r*.5,r*14,r);cx.fillStyle='#fff';cx.fillRect(-r*14,-r*.2,r*14,r*.4);gl(cx,0,0,r*2,c1,.9);cx.restore()},
 feather:(cx,x,y,a,r,u,c1,c2)=>{leaf(cx,x,y,r*1.8,a+Math.sin(u*9)*.4,c1)},
 star:(cx,x,y,a,r,u,c1,c2)=>{gl(cx,x,y,r*2.6,c1,.6);cx.fillStyle=c2||'#fff';star(cx,x,y,r*.5,r*1.5,5,u*6);cx.fill()},
 puppet:(cx,x,y,a,r,u,c1,c2)=>{cx.save();cx.translate(x,y);cx.rotate(a*.2);cx.fillStyle=c1;cx.fillRect(-r*.6,-r*.9,r*1.2,r*1.8);cx.fillStyle='#e8d0a8';cx.beginPath();cx.arc(0,-r*1.3,r*.55,0,TAU);cx.fill();cx.strokeStyle='#222';cx.lineWidth=2;cx.stroke();cx.strokeStyle=c2||'#bbb';cx.lineWidth=4;cx.beginPath();cx.moveTo(r*.6,-r*.3);cx.lineTo(r*2.2,-r*.9);cx.stroke();cx.strokeStyle='#ffffff77';cx.lineWidth=1;cx.beginPath();cx.moveTo(0,-r*1.8);cx.lineTo(0,-r*6);cx.stroke();cx.restore()},
 lava:(cx,x,y,a,r,u,c1,c2)=>{cx.save();cx.translate(x,y);cx.rotate(a);for(let i=0;i<5;i++){cx.globalAlpha=.4*(1-i/5);cx.fillStyle=c1;cx.beginPath();cx.arc(-i*r,0,r*(1.2-i*.15),0,TAU);cx.fill()}cx.globalAlpha=1;fistP(cx,0,0,r*2,1,c2||'#d04010','#300800');gl(cx,0,0,r*2.4,c1,.5);cx.restore()},
 skull:(cx,x,y,a,r,u,c1,c2)=>{gl(cx,x,y,r*2.4,c1,.6);cx.fillStyle=c2||'#e8e8f0';cx.beginPath();cx.arc(x,y,r*1.1,0,TAU);cx.fill();cx.fillRect(x-r*.6,y,r*1.2,r*.9);cx.fillStyle='#10061a';cx.beginPath();cx.arc(x-r*.4,y-r*.1,r*.3,0,TAU);cx.arc(x+r*.4,y-r*.1,r*.3,0,TAU);cx.fill()},
 crescent:(cx,x,y,a,r,u,c1,c2)=>{cx.save();cx.translate(x,y);gl(cx,0,0,r*3,c1,.4);crescent(cx,0,0,r*3,.4,a,c1,c2||'#fff');cx.restore()},
 orbs:(cx,x,y,a,r,u,c1,c2)=>{gl(cx,x,y,r*2.4,c1,.6);cx.fillStyle=c2||'#fff';cx.beginPath();cx.arc(x,y,r*.8,0,TAU);cx.fill()}
};
U.rain=o=>(f,s,m)=>{const D=s.T*m,d=f.f,n=o.n||12,gap=o.gap||.07,hs=o.hs||vt(o.vt),r=o.r||12,dir=o.dir||'top',ch=o.ch||.4;lock(f,ch+n*gap*.6+.45);
 if(o.pre)add({dur:ch,dr:(cx,e,u,k)=>{add_(cx,1);o.pre(cx,f,u,k,d)}});
 else add({dur:ch,dr:(cx,e,u,k)=>{add_(cx,1);converge(cx,f.x+d*f.r*.6,f.y-f.r-30,u,k,o.c1)}});
 const P=RAINS[o.shape||'sword'];if(o.freeze)freezeAll(f,o.freeze.dur,o.c1,o.freeze.tint);
 for(let i=0;i<n;i++)after(f,ch+i*gap,()=>{const t=nearOf(f),tx=cl((t?t.x:f.x+d*240)+(R(i,5)-.5)*(o.area||260),30,VW-30),last=i===n-1,w=last?o.lw||.2:(1-(o.lw||.2))/Math.max(1,n-1);
  let sx,sy,sp=o.sp||900,a;
  if(dir==='arc'){const ang=-1.9+i/(n-1)*1.3;sx=f.x-d*60+Math.cos(ang)*d*90;sy=f.y-f.r-60+Math.sin(ang)*90;a=Math.atan2(GY-60-sy,tx-sx)}
  else if(dir==='fan'){sx=f.x+d*60;sy=f.y-f.r;a=Math.atan2(GY-60-sy,tx-sx)}
  else{sx=tx+(o.slant||0)*-1;sy=-40;a=Math.atan2(GY-60-sy,tx-sx)}
  const ty=GY-30-R(i,8)*40;
  mover(f,s,{x:sx,y:sy,vx:Math.cos(a)*sp,vy:Math.sin(a)*sp,r:r*1.2,dur:2,d:D*w*.35,kb:o.kb||160,st:.25,stop:1,hsx:hs,dr:(cx,e,u)=>{add_(cx,1);P(cx,e.x,e.y,Math.atan2(e.vy,e.vx),r,u,o.c1,o.c2)},
   end:e=>{if(o.fxImp)o.fxImp(e.x,e.y,i,last);else burst(e.x,e.y,o.c1,last?200:70,.35);hitAt(f,s,e.x,e.y,o.br||70,90,D*w*.65,last?(o.kbL||700):(o.kb||160),last?.8:.25,{hs,big:last});if(last){shake(14);G().fl=Math.max(G().fl,.25)}else shake(3);if(i%3===0)ground(e.x,o.c1,70,.35)}})});};

/* ============================ ENGINE 4: PILLARS / ERUPTIONS ============================ */
const PILS={
 fire:(cx,x,h,u,k,c1,c2,i)=>{for(let j=0;j<7;j++){const q=j/7,y=GY-h*q*k;drop(cx,x+Math.sin(u*14+j+i)*12*q,y,h*.28,26*(1-q*.6),-Math.PI/2,j%2?c1:c2||'#fff3a0')}},
 ice:(cx,x,h,u,k,c1,c2)=>{cx.fillStyle=c1;cx.globalAlpha=.9;cx.beginPath();cx.moveTo(x-26,GY);cx.lineTo(x-12,GY-h*k);cx.lineTo(x+4,GY-h*k*.7);cx.lineTo(x+16,GY-h*k*1.05);cx.lineTo(x+28,GY);cx.closePath();cx.fill();cx.strokeStyle=c2||'#fff';cx.lineWidth=2;cx.stroke();cx.globalAlpha=.7;cx.beginPath();cx.moveTo(x-6,GY);cx.lineTo(x-2,GY-h*k*.8);cx.stroke();cx.globalAlpha=1},
 stone:(cx,x,h,u,k,c1,c2)=>{cx.fillStyle=c1;cx.strokeStyle=c2||'#222';cx.lineWidth=3;cx.beginPath();cx.moveTo(x-32,GY);cx.lineTo(x-24,GY-h*k*.8);cx.lineTo(x-6,GY-h*k);cx.lineTo(x+20,GY-h*k*.85);cx.lineTo(x+32,GY);cx.closePath();cx.fill();cx.stroke()},
 sand:(cx,x,h,u,k,c1,c2,i)=>{cx.fillStyle=c1;cx.beginPath();cx.moveTo(x-34,GY);for(let j=0;j<=8;j++){const q=j/8;cx.lineTo(x-30*(1-q)+Math.sin(u*12+j)*6,GY-h*k*q)}for(let j=8;j>=0;j--){const q=j/8;cx.lineTo(x+30*(1-q)+Math.sin(u*12+j+2)*6,GY-h*k*q)}cx.fill()},
 tree:(cx,x,h,u,k,c1,c2)=>{cx.strokeStyle=c1;cx.lineWidth=18;cx.beginPath();for(let j=0;j<=10;j++){const q=j/10;cx.lineTo(x+Math.sin(q*5+x)*20*q,GY-h*k*q)}cx.stroke();cx.strokeStyle=c2||'#2a7a2a';cx.lineWidth=7;for(let j=2;j<9;j+=2){const q=j/10,bx=x+Math.sin(q*5+x)*20*q,by=GY-h*k*q;cx.beginPath();cx.moveTo(bx,by);cx.lineTo(bx+(j%4?40:-40)*k,by-26*k);cx.stroke()}},
 water:(cx,x,h,u,k,c1,c2)=>{cx.fillStyle=c1;cx.globalAlpha=.85;cx.beginPath();cx.moveTo(x-30,GY);for(let j=0;j<=8;j++)cx.lineTo(x-26+Math.sin(u*10+j)*5,GY-h*k*j/8);for(let j=8;j>=0;j--)cx.lineTo(x+26+Math.sin(u*10+j+2)*5,GY-h*k*j/8);cx.lineTo(x+30,GY);cx.fill();cx.fillStyle='#fff';cx.globalAlpha=.8;cx.beginPath();cx.arc(x,GY-h*k,18,0,TAU);cx.fill();cx.globalAlpha=1},
 thorn:(cx,x,h,u,k,c1,c2)=>{cx.fillStyle=c1;cx.strokeStyle=c2||'#000';cx.lineWidth=2;for(let j=-1;j<=1;j++){cx.beginPath();cx.moveTo(x+j*18-9,GY);cx.lineTo(x+j*18+(j*6),GY-h*k*(j?.7:1));cx.lineTo(x+j*18+9,GY);cx.closePath();cx.fill();cx.stroke()}},
 crystal:(cx,x,h,u,k,c1,c2)=>{for(let j=-1;j<=1;j++){cx.fillStyle=j?c1:c2||'#fff';cx.globalAlpha=.9;cx.beginPath();cx.moveTo(x+j*20-12,GY);cx.lineTo(x+j*20-8,GY-h*k*(j?.7:1));cx.lineTo(x+j*20,GY-h*k*(j?.8:1.1));cx.lineTo(x+j*20+8,GY-h*k*(j?.7:1));cx.lineTo(x+j*20+12,GY);cx.fill();cx.strokeStyle='#fff';cx.lineWidth=1.5;cx.stroke()}cx.globalAlpha=1},
 lightning:(cx,x,h,u,k,c1)=>{bolt(cx,x,GY,x+Math.sin(x)*20,GY-h*k,u,c1,6,Math.floor(x),14);gl(cx,x,GY-8,50,c1,.6)},
 hell:(cx,x,h,u,k,c1,c2,i)=>{PILS.fire(cx,x,h,u,k,c1,c2,i);cx.fillStyle='#fff';cx.globalAlpha=.9;if(k>.5){cx.beginPath();cx.moveTo(x-16,GY-h*k*.85);cx.lineTo(x-4,GY-h*k*.8);cx.lineTo(x-14,GY-h*k*.75);cx.fill();cx.beginPath();cx.moveTo(x+16,GY-h*k*.85);cx.lineTo(x+4,GY-h*k*.8);cx.lineTo(x+14,GY-h*k*.75);cx.fill()}cx.globalAlpha=1},
 hammer:(cx,x,h,u,k,c1,c2)=>{PILS.stone(cx,x,h*.8,u,k,c1,c2);cx.strokeStyle=c2||'#222';cx.lineWidth=2;for(let j=0;j<4;j++){cx.beginPath();cx.moveTo(x-50+j*30,GY);cx.lineTo(x-44+j*30+R(j,1)*10,GY+4)}},
 alchemy:(cx,x,h,u,k,c1,c2,i)=>{PILS.stone(cx,x,h,u,k,c1,'#fff');bolt(cx,x-20,GY-4,x+20,GY-h*k,u,c2||'#8ad0ff',3,i,8)},
 bone:(cx,x,h,u,k,c1,c2)=>{cx.strokeStyle=c1;cx.lineWidth=10;cx.lineCap='round';cx.beginPath();cx.moveTo(x,GY);cx.lineTo(x+8,GY-h*k);cx.stroke();cx.fillStyle=c1;for(const s2 of[-1,1]){cx.beginPath();cx.arc(x+8+s2*5,GY-h*k,7,0,TAU);cx.fill()}},
 leaf:(cx,x,h,u,k,c1,c2,i)=>{for(let j=0;j<6;j++){const q=j/6;leaf(cx,x+Math.sin(u*6+j+i)*26*q,GY-h*k*q,14+q*12,-1.2+Math.sin(j+i),j%2?c1:c2||'#fff')}}
};
U.pillars=o=>(f,s,m)=>{const D=s.T*m,d=f.f,n=o.n||9,gap=o.gap||.07,step=o.step||70,hs=o.hs||vt(o.vt),dir=o.dir||'fwd',h=o.h||150,P=PILS[o.style||'fire'];lock(f,.4+n*gap*.6+.4);
 if(o.pre)add({dur:o.pret||.4,dr:(cx,e,u,k)=>{add_(cx,1);o.pre(cx,f,u,k,d)}});
 if(o.sheet)add({dur:n*gap+.7,dr:(cx,e,u,k)=>{add_(cx,0);o.sheet(cx,f,u,k,d,step*n)}});
 const org=nearOf(f);const ox=dir==='foe'?cl(org?org.x:f.x+d*220,60,VW-60):f.x;
 for(let i=1;i<=n;i++)after(f,(o.t0||.3)+i*gap,()=>{let xs=dir==='both'?[ox+i*step,ox-i*step]:dir==='foe'?[ox+(i%2?1:-1)*Math.ceil((i-1)/2)*step]:[ox+d*i*step],last=i===n;
  if(last){const tl=nearOf(f);if(tl)xs.length=0,xs.push(tl.x)}
  for(const x0 of xs){const x=cl(x0,20,VW-20),hh=h*(o.grow?(.6+.8*i/n):1);add({x,dur:o.life||.7,dr:(cx,e,u,k)=>{add_(cx,0);cx.globalAlpha=fade(k,.12,.45);P(cx,x,hh,u,Math.min(1,u/.14),o.c1,o.c2,i);if(o.glow){add_(cx,1);gl(cx,x,GY-hh*.4,hh*.5,o.c1,.35*fade(k,.12,.45))}}});
   hitAt(f,s,x,GY-hh/2,(o.w||48),hh/2+30,D*(last?(o.lw||.35):(o.pw||.15))/xs.length,last?(o.kbL||750):(o.kb||320),last?.8:.4,{hs,big:last});A.pt(x,GY,o.c1,5,200,.35)}
  shake(last?16:6);if(last)G().fl=Math.max(G().fl,.2)})};
PILS.foot=(cx,x,h,u,k,c1,c2)=>{const y=GY-(1-k)*420;cx.fillStyle=c1;cx.strokeStyle=c2||'#3a2a1a';cx.lineWidth=4;cx.beginPath();cx.moveTo(x-46,y-150);cx.lineTo(x-52,y-14);cx.quadraticCurveTo(x-60,y,x-34,y);cx.lineTo(x+54,y);cx.quadraticCurveTo(x+66,y-4,x+50,y-16);cx.lineTo(x+40,y-150);cx.closePath();cx.fill();cx.stroke();cx.strokeStyle='#ffffffaa';cx.lineWidth=2;for(let j=0;j<5;j++){cx.beginPath();cx.moveTo(x-40+j*20,y-130);cx.lineTo(x-42+j*20,y-60)}cx.stroke();if(k>.9){cx.fillStyle='#fff';cx.globalAlpha=.6;for(let j=0;j<6;j++)cx.fillRect(x-60+j*24,GY-30-R(j,2)*50,18,18);cx.globalAlpha=1}};

/* ============================ ENGINE 5: BARRAGE (teleport-flurry on the foe, optionally with a time stop) ============================ */
const BAR={
 fist:(cx,x,y,u,k,d,i,last,c1,c2,f,wd)=>{const q=1-k;cx.globalAlpha=q;L2(cx,x-d*90,y+(R(i,1)-.5)*30,x,y,9,c1);fistP(cx,x-d*10,y+(R(i,2)-.5)*40,34+(last?30:0),d,c2||'#ffcfa0');gl(cx,x,y,40*q+10,c1,q);if(i%3===0)text(cx,wd||'ORA!',x-d*30,y-50-(i%2)*14,20,c1,q,(R(i,4)-.5)*.5)},
 palm:(cx,x,y,u,k,d,i,last,c1,c2)=>{const q=1-k;cx.globalAlpha=q;cx.fillStyle=c1;star(cx,x,y,5,22+(last?20:0),8,i);cx.fill();ringP(cx,x,y,20+u*90,3,c2||'#fff',q);cx.fillStyle='#fff';cx.beginPath();cx.arc(x,y,5,0,TAU);cx.fill()},
 kick:(cx,x,y,u,k,d,i,last,c1,c2)=>{const q=1-k;cx.save();cx.translate(x,y);cx.globalAlpha=q;for(let j=0;j<3;j++)crescent(cx,-d*10,(j-1)*8,50+j*10,.3,d>0?(i%2?.4:-.4):Math.PI+(i%2?.4:-.4),j?c1:c2||'#ffd84a');gl(cx,0,0,40,c1,q);cx.restore()},
 slash:(cx,x,y,u,k,d,i,last,c1,c2)=>{const q=1-k,a=(R(i,3)-.5)*2.2;slashLine(cx,x,y,90+(last?50:0),a,10,c1,q);if(last)slashLine(cx,x,y,110,-a,10,c2||c1,q)},
 x:(cx,x,y,u,k,d,i,last,c1,c2)=>{const q=1-k;slashLine(cx,x,y,100,.7,9,c1,q);slashLine(cx,x,y,100,-.7,9,c2||c1,q);gl(cx,x,y,50*q,c1,q)},
 line:(cx,x,y,u,k,d,i,last,c1,c2)=>{const q=1-k;cx.globalAlpha=q;L2(cx,x-d*160,y,x+d*160,y,12*q+2,c1);L2(cx,x-d*160,y,x+d*160,y,4,'#fff')},
 nine:(cx,x,y,u,k,d,i,last,c1,c2)=>{const q=1-k;for(let j=0;j<9;j++){const a=-1.2+j*.3;cx.globalAlpha=q;slashLine(cx,x,y,110,a,7,j%2?c1:c2||'#fff',q)}gl(cx,x,y,70*q,c1,q)},
 bolt:(cx,x,y,u,k,d,i,last,c1,c2,f)=>{const q=1-k;cx.globalAlpha=q;bolt(cx,f.x,f.y-f.r,x,y,u,c1,5,i,18);gl(cx,x,y,45*q,c1,q)},
 star:(cx,x,y,u,k,d,i,last,c1,c2)=>{const q=1-k;cx.globalAlpha=q;for(let j=0;j<8;j++){const a=j*TAU/8+i;L2(cx,x,y,x+Math.cos(a)*(40+u*120),y+Math.sin(a)*(40+u*120),4,j%2?c1:c2||'#fff')}gl(cx,x,y,40*q,c1,q)},
 claw:(cx,x,y,u,k,d,i,last,c1,c2)=>{const q=1-k;cx.globalAlpha=q;for(let j=-1;j<=1;j++)L2(cx,x-d*40+j*18,y-60+j*8,x+d*40+j*18,y+60+j*8,7*q+1,c1);gl(cx,x,y,30,c1,q)},
 snow:(cx,x,y,u,k,d,i,last,c1,c2)=>{const q=1-k;cx.globalAlpha=q;snow(cx,x,y,26+u*60,c1,i+u*4,3);gl(cx,x,y,40*q,c2||c1,q*.6)},
 flame:(cx,x,y,u,k,d,i,last,c1,c2)=>{const q=1-k;cx.globalAlpha=q;flameBall(cx,x,y,22+(last?20:0),u*3+i,c1,c2||'#ffd84a',i)},
 shot:(cx,x,y,u,k,d,i,last,c1,c2,f)=>{const q=1-k;cx.globalAlpha=q;L2(cx,f.x+d*f.r,f.y-f.r,x,y,6,c1);gl(cx,x,y,36*q+8,c1,q);cx.fillStyle='#fff';cx.beginPath();cx.arc(x,y,6,0,TAU);cx.fill()},
 halo:(cx,x,y,u,k,d,i,last,c1,c2)=>{const q=1-k;cx.globalAlpha=q;ellRing(cx,x,y,40+u*70,40+u*70,6,c1,q);ellRing(cx,x,y,28+u*50,28+u*50,3,c2||'#ffd84a',q);gl(cx,x,y,50*q,c1,q);for(let j=0;j<8;j++){const g=j*TAU/8+i;drop(cx,x+Math.cos(g)*(50+u*60),y+Math.sin(g)*(50+u*60),22,6,g,c1)}},
 spin:(cx,x,y,u,k,d,i,last,c1,c2)=>{const q=1-k;cx.globalAlpha=q;for(let j=0;j<3;j++){const g=u*18+j*TAU/3+i;crescent(cx,x+Math.cos(g)*55,y+Math.sin(g)*40,40,.35,g+Math.PI/2,c1,c2||'#fff')}ellRing(cx,x,y,70,48,3,c1,q*.6);gl(cx,x,y,40*q,c1,q)},
 gear:(cx,x,y,u,k,d,i,last,c1,c2)=>{const q=1-k;cx.globalAlpha=q;gl(cx,x,y,50*q,c1,q);L2(cx,x-d*110,y,x,y,12,c1);fistP(cx,x,y,40,d,'#9aa0b0','#222');for(let j=0;j<5;j++){cx.fillStyle='#ffd84a';cx.fillRect(x+(R(i,j)-.5)*80,y+(R(j,i)-.5)*60,4,4)}}
};
const FINS={
 burst:(x,y,d,c1,c2)=>{burst(x,y,c1,200,.55,{star:1});ring2(x,y,160,c2||c1,.5)},
 cross:(x,y,d,c1,c2)=>{add({x,y,dur:.5,dr:(cx,e,u,k)=>{const q=1-k;add_(cx,1);slashLine(cx,x,y,170,.8,18,c1,q);slashLine(cx,x,y,170,-.8,18,c2||c1,q);gl(cx,x,y,120*q,c1,q)}});burst(x,y,c1,150,.5)},
 fist:(x,y,d,c1,c2)=>{add({x,y,dur:.5,dr:(cx,e,u,k)=>{const q=1-k;add_(cx,1);gl(cx,x,y,150*q,c1,q);cx.globalAlpha=q;fistP(cx,x-d*(1-q)*40,y,150*(.6+.4*q),d,c2||'#ffcfa0')}});burst(x,y,c1,220,.6,{star:1})},
 pillar:(x,y,d,c1,c2)=>{add({x,dur:.6,dr:(cx,e,u,k)=>{const q=1-k;add_(cx,1);cx.globalAlpha=q;cx.fillStyle=c1;cx.fillRect(x-50*q,0,100*q,GY);cx.fillStyle='#fff';cx.fillRect(x-18*q,0,36*q,GY)}});burst(x,GY-20,c1,200,.5)},
 none:()=>{}
};
U.barrage=o=>(f,s,m)=>{const D=s.T*m,d0=f.f,n=o.n||12,gap=o.gap||.07,rg=o.rng||90,hs=o.hs||vt(o.vt),t0=o.t0||.25,P=BAR[o.style||'fist'],tt=t0+n*gap+(o.fd?o.fd:.2)+.4;lock(f,tt);f.xt=Math.max(f.xt,tt);
 if(o.freeze)freezeAll(f,o.freeze.dur||tt-.2,o.c1,o.freeze.tint);
 if(o.bg)add({dur:tt,dr:(cx,e,u,k)=>{o.bg(cx,u,k,f,fade(k,.1,.2))}});
 if(o.pre)add({dur:t0,dr:(cx,e,u,k)=>{add_(cx,1);o.pre(cx,f,u,k,f.f)}});
 for(let i=0;i<n;i++)after(f,t0+i*gap,()=>{const e=nearOf(f);if(!e)return;const dx=e.x-f.x;f.f=sg(dx)||f.f;const d=f.f,last=i===n-1;
  if(o.tele)f.x=cl(e.x-(o.side?(i%2?1:-1):(sg(dx)||1))*(rg*.6),30,VW-30);else if(Math.abs(dx)>rg-10)f.x=cl(f.x+sg(dx)*Math.min(Math.abs(dx)-(rg-30),130),30,VW-30);
  const x=e.x+(o.spread?(R(i,2)-.5)*o.spread:0),y=e.y-e.r+(R(i,5)-.5)*(o.sy||40),lw=o.lw==null?.18:o.lw;
  add({dur:o.hd||.22,dr:(cx,en,u,k)=>{add_(cx,1);P(cx,x,y,u,k,d,i,last,o.c1,o.c2,f,o.word)}});
  hitAt(f,s,e.x,e.y-e.r,rg+e.r,90,D*(last?lw:(1-lw)/Math.max(1,n-1)),last?(o.kbL||750):(o.kb||80),last?.8:.08,{hs,big:last});A.pt(x,y,o.c1,3,200,.25);if(o.each)o.each(i,x,y,d,last);shake(last?14:2);
  if(last){(FINS[o.fin||'burst']||FINS.burst)(x,y,d,o.c1,o.c2);G().fl=Math.max(G().fl,.3);if(o.fin2)o.fin2(f,x,y,d)}})};

/* ============================ ENGINE 6: FIELD / DOMAIN (a dome or screen effect around the foe with timed cuts) ============================ */
const DOMES={
 shrine:(cx,x,y,r,u,k,a,c1,c2)=>{cx.globalAlpha=a*.55;cx.fillStyle='#14020a';cx.beginPath();cx.arc(x,GY,r,Math.PI,0);cx.fill();cx.globalAlpha=a;cx.fillStyle='#2a0610';cx.strokeStyle=c1;cx.lineWidth=3;cx.beginPath();cx.moveTo(x-90,GY-30);cx.lineTo(x-70,GY-130);cx.lineTo(x-110,GY-130);cx.lineTo(x,GY-190);cx.lineTo(x+110,GY-130);cx.lineTo(x+70,GY-130);cx.lineTo(x+90,GY-30);cx.closePath();cx.fill();cx.stroke();for(let i=0;i<6;i++){cx.fillStyle='#f4eede';cx.beginPath();const sx=x-70+i*28;cx.moveTo(sx,GY-30);cx.lineTo(sx+6,GY-60-R(i,3)*30);cx.lineTo(sx+12,GY-30);cx.fill()}},
 rift:(cx,x,y,r,u,k,a,c1,c2)=>{cx.globalAlpha=a*.6;cx.fillStyle='#05020a';cx.beginPath();cx.arc(x,y,r,0,TAU);cx.fill();for(let i=0;i<9;i++){const q=u*2+i;cx.strokeStyle=i%2?c1:c2||'#ff40a0';cx.lineWidth=3;cx.globalAlpha=a;bolt(cx,x+Math.cos(i*.7)*r*.2,y+Math.sin(i*.7)*r*.2,x+Math.cos(i*.7+q*.1)*r,y+Math.sin(i*.7+q*.1)*r,u,cx.strokeStyle,3,i,18)}},
 origin:(cx,x,y,r,u,k,a,c1,c2)=>{cx.globalAlpha=a*.5;cx.fillStyle='#0a0414';cx.beginPath();cx.arc(x,y,r,0,TAU);cx.fill();add_(cx,1);cx.globalAlpha=a;rune(cx,x,y-40,r*.8,u,c1,8,3);rune(cx,x,y-40,r*.5,-u,c2||'#fff',6,2);gl(cx,x,y-40,r*.45,'#000000',.0);cx.fillStyle='#000';cx.beginPath();cx.arc(x,y-170-k*20,40,0,TAU);cx.fill();ringP(cx,x,y-170-k*20,46,5,c1,a)},
 erase:(cx,x,y,r,u,k,a,c1,c2)=>{cx.globalAlpha=a*.55;cx.fillStyle='#fff';cx.beginPath();cx.arc(x,y,r*k,0,TAU);cx.fill();cx.globalAlpha=a;cx.fillStyle=c1||'#e8e0ff';for(let i=0;i<46;i++){const q=R(i,1)*TAU,rr2=R(i,2)*r*k,sz=6+R(i,3)*14;cx.fillRect(x+Math.cos(q)*rr2-sz/2,y+Math.sin(q)*rr2-sz/2,sz,sz)}ringP(cx,x,y,r*k,5,c2||'#b090ff',a)},
 tsuku:(cx,x,y,r,u,k,a,c1,c2)=>{cx.globalAlpha=a*.55;cx.fillStyle=c1||'#7a0a1a';cx.fillRect(0,0,VW,GY+60);cx.globalAlpha=a;cx.fillStyle='#000';cx.beginPath();cx.arc(x,150,70,0,TAU);cx.fill();ringP(cx,x,150,72,6,'#ff3040',a);cx.fillStyle='#ff3040';cx.beginPath();cx.arc(x,150,22,0,TAU);cx.fill();cx.fillStyle='#000';for(let i=0;i<3;i++){const g=i*TAU/3+u*2;cx.beginPath();cx.arc(x+Math.cos(g)*36,150+Math.sin(g)*36,9,0,TAU);cx.fill()}},
 cage:(cx,x,y,r,u,k,a,c1,c2)=>{cx.globalAlpha=a*.25;cx.fillStyle=c1;cx.beginPath();cx.arc(x,y,r,0,TAU);cx.fill();cx.globalAlpha=a;cx.strokeStyle=c2||'#ffe89a';cx.lineWidth=3;for(let i=-4;i<=4;i++){cx.beginPath();cx.moveTo(x+i*r/4,y-r);cx.lineTo(x+i*r/4,y+r);cx.stroke();cx.beginPath();cx.moveTo(x-r,y+i*r/4);cx.lineTo(x+r,y+i*r/4);cx.stroke()}for(let i=0;i<12;i++){const a2=i*TAU/12+u;cx.fillStyle='#fff';cx.fillRect(x+Math.cos(a2)*r*.6,y-40+Math.sin(a2)*40,4,4)}},
 coffin:(cx,x,y,r,u,k,a,c1,c2)=>{const q=Math.min(1,k*3);cx.globalAlpha=a;cx.fillStyle='#07040c';cx.strokeStyle=c1;cx.lineWidth=3;for(const sx of[-1,1]){cx.beginPath();cx.rect(x+sx*(70*(1-q)+40)-30,GY-210,60,210);cx.fill();cx.stroke()}cx.beginPath();cx.rect(x-90,GY-210-(1-q)*160,180,40);cx.fill();cx.stroke();cx.beginPath();cx.rect(x-90,GY-12,180,12+(1-q)*0);cx.fill();cx.stroke()},
 prison:(cx,x,y,r,u,k,a,c1,c2)=>{cx.globalAlpha=a*.5;cx.fillStyle=c1;cx.beginPath();cx.arc(x,y,r*.55,0,TAU);cx.fill();cx.globalAlpha=a;ringP(cx,x,y,r*.55,5,'#fff',a);for(let i=0;i<10;i++){const q=u*3+i;cx.fillStyle='#fff';cx.beginPath();cx.arc(x+Math.cos(q*1.3)*r*.4,y+Math.sin(q*1.7)*r*.4,4,0,TAU);cx.fill()}},
 heat:(cx,x,y,r,u,k,a,c1,c2)=>{cx.globalAlpha=a*.5;cx.fillStyle=c1;cx.beginPath();cx.arc(x,y,r*.7,0,TAU);cx.fill();cx.globalAlpha=a;ringP(cx,x,y,r*.7,6,c2||'#fff',a);for(let i=0;i<12;i++){const g=i*TAU/12+u;L2(cx,x+Math.cos(g)*r*.7,y+Math.sin(g)*r*.7,x,y,3,c2||'#fff')}},
 zero:(cx,x,y,r,u,k,a,c1,c2)=>{cx.globalAlpha=a*.4;cx.fillStyle='#bfefff';cx.fillRect(0,0,VW,GY+60);cx.globalAlpha=a;for(let i=0;i<14;i++){snow(cx,(R(i,1)*VW+u*60)%VW,(R(i,2)*GY+u*180)%GY,10+R(i,3)*16,'#fff',u+i,2)}cx.globalAlpha=a;cx.fillStyle=c1;for(let i=0;i<10;i++){const px=x-160+i*36;cx.beginPath();cx.moveTo(px-12,GY);cx.lineTo(px,GY-80*k*(.6+R(i,4)*.7));cx.lineTo(px+12,GY);cx.fill()}},
 still:(cx,x,y,r,u,k,a,c1,c2)=>{cx.globalAlpha=a*.3;cx.fillStyle='#fff';cx.fillRect(0,0,VW,GY+60);for(let i=0;i<4;i++){const q=(u*1.2+i/4)%1;ringP(cx,x,y-60,q*r*1.4,5,c1,a*(1-q))}cx.globalAlpha=a;cx.fillStyle=c2||'#e0e8ff';cx.beginPath();cx.arc(x,y-60,10+k*8,0,TAU);cx.fill()},
 almighty:(cx,x,y,r,u,k,a,c1,c2)=>{cx.globalAlpha=a*.5;cx.fillStyle='#12081f';cx.fillRect(0,0,VW,GY+60);add_(cx,1);cx.globalAlpha=a;cx.strokeStyle=c1;cx.lineWidth=4;cx.beginPath();cx.ellipse(x,130,100,36,0,0,TAU);cx.stroke();cx.fillStyle=c1;cx.beginPath();cx.arc(x,130,22,0,TAU);cx.fill();cx.fillStyle='#000';cx.beginPath();cx.arc(x,130,9,0,TAU);cx.fill();for(let i=0;i<9;i++){const g=-Math.PI*(.15+.7*i/8);L2(cx,x+Math.cos(g)*110,130+Math.sin(g)*40,x+Math.cos(g)*180,130+Math.sin(g)*70,3,c2||'#fff')}},
 gold:(cx,x,y,r,u,k,a,c1,c2)=>{cx.globalAlpha=a*.35;cx.fillStyle='#2a2000';cx.fillRect(0,0,VW,GY+60);add_(cx,1);cx.globalAlpha=a;for(let i=0;i<5;i++)ringP(cx,x,y-60,60+i*34+Math.sin(u*5+i)*8,3,c1,a*.8);for(let i=0;i<10;i++){const g=u*2+i*TAU/10;leaf(cx,x+Math.cos(g)*140,y-60+Math.sin(g)*90,14,g,c1)}},
 black:(cx,x,y,r,u,k,a,c1,c2)=>{cx.globalAlpha=a*.78;cx.fillStyle='#000';cx.fillRect(0,0,VW,GY+60);cx.globalAlpha=a;if(c1){add_(cx,1);gl(cx,x,y,r*.8,c1,.4);cx.globalCompositeOperation='source-over'}},
 dim:(cx,x,y,r,u,k,a,c1,c2)=>{DOMES.rift(cx,x,y,r,u,k,a,c1,c2);cx.globalAlpha=a*.4;cx.fillStyle='#000';cx.fillRect(0,0,VW,GY+60)}
};
const CUTS={
 slash:(cx,x,y,u,k,c1,c2,i)=>{const q=1-k,a=(R(i,3)-.5)*2.6;slashLine(cx,x,y,120,a,10,c1,q);gl(cx,x,y,40*q,c1,q)},
 cleave:(cx,x,y,u,k,c1,c2,i)=>{const q=1-k;slashLine(cx,x,y,150,i%2?.5:-.5,16,c1,q);slashLine(cx,x,y,100,i%2?-.2:.2,8,c2||c1,q)},
 rift:(cx,x,y,u,k,c1,c2,i)=>{const q=1-k;cx.globalAlpha=q;bolt(cx,x,y-110,x,y+110,u,c1,6,i,24);gl(cx,x,y,60*q,c2||c1,q)},
 burst:(cx,x,y,u,k,c1,c2,i)=>{const q=1-k;ringP(cx,x,y,20+u*180,5,c1,q);gl(cx,x,y,60*q,c2||c1,q);cx.fillStyle='#fff';star(cx,x,y,4,30*q,6,i);cx.fill()},
 erase:(cx,x,y,u,k,c1,c2,i)=>{const q=1-k;cx.globalAlpha=q;cx.fillStyle='#fff';for(let j=0;j<12;j++)cx.fillRect(x+(R(j,i)-.5)*100,y+(R(i,j)-.5)*100,12,12);ringP(cx,x,y,u*140,4,c1,q)},
 cross:(cx,x,y,u,k,c1,c2,i)=>{const q=1-k;cx.globalAlpha=q;cx.fillStyle=c1;cx.fillRect(x-8,y-70,16,140);cx.fillRect(x-45,y-30,90,16);cx.fillStyle='#fff';cx.fillRect(x-3,y-70,6,140)},
 ice:(cx,x,y,u,k,c1,c2,i)=>{const q=1-k;cx.globalAlpha=q;for(let j=0;j<4;j++)shard(cx,x,y,70+j*10,9,-Math.PI/2+(j-1.5)*.5,c1,c2||'#fff');snow(cx,x,y,30,'#fff',u,2)},
 box:(cx,x,y,u,k,c1,c2,i)=>{const q=1-k;cx.globalAlpha=q;cx.fillStyle='#06030a';cx.strokeStyle=c1;cx.lineWidth=2;cx.beginPath();cx.moveTo(x-25,GY);cx.lineTo(x-30,y-120);cx.lineTo(x,y-160);cx.lineTo(x+30,y-120);cx.lineTo(x+25,GY);cx.fill();cx.stroke()},
 gold:(cx,x,y,u,k,c1,c2,i)=>{const q=1-k;cx.globalAlpha=q;gl(cx,x,y,70*q,c1,q);slashLine(cx,x,y,80,(R(i,2)-.5)*3,6,c2||'#fff',q);fistP(cx,x-20,y,26,1,c1)}
};
U.field=o=>(f,s,m)=>{const D=s.T*m,n=o.n||10,dur=o.dur||1.6,rad=o.rad||260,hs=o.hs||vt(o.vt),P=CUTS[o.cut||'slash'],DM=DOMES[o.dome||'rift'],t0=o.t0||.35,gapT=(dur-t0)/Math.max(1,n);lock(f,dur+.5);f.ic=Math.max(f.ic,dur+.3);
 const e0=nearOf(f),x0=cl(e0?e0.x:f.x+f.f*240,70,VW-70),y0=GY-80;
 if(o.freeze)freezeAll(f,dur,o.c1,o.tint);else{G().fl=Math.max(G().fl,.4)}
 add({dur:dur+.1,x:x0,dr:(cx,e,u,k)=>{add_(cx,0);DM(cx,x0,y0,rad,u,Math.min(1,u/.35),fade(k,.12,.12),o.c1,o.c2)}});
 if(o.pre)add({dur:t0,dr:(cx,e,u,k)=>{add_(cx,1);o.pre(cx,f,u,k,f.f)}});
 for(let i=0;i<n;i++)after(f,t0+i*gapT,()=>{const t=nearOf(f),tx=t?t.x:x0,last=i===n-1,px=tx+(R(i,6)-.5)*(o.spread==null?120:o.spread),py=(t?t.y-t.r:y0)+(R(i,7)-.5)*70;
  if(o.step&&t){f.x=cl(t.x-(i%2?1:-1)*60,30,VW-30);f.f=sg(t.x-f.x)||f.f}
  add({dur:.3,dr:(cx,e,u,k)=>{add_(cx,1);P(cx,px,py,u,k,o.c1,o.c2,i)}});
  hitAt(f,s,tx,py,o.hr||110,110,D*(last?(o.lw||.25):(1-(o.lw||.25))/Math.max(1,n-1)),last?(o.kbL||800):(o.kb||60),last?.85:.05,{hs,big:last});shake(last?15:3);
  if(last){burst(tx,py,o.c1,260,.6,{star:1});ring2(tx,py,rad,o.c2||o.c1,.55);G().fl=Math.max(G().fl,.5)}})};

/* ============================ ENGINE 7: WAVE (a ground-hugging mass that sweeps across the arena) ============================ */
const WAVES={
 tsunami:(cx,x,y,w,h,u,d,c1,c2)=>{cx.fillStyle=c1;cx.globalAlpha=.88;cx.beginPath();cx.moveTo(x-d*w*1.2,GY);cx.quadraticCurveTo(x-d*w*.5,GY-h*.3,x-d*w*.1,GY-h);cx.quadraticCurveTo(x+d*w*.7,GY-h*1.05,x+d*w*.5,GY-h*.55);cx.quadraticCurveTo(x+d*w*.1,GY-h*.7,x+d*w*.3,GY-h*.25);cx.lineTo(x+d*w*.6,GY);cx.closePath();cx.fill();cx.fillStyle='#fff';cx.globalAlpha=.7;for(let i=0;i<8;i++){cx.beginPath();cx.arc(x+d*(R(i,1)*w*.9-w*.3),GY-h*(.5+R(i,2)*.5),6+R(i,3)*8,0,TAU);cx.fill()}cx.globalAlpha=1},
 sand:(cx,x,y,w,h,u,d,c1,c2)=>{cx.fillStyle=c1;for(let i=0;i<70;i++){const px=x+d*(R(i,1)-.7)*w*2,py=GY-R(i,2)*h*(1-Math.abs(px-x)/(w*2)*.6)+Math.sin(u*14+i)*6;cx.globalAlpha=.8;cx.beginPath();cx.arc(px,py,5+R(i,3)*9,0,TAU);cx.fill()}cx.globalAlpha=.6;cx.beginPath();cx.moveTo(x-d*w,GY);cx.quadraticCurveTo(x,GY-h*1.1,x+d*w*.5,GY);cx.fill();cx.globalAlpha=1},
 crack:(cx,x,y,w,h,u,d,c1,c2)=>{cx.strokeStyle=c1;cx.lineWidth=5;for(let i=0;i<6;i++){cx.beginPath();cx.moveTo(x-d*w*(1+i*.2),GY+2);for(let j=1;j<=5;j++)cx.lineTo(x-d*w*(1+i*.2)+d*j*w*.35,GY-(j%2?1:-1)*(8+R(i,j)*h*.3)*(j/5));cx.stroke()}cx.strokeStyle='#fff';cx.lineWidth=2;cx.beginPath();cx.moveTo(x-d*w,GY-h);cx.lineTo(x,GY-h*.1);cx.lineTo(x+d*w*.4,GY-h);cx.stroke();gl(cx,x,GY-h*.4,h,c1,.3)},
 fire:(cx,x,y,w,h,u,d,c1,c2)=>{for(let i=0;i<14;i++){const px=x-d*w+d*i*w*.15,q=i/14;drop(cx,px,GY,h*(.5+.7*q)*(.8+.2*Math.sin(u*16+i)),h*.22,-Math.PI/2+(R(i,2)-.5)*.5,i%2?c1:c2||'#ffd84a')}},
 ice:(cx,x,y,w,h,u,d,c1,c2)=>{cx.fillStyle=c1;for(let i=0;i<10;i++){const px=x-d*w+d*i*w*.2,hh=h*(.4+.6*(i/10));cx.globalAlpha=.9;cx.beginPath();cx.moveTo(px-16,GY);cx.lineTo(px,GY-hh);cx.lineTo(px+16,GY);cx.fill();cx.strokeStyle='#fff';cx.lineWidth=2;cx.stroke()}cx.globalAlpha=1},
 wind:(cx,x,y,w,h,u,d,c1,c2)=>{cx.strokeStyle=c1;cx.lineWidth=5;for(let i=0;i<8;i++){const yy=GY-10-i*h/8;cx.globalAlpha=.8;cx.beginPath();for(let j=0;j<=12;j++){const px=x-d*w+d*j*w/6;cx.lineTo(px,yy+Math.sin(u*20+j*.8+i)*10)}cx.stroke()}cx.globalAlpha=1},
 shock:(cx,x,y,w,h,u,d,c1,c2)=>{cx.fillStyle=c1;cx.globalAlpha=.6;cx.beginPath();cx.moveTo(x-d*w,GY);cx.quadraticCurveTo(x,GY-h*1.2,x+d*w*.6,GY);cx.fill();cx.globalAlpha=1;cx.strokeStyle='#fff';cx.lineWidth=4;cx.beginPath();cx.moveTo(x-d*w*.8,GY);cx.quadraticCurveTo(x,GY-h*1.1,x+d*w*.5,GY);cx.stroke();for(let i=0;i<8;i++){cx.fillStyle='#ddd';cx.fillRect(x-d*w+R(i,1)*w*1.4*d,GY-20-R(i,2)*h,10,10)}},
 slime:(cx,x,y,w,h,u,d,c1,c2)=>{cx.fillStyle=c1;cx.globalAlpha=.85;cx.beginPath();cx.moveTo(x-d*w,GY);for(let i=0;i<=10;i++)cx.lineTo(x-d*w+d*i*w*.16,GY-h*(.5+.5*Math.sin(i*.9+u*8)));cx.lineTo(x+d*w*.6,GY);cx.fill();cx.globalAlpha=1}
};
U.wave=o=>(f,s,m)=>{const D=s.T*m,d=f.f,w=o.w||90,h=o.h||200,sp=o.sp||760,hs=o.hs||vt(o.vt),n=o.n||1,P=WAVES[o.style||'shock'],both=o.both;lock(f,.35+(o.ch||.4)+.5);
 if(o.pre)add({dur:o.ch||.4,dr:(cx,e,u,k)=>{add_(cx,1);o.pre(cx,f,u,k,d)}});
 after(f,o.ch||.4,()=>{shake(o.sh||14);G().fl=Math.max(G().fl,.3);
  for(const dd of(both?[d,-d]:[d]))for(let i=0;i<n;i++){const x0=f.x+dd*(f.r+10);const dl=i*(o.gap||.25);
   after(f,dl,()=>mover(f,s,{x:x0,y:GY-h*.45,vx:dd*sp,dur:Math.min(2.2,(VW)/sp+.2),r:w,flat:h/(w*2),d:D/(n*(both?2:1))*.3,kb:o.kb||520,st:.4,multi:0,hsx:hs,tk:.05,
    dr:(cx,e,u)=>{add_(cx,0);P(cx,e.x,e.y,w,h,u,dd,o.c1,o.c2)},fn:e=>{if(R(Math.floor(e.x),3)<.3)A.pt(e.x,GY-10,o.c1,2,220,.3)}}));
   after(f,dl+.05,()=>{for(let k=0;k<6;k++)hitAt(f,s,f.x+dd*(80+k*(sp*.5/6)),GY-60,60,120,D*.7/(n*(both?2:1))/6,o.kb||520,.4,{hs})});}})};

/* ============================ ENGINE 8: SUMMON RUN (creatures / puppets / soldiers charge across the arena) ============================ */
const BEASTS={
 elephant:(cx,x,y,s,d,u,c1,c2)=>{cx.save();cx.translate(x,y);cx.scale(d,1);const dk='#1f4a8a',lt='#cfe8ff',ol='#102a52',ph=u*9,bob=Math.sin(ph*2)*s*.02;
  const leg=(lx,p,far)=>{const sw=Math.sin(ph+p)*s*.16,lift=Math.max(0,Math.cos(ph+p))*s*.08;cx.fillStyle=far?dk:c1;cx.strokeStyle=ol;cx.lineWidth=3;cx.beginPath();cx.moveTo(lx-s*.17,-s*.85);cx.lineTo(lx-s*.15+sw,-s*.1-lift);cx.lineTo(lx+s*.17+sw,-s*.1-lift);cx.lineTo(lx+s*.19,-s*.85);cx.closePath();cx.fill();cx.stroke();cx.fillStyle=far?dk:c1;cx.beginPath();cx.ellipse(lx+sw+s*.01,-s*.06-lift,s*.21,s*.07,0,0,TAU);cx.fill();cx.stroke();cx.fillStyle=lt;for(let k=-1;k<=1;k++){cx.beginPath();cx.ellipse(lx+sw+s*.01+k*s*.1,-s*.04-lift,s*.03,s*.025,0,0,TAU);cx.fill()}};
  /* water-ink aura + ripples at the feet */
  gl(cx,0,-s*.9,s*1.9,c1,.28);cx.globalAlpha=.55;cx.strokeStyle=lt;cx.lineWidth=3;for(let i=0;i<3;i++){const q=(u*2+i/3)%1;cx.beginPath();cx.ellipse(-s*.3,-2,s*(.5+q*.9),s*.07*(1+q),0,0,TAU);cx.globalAlpha=.5*(1-q);cx.stroke()}cx.globalAlpha=1;
  leg(-s*.62,Math.PI,1);leg(s*.55,0,1);
  /* tail */
  cx.strokeStyle=dk;cx.lineWidth=s*.07;cx.lineCap='round';cx.beginPath();cx.moveTo(-s*.95,-s*1.2+bob);cx.quadraticCurveTo(-s*1.2,-s*1,-s*1.15+Math.sin(ph*2)*s*.08,-s*.55);cx.stroke();cx.fillStyle=dk;cx.beginPath();cx.ellipse(-s*1.15+Math.sin(ph*2)*s*.08,-s*.5,s*.06,s*.1,0,0,TAU);cx.fill();
  /* body */
  cx.fillStyle=c1;cx.strokeStyle=ol;cx.lineWidth=4;cx.beginPath();cx.moveTo(-s*.95,-s*.95+bob);cx.bezierCurveTo(-s*1.05,-s*1.5,-s*.2,-s*1.7,s*.35,-s*1.55);cx.bezierCurveTo(s*.8,-s*1.5,s*1.05,-s*1.3,s*1.05,-s*.95);cx.bezierCurveTo(s*1.0,-s*.55,s*.6,-s*.45,s*.4,-s*.5);cx.lineTo(-s*.45,-s*.5);cx.bezierCurveTo(-s*.85,-s*.5,-s*.95,-s*.7,-s*.95,-s*.95);cx.closePath();cx.fill();cx.stroke();
  cx.fillStyle=lt;cx.globalAlpha=.45;cx.beginPath();cx.ellipse(-s*.05,-s*.7,s*.7,s*.14,0,0,TAU);cx.fill();cx.globalAlpha=.3;cx.beginPath();cx.ellipse(-s*.1,-s*1.4+bob,s*.6,s*.1,-.12,0,TAU);cx.fill();cx.globalAlpha=1;
  cx.strokeStyle=dk;cx.lineWidth=2;cx.globalAlpha=.6;for(let k=0;k<5;k++){cx.beginPath();cx.moveTo(-s*.7+k*s*.3,-s*1.3);cx.quadraticCurveTo(-s*.65+k*s*.3,-s*1.1,-s*.72+k*s*.3,-s*.9);cx.stroke()}cx.globalAlpha=1;
  leg(-s*.35,0,0);leg(s*.78,Math.PI,0);
  /* head, ear, trunk, tusk */
  const hx=s*1.0,hy=-s*1.18+bob;cx.fillStyle=c1;cx.strokeStyle=ol;cx.lineWidth=4;cx.beginPath();cx.ellipse(hx,hy,s*.46,s*.5,-.1,0,TAU);cx.fill();cx.stroke();
  const fl=Math.sin(ph*1.3)*.12;cx.save();cx.translate(hx-s*.22,hy-s*.05);cx.rotate(fl);cx.fillStyle=dk;cx.beginPath();cx.moveTo(0,-s*.35);cx.bezierCurveTo(-s*.65,-s*.55,-s*.8,s*.25,-s*.15,s*.6);cx.bezierCurveTo(s*.12,s*.35,s*.15,-s*.1,0,-s*.35);cx.closePath();cx.fill();cx.stroke();cx.fillStyle='#7ab4f0';cx.beginPath();cx.moveTo(-s*.05,-s*.2);cx.bezierCurveTo(-s*.42,-s*.32,-s*.5,s*.15,-s*.12,s*.4);cx.bezierCurveTo(s*.02,s*.2,s*.04,-s*.05,-s*.05,-s*.2);cx.fill();cx.restore();
  const sw=Math.sin(ph*1.2)*s*.08;cx.strokeStyle=ol;cx.lineWidth=s*.3;cx.beginPath();cx.moveTo(hx+s*.35,hy+s*.05);cx.bezierCurveTo(hx+s*.6,hy+s*.35,hx+s*.55+sw,hy+s*.85,hx+s*.9+sw,hy+s*.95);cx.bezierCurveTo(hx+s*1.05+sw,hy+s*.97,hx+s*1.1+sw,hy+s*.7,hx+s*1.0+sw,hy+s*.62);cx.stroke();cx.strokeStyle=c1;cx.lineWidth=s*.24;cx.stroke();cx.strokeStyle=dk;cx.lineWidth=2;cx.globalAlpha=.5;for(let k=0;k<4;k++){cx.beginPath();cx.moveTo(hx+s*(.5+k*.05)+sw*.4,hy+s*(.25+k*.14)-3);cx.lineTo(hx+s*(.5+k*.05)+sw*.4+s*.1,hy+s*(.25+k*.14)+3);cx.stroke()}cx.globalAlpha=1;
  cx.strokeStyle=ol;cx.lineWidth=s*.12;cx.lineCap='round';cx.beginPath();cx.moveTo(hx+s*.3,hy+s*.28);cx.quadraticCurveTo(hx+s*.75,hy+s*.5,hx+s*.95,hy+s*.22);cx.stroke();cx.strokeStyle='#fffbea';cx.lineWidth=s*.075;cx.stroke();
  cx.fillStyle='#fff';cx.beginPath();cx.arc(hx+s*.2,hy-s*.12,s*.075,0,TAU);cx.fill();cx.fillStyle='#08162c';cx.beginPath();cx.arc(hx+s*.22,hy-s*.11,s*.045,0,TAU);cx.fill();cx.strokeStyle=ol;cx.lineWidth=3;cx.beginPath();cx.moveTo(hx+s*.08,hy-s*.26);cx.lineTo(hx+s*.34,hy-s*.2);cx.stroke();
  /* water droplets thrown off */
  cx.fillStyle=lt;for(let k=0;k<8;k++){const q=(u*2.5+k/8)%1;cx.globalAlpha=.8*(1-q);cx.beginPath();cx.arc(-s*(.4+q*1.2)+R(k,1)*s*.5,-s*(.3+R(k,2)*1.1)-q*s*.3,3+R(k,3)*4,0,TAU);cx.fill()}cx.globalAlpha=1;cx.restore()},
 shadow:(cx,x,y,s,d,u,c1,c2)=>{cx.save();cx.translate(x,y);cx.scale(d,1);gl(cx,0,-s*.8,s*1.4,c1,.45);cx.fillStyle='#0a0614';cx.beginPath();cx.moveTo(-s*.4,0);cx.lineTo(-s*.35,-s*.9);cx.quadraticCurveTo(0,-s*1.35,s*.35,-s*.9);cx.lineTo(s*.4,0);cx.lineTo(0,-s*.2+Math.sin(u*14)*4);cx.closePath();cx.fill();cx.strokeStyle=c1;cx.lineWidth=2;cx.stroke();cx.strokeStyle='#0a0614';cx.lineWidth=7;cx.beginPath();cx.moveTo(s*.3,-s*.7);cx.lineTo(s*.9,-s*.95+Math.sin(u*14)*8);cx.stroke();cx.strokeStyle=c2||'#e0c8ff';cx.lineWidth=3;cx.beginPath();cx.moveTo(s*.8,-s*1.2);cx.lineTo(s*1.1,-s*.55);cx.stroke();cx.fillStyle=c2||'#e0c8ff';cx.fillRect(-s*.2,-s*.95,s*.14,s*.07);cx.fillRect(s*.06,-s*.95,s*.14,s*.07);cx.restore()},
 wolf:(cx,x,y,s,d,u,c1,c2)=>{cx.save();cx.translate(x,y);cx.scale(d,1);const ph=Math.sin(u*18);cx.fillStyle=c1;cx.strokeStyle='#111';cx.lineWidth=2;cx.beginPath();cx.ellipse(0,-s*.5,s*.7,s*.3,0,0,TAU);cx.fill();cx.stroke();cx.beginPath();cx.moveTo(s*.55,-s*.6);cx.lineTo(s*.95,-s*.75);cx.lineTo(s*1.1,-s*.5);cx.lineTo(s*.6,-s*.4);cx.fill();cx.stroke();cx.beginPath();cx.moveTo(s*.62,-s*.65);cx.lineTo(s*.7,-s*.95);cx.lineTo(s*.8,-s*.7);cx.fill();cx.beginPath();cx.moveTo(-s*.65,-s*.55);cx.quadraticCurveTo(-s*1.1,-s*.6,-s*1.2,-s*.2+ph*4);cx.lineWidth=7;cx.strokeStyle=c1;cx.stroke();cx.lineWidth=2;cx.strokeStyle='#111';for(let i=0;i<4;i++){cx.beginPath();cx.moveTo((i<2?-1:1)*s*.4,-s*.3);cx.lineTo((i<2?-1:1)*s*.4+(i%2?1:-1)*ph*s*.2,0);cx.lineWidth=6;cx.strokeStyle=c1;cx.stroke()}cx.fillStyle=c2||'#ffe040';cx.fillRect(s*.85,-s*.65,5,3);gl(cx,0,-s*.5,s,c2||c1,.25);cx.restore()},
 titan:(cx,x,y,s,d,u,c1,c2)=>{cx.save();cx.translate(x,y);cx.scale(d,1);const ph=Math.sin(u*8);cx.fillStyle=c1;cx.strokeStyle='#2a1a10';cx.lineWidth=3;cx.fillRect(-s*.45,-s*2.1,s*.9,s*1.2);cx.strokeRect(-s*.45,-s*2.1,s*.9,s*1.2);cx.beginPath();cx.arc(0,-s*2.4,s*.38,0,TAU);cx.fill();cx.stroke();for(const sx of[-1,1]){cx.fillRect(sx*s*.2-s*.18+ph*s*.15*sx,-s*.95,s*.36,s*.95);cx.strokeRect(sx*s*.2-s*.18+ph*s*.15*sx,-s*.95,s*.36,s*.95)}cx.beginPath();cx.moveTo(s*.4,-s*1.9);cx.lineTo(s*1.2,-s*1.5+ph*s*.2);cx.lineTo(s*1.2,-s*1.25+ph*s*.2);cx.lineTo(s*.4,-s*1.5);cx.fill();cx.stroke();cx.fillStyle='#fff';cx.fillRect(-s*.2,-s*2.5,s*.12,s*.08);cx.fillRect(s*.06,-s*2.5,s*.12,s*.08);cx.fillStyle='#ffffffaa';cx.globalAlpha=.6;for(let i=0;i<5;i++)cx.fillRect(-s*.4+R(i,1)*s*.8,-s*2.2+R(i,2)*s*1.2,s*.12,s*.04);cx.restore()},
 dog:(cx,x,y,s,d,u,c1,c2)=>{BEASTS.wolf(cx,x,y,s,d,u,c1,c2)},
 skeleton:(cx,x,y,s,d,u,c1,c2)=>{cx.save();cx.translate(x,y);cx.scale(d,1);cx.strokeStyle=c1;cx.lineWidth=4;cx.lineCap='round';cx.beginPath();cx.arc(0,-s*1.5,s*.3,0,TAU);cx.moveTo(0,-s*1.2);cx.lineTo(0,-s*.5);for(let i=0;i<3;i++){cx.moveTo(-s*.3,-s*(1.05-i*.18));cx.lineTo(s*.3,-s*(1.05-i*.18))}const ph=Math.sin(u*14);cx.moveTo(0,-s*.5);cx.lineTo(-s*.3*ph,0);cx.moveTo(0,-s*.5);cx.lineTo(s*.3*ph,0);cx.moveTo(0,-s*1);cx.lineTo(s*.7,-s*1.3);cx.stroke();cx.strokeStyle=c2||'#9ad';cx.lineWidth=3;cx.beginPath();cx.moveTo(s*.7,-s*1.8);cx.lineTo(s*.7,-s*.8);cx.stroke();cx.restore()},
 serpent:(cx,x,y,s,d,u,c1,c2)=>{cx.strokeStyle=c1;cx.lineWidth=s*.45;cx.lineCap='round';cx.beginPath();for(let i=0;i<=16;i++){const q=i/16;cx.lineTo(x-d*q*s*4,y-s*.5+Math.sin(u*14+q*9)*s*.35*q)}cx.stroke();cx.strokeStyle=c2||'#fff';cx.lineWidth=s*.12;cx.stroke();dragonHead(cx,x+d*s*.2,y-s*.5,s*.55,d,u,c1,c2||'#fff')},
 shark:(cx,x,y,s,d,u,c1,c2)=>{cx.save();cx.translate(x,y-s*.5+Math.sin(u*12)*6);cx.scale(d,1);cx.fillStyle=c1;cx.beginPath();cx.moveTo(s*1.2,0);cx.quadraticCurveTo(s*.3,-s*.6,-s*.9,-s*.1);cx.lineTo(-s*1.3,-s*.5);cx.lineTo(-s*1.2,s*.1);cx.lineTo(-s*1.3,s*.55);cx.lineTo(-s*.9,s*.2);cx.quadraticCurveTo(s*.3,s*.5,s*1.2,0);cx.fill();cx.beginPath();cx.moveTo(-s*.1,-s*.45);cx.lineTo(s*.1,-s*1);cx.lineTo(s*.35,-s*.4);cx.fill();cx.fillStyle='#fff';for(let i=0;i<5;i++){cx.beginPath();cx.moveTo(s*(.5+i*.14),s*.05);cx.lineTo(s*(.55+i*.14),s*.2);cx.lineTo(s*(.6+i*.14),s*.05);cx.fill()}cx.fillStyle='#000';cx.beginPath();cx.arc(s*.7,-s*.15,4,0,TAU);cx.fill();cx.restore()}
};
U.summon=o=>(f,s,m)=>{const D=s.T*m,d=f.f,n=o.n||5,gap=o.gap||.16,sz=o.size||50,sp=o.sp||620,hs=o.hs||vt(o.vt),P=BEASTS[o.type||'wolf'],lastI=n-1;lock(f,.45+n*gap*.7+.5);
 if(o.pre)add({dur:.45,dr:(cx,e,u,k)=>{add_(cx,1);o.pre(cx,f,u,k,d)}});
 for(let i=0;i<n;i++)after(f,.4+i*gap,()=>{const yy=GY+(o.air?-(40+R(i,3)*120):0),big=i===lastI&&o.lastBig;const z=sz*(big?1.6:1);
  mover(f,s,{x:f.x-d*30,y:yy-(o.air?0:z*.5),vx:d*(sp*(.85+R(i,1)*.3)),r:z*(o.hr||.8),flat:o.air?1:1.1,dur:Math.min(2.4,(VW)/sp+.3),d:D/n*.5,kb:o.kb||380,st:.3,multi:0,hsx:hs,tk:.05,
   dr:(cx,e,u)=>{add_(cx,0);P(cx,e.x,GY-(o.air?GY-yy:0),z,d,u+i,o.c1,o.c2)},
   onHit:(e,v)=>{const l=i===lastI;burst(v.x,v.y-v.r,o.c1,l?200:90,.4,{star:l});hitAt(f,s,v.x,v.y-v.r,60,80,D/n*.5,l?(o.kbL||800):160,l?.8:.2,{hs,big:l});shake(l?14:5)}})});};

/* ============================ ENGINE 9: COUNTER STANCE (counter + guaranteed retaliation) ============================ */
const STANCE={
 mirror:(cx,f,u,k,a,c1,c2)=>{const d=f.f,x=f.x+d*(f.r+30),y=f.y-f.r;cx.globalAlpha=a*.5;cx.fillStyle=c1;cx.beginPath();cx.ellipse(x,y,26,70,0,0,TAU);cx.fill();cx.globalAlpha=a;cx.strokeStyle=c2||'#fff';cx.lineWidth=4;cx.stroke();for(let i=0;i<8;i++){const g=u*3+i*TAU/8;cx.fillStyle='#fff';cx.beginPath();cx.moveTo(x+Math.cos(g)*34,y+Math.sin(g)*90);cx.lineTo(x+Math.cos(g)*34+6,y+Math.sin(g)*90+10);cx.lineTo(x+Math.cos(g)*34-6,y+Math.sin(g)*90+10);cx.fill()}ringP(cx,f.x,f.y-f.r,90+Math.sin(u*8)*6,4,c1,a)},
 water:(cx,f,u,k,a,c1,c2)=>{for(let i=0;i<4;i++){const q=(u*1.3+i/4)%1;cx.globalAlpha=a*(1-q);cx.strokeStyle=c1;cx.lineWidth=4;cx.beginPath();cx.ellipse(f.x,GY-6,40+q*140,10+q*20,0,0,TAU);cx.stroke()}cx.globalAlpha=a*.4;cx.fillStyle=c1;cx.beginPath();cx.ellipse(f.x,f.y-f.r,f.r*1.6,f.r*2.3,0,0,TAU);cx.fill();cx.globalAlpha=a;cx.strokeStyle=c2||'#fff';cx.lineWidth=2;cx.stroke()},
 black:(cx,f,u,k,a,c1,c2)=>{cx.globalAlpha=a;cx.strokeStyle=c1;cx.lineWidth=5;cx.beginPath();cx.arc(f.x,f.y-f.r,100,u*2,u*2+TAU*.8);cx.stroke();cx.strokeStyle=c2||'#fff';cx.lineWidth=2;cx.beginPath();cx.arc(f.x,f.y-f.r,80,-u*3,-u*3+TAU*.6);cx.stroke()}
};
U.counter=o=>(f,s,m)=>{const D=s.T*m,d=f.f,dur=o.dur||1.0,hs=o.hs||vt(o.vt);lock(f,dur+.9);f.cnt=dur;f.cs={d:D*.45,mult:o.mult||2.6,kb:o.kb||760,c:o.c1};ring2(f.x,f.y-f.r,100,o.c1,.3);
 add({dur:dur,dr:(cx,e,u,k)=>{add_(cx,1);STANCE[o.stance||'mirror'](cx,f,u,k,fade(k,.1,.15),o.c1,o.c2)}});
 after(f,dur+.05,()=>{const t=nearOf(f);if(!t)return;f.f=sg(t.x-f.x)||f.f;const d2=f.f;if(Math.abs(t.x-f.x)>160)f.x=cl(t.x-d2*90,30,VW-30);
  (o.ret||U.beam({style:'ki',c1:o.c1,c2:o.c2,ch:.2,dur:.45,w:46,len:600}))(f,Object.assign({},s,{T:s.T*.6}),m)})};

/* ============================ ENGINE 10: LUNGE (rush THROUGH the foe, trail + finisher) ============================ */
const TRAILS={
 flame:(cx,x0,x1,y,u,k,c1,c2,d)=>{const L=Math.abs(x1-x0);for(let i=0;i<14;i++){const q=i/14;drop(cx,x0+(x1-x0)*q,y+Math.sin(u*20+i)*8,60*(1-q*.3),22,d>0?Math.PI:0,i%2?c1:c2||'#fff3a0')}},
 smash:(cx,x0,x1,y,u,k,c1,c2,d)=>{cx.globalAlpha=1-k;for(let i=0;i<8;i++){bolt(cx,x0,y+(i-3.5)*8,x1,y+(i-3.5)*8,u,i%2?c1:'#fff',3,i,10)}gl(cx,x1,y,80,c1,.8)},
 spin:(cx,x0,x1,y,u,k,c1,c2,d)=>{for(let i=0;i<10;i++){const q=i/10,px=x0+(x1-x0)*q;ellRing(cx,px,y,26,60+Math.sin(u*10+i)*10,4,i%2?c1:c2||'#fff',(1-q*.6)*(1-k))}},
 tiger:(cx,x0,x1,y,u,k,c1,c2,d)=>{cx.globalAlpha=1-k*.7;for(let i=0;i<6;i++)drop(cx,x0+(x1-x0)*i/6,y+Math.sin(u*10+i)*10,80,26,d>0?Math.PI:0,i%2?c1:c2||'#fff3a0');dragonHead(cx,x1,y-6,52,d,u,c1,c2||'#ffd84a')},
 drill:(cx,x0,x1,y,u,k,c1,c2,d)=>{cx.globalAlpha=1-k*.6;cx.fillStyle=c1;cx.beginPath();cx.moveTo(x1+d*90,y);cx.lineTo(x1-d*40,y-40);cx.lineTo(x1-d*40,y+40);cx.fill();cx.strokeStyle='#fff';cx.lineWidth=3;for(let i=0;i<5;i++){const q=((u*6+i/5)%1);cx.beginPath();cx.moveTo(x1+d*(90-q*130),y-40*(1-(1-q)*.0)*(q));cx.lineTo(x1+d*(90-q*130),y+40*q);cx.stroke()}for(let i=0;i<8;i++)spiral(cx,x1-d*60-i*30,y,40,u+i*.1,1.2,c2||'#fff',3,d)},
 wire:(cx,x0,x1,y,u,k,c1,c2,d)=>{cx.globalAlpha=1-k;for(let i=0;i<3;i++){cx.strokeStyle=c2||'#ccc';cx.lineWidth=2;cx.beginPath();cx.moveTo(x0+(x1-x0)*i/3,-20);cx.lineTo(x0+(x1-x0)*(i+1)/3,y);cx.stroke()}slashLine(cx,(x0+x1)/2,y,Math.abs(x1-x0)/2+30,0,10,c1,1-k)},
 zig:(cx,x0,x1,y,u,k,c1,c2,d)=>{cx.globalAlpha=1-k;bolt(cx,x0,y,x1,y,u,c1,6,1,40);bolt(cx,x0,y,x1,y,u,'#fff',3,7,30);gl(cx,x1,y,70,c1,.7)},
 comet:(cx,x0,x1,y,u,k,c1,c2,d)=>{cx.globalAlpha=1-k*.7;for(let i=0;i<8;i++){cx.fillStyle=i%2?c1:c2||'#fff';cx.beginPath();cx.arc(x0+(x1-x0)*i/8,y,10+i*3,0,TAU);cx.globalAlpha=(1-k)*(i/8);cx.fill()}gl(cx,x1,y,80,c1,.8)},
 ghost:(cx,x0,x1,y,u,k,c1,c2,d)=>{for(let i=0;i<5;i++){cx.globalAlpha=(1-k)*(.1+i*.1);cx.fillStyle=c1;cx.beginPath();cx.arc(x0+(x1-x0)*i/5,y,30,0,TAU);cx.fill()}slashLine(cx,x1,y,120,.1,8,c2||'#fff',1-k)}
};
U.lunge=o=>(f,s,m)=>{const D=s.T*m,hs=o.hs||vt(o.vt),dur=o.dur||.38,P=TRAILS[o.trail||'flame'],ch=o.ch||.3;lock(f,ch+dur+.9);f.ic=Math.max(f.ic,ch+dur+.3);
 if(o.pre)add({dur:ch,dr:(cx,e,u,k)=>{add_(cx,1);o.pre(cx,f,u,k,f.f)}});
 after(f,ch,()=>{const t=nearOf(f),x0=f.x,d=t?sg(t.x-f.x)||f.f:f.f;f.f=d;const x1=cl((t?t.x:f.x+d*300)+d*(o.over==null?90:o.over),30,VW-30);let did=0;
  add({dur:dur+.35,dr:(cx,e,u,k)=>{add_(cx,1);P(cx,x0,f.x,f.y-f.r,u,Math.max(0,(u-dur)/.35),o.c1,o.c2,d)},
   up:(dt,e)=>{if(e.u<dur){const q=Math.min(1,e.u/dur);f.x=x0+(x1-x0)*q;f.vx=0;every(e,dt,.05,()=>{hitAt(f,s,f.x,f.y-f.r,60,70,D*(o.dw||.3)*.06/(dur/.05*.06+.001),260,.2,{hs});A.pt(f.x,f.y-f.r,o.c1,2,150,.25)})}
    else if(!did){did=1;const tx=f.x;shake(16);burst(tx,GY-60,o.c1,o.rad||220,.6,{star:1});ring2(tx,GY-40,o.rad||220,o.c2||o.c1,.5);hitAt(f,s,tx,GY-70,o.rad||220,130,D*(1-(o.dw||.3)),o.kbL||900,.85,{hs,big:1});if(o.fin)o.fin(f,tx,d,s,m)}}})})};

/* ============================ ENGINE 11: BIG FIST (a giant limb / fist travels out) ============================ */
/* shoulder-anchored stretchy arm + proper round fist (Luffy). The arm always starts at the owner's shoulder and ends at the fist. */
const fist2=(cx,x,y,R,ang,skin,edge)=>{cx.save();cx.lineJoin='round';cx.fillStyle=skin;cx.strokeStyle=edge;cx.lineWidth=Math.max(3,Math.min(6.5,R*.075));cx.beginPath();cx.arc(x,y,R*.78,0,TAU);cx.fill();cx.stroke();cx.restore()};
const rubberArm=(cx,f,tx,ty,R,skin,edge,side)=>{skin=skin||'#f0c8a0';edge=edge||'#15101a';const d=f.f,sx=f.x+d*f.r*.78,sy=f.y-f.r*.48,dx=tx-sx,dy=ty-sy,ang=Math.atan2(dy,dx),L=Math.hypot(dx,dy)||1;
 /* ONE connected tube: starts at Luffy's real shoulder, thickens toward the wrist, and ends INSIDE the fist so nothing floats */
 const wrist=Math.max(f.r*.42,R*.62),w0=Math.min(wrist,f.r*.3+R*.06),ex=tx-Math.cos(ang)*R*.55,ey=ty-Math.sin(ang)*R*.55,B=window.BBRUBBER;
 {const g_=G(),h=(f.hov&&f.hov.t===g_.t)?f.hov:(f.hov={t:g_.t,p:[]});h.p.push([tx,ty,R*.78,side==null?f.f:side])}};
const FISTS={
 rubber:(cx,x,y,r,u,d,c1,c2,f)=>{gl(cx,x,y,r*2.6,'#ffffff',.35);for(let i=0;i<4;i++)ringP(cx,x-d*i*r*.8,y,r*(1.1+i*.25),3,'#fff',.45-i*.09);rubberArm(cx,f,x,y,r*.95,c2||'#f0c8a0','#15101a',(f._ls?-f.f:f.f));for(let i=0;i<5;i++){cx.globalAlpha=.55;L2(cx,x-d*r*(1.4+i*.9),y+(i-2)*r*.45,x-d*r*(2.3+i*.9),y+(i-2)*r*.45,3,'#fff');cx.globalAlpha=1}},
 aura:(cx,x,y,r,u,d,c1,c2,f)=>{gl(cx,x,y,r*3,c1,.7);for(let i=0;i<9;i++){const q=i/9;drop(cx,x-d*q*r*3,y+Math.sin(u*14+i)*r*.5,r*1.6*(1-q*.4),r*.55*(1-q),d>0?Math.PI:0,i%2?c1:c2||'#fff')}fistP(cx,x,y,r*2.1,d,'#ffcfa0');ringP(cx,x,y,r*1.4,4,'#fff',.6)},
 star:(cx,x,y,r,u,d,c1,c2,f)=>{gl(cx,x,y,r*3,c1,.5);fistP(cx,x,y,r*2.1,d,'#ffe0b0');for(let i=0;i<6;i++){const a=u*7+i*TAU/6;cx.fillStyle=i%2?'#e02a2a':'#fff';star(cx,x-d*r*.3+Math.cos(a)*r*1.5,y+Math.sin(a)*r*1.5,3,9,5,a);cx.fill()}for(let i=0;i<5;i++)L2(cx,x-d*r*(1.5+i*.7),y+(i-2)*r*.35,x-d*r*(2.4+i*.7),y+(i-2)*r*.35,4,c1)},
 stone:(cx,x,y,r,u,d,c1,c2,f)=>{cx.fillStyle=c1;cx.strokeStyle='#222';cx.lineWidth=4;cx.beginPath();for(let i=0;i<=10;i++){const a=i*TAU/10;cx.lineTo(x+Math.cos(a)*r*(1.5+R(i,4)*.4),y+Math.sin(a)*r*(1.4+R(i,5)*.4))}cx.closePath();cx.fill();cx.stroke();fistP(cx,x,y,r*1.6,d,c2||'#ffcfa0')},
 steam:(cx,x,y,r,u,d,c1,c2,f)=>{for(let i=0;i<10;i++){cx.fillStyle='#fff';cx.globalAlpha=.4*(1-i/10);cx.beginPath();cx.arc(x-d*i*r*.5,y-i*2+Math.sin(u*9+i)*8,r*(.6+i*.1),0,TAU);cx.fill()}cx.globalAlpha=1;fistP(cx,x,y,r*2,d,c1)}
};
U.bigFist=o=>(f,s,m)=>{const D=s.T*m,d=f.f,hs=o.hs||vt(o.vt),r=o.r||70,ch=o.ch||.6,P=FISTS[o.style||'rubber'];lock(f,ch+.9);
 add({dur:ch,dr:(cx,e,u,k)=>{add_(cx,1);if(o.pre)o.pre(cx,f,u,k,d);else{gl(cx,f.x,f.y-f.r,50+k*90,o.c1,.4*k+.2);for(let i=0;i<8;i++){const a=u*6+i*TAU/8,q=(1-k)*90+14;cx.fillStyle=o.c1;cx.fillRect(f.x+Math.cos(a)*q,f.y-f.r+Math.sin(a)*q,4,4)}}}});
 after(f,ch,()=>{G().fl=Math.max(G().fl,.3);mover(f,s,{x:f.x+d*f.r,y:f.y-f.r,vx:d*(o.sp||1100),dur:o.life||.55,r:r,flat:1.1,d:D*.35,kb:600,st:.5,multi:0,stop:0,hsx:hs,tk:.04,
  dr:(cx,e,u)=>{add_(cx,0);P(cx,e.x,e.y,r,u,d,o.c1,o.c2,f)},
  onHit:(e,v)=>{burst(v.x,v.y-v.r,o.c1,260,.6,{star:1});ring2(v.x,GY-30,260,o.c2||o.c1,.5);shake(22);G().fl=Math.max(G().fl,.5);ground(v.x,o.c1,260,.6);hitAt(f,s,v.x,v.y-v.r,170,130,D*.65,o.kbL||1100,.9,{hs,big:1});if(o.fin)o.fin(f,v.x,d)}})})};

/* ============================ ENGINE 12: SKY STRIKES (bolts / beams / meteors land on the foe) ============================ */
const STR={
 kirin:(cx,x,u,k,c1,c2,i,w)=>{const top=-20,seg=14;cx.globalAlpha=1;for(let j=0;j<=seg;j++){const q=j/seg,px=x+Math.sin(q*9+u*30)*50*(1-q*.4),py=top+(GY-top)*q;cx.fillStyle=c1;cx.beginPath();cx.arc(px,py,34*(1-q*.5)*k,0,TAU);cx.fill();cx.fillStyle='#fff';cx.beginPath();cx.arc(px,py,14*(1-q*.5)*k,0,TAU);cx.fill()}dragonHead(cx,x,GY-30,70,1,u,c1,'#fff');for(let j=0;j<5;j++)bolt(cx,x,top,x+(R(j,1)-.5)*180,GY,u,'#fff',3,j,30)},
 col:(cx,x,u,k,c1,c2)=>{cx.globalAlpha=k;cx.fillStyle=c1;cx.fillRect(x-40*k,0,80*k,GY);cx.fillStyle='#fff';cx.fillRect(x-14*k,0,28*k,GY);gl(cx,x,GY-10,90,c1,k)},
 bolt:(cx,x,u,k,c1,c2,i)=>{cx.globalAlpha=1;bolt(cx,x+30,-20,x,GY,u,c1,10,i,36);gl(cx,x,GY-10,100*k,c1,.8)},
 lens:(cx,x,u,k,c1,c2,i)=>{cx.globalAlpha=k;cx.strokeStyle=c2||'#ffe8a0';cx.lineWidth=2;const lx=x+(i%2?-1:1)*180;cx.beginPath();cx.ellipse(lx,70,38,14,0,0,TAU);cx.stroke();cx.fillStyle=c1;cx.beginPath();cx.moveTo(lx-10,70);cx.lineTo(x-16,GY);cx.lineTo(x+16,GY);cx.lineTo(lx+10,70);cx.fill();cx.fillStyle='#fff';cx.beginPath();cx.moveTo(lx-3,70);cx.lineTo(x-5,GY);cx.lineTo(x+5,GY);cx.lineTo(lx+3,70);cx.fill();gl(cx,x,GY-10,70,c1,k)},
 cloud:(cx,x,u,k,c1,c2,i)=>{cx.fillStyle='#e8e8f0';for(let j=0;j<7;j++){cx.globalAlpha=.9;cx.beginPath();cx.arc(x-110+j*36,60+Math.sin(j*2)*14,38,0,TAU);cx.fill()}cx.globalAlpha=1;bolt(cx,x,70,x,GY,u,c1,16,i,40);bolt(cx,x,70,x+20,GY,u,'#fff',6,i+3,30);gl(cx,x,GY-10,140*k,c1,.8);for(let j=0;j<8;j++){const a=-Math.PI+j*Math.PI/7;ringP(cx,x+Math.cos(a)*110,70+Math.sin(a)*34,12,4,c2||'#fff',.9)}},
 laserV:(cx,x,u,k,c1)=>{cx.globalAlpha=1;cx.fillStyle=c1;cx.fillRect(x-14,0,28,GY);cx.fillStyle='#fff';cx.fillRect(x-5,0,10,GY);for(let j=0;j<3;j++)ringP(cx,x,GY-8,20+j*34*k,4,c1,.8)},
 meteor:(cx,x,u,k,c1,c2,i)=>{const y=GY-(1-k)*(GY+80);RAINS.meteor(cx,x,y,Math.PI/2,40,u,c1,c2)},
 judge:(cx,x,u,k,c1,c2,i)=>{cx.globalAlpha=k;cx.fillStyle=c1;cx.fillRect(x-46,0,92,GY);cx.fillStyle='#fff';cx.fillRect(x-16,0,32,GY);for(let j=0;j<7;j++){const yy=j*70+u*200%70;cx.fillStyle='#fff';star(cx,x+Math.sin(j*3)*30,yy,3,10,4,u);cx.fill()}ringP(cx,x,GY-6,90*k,6,c1,.9)}
};
U.sky=o=>(f,s,m)=>{const D=s.T*m,n=o.n||6,gap=o.gap||.18,hs=o.hs||vt(o.vt),P=STR[o.style||'bolt'],tel=o.tel||.35,w=o.w||60;lock(f,.3+n*gap*.6+tel+.4);
 if(o.pre)add({dur:.4,dr:(cx,e,u,k)=>{add_(cx,1);o.pre(cx,f,u,k,f.f)}});
 for(let i=0;i<n;i++)after(f,.3+i*gap,()=>{const t=nearOf(f),last=i===n-1,x=cl((t?t.x:f.x+f.f*220)+(last?0:(R(i,9)-.5)*(o.area||260)),40,VW-40);
  add({dur:tel+.35,dr:(cx,e,u,k)=>{if(u<tel){add_(cx,1);ringP(cx,x,GY-6,w*(1-u/tel)+16,3,o.c1,.7);cx.globalAlpha=.4;ellRing(cx,x,GY-4,w*.9,10,2,o.c1,.7)}else{add_(cx,1);const kk=Math.max(0,1-(u-tel)/.35);P(cx,x,u,kk,o.c1,o.c2,i,w)}}});
  after(f,tel,()=>{hitAt(f,s,x,GY-80,w+(last?(o.lw2||60):0),GY,D*(last?(o.lw||.22):(1-(o.lw||.22))/Math.max(1,n-1)),last?(o.kbL||800):(o.kb||240),last?.8:.3,{hs,big:last});shake(last?16:6);burst(x,GY-20,o.c1,last?220:100,.4,{star:last});if(last)G().fl=Math.max(G().fl,.45)})})};

/* ============================ ENGINE 13: AURA (power-up that buffs the fighter and shows a themed aura) ============================ */
const AURAS={
 berserk:(cx,f,u,k,a,c1,c2)=>{cx.globalAlpha=a;for(let i=0;i<14;i++){const g=i*TAU/14+u*2,rr0=f.r*(1.1+.5*Math.sin(u*10+i));cx.fillStyle=i%2?c1:'#0a0a12';cx.beginPath();cx.moveTo(f.x+Math.cos(g)*f.r,f.y-f.r+Math.sin(g)*f.r);cx.lineTo(f.x+Math.cos(g+.18)*rr0*1.5,f.y-f.r+Math.sin(g+.18)*rr0*1.5);cx.lineTo(f.x+Math.cos(g+.3)*f.r,f.y-f.r+Math.sin(g+.3)*f.r);cx.fill()}gl(cx,f.x,f.y-f.r,f.r*3,c1,.5);cx.fillStyle='#ff1030';cx.fillRect(f.x+f.f*f.r*.3,f.y-f.r*1.35,f.r*.3,4)},
 lightning:(cx,f,u,k,a,c1,c2)=>{cx.globalAlpha=a;for(let i=0;i<6;i++){const g=i*TAU/6+u*3;bolt(cx,f.x+Math.cos(g)*f.r*.6,f.y-f.r+Math.sin(g)*f.r*.6,f.x+Math.cos(g)*f.r*2.2,f.y-f.r+Math.sin(g)*f.r*2.2,u,i%2?c1:'#fff',3,i,10)}gl(cx,f.x,f.y-f.r,f.r*3,c1,.4)},
 gate:(cx,f,u,k,a,c1,c2)=>{cx.globalAlpha=a*.7;for(let i=0;i<10;i++){const q=(u*1.6+i/10)%1;cx.fillStyle='#e8fff0';cx.beginPath();cx.arc(f.x+(R(i,1)-.5)*f.r*2.4,f.y-q*f.r*3.2,10+q*20,0,TAU);cx.fill()}gl(cx,f.x,f.y-f.r,f.r*2.8,c1,.55);cx.globalAlpha=a;cx.strokeStyle=c2||'#ff3040';cx.lineWidth=3;for(let i=0;i<6;i++){const y2=f.y-f.r*(.3+i*.25);cx.beginPath();cx.moveTo(f.x-f.r*.9,y2);cx.quadraticCurveTo(f.x,y2-8,f.x+f.r*.9,y2);cx.stroke()}},
 flame:(cx,f,u,k,a,c1,c2)=>{cx.globalAlpha=a;for(let i=0;i<9;i++){const q=i/9;flameBall(cx,f.x+(q-.5)*f.r*2.2,f.y-f.r*(.3+Math.abs(Math.sin(i*2))*1.4),f.r*.5,u*2+i,c1,c2||'#ffd84a',i)}},
 wings:(cx,f,u,k,a,c1,c2)=>{cx.globalAlpha=a;for(const sx of[-1,1])for(let i=0;i<7;i++){cx.fillStyle=i%2?c1:'#0a0a12';cx.beginPath();const ang=-.5-i*.18+Math.sin(u*6)*.1;cx.moveTo(f.x,f.y-f.r);cx.lineTo(f.x+sx*Math.cos(ang)*f.r*3.5,f.y-f.r+Math.sin(ang)*f.r*3.5);cx.lineTo(f.x+sx*Math.cos(ang+.2)*f.r*2.4,f.y-f.r+Math.sin(ang+.2)*f.r*2.4);cx.fill()}gl(cx,f.x,f.y-f.r,f.r*2.4,c1,.4)},
 wheel:(cx,f,u,k,a,c1,c2)=>{const x=f.x,y=f.y-f.r*3.2;cx.globalAlpha=a;if(window.BBMAH){if(BBMAH.ultWheel){BBMAH.ultWheel(cx,f,u,k,a);return}BBMAH.wheel(cx,x,y,f.r*1.5,{ang:u*(1+k)*2,spin:14,glow:1,form:1,flash:.3*(1-k),K:.34,t:u});gl(cx,x,y,f.r*2,c1,.3);return}cx.strokeStyle=c1;cx.lineWidth=5;cx.beginPath();cx.arc(x,y,f.r*1.1,0,TAU);cx.stroke();cx.beginPath();cx.arc(x,y,f.r*.3,0,TAU);cx.stroke();for(let i=0;i<8;i++){const g=u*(1+k)*2+i*TAU/8;cx.beginPath();cx.moveTo(x+Math.cos(g)*f.r*.3,y+Math.sin(g)*f.r*.3);cx.lineTo(x+Math.cos(g)*f.r*1.5,y+Math.sin(g)*f.r*1.5);cx.stroke();cx.fillStyle=c1;cx.beginPath();cx.arc(x+Math.cos(g)*f.r*1.55,y+Math.sin(g)*f.r*1.55,6,0,TAU);cx.fill()}gl(cx,x,y,f.r*2,c1,.4)},
 shadow:(cx,f,u,k,a,c1,c2)=>{cx.globalAlpha=a;for(let i=0;i<10;i++){const q=(u*1.2+i/10)%1;drop(cx,f.x+(R(i,1)-.5)*f.r*2.2,f.y-q*f.r*3,f.r*1.2,f.r*.3,-Math.PI/2,i%2?c1:'#0a0614')}gl(cx,f.x,f.y-f.r,f.r*3,c1,.5)},
 prominence:(cx,f,u,k,a,c1,c2)=>{AURAS.flame(cx,f,u,k,a,c1,c2);for(let i=0;i<3;i++)ringP(cx,f.x,f.y-f.r,f.r*(1.5+i*.5)+Math.sin(u*10+i)*5,3,c2||'#d0f0ff',a*.7)},
 sparks:(cx,f,u,k,a,c1,c2)=>{cx.globalAlpha=a;gl(cx,f.x,f.y-f.r,f.r*3,c1,.5);for(let i=0;i<12;i++){const g=u*5+i*TAU/12;cx.fillStyle=i%2?c1:'#fff';cx.fillRect(f.x+Math.cos(g)*f.r*1.6,f.y-f.r+Math.sin(g*1.3)*f.r*1.6,4,4)}},
 steam:(cx,f,u,k,a,c1,c2)=>{AURAS.gate(cx,f,u,k,a,c1,c2)}
};
U.aura=o=>(f,s,m)=>{const dur=o.dur||.9;buffOn(f,{t:o.t||7,rage:o.rage||1.3,haste:o.haste||1.1,arm:o.arm||.15,c:o.c1,heal:o.heal});lock(f,dur+.1);ring2(f.x,f.y-f.r,150,o.c1,.5);shake(8);G().fl=Math.max(G().fl,.25);
 add({dur:dur+(o.keep||0),dr:(cx,e,u,k)=>{add_(cx,1);AURAS[o.style||'sparks'](cx,f,u,k,fade(k,.12,.25),o.c1,o.c2)}})};

/* chain: run several engines one after another, sharing the damage budget by weight [handler, weight, delay] */
const chain=(...parts)=>(f,s,m)=>{const tw=parts.reduce((a,p)=>a+p[1],0)||1;for(const p of parts){const s2=Object.assign({},s,{T:s.T*p[1]/tw});const h=p[0],dl=p[2]||0;if(dl>0)after(f,dl,()=>h(f,s2,m));else h(f,s2,m)}};

/* ======================= WHO GETS WHAT: one canon ultimate per fighter ======================= */
const fxAt=(x,dur,fn)=>add({x,dur,dr:(cx,e,u,k)=>{add_(cx,1);fn(cx,u,k,x)}});
const nearX=f=>{const t=nearOf(f);return t?t.x:f.x+f.f*240};
const maskPre=(c1)=>(cx,x,y,u,k,a,b,d,f)=>{cx.globalAlpha=k;const mx=f.x+d*f.r*.2,my=f.y-f.r*1.2;cx.fillStyle='#f4f4f4';cx.beginPath();cx.ellipse(mx,my,f.r*.5,f.r*.65,0,0,TAU);cx.fill();cx.fillStyle=c1;cx.fillRect(mx-f.r*.3,my-f.r*.2,f.r*.18,f.r*.12);cx.fillRect(mx+f.r*.12,my-f.r*.2,f.r*.18,f.r*.12);cx.fillRect(mx-f.r*.05,my-f.r*.5,f.r*.1,f.r*.4);converge(cx,f.x+d*(f.r+16),f.y-f.r,u,k,c1)};
const circlePre=(c1,c2,n)=>(cx,f,u,k,d)=>{const y=f.y-f.r*3.4;for(let i=0;i<3;i++)rune(cx,f.x+d*20,y-i*34,70-i*16,u*(i%2?-1:1)*3,i%2?c1:c2||c1,6+i,3);gl(cx,f.x+d*20,y,90,c1,.4*k)};
const swordsPre=(c1,c2)=>(cx,f,u,k,d)=>{for(let i=0;i<7;i++){const a=-Math.PI*.9+i*.3;swordP(cx,f.x-d*30+Math.cos(a)*90*d,f.y-f.r*2.2+Math.sin(a)*60,70,5,-Math.PI/2+(i-3)*.18,c1,c2||'#fff')}rune(cx,f.x,f.y-f.r*2.2,100,u*2,c2||c1,8,3)};
const trigram=(c1)=>(cx,f,u,k,d)=>{const x=nearX(f);cx.globalAlpha=k;ellRing(cx,x,GY-6,150*k,22*k,4,c1,1);ellRing(cx,x,GY-6,100*k,15*k,3,'#fff',1);for(let i=0;i<8;i++){const g=u*2+i*TAU/8;cx.fillStyle=c1;cx.fillRect(x+Math.cos(g)*125*k-10,GY-6+Math.sin(g)*18*k-2,20,4)}gl(cx,x,GY-10,120*k,c1,.4)};
const soilSheet=(c1)=>(cx,f,u,k,d,L)=>{cx.globalAlpha=.5*(1-k*.6);cx.fillStyle=c1;cx.fillRect(Math.max(0,f.x-L),GY-5,Math.min(L*2,VW),10)};
/* ============ SAITAMA - SERIOUS PUNCH (canon) ============
   Time stops, a dark vignette closes in while he cocks one red-gloved fist in a natural boxer stance, blinks to the foe and throws a single straight punch.
   v1.6 effects: white-out, sharp speed-line fan, fire shock rings, forward wind cone, glowing ground fissures, dust and rubble. */
const sPunch=(f,s,m)=>{try{const D=s.T*m,d0=f.f,g=G(),WIND=1.0,GO=WIND+.06,TOT=GO+1.5,BR=window.BBRUBBER;
 lock(f,TOT+.2);freezeAll(f,GO+.3,'#ffd23f','#0a0604');f.as=Math.max(f.as,TOT);if(f.cps)f.cps.t=0;
 A.pop(f.x,f.y-f.r*3.2,'SERIOUS PUNCH!','#ff7a2a',30);
 add({dur:TOT+.4,up:()=>{if(f.cps)f.cps.t=0}});
 const SKIN='#f6d3b0',EDGE='#15101a',GLV='#d92b2b';
 /* arena-aware debris colours (the floor of the current area) */
 const SC=(window.BBSAI&&window.BBSAI.style)?window.BBSAI.style():{mid:'#6a5a3a',edge:'#1a1008',lite:'#d8c8a8',top:'#8a7a5a',dark:'#3a2a1a'};
 /* one glove: red fist + white cuff band */
 const glove=(cx,x,y,rd,d)=>{cx.fillStyle=GLV;cx.strokeStyle=EDGE;cx.lineWidth=3;cx.beginPath();cx.arc(x,y,rd,0,TAU);cx.fill();cx.stroke()};
 const arm=(cx,sx,sy,fx,fy,rd,d,bow,side)=>{const h=(f.hov&&f.hov.t===g.t)?f.hov:(f.hov={t:g.t,p:[]});h.p.push([fx,fy,rd,side==null?d:side])};
 /* ---- WIND-UP: dark vignette, red-gold energy gathers into the cocked fist, ground pulses ---- */
 add({dur:WIND,dr:(cx,e,u,k)=>{const x=f.x,y=f.y-f.r,r=f.r,d=d0,beat=Math.abs(Math.sin(u*Math.PI*4.5));
  /* vignette */
  add_(cx,0);let vg=cx.createRadialGradient(x,y,r*3,x,y,520);vg.addColorStop(0,'#00000000');vg.addColorStop(1,'#000000');cx.globalAlpha=.62*k;cx.fillStyle=vg;cx.fillRect(0,0,VW,GY+60);
  /* arms: rear arm cocked back at the hip, front arm in a loose guard - natural boxer stance */
  const fx=x-d*r*1.05,fy=y+r*.5+Math.sin(u*70)*k*1.2;
  arm(cx,x-d*r*.15,y+r*.6,fx,fy+r*.1,r*.4,d,-r*.12,-d);
  arm(cx,x+d*r*.5,y+r*.6,x+d*r*1.15,y+r*.15,r*.3,d,r*.1,d);
  /* energy converging on the cocked fist */
  add_(cx,1);for(let i=0;i<22;i++){const a=R(i,3)*TAU,q=(u*1.7+R(i,5))%1,r0=(1-q)*(60+k*140)+10;cx.globalAlpha=.8*k*q;L2(cx,fx+Math.cos(a)*r0,fy+Math.sin(a)*r0,fx+Math.cos(a)*(r0-18),fy+Math.sin(a)*(r0-18),2.5,i%3?'#ffb04a':'#fff')}
  gl(cx,fx,fy,24+k*70+beat*10,'#ff6a1a',.5+.4*k);gl(cx,fx,fy,10+k*26,'#fff6d0',.9*k);
  /* floor pebbles lifting off the ground under the pressure */
  add_(cx,0);cx.fillStyle=SC.mid;cx.strokeStyle=SC.edge;cx.lineWidth=1.2;for(let i=0;i<10;i++){const q=(u*1.1+R(i,21))%1,px2=x+(R(i,22)-.5)*r*5.5,py2=GY-2-q*q*(30+R(i,23)*90)*k,z=2+R(i,24)*2.5;cx.globalAlpha=k*(1-q);cx.fillRect(px2-z,py2-z,z*2,z*1.6);cx.strokeRect(px2-z,py2-z,z*2,z*1.6)}
  /* ground pulse */
  for(let i=0;i<3;i++){const q=(u*1.3+i/3)%1;cx.globalAlpha=(1-q)*.7*k;cx.strokeStyle='#ff9a3a';cx.lineWidth=3;cx.beginPath();cx.ellipse(x,GY+3,r*(.8+q*3),6+q*10,0,0,TAU);cx.stroke()}
  /* rising embers */
  for(let i=0;i<14;i++){const q=(u*1.2+R(i,9))%1;cx.globalAlpha=(1-q)*k;cx.fillStyle=i%2?'#ffd23f':'#ff6a1a';cx.fillRect(x+(R(i,2)-.5)*r*3.4,GY-q*210,3,3+R(i,4)*5)}
 }});
 after(f,GO,()=>{const e=nearOf(f),x0=f.x,x1=cl((e?e.x:x0+d0*240)-d0*(f.r+(e?e.r:28)+34),30,VW-30);f.x=x1;f.vx=0;f.f=e?(sg(e.x-x1)||d0):d0;const dd=f.f,px=e?e.x:x1+dd*70,py=e?e.y-e.r:f.y-f.r;
  g.fl=1;shake(40);A.SFX&&A.SFX.big&&A.SFX.big();
  add({dur:.3,dr:(cx,e2,u,k)=>{add_(cx,1);cx.globalAlpha=(1-k)*.9;L2(cx,x0,py,x1,py,f.r*1.4*(1-k)+4,'#fff');cx.globalAlpha=1-k;L2(cx,x0,py,x1,py,3,'#ffd9a8')}});
  hitAt(f,s,px,py,170,170,D*.6,1900,1,{hs:vt('fist'),big:1});
  after(f,.1,()=>{shake(26);hitAt(f,s,x1+dd*340,GY-110,460,220,D*.2,1100,.6,{hs:vt('fist'),big:1})});
  /* the foe is blasted across the arena and SLAMS into the far end: second big impact */
  after(f,.42,()=>{const e3=nearOf(f);if(!e3||e3.hp<=0)return;const wx=e3.x,wy=e3.y-e3.r;shake(34);hitAt(f,s,wx,wy,170,170,D*.2,600,.8,{hs:vt('fist'),big:1});A.pt(wx,wy,SC.lite,18,400,.6);
   add({dur:.55,dr:(cx,e4,u,k)=>{const a=1-u;add_(cx,1);gl(cx,wx,wy,60+u*170,'#fff4c8',a*.9);ringP(cx,wx,wy,20+u*320,8*a+1,'#ffffff',a);ringP(cx,wx,wy,20+u*250,12*a+2,'#ff7a2a',a*.8);if(u<.45){add_(cx,0);text(cx,'DOGOOON!!',wx,wy-50-u*40,30,'#ffd23f',1-u/.45,.06)}}})});
  /* crater + arena-coloured rim, light pillar, sky-splitting slashes, inverted impact frame */
  add({dur:1.3,dr:(cx,e2,u,k)=>{
   if(u<.07){cx.save();cx.globalCompositeOperation='difference';cx.globalAlpha=1-u/.07;cx.fillStyle='#ffffff';cx.fillRect(-200,-200,VW+400,800);cx.restore()}
   const gw=Math.min(1,u/.12),ca=Math.max(0,Math.min(1,1-(u-.7)/.5));
   if(ca>0){add_(cx,0);cx.globalAlpha=ca*.85;cx.fillStyle=SC.edge;cx.beginPath();cx.ellipse(px,GY+1,(60+f.r)*gw,10*gw,0,0,TAU);cx.fill();cx.fillStyle=SC.top;cx.strokeStyle=SC.edge;cx.lineWidth=1.5;
    for(let i=0;i<8;i++){const sd=i%2?1:-1,bx=px+sd*(36+i*9)*gw,hh=4+R(i,31)*9*gw;cx.globalAlpha=ca;cx.beginPath();cx.moveTo(bx-7,GY);cx.lineTo(bx-2,GY-hh);cx.lineTo(bx+7,GY-hh*.6);cx.lineTo(bx+9,GY);cx.closePath();cx.fill();cx.stroke()}}
   if(u<.6){add_(cx,1);const a=1-u/.6,w=(30+f.r*1.4)*(1-u*.5),pg=cx.createLinearGradient(0,GY,0,-40);pg.addColorStop(0,'rgba(255,240,200,.95)');pg.addColorStop(1,'rgba(255,170,60,0)');cx.globalAlpha=a*.75;cx.fillStyle=pg;cx.fillRect(px-w/2,-40,w,GY+40)}
   if(u<.7){add_(cx,1);const a=1-u/.7,Ln=Math.min(VW*1.2,u*2400);for(let j=0;j<4;j++){const yy=24+j*34+R(j,41)*10,ex=px+dd*Ln,sg3=cx.createLinearGradient(px,0,ex,0);sg3.addColorStop(0,'rgba(255,255,255,.9)');sg3.addColorStop(1,'rgba(255,255,255,0)');cx.globalAlpha=a*.75;cx.fillStyle=sg3;cx.beginPath();cx.moveTo(px,yy);cx.lineTo(ex,yy-5-j*2);cx.lineTo(ex,yy+5+j*2);cx.closePath();cx.fill()}}
  }});
  /* the punch itself: ONE straight arm, shoulder-high, fist lands on the foe, holds, then drops */
  add({dur:.7,dr:(cx,e2,u,k)=>{const r=f.r,sy=f.y-f.r*.48,sx=x1+dd*r*.3,ext=u<.07?u/.07:1,ret=u>.45?Math.min(1,(u-.45)/.25):0,q=ext*(1-ret),
    fx=sx+dd*(r*.9+(Math.max(r*1.1,Math.abs(px-x1)-r*.4)-r*.9)*q),fy=sy+(py-sy)*.45*q+ret*r*.7;add_(cx,0);arm(cx,sx,sy+r*.1,fx,fy,r*.46,dd,0)}});
  /* ---- IMPACT VFX (new) ---- */
  add({dur:1.5,dr:(cx,e2,u,k)=>{const q=Math.min(1,u/.9),al=1-q;
   /* 1 white-out + hot core */
   if(u<.22){add_(cx,1);const a=1-u/.22;cx.globalAlpha=a*.85;cx.fillStyle='#fff';cx.fillRect(0,0,VW,GY+80);gl(cx,px,py,360*a+90,'#fff4c8',1)}
   /* 2 radial speed-line fan (thin white + orange), clean and sharp */
   if(u<.42){add_(cx,1);const a=1-u/.42;for(let i=0;i<46;i++){const an=i*TAU/46+R(i,2)*.08,r0=60+u*520+R(i,3)*40,r1=r0+120+R(i,4)*260;cx.globalAlpha=a*(i%3?.8:1);L2(cx,px+Math.cos(an)*r0,py+Math.sin(an)*r0,px+Math.cos(an)*r1,py+Math.sin(an)*r1,i%3?1.6:3,i%4?'#ffffff':'#ffb04a')}}
   /* 3 expanding fire/shock rings: white edge over orange glow */
   add_(cx,1);for(let j=0;j<3;j++){const rr=(u-j*.06)*1250;if(rr<=0)continue;const a=Math.max(0,1-rr/1000);gl(cx,px,py,rr*.25,'#ff7a2a',a*.18);ringP(cx,px,py,rr,14*a+2,'#ff7a2a',a*.8);ringP(cx,px,py,rr*.97,6*a+1,'#ffffff',a)}
   /* 4 forward wind blast: tapered gradient cone + streaks rushing toward the screen edge */
   {const L=Math.min(VW*1.1,u*2600),w0=40+u*220,gx=px,ex=px+dd*L;const gr=cx.createLinearGradient(gx,0,ex,0);gr.addColorStop(0,'#ffffffcc');gr.addColorStop(.5,'#ffd9a888');gr.addColorStop(1,'#ffd9a800');cx.globalAlpha=Math.max(0,1-u/.9);cx.fillStyle=gr;cx.beginPath();cx.moveTo(gx,py-18);cx.lineTo(ex,py-w0);cx.lineTo(ex,py+w0);cx.lineTo(gx,py+18);cx.closePath();cx.fill();
    for(let i=0;i<12;i++){const yy=py+(R(i,6)-.5)*w0*1.6,sx0=px+dd*(R(i,7)*L*.5+u*900),sx1=sx0+dd*(120+R(i,8)*220);cx.globalAlpha=Math.max(0,1-u/.8)*.8;L2(cx,sx0,yy,sx1,yy,2,'#fff')}}
   /* 5 ground: glowing fissures + dust shock ring + flying rubble */
   add_(cx,1);cx.lineCap='round';for(const sg2 of[1,-1]){const reach=u*1300*(sg2===dd?1:.5),a=Math.max(0,1-q*.9);let gx=px,gy=GY-2;cx.beginPath();cx.moveTo(gx,gy);for(let j=1;j<=14;j++){gx=px+sg2*reach*j/14;gy=GY-2+((j*37)%5-2)*(1-j/16)*2;cx.lineTo(gx,gy)}cx.globalAlpha=a*.5;cx.strokeStyle='#ff7a2a';cx.lineWidth=12;cx.stroke();cx.globalAlpha=a;cx.strokeStyle='#fff3c0';cx.lineWidth=3;cx.stroke()}
   add_(cx,0);cx.globalAlpha=Math.max(0,1-q)*.55;cx.fillStyle=SC.lite;for(let i=0;i<10;i++){const sd=i<5?1:-1,xx=px+sd*(u*820*(.4+R(i,3)*.6)),rr=18+u*60;cx.beginPath();cx.ellipse(xx,GY-rr*.3,rr,rr*.6,0,0,TAU);cx.fill()}
   cx.fillStyle=SC.mid;cx.strokeStyle=SC.edge;cx.lineWidth=2;for(let i=0;i<16;i++){const a=-.2-R(i,11)*2.7,sp=260+R(i,12)*440,t2=u,rx=px+Math.cos(a)*sp*t2,ry=GY-10+Math.sin(a)*sp*t2+720*t2*t2;if(ry>GY)continue;cx.globalAlpha=Math.max(0,1-q);cx.save();cx.translate(rx,ry);cx.rotate(t2*(R(i,2)-.5)*16);const sz=4+R(i,5)*7;cx.fillRect(-sz,-sz*.7,sz*2,sz*1.4);cx.strokeRect(-sz,-sz*.7,sz*2,sz*1.4);cx.restore()}
   /* 6 burst star + impact word */
   if(u<.3){add_(cx,1);const a=1-u/.3;cx.globalAlpha=a;cx.fillStyle='#fff';star(cx,px,py,20,90+u*300,12,u*2);cx.fill();cx.fillStyle='#ff9a2a';star(cx,px,py,10,60+u*220,12,-u*2);cx.fill()}
  }});
  after(f,.35,()=>{A.pop(px,py-90,'ONE PUNCH!','#fff',34)})})
}catch(err){oops('ult','SAITAMA',err)}};
/* ============ GOJO (NULL) - HOLLOW PURPLE (canon) ============
   Infinity freezes the foe. Six Eyes light up, LAPSE: BLUE (a collapsing blue orb that pulls everything inward) forms on top, REVERSAL: RED (a repelling red orb that throws sparks outward) forms below.
   The two orbs slide together, the screen whites out and a violet sphere with a white-hot core drops into place and is fired: a wide purple beam with a blue and a red helix inside it erases the ground and everything in its way,
   then detonates on the foe (pillar of light + shock rings) and leaves a second erasure shockwave. */
const cir=(cx,x,y,r,c,a)=>{cx.globalAlpha=a;cx.fillStyle=c;cx.beginPath();cx.arc(x,y,Math.max(0,r),0,TAU);cx.fill()};
const blueOrb=(cx,x,y,r,u,a)=>{
 gl(cx,x,y,r*3.4,'#2a6aff',.55*a);
 for(let i=0;i<16;i++){const q=(u*1.5+i/16)%1,an=i*2.4+u*6,rr=r*(3.4-q*2.7);cx.globalAlpha=a*(.15+.7*q);cx.strokeStyle=i%2?'#9fd0ff':'#ffffff';cx.lineWidth=1.5+q*1.5;cx.beginPath();cx.arc(x,y,rr,an,an+.45+q*.6);cx.stroke()}
 cir(cx,x,y,r,'#1a56ff',a);gl(cx,x,y,r,'#a8d4ff',a);cir(cx,x,y,r*.4,'#ffffff',a);ringP(cx,x,y,r*1.12,2,'#cfe6ff',.8*a)};
const redOrb=(cx,x,y,r,u,a)=>{
 gl(cx,x,y,r*3.4,'#ff1a2a',.5*a);
 for(let i=0;i<14;i++){const q=(u*2.4+i/14)%1,an=i*TAU/14+u*1.3,r0=r*(1.05+q*2.4);cx.globalAlpha=a*(1-q);cx.strokeStyle=i%2?'#ff8a8a':'#ffffff';cx.lineWidth=3-q*2;cx.beginPath();cx.moveTo(x+Math.cos(an)*r*1.05,y+Math.sin(an)*r*1.05);cx.lineTo(x+Math.cos(an)*r0,y+Math.sin(an)*r0);cx.stroke()}
 cx.globalAlpha=a*.55;cx.fillStyle='#ff2a3a';star(cx,x,y,r*1.0,r*1.4,10,u*3);cx.fill();
 cir(cx,x,y,r,'#e0101f',a);gl(cx,x,y,r,'#ffb4b4',a);cir(cx,x,y,r*.4,'#ffffff',a)};
const purpleOrb=(cx,x,y,r,u,a)=>{
 gl(cx,x,y,r*3.6,'#9a3bff',.6*a);gl(cx,x,y,r*2.1,'#d6a8ff',.5*a);
 cir(cx,x,y,r,'#7a1fe0',a);gl(cx,x,y,r*.95,'#e2c4ff',a);cir(cx,x,y,r*.5,'#ffffff',a);
 for(let j=0;j<2;j++){const an=u*9+j*Math.PI,ox=x+Math.cos(an)*r*1.25,oy=y+Math.sin(an)*r*1.25;gl(cx,ox,oy,r*.5,j?'#ff3a4a':'#3a8aff',.95*a);cir(cx,ox,oy,r*.13,'#fff',a)}
 for(let i=0;i<6;i++){const an=i*TAU/6+u*3;cx.globalAlpha=a;bolt(cx,x+Math.cos(an)*r*.9,y+Math.sin(an)*r*.9,x+Math.cos(an)*r*1.9,y+Math.sin(an)*r*1.9,u,'#c58bff',3,i,10)}};
const gojoPurple=(f,s,m)=>{try{
 const D=s.T*m,d=f.f,g=G(),CH=1.0,MG=.34,TR=.5,LG=.55,T0=CH+MG,hs=vt('psy');
 const hx=f.x+d*(f.r+75),cyC=f.y-f.r*2.2,hyF=GY-58;
 lock(f,T0+TR+LG);freezeAll(f,T0+TR*.9,'#6ab8ff','#04061a');
 const e0=nearOf(f),fx=cl(e0?e0.x:f.x+d*260,60,VW-60);
 after(f,.15,()=>A.pop(hx,cyC-70,'LAPSE: BLUE','#6ab8ff',22));
 after(f,.55,()=>A.pop(hx,cyC+90,'REVERSAL: RED','#ff5060',22));
 /* charge: Six Eyes + blue/red orbs, then they slide together and drop to firing height */
 add({dur:T0,dr:(cx,e,u,k)=>{const ch=Math.min(1,u/CH),mg=u<CH?0:Math.min(1,(u-CH)/MG),ms=mg*mg*(3-2*mg);
  const vg=cx.createRadialGradient(hx,cyC,60,hx,cyC,460);vg.addColorStop(0,'rgba(2,4,20,0)');vg.addColorStop(1,'rgba(2,4,20,.78)');cx.globalAlpha=Math.min(1,u/.25);cx.fillStyle=vg;cx.fillRect(0,0,VW,GY+70);
  add_(cx,1);
  const eyx=f.x+d*f.r*.3,eyy=f.y-f.r*1.05;gl(cx,eyx,eyy,22+ch*14,'#6adfff',.85);cx.globalAlpha=.9;cx.fillStyle='#e8fbff';cx.fillRect(eyx-5,eyy-2,4,3);cx.fillRect(eyx+2,eyy-2,4,3);
  const sep=55*Math.min(1,u/.35)*(1-ms),yy=cyC+(hyF-cyC)*ms,rr=10+ch*30+ms*12;
  add_(cx,0);blueOrb(cx,hx,yy-sep,rr,u,Math.min(1,u/.2));
  if(u>.3)redOrb(cx,hx,yy+sep*.6,rr,u,Math.min(1,(u-.3)/.2));add_(cx,1);
  if(mg>0){for(let i=0;i<12;i++){const an=i*TAU/12+u*5,q=(1-ms)*70+10;cx.globalAlpha=.8*(1-ms);cx.fillStyle=i%2?'#7ab8ff':'#ff6a7a';cx.fillRect(hx+Math.cos(an)*q-2,yy+Math.sin(an)*q-2,4,4)}}
  if(mg>.8){gl(cx,hx,yy,50+(mg-.8)*500,'#ffffff',(mg-.8)*5)}
 }});
 after(f,T0,()=>{
  g.fl=.6;shake(32);A.SFX&&A.SFX.big&&A.SFX.big();A.pop(hx,hyF-110,'HOLLOW PURPLE','#d6a8ff',36);
  const xEnd=d>0?VW+80:-80,Lt=Math.abs(xEnd-hx),spd=Lt/TR;let big=0,sh2=0;
  add({dur:TR+LG,up:(dt,e)=>{const px=hx+d*Math.min(Lt,spd*Math.min(e.u,TR));
    if(e.u<TR)every(e,dt,.04,()=>hitAt(f,s,px,hyF,95,170,D*.012,140,.1,{hs}));
    if(!big&&d*(px-fx)>=0){big=1;shake(36);hitAt(f,s,fx,hyF,140,190,D*.6,1500,1,{hs,big:1});g.fl=Math.max(g.fl,.4);
     add({dur:.85,dr:(cx,e2,u2,k2)=>{const q=1-k2;add_(cx,1);gl(cx,fx,hyF,300*(1-q*q)+50,'#b06bff',.85*q);cx.globalAlpha=q*.5;cx.fillStyle='#a24dff';cx.fillRect(fx-58*q-6,0,116*q+12,GY);cx.globalAlpha=q*.8;cx.fillStyle='#e6ccff';cx.fillRect(fx-12*q-2,0,24*q+4,GY);
      ringP(cx,fx,hyF,u2*720,16*q+2,'#e0c0ff',q);ringP(cx,fx,hyF,u2*500,8*q+1,'#ffffff',q);ellRing(cx,fx,GY-4,u2*620,18,6*q+1,'#d6a8ff',q);
      cx.fillStyle='#e6ccff';for(let i=0;i<16;i++){const an=-.15-R(i,2)*2.85,sp=140+R(i,3)*420,yy=GY-8+Math.sin(an)*sp*u2+620*u2*u2,xx=fx+Math.cos(an)*sp*u2;if(yy>GY)continue;cx.globalAlpha=q;cx.fillRect(xx-3,yy-3,6,6)}}});
     ground(fx,'#9a3bff',320,.7);ring2(fx,hyF,300,'#b06bff',.6)}
    if(big&&!sh2&&e.u>=TR*.55+.2){sh2=1;shake(24);hitAt(f,s,fx,hyF,170,190,D*.3,950,.8,{hs,big:1});burst(fx,hyF,'#e0c0ff',260,.55,{star:1})}},
   dr:(cx,e,u,k)=>{const tt=Math.min(u,TR),px=hx+d*Math.min(Lt,spd*tt),a=u<TR?1:Math.max(0,1-(u-TR)/LG),x1=Math.min(hx,px),x2=Math.max(hx,px),bw=130*Math.min(1,u/.1)*(u<TR?1:Math.max(.2,a));
    cx.globalAlpha=.8*Math.min(1,u/.15)*(u<TR?1:a);const vg=cx.createRadialGradient(px,hyF,90,px,hyF,520);vg.addColorStop(0,'rgba(10,0,24,0)');vg.addColorStop(1,'rgba(10,0,24,.85)');cx.fillStyle=vg;cx.fillRect(0,0,VW,GY+70);
    cx.globalAlpha=.7*a;cx.fillStyle='#12031f';cx.fillRect(x1,hyF-bw*.5,x2-x1,bw);cx.globalAlpha=a*.9;cx.fillStyle='#0a0212';cx.fillRect(x1,GY-4,x2-x1,16);
    add_(cx,1);{const bg2=cx.createLinearGradient(0,hyF-bw*.6,0,hyF+bw*.6);bg2.addColorStop(0,'rgba(90,20,200,0)');bg2.addColorStop(.18,'rgba(120,40,230,.75)');bg2.addColorStop(.38,'rgba(180,110,255,.9)');bg2.addColorStop(.5,'rgba(255,240,255,1)');bg2.addColorStop(.62,'rgba(180,110,255,.9)');bg2.addColorStop(.82,'rgba(120,40,230,.75)');bg2.addColorStop(1,'rgba(90,20,200,0)');cx.globalAlpha=a;cx.fillStyle=bg2;cx.fillRect(x1,hyF-bw*.6,x2-x1,bw*1.2)}
    for(let j=0;j<2;j++){cx.globalAlpha=.9*a;cx.strokeStyle=j?'#ff4a5a':'#4a9aff';cx.lineWidth=5;cx.beginPath();for(let i=0;i<=44;i++){const xx=x1+(x2-x1)*i/44,yy=hyF+Math.sin(u*34+i*.55+j*Math.PI)*bw*.36;i?cx.lineTo(xx,yy):cx.moveTo(xx,yy)}cx.stroke()}
    for(let i=0;i<8;i++){const xa=x1+(x2-x1)*R(i,5),sgn=i%2?1:-1;cx.globalAlpha=a;bolt(cx,xa,hyF+sgn*bw*.5,xa+d*50,hyF+sgn*(bw*.5+26+R(i,7)*34),u,i%2?'#c58bff':'#ffffff',3,i,10)}
    if(u<TR+.08){add_(cx,0);purpleOrb(cx,px,hyF,60+Math.sin(u*40)*4,u,1)}
    cx.fillStyle='#d9b8ff';for(let i=0;i<14;i++){const bx=x1+(x2-x1)*R(i,9),t2=(u*1.4+R(i,4))%1,yy=GY-6-Math.sin(t2*Math.PI)*(70+R(i,6)*90);cx.globalAlpha=a*.9;cx.fillRect(bx-3,yy-3,6,6)}
   }})});
}catch(err){oops('ult','NULL',err)}};

/* ============ SUKUNA - DOMAIN EXPANSION: MALEVOLENT SHRINE (canon) ============
   Sukuna spreads his hands, the screen blacks out into a crimson vignette, a blood-red lake floods the floor and the skull-faced SHRINE (roof, bone pillars, ribs, horned skull) rises behind the foe.
   The foe is pinned inside the domain while DISMANTLE (many thin, instant cuts) rains in, then three heavy CLEAVE slashes (tapered curved blades + blood spray), and finally a giant X slash that shatters the shrine. */
const shrineP=(cx,x,by,sc,a,cr)=>{cx.save();cx.translate(x,by);cx.scale(sc,sc);cx.globalAlpha=a;cx.lineJoin='round';
 const ST='#ff2a3a',BONE='#e6dcc8';
 cx.fillStyle='#1a0509';cx.strokeStyle=ST;cx.lineWidth=2.5;cx.beginPath();cx.rect(-215,-16,430,16);cx.fill();cx.stroke();cx.beginPath();cx.rect(-185,-30,370,14);cx.fill();cx.stroke();
 for(const sx of[-1,1]){cx.fillStyle='#240710';cx.beginPath();cx.rect(sx*125-14,-190,28,160);cx.fill();cx.stroke();cx.strokeStyle='#5a1020';cx.lineWidth=2;for(let i=0;i<4;i++){cx.beginPath();cx.moveTo(sx*125-14+7*(i+1),-188);cx.lineTo(sx*125-14+7*(i+1),-32);cx.stroke()}cx.strokeStyle=ST;cx.lineWidth=2.5}
 cx.fillStyle='#240710';cx.beginPath();cx.rect(-150,-182,300,16);cx.fill();cx.stroke();
 for(const sx of[-1,1])for(let i=0;i<4;i++){cx.strokeStyle=BONE;cx.lineWidth=7-i;cx.globalAlpha=a*.92;cx.beginPath();cx.moveTo(sx*112,-150+i*26);cx.quadraticCurveTo(sx*(68-i*4),-128+i*28,sx*(34-i*3),-88+i*20);cx.stroke()}
 cx.globalAlpha=a;cx.lineWidth=2.5;cx.strokeStyle=ST;
 cx.fillStyle='#10030a';cx.beginPath();cx.moveTo(-250,-176);cx.quadraticCurveTo(-232,-196,-196,-196);cx.quadraticCurveTo(-110,-206,0,-262);cx.quadraticCurveTo(110,-206,196,-196);cx.quadraticCurveTo(232,-196,250,-176);cx.quadraticCurveTo(160,-188,0,-218);cx.quadraticCurveTo(-160,-188,-250,-176);cx.closePath();cx.fill();cx.stroke();
 cx.beginPath();cx.moveTo(-160,-236);cx.quadraticCurveTo(-148,-250,-120,-250);cx.quadraticCurveTo(-50,-262,0,-308);cx.quadraticCurveTo(50,-262,120,-250);cx.quadraticCurveTo(148,-250,160,-236);cx.quadraticCurveTo(80,-244,0,-270);cx.quadraticCurveTo(-80,-244,-160,-236);cx.closePath();cx.fill();cx.stroke();
 cx.strokeStyle=BONE;cx.lineWidth=7;for(const sx of[-1,1]){cx.beginPath();cx.moveTo(sx*34,-122);cx.quadraticCurveTo(sx*92,-136,sx*96,-186);cx.stroke()}
 cx.fillStyle=BONE;cx.strokeStyle='#3a2a20';cx.lineWidth=2;cx.beginPath();cx.ellipse(0,-112,40,44,0,0,TAU);cx.fill();cx.stroke();cx.beginPath();cx.rect(-26,-78,52,30);cx.fill();cx.stroke();
 cx.fillStyle='#0a0004';for(const sx of[-1,1]){cx.beginPath();cx.ellipse(sx*17,-116,11,14,sx*.25,0,TAU);cx.fill()}cx.beginPath();cx.moveTo(0,-104);cx.lineTo(-6,-88);cx.lineTo(6,-88);cx.closePath();cx.fill();
 cx.strokeStyle='#3a2a20';for(let i=-2;i<=2;i++){cx.beginPath();cx.moveTo(i*9,-78);cx.lineTo(i*9,-50);cx.stroke()}cx.beginPath();cx.moveTo(-26,-64);cx.lineTo(26,-64);cx.stroke();
 add_(cx,1);gl(cx,-17,-116,22,'#ff2a3a',.9*a);gl(cx,17,-116,22,'#ff2a3a',.9*a);gl(cx,0,-110,230,'#ff2a3a',.22*a);add_(cx,0);
 if(cr){cx.globalAlpha=a;cx.strokeStyle='#ffffff';cx.lineWidth=3;for(let i=0;i<9;i++){const an=-Math.PI*(.05+.9*R(i,2)),l=90+R(i,3)*200;cx.beginPath();cx.moveTo(0,-120);cx.lineTo(Math.cos(an)*l*.5+(R(i,4)-.5)*30,-120+Math.sin(an)*l*.5);cx.lineTo(Math.cos(an)*l,-120+Math.sin(an)*l);cx.stroke()}}
 cx.restore()};
const taper=(cx,x,y,L,ang,w,c1,c2,a)=>{const cs=Math.cos(ang),sn=Math.sin(ang),nx=-sn,ny=cs,x0=x-cs*L,y0=y-sn*L,x1=x+cs*L,y1=y+sn*L;
 for(const [ww,c] of [[w,c1],[w*.4,c2]]){cx.globalAlpha=a;cx.fillStyle=c;cx.beginPath();cx.moveTo(x0,y0);cx.quadraticCurveTo(x+nx*ww*1.9,y+ny*ww*1.9,x1,y1);cx.quadraticCurveTo(x-nx*ww*.4,y-ny*ww*.4,x0,y0);cx.fill()}};
const sukunaShrine=(f,s,m)=>{try{
 const D=s.T*m,g=G(),EXP=.85,N1=10,G1=.08,C0=EXP+N1*G1+.15,CG=.22,FIN=C0+3*CG+.12,TOT=FIN+.85,hs=vt('blade');
 const e0=nearOf(f),x0=cl(e0?e0.x:f.x+f.f*240,150,VW-150);
 lock(f,TOT);f.ic=Math.max(f.ic,TOT);freezeAll(f,FIN+.2,'#ff2a3a','#140004');
 after(f,.12,()=>A.pop(f.x,f.y-f.r*3.4,'DOMAIN EXPANSION','#ff4d6d',26));
 after(f,EXP-.1,()=>{A.pop(x0,GY-300,'MALEVOLENT SHRINE','#ffffff',34);shake(22)});
 /* the domain itself: vignette, blood lake, rising shrine, red aura on Sukuna, final collapse */
 add({dur:TOT,dr:(cx,e,u,k)=>{const ex=Math.min(1,u/EXP),ee=1-Math.pow(1-ex,3),out=Math.min(1,(TOT-u)/.55),a=ee*out,fl=u>FIN?Math.max(0,1-(u-FIN)/.5):0;
  const vg=cx.createRadialGradient(x0,GY-110,110,x0,GY-110,520);vg.addColorStop(0,'rgba(20,0,6,.12)');vg.addColorStop(1,'rgba(8,0,3,.94)');cx.globalAlpha=a*.92;cx.fillStyle=vg;cx.fillRect(0,0,VW,420);
  cx.globalAlpha=a*.5;const lk=cx.createLinearGradient(0,GY-14,0,420);lk.addColorStop(0,'#8a0f22');lk.addColorStop(1,'#2a0008');cx.fillStyle=lk;cx.fillRect(0,GY-14,VW,90);
  cx.strokeStyle='#ff6a80';cx.lineWidth=2;for(let j=0;j<4;j++){cx.globalAlpha=a*(.45-j*.08);cx.beginPath();for(let i=0;i<=40;i++){const xx=VW*i/40,yy=GY+4+j*17+Math.sin(u*2.4+i*.55+j)*(3+j);i?cx.lineTo(xx,yy):cx.moveTo(xx,yy)}cx.stroke()}
  shrineP(cx,x0,GY-6+(1-ee)*260,.9,a*.55,u>FIN);
  add_(cx,1);gl(cx,f.x,f.y-f.r,60+ee*70,'#ff2a3a',.45*ee*out);
  for(let i=0;i<18;i++){const q=(u*.7+R(i,1))%1,xx=x0+(R(i,2)-.5)*560,yy=GY-q*300;cx.globalAlpha=a*(1-q)*.8;cx.fillStyle='#ff6a80';cx.fillRect(xx-1.5,yy-1.5,3,3)}
  if(fl>0)gl(cx,x0,GY-110,380*fl+60,'#ffd6dc',fl*.7);
 }});
 /* DISMANTLE: thin instant cuts */
 for(let i=0;i<N1;i++)after(f,EXP+i*G1,()=>{const t=nearOf(f),tx=t?t.x:x0,py=(t?t.y-t.r:GY-40)+(R(i,7)-.5)*70,px=tx+(R(i,6)-.5)*70,ang=(R(i,3)-.5)*2.6;
  add({dur:.3,dr:(cx,e,u,k)=>{const q=1-k,gr=Math.min(1,u/.05);add_(cx,1);
   for(const [o,c,w] of [[0,'#ff2a3a',9],[7,'#ff8a9a',3]]){cx.globalAlpha=q;cx.strokeStyle=c;cx.lineWidth=w*q+1;const L=(120+R(i,5)*90)*gr,cs=Math.cos(ang),sn=Math.sin(ang);cx.beginPath();cx.moveTo(px-cs*L-sn*o,py-sn*L+cs*o);cx.lineTo(px+cs*L-sn*o,py+sn*L+cs*o);cx.stroke()}
   slashLine(cx,px,py,(120+R(i,5)*90)*gr,ang,3,'#ffffff',q);gl(cx,px,py,34*q,'#ff2a3a',q);ellRing(cx,px,GY-2,u*240,u*20+2,3,'#ff6a80',q);
   cx.fillStyle='#ff4d6d';for(let j=0;j<5;j++){const an=ang+Math.PI/2+(R(j,i)-.5)*1.6,sp=60+R(j,2)*120;cx.globalAlpha=q;cx.fillRect(px+Math.cos(an)*sp*u-2,py+Math.sin(an)*sp*u+260*u*u-2,4,4)}}});
  hitAt(f,s,tx,py,95,130,D*.045,40,.05,{hs});shake(3)});
 /* CLEAVE: three heavy tapered slashes */
 for(let i=0;i<3;i++)after(f,C0+i*CG,()=>{const t=nearOf(f),tx=t?t.x:x0,py=t?t.y-t.r:GY-40,ang=[-.75,.7,-.15][i];
  add({dur:.42,dr:(cx,e,u,k)=>{const q=1-k,gr=Math.min(1,u/.07);add_(cx,1);taper(cx,tx,py,190*gr,ang,22*q+3,'#ff2a3a','#ffffff',q);gl(cx,tx,py,80*q,'#ff2a3a',q*.8);ringP(cx,tx,py,u*220,5*q+1,'#ff8a9a',q);
   cx.fillStyle='#ff4d6d';for(let j=0;j<16;j++){const an=ang+(j%2?1:-1)*(Math.PI/2)+(R(j,i)-.5)*1.4,sp=90+R(j,3)*260;cx.globalAlpha=q;cx.fillRect(tx+Math.cos(an)*sp*u-3,py+Math.sin(an)*sp*u+420*u*u-3,6,6)}}});
  hitAt(f,s,tx,py,115,140,D*.1,260,.4,{hs,big:1});shake(12);A.SFX&&A.SFX.big&&A.SFX.big()});
 /* finale: giant X, the shrine shatters */
 after(f,FIN,()=>{const t=nearOf(f),tx=t?t.x:x0,py=t?t.y-t.r:GY-40;g.fl=.5;shake(40);A.SFX&&A.SFX.big&&A.SFX.big();A.pop(tx,py-100,'DISMANTLE & CLEAVE','#ff4d6d',28);
  add({dur:.7,dr:(cx,e,u,k)=>{const q=1-k,gr=Math.min(1,u/.08);add_(cx,1);for(const ang of[-.62,.62]){taper(cx,tx,py,340*gr,ang,34*q+4,'#ff2a3a','#ffffff',q)}gl(cx,tx,py,200*q+40,'#ff2a3a',q);ringP(cx,tx,py,u*620,10*q+1,'#ffd6dc',q);ringP(cx,tx,py,u*420,5*q+1,'#fff',q);
   cx.fillStyle='#ff4d6d';for(let j=0;j<26;j++){const an=-Math.PI*R(j,2),sp=140+R(j,3)*420;cx.globalAlpha=q;cx.fillRect(tx+Math.cos(an)*sp*u-3,py+Math.sin(an)*sp*u+560*u*u-3,6,6)}}});
  hitAt(f,s,tx,py,150,160,D*.25,1100,1,{hs,big:1});burst(tx,py,'#ff2a3a',300,.6,{star:1});ground(tx,'#ff2a3a',300,.7)});
}catch(err){oops('ult','SUKUNA',err)}};

const ULTS={
 SAITAMA:(f,s,m)=>{if(f.tf>0&&S.H.saiEarth)return S.H.saiEarth(f,s,m);return sPunch(f,s,m)},
 /* ---- Fairy Tail / Dragon Slayers ---- */
 IGNIS:chain([U.aura({style:'flame',c1:'#ff5a1f',c2:'#ffd84a',dur:.5,rage:1.2,t:5}),0,0],[U.lunge({trail:'flame',c1:'#ff5a1f',c2:'#fff3a0',dur:.35,rad:230,ch:.15,vt:'fire',fin:(f,x,d)=>fxAt(x,.7,(cx,u,k)=>{cx.globalAlpha=1-k;dragonHead(cx,x,GY-90-k*70,40+k*90,d,u,'#ff5a1f','#ffd84a')})}),1,.55]),
 GLACIO:U.pillars({style:'ice',dir:'both',n:9,step:78,h:175,c1:'#bfefff',c2:'#ffffff',hs:{fx:{frz:.9,fc:'#bfefff'},_vt:'ice'},sheet:soilSheet('#cfeeff'),glow:1,pre:(cx,f,u,k,d)=>{snow(cx,f.x,f.y-f.r*2,40+k*30,'#fff',u*3,3)}}),
 VALKYRIE:U.rain({shape:'sword',dir:'arc',n:18,gap:.05,c1:'#d8e0ff',c2:'#ff5a7a',r:12,sp:1100,area:300,vt:'blade',pre:swordsPre('#d8e0ff','#ff5a7a'),ch:.55}),
 AQUA:U.rain({shape:'crescent',dir:'fan',n:12,gap:.06,c1:'#4ab0ff',c2:'#ffffff',r:14,sp:900,area:240,vt:'water',br:80,ch:.5,pre:(cx,f,u,k,d)=>{for(let i=0;i<3;i++)spiral(cx,f.x+d*30,f.y-f.r,60+i*14,u+i*.2,2,'#7ad0ff',4,1)}}),
 TESLA:U.sky({style:'cloud',n:5,gap:.22,area:300,c1:'#ffe066',c2:'#fff',w:90,tel:.5,vt:'elec',lw:.3,pre:(cx,f,u,k,d)=>{gl(cx,f.x,f.y-f.r,70*k,'#ffe066',.8)}}),
 GALE:chain([U.aura({style:'sparks',c1:'#e06ad9',c2:'#ffe0fb',dur:.6,heal:.15,rage:1.15,t:5}),0,0],[U.wave({style:'wind',c1:'#ffe0fb',w:80,h:230,sp:820,n:2,gap:.22,ch:.2,vt:'wind'}),1,.55]),
 TEMPEST:chain([U.aura({style:'lightning',c1:'#fff060',c2:'#9ae8ff',dur:.5,rage:1.15,t:5}),0,0],[U.sky({style:'bolt',n:10,gap:.1,area:340,c1:'#fff060',c2:'#9ae8ff',w:56,tel:.3,vt:'elec',pre:()=>{}}),1,.5]),
 DRAKON:chain([U.aura({style:'flame',c1:'#ff5a1a',c2:'#ffd84a',dur:.5,rage:1.15,t:5}),0,0],[U.lunge({trail:'tiger',c1:'#ff5a1a',c2:'#ffd84a',dur:.3,rad:200,ch:.1,vt:'fire'}),.4,.5],[U.beam({style:'dragon',c1:'#ff5a1a',c2:'#ffd84a',w:84,ch:.3,dur:.7,vt:'fire',len:800}),.6,1.15]),
 /* ---- Jujutsu Kaisen ---- */
 NULL:gojoPurple,
 MIMIC:chain([U.aura({style:'wheel',c1:'#e8d080',c2:'#fff',dur:1.0,rage:1.4,haste:1.1,arm:.3,t:7}),0,0],[U.lunge({trail:'ghost',c1:'#e8d080',c2:'#fff',dur:.28,rad:200,ch:.1,over:60,vt:'blade',fin:(f,x,d)=>FINS.cross(x,GY-90,d,'#e8d080','#fff')}),1,1.0]),
 SUKUNA:sukunaShrine,
 ITADORI:chain([U.aura({style:'lightning',c1:'#ff3040',c2:'#0a0a0a',dur:.5,rage:1.3,t:5}),0,0],[U.barrage({style:'bolt',n:9,gap:.09,c1:'#ff3040',c2:'#000',tele:1,side:1,rng:100,lw:.3,fin:'burst',vt:'fist',bg:(cx,u,k,f,a)=>{cx.globalAlpha=.35*a;cx.fillStyle='#000';cx.fillRect(0,0,VW,GY+80)}}),1,.5]),
 TOJI:U.lunge({trail:'ghost',c1:'#9aa0b8',c2:'#ff3040',dur:.22,over:40,rad:150,dw:.6,ch:.35,vt:'blade',pre:(cx,f,u,k,d)=>{cx.strokeStyle='#222';cx.lineWidth=5;cx.beginPath();cx.moveTo(f.x-d*20,f.y-f.r*1.2);cx.lineTo(f.x+d*(20+k*70),f.y-f.r*.9);cx.stroke();gl(cx,f.x+d*(20+k*70),f.y-f.r*.9,26,'#ff3040',.9)},fin:(f,x,d)=>FINS.cross(x,GY-90,d,'#ff3040','#fff')}),
 YUTA:U.field({dome:'still',cut:'burst',n:8,dur:1.7,c1:'#ff9ad0',c2:'#fff',rad:260,freeze:1,tint:'#2a0a24',hr:120,vt:'psy',pre:(cx,f,u,k,d)=>text(cx,'DON’T MOVE',f.x,f.y-f.r*2.3,26,'#ff9ad0',k)}),
 MEGUMI:U.summon({type:'elephant',n:1,size:78,sp:520,c1:'#6ab0ff',c2:'#fff',hr:1.1,kb:700,kbL:1100,vt:'water',lastBig:1,pre:(cx,f,u,k,d)=>{for(let i=0;i<2;i++)ringP(cx,f.x+d*50,f.y-f.r,(1-k)*80+20+i*20,3,'#6ab0ff',k)}}),
 /* ---- Bleach ---- */
 HOLLOW:U.beam({style:'cero',c1:'#ff2040',c2:'#12040a',w:78,len:900,ch:.8,dur:.9,vt:'dark',pre:maskPre('#ff2040'),sh:12}),
 ZORO:chain([U.aura({style:'shadow',c1:'#40c060',c2:'#10301a',dur:.55,rage:1.2,t:5}),0,0],[U.barrage({style:'nine',n:4,gap:.13,c1:'#40e070',c2:'#ffffff',tele:1,side:1,rng:110,lw:.45,fin:'cross',vt:'blade',t0:.1}),1,.55]),
 BLOOM:U.rain({shape:'petal',dir:'arc',n:28,gap:.035,c1:'#ff8ab8',c2:'#ffffff',r:11,sp:760,area:340,vt:'blade',br:60,ch:.55,pre:(cx,f,u,k,d)=>{for(let i=0;i<12;i++){const g=u*6+i*TAU/12;RAINS.petal(cx,f.x+Math.cos(g)*70*k,f.y-f.r*1.5+Math.sin(g)*50*k,g,9,u,'#ff8ab8','#fff')}}}),
 AIZEN:U.field({dome:'coffin',cut:'box',n:6,dur:1.6,c1:'#a050ff',c2:'#fff',rad:260,freeze:1,tint:'#0a0414',hr:130,vt:'psy',spread:40}),
 ULQUIORRA:U.rain({shape:'spear',dir:'fan',n:1,lw:1,c1:'#40ff90',c2:'#0a3a20',r:28,sp:1500,br:240,kbL:1000,vt:'elec',ch:.8,area:0,pre:(cx,f,u,k,d)=>{cx.strokeStyle='#40ff90';cx.lineWidth=4;cx.beginPath();cx.moveTo(f.x+d*20,f.y-f.r*1.1);cx.lineTo(f.x+d*(20+k*110),f.y-f.r*1.1);cx.stroke();gl(cx,f.x+d*(20+k*110),f.y-f.r*1.1,26,'#40ff90',.9)}}),
 SABER:U.beam({style:'light',c1:'#ffe08a',w:112,len:920,ch:.9,dur:.9,vt:'gold',sh:14,pre:(cx,x,y,u,k,c1,c2,d,f)=>{cx.globalAlpha=k;swordP(cx,f.x+d*f.r*.6,f.y-f.r*2-k*40,110,10,-Math.PI/2+d*.15,'#fffbe0','#ffe08a');gl(cx,f.x,f.y-f.r*2,70+k*60,'#ffe08a',.7)}}),
 GILGAMESH:chain([U.rain({shape:'sword',dir:'arc',n:5,gap:.05,c1:'#ffd84a',c2:'#fff',r:12,sp:1300,area:80,vt:'gold',ch:.4,lw:.1}),.15,0],[U.beam({style:'enuma',c1:'#ff3040',c2:'#ffd84a',w:92,len:920,ch:.7,dur:.9,vt:'gold',sh:14}),.85,.5]),
 /* ---- Dragon Ball ---- */
 VEGETA:U.beam({style:'final',c1:'#ffe14a',c2:'#ff9a2a',w:88,len:900,ch:.75,dur:.85,vt:'ki',sh:14}),
 GOHAN:U.beam({style:'father',c1:'#8fd8ff',c2:'#fff',w:78,len:920,ch:.9,dur:.9,vt:'ki',sh:12}),
 'GOKU BLACK':U.beam({style:'rose',c1:'#2a1040',c2:'#ff4aa0',w:82,len:920,ch:.6,dur:.9,vt:'dark',sh:12}),
 FRIEZA:U.orb({mode:'drop',style:'death',c1:'#ff3a6a',c2:'#ffb0c0',r:92,rad:390,ch:1.25,sp:440,vt:'ki',linger:.4,lingerW:.2}),
 PICCOLO:U.orb({mode:'throw',style:'grenade',c1:'#ffc030',c2:'#fff3a0',r:58,rad:340,ch:1.0,sp:520,vt:'ki',lift:20}),
 TRUNKS:U.field({dome:'heat',cut:'burst',n:10,dur:1.5,c1:'#b080ff',c2:'#fff',rad:280,hr:130,vt:'ki',freeze:0}),
 BEERUS:U.orb({mode:'throw',style:'chaos',c1:'#c050ff',c2:'#ffffff',r:62,rad:350,ch:.9,sp:480,vt:'psy',pull:1,linger:.5,lingerW:.2}),
 JIREN:chain([U.aura({style:'sparks',c1:'#ff3a3a',c2:'#fff',dur:.6,rage:1.25,t:5}),0,0],[U.barrage({style:'fist',n:7,gap:.085,c1:'#ff5a5a',c2:'#ffcfa0',lw:.2,rng:100,fin:'fist',vt:'fist',word:'POW!',t0:.1}),.6,.55],[U.beam({style:'ki',c1:'#ff4a4a',c2:'#fff',w:64,ch:.15,dur:.5,len:800,vt:'ki'}),.4,1.5]),
 BROLY:chain([U.aura({style:'sparks',c1:'#5aff6a',c2:'#d8ffd8',dur:.6,rage:1.3,t:5}),0,0],[U.rain({shape:'orbs',dir:'fan',n:30,gap:.03,c1:'#5aff6a',c2:'#d8ffd8',r:13,sp:1050,area:380,br:70,vt:'ki',ch:.2,lw:.2}),1,.55]),
 ZENO:U.field({dome:'erase',cut:'erase',n:8,dur:1.6,c1:'#e8e0ff',c2:'#b090ff',rad:300,freeze:1,tint:'#ffffff',hr:140,vt:'psy',spread:80}),
 WHIS:U.field({dome:'still',cut:'burst',n:5,dur:1.6,c1:'#e0e8ff',c2:'#c8d0ff',rad:300,freeze:1,tint:'#14183a',hr:150,vt:'psy',spread:40}),
 SPIRIT:U.rain({shape:'orbs',dir:'fan',n:14,gap:.035,c1:'#6ab0ff',c2:'#ffffff',r:15,sp:1150,area:200,br:60,vt:'ki',ch:.45}),
 /* ---- Naruto / Boruto ---- */
 RASEN:U.orb({mode:'throw',style:'shuriken',c1:'#7ad0ff',c2:'#fff',r:48,rad:270,ch:.8,sp:600,vt:'wind',linger:.9,lingerW:.35}),
 ZEPHYR:U.barrage({style:'slash',n:12,gap:.06,c1:'#ffe040',c2:'#ffffff',tele:1,side:1,rng:100,lw:.22,spread:80,fin:'cross',vt:'blade',t0:.15,each:(i,x,y,d)=>{add({dur:.9,dr:(cx,e,u,k)=>{add_(cx,0);cx.globalAlpha=1-k;RAINS.kunai(cx,x+(i%2?-1:1)*30,y-10,.4+i,8,u,'#ffe040','#222');add_(cx,1);gl(cx,x,y,30*(1-k),'#ffe040',.8)}})}}),
 CROW:U.field({dome:'tsuku',cut:'cross',n:9,dur:1.8,c1:'#7a0a1a',c2:'#ff3040',rad:280,freeze:1,tint:'#3a0010',hr:130,vt:'dark',spread:30}),
 KAKASHI:U.orb({mode:'foe',style:'void',c1:'#c0a0ff',c2:'#fff',r:70,rad:260,ch:.5,vt:'psy',pull:1,linger:.8,lingerW:.35}),
 NEJI:U.barrage({style:'palm',n:16,gap:.05,c1:'#9ad0ff',c2:'#fff',rng:80,lw:.18,fin:'burst',vt:'fist',pre:trigram('#9ad0ff'),t0:.5,tele:0}),
 MADARA:U.sky({style:'meteor',n:1,lw:1,c1:'#ff6a1a',c2:'#5a3a2a',w:170,tel:.9,vt:'fire',kbL:1100,lw2:120,pre:(cx,f,u,k,d)=>{cx.globalAlpha=k;cx.strokeStyle='#ff3a2a';cx.lineWidth=4;ellRing(cx,f.x,f.y-f.r*1.2,f.r*1.1,f.r*.8,4,'#ff3a2a',k);gl(cx,f.x,f.y-f.r,100*k,'#ff3a2a',.5)}}),
 SASUKE:U.sky({style:'kirin',n:1,lw:1,c1:'#9ad0ff',c2:'#fff',w:120,tel:.7,vt:'elec',kbL:1000,pre:(cx,f,u,k,d)=>{for(let i=0;i<5;i++)bolt(cx,f.x+d*20,f.y-f.r*2.5,f.x+d*(30+i*10),f.y-f.r*2.5-60,u,'#9ad0ff',3,i,10);gl(cx,f.x,f.y-f.r*2,60+k*60,'#9ad0ff',.5)}}),
 KITSUNE:U.pillars({style:'tree',dir:'foe',n:9,step:58,h:230,grow:1,c1:'#6a4a2a',c2:'#3aa03a',hs:{fx:{frz:.7,fc:'#6aff6a'},_vt:'wind'},kb:200,kbL:900,w:55,life:.9}),
 /* ---- One Piece / My Hero / Others ---- */
 LUFFY:U.bigFist({style:'rubber',c1:'#fff',c2:'#ffcfa0',r:84,sp:1300,life:.5,ch:.7,vt:'fist',kbL:1200}),
 COMET:chain([U.aura({style:'sparks',c1:'#3fe05a',c2:'#e6ffe0',dur:.7,rage:1.3,t:5}),0,0],[U.bigFist({style:'aura',c1:'#3fe05a',c2:'#e6ffe0',r:92,sp:950,life:.6,ch:.35,vt:'fist',kbL:1200}),1,.7]),
 ACE:U.orb({mode:'throw',style:'fire',c1:'#ff7a1a',c2:'#ffd84a',r:72,rad:310,ch:.9,sp:520,lift:50,vt:'fire',linger:.5,lingerW:.25}),
 MAGMA:U.rain({shape:'lava',dir:'top',n:13,gap:.07,c1:'#ff5a1a',c2:'#d04010',r:24,sp:1000,area:300,br:95,vt:'fire',ch:.5,kb:240,pre:(cx,f,u,k,d)=>{cx.globalAlpha=k;fistP(cx,f.x+d*20,f.y-f.r*2.2-k*30,60,d,'#d04010','#300800');gl(cx,f.x+d*20,f.y-f.r*2.2,70,'#ff5a1a',.6*k)}}),
 WHITEBEARD:U.wave({style:'crack',both:1,c1:'#ffffff',c2:'#aaccff',w:120,h:170,sp:920,n:1,ch:.55,sh:26,vt:'quake',kb:700,pre:(cx,f,u,k,d)=>{for(let i=0;i<3;i++)ringP(cx,f.x+d*50,f.y-f.r,(1-k)*100+i*20,4,'#fff',k);cx.strokeStyle='#fff';cx.lineWidth=3;cx.globalAlpha=k;cx.beginPath();cx.moveTo(f.x+d*30,f.y-f.r*2);cx.lineTo(f.x+d*60,f.y-f.r*.5);cx.stroke()}}),
 KAIDO:U.beam({style:'dragon',c1:'#8ab0ff',c2:'#ffffff',w:100,len:900,ch:.8,dur:1.0,vt:'elec',sh:14}),
 ATLAS:chain([U.aura({style:'lightning',c1:'#7aff7a',c2:'#ff3a3a',dur:.5,rage:1.25,t:5}),0,0],[U.lunge({trail:'smash',c1:'#7aff7a',c2:'#fff',dur:.3,rad:250,ch:.2,vt:'fist',dw:.25,fin:(f,x,d)=>FINS.fist(x,GY-90,d,'#7aff7a','#ffcfa0')}),1,.5]),
 BAKUGO:U.lunge({trail:'spin',c1:'#ff9a2a',c2:'#fff3a0',dur:.45,rad:300,ch:.3,vt:'fire',dw:.25,fin:(f,x,d)=>{FINS.burst(x,GY-90,d,'#ff9a2a','#fff3a0');fxAt(x,.6,(cx,u,k)=>text(cx,'BOOM!',x,GY-170-u*40,36,'#ffd84a',1-k))}}),
 ALLMIGHT:chain([U.barrage({style:'fist',n:14,gap:.04,c1:'#ffd84a',c2:'#ffe0b0',rng:100,fin:'none',vt:'fist',word:'SMASH!',lw:.1,t0:.1}),.45,0],[U.bigFist({style:'star',c1:'#e02a2a',c2:'#fff',r:96,sp:1200,life:.5,ch:.3,vt:'fist',kbL:1300}),.55,.95]),
 MIKASA:U.barrage({style:'slash',n:11,gap:.06,c1:'#d0d8e8',c2:'#8aa0c0',tele:1,side:1,rng:100,lw:.22,spread:90,fin:'cross',vt:'blade',t0:.15,each:(i,x,y,d)=>{add({dur:.35,dr:(cx,e,u,k)=>{cx.globalAlpha=1-k;L2(cx,x+(i%2?-60:60),-20,x,y,2,'#ccd')}})}}),
 LEVI:U.barrage({style:'spin',n:10,gap:.06,c1:'#e8eef8',c2:'#8aa0c0',tele:1,side:1,rng:100,lw:.25,spread:40,fin:'cross',vt:'blade',t0:.15,sy:20}),
 /* ---- Demon Slayer / blades ---- */
 TANJIRO:U.barrage({style:'halo',n:12,gap:.06,c1:'#ff6a1a',c2:'#ffd84a',tele:1,side:1,rng:100,lw:.22,spread:60,fin:'burst',vt:'fire',t0:.2}),
 ZENITH:U.lunge({trail:'zig',c1:'#ffe94a',c2:'#fff',dur:.22,over:100,rad:180,dw:.7,ch:.5,vt:'elec',pre:(cx,f,u,k,d)=>{cx.globalAlpha=k;bolt(cx,f.x,f.y-f.r,f.x+d*60,f.y-f.r*.4,u,'#ffe94a',3,1,8);gl(cx,f.x,f.y,50*k,'#ffe94a',.7)},fin:(f,x,d)=>{FINS.cross(x,GY-90,d,'#ffe94a','#fff');fxAt(x,.5,(cx,u,k)=>{cx.globalAlpha=1-k;bolt(cx,x,0,x,GY,u,'#ffe94a',8,3,30)})}}),
 RENGOKU:chain([U.lunge({trail:'tiger',c1:'#ff7a1a',c2:'#ffd84a',dur:.4,rad:230,ch:.3,vt:'fire',dw:.4}),.5,0],[U.wave({style:'fire',c1:'#ff7a1a',c2:'#ffd84a',w:90,h:260,sp:760,n:1,ch:.1,vt:'fire',sh:16}),.5,.9]),
 GIYU:U.counter({stance:'water',c1:'#3a9aff',c2:'#fff',dur:1.1,mult:2.8,vt:'water',ret:U.barrage({style:'x',n:3,gap:.1,c1:'#3a9aff',c2:'#fff',tele:1,side:1,lw:.5,fin:'cross',vt:'water',t0:.1})}),
 AKAZA:U.barrage({style:'snow',n:20,gap:.04,c1:'#ff5aa0',c2:'#9ad0ff',rng:100,lw:.15,fin:'burst',vt:'fist',pre:trigram('#ff5aa0'),t0:.5}),
 RONIN:U.barrage({style:'nine',n:3,gap:.14,c1:'#cfe0ff',c2:'#ffffff',tele:1,side:1,rng:110,lw:.5,fin:'cross',vt:'blade',t0:.35,bg:(cx,u,k,f,a)=>{cx.globalAlpha=.25*a;cx.fillStyle='#000';cx.fillRect(0,0,VW,GY+80)}}),
 SPECTRA:U.barrage({style:'slash',n:9,gap:.07,c1:'#ffffff',c2:'#8ab0ff',tele:1,side:1,rng:100,lw:.22,spread:70,fin:'cross',vt:'blade',t0:.15}),
 SOLARA:U.lunge({trail:'comet',c1:'#ffd84a',c2:'#fff4c0',dur:.3,over:120,rad:200,dw:.7,ch:.4,vt:'gold',fin:(f,x,d)=>FINS.cross(x,GY-90,d,'#ffd84a','#fff')}),
 /* ---- Others ---- */
 CHAOS:U.pillars({style:'sand',dir:'foe',n:10,step:42,h:200,grow:1,c1:'#e0c070',c2:'#a08040',hs:{fx:{frz:.6,fc:'#e0c070'},_vt:'quake'},kb:150,kbL:900,w:50,life:.9,sheet:soilSheet('#c8a860')}),
 REAPER:chain([U.aura({style:'flame',c1:'#7a2aff',c2:'#ff3d3d',dur:.5,rage:1.25,t:5}),0,0],[U.pillars({style:'hell',dir:'both',n:8,step:80,h:200,c1:'#9a1030',c2:'#ff6a3d',vt:'fire',glow:1,pre:()=>{}}),1,.5]),
 NYX:chain([U.aura({style:'berserk',c1:'#cc1020',dur:.8,rage:1.35,arm:.3,t:7}),0,0],[U.barrage({style:'slash',n:6,gap:.12,c1:'#ff2030',c2:'#2a2a3a',tele:1,rng:120,lw:.35,fin:'cross',vt:'blade',t0:.1}),1,.8]),
 GRAVI:U.orb({mode:'drop',style:'planet',c1:'#b0a090',c2:'#5a4a3a',r:76,rad:290,ch:1.0,sp:500,vt:'quake',pull:1,linger:.9,lingerW:.3}),
 TOXIN:U.rain({shape:'puppet',dir:'fan',n:12,gap:.07,c1:'#8a2a2a',c2:'#bbbbbb',r:15,sp:880,area:220,br:70,vt:'blade',ch:.45}),
 PHANTOM:chain([U.aura({style:'lightning',c1:'#ffe94a',c2:'#fff',dur:.5,rage:1.2,t:5}),0,0],[U.barrage({style:'palm',n:14,gap:.05,c1:'#ffe94a',c2:'#fff',tele:1,side:1,rng:90,lw:.2,fin:'burst',vt:'elec',t0:.1}),1,.5]),
 BOMBER:U.orb({mode:'drop',style:'clay',c1:'#ffd84a',c2:'#fff',r:52,rad:310,ch:.8,sp:560,vt:'fire',boom:(f,x,y)=>fxAt(x,.8,(cx,u,k)=>text(cx,'KATSU!',x,y-110-u*30,36,'#ffd84a',1-k))}),
 PRISM:U.counter({stance:'mirror',c1:'#bfe0ff',c2:'#fff',dur:1.1,mult:3,vt:'gold',ret:U.beam({style:'light',c1:'#bfe0ff',ch:.15,dur:.5,w:56,len:700,vt:'gold'})}),
 TITAN:U.pillars({style:'foot',dir:'both',n:7,step:92,h:150,c1:'#c8a078',c2:'#3a2a1a',gap:.11,kb:450,kbL:950,w:70,life:.8,vt:'quake'}),
 SPIRAL:U.lunge({trail:'drill',c1:'#50ff60',c2:'#fff',dur:.45,rad:260,ch:.4,vt:'blade',dw:.45,over:80}),
 DUELIST:U.barrage({style:'star',n:16,gap:.045,c1:'#6ab0ff',c2:'#101020',tele:1,side:1,rng:100,lw:.18,fin:'cross',vt:'blade',t0:.2,spread:60}),
 COSMO:U.orb({mode:'throw',style:'galaxy',c1:'#ffe08a',c2:'#a0c0ff',r:58,rad:310,ch:.95,sp:520,vt:'gold',pre:(cx,f,u,k,d)=>{for(let i=0;i<5;i++)star(cx,f.x+d*(30+i*12),f.y-f.r*(1+i*.15),3,8,5,u*4+i),cx.fill()}}),
 SERAPH:U.sky({style:'judge',n:7,gap:.14,area:300,c1:'#ffe08a',c2:'#fff',w:54,tel:.35,vt:'gold',lw:.25}),
 FANG:U.lunge({trail:'spin',c1:'#d0d8e8',c2:'#7ad0ff',dur:.5,rad:210,ch:.3,vt:'wind',dw:.5,over:100}),
 GOLEM:chain([U.aura({style:'sparks',c1:'#b09060',c2:'#fff',dur:.5,rage:1.25,arm:.3,t:6}),0,0],[U.pillars({style:'hammer',dir:'both',n:7,step:86,h:140,c1:'#8a7a6a',c2:'#2a2a2a',vt:'quake',gap:.09,kb:420}),1,.5]),
 MEGUMIN:U.orb({mode:'drop',style:'fire',c1:'#ff5a1a',c2:'#ffd84a',r:84,rad:380,ch:1.15,sp:620,vt:'fire',pre:circlePre('#ff5a1a','#ffd84a')}),
 ESCANOR:chain([U.aura({style:'flame',c1:'#ffb040',c2:'#fff3a0',dur:.55,rage:1.3,t:6}),0,0],[U.beam({style:'solar',c1:'#ffb040',c2:'#ff5a1a',w:104,len:920,ch:.6,dur:.9,vt:'fire',sh:16}),1,.55]),
 EDWARD:U.pillars({style:'alchemy',dir:'foe',n:9,step:56,h:195,c1:'#8a8a96',c2:'#8ad0ff',grow:1,w:52,vt:'quake',sheet:(cx,f,u,k,d)=>{const x=nearX(f);cx.globalAlpha=.8*(1-k*.5);ellRing(cx,x,GY-3,240,18,3,'#8ad0ff',1);ellRing(cx,x,GY-3,160,12,3,'#fff',1);for(let i=0;i<10;i++){const g=u*2+i*TAU/10;cx.fillStyle='#8ad0ff';cx.fillRect(x+Math.cos(g)*200,GY-3+Math.sin(g)*15,8,3)}}}),
 JOTARO:U.barrage({style:'fist',n:18,gap:.06,c1:'#9a6aff',c2:'#c0a0ff',rng:100,lw:.15,fin:'fist',vt:'fist',word:'ORA!',freeze:{dur:1.6,tint:'#101830'},t0:.45,pre:(cx,f,u,k,d)=>text(cx,'THE WORLD!',f.x,f.y-f.r*2.3,28,'#9a6aff',k)}),
 DIO:chain([U.rain({shape:'kunai',dir:'fan',n:13,gap:.06,c1:'#d8d8e8',c2:'#ffd84a',r:12,sp:1200,area:160,br:55,vt:'blade',ch:.4,freeze:{dur:1.4,tint:'#0a2a1a'},pre:(cx,f,u,k,d)=>text(cx,'ZA WARUDO!',f.x,f.y-f.r*2.3,28,'#ffd84a',k)}),.45,0],[U.orb({mode:'drop',style:'roller',c1:'#ffd84a',c2:'#fff',r:60,rad:300,ch:.5,sp:700,vt:'quake',boom:(f,x,y)=>fxAt(x,.7,(cx,u,k)=>text(cx,'MUDA!',x,y-120-u*30,34,'#ffd84a',1-k))}),.55,1.2]),
 KENSHIRO:U.barrage({style:'fist',n:22,gap:.04,c1:'#ffe0a0',c2:'#ffcfa0',rng:100,lw:.12,fin:'burst',vt:'fist',word:'ATATA!',t0:.3,fin2:(f,x,y,d)=>fxAt(x,.9,(cx,u,k)=>{cx.globalAlpha=1-k;for(let i=0;i<7;i++){const g=-1+i*.33;cx.fillStyle='#fff';cx.beginPath();cx.arc(x+Math.cos(g*2)*70,y-90+Math.sin(g*3)*40,4,0,TAU);cx.fill()}text(cx,'HOKUTO!',x,y-130-u*30,32,'#ffe0a0',1-k)})}),
 AKUMA:U.barrage({style:'fist',n:7,gap:.1,c1:'#ff2030',c2:'#ffcfa0',rng:90,lw:.2,fin:'none',vt:'fist',word:'',freeze:{dur:1.5,tint:'#000000'},t0:.4,hd:.18,bg:(cx,u,k,f,a)=>{cx.globalAlpha=.62*a;cx.fillStyle='#000';cx.fillRect(0,0,VW,GY+80);cx.globalAlpha=.5*a;cx.fillStyle='#ff2030';for(let i=0;i<8;i++)cx.fillRect(0,(i*83+u*900)%(GY+80),VW,2)},fin2:(f,x,y,d)=>{fxAt(x,1.0,(cx,u,k)=>{cx.globalAlpha=Math.min(1,u*8)*(1-k*.6);cx.globalCompositeOperation='source-over';text(cx,'天',x,y-60,120,'#ff2030',cx.globalAlpha);gl(cx,x,y,160*(1-k),'#ff2030',.5)});burst(x,y,'#ff2030',320,.7,{star:1});shake(24)}}),
 ASTA:chain([U.barrage({style:'slash',n:5,gap:.11,c1:'#3a3a4a',c2:'#ffffff',tele:1,rng:120,lw:.3,fin:'cross',vt:'dark',t0:.2}),.6,0],[U.wave({style:'shock',c1:'#201030',w:100,h:200,sp:800,n:1,ch:.1,vt:'dark',sh:14}),.4,.85]),
 LEE:chain([U.aura({style:'gate',c1:'#5aff8a',c2:'#ff3040',dur:.6,rage:1.4,haste:1.2,t:6}),0,0],[U.barrage({style:'kick',n:12,gap:.055,c1:'#ffd84a',c2:'#5aff8a',tele:1,side:1,rng:100,lw:.2,fin:'fist',vt:'fist',t0:.1}),1,.6]),
 SANJI:U.barrage({style:'flame',n:14,gap:.055,c1:'#ff7a1a',c2:'#ffd84a',tele:0,rng:100,lw:.2,fin:'burst',vt:'fire',t0:.2}),
 TOSHIRO:U.pillars({style:'ice',dir:'foe',n:11,step:48,h:250,grow:1,c1:'#9ae8ff',c2:'#fff',hs:{fx:{frz:1,fc:'#9ae8ff'},_vt:'ice'},glow:1,w:50,life:1}),
 SHOTO:chain([U.wave({style:'ice',c1:'#bfefff',w:90,h:220,sp:820,n:1,ch:.25,vt:'ice'}),.5,0],[U.wave({style:'fire',c1:'#ff6a1a',c2:'#ffd84a',w:90,h:230,sp:820,n:1,ch:.1,vt:'fire',sh:16}),.5,.55]),
 MOB:U.orb({mode:'self',style:'pink',c1:'#ff5aa0',c2:'#fff',r:76,rad:390,ch:1.1,vt:'psy'}),
 ALUCARD:U.summon({type:'wolf',n:7,gap:.1,size:52,sp:760,c1:'#1a0a14',c2:'#ff2040',kb:300,kbL:900,vt:'dark',lastBig:1,pre:(cx,f,u,k,d)=>{for(let i=0;i<6;i++){cx.fillStyle='#ff2040';const a=i*TAU/6+u;cx.beginPath();cx.ellipse(f.x+Math.cos(a)*50*k,f.y-f.r+Math.sin(a)*40*k,7,3,0,0,TAU);cx.fill()}}}),
 ANOS:U.field({dome:'origin',cut:'burst',n:8,dur:1.7,c1:'#b080ff',c2:'#fff',rad:300,hr:140,vt:'dark',spread:90}),
 RIMURU:U.sky({style:'lens',n:7,gap:.1,area:320,c1:'#ffe8a0',c2:'#fff',w:44,tel:.3,vt:'gold',lw:.2}),
 GENOS:U.barrage({style:'gear',n:20,gap:.035,c1:'#ffd84a',c2:'#fff',rng:100,lw:.12,fin:'burst',vt:'fire',t0:.2}),
 ESDEATH:U.field({dome:'zero',cut:'ice',n:8,dur:1.8,c1:'#9ae8ff',c2:'#fff',rad:320,freeze:1,tint:'#102a3a',hr:140,vt:'ice',spread:200}),
 YAMI:U.field({dome:'dim',cut:'rift',n:12,dur:1.7,c1:'#b040ff',c2:'#ff40a0',rad:300,freeze:1,tint:'#0a0414',hr:130,vt:'dark',spread:140}),
 CHRONOS:U.field({dome:'cage',cut:'gold',n:12,dur:1.8,c1:'#ffd84a',c2:'#ffe89a',rad:260,freeze:1,tint:'#2a2410',hr:120,vt:'gold',spread:90}),
 ASTRAEA:U.barrage({style:'bolt',n:16,gap:.04,c1:'#fff6c0',c2:'#ffd84a',tele:1,side:1,rng:100,lw:.18,fin:'burst',vt:'gold',t0:.2}),
 ECLIPSE:chain([U.aura({style:'prominence',c1:'#40c0ff',c2:'#d0f0ff',dur:.55,rage:1.3,arm:.3,t:7}),0,0],[U.wave({style:'fire',both:1,c1:'#40c0ff',c2:'#e8ffff',w:100,h:250,sp:800,n:1,ch:.15,vt:'fire',sh:20}),1,.6]),
 MAELSTROM:chain([U.field({dome:'prison',cut:'burst',n:5,dur:1.0,c1:'#3a9aff',c2:'#fff',rad:260,freeze:1,tint:'#06204a',hr:120,vt:'water',spread:30}),.55,0],[U.summon({type:'shark',n:3,gap:.14,size:56,sp:720,c1:'#3a7ad0',c2:'#fff',vt:'water',air:0}),.45,1.1]),
 YHWACH:chain([U.field({dome:'almighty',cut:'slash',n:4,dur:1.2,c1:'#ffffff',c2:'#c0a0ff',rad:300,freeze:1,tint:'#1a1030',hr:140,vt:'psy',spread:80}),.4,0],[U.rain({shape:'arrow',dir:'top',n:12,gap:.05,c1:'#e8e0ff',c2:'#fff',r:13,sp:1100,area:260,br:70,vt:'psy',ch:.1}),.6,1.15]),
 JINWOO:chain([U.aura({style:'shadow',c1:'#a070ff',c2:'#e0c8ff',dur:.7,rage:1.4,haste:1.15,arm:.3,t:8}),0,0],[U.summon({type:'shadow',n:7,gap:.1,size:56,sp:720,c1:'#8a5aff',c2:'#e0c8ff',vt:'dark',kb:320,kbL:900,lastBig:1}),1,.6]),
 AINZ:U.orb({mode:'drop',style:'void',c1:'#c0a0ff',c2:'#fff',r:92,rad:410,ch:1.25,sp:460,vt:'dark',pull:1,linger:.6,lingerW:.2,pre:circlePre('#c0a0ff','#fff')}),
 GIORNO:U.field({dome:'gold',cut:'gold',n:10,dur:1.7,c1:'#ffd84a',c2:'#fff',rad:280,freeze:1,tint:'#2a2000',hr:130,vt:'gold',spread:90}),
 ACCELERATOR:chain([U.aura({style:'wings',c1:'#ff3a5a',c2:'#fff',dur:.6,rage:1.3,haste:1.15,t:6}),0,0],[U.wave({style:'wind',c1:'#ff9ab0',w:100,h:230,sp:860,n:2,gap:.28,ch:.1,vt:'wind'}),.5,.55],[U.rain({shape:'meteor',dir:'top',n:8,gap:.07,c1:'#ff3a5a',c2:'#444',r:16,sp:1000,area:280,br:80,vt:'wind',ch:.05}),.5,1.05]),
 BLITZ:U.barrage({style:'claw',n:14,gap:.05,c1:'#ffe94a',c2:'#fff',tele:1,side:1,rng:100,lw:.18,fin:'cross',vt:'elec',t0:.15,spread:60})
};


/* per-fighter damage trim on top of the old ultimate's damage budget (1 = same total damage as before) */
const ULTRIM=Object.assign({},{"IGNIS":1.27,"GLACIO":2.35,"VALKYRIE":1.16,"AQUA":1.28,"GALE":1.88,"TEMPEST":1.35,"DRAKON":3.13,"NULL":0.91,"MIMIC":1.24,"TOJI":1.49,"HOLLOW":1.11,"BLOOM":1.22,"SABER":1.11,"GILGAMESH":1.09,"VEGETA":1.13,"GOHAN":1.11,"GOKU BLACK":1.11,"FRIEZA":0.81,"BEERUS":0.81,"BROLY":1.56,"SPIRIT":1.14,"RASEN":0.82,"KITSUNE":1.25,"ACE":0.81,"MAGMA":3.75,"WHITEBEARD":3.75,"KAIDO":1.1,"ATLAS":1.2,"BAKUGO":1.2,"ZENITH":1.62,"RENGOKU":2.67,"GIYU":1.67,"SOLARA":1.88,"CHAOS":1.25,"REAPER":2,"GRAVI":0.81,"TOXIN":1.17,"PRISM":1.67,"TITAN":2,"SPIRAL":1.43,"SERAPH":1.33,"FANG":1.43,"GOLEM":2,"ESCANOR":1.11,"EDWARD":1.25,"DIO":1.1,"ASTA":1.23,"TOSHIRO":1.25,"SHOTO":1.88,"MOB":1.33,"RIMURU":1.36,"ECLIPSE":3.75,"YHWACH":1.88,"AINZ":0.8,"ACCELERATOR":2.01});/* sim-calibrated: foe standing 300px away, each ultimate lands ~its damage budget (clamped 110-300) */
/* v16.7 ULTIMATE CAST POSE per fighter (was pose:'up' = both hands raised for EVERYONE). fwd = thrust toward foe, flur = fists, dash = rush, ctr = counter stance, up = arm raised to the sky (only Madara/Sasuke, as in the anime),
   anything not listed = 'none': no generic hands at all, the fighter's own signature animation plays alone. Edit UPOSE to change. */
const UPOSE={'ACCELERATOR':'fwd','ACE':'fwd','AKAZA':'flur','AKUMA':'flur','ALLMIGHT':'flur','ASTA':'flur','ATLAS':'dash','BAKUGO':'dash','BEERUS':'fwd','BLITZ':'flur','COMET':'fwd','COSMO':'fwd','DRAKON':'dash','ECLIPSE':'fwd','EDWARD':'fwd','ESCANOR':'fwd','FANG':'dash','GALE':'fwd','GENOS':'flur','GIYU':'ctr','GOHAN':'fwd','GOKU BLACK':'fwd','HOLLOW':'fwd','IGNIS':'dash','ITADORI':'flur','JIREN':'flur','JOTARO':'flur','KAIDO':'fwd','KAKASHI':'fwd','KENSHIRO':'flur','LUFFY':'fwd','MADARA':'up','MIMIC':'dash','NEJI':'flur','PHANTOM':'flur','PICCOLO':'fwd','PRISM':'ctr','RASEN':'fwd','RENGOKU':'dash','SABER':'fwd','SASUKE':'up','SHOTO':'fwd','SOLARA':'dash','SPIRAL':'dash','TOJI':'dash','VEGETA':'fwd','WHITEBEARD':'fwd','ZENITH':'dash'};
Object.assign(UPOSE,{'GIYU':'slash','RONIN':'slash','ZORO':'slash','DUELIST':'slash','SABER':'slash','SPECTRA':'slash','MADARA':'up','AIZEN':'slash','HOLLOW':'slash','ICHIGO':'slash','REAPER':'slash','LEVI':'slash','MIKASA':'slash','TRUNKS':'slash','SANJI':'dash','GOKU':'charge','VEGETA':'charge','GOHAN':'charge','PICCOLO':'charge','FRIEZA':'charge','BROLY':'charge','ZENO':'charge','BEERUS':'charge','JIREN':'charge','GENOS':'charge','AKUMA':'charge','SUKUNA':'slash','GILGAMESH':'up','ESDEATH':'slash','TOSHIRO':'slash','TOJI':'slash'});
const ubase={};
function installU(){const out=[];for(const id in ULTS){const K=A.KIT[id],h=ULTS[id];if(!K||!h)continue;if(!ubase[id])ubase[id]=K.u;const o=ubase[id];if(!U['_h_'+id])U['_h_'+id]=h;
  const nm=o.nm||(o.seq&&(o.seq.find(q=>q.nm)||{}).nm)||id,T=Math.min(300,Math.max(budget(o),110))*(ULTRIM[id]||1);
  S.H['u_'+id]=(f,s,m)=>{try{h(f,s,m)}catch(err){oops('ult',id,err)}};
  K.u=Object.assign({},o,{k:'sig',sg:'u_'+id,T,nm,c:o.c||(o.seq&&o.seq[0]&&o.seq[0].c)||'#fff',rg:o.rg,pose:UPOSE[id]||'none',d:Math.max(8,Math.round(T/6))});delete K.u.seq;out.push(id)}return out}

/* LUFFY special: Gomu Gomu no Pistol - a shoulder-anchored rubber arm shoots out and snaps back */
S.H.pistol=(f,s,m)=>{try{const D=s.T*m,d=f.f;lock(f,.85);f._ls=1-(f._ls|0);const side=f._ls?-d:d,WU=.12,EX=.1,HOLD=.12,RT=.22,TOT=WU+EX+HOLD+RT,ez_=q=>q<=0?0:q>=1?1:q*q*(3-2*q);
 /* wind-up (the arm is pulled BACK, the body twists) -> snap forward -> hold -> rubber recoil.  Alternates left / right fist on every cast. */
 add({dur:TOT,dr:(cx,e,u,k)=>{const ext=u<WU?-.4*ez_(u/WU):u<WU+EX?-.4+1.4*ez_((u-WU)/EX):u<WU+EX+HOLD?1:1-ez_((u-WU-EX-HOLD)/RT),L=330,y0=f.y-f.r*.62,tx=f.x+d*(f.r*.78+L*ext);add_(cx,0);
  cx.globalAlpha=1;rubberArm(cx,f,tx,y0,30,'#f0c8a0','#15101a',side);
  if(ext>.8){add_(cx,1);ringP(cx,tx+d*20,y0,14+(1-ext)*40+u*30,3,'#ffffff',.9);gl(cx,tx+d*20,y0,50,'#ffffff',.5)}
  if(u>WU&&u<WU+EX){add_(cx,1);for(let q=0;q<4;q++){cx.globalAlpha=.5*(1-q/4);L2(cx,tx-d*(30+q*50),y0+(q-1.5)*6,tx-d*(80+q*50),y0+(q-1.5)*6,3,'#ffffff')}cx.globalAlpha=1}}});
 after(f,WU+EX*.8,()=>{shake(8);hitAt(f,s,f.x+d*(f.r+190),f.y-f.r*.5,170,45,D,650,.6,{hs:{_vt:'fist'},big:1})})}catch(err){oops('cast','pistol',err)}};
const udone=installU();
S.ULTS=ULTS;S.ULTRIM=ULTRIM;S.installU=installU;S.U=U;S.udone=udone;
})();
