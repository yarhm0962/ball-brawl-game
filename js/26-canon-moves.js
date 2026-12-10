/* ===== v22 CANON MOVES - bespoke Specials + Ultimates (animation, effects, mechanics) =====
   Each fighter below gets hand-staged moves that follow the canon technique beat by beat (stance -> charge -> release -> impact), with its own drawn effects.
   Damage is NOT re-invented: every move keeps the fighter's existing damage budget (K.s.T / K.u.T) and KI cost / range, just redistributed over the new hits.
   Registered through the existing tables:  BBSIG.SPECIALS[ID]='cm_xxx'  (handler in BBSIG.H)  and  BBSIG.ULTS[ID]=fn  (see js/13, js/14).
   Cinematics: BBCINE.T.cm_* + BBCINE.CIN[ID] (see js/17).  Fighters not listed here keep their previous moves. */
(()=>{
const S=window.BBSIG,A=window.BBAPI;if(!S||!S.X||!A||!A.KIT)return;
const {add,hitAt,after,lock,shake,gl,add_,ringP,ellRing,text,burst,ground,R,cl,VW,GY,TAU,sg,fade,mover,bolt,crescent,drop,flameBall,snow,shard,star,spiral,slashLine,every,fistP}=S.X;
const ER=window.BBSIGERR=window.BBSIGERR||[];
const oops=(id,e)=>{if(ER.length<40)ER.push('canon:'+id+':'+(e&&e.message||e))};
const reg=(id,fn)=>{S.H[id]=(f,s,m)=>{try{fn(f,s,m)}catch(e){oops(id,e)}}};
const ez=x=>x<0?0:x>1?1:x*x*(3-2*x);
const pop=(x,y,t,c,sz)=>A.pop(x,y,t,c,sz||16);
const alive=f=>A.OK(f)&&f.st<=0&&f.frz<=0;
const foeOf=f=>A.near(f);
const L2=(cx,x0,y0,x1,y1,w,c,a=1)=>{cx.globalAlpha=a;cx.strokeStyle=c;cx.lineWidth=w;cx.beginPath();cx.moveTo(x0,y0);cx.lineTo(x1,y1);cx.stroke();cx.globalAlpha=1};
const disc=(cx,x,y,r,c,a=1)=>{cx.globalAlpha=a;cx.fillStyle=c;cx.beginPath();cx.arc(x,y,Math.max(.1,r),0,TAU);cx.fill();cx.globalAlpha=1};
/* total damage is split: first (n-1) ticks get dm each, the closing tick gets `fin` x dm, so the sum is exactly D */
const split=(D,n,fin)=>{const dm=D/(n-1+fin);return{dm,fin:dm*fin}};
const mk=(f)=>({x:f.x,y:f.y-f.r,d:f.f,r:f.r});
/* ghost of the fighter's body (used for afterimages / teleports) */
const ghost=(cx,x,y,r,c,a)=>{cx.globalAlpha=a;cx.fillStyle=c;cx.beginPath();cx.arc(x,y,r,0,TAU);cx.fill();cx.strokeStyle='#ffffff';cx.lineWidth=2;cx.globalAlpha=a*.8;cx.stroke();cx.globalAlpha=1};
/* crystal ice spear: hexagonal shaft, lit top facet, dark under facet, white ridge */
const lance=(cx,x,y,len,w,ang,a=1)=>{cx.save();cx.translate(x,y);cx.rotate(ang);cx.globalAlpha=a;
 const P=[[len,0],[len*.5,-w],[-len*.45,-w*.85],[-len*.7,0],[-len*.45,w*.85],[len*.5,w]];
 cx.beginPath();P.forEach((p,i)=>i?cx.lineTo(p[0],p[1]):cx.moveTo(p[0],p[1]));cx.closePath();cx.fillStyle='#8fd0f4';cx.fill();
 cx.beginPath();cx.moveTo(len,0);cx.lineTo(len*.5,-w);cx.lineTo(-len*.45,-w*.85);cx.lineTo(-len*.7,0);cx.closePath();cx.fillStyle='#e4f8ff';cx.fill();
 cx.beginPath();cx.moveTo(len,0);cx.lineTo(len*.5,w);cx.lineTo(-len*.45,w*.85);cx.lineTo(-len*.7,0);cx.closePath();cx.fillStyle='#5aa8dc';cx.globalAlpha=a*.55;cx.fill();cx.globalAlpha=a;
 cx.strokeStyle='#ffffff';cx.lineWidth=1.6;cx.beginPath();cx.moveTo(len,0);cx.lineTo(-len*.7,0);cx.stroke();
 cx.strokeStyle='#2a6aa8';cx.lineWidth=1.8;cx.beginPath();P.forEach((p,i)=>i?cx.lineTo(p[0],p[1]):cx.moveTo(p[0],p[1]));cx.closePath();cx.stroke();cx.restore()};
/* pillar-shaped ice crystal growing from the ground (h = height) */
const crystal=(cx,x,base,h,w,a=1,tilt=0)=>{cx.save();cx.translate(x,base);cx.rotate(tilt);cx.globalAlpha=a;
 cx.beginPath();cx.moveTo(-w,0);cx.lineTo(-w*.8,-h*.72);cx.lineTo(0,-h);cx.lineTo(w*.8,-h*.72);cx.lineTo(w,0);cx.closePath();cx.fillStyle='#a8dcf8';cx.fill();
 cx.beginPath();cx.moveTo(-w,0);cx.lineTo(-w*.8,-h*.72);cx.lineTo(0,-h);cx.lineTo(-w*.1,-h*.1);cx.closePath();cx.fillStyle='#e8fbff';cx.fill();
 cx.beginPath();cx.moveTo(w,0);cx.lineTo(w*.8,-h*.72);cx.lineTo(0,-h);cx.lineTo(w*.2,-h*.1);cx.closePath();cx.fillStyle='#5fb0e4';cx.fill();
 cx.strokeStyle='#ffffff';cx.lineWidth=1.4;cx.beginPath();cx.moveTo(0,-h);cx.lineTo(-w*.1,-h*.1);cx.stroke();
 cx.strokeStyle='#2a6aa8';cx.lineWidth=1.8;cx.beginPath();cx.moveTo(-w,0);cx.lineTo(-w*.8,-h*.72);cx.lineTo(0,-h);cx.lineTo(w*.8,-h*.72);cx.lineTo(w,0);cx.stroke();cx.restore()};

/* ======================================================================================================================================
   GOKU  -  KAMEHAMEHA (special) and SPIRIT BOMB + KAIOKEN KAMEHAMEHA (ultimate)
   Canon: hands cupped at the hip, "KA-ME-HA-ME-" while a sphere of blue ki grows between the palms, then both palms thrust forward on "HAAA!" and a
   wide cyan beam with a white core pours out, shoved forward by a bright head and crackling with ripples, ending in an impact blast.
   ====================================================================================================================================== */
/* readable-on-any-sky energy sphere: blue gradient body, dark rim, white hot centre, swirl arcs */
const orbBody=(cx,x,y,R,u,a,c0='#bfe6ff',c1='#4a9cf0',c2='#1f58c0')=>{add_(cx,1);gl(cx,x,y,R*2,c1,.35*a);add_(cx,0);const g=cx.createRadialGradient(x-R*.25,y-R*.25,R*.05,x,y,R);g.addColorStop(0,'#ffffff');g.addColorStop(.3,c0);g.addColorStop(.75,c1);g.addColorStop(1,c2);
 cx.globalAlpha=a;cx.fillStyle=g;cx.beginPath();cx.arc(x,y,R,0,TAU);cx.fill();cx.strokeStyle='#14307a';cx.lineWidth=Math.max(2,R*.05);cx.stroke();
 cx.strokeStyle='#ffffff';cx.lineWidth=Math.max(1.5,R*.04);for(let i=0;i<3;i++){const an=u*2+i*TAU/3;cx.globalAlpha=a*.7;cx.beginPath();cx.arc(x,y,R*(.35+i*.17),an,an+1.9);cx.stroke()}cx.globalAlpha=1};
const beamDraw=(cx,x0,y0,d,L,W,u,cols,seed)=>{
 /* layered beam: soft halo, body, hot core, white spine, animated wave edges, travelling energy rings, bright head */
 const x1=x0+d*L;add_(cx,1);cx.lineCap='round';
 L2(cx,x0,y0,x1,y0,W*2.3,cols[0],.12);add_(cx,0);L2(cx,x0,y0,x1,y0,W*1.5,cols[0],.85);L2(cx,x0,y0,x1,y0,W*.95,cols[1],.95);L2(cx,x0,y0,x1,y0,W*.42,'#ffffff',1);add_(cx,1);
 cx.strokeStyle=cols[1];cx.lineWidth=2.2;for(const sgn of[-1,1]){cx.globalAlpha=.8;cx.beginPath();for(let i=0;i<=24;i++){const q=i/24,px=x0+d*L*q,py=y0+sgn*(W*.95+Math.sin(q*18-u*38+sgn)*W*.14);i?cx.lineTo(px,py):cx.moveTo(px,py)}cx.stroke()}cx.globalAlpha=1;
 for(let i=0;i<9;i++){const q=((u*2.4+i/9)%1),px=x0+d*L*q;ellRing(cx,px,y0,W*.22,W*1.1,2.4,'#e8faff',.55*(1-q*.5))}
 for(let i=0;i<12;i++){const q=R(i,Math.floor(u*16))*L,py=y0+(R(i,7)-.5)*W*2.6;cx.fillStyle='#e8faff';cx.globalAlpha=.8;cx.fillRect(x0+d*q-1.5,py-1.5,3,3)}cx.globalAlpha=1;
 gl(cx,x1,y0,W*1.6,cols[0],.55);gl(cx,x1,y0,W*.8,'#ffffff',.8)};
reg('cm_kame',(f,s,m)=>{const D=s.T*m,d=f.f,sp=split(D,9,3);lock(f,1.55);f.sa=Math.max(f.sa||0,1.4);
 [['KA',0],['ME',.13],['HA',.26],['ME',.39]].forEach(a=>after(f,a[1],()=>pop(f.x+d*10,f.y-f.r-40-a[1]*40,a[0]+'…','#bfe8ff',20)));
 add({dur:.62,dr:(cx,e,u,k)=>{const hx=f.x-d*f.r*.15,hy=f.y-f.r*.35,q=Math.min(1,u/.56),a=fade(k,.1,.18);add_(cx,1);cx.globalAlpha=a;
  /* rising aura streaks + dust ring while he charges */
  for(let i=0;i<10;i++){const px=f.x+(R(i,1)-.5)*f.r*2.6,ph=(u*2.2+R(i,2))%1;L2(cx,px,f.y+f.r*.2-ph*f.r*3.4,px,f.y+f.r*.2-ph*f.r*3.4-18,3,'#bfe8ff',a*(1-ph)*.8)}
  ellRing(cx,f.x,GY,24+q*90,5+q*8,3,'#e8faff',a*.5);
  gl(cx,hx,hy,16+q*46,'#7fd0ff',.6*a);disc(cx,hx,hy,3+q*13,'#ffffff',a);
  for(let i=0;i<16;i++){const an=u*8+i*TAU/16,rr=(1-((u*1.7+i*.137)%1))*(78-q*26)+8;disc(cx,hx+Math.cos(an)*rr,hy+Math.sin(an)*rr*.8,1.8,'#d8f4ff',a*.9)}
  ringP(cx,hx,hy,12+q*30,2,'#ffffff',a*.55)}});
 after(f,.62,()=>{if(!alive(f))return;shake(12);const x0=f.x+d*f.r*.7,y0=f.y-f.r*.5,Lmax=d>0?VW-x0:x0;pop(f.x+d*20,f.y-f.r-52,'HAAAA!!','#ffffff',24);
  add({dur:1.0,x0,y0,dr:(cx,e,u,k)=>{const grow=Math.min(1,u/.1),W=30*grow*(k>.82?(1-k)/.18:1)+1,L=Math.min(Lmax,u*2800);if(W<2)return;
    beamDraw(cx,x0,y0,d,L,W,u,['#5fc0ff','#a8e8ff'],0);const tg=foeOf(f);
    if(tg&&Math.abs(tg.x-x0)<L){const tx=tg.x;gl(cx,tx,y0,90+R(1,Math.floor(u*30))*40,'#ffffff',.55*(1-k*.4));for(let i=0;i<8;i++){const a2=i*TAU/8+u*3;L2(cx,tx,y0,tx+Math.cos(a2)*(70+R(i,3)*70),y0+Math.sin(a2)*(70+R(i,3)*70),3,'#bfe8ff',.7)}
     ellRing(cx,tx,GY,40+u*140,10+u*20,4,'#e8faff',.5*(1-k))}
    add_(cx,0)},
   up:(dt,e)=>{if(f.st>0||f.hp<=0){e.dead=1;return}e.n=e.n||0;e.ac=(e.ac||0)+dt;
    while(e.ac>=.085&&e.n<9){e.ac-=.085;e.n++;const fin=e.n===9,Lc=Math.min(Lmax,e.t*2800);hitAt(f,s,x0+d*Lc/2,y0,Lc/2+10,26+8,fin?sp.fin:sp.dm,fin?620:70,fin?.5:.08,{hs:{fx:{}},big:fin});if(fin){shake(18);burst(x0+d*Math.min(Lmax,400),y0,'#8fd8ff',200,.6,{star:1})}}}})});
 });

/* Spirit Bomb: arms raised, energy motes stream in from the whole arena into a huge pale-blue sphere above his hands. He hurls it down onto the rival,
   then (canon: Kaioken + Kamehameha) finishes with a red-aura Kaioken Kamehameha. */
reg('cm_spiritbomb',(f,s,m)=>{const D=s.T*m,d=f.f,sd=D*.66,kd=D*.34;lock(f,3.1);f.ic=Math.max(f.ic||0,3.2);const bx=()=>f.x+d*8,by=()=>f.y-f.r-120;
 pop(f.x,f.y-f.r-50,'EVERYONE… LEND ME YOUR ENERGY!','#cfeeff',16);
 add({dur:1.9,dr:(cx,e,u,k)=>{const a=fade(k,.08,.1),q=ez(Math.min(1,u/1.6)),X=bx(),Y=by()-q*20,Rr=10+q*92;add_(cx,1);
   /* motes of life energy rushing in from the whole stage */
   for(let i=0;i<46;i++){const ph=((u*.9+R(i,1)*3)%1.4)/1.4,sx=R(i,2)*VW,sy=GY-R(i,3)*GY*.9,x=sx+(X-sx)*ez(ph),y=sy+(Y-sy)*ez(ph);const tx=sx+(X-sx)*ez(Math.max(0,ph-.07)),ty=sy+(Y-sy)*ez(Math.max(0,ph-.07));
    add_(cx,0);L2(cx,tx,ty,x,y,4.4,'#2a7ae0',a*(1-ph*.5)*.85);L2(cx,tx,ty,x,y,2,'#ffffff',a*(1-ph*.5));disc(cx,x,y,3.2+(1-ph)*2.5,'#9ad4ff',a);disc(cx,x,y,1.6,'#ffffff',a)}
   orbBody(cx,X,Y,Rr,u,a);for(let i=0;i<6;i++){const an=u*2.4+i*1.05;bolt(cx,X+Math.cos(an)*Rr*.9,Y+Math.sin(an)*Rr*.9,X+Math.cos(an)*(Rr*1.3),Y+Math.sin(an)*(Rr*1.3),u,'#2a8aff',2.4,i,8)}cx.globalAlpha=1}});
 after(f,2.0,()=>{if(!alive(f))return;const tg=foeOf(f),X0=bx(),Y0=by()-20,tx=tg?tg.x:cl(f.x+d*400,60,VW-60);shake(14);pop(f.x,f.y-f.r-60,'TAKE THIS!','#ffffff',22);
  add({dur:.62,dr:(cx,e,u,k)=>{const q=ez(Math.min(1,u/.5)),X=X0+(tx-X0)*q,Y=Y0+(GY-30-Y0)*q*q,Rr=98+q*22;orbBody(cx,X,Y,Rr,u*2,1);for(let i=0;i<8;i++){const an=u*5+i*TAU/8;bolt(cx,X+Math.cos(an)*Rr*.9,Y+Math.sin(an)*Rr*.9,X+Math.cos(an)*Rr*1.4,Y+Math.sin(an)*Rr*1.4,u,'#2a8aff',2.6,i,9)}}});
  after(f,.5,()=>{const tg2=foeOf(f),X=tg2?tg2.x:tx;hitAt(f,s,X,GY-60,150,160,sd,900,1,{hs:{fx:{}},big:1});shake(30);A.G.fl=Math.max(A.G.fl,.9);
   add({x:X,dur:1.1,dr:(cx,e,u,k)=>{const q=1-k;add_(cx,1);gl(cx,X,GY-60,140+u*320,'#ffffff',q*.9);gl(cx,X,GY-60,100+u*240,'#8fd0ff',q*.8);ringP(cx,X,GY-60,u*460,10*q+2,'#e8faff',q);ringP(cx,X,GY-60,u*300,6*q+1,'#ffffff',q);ellRing(cx,X,GY,u*520,14+u*30,6*q+1,'#bfe8ff',q*.8);
     for(let i=0;i<14;i++){const an=i*TAU/14;L2(cx,X,GY-60,X+Math.cos(an)*u*520,GY-60+Math.sin(an)*u*520,5*q+1,'#e8faff',q*.8)}}});
   /* Kaioken Kamehameha: red aura flash, then a thick red-crimson beam */
   after(f,.55,()=>{if(!alive(f))return;pop(f.x,f.y-f.r-60,'KAIOKEN!','#ff6a4a',24);f.ic=Math.max(f.ic||0,1.3);const x0=f.x+d*f.r*.7,y0=f.y-f.r*.5,Lmax=d>0?VW-x0:x0;
    add({dur:1.1,dr:(cx,e,u,k)=>{add_(cx,1);gl(cx,f.x,f.y-f.r,60+Math.sin(u*40)*8,'#ff3a2a',.55*(u<.4?1:.4));
      const W=40*Math.min(1,Math.max(0,(u-.35)/.1))*(k>.82?(1-k)/.18:1);if(W<2)return;beamDraw(cx,x0,y0,d,Math.min(Lmax,(u-.35)*2600),W,u,['#ff3a2a','#ff9a7a'],1);add_(cx,0)},
     up:(dt,e)=>{if(e.t<.4||f.st>0)return;e.n=e.n||0;e.ac=(e.ac||0)+dt;while(e.ac>=.1&&e.n<6){e.ac-=.1;e.n++;const fin=e.n===6;hitAt(f,s,x0+d*Lmax/2,y0,Lmax/2,44,fin?kd*.4:kd*.12,fin?500:60,fin?.5:.06,{hs:{fx:{}},big:fin});if(fin)shake(16)}}})})})});
});

/* ======================================================================================================================================
   NATSU  -  FIRE DRAGON'S ROAR (special) and CRIMSON LOTUS: EXPLODING FLAME BLADE (ultimate)
   Canon: Natsu sucks in a huge breath (flames and air rush into his mouth), then roars a wide cone of fire that twists like a dragon.
   Crimson Lotus: both arms wrapped in flame, a rapid chain of blade-shaped flame slashes that tear an X, ending in a blooming lotus-shaped explosion.
   ====================================================================================================================================== */
const fireCone=(cx,x0,y0,d,L,wide,u,a)=>{add_(cx,0);
 /* four nested flame bodies (outer red -> white core), each a wavy polygon so the edge licks and flickers */
 const passes=[[1,'#b81e06'],[.74,'#ff6a12'],[.48,'#ffc83a'],[.22,'#fff6c8']];
 for(const [sc,col] of passes){cx.globalAlpha=a*(sc<.3?1:.95);cx.fillStyle=col;cx.beginPath();const N=30,top=[],bot=[];
  for(let i=0;i<=N;i++){const q=i/N,hw=(5+q*wide*.55)*sc*(1+.16*Math.sin(q*21-u*34+sc*3)+.1*(R(i,Math.floor(u*14))-.5)),cy=Math.sin(q*7-u*17)*q*12+q*q*10;top.push([x0+d*L*q,y0+cy-hw]);bot.push([x0+d*L*q,y0+cy+hw])}
  cx.moveTo(top[0][0],top[0][1]);for(const p of top)cx.lineTo(p[0],p[1]);cx.lineTo(x0+d*L*(1+.05),y0+8);for(let i=N;i>=0;i--)cx.lineTo(bot[i][0],bot[i][1]);cx.closePath();cx.fill()}
 /* flame tongues licking off the edges + embers */
 for(let i=0;i<14;i++){const q=.2+R(i,2)*.8,side=i%2?1:-1,px=x0+d*L*q,py=y0+side*(5+q*wide*.55)*(.9+R(i,u>0?Math.floor(u*12):0)*.3)+Math.sin(q*7-u*17)*q*12;cx.globalAlpha=a*.9;drop(cx,px,py,18+q*20,6+q*8,d>0?-side*.5:Math.PI+side*.5,i%3?'#ff8a20':'#ffd84a')}
 add_(cx,1);cx.globalAlpha=a;for(let i=0;i<16;i++){const q=R(i,Math.floor(u*18)),px=x0+d*L*q,py=y0+(R(i,4)-.5)*(10+q*wide*1.5)-q*30;cx.fillStyle=i%2?'#ffd84a':'#ff7a1a';cx.fillRect(px,py,3,3)}
 gl(cx,x0,y0,34+wide*.4,'#ff9a2a',a*.5);cx.globalAlpha=1;add_(cx,0)};
reg('cm_roar',(f,s,m)=>{const D=s.T*m,d=f.f,n=10,sp=split(D,n,2.2),hs={fx:{bn:3,bc:'#ff7a30'},_vt:'fire'};lock(f,1.35);f.sa=Math.max(f.sa||0,1.2);
 pop(f.x,f.y-f.r-44,'KARYU NO…','#ffb04a',18);
 add({dur:.5,dr:(cx,e,u,k)=>{const mx=f.x+d*f.r*.9,my=f.y-f.r*.35,q=Math.min(1,u/.5),a=fade(k,.05,.1);add_(cx,1);
   for(let i=0;i<16;i++){const ph=((u*2.6+i*.0625)%1),an=-.9+i*(1.8/15),rr=(1-ph)*(130+R(i,1)*60);const px=mx+d*Math.cos(an)*rr,py=my+Math.sin(an)*rr*.9;L2(cx,px,py,mx+(px-mx)*(1-.18),my+(py-my)*(1-.18),2.5,i%2?'#ffd84a':'#ff8a2a',a*(1-ph)*.9)}
   gl(cx,mx,my,16+q*40,'#ff8a2a',.7*a);disc(cx,mx,my,3+q*9,'#fff3a0',a)}});
 after(f,.5,()=>{if(!alive(f))return;shake(10);pop(f.x+d*40,f.y-f.r-50,'HOKŌ!!','#ffd84a',26);const mx=f.x+d*f.r*.9,my=f.y-f.r*.4;
  add({dur:1.0,dr:(cx,e,u,k)=>{const a=fade(k,.06,.22),L=Math.min(330,u*1500);fireCone(cx,mx,my,d,L,86,u,a);
    /* dragon head of flame at the tip: open upper and lower jaw wedges with teeth and a glowing eye */
    if(L>150){const hx=mx+d*L,sz=Math.min(1,(L-150)/120);cx.save();cx.translate(hx,my);cx.scale(d,1);cx.globalAlpha=a*.85*sz;add_(cx,0);cx.fillStyle='#ff6a14';cx.beginPath();cx.moveTo(-30,-6);cx.lineTo(-6,-34);cx.lineTo(24,-22);cx.lineTo(48,-4);cx.lineTo(10,-2);cx.closePath();cx.fill();cx.beginPath();cx.moveTo(-30,8);cx.lineTo(0,30);cx.lineTo(30,24);cx.lineTo(44,8);cx.lineTo(8,4);cx.closePath();cx.fillStyle='#d03a0a';cx.fill();
      cx.fillStyle='#fff3a0';for(let i=0;i<4;i++){cx.beginPath();cx.moveTo(8+i*9,-3);cx.lineTo(12+i*9,-12);cx.lineTo(16+i*9,-3);cx.fill();cx.beginPath();cx.moveTo(8+i*9,5);cx.lineTo(12+i*9,13);cx.lineTo(16+i*9,5);cx.fill()}disc(cx,-2,-18,3.5,'#ffffff',1);cx.restore()}
    add_(cx,1);gl(cx,mx,my,50,'#ffb04a',.7*a);ellRing(cx,mx+d*10,my,20+u*60,40+u*30,4,'#ffe29a',.5*(1-k))},
   up:(dt,e)=>{if(f.st>0||f.hp<=0){e.dead=1;return}e.n=e.n||0;e.ac=(e.ac||0)+dt;while(e.ac>=.075&&e.n<n){e.ac-=.075;e.n++;const fin=e.n===n,Lc=Math.min(330,e.t*1500);hitAt(f,s,mx+d*Lc*.55,my,Lc*.55+20,76,fin?sp.fin:sp.dm,fin?520:110,fin?.5:.1,{hs,big:fin});A.pt(mx+d*Lc,my,'#ff7a30',2,160,.3);if(fin)shake(14)}}})});
});

const lotusPetals=(cx,x,y,r,u,k,c1,c2)=>{/* a flame lotus: 8 pointed petals (back row) + 8 (front row) opening around a hot core */
 add_(cx,1);gl(cx,x,y,r*1.5,c1,.3*(1-k*.4));add_(cx,0);
 for(let row=0;row<2;row++)for(let i=0;i<8;i++){const an=i*TAU/8+row*TAU/16+u*.5,len=r*(row?.7:1)*Math.min(1,u*3),w=r*.2;cx.save();cx.translate(x,y);cx.rotate(an);cx.globalAlpha=(1-k*.6)*(row?.9:.75);
  cx.beginPath();cx.moveTo(0,-w*.6);cx.quadraticCurveTo(len*.5,-w*1.5,len,0);cx.quadraticCurveTo(len*.5,w*1.5,0,w*.6);cx.closePath();cx.fillStyle=row?c2:c1;cx.fill();
  cx.strokeStyle='#fff3a0';cx.lineWidth=1.5;cx.beginPath();cx.moveTo(len*.1,0);cx.lineTo(len*.85,0);cx.stroke();cx.restore()}
 add_(cx,1);gl(cx,x,y,r*.45,'#fff3a0',.7*(1-k*.5));add_(cx,0)};
reg('cm_crimson',(f,s,m)=>{const D=s.T*m,d=f.f,hs={fx:{bn:4,bc:'#ff7a30'},_vt:'fire'};lock(f,1.9);f.ic=Math.max(f.ic||0,1.9);f.sa=Math.max(f.sa||0,1.9);
 pop(f.x,f.y-f.r-48,'KARYU NO…','#ffb04a',18);
 /* both arms ignite: flame sheaths + flame blades along the forearms */
 add({dur:.5,dr:(cx,e,u,k)=>{const a=fade(k,.1,.1);add_(cx,1);for(const sd of[-1,1]){const x=f.x+d*f.r*(.6+sd*.35),y=f.y-f.r*(.55+sd*.3);flameBall(cx,x,y,10+u*16,u,'#ff6a1f','#ffd84a',sd);gl(cx,x,y,34,'#ff8a2a',a*.6)}}});
 after(f,.5,()=>{const tg=foeOf(f);if(!tg||!alive(f))return;const x0=f.x,x1=cl(tg.x-d*(tg.r+46),30,VW-30);f.x=x1;pop(f.x,f.y-f.r-60,'GUREN…','#ff7a30',22);
  /* dash trail */
  add({dur:.4,dr:(cx,e,u,k)=>{const a=1-k;add_(cx,1);for(let i=0;i<8;i++){const q=i/7,px=x0+(x1-x0)*q;gl(cx,px,f.y-f.r,30*(1-q*.4),i%2?'#ff7a1f':'#ffd84a',a*.6*(1-q*.3))}L2(cx,x0,f.y-f.r,x1,f.y-f.r,10*a,'#fff3a0',a)}});
  hitAt(f,s,tg.x,tg.y-tg.r,80,70,D*.15,260,.3,{hs});shake(10);
  /* the X: four flame-blade slashes (down-right, down-left, then rising pair) with fire crescents */
  const sl=[[.2,-.78],[.34,.78],[.48,-.2],[.58,.2]];sl.forEach((v,i)=>after(f,v[0],()=>{const e2=foeOf(f);if(!e2)return;const ex=e2.x,ey=e2.y-e2.r;f.f=sg(ex-f.x)||f.f;
    hitAt(f,s,ex,ey,70,70,D*.07,i===3?420:120,.15,{hs});shake(8);A.pt(ex,ey,'#ff7a30',8,260,.4);
    add({dur:.4,dr:(cx,e,u,kk)=>{const q=1-kk;add_(cx,0);cx.globalAlpha=q;crescent(cx,ex,ey,90,.3,v[1]+Math.PI/2,'#ff9a1e',null);cx.globalAlpha=1;slashLine(cx,ex,ey,120,v[1],20,'#e8420a',q);slashLine(cx,ex,ey,112,v[1],8,'#ffe070',q);add_(cx,1);gl(cx,ex,ey,70*q,'#ff8a2a',q*.45);add_(cx,0)}})}));
  after(f,.75,()=>{const e3=foeOf(f);if(!e3)return;const X=e3.x,Y=e3.y-e3.r;shake(30);A.G.fl=Math.max(A.G.fl,.7);hitAt(f,s,X,Y,150,150,D*.5,820,1,{hs,big:1});pop(X,Y-90,'BAKUEN JIN!!','#ffd84a',24);
   add({dur:1.1,dr:(cx,e,u,k)=>{const q=1-k;lotusPetals(cx,X,Y+10,200*ez(Math.min(1,u*2.2)),u,k,'#ff5a1f','#ffb02e');ellRing(cx,X,GY,u*340,16+u*26,8*q+1,'#ffb04a',q*.8);
     for(let i=0;i<5;i++){const px=X+(i-2)*70*Math.min(1,u*3),h=(120+R(i,1)*90)*ez(Math.min(1,u*2.4))*(1-k*.5);add_(cx,1);for(let j=0;j<6;j++){const y=GY-j*h/6;drop(cx,px+Math.sin(u*14+j+i)*8,y,40*(1-j/6)+14,16*(1-j/8),-Math.PI/2,j<2?'#fff3a0':j<4?'#ffa02e':'#d83a0a')}}}})})})});

/* ======================================================================================================================================
   GRAY  -  ICE-MAKE: LANCE (special) and ICE-MAKE: FLOOR (ultimate)
   Canon: fist over open palm (Ice-Make stance) with a pale-blue magic circle that snaps open; lances form in the air and fire.
   Floor: palms slammed down, ice sweeps across the ground, freezing everything it touches, then crystal spires erupt from the sheet.
   ====================================================================================================================================== */
const iceSeal=(cx,x,y,r,u,a,col='#bfefff')=>{ringP(cx,x,y,r,3.2,col,a);ringP(cx,x,y,r*.82,1.8,col,a*.8);add_(cx,1);cx.globalAlpha=a*.9;snow(cx,x,y,r*.74,col,u*.9,1.8);snow(cx,x,y,r*.4,'#ffffff',-u*1.3,1.4);
 for(let i=0;i<12;i++){const an=i*TAU/12+u*.4;cx.strokeStyle=col;cx.lineWidth=2;cx.beginPath();cx.moveTo(x+Math.cos(an)*r*.86,y+Math.sin(an)*r*.86);cx.lineTo(x+Math.cos(an)*r*.97,y+Math.sin(an)*r*.97);cx.stroke()}gl(cx,x,y,r*.9,col,.25*a);cx.globalAlpha=1;add_(cx,0)};
reg('cm_lance',(f,s,m)=>{const D=s.T*m,d=f.f,N=7,dm=D/N,hs={fx:{frz:.4},_vt:'ice'};lock(f,1.2);f.sa=Math.max(f.sa||0,1);
 pop(f.x,f.y-f.r-44,'ICE-MAKE…','#bfefff',18);const cxp=()=>f.x+d*(f.r+34),cyp=()=>f.y-f.r*.95;
 add({dur:.95,dr:(cx,e,u,k)=>{const a=fade(k,.08,.12),X=cxp(),Y=cyp(),q=ez(Math.min(1,u/.3));iceSeal(cx,X,Y,12+q*56,u,a);
   /* the lances materialise fanned out behind the circle, then lock on */
   for(let i=0;i<N;i++){const t0=.18+i*.045,p=ez(Math.min(1,Math.max(0,(u-t0)/.22)));if(p<=0)continue;const fan=(i-(N-1)/2)*.2,len=58*p,px=X-d*10-d*Math.cos(fan)*20*p,py=Y+Math.sin(fan)*95*p;lance(cx,px,py,len,6.5,d>0?fan*.5:Math.PI-fan*.5,a)}}});
 after(f,.62,()=>{if(!alive(f))return;shake(8);const X=cxp(),Y=cyp(),tg=foeOf(f),ty=tg?tg.y-tg.r:Y;
  for(let i=0;i<N;i++)after(f,i*.055,()=>{const fan=(i-(N-1)/2)*.2,sx=X-d*10-d*Math.cos(fan)*20,sy=Y+Math.sin(fan)*95,ex=tg?tg.x:cl(sx+d*500,40,VW-40),aim=Math.atan2(ty-sy,Math.max(40,Math.abs(ex-sx)))*(d>0?1:-1),spd=1250;
    const ang=d>0?aim*.8:Math.PI-aim*.8;mover(f,s,{x:sx,y:sy,vx:Math.cos(ang)*spd,vy:Math.sin(ang)*spd,dur:1.3,r:16,flat:1.2,d:dm,kb:i===N-1?420:90,st:.12,hsx:hs,stop:1,
      dr:(cx,e,u,kk)=>{const an=Math.atan2(e.vy,e.vx);add_(cx,1);L2(cx,e.x,e.y,e.x-Math.cos(an)*70,e.y-Math.sin(an)*70,5,'#bfefff',.5);add_(cx,0);lance(cx,e.x,e.y,44,6,an,1)},
      onHit:(e,v)=>{A.pt(e.x,e.y,'#e8faff',9,260,.5);add({x:e.x,y:e.y,dur:.5,dr:(cx,q,u,kk)=>{const p=1-kk;add_(cx,1);ringP(cx,q.x,q.y,10+u*70,3*p+1,'#bfefff',p);for(let j=0;j<7;j++){const an=j*TAU/7;shard(cx,q.x+Math.cos(an)*u*90,q.y+Math.sin(an)*u*90,9,3,an,'#e8faff',null)}add_(cx,0)}})}})})})});

reg('cm_icefloor',(f,s,m)=>{const D=s.T*m,d=f.f,hs={fx:{frz:1.3},_vt:'ice'};lock(f,2.0);f.ic=Math.max(f.ic||0,2);f.sa=Math.max(f.sa||0,2);
 pop(f.x,f.y-f.r-46,'ICE-MAKE…','#bfefff',18);
 add({dur:.5,dr:(cx,e,u,k)=>{const a=fade(k,.1,.15);add_(cx,1);ellRing(cx,f.x,GY,30+u*160,8+u*22,4,'#e8faff',a);cx.save();cx.translate(f.x,GY);cx.scale(1,.28);iceSeal(cx,0,0,70+u*110,u,a);cx.restore()}});
 after(f,.45,()=>{if(!alive(f))return;shake(14);pop(f.x,f.y-f.r-60,'FLOOR!!','#e8faff',26);const gx=f.x;
  /* the ice sheet races outward along the ground in both directions */
  add({dur:1.9,dr:(cx,e,u,k)=>{const a=fade(k,.05,.25),Lr=Math.min(VW,u*1500);add_(cx,0);for(const sd of[-1,1]){const x1=cl(gx+sd*Lr,0,VW),x0=gx;if(Math.abs(x1-x0)<2)continue;
      const g=cx.createLinearGradient(0,GY-16,0,GY+6);g.addColorStop(0,'#f0fcff');g.addColorStop(1,'#7fc4ec');cx.globalAlpha=a*.95;cx.fillStyle=g;cx.beginPath();cx.moveTo(x0,GY+6);
      const n=Math.ceil(Math.abs(x1-x0)/14);for(let i=0;i<=n;i++){const px=x0+(x1-x0)*i/n;cx.lineTo(px,GY-6-(i%2?10:3)*(.6+R(i,5)*.8))}cx.lineTo(x1,GY+6);cx.closePath();cx.fill();cx.strokeStyle='#ffffff';cx.lineWidth=1.8;cx.stroke();
      add_(cx,1);for(let i=0;i<10;i++){const px=x0+(x1-x0)*R(i,Math.floor(u*8)),sp2=R(i,3);cx.globalAlpha=a*(.4+.6*Math.sin(u*14+i));cx.fillStyle='#ffffff';cx.fillRect(px,GY-6-sp2*12,2.5,2.5)}add_(cx,0)}cx.globalAlpha=1},
   up:(dt,e)=>{const Lr=Math.min(VW,e.t*1500);for(const v of A.foes(f)){if(Math.abs(v.x-gx)<Lr&&!v.__ice){v.__ice=1;v.frz=Math.max(v.frz||0,v.boss?1.2:2.4);v.frc='#bfefff';A.hit(f,v,D*.12,60,.2,hs,{pb:1});A.pt(v.x,v.y,'#e8faff',12,200,.5)}}
    if(e.t>1.88)for(const v of A.foes(f))v.__ice=0}});
  /* spires erupt along the sheet, nearest first, then one giant spire under the rival */
  for(let i=0;i<9;i++)after(f,.5+i*.06,()=>{const px=cl(f.x+d*(70+i*72),30,VW-30),h=110+R(i,2)*80;
    add({dur:1.0,dr:(cx,e,u,k)=>{const g2=ez(Math.min(1,u/.14)),a=k>.6?1-(k-.6)/.4:1;add_(cx,0);crystal(cx,px,GY+4,h*g2,18+R(i,1)*8,a,(R(i,4)-.5)*.18);add_(cx,1);gl(cx,px,GY-h*g2*.5,50,'#bfefff',a*.25)}});
    hitAt(f,s,px,GY-60,44,120,D*.03,160,.15,{hs})});
  after(f,1.2,()=>{const tg=foeOf(f);if(!tg)return;const X=tg.x;shake(26);A.G.fl=Math.max(A.G.fl,.5);hitAt(f,s,X,GY-80,90,170,D*.58,820,1,{hs:{fx:{frz:1.8},_vt:'ice'},big:1});pop(X,GY-190,'ICE GEYSER!','#e8faff',22);
   add({dur:1.3,dr:(cx,e,u,k)=>{const g2=ez(Math.min(1,u/.12)),a=k>.55?1-(k-.55)/.45:1,h=330*g2;add_(cx,0);crystal(cx,X,GY+4,h,52,a,0);crystal(cx,X-60,GY+4,h*.6,30,a,-.12);crystal(cx,X+60,GY+4,h*.66,30,a,.12);add_(cx,1);gl(cx,X,GY-h*.5,120,'#d8f4ff',a*.4);
     if(k>.55)for(let j=0;j<16;j++){const an=j*TAU/16,r2=(k-.55)*420;shard(cx,X+Math.cos(an)*r2,GY-120+Math.sin(an)*r2*.7,14,4,an,'#e8faff',null)}}});
   add({dur:2.2,dr:(cx,e,u,k)=>{add_(cx,1);for(let i=0;i<26;i++){const sx=R(i,1)*VW,y=((u*60+R(i,2)*400)%420)-20;snow(cx,sx+Math.sin(u*2+i)*14,y,5+R(i,3)*5,'#e8faff',u+i,1.4)}}})})})});

/* ======================================================================================================================================
   KILLUA  -  GODSPEED (special) and THUNDERBOLT: WHIRLWIND RUSH (ultimate)
   Canon: Nen turned to electricity (Transmutation) wired through his body so his reflexes bypass the brain: he vanishes in a blue-white crackle, leaving only
   lightning trails and afterimages, hitting from impossible angles with electrified claws; Lightning Palm discharges a bolt through the target.
   ====================================================================================================================================== */
const zbolt=(cx,x0,y0,x1,y1,t,c,w,seed,j)=>{add_(cx,0);bolt(cx,x0,y0,x1,y1,t,'#14307a',w+3.5,seed,j);bolt(cx,x0,y0,x1,y1,t,c,w,seed,j)};
const zig=(cx,pts,u,w,c,seed)=>{for(let i=0;i<pts.length-1;i++){zbolt(cx,pts[i][0],pts[i][1],pts[i+1][0],pts[i+1][1],u,c,w,seed+i,9)}};
reg('cm_godspeed',(f,s,m)=>{const D=s.T*m,d=f.f,hs={fx:{},_vt:'bolt'};lock(f,1.0);f.ic=Math.max(f.ic||0,.9);const tg=foeOf(f);if(!tg)return;const sx=f.x,sy=f.y-f.r,tx=tg.x,ty=tg.y-tg.r;
 pop(f.x,f.y-f.r-40,'GODSPEED','#bfe8ff',20);
 /* waypoints: a Z-shaped dash around the rival, then in for the claws */
 const wp=[[sx,sy],[tx-d*170,ty-70],[tx+d*150,ty+30],[tx-d*100,ty-20],[tx-d*(tg.r+44),ty]];
 add({dur:.95,dr:(cx,e,u,k)=>{const a=fade(k,.04,.35);add_(cx,1);const seg=Math.min(wp.length-1,Math.floor(u/.14)),p=Math.min(1,(u-seg*.14)/.14);
   for(let i=0;i<Math.min(wp.length-1,seg+1);i++){const q=i<seg?1:p;zig(cx,[wp[i],[wp[i][0]+(wp[i+1][0]-wp[i][0])*q,wp[i][1]+(wp[i+1][1]-wp[i][1])*q]],u,3.4,'#bfe8ff',i*7);zig(cx,[wp[i],[wp[i][0]+(wp[i+1][0]-wp[i][0])*q,wp[i][1]+(wp[i+1][1]-wp[i][1])*q]],u,1.4,'#ffffff',i*7+3);}
   for(let i=1;i<=seg&&i<wp.length;i++){ghost(cx,wp[i][0],wp[i][1],f.r*.9,'#9ad8ff',a*(.5-(seg-i)*.1));gl(cx,wp[i][0],wp[i][1],46,'#bfe8ff',a*.6)}}});
 wp.slice(1).forEach((p,i)=>after(f,.14*(i+1),()=>{const e=foeOf(f);if(!e)return;if(i<wp.length-2){hitAt(f,s,e.x,e.y-e.r,90,80,D*.12,120,.15,{hs});A.pt(e.x,e.y-e.r,'#bfe8ff',8,260,.4);shake(5)}
  else{f.x=cl(p[0],30,VW-30);f.f=sg(e.x-f.x)||f.f;hitAt(f,s,e.x,e.y-e.r,100,90,D*.52,560,.6,{hs,big:1});shake(16);
   add({x:e.x,y:e.y-e.r,dur:.5,dr:(cx,q,u,kk)=>{const pp=1-kk;add_(cx,1);for(let j=0;j<3;j++)slashLine(cx,q.x,q.y+(j-1)*16,90,-.5+j*.1,10,'#bfe8ff',pp);gl(cx,q.x,q.y,90*pp,'#ffffff',pp*.8);for(let j=0;j<5;j++)zbolt(cx,q.x,q.y,q.x+(R(j,1)-.5)*180,q.y+(R(j,2)-.5)*140,u,'#bfe8ff',2.4,j,12)}})}}));
});

reg('cm_whirlwind',(f,s,m)=>{const D=s.T*m,d=f.f,hs={fx:{},_vt:'bolt'};lock(f,2.2);f.ic=Math.max(f.ic||0,2.2);f.sa=Math.max(f.sa||0,2.2);const tg=foeOf(f);if(!tg)return;
 pop(f.x,f.y-f.r-44,'NARUKAMI!','#ffee70',22);const cxn=()=>{const e=foeOf(f);return e?e.x:tg.x},cyn=()=>{const e=foeOf(f);return e?e.y-e.r:tg.y-tg.r};const N=14,RR=140;
 const pos=i=>[cxn()+Math.cos(i*.9+.3)*RR*(1-i*.02),cyn()+Math.sin(i*.9+.3)*RR*.55*(1-i*.02)];
 /* a spinning cage of lightning orbits the rival, getting tighter */
 add({dur:1.5,dr:(cx,e,u,k)=>{const a=fade(k,.06,.2);add_(cx,1);gl(cx,f.x,f.y-f.r,60,'#9ad8ff',a*.5);const seg=Math.min(N,Math.floor(u/.09));for(let i=0;i<seg;i++){const p=pos(i),p2=pos(i+1);zig(cx,[p,p2],u,3,'#ffee70',i);zbolt(cx,p[0],p[1],cxn(),cyn(),u+i,'#9ad8ff',1.6,i,10);ghost(cx,p[0],p[1],f.r*.85,'#9ad8ff',a*.28*(1-(seg-i)/N))}
   const q=pos(Math.min(N-1,seg));ghost(cx,q[0],q[1],f.r,'#e8faff',a*.8);gl(cx,q[0],q[1],56,'#ffffff',a*.8)}});
 for(let i=0;i<N;i++)after(f,.09*(i+1),()=>{const e=foeOf(f);if(!e)return;const p=pos(i);f.x=cl(p[0],30,VW-30);f.f=sg(e.x-f.x)||f.f;hitAt(f,s,e.x,e.y-e.r,110,100,D*.036,70,.12,{hs});if(i%3===0)shake(5);A.pt(e.x,e.y-e.r,'#ffee70',6,240,.35)});
 /* Lightning Palm: he reappears in front of the rival, palm thrust, and the discharge strikes down through the body */
 after(f,1.5,()=>{const e=foeOf(f);if(!e||!alive(f))return;f.x=cl(e.x-sg(e.x-f.x)*(e.r+48),30,VW-30);f.f=sg(e.x-f.x)||f.f;const X=e.x,Y=e.y-e.r;shake(28);A.G.fl=Math.max(A.G.fl,.8);hitAt(f,s,X,Y,120,130,D*.5,860,1,{hs,big:1});pop(X,Y-80,'LIGHTNING PALM!','#ffffff',22);
  add({dur:.9,dr:(cx,q,u,k)=>{const p=1-k;add_(cx,1);gl(cx,X,Y,140*p+30,'#ffffff',p);for(let j=0;j<3;j++)zbolt(cx,X+(j-1)*18,-20,X+(R(j,5)-.5)*20,GY,u,j===1?'#ffffff':'#9ad8ff',7-j*2,j,18);for(let j=0;j<10;j++)zbolt(cx,X,Y,X+(R(j,1)-.5)*340,Y+(R(j,2)-.5)*240,u*2,'#bfe8ff',2.4,j,14);ringP(cx,X,Y,u*300,8*p+1,'#bfe8ff',p);ellRing(cx,X,GY,u*380,12+u*20,5*p+1,'#ffee70',p*.8)}})})});


/* ======================================================================================================================================
   GOJO  -  CURSED TECHNIQUE: BLUE (special) and HOLLOW PURPLE (ultimate)
   Canon: Blue (Lapse) is a point of infinite attraction: a small blue sphere that drags everything toward it. Purple fuses Blue and Red (repulsion) -
   the two orbs orbit, collide and annihilate into a violet sphere that erases everything in its path.
   ====================================================================================================================================== */
reg('cm_blue',(f,s,m)=>{const D=s.T*m,d=f.f,n=9,sp=split(D,n,2.4),hs={fx:{slow:1.2},_vt:'dark'};lock(f,1.35);f.sa=Math.max(f.sa||0,1.3);const tg=foeOf(f);
 pop(f.x,f.y-f.r-44,'CURSED TECHNIQUE…','#9fd8ff',16);const ox0=f.x+d*(f.r+30),oy=f.y-f.r*1.05;
 after(f,.35,()=>{pop(f.x+d*40,f.y-f.r-56,'LAPSE: BLUE!','#ffffff',22)});
 add({dur:1.45,dr:(cx,e,u,k)=>{const a=fade(k,.08,.12),tx=tg?cl(tg.x-d*40,60,VW-60):ox0+d*200,mv=ez(Math.min(1,Math.max(0,(u-.3)/.35))),X=ox0+(tx-ox0)*mv,Y=oy+((tg?tg.y-tg.r:oy)-oy)*mv,Rr=(8+Math.min(1,u/.3)*16)*(k>.8?(1-k)/.2*.8+.2:1);
   /* the pull: contracting rings and warped streaks around the sphere */
   add_(cx,0);for(let i=0;i<5;i++){const ph=((u*1.3+i/5)%1),rr=(1-ph)*150+Rr;cx.globalAlpha=a*(ph)*.9;cx.strokeStyle='#1a3aa8';cx.lineWidth=2.4;cx.beginPath();cx.ellipse(X,Y,rr,rr*.72,u*.6,0,TAU);cx.stroke()}
   for(let i=0;i<18;i++){const ph=((u*1.1+R(i,1))%1),an=R(i,2)*TAU+u*1.4*(1-ph),rr=(1-ph)*170+Rr*1.4;cx.globalAlpha=a*ph;disc(cx,X+Math.cos(an)*rr,Y+Math.sin(an)*rr*.75,2+(i%3),i%2?'#3a4a7a':'#1a2a5a',a*ph)}
   orbBody(cx,X,Y,Rr,u*2,a,'#d8f2ff','#3a8aff','#0a2a98');ellRing(cx,X,Y,Rr*2.1,Rr*.8,2.4,'#9fd8ff',a*.8);cx.globalAlpha=1}});
 after(f,.65,()=>{if(!alive(f))return;const tg2=foeOf(f);const X=tg2?cl(tg2.x-d*40,60,VW-60):ox0+d*200;
  add({dur:.9,x:X,dr:()=>{},up:(dt,e)=>{if(f.st>0||f.hp<=0){e.dead=1;return}for(const v of A.foes(f)){const dx=X-v.x;if(Math.abs(dx)<340&&Math.abs(dx)>6)v.x+=sg(dx)*Math.min(Math.abs(dx),dt*(260+Math.abs(dx)*1.2))}
   e.n=e.n||0;e.ac=(e.ac||0)+dt;while(e.ac>=.1&&e.n<n){e.ac-=.1;e.n++;const fin=e.n===n;hitAt(f,s,X,A.G?(f.y-f.r):0,90,170,fin?sp.fin:sp.dm,fin?560:40,fin?.5:.05,{hs,big:fin});if(fin){shake(18);burst(X,f.y-f.r,'#3a8aff',220,.6,{star:1})}}}})})});

const purpleOrb=(cx,x,y,R,u,a)=>{orbBody(cx,x,y,R,u,a,'#f0d8ff','#9a4aff','#3a0a8a');cx.globalAlpha=a;cx.fillStyle='#14041f';cx.beginPath();cx.arc(x,y,R*.42,0,TAU);cx.fill();cx.strokeStyle='#e0b0ff';cx.lineWidth=2;cx.beginPath();cx.arc(x,y,R*.44,0,TAU);cx.stroke();
 for(let i=0;i<4;i++){const an=u*3+i*TAU/4;bolt(cx,x+Math.cos(an)*R*.9,y+Math.sin(an)*R*.9,x+Math.cos(an)*R*1.45,y+Math.sin(an)*R*1.45,u,'#b46aff',2.6,i,9)}cx.globalAlpha=1};
reg('cm_purple',(f,s,m)=>{const D=s.T*m,d=f.f,hs={_vt:'dark'};lock(f,2.2);f.ic=Math.max(f.ic||0,2.2);f.sa=Math.max(f.sa||0,2.2);
 pop(f.x,f.y-f.r-48,'NINE ROPES… POLARIZED LIGHT…','#cfe8ff',14);after(f,.6,()=>pop(f.x+d*10,f.y-f.r-62,'HOLLOW TECHNIQUE:','#d8b8ff',16));
 const C=()=>({x:f.x+d*(f.r+70),y:f.y-f.r*1.1});
 /* Blue (left hand) and Red (right hand) orbit a shared centre, spiralling in faster until they collide */
 add({dur:1.25,dr:(cx,e,u,k)=>{const c=C(),q=Math.min(1,u/1.1),rad=70*(1-ez(q))+2,an=u*u*5+u*4,a=fade(k,.05,.04);
   for(const [off,c0,c1,c2] of[[0,'#d8f2ff','#3a8aff','#0a2a98'],[Math.PI,'#ffd8d8','#ff3a3a','#8a0a0a']]){const x=c.x+Math.cos(an+off)*rad,y=c.y+Math.sin(an+off)*rad*.7;
     add_(cx,0);for(let i=1;i<7;i++){const a2=an-i*.14+off;cx.globalAlpha=a*(1-i/7)*.5;disc(cx,c.x+Math.cos(a2)*rad,c.y+Math.sin(a2)*rad*.7,14-i,c1,a*(1-i/7)*.5)}orbBody(cx,x,y,16,u*3,a,c0,c1,c2)}
   if(q>.92){add_(cx,1);gl(cx,c.x,c.y,120,'#ffffff',(q-.92)/.08*.9);add_(cx,0)}}});
 after(f,1.15,()=>{if(!alive(f))return;shake(16);A.G.fl=Math.max(A.G.fl,.6);const c=C();pop(c.x,c.y-50,'PURPLE.','#e0b0ff',28);
  /* the violet sphere swells for a beat, then fires, erasing a wide swath */
  add({dur:.5,dr:(cx,e,u,k)=>{purpleOrb(cx,c.x,c.y,26+u*40,u,1-k*.3);ringP(cx,c.x,c.y,u*160,6*(1-k)+1,'#b46aff',1-k)}});
  after(f,.4,()=>{if(!alive(f))return;shake(14);const trail=[];
   mover(f,s,{x:c.x,y:c.y,vx:d*720,dur:1.5,r:62,flat:1.4,d:D*.82,kb:760,st:.8,pb:0,hsx:hs,big:1,
    fn:(e,dt)=>{trail.push([e.x,e.y,e.t||0]);if(trail.length>40)trail.shift()},
    dr:(cx,e,u,kk)=>{add_(cx,0);/* erased wake: dark violet band that fades behind the sphere */
      for(let i=0;i<trail.length;i++){const t=trail[i],q=i/trail.length;cx.globalAlpha=q*.55;cx.fillStyle='#1a0630';cx.beginPath();cx.ellipse(t[0],t[1]+6,34,48,0,0,TAU);cx.fill()}cx.globalAlpha=1;
      for(let i=0;i<8;i++){const q=R(i,Math.floor(u*20)),px=e.x-d*q*160;cx.fillStyle='#b46aff';cx.globalAlpha=.8;cx.fillRect(px,e.y+(R(i,3)-.5)*110,4,4)}cx.globalAlpha=1;
      purpleOrb(cx,e.x,e.y,60,u*2,1);ellRing(cx,e.x-d*30,e.y,30,78,3,'#e0b0ff',.7)},
    onHit:(e,v)=>{shake(30);A.G.fl=Math.max(A.G.fl,.7);hitAt(f,s,v.x,v.y-v.r,150,150,D*.18,600,.6,{hs,big:1});
     add({x:v.x,y:v.y-v.r,dur:1.0,dr:(cx,q,u,kk)=>{const p=1-kk;add_(cx,1);gl(cx,q.x,q.y,200*p+40,'#b46aff',p*.7);add_(cx,0);cx.globalAlpha=p;cx.fillStyle='#14041f';cx.beginPath();cx.arc(q.x,q.y,40+u*120,0,TAU);cx.fill();cx.globalAlpha=1;ringP(cx,q.x,q.y,40+u*130,8*p+1,'#c890ff',p);ringP(cx,q.x,q.y,u*340,5*p+1,'#ffffff',p*.8);ellRing(cx,q.x,GY,u*420,14+u*24,6*p+1,'#9a4aff',p*.8)}})}})})})});

/* ======================================================================================================================================
   DEKU  -  DETROIT SMASH (special) and MANCHESTER SMASH (ultimate)
   Canon: One For All crackles green-white lightning through his arm; the punch itself throws a column of pure air pressure ahead of the fist.
   Manchester Smash: a leaping, spinning strike - he corkscrews through the air wrapped in lightning, then drives the fist down.
   ====================================================================================================================================== */
const ofa=(cx,x,y,r,u,a,seed)=>{add_(cx,1);gl(cx,x,y,r*1.4,'#4aff7a',.4*a);add_(cx,0);for(let i=0;i<6;i++){const an=i*TAU/6+u*9;bolt(cx,x+Math.cos(an)*r*.3,y+Math.sin(an)*r*.3,x+Math.cos(an)*r*1.5,y+Math.sin(an)*r*1.5,u+seed,'#3aff6a',2.6,i+seed,8)}};
reg('cm_detroit',(f,s,m)=>{const D=s.T*m,d=f.f,hs={_vt:'fist'};lock(f,.95);f.sa=Math.max(f.sa||0,.8);pop(f.x,f.y-f.r-44,'ONE FOR ALL!','#7aff9a',18);
 add({dur:.3,dr:(cx,e,u,k)=>{const x=f.x-d*f.r*.7,y=f.y-f.r*.55;ofa(cx,x,y,18+u*50,u,1,1);add_(cx,0);for(let i=0;i<5;i++){const ang=-.9+i*.45;bolt(cx,f.x,f.y-f.r*.2,f.x+Math.cos(ang)*d*60,f.y-f.r*.2+Math.sin(ang)*60,u,'#3aff6a',2,i,6)}}});
 after(f,.3,()=>{if(!alive(f))return;shake(16);pop(f.x+d*40,f.y-f.r-54,'DETROIT SMASH!!','#ffffff',24);const x0=f.x+d*f.r*1.2,y0=f.y-f.r*.5;
  hitAt(f,s,f.x+d*(f.r+60),y0,90,60,D*.4,300,.3,{hs});
  mover(f,s,{x:x0,y:y0,vx:d*1050,dur:.85,r:56,flat:1.9,d:D*.6,kb:720,st:.5,pb:0,hsx:hs,big:1,
   dr:(cx,e,u,kk)=>{const an=d>0?0:Math.PI;add_(cx,0);/* pressure column: nested crescents + wind streaks + ripple discs */
     for(let i=4;i>=1;i--){cx.globalAlpha=.16*(5-i);crescent(cx,e.x-d*i*30,e.y,70-i*6,.34,an,'#b8ffcc',null)}cx.globalAlpha=1;crescent(cx,e.x,e.y,72,.4,an,'#e8fff0','#1f9d4a');crescent(cx,e.x+d*4,e.y,54,.3,an,'#ffffff',null);
     for(let i=0;i<9;i++){const yy=e.y+(i-4)*15,len=60+R(i,1)*90;L2(cx,e.x-d*14,yy,e.x-d*(14+len),yy,2.6,'#ffffff',.85);L2(cx,e.x-d*14,yy+1.5,e.x-d*(14+len),yy+1.5,1.2,'#3aff6a',.8)}
     add_(cx,1);ellRing(cx,e.x-d*26,e.y,18,72,4,'#caffd6',.7);cx.fillStyle='#caffd6';for(let i=0;i<6;i++)cx.fillRect(e.x-d*(30+R(i,Math.floor(u*20))*120),GY-4-R(i,5)*26,5,5);add_(cx,0)},
   onHit:(e,v)=>{shake(24);burst(v.x,v.y-v.r,'#4aff7a',200,.5,{star:1})}})})});

reg('cm_manchester',(f,s,m)=>{const D=s.T*m,d=f.f,hs={_vt:'fist'};lock(f,2.0);f.ic=Math.max(f.ic||0,2);f.sa=Math.max(f.sa||0,2);const tg=foeOf(f);if(!tg)return;
 pop(f.x,f.y-f.r-46,'ONE FOR ALL: FULL COWL 100%!','#7aff9a',15);
 const x0=f.x,y0=f.y-f.r;let tx=tg.x;
 /* phase 1: crouch + green-red lightning aura, ground cracks */
 add({dur:.6,dr:(cx,e,u,k)=>{ofa(cx,f.x,f.y-f.r,70+u*40,u,1,0);add_(cx,0);for(let i=0;i<4;i++){const sd=i<2?-1:1;bolt(cx,f.x,GY,f.x+sd*(40+i*30)*Math.min(1,u*3),GY,u,'#3aff6a',3,i,5)}ellRing(cx,f.x,GY,30+u*120,8+u*10,3,'#9affb4',.6*(1-k))}});
 /* phase 2: leaping spin - a corkscrew of lightning climbs to the apex above the rival */
 after(f,.6,()=>{if(!alive(f))return;const e=foeOf(f);tx=e?e.x:tx;shake(10);const sx=f.x,ex=cl(tx-d*60,40,VW-40);
  add({dur:.55,dr:(cx,q,u,kk)=>{const p=ez(u/.55),X=sx+(ex-sx)*p,Y=y0-Math.sin(p*Math.PI)*190-p*40;f.x=cl(X,30,VW-30);add_(cx,0);for(let i=0;i<18;i++){const t2=Math.max(0,p-i*.03),xx=sx+(ex-sx)*t2,yy=y0-Math.sin(t2*Math.PI)*190-t2*40,an=u*40-i*.7;ghost(cx,xx+Math.cos(an)*26,yy+Math.sin(an)*14,4.5,i%2?'#3aff6a':'#ff3a3a',(1-i/18)*.85)}
    ofa(cx,X,Y,54,u,1,3);ghost(cx,X,Y,f.r*.9,'#2a9a52',.75)}});
  /* phase 3: dive - the Manchester Smash lands */
  after(f,.55,()=>{const v=foeOf(f);if(!v)return;f.x=cl(v.x-sg(v.x-f.x||d)*(v.r+40),30,VW-30);f.f=sg(v.x-f.x)||f.f;const X=v.x,Y=v.y-v.r;shake(34);A.G.fl=Math.max(A.G.fl,.8);hitAt(f,s,X,Y,130,130,D,900,1,{hs,big:1});pop(X,Y-92,'MANCHESTER SMASH!!','#ffffff',24);
   add({dur:1.0,dr:(cq,q,u,kk)=>{const p=1-kk,cx=cq;add_(cx,1);gl(cx,X,Y,170*p+30,'#7aff9a',p*.7);add_(cx,0);
     /* radial lightning cracks across the ground and a green-white shock dome */
     for(let i=0;i<10;i++){const an=-Math.PI*(.05+i*.1);L2(cx,X,GY,X+Math.cos(an)*u*360*(i%2?1:-1)*(R(i,1)+.4),GY+Math.sin(an)*0+2,5*p+1,'#0e4a20',p);bolt(cx,X,Y,X+Math.cos(i*.7)*(60+u*260),Y+Math.sin(i*.9)*(40+u*150),u,'#3aff6a',3,i,12)}
     ringP(cx,X,Y,u*300,9*p+1,'#caffd6',p);ringP(cx,X,Y,u*180,5*p+1,'#ffffff',p);ellRing(cx,X,GY,u*440,16+u*24,7*p+1,'#4aff7a',p*.8)}})})})});

/* ======================================================================================================================================
   MINATO  -  FLYING RAIJIN + RASENGAN (special) and FLYING RAIJIN: ROUND SLASH (ultimate)
   Canon: tri-pronged kunai carrying his seal formula are thrown ahead; he can instantly appear at any of them in a flash of yellow light.
   ====================================================================================================================================== */
const kunai=(cx,x,y,ang,sz,a=1,glow=1)=>{cx.save();cx.translate(x,y);cx.rotate(ang);cx.globalAlpha=a;if(glow){add_(cx,1);gl(cx,0,0,sz*1.3,'#ffd020',.5*glow);add_(cx,0)}
 cx.fillStyle='#d8dde8';cx.strokeStyle='#15101a';cx.lineWidth=1.8;cx.beginPath();cx.moveTo(sz,0);cx.lineTo(sz*.15,-sz*.18);cx.lineTo(-sz*.3,-sz*.1);cx.lineTo(-sz*.3,sz*.1);cx.lineTo(sz*.15,sz*.18);cx.closePath();cx.fill();cx.stroke();
 cx.fillStyle='#b8bec8';for(const sd of[-1,1]){cx.beginPath();cx.moveTo(sz*.2,sd*sz*.12);cx.lineTo(-sz*.25,sd*sz*.42);cx.lineTo(-sz*.3,sd*sz*.12);cx.closePath();cx.fill();cx.stroke()}
 cx.strokeStyle='#15101a';cx.lineWidth=3;cx.beginPath();cx.moveTo(-sz*.3,0);cx.lineTo(-sz*.75,0);cx.stroke();cx.beginPath();cx.arc(-sz*.9,0,sz*.15,0,TAU);cx.stroke();
 cx.strokeStyle='#d02a2a';cx.lineWidth=1.4;cx.beginPath();cx.moveTo(sz*.5,0);cx.lineTo(sz*.1,0);cx.moveTo(sz*.35,-sz*.07);cx.lineTo(sz*.35,sz*.07);cx.stroke();cx.restore()};
const flash=(cx,x0,y0,x1,y1,w,a)=>{add_(cx,0);L2(cx,x0,y0,x1,y1,w*1.8,'#e08a10',a*.9);L2(cx,x0,y0,x1,y1,w,'#ffd020',a);L2(cx,x0,y0,x1,y1,w*.35,'#fff6c0',a);add_(cx,1);gl(cx,x1,y1,40*a+10,'#ffe060',a*.8);add_(cx,0)};
const rasengan=(cx,x,y,R,u,a)=>{orbBody(cx,x,y,R,u,a,'#e8fbff','#58c8ff','#1a6ac0');cx.strokeStyle='#ffffff';cx.lineWidth=2;for(let i=0;i<4;i++){cx.globalAlpha=a*.8;cx.beginPath();for(let j=0;j<=18;j++){const t=j/18,an=u*14+i*TAU/4+t*5.2,rr=R*t*.95;j?cx.lineTo(x+Math.cos(an)*rr,y+Math.sin(an)*rr):cx.moveTo(x,y)}cx.stroke()}cx.globalAlpha=1};
reg('cm_hiraishin',(f,s,m)=>{const D=s.T*m,d=f.f,hs={fx:{},_vt:'bolt'};lock(f,1.3);f.ic=Math.max(f.ic||0,1.1);const tg=foeOf(f);if(!tg)return;pop(f.x,f.y-f.r-42,'HIRAISHIN!','#ffe060',20);
 const kx=cl(tg.x-d*(tg.r+60),40,VW-40),ky=tg.y-tg.r*.2,ox=f.x,oy=f.y-f.r*.6;
 /* the marked kunai flies out and sticks in the ground in front of the rival */
 add({dur:.9,dr:(cx,e,u,k)=>{const p=ez(Math.min(1,u/.2)),X=ox+(kx-ox)*p,Y=oy+(GY-14-oy)*p*p;const a=fade(k,0,.25);if(u<.2)kunai(cx,X,Y,d>0?.6+u*20:Math.PI-.6-u*20,26,a);else{kunai(cx,kx,GY-14,d>0?1.1:Math.PI-1.1,26,a,1+Math.sin(u*30)*.3);add_(cx,0);ringP(cx,kx,GY-14,18+((u*60)%30),2.4,'#ffd020',a*.8)}}});
 after(f,.4,()=>{const e=foeOf(f);if(!e||!alive(f))return;const fx0=f.x,fy0=f.y-f.r;f.x=cl(kx,30,VW-30);f.f=sg(e.x-f.x)||f.f;shake(10);
  add({dur:.45,dr:(cx,q,u,k)=>{const a=1-k;flash(cx,fx0,fy0,f.x,f.y-f.r,14*a,a);ghost(cx,fx0,fy0,f.r*.9,'#ffe060',a*.5)}});
  /* Rasengan: the spinning sphere is driven into the rival */
  add({dur:.8,dr:(cx,q,u,k)=>{const a=fade(k,.05,.2),X=f.x+f.f*(f.r+14+Math.min(1,u/.3)*34),Y=f.y-f.r*.7;rasengan(cx,X,Y,12+Math.min(1,u/.3)*22,u,a)}});
  after(f,.32,()=>{const v=foeOf(f);if(!v)return;hitAt(f,s,v.x,v.y-v.r,110,100,D,700,.7,{hs,big:1});shake(24);A.G.fl=Math.max(A.G.fl,.5);pop(v.x,v.y-v.r-70,'RASENGAN!','#9ae0ff',22);
   add({x:v.x,y:v.y-v.r,dur:.8,dr:(cx,q,u,k)=>{const p=1-k;add_(cx,1);gl(cx,q.x,q.y,120*p+30,'#58c8ff',p*.8);add_(cx,0);for(let i=0;i<3;i++){cx.globalAlpha=p;cx.strokeStyle=i?'#58c8ff':'#ffffff';cx.lineWidth=5-i*1.5;cx.beginPath();for(let j=0;j<=40;j++){const t=j/40,an=u*12+t*TAU*2.4+i*2.1,rr=t*(110+u*90);j?cx.lineTo(q.x+Math.cos(an)*rr,q.y+Math.sin(an)*rr*.7):cx.moveTo(q.x,q.y)}cx.stroke()}cx.globalAlpha=1;ringP(cx,q.x,q.y,u*260,7*p+1,'#9ae0ff',p)}})})})});

reg('cm_roundslash',(f,s,m)=>{const D=s.T*m,d=f.f,hs={fx:{},_vt:'blade'};lock(f,2.3);f.ic=Math.max(f.ic||0,2.3);f.sa=Math.max(f.sa||0,2.3);const tg=foeOf(f);if(!tg)return;
 pop(f.x,f.y-f.r-46,'HIRAISHIN: …','#ffe060',18);const cxn=()=>{const e=foeOf(f);return e?e.x:tg.x},cyn=()=>{const e=foeOf(f);return e?e.y-e.r:tg.y-tg.r};
 /* seven marked kunai fly out and pin themselves in a ring (ground and air) around the rival */
 const N=7,mk2=[];for(let i=0;i<N;i++){const an=-Math.PI*.95+i*(Math.PI*.95*2/(N-1))*.5;mk2.push({an,rx:150+(i%2)*40})}
 const spot=i=>{const a=mk2[i].an,rr=mk2[i].rx;return[cl(cxn()+Math.cos(a)*rr,40,VW-40),cl(cyn()+Math.sin(a)*rr*.62,40,GY-14)]};
 add({dur:.8,dr:(cx,e,u,k)=>{for(let i=0;i<N;i++){const t0=i*.045,p=ez(Math.min(1,Math.max(0,(u-t0)/.16)));if(p<=0)continue;const sp2=spot(i),X=f.x+(sp2[0]-f.x)*p,Y=(f.y-f.r)+(sp2[1]-(f.y-f.r))*p;kunai(cx,X,Y,Math.atan2(sp2[1]-(f.y-f.r),sp2[0]-f.x),20,1,p>=1?1.2:.6);if(p>=1){add_(cx,0);ringP(cx,sp2[0],sp2[1],12+((u*50+i*7)%22),2,'#ffd020',.8)}}}});
 /* he appears at every kunai in turn: each arrival is a golden streak, a slash through the rival and an afterimage */
 for(let i=0;i<N;i++)after(f,.8+i*.14,()=>{const e=foeOf(f);if(!e||!alive(f))return;const sp2=spot(i),fx0=f.x,fy0=f.y-f.r;f.x=cl(sp2[0],30,VW-30);f.f=sg(e.x-f.x)||f.f;const ex=e.x,ey=e.y-e.r;
  hitAt(f,s,ex,ey,110,100,D*.09,140,.15,{hs});shake(8);A.pt(ex,ey,'#ffe060',8,260,.4);
  add({dur:.4,dr:(cx,q,u,k)=>{const p=1-k;flash(cx,fx0,fy0,sp2[0],sp2[1],12*p,p);add_(cx,0);slashLine(cx,ex,ey,110,Math.atan2(ey-sp2[1],ex-sp2[0])+.3*(i%2?1:-1),9,'#ffd020',p);ghost(cx,sp2[0],sp2[1],f.r*.9,'#ffe060',p*.45)}})});
 /* finale: Rasengan driven in from the last kunai */
 after(f,.8+N*.14+.1,()=>{const e=foeOf(f);if(!e||!alive(f))return;f.x=cl(e.x-sg(e.x-f.x||d)*(e.r+46),30,VW-30);f.f=sg(e.x-f.x)||f.f;
  add({dur:.55,dr:(cx,q,u,k)=>{rasengan(cx,f.x+f.f*(f.r+40),f.y-f.r*.7,30,u,fade(k,.05,.2))}});
  after(f,.25,()=>{const v=foeOf(f);if(!v)return;shake(30);A.G.fl=Math.max(A.G.fl,.8);hitAt(f,s,v.x,v.y-v.r,120,120,D*.37,860,1,{hs,big:1});pop(v.x,v.y-v.r-80,'ROUND SLASH!!','#ffe060',24);
   add({x:v.x,y:v.y-v.r,dur:1.0,dr:(cx,q,u,k)=>{const p=1-k;flash(cx,q.x-200*u,q.y-120*u,q.x+200*u,q.y+120*u,10*p,p);flash(cx,q.x+200*u,q.y-120*u,q.x-200*u,q.y+120*u,10*p,p);add_(cx,1);gl(cx,q.x,q.y,200*p+30,'#ffe060',p*.8);add_(cx,0);ringP(cx,q.x,q.y,u*320,8*p+1,'#ffd020',p);ellRing(cx,q.x,GY,u*420,14+u*24,6*p+1,'#fff0a0',p*.8)}})})})});

/* ======================================================================================================================================
   LUFFY  -  GOMU GOMU NO PISTOL (special) and GOMU GOMU NO ELEPHANT GUN (ultimate)
   Canon: the arm is pulled far behind (stretching rubber), then snaps forward with a fist that is not stretched at the end.
   Elephant Gun: Gear Third - he bites his thumb and inflates the arm; the huge fist is coated in black Armament Haki.
   ====================================================================================================================================== */
const rubber=(cx,x0,y0,x1,y1,w,col)=>{cx.lineCap='round';cx.strokeStyle='#15101a';cx.lineWidth=w+5;cx.beginPath();cx.moveTo(x0,y0);cx.lineTo(x1,y1);cx.stroke();cx.strokeStyle=col;cx.lineWidth=w;cx.beginPath();cx.moveTo(x0,y0);cx.lineTo(x1,y1);cx.stroke();cx.strokeStyle='#ffffff';cx.globalAlpha=.4;cx.lineWidth=w*.25;cx.beginPath();cx.moveTo(x0,y0-w*.22);cx.lineTo(x1,y1-w*.22);cx.stroke();cx.globalAlpha=1};
reg('cm_pistol',(f,s,m)=>{const D=s.T*m,d=f.f,hs={_vt:'fist'};lock(f,.85);f.sa=Math.max(f.sa||0,.7);pop(f.x,f.y-f.r-44,'GOMU GOMU NO…','#ffb0a0',18);
 /* wind-up: arm pulled straight back behind him, body twisted */
 add({dur:.3,dr:(cx,e,u,k)=>{const L=ez(u/.28)*190,y=f.y-f.r*.6;fistP(cx,f.x-d*(f.r*.5+L),y-6*u,26,-d,'#f0c8a0');add_(cx,0);for(let i=0;i<6;i++)L2(cx,f.x-d*(60+i*18),y-20+i*8,f.x-d*(120+i*18),y-20+i*8,2,'#ffffff',.6)}});
 after(f,.3,()=>{if(!alive(f))return;shake(14);pop(f.x+d*60,f.y-f.r-52,'PISTOL!!','#ffffff',26);const y=f.y-f.r*.6,L0=f.r*.7+330;
  add({dur:.5,dr:(cx,e,u,k)=>{const ext=u<.1?u/.1:u<.26?1:Math.max(0,1-(u-.26)/.2),L=L0*ext;if(L<6)return;const tx=f.x+d*(f.r*.5+L);fistP(cx,tx,y,34,d,'#f0c8a0');
    add_(cx,0);for(let i=0;i<7;i++){const yy=y+(i-3)*12;L2(cx,tx-d*20,yy,tx-d*(70+R(i,1)*90),yy,2.4,'#ffffff',.85*ext)}
    if(ext>.85){add_(cx,1);ringP(cx,tx+d*22,y,16+(1-ext)*80+u*40,4,'#ffffff',.9);gl(cx,tx+d*22,y,56,'#fff3b0',.6);add_(cx,0)}}});
  after(f,.1,()=>{hitAt(f,s,f.x+d*(f.r+190),f.y-f.r*.5,170,45,D,720,.6,{hs,big:1});shake(20)})})});

/* v3.1.5 ARMAMENT HAKI FIST: always a perfect circle - glossy black, with thin crimson lightning crawling over it and a dark red aura.  pw = 0..1 intensity */
const hakiJag=(cx,x0,y0,x1,y1,t,seed,w)=>{const n=7,dx=x1-x0,dy=y1-y0,L=Math.hypot(dx,dy)||1,nx=-dy/L,ny=dx/L;cx.beginPath();cx.moveTo(x0,y0);for(let i=1;i<n;i++){const u=i/n,o=(R(seed+i*7,Math.floor(t*14)+i)-.5)*L*.28;cx.lineTo(x0+dx*u+nx*o,y0+dy*u+ny*o)}cx.lineTo(x1,y1);cx.stroke()};
const hakiFist=(cx,x,y,Rr,d,t,pw,a)=>{pw=pw==null?1:pw;a=a==null?1:a;cx.save();
 let g=cx.createRadialGradient(x,y,Rr*.6,x,y,Rr*1.7);g.addColorStop(0,'rgba(255,30,50,'+(.32*pw*a)+')');g.addColorStop(1,'rgba(255,30,50,0)');cx.globalAlpha=1;cx.fillStyle=g;cx.beginPath();cx.arc(x,y,Rr*1.7,0,TAU);cx.fill();
 cx.globalAlpha=a;g=cx.createRadialGradient(x-d*Rr*.3,y-Rr*.34,Rr*.08,x,y,Rr);g.addColorStop(0,'#55556a');g.addColorStop(.35,'#1c1a26');g.addColorStop(1,'#050408');
 cx.fillStyle=g;cx.beginPath();cx.arc(x,y,Rr,0,TAU);cx.fill();cx.strokeStyle='#15101a';cx.lineWidth=Math.max(3,Rr*.05);cx.stroke();
 /* everything inside is clipped to the circle so the fist never changes shape */
 cx.save();cx.beginPath();cx.arc(x,y,Rr*.97,0,TAU);cx.clip();
 cx.globalAlpha=a*.55;cx.strokeStyle='#000';cx.lineWidth=Math.max(2,Rr*.04);for(let i=0;i<3;i++){const ky=y+(i-1)*Rr*.42;cx.beginPath();cx.arc(x+d*Rr*.62,ky,Rr*.2,Math.PI*.55,Math.PI*1.45,d<0);cx.stroke()}
 cx.globalCompositeOperation='lighter';cx.lineCap='round';const nb=Math.round(4+6*pw);
 for(let i=0;i<nb;i++){const an=R(i,3)*TAU+t*(i%2?.5:-.4),r0=Rr*(.15+R(i,5)*.5),an2=an+(R(i,9)-.5)*1.6,r1=Rr*(.75+R(i,11)*.25),fl=.5+.5*Math.sin(t*22+i*2.3);
  const x0=x+Math.cos(an)*r0,y0=y+Math.sin(an)*r0,x1=x+Math.cos(an2)*r1,y1=y+Math.sin(an2)*r1;
  cx.globalAlpha=a*(.35+.6*fl)*pw;cx.strokeStyle='#ff1a30';cx.lineWidth=Math.max(2.4,Rr*.05);hakiJag(cx,x0,y0,x1,y1,t,i*13,1);
  cx.globalAlpha=a*(.4+.6*fl)*pw;cx.strokeStyle='#ffc0c0';cx.lineWidth=Math.max(1,Rr*.018);hakiJag(cx,x0,y0,x1,y1,t,i*13,1)}
 cx.restore();
 /* soft gloss + a few arcs that leap off the surface */
 cx.globalAlpha=a*.5;cx.fillStyle='#8a8aa8';cx.beginPath();cx.ellipse(x-d*Rr*.3,y-Rr*.4,Rr*.34,Rr*.15,-.5*d,0,TAU);cx.fill();
 cx.globalCompositeOperation='lighter';cx.lineCap='round';for(let i=0;i<Math.round(3*pw);i++){const an=R(i,21)*TAU+t*3,x0=x+Math.cos(an)*Rr,y0=y+Math.sin(an)*Rr,L=Rr*(.35+.35*R(i,23)),x1=x0+Math.cos(an+.5)*L,y1=y0+Math.sin(an+.5)*L,fl=Math.sin(t*26+i*3)>-.2?1:.2;
  cx.globalAlpha=a*.85*fl*pw;cx.strokeStyle='#ff2a3a';cx.lineWidth=Math.max(2,Rr*.04);hakiJag(cx,x0,y0,x1,y1,t,i*5+40,1)}
 cx.restore()};
window.BBHF=hakiFist;
const hakiArm=(cx,x0,y,x1,w,d,Rr,a)=>{/* skin arm, with a black Haki sleeve creeping back from the fist */cx.save();cx.globalAlpha=a==null?1:a;rubber(cx,x0,y,x1,y,w,'#f0c8a0');const sl=Rr*(1.1+.3*Math.sin(x1*.02)),sx=x1-d*sl;cx.lineCap='round';cx.strokeStyle='#15101a';cx.lineWidth=w+5;cx.beginPath();cx.moveTo(sx,y);cx.lineTo(x1,y);cx.stroke();cx.strokeStyle='#14121c';cx.lineWidth=w;cx.beginPath();cx.moveTo(sx,y);cx.lineTo(x1,y);cx.stroke();cx.strokeStyle='#ff2a3a';cx.globalAlpha=(a==null?1:a)*.5;cx.lineWidth=2;hakiJag(cx,sx,y-w*.15,x1,y+w*.15,performance.now()/1000,3,1);cx.restore()};
reg('cm_elephant',(f,s,m)=>{const D=s.T*m,d=f.f,hs={_vt:'fist'};lock(f,1.7);f.ic=Math.max(f.ic||0,1.7);f.sa=Math.max(f.sa||0,1.7);pop(f.x,f.y-f.r-46,'GEAR THIRD!','#ffb0a0',22);
 /* bite the thumb, blow: the arm swells, the fist balloons and turns black with Haki */
 add({dur:.85,dr:(cx,e,u,k)=>{const q=Math.min(1,u/.82),p=ez(q),g=ez(ez(q)),y0=f.y-f.r*.6,k28=f.r/28,hx=f.x-d*(f.r+6*k28),hy=f.y-f.r+8*k28,fx=hx+(f.x-d*(f.r*.5+90)-hx)*p,y=hy+(y0-hy)*p,Rh=f.r*.31,R2=(Rh+(84-Rh)*g)*(1+.07*Math.sin(q*20)*(1-q)*Math.min(1,q*4)),a=fade(k,.02,.1);const tt=performance.now()/1000;
   /* the REAL left hand is the thing that grows: it is steered and resized through f.hov, and the Haki is painted onto that same hand by js/12 (f._hk) */
   const bk=ez(Math.max(0,(q-.1)/.5)),GG=A.G;f.hov={t:GG.t,p:[[fx,y,R2,-d]]};f._hk={t:GG.t,i:(-d<0?0:1),d:-d,pw:Math.max(0,(q-.15)/.85),bk:bk};
   if(q>.2&&q<.95){add_(cx,1);cx.globalAlpha=.35*Math.sin((q-.2)/.75*Math.PI);cx.strokeStyle='#ff2a3a';cx.lineWidth=3;cx.beginPath();cx.arc(fx,y,R2*(1.25+.5*(1-q)),0,TAU);cx.stroke();cx.globalAlpha=1;add_(cx,0)}}});
 after(f,.85,()=>{if(!alive(f))return;shake(24);pop(f.x+d*70,f.y-f.r-60,'ELEPHANT GUN!!','#ffffff',28);const y=f.y-f.r*.6,tg=foeOf(f),reach=Math.min(Math.abs((tg?tg.x:f.x+d*300)-f.x)+10,520);
  add({dur:.7,dr:(cx,e,u,k)=>{const ext=u<.14?u/.14:u<.4?1:Math.max(0,1-(u-.4)/.3),L=(reach)*ext,tx=f.x+d*(f.r*.5+L),R2=84,a=fade(k,0,.1);if(L<4)return;const tt=performance.now()/1000;{const GG=A.G;f.hov={t:GG.t,p:[[tx,y,R2,-d]]};f._hk={t:GG.t,i:(-d<0?0:1),d:d,pw:1,bk:1}}
    add_(cx,0);for(let i=0;i<8;i++){const yy=y+(i-3.5)*20;L2(cx,tx-d*70,yy,tx-d*(130+R(i,1)*120),yy,3,'#ffffff',.8*ext)}}});
  after(f,.1,()=>{const v=foeOf(f);hitAt(f,s,v?v.x:f.x+d*200,f.y-f.r*.5,120,100,D,980,1,{hs,big:1});shake(40);A.G.fl=Math.max(A.G.fl,.8);
   const X=v?v.x:f.x+d*200;add({dur:1,dr:(cx,e,u,k)=>{const p=1-k;add_(cx,1);gl(cx,X,y,150*p+40,'#ffffff',p*.7);add_(cx,0);ringP(cx,X,y,u*320,10*p+1,'#ffffff',p);ringP(cx,X,y,u*200,6*p+1,'#ff2a3a',p);ellRing(cx,X,GY,u*440,16+u*24,7*p+1,'#c8c8d8',p*.8);text(cx,'DON!!',X,y-110-u*30,52*(1+u*.3),'#ffd84a',p)}})})})});
const zbolt2=(cx,x0,y0,x1,y1,t,c,w,seed)=>{add_(cx,0);bolt(cx,x0,y0,x1,y1,t,'#2a0a10',w+2.5,seed,7);bolt(cx,x0,y0,x1,y1,t,c,w,seed,7)};


/* ============================================================== BATCH 2 MOVES ============================================================== */
/* ---- generic beam technique (charge -> release -> sustained beam -> finishing tick). Config c:
   words:[[t,'TEXT',size]], ch: charge seconds, hx/hy: charge-orb position (x in radii ahead of body, y in radii above feet), by: beam height (radii), W: beam half-width,
   cols:[halo,body], oc:[c0,c1,c2] orb colours, R: orb size, n: ticks, fin: finishing-tick multiplier, kb, L: max reach (px), lock, wc: word colour, rel: release shout, tail(cx,u,k,f,x0,y0,d) extra visuals ---- */
/* one source of truth for the hands and the beam (offsets from body centre f.y-f.r) */
/* ---- LINK MODE (v3.1.5): ONE geometry drives hands, orb and beam, so they can never drift apart.
   The hands cup the orb's rear flanks, the orb sits between them, the beam grows out of the orb's front and flares open like a nozzle. Hands are re-drawn on top of the energy. ---- */
const kGeo=(f,Ro,th,ly)=>{const d=f.f,r=f.r,hxo=r*(.75+.5*th),cy=f.y-f.r+r*(ly==null?.2:ly),hs=r*.2+Ro*.5;return{d,hx:f.x+d*hxo,cy,hs,hr:r*.27,ox:f.x+d*(hxo+Ro*.45),oy:cy}};
const kSet=(f,g)=>{f._link={x:g.hx-f.x,y:g.cy-(f.y-f.r),sp:g.hs,hr:g.hr,at:performance.now()}};
const kHands=(cx,f,g)=>{const t=A.RS[f.di]||{},sk=t.skin||t.light||'#fff';add_(cx,0);cx.globalAlpha=1;cx.fillStyle=sk;cx.strokeStyle='#15101a';cx.lineWidth=2.2;for(const sg2 of[-1,1]){cx.beginPath();cx.arc(g.hx,g.cy+sg2*g.hs,g.hr,0,TAU);cx.fill();cx.stroke()}};
/* tapered beam that starts inside the orb (width follows the orb, then flares to full width) */
const beamLinked=(cx,ox,oy,d,L,W,u,cols,Ro)=>{
 const ramp=Math.max(70,Ro*2.8),env=s=>.4+.6*ez(s/ramp),cap=W*.8,N=44;
 const hw=(s,k)=>{let h=W*k*env(s);if(s>L-cap){const q=(s-(L-cap))/cap;h*=Math.sqrt(Math.max(0,1-q*q))}return h};
 const band=(k,col,a,addv)=>{add_(cx,addv);cx.globalAlpha=a;cx.fillStyle=col;cx.beginPath();for(let i=0;i<=N;i++){const s=L*i/N;i?cx.lineTo(ox+d*s,oy-hw(s,k)):cx.moveTo(ox,oy-hw(0,k))}for(let i=N;i>=0;i--){const s=L*i/N;cx.lineTo(ox+d*s,oy+hw(s,k))}cx.closePath();cx.fill();cx.globalAlpha=1};
 band(1.15,cols[0],.12,1);band(.75,cols[0],.85,0);band(.475,cols[1],.95,0);band(.21,'#ffffff',1,0);add_(cx,1);
 cx.strokeStyle=cols[1];cx.lineWidth=2.2;for(const sgn of[-1,1]){cx.globalAlpha=.8;cx.beginPath();for(let i=0;i<=24;i++){const q=i/24,s=L*q;i?cx.lineTo(ox+d*s,oy+sgn*(hw(s,.82)+Math.sin(q*18-u*38+sgn)*W*.12*env(s))):cx.moveTo(ox,oy+sgn*hw(0,.82))}cx.stroke()}cx.globalAlpha=1;
 for(let i=0;i<9;i++){const q=((u*2.4+i/9)%1),s=L*q;ellRing(cx,ox+d*s,oy,W*.22,W*1.1*env(s),2.4,'#e8faff',.55*(1-q*.5))}
 for(let i=0;i<12;i++){const q=R(i,Math.floor(u*16))*L,py=oy+(R(i,7)-.5)*W*2.6*env(q);cx.fillStyle='#e8faff';cx.globalAlpha=.8;cx.fillRect(ox+d*q-1.5,py-1.5,3,3)}cx.globalAlpha=1;
 gl(cx,ox+d*L,oy,W*1.6,cols[0],.55);gl(cx,ox+d*L,oy,W*.8,'#ffffff',.8)};
const mkBeam=(c)=>(f,s,m)=>{const D=s.T*m,d=f.f,n=c.n||9,sp=split(D,n,c.fin||3),Rb=Math.max((c.W||30)*.62,(c.R||18)*.9);lock(f,c.lock||1.5);f.sa=Math.max(f.sa||0,c.lock||1.4);if(c.inv)f.ic=Math.max(f.ic||0,c.lock||1.4);
 (c.words||[]).forEach(w=>after(f,w[0],()=>pop(f.x+d*10,f.y-f.r-40-w[0]*28,w[1],c.wc||'#ffffff',w[2]||20)));
 add({dur:c.ch+.04,dr:(cx,e,u,k)=>{const q=Math.min(1,u/(c.ch-.04)),a=fade(k,.1,.14),Ro=c.link?5+q*(Rb-5):5+q*(c.R||18),g=c.link&&kGeo(f,Ro,Math.max(0,Math.min(1,(u-c.ch+.14)/.12)),c.ly);if(g)kSet(f,g);
   const hx=g?g.ox:f.x+d*f.r*(c.hx==null?-.15:c.hx),hy=g?g.oy:f.y-f.r*(c.hy==null?.35:c.hy);add_(cx,1);
   for(let i=0;i<10;i++){const px=f.x+(R(i,1)-.5)*f.r*2.6,ph=(u*2.2+R(i,2))%1;L2(cx,px,f.y+f.r*.2-ph*f.r*3.4,px,f.y+f.r*.2-ph*f.r*3.4-18,3,c.oc[0],a*(1-ph)*.8)}
   ellRing(cx,f.x,GY,24+q*90,5+q*8,3,c.oc[0],a*.5);add_(cx,0);
   for(let i=0;i<14;i++){const an=u*8+i*TAU/14,rr=(1-((u*1.7+i*.157)%1))*(76-q*24)+8+(g?Ro:0);L2(cx,hx+Math.cos(an)*rr,hy+Math.sin(an)*rr*.8,hx+Math.cos(an)*(rr-7),hy+Math.sin(an)*(rr-7)*.8,3.4,c.oc[1],a*.85);disc(cx,hx+Math.cos(an)*rr,hy+Math.sin(an)*rr*.8,1.7,'#ffffff',a)}
   orbBody(cx,hx,hy,Ro,u*2,a,c.oc[0],c.oc[1],c.oc[2]);if(g)kHands(cx,f,g)}});
 after(f,c.ch,()=>{if(!alive(f))return;shake(c.sh||12);if(c.rel)pop(f.x+d*20,f.y-f.r-52,c.rel,'#ffffff',c.relz||24);const g0=c.link&&kGeo(f,Rb,1,c.ly),x0=g0?g0.ox:f.x+d*f.r*.7,y0=g0?g0.oy:f.y-f.r*(c.by==null?.5:c.by),Lmax=Math.min(c.L||9999,d>0?VW-x0:x0),dur=c.dur||1.0;
  add({dur,dr:(cx,e,u,k)=>{const grow=Math.min(1,u/.1),sc=k>.82?(1-k)/.18:1,W=(c.W||30)*grow*sc+1,Lr=Math.min(Lmax,u*(c.sp||2800));if(W<2)return;
    const g=c.link&&kGeo(f,Rb,1,c.ly);if(g)kSet(f,g);
    if(g)beamLinked(cx,g.ox,g.oy,d,Lr,W,u,c.cols,Rb*Math.min(1,.6+grow*.4)*sc);else beamDraw(cx,x0,y0,d,Lr,W,u,c.cols,0);
    if(g){orbBody(cx,g.ox,g.oy,Math.max(3,Rb*Math.min(1,.6+grow*.4)*sc),u*3,1,c.oc[0],c.oc[1],c.oc[2]);kHands(cx,f,g)}const tg=foeOf(f);
    if(tg&&Math.abs(tg.x-x0)<Lr){const tx=tg.x;add_(cx,1);gl(cx,tx,y0,80+R(1,Math.floor(u*30))*40,'#ffffff',.5*(1-k*.4));for(let i=0;i<8;i++){const a2=i*TAU/8+u*3;L2(cx,tx,y0,tx+Math.cos(a2)*(60+R(i,3)*70),y0+Math.sin(a2)*(60+R(i,3)*70),3,c.cols[1],.7)}ellRing(cx,tx,GY,40+u*140,10+u*20,4,c.cols[1],.5*(1-k));add_(cx,0)}
    if(c.tail)c.tail(cx,u,k,f,x0,y0,d);add_(cx,0)},
   up:(dt,e)=>{if(f.st>0||f.hp<=0){e.dead=1;return}e.n=e.n||0;e.ac=(e.ac||0)+dt;const step=(dur*.72)/n;
    while(e.ac>=step&&e.n<n){e.ac-=step;e.n++;const fin=e.n===n,Lc=Math.min(Lmax,e.t*(c.sp||2800));hitAt(f,s,x0+d*Lc/2,y0,Lc/2+10,(c.W||30)*.9+8,fin?sp.fin:sp.dm,fin?(c.kb||620):70,fin?.5:.08,{hs:{fx:{}},big:fin});if(fin){shake(18);burst(x0+d*Math.min(Lmax,400),y0,c.cols[1],200,.6,{star:1})}}}})});
 };

/* ---- FRIEZA : Death Beam (special) / Supernova (ultimate) ---- */
reg('cm_deathbeam',(f,s,m)=>{const D=s.T*m,d=f.f,hs={fx:{},_vt:'beam'};lock(f,1.1);f.sa=Math.max(f.sa||0,1);pop(f.x,f.y-f.r-42,'DEATH BEAM','#ff7ad0',20);const fx0=()=>f.x+d*f.r*1.15,fy0=()=>f.y-f.r*.65;
 add({dur:.4,dr:(cx,e,u,k)=>{const q=Math.min(1,u/.34),X=fx0(),Y=fy0();add_(cx,1);gl(cx,X,Y,10+q*28,'#ff3aa8',.9);disc(cx,X,Y,2+q*4,'#ffffff',1);for(let i=0;i<6;i++){const a=u*9+i*1.05;L2(cx,X+Math.cos(a)*26*(1-q),Y+Math.sin(a)*26*(1-q),X,Y,2,'#ff9ae0',.8)}add_(cx,0)}});
 const offs=[-26,6,-8,14];offs.forEach((off,i)=>after(f,.36+i*.13,()=>{if(!alive(f))return;const tg=foeOf(f),X=fx0(),Y=fy0(),tx=tg?tg.x:X+d*500,ty=(tg?tg.y-tg.r:Y)+off,fin=i===offs.length-1;shake(fin?14:6);
  hitAt(f,s,(X+tx)/2+d*80,ty,Math.abs(tx-X)/2+120,24,fin?D*.37:D*.21,fin?520:80,fin?.5:.1,{hs,big:fin});
  add({dur:.28,dr:(cx,e,u,k)=>{const a=1-k,ex=d>0?VW:0;add_(cx,0);L2(cx,X,Y,ex,ty+(Y-ty)*.0,9*a+2,'#7a1a6a',a);L2(cx,X,Y,ex,ty,6*a+1.5,'#ff3aa8',a);L2(cx,X,Y,ex,ty,2.4*a,'#ffffff',a);add_(cx,1);gl(cx,X,Y,24*a+8,'#ff7ad0',a);if(tg)gl(cx,tx,ty,40*a+10,'#ff9ae0',a*.9);add_(cx,0)}})}));
});
const supernovaOrb=(cx,x,y,R,u,a)=>{add_(cx,1);gl(cx,x,y,R*2.2,'#ff3a5a',.4*a);add_(cx,0);const g=cx.createRadialGradient(x-R*.2,y-R*.2,R*.05,x,y,R);g.addColorStop(0,'#fff0e0');g.addColorStop(.3,'#ff9a6a');g.addColorStop(.7,'#d8244a');g.addColorStop(1,'#6a0a3a');cx.globalAlpha=a;cx.fillStyle=g;cx.beginPath();cx.arc(x,y,R,0,TAU);cx.fill();cx.strokeStyle='#2a0418';cx.lineWidth=Math.max(2,R*.045);cx.stroke();
 for(let i=0;i<6;i++){const an=u*2.6+i*1.05,r1=R*(.5+(i%3)*.15);cx.strokeStyle='#ffe0b0';cx.globalAlpha=a*.6;cx.lineWidth=2;cx.beginPath();cx.arc(x,y,r1,an,an+1.4);cx.stroke()}cx.globalAlpha=1;for(let i=0;i<8;i++){const an=u*3+i*TAU/8;bolt(cx,x+Math.cos(an)*R*.95,y+Math.sin(an)*R*.95,x+Math.cos(an)*R*1.45,y+Math.sin(an)*R*1.45,u,'#ff9ab0',2.4,i,8)}};
reg('cm_supernova',(f,s,m)=>{const D=s.T*m,d=f.f,hs={fx:{bn:2,bc:'#ff4a6a'},_vt:'fire'};lock(f,3.2);f.ic=Math.max(f.ic||0,3.2);f.sa=Math.max(f.sa||0,3.2);pop(f.x,f.y-f.r-52,'SUPERNOVA!','#ff9ab0',22);after(f,.9,()=>pop(f.x,f.y-f.r-64,'DIE, FOOL!','#ffd0d8',16));
 const bx=()=>f.x+d*6,by=()=>f.y-f.r-125;
 add({dur:2.0,dr:(cx,e,u,k)=>{const a=fade(k,.06,.08),q=ez(Math.min(1,u/1.7)),X=bx(),Y=by()-q*24,Rr=8+q*104;add_(cx,0);
   /* debris and ground dust pulled upward toward the growing sphere */
   for(let i=0;i<22;i++){const ph=((u*.8+R(i,1)*2)%1.2)/1.2,sx=f.x+(R(i,2)-.5)*520,sy=GY-2,x=sx+(X-sx)*ez(ph)*.5,y=sy+(Y+Rr-sy)*ez(ph);cx.globalAlpha=a*(1-ph);cx.fillStyle=i%2?'#5a4a5a':'#8a7a8a';cx.fillRect(x-2.5,y-2.5,5,5)}cx.globalAlpha=1;
   ellRing(cx,f.x,GY,40+q*220,8+q*14,4,'#ff9ab0',a*.5);supernovaOrb(cx,X,Y,Rr,u,a)}});
 after(f,2.05,()=>{if(!alive(f))return;const tg=foeOf(f),X0=bx(),Y0=by()-24,tx=tg?tg.x:cl(f.x+d*420,70,VW-70);shake(16);pop(f.x,f.y-f.r-60,'HAAAH!','#ffffff',24);
  add({dur:.8,dr:(cx,e,u,k)=>{const q=ez(Math.min(1,u/.62)),X=X0+(tx-X0)*q,Y=Y0+(GY-60-Y0)*q*q,Rr=112+q*20;add_(cx,0);for(let i=0;i<5;i++){const t2=Math.max(0,q-i*.06),xx=X0+(tx-X0)*t2,yy=Y0+(GY-60-Y0)*t2*t2;cx.globalAlpha=.25*(1-i/5);cx.fillStyle='#d8244a';cx.beginPath();cx.arc(xx,yy,Rr*.9,0,TAU);cx.fill()}cx.globalAlpha=1;supernovaOrb(cx,X,Y,Rr,u*2,1)}});
  after(f,.6,()=>{const t2=foeOf(f),X=t2?t2.x:tx;shake(40);A.G.fl=Math.max(A.G.fl,1);hitAt(f,s,X,GY-80,200,200,D*.7,980,1,{hs,big:1});
   add({dur:1.8,dr:(cx,e,u,k)=>{const p=1-k;add_(cx,1);gl(cx,X,GY-70,200+u*420,'#ffffff',Math.max(0,1-u*2)*.95);gl(cx,X,GY-70,140+u*300,'#ff5a6a',p*.8);add_(cx,0);
     /* expanding dome with a hard dark rim, then a mushroom cloud rising */
     cx.globalAlpha=p*.85;cx.fillStyle='#ff6a4a';cx.beginPath();cx.arc(X,GY,Math.min(330,u*500),Math.PI,TAU);cx.fill();cx.strokeStyle='#4a0a1a';cx.lineWidth=5;cx.stroke();cx.globalAlpha=p*.7;cx.fillStyle='#ffc08a';cx.beginPath();cx.arc(X,GY,Math.min(240,u*370),Math.PI,TAU);cx.fill();cx.globalAlpha=1;
     const rise=Math.min(1,u*1.2);cx.globalAlpha=p;cx.fillStyle='#4a2a3a';cx.fillRect(X-16*rise,GY-rise*190,32*rise,rise*190);cx.beginPath();cx.ellipse(X,GY-rise*200,70*rise+10,40*rise+8,0,0,TAU);cx.fill();cx.fillStyle='#ff9a6a';cx.beginPath();cx.ellipse(X,GY-rise*205,52*rise+8,28*rise+6,0,0,TAU);cx.fill();cx.globalAlpha=1;
     ringP(cx,X,GY-70,u*520,10*p+1,'#ffffff',p);ellRing(cx,X,GY,u*620,16+u*30,8*p+1,'#ff8a6a',p*.8)}});
   for(let i=1;i<=4;i++)after(f,i*.18,()=>{hitAt(f,s,X,GY-80,Math.min(330,i*100+160),200,D*.075,200,.2,{hs});shake(8)})})})});

/* ---- BROLY : Eraser Cannon (special) / Gigantic Omegastorm (ultimate) ---- */
reg('cm_eraser',mkBeam({words:[[0,'ERASER…',20],[.25,'CANNON!',22]],wc:'#b8ffa0',ch:.6,hx:.9,hy:.55,by:.55,R:24,W:32,cols:['#2aa83a','#98ff70'],oc:['#d8ffc8','#58e048','#0a6a1a'],n:9,fin:3,kb:760,rel:'ROOAAAR!!',dur:.95,lock:1.4}));
const greenOrb=(cx,x,y,R,u,a)=>{orbBody(cx,x,y,R,u,a,'#e8ffd8','#58e048','#0e6a1e')};
reg('cm_omegastorm',(f,s,m)=>{const D=s.T*m,d=f.f,hs={fx:{},_vt:'beam'};lock(f,3.0);f.ic=Math.max(f.ic||0,3);f.sa=Math.max(f.sa||0,3);const tg0=foeOf(f);if(!tg0)return;pop(f.x,f.y-f.r-52,'GIGANTIC…','#b8ffa0',20);const N=26;
 const ring=i=>{const a=i*TAU/N;return a};
 /* a halo of green ki orbs forms around his raised hand, spinning faster as it grows */
 add({dur:1.5,dr:(cx,e,u,k)=>{const a=fade(k,.05,.05),X=f.x,Y=f.y-f.r-60,spin=u*u*4+u*2;add_(cx,1);gl(cx,X,Y,70+u*50,'#58e048',.4*a);add_(cx,0);for(let i=0;i<N;i++){const t0=i*.035,p=ez(Math.min(1,Math.max(0,(u-t0)/.3)));if(p<=0)continue;const an=ring(i)+spin,rr=(36+(i%3)*22)*p+10;greenOrb(cx,X+Math.cos(an)*rr*1.7,Y+Math.sin(an)*rr*.5-(i%2?14:0),6+(i%3)*2.5,u*3,a)}
   greenOrb(cx,X,Y-18,10+u*14,u*2,a)}});
 after(f,1.55,()=>pop(f.x+d*20,f.y-f.r-72,'OMEGASTORM!!','#ffffff',26));
 /* release: the orbs streak out and rain down around the rival, each detonating */
 for(let i=0;i<N;i++)after(f,1.6+i*.05,()=>{if(!alive(f))return;const tg=foeOf(f),tx=(tg?tg.x:f.x+d*300)+(R(i,5)-.5)*260,ty=GY-10-R(i,6)*120,sx=f.x,sy=f.y-f.r-60,fin=i===N-1;
  add({dur:.55,dr:(cx,e,u,k)=>{const p=ez(Math.min(1,u/.3));if(u<.3){greenOrb(cx,sx+(tx-sx)*p,sy+(ty-sy)*p*p,9,u*6,1);add_(cx,0);L2(cx,sx+(tx-sx)*p,sy+(ty-sy)*p*p,sx+(tx-sx)*Math.max(0,p-.2),sy+(ty-sy)*Math.max(0,p-.2)**2,4,'#58e048',.6)}else{const q=(u-.3)/.25,aa=1-Math.min(1,q);add_(cx,1);gl(cx,tx,ty,50*q+20,'#98ff70',aa*.9);add_(cx,0);ringP(cx,tx,ty,10+q*60,4*aa+1,'#e8ffd8',aa);ringP(cx,tx,ty,6+q*36,3*aa+1,'#58e048',aa)}}});
  after(f,.3,()=>{hitAt(f,s,tx,ty,70,90,D*.022,150,.1,{hs});if(i%4===0)shake(6)})});
 /* finale: one giant omega blast */
 after(f,3.0-.05,()=>{const tg=foeOf(f);if(!tg||f.hp<=0)return;const X=tg.x;shake(36);A.G.fl=Math.max(A.G.fl,.9);hitAt(f,s,X,GY-80,170,180,D*.44,920,1,{hs,big:1});pop(X,GY-190,'GIGANTIC OMEGASTORM!!','#e8ffd8',24);
  add({dur:1.2,dr:(cx,e,u,k)=>{const p=1-k;add_(cx,1);gl(cx,X,GY-70,180+u*320,'#ffffff',Math.max(0,1-u*2.4));gl(cx,X,GY-70,140+u*260,'#58e048',p*.8);add_(cx,0);cx.globalAlpha=p*.8;cx.fillStyle='#58e048';cx.beginPath();cx.arc(X,GY,Math.min(300,u*480),Math.PI,TAU);cx.fill();cx.strokeStyle='#0a4a14';cx.lineWidth=5;cx.stroke();cx.globalAlpha=1;ringP(cx,X,GY-70,u*480,9*p+1,'#e8ffd8',p);ellRing(cx,X,GY,u*560,16+u*26,7*p+1,'#98ff70',p*.8)}})});
});

/* ---- GOHAN : Masenko (special) / Super Kamehameha (ultimate) ---- */
reg('cm_masenko',mkBeam({words:[[0,'MA…',20],[.18,'SEN…',20],[.34,'KO!',24]],wc:'#ffd890',ch:.62,hx:.15,hy:1.5,by:.95,R:20,W:26,cols:['#ff8a1a','#ffe070'],oc:['#fff0c0','#ffa828','#a8480a'],n:8,fin:3,kb:600,rel:'HAAAA!!',dur:.9,lock:1.4}));
reg('cm_superkame',mkBeam({link:1,words:[[0,'KA…',20],[.17,'ME…',20],[.34,'HA…',22],[.5,'ME…',24]],wc:'#bfe8ff',ch:.85,hx:-.15,hy:.35,by:.5,R:30,W:48,cols:['#3a8aff','#9ad8ff'],oc:['#e0f4ff','#4aa4ff','#1a4ac0'],n:12,fin:3,kb:900,rel:'HAAAAAA!!',relz:28,dur:1.5,lock:2.1,inv:1,sh:18,
 tail:(cx,u,k,f,x0,y0,d)=>{add_(cx,1);gl(cx,f.x,f.y-f.r*.6,70+Math.sin(u*40)*8,'#ffd84a',.45*(1-k*.5));for(let i=0;i<10;i++){const q=R(i,Math.floor(u*20)),px=x0+d*q*420;cx.fillStyle='#ffe070';cx.globalAlpha=.9;cx.fillRect(px,y0+(R(i,3)-.5)*130,4,4)}cx.globalAlpha=1}}));

/* ---- VEGETA : Galick Gun (special) / Final Flash (ultimate) ---- */
/* v3.1.5 VEGETA - GALICK GUN (special) and FINAL FLASH (ultimate).
   Shared pieces: a rising ki-flame aura, ground cracks with floating rubble, and a helix of sparks wrapped round the beam. */
const vFlame=(cx,x,y,r,u,a,c1,c2,n)=>{add_(cx,1);for(let i=0;i<n;i++){const sd=(i/(n-1))*2-1,bx=x+sd*r*.95,ph=(u*1.6+R(i,3))%1,h=r*(1.9+R(i,5)*1.7)*(1-Math.abs(sd)*.35),w=r*.2*(1-ph*.5),sw=Math.sin(u*9+i*1.9)*r*.18;
  const g=cx.createLinearGradient(0,y,0,y-h);g.addColorStop(0,c1);g.addColorStop(.55,c2);g.addColorStop(1,c2+'00');cx.globalAlpha=a*.5;cx.fillStyle=g;cx.beginPath();cx.moveTo(bx-w,y);cx.quadraticCurveTo(bx-w*.5+sw,y-h*.5,bx+sw*1.8,y-h);cx.quadraticCurveTo(bx+w*.5+sw,y-h*.5,bx+w,y);cx.closePath();cx.fill()}cx.globalAlpha=1;add_(cx,0)};
const vRubble=(cx,x,u,a,n,spread)=>{for(let i=0;i<n;i++){const ph=((u*.7+R(i,7))%1),rx=x+(R(i,8)-.5)*spread,ry=GY-4-ph*(70+R(i,9)*110),sz=3+R(i,10)*6;cx.globalAlpha=a*(1-ph*.6);cx.fillStyle=i%2?'#5a5048':'#8a8070';cx.strokeStyle='#241c18';cx.lineWidth=1.4;cx.beginPath();cx.moveTo(rx-sz,ry);cx.lineTo(rx-sz*.2,ry-sz);cx.lineTo(rx+sz,ry-sz*.3);cx.lineTo(rx+sz*.4,ry+sz*.8);cx.closePath();cx.fill();cx.stroke()}cx.globalAlpha=1};
const vCracks=(cx,x,u,a,col)=>{for(let i=0;i<8;i++){const sd=i<4?-1:1,L=(50+R(i,1)*130)*Math.min(1,u*2.4);cx.globalAlpha=a;cx.strokeStyle='#120a0a';cx.lineWidth=3.2;cx.beginPath();cx.moveTo(x,GY);cx.lineTo(x+sd*L*.4,GY+3+R(i,2)*3);cx.lineTo(x+sd*L,GY+2+R(i,3)*5);cx.stroke();cx.strokeStyle=col;cx.lineWidth=1.3;cx.stroke()}cx.globalAlpha=1};
const vHelix=(cx,x0,y0,d,Lr,W,u,c1,c2)=>{add_(cx,1);for(let sdx=0;sdx<2;sdx++){cx.strokeStyle=sdx?c2:c1;cx.lineWidth=3;cx.globalAlpha=.8;cx.beginPath();for(let j=0;j<=44;j++){const t=j/44,x=x0+d*Lr*t,y=y0+Math.sin(t*26-u*34+sdx*Math.PI)*W*.58*(1-t*.2);j?cx.lineTo(x,y):cx.moveTo(x,y)}cx.stroke()}cx.globalAlpha=1;add_(cx,0)};
reg('cm_galick',(f,s,m)=>{const d=f.f,PUR='#b050ff',LIL='#e6c8ff';lock(f,2.1);f.sa=Math.max(f.sa||0,2);pop(f.x,f.y-f.r-44,'GA-LICK…','#e0c0ff',22);after(f,.38,()=>pop(f.x,f.y-f.r-66,'GUN…','#e0c0ff',24));
 /* hands cupped at his hip, a violet sphere pulses between them, his aura boils and the ground cracks */
 add({dur:.86,dr:(cx,e,u,k)=>{const q=ez(Math.min(1,u/.7)),a=fade(k,.05,.01),Rr=4+q*30,hx=f.x-d*f.r*1.15,hy=f.y-f.r+f.r*.55;f._link={x:hx-f.x,y:hy-(f.y-f.r),sp:Rr*.8+f.r*.2,hr:f.r*.3,at:performance.now()};
   vCracks(cx,f.x,u,a,PUR);vFlame(cx,f.x,GY,f.r*1.15,u,a*(.4+.6*q),'#7a2ae0',PUR,8);vRubble(cx,f.x,u,a,10,f.r*7);ellRing(cx,f.x,GY,30+q*100,6+q*9,3,LIL,a*.55);
   add_(cx,1);for(let i=0;i<12;i++){const an=u*9+i*TAU/12,rr=(1-((u*1.8+i*.083)%1))*(70-q*20)+Rr*.8;L2(cx,hx+Math.cos(an)*rr,hy+Math.sin(an)*rr*.85,hx+Math.cos(an)*(rr-8),hy+Math.sin(an)*(rr-8)*.85,3.2,LIL,a*.85)}add_(cx,0);
   orbBody(cx,hx,hy,Rr,u*2.4,a,'#fff2ff',PUR,'#4a14a0');
   add_(cx,0);for(let i=0;i<4;i++)bolt(cx,f.x+(R(i,1)-.5)*f.r*2.4,f.y-f.r*(.2+R(i,2)*1.8),f.x+(R(i,3)-.5)*f.r*3,f.y-f.r*(.2+R(i,4)*1.8),u,'#d8a0ff',2.2,i,6)}});
 after(f,.8,()=>{if(!alive(f))return;shake(10);mkBeam({link:1,words:[[0,'FIRE!!',28]],wc:'#ffffff',ch:.2,R:26,W:40,cols:['#7a2ae0','#e0b8ff'],oc:['#fff2ff',PUR,'#4a14a0'],n:9,fin:3,kb:700,dur:1.0,lock:1.3,sh:16,
  tail:(cx,u,k,ff,x0,y0,dd)=>{const sc=k>.82?(1-k)/.18:1,Lr=Math.min(Math.min(d>0?VW-x0:x0,u*2800),9999);vHelix(cx,x0,y0,dd,Lr,40*sc,u,'#f0d8ff','#a050ff');add_(cx,1);gl(cx,x0,y0,60*sc+20,'#e6c8ff',.6*sc);add_(cx,0)}})(f,s,m)})});
reg('cm_finalflash',(f,s,m)=>{const d=f.f,GOLD='#ffd030',PALE='#fff6b0';lock(f,2.6);f.ic=Math.max(f.ic||0,2.6);f.sa=Math.max(f.sa||0,2.6);pop(f.x,f.y-f.r-46,'FINAL…','#fff0a0',24);after(f,.55,()=>pop(f.x,f.y-f.r-70,'FLASH!!','#fff0a0',30));
 /* both arms thrown forward, palms open: the aura erupts gold, the screen shudders, light collects between his hands */
 add({dur:1.08,dr:(cx,e,u,k)=>{const q=ez(Math.min(1,u/.9)),a=fade(k,.05,.01),Rr=5+q*(30),ox=f.x+d*f.r*1.7,oy=f.y-f.r*.85;f._link={x:d*f.r*1.5,y:-f.r*.1,sp:f.r*.34+Rr*.3,hr:f.r*.3,at:performance.now()};
   vCracks(cx,f.x,u,a,GOLD);vFlame(cx,f.x,GY,f.r*1.45,u,a*(.5+.5*q),'#f08a10',GOLD,11);vRubble(cx,f.x,u,a,16,f.r*9);
   for(let i=0;i<3;i++){const p2=((u*1.4+i/3)%1);ellRing(cx,f.x,GY,20+p2*220,5+p2*20,3,PALE,a*(1-p2)*.6)}
   add_(cx,1);gl(cx,f.x,f.y-f.r,f.r*3+q*60,GOLD,.35*a);for(let i=0;i<14;i++){const an=u*7+i*TAU/14,rr=(1-((u*1.6+i*.07)%1))*(90-q*30)+Rr;L2(cx,ox+Math.cos(an)*rr,oy+Math.sin(an)*rr*.8,ox+Math.cos(an)*(rr-8),oy+Math.sin(an)*(rr-8)*.8,3.4,PALE,a*.85)}add_(cx,0);
   orbBody(cx,ox,oy,Rr,u*3,a,'#ffffff',GOLD,'#c07800');
   add_(cx,0);for(let i=0;i<5;i++)bolt(cx,f.x+(R(i,1)-.5)*f.r*2.6,f.y-f.r*(R(i,2)*2),f.x+(R(i,3)-.5)*f.r*3.4,f.y-f.r*(R(i,4)*2),u,'#fff0a0',2.4,i,6)}});
 after(f,1.0,()=>{if(!alive(f))return;shake(24);A.G.fl=Math.max(A.G.fl,.5);mkBeam({link:1,words:[[0,'FINAL FLASH!!',30]],wc:'#ffffff',ch:.22,R:40,W:76,cols:['#f0a010','#fff4b0'],oc:['#ffffff',GOLD,'#c07800'],n:12,fin:3.2,kb:980,dur:1.5,lock:1.9,sh:26,inv:1,
  tail:(cx,u,k,ff,x0,y0,dd)=>{const sc=k>.82?(1-k)/.18:1,Lr=Math.min(d>0?VW-x0:x0,u*2800);vHelix(cx,x0,y0,dd,Lr,76*sc,u,'#ffffff',GOLD);add_(cx,1);gl(cx,x0,y0,110*sc+30,'#fff0a0',.6*sc);for(let i=0;i<10;i++){const an=i*TAU/10+u*3;L2(cx,x0,y0,x0+Math.cos(an)*(120+R(i,1)*160)*sc,y0+Math.sin(an)*(120+R(i,1)*160)*sc,3,'#fff6c0',.55*sc)}add_(cx,0);
   const tg=foeOf(ff);if(tg&&Math.abs(tg.x-x0)<Lr){const X=tg.x;add_(cx,1);gl(cx,X,y0,170*sc+40,'#fff6c0',.7*sc);ringP(cx,X,y0,40+u*260,8*sc+1,'#ffe060',.8*sc);add_(cx,0)}}})(f,s,m)})});

/* ---- TRUNKS : Burning Attack (special) / Heat Dome Attack (ultimate) ---- */
reg('cm_burning',mkBeam({link:1,words:[[0,'BURNING…',20],[.3,'ATTACK!',24]],wc:'#ffd890',ch:.62,hx:.55,hy:.55,by:.55,R:24,W:30,cols:['#f08a14','#ffe070'],oc:['#fff3c0','#ffb82a','#b85a08'],n:9,fin:3,kb:640,rel:'HAAA!!',dur:.95,lock:1.4}));
reg('cm_heatdome',(f,s,m)=>{const D=s.T*m,d=f.f,hs={fx:{bn:2,bc:'#ffb02e'},_vt:'fire'};lock(f,2.6);f.ic=Math.max(f.ic||0,2.6);f.sa=Math.max(f.sa||0,2.6);pop(f.x,f.y-f.r-50,'HEAT DOME…','#ffd890',20);const bx=()=>f.x,by=()=>f.y-f.r-110;
 add({dur:1.4,dr:(cx,e,u,k)=>{const a=fade(k,.06,.06),q=ez(Math.min(1,u/1.25)),X=bx(),Y=by()-q*10,Rr=6+q*58;for(let i=0;i<24;i++){const ph=((u*1.1+R(i,1)*2)%1.3)/1.3,an=R(i,2)*TAU,rr=(1-ph)*(190+R(i,3)*70)+Rr,x=X+Math.cos(an)*rr,y=Y+Math.sin(an)*rr*.7;add_(cx,0);L2(cx,x,y,x+(X-x)*.12,y+(Y-y)*.12,3.4,'#e07a10',a*(ph));disc(cx,x,y,2,'#ffe070',a*ph)}orbBody(cx,X,Y,Rr,u*2,a,'#fff6d0','#ffc02a','#c05a08')}});
 after(f,1.45,()=>{if(!alive(f))return;const tg=foeOf(f);const X=tg?tg.x:cl(f.x+d*360,100,VW-100);shake(16);pop(f.x,f.y-f.r-60,'ATTACK!!','#ffffff',26);const X0=bx(),Y0=by();
  add({dur:.5,dr:(cx,e,u,k)=>{const q=ez(u/.45),x=X0+(X-X0)*q,y=Y0+(GY-150-Y0)*q;orbBody(cx,x,y,64-q*20,u*3,1,'#fff6d0','#ffc02a','#c05a08')}});
  after(f,.45,()=>{const t2=foeOf(f),CX=t2?t2.x:X;shake(26);
   /* a hemispherical dome of golden energy swells outward from the impact: rays, rim and rising sparks */
   add({dur:1.6,dr:(cx,e,u,k)=>{const p=1-k,Rr=Math.min(300,40+u*420);add_(cx,0);const g=cx.createRadialGradient(CX,GY,Rr*.1,CX,GY,Rr);g.addColorStop(0,'rgba(255,248,210,.95)');g.addColorStop(.6,'rgba(255,190,50,.6)');g.addColorStop(1,'rgba(220,110,10,.25)');cx.globalAlpha=Math.min(1,p*1.4);cx.fillStyle=g;cx.beginPath();cx.arc(CX,GY,Rr,Math.PI,TAU);cx.fill();cx.strokeStyle='#8a3a04';cx.lineWidth=5;cx.stroke();cx.strokeStyle='#fff0a0';cx.lineWidth=2.4;cx.beginPath();cx.arc(CX,GY,Rr*.9,Math.PI,TAU);cx.stroke();cx.globalAlpha=1;
     for(let i=0;i<14;i++){const an=-Math.PI*(.04+i*.07);L2(cx,CX,GY,CX+Math.cos(an)*Rr,GY+Math.sin(an)*Rr,3,'#fff0a0',p*.7)}add_(cx,1);gl(cx,CX,GY-40,Rr*.8,'#ffe070',p*.5);for(let i=0;i<16;i++){const px=CX+(R(i,1)-.5)*Rr*1.8,py=GY-((u*120+R(i,2)*160)%(Rr*.8));cx.fillStyle='#ffe070';cx.globalAlpha=p;cx.fillRect(px,py,4,4)}cx.globalAlpha=1;add_(cx,0)}});
   for(let i=0;i<7;i++)after(f,i*.1,()=>{const fin=i===6;hitAt(f,s,CX,GY-60,fin?300:150+i*28,fin?240:180,fin?D*.36:D*.107,fin?900:120,fin?1:.12,{hs,big:fin});shake(fin?34:8)})})})});


/* ---- NARUTO (RASEN) : Rasengan with a shadow clone (special) / Wind Release: Rasenshuriken (ultimate) ---- */
const smoke=(cx,x,y,u,a)=>{add_(cx,0);for(let i=0;i<9;i++){const an=i*TAU/9,rr=u*70,r=14+u*20;cx.globalAlpha=a*(1-u)*.9;cx.fillStyle='#f0f0f4';cx.beginPath();cx.arc(x+Math.cos(an)*rr,y+Math.sin(an)*rr*.8,r,0,TAU);cx.fill();cx.strokeStyle='#8a8a98';cx.lineWidth=2;cx.stroke()}cx.globalAlpha=1};
reg('cm_naruto_rasengan',(f,s,m)=>{const D=s.T*m,d=f.f,hs={fx:{},_vt:'wind'};lock(f,1.35);f.sa=Math.max(f.sa||0,1.2);const tg=foeOf(f);if(!tg)return;pop(f.x,f.y-f.r-44,'KAGE BUNSHIN!','#ffb050',18);
 const cl0={x:f.x-d*50,y:f.y};
 /* a shadow clone pops into existence beside him and the two spin the sphere together */
 add({dur:.9,dr:(cx,e,u,k)=>{const a=fade(k,.05,.15);if(u<.25)smoke(cx,cl0.x,cl0.y-f.r,u/.25,1);if(u>.05)ghost(cx,cl0.x,cl0.y-f.r,f.r*.95,'#ffb050',a*.8);const X=f.x+d*(f.r+22),Y=f.y-f.r*.7,q=Math.min(1,u/.6);rasengan(cx,X,Y,6+q*26,u,a);
   add_(cx,1);for(let i=0;i<8;i++){const an=u*10+i*TAU/8;disc(cx,X+Math.cos(an)*(24+q*10),Y+Math.sin(an)*(24+q*10),2,'#ffb050',a)}add_(cx,0)}});
 after(f,.55,()=>{const e=foeOf(f);if(!e||!alive(f))return;const x0=f.x,x1=cl(e.x-sg(e.x-f.x||d)*(e.r+40),30,VW-30);f.x=x1;f.f=sg(e.x-f.x)||f.f;pop(f.x,f.y-f.r-56,'RASENGAN!','#9ae0ff',24);shake(10);
  add({dur:.4,dr:(cx,q,u,k)=>{const a=1-k;add_(cx,0);for(let i=0;i<6;i++){const t=i/5;L2(cx,x0+(x1-x0)*t,f.y-f.r*(1-.2*Math.sin(t*3)),x0+(x1-x0)*t-d*30,f.y-f.r,3,'#ffb050',a*.6)}L2(cx,x0,f.y-f.r,x1,f.y-f.r,8*a,'#ffffff',a*.7)}});
  add({dur:.6,dr:(cx,q,u,k)=>{rasengan(cx,f.x+f.f*(f.r+30),f.y-f.r*.7,34,u,fade(k,.04,.25))}});
  after(f,.22,()=>{const v=foeOf(f);if(!v)return;shake(26);A.G.fl=Math.max(A.G.fl,.5);hitAt(f,s,v.x,v.y-v.r,120,110,D,740,.7,{hs,big:1});
   add({x:v.x,y:v.y-v.r,dur:.9,dr:(cx,q,u,k)=>{const p=1-k;add_(cx,1);gl(cx,q.x,q.y,130*p+30,'#58c8ff',p*.8);add_(cx,0);for(let i=0;i<3;i++){cx.globalAlpha=p;cx.strokeStyle=i?'#58c8ff':'#ffffff';cx.lineWidth=5-i*1.5;cx.beginPath();for(let j=0;j<=40;j++){const t=j/40,an=u*12+t*TAU*2.4+i*2.1,rr=t*(120+u*90);j?cx.lineTo(q.x+Math.cos(an)*rr,q.y+Math.sin(an)*rr*.7):cx.moveTo(q.x,q.y)}cx.stroke()}cx.globalAlpha=1;ringP(cx,q.x,q.y,u*280,7*p+1,'#9ae0ff',p)}})})})});
const rasenshuriken=(cx,x,y,R,u,a,spin)=>{/* Rasengan core with four wind-chakra blades and a thin white ring */
 orbBody(cx,x,y,R*.55,u*3,a,'#e8fbff','#58c8ff','#1a6ac0');for(let i=0;i<4;i++){const an=spin+i*Math.PI/2;cx.save();cx.translate(x,y);cx.rotate(an);cx.globalAlpha=a;cx.fillStyle='#f0f8ff';cx.beginPath();cx.moveTo(R*.3,-R*.12);cx.quadraticCurveTo(R*1.1,-R*.55,R*1.3,R*.05);cx.quadraticCurveTo(R*.8,-R*.1,R*.3,R*.14);cx.closePath();cx.fill();cx.strokeStyle='#2a6ac0';cx.lineWidth=2.4;cx.stroke();cx.restore()}
 cx.globalAlpha=a*.7;cx.strokeStyle='#ffffff';cx.lineWidth=2;cx.beginPath();cx.arc(x,y,R*.78,spin,spin+4.2);cx.stroke();cx.globalAlpha=1};
reg('cm_rasenshuriken',(f,s,m)=>{const D=s.T*m,d=f.f,hs={fx:{},_vt:'wind'};lock(f,2.3);f.ic=Math.max(f.ic||0,2.3);f.sa=Math.max(f.sa||0,2.3);pop(f.x,f.y-f.r-48,'FŪTON…','#bfe8ff',18);
 /* he forms a Rasengan, a clone folds wind chakra into it, and the blades unfold */
 add({dur:1.1,dr:(cx,e,u,k)=>{const a=fade(k,.05,.08),X=f.x+d*(f.r+18),Y=f.y-f.r*1.05,q=ez(Math.min(1,u/.9));smoke(cx,f.x-d*56,f.y-f.r,Math.min(1,u/.25),1);if(u>.05)ghost(cx,f.x-d*56,f.y-f.r,f.r*.9,'#ffb050',a*.7);
   add_(cx,0);for(let i=0;i<12;i++){const ph=((u*1.4+i/12)%1),an=i*TAU/12+u*6,rr=(1-ph)*70+10;L2(cx,X+Math.cos(an)*rr,Y+Math.sin(an)*rr,X+Math.cos(an)*(rr-9),Y+Math.sin(an)*(rr-9),3,'#ffffff',a*ph)}rasenshuriken(cx,X,Y,10+q*30,u,a,u*14)}});
 after(f,1.1,()=>pop(f.x+d*30,f.y-f.r-60,'RASENSHURIKEN!!','#ffffff',26));
 after(f,1.15,()=>{if(!alive(f))return;shake(14);const X0=f.x+d*(f.r+18),Y0=f.y-f.r*1.05;
  mover(f,s,{x:X0,y:Y0,vx:d*640,dur:2.0,r:56,flat:1.3,d:D*.3,kb:300,st:.3,pb:0,hsx:hs,stop:1,
   dr:(cx,e,u,kk)=>{add_(cx,0);for(let i=0;i<7;i++){const q=i/7;L2(cx,e.x-d*(30+q*120),e.y+(i-3)*9,e.x-d*(60+q*160),e.y+(i-3)*9,2.4,'#ffffff',.8*(1-q))}rasenshuriken(cx,e.x,e.y,56,u,1,u*30)},
   onHit:(e,v)=>{shake(20);const X=v.x,Y=v.y-v.r;pop(X,Y-80,'SAGE ART…','#bfe8ff',16);
    /* the sphere detonates into a storm of microscopic wind blades */
    add({dur:1.6,dr:(cx,q,u,k)=>{const p=1-k,Rr=Math.min(190,40+u*300);add_(cx,1);gl(cx,X,Y,Rr*1.2,'#bfe8ff',p*.6);add_(cx,0);cx.globalAlpha=p*.35;cx.fillStyle='#e8fbff';cx.beginPath();cx.arc(X,Y,Rr,0,TAU);cx.fill();cx.globalAlpha=p;cx.strokeStyle='#58a8e8';cx.lineWidth=3;cx.stroke();
      for(let i=0;i<22;i++){const an=i*TAU/22+u*5,r1=Rr*(.3+R(i,2)*.7);slashLine(cx,X+Math.cos(an)*r1*.5,Y+Math.sin(an)*r1*.5,26+R(i,3)*30,an+1.2,4,i%2?'#ffffff':'#58c8ff',p*.9)}cx.globalAlpha=1;ringP(cx,X,Y,u*300,6*p+1,'#ffffff',p)}});
    for(let i=1;i<=8;i++)after(f,i*.12,()=>{const fin=i===8;hitAt(f,s,X,Y,fin?210:120+i*10,fin?190:130,fin?D*.3:D*.0575,fin?840:60,fin?1:.1,{hs,big:fin});shake(fin?30:6)})}})});
});

/* ---- MADARA : Katon: Gokakyu no Jutsu (special) / Tengai Shinsei (ultimate) ---- */
const lava=(cx,x,y,R,u,a)=>{add_(cx,1);gl(cx,x,y,R*2,'#ff6a1a',.5*a);add_(cx,0);const g=cx.createRadialGradient(x-R*.2,y-R*.2,R*.05,x,y,R);g.addColorStop(0,'#fff3a0');g.addColorStop(.4,'#ff9a20');g.addColorStop(.8,'#e0340a');g.addColorStop(1,'#6a0e04');cx.globalAlpha=a;cx.fillStyle=g;cx.beginPath();
 for(let i=0;i<=24;i++){const an=i*TAU/24,rr=R*(1+.1*Math.sin(an*5+u*14)+.05*Math.sin(an*9-u*20));i?cx.lineTo(x+Math.cos(an)*rr,y+Math.sin(an)*rr):cx.moveTo(x+Math.cos(an)*rr,y+Math.sin(an)*rr)}cx.closePath();cx.fill();cx.strokeStyle='#3a0804';cx.lineWidth=Math.max(2,R*.05);cx.stroke();
 for(let i=0;i<5;i++){const an=u*3+i*1.26;cx.strokeStyle='#ffe070';cx.globalAlpha=a*.7;cx.lineWidth=2.4;cx.beginPath();cx.arc(x,y,R*(.35+i*.1),an,an+1.2);cx.stroke()}cx.globalAlpha=1};
reg('cm_gokakyu',(f,s,m)=>{const D=s.T*m,d=f.f,hs={fx:{bn:3,bc:'#ff6a1a'},_vt:'fire'};lock(f,1.4);f.sa=Math.max(f.sa||0,1.3);pop(f.x,f.y-f.r-44,'KATON…','#ffa050',18);
 /* hand seals (snake, ram, monkey, boar, horse, tiger) as flashing glyph rings, then a deep inhale */
 add({dur:.62,dr:(cx,e,u,k)=>{const a=fade(k,.05,.12),X=f.x+d*(f.r+18),Y=f.y-f.r*.7;add_(cx,0);for(let i=0;i<6;i++){const t0=i*.07;if(u<t0)continue;const an=i*TAU/6;cx.globalAlpha=a*Math.max(0,1-(u-t0)*2);cx.strokeStyle='#e8a050';cx.lineWidth=2.4;cx.beginPath();cx.arc(f.x+Math.cos(an)*28,f.y-f.r+Math.sin(an)*28,6,0,TAU);cx.stroke()}cx.globalAlpha=1;
   for(let i=0;i<12;i++){const ph=((u*2.4+i/12)%1),an=-.7+i*(1.4/11),rr=(1-ph)*120;L2(cx,X+d*Math.cos(an)*rr,Y+Math.sin(an)*rr,X+d*Math.cos(an)*rr*.7,Y+Math.sin(an)*rr*.7,3,i%2?'#ffd84a':'#ff7a1a',a*(1-ph))}add_(cx,1);gl(cx,X,Y,14+u*40,'#ff8a2a',.7*a)}});
 after(f,.6,()=>{if(!alive(f))return;shake(12);pop(f.x+d*30,f.y-f.r-56,'GŌKAKYŪ NO JUTSU!','#ffd84a',22);const X0=f.x+d*(f.r+20),Y0=f.y-f.r*.7;let big=0;
  mover(f,s,{x:X0,y:Y0,vx:d*520,dur:1.6,r:84,flat:1.2,d:D*.55,kb:620,st:.4,pb:0,hsx:hs,stop:1,
   dr:(cx,e,u,kk)=>{const Rr=Math.min(86,16+u*260);for(let i=0;i<6;i++){const t=Math.max(0,u-i*.04);add_(cx,0);cx.globalAlpha=.4*(1-i/6);drop(cx,e.x-d*(Rr*.8+i*22),e.y+(R(i,1)-.5)*Rr*.5,Rr*1.4,Rr*.5,d>0?0:Math.PI,i%2?'#e0340a':'#ff9a20')}cx.globalAlpha=1;lava(cx,e.x,e.y,Rr,u,1)},
   onHit:(e,v)=>{shake(30);A.G.fl=Math.max(A.G.fl,.6);const X=v.x,Y=v.y-v.r;hitAt(f,s,X,Y,170,150,D*.45,720,.8,{hs,big:1});
    add({dur:1.2,dr:(cx,q,u,k)=>{const p=1-k;add_(cx,1);gl(cx,X,Y,200*p+40,'#ff9a20',p*.8);add_(cx,0);lava(cx,X,Y,80+u*90,u,p*.8);ringP(cx,X,Y,u*320,8*p+1,'#ffd84a',p);ellRing(cx,X,GY,u*420,14+u*24,6*p+1,'#ff8a2a',p*.8)}})}})})});
const rock=(cx,x,y,R,rot,heat)=>{cx.save();cx.translate(x,y);cx.rotate(rot);cx.fillStyle='#4a3a3a';cx.beginPath();for(let i=0;i<=9;i++){const an=i*TAU/9,rr=R*(.82+.2*((i*7)%3)/2);i?cx.lineTo(Math.cos(an)*rr,Math.sin(an)*rr):cx.moveTo(Math.cos(an)*rr,Math.sin(an)*rr)}cx.closePath();cx.fill();cx.strokeStyle='#1a1214';cx.lineWidth=Math.max(2,R*.06);cx.stroke();cx.strokeStyle=heat?'#ff8a1a':'#7a6a6a';cx.lineWidth=Math.max(1.4,R*.04);cx.beginPath();cx.moveTo(-R*.5,-R*.2);cx.lineTo(-R*.1,R*.05);cx.lineTo(R*.2,-R*.3);cx.moveTo(-R*.1,R*.05);cx.lineTo(R*.1,R*.5);cx.stroke();cx.restore()};
reg('cm_tengai',(f,s,m)=>{const D=s.T*m,d=f.f,hs={fx:{},_vt:'rock'};lock(f,3.0);f.ic=Math.max(f.ic||0,3);f.sa=Math.max(f.sa||0,3);const tg0=foeOf(f);if(!tg0)return;pop(f.x,f.y-f.r-50,'TENGAI SHINSEI','#ff8a60',20);after(f,.8,()=>pop(f.x,f.y-f.r-62,'KNOW PAIN… AND DESPAIR','#ffd0c0',14));
 /* phase 1: chunks of the ground tear loose and float up toward the sky */
 add({dur:1.6,dr:(cx,e,u,k)=>{const a=fade(k,.05,.1);add_(cx,0);for(let i=0;i<16;i++){const bx=(R(i,1)*VW),rise=ez(Math.min(1,Math.max(0,(u-R(i,2)*.5)/.9)));rock(cx,bx,GY-6-rise*(140+R(i,3)*200),6+R(i,4)*10,u*2+i,0)}
   add_(cx,1);gl(cx,f.x,f.y-f.r,50+Math.sin(u*10)*6,'#a050ff',.5*a);for(const s2 of[-1,1]){disc(cx,f.x+s2*10,f.y-f.r*1.05,3.5,'#c890ff',a)}add_(cx,0)}});
 /* phase 2: the meteor descends - a cratered molten sphere with a fire tail */
 after(f,1.6,()=>{if(!alive(f))return;const t2=foeOf(f),tx=t2?t2.x:f.x+d*300;shake(14);A.G.fl=Math.max(A.G.fl,.3);
  add({dur:1.1,dr:(cx,e,u,k)=>{const q=ez(Math.min(1,u/1.0)),X=tx+(1-q)*60,Y=-130+(GY-80+130)*q,Rr=120;for(let i=0;i<10;i++){const t=Math.max(0,q-i*.025);add_(cx,0);cx.globalAlpha=.35*(1-i/10);cx.fillStyle=i%2?'#e0340a':'#ff9a20';cx.beginPath();cx.arc(tx+(1-t)*60,-130+(GY-80+130)*t,Rr*(1-i*.05),0,TAU);cx.fill()}cx.globalAlpha=1;
    add_(cx,1);gl(cx,X,Y,Rr*1.9,'#ff6a1a',.5);add_(cx,0);rock(cx,X,Y,Rr,u*2,1);rock(cx,X-Rr*.35,Y-Rr*.3,Rr*.28,u*3,1);
    cx.fillStyle='rgba(20,10,10,.35)';cx.beginPath();cx.ellipse(tx,GY+4,Rr*.5*q+10,10*q+3,0,0,TAU);cx.fill()}});
  after(f,1.0,()=>{const t3=foeOf(f),X=t3?t3.x:tx;shake(46);A.G.fl=Math.max(A.G.fl,1);hitAt(f,s,X,GY-80,200,200,D*.74,980,1,{hs,big:1});
   add({dur:2.0,dr:(cx,e,u,k)=>{const p=1-k;add_(cx,1);gl(cx,X,GY-60,200+u*380,'#ffffff',Math.max(0,1-u*2.4));gl(cx,X,GY-60,150+u*260,'#ff6a1a',p*.8);add_(cx,0);cx.globalAlpha=p*.85;cx.fillStyle='#e0540a';cx.beginPath();cx.arc(X,GY,Math.min(340,u*520),Math.PI,TAU);cx.fill();cx.strokeStyle='#3a0804';cx.lineWidth=5;cx.stroke();cx.globalAlpha=p;cx.fillStyle='#2a1818';cx.beginPath();cx.ellipse(X,GY+2,Math.min(220,u*300),14,0,0,TAU);cx.fill();cx.globalAlpha=1;
     for(let i=0;i<14;i++){const an=-Math.PI*(.1+i*.06),sp2=u*(260+R(i,1)*240),yy=GY-Math.sin(u*3.1+i)*(110+R(i,2)*140)*Math.min(1,u*2);rock(cx,X+Math.cos(an)*sp2*(i%2?1:-1),yy,6+R(i,3)*9,u*8+i,1)}ringP(cx,X,GY-60,u*520,10*p+1,'#ffd0a0',p);ellRing(cx,X,GY,u*640,16+u*30,8*p+1,'#ff8a4a',p*.8)}});
   for(let i=1;i<=4;i++)after(f,i*.16,()=>{hitAt(f,s,X,GY-70,Math.min(340,150+i*80),200,D*.065,200,.2,{hs});shake(8)})})})});

/* ---- BEERUS : Hakai (special) / Sphere of Destruction (ultimate) ---- */
const hakaiOrb=(cx,x,y,R,u,a)=>{add_(cx,1);gl(cx,x,y,R*2,'#a02aff',.4*a);add_(cx,0);cx.globalAlpha=a;cx.fillStyle='#0c0414';cx.beginPath();cx.arc(x,y,R,0,TAU);cx.fill();cx.strokeStyle='#b05aff';cx.lineWidth=Math.max(2.4,R*.07);cx.stroke();cx.strokeStyle='#e0b0ff';cx.lineWidth=Math.max(1.4,R*.03);cx.beginPath();cx.arc(x,y,R*.82,u*2,u*2+2.4);cx.stroke();cx.beginPath();cx.arc(x,y,R*.62,-u*3,-u*3+1.8);cx.stroke();cx.globalAlpha=1;
 for(let i=0;i<7;i++){const an=u*2.4+i*TAU/7;bolt(cx,x+Math.cos(an)*R,y+Math.sin(an)*R,x+Math.cos(an)*R*1.55,y+Math.sin(an)*R*1.55,u,'#c070ff',2.4,i,8)}};
const pixels=(cx,x,y,w,h,p,col)=>{/* dissolve a rectangle into square pixels drifting upward */
 const cs=8;cx.fillStyle=col;for(let i=0;i<w/cs;i++)for(let j=0;j<h/cs;j++){const r=R(i*13+j,5);if(r<p)continue;const t=Math.max(0,p-r*.5);cx.globalAlpha=Math.max(0,1-p)*.9+.1;cx.fillRect(x-w/2+i*cs,y-h/2+j*cs-p*60*R(i,j),cs-1,cs-1)}cx.globalAlpha=1};
reg('cm_hakai',(f,s,m)=>{const D=s.T*m,d=f.f,hs={_vt:'dark'};lock(f,1.35);f.sa=Math.max(f.sa||0,1.2);const tg=foeOf(f);if(!tg)return;pop(f.x,f.y-f.r-44,'HAKAI','#d8a0ff',22);
 add({dur:.5,dr:(cx,e,u,k)=>{const a=fade(k,.05,.1),X=f.x+d*(f.r+26),Y=f.y-f.r*.9,q=Math.min(1,u/.45);hakaiOrb(cx,X,Y,5+q*16,u,a)}});
 after(f,.45,()=>{if(!alive(f))return;shake(8);const X0=f.x+d*(f.r+26),Y0=f.y-f.r*.9;
  mover(f,s,{x:X0,y:Y0,vx:d*1250,dur:1.0,r:32,flat:1.2,d:D*.3,kb:200,st:.3,pb:0,hsx:hs,stop:1,
   dr:(cx,e,u,kk)=>{add_(cx,0);L2(cx,e.x-d*90,e.y,e.x,e.y,8,'#3a0a6a',.5);hakaiOrb(cx,e.x,e.y,20,u*3,1)},
   onHit:(e,v)=>{const X=v.x,Y=v.y-v.r;shake(18);pop(X,Y-70,'ERASED…','#e0b0ff',16);
    /* the sphere swells around the target, dissolving it into pixels, then collapses inward */
    add({dur:1.2,dr:(cx,q,u,k)=>{const p=u<.5?ez(u/.5):1,col=Math.max(0,1-(u-.5)/.7),Rr=(u<.5?30+p*70:100*(1-ez((u-.5)/.7)*.9));hakaiOrb(cx,X,Y,Rr,u*2,Math.min(1,col+.2));add_(cx,0);ringP(cx,X,Y,Rr*1.5+u*40,3,'#b05aff',col);if(u>.2)pixels(cx,X,Y,v.r*2.4,v.r*2.4,Math.min(1,(u-.2)/.9),'#e8d0ff')}});
    for(let i=1;i<=3;i++)after(f,i*.2,()=>{const fin=i===3;hitAt(f,s,X,Y,100,110,fin?D*.4:D*.15,fin?640:80,fin?.9:.1,{hs,big:fin});shake(fin?24:6)})}})})});
reg('cm_sphere',(f,s,m)=>{const D=s.T*m,d=f.f,hs={_vt:'dark'};lock(f,3.0);f.ic=Math.max(f.ic||0,3);f.sa=Math.max(f.sa||0,3);pop(f.x,f.y-f.r-50,'HAKAI…','#d8a0ff',20);after(f,.9,()=>pop(f.x,f.y-f.r-62,'SPHERE OF DESTRUCTION','#e8c8ff',18));const bx=()=>f.x+d*10,by=()=>f.y-f.r-118;
 add({dur:1.9,dr:(cx,e,u,k)=>{const a=fade(k,.06,.06),q=ez(Math.min(1,u/1.6)),X=bx(),Y=by(),Rr=8+q*86;add_(cx,0);for(let i=0;i<26;i++){const ph=((u*.9+R(i,1)*2)%1.3)/1.3,sx=R(i,2)*VW,sy=GY-R(i,3)*(GY*.7),x=sx+(X-sx)*ez(ph),y=sy+(Y-sy)*ez(ph);cx.globalAlpha=a*(1-ph*.6);cx.fillStyle=i%2?'#e0b0ff':'#6a3aa8';cx.fillRect(x-2,y-2,4,4)}cx.globalAlpha=1;ellRing(cx,f.x,GY,40+q*200,8+q*12,4,'#b05aff',a*.5);hakaiOrb(cx,X,Y,Rr,u,a)}});
 after(f,1.95,()=>{if(!alive(f))return;const tg=foeOf(f),X0=bx(),Y0=by(),tx=tg?tg.x:cl(f.x+d*420,70,VW-70);shake(16);pop(f.x,f.y-f.r-60,'BEGONE.','#ffffff',24);
  add({dur:.7,dr:(cx,e,u,k)=>{const q=ez(Math.min(1,u/.55)),X=X0+(tx-X0)*q,Y=Y0+(GY-70-Y0)*q*q;hakaiOrb(cx,X,Y,90+q*10,u*2,1)}});
  after(f,.55,()=>{const t2=foeOf(f),X=t2?t2.x:tx;shake(42);A.G.fl=Math.max(A.G.fl,1);hitAt(f,s,X,GY-80,190,200,D*.8,980,1,{hs,big:1});
   /* the sphere balloons outward consuming the ground, sky and everything inside, then folds back into a point */
   add({dur:2.0,dr:(cx,e,u,k)=>{const grow=ez(Math.min(1,u/.55)),shrink=u>1.1?ez((u-1.1)/.8):0,Rr=(100+grow*190)*(1-shrink*.97);if(Rr<3)return;hakaiOrb(cx,X,GY-90,Rr,u*2,1-shrink*.3);add_(cx,0);ringP(cx,X,GY-90,Rr*1.35,4,'#c070ff',.8*(1-shrink));
     if(u<1.1)for(let i=0;i<18;i++){const an=i*TAU/18+u,rr=Rr*(1.2+R(i,1)*.4);cx.fillStyle='#e0b0ff';cx.globalAlpha=.8;cx.fillRect(X+Math.cos(an)*rr,GY-90+Math.sin(an)*rr*.8,5,5)}cx.globalAlpha=1}});
   for(let i=1;i<=4;i++)after(f,.2+i*.22,()=>{hitAt(f,s,X,GY-90,260,230,D*.05,160,.2,{hs});shake(8)})})})});

/* ---- ZENO : Erase (special) / Omni-King Erasure (ultimate). Everything is simply wiped away: white light and dissolving pixels ---- */
reg('cm_erase',(f,s,m)=>{const D=s.T*m,d=f.f,hs={_vt:'light'};lock(f,1.4);f.ic=Math.max(f.ic||0,1.4);f.sa=Math.max(f.sa||0,1.3);const tg=foeOf(f);if(!tg)return;pop(f.x,f.y-f.r-44,'ERASE.','#ffffff',24);
 /* Zeno lifts one small hand; a thin white outline traces the rival, then the shape is rubbed out */
 add({dur:.7,dr:(cx,e,u,k)=>{const a=fade(k,.05,.1),X=f.x+d*(f.r+14),Y=f.y-f.r*.8;add_(cx,1);gl(cx,X,Y,16+u*40,'#ffffff',a*.9);add_(cx,0);disc(cx,X,Y,4+u*8,'#ffffff',a)}});
 after(f,.55,()=>{const e=foeOf(f);if(!e||!alive(f))return;const X=e.x,Y=e.y-e.r;shake(10);
  add({dur:1.0,dr:(cx,q,u,k)=>{const p=Math.min(1,u/.5),a=1-Math.max(0,(u-.6)/.4);add_(cx,1);gl(cx,X,Y,70+p*100,'#ffffff',a*.8);add_(cx,0);cx.globalAlpha=a;cx.strokeStyle='#ffffff';cx.lineWidth=3;cx.beginPath();cx.arc(X,Y,e.r*1.15+p*8,0,TAU);cx.stroke();cx.globalAlpha=p*.95*a;cx.fillStyle='#ffffff';cx.beginPath();cx.arc(X,Y,e.r*1.1,0,TAU);cx.fill();cx.globalAlpha=1;pixels(cx,X,Y,e.r*2.6,e.r*2.6,Math.min(1,Math.max(0,(u-.2)/.8)),'#ffffff')}});
  after(f,.5,()=>{const v=foeOf(f);if(!v)return;shake(22);A.G.fl=Math.max(A.G.fl,.7);hitAt(f,s,v.x,v.y-v.r,130,130,D,820,.9,{hs,big:1})})})});
reg('cm_erasure',(f,s,m)=>{const D=s.T*m,d=f.f,hs={_vt:'light'};lock(f,2.8);f.ic=Math.max(f.ic||0,2.8);f.sa=Math.max(f.sa||0,2.8);pop(f.x,f.y-f.r-50,'I\'LL ERASE… EVERYTHING.','#ffffff',16);after(f,.7,()=>pop(f.x,f.y-f.r-62,'OMNI-KING ERASURE','#ffffff',22));
 add({dur:.9,dr:(cx,e,u,k)=>{const a=fade(k,.1,.1);add_(cx,1);gl(cx,f.x,f.y-f.r,40+u*90,'#ffffff',a*.8);add_(cx,0);ringP(cx,f.x,f.y-f.r,20+u*140,3,'#ffffff',a*.8);for(let i=0;i<8;i++){const an=i*TAU/8+u*2;L2(cx,f.x,f.y-f.r,f.x+Math.cos(an)*(30+u*130),f.y-f.r+Math.sin(an)*(30+u*130),2.6,'#ffffff',a*.6)}}});
 after(f,.9,()=>{if(!alive(f))return;shake(20);const CX=f.x,CY=f.y-f.r;
  /* a disc of blank white spreads from Zeno across the whole stage; its edge is a hard line of falling pixels; then it snaps shut */
  add({dur:1.8,dr:(cx,e,u,k)=>{const grow=ez(Math.min(1,u/.8)),shrink=u>1.2?ez((u-1.2)/.6):0,Rr=(60+grow*760)*(1-shrink);if(Rr<2)return;add_(cx,0);cx.globalAlpha=.9*(1-shrink*.4);cx.fillStyle='#ffffff';cx.beginPath();cx.arc(CX,CY,Rr,0,TAU);cx.fill();cx.globalAlpha=1;cx.strokeStyle='#d8d8ee';cx.lineWidth=3;cx.beginPath();cx.arc(CX,CY,Rr,0,TAU);cx.stroke();
    for(let i=0;i<40;i++){const an=R(i,1)*TAU,rr=Rr+(R(i,2)-.3)*30;cx.fillStyle='#ffffff';cx.globalAlpha=.9;cx.fillRect(CX+Math.cos(an)*rr,CY+Math.sin(an)*rr+u*20*R(i,3),8,8)}cx.globalAlpha=1;
    for(const v of A.foes(f)){const inside=Math.hypot(v.x-CX,v.y-v.r-CY)<Rr;if(inside)pixels(cx,v.x,v.y-v.r,v.r*2.6,v.r*2.6,Math.min(1,u/1.0),'#d0d0e8')}}});
  for(let i=1;i<=6;i++)after(f,i*.15,()=>{hitAt(f,s,CX,CY,Math.min(760,i*130),400,D*.06,60,.1,{hs})});
  after(f,1.3,()=>{shake(40);A.G.fl=Math.max(A.G.fl,1);hitAt(f,s,CX,CY,900,500,D*.64,960,1,{hs,big:1})})})});

/* ---- JIREN : Power Impact (special) / Meteor Burst (ultimate) ---- */
reg('cm_powerimpact',mkBeam({link:1,sh:22,tail:(cx,u,k,f,x0,y0,d)=>{add_(cx,0);const p=Math.max(0,1-u/.45);if(p){ringP(cx,x0,y0,20+u*320,8*p+1,'#ffd0c0',p);ellRing(cx,f.x,GY,30+u*420,8+u*30,6*p+1,'#ff5a3a',p);for(let i=0;i<9;i++){const a=i*TAU/9;L2(cx,x0+Math.cos(a)*30,y0+Math.sin(a)*30,x0+Math.cos(a)*(45+u*220),y0+Math.sin(a)*(45+u*220),4*p+1,'#ffffff',p)}}},words:[[0,'POWER…',20],[.28,'IMPACT!',24]],wc:'#ffb0a0',ch:.55,hx:.8,hy:.55,by:.55,R:22,W:34,L:430,cols:['#d02020','#ffb0a0'],oc:['#fff0e8','#ff5a3a','#8a1010'],n:7,fin:3.6,kb:760,rel:'HAH!!',dur:.75,sp:2600,lock:1.2}));
reg('cm_meteorburst',(f,s,m)=>{const D=s.T*m,d=f.f,hs={_vt:'fist'};lock(f,2.55);f.ic=Math.max(f.ic||0,2.55);f.sa=Math.max(f.sa||0,2.55);const tg0=foeOf(f);if(!tg0)return;pop(f.x,f.y-f.r-46,'METEOR BURST','#ff9a8a',22);const cxn=()=>{const e=foeOf(f);return e?e.x:tg0.x},cyn=()=>{const e=foeOf(f);return e?e.y-e.r:tg0.y-tg0.r};const N=14;
 const pos=i=>[cxn()+(i%2?1:-1)*(80+(i%5)*22),cyn()+((i*37)%5-2)*26];
 /* a red aura flares, then he blurs between points around the rival at impossible speed: each pass is a punch with a red streak and afterimage */
 add({dur:1.5,dr:(cx,e,u,k)=>{const a=fade(k,.06,.2);add_(cx,1);gl(cx,f.x,f.y-f.r,56+Math.sin(u*30)*8,'#ff2a1a',.55*a);add_(cx,0);const seg=Math.min(N,Math.floor((u-.2)/.08));for(let i=0;i<seg;i++){const p=pos(i),p2=pos(i+1);L2(cx,p[0],p[1],p2[0],p2[1],9,'#8a1010',.55*(1-(seg-i)/N));L2(cx,p[0],p[1],p2[0],p2[1],4,'#ff5a3a',.9*(1-(seg-i)/N));ghost(cx,p[0],p[1],f.r*.9,'#ff6a5a',.28*(1-(seg-i)/N))}}});
 for(let i=0;i<N;i++)after(f,.25+i*.08,()=>{const e=foeOf(f);if(!e||!alive(f))return;const p=pos(i);f.x=cl(p[0],30,VW-30);f.f=sg(e.x-f.x)||f.f;hitAt(f,s,e.x,e.y-e.r,110,100,D*.035,70,.12,{hs});if(i%3===0)shake(5);A.pt(e.x,e.y-e.r,'#ff6a4a',6,260,.35);
  add({x:e.x,y:e.y-e.r,dur:.25,dr:(cx,q,u,k)=>{const a=1-k;add_(cx,1);gl(cx,q.x,q.y,36*a+10,'#ff5a3a',a);add_(cx,0);slashLine(cx,q.x,q.y,50,(i*1.7)%TAU,5*a+1,'#ffffff',a)}})});
 /* finale: a single enormous punch - red shock dome and a pillar of light */
 after(f,1.5,()=>{const e=foeOf(f);if(!e||!alive(f))return;f.x=cl(e.x-sg(e.x-f.x||d)*(e.r+44),30,VW-30);f.f=sg(e.x-f.x)||f.f;shake(8);pop(f.x,f.y-f.r-52,'POWER IMPACT!!','#ffffff',24);
  add({dur:.5,dr:(cx,q,u,k)=>{const X=f.x+f.f*(f.r+16),Y=f.y-f.r*.7;add_(cx,0);for(let i=0;i<12;i++){const a=i*TAU/12,o=30+120*(1-k);L2(cx,X+Math.cos(a)*o,Y+Math.sin(a)*o,X+Math.cos(a)*(o*.65),Y+Math.sin(a)*(o*.65),3,'#ffd0c0',k)}add_(cx,1);gl(cx,X,Y,20+u*70,'#ff3a2a',.9);add_(cx,0);orbBody(cx,X,Y,8+u*26,u*3,1-k*.4,'#fff0e8','#ff5a3a','#8a1010')}});
  after(f,.48,()=>{const v=foeOf(f);if(!v)return;const X=v.x,Y=v.y-v.r;shake(40);
   add({dur:1.4,dr:(cx,q,u,k)=>{const p=1-k,g=Math.min(1,u/.15);add_(cx,0);for(let i=0;i<8;i++){const side=i%2?1:-1,len=(60+i*28)*g,mx=X+side*len*.55,my=GY+4+(i%3)*4;L2(cx,X,GY,mx,my,5*p+1,'#4a0808',p);L2(cx,mx,my,X+side*len,GY+(i%4)*3,3*p+1,'#4a0808',p)}for(let j=1;j<3;j++){const t=u-j*.18;if(t>0)ellRing(cx,X,GY,t*500,12+t*30,6*p+1,'#ffd0c0',p)}}});A.G.fl=Math.max(A.G.fl,.9);hitAt(f,s,X,Y,160,150,D*.51,960,1,{hs,big:1});
   add({dur:1.2,dr:(cx,q,u,k)=>{const p=1-k;add_(cx,1);gl(cx,X,Y,180+u*260,'#ffffff',Math.max(0,1-u*2.4));gl(cx,X,Y,140+u*200,'#ff2a1a',p*.8);add_(cx,0);cx.globalAlpha=p*.8;cx.fillStyle='#e03030';cx.beginPath();cx.arc(X,GY,Math.min(280,u*440),Math.PI,TAU);cx.fill();cx.strokeStyle='#4a0808';cx.lineWidth=5;cx.stroke();cx.globalAlpha=p;cx.fillStyle='#ffd0c0';cx.fillRect(X-18*Math.min(1,u*5),-20,36*Math.min(1,u*5),GY+20);cx.fillStyle='#ffffff';cx.fillRect(X-8*Math.min(1,u*5),-20,16*Math.min(1,u*5),GY+20);cx.globalAlpha=1;ringP(cx,X,Y,u*420,9*p+1,'#ff8a7a',p);ellRing(cx,X,GY,u*520,16+u*26,7*p+1,'#ff5a4a',p*.8)}})})})});

/* ---- KAIDO : Thunder Bagua (special) / Blast Breath (ultimate) ---- */
const dragonHead=(cx,x,y,sc,d,open,glow,u)=>{cx.save();cx.translate(x,y);cx.scale(sc*d,sc);const sk='#2a6ac0',dk='#14388a',lt='#d8f0ff';
 /* horns + mane first */
 cx.fillStyle='#e8f4ff';for(const o of[-1,1]){cx.beginPath();cx.moveTo(-10,-34+o*5);cx.quadraticCurveTo(-60,-70+o*10,-110,-52+o*16);cx.quadraticCurveTo(-60,-46+o*8,0,-22+o*5);cx.closePath();cx.fill();cx.strokeStyle='#15101a';cx.lineWidth=3;cx.stroke()}
 /* lower jaw */
 cx.save();cx.translate(-10,16);cx.rotate(open*.5);cx.fillStyle=sk;cx.beginPath();cx.moveTo(-10,0);cx.lineTo(70,6);cx.lineTo(150,2);cx.lineTo(140,26);cx.lineTo(60,34);cx.lineTo(-10,28);cx.closePath();cx.fill();cx.strokeStyle='#15101a';cx.lineWidth=3;cx.stroke();cx.fillStyle=lt;cx.beginPath();cx.moveTo(0,22);cx.lineTo(130,20);cx.lineTo(60,32);cx.lineTo(0,28);cx.closePath();cx.fill();
 cx.fillStyle='#ffffff';for(let i=0;i<6;i++){cx.beginPath();cx.moveTo(30+i*20,5);cx.lineTo(36+i*20,-12);cx.lineTo(42+i*20,5);cx.closePath();cx.fill();cx.stroke()}cx.restore();
 /* mouth glow */
 cx.save();cx.globalAlpha=glow;const mg=cx.createRadialGradient(100,10,4,100,10,70);mg.addColorStop(0,'#fff6c0');mg.addColorStop(.4,'#ff9a30');mg.addColorStop(1,'rgba(255,60,20,0)');cx.fillStyle=mg;cx.fillRect(30,-40,150,80);cx.restore();
 /* upper skull and snout */
 cx.fillStyle=sk;cx.beginPath();cx.moveTo(-40,-44);cx.quadraticCurveTo(30,-64,100,-34);cx.lineTo(158,-14);cx.lineTo(156,6);cx.lineTo(70,-2);cx.lineTo(-20,12);cx.lineTo(-48,-8);cx.closePath();cx.fill();cx.strokeStyle='#15101a';cx.lineWidth=3;cx.stroke();
 cx.fillStyle='#ffffff';for(let i=0;i<5;i++){cx.beginPath();cx.moveTo(40+i*22,-1);cx.lineTo(46+i*22,16);cx.lineTo(52+i*22,-1);cx.closePath();cx.fill();cx.stroke()}
 cx.strokeStyle=dk;cx.lineWidth=2;for(let i=0;i<6;i++){cx.beginPath();cx.arc(-10+i*22,-30+Math.sin(i)*3,8,Math.PI*1.1,Math.PI*1.9);cx.stroke()}
 cx.fillStyle='#fff3a0';cx.beginPath();cx.moveTo(18,-24);cx.lineTo(44,-30);cx.lineTo(38,-16);cx.closePath();cx.fill();cx.stroke();cx.fillStyle='#15101a';cx.beginPath();cx.ellipse(36,-23,3,6,0,0,TAU);cx.fill();
 cx.restore()};
reg('cm_bagua',(f,s,m)=>{const D=s.T*m,d=f.f,hs={fx:{},_vt:'bolt'};lock(f,1.1);f.sa=Math.max(f.sa||0,1);pop(f.x,f.y-f.r-46,'THUNDER BAGUA!','#ffe070',22);
 /* the kanabo club is hauled up and brought down in a wide arc; the arc leaves a trail of lightning */
 const club=(cx,ang,a)=>{const bx=f.x+d*f.r*.4,by=f.y-f.r*.9,L=f.r+120;const ex=bx+Math.cos(ang)*L*d,ey=by+Math.sin(ang)*L;cx.globalAlpha=a;cx.lineCap='round';cx.strokeStyle='#15101a';cx.lineWidth=15;cx.beginPath();cx.moveTo(bx,by);cx.lineTo(ex,ey);cx.stroke();cx.strokeStyle='#4a4a58';cx.lineWidth=9;cx.beginPath();cx.moveTo(bx,by);cx.lineTo(ex,ey);cx.stroke();
  const hx=bx+Math.cos(ang)*(L*.62)*d,hy=by+Math.sin(ang)*L*.62;cx.fillStyle='#6a6a7a';cx.beginPath();cx.arc((hx+ex)/2,(hy+ey)/2,17,0,TAU);cx.fill();cx.strokeStyle='#15101a';cx.lineWidth=3;cx.stroke();cx.fillStyle='#c8c8d8';for(let i=0;i<6;i++){const q=i/6,px=hx+(ex-hx)*q,py=hy+(ey-hy)*q;cx.beginPath();cx.arc(px+Math.sin(i*2)*9,py+Math.cos(i*2)*9,3,0,TAU);cx.fill()}cx.globalAlpha=1;return[ex,ey]};
 add({dur:.8,dr:(cx,e,u,k)=>{const a=fade(k,.02,.2),p=u<.3?ez(u/.3):1,ang=u<.3?-Math.PI*.9+p*.1:(-Math.PI*.8+ez(Math.min(1,(u-.3)/.14))*Math.PI*.95);const tip=club(cx,ang,a);if(u>.3){add_(cx,0);for(let i=1;i<7;i++){const a2=ang-(i*.11);const bx=f.x+d*f.r*.4,by=f.y-f.r*.9,L=f.r+120;L2(cx,bx+Math.cos(a2)*L*d,by+Math.sin(a2)*L,bx+Math.cos(a2)*(L*.6)*d,by+Math.sin(a2)*L*.6,5,'#ffe070',.5*(1-i/7))}bolt(cx,tip[0],tip[1],tip[0]+d*40,tip[1]-50,u,'#ffffff',3,1,7)}}});
 after(f,.45,()=>{if(!alive(f))return;shake(18);const X0=f.x+d*(f.r+110),Y0=GY-10;
  mover(f,s,{x:X0,y:Y0-60,vx:d*850,dur:.8,r:60,flat:1.7,d:D,kb:760,st:.5,pb:0,hsx:hs,big:1,
   dr:(cx,e,u,kk)=>{const an=d>0?0:Math.PI;add_(cx,0);for(let i=3;i>=1;i--){cx.globalAlpha=.2*(4-i);crescent(cx,e.x-d*i*26,e.y,80-i*6,.36,an,'#bfe8ff',null)}cx.globalAlpha=1;crescent(cx,e.x,e.y,82,.42,an,'#ffe070','#4a3a08');crescent(cx,e.x+d*4,e.y,60,.32,an,'#ffffff',null);for(let i=0;i<4;i++)bolt(cx,e.x,e.y+(i-1.5)*26,e.x-d*(50+R(i,1)*50),e.y+(i-1.5)*26+(R(i,2)-.5)*40,u,'#fff6a0',2.6,i,6)},
   onHit:(e,v)=>{shake(26);const X=v.x;add({dur:.8,dr:(cx,q,u,k)=>{const p=1-k;add_(cx,1);gl(cx,X,GY-50,110*p+30,'#ffe070',p*.7);add_(cx,0);for(let i=0;i<8;i++)bolt(cx,X,GY-90-u*40,X+(i-3.5)*(30+u*50),GY,u,'#fff6a0',3.4,i,10);ringP(cx,X,GY-50,u*240,7*p+1,'#ffe070',p);ellRing(cx,X,GY,u*340,12+u*20,5*p+1,'#bfe8ff',p*.8)}})}})})});
reg('cm_blastbreath',(f,s,m)=>{const D=s.T*m,d=f.f,hs={fx:{bn:3,bc:'#ff6a2a'},_vt:'fire'};lock(f,3.0);f.ic=Math.max(f.ic||0,3);f.sa=Math.max(f.sa||0,3);pop(f.x,f.y-f.r-52,'KAIDO… TRUE FORM!','#9ad8ff',18);const tg0=foeOf(f);if(!tg0)return;
 const hx=()=>f.x-d*30,hy=()=>f.y-f.r*2.3;
 const neck=(cx,rise)=>{for(let i=0;i<10;i++){const t=i/9,x=f.x-d*(10+t*60)-Math.sin(t*3)*10*d+d*t*t*80,y=f.y-f.r*.4-t*(f.r*1.9+rise*6);cx.fillStyle=i%2?'#2a6ac0':'#2260b0';cx.strokeStyle='#15101a';cx.lineWidth=2.4;cx.beginPath();cx.arc(x,y,24-t*5,0,TAU);cx.fill();cx.stroke()}};
 /* the azure dragon rises behind him, jaws opening as heat builds in its throat */
 add({dur:1.6,dr:(cx,e,u,k)=>{const a=fade(k,.08,.08),rise=ez(Math.min(1,u/.5)),open=ez(Math.min(1,Math.max(0,(u-.6)/.7)));cx.globalAlpha=a;add_(cx,1);gl(cx,hx(),hy()+40,140,'#2a8aff',.3*a);add_(cx,0);cx.globalAlpha=a;
   /* serpentine neck drawn as thick segments from his shoulders up to the head */
   neck(cx,rise);
   dragonHead(cx,hx()+d*20,hy()-(1-rise)*30,.85*Math.min(1,rise+.3),d,open,Math.max(0,(u-.8)/.6),u);cx.globalAlpha=1}});
 after(f,1.6,()=>{if(!alive(f))return;shake(20);pop(f.x+d*30,f.y-f.r-60,'BLAST BREATH!!','#ffffff',26);
  add({dur:1.2,dr:(cx,e,u,k)=>{const a=fade(k,.04,.2),tg=foeOf(f),tx=tg?tg.x:mx+d*400,ty=tg?tg.y-tg.r:GY-40,px0=hx()+d*20,py0=hy(),th=Math.max(-1,Math.min(1.1,Math.atan2(ty-py0,d*(tx-px0)))),mx=px0+d*(Math.cos(th)*81-Math.sin(th)*19),my=py0+Math.sin(th)*81+Math.cos(th)*19,grow=Math.min(1,u/.12),W=(46*grow)*(k>.8?(1-k)/.2:1)+1;if(W<2)return;
    /* the dragon stays: keep drawing it with jaws open */
    cx.globalAlpha=a;neck(cx,1);cx.save();cx.translate(px0,py0);cx.rotate(d*th);dragonHead(cx,0,0,.85,d,1,1,u);cx.restore();cx.globalAlpha=1;
    const an=Math.atan2(Math.sin(th),d*Math.cos(th)),len=Math.min(Math.hypot(tx-mx,ty-my)+160,u*3400),ex=mx+Math.cos(an)*len,ey=my+Math.sin(an)*len;cx.lineCap='round';add_(cx,1);L2(cx,mx,my,ex,ey,W*2.4,'#ff4a1a',.14);add_(cx,0);L2(cx,mx,my,ex,ey,W*1.6,'#d02a0a',.9);L2(cx,mx,my,ex,ey,W,'#ff8a2a',.95);L2(cx,mx,my,ex,ey,W*.5,'#ffe8a0',1);L2(cx,mx,my,ex,ey,W*.2,'#ffffff',1);
    for(let i=0;i<9;i++){const q=((u*2.2+i/9)%1);const px=mx+(ex-mx)*q,py=my+(ey-my)*q;cx.save();cx.translate(px,py);cx.rotate(an);cx.globalAlpha=.55*(1-q*.4);cx.strokeStyle='#ffe8a0';cx.lineWidth=2.4;cx.beginPath();cx.ellipse(0,0,W*.25,W*1.1,0,0,TAU);cx.stroke();cx.restore()}
    add_(cx,1);gl(cx,mx,my,W*1.8,'#ffb040',.8);if(len>Math.hypot(tx-mx,ty-my)){gl(cx,tx,ty,90+R(1,Math.floor(u*30))*40,'#ffffff',.55*(1-k*.4));ellRing(cx,tx,GY,50+u*150,12+u*20,5,'#ffb040',.5*(1-k))}add_(cx,0)},
   up:(dt,e)=>{if(f.st>0||f.hp<=0){e.dead=1;return}e.n=e.n||0;e.ac=(e.ac||0)+dt;const n=10,sp=split(D,n,3);while(e.ac>=.085&&e.n<n){e.ac-=.085;e.n++;const fin=e.n===n,tg=foeOf(f);if(!tg)break;hitAt(f,s,tg.x,tg.y-tg.r,110,110,fin?sp.fin:sp.dm,fin?900:70,fin?.5:.08,{hs,big:fin});if(fin){shake(34);A.G.fl=Math.max(A.G.fl,.8);burst(tg.x,tg.y-tg.r,'#ffb040',240,.7,{star:1})}}}})})});


/* ---- WHIS : Angelic Rush (special) / Heavenly Stillness (ultimate). An angel's attacks are effortless, flowing and almost lazy: ribbons of pale light and
   afterimages for the rush, and for the ultimate time itself is wound back on a clock face while he calmly taps the rival with his staff ---- */
const ribbon=(cx,x0,y0,x1,y1,w,a,seed)=>{add_(cx,0);const mx=(x0+x1)/2,my=(y0+y1)/2-30*(seed%2?1:-1);for(const [ww,c,al] of[[w*2.4,'#2a4aa8',.75],[w*1.5,'#7ac0ff',.95],[w*.5,'#ffffff',1]]){cx.globalAlpha=a*al;cx.strokeStyle=c;cx.lineWidth=ww;cx.lineCap='round';cx.beginPath();cx.moveTo(x0,y0);cx.quadraticCurveTo(mx,my,x1,y1);cx.stroke()}cx.globalAlpha=1};
reg('cm_angelrush',(f,s,m)=>{const D=s.T*m,d=f.f,hs={fx:{},_vt:'light'};lock(f,1.2);f.ic=Math.max(f.ic||0,1.1);f.sa=Math.max(f.sa||0,1.1);const tg=foeOf(f);if(!tg)return;pop(f.x,f.y-f.r-44,'ANGELIC RUSH','#bfe8ff',20);
 const sx=f.x,sy=f.y-f.r,tx=tg.x,ty=tg.y-tg.r;const wp=[[sx,sy],[tx-d*150,ty-40],[tx+d*130,ty+20],[tx-d*90,ty-30],[tx+d*110,ty-10],[tx-d*(tg.r+46),ty]];
 add({dur:.95,dr:(cx,e,u,k)=>{const a=fade(k,.04,.35),seg=Math.min(wp.length-1,Math.floor(u/.11)),p=Math.min(1,(u-seg*.11)/.11);for(let i=0;i<=seg&&i<wp.length-1;i++){const q=i<seg?1:p,x1=wp[i][0]+(wp[i+1][0]-wp[i][0])*q,y1=wp[i][1]+(wp[i+1][1]-wp[i][1])*q;ribbon(cx,wp[i][0],wp[i][1],x1,y1,8,a,i)}
   for(let i=1;i<=seg&&i<wp.length;i++){ghost(cx,wp[i][0],wp[i][1],f.r*.9,'#bfe8ff',a*(.45-(seg-i)*.08));add_(cx,1);gl(cx,wp[i][0],wp[i][1],40,'#9ad8ff',a*.5);add_(cx,0);if(i<wp.length-1&&i<=seg)for(let j=0;j<4;j++){const an=j*TAU/4+u*3;L2(cx,wp[i][0],wp[i][1],wp[i][0]+Math.cos(an)*22,wp[i][1]+Math.sin(an)*22,2,'#ffffff',a*.7)}}}});
 wp.slice(1).forEach((p,i)=>after(f,.11*(i+1),()=>{const e=foeOf(f);if(!e)return;const last=i===wp.length-2;if(!last){hitAt(f,s,e.x,e.y-e.r,90,80,D*.11,110,.12,{hs});A.pt(e.x,e.y-e.r,'#bfe8ff',7,240,.35);shake(4)}
  else{f.x=cl(p[0],30,VW-30);f.f=sg(e.x-f.x)||f.f;hitAt(f,s,e.x,e.y-e.r,100,90,D*.45,620,.6,{hs,big:1});shake(22);pop(e.x,e.y-e.r-60,'*tap*','#ffffff',18);
   add({x:e.x,y:e.y-e.r,dur:.7,dr:(cx,q,u,k)=>{const p=1-k;add_(cx,0);for(let j=0;j<10;j++){const a=j*TAU/10+u,r0=25+u*180;L2(cx,q.x+Math.cos(a)*r0,q.y+Math.sin(a)*r0,q.x+Math.cos(a)*(r0+55*p),q.y+Math.sin(a)*(r0+55*p),4*p+1,'#ffffff',p)}ellRing(cx,q.x,GY,30+u*380,8+u*26,5*p+1,'#bfe8ff',p)}});
   add({x:e.x,y:e.y-e.r,dur:.6,dr:(cx,q,u,kk)=>{const pp=1-kk;add_(cx,1);gl(cx,q.x,q.y,80*pp+20,'#ffffff',pp);add_(cx,0);ringP(cx,q.x,q.y,10+u*160,5*pp+1,'#bfe8ff',pp);ringP(cx,q.x,q.y,6+u*100,3*pp+1,'#ffffff',pp)}})}}));
});
const clockFace=(cx,x,y,R,u,a,back)=>{cx.globalAlpha=a;cx.strokeStyle='#15101a';cx.lineWidth=7;cx.beginPath();cx.arc(x,y,R,0,TAU);cx.stroke();cx.strokeStyle='#bfe8ff';cx.lineWidth=3.6;cx.beginPath();cx.arc(x,y,R,0,TAU);cx.stroke();cx.strokeStyle='#ffffff';cx.lineWidth=1.6;cx.beginPath();cx.arc(x,y,R*.93,0,TAU);cx.stroke();
 for(let i=0;i<12;i++){const an=i*TAU/12-Math.PI/2,r0=R*(i%3?.84:.78);cx.strokeStyle='#e8f4ff';cx.lineWidth=i%3?2.2:4;cx.beginPath();cx.moveTo(x+Math.cos(an)*r0,y+Math.sin(an)*r0);cx.lineTo(x+Math.cos(an)*R*.92,y+Math.sin(an)*R*.92);cx.stroke()}
 const h1=-Math.PI/2+(back?-1:1)*u*7,h2=-Math.PI/2+(back?-1:1)*u*.9;for(const [an,len,w] of[[h1,.74,3.4],[h2,.5,5]]){cx.strokeStyle='#15101a';cx.lineWidth=w+3;cx.beginPath();cx.moveTo(x,y);cx.lineTo(x+Math.cos(an)*R*len,y+Math.sin(an)*R*len);cx.stroke();cx.strokeStyle='#ffffff';cx.lineWidth=w;cx.beginPath();cx.moveTo(x,y);cx.lineTo(x+Math.cos(an)*R*len,y+Math.sin(an)*R*len);cx.stroke()}
 cx.fillStyle='#ffffff';cx.beginPath();cx.arc(x,y,5,0,TAU);cx.fill();cx.globalAlpha=1};
reg('cm_stillness',(f,s,m)=>{const D=s.T*m,d=f.f,hs={fx:{},_vt:'light'};lock(f,3.0);f.ic=Math.max(f.ic||0,3.1);f.sa=Math.max(f.sa||0,3.0);const tg0=foeOf(f);if(!tg0)return;pop(f.x,f.y-f.r-50,'LET\'S TURN BACK TIME.','#bfe8ff',15);after(f,.9,()=>pop(f.x,f.y-f.r-62,'HEAVENLY STILLNESS','#ffffff',22));
 let frozen=null;const marks=[];
 /* staff-tap: a halo ring spreads from Whis, then the world drains of colour and a clock face unfolds behind the rival; its hands wind backwards */
 add({dur:2.4,dr:(cx,e,u,k)=>{const a=fade(k,.06,.12),tg=foeOf(f),X=tg?tg.x:tg0.x,Y=GY-110;
   if(u<.7){add_(cx,0);ringP(cx,f.x,f.y-f.r*.5,20+u*320,5*(1-u/.7)+1,'#bfe8ff',1-u/.7);ringP(cx,f.x,f.y-f.r*.5,10+u*200,3*(1-u/.7)+1,'#ffffff',1-u/.7)}
   const w=ez(Math.min(1,Math.max(0,(u-.5)/.4)))*(u>2.1?1-(u-2.1)/.3:1);cx.globalAlpha=.38*w;cx.fillStyle='#8aa0c8';cx.fillRect(0,0,VW,GY+40);cx.globalAlpha=1;
   if(w>0){clockFace(cx,X,Y,150*ez(Math.min(1,(u-.5)/.6)),u,a*w,1);add_(cx,0);for(let i=0;i<30;i++){const px=R(i,1)*VW,py=((R(i,2)*GY+u*14*(i%3))%GY);cx.globalAlpha=.55*w;cx.fillStyle='#ffffff';cx.fillRect(px,py,3,3)}cx.globalAlpha=1}
   for(const mk of marks){const q=Math.min(1,(u-mk.t)/.12);if(q<0)continue;slashLine(cx,mk.x,mk.y,100,mk.an,5,'#ffffff',.9);slashLine(cx,mk.x,mk.y,100,mk.an,2,'#7aa8e8',1)}}});
 /* while time is stopped he strolls up and taps the rival again and again - each tap leaves a frozen streak and no damage lands yet */
 after(f,.9,()=>{const e=foeOf(f);if(!e||!alive(f))return;const x0=f.x;f.x=cl(e.x-sg(e.x-f.x||d)*(e.r+50),30,VW-30);f.f=sg(e.x-f.x)||f.f;
  for(let i=0;i<7;i++)after(f,i*.15,()=>{const v=foeOf(f);if(!v)return;marks.push({t:(A.G.t||0)*0+ (i*.15+.9-.9),x:v.x+(R(i,1)-.5)*30,y:v.y-v.r+(R(i,2)-.5)*50,an:i*.9});marks[marks.length-1].t=0;A.pt(v.x,v.y-v.r,'#ffffff',3,120,.3)});
  /* time resumes: every tap lands at once */
  after(f,1.4,()=>{const v=foeOf(f);if(!v)return;const X=v.x,Y=v.y-v.r;shake(36);A.G.fl=Math.max(A.G.fl,.9);pop(X,Y-80,'…AND TIME MOVES.','#ffffff',18);
   const snap=marks.slice();add({dur:1.2,dr:(cx,q,u,k)=>{add_(cx,0);snap.forEach((mk,i)=>{const t=u-i*.06;if(t<0||t>.5)return;const p=1-t/.5;ringP(cx,mk.x,mk.y,8+t*220,6*p+1,'#ffffff',p);ringP(cx,mk.x,mk.y,4+t*130,3*p+1,'#7aa8e8',p)});const p=1-k;ellRing(cx,X,GY,u*520,14+u*30,7*p+1,'#bfe8ff',p);for(let j=0;j<14;j++){const a=j*TAU/14,r0=40+u*330;L2(cx,X+Math.cos(a)*r0,Y+Math.sin(a)*r0,X+Math.cos(a)*(r0+70*p),Y+Math.sin(a)*(r0+70*p),3*p+1,'#e8f4ff',p)}}});
   for(let i=1;i<=6;i++)after(f,i*.04,()=>hitAt(f,s,X,Y,130,130,D*.085,120,.12,{hs}));
   after(f,.28,()=>hitAt(f,s,X,Y,170,160,D*.49,940,1,{hs,big:1}));
   add({dur:1.2,dr:(cx,q,u,k)=>{const p=1-k;add_(cx,1);gl(cx,X,Y,180*p+40,'#ffffff',Math.max(0,1-u*1.6));add_(cx,0);for(const mk of marks)slashLine(cx,X+(mk.x-X)*(1-u),Y+(mk.y-Y)*(1-u),140*p+30,mk.an,6*p+1,'#ffffff',p);ringP(cx,X,Y,u*380,8*p+1,'#bfe8ff',p);ringP(cx,X,Y,u*240,5*p+1,'#ffffff',p);ellRing(cx,X,GY,u*460,14+u*24,6*p+1,'#9ad8ff',p*.8)}})})})});

/* ====================================================== install into the move tables ====================================================== */
const SP={GOKU:'cm_kame',IGNIS:'cm_roar',GLACIO:'cm_lance',BLITZ:'cm_godspeed',NULL:'cm_blue',ATLAS:'cm_detroit',ZEPHYR:'cm_hiraishin',LUFFY:'cm_pistol',FRIEZA:'cm_deathbeam',BROLY:'cm_eraser',GOHAN:'cm_masenko',VEGETA:'cm_galick',TRUNKS:'cm_burning',RASEN:'cm_naruto_rasengan',MADARA:'cm_gokakyu',BEERUS:'cm_hakai',ZENO:'cm_erase',JIREN:'cm_powerimpact',KAIDO:'cm_bagua',WHIS:'cm_angelrush'};
const UL={GOKU:'cm_spiritbomb',IGNIS:'cm_crimson',GLACIO:'cm_icefloor',BLITZ:'cm_whirlwind',NULL:'cm_purple',ATLAS:'cm_manchester',ZEPHYR:'cm_roundslash',LUFFY:'cm_elephant',FRIEZA:'cm_supernova',BROLY:'cm_omegastorm',GOHAN:'cm_superkame',VEGETA:'cm_finalflash',TRUNKS:'cm_heatdome',RASEN:'cm_rasenshuriken',MADARA:'cm_tengai',BEERUS:'cm_sphere',ZENO:'cm_erasure',JIREN:'cm_meteorburst',KAIDO:'cm_blastbreath',WHIS:'cm_stillness'};
/* hand-set budgets where the old kit had none (Goku was a plain beam / seq) */
const FIX={GOKU:{sT:136,uT:520}};
const POSE={cm_kame:'fwd',cm_roar:'fwd',cm_lance:'fwd',cm_godspeed:'dash',cm_spiritbomb:'up',cm_crimson:'dash',cm_icefloor:'none',cm_whirlwind:'flur',cm_blue:'fwd',cm_purple:'fwd',cm_detroit:'fwd',cm_manchester:'dash',cm_hiraishin:'dash',cm_roundslash:'flur',cm_pistol:'fwd',cm_elephant:'fwd',cm_deathbeam:'fwd',cm_supernova:'up',cm_eraser:'fwd',cm_omegastorm:'up',cm_masenko:'up',cm_superkame:'fwd',cm_galick:'fwd',cm_finalflash:'fwd',cm_burning:'fwd',cm_heatdome:'up',cm_naruto_rasengan:'dash',cm_rasenshuriken:'fwd',cm_gokakyu:'fwd',cm_tengai:'up',cm_hakai:'fwd',cm_sphere:'up',cm_erase:'fwd',cm_erasure:'up',cm_powerimpact:'fwd',cm_meteorburst:'flur',cm_bagua:'fwd',cm_blastbreath:'up',cm_angelrush:'dash',cm_stillness:'none'};
const NAMES={IGNIS:{u:'Crimson Lotus: Exploding Flame Blade'}};
/* damage trim per fighter, keeps win-rates where the original balance pass put them (BBX.sim, 48 fights each) */
const TUNE={GOKU:.95,IGNIS:1.1,GLACIO:.5,BLITZ:.95,NULL:1,ATLAS:1.5,ZEPHYR:1,LUFFY:1,FRIEZA:.95,BROLY:1.1,GOHAN:1,VEGETA:.92,TRUNKS:.95,RASEN:1.35,MADARA:1,BEERUS:1.5,ZENO:1.3,JIREN:1.5,KAIDO:1.1,WHIS:1};
function installCanon(){
 for(const id in SP){const K=A.KIT[id];if(!K)continue;const o=K.s,fx=FIX[id];
  K.s=Object.assign({},o,{k:'sig',sg:SP[id],T:Math.round(((fx&&fx.sT)||o.T||Math.max(40,S.budget(o)))*(TUNE[id]||1)),pose:POSE[SP[id]]||'fwd',d:Math.max(8,Math.round(((fx&&fx.sT)||o.T||60)/6))});delete K.s.seq;
  S.SPECIALS[id]=SP[id]}
 for(const id in UL){const K=A.KIT[id];if(!K)continue;const o=K.u,fx=FIX[id],nm=(NAMES[id]&&NAMES[id].u)||o.nm||(o.seq&&(o.seq.find(q=>q.nm)||{}).nm)||id;
  K.u=Object.assign({},o,{k:'sig',sg:UL[id],T:Math.round(((fx&&fx.uT)||o.T||Math.max(110,Math.min(300,S.budget(o))))*(TUNE[id]||1)),nm,c:o.c||'#fff',pose:POSE[UL[id]]||'none',d:Math.max(8,Math.round(((fx&&fx.uT)||o.T||200)/6))});delete K.u.seq;
  S.H['u_'+id]=S.H[UL[id]];S.ULTS[id]=(f,s,m)=>S.H[UL[id]](f,s,m)}
}
installCanon();
window.BBCANON={install:installCanon,reg,split,lance,crystal,ghost,beamDraw,fireCone,iceSeal,zig,SP,UL};
})();
