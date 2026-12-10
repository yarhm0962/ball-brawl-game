/* ===== v3.1.5 KAIDO - AZURE DRAGON (redesign) =====
   One drawing kit for the whole dragon, used by two scenes:
     1) BLAST BREATH (ultimate): a long serpent rises out of a rift behind Kaido, rears over him, aims at the foe, and breathes fire that STARTS INSIDE ITS MOUTH.
     2) TRANSFORMATION cinematic: storm clouds gather, the dragon spirals down around Kaido, roars, then dives into his chest (the form is revealed in the burst).
   The fire is drawn in the HEAD's own coordinate frame (between the maw interior and the teeth), so it can never drift away from the jaws:
   if the head turns, the flame turns with it.  Edit the numbers in SPINE / mouthGeom() to retune.  Everything is drawn in code.
   Re-registers cm_blastbreath (replaces the v22 version in js/26) and wraps BBAN.tcine for KAIDO only. */
(()=>{
const S=window.BBSIG,A=window.BBAPI;if(!S||!S.X||!A||!A.KIT)return;
const {add,hitAt,after,lock,shake,gl,add_,ringP,ellRing,burst,R,fade,cl,VW,GY,TAU,bolt}=S.X;
const ER=window.BBSIGERR=window.BBSIGERR||[];
const oops=(id,e)=>{if(ER.length<40)ER.push('kaido:'+id+':'+(e&&e.message||e))};
const ez=x=>x<0?0:x>1?1:x*x*(3-2*x);
const INK='#0a1230';
const pop=(x,y,t,c,sz)=>A.pop(x,y,t,c,sz||16);
const alive=f=>A.OK(f)&&f.st<=0&&f.frz<=0;
const foeOf=f=>A.near(f);
const split=(D,n,fin)=>{const dm=D/(n-1+fin);return{dm,fin:dm*fin}};

/* ---------- geometry helpers ---------- */
const crom=(P,n)=>{const m=P.length-1,out=[];for(let i=0;i<=n;i++){const t=i/n*m,k=Math.min(m-1,t|0),s=t-k,a=P[Math.max(0,k-1)],b=P[k],c=P[k+1],e=P[Math.min(m,k+2)],s2=s*s,s3=s2*s;
 out.push([.5*(2*b[0]+(-a[0]+c[0])*s+(2*a[0]-5*b[0]+4*c[0]-e[0])*s2+(-a[0]+3*b[0]-3*c[0]+e[0])*s3),.5*(2*b[1]+(-a[1]+c[1])*s+(2*a[1]-5*b[1]+4*c[1]-e[1])*s2+(-a[1]+3*b[1]-3*c[1]+e[1])*s3)])}return out};
/* samples -> {x,y,tangent,normal,half-width}; tail tapers to a point, neck narrows toward the head */
const prep=(pts,Wb)=>{const n=pts.length,o=[];let acc=0;
 for(let i=0;i<n;i++){const a=pts[Math.max(0,i-1)],b=pts[Math.min(n-1,i+1)];let tx=b[0]-a[0],ty=b[1]-a[1];const l=Math.hypot(tx,ty)||1;tx/=l;ty/=l;if(i)acc+=Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]);o.push({x:pts[i][0],y:pts[i][1],tx,ty,nx:-ty,ny:tx,s:acc})}
 const tot=acc||1;for(const q of o){const fh=tot-q.s,tl=Math.min(1,q.s/(Wb*9)),nk=fh<Wb*5?.58+.42*(fh/(Wb*5)):1;q.w=Wb*(.08+.92*Math.pow(Math.sin(tl*Math.PI/2),.85))*nk}return o};
/* tapered curved horn */
const taper=(cx,P,w0,w1,fill,lw)=>{const Q=crom(P,18),n=Q.length,Lh=[],Rh=[];
 for(let i=0;i<n;i++){const a=Q[Math.max(0,i-1)],b=Q[Math.min(n-1,i+1)];let tx=b[0]-a[0],ty=b[1]-a[1];const l=Math.hypot(tx,ty)||1;tx/=l;ty/=l;const w=w0+(w1-w0)*i/(n-1);Lh.push([Q[i][0]-ty*w,Q[i][1]+tx*w]);Rh.push([Q[i][0]+ty*w,Q[i][1]-tx*w])}
 cx.beginPath();Lh.forEach((p,i)=>i?cx.lineTo(p[0],p[1]):cx.moveTo(p[0],p[1]));for(let i=n-1;i>=0;i--)cx.lineTo(Rh[i][0],Rh[i][1]);cx.closePath();cx.fillStyle=fill;cx.fill();cx.strokeStyle=INK;cx.lineWidth=lw||2.2;cx.lineJoin='round';cx.stroke();
 cx.strokeStyle='#ffffff';cx.globalAlpha=.55;cx.lineWidth=1.2;cx.beginPath();for(let i=1;i<n-2;i++){const p=Lh[i];i>1?cx.lineTo(p[0]*.7+Q[i][0]*.3,p[1]*.7+Q[i][1]*.3):cx.moveTo(p[0]*.7+Q[i][0]*.3,p[1]*.7+Q[i][1]*.3)}cx.stroke();cx.globalAlpha=1};

/* ---------- serpent body (samples i0..i1 of prepared spine Q).  Belly = +normal side, back = -normal side ---------- */
const rib=(cx,Q,i0,i1,a0,a1,fill,pad)=>{pad=pad||0;cx.beginPath();
 for(let i=i0;i<=i1;i++){const q=Q[i],o=a1*q.w+(Math.abs(a1)>=1?Math.sign(a1)*pad:0);i>i0?cx.lineTo(q.x+q.nx*o,q.y+q.ny*o):cx.moveTo(q.x+q.nx*o,q.y+q.ny*o)}
 for(let i=i1;i>=i0;i--){const q=Q[i],o=a0*q.w+(Math.abs(a0)>=1?Math.sign(a0)*pad:0);cx.lineTo(q.x+q.nx*o,q.y+q.ny*o)}
 cx.closePath();cx.fillStyle=fill;cx.fill()};
const serpent=(cx,Q,i0,i1,u)=>{if(i1-i0<1)return;
 /* dorsal mane first: pale flame-like spikes that stick out past the back edge */
 for(let i=i0;i<=i1;i+=2){const q=Q[i];if(q.w<5)continue;const bx=-q.nx,by=-q.ny,Lm=q.w*.95+9,fl=Math.sin(u*9+i*.7)*3,b0x=q.x+bx*q.w*.8,b0y=q.y+by*q.w*.8;
  cx.fillStyle=i%4?'#e9f6ff':'#9fd6ff';cx.beginPath();cx.moveTo(b0x-q.tx*6,b0y-q.ty*6);cx.quadraticCurveTo(b0x+bx*Lm*.6-q.tx*Lm*.3,b0y+by*Lm*.6-q.ty*Lm*.3,b0x+bx*Lm-q.tx*Lm*.9+q.nx*fl,b0y+by*Lm-q.ty*Lm*.9+q.ny*fl);cx.quadraticCurveTo(b0x+bx*Lm*.3+q.tx*3,b0y+by*Lm*.3+q.ty*3,b0x+q.tx*6,b0y+q.ty*6);cx.closePath();cx.fill();cx.strokeStyle=INK;cx.lineWidth=1.4;cx.lineJoin='round';cx.stroke()}
 rib(cx,Q,i0,i1,-1,1,INK,3);                                  /* ink outline */
 rib(cx,Q,i0,i1,-1,1,'#2b6bd2');                              /* body */
 rib(cx,Q,i0,i1,-1,-.42,'#143c96');                           /* shaded back */
 rib(cx,Q,i0,i1,-.42,.05,'#3b88f0');                          /* lit flank */
 rib(cx,Q,i0,i1,.46,1,'#d7ecff');                             /* belly */
 cx.strokeStyle='#7fb0dc';cx.lineWidth=1.3;cx.beginPath();for(let i=i0;i<=i1;i+=2){const q=Q[i];if(q.w<5)continue;cx.moveTo(q.x+q.nx*q.w*.48,q.y+q.ny*q.w*.48);cx.lineTo(q.x+q.nx*q.w*.98,q.y+q.ny*q.w*.98)}cx.stroke();
 /* scales: tail-facing arcs in staggered rows */
 cx.strokeStyle='#0f3a8c';cx.globalAlpha=.55;cx.lineWidth=1.4;
 for(let i=i0;i<=i1;i+=3){const q=Q[i];if(q.w<6)continue;const ang=Math.atan2(q.ty,q.tx),rw=Math.max(2.4,q.w*.2),off=(i/3|0)%2?.2:0;
  for(const a of[-.62,-.2,.22]){const o=(a+off)*q.w;cx.beginPath();cx.arc(q.x+q.nx*o-q.tx*rw*.4,q.y+q.ny*o-q.ty*rw*.4,rw,ang+Math.PI/2,ang+Math.PI*1.5);cx.stroke()}}
 cx.globalAlpha=1;
 /* rim light along the spine's back */
 cx.strokeStyle='#8ccaff';cx.globalAlpha=.55;cx.lineWidth=2;cx.beginPath();for(let i=i0;i<=i1;i++){const q=Q[i];i>i0?cx.lineTo(q.x-q.nx*q.w*.62,q.y-q.ny*q.w*.62):cx.moveTo(q.x-q.nx*q.w*.62,q.y-q.ny*q.w*.62)}cx.stroke();cx.globalAlpha=1};

/* ---------- the fire: drawn in the head's local frame, rooted INSIDE the throat ---------- */
const fireJet=(cx,len,W0,W1,u,pw)=>{if(pw<=0||len<10)return;
 const N=36,fl=Math.floor(u*22);
 const hw=(s,k)=>{const q=s/len;let h=(W0+(W1-W0)*Math.pow(q,.72))*k*pw;h*=1+.13*Math.sin(s*.055-u*26+k*3);return Math.max(0,h*(q>.88?Math.max(0,(1-q)/.12):1))};
 const cy=s=>Math.sin(s*.02-u*9)*Math.min(16,s*.045);
 const layer=(k,col,a,ad,jt)=>{add_(cx,ad);cx.globalAlpha=a;cx.fillStyle=col;cx.beginPath();
  for(let i=0;i<=N;i++){const s=len*i/N;const y=cy(s)-hw(s,k)*(1+jt*(R(i,fl)-.5));i?cx.lineTo(s,y):cx.moveTo(0,y)}
  for(let i=N;i>=0;i--){const s=len*i/N;cx.lineTo(s,cy(s)+hw(s,k)*(1+jt*(R(i+40,fl)-.5)))}cx.closePath();cx.fill();cx.globalAlpha=1};
 layer(1.32,'#d2260c',.5,1,.35);layer(1.0,'#e8431a',.92,0,.3);layer(.72,'#ff8a1e',.96,0,.24);layer(.46,'#ffd33d',1,0,.16);layer(.2,'#fff5cf',1,0,.08);
 add_(cx,1);
 for(let i=0;i<24;i++){const ph=(u*1.7+i/24)%1,s=ph*len,h=hw(s,.8),y=cy(s)+(R(i,3)-.5)*h*1.5;cx.globalAlpha=(1-ph)*.6;cx.fillStyle=i%3?'#ff9a2a':'#ffe08a';cx.beginPath();cx.ellipse(s,y,h*.55+5,h*.22+3,0,0,TAU);cx.fill()}
 for(let i=0;i<18;i++){const ph=(u*.9+R(i,5))%1,s=ph*len*1.1,y=cy(s)+(R(i,6)-.5)*hw(s,1.3)*2-ph*40;cx.globalAlpha=(1-ph)*.9;cx.fillStyle='#ffe9a8';cx.fillRect(s-1.5,y-1.5,3,3)}
 cx.globalAlpha=1;gl(cx,0,0,W0*3.2,'#ffe8a0',.85);gl(cx,0,0,W0*5,'#ff6a1a',.45);add_(cx,0)};

/* ---------- the head (local frame: neck joint at 0,0; snout points +x; y down = under-jaw) ---------- */
const mouthGeom=op=>{const x=86,yl=10+(x-12)*Math.sin(op)-7*Math.cos(op),yu=-3;return{ox:x,oy:(yl+yu)/2,phi:op*.4,half:Math.max(4,(yl-yu)/2)}};
/* local head point -> world */
const h2w=(hd,px,py)=>{const c=Math.cos(hd.ang),s=Math.sin(hd.ang),fl=hd.flip?-1:1,X=px*hd.sc,Y=py*hd.sc*fl;return[hd.x+X*c-Y*s,hd.y+X*s+Y*c]};
const head=(cx,hd)=>{const{x,y,ang,sc,u=0,flip}=hd,op=Math.max(0,Math.min(1,hd.open||0))*.62,fl=flip?-1:1,glow=hd.glow||0;
 cx.save();cx.translate(x,y);cx.rotate(ang);cx.scale(sc,sc*fl);cx.lineJoin='round';cx.lineCap='round';
 const hx=12,hy=10,lt=(px,py)=>[hx+px*Math.cos(op)-py*Math.sin(op),hy+px*Math.sin(op)+py*Math.cos(op)],mg=mouthGeom(op);
 add_(cx,1);gl(cx,40,-10,120,'#2a8aff',.18+glow*.2);add_(cx,0);
 /* far antler + mane (behind the skull) */
 taper(cx,[[6,-34],[-20,-56],[-56,-72],[-104,-70]],6,1.5,'#9fc4e8',2);taper(cx,[[-56,-72],[-68,-94],[-74,-116]],3,1,'#9fc4e8',1.6);
 for(let i=0;i<7;i++){const by=-30+i*7,f2=Math.sin(u*8+i*1.3)*4;cx.fillStyle=i%2?'#e9f6ff':'#aee0ff';cx.beginPath();cx.moveTo(-18,by-4);cx.quadraticCurveTo(-60-i*3,by-14+f2,-96-i*5,by-2+f2*1.6-(6-i)*2);cx.quadraticCurveTo(-60,by+8,-18,by+6);cx.closePath();cx.fill();cx.strokeStyle=INK;cx.lineWidth=1.4;cx.stroke()}
 /* mouth interior (dark throat, fire glow gathers here before the breath) */
 {const tip=lt(140,-10),rear=lt(0,-6);cx.beginPath();cx.moveTo(18,6);cx.lineTo(100,-2);cx.lineTo(158,-6);cx.lineTo(tip[0],tip[1]);cx.lineTo(rear[0],rear[1]);cx.closePath();
  const g=cx.createRadialGradient(100,mg.oy,2,100,mg.oy,80);g.addColorStop(0,glow>0?'rgba(255,230,140,'+(.4+glow*.6)+')':'#5a0d1a');g.addColorStop(.5,glow>0?'rgba(255,110,30,'+(.3+glow*.6)+')':'#3a0612');g.addColorStop(1,'#2a0410');cx.fillStyle=g;cx.fill();
  cx.fillStyle='#d65a6a';cx.beginPath();cx.moveTo(30,14);cx.quadraticCurveTo(70,mg.oy+10,96,mg.oy+14);cx.quadraticCurveTo(70,mg.oy+22,34,22);cx.closePath();cx.globalAlpha=.55;cx.fill();cx.globalAlpha=1}
 /* THE FIRE: after the throat, before the jaws, so the root is hidden inside the mouth */
 if(hd.fire){cx.save();cx.translate(mg.ox,mg.oy);cx.rotate(mg.phi);fireJet(cx,hd.fire.len,mg.half*.9+3,hd.fire.W1,hd.fire.u,hd.fire.pw);cx.restore()}
 /* lower jaw */
 cx.save();cx.translate(hx,hy);cx.rotate(op);
 cx.beginPath();cx.moveTo(0,-6);cx.lineTo(140,-10);cx.quadraticCurveTo(152,-6,150,3);cx.lineTo(130,13);cx.lineTo(40,25);cx.lineTo(-14,20);cx.lineTo(-14,-2);cx.closePath();
 {const g=cx.createLinearGradient(0,-8,0,26);g.addColorStop(0,'#4d95f0');g.addColorStop(1,'#cfe6ff');cx.fillStyle=g;cx.fill();cx.strokeStyle=INK;cx.lineWidth=2.6;cx.stroke()}
 cx.fillStyle='#ffffff';cx.strokeStyle=INK;cx.lineWidth=1.4;for(const[tx,th]of[[48,12],[78,15],[108,17],[130,13]]){cx.beginPath();cx.moveTo(tx-5,-6-(tx-48)*.045);cx.lineTo(tx,-6-th-(tx-48)*.045);cx.lineTo(tx+5,-6-(tx-48)*.045);cx.closePath();cx.fill();cx.stroke()}
 cx.strokeStyle='#8db8e8';cx.lineWidth=1.3;for(let i=0;i<6;i++){cx.beginPath();cx.moveTo(10+i*20,12+i*1.2);cx.lineTo(16+i*20,22-i*1.6);cx.stroke()}
 cx.restore();
 /* upper skull + snout */
 cx.beginPath();cx.moveTo(-34,-4);cx.bezierCurveTo(-34,-30,-10,-42,22,-42);cx.bezierCurveTo(55,-42,85,-34,108,-30);cx.lineTo(150,-26);cx.quadraticCurveTo(162,-22,161,-13);cx.lineTo(158,-6);cx.lineTo(100,-2);cx.quadraticCurveTo(60,2,24,6);cx.quadraticCurveTo(34,30,2,32);cx.quadraticCurveTo(-26,34,-34,18);cx.closePath();
 {const g=cx.createLinearGradient(0,-44,0,10);g.addColorStop(0,'#1a49ae');g.addColorStop(.55,'#2d70da');g.addColorStop(1,'#4a97f4');cx.fillStyle=g;cx.fill();cx.strokeStyle=INK;cx.lineWidth=2.8;cx.stroke()}
 cx.save();cx.clip();cx.strokeStyle='#0f3a8c';cx.globalAlpha=.5;cx.lineWidth=1.4;for(let r=0;r<3;r++)for(let i=0;i<8;i++){cx.beginPath();cx.arc(-18+i*17+(r%2)*8,-32+r*10,6,Math.PI*.5,Math.PI*1.5);cx.stroke()}cx.globalAlpha=1;
 cx.fillStyle='#9fd0ff';cx.globalAlpha=.4;cx.beginPath();cx.moveTo(-10,-38);cx.bezierCurveTo(30,-42,80,-34,140,-24);cx.lineTo(140,-28);cx.bezierCurveTo(80,-40,30,-46,-10,-42);cx.closePath();cx.fill();cx.globalAlpha=1;cx.restore();
 /* upper fangs */
 cx.fillStyle='#ffffff';cx.strokeStyle=INK;cx.lineWidth=1.4;for(const[tx,th]of[[70,13],[92,16],[114,13],[138,25]]){const ly=-3-(tx-100)*.02;cx.beginPath();cx.moveTo(tx-5,ly);cx.lineTo(tx,ly+th);cx.lineTo(tx+5,ly);cx.closePath();cx.fill();cx.stroke()}
 /* near antler + brow, eye, nostril */
 taper(cx,[[10,-38],[-12,-64],[-52,-86],[-100,-88]],7.5,1.6,'#f1f7ff',2.2);taper(cx,[[-30,-76],[-42,-102],[-46,-126]],3.6,1,'#f1f7ff',1.8);taper(cx,[[-64,-86],[-82,-106],[-96,-122]],3.2,1,'#f1f7ff',1.6);
 cx.fillStyle='#0d2a74';cx.beginPath();cx.moveTo(14,-30);cx.lineTo(62,-42);cx.lineTo(70,-34);cx.lineTo(22,-22);cx.closePath();cx.fill();cx.strokeStyle=INK;cx.lineWidth=1.6;cx.stroke();
 cx.fillStyle='#fff0a0';cx.beginPath();cx.moveTo(22,-22);cx.quadraticCurveTo(44,-34,62,-32);cx.quadraticCurveTo(48,-16,22,-22);cx.closePath();cx.fill();cx.stroke();
 cx.fillStyle=INK;cx.beginPath();cx.ellipse(46,-26,3.2,7,-.3,0,TAU);cx.fill();
 if(glow>0||hd.fire){add_(cx,1);gl(cx,44,-26,34,'#ffd23a',.55+glow*.3);add_(cx,0)}
 cx.fillStyle=INK;cx.beginPath();cx.ellipse(146,-19,4,2.4,-.3,0,TAU);cx.fill();
 /* whiskers */
 for(const[sx,sy,k]of[[136,-10,1],[128,-3,.7]]){const P=[[sx,sy],[sx-28*k,sy+22+Math.sin(u*5)*4],[sx-72*k,sy+42+Math.sin(u*5+1)*6],[sx-120*k,sy+36+Math.sin(u*5+2)*7],[sx-160*k,sy+54+Math.sin(u*5+3)*9]],Q=crom(P,20);
  for(const[w,c]of[[5,INK],[2.6,'#cfeaff']]){cx.strokeStyle=c;cx.lineWidth=w;cx.beginPath();Q.forEach((p,i)=>i?cx.lineTo(p[0],p[1]):cx.moveTo(p[0],p[1]));cx.stroke()}}
 cx.restore()};

/* ---------- whole dragon from a spine path ---------- */
const SPINE=[[-250,-4],[-205,-26],[-150,-10],[-98,-44],[-78,-96],[-40,-142],[24,-168],[92,-154]];
const tailRift=(cx,x,y,a,u)=>{add_(cx,1);gl(cx,x,y,90,'#2a8aff',.5*a);gl(cx,x,y,45,'#ffffff',.5*a);add_(cx,0);ellRing(cx,x,y+2,58+Math.sin(u*9)*4,12,3,'#bfe4ff',.85*a);ellRing(cx,x,y+2,36,7,2,'#ffffff',.7*a);
 for(let i=0;i<10;i++){const ph=(u*1.3+i/10)%1;cx.globalAlpha=a*(1-ph);cx.fillStyle='#bfe4ff';cx.fillRect(x+(R(i,2)-.5)*80-1.5,y-ph*70,3,3)}cx.globalAlpha=1};

/* ============================ BLAST BREATH ============================ */
const reg=(id,fn)=>{S.H[id]=(f,s,m)=>{try{fn(f,s,m)}catch(e){oops(id,e)}}};
reg('cm_blastbreath',(f,s,m)=>{const D=s.T*m,d=f.f,hs={fx:{bn:3,bc:'#ff6a2a'},_vt:'fire'};
 const T_RISE=1.15,T_OPEN=1.05,T_FIRE=1.7,T_END=2.95,TOT=3.3;
 lock(f,3.3);f.ic=Math.max(f.ic||0,3.3);f.sa=Math.max(f.sa||0,3.3);pop(f.x,f.y-f.r-52,'KAIDO… TRUE FORM!','#9ad8ff',18);if(!foeOf(f))return;
 after(f,T_OPEN-.1,()=>{shake(14)});
 after(f,T_FIRE,()=>{if(!alive(f))return;shake(22);pop(f.x+d*30,f.y-f.r-64,'BLAST BREATH!!','#ffffff',26)});
 add({dur:TOT,
  dr:(cx,e,u,k)=>{
   const X0=f.x,gy=GY,fx0=(x)=>X0+d*(x-X0),pts=SPINE.map((p,i)=>[X0+p[0],gy+p[1]+Math.sin(u*2.6+i*.9)*(i>1?5:2)]),S0=crom(pts,60);
   /* reveal: the serpent slides out along its own path, head first, then retreats after the breath */
   const out=ez(u/T_RISE),back=1-ez((u-T_END)/.35),vis=Math.min(out,back);if(vis<=.02)return;
   const cnt=Math.max(3,Math.floor(vis*S0.length)),Q=prep(S0.slice(0,cnt),21),n=Q.length-1,qh=Q[n],qp=Q[Math.max(0,n-3)];
   const tg=foeOf(f),tx=tg?X0+d*(tg.x-X0):X0+420,ty=tg?tg.y-tg.r*.6:gy-40;
   /* aim: neck tangent first, then the head turns to the foe; fire direction accounts for the jaw angle */
   const opn=ez((u-T_OPEN)/.5)*(1-ez((u-(T_END-.15))/.3)),mg=mouthGeom(opn*.62),sc=.9,tan=Math.atan2(qh.y-qp.y,qh.x-qp.x);
   let ang=tan;const aimBlend=ez((u-.75)/.5);
   if(aimBlend>0){let a=tan;for(let it=0;it<3;it++){const c=Math.cos(a),sn=Math.sin(a),mx=qh.x+(mg.ox*c-mg.oy*sn)*sc,my=qh.y+(mg.ox*sn+mg.oy*c)*sc;a=Math.max(-.5,Math.min(1.15,Math.atan2(ty-my,tx-mx)-mg.phi))}ang=tan+(a-tan)*aimBlend}
   const hd={x:qh.x,y:qh.y,ang,sc,u,open:opn,flip:Math.cos(ang)<-.2,glow:ez((u-T_OPEN)/.65)*(u<T_FIRE+.05?1:.6),fire:null};
   const uf=u-T_FIRE,pw=uf>0?Math.min(1,uf/.16)*(u>T_END-.3?Math.max(0,(T_END-u)/.3):1):0;
   const mw=h2w(hd,mg.ox,mg.oy),mph=ang+mg.phi*(hd.flip?-1:1);
   if(pw>0){const dist=Math.hypot(tx-mw[0],ty-mw[1]),len=Math.min(dist+130,uf*3000)/sc;hd.fire={len,W1:(52+uf*8)*1,u:uf,pw}}
   cx.save();cx.translate(X0,0);cx.scale(d,1);cx.translate(-X0,0);
   const al=fade(k,.04,.02);cx.globalAlpha=al;
   tailRift(cx,pts[0][0],pts[0][1],Math.min(1,vis*3)*back,u);
   add_(cx,1);gl(cx,qh.x,qh.y,170,'#2a8aff',.2*vis);add_(cx,0);
   serpent(cx,Q,0,n-1,u);head(cx,hd);
   /* gathering heat: embers spiral into the open maw before the breath */
   if(u>T_OPEN&&u<T_FIRE+.1){const q=ez((u-T_OPEN)/(T_FIRE-T_OPEN));add_(cx,1);for(let i=0;i<22;i++){const an=u*7+i*TAU/22,rr=(1-((u*1.5+i*.137)%1))*(120*(1-q*.5))+8;cx.globalAlpha=.9*q;cx.fillStyle=i%2?'#ffd23a':'#ff7a1a';cx.fillRect(mw[0]+Math.cos(an)*rr-2,mw[1]+Math.sin(an)*rr*.8-2,4,4)}gl(cx,mw[0],mw[1],26+q*46,'#ffd23a',.7*q);add_(cx,0);cx.globalAlpha=1}
   /* the flame lands: splash of fire + heat on the target */
   if(pw>0&&hd.fire&&hd.fire.len*sc>Math.hypot(tx-mw[0],ty-mw[1])){add_(cx,1);gl(cx,tx,ty,90+R(1,Math.floor(u*30))*40,'#fff2c0',.55*pw);gl(cx,tx,ty,150,'#ff6a1a',.4*pw);for(let i=0;i<10;i++){const a2=-Math.PI*(.1+.8*R(i,Math.floor(u*14))),L=40+R(i,9)*80;cx.globalAlpha=.8*pw;cx.strokeStyle=i%2?'#ffb02e':'#ffe9a8';cx.lineWidth=4;cx.beginPath();cx.moveTo(tx,ty+30);cx.lineTo(tx+Math.cos(a2)*L,ty+30+Math.sin(a2)*L);cx.stroke()}cx.globalAlpha=1;add_(cx,0);ellRing(cx,tx,gy,50+uf*150,12+uf*20,5,'#ffb040',.5*pw)}
   cx.restore();cx.globalAlpha=1},
  up:(dt,e)=>{if(f.st>0||f.hp<=0){e.dead=1;return}if(e.t<T_FIRE+.05||e.t>T_END-.25)return;e.n=e.n||0;e.ac=(e.ac||0)+dt;const n=10,sp=split(D,n,3);
   while(e.ac>=.085&&e.n<n){e.ac-=.085;e.n++;const fin=e.n===n,tg=foeOf(f);if(!tg)break;hitAt(f,s,tg.x,tg.y-tg.r,110,110,fin?sp.fin:sp.dm,fin?900:70,fin?.5:.08,{hs,big:fin});if(fin){shake(34);A.G.fl=Math.max(A.G.fl,.8);burst(tg.x,tg.y-tg.r,'#ffb040',240,.7,{star:1})}}}})});

/* ============================ TRANSFORMATION CINEMATIC ============================ */
const isK=f=>{try{return A.RS[f.di].name==='KAIDO'}catch(e){return false}};
/* dragon path: a helix around Kaido; s>0 on the helix, s<0 the straight run back up into the storm */
const helix=(X,Y,s,k)=>{const th=-.25*Math.PI+s*3.2*Math.PI+Math.max(0,k-.56)*5,rho=165-110*Math.max(0,Math.min(1,s)),yc=Y-150*(1-Math.max(0,Math.min(1,s)))-6;
 if(s<0){const sx=X+Math.cos(-.25*Math.PI)*165,sy=Y-150+Math.sin(-.25*Math.PI)*165*.3;return[sx+s*495,sy+s*900,-1]}
 return[X+Math.cos(th)*rho,yc+Math.sin(th)*rho*.3,Math.sin(th)]};
const cineDragon=(f,k)=>{const X=f.x,Y=f.y-f.r;if(k<.04||k>.78)return null;
 const sh=ez((k-.04)/.52),roar=ez((k-.56)/.08),dive=ez((k-.68)/.08);
 const pts=[],dep=[];const N=46;
 for(let j=N;j>=0;j--){const s=sh-j*.0165;let p=helix(X,Y,s,k);let px=p[0],py=p[1];
  if(dive>0){px=px+(X-px)*dive*.9;py=py+(Y-py)*dive*.9}pts.push([px,py]);dep.push(p[2])}
 /* v3.1.5: the TAIL is rooted in the middle of his back; the coil unwinds out of it instead of floating free */
 {const ax=X-(f.f||1)*f.r*.5,ay=Y+f.r*.05,nn=pts.length-1,span=Math.max(2,nn*.4);for(let i=0;i<nn;i++){const w=ez(Math.min(1,i/span));pts[i]=[ax+(pts[i][0]-ax)*w,ay+(pts[i][1]-ay)*w];if(i<span*.6)dep[i]=-1}}
 /* the head rears up over Kaido for the roar, then plunges into his chest */
 const hp=pts[pts.length-1];let hx=hp[0],hy=hp[1];
 if(roar>0){hx+=((X+14)-hx)*roar;hy+=((Y-88)-hy)*roar}
 if(dive>0){hx=(X+14)+(X-(X+14))*dive;hy=(Y-88)+(Y-6-(Y-88))*dive}
 pts[pts.length-1]=[hx,hy];
 const Q=prep(crom(pts,Math.min(60,pts.length*2)),15*(1-dive*.6)),n=Q.length-1;
 const dm=[];for(let i=0;i<=n;i++)dm.push(dep[Math.min(dep.length-1,Math.round(i/n*(dep.length-1)))]);
 const q=Q[n],qp=Q[Math.max(0,n-3)];let ang=Math.atan2(q.y-qp.y,q.x-qp.x);
 if(roar>0)ang=ang*(1-roar)+(-.55)*roar;if(dive>0)ang=-.55*(1-dive)+1.45*dive;
 return{Q,n,dm,hd:{x:q.x,y:q.y,ang,sc:.74*(1-dive*.45),u:A.G.t,open:Math.min(1,roar*1.2)*(1-dive*.5),flip:Math.cos(ang)<-.2,glow:roar*.6},al:1-dive*.7}};
const runs=(dm,test)=>{const r=[];let a=-1;for(let i=0;i<dm.length;i++){if(test(dm[i])){if(a<0)a=i}else if(a>=0){if(i-1>a)r.push([a,i-1]);a=-1}}if(a>=0&&dm.length-1>a)r.push([a,dm.length-1]);return r};

const kBack=(cx,f,k)=>{const X=f.x,Y=f.y-f.r,gy=GY,tt=A.G.t;cx.save();cx.lineCap='round';cx.lineJoin='round';
 const sky=Math.min(1,k*6)*(1-ez((k-.7)/.08));
 /* storm clouds gathering above him, lightning flicker, swirling wind ring */
 if(sky>0){cx.globalAlpha=sky*.9;for(let i=0;i<10;i++){const cxp=X+(i-4.5)*86+Math.sin(i*7+tt*.8)*16,cyp=Y-165+Math.cos(i*3)*16,rr=64+(i%3)*22;const g=cx.createRadialGradient(cxp,cyp,4,cxp,cyp,rr);g.addColorStop(0,'#1a2f6a');g.addColorStop(1,'rgba(10,20,50,0)');cx.fillStyle=g;cx.beginPath();cx.arc(cxp,cyp,rr,0,TAU);cx.fill()}cx.globalAlpha=1;
  add_(cx,0);const fl=Math.floor(tt*16);for(let i=0;i<3;i++){if(R(i,fl)<.55)continue;const bx=X+(R(i,fl+9)-.5)*420;bolt(cx,bx,Y-150,bx+(R(i,fl+3)-.5)*90,gy,tt,'#cfe8ff',3,i+fl%5,9)}}
 for(let i=0;i<3;i++){ellRing(cx,X,gy,40+((k*2.2+i/3)%1)*230,10+((k*2.2+i/3)%1)*34,3,'#7cc0ff',.5*Math.min(1,k*5)*(1-((k*2.2+i/3)%1))*(k<.74?1:0))}
 /* the dragon (whole body behind him) */
 const D=cineDragon(f,k);
 if(D){cx.globalAlpha=D.al;add_(cx,1);gl(cx,D.hd.x,D.hd.y,120,'#2a8aff',.28);add_(cx,0);serpent(cx,D.Q,0,D.n-1,tt);head(cx,D.hd);cx.globalAlpha=1;
  /* shiver of light along the body */
  add_(cx,1);for(let i=0;i<14;i++){const q=D.Q[Math.floor(R(i,Math.floor(tt*9))*D.n)];cx.fillStyle='#bfe4ff';cx.globalAlpha=.8;cx.fillRect(q.x-2,q.y-2,4,4)}cx.globalAlpha=1;add_(cx,0)}
 /* the dive: the form is revealed inside a blue burst */
 if(k>.72){const e=k-.72;add_(cx,1);
  const fl=Math.max(0,1-e*4.5);if(fl>0){cx.globalAlpha=fl;cx.fillStyle='#e8f4ff';cx.fillRect(X-900,-500,1800,1300)}
  for(let i=0;i<3;i++){const rr=Math.max(0,e-i*.025)*1900;cx.globalAlpha=Math.max(0,.9-e*3.2);cx.strokeStyle=i?'#2a8aff':'#ffffff';cx.lineWidth=10-i*3;cx.beginPath();cx.arc(X,Y,rr,0,TAU);cx.stroke()}
  for(let i=0;i<3;i++){const rr=Math.max(0,e-i*.04)*1500;cx.globalAlpha=Math.max(0,.8-e*2.6);cx.strokeStyle=i?'#2a8aff':'#bfe4ff';cx.lineWidth=7-i*2;cx.beginPath();cx.ellipse(X,gy,rr,rr*.16,0,0,TAU);cx.stroke()}
  const sz=Math.min(1,e*5)*480*(1-Math.min(1,e*1.4)*.5);cx.globalAlpha=Math.max(0,1-e*2.4);cx.fillStyle='#bfe4ff';cx.beginPath();for(let i=0;i<8;i++){const a=i*Math.PI/4+.2,rr=i%2?sz*.2:sz;cx.lineTo(X+Math.cos(a)*rr,Y+Math.sin(a)*rr)}cx.closePath();cx.fill();
  /* scale shards fly out, azure flames lick up around the new form */
  cx.globalCompositeOperation='source-over';for(let i=0;i<30;i++){const a=R(i,1)*TAU,v=.4+R(i,2)*.8,x=X+Math.cos(a)*e*820*v,y=Y+Math.sin(a)*e*520*v+e*e*260,sz2=5+R(i,3)*6;cx.globalAlpha=Math.max(0,1-e*2.6);cx.fillStyle=i%3?'#2a6ad0':'#d7ecff';cx.strokeStyle=INK;cx.lineWidth=1.5;cx.save();cx.translate(x,y);cx.rotate(e*8*(R(i,4)-.5)*6);cx.beginPath();cx.moveTo(0,-sz2);cx.lineTo(sz2*.8,0);cx.lineTo(0,sz2);cx.lineTo(-sz2*.8,0);cx.closePath();cx.fill();cx.stroke();cx.restore()}
  add_(cx,1);const cr=Math.min(1,e*4)*(1-Math.max(0,e-.2)*1.2);if(cr>0){for(let i=0;i<14;i++){const bx=X+(i-6.5)*13,h=(70+R(i,Math.floor(tt*10))*60)*cr;cx.globalAlpha=.8;const g=cx.createLinearGradient(0,Y+20,0,Y+20-h);g.addColorStop(0,'rgba(42,138,255,.85)');g.addColorStop(.6,'rgba(120,200,255,.6)');g.addColorStop(1,'rgba(200,235,255,0)');cx.fillStyle=g;cx.beginPath();cx.moveTo(bx-9,Y+20);cx.quadraticCurveTo(bx-4,Y-h*.4,bx+(R(i,2)-.5)*10,Y+20-h);cx.quadraticCurveTo(bx+8,Y-h*.4,bx+9,Y+20);cx.closePath();cx.fill()}}
  cx.globalAlpha=1;add_(cx,0)}
 cx.restore()};
/* the front half of the coil passes IN FRONT of Kaido (called after his body is drawn) */
const kFront=(cx,f,k)=>{const D=cineDragon(f,k);if(!D)return;cx.save();cx.lineCap='round';cx.lineJoin='round';cx.globalAlpha=D.al;
 for(const[a,b]of runs(D.dm,v=>v>=0))serpent(cx,D.Q,a,b,A.G.t);
 if(D.dm[D.dm.length-1]>=0||D.hd.glow>.1)head(cx,D.hd);cx.restore()};

const N_=window.BBAN;if(N_&&N_.tcine){const orig=N_.tcine;N_.tcine=function(cx,f,k){if(isK(f)){try{kBack(cx,f,k);return}catch(e){oops('tcine',e)}}return orig.apply(this,arguments)};
 N_.tfront=function(cx,f,k){if(isK(f)){try{kFront(cx,f,k)}catch(e){oops('tfront',e)}}}}
window.BBKD={crom,prep,serpent,head,fireJet,mouthGeom,SPINE};
})();
