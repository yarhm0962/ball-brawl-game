/* ===== v3.2.0 GAROU - bespoke moves (staging, effects, mechanics) =====
   SPECIAL  Water Stream Rock Smashing Fist  (Bang's counter style, which Garou perfected)
            stance with flowing water ribbons -> he steps in and sweeps the rival's momentum away with three circular palms
            -> the rock-smashing fist lands: rocks fly, the ground cracks.  Cosmic Garou: same style, but the water is starlight and the rocks float.
   ULTIMATE Roaring Aura Sky Ripping Fist  (Whirlwind Iron Cutting + Water Stream fused together)
            a water-and-wind tornado carries him through the rival, an uppercut lofts them, a falling strike rips the sky open.
   COSMIC   All Life Eradication Fist  (Cosmic Fear Mode only: the ultimate becomes this instead)
            the sky fills with a star chart, ghost arms unfurl, hyperspace portals open round the rival and fists punch out of them,
            a storm of consecutive normal punches, then a black-hole fist that detonates in a supernova.
   PASSIVE  Cosmic radiation: while Cosmic Garou is out, anyone close to him slowly burns with it (the hits of his transformed archetype also steal life).
   Damage budgets are the kit's own (K.s.T / K.u.T): every move splits its budget over its hits, nothing is added. */
(()=>{
const S=window.BBSIG,A=window.BBAPI;if(!S||!S.X||!A||!A.KIT||!A.KIT.GAROU)return;
const {add,hitAt,after,lock,shake,gl,add_,ringP,ellRing,R,cl,VW,GY,TAU,sg,fade,mover,crescent,spiral,fistP}=S.X;
const ER=window.BBSIGERR=window.BBSIGERR||[];
const oops=(id,e)=>{if(ER.length<40)ER.push('garou:'+id+':'+(e&&e.message||e))};
const reg=(id,fn)=>{S.H[id]=(f,s,m)=>{try{fn(f,s,m)}catch(e){oops(id,e)}}};
const ez=x=>x<0?0:x>1?1:x*x*(3-2*x);
const pop=(x,y,t,c,sz)=>A.pop(x,y,t||'',c,sz||16);
const alive=f=>A.OK(f)&&f.st<=0&&f.frz<=0;
const foeOf=f=>A.near(f);
const isG=f=>{try{return !!f&&f.di!=null&&A.RS[f.di].name==='GAROU'}catch(e){return false}};
const isCos=f=>f.tf>0;
const L2=(cx,x0,y0,x1,y1,w,c,a=1)=>{cx.globalAlpha=a;cx.strokeStyle=c;cx.lineWidth=w;cx.beginPath();cx.moveTo(x0,y0);cx.lineTo(x1,y1);cx.stroke();cx.globalAlpha=1};
const PAL=cos=>cos?{a:'#8a50ff',b:'#caa8ff',c:'#fff0d8',dk:'#12082a'}:{a:'#3a9aff',b:'#9ad8ff',c:'#ffffff',dk:'#0a2a5a'};

/* ---------- drawing bits ---------- */
/* flowing water ribbon between two points (three layers + droplets) */
const ribbon=(cx,x0,y0,x1,y1,t,amp,w,P,a)=>{const n=22,dx=x1-x0,dy=y1-y0,Ln=Math.hypot(dx,dy)||1,nx=-dy/Ln,ny=dx/Ln,pts=[];
 for(let i=0;i<=n;i++){const u=i/n,o=Math.sin(u*Math.PI*2.2+t*9)*amp*Math.sin(u*Math.PI);pts.push([x0+dx*u+nx*o,y0+dy*u+ny*o])}
 cx.save();cx.lineCap='round';cx.lineJoin='round';
 for(const[ww,c,al]of[[w*2.6,P.a,.35],[w*1.5,P.b,.8],[w*.6,P.c,1]]){cx.globalAlpha=a*al;cx.strokeStyle=c;cx.lineWidth=ww;cx.beginPath();pts.forEach((p,i)=>i?cx.lineTo(p[0],p[1]):cx.moveTo(p[0],p[1]));cx.stroke()}
 cx.fillStyle=P.c;for(let i=0;i<5;i++){const q=pts[Math.floor(R(i,3)*n)],ph=(t*2+R(i,4))%1,sd=i%2?1:-1;cx.globalAlpha=a*(1-ph);cx.beginPath();cx.arc(q[0]+nx*ph*14*sd,q[1]+ny*ph*14*sd-ph*10,2.2*(1-ph)+.6,0,TAU);cx.fill()}
 cx.restore()};
const rock=(cx,x,y,sz,rot,a,tint,edge)=>{cx.save();cx.translate(x,y);cx.rotate(rot);cx.globalAlpha=a;cx.fillStyle=tint;cx.strokeStyle=edge||'#15101a';cx.lineWidth=2;cx.beginPath();cx.moveTo(-sz,sz*.2);cx.lineTo(-sz*.5,-sz*.8);cx.lineTo(sz*.4,-sz);cx.lineTo(sz,-sz*.1);cx.lineTo(sz*.5,sz*.8);cx.lineTo(-sz*.4,sz*.7);cx.closePath();cx.fill();cx.stroke();cx.fillStyle='rgba(255,255,255,.24)';cx.beginPath();cx.moveTo(-sz*.5,-sz*.8);cx.lineTo(sz*.4,-sz);cx.lineTo(sz*.1,-sz*.2);cx.closePath();cx.fill();cx.restore();cx.globalAlpha=1};
/* glowing cracks racing out along the ground */
const cracks=(cx,X,u,p,P,span,n=9)=>{cx.lineCap='round';cx.lineJoin='round';for(let i=0;i<n;i++){const sd=i%2?-1:1,Lg=(50+R(i,1)*span)*Math.min(1,u*5);let x=X,y=GY+2;const pts=[[x,y]];for(let j=1;j<=6;j++){x+=sd*Lg/6;y=GY+2+(R(i,j+9)-.5)*10;pts.push([x,y])}
  for(const[w,c,al]of[[5,'#0c0814',.9],[2,P.b,.95]]){cx.globalAlpha=p*al;cx.strokeStyle=c;cx.lineWidth=w;cx.beginPath();pts.forEach((q,k)=>k?cx.lineTo(q[0],q[1]):cx.moveTo(q[0],q[1]));cx.stroke()}}cx.globalAlpha=1};
/* hyperspace portal: dark ellipse, galaxy swirl, bright rim */
const portal=(cx,x,y,r,t,a,ang)=>{cx.save();cx.translate(x,y);cx.rotate(ang||0);cx.scale(1,.62);cx.globalAlpha=a;
 const g=cx.createRadialGradient(0,0,0,0,0,r);g.addColorStop(0,'#000');g.addColorStop(.7,'#1a0a3a');g.addColorStop(1,'#6a30d0');cx.fillStyle=g;cx.beginPath();cx.arc(0,0,r,0,TAU);cx.fill();
 cx.strokeStyle='#e8d0ff';cx.lineWidth=1.6;for(let k=0;k<3;k++){cx.beginPath();for(let i=0;i<=16;i++){const q=i/16,an=t*8+k*TAU/3+q*4.6,rr=r*.9*q;i?cx.lineTo(Math.cos(an)*rr,Math.sin(an)*rr):cx.moveTo(0,0)}cx.stroke()}
 cx.strokeStyle='#fff0d8';cx.lineWidth=3;cx.beginPath();cx.arc(0,0,r,0,TAU);cx.stroke();cx.strokeStyle='#b070ff';cx.lineWidth=7;cx.globalAlpha=a*.35;cx.stroke();cx.restore();cx.globalAlpha=1};
const veil=(cx,c,a)=>{cx.globalAlpha=a;cx.fillStyle=c;cx.fillRect(-60,-60,VW+120,GY+160);cx.globalAlpha=1};
const stars=(cx,u,a,n=60)=>{cx.fillStyle='#fff';for(let i=0;i<n;i++){const tw=.5+.5*Math.sin(u*9+i*1.9);cx.globalAlpha=a*tw*(.4+R(i,3)*.6);cx.fillRect(R(i,1)*VW,R(i,2)*GY,1.6+R(i,4)*1.8,1.6+R(i,4)*1.8)}cx.globalAlpha=1};

/* ======================================== SPECIAL: WATER STREAM ROCK SMASHING FIST ======================================== */
reg('cm_garou_stream',(f,s,m)=>{const D=s.T*m,d=f.f,cos=isCos(f),P=PAL(cos),hs={fx:cos?{sl:1.2}:{},_vt:cos?'void':'water'};if(cos)hs.ls=.1;
 lock(f,1.75);f.ic=Math.max(f.ic||0,.72);f.sa=Math.max(f.sa||0,1.75);
 const tg0=foeOf(f);if(!tg0)return;
 pop(f.x,f.y-f.r-54,cos?'ALL THINGS FLOW…':'FLOW LIKE WATER…',P.b,15);
 /* 1. stance: one palm forward, one raised, ribbons of water flowing between them, ripples on the ground */
 add({dur:.72,dr:(cx,e,u,k)=>{const X=f.x,Y=f.y-f.r,q=ez(Math.min(1,u/.4))*(1-ez(Math.max(0,(u-.62)/.1)));if(q<=0)return;add_(cx,0);
   for(let i=0;i<3;i++){const p=(u*1.5+i/3)%1;ellRing(cx,X,GY,28+p*150,5+p*13,3*(1-p)+.8,i%2?P.b:P.a,(1-p)*.85*q)}
   const hx1=X+d*f.r*1.5,hy1=Y+f.r*.15,hx2=X-d*f.r*.25,hy2=Y-f.r*1.8;
   ribbon(cx,hx2,hy2,hx1,hy1,u,26*q,5.5,P,q);ribbon(cx,X-d*24,Y+f.r*.9,hx1+d*26,hy1-12,u+1.7,17*q,4,P,q*.85);
   add_(cx,1);gl(cx,hx1,hy1,34*q,P.a,.55);gl(cx,hx2,hy2,26*q,P.b,.45);add_(cx,0)}});
 /* 2. he flows in on a ribbon of water and sweeps the rival's momentum away: three circular palms inside a whirlpool */
 after(f,.7,()=>{const e=foeOf(f);if(!e||!alive(f))return;const x0=f.x,nx=cl(e.x-sg(e.x-f.x||d)*(e.r+44),30,VW-30),yy=f.y-f.r;
  add({dur:.3,dr:(cx,q,u,k)=>{const p=1-k;add_(cx,0);ribbon(cx,x0,yy,nx,yy,u*3,14*p,7*p+1,P,p)}});
  f.x=nx;f.f=sg(e.x-f.x)||f.f;A.pt(nx,f.y-20,P.b,10,220,.4);shake(8);
  add({dur:.6,dr:(cx,q,u,k)=>{const v=foeOf(f);if(!v)return;const vx=v.x,vy=v.y-v.r,p=fade(k,.15,.3);add_(cx,0);cx.globalAlpha=p*.9;
    spiral(cx,vx,vy,72*p+20,u,2.2,P.a,7*p+1,1);spiral(cx,vx,vy,54*p+12,u+.4,2.2,P.b,4*p+1,1);spiral(cx,vx,vy,36*p+8,u+.8,2,P.c,2*p+1,1);cx.globalAlpha=1}});
  for(let i=0;i<3;i++)after(f,i*.12,()=>{const v=foeOf(f);if(!v)return;const vx=v.x,vy=v.y-v.r;hitAt(f,s,vx,vy,120,120,D*.08,150,.25,{hs});
   add({dur:.34,dr:(cx,q,u,k)=>{const p=1-k,a0=i*2.1-1,a1=a0+ez(Math.min(1,k*1.7))*2.5;add_(cx,0);cx.lineCap='round';
     cx.strokeStyle=P.a;cx.lineWidth=15*p+2;cx.globalAlpha=.6*p;cx.beginPath();cx.arc(vx,vy,52+u*50,a0,a1);cx.stroke();
     cx.strokeStyle=P.c;cx.lineWidth=4*p+1;cx.globalAlpha=p;cx.stroke();cx.globalAlpha=1}})})});
 /* 3. the rock-smashing fist: one clean straight strike, the ground splits, rocks burst up */
 after(f,1.18,()=>{const v=foeOf(f);if(!v||!alive(f))return;f.x=cl(v.x-sg(v.x-f.x||d)*(v.r+34),30,VW-30);f.f=sg(v.x-f.x)||f.f;
  const X=v.x,Y=v.y-v.r;shake(30);A.G.fl=Math.max(A.G.fl,.55);
  hitAt(f,s,X,Y,130,130,D*.76,880,1,{hs,big:1});pop(X,Y-92,cos?'ALL LIFE… SMASH!':'ROCK SMASHING FIST!!','#ffffff',24);
  add({dur:1.1,dr:(cx,q,u,k)=>{const p=1-k;add_(cx,1);gl(cx,X,Y,210*p+30,P.b,Math.max(0,1-u*2.2));gl(cx,X,Y,120*p+20,'#fff',Math.max(0,1-u*3.5));add_(cx,0);
    ringP(cx,X,Y,u*310,9*p+1,P.b,p);ringP(cx,X,Y,u*190,5*p+1,'#ffffff',p);ellRing(cx,X,GY,u*440,15+u*24,7*p+1,P.a,p*.85);
    cracks(cx,X,u,p,P,300);
    for(let i=0;i<14;i++){const vx=(R(i,1)-.5)*640,vy=-(260+R(i,2)*420),g=cos?520:1150,tx=X+vx*u,ty=Math.min(GY-5,GY-8+vy*u+g*.5*u*u),sz=6+R(i,3)*9;
      if(cos){add_(cx,1);gl(cx,tx,ty,sz*2.2,P.a,.4*p);add_(cx,0)}rock(cx,tx,ty,sz,u*(R(i,5)-.5)*14,Math.min(1,p*1.6),cos?'#2a1a4a':'#706a78',cos?'#d8b8ff':null)}
    /* water crown / starlight droplets thrown up from the impact */
    cx.fillStyle=P.c;for(let i=0;i<22;i++){const an=-Math.PI+R(i,6)*Math.PI,rr=u*(110+R(i,7)*170),dx=X+Math.cos(an)*rr,dy=GY-12+Math.sin(an)*rr*.9+u*u*160;cx.globalAlpha=p*.85;cx.beginPath();cx.arc(dx,dy,3.4*p+.8,0,TAU);cx.fill()}cx.globalAlpha=1;
    if(cos){const r0=60*Math.max(0,1-u*3);if(r0>0){cx.fillStyle='#050210';cx.globalAlpha=.9;cx.beginPath();cx.arc(X,Y,r0,0,TAU);cx.fill();ringP(cx,X,Y,r0+3,3,'#fff0d8',1)}}}})})});

/* ======================================== ULTIMATE (base): ROARING AURA SKY RIPPING FIST ======================================== */
const tornado=(cx,X,base,h,r0,t,P,a)=>{cx.save();cx.lineCap='round';const n=14;
 for(let j=0;j<n;j++){const q=j/(n-1),y=base-q*h,rx=r0*(.35+q*1.1),ph=t*9+j*.7;
  for(const[w,c,al,off]of[[6,P.a,.5,0],[3.4,P.b,.85,1.9],[1.6,P.c,1,3.7]]){cx.globalAlpha=a*al*(1-q*.45);cx.strokeStyle=c;cx.lineWidth=w;cx.beginPath();cx.ellipse(X+Math.sin(t*5+j)*3,y,rx,rx*.2,0,ph+off,ph+off+2.3);cx.stroke()}}
 cx.fillStyle=P.c;for(let i=0;i<16;i++){const ph=(t*1.6+R(i,1))%1,an=t*8+i*1.7,rr=r0*(.4+ph*1.1);cx.globalAlpha=a*(1-ph);cx.beginPath();cx.arc(X+Math.cos(an)*rr,base-ph*h,2.4*(1-ph)+.8,0,TAU);cx.fill()}
 cx.restore();cx.globalAlpha=1};
const skyRip=(cx,X,u,P,a)=>{/* a jagged line from the top of the screen to the ground that splits open */
 const w=Math.min(1,u*3)*(1-ez(Math.max(0,(u-.65)/.35)))*62,n=16,pts=[];for(let i=0;i<=n;i++){const q=i/n;pts.push([X+(R(i,1)-.5)*26*Math.sin(q*Math.PI)+(q-.5)*20,-30+q*(GY+40)])}
 cx.save();cx.lineJoin='round';cx.globalAlpha=a;
 const side=(sd)=>{cx.beginPath();pts.forEach((p,i)=>{const ww=w*Math.sin((i/n)*Math.PI)*sd;i?cx.lineTo(p[0]+ww,p[1]):cx.moveTo(p[0]+ww,p[1])})};
 cx.beginPath();pts.forEach((p,i)=>{const ww=w*Math.sin((i/n)*Math.PI);i?cx.lineTo(p[0]-ww,p[1]):cx.moveTo(p[0]-ww,p[1])});for(let i=n;i>=0;i--){const ww=w*Math.sin((i/n)*Math.PI);cx.lineTo(pts[i][0]+ww,pts[i][1])}cx.closePath();cx.fillStyle=P.dk;cx.fill();
 cx.globalCompositeOperation='lighter';for(const[lw,c]of[[14,P.a],[6,P.b],[2.4,'#fff']]){cx.strokeStyle=c;cx.lineWidth=lw;side(1);cx.stroke();side(-1);cx.stroke()}
 /* wind rushing into the wound */
 for(let i=0;i<14;i++){const y=(R(i,5)*GY),ph=(u*2.2+R(i,6))%1,sd=i%2?1:-1,x0=X+sd*(240-ph*210);L2(cx,x0,y,x0+sd*-50,y,2,P.c,(1-ph)*.8)}
 cx.restore()};
reg('cm_garou_roaring',(f,s,m)=>{const D=s.T*m,d=f.f,P=PAL(0),hs={fx:{},_vt:'water'};
 lock(f,3.35);f.ic=Math.max(f.ic||0,3.35);f.sa=Math.max(f.sa||0,3.35);const tg0=foeOf(f);if(!tg0)return;
 pop(f.x,f.y-f.r-56,'WHIRLING WIND… FLOWING WATER…',P.b,14);
 /* 1. he spins on the spot, the whirlwind builds */
 add({dur:.85,dr:(cx,e,u,k)=>{const q=ez(Math.min(1,u/.6))*(1-ez(Math.max(0,(u-.78)/.07)));if(q<=0)return;add_(cx,0);
   for(let i=0;i<3;i++){const p=(u*1.8+i/3)%1;ellRing(cx,f.x,GY,24+p*120,4+p*10,3*(1-p)+.8,i%2?P.b:P.a,(1-p)*.8*q)}
   tornado(cx,f.x,GY,70+q*130,26+q*34,u,P,q);shake(3+q*5)}});
 /* 2. the tornado carries him through the rival: many small cuts */
 after(f,.85,()=>{if(!alive(f))return;const e0=foeOf(f);if(!e0)return;const n=9,per=D*.32/n;
  mover(f,s,{x:f.x,y:f.y-f.r,vx:0,dur:.95,r:78,flat:2.2,d:per,kb:130,st:.2,tk:.1,multi:1,pb:0,hsx:hs,
   fn:(e,dt)=>{const v=foeOf(f);if(v)e.vx=cl((v.x-e.x)*5,-640,640);f.x=cl(e.x,30,VW-30);f.f=sg(e.vx)||f.f;shake(6)},
   dr:(cx,e,u,k)=>{const p=fade(k,.08,.2);add_(cx,0);tornado(cx,e.x,GY,210,60,u,P,p);add_(cx,1);gl(cx,e.x,GY-100,120,P.b,.25*p);add_(cx,0)}})});
 /* 3. under the rival: a rising palm lofts them into the air */
 after(f,1.85,()=>{const v=foeOf(f);if(!v||!alive(f))return;f.x=cl(v.x-sg(v.x-f.x||d)*(v.r+30),30,VW-30);f.f=sg(v.x-f.x)||f.f;const X=v.x,Y=v.y-v.r;
  hitAt(f,s,X,Y,130,130,D*.25,160,1,{hs,big:1});v.vy=-700;v.y-=3;shake(20);pop(X,Y-80,'RISING PALM!','#ffffff',20);
  add({dur:.6,dr:(cx,e,u,k)=>{const p=1-k;add_(cx,0);ellRing(cx,X,GY,u*260,12+u*14,6*p+1,P.b,p);for(let i=0;i<10;i++){const xx=X+(i-4.5)*16;L2(cx,xx,GY,xx+(R(i,1)-.5)*14,GY-60-u*220*(.5+R(i,2)),3*p+1,P.c,p*.9)}add_(cx,1);gl(cx,X,Y,140*p+20,P.b,p*.6);add_(cx,0)}});
  f.vy=-820;f.y-=3});
 /* 4. from above: the air itself is torn open over the rival */
 after(f,2.5,()=>{const v=foeOf(f);if(!v||!alive(f))return;const X=v.x,Y=v.y-v.r;f.x=cl(X-sg(X-f.x||d)*40,30,VW-30);f.f=sg(X-f.x)||f.f;
  pop(X,Y-100,'SKY RIPPING FIST!!','#ffffff',24);
  add({dur:1.2,px:X,dr:(cx,e,u,k)=>{if(u<.16){const w=foeOf(f);if(w)e.px=w.x}const XX=e.px,a=Math.min(1,u*8)*(1-ez(Math.max(0,(u-.85)/.35))),p=1-k;
    /* column of light the tear pours down */
    add_(cx,1);const cg=cx.createLinearGradient(XX-60,0,XX+60,0);cg.addColorStop(0,'rgba(154,216,255,0)');cg.addColorStop(.5,'rgba(255,255,255,'+(.55*a*Math.min(1,u*5))+')');cg.addColorStop(1,'rgba(154,216,255,0)');cx.fillStyle=cg;cx.fillRect(XX-60,0,120,GY+8);add_(cx,0);
    skyRip(cx,XX,u,P,a);add_(cx,1);gl(cx,XX,GY-30,260*p+20,P.b,Math.max(0,.95-u*1.5));gl(cx,XX,GY-40,140*p+20,'#fff',Math.max(0,.9-u*2.4));add_(cx,0);
    if(u>.14){const t2=u-.14,q2=Math.max(0,1-t2/.9);ringP(cx,XX,GY-40,t2*380,11*q2+1,P.b,q2);ringP(cx,XX,GY-40,t2*230,6*q2+1,'#fff',q2);ellRing(cx,XX,GY,t2*540,16+t2*28,8*q2+1,P.a,q2*.85);cracks(cx,XX,t2,q2,P,340,11)}}});
  after(f,.14,()=>{const w=foeOf(f);if(!w)return;shake(40);A.G.fl=Math.max(A.G.fl,.9);w.vy=900;hitAt(f,s,w.x,w.y-w.r,170,190,D*.43,1000,1,{hs,big:1})})});
});

/* ======================================== ULTIMATE (cosmic): ALL LIFE ERADICATION FIST ======================================== */
const ghostArms=(cx,X,Y,u,t,P,a)=>{cx.save();cx.lineCap='round';
 for(let i=0;i<6;i++){const an=-Math.PI/2+(i-2.5)*.62+Math.sin(t*2+i)*.05,Lg=(70+R(i,2)*40)*ez(u),mx=X+Math.cos(an)*Lg*.55+Math.sin(t*3+i)*10,my=Y+Math.sin(an)*Lg*.55,ex=X+Math.cos(an)*Lg,ey=Y+Math.sin(an)*Lg;
  for(const[w,c,al]of[[13,'#06020f',.95],[8,'#1b0f3a',1],[2,P.c,.9]]){cx.globalAlpha=a*al;cx.strokeStyle=c;cx.lineWidth=w;cx.beginPath();cx.moveTo(X,Y);cx.quadraticCurveTo(mx,my,ex,ey);cx.stroke()}
  cx.strokeStyle=P.c;cx.lineWidth=1.6;cx.globalAlpha=a;for(let k=-1;k<=1;k++){cx.beginPath();cx.moveTo(ex,ey);cx.lineTo(ex+Math.cos(an+k*.5)*16,ey+Math.sin(an+k*.5)*16);cx.stroke()}}
 cx.restore();cx.globalAlpha=1};
const CMAP=[[-1,-.9],[-.4,-1.2],[.2,-.7],[.9,-1.1],[1.25,-.3],[.6,.2],[-.1,0],[-.8,.25],[-1.3,.8],[-.5,.95],[.55,1.1],[1.2,.8]],CLN=[[0,1],[1,2],[2,3],[3,4],[4,5],[5,6],[6,2],[6,7],[7,0],[7,8],[8,9],[9,10],[10,11],[5,10]];
reg('cm_garou_eradicate',(f,s,m)=>{const D=s.T*m,d=f.f,P=PAL(1),hs={fx:{sl:1.5},_vt:'void',ls:.06};
 lock(f,4.0);f.ic=Math.max(f.ic||0,4.0);f.sa=Math.max(f.sa||0,4.0);const tg0=foeOf(f);if(!tg0)return;
 after(f,.03,()=>{if(f.cps){f.cps.k='flur';f.cps.t=f.cps.m=Math.max(f.cps.t,3.4)}});
 pop(f.x,f.y-f.r-58,'THE STARS ARE MINE…','#e8d0ff',15);
 /* A. cosmic fear: the sky fills with a star chart, ghost arms unfurl */
 add({dur:1.0,dr:(cx,e,u,k)=>{const a=fade(k,.12,.12),X=f.x,Y=f.y-f.r;veil(cx,'#06021a',.5*a);add_(cx,0);stars(cx,u,a);
   cx.save();cx.translate(X,Y-30);cx.rotate(u*.25);const sc=140*ez(Math.min(1,u*1.4));cx.strokeStyle=P.c;cx.lineWidth=2;cx.globalAlpha=a*.9;cx.beginPath();for(let i=0;i<CLN.length;i++){if(i/CLN.length>u*1.6)break;const l=CLN[i];cx.moveTo(CMAP[l[0]][0]*sc,CMAP[l[0]][1]*sc);cx.lineTo(CMAP[l[1]][0]*sc,CMAP[l[1]][1]*sc)}cx.stroke();
   cx.fillStyle='#fff';for(const p of CMAP){cx.beginPath();cx.arc(p[0]*sc,p[1]*sc,3.2,0,TAU);cx.fill()}cx.restore();
   ghostArms(cx,X,Y,Math.min(1,u*1.6),u,P,a);
   for(let i=0;i<3;i++){const p=(u*1.4+i/3)%1;ringP(cx,X,Y,30+p*190,3*(1-p)+.8,i%2?P.b:P.a,(1-p)*.8*a)}
   add_(cx,1);gl(cx,X,Y,120+40*Math.sin(u*20),P.a,.45*a);add_(cx,0);shake(3+u*8)}});
 /* B. hyperspace portals open all round the rival, a fist punches out of every one */
 const N=14;for(let i=0;i<N;i++)after(f,.95+i*.095,()=>{const v=foeOf(f);if(!v)return;const an=R(i,7)*TAU,rad=100+R(i,8)*70,px=cl(v.x+Math.cos(an)*rad,26,VW-26),py=cl(v.y-v.r+Math.sin(an)*rad*.7,50,GY-24),tx0=v.x,ty0=v.y-v.r;
  add({dur:.6,dr:(cx,e,u,k)=>{const o=ez(Math.min(1,u/.12))*(1-ez(Math.max(0,(u-.45)/.15))),w=foeOf(f),tx=w?w.x:tx0,ty=w?w.y-w.r:ty0,ang=Math.atan2(ty-py,tx-px);
    add_(cx,0);portal(cx,px,py,30*o,u,o,ang+Math.PI/2);
    const q=ez(Math.min(1,Math.max(0,(u-.1)/.16))),bk=ez(Math.min(1,Math.max(0,(u-.3)/.18))),pr=q*(1-bk),fx=px+(tx-px)*pr,fy=py+(ty-py)*pr;
    if(pr>.02){add_(cx,1);L2(cx,px,py,fx,fy,14*pr,P.a,.45);L2(cx,px,py,fx,fy,5*pr,'#fff',.9);add_(cx,0);fistP(cx,fx,fy,26,sg(tx-px)||1,'#e8d8ff','#15101a')}
    if(u>.26&&u<.4){const p=1-(u-.26)/.14;ringP(cx,tx,ty,10+(1-p)*80,5*p+1,P.c,p);add_(cx,1);gl(cx,tx,ty,70*p,P.b,p*.8);add_(cx,0)}}});
  after(f,.27,()=>{const w=foeOf(f);if(!w)return;shake(7);hitAt(f,s,w.x,w.y-w.r,110,110,D*.034,i%3===2?220:70,.25,{hs});A.pt(w.x,w.y-w.r,P.b,6,260,.35)})});
 /* C. consecutive normal punches: he blinks in and pours out a storm of straight fists */
 after(f,2.4,()=>{const v=foeOf(f);if(!v||!alive(f))return;const x0=f.x;f.x=cl(v.x-sg(v.x-f.x||d)*(v.r+42),30,VW-30);f.f=sg(v.x-f.x)||f.f;
  add({dur:.3,dr:(cx,e,u,k)=>{add_(cx,0);ribbon(cx,x0,f.y-f.r,f.x,f.y-f.r,u*4,10*(1-k),6*(1-k)+1,P,1-k)}});pop(f.x,f.y-f.r-60,'CONSECUTIVE NORMAL PUNCHES','#ffffff',16);
  add({dur:.62,dr:(cx,e,u,k)=>{const w=foeOf(f);if(!w)return;const X=f.x+f.f*f.r,Y=f.y-f.r,tx=w.x,ty=w.y-w.r;add_(cx,1);
    for(let i=0;i<12;i++){const ph=((u*16+i/12)%1),yy=Y+(R(i,1)-.5)*50,xs=X+f.f*ph*(tx-X)*f.f*.0+f.f*ph*Math.abs(tx-X);L2(cx,X+f.f*10,yy,xs,yy,3*(1-ph)+1,i%2?'#fff':P.b,1-ph*.5)}
    const px=Math.floor(u*16);for(let j=0;j<3;j++){const q=px-j;if(q<0)continue;gl(cx,tx+(R(q,3)-.5)*50,ty+(R(q,4)-.5)*60,26,'#fff',.6/(j+1))}add_(cx,0);shake(6)}});
  for(let i=0;i<12;i++)after(f,.08+i*.042,()=>{const w=foeOf(f);if(!w)return;hitAt(f,s,w.x,w.y-w.r,120,120,D*.0125,i===11?320:50,.2,{hs});A.pt(w.x,w.y-w.r,'#ffffff',3,200,.25)})});
 /* D. the last fist: a black hole closes in his hand, then he punches and it becomes a supernova */
 after(f,3.0,()=>{if(!alive(f))return;pop(f.x,f.y-f.r-66,'ALL LIFE ERADICATION FIST!!','#ffffff',20);
  add({dur:.55,dr:(cx,e,u,k)=>{const q=ez(u/.5),hx=f.x+f.f*f.r*1.45,hy=f.y-f.r*.9,R0=4+q*30;add_(cx,0);
    cx.strokeStyle=P.c;for(let i=0;i<18;i++){const ph=(u*2.4+R(i,1))%1,an=R(i,2)*TAU,rr=(1-ph)*150+R(i,3)*20;cx.globalAlpha=ph*.8*q;cx.lineWidth=1.6;cx.beginPath();cx.moveTo(hx+Math.cos(an)*rr,hy+Math.sin(an)*rr);cx.lineTo(hx+Math.cos(an)*(rr-22),hy+Math.sin(an)*(rr-22));cx.stroke()}cx.globalAlpha=1;
    add_(cx,1);gl(cx,hx,hy,R0*3,P.a,.6);add_(cx,0);cx.fillStyle='#000';cx.beginPath();cx.arc(hx,hy,R0,0,TAU);cx.fill();ringP(cx,hx,hy,R0+2,3,'#fff0d8',1);ringP(cx,hx,hy,R0*1.5,2,P.b,.7);shake(8)}});
  after(f,.55,()=>{const v=foeOf(f);if(!v)return;const X=v.x,Y=v.y-v.r;shake(52);A.G.fl=1;hitAt(f,s,X,Y,190,200,D*.374,1000,1,{hs,big:1});
   add({dur:1.6,dr:(cx,e,u,k)=>{const p=1-k;
     if(u<.22){const q=u/.22,r0=130*(1-q);cx.fillStyle='#000';cx.globalAlpha=.95;cx.beginPath();cx.arc(X,Y,r0,0,TAU);cx.fill();cx.globalAlpha=1;add_(cx,0);for(let i=0;i<16;i++){const an=i*TAU/16,rr=(1-q)*230;L2(cx,X+Math.cos(an)*rr,Y+Math.sin(an)*rr,X+Math.cos(an)*(rr*.4),Y+Math.sin(an)*(rr*.4),3,P.b,.7*q)}ringP(cx,X,Y,r0+2,4,'#fff0d8',1);return}
     const t=u-.22,pp=Math.max(0,1-t/1.3);add_(cx,1);gl(cx,X,Y,380*pp+40,'#ffffff',Math.min(1,pp*1.4));gl(cx,X,Y,300*pp+30,P.a,pp*.8);
     for(let i=0;i<20;i++){const an=i*TAU/20+.1,Lg=t*900*(.6+R(i,1)*.6);L2(cx,X+Math.cos(an)*60,Y+Math.sin(an)*60,X+Math.cos(an)*Lg,Y+Math.sin(an)*Lg,9*pp+1,i%2?P.b:'#fff',pp*.8)}
     for(let i=0;i<4;i++){const kk=t-i*.07;if(kk>0)ringP(cx,X,Y,kk*720,12*pp+1,i%2?P.a:'#ffffff',pp)}add_(cx,0);ellRing(cx,X,GY,t*760,18+t*30,9*pp+1,P.b,pp*.8);cracks(cx,X,t,pp,P,420,13);
     stars(cx,u,pp*.8,36)}})})});
});

/* ---------- Cosmic Garou picks the move that fits his state ---------- */
reg('cm_garou_ult',(f,s,m)=>{(isCos(f)?S.H.cm_garou_eradicate:S.H.cm_garou_roaring)(f,s,m)});

/* ---------- install into the kit ---------- */
function install(){const K=A.KIT.GAROU;if(!K)return;
 const so=K.s,uo=K.u;
 K.s=Object.assign({},so,{k:'sig',sg:'cm_garou_stream',T:118,pose:'ctr',d:20});delete K.s.seq;S.SPECIALS.GAROU='cm_garou_stream';
 K.u=Object.assign({},uo,{k:'sig',sg:'cm_garou_ult',T:430,pose:'none',nm:'Roaring Aura Sky Ripping Fist',c:'#9ad8ff',d:72});delete K.u.seq;
 S.H.u_GAROU=S.H.cm_garou_ult;S.ULTS.GAROU=(f,s,m)=>S.H.cm_garou_ult(f,s,m)}
install();

/* ---------- passive: cosmic radiation. While Cosmic Garou stands, rivals close to him smoulder with it ---------- */
const RAD=190,oTick=S.tick;
S.tick=function(dt){oTick&&oTick.apply(this,arguments);try{
 const G=A.G;if(!G||!G.fs||G.cine)return;
 for(const f of G.fs){if(!isG(f)||!(f.tf>0)||f.hp<=0)continue;f._gr=(f._gr==null?1.2:f._gr)-dt;if(f._gr>0)continue;f._gr=2.6;
  let hit=0;for(const e of G.fs){if(e.team===f.team||e.hp<=0||e.sa>0)continue;if(Math.abs(e.x-f.x)<RAD&&Math.abs(e.y-f.y)<RAD){e.bn=Math.max(e.bn||0,.35);e.bc='#b070ff';e.bo=f;hit++}}
  const X=f.x,Y=f.y-f.r;add({dur:.9,dr:(cx,e,u,k)=>{const p=1-k;add_(cx,1);ringP(cx,f.x,f.y-f.r,u*RAD*1.15,5*p+1,'#b070ff',p*.7);ringP(cx,f.x,f.y-f.r,u*RAD*.8,2.4*p+1,'#fff0d8',p*.6);add_(cx,0)}})}
}catch(e){oops('tick',e)}};
window.BBGAROU=Object.assign(window.BBGAROU||{},{isG,isCos,PAL,ribbon,ghostArms,portal,install,cracks,stars,veil,rock,CMAP,CLN});
})();
