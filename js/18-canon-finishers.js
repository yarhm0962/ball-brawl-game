/* ===== v20 CANON FINISHERS (hand-made ultimates replacing generic engine reskins) =====
   JOTARO  Star Platinum: The World - the stand appears, time stops, a 16-hit ORA barrage, then time resumes.
   KENSHIRO Tenha Kassatsu - rapid pressure-point jabs, the Big Dipper marks the foe, "you are already dead", the foe bursts.
   ZENO    Omni-King Erasure - Zeno raises a hand, a white sphere swallows the foe and erases it pixel by pixel.
   GIORNO  Return to Zero - Gold Experience Requiem: arrow, golden butterflies, MUDA barrage, then the foe's ki is returned to zero.
   Same damage budget as before (BBSIG.budget x ULTRIM). Edit the numbers at the top of each block to retune. */
(()=>{
const S=window.BBSIG,A=window.BBAPI;if(!S||!S.X||!A)return;
const {add,hitAt,after,lock,shake,gl,add_,ringP,text,burst,R,cl,VW,GY,TAU,sg,fade}=S.X;
const nearOf=f=>A.near(f);
const ez=x=>x<0?0:x>1?1:x*x*(3-2*x);
const freeze=(f,dur,col,tint)=>{const g=A.G;g.tsT=dur;g.tsC=tint||'#222244';g.fl=Math.max(g.fl,.5);g.sh=Math.max(g.sh,10);for(const e of A.foes(f)){e.frz=Math.max(e.frz||0,e.boss?dur*.4:dur);e.frc=col}f.ic=Math.max(f.ic,dur+.25)};
const vt=o=>({_vt:o});
const L2=(cx,x0,y0,x1,y1,w,c)=>{cx.strokeStyle=c;cx.lineWidth=w;cx.lineCap='round';cx.beginPath();cx.moveTo(x0,y0);cx.lineTo(x1,y1);cx.stroke()};
/* a humanoid stand: torso + head + mane, two thick arms that reach for tx,ty */
function stand(cx,x,y,d,sc,C,arms){cx.save();cx.translate(x,y);cx.scale(d*sc,sc);gl(cx,0,-60,140,C.glow,.5);cx.fillStyle=C.skin;cx.strokeStyle=C.out;cx.lineWidth=3;
 cx.beginPath();cx.moveTo(-36,-72);cx.quadraticCurveTo(0,-88,36,-72);cx.lineTo(24,0);cx.lineTo(-24,0);cx.closePath();cx.fill();cx.stroke();
 cx.fillStyle=C.skin;cx.strokeStyle=C.out;cx.lineWidth=3;for(const sx of[-1,1]){cx.beginPath();cx.arc(sx*36,-68,17,0,TAU);cx.fill();cx.stroke()}
 cx.strokeStyle=C.out;cx.lineWidth=2;cx.beginPath();cx.moveTo(0,-72);cx.lineTo(0,-8);cx.moveTo(-18,-50);cx.lineTo(18,-50);cx.moveTo(-16,-30);cx.lineTo(16,-30);cx.stroke();
 cx.fillStyle=C.skin;cx.strokeStyle=C.out;cx.lineWidth=3;cx.beginPath();cx.arc(0,-98,19,0,TAU);cx.fill();cx.stroke();
 cx.fillStyle=C.hair;cx.beginPath();cx.moveTo(-21,-102);cx.lineTo(-32,-126);cx.lineTo(-9,-114);cx.lineTo(0,-136);cx.lineTo(10,-114);cx.lineTo(32,-126);cx.lineTo(21,-102);cx.closePath();cx.fill();
 cx.fillStyle='#fff';cx.fillRect(-12,-100,8,3);cx.fillRect(4,-100,8,3);if(C.heart){cx.fillStyle=C.heart;cx.beginPath();cx.arc(0,-48,7,0,TAU);cx.fill()}
 cx.restore();
 if(arms)for(const a of arms){const sx=x+d*sc*(a.s*30),sy=y-sc*66,ex=a.x,ey=a.y;L2(cx,sx,sy,ex,ey,20*sc,C.out);L2(cx,sx,sy,ex,ey,14*sc,C.skin);cx.fillStyle=C.skin;cx.strokeStyle=C.out;cx.lineWidth=3;cx.beginPath();cx.arc(ex,ey,15*sc,0,TAU);cx.fill();cx.stroke();if(a.glow)gl(cx,ex,ey,34*sc,C.glow,.9)}}
const armsAt=(f,foe,t,t0,gap,sc,n)=>{const i=Math.floor((t-t0)/gap),p=((t-t0)/gap)-i;if(t<t0||i>=n)return null;const jit=(R(i,3)-.5)*70,ty=foe.y-foe.r+jit,tx=foe.x-sg(foe.x-f.x)*(foe.r*.4),ext=p<.55?ez(p/.55):1-ez((p-.55)/.45)*.5;const d=f.f||1,sx0=f.x-d*34+d*(i%2?-1:1)*30,sy0=f.y-f.r*1.6-sc*66;const lerp=(a,b)=>a+(b-a)*ext;
 const res=[{s:i%2?-1:1,x:lerp(sx0,tx),y:lerp(sy0,ty),glow:1},{s:i%2?1:-1,x:sx0+d*10,y:sy0+30}];return res};

/* ============ JOTARO - STAR PLATINUM: THE WORLD ============ */
S.H.u_JOTARO=(f,s,m)=>{try{
 const D=s.T*m,d=f.f,n=16,gap=.06,t0=.6,TT=t0+n*gap+.55,C={skin:'#8a6ae0',out:'#241048',hair:'#15102a',glow:'#b090ff'};
 lock(f,TT);f.xt=Math.max(f.xt,TT);freeze(f,TT-.1,'#9a7aff','#0a0a22');
 const e0=nearOf(f);if(e0){f.x=cl(e0.x-sg(e0.x-f.x)*100,30,VW-30);f.f=sg(e0.x-f.x)||f.f}
 after(f,.05,()=>A.pop(f.x,f.y-f.r*3,'ZA WARUDO!','#b090ff',24));
 add({dur:TT,dr:(cx,e,u,k)=>{const fo=nearOf(f);if(!fo)return;const a=fade(k,.08,.12),dd=f.f||1,sc=1.15,sx=f.x-dd*46,sy=f.y-f.r*.2;cx.save();cx.globalAlpha=a*Math.min(1,u/.3);add_(cx,0);
  /* time-stop ripple */ if(u<.5)ringP(cx,f.x,f.y-f.r,u*900,6,'#cdbcff',1-u*2);
  stand(cx,sx,sy,dd,sc,C,armsAt(f,fo,u,t0,gap,sc,n));cx.restore();
  const i=Math.floor((u-t0)/gap);if(u>t0&&i<n){cx.save();add_(cx,1);const p=((u-t0)/gap)-i,tx=fo.x,ty=fo.y-fo.r+(R(i,3)-.5)*70;ringP(cx,tx,ty,10+p*40,3,'#d8c8ff',1-p);text(cx,i%3?'ORA!':'ORAAA!',tx-dd*30,ty-44-(i%2)*14,i%3?22:30,'#c8b0ff',1-p*.5,(R(i,4)-.5)*.5);cx.restore()}}});
 for(let i=0;i<n;i++)after(f,t0+i*gap,()=>{const e=nearOf(f);if(!e)return;const last=i===n-1;hitAt(f,s,e.x,e.y-e.r,110+e.r,100,D*(last?.2:.8/(n-1)),last?900:70,last?.9:.06,{hs:vt('fist'),big:last});A.pt(e.x,e.y-e.r,'#b090ff',3,220,.25);shake(last?16:3);if(last){burst(e.x,e.y-e.r,'#b090ff',240,.6,{star:1});A.G.fl=Math.max(A.G.fl,.5)}});
 after(f,t0+n*gap+.1,()=>A.pop(f.x,f.y-f.r*3,'TOKI WA UGOKIDASU','#fff',20))}catch(err){S.X.oops('ult','JOTARO',err)}};

/* ============ KENSHIRO - TENHA KASSATSU (Hokuto Hyakuretsu Ken -> "you are already dead") ============ */
const dipper=[[0,0],[46,-10],[88,-2],[128,-18],[150,-62],[196,-56],[212,-100]];
S.H.u_KENSHIRO=(f,s,m)=>{try{
 const D=s.T*m,n=26,gap=.038,t0=.35,tJ=t0+n*gap,tMark=.7,TT=tJ+tMark+.5;
 lock(f,TT);f.xt=Math.max(f.xt,TT);freeze(f,tJ+tMark-.05,'#ffd8a0','#100808');
 const e0=nearOf(f);if(e0){f.x=cl(e0.x-sg(e0.x-f.x)*88,30,VW-30);f.f=sg(e0.x-f.x)||f.f}
 add({dur:TT,dr:(cx,e,u,k)=>{const fo=nearOf(f);if(!fo)return;const dd=f.f||1,a=fade(k,.05,.1);cx.save();
  if(u>t0&&u<tJ){const i=Math.floor((u-t0)/gap),p=((u-t0)/gap)-i;add_(cx,1);for(let q=0;q<4;q++){const ii=i-q,yy=fo.y-fo.r+(R(ii,5)-.5)*90,xx=fo.x-dd*(40+q*8);L2(cx,f.x+dd*f.r,f.y-f.r+(R(ii,6)-.5)*50,xx,yy,(5-q)*2,'#ffe8b0');gl(cx,xx,yy,26-q*5,'#ffcf7a',(1-q*.25)*(1-p*.5))}text(cx,'ATATATATA!',f.x+dd*60,fo.y-fo.r*3.4-(i%2)*10,28,'#ffe0a0',1,(R(i,2)-.5)*.2)}
  if(u>=tJ){const q=Math.min(1,(u-tJ)/.35),ox=fo.x-90,oy=fo.y-fo.r*4.4;add_(cx,1);cx.globalAlpha=a*q;for(let j=1;j<dipper.length;j++)L2(cx,ox+dipper[j-1][0],oy+dipper[j-1][1],ox+dipper[j][0],oy+dipper[j][1],2,'#ffffff');for(let j=0;j<dipper.length;j++){gl(cx,ox+dipper[j][0],oy+dipper[j][1],18+Math.sin(u*14+j)*3,j===6?'#ff3a3a':'#ffe8a0',.95);cx.fillStyle='#fff';cx.beginPath();cx.arc(ox+dipper[j][0],oy+dipper[j][1],3,0,TAU);cx.fill()}
   ringP(cx,fo.x,fo.y-fo.r,30+q*70,3,'#ff3a3a',a*(1-q*.4));if(u>tJ+.2)text(cx,'YOU ARE ALREADY DEAD.',fo.x,fo.y+fo.r+34,26,'#ff4a4a',Math.min(1,(u-tJ-.2)*4)*a)}cx.restore()}});
 for(let i=0;i<n;i++)after(f,t0+i*gap,()=>{const e=nearOf(f);if(!e)return;hitAt(f,s,e.x,e.y-e.r,100+e.r,100,D*.55/n,28,.03,{hs:vt('fist')});A.pt(e.x+(R(i,1)-.5)*40,e.y-e.r+(R(i,2)-.5)*60,'#ffd890',2,200,.2);shake(2)});
 after(f,tJ+tMark,()=>{const e=nearOf(f);if(!e)return;hitAt(f,s,e.x,e.y-e.r,160+e.r,140,D*.45,950,.95,{hs:vt('fist'),big:1});burst(e.x,e.y-e.r,'#ff4a4a',280,.7,{star:1});burst(e.x,e.y-e.r,'#ffffff',160,.5);A.pop(e.x,e.y-e.r*4,'HIDEBU!','#ff4a4a',30);shake(20);A.G.fl=Math.max(A.G.fl,.7)})}catch(err){S.X.oops('ult','KENSHIRO',err)}};

/* ============ ZENO - OMNI-KING ERASURE ============ */
S.H.u_ZENO=(f,s,m)=>{try{
 const D=s.T*m,TT=2.1,t0=.45,n=8;lock(f,TT);f.xt=Math.max(f.xt,TT);freeze(f,TT-.2,'#ffffff','#ffffff');
 after(f,.05,()=>A.pop(f.x,f.y-f.r*3,'...ERASE.','#ffd0f0',24));
 add({dur:TT,dr:(cx,e,u,k)=>{const fo=nearOf(f);if(!fo)return;const dd=f.f||1,a=fade(k,.06,.22),hx=f.x+dd*(f.r+20),hy=f.y-f.r*1.2-ez(Math.min(1,u/.3))*26;cx.save();add_(cx,1);gl(cx,hx,hy,30+Math.min(1,u/.3)*40,'#ffd0f0',.8*a);ringP(cx,hx,hy,16+(u*60)%50,2,'#fff',.5*a);
  const q=ez(Math.max(0,(u-t0)/1.1)),r=q*210,cxx=fo.x,cyy=fo.y-fo.r;add_(cx,0);if(q>0){cx.globalAlpha=.94*a;cx.fillStyle='#fff';cx.beginPath();cx.arc(cxx,cyy,r,0,TAU);cx.fill();for(let i=0;i<70;i++){const an=R(i,1)*TAU,rr=r*(.92+R(i,2)*.28),sz=4+R(i,3)*14;cx.globalAlpha=a*(1-R(i,4)*.7);cx.fillStyle=i%3?'#fff':'#ffb0e8';cx.fillRect(cxx+Math.cos(an)*rr,cyy+Math.sin(an)*rr,sz,sz)}}
  if(u>t0+1.1){const z=Math.min(1,(u-t0-1.1)/.5);cx.globalAlpha=a*(1-z);cx.fillStyle='#fff';cx.beginPath();cx.arc(cxx,cyy,210+z*120,0,TAU);cx.fill();add_(cx,1);ringP(cx,cxx,cyy,210+z*320,6,'#ffb0e8',(1-z)*a)}cx.restore()}});
 for(let i=0;i<n;i++)after(f,t0+.15+i*.13,()=>{const e=nearOf(f);if(!e)return;const last=i===n-1;hitAt(f,s,e.x,e.y-e.r,200+e.r,160,D*(last?.35:.65/(n-1)),last?700:20,last?.9:.05,{hs:vt('psy'),big:last});A.pt(e.x,e.y-e.r,'#ffffff',6,240,.4);shake(last?16:4);if(last){burst(e.x,e.y-e.r,'#ffb0e8',300,.8,{star:1});A.G.fl=Math.max(A.G.fl,.9)}})}catch(err){S.X.oops('ult','ZENO',err)}};

/* ============ GIORNO - RETURN TO ZERO (Gold Experience Requiem) ============ */
S.H.u_GIORNO=(f,s,m)=>{try{
 const D=s.T*m,n=14,gap=.07,t0=.8,TT=t0+n*gap+.8,C={skin:'#ffd84a',out:'#6a4a00',hair:'#fff2a0',glow:'#fff0a0',heart:'#ff5a3a'};
 lock(f,TT);f.xt=Math.max(f.xt,TT);freeze(f,TT-.2,'#fff0a0','#2a2000');
 const e0=nearOf(f);if(e0){f.x=cl(e0.x-sg(e0.x-f.x)*110,30,VW-30);f.f=sg(e0.x-f.x)||f.f}
 after(f,.05,()=>A.pop(f.x,f.y-f.r*3,'GOLD EXPERIENCE REQUIEM','#fff0a0',22));
 add({dur:TT,dr:(cx,e,u,k)=>{const fo=nearOf(f);if(!fo)return;const dd=f.f||1,a=fade(k,.08,.15),sc=1.2,sx=f.x-dd*50,sy=f.y-f.r*.1;cx.save();add_(cx,1);
  /* the golden arrow pierces the stand's heart */ if(u<.8){const q=ez(u/.6);cx.globalAlpha=a;cx.save();cx.translate(f.x+dd*60-dd*60*q,f.y-f.r*2.3+30*q);cx.rotate(dd*(2.2-q*.5));cx.fillStyle='#ffe066';cx.fillRect(-46,-3,70,6);cx.beginPath();cx.moveTo(34,0);cx.lineTo(18,-12);cx.lineTo(18,12);cx.fill();cx.restore();gl(cx,f.x,f.y-f.r*1.8,50+q*70,'#fff0a0',.6*a)}
  /* butterflies */ for(let i=0;i<22;i++){const ph=u*5+i,bx=f.x+Math.cos(i*1.7+u*1.4)*(60+i*9)*(.4+Math.min(1,u)),by=f.y-f.r*1.8+Math.sin(i*2.3+u*2)*60-i*3,w=Math.abs(Math.sin(ph*3))*9+2;cx.globalAlpha=a*.9;cx.fillStyle=i%2?'#ffe066':'#fff6c0';cx.beginPath();cx.ellipse(bx-5,by,w,6,-.4,0,TAU);cx.ellipse(bx+5,by,w,6,.4,0,TAU);cx.fill()}
  add_(cx,0);cx.globalAlpha=a*Math.min(1,u/.5);const ar=armsAt(f,fo,u,t0,gap,sc,n);stand(cx,sx,sy,dd,sc,C,ar);
  const i=Math.floor((u-t0)/gap);if(u>t0&&i<n){add_(cx,1);const p=((u-t0)/gap)-i;text(cx,i%2?'MUDA!':'MUDA MUDA!',fo.x-dd*20,fo.y-fo.r*3-(i%2)*14,i%2?22:28,'#ffe066',1-p*.4,(R(i,4)-.5)*.4)}
  if(u>t0+n*gap){const z=Math.min(1,(u-t0-n*gap)/.5);add_(cx,1);for(let j=0;j<3;j++)ringP(cx,fo.x,fo.y-fo.r,z*(100+j*50)+10,4-j,'#fff0a0',(1-z)*a);text(cx,'RETURN TO ZERO',fo.x,fo.y-fo.r*3.6,30,'#fff0a0',Math.min(1,z*3)*a)}cx.restore()}});
 for(let i=0;i<n;i++)after(f,t0+i*gap,()=>{const e=nearOf(f);if(!e)return;const last=i===n-1;hitAt(f,s,e.x,e.y-e.r,110+e.r,100,D*(last?.25:.75/(n-1)),last?800:60,last?.9:.06,{hs:vt('gold'),big:last});A.pt(e.x,e.y-e.r,'#ffe066',3,220,.25);shake(last?15:3);if(last){burst(e.x,e.y-e.r,'#ffe066',260,.7,{star:1});A.G.fl=Math.max(A.G.fl,.6);if(typeof e.en==='number')e.en=0}})}catch(err){S.X.oops('ult','GIORNO',err)}};
})();
