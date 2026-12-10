/* ===== BALL BRAWL v18.1: SERIOUS SAITAMA - ANIME TRANSFORMATION + SERIOUS TABLE FLIP ULTIMATE (js/16-saitama-earth-ultimate.js) =====
   Only while Saitama is transformed (f.tf>0); his normal (untransformed) ultimate stays the single Serious Punch from js/14.
   1 wind-up (cocked fist, energy gathers, pebbles tremble)  2 blink to the foe and PUNCH THE GROUND  3 the arena floor splits: chunks of the real floor
   (colours sampled from the current arena) tear loose and float up, the foe is launched up among them  4 Saitama leaps rock to rock, crossing over the foe,
   throwing alternating punches in mid-air and on each landing  5 final dive punch drives the foe back into the ground, the rocks crumble and fall.
   TUNING: TUNE below (timings, rock count/layout, damage split). The damage budget is the old ultimate's budget (s.T) split 8% launch / 52% flurry / 40% finale. */
(()=>{
const S=window.BBSIG,A=window.BBAPI;if(!S||!S.X||!A)return;
const {add,hitAt,lock,shake,gl,add_,ringP,star,text,R,cl,VW,GY,TAU,sg,oops}=S.X;
const TUNE={W:.85,rise:.62,launch:.6,hopT:.14,leap:.05,hump:0,leapF:.24,dive:.16,tail:1.1,hover:172,
 rocks:[[-235,100,54],[-165,178,50],[-95,120,56],[95,135,56],[165,185,50],[235,105,54],[0,62,66]],   /* [dx from foe, top height above ground, width] */
 path:[2,4,1,5,0,3,6, 3,1,6,4,2,5,0, 5,0,4,2,6,1,3],pun:[.052,.07,.088],dmgMul:3.1};
const cc=(v,a,b)=>Math.max(a,Math.min(b,v)),lp=(a,b,u)=>a+(b-a)*u,eo=u=>1-Math.pow(1-cc(u,0,1),3),ei=u=>{u=cc(u,0,1);return u*u},sm=u=>{u=cc(u,0,1);return u*u*(3-2*u)};
const hex=c=>{const n=parseInt(c.slice(1),16);return[n>>16,n>>8&255,n&255]},rgb=a=>'rgb('+a.map(v=>Math.round(cc(v,0,255))).join(',')+')',mixc=(a,b,t)=>a.map((v,i)=>lp(v,b[i],t));
/* ---------- ARENA-AWARE ROCKS: every rock is a slab of THIS arena's own floor (ground colour + edge strip + surface style from the area palette) ---------- */
const LAVA=[3,17,21],NEON=[4,8,9,10,12,13,18,19,20,25,27];
function floorCols(){
 const ar=(A.AREAS&&A.AREAS[A.G.ar])||null,pal=ar?ar.a:['#6ec6ff','#d9f4ff','#3f9b3a','#2a6e2a'],k=ar?ar.k:0;
 const body=hex(pal[2]),acc=hex(pal[3]);let cap=acc,glow=null,deco='plain',capH=6;
 if(k===0){deco='grass';capH=7;cap=hex('#3f9b3a');body.splice(0,3,112,80,52)}
 else if(k===1){deco='plain'}
 else if(k===2||k===7){cap=[255,255,255];deco='frost';capH=8}
 else if(k===3){deco='lava';glow=hex('#ff5a1f')}
 else if(k===6){deco='grass';cap=hex('#4aa850');capH=8;body.splice(0,3,92,66,44)}
 else if(k===14){deco='crystal';glow=hex('#5ae8ff');cap=hex('#5ae8ff')}
 else if(k===15){deco='plates';cap=hex('#ffb04a');capH=5}
 else if(k===22){deco='ooze';cap=hex('#2a8a6a');glow=hex('#5affd0')}
 else if(k===24){deco='crystal';glow=hex('#7ae8ff');cap=hex('#7ae8ff')}
 else if(k===26){deco='frost';cap=hex('#ffd84a');capH=6}
 else if(k===16){deco='ooze';cap=hex('#5a7a22');glow=hex('#7aff4a')}
 else if(LAVA.includes(k)){deco='lava';glow=acc}
 else if(NEON.includes(k)){deco='neon';glow=acc}
 const lum=body[0]*.3+body[1]*.59+body[2]*.11,lift=lum<40?1.5:1;
 return{top:rgb(cap),mid:rgb(body.map(v=>v*lift)),dark:rgb(body.map(v=>v*.52*lift)),lite:rgb(body.map(v=>v*1.3*lift+16)),edge:rgb(body.map(v=>v*.22)),glow:glow?rgb(glow):null,deco,capH,k,body:body.map(v=>v*lift)}}
/* one irregular floor chunk: nearly flat top (to stand on), tapering jagged underside */
function rockPts(i,w,h){const p=[];for(let j=0;j<=5;j++)p.push([-w/2+w*j/5,(R(i,j)-.5)*3]);
 for(let j=0;j<=6;j++){const q=j/6,dep=h*(.4+.6*R(i,10+j))*(1-.55*Math.pow(Math.abs(2*q-1),1.6))+7;p.push([w/2*(1-2*q)*.94,dep])}
 return p}
function drawRock(cx,rk,x,y,rot,al,col,t){cx.save();cx.translate(x,y+rk.h*.38);cx.rotate(rot);cx.translate(0,-rk.h*.38);cx.globalAlpha=al;const w=rk.w,h=rk.h,P=rk.pts,dc=col.deco,gw=col.glow;
 const path=()=>{cx.beginPath();P.forEach((p,i)=>i?cx.lineTo(p[0],p[1]):cx.moveTo(p[0],p[1]));cx.closePath()};
 path();let g=cx.createLinearGradient(0,0,0,h);g.addColorStop(0,col.mid);g.addColorStop(1,col.dark);cx.fillStyle=g;cx.fill();
 cx.save();path();cx.clip();
 cx.fillStyle='#00000028';cx.beginPath();cx.moveTo(w*.05,0);cx.lineTo(w*.6,0);cx.lineTo(w*.6,h);cx.lineTo(-w*.1,h*.85);cx.closePath();cx.fill();   /* shaded right facet */
 cx.fillStyle=col.lite;cx.globalAlpha=al*.3;cx.beginPath();cx.moveTo(-w*.5,2);cx.lineTo(-w*.2,2);cx.lineTo(-w*.38,h*.5);cx.lineTo(-w*.55,h*.45);cx.closePath();cx.fill();cx.globalAlpha=al;   /* lit left facet */
 cx.strokeStyle='#00000055';cx.lineWidth=1.3;for(let j=0;j<2;j++){const yy=h*(.3+.28*j)+R(rk.i,60+j)*5;cx.beginPath();cx.moveTo(-w*.6,yy);cx.lineTo(w*.6,yy+(R(rk.i,62+j)-.5)*8);cx.stroke()}   /* strata, like the floor's own layers */
 const cr=[];for(let j=0;j<3;j++){const a=-w*.3+R(rk.i,20+j)*w*.6;cr.push([a,6,a+(R(rk.i,23+j)-.5)*14,h*.3,a+(R(rk.i,26+j)-.5)*22,h*.62])}
 if(gw&&(dc==='lava'||dc==='neon'||dc==='ooze'||dc==='crystal')){cx.save();cx.globalCompositeOperation='lighter';const gg=cx.createLinearGradient(0,h*.3,0,h+8);gg.addColorStop(0,'#00000000');gg.addColorStop(1,gw);cx.globalAlpha=al*(.5+.15*Math.sin(t*9+rk.ph));cx.fillStyle=gg;cx.fillRect(-w,h*.3,w*2,h);
  cx.strokeStyle=gw;cx.lineWidth=2.2;cx.globalAlpha=al*.9;for(const c of cr){cx.beginPath();cx.moveTo(c[0],c[1]);cx.lineTo(c[2],c[3]);cx.lineTo(c[4],c[5]);cx.stroke()}cx.restore()}
 else{cx.strokeStyle='#00000066';cx.lineWidth=1.4;for(const c of cr){cx.beginPath();cx.moveTo(c[0],c[1]);cx.lineTo(c[2],c[3]);cx.lineTo(c[4],c[5]);cx.stroke()}}
 if(dc==='plates'){cx.fillStyle='#00000040';cx.fillRect(-w,h*.45,w*2,3);cx.fillStyle=col.lite;for(let j=0;j<4;j++){cx.beginPath();cx.arc(-w*.36+j*w*.24,h*.22,1.8,0,TAU);cx.fill()}}
 cx.fillStyle=col.top;cx.fillRect(-w,-6,w*2,col.capH+6);cx.fillStyle='#00000030';cx.fillRect(-w,col.capH-3,w*2,3);   /* surface strip - same as the arena floor's top edge */
 if(dc==='grass'||dc==='frost'||dc==='ooze'){cx.fillStyle=col.top;for(let j=0;j<7;j++){const gx=-w*.46+j*w*.15+(R(rk.i,70+j)-.5)*5,gl_=3+R(rk.i,77+j)*(dc==='frost'?9:6);cx.beginPath();cx.moveTo(gx-3,col.capH);cx.lineTo(gx,col.capH+gl_);cx.lineTo(gx+3,col.capH);cx.fill()}}   /* turf / snow / slime lip drooping off the cut edge */
 cx.restore();path();cx.strokeStyle=col.edge;cx.lineWidth=2.2;cx.lineJoin='round';cx.stroke();
 if(dc==='grass'||dc==='frost'){cx.fillStyle=col.top;cx.globalAlpha=al;for(let j=0;j<5;j++){const gx=-w*.4+j*w*.2+(R(rk.i,80+j)-.5)*6;cx.beginPath();cx.moveTo(gx-2,-1);cx.lineTo(gx+(R(rk.i,85+j)-.5)*4,-6-R(rk.i,90+j)*(dc==='frost'?3:6));cx.lineTo(gx+2,-1);cx.fill()}}
 if(dc==='crystal'){cx.fillStyle=gw;cx.globalAlpha=al*.85;for(let j=0;j<3;j++){const gx=-w*.3+j*w*.3;cx.beginPath();cx.moveTo(gx-4,0);cx.lineTo(gx,-10-R(rk.i,95+j)*9);cx.lineTo(gx+4,0);cx.fill()}}
 cx.strokeStyle=gw&&dc!=='crystal'?gw:col.edge;cx.lineWidth=1.6;cx.globalAlpha=al*.8;for(let j=0;j<4;j++){const rx=-w*.4+j*w*.27;cx.beginPath();cx.moveTo(rx,h*.5);cx.lineTo(rx+(R(rk.i,30+j)-.5)*8,h*.5+6+R(rk.i,34+j)*10);cx.stroke()}   /* hanging roots / drips */
 cx.restore()}
/* the hole each slab was torn out of: dark socket with broken floor lips; fills with rubble when the slab drops back */
function drawPit(cx,rk,hx,col,a,fill,t){if(a<=.01)return;const pw=rk.w+16,dp=Math.min(62,rk.h+10),l=hx-pw/2;cx.save();cx.globalAlpha=a;
 cx.beginPath();cx.moveTo(l,GY-1);for(let j=1;j<=6;j++)cx.lineTo(l+pw*j/7+(R(rk.i,100+j)-.5)*4,GY+dp*(.25+.75*Math.sin(j/7*Math.PI)*(.7+.3*R(rk.i,110+j))));cx.lineTo(l+pw,GY-1);cx.closePath();
 let g=cx.createLinearGradient(0,GY,0,GY+dp);g.addColorStop(0,col.edge);g.addColorStop(1,'#050302');cx.fillStyle=g;cx.fill();cx.strokeStyle=col.dark;cx.lineWidth=2;cx.stroke();
 if(col.glow){cx.save();cx.globalCompositeOperation='lighter';const gg=cx.createLinearGradient(0,GY+dp*.4,0,GY+dp);gg.addColorStop(0,'#00000000');gg.addColorStop(1,col.glow);cx.globalAlpha=a*(.45+.15*Math.sin(t*8+rk.ph));cx.fillStyle=gg;cx.fillRect(l,GY,pw,dp);cx.restore()}
 cx.fillStyle=col.top;cx.fillRect(l-5,GY-3,7,3+col.capH*.4);cx.fillRect(l+pw-2,GY-3,7,3+col.capH*.4);cx.fillStyle=col.mid;cx.strokeStyle=col.edge;cx.lineWidth=1;   /* chipped lips of the floor */
 for(let j=0;j<4;j++){const bx=l-8+(j%2?pw+8:0)+(R(rk.i,120+j)-.5)*6,by=GY-2-R(rk.i,124+j)*5,sz=2+R(rk.i,128+j)*2.5;cx.fillRect(bx,by,sz*2,sz*1.2);cx.strokeRect(bx,by,sz*2,sz*1.2)}
 if(fill>0){cx.fillStyle=col.mid;cx.strokeStyle=col.edge;cx.lineWidth=1;for(let j=0;j<9;j++){const bx=l+4+R(rk.i,130+j)*(pw-8),sz=3+R(rk.i,140+j)*4,by=GY+dp*.5*(1-fill)+R(rk.i,150+j)*dp*.45+2;cx.beginPath();cx.moveTo(bx-sz,by+sz);cx.lineTo(bx-sz*.4,by-sz*.5);cx.lineTo(bx+sz*.6,by-sz*.3);cx.lineTo(bx+sz,by+sz);cx.closePath();cx.fill();cx.stroke()}}
 cx.restore()}


/* ---------- anime arm + glove (sleeve, cuff, glove, smear, ghost copy) ---------- */
const SLV='#f2c12e',SLVD='#9a6a08',GLV='#d92b2b',EDG='#15101a';
function arm(cx,sx,sy,hx,hy,r,al,sm_){const dx=hx-sx,dy=hy-sy,L=Math.hypot(dx,dy)||1,nx=-dy/L,ny=dx/L,w0=r*.34,w1=r*.24;
 if(sm_){const g=cx.createLinearGradient(hx,hy,hx-dx*.9,hy-dy*.9);g.addColorStop(0,'rgba(255,255,255,'+(.85*al)+')');g.addColorStop(.5,'rgba(255,214,120,'+(.4*al)+')');g.addColorStop(1,'rgba(255,214,120,0)');
  cx.fillStyle=g;cx.beginPath();cx.moveTo(hx+nx*r*.55,hy+ny*r*.55);cx.lineTo(hx-dx*.9+nx*r*.1,hy-dy*.9+ny*r*.1);cx.lineTo(hx-dx*.9-nx*r*.1,hy-dy*.9-ny*r*.1);cx.lineTo(hx-nx*r*.55,hy-ny*r*.55);cx.closePath();cx.fill()}
 cx.globalAlpha=al;cx.lineJoin='round';
 cx.fillStyle=SLV;cx.strokeStyle=EDG;cx.lineWidth=2.4;cx.beginPath();cx.moveTo(sx+nx*w0,sy+ny*w0);cx.lineTo(hx+nx*w1,hy+ny*w1);cx.lineTo(hx-nx*w1,hy-ny*w1);cx.lineTo(sx-nx*w0,sy-ny*w0);cx.closePath();cx.fill();cx.stroke();
 cx.fillStyle=SLVD;cx.globalAlpha=al*.45;cx.beginPath();cx.moveTo(sx,sy);cx.lineTo(hx,hy);cx.lineTo(hx-nx*w1,hy-ny*w1);cx.lineTo(sx-nx*w0,sy-ny*w0);cx.closePath();cx.fill();cx.globalAlpha=al;
 const cxx=hx-dx/L*r*.42,cyy=hy-dy/L*r*.42;cx.fillStyle='#f5f2e8';cx.beginPath();cx.ellipse(cxx,cyy,r*.14,r*.3,Math.atan2(dy,dx),0,TAU);cx.fill();cx.stroke();   /* white cuff */
 cx.fillStyle=GLV;cx.beginPath();cx.arc(hx,hy,r*.46,0,TAU);cx.fill();cx.stroke();
 cx.fillStyle='#ff8a8a';cx.globalAlpha=al*.7;cx.beginPath();cx.arc(hx+dx/L*r*.12-nx*r*.1,hy+dy/L*r*.12-ny*r*.1,r*.15,0,TAU);cx.fill();cx.globalAlpha=al;
 cx.strokeStyle='#8a1414';cx.lineWidth=1.6;for(let j=-1;j<=1;j++){cx.beginPath();cx.moveTo(hx+dx/L*r*.1+nx*r*.15*j,hy+dy/L*r*.1+ny*r*.15*j);cx.lineTo(hx+dx/L*r*.4+nx*r*.15*j,hy+dy/L*r*.4+ny*r*.15*j);cx.stroke()}}
const ghostBody=(cx,x,y,r,a)=>{cx.globalAlpha=a;cx.fillStyle='#fff3d0';cx.strokeStyle='#ff3a3a';cx.lineWidth=2;cx.beginPath();cx.arc(x,y,r,0,TAU);cx.fill();cx.stroke();cx.fillStyle='#ffb04a';cx.globalAlpha=a*.7;cx.fillRect(x-r*.55,y+r*.35,r*1.1,r*.28)};

S.H.saiEarth=(f,s,m)=>{try{
 const fo=A.near(f);if(!fo)return;
 const G=A.G,D=s.T*m*TUNE.dmgMul,d0=sg(fo.x-f.x)||f.f,col=floorCols();
 const W=TUNE.W,tI=W+.16,H0=tI+.7,nH=TUNE.path.length,FIN=H0+nH*TUNE.hopT,tL=FIN+TUNE.leapF+TUNE.dive,TOT=tL+TUNE.tail,HP=TUNE.hopT;
 const x0=f.x,y0=f.y,ex0=fo.x,ey0=fo.y,fr=f.r;
 const x1=cl(ex0-d0*(fr+fo.r+34),30,VW-30),xm=(x1+ex0)/2,PX=cl(ex0,262,538),hovF=GY-TUNE.hover+fo.r;
 const rocks=TUNE.rocks.map((q,i)=>({i,dx:q[0],hx:PX+q[0],top:GY-q[1],w:q[2],h:34+R(i,2)*22,delay:i*.035+R(i,3)*.05,dir:i%2?1:-1,ph:R(i,5)*TAU,pts:rockPts(i,q[2],34+R(i,2)*22),fall:(R(i,6)*.06)}));
 const kick=new Array(rocks.length).fill(-9);
 const tF=()=>FIN+TUNE.leapF+.02;
 const rockAt=(i,t)=>{const r=rocks[i],u=cc((t-tI-r.delay)/TUNE.rise,0,1),e=eo(u),hx=r.hx;
  /* rises straight out of its own socket and does a table-flip turn on the way up, landing flat */
  let x=hx,y=lp(GY-2,r.top,e),rot=r.dir*TAU*sm((u-.2)/.8)+Math.sin(t*1.3+r.ph)*.035*e,al=u>0?1:0,fl=0;
  y+=Math.sin(t*2.3+r.ph)*3.2*e;const kk=t-kick[i];if(kk>=0&&kk<.3)y+=6*Math.exp(-kk*10)*Math.cos(kk*26);
  const tf=t-(tF()+r.fall);
  if(tf>0){/* drops back into the hole it came from, then crumbles into the socket */
   const dist=Math.max(1,GY-2-r.top),tl=Math.sqrt(dist/520),yy=r.top+520*tf*tf;rot=rot*(1-cc(tf*4,0,1));
   if(tf<tl)y=yy;else{y=GY-2;fl=tf-tl;al=cc(1-(fl-.12)/.32,0,1);rot=0;x=hx+Math.sin(fl*70)*Math.exp(-fl*9)*2}}
  return{x,y,rot,al,u,fl}};
 const foeAt=t=>{let x,y;
  if(t<tI){x=ex0;y=ey0}else if(t<tI+TUNE.launch){const e=eo((t-tI)/TUNE.launch);x=lp(ex0,PX,e);y=lp(ey0,hovF,e)}
  else if(t<FIN+TUNE.leapF){x=PX;y=hovF+Math.sin(t*3.1)*3}
  else if(t<tL){const u=(t-FIN-TUNE.leapF)/TUNE.dive;x=PX;y=lp(hovF,GY,ei(u))}
  else{x=PX;y=GY}return{x,y}};
 const stand=(k,t)=>{const a=rockAt(TUNE.path[k],t);return{x:a.x,y:a.y}};
 const FC={x:PX,y:hovF-fo.r};   /* foe centre while hovering */
 /* contact point for hop k: on the side of the rock he is coming from, touching the foe */
 const contact=(k,st)=>{const pv=k?stand(k-1,st):{x:x1,y:GY},cxp=pv.x,cyp=pv.y-fr;let vx=cxp-FC.x,vy=cyp-FC.y;const L=Math.hypot(vx,vy)||1;vx/=L;vy/=L;
  const q=(k%2?-1:1)*.35*(k%3);const c=Math.cos(q),sn=Math.sin(q);const ux=vx*c-vy*sn,uy=vx*sn+vy*c;
  return{x:FC.x+ux*(fr+fo.r+5),y:FC.y+uy*(fr+fo.r+5)+fr}};
 const saiAt=t=>{
  if(t<W)return{x:x0,y:y0};
  if(t<H0)return{x:x1,y:GY};
  if(t<FIN){const k=Math.min(nH-1,Math.floor((t-H0)/HP)),st=H0+k*HP,pv=k?stand(k-1,st):{x:x1,y:GY},C=contact(k,st),tg=stand(k,st+HP),r=t-st;
   if(r<.05){const e=eo(r/.05);return{x:lp(pv.x,C.x,e),y:lp(pv.y,C.y,e)}}
   if(r<.09)return{x:C.x+(R(Math.floor(t*60),k)-.5)*2,y:C.y};
   const e=eo((r-.09)/.05);return{x:lp(C.x,tg.x,e),y:lp(C.y,tg.y,e)}}
  const pv=stand(nH-1,FIN);
  if(t<FIN+TUNE.leapF){const u=(t-FIN)/TUNE.leapF,e=sm(u),tgx=PX-d0*4,tgy=hovF-2*fo.r-12;return{x:lp(pv.x,tgx,e),y:lp(pv.y,tgy,e)-4*30*u*(1-u)}}
  if(t<tL){const q=foeAt(t);return{x:PX-d0*4,y:q.y-2*fo.r-6}}
  const u=sm((t-tL)/.14);return{x:lp(PX-d0*4,PX-d0*(fo.r+fr+10),u),y:lp(GY-2*fo.r-6,GY,u)}};
 /* events */
 const ev=[];for(let k=0;k<nH;k++){const st=H0+k*HP;TUNE.pun.forEach((p,j)=>ev.push({t:st+p,k:'p',rk:k,j}));ev.push({t:st+HP,k:'l',rk:k})}
 ev.sort((a,b)=>a.t-b.t);let ei2=0,pn=0,did=0,fin=0,rc=0,ifr=0;
 const pk=[],fxl=[],words=['BAKI!','DOGA!','ZUDA!','BOKO!','DON!','GAN!'];
 lock(f,TOT+.3);f.sa=Math.max(f.sa,TOT+.3);f.as=Math.max(f.as||0,TOT);if(f.cps)f.cps.t=0;
 A.pop(f.x,f.y-f.r*3.2,'SERIOUS TABLE FLIP!','#b0101a',30);
 const fxAdd=(k,x,y,u,o)=>fxl.push(Object.assign({k,x,y,t0:u},o||{}));
 const jg=(xa,xb,sd)=>{const pts=[[xa,GY-2]],n=12;for(let j=1;j<=n;j++)pts.push([lp(xa,xb,j/n),GY-2+(R(j,sd)-.5)*5]);return pts};
 const cracks=rocks.map((rk,i)=>jg(xm,rk.hx,i+3)).concat([1,-1].map(sd=>jg(xm,xm+sd*420,sd+9)));   /* every socket is joined to the impact point by a crack in the floor */
 const release=()=>{f.lk=0;f.sa=0;f.y=GY;f.vy=0;f.vx=0;f.ic=Math.max(f.ic,.25);if(fo.hp>0){fo.frz=0;fo.st=Math.max(fo.st||0,.55)}};

 const hand=(x,y,rd,side)=>{const h=(f.hov&&f.hov.t===G.t)?f.hov:(f.hov={t:G.t,p:[]});h.p.push([x,y,rd,side])};
 const punchHand=(p,t,sp)=>{const q=t-p.t0;if(q<0||q>.16)return null;const ext=q<.045?eo(q/.045):1-sm((q-.045)/.115),r=fr,dir=sg(p.tx-sp.x)||f.f;
  const sx=sp.x+dir*r*.2,sy=sp.y-r-r*.1+p.side*r*.3,dx=p.tx-sx,dy=p.ty-sy,L=Math.hypot(dx,dy)||1,ln=Math.min(L+r*.15,r*3.9);
  return{x:sx+dx/L*ln*ext,y:sy+dy/L*ln*ext,sx,sy,ext,side:p.side}};
 add({nm:'saiEarth',dur:TOT,
 up:(dt,e)=>{const t=e.u;
  if(f.hp<=0||f.st>0&&t<tI-.2){e.dead=1;return}
  if(fo.hp<=0&&t<tL){e.dead=1;return}
  f.ic=Math.max(f.ic,.3);f.lk=Math.max(f.lk,.3);f.sa=Math.max(f.sa,.3);if(f.cps)f.cps.t=0;
  if(fo.hp>0&&t<tL+.08){fo.frz=Math.max(fo.frz||0,.3);fo.vx=0;fo.vy=0}
  while(ei2<ev.length&&t>=ev[ei2].t){const v=ev[ei2++];
   if(v.k==='p'){const sp=saiAt(t),fp=foeAt(t),side=pn++%2?1:-1,cx0=fp.x,cy0=fp.y-fo.r;
    const dir=sg(cx0-sp.x)||d0,ang=(R(pn,1)-.5)*1.1,tx=cx0-Math.cos(ang)*fo.r*.3,ty=cy0+Math.sin(ang)*fo.r*.8;
    pk.push({t0:t,side,tx,ty,k:v.rk,j:v.j});rc+=-dir*(5+R(pn,2)*5);fxAdd('hit',tx,ty,t,{w:pn%4===0?words[pn%words.length]:null,rot:(R(pn,3)-.5)*.6});
    hitAt(f,s,fp.x,fp.y-fo.r,fo.r+80,fo.r+100,D*.52/(nH*TUNE.pun.length),0,.25,{hs:{_vt:'fist'}});G.hs=Math.min(G.hs||0,.01);
    A.pt(tx,ty,'#ffd0cc',4,320,.3);A.tone(140+(pn%5)*24,.045,'square',.07,-90);if(pn%3===0)shake(5);
    if(pn%9===0){fxAdd('iframe',cx0,cy0,t)}}
   else if(v.k==='l'){kick[TUNE.path[v.rk]]=t;const p=stand(v.rk,t);fxAdd('flash',p.x,p.y-fr,t);A.pt(p.x,p.y,'#d8c8a8',3,160,.25);if(v.rk%2===0)A.tone(90,.07,'triangle',.07,-30)}}
  if(!did&&t>=tI){did=1;shake(50);G.fl=Math.max(G.fl||0,.7);A.SFX&&A.SFX.big&&A.SFX.big();
   hitAt(f,s,ex0,ey0-fo.r,200,170,D*.08,0,.4,{hs:{_vt:'fist'},big:1});
   fxAdd('slam',xm,GY-2,t);fxAdd('iframe',ex0,ey0-fo.r,t,{big:1});A.pt(xm,GY-4,col.lite,22,420,.7);A.pt(xm,GY-4,'#d0222a',14,380,.5);
   for(let i=0;i<rocks.length;i++)fxAdd('dust',rocks[i].hx,GY-2,t+rocks[i].delay)}
  if(!fin&&t>=tL){fin=1;shake(60);G.fl=Math.max(G.fl||0,.9);A.SFX&&A.SFX.big&&A.SFX.big();
   hitAt(f,s,PX,GY-fo.r,230,200,D*.4,1000,.9,{hs:{_vt:'fist'},big:1});fxAdd('final',PX,GY-2,t);fxAdd('iframe',PX,GY-fo.r,t,{big:1});A.pt(PX,GY-6,col.lite,30,520,.8);A.pt(PX,GY-6,'#d0222a',16,460,.6);
   A.pop(PX,GY-120,'ONE PUNCH!','#ffffff',36);if(fo.hp>0){fo.frz=0;fo.st=Math.max(fo.st||0,.7);fo.vx=d0*420}}
  rc*=Math.exp(-dt*16);
  const sp=saiAt(t),fp=foeAt(t);
  f.x=cl(sp.x,20,VW-20);f.y=Math.min(GY,sp.y);f.vx=0;f.vy=0;f.f=sg((t<tL?fp.x:PX)-f.x)||f.f;
  if(fo.hp>0&&t<tL+.08){fo.x=cl(fp.x+rc+Math.sin(t*90)*1.2,fo.r,VW-fo.r);fo.y=Math.min(GY,fp.y+(Math.abs(rc)>.5?Math.sin(t*110)*1.8:0))}
  /* his own round hands: raised fist -> ground punch -> flurry -> dive punch */
  {const r=fr,d=f.f,cyC=f.y-r;
   let used=false;
   for(const p of pk){const h=punchHand(p,t,{x:f.x,y:f.y});if(h){hand(h.x,h.y,r*(.34+.1*h.ext),h.side);used=true}}
   if(t<W){const q=sm(t/W);hand(f.x-d*r*.95,cyC-r*(.2+1.1*q),r*.46,-d);hand(f.x+d*r*.9,cyC+r*.65,r*.3,d)}
   else if(t<tI){const q=ei((t-W)/(tI-W));hand(lp(f.x-d*r*.4,xm,q),lp(f.y-r*2.2,GY-6,q),r*.5,-d);hand(f.x-d*r*.4,cyC+r*.5,r*.3,d)}
   else if(t<tI+.35){hand(xm,GY-6,r*.5,-d)}
   else if(t>=FIN+TUNE.leapF-.04&&t<tL+.12){const q=cc((t-FIN-TUNE.leapF+.04)/.1,0,1);hand(f.x+d*r*.3,cyC+lp(-r*.4,r*1.9,q),r*.52,-d)}}
 },
 dr:(cx,e,u,k)=>{const t=u,sp=saiAt(t),r=fr,cyS=sp.y-r,d=f.f;
  /* vignette */
  {const a=Math.min(1,t/.5)*(t>tL?cc(1-(t-tL)/.6,0,1):1)*.5;if(a>.01){add_(cx,0);const cy=GY-120,vg=cx.createRadialGradient(PX,cy,110,PX,cy,560);vg.addColorStop(0,'#00000000');vg.addColorStop(1,'#000000');cx.globalAlpha=a;cx.fillStyle=vg;cx.fillRect(0,0,VW,GY+70)}}
  /* wind-up energy */
  if(t<W){const q=t/W;add_(cx,1);const hx=f.x-d*r*.95,hy=f.y-r*2.3;
   for(let i=0;i<22;i++){const a=R(i,3)*TAU,qq=(t*1.8+R(i,5))%1,rr=(1-qq)*(40+q*140)+8;cx.globalAlpha=.8*q*qq;cx.strokeStyle=i%3?'#ffb04a':'#ffffff';cx.lineWidth=2.2;cx.beginPath();cx.moveTo(hx+Math.cos(a)*rr,hy+Math.sin(a)*rr);cx.lineTo(hx+Math.cos(a)*(rr-14),hy+Math.sin(a)*(rr-14));cx.stroke()}
   gl(cx,hx,hy,24+q*60,'#ff6a1a',.5+.4*q);gl(cx,hx,hy,10+q*22,'#fff6d0',.9*q);
   for(let i=0;i<3;i++){const qq=(t*1.4+i/3)%1;cx.globalAlpha=(1-qq)*.6*q;cx.strokeStyle='#d0222a';cx.lineWidth=3;cx.beginPath();cx.ellipse(ex0,GY+3,fo.r*(.7+qq*2.4),5+qq*8,0,0,TAU);cx.stroke()}
   add_(cx,0);cx.fillStyle=col.mid;cx.strokeStyle=col.edge;cx.lineWidth=1.5;for(let i=0;i<7;i++){const px=ex0+(R(i,1)-.5)*150,py=GY-2-q*q*(8+R(i,2)*30)*Math.abs(Math.sin(t*20+i)),sz=2+R(i,4)*3;cx.globalAlpha=q;cx.fillRect(px-sz,py-sz,sz*2,sz*1.6);cx.strokeRect(px-sz,py-sz,sz*2,sz*1.6)}}
  /* cracks */
  if(t>=tI){const a=cc(1-(t-tL-.2)/.7,0,1),gr=cc((t-tI)/.45,0,1);if(a>0){add_(cx,0);cx.globalAlpha=a*.55;cx.fillStyle='#000000';cx.beginPath();cx.ellipse(xm,GY+1,70*eo(gr),9*eo(gr),0,0,TAU);cx.fill();
   cx.lineCap='round';cx.lineJoin='round';for(const pts of cracks){const n=Math.max(2,Math.round(pts.length*gr));add_(cx,0);cx.globalAlpha=a*.9;cx.strokeStyle='#120a04';cx.lineWidth=5;cx.beginPath();pts.slice(0,n).forEach((p,i)=>i?cx.lineTo(p[0],p[1]):cx.moveTo(p[0],p[1]));cx.stroke();
    add_(cx,1);cx.globalAlpha=a*(.6+.2*Math.sin(t*12));cx.strokeStyle='#ff8a2a';cx.lineWidth=2.4;cx.beginPath();pts.slice(0,n).forEach((p,i)=>i?cx.lineTo(p[0],p[1]):cx.moveTo(p[0],p[1]));cx.stroke()}}}
  /* rocks */
  /* sockets (holes in the floor), then the slabs rising out of them on dirt strands */
  add_(cx,0);{const pa=cc(1-(t-(tL+.55))/.6,0,1);for(let i=0;i<rocks.length;i++){const rk=rocks[i],st=rockAt(i,t);if(st.u<=0)continue;drawPit(cx,rk,rk.hx,col,pa,st.fl>0?cc(st.fl/.4,0,1):0,t);
   if(st.fl>0&&st.fl<.4){const q=st.fl/.4;cx.globalAlpha=(1-q)*.5;cx.fillStyle=col.lite;for(let j=0;j<4;j++){cx.beginPath();cx.ellipse(rk.hx+(j-1.5)*rk.w*.3,GY-4-q*26,8+q*14,5+q*7,0,0,TAU);cx.fill()}}}}
  for(let i=0;i<rocks.length;i++){const rk=rocks[i],st=rockAt(i,t);if(st.al<=.01||st.u<=0)continue;
   if(st.u<1&&st.y+rk.h*.55<GY-2){cx.strokeStyle=col.mid;cx.lineCap='round';for(let j=0;j<4;j++){const ax=st.x+(j-1.5)*rk.w*.2,by=st.y+rk.h*.5+R(i,160+j)*8;cx.globalAlpha=(1-st.u)*.85;cx.lineWidth=2+R(i,164+j)*2;cx.beginPath();cx.moveTo(ax,by);cx.quadraticCurveTo(ax+(R(i,168+j)-.5)*14,(by+GY)/2,rk.hx+(j-1.5)*rk.w*.2,GY-1);cx.stroke()}}   /* torn ground still hanging between slab and hole */
   cx.globalAlpha=1;drawRock(cx,rk,st.x,st.y,st.rot,st.al,col,t);
   if(st.u>.05&&st.u<.98||st.fl>0){cx.fillStyle=col.mid;cx.strokeStyle=col.edge;cx.lineWidth=1;for(let j=0;j<3;j++){const ph=(t*.9+R(i,40+j))%1,px=st.x+(R(i,44+j)-.5)*rk.w*.8,py=st.y+rk.h*.55+ph*Math.max(0,GY-st.y-rk.h*.55),sz=1.6+R(i,48+j)*2.2;if(py>GY-2)continue;cx.globalAlpha=st.al*(1-ph);cx.fillRect(px-sz,py,sz*2,sz*2)}}}
  /* LIGHT-SPEED: path streaks + afterimages */
  if(t>=H0-.02&&t<FIN+.1){add_(cx,1);cx.lineCap='round';
   for(let k2=Math.max(0,Math.floor((t-H0)/HP)-2);k2<=Math.min(nH-1,Math.floor((t-H0)/HP));k2++){const st=H0+k2*HP,A0=saiAt(st+.001),C=contact(k2,st),B=saiAt(st+HP-.001),age=t-st;if(age>HP+.16)continue;
    const al=cc(1-(age-.04)/(HP+.12),0,1);const pts=[[A0.x,A0.y-r],[C.x,C.y-r],[B.x,B.y-r]];
    for(const[w,c,aa]of[[r*1.5,'#d0222a',.22],[r*.7,'#ff9a94',.45],[2.4,'#ffffff',1]]){cx.strokeStyle=c;cx.lineWidth=w;cx.globalAlpha=al*aa;cx.beginPath();pts.forEach((p,i)=>i?cx.lineTo(p[0],p[1]):cx.moveTo(p[0],p[1]));cx.stroke()}}
   add_(cx,0);for(let j=1;j<=4;j++){const q=saiAt(t-j*.022);if(Math.hypot(q.x-sp.x,q.y-sp.y)>8)ghostBody(cx,q.x,q.y-r,r,.3-j*.06)}}
  /* PUNCHES: his OWN round gloves fly out (hands are driven through f.hov in up()); here we only add the smear + ghost gloves behind them */
  add_(cx,0);for(const p of pk){const q=t-p.t0;if(q<0||q>.16)continue;const h=punchHand(p,t,sp);if(!h||h.ext<.35)continue;
   const dx=h.x-h.sx,dy=h.y-h.sy,L=Math.hypot(dx,dy)||1,nx=-dy/L,ny=dx/L,tl=Math.min(L,r*3.2),al=Math.min(1,(h.ext-.3)*1.6);
   const g=cx.createLinearGradient(h.x,h.y,h.x-dx/L*tl,h.y-dy/L*tl);g.addColorStop(0,'rgba(255,255,255,'+(.8*al)+')');g.addColorStop(.5,'rgba(255,214,120,'+(.35*al)+')');g.addColorStop(1,'rgba(255,214,120,0)');
   cx.fillStyle=g;cx.beginPath();cx.moveTo(h.x+nx*r*.34,h.y+ny*r*.34);cx.lineTo(h.x-dx/L*tl,h.y-dy/L*tl);cx.lineTo(h.x-nx*r*.34,h.y-ny*r*.34);cx.closePath();cx.fill();
   for(let j=1;j<=2;j++){const gx=h.x-dx/L*r*.7*j,gy=h.y-dy/L*r*.7*j;cx.globalAlpha=.32/j*al;cx.fillStyle=GLV;cx.strokeStyle=EDG;cx.lineWidth=2;cx.beginPath();cx.arc(gx,gy,r*.4,0,TAU);cx.fill();cx.stroke()}cx.globalAlpha=1}
  /* effects */
  for(const x of fxl){const q=t-x.t0;if(q<0)continue;
   if(x.k==='hit'&&q<.2){const a=1-q/.2;add_(cx,1);gl(cx,x.x,x.y,26+q*150,'#ffffff',a*.6);cx.fillStyle='#ffffff';cx.globalAlpha=a;star(cx,x.x,x.y,5,14+q*140,8,x.x);cx.fill();cx.strokeStyle='#ffb4ae';cx.lineWidth=2;for(let j=0;j<7;j++){const an=R(j,Math.floor(x.t0*50))*TAU,r0=10+q*220,r1=r0+24+R(j,3)*22;cx.beginPath();cx.moveTo(x.x+Math.cos(an)*r0,x.y+Math.sin(an)*r0);cx.lineTo(x.x+Math.cos(an)*r1,x.y+Math.sin(an)*r1);cx.stroke()}
    if(x.w&&q<.17){add_(cx,0);text(cx,x.w,x.x+(R(1,Math.floor(x.t0*40))-.5)*50,x.y-26-q*60,20,'#fff3a0',a,x.rot)}}
   else if(x.k==='flash'&&q<.14){const a=1-q/.14;add_(cx,1);gl(cx,x.x,x.y,20+q*160,'#ff9a94',a*.8);ringP(cx,x.x,x.y,10+q*260,3*a+1,'#ffffff',a)}
   else if(x.k==='dust'&&q<.55){const a=1-q/.55;add_(cx,0);cx.fillStyle=col.lite;for(let j=0;j<5;j++){const sd=j%2?1:-1,rr=8+q*50*(.6+R(j,2)*.6);cx.globalAlpha=a*.45;cx.beginPath();cx.ellipse(x.x+sd*q*70*(.4+R(j,3)*.6),x.y-rr*.3,rr,rr*.55,0,0,TAU);cx.fill()}}
   else if(x.k==='iframe'&&q<(x.big?.14:.06)){const du=x.big?.14:.06,a=1-q/du;add_(cx,0);cx.globalAlpha=(x.big?.8:.55)*a;cx.fillStyle='#000000';cx.fillRect(0,0,VW,400);add_(cx,1);cx.strokeStyle='#ffffff';cx.globalAlpha=a;for(let j=0;j<48;j++){const an=j/48*TAU+R(j,5)*.05,r0=30+R(j,6)*40,r1=r0+500;cx.lineWidth=1+R(j,7)*(x.big?4:2.5);cx.beginPath();cx.moveTo(x.x+Math.cos(an)*r0,x.y+Math.sin(an)*r0);cx.lineTo(x.x+Math.cos(an)*r1,x.y+Math.sin(an)*r1);cx.stroke()}gl(cx,x.x,x.y,90+q*200,'#ffffff',a)}
   else if(x.k==='slam'&&q<1.1){const a=Math.max(0,1-q/1.1);add_(cx,1);
    if(q<.2){cx.globalAlpha=(1-q/.2)*.8;cx.fillStyle='#ffffff';cx.fillRect(0,0,VW,GY+80);gl(cx,x.x,x.y-30,300,'#ffd6d2',1-q/.2)}
    for(let j=0;j<3;j++){const rr=(q-j*.06)*1100;if(rr<=0)continue;const aa=Math.max(0,1-rr/900);ringP(cx,x.x,x.y-20,rr,12*aa+2,'#b0101a',aa*.8);ringP(cx,x.x,x.y-20,rr*.97,5*aa+1,'#ffffff',aa)}
    cx.strokeStyle='#ffffff';cx.lineWidth=2;for(let j=0;j<22;j++){const an=-Math.PI*(j/21),r0=40+q*520,r1=r0+90+R(j,4)*160;cx.globalAlpha=a*.8*(q<.4?1:.5);cx.beginPath();cx.moveTo(x.x+Math.cos(an)*r0,x.y+Math.sin(an)*r0*.8);cx.lineTo(x.x+Math.cos(an)*r1,x.y+Math.sin(an)*r1*.8);cx.stroke()}
    if(q<.5){add_(cx,0);text(cx,'DOGOOON!!',x.x,x.y-90-q*30,34,'#ff3a3a',1-q/.5,-.08)}}
   else if(x.k==='final'&&q<1.0){const a=Math.max(0,1-q/1.0);add_(cx,1);
    if(q<.26){cx.globalAlpha=(1-q/.26)*.9;cx.fillStyle='#ffffff';cx.fillRect(0,0,VW,GY+80);gl(cx,x.x,x.y-40,380,'#ffd6d2',1-q/.26)}
    for(let j=0;j<3;j++){const rr=(q-j*.05)*1300;if(rr<=0)continue;const aa=Math.max(0,1-rr/1000);ringP(cx,x.x,x.y-20,rr,14*aa+2,'#b0101a',aa*.85);ringP(cx,x.x,x.y-20,rr*.97,6*aa+1,'#ffffff',aa)}
    cx.strokeStyle='#d0222a';cx.lineWidth=11;cx.globalAlpha=a*.5;for(const sd of[1,-1]){cx.beginPath();cx.moveTo(x.x,GY-2);cx.lineTo(x.x+sd*q*900,GY-2);cx.stroke()}cx.strokeStyle='#ffd0cc';cx.lineWidth=3;cx.globalAlpha=a;for(const sd of[1,-1]){cx.beginPath();cx.moveTo(x.x,GY-2);cx.lineTo(x.x+sd*q*900,GY-2);cx.stroke()}
    if(q<.5){add_(cx,0);text(cx,'ZUDOOOM!!!',x.x,x.y-130-q*30,40,'#ffffff',1-q/.5,.06)}}}
  if(t>tL){const q=t-tL;add_(cx,0);cx.strokeStyle=col.edge;cx.lineWidth=2;for(let i=0;i<16;i++){const a=-.2-R(i,11)*2.7,sp2=240+R(i,12)*420,rx=PX+Math.cos(a)*sp2*q,ry=GY-10+Math.sin(a)*sp2*q+720*q*q;if(ry>GY||q>1)continue;cx.globalAlpha=Math.max(0,1-q);cx.fillStyle=i%2?col.mid:col.top;cx.save();cx.translate(rx,ry);cx.rotate(q*(R(i,2)-.5)*16);const z=4+R(i,5)*7;cx.fillRect(-z,-z*.7,z*2,z*1.4);cx.strokeRect(-z,-z*.7,z*2,z*1.4);cx.restore()}}
 },
 end:()=>{release()}});
}catch(err){oops('ult','SAITAMA-EARTH',err)}};

/* ===== SERIOUS MODE TRANSFORMATION (anime style): drawn inside the cinematic (world coords), called from js/12 ===== */
window.BBSAI={style:floorCols,is:f=>/SAITAMA/.test(f.name||''),
 cine(cx,f,k){const G=A.G,x=f.x,y=f.y-f.r,r=f.r,t=G.t,fc=S.X;cx.save();cx.lineCap='round';
  const rim=(q,c,w)=>{cx.strokeStyle=c;cx.lineWidth=w;cx.beginPath();cx.ellipse(x,y+r*.9,40+q*420,10+q*60,0,0,TAU);cx.stroke()};
  /* A: dread - glowing ground cracks, rising pebbles, heartbeat rings */
  add_(cx,0);const cr=cc(k/.6,0,1);cx.strokeStyle='#120a04';cx.lineWidth=5;for(const sd of[1,-1])for(let i=0;i<3;i++){cx.beginPath();let px=x,py=GY-1;cx.moveTo(px,py);for(let j=1;j<=8;j++){px=x+sd*j*(18+i*8)*cr;py=GY-1+((R(j,i+sd+9)-.5)*8)*cr+(i-1)*j*1.2;cx.lineTo(px,py)}cx.globalAlpha=.9;cx.stroke()}
  add_(cx,1);cx.strokeStyle='#c4121c';cx.lineWidth=2;for(const sd of[1,-1])for(let i=0;i<3;i++){cx.beginPath();let px=x,py=GY-1;cx.moveTo(px,py);for(let j=1;j<=8;j++){px=x+sd*j*(18+i*8)*cr;py=GY-1+((R(j,i+sd+9)-.5)*8)*cr+(i-1)*j*1.2;cx.lineTo(px,py)}cx.globalAlpha=.55+.25*Math.sin(t*14);cx.stroke()}
  add_(cx,0);cx.fillStyle='#8a7a68';cx.strokeStyle='#17100a';cx.lineWidth=1.5;for(let i=0;i<18;i++){const px=x+(R(i,1)-.5)*240*(.5+k*.5),py=GY-2-cc((k-.08*R(i,3))*1.4,0,1)*(30+R(i,2)*150),sz=2+R(i,4)*5;cx.globalAlpha=Math.min(1,k*3);cx.save();cx.translate(px,py);cx.rotate(t*(R(i,5)-.5)*6);cx.fillRect(-sz,-sz*.7,sz*2,sz*1.4);cx.strokeRect(-sz,-sz*.7,sz*2,sz*1.4);cx.restore()}
  for(const b of[.1,.27,.44]){const q=(k-b)/.22;if(q>0&&q<1){add_(cx,1);cx.globalAlpha=(1-q)*.8;rim(q,'#ffffff',3*(1-q)+1);cx.globalAlpha=(1-q)*.5;rim(q*.8,'#b0101a',6*(1-q)+1)}}
  /* B: power gathers - converging speed lines + rising light pillars */
  if(k>.35){const q=cc((k-.35)/.45,0,1);add_(cx,1);
   for(let i=0;i<40;i++){const a=i/40*TAU+R(i,2)*.1,ph=(t*2.4+R(i,3))%1,r0=(1-ph)*(260+R(i,4)*180)+30;cx.globalAlpha=q*(.3+.7*ph);cx.strokeStyle=i%3?'#ff9a94':'#ffffff';cx.lineWidth=1.2+R(i,5)*2.2;cx.beginPath();cx.moveTo(x+Math.cos(a)*r0,y+Math.sin(a)*r0*.8);cx.lineTo(x+Math.cos(a)*(r0-50-R(i,6)*60),y+Math.sin(a)*(r0-50-R(i,6)*60)*.8);cx.stroke()}
   for(let i=0;i<7;i++){const px=x+(i-3)*16+Math.sin(t*9+i)*3,w=5+R(i,1)*5,g=cx.createLinearGradient(0,GY,0,GY-420*q);g.addColorStop(0,'rgba(200,20,30,.8)');g.addColorStop(1,'rgba(200,20,30,0)');cx.globalAlpha=.55*q;cx.fillStyle=g;cx.fillRect(px-w/2,GY-420*q,w,420*q)}
   gl(cx,x,y,60+q*140,'#a0080f',.35+.35*q)}
  /* eye glint (anime sparkle across the face) */
  if(k>.5&&k<.72){const q=(k-.5)/.22,a=Math.sin(q*Math.PI),ex=x+f.f*r*.28,ey=y-r*.12;add_(cx,1);cx.globalAlpha=a;cx.fillStyle='#ffffff';star(cx,ex,ey,2,6+a*46,4,0);cx.fill();cx.strokeStyle='#ffffff';cx.lineWidth=2;cx.beginPath();cx.moveTo(ex-70*a,ey-8*a);cx.lineTo(ex+70*a,ey+8*a);cx.stroke();gl(cx,ex,ey,30+a*40,'#ffffff',a*.8)}
  /* C: release - white-out, manga burst lines, shock rings */
  if(k>.74){const q=(k-.74)/.26;add_(cx,1);
   if(q<.25){cx.globalAlpha=(1-q/.25)*.9;cx.fillStyle='#ffffff';cx.fillRect(x-500,y-300,1000,600)}
   cx.strokeStyle='#ffffff';for(let i=0;i<64;i++){const a=i/64*TAU+R(i,2)*.04,r0=50+q*220+R(i,3)*50,r1=r0+260+R(i,4)*360;cx.globalAlpha=(1-q*.6)*(i%2?.9:.55);cx.lineWidth=1+R(i,5)*3.2;cx.beginPath();cx.moveTo(x+Math.cos(a)*r0,y+Math.sin(a)*r0);cx.lineTo(x+Math.cos(a)*r1,y+Math.sin(a)*r1);cx.stroke()}
   for(let j=0;j<3;j++){const rr=(q-j*.12)*900;if(rr<=0)continue;const aa=Math.max(0,1-rr/800);ringP(cx,x,y,rr,10*aa+2,'#b0101a',aa*.85);ringP(cx,x,y,rr*.97,4*aa+1,'#ffffff',aa)}
   gl(cx,x,y,160+q*240,'#ff3a3a',(1-q)*.8)}
  cx.restore()}};

/* ===== v19.1 SERIOUS MODE REWORK: BLOOD-RED AURA + "TOO SLOW" COUNTER (teleport behind the attacker, stretched-arm punch) =====
   AURA: BBSAI.aura(cx,f,q) replaces the generic aura of a transformed Saitama (called from aura() in js/12): dark crimson halo, black-red smoke, blood-red flame tongues, embers, red lightning.
   COUNTER: BBSAI.counter(a,e,d,o) is called from hurt() in js/12 before damage. While Saitama is transformed, ANY hit aimed at him (punch, skill, projectile, beam) makes him vanish and
   appear directly BEHIND the attacker (attacker frozen for a beat). His rear arm STRETCHES back (rubber-band wind-up, red energy gathers on the fist), then snaps forward in one huge punch.
   TUNE CTR below: W = wind-up time, P = punch travel time, cd = extra cooldown, reach = how far the arm stretches back, dmg = base damage (multiplied by his stats and the x2.1 Serious bonus), kb/stun. */
const CTR={stance:9,W:.42,P:.075,cd:.55,reach:150,gap:16,dmg:85,kb:1750,stun:.95};
const RDK='#7a0008',RDM='#c4121c',RDH='#ff3a30',RDW='#ffd6d2';
const redGhost=(cx,x,y,r,a)=>{cx.globalAlpha=a;const g=cx.createRadialGradient(x,y,r*.2,x,y,r*1.25);g.addColorStop(0,'#ffd0cc');g.addColorStop(.6,'#c4121c');g.addColorStop(1,'rgba(122,0,8,0)');cx.fillStyle=g;cx.beginPath();cx.arc(x,y,r*1.25,0,TAU);cx.fill();cx.globalAlpha=a*.9;cx.strokeStyle='#ff2a2a';cx.lineWidth=2;cx.beginPath();cx.arc(x,y,r,0,TAU);cx.stroke()};
const flame=(cx,len,w,sway,col,a)=>{cx.globalAlpha=a;cx.fillStyle=col;cx.beginPath();cx.moveTo(-w,0);cx.quadraticCurveTo(-w*.85+sway*.4,-len*.55,sway,-len);cx.quadraticCurveTo(w*.85+sway*.4,-len*.55,w,0);cx.closePath();cx.fill()};
function sAura(cx,f,q){
 const r=f.r,t=A.G.t;cx.save();
 /* A: dark crimson halo (normal blend so it really darkens the arena around him) */
 let g=cx.createRadialGradient(0,0,r*.35,0,0,r*3.3);g.addColorStop(0,'rgba(150,8,20,.85)');g.addColorStop(.4,'rgba(84,2,12,.62)');g.addColorStop(1,'rgba(30,0,8,0)');
 cx.globalAlpha=Math.min(1,.95*q);cx.fillStyle=g;cx.beginPath();cx.arc(0,0,r*3.3,0,TAU);cx.fill();
 /* B: black-red smoke tongues behind the flames */
 for(let i=0;i<9;i++){const u=(i+.5)/9,an=-Math.PI*(1.04-1.08*u),cs=Math.cos(an),sn=Math.sin(an),len=r*(1.5+.6*Math.sin(t*4.2+i*2.3))*(1+Math.max(0,-sn)*.55);
  cx.save();cx.translate(cs*r*.85,sn*r*.85);cx.rotate(Math.atan2(sn*.6-.7,cs*.6)+Math.PI/2);flame(cx,len,r*.42,Math.sin(t*3+i)*r*.28,i%2?'#2a0208':'#4a050e',.7*q);cx.restore()}
 /* C: blood-red flame tongues, additive, two layers + hot thin core */
 cx.globalCompositeOperation='lighter';
 for(let L=0;L<3;L++){const n=L===0?11:L===1?8:6;for(let i=0;i<n;i++){
  const u=(i+.5)/n,an=-Math.PI*(1.1-1.2*u),cs=Math.cos(an),sn=Math.sin(an),dx=cs*.5,dy=sn*.5-.9,rot=Math.atan2(dy,dx)+Math.PI/2,
   len=r*(1.0+.75*Math.sin(t*7.5+i*1.9+L*1.3)*.5+.4)*(L===0?1:L===1?.7:.45)*(1+Math.max(0,-sn)*.5),w=r*(L===0?.34:L===1?.22:.12);
  cx.save();cx.translate(cs*r*.9,sn*r*.9);cx.rotate(rot);flame(cx,len,w,Math.sin(t*5+i)*r*.17,L===0?'#4a040c':L===1?'#8e0c16':'#c4202a',(L===0?.55:L===1?.55:.6)*q);cx.restore()}}
 /* D: embers rising */
 for(let i=0;i<14;i++){const ph=(t*.9+R(i,1))%1,x=(R(i,2)-.5)*r*2.6+Math.sin(t*3+i)*r*.3,y=r*.7-ph*r*3.4,sz=1.4+R(i,3)*2.6*(1-ph);cx.globalAlpha=q*(1-ph)*.9;cx.fillStyle=i%3?'#d02a2a':'#ff8a80';cx.fillRect(x-sz/2,y-sz/2,sz,sz)}
 /* E: crackling red lightning */
 if(R(Math.floor(t*14),f.di||1)<.34){const an=R(Math.floor(t*14),3)*TAU,x0=Math.cos(an)*r,y0=Math.sin(an)*r,x1=Math.cos(an+.45)*r*2.3,y1=Math.sin(an+.45)*r*2.3,n=6;
  cx.globalAlpha=q;cx.lineCap='round';cx.lineJoin='round';cx.beginPath();cx.moveTo(x0,y0);for(let i=1;i<n;i++){const u=i/n;cx.lineTo(x0+(x1-x0)*u+(R(i,Math.floor(t*14)+5)-.5)*r*.7,y0+(y1-y0)*u+(R(i,Math.floor(t*14)+9)-.5)*r*.7)}cx.lineTo(x1,y1);cx.strokeStyle='#ff2a2a';cx.lineWidth=3.2;cx.stroke();cx.strokeStyle='#ffe0dc';cx.lineWidth=1.2;cx.stroke()}
 cx.restore();cx.globalAlpha=1}

/* ---------- the counter ---------- */
const stanceOn=f=>f.tf>0&&(f.saUntil||0)>A.G.t;
function stance(f){const G=A.G;f.saUntil=G.t+CTR.stance;f.saCd=0;
 A.pop(f.x,f.y-f.r-70,'SERIOUS COUNTER ATTACK!','#ff3a30',22);A.ring&&A.ring(f.x,f.y,260,'#c4121c',.7);A.ring&&A.ring(f.x,GY,200,'#7a0008',.6);shake(14);G.fl=Math.max(G.fl||0,.25);A.pt(f.x,f.y-f.r,'#ff3a30',26,420,.8);
 add({nm:'saiStance',dur:.7,dr:(cx,en,u,k)=>{add_(cx,1);const q=1-k;gl(cx,f.x,f.y-f.r,f.r*(2+k*5),'#a0080f',q*.8);ringP(cx,f.x,f.y-f.r,f.r*(1+k*7),6*q+1,'#ff3a30',q);ringP(cx,f.x,GY+2,f.r*(1+k*9),4*q+1,'#7a0008',q);add_(cx,0)}})}
function counter(a,e,d,o){
 const G=A.G,f=e;
 if(!(f.tf>0)||!window.BBSAI.is(f)||!stanceOn(f)||!a||a===f||a.hp==null||a.hp<=0||f.hp<=0||a.team===f.team||(o&&(o.dot||o.nc))||(f.saCd||0)>0||f.frz>0||f.st>0||f.sa>0||G.cine||G.ulf===f||G.ulf===a)return false;
 const r=f.r,W=CTR.W,P=CTR.P,TOT=W+P+CTR.cd,ox=f.x,oy=f.y,side=sg(ox-a.x)||-f.f||1;
 let nx=a.x-side*(a.r+r+CTR.gap);                                                   /* the far side of the attacker = directly behind him */
 if(nx<r+16||nx>VW-r-16){nx=ox+side*95;if(nx<r+16||nx>VW-r-16)nx=ox-side*95}      /* attacker against a wall: take the open side instead */
 nx=cl(nx,r,VW-r);
 const dir=sg(a.x-nx)||-side;
 f.saCd=TOT;f.ic=Math.max(f.ic,W+P+.5);f.x=nx;f.vx=0;f.f=dir;if(f.at!=null&&f.at>0)f.at=0;f.lk=Math.max(0,f.lk);lock(f,W+P+.1);
 a.frz=Math.max(a.frz||0,W+P+.06);a.vx=0;a.dd=0;a.hq=0;                              /* the attacker is caught mid-swing */
 shake(8);
 /* blink: red afterimages along the path, silhouette left behind, arrival burst, the attacker's whiffed swing */
 add({nm:'saiBlink',dur:.5,dr:(cx,en,u,k)=>{add_(cx,1);const q=1-k,yy=oy-r;
  for(let i=0;i<8;i++){const p=i/7;redGhost(cx,ox+(nx-ox)*p,yy,r,q*.55*(.25+p*.75))}
  cx.strokeStyle='#ff4a40';cx.lineWidth=2;cx.lineCap='round';for(let i=0;i<7;i++){const y2=yy-r*.85+i*r*.28;cx.globalAlpha=q*.8;cx.beginPath();cx.moveTo(ox,y2);cx.lineTo(nx,y2);cx.stroke()}
  gl(cx,nx,yy,r*(1.4+k*2.6),'#ff2a2a',q*.55);ringP(cx,nx,yy,r*(.8+k*3),4*q+1,'#ff4a40',q);ringP(cx,ox,yy,r*(.6+k*1.8),3*q+1,'#7a0008',q*.8);
  cx.globalAlpha=q*.8;cx.strokeStyle='#ffffff';cx.lineWidth=3;const hx=a.x+side*a.r*.8;for(let i=0;i<3;i++){cx.beginPath();cx.moveTo(hx,yy-8+i*8);cx.lineTo(hx-side*(26+k*24),yy-8+i*8);cx.stroke()}}});
 A.pt(nx,f.y-r,'#ff3a30',10,260,.35);A.pop(nx,f.y-r-52,['TOO SLOW.','BEHIND YOU.','NICE TRY.'][Math.floor(A.rn()*3)],'#ff3a30',20);
 try{A.tone(900,.08,'sine',.06,-650);A.tone(110,.18,'sawtooth',.05,-30)}catch(x){}
 let done=0;const imp={x:0,y:0};
 const sR=()=>({x:f.x-dir*r*.78,y:f.y-r+3}),sF=()=>({x:f.x+dir*r*.38,y:f.y-r+1}),rest=()=>({x:f.x-dir*(r+6),y:f.y-r+8});
 const pull=t=>{const u=cc(t/W,0,1),ext=1-Math.pow(1-u,3),tr=u>.5?Math.sin(t*95)*2.4*u:0,s=sR();return{x:f.x-dir*(r*.9+CTR.reach*ext),y:f.y-r-4-16*ext+tr,sx:s.x,sy:s.y,u}};
 const fist=t=>{
  if(t<W)return pull(t);
  if(t<W+P){const q=cc((t-W)/P,0,1),p=eo(q),b=pull(W),s0=sR(),s1=sF();return{x:lp(b.x,imp.x||a.x,p),y:lp(b.y,imp.y||a.y-a.r,p),sx:lp(s0.x,s1.x,p),sy:lp(s0.y,s1.y,p),q,punch:1}}
  const q=cc((t-W-P)/.24,0,1);if(q>=1)return null;const s1=sF(),s0=sR(),rs=rest(),p=sm(q);return{x:lp(imp.x,rs.x,p),y:lp(imp.y,rs.y,p),sx:lp(s1.x,s0.x,p),sy:lp(s1.y,s0.y,p),back:q}};
 const cracks=[1,-1].map(sd=>{const pts=[[a.x,GY-2]];for(let j=1;j<=12;j++)pts.push([a.x+sd*j*34,GY-2+(R(j,sd+7)-.5)*6]);return pts});
 add({nm:'saiCounter',dur:TOT,
  up:(dt,en)=>{const t=en.u;f.saCd=Math.max(0,TOT-t);
   if(f.hp<=0){en.dead=1;return}
   if(t<W+P+.06){f.lk=Math.max(f.lk,.15);f.vx=0}
   if(t<W+P&&a.hp>0){a.frz=Math.max(a.frz||0,.15);a.vx=0}
   if(t<W)shake(1+4*t/W);
   const h=fist(t);if(h)f.hov={t:G.t,p:[[h.x,h.y,r*.46,-dir]]};
   if(a.hp>0&&t<W+P){imp.x=a.x-dir*a.r*.2;imp.y=a.y-a.r*.9}
   if(!done&&t>=W+P){done=1;
    if(a.hp>0){a.frz=0;a.dd=0;A.hurt(f,a,CTR.dmg,CTR.kb,CTR.stun,{nc:1,big:1,pb:1});a.vy=Math.min(a.vy||0,-260)}
    G.hs=Math.max(G.hs||0,.14);G.fl=Math.max(G.fl||0,.5);shake(44);
    A.pt(imp.x,imp.y,'#ff2a2a',26,560,.7);A.pt(imp.x,imp.y,'#ffffff',10,420,.45);A.pt(a.x,GY,'#6a1a1a',16,320,.8);
    A.pop(imp.x,imp.y-72,'ZUDOOOM!!','#ff3a30',36);
    try{A.tone(70,.38,'sawtooth',.16,-45);A.tone(190,.12,'square',.1,-130);A.SFX&&A.SFX.big&&A.SFX.big()}catch(x){}}},
  dr:(cx,en,t,k)=>{
   const h=fist(t),yy=f.y-r;
   if(t<W){const u=t/W;
    add_(cx,0);cx.globalAlpha=.3*u;cx.fillStyle='#14000a';cx.fillRect(0,0,VW,400);                       /* the room darkens */
    add_(cx,1);
    for(const sd of[1,-1]){cx.strokeStyle=RDM;cx.lineWidth=2.5;cx.globalAlpha=.75*u;cx.beginPath();let px=f.x,py=GY-1;cx.moveTo(px,py);for(let j=1;j<=7;j++){px=f.x+sd*j*20*u;py=GY-1+(R(j,sd+4)-.5)*7;cx.lineTo(px,py)}cx.stroke()}   /* floor cracks glow */
    ringP(cx,f.x,GY+2,r*(3.2-u*2),3,RDH,.35+.4*u);
    cx.strokeStyle='#ff6a5a';cx.lineWidth=1.6;for(let i=0;i<10;i++){const ph=(t*3+R(i,1))%1,lx=f.x-dir*(r*1.4+ph*150),ly=yy+(R(i,2)-.5)*r*1.8;cx.globalAlpha=.5*u*(1-ph);cx.beginPath();cx.moveTo(lx,ly);cx.lineTo(lx-dir*(14+R(i,3)*22),ly);cx.stroke()}   /* wind drawn backwards */
    if(h){gl(cx,h.x,h.y,16+u*46,'#ff2a2a',.45+.4*u);gl(cx,h.x,h.y,8+u*18,RDW,.5+.4*u);
     cx.fillStyle='#ff8a7a';for(let i=0;i<12;i++){const an=i*TAU/12+t*9,rr=(1-((t*2.4+i/12)%1))*(70+u*40)+10;cx.globalAlpha=.8*u;cx.fillRect(h.x+Math.cos(an)*rr-1.5,h.y+Math.sin(an)*rr*.8-1.5,3,3)}
     ringP(cx,h.x,h.y,(1-((t*3)%1))*56+8,2.4,RDH,.55*u)}
    add_(cx,0)}
   if(h){const al=h.back!=null?1-h.back*.6:1;
    if(h.punch){add_(cx,1);for(let g2=1;g2<=3;g2++){const pr=g2*.22,gx=lp(h.x,h.sx,pr),gy=lp(h.y,h.sy,pr);cx.globalAlpha=.4/g2;cx.fillStyle='#ff3a30';cx.beginPath();cx.arc(gx,gy,r*.46,0,TAU);cx.fill()};add_(cx,0)}
    if(h.punch||h.back!=null){add_(cx,1);const sx0=h.punch?lp(h.x,h.sx,.9):h.x+dir*r*.0,g3=cx.createLinearGradient(h.x,h.y,h.x-dir*r*3.2,h.y);g3.addColorStop(0,'rgba(255,214,210,'+(.8*al)+')');g3.addColorStop(.5,'rgba(255,58,48,'+(.35*al)+')');g3.addColorStop(1,'rgba(255,58,48,0)');
     if(h.punch){cx.fillStyle=g3;cx.beginPath();cx.moveTo(h.x,h.y-r*.46);cx.lineTo(h.x-dir*r*3.2,h.y-r*.12);cx.lineTo(h.x-dir*r*3.2,h.y+r*.12);cx.lineTo(h.x,h.y+r*.46);cx.closePath();cx.fill()}add_(cx,0)}
    if(h.punch){add_(cx,1);gl(cx,h.x,h.y,r*2.2,'#ff2a2a',.7);cx.strokeStyle='#ffe0dc';cx.lineWidth=2;cx.globalAlpha=.8;for(let z=-2;z<=2;z++){cx.beginPath();cx.moveTo(h.x-dir*r*.6,h.y+z*r*.2);cx.lineTo(h.x-dir*r*2.6,h.y+z*r*.2);cx.stroke()}add_(cx,0)}}
   if(t>=W+P){const q=t-W-P,ix=imp.x,iy=imp.y;
    if(q<.5){const a2=1-q/.5;add_(cx,1);
     if(q<.07){const b=1-q/.07;add_(cx,0);cx.globalAlpha=.85*b;cx.fillStyle='#000';cx.fillRect(0,0,VW,400);add_(cx,1);cx.strokeStyle='#fff';cx.globalAlpha=b;for(let j=0;j<46;j++){const an=j/46*TAU+R(j,5)*.05,r0=26+R(j,6)*40;cx.lineWidth=1+R(j,7)*4;cx.beginPath();cx.moveTo(ix+Math.cos(an)*r0,iy+Math.sin(an)*r0);cx.lineTo(ix+Math.cos(an)*(r0+520),iy+Math.sin(an)*(r0+520));cx.stroke()}gl(cx,ix,iy,100+q*160,'#ff2a2a',b)}
     if(q<.2){cx.globalAlpha=(1-q/.2)*.7;cx.fillStyle='#ffd6d2';cx.fillRect(0,0,VW,GY+80);gl(cx,ix,iy,300,'#ff4a40',1-q/.2)}
     for(let j=0;j<3;j++){const rr=(q-j*.05)*1000;if(rr<=0)continue;const aa=Math.max(0,1-rr/800);ringP(cx,ix,iy,rr,12*aa+2,RDM,aa*.9);ringP(cx,ix,iy,rr*.96,4*aa+1,'#ffffff',aa)}
     cx.strokeStyle='#ff3a30';cx.lineWidth=2;for(let j=0;j<18;j++){const an=-Math.PI*(j/17),r0=40+q*480,r1=r0+80+R(j,4)*140;cx.globalAlpha=a2*.8;cx.beginPath();cx.moveTo(ix+Math.cos(an)*r0,iy+Math.sin(an)*r0*.8);cx.lineTo(ix+Math.cos(an)*r1,iy+Math.sin(an)*r1*.8);cx.stroke()}
     for(const cr of cracks){cx.beginPath();const n=Math.max(2,Math.round(cr.length*Math.min(1,q*5)));for(let j=0;j<n&&j<cr.length;j++)j?cx.lineTo(cr[j][0],cr[j][1]):cx.moveTo(cr[j][0],cr[j][1]);cx.strokeStyle='#ff2a2a';cx.lineWidth=3;cx.globalAlpha=a2;cx.stroke()}
     add_(cx,0)}}
  }});
 return true}
const cc2=0;
Object.assign(window.BBSAI,{aura:sAura,counter,stance,active:stanceOn,CTR});
})();
