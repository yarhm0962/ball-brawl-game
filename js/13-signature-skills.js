/* ===== v13 SIGNATURE SKILLS =====
   Gives fighters who used to share the same plain special/ultimate (identical orb, beam, dash or blast, only recoloured)
   their OWN move: unique behaviour + unique hand-drawn effect "textures" (all drawn in code, nothing to download).
   How it works:
   - js/12 exposes window.BBAPI (engine helpers) and calls BBSIG.tick(dt) / BBSIG.draw(cx) every frame, and a kit step {k:'sig',sg:'<id>'} runs BBSIG.H[id].
   - Part 1 (this block): entity engine + painters (flame, crescent, lightning, ice, runes, hearts ...).
   - Part 2: the specials.  Part 3: the ultimates + the fighter table (SPECIALS / ULTS).
   - Damage is NOT invented per move: every move gets the same total damage budget the old move had (see budget()), split over its hits.
   Edit the tables at the bottom to retune any fighter. */
(()=>{
const A=window.BBAPI;if(!A)return;
const {cl,rn,sg,TAU,GY,VW}=A;
const R=(i,q)=>{const x=Math.sin(i*127.1+q*311.7)*43758.5453;return x-Math.floor(x)};
const H={};

/* ---------- entity engine: timed things that live next to the normal fx / projectile lists ---------- */
const E=[];let lastG=null;const ERR=window.BBSIGERR=window.BBSIGERR||[];const oops=(w,id,err)=>{if(ERR.length<40)ERR.push(w+':'+id+':'+(err&&err.message||err))};
const sync=()=>{if(lastG!==A.G){lastG=A.G;E.length=0}};
const add=e=>{sync();e.t=0;e.dur=e.dur||.5;E.push(e);return e};
function tick(dt){sync();if(!lastG)return;for(let i=E.length-1;i>=0;i--){const e=E[i];e.t+=dt;const u=e.t-(e.dl||0);if(u<0)continue;e.u=u;if(e.up&&!e.dead){try{e.up(dt,e)}catch(err){oops('up',e.nm,err);e.dead=1}}if(u>=e.dur||e.dead){if(e.end)e.end(e);E.splice(i,1)}}}
function draw(cx){sync();for(const e of E){const u=e.t-(e.dl||0);if(u<0||!e.dr)continue;cx.save();cx.lineCap='round';cx.lineJoin='round';cx.globalAlpha=1;try{e.dr(cx,e,u,Math.min(1,u/e.dur))}catch(err){oops('dr',e.nm,err);e.dead=1}cx.restore()}}
const fade=(k,a=.15,b=.3)=>Math.max(0,Math.min(1,k/a,(1-k)/b));

/* ---------- small helpers ---------- */
const G_=()=>A.G;
const ok=f=>A.OK(f);
const after=(f,dl,fn)=>{A.G.q.push({t:dl,fn:()=>{if(ok(f))fn()},o:f})};
const timer=(dl,fn)=>{A.G.q.push({t:dl,fn:()=>{if(!A.G.over)fn()}})};
const lock=(f,t)=>{f.lk=Math.max(f.lk,t)};
const shake=v=>{A.G.sh=Math.max(A.G.sh,v)};
const hand=f=>({x:f.x+f.f*f.r,y:f.y-f.r});
const tgt=f=>A.near(f);
const hitAt=(f,s,x,y,rx,ry,d,kb,st,o)=>{let tot=0;for(const e of A.foes(f)){const ey=e.y-e.r;if(Math.abs(e.x-x)<rx+e.r*.6&&Math.abs(ey-y)<ry+e.r)tot+=A.hit(f,e,d,kb,st,(o&&o.hs)||s,Object.assign({pb:1},o))||0}return tot};
const ahead=(f,L)=>cl(f.x+f.f*L,30,VW-30);
const foeX=(f,off=0)=>{const e=tgt(f);return cl(e?e.x:f.x+f.f*220,30,VW-30)+off};
const H6=c=>typeof c==='string'&&/^#[0-9a-f]{3}$/i.test(c)?'#'+c[1]+c[1]+c[2]+c[2]+c[3]+c[3]:c;/* v21.15: '#fff'+'00' is not a colour and made effects throw */
const gl=(cx,x,y,r,c,a=1)=>{const g=cx.createRadialGradient(x,y,0,x,y,Math.max(1,r));g.addColorStop(0,H6(c));g.addColorStop(1,H6(c)+'00');cx.globalAlpha=a;cx.fillStyle=g;cx.beginPath();cx.arc(x,y,Math.max(1,r),0,TAU);cx.fill();cx.globalAlpha=1};
const add_=(cx,on)=>{cx.globalCompositeOperation=on?'lighter':'source-over'};

/* ---------- homing / pierce / sine / boomerang "mover": a projectile-like entity with its own path, hit rules and draw ---------- */
function mover(f,s,o){
 const e=Object.assign({dur:2,tk:.05,r:16,d:10,kb:300,st:.3,x:0,y:0,vx:0,vy:0,ay:0,hs:new Set(),ac:0,own:f,pb:0},o);
 e.up=(dt,e)=>{
  if(e.fn)e.fn(e,dt);e.x+=e.vx*dt;e.y+=e.vy*dt;e.vy+=e.ay*dt;
  if(e.x<-80||e.x>VW+80)e.dead=1;
  if(e.gnd&&e.y>GY-4){e.y=GY-4;if(e.gndEnd)e.dead=1}
  e.ac+=dt;if(e.ac<e.tk)return;e.ac=0;
  for(const v of A.foes(f)){const vy=v.y-v.r;if(Math.abs(e.x-v.x)<e.r+v.r*.7&&Math.abs(e.y-vy)<e.r*(e.flat||1)+v.r){if(!e.multi&&e.hs.has(v))continue;e.hs.add(v);
    const hd=A.hit(f,v,e.d,e.kb,e.st,e.hsx||s,{pb:e.pb,big:e.big});if(hd){if(e.onHit)e.onHit(e,v,hd);if(e.stop){e.dead=1;break}}}}
 };
 return add(e)}

/* ---------- painters (all expect source-over unless they switch to additive themselves) ---------- */
const bolt=(cx,x0,y0,x1,y1,t,c,w,seed=0,j=16)=>{const n=8,q=Math.floor(t*26);cx.beginPath();cx.moveTo(x0,y0);for(let i=1;i<n;i++){const u=i/n;cx.lineTo(x0+(x1-x0)*u+(R(i+seed,q)-.5)*j*2,y0+(y1-y0)*u+(R(i+seed,q+9)-.5)*j*2)}cx.lineTo(x1,y1);cx.strokeStyle=c;cx.lineWidth=w;cx.stroke();cx.strokeStyle='#fff';cx.lineWidth=Math.max(1,w*.35);cx.stroke()};
const drop=(cx,x,y,len,wid,ang,col,col2)=>{cx.save();cx.translate(x,y);cx.rotate(ang);cx.fillStyle=col;cx.beginPath();cx.moveTo(0,-wid);cx.quadraticCurveTo(len*.55,-wid*1.1,len,0);cx.quadraticCurveTo(len*.55,wid*1.1,0,wid);cx.closePath();cx.fill();if(col2){cx.fillStyle=col2;cx.beginPath();cx.moveTo(0,-wid*.5);cx.quadraticCurveTo(len*.45,-wid*.5,len*.7,0);cx.quadraticCurveTo(len*.45,wid*.5,0,wid*.5);cx.closePath();cx.fill()}cx.restore()};
const flameBall=(cx,x,y,r,t,c1,c2,seed=0)=>{gl(cx,x,y,r*2.4,c1,.55);for(let i=0;i<7;i++){const a=t*7+i*TAU/7+seed,l=r*(1.1+.5*Math.sin(t*20+i*2)),o=r*.35;drop(cx,x+Math.cos(a)*o,y+Math.sin(a)*o,l,r*.42,a+Math.sin(t*9+i)*.3,i%2?c2:c1)}cx.fillStyle='#fff';cx.globalAlpha=.9;cx.beginPath();cx.arc(x,y,r*.5,0,TAU);cx.fill();cx.globalAlpha=1};
const crescent=(cx,x,y,Rr,th,ang,col,edge)=>{cx.save();cx.translate(x,y);cx.rotate(ang);cx.beginPath();cx.arc(0,0,Rr,-1.15,1.15);cx.arc(-Rr*th,0,Rr*(1+th*.25),1.1,-1.1,true);cx.closePath();cx.fillStyle=col;cx.fill();if(edge){cx.strokeStyle=edge;cx.lineWidth=3;cx.stroke()}cx.restore()};
const snow=(cx,x,y,r,col,rot=0,w=2)=>{const arms=6;cx.strokeStyle=col;cx.lineWidth=w;cx.beginPath();for(let i=0;i<arms;i++){const a=rot+i*TAU/arms,cs=Math.cos(a),sn=Math.sin(a);cx.moveTo(x,y);cx.lineTo(x+cs*r,y+sn*r);for(const q of[.45,.75]){const bx=x+cs*r*q,by=y+sn*r*q;cx.moveTo(bx,by);cx.lineTo(bx+Math.cos(a+.7)*r*.28,by+Math.sin(a+.7)*r*.28);cx.moveTo(bx,by);cx.lineTo(bx+Math.cos(a-.7)*r*.28,by+Math.sin(a-.7)*r*.28)}}cx.stroke()};
const rune=(cx,x,y,r,t,col,n=6,w=2.5)=>{cx.strokeStyle=col;cx.lineWidth=w;cx.beginPath();cx.arc(x,y,r,0,TAU);cx.stroke();cx.beginPath();cx.arc(x,y,r*.82,0,TAU);cx.stroke();cx.beginPath();for(let i=0;i<=n;i++){const a=t*.9+i*TAU/n;const px=x+Math.cos(a)*r*.82,py=y+Math.sin(a)*r*.82;i?cx.lineTo(px,py):cx.moveTo(px,py)}cx.stroke();cx.beginPath();for(let i=0;i<14;i++){const a=-t*.6+i*TAU/14;cx.moveTo(x+Math.cos(a)*r*.88,y+Math.sin(a)*r*.88);cx.lineTo(x+Math.cos(a)*r*.98,y+Math.sin(a)*r*.98)}cx.stroke()};
const star=(cx,x,y,r0,r1,n,rot)=>{cx.beginPath();for(let i=0;i<n*2;i++){const a=rot+i*Math.PI/n,r=i%2?r0:r1;cx.lineTo(x+Math.cos(a)*r,y+Math.sin(a)*r)}cx.closePath()};
const heart=(cx,x,y,s)=>{cx.beginPath();cx.moveTo(x,y+s*.9);cx.bezierCurveTo(x-s*1.7,y-s*.1,x-s*.8,y-s*1.2,x,y-s*.45);cx.bezierCurveTo(x+s*.8,y-s*1.2,x+s*1.7,y-s*.1,x,y+s*.9);cx.closePath()};
const spiral=(cx,x,y,r,t,turns,col,w=3,dir=1)=>{cx.strokeStyle=col;cx.lineWidth=w;cx.beginPath();for(let i=0;i<=40;i++){const u=i/40,a=dir*(t*10+u*turns*TAU),rr=r*u;i?cx.lineTo(x+Math.cos(a)*rr,y+Math.sin(a)*rr):cx.moveTo(x,y)}cx.stroke()};
const fistP=(cx,x,y,s,d,col,edge='#15101a')=>{cx.save();cx.translate(x,y);cx.scale(d,1);cx.fillStyle=col;cx.strokeStyle=edge;cx.lineWidth=Math.max(2,s*.08);cx.beginPath();cx.roundRect?cx.roundRect(-s*.55,-s*.5,s*1.1,s,s*.28):cx.rect(-s*.55,-s*.5,s*1.1,s);cx.fill();cx.stroke();for(let i=-1;i<=1;i++){cx.beginPath();cx.moveTo(s*.1,i*s*.28);cx.lineTo(s*.5,i*s*.28);cx.stroke()}cx.beginPath();cx.moveTo(-s*.3,-s*.5);cx.lineTo(-s*.3,s*.5);cx.stroke();cx.restore()};
const slashLine=(cx,x,y,L,ang,w,col,k=1)=>{const cs=Math.cos(ang),sn=Math.sin(ang);cx.strokeStyle=col;cx.lineWidth=w*k+1;cx.beginPath();cx.moveTo(x-cs*L,y-sn*L);cx.lineTo(x+cs*L,y+sn*L);cx.stroke();cx.strokeStyle='#fff';cx.lineWidth=Math.max(1,w*.35*k);cx.stroke()};
const shard=(cx,x,y,len,wid,ang,col,edge)=>{cx.save();cx.translate(x,y);cx.rotate(ang);cx.fillStyle=col;cx.beginPath();cx.moveTo(len,0);cx.lineTo(0,-wid);cx.lineTo(-len*.25,0);cx.lineTo(0,wid);cx.closePath();cx.fill();if(edge){cx.strokeStyle=edge;cx.lineWidth=1.5;cx.stroke()}cx.restore()};
const leaf=(cx,x,y,s,ang,col)=>{cx.save();cx.translate(x,y);cx.rotate(ang);cx.fillStyle=col;cx.beginPath();cx.moveTo(-s,0);cx.quadraticCurveTo(0,-s*.7,s,0);cx.quadraticCurveTo(0,s*.7,-s,0);cx.fill();cx.strokeStyle='#ffffff99';cx.lineWidth=1;cx.beginPath();cx.moveTo(-s,0);cx.lineTo(s,0);cx.stroke();cx.restore()};
const ringP=(cx,x,y,r,w,col,a=1)=>{cx.globalAlpha=a;cx.strokeStyle=col;cx.lineWidth=w;cx.beginPath();cx.arc(x,y,Math.max(0,r),0,TAU);cx.stroke();cx.globalAlpha=1};
const ellRing=(cx,x,y,rx,ry,w,col,a=1)=>{cx.globalAlpha=a;cx.strokeStyle=col;cx.lineWidth=w;cx.beginPath();cx.ellipse(x,y,Math.max(0,rx),Math.max(0,ry),0,0,TAU);cx.stroke();cx.globalAlpha=1};
const text=(cx,t,x,y,sz,col,a=1,rot=0)=>{cx.save();cx.translate(x,y);cx.rotate(rot);cx.globalAlpha=a;cx.font='900 italic '+sz+'px Impact,"Arial Black",sans-serif';cx.textAlign='center';cx.lineWidth=Math.max(3,sz*.18);cx.strokeStyle='#000';cx.strokeText(t,0,0);cx.fillStyle=col;cx.fillText(t,0,0);cx.restore()};

/* tiny reusable visual: expanding shock ring + sparks at a point, drawn by the entity engine */
const burst=(x,y,c,r=120,l=.45,o={})=>add({x,y,dur:l,r,c,o,dr:(cx,e,u,k)=>{add_(cx,1);const q=1-k;ringP(cx,e.x,e.y,e.r*(1-q*q),8*q+1,e.c,q);ringP(cx,e.x,e.y,e.r*.6*(1-q*q),3*q+1,'#ffffff',q);gl(cx,e.x,e.y,e.r*.7*q,e.c,q*.8);if(e.o.star){cx.fillStyle='#fff';cx.globalAlpha=q;star(cx,e.x,e.y,e.r*.12,e.r*.55*(1-q*.5),8,e.o.rot||0);cx.fill()}}});
const ground=(x,c,r,l=.5)=>add({x,dur:l,r,c,dr:(cx,e,u,k)=>{const q=1-k;cx.globalAlpha=q*.6;cx.fillStyle=e.c;cx.beginPath();cx.ellipse(e.x,GY,e.r*(1-q*q),10*q+2,0,0,TAU);cx.fill()}});

/* total damage the old move was worth, so the new one hits for the same on average */
function budget(a){if(!a)return 30;const sq=a.seq;if(a.k==='seq'){let t=0;for(const p of sq)t+=budget(p);return t}
 const d=a.d||0,n=a.n||1;switch(a.k){
 case'proj':case'rain':return d*n;case'beam':return d*Math.max(4,Math.round((a.dur||.5)/.05)*.5);case'tele':return d*(a.hits||1);
 case'stretch':return d*n;case'flurry':return d*(a.n-1)+d*(a.ld||1);case'rush':return d*(a.n-1)+d*(a.ld||2);
 case'pillar':return d*Math.min(a.n||6,6)*(a.dir==='both'?1.6:1);case'bolt':return d*(a.n||3);case'stop':return d*(a.hits||0)+d*(a.fd||0);
 case'well':return d*(a.dur||1)/(a.tick||.15)*.5;case'bomb':case'blast':case'dash':case'bind':return d;default:return d}}

const every=(e,dt,iv,fn)=>{e.ac=(e.ac||0)+dt;while(e.ac>=iv){e.ac-=iv;fn()}};

/* ======================= PART 2A: PROJECTILE-STYLE SPECIALS ======================= */
const tigerHead=(cx,x,y,s,d,t,c1,c2)=>{cx.save();cx.translate(x,y);cx.scale(d,1);gl(cx,0,0,s*1.5,c1,.6);cx.fillStyle=c1;cx.beginPath();cx.moveTo(-s*.9,-s*.2);cx.lineTo(-s*.55,-s*1.05);cx.lineTo(-s*.15,-s*.6);cx.lineTo(s*.35,-s*.9);cx.lineTo(s*.55,-s*.35);cx.quadraticCurveTo(s*1.2,0,s*.8,s*.55);cx.lineTo(s*.3,s*.35);cx.lineTo(0,s*.8);cx.lineTo(-s*.5,s*.5);cx.closePath();cx.fill();cx.fillStyle=c2;cx.beginPath();cx.moveTo(-s*.3,-s*.1);cx.quadraticCurveTo(s*.2,-s*.4,s*.7,-s*.05);cx.quadraticCurveTo(s*.3,s*.35,-s*.3,s*.3);cx.fill();cx.fillStyle='#fff';cx.beginPath();cx.moveTo(s*.35,-s*.1);cx.lineTo(s*.75,0);cx.lineTo(s*.4,s*.1);cx.fill();cx.fillStyle='#2a0a00';cx.beginPath();cx.moveTo(s*.62,s*.3);cx.lineTo(s*.7,s*.6);cx.lineTo(s*.52,s*.38);cx.fill();for(let i=0;i<5;i++){const a=t*8+i;cx.strokeStyle=c2;cx.lineWidth=3;cx.beginPath();cx.moveTo(-s*.8,(i-2)*s*.25);cx.quadraticCurveTo(-s*1.4,(i-2)*s*.3+Math.sin(a)*s*.2,-s*2.2,(i-2)*s*.35+Math.sin(a*1.3)*s*.3);cx.stroke()}cx.restore()};

H.flameBreath=(f,s,m)=>{const D=s.T*m,n=8,d=f.f,hs={fx:{bn:3,bc:'#ff7a30'},_vt:'fire'};lock(f,.95);
 add({dur:.95,dr:(cx,e,u,k)=>{const a=fade(k,.12,.2),x=f.x+d*f.r*.8,y=f.y-f.r,L=Math.min(300,u*1500);add_(cx,1);for(let i=18;i>=0;i--){const q=i/18,px=x+d*L*q,py=y+Math.sin(u*16+i*.9)*10*q+q*q*14,r=7+q*30;cx.globalAlpha=a*(1-q*.55);drop(cx,px,py,r*2.3,r*.8,d>0?0:Math.PI,q<.3?'#ffffff':q<.55?'#ffd84a':q<.8?'#ff7a1f':'#c8260a')}cx.globalAlpha=a;for(let i=0;i<14;i++){const q=R(i,Math.floor(u*20))*L/300,px=x+d*q*300,py=y-30+R(i,3)*60-q*40;cx.fillStyle='#ffd84a';cx.fillRect(px,py,3,3)}},
  up:(dt,e)=>{if(f.st>0||f.hp<=0){e.dead=1;return}every(e,dt,.11,()=>{hitAt(f,s,f.x+d*150,f.y-f.r,160,70,D/n,150,.1,{hs});A.pt(f.x+d*200,f.y-f.r,'#ff7a30',2,160,.3)})}})};

H.dragonslayer=(f,s,m)=>{const D=s.T*m,d=f.f,hs={_vt:'dark'};lock(f,.85);f.ic=Math.max(f.ic,.35);A.ring(f.x,f.y-f.r,70,s.c,.25);
 after(f,.15,()=>{const e=tgt(f);if(!e)return;const x0=f.x,x1=cl(e.x+d*(e.r+55),30,VW-30);f.x=x1;f.f=-d;
  add({x0,x1,y:f.y-f.r,dur:.6,dr:(cx,e,u,k)=>{const a=fade(k,.05,.5),mx=(e.x0+e.x1)/2,w=Math.abs(e.x1-e.x0);add_(cx,1);cx.globalAlpha=a;for(let i=0;i<4;i++)slashLine(cx,mx,e.y+(i-1.5)*10,w/2+30,0,8-i,'#7a3aff',a);cx.globalCompositeOperation='source-over';crescent(cx,mx,e.y,w*.5+30,.35,0,'#10061a','#b080ff');cx.fillStyle='#b080ff';for(let i=0;i<9;i++){const px=Math.min(e.x0,e.x1)+w*(i+.5)/9;cx.beginPath();cx.moveTo(px,e.y-9);cx.lineTo(px+7,e.y);cx.lineTo(px,e.y+9);cx.lineTo(px-7,e.y);cx.fill()}}});
  A.hit(f,e,D*.55,320,.4,hs,{pb:1});A.pt(e.x,e.y-e.r,'#b080ff',14,300,.5);shake(8);
  after(f,.22,()=>{const e2=tgt(f);if(!e2)return;f.f=sg(e2.x-f.x)||f.f;A.hit(f,e2,D*.45,650,.7,hs,{pb:1,big:1});const ex=e2.x,ey=e2.y-e2.r;add({dur:.45,dr:(cx,e,u,k)=>{const q=1-k;add_(cx,1);slashLine(cx,ex,ey,110,-.7,14,'#b080ff',q);slashLine(cx,ex,ey,110,.7,14,'#ff4a6a',q);gl(cx,ex,ey,90*q,'#7a3aff',q)}});shake(12)})})};

H.getsuga=(f,s,m)=>{const D=s.T*m,d=f.f,h=hand(f);lock(f,.5);add({dur:.28,dr:(cx,e,u,k)=>{add_(cx,1);ringP(cx,f.x+d*f.r*1.2,f.y-f.r,30*(1-k)+8,3,'#ff2a3a',1-k)}});
 after(f,.28,()=>{const hx=hand(f);mover(f,s,{x:hx.x,y:hx.y,vx:d*800,dur:1.25,r:30,flat:1.5,d:D,kb:560,st:.5,pb:0,hsx:{_vt:'blade'},dr:(cx,e,u,k)=>{add_(cx,0);const a=d>0?0:Math.PI;for(let i=5;i>=1;i--){cx.globalAlpha=.16*(6-i)/5;crescent(cx,e.x-d*i*26,e.y,56-i*6,.35,a,'#ff2a3a')}cx.globalAlpha=1;crescent(cx,e.x,e.y,62,.4,a,'#12040a','#ff2a3a');crescent(cx,e.x+d*3,e.y,50,.3,a,'#00000000','#ffffff');add_(cx,1);gl(cx,e.x,e.y,90,'#ff2a3a',.4);for(let i=0;i<6;i++){cx.fillStyle='#ff6a6a';cx.globalAlpha=.7;cx.fillRect(e.x-d*(20+R(i,Math.floor(u*18))*70),e.y+(R(i,5)-.5)*80,3,3)}}})})};

H.twister=(f,s,m)=>{const D=s.T*m,d=f.f,hx=hand(f),hs={_vt:'wind'};lock(f,.55);
 after(f,.25,()=>mover(f,s,{x:hx.x+d*40,y:GY-70,vx:d*250,dur:1.8,r:46,flat:2.4,tk:.08,multi:1,d:D/9,kb:90,st:.12,hsx:hs,
  fn:(e,dt)=>{for(const v of A.foes(f)){const dx=e.x-v.x;if(Math.abs(dx)<230){v.vx=sg(dx)*Math.min(320,Math.abs(dx)*5);if(v.y>=GY-4&&Math.abs(dx)<90)v.vy=Math.min(v.vy,-160)}}},
  dr:(cx,e,u,k)=>{add_(cx,1);const a=fade(k,.08,.2);for(let i=0;i<14;i++){const q=i/13,y=GY-q*190,w=18+q*72,ph=u*14+i*.7;cx.globalAlpha=a*(.75-q*.3);ellRing(cx,e.x+Math.sin(u*5+q*3)*10,y,w,w*.16,4,i%3?'#d8fff0':'#7affc8');cx.fillStyle='#fff';cx.beginPath();cx.arc(e.x+Math.cos(ph)*w,y+Math.sin(ph)*w*.16,2.5,0,TAU);cx.fill()}cx.globalAlpha=a*.5;for(let i=0;i<5;i++){cx.fillStyle='#6a5a3a';const q=(u*1.3+i*.2)%1;cx.fillRect(e.x+Math.cos(u*9+i)*(24+q*60),GY-q*150,5,5)}}}))};

H.sunDance=(f,s,m)=>{const D=s.T*m,hs={fx:{bn:2,bc:'#ff7a30'},_vt:'fire'};lock(f,.9);
 for(let i=0;i<3;i++)after(f,.08+i*.24,()=>{const R0=i===2?170:130;add({x:f.x,y:f.y-f.r,dur:.42,i,dr:(cx,e,u,k)=>{const q=1-k,r=R0*(.35+.65*k),x=f.x,y=f.y-f.r;add_(cx,1);cx.globalAlpha=q;for(let j=0;j<18;j++){const a=j*TAU/18+u*(e.i%2?-9:9);drop(cx,x+Math.cos(a)*r,y+Math.sin(a)*r,r*.35,9*q+3,a+1.4,j%2?'#ffd84a':'#ff5a1f')}ringP(cx,x,y,r,5*q+1,'#fff',q);gl(cx,x,y,r*.5,'#ffd84a',q*.5)}});
  hitAt(f,s,f.x,f.y-f.r,R0,R0,D/3,i===2?800:200,i===2?.7:.25,{hs});A.pt(f.x,f.y-f.r,'#ff7a30',12,300,.4);shake(i===2?12:6)})};

H.fireball=(f,s,m)=>{const D=s.T*m,d=f.f,hx=hand(f),hs={fx:{bn:3,bc:'#ff7a30'},_vt:'fire'};lock(f,.7);
 add({dur:.4,dr:(cx,e,u,k)=>{add_(cx,1);flameBall(cx,f.x+d*f.r*1.4,f.y-f.r*.9,10+k*30,u,'#ff6a1f','#ffd84a')}});
 after(f,.4,()=>mover(f,s,{x:hx.x+d*30,y:hx.y,vx:d*430,dur:1.7,r:50,d:D*.5,kb:700,st:.6,stop:1,hsx:hs,
  dr:(cx,e,u)=>{add_(cx,1);flameBall(cx,e.x,e.y,50,u,'#ff6a1f','#ffd84a');for(let i=0;i<6;i++)flameBall(cx,e.x-d*(i+1)*30,e.y+Math.sin(u*10+i)*8,34-i*5,u+i,'#c8260a','#ff7a1f')},
  end:e=>{const x=e.x;burst(x,Math.min(e.y,GY-30),'#ff7a1f',170,.5,{star:1});shake(12);hitAt(f,s,x,GY-40,150,120,D*.3,500,.5,{hs});
   add({x,dur:2.2,dr:(cx,e2,u,k)=>{add_(cx,1);const a=fade(k,.05,.3);cx.globalAlpha=a;for(let i=0;i<10;i++)drop(cx,x+(i-4.5)*20,GY,40+30*Math.sin(u*9+i*1.7)+20,9,-Math.PI/2,i%2?'#ffd84a':'#ff5a1f')},up:(dt,e2)=>every(e2,dt,.28,()=>hitAt(f,s,x,GY-30,100,60,D*.025,60,.1,{hs}))})}}))};

H.flameTiger=(f,s,m)=>{const D=s.T*m,d=f.f,hs={fx:{bn:2,bc:'#ff7a30'},_vt:'fire'};lock(f,.75);f.ic=Math.max(f.ic,.5);let n=0;
 add({dur:.55,dr:(cx,e,u,k)=>{add_(cx,1);tigerHead(cx,f.x+d*f.r*2.2,f.y-f.r*.9,46,d,u,'#ff6a1f','#ffd84a')},
  up:(dt,e)=>{if(f.st>0||f.hp<=0){e.dead=1;return}f.x=cl(f.x+d*620*dt,30,VW-30);every(e,dt,.12,()=>{n++;hitAt(f,s,f.x+d*60,f.y-f.r,90,70,D/4.5,n>=4?650:200,n>=4?.6:.2,{hs});A.pt(f.x+d*80,f.y-f.r,'#ff7a30',6,200,.3)})}})};

H.invisibleAir=(f,s,m)=>{const D=s.T*m,d=f.f,hx=hand(f);lock(f,.5);A.ring(f.x+d*f.r,f.y-f.r,50,'#ffffff',.2);
 after(f,.2,()=>{const h2=hand(f);mover(f,s,{x:h2.x,y:h2.y,vx:d*1250,dur:.85,r:30,flat:1.7,d:D,kb:900,st:.7,hsx:{_vt:'wind'},
  dr:(cx,e,u)=>{add_(cx,1);cx.globalAlpha=.35;for(let i=0;i<7;i++){const y=e.y+(i-3)*13,q=(u*3+i*.3)%1;cx.strokeStyle='#e8fff8';cx.lineWidth=2;cx.beginPath();cx.moveTo(e.x-d*(40+q*120),y);cx.lineTo(e.x-d*10,y+Math.sin(u*30+i)*3);cx.stroke()}ellRing(cx,e.x,e.y,14,44,3,'#ffffff',.5);ellRing(cx,e.x-d*30,e.y,11,34,2,'#c8fff0',.3)}})})};

H.hiken=(f,s,m)=>{const D=s.T*m,d=f.f,hx=hand(f),hs={fx:{bn:3,bc:'#ff7a30'},_vt:'fist'};lock(f,.65);
 add({dur:.3,dr:(cx,e,u,k)=>{add_(cx,1);fistP(cx,f.x+d*(f.r+10+k*14),f.y-f.r*.8,28+k*20,d,'#ff7a1f','#ffd84a')}});
 after(f,.3,()=>mover(f,s,{x:hx.x+d*20,y:hx.y,vx:d*560,dur:1.4,r:50,d:D,kb:800,st:.7,stop:1,hsx:hs,
  dr:(cx,e,u)=>{add_(cx,1);for(let i=0;i<7;i++)flameBall(cx,e.x-d*(i+1)*20,e.y+Math.sin(u*14+i)*9,38-i*4,u+i,'#c8260a','#ff7a1f');gl(cx,e.x,e.y,110,'#ff6a1f',.5);fistP(cx,e.x,e.y,100,d,'#ff6a1f','#ffd84a');for(let i=0;i<4;i++)drop(cx,e.x+d*10+(i-1.5)*14,e.y-50,34+Math.sin(u*20+i)*10,8,-Math.PI/2-.2*d,'#ffd84a')},
  end:e=>{burst(e.x,e.y,'#ff7a1f',150,.45,{star:1});shake(9)}}))};

H.fireWall=(f,s,m)=>{const D=s.T*m,d=f.f,hs={fx:{bn:3,bc:'#ff7a30'},_vt:'fire'};lock(f,.7);add({dur:.35,dr:(cx,e,u,k)=>{add_(cx,1);gl(cx,f.x+d*f.r,f.y-f.r,30+k*40,'#ff7a1f',.6)}});
 after(f,.3,()=>mover(f,s,{x:f.x+d*70,y:GY-95,vx:d*300,dur:1.9,r:60,flat:2.4,tk:.1,multi:1,d:D/7,kb:120,st:.14,hsx:hs,
  dr:(cx,e,u,k)=>{add_(cx,1);const a=fade(k,.08,.2);for(let i=0;i<22;i++){const q=i/21,px=e.x+(q-.5)*110,h=140+60*Math.sin(u*10+i*1.3);cx.globalAlpha=a*.9;drop(cx,px,GY,h,15,-Math.PI/2+Math.sin(u*8+i)*.12-d*.06,i%3?'#ff5a1f':'#ffd84a');}gl(cx,e.x,GY-70,150,'#ff6a1f',a*.4)}}))};

H.blackDivider=(f,s,m)=>{const D=s.T*m,d=f.f;lock(f,.7);const x=foeX(f);
 add({x,dur:.75,dr:(cx,e,u,k)=>{const x=e.x,y=GY-70,tw=Math.min(1,u/.25);if(u<.3){add_(cx,1);ringP(cx,x,y,70*(1-u/.3),3,'#ffffff',.5);return}const q=u-.3,a=Math.max(0,1-q/.45);cx.globalAlpha=a;for(const sgn of[-1,1]){const t2=sgn>0?Math.min(1,q/.12):Math.min(1,Math.max(0,(q-.1)/.12)),L=170*t2;cx.strokeStyle='#080808';cx.lineWidth=18;cx.beginPath();cx.moveTo(x-L,y-sgn*L*.9);cx.lineTo(x+L,y+sgn*L*.9);cx.stroke();cx.strokeStyle='#ffffff';cx.lineWidth=4;cx.stroke();cx.strokeStyle='#ffd84a88';cx.lineWidth=2;for(let i=0;i<8;i++){const p=-1+i*.28;cx.beginPath();cx.moveTo(x+p*L,y+sgn*p*L*.9);cx.lineTo(x+p*L+(R(i,sgn)-.5)*20,y+sgn*p*L*.9-14);cx.stroke()}}}});
 after(f,.3,()=>{const hs={_vt:'blade'};hitAt(f,s,x,GY-70,130,130,D*.5,200,.3,{hs});A.pt(x,GY-70,'#fff',10,300,.4);shake(7);timer(.12,()=>{hitAt(f,s,x,GY-70,130,130,D*.5,700,.6,{hs,big:1});shake(11);A.pt(x,GY-70,'#ffd84a',14,320,.5)})})};

H.iceDragon=(f,s,m)=>{const D=s.T*m,d=f.f,hx=hand(f),hs={fx:{frz:.9},_vt:'ice'};lock(f,.6);const hist=[];
 after(f,.2,()=>mover(f,s,{x:hx.x,y:hx.y,vx:d*500,dur:1.7,r:34,flat:1.3,d:D,kb:380,st:.5,stop:1,hsx:hs,fn:(e,dt)=>{e.y=hx.y+Math.sin(e.u*7)*55;hist.unshift([e.x,e.y]);if(hist.length>60)hist.pop()},
  dr:(cx,e,u)=>{add_(cx,0);const n=16;for(let i=n;i>=0;i--){const h=hist[Math.min(hist.length-1,i*3)]||[e.x,e.y],r=(i?26-i*1.3:30);cx.fillStyle=i%2?'#bfefff':'#e8fbff';cx.strokeStyle='#4ab8ff';cx.lineWidth=2;cx.beginPath();cx.arc(h[0],h[1],Math.max(4,r),0,TAU);cx.fill();cx.stroke();if(i%3===0)snow(cx,h[0],h[1],Math.max(4,r)*.7,'#ffffff',u*2+i,1.2)}const a=d>0?0:Math.PI;drop(cx,e.x-d*6,e.y-26,26,5,a-2.2*d,'#ffffff');drop(cx,e.x-d*6,e.y+26,26,5,a+2.2*d,'#ffffff');cx.fillStyle='#10306a';cx.beginPath();cx.arc(e.x+d*10,e.y-8,5,0,TAU);cx.fill();add_(cx,1);gl(cx,e.x,e.y,80,'#7ad0ff',.4)},
  end:e=>{burst(e.x,e.y,'#bfefff',110,.45,{star:1})}}))};

H.waterSurface=(f,s,m)=>{const D=s.T*m,d=f.f,hs={fx:{sl:1.5},_vt:'water'};lock(f,.5);
 after(f,.18,()=>mover(f,s,{x:f.x+d*f.r,y:GY-22,vx:d*980,dur:.9,r:80,flat:.7,d:D,kb:520,st:.5,hsx:hs,
  dr:(cx,e,u,k)=>{add_(cx,1);const a=fade(k,.05,.3);cx.globalAlpha=a;const ang=d>0?0:Math.PI;crescent(cx,e.x,e.y-8,80,.25,ang+0,'#4ab8ff','#ffffff');cx.globalAlpha=a*.7;for(let i=0;i<4;i++)ellRing(cx,e.x-d*i*34,GY-4,24+i*10,5,3,'#bfefff',.7-i*.15);for(let i=0;i<9;i++){const q=(u*4+i*.13)%1;cx.fillStyle='#ffffff';cx.beginPath();cx.arc(e.x-d*q*140,GY-14-Math.sin(q*3.1)*45*R(i,2),2.5,0,TAU);cx.fill()}}}))};

H.scythe=(f,s,m)=>{const D=s.T*m,d=f.f,hx=hand(f),hs={_vt:'psy'};lock(f,.5);let turned=0;
 after(f,.22,()=>mover(f,s,{x:hx.x,y:hx.y,vx:d*720,dur:1.5,r:42,flat:1.2,d:D/2,kb:400,st:.4,multi:0,hsx:hs,
  fn:(e,dt)=>{if(!turned&&e.u>.62){turned=1;e.hs.clear();e.vx=-d*820}if(turned){e.vy=(f.y-f.r-e.y)*4;if(Math.abs(e.x-f.x)<30&&e.u>.9)e.dead=1}},
  dr:(cx,e,u)=>{add_(cx,1);cx.save();cx.translate(e.x,e.y);cx.rotate(u*22);gl(cx,0,0,80,'#ff7ac8',.5);cx.strokeStyle='#ffd0ee';cx.lineWidth=5;cx.beginPath();cx.moveTo(0,-8);cx.lineTo(0,50);cx.stroke();crescent(cx,0,0,60,.45,-1.57,'#ff4aa8','#ffffff');cx.restore()}}))};

H.devour=(f,s,m)=>{const D=s.T*m,d=f.f,hx=hand(f),hs={ls:.6,_vt:'void'};lock(f,.6);
 const blob=(cx,x,y,r,t,c)=>{cx.fillStyle=c;cx.beginPath();for(let i=0;i<=24;i++){const a=i*TAU/24,rr=r*(1+.16*Math.sin(a*3+t*9)+.08*Math.sin(a*5-t*13));i?cx.lineTo(x+Math.cos(a)*rr,y+Math.sin(a)*rr):cx.moveTo(x+Math.cos(a)*rr,y+Math.sin(a)*rr)}cx.closePath();cx.fill()};
 after(f,.22,()=>mover(f,s,{x:hx.x,y:hx.y+10,vx:d*560,dur:1.1,r:38,d:D*.2,kb:0,st:.2,stop:1,hsx:hs,
  dr:(cx,e,u)=>{blob(cx,e.x,e.y,36,u,'#6ad0ff99');blob(cx,e.x,e.y,26,u+1,'#bff0ffcc');cx.fillStyle='#1a4a8a';cx.beginPath();cx.arc(e.x+d*10,e.y-4,4,0,TAU);cx.arc(e.x+d*22,e.y-4,4,0,TAU);cx.fill()},
  onHit:(e,v)=>{v.frz=Math.max(v.frz||0,v.boss?.3:.85);add({dur:.9,dr:(cx,e2,u2,k)=>{const q=1-k;cx.globalAlpha=.8;blob(cx,v.x,v.y-v.r,v.r*(1.5-.3*Math.sin(u2*14)),u2,'#4ab8ffbb');add_(cx,1);for(let i=0;i<8;i++){const a=u2*6+i*.8,rr=v.r*(2.2-k*1.4);cx.fillStyle='#bff0ff';cx.fillRect(v.x+Math.cos(a)*rr,v.y-v.r+Math.sin(a)*rr,4,4)}},up:(dt,e2)=>every(e2,dt,.18,()=>{A.hit(f,v,D*.16,0,0,hs,{pb:1});A.pt(v.x,v.y-v.r,'#6ad0ff',4,120,.3)})});timer(.88,()=>{A.hit(f,v,D*.0+.01,300,.4,hs,{pb:1})})}}))};

H.powerImpact=(f,s,m)=>{const D=s.T*m,d=f.f;lock(f,.65);add({dur:.28,dr:(cx,e,u,k)=>{add_(cx,1);fistP(cx,f.x+d*(f.r+12),f.y-f.r*.8,34,d,'#ffffff','#ff2a2a');ringP(cx,f.x+d*f.r*1.5,f.y-f.r*.8,50*(1-k)+10,3,'#ff4a4a',1-k)}});
 after(f,.28,()=>{shake(14);A.G.fl=Math.max(A.G.fl||0,.3);mover(f,s,{x:f.x+d*f.r,y:f.y-f.r,vx:d*1500,dur:.7,r:44,flat:3.2,d:D,kb:1000,st:.8,hsx:{_vt:'fist'},
  dr:(cx,e,u,k)=>{add_(cx,1);const a=fade(k,.05,.5);for(let i=0;i<6;i++){const o=i*34;cx.globalAlpha=a*(1-i*.14);cx.strokeStyle=i%2?'#ffffff':'#ff4a4a';cx.lineWidth=7-i;cx.beginPath();cx.ellipse(e.x-d*o,e.y,26,120-i*4,0,-1.4,1.4);cx.stroke()}ground(e.x,'#ffffff',60,.2)}})})};

H.dimRift=(f,s,m)=>{const D=s.T*m,d=f.f;lock(f,.75);const x=foeX(f,d*-10);let n=0;
 add({x,dur:1.35,dl:.25,dr:(cx,e,u,k)=>{const o=Math.min(1,u/.2),cl2=u>1.05?Math.max(0,1-(u-1.05)/.3):1,h=130*o*cl2,w=34*o*cl2,y=GY-110;if(h<2)return;cx.save();cx.beginPath();cx.moveTo(x,y-h);cx.quadraticCurveTo(x+w,y,x,y+h);cx.quadraticCurveTo(x-w,y,x,y-h);cx.clip();cx.fillStyle='#07020f';cx.fillRect(x-w,y-h,w*2,h*2);for(let i=0;i<30;i++){cx.fillStyle=i%3?'#ffffff':'#b080ff';cx.globalAlpha=.4+.5*Math.sin(u*6+i);cx.fillRect(x+(R(i,1)-.5)*w*1.6,y+(R(i,2)-.5)*h*1.8,2,2)}cx.restore();add_(cx,1);cx.strokeStyle='#b080ff';cx.lineWidth=4;cx.beginPath();cx.moveTo(x,y-h);cx.quadraticCurveTo(x+w,y,x,y+h);cx.quadraticCurveTo(x-w,y,x,y-h);cx.stroke();gl(cx,x,y,h*1.1,'#7a3aff',.35*cl2)},
  up:(dt,e)=>{every(e,dt,.14,()=>{if(n++>=8)return;for(const v of A.foes(f)){const dx=x-v.x;if(Math.abs(dx)<260){v.vx=sg(dx)*Math.min(520,Math.abs(dx)*5);A.hit(f,v,D*.07,0,.14,{_vt:'void'},{pb:1,dot:0})}}A.pt(x,GY-110,'#b080ff',3,140,.4)})},
  end:()=>{hitAt(f,s,x,GY-90,150,150,D*.44,900,.8,{hs:{_vt:'void'},big:1});burst(x,GY-100,'#b080ff',210,.55,{star:1});shake(15)}})};

/* ======================= PART 2B: SHOT / TELEPORT SPECIALS ======================= */
H.hadoken=(f,s,m)=>{const D=s.T*m,d=f.f,hx=hand(f),hs={_vt:'fire'};lock(f,.65);add({dur:.3,dr:(cx,e,u,k)=>{add_(cx,1);gl(cx,f.x+d*f.r*1.6,f.y-f.r*.6,20+k*28,'#ff2a2a',.8);for(let i=0;i<3;i++)ringP(cx,f.x+d*f.r*1.6,f.y-f.r*.6,(1-k)*60+i*8,2,'#ff6a6a',.6)}});
 after(f,.3,()=>mover(f,s,{x:hx.x+d*20,y:f.y-f.r*.6,vx:d*640,dur:1.5,r:40,flat:1.1,tk:.07,multi:1,d:D/5,kb:120,st:.2,hsx:hs,
  fn:(e)=>{for(const v of A.foes(f))if(Math.abs(v.x-e.x)<e.r+v.r&&v.hp>0)v.vx=d*Math.max(Math.abs(v.vx),560)},
  dr:(cx,e,u)=>{add_(cx,1);gl(cx,e.x,e.y,120,'#c8001a',.55);for(let i=0;i<4;i++)spiral(cx,e.x,e.y,44,u+i*.4,2.4,i%2?'#ff3a3a':'#2a0010',4,i%2?1:-1);cx.fillStyle='#fff';cx.beginPath();cx.arc(e.x,e.y,13,0,TAU);cx.fill();for(let i=0;i<5;i++){cx.globalAlpha=.5-i*.08;cx.fillStyle='#ff2a2a';cx.beginPath();cx.arc(e.x-d*(i+1)*28,e.y,34-i*5,0,TAU);cx.fill()}},
  end:e=>burst(e.x,e.y,'#ff3a3a',120,.4)}))};

H.spiritGun=(f,s,m)=>{const D=s.T*m,d=f.f;lock(f,.8);
 add({dur:.5,dr:(cx,e,u,k)=>{add_(cx,1);const x=f.x+d*(f.r+22),y=f.y-f.r*.8;gl(cx,x,y,10+k*34,'#6ad0ff',.9);cx.strokeStyle='#ffffff';cx.lineWidth=3;cx.beginPath();cx.moveTo(f.x+d*f.r,y+4);cx.lineTo(x,y);cx.stroke();for(let i=0;i<8;i++){const a=u*9+i;cx.fillStyle='#bff0ff';cx.fillRect(x+Math.cos(a)*(40-k*32),y+Math.sin(a)*(40-k*32),3,3)}}});
 after(f,.5,()=>{const x0=f.x+d*(f.r+22),y0=f.y-f.r*.8;shake(8);let hits=0;for(const v of A.foes(f)){if((v.x-f.x)*d>0&&Math.abs((v.y-v.r)-y0)<45+v.r)hits++}
  add({dur:.5,dr:(cx,e,u,k)=>{const q=1-k;add_(cx,1);const L=d>0?VW-x0:x0;cx.globalAlpha=q;cx.strokeStyle='#4ab8ff';cx.lineWidth=14*q+2;cx.beginPath();cx.moveTo(x0,y0);cx.lineTo(x0+d*L,y0);cx.stroke();cx.strokeStyle='#fff';cx.lineWidth=5*q+1;cx.stroke();gl(cx,x0,y0,60*q,'#bff0ff',q)}});
  for(const v of A.foes(f))if((v.x-f.x)*d>0&&Math.abs((v.y-v.r)-y0)<45+v.r){A.hit(f,v,D/Math.max(1,hits)*1,650,.7,{_vt:'ki'},{pb:1,big:1});burst(v.x,v.y-v.r,'#6ad0ff',100,.35,{star:1})}})};

H.eraserCannon=(f,s,m)=>{const D=s.T*m,d=f.f,hx=hand(f),hs={_vt:'ki'};lock(f,.85);
 add({dur:.5,dr:(cx,e,u,k)=>{add_(cx,1);const x=f.x+d*(f.r+14),y=f.y-f.r*.8;gl(cx,x,y,14+k*34,'#6aff9a',.9);for(let i=0;i<3;i++)bolt(cx,x,y,x+Math.cos(u*9+i*2)*40,y+Math.sin(u*9+i*2)*40,u,'#6aff9a',2,i)}});
 after(f,.5,()=>mover(f,s,{x:hx.x+d*20,y:hx.y,vx:d*520,dur:1.1,r:38,d:D*.45,kb:500,st:.5,stop:1,hsx:hs,
  dr:(cx,e,u)=>{add_(cx,1);gl(cx,e.x,e.y,100,'#2aff7a',.6);cx.fillStyle='#d8ffe8';cx.beginPath();cx.arc(e.x,e.y,22+Math.sin(u*30)*3,0,TAU);cx.fill();for(let i=0;i<4;i++)bolt(cx,e.x,e.y,e.x+Math.cos(u*12+i*1.6)*58,e.y+Math.sin(u*12+i*1.6)*58,u,'#2aff7a',2.5,i+3)},
  end:e=>{const x=e.x,y=e.y;add({dur:.7,dr:(cx,e2,u,k)=>{const q=1-k;add_(cx,1);cx.globalAlpha=q;const w=60+u*120;const g=cx.createLinearGradient(0,0,0,GY);g.addColorStop(0,'#2aff7a00');g.addColorStop(.7,'#2aff7a');g.addColorStop(1,'#ffffff');cx.fillStyle=g;cx.fillRect(x-w/2,0,w,GY);gl(cx,x,GY-20,220*(1-q*.5),'#2aff7a',q);ringP(cx,x,GY-10,40+u*330,7*q+1,'#ffffff',q)}});shake(15);A.G.fl=Math.max(A.G.fl||0,.35);hitAt(f,s,x,GY-60,210,200,D*.55,800,.7,{hs,big:1})}}))};

H.hakai=(f,s,m)=>{const D=s.T*m;lock(f,.9);const x=foeX(f);let n=0;
 add({x,dur:1.0,dl:.25,dr:(cx,e,u,k)=>{const y=GY-80,r=(k<.85?70*Math.min(1,u/.2):70*(1-(k-.85)/.15))+Math.sin(u*30)*3;cx.fillStyle='#08000f';cx.strokeStyle='#d070ff';cx.lineWidth=4;cx.beginPath();cx.arc(x,y,r,0,TAU);cx.fill();cx.stroke();add_(cx,1);gl(cx,x,y,r*2,'#a030ff',.5);for(let i=0;i<14;i++){const a=u*(3+i%3)+i*.9,rr=r*(2.6-((u*1.4+i*.17)%1)*2.2);cx.fillStyle='#e0a0ff';cx.fillRect(x+Math.cos(a)*rr,y+Math.sin(a)*rr*.8,3,3)}for(let i=0;i<5;i++){const a=i*1.26+u;cx.strokeStyle='#ffffff';cx.lineWidth=1.5;cx.beginPath();cx.moveTo(x+Math.cos(a)*r*.2,y+Math.sin(a)*r*.2);cx.lineTo(x+Math.cos(a+.2)*r*1.1,y+Math.sin(a+.2)*r*1.1);cx.stroke()}},
  up:(dt,e)=>{if(e.u<.02&&!e.on){e.on=1;for(const v of A.foes(f))if(Math.abs(v.x-x)<110)v.frz=Math.max(v.frz||0,v.boss?.4:.85)}every(e,dt,.12,()=>{if(n++<6)hitAt(f,s,x,GY-80,110,110,D*.05,0,0,{hs:{_vt:'void'}})})},
  end:()=>{hitAt(f,s,x,GY-80,130,130,D*.7,850,.8,{hs:{_vt:'void'},big:1});burst(x,GY-80,'#d070ff',200,.5,{star:1});shake(14)}})};

H.casull=(f,s,m)=>{const D=s.T*m,d=f.f;lock(f,.9);
 for(let i=0;i<3;i++)after(f,.15+i*.2,()=>{const x0=f.x+d*(f.r+18),y0=f.y-f.r*.7+(i-1)*8;f.x=cl(f.x-d*10,30,VW-30);shake(5);
  add({dur:.14,dr:(cx,e,u,k)=>{add_(cx,1);cx.fillStyle='#fff';star(cx,x0,y0,5,26*(1-k)+6,6,i);cx.fill();gl(cx,x0,y0,34*(1-k),'#ff3a3a',1-k)}});
  mover(f,s,{x:x0,y:y0,vx:d*1700,dur:.7,r:12,flat:1.4,d:D/3,kb:420,st:.35,hsx:{_vt:'bullet'},dr:(cx,e,u)=>{add_(cx,1);cx.strokeStyle='#ff3a3a';cx.lineWidth=7;cx.beginPath();cx.moveTo(e.x-d*110,e.y);cx.lineTo(e.x,e.y);cx.stroke();cx.strokeStyle='#fff';cx.lineWidth=3;cx.stroke();cx.fillStyle='#fff';cx.beginPath();cx.arc(e.x,e.y,5,0,TAU);cx.fill()}})})};

/* ---- teleport family ---- */
const ghost=(x,y,r,c,l=.35)=>add({x,y,r,c,dur:l,dr:(cx,e,u,k)=>{cx.globalAlpha=(1-k)*.55;cx.strokeStyle=e.c;cx.lineWidth=3;cx.beginPath();cx.arc(e.x,e.y,e.r,0,TAU);cx.stroke();cx.fillStyle=e.c;cx.globalAlpha=(1-k)*.2;cx.fill()}});
const warpTo=(f,x,face)=>{ghost(f.x,f.y-f.r,f.r,f.c2,.4);f.x=cl(x,30,VW-30);if(face)f.f=face;A.pt(f.x,f.y-f.r,f.c2,8,240,.3)};

H.zigzag=(f,s,m)=>{const D=s.T*m,hs={fx:{},_vt:'elec'};lock(f,.7);f.ic=Math.max(f.ic,.5);
 for(let i=0;i<4;i++)after(f,.1+i*.11,()=>{const e=tgt(f);if(!e)return;const ox=f.x,oy=f.y-f.r,side=i%2?1:-1;warpTo(f,e.x+side*(70+i*8),-side);const nx=f.x,ny=f.y-f.r;
  add({dur:.3,dr:(cx,e2,u,k)=>{add_(cx,1);cx.globalAlpha=1-k;bolt(cx,ox,oy,nx,ny,u,'#ffe84a',7*(1-k)+1,i,14)}});
  A.hit(f,e,D/4,i===3?600:150,i===3?.6:.15,hs,{pb:1});A.G.q.length;A.pt(e.x,e.y-e.r,'#ffe84a',8,260,.3);shake(4+i)})};

H.kunai=(f,s,m)=>{const D=s.T*m,d=f.f,hx=hand(f);lock(f,.8);
 after(f,.15,()=>mover(f,s,{x:hx.x,y:hx.y,vx:d*1050,dur:.75,r:12,flat:1.5,d:D*.35,kb:100,st:.2,stop:1,hsx:{_vt:'blade'},
  dr:(cx,e,u)=>{cx.save();cx.translate(e.x,e.y);cx.scale(d,1);cx.rotate(u*30*d);cx.fillStyle='#e8e8f0';cx.strokeStyle='#15101a';cx.lineWidth=2;cx.beginPath();cx.moveTo(18,0);cx.lineTo(0,-6);cx.lineTo(-10,0);cx.lineTo(0,6);cx.closePath();cx.fill();cx.stroke();cx.strokeStyle='#ffe84a';cx.lineWidth=2;cx.beginPath();cx.arc(-14,0,5,0,TAU);cx.stroke();cx.restore();add_(cx,1);cx.globalAlpha=.5;cx.strokeStyle='#ffe84a';cx.lineWidth=2;cx.beginPath();cx.moveTo(e.x-d*70,e.y);cx.lineTo(e.x,e.y);cx.stroke()},
  end:e=>{const x=e.x,fx0=f.x;if(f.hp<=0||A.G.over)return;const t2=near2(f,x);ghost(f.x,f.y-f.r,f.r,'#ffe84a',.5);f.x=cl(x-d*(e.hs.size?-45:35),30,VW-30);f.f=sg(x-f.x)||f.f;add({dur:.4,dr:(cx,e2,u,k)=>{add_(cx,1);cx.globalAlpha=1-k;bolt(cx,fx0,GY-30,f.x,GY-30,u,'#ffe84a',9*(1-k)+1,2,10);slashLine(cx,x,GY-45,70,-.5,10,'#ffe84a',1-k);gl(cx,x,GY-45,90*(1-k),'#ffe84a',1-k)}});hitAt(f,s,x,GY-50,100,90,D*.65,500,.5,{hs:{_vt:'elec'}});shake(8)}}))};
function near2(f,x){return null}

H.shunpo=(f,s,m)=>{const D=s.T*m,hs={_vt:'blade'};lock(f,.7);f.ic=Math.max(f.ic,.4);
 const e=tgt(f);if(!e)return;const d=f.f;
 for(let i=0;i<3;i++)after(f,.04+i*.07,()=>{ghost(f.x+(e.x-f.x)*(i+1)/4,f.y-f.r,f.r,'#ffffff',.5)});
 after(f,.25,()=>{const t=tgt(f);if(!t)return;warpTo(f,t.x-t.f*60,t.f);add({x:t.x,y:t.y-t.r,dur:.4,dr:(cx,e2,u,k)=>{add_(cx,1);const q=1-k;crescent(cx,e2.x,e2.y,70*(1+k*.4),.3,t.f>0?Math.PI:0,'#ffffff','#bfefff');cx.globalAlpha=q;slashLine(cx,e2.x,e2.y,90,-.9,5,'#ffffff',q)}});A.hit(f,t,D,650,.7,hs,{pb:1,big:1});shake(10);A.pt(t.x,t.y-t.r,'#fff',12,300,.4)})};

H.iai=(f,s,m)=>{const D=s.T*m,d=f.f;lock(f,.85);f.ic=Math.max(f.ic,.35);
 add({dur:.28,dr:(cx,e,u,k)=>{cx.globalAlpha=.5*(1-k);cx.fillStyle='#000';cx.fillRect(0,0,VW,A.G.VH||400)}});
 after(f,.25,()=>{const e=tgt(f);const x0=f.x,x1=cl((e?e.x:f.x+d*230)+d*(e?e.r+70:0),30,VW-30);warpTo(f,x1,-d);
  add({x0,x1,dur:.9,dr:(cx,e2,u,k)=>{const y=GY-40,a=u<.3?1:Math.max(0,1-(u-.3)/.55);add_(cx,1);cx.globalAlpha=a;slashLine(cx,(x0+x1)/2,y,Math.abs(x1-x0)/2+60,0,6,'#bfe8ff',a);for(let i=0;i<10;i++)cx.fillRect(Math.min(x0,x1)+R(i,1)*Math.abs(x1-x0),y+(R(i,2)-.5)*30,10,1.5)}});
  timer(.32,()=>{if(A.G.over)return;add({x:e?e.x:x1,dur:.5,dr:(cx,e2,u,k)=>{const q=1-k;add_(cx,1);const x=e2.x,y=GY-60;slashLine(cx,x,y,100,-.6,12,'#ffffff',q);slashLine(cx,x,y,100,.6,12,'#bfe8ff',q);gl(cx,x,y,100*q,'#bfe8ff',q)}});A.G.fl=Math.max(A.G.fl||0,.2);shake(12);hitAt(f,s,e?e.x:x1,GY-60,150,150,D,700,.8,{hs:{_vt:'blade'},big:1})})})};

H.odm=(f,s,m)=>{const D=s.T*m,d=f.f,hs={_vt:'blade'};lock(f,.85);f.ic=Math.max(f.ic,.5);const e0=tgt(f);if(!e0)return;
 const wire=(x0,y0,x1,y1)=>add({dur:.35,dr:(cx,e,u,k)=>{cx.globalAlpha=1-k;cx.strokeStyle='#c8d0d8';cx.lineWidth=2;cx.beginPath();cx.moveTo(x0,y0);cx.lineTo(x1,y1);cx.stroke();cx.fillStyle='#fff';cx.beginPath();cx.arc(x1,y1,3,0,TAU);cx.fill()}});
 wire(f.x,f.y-f.r,f.x+d*60,12);
 for(let i=0;i<3;i++)after(f,.1+i*.17,()=>{const e=tgt(f);if(!e)return;const ang=i*2.1;const px=e.x+Math.cos(ang)*110,py=e.y-e.r+Math.sin(ang)*60-30;ghost(f.x,f.y-f.r,f.r,'#dfe6ee',.3);wire(e.x+Math.cos(ang+1)*140,10,e.x,e.y-e.r);f.x=cl(e.x-sg(e.x-f.x)*55,30,VW-30);f.f=sg(e.x-f.x)||f.f;
  add({x:e.x,y:e.y-e.r,dur:.3,a:ang,dr:(cx,e2,u,k)=>{add_(cx,1);const q=1-k;cx.globalAlpha=q;cx.strokeStyle='#ffffff';cx.lineWidth=7*q+1;cx.beginPath();cx.arc(e2.x,e2.y,50+k*40,e2.a,e2.a+2);cx.stroke()}});
  A.hit(f,e,D/(i===2?2.2:3.3),i===2?750:180,i===2?.7:.25,hs,{pb:1,big:i===2});A.pt(e.x,e.y-e.r,'#fff',7,260,.3);shake(4+i*3)})};

H.lotus=(f,s,m)=>{const D=s.T*m,hs={_vt:'fist'};lock(f,1);f.ic=Math.max(f.ic,.4);const e=tgt(f);if(!e)return;
 after(f,.1,()=>{const t=tgt(f);if(!t)return;warpTo(f,t.x-sg(t.x-f.x)*50,sg(t.x-f.x));A.hit(f,t,D*.35,50,.9,hs,{pb:1});t.vy=-900;t.frz=Math.max(t.frz||0,.55);
  add({x:t.x,dur:.62,dr:(cx,e2,u,k)=>{add_(cx,0);cx.globalAlpha=1-k*.4;for(let b=0;b<2;b++){cx.strokeStyle=b?'#ffffff':'#d8d0c0';cx.lineWidth=6;cx.beginPath();for(let i=0;i<=40;i++){const q=i/40,y=GY-30-q*300*Math.min(1,u/.3),x=e2.x+Math.sin(q*14+u*14+b*3.1)*34*(1-q*.3);i?cx.lineTo(x,y):cx.moveTo(x,y)}cx.stroke()}}});
  timer(.55,()=>{const t2=tgt(f);if(!t2||A.G.over)return;t2.vy=1100;A.hit(f,t2,D*.65,300,.9,hs,{pb:1,big:1});ground(t2.x,'#ffffff',160,.5);burst(t2.x,GY-10,'#ffffff',160,.4,{star:1});shake(18);A.pt(t2.x,GY,'#c8a060',16,320,.6)})})};

H.illusion=(f,s,m)=>{const D=s.T*m,hs={fx:{sl:1.2},_vt:'psy'};lock(f,.95);const e=tgt(f);if(!e)return;const x=e.x;
 add({dur:.9,dr:(cx,e2,u,k)=>{add_(cx,1);const conv=Math.max(0,(u-.45)/.4),a=u<.8?1:Math.max(0,1-(u-.8)/.1);for(let i=0;i<4;i++){const ang=i*TAU/4+.5,rr=(120*(1-conv)),px=x+Math.cos(ang)*rr,py=GY-f.r+Math.sin(ang)*rr*.3;cx.globalAlpha=.5*a;cx.strokeStyle='#c080ff';cx.lineWidth=3;cx.beginPath();cx.arc(px,py-0,f.r,0,TAU);cx.stroke();cx.fillStyle='#c080ff44';cx.fill();for(let j=0;j<3;j++){cx.save();cx.translate(px+(j-1)*18,py-f.r-14-j*6+Math.sin(u*10+j+i)*4);cx.rotate(u*3+j);cx.fillStyle='#e8c8ff';cx.beginPath();cx.ellipse(-4,0,5,2.4,.5,0,TAU);cx.ellipse(4,0,5,2.4,-.5,0,TAU);cx.fill();cx.restore()}}}});
 for(let i=0;i<4;i++)after(f,.45+i*.1,()=>{const t=tgt(f);if(!t)return;A.hit(f,t,D/4,i===3?600:120,i===3?.5:.12,hs,{pb:1});add({x:t.x,y:t.y-t.r,dur:.3,dr:(cx,e2,u,k)=>{add_(cx,1);const q=1-k;cx.globalAlpha=q;for(let j=0;j<5;j++){cx.fillStyle='#e8c8ff';cx.beginPath();cx.moveTo(e2.x,e2.y);cx.lineTo(e2.x+Math.cos(j*1.26+i)*60*k,e2.y+Math.sin(j*1.26+i)*60*k);cx.lineTo(e2.x+Math.cos(j*1.26+i+.3)*50*k,e2.y+Math.sin(j*1.26+i+.3)*50*k);cx.fill()}}});shake(5)})};

H.bagua=(f,s,m)=>{const D=s.T*m,d=f.f;lock(f,1);const x=foeX(f);
 add({x,dur:.95,dr:(cx,e,u,k)=>{const drop_=Math.min(1,Math.max(0,(u-.35)/.15)),y=-170+(GY-60+170)*drop_;if(u<.35){add_(cx,1);ellRing(cx,x,GY-4,70*(u/.35),12,3,'#6ad0ff',.7);return}const a=u>.6?Math.max(0,1-(u-.6)/.35):1;cx.globalAlpha=a;cx.fillStyle='#4a4a58';cx.strokeStyle='#15101a';cx.lineWidth=4;cx.fillRect(x-14,y-250,28,250);cx.strokeRect(x-14,y-250,28,250);cx.fillStyle='#6a6a7a';cx.beginPath();cx.arc(x,y+10,62,0,TAU);cx.fill();cx.stroke();for(let i=0;i<10;i++){const q=i*TAU/10;cx.beginPath();cx.moveTo(x+Math.cos(q)*60,y+10+Math.sin(q)*60);cx.lineTo(x+Math.cos(q)*80,y+10+Math.sin(q)*80);cx.lineTo(x+Math.cos(q+.2)*60,y+10+Math.sin(q+.2)*60);cx.fill();cx.stroke()}if(drop_>=1){add_(cx,1);for(let i=0;i<7;i++)bolt(cx,x,y+10,x+Math.cos(i*.9)*(140+R(i,1)*60),GY-R(i,2)*50,u,'#6ad0ff',5,i,20);ringP(cx,x,GY-6,60+(u-.5)*500,8,'#ffffff',a)}}});
 timer(.5,()=>{hitAt(f,s,x,GY-60,120,200,D,900,.9,{hs:{_vt:'elec'},big:1});shake(20);A.G.fl=Math.max(A.G.fl||0,.4);A.pt(x,GY,'#6ad0ff',20,360,.6)})};

H.angelic=(f,s,m)=>{const D=s.T*m,hs={fx:{sl:.8},_vt:'psy'};lock(f,.9);f.ic=Math.max(f.ic,.7);
 for(let i=0;i<6;i++)after(f,.08+i*.11,()=>{const e=tgt(f);if(!e)return;const side=i%2?1:-1;warpTo(f,e.x+side*(60+(i%3)*14),-side);const big=i===5;A.hit(f,e,D/6*(big?1.3:.94),big?700:100,big?.7:.1,hs,{pb:1,big});e.frz=Math.max(e.frz||0,e.boss?0:.18);
  add({x:e.x,y:e.y-e.r-30,dur:.55,dr:(cx,e2,u,k)=>{add_(cx,1);const q=1-k;ringP(cx,e2.x,e2.y,24+u*80,3,'#e0e8ff',q);ringP(cx,e2.x,e2.y,12+u*50,2,'#ffffff',q);cx.fillStyle='#ffffff';cx.globalAlpha=q;star(cx,e2.x,e2.y,4,26*q+4,4,0);cx.fill();for(let j=0;j<3;j++)leaf(cx,e2.x+(j-1)*30,e2.y+u*60+j*8,8,u*3+j,'#ffffff')}});shake(3+i)})};

H.daggers=(f,s,m)=>{const D=s.T*m,hs={_vt:'dark'};lock(f,.95);const e=tgt(f);if(!e)return;const x=e.x;
 add({dur:.9,dr:(cx,e2,u,k)=>{cx.globalAlpha=1;for(let i=0;i<8;i++){const t0=.3+i*.06,q=Math.max(0,Math.min(1,(u-t0)/.12)),ang=i*TAU/8-1.57,rr=(1-q)*95,px=x+Math.cos(ang)*rr*1.1,py=GY-80+Math.sin(ang)*rr;if(u>t0+.14)continue;add_(cx,1);gl(cx,px,py,26,'#9a50ff',.5);cx.globalCompositeOperation='source-over';shard(cx,px,py,24,7,ang+Math.PI,'#1c1030','#b070ff')}ringP(cx,x,GY-80,100*(1-Math.min(1,u/.3)),2,'#9a50ff',.5)}});
 for(let i=0;i<8;i++)after(f,.32+i*.06,()=>{const t=tgt(f);if(!t)return;A.hit(f,t,D/8*(i===7?1.15:.98),i===7?600:90,i===7?.6:.08,hs,{pb:1});A.pt(t.x,t.y-t.r,'#9a50ff',4,200,.3);if(i===7)shake(10)});
 after(f,.15,()=>{warpTo(f,x-sg(x-f.x)*-70,sg(x-f.x))})};

/* ======================= PART 2C: BEAM / DASH / BLAST / STRETCH / FLURRY SPECIALS ======================= */
/* generic custom beam: charge orb, then a line that ticks damage; painter decides how the beam looks */
function lineBeam(f,s,m,o){const D=s.T*m,d=f.f,n=Math.max(1,Math.round(o.dur/o.tk));lock(f,o.ch+o.dur+.15);
 add({dur:o.ch,dr:(cx,e,u,k)=>{add_(cx,1);o.charge(cx,f.x+d*(f.r+16),f.y-f.r*.8,u,k,d)}});
 after(f,o.ch,()=>{const x0=f.x+d*(f.r+10),y0=f.y-f.r*.8;shake(6);add({dur:o.dur,dr:(cx,e,u,k)=>{const L=Math.min(o.len,u*o.len*8),a=fade(k,.1,.25),yy=f.y-f.r*.8+(o.ay?o.ay*Math.min(1,u/.15):0);add_(cx,1);o.beam(cx,f.x+d*(f.r+10),yy,L,u,a,d)},
  up:(dt,e)=>{if(f.st>0||f.hp<=0){e.dead=1;return}every(e,dt,o.tk,()=>{const xx=f.x+d*(f.r+10),yy=f.y-f.r*.8+(o.ay?o.ay*Math.min(1,e.u/.15):0),L=Math.min(o.len,e.u*o.len*8);for(const v of A.foes(f)){const dx=(v.x-xx)*d,vy=v.y-v.r;let dyOK=Math.abs(vy-(o.ay?yy+(vy>yy?0:0):yy))<o.w/2+v.r;if(o.ay){const t=dx/Math.max(1,o.len);dyOK=Math.abs(vy-(yy+o.ay*0*t))<o.w/2+v.r+Math.abs(o.ay)*.6}if(dx>-v.r&&dx<L+v.r&&dyOK){A.hit(f,v,D/n,o.kb||60,o.st||.1,o.hs||s,{pb:0})}}})},
  end:()=>{if(o.endFx)o.endFx()}})})}

H.galick=(f,s,m)=>lineBeam(f,s,m,{ch:.55,dur:.8,tk:.07,len:820,w:90,kb:110,st:.14,hs:{_vt:'ki'},
 charge:(cx,x,y,u,k)=>{gl(cx,x,y,20+k*46,'#b070ff',.9);for(let i=0;i<10;i++){const a=u*8+i*.63,rr=70*(1-k)+10;cx.fillStyle='#e8c8ff';cx.fillRect(x+Math.cos(a)*rr,y+Math.sin(a)*rr,3,3)}},
 beam:(cx,x,y,L,u,a,d)=>{const w=84*a;cx.globalAlpha=a*.55;cx.fillStyle='#7a3aff';cx.fillRect(Math.min(x,x+d*L),y-w*.6,L,w*1.2);cx.globalAlpha=a;cx.fillStyle='#c8a0ff';cx.fillRect(Math.min(x,x+d*L),y-w*.38,L,w*.76);cx.fillStyle='#fff';cx.fillRect(Math.min(x,x+d*L),y-w*.14,L,w*.28);cx.strokeStyle='#ffffff';cx.lineWidth=3;for(let i=0;i<8;i++){const px=x+d*((u*900+i*110)%Math.max(60,L));cx.beginPath();cx.ellipse(px,y,10,w*.55,0,0,TAU);cx.stroke()}gl(cx,x,y,w*1.6,'#b070ff',a*.6);gl(cx,x+d*L,y,w*1.2,'#e8c8ff',a*.7)}});

H.deathBeam=(f,s,m)=>{const D=s.T*m,d=f.f;lock(f,.95);
 for(let i=0;i<3;i++)after(f,.15+i*.22,()=>{const e=tgt(f);const x0=f.x+d*(f.r+22),y0=f.y-f.r*.9,x1=e?e.x:f.x+d*500,y1=e?e.y-e.r:y0;shake(4);
  add({dur:.28,dr:(cx,e2,u,k)=>{add_(cx,1);const q=1-k;cx.globalAlpha=q;cx.strokeStyle='#ff4aa8';cx.lineWidth=7*q+1;cx.beginPath();cx.moveTo(x0,y0);cx.lineTo(x1,y1);cx.stroke();cx.strokeStyle='#fff';cx.lineWidth=2.5*q;cx.stroke();gl(cx,x0,y0,26*q,'#ff4aa8',q);if(i===2)ringP(cx,x1,y1,10+k*50,3,'#ff4aa8',q)}});
  if(e){A.hit(f,e,D/3,i===2?650:120,i===2?.6:.2,{_vt:'ki'},{pb:0,big:i===2});burst(x1,y1,'#ff4aa8',60,.3)}})};

H.loveBeam=(f,s,m)=>lineBeam(f,s,m,{ch:.6,dur:.9,tk:.08,len:800,w:120,kb:90,st:.15,hs:{fx:{sl:1.4},_vt:'psy'},
 charge:(cx,x,y,u,k)=>{gl(cx,x,y,18+k*40,'#ff7ac8',.9);cx.fillStyle='#ffd0ee';cx.globalAlpha=.9;heart(cx,x,y,10+k*14);cx.fill()},
 beam:(cx,x,y,L,u,a,d)=>{const w=110*a;cx.globalAlpha=a*.5;cx.fillStyle='#ff4aa8';cx.fillRect(Math.min(x,x+d*L),y-w*.55,L,w*1.1);cx.globalAlpha=a;cx.fillStyle='#ffc0e4';cx.fillRect(Math.min(x,x+d*L),y-w*.3,L,w*.6);cx.fillStyle='#fff';cx.fillRect(Math.min(x,x+d*L),y-w*.1,L,w*.2);for(let i=0;i<9;i++){const px=x+d*((u*520+i*95)%Math.max(60,L)),py=y+Math.sin(u*8+i*1.7)*w*.4;cx.fillStyle=i%2?'#ffffff':'#ff7ac8';heart(cx,px,py,8+i%3*3);cx.fill()}gl(cx,x+d*L,y,w,'#ff9ad4',a*.7)}});

H.helixBeam=(f,s,m)=>lineBeam(f,s,m,{ch:.85,dur:.28,tk:.04,len:900,w:34,kb:320,st:.45,hs:{_vt:'spin'},
 charge:(cx,x,y,u,k)=>{for(let i=0;i<2;i++){const sd=i?1:-1;cx.strokeStyle=i?'#ffd84a':'#ffffff';cx.lineWidth=3;cx.beginPath();cx.moveTo(x-8*f.f,y+sd*14);cx.lineTo(x+4*f.f,y+sd*2);cx.stroke()}gl(cx,x+f.f*6,y,14+k*34,'#ffe86a',.9);for(let i=0;i<8;i++){const a=u*14+i;cx.strokeStyle='#ffffff';cx.lineWidth=1.5;cx.beginPath();cx.moveTo(x+Math.cos(a)*(40-k*30),y+Math.sin(a)*(40-k*30));cx.lineTo(x,y);cx.stroke()}},
 beam:(cx,x,y,L,u,a,d)=>{const x1=x+d*L;cx.globalAlpha=a;for(let b=0;b<2;b++){cx.strokeStyle=b?'#ffffff':'#ffd84a';cx.lineWidth=b?4:9;cx.beginPath();for(let i=0;i<=60;i++){const q=i/60,px=x+d*L*q,py=y+Math.sin(q*26-u*60+b*Math.PI)*22;i?cx.lineTo(px,py):cx.moveTo(px,py)}cx.stroke()}cx.strokeStyle='#ff9a2a';cx.lineWidth=3;cx.beginPath();cx.moveTo(x,y);cx.lineTo(x1,y);cx.stroke();gl(cx,x1,y,40,'#ffe86a',a)}});

H.masenko=(f,s,m)=>lineBeam(f,s,m,{ch:.5,dur:.6,tk:.06,len:760,w:80,ay:60,kb:100,st:.14,hs:{fx:{},_vt:'elec'},
 charge:(cx,x,y,u,k)=>{gl(cx,x,y-30,16+k*34,'#ffe84a',.9);cx.strokeStyle='#ffffff';cx.lineWidth=2;for(let i=0;i<3;i++){const a=u*9+i*2;cx.beginPath();cx.moveTo(x,y-30);cx.lineTo(x+Math.cos(a)*38,y-30+Math.sin(a)*38);cx.stroke()}},
 beam:(cx,x,y,L,u,a,d)=>{const x1=x+d*L*.82,y1=y+60;cx.globalAlpha=a;cx.strokeStyle='#ffe84a55';cx.lineWidth=74*a;cx.beginPath();cx.moveTo(x,y-20);cx.lineTo(x1,y1);cx.stroke();cx.strokeStyle='#ffe84a';cx.lineWidth=44*a;cx.stroke();cx.strokeStyle='#fff';cx.lineWidth=16*a;cx.stroke();for(let i=0;i<4;i++)bolt(cx,x,y-20,x1,y1,u,'#fff7a0',3,i,34);gl(cx,x1,y1,70,'#ffe84a',a*.8)},
 endFx:()=>{}});

H.cannon=(f,s,m)=>{const D=s.T*m,d=f.f;lock(f,1);
 for(let i=0;i<6;i++)after(f,.18+i*.1,()=>{const x0=f.x+d*(f.r+20),y0=f.y-f.r*.8;f.x=cl(f.x-d*6,30,VW-30);shake(4);add({dur:.16,dr:(cx,e,u,k)=>{add_(cx,1);gl(cx,x0,y0,36*(1-k),'#ffb040',1-k)}});
  mover(f,s,{x:x0,y:y0+(i%3-1)*10,vx:d*1000,dur:.7,r:16,flat:1.3,d:D/6,kb:240,st:.2,stop:1,hsx:{fx:{bn:2,bc:'#ff7a30'},_vt:'fire'},
   dr:(cx,e,u)=>{add_(cx,1);cx.fillStyle='#ffffff';cx.beginPath();cx.ellipse(e.x,e.y,16,8,0,0,TAU);cx.fill();for(let j=0;j<5;j++){cx.globalAlpha=.7-j*.12;drop(cx,e.x-d*(10+j*14),e.y,26,6,d>0?Math.PI:0,'#ff8a2a')}cx.globalAlpha=1},end:e=>burst(e.x,e.y,'#ff9a3a',70,.3)})})};

H.ceroOscuras=(f,s,m)=>lineBeam(f,s,m,{ch:.7,dur:.8,tk:.07,len:850,w:100,kb:100,st:.14,hs:{_vt:'void'},
 charge:(cx,x,y,u,k)=>{cx.fillStyle='#02100a';cx.strokeStyle='#4aff9a';cx.lineWidth=3;cx.beginPath();cx.arc(x,y,12+k*24,0,TAU);cx.fill();cx.stroke();gl(cx,x,y,40+k*30,'#2aff7a',.5)},
 beam:(cx,x,y,L,u,a,d)=>{const w=96*a,x0=Math.min(x,x+d*L);cx.globalAlpha=a*.6;cx.fillStyle='#2aff7a';cx.fillRect(x0,y-w*.55,L,w*1.1);cx.globalAlpha=a;cx.fillStyle='#02100a';cx.fillRect(x0,y-w*.36,L,w*.72);cx.strokeStyle='#8affc0';cx.lineWidth=3;cx.strokeRect(x0,y-w*.36,L,w*.72);for(let i=0;i<7;i++){const px=x+d*((u*700+i*125)%Math.max(60,L));cx.strokeStyle='#4aff9a';cx.beginPath();cx.moveTo(px,y-w*.36);cx.lineTo(px+d*10,y+w*.36);cx.stroke()}cx.fillStyle='#4aff9a';cx.fillRect(x0,y-4,L,8);gl(cx,x+d*L,y,w*1.3,'#2aff7a',a*.6)}});

/* ---- dash family: each one is its own kind of rush ---- */
function runner(f,s,m,o){const D=s.T*m,d=f.f;lock(f,o.dur+.25);f.ic=Math.max(f.ic,o.ic||o.dur*.7);let n=0;
 add({dur:o.dur,dr:(cx,e,u,k)=>{add_(cx,1);o.dr(cx,u,k,d)},up:(dt,e)=>{if(f.st>0||f.hp<=0){e.dead=1;return}f.x=cl(f.x+d*o.sp*dt,30,VW-30);every(e,dt,o.tk,()=>{n++;const last=n>=o.n;hitAt(f,s,f.x+d*o.reach,f.y-f.r,o.rx,o.ry||80,D/o.n*(last?1.0:1),last?o.kbL:o.kb,last?.6:.15,{hs:o.hs});A.pt(f.x+d*o.reach,f.y-f.r,s.c,4,200,.3);if(last)shake(10)})}})}
H.rasengan=(f,s,m)=>{const D=s.T*m,d=f.f;lock(f,1);f.ic=Math.max(f.ic,.4);let st=0,t0=0,hits=0;
 add({dur:1,dr:(cx,e,u,k)=>{add_(cx,1);const x=f.x+d*(f.r+22),y=f.y-f.r*.7,r=26+(st?8:0);gl(cx,x,y,r*2.4,'#4ab8ff',.7);cx.fillStyle='#e8fbff';cx.beginPath();cx.arc(x,y,r,0,TAU);cx.fill();for(let i=0;i<5;i++)spiral(cx,x,y,r,u*(i%2?-1:1)+i,1.4,i%2?'#4ab8ff':'#ffffff',3);for(let i=0;i<6;i++){cx.globalAlpha=.4;cx.strokeStyle='#bfefff';cx.beginPath();cx.moveTo(x-d*(30+i*10),y+(i-2.5)*9);cx.lineTo(x-d*(80+i*16),y+(i-2.5)*9);cx.stroke()}},
  up:(dt,e)=>{if(f.st>0||f.hp<=0){e.dead=1;return}const v=tgt(f);if(!st){f.x=cl(f.x+d*760*dt,30,VW-30);if(v&&Math.abs(v.x-f.x)<v.r+f.r+34){st=1;t0=e.u;v.frz=Math.max(v.frz||0,.4)}else if(e.u>.45)e.dead=1}else{every(e,dt,.07,()=>{if(hits++<5&&v)A.hit(f,v,D*.12,60,.2,{_vt:'spin'},{pb:1});if(v)v.x=cl(v.x+d*30,30,VW-30)});if(e.u-t0>.38){if(v){A.hit(f,v,D*.4,900,.8,{_vt:'spin'},{pb:1,big:1});burst(v.x,v.y-v.r,'#4ab8ff',150,.5,{star:1});shake(15)}e.dead=1}}}})};
H.drill=(f,s,m)=>runner(f,s,m,{dur:.62,sp:560,tk:.07,n:9,reach:54,rx:70,ry:70,kb:110,kbL:700,hs:{_vt:'spin'},dr:(cx,u,k,d)=>{const x=f.x+d*f.r*1.1,y=f.y-f.r;cx.save();cx.translate(x,y);cx.scale(d,1);for(let i=0;i<7;i++){const q=i/7,w=34*(1-q);cx.fillStyle=i%2?'#ffd84a':'#ff9a2a';cx.globalAlpha=.9;cx.beginPath();cx.moveTo(q*90,-w);cx.lineTo((q+.15)*90,-w*.7);cx.lineTo((q+.15)*90,w*.7);cx.lineTo(q*90,w);cx.fill()}cx.strokeStyle='#fff';cx.lineWidth=3;for(let i=0;i<6;i++){const sx=((u*14+i*15)%90);cx.beginPath();cx.moveTo(sx,-30*(1-sx/90));cx.lineTo(sx+16,30*(1-sx/90));cx.stroke()}cx.restore();for(let i=0;i<4;i++){cx.fillStyle='#ffd84a';cx.fillRect(f.x-d*(f.r+R(i,Math.floor(u*20))*70),GY-R(i,7)*30,4,4)}}});
H.vorpal=(f,s,m)=>{const D=s.T*m,d=f.f;lock(f,.8);
 for(let i=0;i<3;i++)after(f,.08+i*.17,()=>{f.x=cl(f.x+d*38,30,VW-30);const x0=f.x+d*f.r,y0=f.y-f.r+(i-1)*14,L=i===2?300:230;add({dur:.22,dr:(cx,e,u,k)=>{add_(cx,1);const q=1-k;cx.globalAlpha=q;cx.strokeStyle='#e8f4ff';cx.lineWidth=5*q+1;cx.beginPath();cx.moveTo(x0,y0);cx.lineTo(x0+d*L*Math.min(1,u/.06),y0);cx.stroke();cx.strokeStyle='#bfd8ff';cx.lineWidth=2;for(let j=0;j<4;j++){cx.beginPath();cx.moveTo(x0+d*20,y0+(j-1.5)*7);cx.lineTo(x0+d*L*.8,y0+(j-1.5)*1)}cx.stroke();cx.fillStyle='#fff';star(cx,x0+d*L*Math.min(1,u/.06),y0,3,16*q+3,4,0);cx.fill()}});
  hitAt(f,s,f.x+d*(L/2+f.r),y0,L/2,26,D/3*(i===2?1.2:.9),i===2?600:100,i===2?.6:.15,{hs:{_vt:'blade'}});shake(4+i*2)})};
H.thunderClap=(f,s,m)=>{const D=s.T*m,d=f.f;lock(f,.85);f.ic=Math.max(f.ic,.4);
 add({dur:.25,dr:(cx,e,u,k)=>{add_(cx,1);ringP(cx,f.x,f.y-f.r,40*k+10,3,'#ffe84a',1-k)}});
 after(f,.25,()=>{const x0=f.x,x1=cl(f.x+d*430,30,VW-30);let hit=0;warpTo(f,x1,d);
  for(const v of A.foes(f))if((v.x-x0)*d>-10&&(v.x-x1)*d<30){A.hit(f,v,D*.5,200,.4,{_vt:'elec'},{pb:1});hit++}
  add({dur:.8,dr:(cx,e,u,k)=>{const a=Math.max(0,1-u/.5);add_(cx,1);bolt(cx,x0,GY-34,x1,GY-34,u,'#ffe84a',10*a+1,1,12);cx.globalAlpha=a;ellRing(cx,x1,GY-30,40+u*200,18+u*40,6*a+1,'#ffffff',a)}});
  timer(.3,()=>{if(A.G.over)return;for(let i=0;i<3;i++)timer(i*.1,()=>{const bx=x0+(x1-x0)*(i+.5)/3;add({dur:.3,dr:(cx,e,u,k)=>{add_(cx,1);cx.globalAlpha=1-k;bolt(cx,bx,0,bx,GY,u,'#ffe84a',9*(1-k)+2,i,40)}});hitAt(f,s,bx,GY-40,70,200,D*.5/3,300,.3,{hs:{_vt:'elec'}});shake(8)})})})};
H.chidori=(f,s,m)=>{const D=s.T*m,d=f.f;lock(f,.9);f.ic=Math.max(f.ic,.3);let done=0;
 add({dur:.8,dr:(cx,e,u,k)=>{add_(cx,1);const x=f.x+d*(f.r+14),y=f.y-f.r*.8;gl(cx,x,y,40,'#6ad0ff',.8);for(let i=0;i<9;i++)bolt(cx,x,y,x+Math.cos(i*.7+u*11)*52,y+Math.sin(i*.7+u*11)*52,u,'#bff0ff',2.5,i,10);cx.fillStyle='#fff';cx.beginPath();cx.arc(x,y,10,0,TAU);cx.fill();for(let i=0;i<5;i++){cx.globalAlpha=.5-i*.08;cx.strokeStyle='#6ad0ff';cx.lineWidth=2;cx.beginPath();cx.moveTo(x-d*(20+i*22),y+(i-2)*8);cx.lineTo(x-d*(60+i*30),y+(i-2)*10);cx.stroke()}},
  up:(dt,e)=>{if(f.st>0||f.hp<=0){e.dead=1;return}if(done)return;f.x=cl(f.x+d*900*dt,30,VW-30);const v=tgt(f);if(v&&Math.abs(v.x-f.x)<v.r+f.r+40){done=1;A.hit(f,v,D,700,.9,{fx:{},_vt:'elec'},{pb:1,big:1});v.st=Math.max(v.st,.7);burst(v.x,v.y-v.r,'#6ad0ff',130,.45,{star:1});for(let i=0;i<5;i++)add({x:v.x,y:v.y-v.r,dur:.4,dr:(cx,e2,u,k)=>{add_(cx,1);cx.globalAlpha=1-k;bolt(cx,e2.x,e2.y,e2.x+Math.cos(i*1.3)*90,e2.y+Math.sin(i*1.3)*90,u,'#bff0ff',4,i,14)}});shake(12);e.dur=e.u+.15}else if(e.u>.5)e.dead=1}})};
H.threeSword=(f,s,m)=>{const D=s.T*m,d=f.f;lock(f,.85);f.ic=Math.max(f.ic,.3);const e0=tgt(f);if(!e0)return;
 after(f,.12,()=>{const e=tgt(f);if(!e)return;warpTo(f,e.x-sg(e.x-f.x)*95,sg(e.x-f.x));const x=e.x,y=e.y-e.r;
  for(let i=0;i<3;i++)add({dl:i*.1,dur:.4,dr:(cx,e2,u,k)=>{add_(cx,1);const q=1-k,ang=-.9+i*.9;cx.globalAlpha=q;slashLine(cx,x,y,120*Math.min(1,u/.05),ang,12,i===1?'#ffffff':'#6aff9a',q);for(let j=0;j<4;j++){const p=-1+j*.5;cx.fillStyle='#6aff9a';cx.fillRect(x+Math.cos(ang)*120*p+R(j,i)*20,y+Math.sin(ang)*120*p,8,2)}}});
  for(let i=0;i<3;i++)timer(i*.1,()=>{const t=tgt(f);if(!t||A.G.over)return;A.hit(f,t,D/3*(i===2?1.2:.9),i===2?700:100,i===2?.6:.15,{_vt:'blade'},{pb:1,big:i===2});shake(5+i*3)})});};
H.flambage=(f,s,m)=>{const D=s.T*m,hs={fx:{bn:2,bc:'#ff7a30'},_vt:'fire'};lock(f,.8);let n=0;
 add({dur:.7,dr:(cx,e,u,k)=>{add_(cx,1);const x=f.x,y=f.y-f.r,a=fade(k,.1,.25);for(let b=0;b<2;b++){const ang=u*24+b*Math.PI;cx.save();cx.translate(x,y);cx.rotate(ang);cx.globalAlpha=a;for(let i=0;i<7;i++)drop(cx,f.r+i*12,0,26-i*2,9-i*.8,1.1,i%2?'#ffd84a':'#ff5a1f');cx.restore()}cx.globalAlpha=a*.7;ellRing(cx,x,GY-4,120,14,6,'#ff7a1f',a)},
  up:(dt,e)=>{if(f.st>0||f.hp<=0){e.dead=1;return}every(e,dt,.1,()=>{n++;hitAt(f,s,f.x,f.y-f.r,135,80,D/7*(n>=7?1.1:1),n>=7?800:140,n>=7?.6:.12,{hs})})}})};

/* ---- blast family ---- */
H.shinra=(f,s,m)=>{const D=s.T*m;lock(f,.8);add({dur:.45,dr:(cx,e,u,k)=>{add_(cx,1);for(let i=0;i<3;i++)ringP(cx,f.x,f.y-f.r,(1-k)*(80+i*30)+10,3,'#c8a0ff',.7)}});
 after(f,.45,()=>{shake(18);A.G.fl=Math.max(A.G.fl||0,.35);const x=f.x;add({dur:.8,dr:(cx,e,u,k)=>{const q=1-k;add_(cx,1);for(let i=0;i<5;i++){const r=u*(420+i*60)-i*30;if(r<0)continue;cx.globalAlpha=q*(1-i*.15);cx.strokeStyle=i%2?'#ffffff':'#8a50ff';cx.lineWidth=10-i;cx.beginPath();cx.ellipse(x,GY-60,r*.6,Math.min(r,170),0,0,TAU);cx.stroke()}cx.fillStyle='#2a1a3a';cx.globalAlpha=q*.8;for(let i=0;i<12;i++){const dx=(i-5.5)*60*u*3,dy=Math.sin(i)*20+u*-120+u*u*300;cx.fillRect(x+dx,GY-10+dy,8,6)}ellRing(cx,x,GY-4,u*420,10,8,'#ffffff',q)}});
  hitAt(f,s,x,GY-60,280,200,D,1250,.9,{hs:{_vt:'psy'},big:1})})};
H.starfield=(f,s,m)=>{const D=s.T*m;lock(f,1);const x=foeX(f);
 add({dur:1.35,dr:(cx,e,u,k)=>{add_(cx,1);const a=fade(k,.15,.2);cx.globalAlpha=a;ellRing(cx,x,GY-4,170,26,3,'#a0c8ff',a);rune(cx,x,GY-170,70,u*1.2,'#a0c8ff',6,3);cx.save();cx.translate(0,0);for(let i=0;i<7;i++){const t0=.35+i*.11,q=(u-t0)/.2;if(q<0||q>1.1)continue;const px=x+(i-3)*34,py=-30+(GY-20+30)*Math.min(1,q);cx.fillStyle='#fff';cx.globalAlpha=1;star(cx,px,py,6,18,5,u*5);cx.fill();cx.strokeStyle='#a0c8ff';cx.lineWidth=5;cx.beginPath();cx.moveTo(px,py);cx.lineTo(px-18,py-90);cx.stroke()}cx.restore()}});
 for(let i=0;i<7;i++)timer(.55+i*.11,()=>{hitAt(f,s,x+(i-3)*34,GY-60,80,200,D/7*(i===6?1.3:.95),i===6?650:90,i===6?.6:.12,{hs:{_vt:'psy'}});burst(x+(i-3)*34,GY-20,'#a0c8ff',60,.3);shake(3+i)})};
H.explosion=(f,s,m)=>{const D=s.T*m;lock(f,1.45);const x=foeX(f);
 add({dur:1.2,dr:(cx,e,u,k)=>{add_(cx,1);const a=Math.min(1,u/.3);cx.globalAlpha=a;rune(cx,f.x+f.f*f.r*2.2,f.y-f.r*2.6,48+u*20,u,'#ff3a3a',5,3);rune(cx,f.x+f.f*f.r*2.2,f.y-f.r*2.6,32+u*12,-u*1.3,'#ffb040',3,2);gl(cx,x,GY-12,26+u*40,'#ff5a1f',.5)}});
 after(f,1.1,()=>{shake(26);A.G.fl=Math.max(A.G.fl||0,.7);add({x,dur:1.1,dr:(cx,e,u,k)=>{const q=1-k;add_(cx,1);const r=Math.min(1,u/.25)*300;cx.globalAlpha=q;gl(cx,x,GY-60,r*1.2,'#ff7a1f',q);cx.fillStyle='#fff';cx.globalAlpha=q*.8;cx.beginPath();cx.arc(x,GY-40,r*.28,0,TAU);cx.fill();const cap=r*.8,top=GY-(40+u*180);cx.fillStyle='#ff5a1f';cx.globalAlpha=q*.85;cx.beginPath();cx.ellipse(x,top,cap*.6,cap*.38,0,0,TAU);cx.fill();cx.fillStyle='#ffd84a';cx.beginPath();cx.ellipse(x,top+4,cap*.4,cap*.24,0,0,TAU);cx.fill();cx.fillStyle='#c8260a';cx.fillRect(x-cap*.12,top,cap*.24,GY-top);ringP(cx,x,GY-6,u*520,10,'#ffffff',q)}});
  hitAt(f,s,x,GY-60,320,220,D,1200,.95,{hs:{fx:{bn:3,bc:'#ff7a30'},_vt:'fire'},big:1})})};
H.kaiten=(f,s,m)=>{const D=s.T*m;lock(f,.9);f.ic=Math.max(f.ic,.8);let n=0;
 add({dur:.85,dr:(cx,e,u,k)=>{add_(cx,1);const a=fade(k,.1,.2),x=f.x,y=f.y-f.r,r=112;cx.globalAlpha=a;gl(cx,x,y,r*1.3,'#6ad0ff',.4);for(let i=0;i<4;i++)spiral(cx,x,y,r,u*(1+i*.3),2.2,i%2?'#ffffff':'#4ab8ff',5,i%2?1:-1);ringP(cx,x,y,r,4,'#ffffff',a);cx.strokeStyle='#bfefff';cx.lineWidth=2;cx.beginPath();for(let i=0;i<6;i++){const q=u*10+i*Math.PI/3;cx.lineTo(x+Math.cos(q)*r*.7,y+Math.sin(q)*r*.7)}cx.closePath();cx.stroke()},
  up:(dt,e)=>{if(f.hp<=0){e.dead=1;return}every(e,dt,.09,()=>{n++;for(const v of A.foes(f))if(Math.abs(v.x-f.x)<125+v.r*.6){A.hit(f,v,D/9,300,.2,{_vt:'spin'},{pb:1});v.vx=sg(v.x-f.x)*520}})}})};
H.compass=(f,s,m)=>{const D=s.T*m;lock(f,.95);const x=foeX(f);
 add({dur:1.05,dr:(cx,e,u,k)=>{const a=fade(k,.1,.2);add_(cx,1);cx.save();cx.translate(x,GY-2);cx.scale(1,.2);cx.globalAlpha=a;ringP(cx,0,0,150,5,'#ff9ac8',a);ringP(cx,0,0,105,3,'#ffffff',a);snow(cx,0,0,150,'#ffb0d8',u*1.5,4);cx.restore();for(let i=0;i<16;i++){const t0=.4+(i%8)*.01,q=Math.min(1,Math.max(0,(u-t0)/.12));if(!q)continue;const px=x+(i-7.5)*18;cx.globalAlpha=a;cx.fillStyle='#ffffff';cx.beginPath();cx.moveTo(px-5,GY);cx.lineTo(px,GY-q*(80+(i%3)*50));cx.lineTo(px+5,GY);cx.fill();cx.strokeStyle='#ff5aa8';cx.lineWidth=2;cx.stroke()}}});
 after(f,.45,()=>{hitAt(f,s,x,GY-60,170,180,D,800,.8,{hs:{_vt:'fist'},big:1});shake(14);burst(x,GY-20,'#ff7ac8',150,.45,{star:1})})};
H.psychic=(f,s,m)=>{const D=s.T*m;lock(f,1);let n=0;
 add({dur:1,dr:(cx,e,u,k)=>{add_(cx,1);const a=fade(k,.1,.2);for(let i=0;i<5;i++){const q=(u*1.6+i*.2)%1,r=40+q*300;cx.globalAlpha=a*(1-q);cx.strokeStyle=i%2?'#ff7ad8':'#c060ff';cx.lineWidth=6*(1-q)+1;cx.beginPath();cx.ellipse(f.x+(R(i,Math.floor(u*20))-.5)*4,f.y-f.r,r,r*.8,0,0,TAU);cx.stroke()}cx.fillStyle='#9a8aa8';cx.globalAlpha=a;for(let i=0;i<10;i++)cx.fillRect(f.x+(R(i,1)-.5)*500,GY-20-((u*70+i*30)%160),6,5)},
  up:(dt,e)=>{if(f.st>0||f.hp<=0){e.dead=1;return}if(e.u<.08)for(const v of A.foes(f))if(Math.abs(v.x-f.x)<340){v.frz=Math.max(v.frz||0,v.boss?.3:.9);v.vy=Math.min(v.vy,-260)}every(e,dt,.12,()=>{n++;for(const v of A.foes(f))if(Math.abs(v.x-f.x)<340)A.hit(f,v,D/8*(n>=8?1.1:.95),n>=8?700:20,n>=8?.6:.05,{fx:{},_vt:'psy'},{pb:1})})}})};
H.erase=(f,s,m)=>{const D=s.T*m;lock(f,1);const e0=tgt(f);if(!e0)return;
 add({dur:1,dr:(cx,e,u,k)=>{const v=tgt(f);if(!v)return;const x=v.x,y=v.y-v.r,w=v.r*2.6*(1-Math.max(0,(u-.55)/.4)*.8),px=Math.max(6,Math.floor(w/6));cx.globalAlpha=Math.min(1,u*3)*.85;for(let gx=0;gx<6;gx++)for(let gy=0;gy<6;gy++){const q=R(gx*7+gy,Math.floor(u*14));if(q<.6){cx.fillStyle=q<.25?'#ffffff':'#d8e8ff';cx.fillRect(x-w/2+gx*w/6,y-w/2+gy*w/6,w/6-1,w/6-1)}}cx.strokeStyle='#fff';cx.lineWidth=2;cx.strokeRect(x-w/2,y-w/2,w,w);add_(cx,1);gl(cx,x,y,w*1.2,'#ffffff',.3);for(let i=0;i<8;i++)cx.fillRect(x-w+R(i,Math.floor(u*20))*w*2,y-w+R(i,8)*w*2,18,2)}});
 after(f,.1,()=>{for(const v of A.foes(f)){if(Math.abs(v.x-e0.x)<60)v.frz=Math.max(v.frz||0,v.boss?.4:.9)}});
 after(f,.95,()=>{const v=tgt(f);if(!v)return;A.hit(f,v,D,700,.8,{_vt:'void'},{pb:1,big:1});burst(v.x,v.y-v.r,'#ffffff',170,.5,{star:1});shake(16)})};
H.lotusIce=(f,s,m)=>{const D=s.T*m;lock(f,.95);const x=foeX(f);
 add({dur:1.1,dr:(cx,e,u,k)=>{const a=fade(k,.1,.25),b=Math.min(1,Math.max(0,(u-.3)/.2));add_(cx,1);cx.globalAlpha=a;ellRing(cx,x,GY-3,120,16,4,'#bfefff',a);if(b>0){for(let L=0;L<2;L++)for(let i=0;i<8;i++){const ang=-Math.PI/2+(i-3.5)*.34*(L?.7:1),len=(L?90:130)*b;cx.fillStyle=L?'#e8fbff':'#7ad0ff';cx.strokeStyle='#ffffff';cx.lineWidth=2;cx.beginPath();cx.moveTo(x,GY);cx.quadraticCurveTo(x+Math.cos(ang-.25)*len*.7,GY+Math.sin(ang-.25)*len*.7,x+Math.cos(ang)*len,GY+Math.sin(ang)*len);cx.quadraticCurveTo(x+Math.cos(ang+.25)*len*.7,GY+Math.sin(ang+.25)*len*.7,x,GY);cx.fill();cx.stroke()}}for(let i=0;i<14;i++){const q=(u*.8+i*.07)%1;cx.fillStyle='#ffffff';cx.fillRect(x+(R(i,1)-.5)*240,GY-q*200,3,3)}}});
 after(f,.5,()=>{hitAt(f,s,x,GY-60,150,200,D,650,.8,{hs:{fx:{frz:1},_vt:'ice'},big:1});shake(12);burst(x,GY-30,'#bfefff',150,.5,{star:1})})};

/* ---- stretch family ---- */
H.airPunch=(f,s,m)=>{const D=s.T*m,d=f.f;lock(f,.7);f.ic=Math.max(f.ic,.2);add({dur:.3,dr:(cx,e,u,k)=>{add_(cx,1);fistP(cx,f.x+d*(f.r+8+k*30),f.y-f.r*.8,24+k*28,d,'#ffffff','#ffd84a')}});
 after(f,.3,()=>{shake(14);mover(f,s,{x:f.x+d*f.r*1.4,y:f.y-f.r*.8,vx:d*1000,dur:.75,r:36,flat:2.2,d:D,kb:1000,st:.8,hsx:{_vt:'quake'},dr:(cx,e,u,k)=>{add_(cx,1);const a=fade(k,.05,.4);for(let i=0;i<6;i++){cx.globalAlpha=a*(1-i*.14);cx.strokeStyle=i%2?'#ffffff':'#bfe0ff';cx.lineWidth=8-i;cx.beginPath();cx.arc(e.x-d*i*26,e.y,28+i*7,d>0?-1.1:Math.PI-1.1,d>0?1.1:Math.PI+1.1);cx.stroke()}}})})};
H.pistol=(f,s,m)=>{const D=s.T*m,d=f.f;lock(f,.7);
 add({dur:.5,dr:(cx,e,u,k)=>{const ext=u<.15?u/.15:u<.28?1:Math.max(0,1-(u-.28)/.18),L=330*ext,x0=f.x+d*f.r*.7,y0=f.y-f.r*.5;if(L<4)return;cx.strokeStyle='#15101a';cx.lineWidth=15;cx.beginPath();cx.moveTo(x0,y0);cx.lineTo(x0+d*L,y0);cx.stroke();cx.strokeStyle='#f0c8a0';cx.lineWidth=10;cx.stroke();fistP(cx,x0+d*L,y0,40,d,'#f0c8a0');add_(cx,1);ringP(cx,x0+d*L,y0,12+(1-ext)*30,3,'#ffffff',ext)}});
 after(f,.15,()=>{shake(8);hitAt(f,s,f.x+d*(f.r+190),f.y-f.r*.5,170,45,D,650,.6,{hs:{_vt:'fist'},big:1})})};
H.stinger=(f,s,m)=>{const D=s.T*m,d=f.f;lock(f,.8);
 add({dur:.65,dr:(cx,e,u,k)=>{const ext=u<.15?u/.15:u<.3?1:Math.max(0,1-(u-.3)/.3),L=300*ext,x0=f.x-d*f.r*.4,y0=f.y-f.r*1.1;if(L<4)return;cx.strokeStyle='#15101a';cx.lineWidth=14;cx.lineCap='round';cx.beginPath();for(let i=0;i<=20;i++){const q=i/20,px=x0+d*L*q,py=y0-Math.sin(q*3.1)*70*ext+q*q*(f.y-f.r*.2-y0)*.5;i?cx.lineTo(px,py):cx.moveTo(px,py)}cx.stroke();cx.strokeStyle='#7a4aa8';cx.lineWidth=9;cx.stroke();const ex=x0+d*L,ey=y0+(f.y-f.r*.2-y0)*.5;cx.fillStyle='#6aff4a';cx.beginPath();cx.moveTo(ex+d*30,ey);cx.lineTo(ex,ey-8);cx.lineTo(ex,ey+8);cx.fill();for(let i=0;i<4;i++){cx.fillStyle='#8aff4a';cx.globalAlpha=.8;cx.beginPath();cx.arc(ex+d*14+(i-1.5)*8,ey+((u*60+i*14)%40),3,0,TAU);cx.fill()}}});
 after(f,.2,()=>{shake(7);const x=f.x+d*(f.r+150);const got=hitAt(f,s,x,f.y-f.r*.3,160,70,D*.5,300,.4,{hs:{_vt:'dark'}});if(got){const v=A.foes(f).sort((a,b)=>Math.abs(a.x-x)-Math.abs(b.x-x))[0];if(v)add({dur:3,dr:(cx,e,u)=>{cx.fillStyle='#8aff4a';for(let i=0;i<3;i++){cx.globalAlpha=.7;cx.beginPath();cx.arc(v.x+(i-1)*10,v.y-v.r*2-((u*50+i*16)%26),3,0,TAU);cx.fill()}},up:(dt,e)=>every(e,dt,.3,()=>A.hit(f,v,D*.05,0,0,{_vt:'dark'},{dot:1,col:'#8aff4a'}))})}})};
H.roseWhip=(f,s,m)=>{const D=s.T*m,d=f.f;lock(f,.8);
 for(let i=0;i<2;i++)after(f,.1+i*.28,()=>{shake(6);const sw=i?-1:1;add({dur:.34,dr:(cx,e,u,k)=>{const q=u/.34,x0=f.x+d*f.r*.6,y0=f.y-f.r*.8;const a0=sw*(-2.0+q*3.6);cx.globalAlpha=1-Math.max(0,q-.7)/.3;cx.strokeStyle='#15101a';cx.lineWidth=10;cx.beginPath();for(let j=0;j<=18;j++){const p=j/18,ang=a0*(d>0?1:-1)*1-sw*.2*(1-p),px=x0+d*Math.cos(a0*.9-.2)*p*300*(.6+.4*Math.sin(p*3)),py=y0+Math.sin(a0*.9-.2)*p*160+Math.sin(p*9+u*30)*5;j?cx.lineTo(px,py):cx.moveTo(px,py)}cx.stroke();cx.strokeStyle='#d02a6a';cx.lineWidth=6;cx.stroke();for(let j=1;j<10;j++){const p=j/10,px=x0+d*Math.cos(a0*.9-.2)*p*300*(.6+.4*Math.sin(p*3)),py=y0+Math.sin(a0*.9-.2)*p*160;cx.fillStyle='#6aff9a';cx.beginPath();cx.moveTo(px,py-8);cx.lineTo(px+4,py);cx.lineTo(px,py+8);cx.fill()}add_(cx,1);for(let j=0;j<6;j++)leaf(cx,x0+d*(80+R(j,1)*220),y0+(R(j,2)-.3)*100,7,u*5+j,'#ff9ac8')}});
  hitAt(f,s,f.x+d*(f.r+170),f.y-f.r*.5,170,80,D/2*(i?1.1:.9),i?600:140,i?.6:.2,{hs:{_vt:'petal'}})})};
H.chain=(f,s,m)=>{const D=s.T*m,d=f.f;lock(f,1);let tx=0;
 add({dur:.55,dr:(cx,e,u,k)=>{const ext=u<.2?u/.2:Math.max(0,1-(u-.25)/.3),x0=f.x+d*f.r,y0=f.y-f.r*.5,e2=tgt(f),L=(e2?Math.min(400,Math.abs(e2.x-f.x)):300)*ext;cx.strokeStyle='#8a8a9a';cx.lineWidth=4;cx.setLineDash([9,5]);cx.beginPath();cx.moveTo(x0,y0);cx.lineTo(x0+d*L,y0);cx.stroke();cx.setLineDash([]);cx.fillStyle='#3a3a48';cx.beginPath();cx.arc(x0+d*L,y0,10,0,TAU);cx.fill();cx.strokeStyle='#fff';cx.lineWidth=2;cx.stroke()}});
 after(f,.2,()=>{const v=tgt(f);if(!v)return;A.hit(f,v,D*.3,0,.5,{_vt:'blade'},{pb:1});v.vx=-sg(v.x-f.x)*-1*Math.min(900,Math.abs(v.x-f.x)*7)*-1;v.vx=sg(f.x-v.x)*Math.min(900,Math.abs(v.x-f.x)*6);after(f,.35,()=>{const w=tgt(f);if(!w)return;f.f=sg(w.x-f.x)||f.f;add({x:w.x,y:w.y-w.r,dur:.35,dr:(cx,e,u,k)=>{add_(cx,1);const q=1-k;slashLine(cx,e.x,e.y,90,-.7,12,'#ffffff',q);slashLine(cx,e.x,e.y,90,.4,9,'#b0b0ff',q)}});A.hit(f,w,D*.7,700,.7,{_vt:'blade'},{pb:1,big:1});shake(11)})})};
H.texas=(f,s,m)=>{const D=s.T*m,d=f.f;lock(f,.9);add({dur:.45,dr:(cx,e,u,k)=>{add_(cx,1);gl(cx,f.x+d*f.r,f.y-f.r*1.6,40*k+16,'#ffffff',.8);fistP(cx,f.x+d*(f.r-6),f.y-f.r*1.5-18*(1-k),30+k*16,d,'#f0d0b0','#15101a')}});
 after(f,.45,()=>{shake(24);A.G.fl=Math.max(A.G.fl||0,.5);add({dur:.6,dr:(cx,e,u,k)=>{const q=1-k;add_(cx,1);cx.globalAlpha=q;const x=f.x+d*f.r,y=f.y-f.r*.7;for(let i=0;i<14;i++){const a=(i/13-.5)*1.5,L=380*Math.min(1,u/.12);cx.strokeStyle=i%2?'#ffffff':'#4a8aff';cx.lineWidth=7*q+1;cx.beginPath();cx.moveTo(x+d*50,y);cx.lineTo(x+d*Math.cos(a)*L,y+Math.sin(a)*L*.7);cx.stroke()}cx.fillStyle='#fff';star(cx,x+d*70,y,40,130*q,10,u);cx.fill()}});
  hitAt(f,s,f.x+d*(f.r+190),f.y-f.r*.5,230,140,D,1100,.9,{hs:{_vt:'fist'},big:1})})};

/* ---- flurry family ---- */
H.spinSlash=(f,s,m)=>runner(f,s,m,{dur:.65,sp:300,tk:.09,n:7,reach:0,rx:105,ry:90,kb:100,kbL:750,hs:{_vt:'blade'},dr:(cx,u,k,d)=>{const x=f.x,y=f.y-f.r;for(let b=0;b<3;b++){const ang=u*28+b*TAU/3;cx.save();cx.translate(x,y);cx.rotate(ang);cx.globalAlpha=.9;cx.strokeStyle='#ffffff';cx.lineWidth=5;cx.beginPath();cx.arc(0,0,f.r+60,0,.9);cx.stroke();cx.fillStyle='#dfe6ee';cx.beginPath();cx.moveTo(f.r+62,0);cx.lineTo(f.r+20,-6);cx.lineTo(f.r+20,6);cx.fill();cx.restore()}cx.globalAlpha=.4;cx.strokeStyle='#c8d0d8';cx.lineWidth=1.5;for(let i=0;i<4;i++){cx.beginPath();cx.moveTo(x,y);cx.lineTo(x+Math.cos(u*6+i*1.6)*150,12);cx.stroke()}}});
H.ora=(f,s,m)=>{const D=s.T*m,d=f.f;lock(f,.95);let n=0;
 add({dur:.9,dr:(cx,e,u,k)=>{add_(cx,1);const a=fade(k,.1,.2),x=f.x+d*(f.r+26),y=f.y-f.r;cx.globalAlpha=a*.35;cx.fillStyle='#8a5aff';cx.beginPath();cx.ellipse(f.x-d*10,y-20,f.r*1.3,f.r*1.9,0,0,TAU);cx.fill();cx.globalAlpha=a;for(let i=0;i<7;i++){const q=R(i,Math.floor(u*22));fistP(cx,x+d*(q*48),y+(R(i,3)-.5)*90,28+q*12,d,i%2?'#b890ff':'#8a5aff','#2a1a5a')}text(cx,'ORA!',x+d*80,y-70-(u*80)%40,22,'#fff',a,(R(Math.floor(u*8),2)-.5)*.3)},
  up:(dt,e)=>{if(f.st>0||f.hp<=0){e.dead=1;return}every(e,dt,.07,()=>{n++;const last=n>=12;const v=tgt(f);if(v&&Math.abs(v.x-f.x)<150)f.x=cl(f.x+sg(v.x-f.x)*Math.min(60,Math.abs(v.x-f.x)-90),30,VW-30);hitAt(f,s,f.x+d*120,f.y-f.r,110,90,D/12*(last?1.3:.97),last?800:70,last?.7:.07,{hs:{_vt:'fist'}});shake(last?14:3)})}})};
H.hokuto=(f,s,m)=>{const D=s.T*m;lock(f,1.1);let n=0;
 add({dur:1,dr:(cx,e,u,k)=>{const v=tgt(f);if(!v)return;add_(cx,1);const a=fade(k,.1,.2),x=v.x,y=v.y-v.r;cx.globalAlpha=a;for(let i=0;i<14;i++){const q=Math.floor(u*24);cx.fillStyle='#8ad0ff';star(cx,x+(R(i,1)-.5)*v.r*1.8,y+(R(i,2)-.5)*v.r*1.8,2,5+(i%3)*2,4,i);cx.fill()}for(let i=0;i<5;i++){const q=R(i,Math.floor(u*28));cx.strokeStyle='#ffffff';cx.lineWidth=3;cx.beginPath();cx.moveTo(x-d0(f)*(40+q*90),y+(R(i,4)-.5)*70);cx.lineTo(x-d0(f)*(10),y+(R(i,5)-.5)*40);cx.stroke()}text(cx,n<11?'ATATATATA!':'HOUWATA!',x,y-v.r-24-(u*40)%16,22,'#8ad0ff',a)},
  up:(dt,e)=>{if(f.st>0||f.hp<=0){e.dead=1;return}every(e,dt,.065,()=>{n++;const v=tgt(f);if(!v)return;if(Math.abs(v.x-f.x)>110)f.x=cl(f.x+sg(v.x-f.x)*50,30,VW-30);f.f=sg(v.x-f.x)||f.f;if(n<=13)A.hit(f,v,D*.05,40,.07,{_vt:'fist'},{pb:1});if(n===16){v.frz=Math.max(v.frz||0,.4)}});if(e.u>.9&&!e.fin){e.fin=1;const v=tgt(f);if(v){A.hit(f,v,D*.35,900,.9,{_vt:'fist'},{pb:1,big:1});burst(v.x,v.y-v.r,'#8ad0ff',160,.5,{star:1});shake(16)}}}})};
const d0=f=>f.f;
H.divergent=(f,s,m)=>{const D=s.T*m,d=f.f;lock(f,.8);f.ic=Math.max(f.ic,.2);const e0=tgt(f);if(!e0)return;
 after(f,.1,()=>{const v=tgt(f);if(!v)return;warpTo(f,v.x-sg(v.x-f.x)*60,sg(v.x-f.x));A.hit(f,v,D*.3,150,.4,{_vt:'fist'},{pb:1});const x=v.x,y=v.y-v.r;burst(x,y,'#b070ff',60,.3);
  add({dur:.8,dr:(cx,e,u,k)=>{if(u>.35&&u<.55){add_(cx,1);const q=1-(u-.35)/.2;cx.globalAlpha=q;cx.fillStyle='#000';cx.beginPath();cx.arc(x,y,60*q+10,0,TAU);cx.fill();cx.strokeStyle='#ff2a4a';cx.lineWidth=4;cx.stroke();for(let i=0;i<8;i++){cx.strokeStyle=i%2?'#ffffff':'#1a1a1a';cx.lineWidth=3;cx.beginPath();const a=i*.8+u*3;cx.moveTo(x,y);cx.lineTo(x+Math.cos(a)*(90+R(i,1)*40),y+Math.sin(a)*(90+R(i,2)*40));cx.stroke()}}if(u<.35){ringP(cx,x,y,16+u*100,3,'#b070ff',1-u/.35)}}});
  after(f,.4,()=>{const w=tgt(f);if(!w)return;A.hit(f,w,D*.7,800,.8,{_vt:'fist'},{pb:1,big:1});shake(16);A.G.fl=Math.max(A.G.fl||0,.3);A.pt(w.x,w.y-w.r,'#ff2a4a',12,320,.4)})})};
H.lifeShot=(f,s,m)=>{const D=s.T*m;lock(f,.95);let n=0;
 add({dur:.9,dr:(cx,e,u,k)=>{const v=tgt(f);if(!v)return;add_(cx,0);const a=fade(k,.1,.25),x=v.x,y=v.y-v.r;cx.globalAlpha=a;for(let i=0;i<12;i++){const g=Math.min(1,Math.max(0,(u-i*.045)/.2)),ang=-Math.PI/2+(i-5.5)*.28,len=(36+R(i,1)*40)*g;cx.strokeStyle='#6aa83a';cx.lineWidth=3;cx.beginPath();cx.moveTo(x+(i-5.5)*7,y+v.r*.5);cx.quadraticCurveTo(x+(i-5.5)*7+Math.cos(ang)*len*.5,y+v.r*.5+Math.sin(ang)*len*.5+8,x+(i-5.5)*7+Math.cos(ang)*len,y+v.r*.5+Math.sin(ang)*len);cx.stroke();leaf(cx,x+(i-5.5)*7+Math.cos(ang)*len,y+v.r*.5+Math.sin(ang)*len,9*g,ang,i%2?'#ffd84a':'#8aff4a')}add_(cx,1);gl(cx,x,y,70,'#ffd84a',a*.3)},
  up:(dt,e)=>{if(f.st>0||f.hp<=0){e.dead=1;return}every(e,dt,.07,()=>{n++;const v=tgt(f);if(!v)return;if(Math.abs(v.x-f.x)>110)f.x=cl(f.x+sg(v.x-f.x)*50,30,VW-30);f.f=sg(v.x-f.x)||f.f;const last=n>=10;A.hit(f,v,D/10*(last?1.5:.95),last?800:60,last?.7:.07,{ls:.25,_vt:'gold'},{pb:1});if(last)shake(12)})}})};

/* ---- two more specials ---- */
H.burning=(f,s,m)=>{const D=s.T*m,d=f.f,hx=hand(f),hs={fx:{bn:2,bc:'#ffb040'},_vt:'fire'};lock(f,.75);
 add({dur:.35,dr:(cx,e,u,k)=>{add_(cx,1);flameBall(cx,f.x+d*(f.r+14),f.y-f.r*.8,8+k*22,u,'#ffb040','#fff0a0')}});
 after(f,.35,()=>mover(f,s,{x:hx.x+d*20,y:hx.y,vx:d*520,dur:1.5,r:36,d:D*.55,kb:600,st:.5,stop:1,hsx:hs,
  fn:(e,dt)=>{const v=tgt(f);if(v){const ty=v.y-v.r;e.vy+=(ty-e.y)*7*dt;e.vy*=.96}},
  dr:(cx,e,u)=>{add_(cx,1);flameBall(cx,e.x,e.y,36,u,'#ffb040','#fff0a0');for(let i=0;i<5;i++)flameBall(cx,e.x-d*(i+1)*24,e.y-e.vy*.02*(i+1),26-i*4,u+i,'#ff7a1f','#ffd84a')},
  end:e=>{const x=e.x;burst(x,e.y,'#ffb040',180,.5,{star:1});shake(13);hitAt(f,s,x,e.y,170,170,D*.45,700,.6,{hs,big:1});add({x,dur:.6,dr:(cx,e2,u,k)=>{add_(cx,1);cx.globalAlpha=1-k;for(let i=0;i<12;i++){const a=i*TAU/12;drop(cx,x+Math.cos(a)*(20+u*170),e.y+Math.sin(a)*(20+u*170),40*(1-k)+8,8,a,i%2?'#ffd84a':'#ff7a1f')}}})}}))};
H.rockFist=(f,s,m)=>{const D=s.T*m,d=f.f;lock(f,.95);const x=ahead(f,230);
 add({dur:.95,dr:(cx,e,u,k)=>{const g=Math.min(1,u/.3),sl=u>.5?Math.max(0,1-(u-.5)/.4):1,sz=130*g,y=u<.5?GY-sz*.5-(1-Math.min(1,u/.5))*150*0+0:GY-sz*.5;cx.globalAlpha=sl;cx.save();cx.translate(x,y-(u<.3?(1-g)*90:0));cx.scale(d,1);cx.fillStyle='#8a8a92';cx.strokeStyle='#2a2a32';cx.lineWidth=5;cx.beginPath();cx.moveTo(-sz*.5,sz*.5);cx.lineTo(-sz*.55,-sz*.2);cx.lineTo(-sz*.2,-sz*.5);cx.lineTo(sz*.45,-sz*.4);cx.lineTo(sz*.55,sz*.1);cx.lineTo(sz*.35,sz*.5);cx.closePath();cx.fill();cx.stroke();cx.strokeStyle='#4a4a52';cx.lineWidth=3;for(let i=0;i<3;i++){cx.beginPath();cx.moveTo(-sz*.3+i*sz*.05,-sz*.35+i*sz*.3);cx.lineTo(sz*.35,-sz*.2+i*sz*.3);cx.stroke()}for(let i=0;i<4;i++){cx.beginPath();cx.moveTo(sz*.55-i*sz*.0,-sz*.3+i*sz*.2);cx.lineTo(sz*.15,-sz*.3+i*sz*.2);cx.stroke()}cx.fillStyle='#b8b8c0';cx.beginPath();cx.moveTo(-sz*.3,-sz*.3);cx.lineTo(sz*.2,-sz*.38);cx.lineTo(sz*.25,-sz*.15);cx.lineTo(-sz*.25,-sz*.1);cx.fill();cx.restore();cx.globalAlpha=1}});
 after(f,.35,()=>{hitAt(f,s,x,GY-60,130,170,D,800,.8,{hs:{_vt:'quake'},big:1});shake(18);ground(x,'#c8a060',140,.6);A.pt(x,GY,'#c8a060',18,320,.6);A.pt(x,GY-60,'#8a8a92',12,300,.6)})};

/* ======================= PART 2D (v14): OWN SPECIALS FOR THE REST OF THE ROSTER ======================= */
/* builders: volley = many shots, strikes = timed hits on the foe / ground, flurry = fast melee barrage */
const toward=(h,t,sp,sa=0)=>{const a=Math.atan2(t.y-h.y,t.x-h.x)+sa;return{vx:Math.cos(a)*sp,vy:Math.sin(a)*sp,a}};
const aimOf=f=>{const t=tgt(f);return t?{x:t.x,y:t.y-t.r}:{x:f.x+f.f*400,y:f.y-f.r}};
const swordP=(cx,x,y,L,W,ang,c1,c2)=>{cx.save();cx.translate(x,y);cx.rotate(ang);cx.fillStyle=c1;cx.beginPath();cx.moveTo(0,-W);cx.lineTo(L*.86,-W*.8);cx.lineTo(L,0);cx.lineTo(L*.86,W*.8);cx.lineTo(0,W);cx.closePath();cx.fill();cx.strokeStyle=c2;cx.lineWidth=2;cx.stroke();cx.fillStyle=c2;cx.fillRect(-W*.3,-W*2.2,W*.8,W*4.4);cx.fillRect(-W*3.2,-W*.45,W*3,W*.9);cx.restore()};
function volley(f,s,m,o){const D=s.T*m,d=f.f,ch=o.ch||.3;lock(f,ch+o.n*o.gap+.3);
 if(o.charge)add({dur:ch,dr:(cx,e,u,k)=>{add_(cx,1);o.charge(cx,f.x+d*(f.r+14),f.y-f.r*.8,u,k,d)}});
 for(let i=0;i<o.n;i++)after(f,ch+i*o.gap,()=>{const h=hand(f),tg=aimOf(f),p=o.mk(i,h,d,tg);if(o.each)o.each(i,h,d);mover(f,s,Object.assign({x:h.x,y:h.y,dur:1.4,r:16,d:D/o.n,kb:200,st:.2,hsx:o.hs,stop:1},p))})}
function strikes(f,s,m,o){const D=s.T*m,d=f.f,t0=o.t0||.3;lock(f,o.lk||.9);
 if(o.pre)add({dur:t0,dr:(cx,e,u,k)=>{add_(cx,1);o.pre(cx,f,u,k,d)}});
 for(let i=0;i<o.n;i++)after(f,t0+i*(o.gap||.15),()=>{const t=tgt(f),last=i===o.n-1,x=o.at?o.at(i,f,t,d):(t?t.x:ahead(f,260));
  if(o.on)o.on(t,i,x);const du=typeof o.dur==='function'?o.dur(i):(o.dur||.5);
  add({x,i,dur:du,dr:(cx,e,u,k)=>{add_(cx,1);o.dr(cx,e,u,k,d,f)}});
  after(f,o.delay==null?.15:o.delay,()=>{const w=o.w?o.w[i]:1/o.n;hitAt(f,s,x,o.hy||GY-70,o.rx,o.ry||120,D*w,last?o.kbL:(o.kb||80),last?.7:.15,{hs:o.hs,big:last});if(o.fx)o.fx(x,i,last);shake(last?12:4)})})}
function flurry(f,s,m,o){const D=s.T*m,d=f.f;lock(f,o.n*o.gap+.5);
 for(let i=0;i<o.n;i++)after(f,(o.t0||.15)+i*o.gap,()=>{const last=i===o.n-1,y=f.y-f.r+(R(i,3)-.5)*o.sp;if(o.step)f.x=cl(f.x+d*o.step,30,VW-30);const x=f.x+d*o.reach;
  add({dur:o.dur||.22,dr:(cx,e,u,k)=>{add_(cx,1);o.dr(cx,f,x,y,u,k,d,i,last)}});
  hitAt(f,s,x,y,o.rx,o.ry||70,D*(last?o.lw:(1-o.lw)/(o.n-1)),last?o.kbL:o.kb,last?.7:.1,{hs:o.hs,big:last});A.pt(x,y,o.col,3,200,.25);if(last){shake(12);if(o.fin)o.fin(x,y,d)}})}

/* GLACIO - three Ice-Make lances in a spread, each freezes */
H.iceLance=(f,s,m)=>volley(f,s,m,{n:3,gap:.16,ch:.35,hs:{fx:{frz:.5,fc:'#bfefff'},_vt:'ice'},
 charge:(cx,x,y,u,k)=>{gl(cx,x,y,30+k*30,'#9ae8ff',.8);cx.strokeStyle='#e8fbff';cx.lineWidth=2;for(let i=0;i<5;i++){const a=u*3+i*TAU/5;cx.beginPath();cx.moveTo(x+Math.cos(a)*40*(1-k),y+Math.sin(a)*40*(1-k));cx.lineTo(x,y);cx.stroke()}snow(cx,x,y,16+k*16,'#fff',u*3)},
 mk:(i,h,d,tg)=>{const y0=h.y-30+i*30;return Object.assign(toward({x:h.x,y:y0},tg,900,(i-1)*.12),{y:y0,r:20,dur:1.1,dr:(cx,e)=>{add_(cx,1);const a=Math.atan2(e.vy,e.vx);gl(cx,e.x,e.y,50,'#9ae8ff',.4);add_(cx,0);shard(cx,e.x,e.y,70,10,a,'#bfefff','#fff');shard(cx,e.x-Math.cos(a)*40,e.y-Math.sin(a)*40,40,5,a,'#7ad0ff')}})}});

/* NULL - a slow gravity orb that drags foes in, then implodes */
H.blueOrb=(f,s,m)=>{const D=s.T*m,d=f.f,hs={_vt:'void'};lock(f,.9);
 add({dur:.4,dr:(cx,e,u,k)=>{add_(cx,1);const x=f.x+d*(f.r+16),y=f.y-f.r*.8;gl(cx,x,y,16+k*26,'#3a8aff',.9);ringP(cx,x,y,40*(1-k)+6,3,'#9ad0ff',1-k)}});
 after(f,.4,()=>{const h=hand(f);mover(f,s,{x:h.x,y:h.y,vx:d*300,dur:1.5,r:36,d:D*.05,kb:0,st:.1,tk:.12,multi:1,hsx:hs,
  fn:e=>{for(const v of A.foes(f)){const dx=e.x-v.x;if(Math.abs(dx)<320&&Math.abs(dx)>10)v.vx=sg(dx)*Math.min(640,260+Math.abs(dx)*2)}},
  dr:(cx,e,u)=>{add_(cx,1);gl(cx,e.x,e.y,110,'#3a8aff',.5);for(let i=0;i<3;i++)ellRing(cx,e.x,e.y,44-i*8,16+i*6,2.5,'#9ad0ff',.8);for(let i=0;i<14;i++){const a=u*6+i*TAU/14,r=70-((u*60+i*9)%60);cx.fillStyle='#cfe8ff';cx.fillRect(e.x+Math.cos(a)*r,e.y+Math.sin(a)*r*.7,3,3)}cx.fillStyle='#e8f4ff';cx.beginPath();cx.arc(e.x,e.y,15,0,TAU);cx.fill();gl(cx,e.x,e.y,36,'#ffffff',.9)},
  end:e=>{burst(e.x,e.y,'#3a8aff',200,.5,{star:1});shake(10);hitAt(f,s,e.x,e.y,170,170,D*.35,800,.6,{hs,big:1})}})})};

/* MIMIC - a giant sword falls from the sky and cleaves the ground ahead */
H.exterminate=(f,s,m)=>strikes(f,s,m,{n:1,t0:.55,delay:.2,lk:1.15,at:(i,f)=>ahead(f,200),rx:170,ry:230,hy:GY-110,kbL:950,hs:{_vt:'blade'},dur:.55,
 pre:(cx,f,u,k,d)=>{const x=f.x+d*50,y=f.y-f.r-40-k*60;gl(cx,x,y-60,60+k*50,'#ff6a3a',.5);add_(cx,0);swordP(cx,x,y,40+k*120,6+k*6,-Math.PI/2,'#d8d8e8','#6a3a2a')},
 dr:(cx,e,u,k)=>{const x=e.x,y=GY-10-Math.max(0,1-u/.2)*480;gl(cx,x,y-130,170,'#ff8a4a',.4);add_(cx,0);swordP(cx,x,y-270,280,22,Math.PI/2,'#e8e8f4','#4a2a1a');add_(cx,1);if(u>.2){const q=Math.min(1,(u-.2)/.35);ringP(cx,x,GY-8,40+q*190,6*(1-q)+1,'#ffb080',1-q);ground(x,'#ffb080',160,.4)}}});

/* CHAOS - a sand wave rolls along the ground and closes a coffin on the first foe it touches */
H.sandCoffin=(f,s,m)=>{const D=s.T*m,d=f.f,hs={_vt:'sand'};lock(f,.95);
 add({dur:.35,dr:(cx,e,u,k)=>{add_(cx,1);const x=f.x+d*(f.r+14),y=f.y-f.r*.6;gl(cx,x,y,24+k*20,'#e0bd7a',.7);spiral(cx,x,y,10+k*22,u,1.5,'#f4dca0',2)}});
 after(f,.35,()=>{mover(f,s,{x:f.x+d*f.r,y:GY-24,vx:d*620,dur:1.1,r:46,flat:1.4,d:D*.2,kb:0,st:.3,stop:1,hsx:hs,
  dr:(cx,e,u)=>{add_(cx,0);for(let i=0;i<9;i++){const q=i/9,px=e.x-d*q*140,h=44*(1-q*.6)*(1+.2*Math.sin(u*14+i));cx.fillStyle=i%2?'#c8a060':'#e0bd7a';cx.beginPath();cx.moveTo(px-26,GY);cx.quadraticCurveTo(px,GY-h*1.4,px+26,GY);cx.fill()}for(let i=0;i<14;i++){cx.fillStyle='#e8c888';cx.fillRect(e.x-d*R(i,2)*160,GY-R(i,Math.floor(u*16))*70,3,3)}},
  onHit:(e,v)=>{v.frz=Math.max(v.frz||0,1.05);const vx=v.x;add({x:vx,dur:1.05,dr:(cx,e2,u,k)=>{const w=Math.min(1,u/.35);add_(cx,0);cx.fillStyle='#d8b070';cx.strokeStyle='#7a5a28';cx.lineWidth=4;cx.beginPath();cx.moveTo(vx-34,GY);cx.lineTo(vx-34,GY-140*w);cx.lineTo(vx,GY-165*w);cx.lineTo(vx+34,GY-140*w);cx.lineTo(vx+34,GY);cx.closePath();cx.fill();cx.stroke();cx.strokeStyle='#7a5a28';cx.beginPath();cx.moveTo(vx-18,GY-100*w);cx.lineTo(vx+18,GY-100*w);cx.moveTo(vx,GY-120*w);cx.lineTo(vx,GY-70*w);cx.stroke();add_(cx,1);for(let i=0;i<10;i++){cx.fillStyle='#f4dca0';cx.fillRect(vx+(R(i,1)-.5)*90,GY-R(i,Math.floor(u*14))*150,3,3)}},
   end:()=>{hitAt(f,s,vx,GY-80,90,120,D*.75,700,.8,{hs,big:1});burst(vx,GY-80,'#e0bd7a',160,.5,{star:1});shake(12)}})}})})};

/* VALKYRIE - a ring of swords spins around her, then the whole wheel flies at the foe */
H.heavenWheel=(f,s,m)=>volley(f,s,m,{n:7,gap:.07,ch:.5,hs:{_vt:'blade'},
 charge:(cx,x,y,u,k,d)=>{const X=f.x,Y=f.y-f.r;gl(cx,X,Y,70,'#bfe0ff',.35);ringP(cx,X,Y,58,2,'#e8f4ff',.7);add_(cx,0);for(let i=0;i<7;i++){const a=u*7+i*TAU/7;swordP(cx,X+Math.cos(a)*58,Y+Math.sin(a)*58,34,5,a,'#e8f0ff','#8aa0d0')}},
 mk:(i,h,d,tg)=>Object.assign(toward(h,tg,1050,(i-3)*.08),{r:18,dur:1.2,dr:(cx,e)=>{const a=Math.atan2(e.vy,e.vx);add_(cx,1);gl(cx,e.x,e.y,44,'#9ac8ff',.45);ringP(cx,e.x,e.y,22,2,'#fff',.5);add_(cx,0);swordP(cx,e.x-Math.cos(a)*22,e.y-Math.sin(a)*22,54,7,a,'#f0f6ff','#7a90c8')}})});

/* REAPER - Full Counter: invulnerable stance, whoever steps in gets hit back with doubled force */
H.fullCounter=(f,s,m)=>{const D=s.T*m,d=f.f;lock(f,1.1);f.ic=Math.max(f.ic,.95);let fired=0;
 add({dur:.95,dr:(cx,e,u,k)=>{const a=fade(k,.1,.2),x=f.x,y=f.y-f.r;add_(cx,1);cx.globalAlpha=a;gl(cx,x,y,110,'#b040ff',.4);rune(cx,x,y,70,u*2,'#d070ff',6,3);ringP(cx,x,y,90+Math.sin(u*10)*4,3,'#ff40a0',.6);cx.fillStyle='#fff';star(cx,x,y,4,16,4,u*4);cx.fill()},
  up:(dt,e)=>{if(f.hp<=0||f.st>0){e.dead=1;return}if(fired)return;for(const v of A.foes(f)){if(Math.abs(v.x-f.x)<v.r+f.r+130){fired=1;const hs={_vt:'dark',fx:{bn:1,bc:'#b040ff'}};hitAt(f,s,f.x,f.y-f.r,260,150,D,1100,.9,{hs,big:1});burst(f.x,f.y-f.r,'#d070ff',250,.55,{star:1});shake(16);e.dur=e.u+.22;add({x:f.x,y:f.y-f.r,dur:.4,dr:(cx,e2,u2,k2)=>{const q=1-k2;add_(cx,1);slashLine(cx,e2.x,e2.y,170,-.6,12,'#d070ff',q);slashLine(cx,e2.x,e2.y,170,.6,12,'#ffffff',q)}});break}}},
  end:()=>{if(!fired)hitAt(f,s,f.x,f.y-f.r,200,120,D*.3,500,.4,{hs:{_vt:'dark'}})}})};

/* AQUA - a slowly turning water galaxy that grinds through foes */
H.nebula=(f,s,m)=>{const D=s.T*m,d=f.f,hs={_vt:'water',fx:{sl:.7}};lock(f,.9);
 add({dur:.45,dr:(cx,e,u,k)=>{add_(cx,1);const x=f.x+d*(f.r+20),y=f.y-f.r*.9;gl(cx,x,y,20+k*24,'#4ac8ff',.8);spiral(cx,x,y,10+k*28,u,1.6,'#bfefff',2)}});
 after(f,.45,()=>{const h=hand(f);mover(f,s,{x:h.x,y:h.y,vx:d*250,dur:2.1,r:84,flat:1.1,d:D*.07,kb:90,st:.1,tk:.14,multi:1,hsx:hs,
  dr:(cx,e,u)=>{add_(cx,1);gl(cx,e.x,e.y,150,'#2a7aff',.4);for(let a=0;a<3;a++)spiral(cx,e.x,e.y,78,u*(a%2?-1:1)+a*2.1,1.5,a%2?'#4ac8ff':'#a8e8ff',4);for(let i=0;i<22;i++){const g=u*3+i*TAU/22,r=30+(i%5)*13;cx.fillStyle=i%3?'#e8fbff':'#7ad0ff';cx.beginPath();cx.arc(e.x+Math.cos(g+i)*r,e.y+Math.sin(g+i)*r*.8,2+i%3,0,TAU);cx.fill()}gl(cx,e.x,e.y,28,'#ffffff',.8)},
  end:e=>burst(e.x,e.y,'#4ac8ff',150,.4)})})};

/* TESLA - El Thor: three rune circles open on the ground under the foe, then sky lightning drops */
H.elThor=(f,s,m)=>strikes(f,s,m,{n:3,t0:.4,gap:.3,delay:.32,lk:1.5,rx:90,ry:260,hy:GY-160,w:[.25,.3,.45],kb:120,kbL:850,hs:{_vt:'elec'},dur:.7,
 at:(i,f,t,d)=>(t?t.x:ahead(f,250))+(i===2?0:(i-.5)*50),
 pre:(cx,f,u,k)=>{gl(cx,f.x,f.y-f.r*2,40+k*30,'#ffe84a',.7);for(let i=0;i<3;i++){const a=u*14+i*2;cx.strokeStyle='#fff6a0';cx.lineWidth=2;cx.beginPath();cx.moveTo(f.x,f.y-f.r*2);cx.lineTo(f.x+Math.cos(a)*50,f.y-f.r*2+Math.sin(a)*50);cx.stroke()}},
 dr:(cx,e,u,k)=>{const x=e.x;ellRing(cx,x,GY-4,70*Math.min(1,u/.3),14,3,'#ffe84a',.8);if(u>.32){const q=(u-.32)/.38;bolt(cx,x,-20,x,GY,u,'#ffe84a',16*(1-q)+3,e.i,26);gl(cx,x,GY-60,120*(1-q),'#ffe84a',1-q)}},
 fx:(x,i,last)=>burst(x,GY-80,'#ffe84a',last?200:120,.4,{star:last})});

/* BOMBER - three exploding clay birds lobbed in an arc, each lands and detonates */
H.clayBirds=(f,s,m)=>volley(f,s,m,{n:3,gap:.14,ch:.3,hs:{_vt:'blast'},charge:(cx,x,y,u,k)=>{gl(cx,x,y,18+k*14,'#fff6e0',.6);ringP(cx,x,y,22,2,'#ffffff',.6)},
 mk:(i,h,d,tg)=>{const T=.84,tx=tg.x+(i-1)*70;return{vx:(tx-h.x)/T,vy:-380,ay:900,r:14,d:1,dur:1.6,gnd:1,gndEnd:1,stop:0,
  end:e=>{const x=e.x;burst(x,GY-20,'#ffd84a',130,.45,{star:1});shake(7);ground(x,'#ffb040',100,.4);hitAt(f,s,x,GY-40,120,110,s.T*m/3,520,.45,{hs:{_vt:'blast',fx:{bn:1}},big:i===2})},
  dr:(cx,e,u)=>{add_(cx,0);const fl=Math.sin(u*28)*8;cx.fillStyle='#fff6e6';cx.strokeStyle='#8a7a5a';cx.lineWidth=2;cx.beginPath();cx.ellipse(e.x,e.y,13,9,0,0,TAU);cx.fill();cx.stroke();cx.beginPath();cx.moveTo(e.x-4,e.y-3);cx.lineTo(e.x-16,e.y-18-fl);cx.lineTo(e.x+6,e.y-6);cx.fill();cx.stroke();cx.fillStyle='#ffb040';cx.beginPath();cx.moveTo(e.x+11*d,e.y);cx.lineTo(e.x+20*d,e.y+2);cx.lineTo(e.x+11*d,e.y+4);cx.fill();cx.fillStyle='#000';cx.fillRect(e.x+6*d,e.y-4,3,3);add_(cx,1);gl(cx,e.x,e.y,22,'#ffd84a',.4)}}}});

/* PRISM - a fan of seven spinning jade magatama */
H.magatama=(f,s,m)=>volley(f,s,m,{n:7,gap:.06,ch:.3,hs:{_vt:'gold'},charge:(cx,x,y,u,k)=>{gl(cx,x,y,22+k*20,'#5affc8',.8);for(let i=0;i<3;i++)ringP(cx,x,y,16+i*9+k*8,2,'#d8fff0',.6)},
 mk:(i,h,d,tg)=>Object.assign(toward(h,tg,720,(i-3)*.1),{r:17,dur:1.3,dr:(cx,e,u)=>{add_(cx,1);gl(cx,e.x,e.y,38,'#5affc8',.5);cx.save();cx.translate(e.x,e.y);cx.rotate(u*10+i);cx.fillStyle='#7affd8';cx.strokeStyle='#e8fff6';cx.lineWidth=2;cx.beginPath();cx.arc(0,0,11,0,TAU);cx.fill();cx.beginPath();cx.moveTo(0,-11);cx.quadraticCurveTo(24,-12,18,12);cx.quadraticCurveTo(14,-2,0,2);cx.fill();cx.stroke();cx.fillStyle='#fff';cx.beginPath();cx.arc(0,0,4,0,TAU);cx.fill();cx.restore()}})});

/* TITAN - a steaming Titan fist smashes down twice, shockwave on landing */
H.titanSmash=(f,s,m)=>strikes(f,s,m,{n:2,t0:.55,gap:.28,delay:.12,lk:1.3,rx:170,ry:200,hy:GY-90,w:[.4,.6],kb:300,kbL:950,hs:{_vt:'quake'},dur:.5,
 at:(i,f,t,d)=>ahead(f,150+i*70),
 pre:(cx,f,u,k,d)=>{gl(cx,f.x,f.y-f.r,60+k*60,'#ffd84a',.6);for(let i=0;i<4;i++)bolt(cx,f.x,f.y-f.r*2,f.x+Math.cos(u*9+i*1.6)*90,f.y-f.r+Math.sin(u*9+i*1.6)*70,u,'#ffd84a',3,i,12)},
 dr:(cx,e,u,k,d)=>{const q=Math.min(1,u/.12),x=e.x,y=GY-130-(1-q)*260;add_(cx,0);cx.save();cx.translate(x-d*(1-q)*140,y);cx.scale(d,1);cx.fillStyle='#e0a888';cx.strokeStyle='#7a3020';cx.lineWidth=5;cx.beginPath();cx.rect(-70,-60,140,120);cx.fill();cx.stroke();cx.strokeStyle='#a83a28';cx.lineWidth=3;for(let i=-2;i<=2;i++){cx.beginPath();cx.moveTo(-50,i*20);cx.lineTo(60,i*20+6);cx.stroke()}cx.restore();add_(cx,1);if(u>.12){const g=Math.min(1,(u-.12)/.35);ringP(cx,x,GY-6,30+g*200,6*(1-g)+1,'#ffd84a',1-g);cx.fillStyle='#fff';cx.globalAlpha=.7*(1-g);for(let i=0;i<10;i++)cx.fillRect(x+(R(i,3)-.5)*220,GY-R(i,4)*120*g-6,5,5);cx.globalAlpha=1}}});

/* CROW - Amaterasu: black flames ignite on the foe and keep chasing */
const blackFlame=(cx,x,y,r,t,seed=0)=>{gl(cx,x,y-r*.4,r*2.2,'#ff2a4a',.25);for(let i=0;i<7;i++)drop(cx,x+(i-3)*r*.28,y,r*1.5,r*.4,-Math.PI/2+Math.sin(t*9+i+seed)*.4+(i-3)*.12,i%2?'#12000a':'#34001a');cx.strokeStyle='#ff3a5a';cx.lineWidth=1.5;cx.globalAlpha=.7;cx.beginPath();cx.arc(x,y-r*.5,r*.55,0,TAU);cx.stroke();cx.globalAlpha=1};
H.amaterasu=(f,s,m)=>{const D=s.T*m,d=f.f,hs={_vt:'dark',fx:{bn:2,bc:'#33000f'}};lock(f,.85);
 add({dur:.4,dr:(cx,e,u,k)=>{const x=f.x+d*f.r*.5,y=f.y-f.r*1.5,o=Math.min(1,u/.15);add_(cx,1);gl(cx,x,y,40*o,'#ff2a4a',.6);cx.fillStyle='#b01030';cx.beginPath();cx.ellipse(x,y,16*o,9*o,0,0,TAU);cx.fill();cx.fillStyle='#000';cx.beginPath();cx.arc(x,y,5*o,0,TAU);cx.fill()}});
 after(f,.4,()=>{const t=tgt(f);let n=0;add({x:t?t.x:ahead(f,260),dur:2.1,dr:(cx,e,u,k)=>{const a=fade(k,.08,.2);add_(cx,0);cx.globalAlpha=a;for(let i=0;i<5;i++)blackFlame(cx,e.x+(i-2)*30,GY-6,34-Math.abs(i-2)*6,u,i);cx.globalAlpha=1},
  up:(dt,e)=>{const v=tgt(f);if(v)e.x+=Math.sign(v.x-e.x)*Math.min(Math.abs(v.x-e.x),120*dt);every(e,dt,.17,()=>{if(n++>=11)return;hitAt(f,s,e.x,GY-60,70,100,D/11,40,.12,{hs});A.pt(e.x,GY-40,'#ff2a4a',2,120,.3)})}})})};

/* BLOOM - Senbonzakura: a ribbon of a thousand blade petals sweeps forward and bends toward the foe */
H.senbon=(f,s,m)=>{const D=s.T*m,d=f.f,hs={_vt:'petal'};lock(f,.85);
 add({dur:.35,dr:(cx,e,u,k)=>{add_(cx,1);const x=f.x+d*(f.r+16),y=f.y-f.r*.8;for(let i=0;i<10;i++){const a=u*10+i*TAU/10,r=40*(1-k)+8;leaf(cx,x+Math.cos(a)*r,y+Math.sin(a)*r,8,a,'#ff9ac0')}}});
 after(f,.35,()=>{const h=hand(f);mover(f,s,{x:h.x,y:h.y,vx:d*470,dur:1.45,r:130,flat:.6,d:D*.09,kb:90,st:.1,tk:.1,multi:1,hsx:hs,
  fn:e=>{const v=tgt(f);if(v)e.y+=(v.y-v.r-e.y)*.04},
  dr:(cx,e,u)=>{add_(cx,0);for(let i=0;i<48;i++){const q=i/48,px=e.x-d*q*220+Math.sin(u*9+i)*10,py=e.y+Math.sin(u*7+i*.7)*(30+q*70);cx.globalAlpha=1-q*.6;drop(cx,px,py,18,5,u*8+i,i%2?'#ff7aa8':'#ffc8dc','#fff')}cx.globalAlpha=1;add_(cx,1);gl(cx,e.x,e.y,110,'#ff9ac0',.3)},
  end:e=>{burst(e.x,e.y,'#ff9ac0',160,.4,{star:1});hitAt(f,s,e.x,e.y,150,150,D*.3,600,.5,{hs,big:1})}})})};

/* COSMO - Pegasus Meteor Fist: 13 star-trailed punches faster than the eye, ending in a comet */
H.pegasus=(f,s,m)=>flurry(f,s,m,{n:13,gap:.055,t0:.2,reach:110,sp:70,rx:90,lw:.3,kb:90,kbL:900,step:7,col:'#ffe8ff',hs:{_vt:'star'},
 dr:(cx,f,x,y,u,k,d,i,last)=>{const q=1-k,sx=f.x+d*f.r,sy=f.y-f.r+(R(i,5)-.5)*40;cx.globalAlpha=q;cx.strokeStyle='#bfe0ff';cx.lineWidth=5*q+1;cx.beginPath();cx.moveTo(sx,sy);cx.lineTo(x+d*(last?30:0),y);cx.stroke();cx.fillStyle='#fff';star(cx,x,y,4,(last?34:16)*q+4,5,i);cx.fill();gl(cx,x,y,(last?90:44)*q,'#a8c8ff',q)},
 fin:(x,y)=>{burst(x,y,'#bfe0ff',220,.6,{star:1})}});

/* MAGMA - Dai Funka: three lava geysers erupt in a line toward the foe, the last one under them */
H.daiFunka=(f,s,m)=>strikes(f,s,m,{n:3,t0:.4,gap:.2,delay:.18,lk:1.2,rx:100,ry:180,hy:GY-110,w:[.25,.3,.45],kb:200,kbL:900,hs:{_vt:'fire',fx:{bn:2,bc:'#ff6a1f'}},dur:.8,
 at:(i,f,t,d)=>i<2?ahead(f,140+i*150):(t?t.x:ahead(f,460)),
 pre:(cx,f,u,k,d)=>{const x=f.x+d*(f.r+10),y=f.y-f.r;gl(cx,x,y,30+k*30,'#ff5a1f',.8);cx.fillStyle='#ffb040';for(let i=0;i<8;i++)cx.fillRect(x+Math.cos(i*.8+u*9)*(30*(1-k)+6),y+Math.sin(i*.8+u*9)*(30*(1-k)+6),4,4)},
 dr:(cx,e,u,k,d)=>{const x=e.x,g=Math.min(1,u/.2),h=(e.i===2?330:230)*g*(u>.6?Math.max(0,1-(u-.6)/.2):1);add_(cx,0);cx.fillStyle='#c8260a';cx.beginPath();cx.moveTo(x-46,GY);cx.quadraticCurveTo(x-38,GY-h*.7,x-16,GY-h);cx.lineTo(x+16,GY-h);cx.quadraticCurveTo(x+38,GY-h*.7,x+46,GY);cx.fill();cx.fillStyle='#ff8a1f';cx.beginPath();cx.moveTo(x-26,GY);cx.lineTo(x-10,GY-h*.95);cx.lineTo(x+10,GY-h*.95);cx.lineTo(x+26,GY);cx.fill();add_(cx,1);gl(cx,x,GY-h,70*g,'#ffd84a',.6);for(let i=0;i<8;i++){const q=(u*1.6+i*.13)%1;cx.fillStyle=i%2?'#ffd84a':'#5a1008';cx.fillRect(x+(R(i,2)-.5)*120*q,GY-h-q*100+q*q*90,6,6)}}});

/* FANG - Gatsuga: spinning twin-fang drill dash */
H.gatsuga=(f,s,m)=>runner(f,s,m,{dur:.62,sp:860,tk:.07,n:8,reach:46,rx:80,ry:70,kb:100,kbL:750,hs:{_vt:'spin'},dr:(cx,u,k,d)=>{const x=f.x,y=f.y-f.r;for(let w=0;w<2;w++){const a=u*34+w*Math.PI;crescent(cx,x+d*10,y,f.r*2.1,.3,a,w?'#ffffffaa':'#ff9a4aaa','#fff')}gl(cx,x,y,f.r*3,'#ffb070',.35);for(let i=0;i<8;i++){cx.globalAlpha=.5*(1-i/8);cx.strokeStyle='#fff';cx.lineWidth=3;cx.beginPath();cx.moveTo(x-d*(f.r+i*18),y+Math.sin(u*30+i)*f.r*.9);cx.lineTo(x-d*(f.r+i*18+22),y+Math.sin(u*30+i+1)*f.r*.9);cx.stroke()}cx.globalAlpha=1}});

/* GOLEM - Armored charge: plated shoulder-tackle, slow but crushing */
H.armoredCharge=(f,s,m)=>runner(f,s,m,{dur:.8,sp:470,tk:.14,n:5,reach:60,rx:100,ry:100,kb:200,kbL:950,hs:{_vt:'quake'},ic:.8,dr:(cx,u,k,d)=>{const x=f.x+d*f.r*.6,y=f.y-f.r;add_(cx,0);cx.save();cx.translate(x,y);cx.scale(d,1);cx.strokeStyle='#14141a';cx.lineWidth=4;for(let i=0;i<4;i++){cx.beginPath();cx.moveTo(f.r*.2+i*6,-f.r*(1.3-i*.25));cx.lineTo(f.r*(1.5+i*.15),-f.r*(.5-i*.1));cx.lineTo(f.r*(1.5+i*.15),f.r*(.5-i*.1));cx.lineTo(f.r*.2+i*6,f.r*(1.3-i*.25));cx.closePath();cx.fillStyle=i%2?'#6e6e7a':'#4e4e58';cx.fill();cx.stroke()}cx.restore();add_(cx,1);for(let i=0;i<6;i++){cx.fillStyle='#ffffff';cx.globalAlpha=.4;cx.beginPath();cx.arc(f.x-d*(f.r+R(i,Math.floor(u*10))*60),GY-8-R(i,3)*50,8+R(i,6)*8,0,TAU);cx.fill()}cx.globalAlpha=1}});

/* SUKUNA - Dismantle: invisible cuts appear one after another on the foe, ending in the big Cleave */
H.dismantle=(f,s,m)=>strikes(f,s,m,{n:6,t0:.2,gap:.1,delay:.06,lk:1.1,rx:120,ry:130,hy:GY-80,w:[.12,.12,.12,.12,.12,.4],kb:80,kbL:900,hs:{_vt:'blade',fx:{bn:1,bc:'#ff2a3a'}},dur:.35,
 dr:(cx,e,u,k)=>{const x=e.x,y=GY-80,q=1-k,an=[.5,-.6,.15,-.25,.9,0][e.i],g=Math.min(1,u/.06);if(e.i===5){slashLine(cx,x,y,150*g,.75,12,'#ff2a3a',q);slashLine(cx,x,y,150*g,-.75,12,'#ffffff',q);gl(cx,x,y,110*q,'#ff2a3a',q)}else slashLine(cx,x,y+(e.i-2)*12,110*g,an,7,'#ff5a6a',q)},
 fx:(x,i,last)=>{if(last)burst(x,GY-80,'#ff2a3a',190,.45,{star:1});else A.pt(x,GY-80,'#ff5a6a',4,260,.3)}});

/* ESCANOR - Cruel Sun: a tiny sun is conjured overhead, grows, then is hurled at the foe */
const sunP=(cx,x,y,r,t)=>{for(let i=0;i<14;i++){const a=t*2+i*TAU/14;drop(cx,x+Math.cos(a)*r*.8,y+Math.sin(a)*r*.8,r*.9,r*.16,a,'#ffb040')}cx.fillStyle='#ffd84a';cx.beginPath();cx.arc(x,y,r,0,TAU);cx.fill();cx.fillStyle='#fff6c0';cx.beginPath();cx.arc(x,y,r*.7,0,TAU);cx.fill()};
H.cruelSun=(f,s,m)=>{const D=s.T*m,d=f.f,hs={_vt:'fire',fx:{bn:2,bc:'#ffb040'}},x0=f.x+d*70,y0=f.y-f.r-200;lock(f,1.1);
 add({dur:.7,dr:(cx,e,u,k)=>{const r=14+k*60;add_(cx,1);gl(cx,x0,y0,r*3,'#ff9a2a',.5);sunP(cx,x0,y0,r,u)}});
 after(f,.7,()=>{const t=aimOf(f);mover(f,s,Object.assign(toward({x:x0,y:y0},t,820),{x:x0,y:y0,dur:1.2,r:72,d:D*.5,kb:500,st:.5,stop:1,hsx:hs,dr:(cx,e,u)=>{add_(cx,1);gl(cx,e.x,e.y,230,'#ff9a2a',.5);sunP(cx,e.x,e.y,74,u)},end:e=>{burst(e.x,e.y,'#ffb040',240,.6,{star:1});shake(16);ground(e.x,'#ffb040',200,.6);hitAt(f,s,e.x,e.y,200,170,D*.5,950,.8,{hs,big:1})}}))})};

/* EDWARD - clap, then a line of alchemic stone spikes races toward the foe */
H.stoneSpikes=(f,s,m)=>strikes(f,s,m,{n:6,t0:.45,gap:.08,delay:.12,lk:1.2,rx:56,ry:150,hy:GY-90,w:[.14,.14,.14,.14,.14,.3],kb:80,kbL:750,hs:{_vt:'quake'},dur:.7,
 at:(i,f,t,d)=>ahead(f,80+i*72),
 pre:(cx,f,u,k,d)=>{const x=f.x+d*f.r,y=f.y-f.r;ringP(cx,x,y,30*(1-k)+14,3,'#7ab0ff',1);for(let i=0;i<5;i++)bolt(cx,x-12,y,x+d*26+12,y+(i-2)*8,u+i,'#7ab0ff',2,i,8);gl(cx,x,y,40,'#bfe0ff',.5)},
 dr:(cx,e,u,k)=>{const x=e.x,g=Math.min(1,u/.12),h=(e.i===5?220:150)*g*(u>.5?Math.max(0,1-(u-.5)/.2):1);add_(cx,0);cx.fillStyle='#8a7a68';cx.strokeStyle='#3a2e22';cx.lineWidth=3;cx.beginPath();cx.moveTo(x-26,GY);cx.lineTo(x,GY-h);cx.lineTo(x+26,GY);cx.closePath();cx.fill();cx.stroke();cx.fillStyle='#a8967e';cx.beginPath();cx.moveTo(x-8,GY);cx.lineTo(x,GY-h);cx.lineTo(x+12,GY);cx.fill();add_(cx,1);if(u<.2)bolt(cx,x,GY-h*.5,x+(R(e.i,1)-.5)*70,GY-h,u,'#7ab0ff',2,e.i,8)}});

/* DIO - a clock face appears, then thirteen knives are thrown faster than you can react */
H.knives=(f,s,m)=>volley(f,s,m,{n:13,gap:.04,ch:.4,hs:{_vt:'bullet'},
 charge:(cx,x,y,u,k)=>{const X=f.x,Y=f.y-f.r;ringP(cx,X,Y,70,3,'#ffd84a',.7*k+.2);cx.strokeStyle='#ffd84a';cx.lineWidth=2;for(let i=0;i<12;i++){const a=i*TAU/12-Math.PI/2;cx.beginPath();cx.moveTo(X+Math.cos(a)*62,Y+Math.sin(a)*62);cx.lineTo(X+Math.cos(a)*72,Y+Math.sin(a)*72);cx.stroke()}const a=u*10;cx.beginPath();cx.moveTo(X,Y);cx.lineTo(X+Math.cos(a)*50,Y+Math.sin(a)*50);cx.stroke();cx.beginPath();cx.moveTo(X,Y);cx.lineTo(X+Math.cos(a*.08)*34,Y+Math.sin(a*.08)*34);cx.stroke()},
 mk:(i,h,d,tg)=>{const y0=h.y+(R(i,2)-.5)*50;return Object.assign(toward({x:h.x,y:y0},tg,1250,(R(i,9)-.5)*.2),{y:y0,r:10,dur:1.0,dr:(cx,e)=>{const a=Math.atan2(e.vy,e.vx);add_(cx,0);swordP(cx,e.x-Math.cos(a)*18,e.y-Math.sin(a)*18,36,4,a,'#e8e8f4','#c8a030');add_(cx,1);cx.globalAlpha=.4;cx.strokeStyle='#fff';cx.lineWidth=2;cx.beginPath();cx.moveTo(e.x-Math.cos(a)*60,e.y-Math.sin(a)*60);cx.lineTo(e.x,e.y);cx.stroke();cx.globalAlpha=1}})}});

/* GILGAMESH - Gate of Babylon: golden gates open behind him and fire swords, spears and axes */
H.gates=(f,s,m)=>{const d=f.f,N=9,GT=[[-20,-210],[-90,-285],[45,-340]].map(([a,b])=>({x:f.x+d*a,y:GY+b}));
 add({dur:.5+N*.08+.3,dr:(cx,e,u,k)=>{const a=fade(k,.12,.25);add_(cx,1);for(const g of GT){cx.globalAlpha=a;gl(cx,g.x,g.y,70,'#ffd84a',.5);for(let r=0;r<3;r++)ringP(cx,g.x,g.y,18+r*10+Math.sin(u*8+r)*2,2.5,r%2?'#fff0a0':'#ffd84a',a);cx.fillStyle='#fff';star(cx,g.x,g.y,4,16,4,u*3);cx.fill()}cx.globalAlpha=1}});
 volley(f,s,m,{n:N,gap:.08,ch:.5,hs:{_vt:'gold'},
  mk:(i,h,d2,tg)=>{const g=GT[i%3],v=toward(g,{x:tg.x+(R(i,1)-.5)*60,y:tg.y},1150),ty=i%3;return Object.assign(v,{x:g.x,y:g.y,r:16,dur:1.1,dr:(cx,e)=>{const a=Math.atan2(e.vy,e.vx);add_(cx,1);gl(cx,e.x,e.y,40,'#ffd84a',.45);add_(cx,0);if(ty===0)swordP(cx,e.x-Math.cos(a)*30,e.y-Math.sin(a)*30,66,7,a,'#fff2b0','#c8902a');else{cx.save();cx.translate(e.x,e.y);cx.rotate(a);if(ty===1){cx.fillStyle='#ffe488';cx.strokeStyle='#a87820';cx.lineWidth=2;cx.beginPath();cx.moveTo(40,0);cx.lineTo(-10,-8);cx.lineTo(-52,-2);cx.lineTo(-52,2);cx.lineTo(-10,8);cx.closePath();cx.fill();cx.stroke()}else{cx.fillStyle='#b8902a';cx.fillRect(-36,-2,72,4);cx.fillStyle='#fff2b0';cx.beginPath();cx.moveTo(10,0);cx.quadraticCurveTo(20,-26,36,-14);cx.lineTo(30,0);cx.lineTo(36,14);cx.quadraticCurveTo(20,26,10,0);cx.fill()}cx.restore()}}})}})};

/* BAKUGO - AP Shot: palm-blasts fire five explosive rounds in a row */
H.apShot=(f,s,m)=>volley(f,s,m,{n:5,gap:.11,ch:.3,hs:{_vt:'blast',fx:{bn:1,bc:'#ff9a2a'}},
 charge:(cx,x,y,u,k)=>{gl(cx,x,y,18+k*18,'#ff9a2a',.8);for(let i=0;i<6;i++){const a=u*20+i;cx.fillStyle='#ffd84a';cx.fillRect(x+Math.cos(a)*22,y+Math.sin(a)*22,3,3)}},
 each:(i,h)=>{burst(h.x,h.y,'#ff9a2a',60,.25);A.pt(h.x,h.y,'#ffd84a',5,260,.25)},
 mk:(i,h,d,tg)=>Object.assign(toward(h,tg,1250,(i-2)*.05),{r:14,dur:.9,d:s.T*m/5*.5,end:e=>{burst(e.x,e.y,'#ff9a2a',100,.35,{star:1});shake(5);hitAt(f,s,e.x,e.y,90,90,s.T*m/5*.5,420,.35,{hs:{_vt:'blast'}})},dr:(cx,e,u)=>{add_(cx,1);const a=Math.atan2(e.vy,e.vx);gl(cx,e.x,e.y,36,'#ff9a2a',.5);cx.strokeStyle='#ffd84a';cx.lineWidth=7;cx.beginPath();cx.moveTo(e.x-Math.cos(a)*40,e.y-Math.sin(a)*40);cx.lineTo(e.x,e.y);cx.stroke();cx.strokeStyle='#fff';cx.lineWidth=3;cx.stroke();cx.fillStyle='#fff';cx.beginPath();cx.arc(e.x,e.y,6,0,TAU);cx.fill()}})});

/* MEGUMI - Divine Dogs: a white and a black shadow-hound race out and bite repeatedly */
const dogP=(cx,x,y,d,t,c1,c2)=>{cx.save();cx.translate(x,y);cx.scale(d,1);cx.fillStyle=c1;cx.strokeStyle=c2;cx.lineWidth=2.5;cx.beginPath();cx.ellipse(0,0,34,17,0,0,TAU);cx.fill();cx.stroke();cx.beginPath();cx.ellipse(34,-10,15,12,.2,0,TAU);cx.fill();cx.stroke();cx.beginPath();cx.moveTo(30,-20);cx.lineTo(34,-34);cx.lineTo(40,-20);cx.fill();cx.beginPath();cx.moveTo(46,-8);cx.lineTo(60,-4);cx.lineTo(46,-2);cx.fill();for(let i=0;i<4;i++){const lx=i<2?-22+i*8:16+(i-2)*8;cx.beginPath();cx.moveTo(lx,10);cx.lineTo(lx+Math.sin(Math.sin(t*22+i*1.6)*.7)*18,28);cx.lineWidth=5;cx.stroke()}cx.beginPath();cx.moveTo(-32,-4);cx.quadraticCurveTo(-52,-18+Math.sin(t*14)*6,-58,-4);cx.lineWidth=4;cx.stroke();cx.fillStyle=c1==='#14141c'?'#fff':'#000';cx.fillRect(40,-14,4,4);cx.restore()};
H.divineDogs=(f,s,m)=>{const D=s.T*m,d=f.f,hs={_vt:'dark'};lock(f,.95);
 add({dur:.4,dr:(cx,e,u,k)=>{add_(cx,0);const x=f.x+d*(f.r+20),y=f.y-f.r*.5;cx.globalAlpha=Math.min(1,u*5);cx.fillStyle='#000';cx.beginPath();cx.ellipse(x,y+10,22,8,0,0,TAU);cx.fill();cx.globalAlpha=1;add_(cx,1);gl(cx,x,y,50,'#8a6aff',.5)}});
 for(let j=0;j<2;j++)after(f,.4+j*.08,()=>{mover(f,s,{x:f.x+d*(f.r+20),y:GY-24,vx:d*(540+j*60),dur:1.25,r:46,flat:1.3,d:D*.09,kb:100,st:.12,tk:.12,multi:1,hsx:hs,
  dr:(cx,e,u)=>{add_(cx,0);dogP(cx,e.x,e.y-Math.abs(Math.sin(u*10))*14,d,u+j,j?'#14141c':'#f4f4ff',j?'#ffffff':'#14141c');add_(cx,1);gl(cx,e.x,e.y,50,j?'#6a3aff':'#ffffff',.3)},
  end:e=>burst(e.x,e.y,'#8a6aff',90,.3)})})};

/* SHOTO - Heaven-Piercing Ice Wall: a glacier shoots up in front, then shatters outward */
H.iceWall=(f,s,m)=>strikes(f,s,m,{n:2,t0:.4,gap:.5,delay:.22,lk:1.3,rx:120,ry:270,hy:GY-160,w:[.6,.4],kb:500,kbL:800,hs:{_vt:'ice',fx:{frz:.7,fc:'#bfefff'}},dur:.9,
 at:(i,f,t,d)=>ahead(f,210),
 pre:(cx,f,u,k,d)=>{const x=f.x+d*(f.r+14),y=f.y-f.r*.5;ringP(cx,x,GY-6,20+k*60,3,'#bfefff',1-k*.5);gl(cx,x,y,40,'#9ae8ff',.6);snow(cx,x,y,20+k*14,'#fff',u*4)},
 dr:(cx,e,u,k,d)=>{const x=e.x;if(e.i===0){const g=Math.min(1,u/.15),fa=u>.6?Math.max(0,1-(u-.6)/.3):1;add_(cx,0);cx.globalAlpha=fa;for(let c=0;c<5;c++){const w=34-c*3,h=(300-c*38)*g,xx=x+(c-2)*26;cx.fillStyle=c%2?'#bfefff':'#8ad8ff';cx.strokeStyle='#fff';cx.lineWidth=2;cx.beginPath();cx.moveTo(xx-w*.5,GY);cx.lineTo(xx-w*.3,GY-h);cx.lineTo(xx+w*.1,GY-h-18*g);cx.lineTo(xx+w*.5,GY-h*.9);cx.lineTo(xx+w*.5,GY);cx.closePath();cx.fill();cx.stroke()}cx.globalAlpha=1}else{const q=k;for(let i=0;i<16;i++){const a=i*TAU/16;snow(cx,x+Math.cos(a)*(30+q*190),GY-150+Math.sin(a)*(20+q*120),10,'#e8fbff',a+u*4)}ringP(cx,x,GY-150,40+q*200,5*(1-q)+1,'#bfefff',1-q)}}});

/* ANOS - Ruin Eye: a demonic eye opens above the foe and crushes them with gravity pulses */
H.ruinEye=(f,s,m)=>strikes(f,s,m,{n:4,t0:.45,gap:.2,delay:.12,lk:1.4,rx:130,ry:150,hy:GY-80,w:[.2,.2,.2,.4],kb:100,kbL:900,hs:{_vt:'void'},dur:i=>i===0?1.0:.5,
 pre:(cx,f,u,k)=>{const x=f.x,y=f.y-f.r*1.7;gl(cx,x,y,40+k*20,'#a020ff',.7);ellRing(cx,x,y,22*k+4,9*k+2,3,'#ff3a6a',1)},
 dr:(cx,e,u,k,d)=>{const x=e.x,y=GY-230;if(e.i===0){const o=fade(k,.15,.3);add_(cx,0);cx.globalAlpha=o;gl(cx,x,y,120,'#a020ff',.4);cx.fillStyle='#14041c';cx.strokeStyle='#ff3a6a';cx.lineWidth=4;cx.beginPath();cx.ellipse(x,y,70,32,0,0,TAU);cx.fill();cx.stroke();cx.fillStyle='#ff1a4a';cx.beginPath();cx.arc(x,y,26,0,TAU);cx.fill();cx.fillStyle='#000';cx.beginPath();cx.ellipse(x,y,5,24,0,0,TAU);cx.fill();for(let i=0;i<6;i++){const a=i*TAU/6+u;cx.strokeStyle='#b060ff';cx.lineWidth=2;cx.beginPath();cx.moveTo(x+Math.cos(a)*78,y+Math.sin(a)*38);cx.lineTo(x+Math.cos(a)*100,y+Math.sin(a)*52);cx.stroke()}cx.globalAlpha=1}const q=Math.min(1,u/.2);ringP(cx,x,GY-80,120*(1-q*.6)+20,4,'#b060ff',(1-k)*.9);cx.strokeStyle='#ff3a6a';cx.lineWidth=3;cx.globalAlpha=1-k;cx.beginPath();cx.moveTo(x,y);cx.lineTo(x,GY-60);cx.stroke();cx.globalAlpha=1}});

/* WHITEBEARD - Quake Wave: he punches the air itself, it cracks like glass and the shockwave rolls out */
H.quake=(f,s,m)=>{const D=s.T*m,d=f.f,hs={_vt:'quake'};lock(f,1);
 add({dur:.4,dr:(cx,e,u,k)=>{add_(cx,1);const x=f.x+d*(f.r+10),y=f.y-f.r;gl(cx,x,y,30+k*30,'#e8f4ff',.6);ringP(cx,x,y,50*(1-k)+8,3,'#fff',1)}});
 after(f,.4,()=>{const x=f.x+d*(f.r+60),y=f.y-f.r;shake(20);hitAt(f,s,f.x+d*220,y,260,200,D*.75,1000,.8,{hs,big:1});
  add({x,y,dur:.8,dr:(cx,e,u,k)=>{const g=Math.min(1,u/.25),q=1-k;cx.globalAlpha=q;cx.strokeStyle='#ffffff';cx.lineWidth=3;for(let i=0;i<14;i++){const a=(i/14-.5)*2.4+(d>0?0:Math.PI),L=(90+R(i,1)*230)*g;let px=e.x,py=e.y;cx.beginPath();cx.moveTo(px,py);for(let j=1;j<=5;j++){px+=Math.cos(a)*L/5+(R(i,j)-.5)*18;py+=Math.sin(a)*L/5+(R(i,j+5)-.5)*18;cx.lineTo(px,py)}cx.stroke()}cx.fillStyle='#bfe0ff';for(let i=0;i<22;i++){cx.globalAlpha=q*.8;cx.fillRect(e.x+d*R(i,2)*320*g,e.y+(R(i,3)-.5)*260*g,4,4)}ringP(cx,e.x,e.y,260*g,8*q+1,'#e8f4ff',q*.7);ringP(cx,e.x,e.y,160*g,4*q+1,'#7ab0ff',q*.7)}});
  after(f,.35,()=>{hitAt(f,s,f.x+d*200,GY-60,300,120,D*.25,700,.5,{hs});ground(f.x+d*200,'#c8b090',260,.6);shake(10)})})};

/* CHRONOS / HIT - Time Skip: he vanishes, reappears on alternating sides and hits before the foe notices */
H.timeSkip=(f,s,m)=>{const D=s.T*m,hs={_vt:'psy'};lock(f,1.2);f.ic=Math.max(f.ic,1.05);
 for(let i=0;i<4;i++)after(f,.15+i*.26,()=>{const t=tgt(f);if(!t)return;const x0=f.x,y0=f.y-f.r,side=i%2?1:-1,x1=cl(t.x+side*(t.r+f.r+30),30,VW-30);f.x=x1;f.f=sg(t.x-x1)||f.f;
  add({x0,y0,x1,dur:.5,dr:(cx,e,u,k)=>{const q=1-k;add_(cx,1);cx.globalAlpha=q*.6;cx.fillStyle='#ffd84a';cx.beginPath();cx.ellipse(e.x0,e.y0+4,f.r*1.1,f.r*1.2,0,0,TAU);cx.fill();slashLine(cx,(e.x0+e.x1)/2,e.y0,Math.abs(e.x1-e.x0)/2,0,5,'#fff0a0',q);ringP(cx,e.x1,e.y0,50*k+10,3,'#ffd84a',q);cx.strokeStyle='#ffd84a';cx.lineWidth=2;cx.globalAlpha=q;cx.beginPath();cx.moveTo(e.x1,e.y0);cx.lineTo(e.x1+Math.cos(-1.57+u*12)*24,e.y0+Math.sin(-1.57+u*12)*24);cx.stroke()}});
  const last=i===3;A.hit(f,t,D*(last?.4:.2),last?900:120,last?.8:.2,hs,{pb:1,big:last});A.pt(t.x,t.y-t.r,'#ffd84a',last?14:6,260,.4);shake(last?14:5)})};

/* ASTRAEA / AIOLIA - Lightning Bolt: sixteen light-speed punches drawn as golden streaks */
H.lightSpeed=(f,s,m)=>flurry(f,s,m,{n:16,gap:.04,t0:.2,reach:120,sp:90,rx:100,lw:.2,kb:90,kbL:900,col:'#fff2a0',hs:{_vt:'ki'},
 dr:(cx,f,x,y,u,k,d,i,last)=>{const q=1-k,sx=f.x+d*f.r,sy=f.y-f.r;cx.globalAlpha=q;for(let j=-1;j<=1;j++){cx.strokeStyle=j?'#ffd84a':'#fff';cx.lineWidth=j?3:5;cx.beginPath();cx.moveTo(sx,sy+j*8);cx.lineTo(x+d*140,y+j*(10+i%3*8)+(R(i,4)-.5)*30);cx.stroke()}gl(cx,x,y,(last?110:50)*q,'#ffe066',q);if(last){cx.fillStyle='#fff';star(cx,x,y,10,70*q,8,0);cx.fill()}},
 fin:(x,y)=>{burst(x,y,'#ffe066',230,.6,{star:1})}});

/* ECLIPSE / ENDEAVOR - Hellflame Vortex: a blue-and-orange fire tornado wraps around him and drags foes in */
H.hellVortex=(f,s,m)=>{const D=s.T*m,hs={_vt:'fire',fx:{bn:2,bc:'#40c0ff'}};lock(f,1.1);let n=0;
 add({dur:1.0,dr:(cx,e,u,k)=>{const a=fade(k,.1,.2),x=f.x,y=f.y;add_(cx,0);for(let c=0;c<3;c++)for(let i=0;i<9;i++){const q=i/9,an=u*9+c*2.1+q*7,rr=(40+q*90)*(.6+u*.5);flameBall(cx,x+Math.cos(an)*rr,y-q*230,20-q*8,u+i*.1,c%2?'#ff5a1a':'#40c0ff',c%2?'#ffb040':'#bfefff',c)}add_(cx,1);ellRing(cx,x,GY-4,150*Math.min(1,u*3),22,5,'#ff7a2a',a*.6)},
  up:(dt,e)=>{if(f.st>0||f.hp<=0){e.dead=1;return}every(e,dt,.1,()=>{if(n++>=9)return;for(const v of A.foes(f)){const dx=f.x-v.x;if(Math.abs(dx)<280)v.vx=sg(dx)*Math.min(480,Math.abs(dx)*4+120)}hitAt(f,s,f.x,f.y-f.r,250,200,D*.075,0,.12,{hs})})},
  end:()=>{hitAt(f,s,f.x,f.y-f.r,260,220,D*.35,900,.8,{hs,big:true});burst(f.x,f.y-f.r,'#ff7a2a',260,.6,{star:1});shake(14)}})};

/* DRAKON / IGNEEL - Dragon King's Charge: he becomes a fire-dragon head and rams through */
const dragonHead=(cx,x,y,sz,d,t)=>{cx.save();cx.translate(x,y);cx.scale(d,1);gl(cx,0,0,sz*1.7,'#ff6a1f',.6);cx.fillStyle='#d83a14';cx.strokeStyle='#ffd070';cx.lineWidth=3;cx.beginPath();cx.moveTo(-sz*.7,-sz*.3);cx.lineTo(-sz*.2,-sz*.9);cx.lineTo(sz*.1,-sz*.45);cx.lineTo(sz*.25,-sz*1.05);cx.lineTo(sz*.5,-sz*.4);cx.lineTo(sz*1.2,-sz*.2);cx.lineTo(sz*1.25,sz*.05);cx.lineTo(sz*.5,sz*.15+Math.sin(t*20)*sz*.1);cx.lineTo(sz*.9,sz*.5);cx.lineTo(sz*.3,sz*.4);cx.lineTo(-sz*.5,sz*.5);cx.closePath();cx.fill();cx.stroke();cx.fillStyle='#fff7c0';cx.beginPath();cx.moveTo(sz*.45,-sz*.2);cx.lineTo(sz*.85,-sz*.12);cx.lineTo(sz*.45,0);cx.fill();for(let i=0;i<6;i++){cx.fillStyle=i%2?'#ffb040':'#ff5a1a';const a=Math.sin(t*14+i)*.4;cx.beginPath();cx.moveTo(-sz*.6,(i-3)*sz*.2);cx.lineTo(-sz*(1.6+i%3*.4),(i-3)*sz*.28+a*sz);cx.lineTo(-sz*.6,(i-3)*sz*.2+sz*.15);cx.fill()}cx.restore()};
H.dragonCharge=(f,s,m)=>runner(f,s,m,{dur:.58,sp:1000,tk:.07,n:7,reach:70,rx:95,ry:90,kb:110,kbL:800,hs:{_vt:'fire',fx:{bn:2,bc:'#ff7a2a'}},ic:.6,dr:(cx,u,k,d)=>{dragonHead(cx,f.x+d*(f.r+20),f.y-f.r*.8,34,d,u);for(let i=1;i<7;i++)flameBall(cx,f.x-d*i*28,f.y-f.r*.8+Math.sin(u*20+i)*8,24-i*2.5,u+i*.1,'#ff5a1a','#ffd84a')}});

/* SPECTRA / GINTOKI - Bokken combo: two quick wooden-sword cuts and an overhead BONK */
H.bokken=(f,s,m)=>flurry(f,s,m,{n:3,gap:.24,t0:.2,reach:75,sp:20,rx:110,ry:90,lw:.55,kb:120,kbL:850,step:26,col:'#d8b070',hs:{_vt:'blade'},
 dr:(cx,f,x,y,u,k,d,i,last)=>{add_(cx,0);const q=1-k,a0=[-1.3,1.1,-2.0][i],a1=[.7,-.7,1.1][i],a=a0+(a1-a0)*Math.min(1,u/.12),ae=d>0?a:Math.PI-a;cx.globalAlpha=Math.min(1,q*2);swordP(cx,f.x+d*8,f.y-f.r*.8,last?100:76,8,ae,'#e0b878','#7a5428');add_(cx,1);cx.globalAlpha=q*.7;crescent(cx,f.x+d*20,f.y-f.r*.8,86,.25,d>0?0:Math.PI,'#ffffff')},
 fin:(x,y)=>{burst(x,y,'#ffe0a0',200,.5,{star:1});add({dur:.6,dr:(cx,e,u,k)=>{text(cx,'BONK!',x,y-70-u*30,34,'#fff',1-k,-.1)}})}});

/* TEMPEST / LAXUS - Lightning Dragon's Roar: a crackling lightning breath, jagged bolts instead of a plain beam */
H.lightningRoar=(f,s,m)=>lineBeam(f,s,m,{ch:.55,dur:.8,tk:.07,len:880,w:100,kb:120,st:.14,hs:{_vt:'elec'},
 charge:(cx,x,y,u,k,d)=>{gl(cx,x,y,24+k*40,'#ffe84a',.9);for(let i=0;i<5;i++)bolt(cx,x,y,x+Math.cos(u*13+i*1.3)*(60*(1-k)+14),y+Math.sin(u*13+i*1.3)*(60*(1-k)+14),u,'#ffe84a',3,i,8);ringP(cx,x,y,50*(1-k)+10,2,'#fff6a0',.6)},
 beam:(cx,x,y,L,u,a,d)=>{gl(cx,x+d*L/2,y,L*.55,'#ffe84a',a*.25);cx.globalAlpha=a;for(let i=0;i<4;i++)bolt(cx,x,y,x+d*L,y+(i-1.5)*10,u+i*.03,i%2?'#ffe84a':'#8fe0ff',12-i*2,i*5,34);for(let i=0;i<3;i++){const px=x+d*((u*700+i*260)%Math.max(60,L));ringP(cx,px,y,40,3,'#fff6a0',a*.6)}gl(cx,x,y,70,'#fff6a0',a*.8);gl(cx,x+d*L,y,50,'#ffe84a',a*.7)}});

/* SOLARA / ORIHIME - Santen Kesshun: a golden triangular shield heals her and bats foes away */
H.santen=(f,s,m)=>{const D=s.T*m,d=f.f,hs={_vt:'gold'},sx=f.x+d*(f.r+80);lock(f,1);f.ic=Math.max(f.ic,.5);A.pop(f.x,f.y-100,'+10% HP','#6aff9a',16);f.hp=Math.min(f.mh,f.hp+f.mh*.1);let n=0;
 add({dur:1.0,dr:(cx,e,u,k)=>{const a=fade(k,.15,.2),o=Math.min(1,u/.15),cy=GY-130,R_=125*o,rot=Math.sin(u*3)*.08;add_(cx,1);cx.globalAlpha=a;gl(cx,sx,cy,R_*1.6,'#ffd84a',.35);cx.strokeStyle='#fff0a0';cx.lineWidth=4;cx.fillStyle='#ffd84a33';cx.beginPath();for(let i=0;i<3;i++){const an=-Math.PI/2+rot+i*TAU/3;i?cx.lineTo(sx+Math.cos(an)*R_,cy+Math.sin(an)*R_):cx.moveTo(sx+Math.cos(an)*R_,cy+Math.sin(an)*R_)}cx.closePath();cx.fill();cx.stroke();for(let i=0;i<3;i++){const an=-Math.PI/2+rot+i*TAU/3;gl(cx,sx+Math.cos(an)*R_,cy+Math.sin(an)*R_,22,'#ffffff',.9)}ringP(cx,sx,cy,R_*.5,2,'#fff',.6)},
  up:(dt,e)=>{if(f.hp<=0||f.st>0){e.dead=1;return}every(e,dt,.16,()=>{if(n++>=5)return;hitAt(f,s,sx,GY-120,130,170,D*.12,420,.25,{hs})})},
  end:()=>{hitAt(f,s,sx,GY-120,170,180,D*.4,850,.6,{hs,big:true});burst(sx,GY-130,'#ffd84a',210,.5,{star:1});shake(10)}})};

/* MAELSTROM / KISAME - Water Shark Bomb: a huge water mass with three sharks swimming inside */
const sharkP=(cx,x,y,d,t,L,c)=>{cx.save();cx.translate(x,y);cx.scale(d,1);cx.fillStyle=c;cx.strokeStyle='#e8fbff';cx.lineWidth=2;cx.beginPath();cx.moveTo(L,0);cx.quadraticCurveTo(L*.5,-L*.34,-L*.3,-L*.12+Math.sin(t*14)*3);cx.lineTo(-L*.7,-L*.3);cx.lineTo(-L*.55,0);cx.lineTo(-L*.7,L*.3);cx.lineTo(-L*.3,L*.12-Math.sin(t*14)*3);cx.quadraticCurveTo(L*.5,L*.28,L,0);cx.closePath();cx.fill();cx.stroke();cx.beginPath();cx.moveTo(L*.2,-L*.2);cx.lineTo(L*.05,-L*.55);cx.lineTo(-L*.15,-L*.14);cx.fill();cx.fillStyle='#fff';cx.beginPath();cx.arc(L*.72,-L*.04,3,0,TAU);cx.fill();cx.restore()};
H.sharkBomb=(f,s,m)=>{const D=s.T*m,d=f.f,hs={_vt:'water'};lock(f,.95);
 add({dur:.4,dr:(cx,e,u,k)=>{add_(cx,1);const x=f.x+d*(f.r+20),y=f.y-f.r*.9;gl(cx,x,y,20+k*30,'#3a9aff',.8);spiral(cx,x,y,12+k*26,u,1.6,'#bfefff',2)}});
 after(f,.4,()=>{const h=hand(f);mover(f,s,{x:h.x,y:h.y,vx:d*470,dur:1.5,r:90,flat:1.1,d:D*.1,kb:130,st:.12,tk:.12,multi:1,hsx:hs,
  dr:(cx,e,u)=>{add_(cx,1);gl(cx,e.x,e.y,160,'#2a7aff',.35);cx.globalAlpha=.45;cx.fillStyle='#4ab0ff';cx.beginPath();cx.ellipse(e.x,e.y,96,64+Math.sin(u*8)*4,0,0,TAU);cx.fill();cx.globalAlpha=1;add_(cx,0);for(let i=0;i<3;i++)sharkP(cx,e.x+d*(i-1)*30+Math.sin(u*9+i)*8,e.y+(i-1)*32,d,u+i,46-i*4,i%2?'#2a78c8':'#3a90e0');add_(cx,1);for(let i=0;i<14;i++){cx.fillStyle='#e8fbff';cx.fillRect(e.x-d*(30+R(i,Math.floor(u*12))*110),e.y+(R(i,4)-.5)*110,3,3)}},
  end:e=>{burst(e.x,e.y,'#4ac8ff',200,.5,{star:1});shake(9);hitAt(f,s,e.x,e.y,160,150,D*.3,700,.5,{hs,big:1})}})})};

/* YHWACH - Heilig Pfeil: nine sacred arrows rise from his wings, pause, then rain down on the foe */
H.heiligPfeil=(f,s,m)=>volley(f,s,m,{n:9,gap:.07,ch:.45,hs:{_vt:'psy'},
 charge:(cx,x,y,u,k,d)=>{const X=f.x,Y=f.y-f.r;for(let w=-1;w<=1;w+=2)for(let i=0;i<4;i++){cx.fillStyle='#e8f0ff';cx.globalAlpha=k;cx.beginPath();cx.moveTo(X,Y);cx.quadraticCurveTo(X+w*(30+i*18),Y-20-i*18,X+w*(70+i*22),Y-60-i*22);cx.quadraticCurveTo(X+w*(40+i*12),Y-10-i*10,X,Y);cx.fill()}cx.globalAlpha=1;gl(cx,X,Y,60,'#a0b8ff',.5)},
 mk:(i,h,d,tg)=>({x:f.x+(i-4)*20,y:f.y-f.r*1.4,vx:(i-4)*40,vy:-760,r:15,dur:1.5,fn:e=>{if(e.u>.4&&!e.ph){e.ph=1;const t=aimOf(f),a=Math.atan2(t.y-e.y,t.x+(R(i,1)-.5)*120-e.x);e.vx=Math.cos(a)*1150;e.vy=Math.sin(a)*1150}},dr:(cx,e)=>{const a=Math.atan2(e.vy,e.vx);add_(cx,1);gl(cx,e.x,e.y,36,'#9ab8ff',.5);cx.strokeStyle='#e8f0ff';cx.lineWidth=3;cx.beginPath();cx.moveTo(e.x-Math.cos(a)*44,e.y-Math.sin(a)*44);cx.lineTo(e.x,e.y);cx.stroke();cx.fillStyle='#fff';cx.beginPath();cx.moveTo(e.x+Math.cos(a)*12,e.y+Math.sin(a)*12);cx.lineTo(e.x+Math.cos(a+2.5)*9,e.y+Math.sin(a+2.5)*9);cx.lineTo(e.x+Math.cos(a-2.5)*9,e.y+Math.sin(a-2.5)*9);cx.fill()}})});

/* AINZ - Grasp Heart: a spectral hand closes around the foe and crushes a heart */
H.graspHeart=(f,s,m)=>strikes(f,s,m,{n:1,t0:.45,delay:.7,lk:1.3,rx:100,ry:140,hy:GY-80,kbL:900,hs:{_vt:'void'},dur:.95,
 on:t=>{if(t)t.frz=Math.max(t.frz||0,.8)},
 pre:(cx,f,u,k,d)=>{const x=f.x+d*(f.r+16),y=f.y-f.r;gl(cx,x,y,30+k*30,'#9a30ff',.7);cx.strokeStyle='#d8a0ff';cx.lineWidth=2;for(let i=0;i<5;i++){const a=-.6+i*.3;cx.beginPath();cx.moveTo(x,y);cx.lineTo(x+d*Math.cos(a)*40*k,y+Math.sin(a)*40*k);cx.stroke()}},
 dr:(cx,e,u,k)=>{const x=e.x,y=GY-90,o=Math.min(1,u/.25),sq=u>.7?0:1-Math.max(0,(u-.25)/.45)*.6;gl(cx,x,y,110*o,'#7a20c8',.45);ringP(cx,x,y,70*o,3,'#c070ff',.8);for(let i=0;i<5;i++){const a=i*TAU/5+u*2;cx.strokeStyle='#e8d0ff';cx.lineWidth=4;cx.beginPath();cx.moveTo(x+Math.cos(a)*110*(1-o*.45),y+Math.sin(a)*90*(1-o*.45));cx.lineTo(x+Math.cos(a)*34*sq,y+Math.sin(a)*34*sq);cx.stroke()}add_(cx,0);cx.fillStyle='#e0204a';heart(cx,x,y,26*sq+4);cx.fill();cx.strokeStyle='#fff';cx.lineWidth=2;cx.stroke();add_(cx,1);if(u>.7){const q=(u-.7)/.25;ringP(cx,x,y,40+q*140,6*(1-q)+1,'#ff2050',1-q)}},
 fx:x=>{burst(x,GY-90,'#ff2050',230,.6,{star:1})}});

/* ACCELERATOR - Vector Reflection: ground debris is redirected along red vector arrows at the foe */
H.vectorShot=(f,s,m)=>volley(f,s,m,{n:8,gap:.06,ch:.4,hs:{_vt:'wind'},
 charge:(cx,x,y,u,k,d)=>{cx.strokeStyle='#ff3050';cx.lineWidth=3;for(let i=0;i<7;i++){const px=f.x+d*(40+i*44),py=GY-6,L=26+Math.sin(u*10+i)*6;cx.globalAlpha=Math.min(1,k*2);cx.beginPath();cx.moveTo(px,py);cx.lineTo(px+d*L,py-L*.7);cx.stroke();cx.beginPath();cx.moveTo(px+d*L,py-L*.7);cx.lineTo(px+d*(L-9),py-L*.7+1);cx.stroke()}cx.globalAlpha=1;gl(cx,f.x,GY-10,70,'#ff3050',.35)},
 mk:(i,h,d,tg)=>{const ox=f.x+d*(60+i*40);return Object.assign(toward({x:ox,y:GY-20},tg,1000,(R(i,3)-.5)*.1),{x:ox,y:GY-20,r:20,dur:1.1,dr:(cx,e,u)=>{const a=Math.atan2(e.vy,e.vx);cx.save();cx.translate(e.x,e.y);cx.rotate(u*8+i);add_(cx,0);cx.fillStyle='#6a6a78';cx.strokeStyle='#2a2a32';cx.lineWidth=2;cx.beginPath();for(let j=0;j<6;j++){const g=j*TAU/6,r=11+R(i,j)*8;cx.lineTo(Math.cos(g)*r,Math.sin(g)*r)}cx.closePath();cx.fill();cx.stroke();cx.restore();add_(cx,1);cx.strokeStyle='#ff3050';cx.lineWidth=3;cx.beginPath();cx.moveTo(e.x-Math.cos(a)*46,e.y-Math.sin(a)*46);cx.lineTo(e.x,e.y);cx.stroke();gl(cx,e.x,e.y,32,'#ff3050',.4)}})}});

/* ======================= PART 3: WHO GETS WHAT ======================= */
/* fighter id -> signature special. Names, colours, KI cost and AI range stay the fighter's own. */
const SPECIALS={
 GLACIO:'iceLance',NULL:'blueOrb',MIMIC:'exterminate',CHAOS:'sandCoffin',VALKYRIE:'heavenWheel',REAPER:'fullCounter',AQUA:'nebula',TESLA:'elThor',BOMBER:'clayBirds',PRISM:'magatama',
 TITAN:'titanSmash',CROW:'amaterasu',BLOOM:'senbon',COSMO:'pegasus',MAGMA:'daiFunka',FANG:'gatsuga',GOLEM:'armoredCharge',SUKUNA:'dismantle',ESCANOR:'cruelSun',EDWARD:'stoneSpikes',
 DIO:'knives',GILGAMESH:'gates',BAKUGO:'apShot',MEGUMI:'divineDogs',SHOTO:'iceWall',ANOS:'ruinEye',WHITEBEARD:'quake',
 CHRONOS:'timeSkip',ASTRAEA:'lightSpeed',ECLIPSE:'hellVortex',DRAKON:'dragonCharge',SPECTRA:'bokken',TEMPEST:'lightningRoar',SOLARA:'santen',MAELSTROM:'sharkBomb',YHWACH:'heiligPfeil',AINZ:'graspHeart',ACCELERATOR:'vectorShot',
 IGNIS:'flameBreath',NYX:'dragonslayer',HOLLOW:'getsuga',GALE:'twister',TANJIRO:'sunDance',SASUKE:'fireball',RENGOKU:'flameTiger',SABER:'invisibleAir',
 ACE:'hiken',MADARA:'fireWall',ASTA:'blackDivider',TOSHIRO:'iceDragon',GIYU:'waterSurface','GOKU BLACK':'scythe',RIMURU:'devour',JIREN:'powerImpact',
 YAMI:'dimRift',AKUMA:'hadoken',SPIRIT:'spiritGun',BROLY:'eraserCannon',BEERUS:'hakai',ALUCARD:'casull',
 BLITZ:'zigzag',ZEPHYR:'kunai',PHANTOM:'shunpo',RONIN:'iai',MIKASA:'odm',LEE:'lotus',AIZEN:'illusion',KAIDO:'bagua',WHIS:'angelic',JINWOO:'daggers',
 VEGETA:'galick',FRIEZA:'deathBeam',YUTA:'loveBeam',PICCOLO:'helixBeam',GOHAN:'masenko',GENOS:'cannon',ULQUIORRA:'ceroOscuras',TRUNKS:'burning',
 COMET:'rockFist',RASEN:'rasengan',SPIRAL:'drill',DUELIST:'vorpal',ZENITH:'thunderClap',KAKASHI:'chidori',ZORO:'threeSword',SANJI:'flambage',
 GRAVI:'shinra',SERAPH:'starfield',MEGUMIN:'explosion',NEJI:'kaiten',AKAZA:'compass',MOB:'psychic',ZENO:'erase',ESDEATH:'lotusIce',
 ATLAS:'airPunch',LUFFY:'pistol',TOXIN:'stinger',KITSUNE:'roseWhip',TOJI:'chain',ALLMIGHT:'texas',
 LEVI:'spinSlash',JOTARO:'ora',KENSHIRO:'hokuto',ITADORI:'divergent',GIORNO:'lifeShot'};
const POSES={iceLance:'fwd',blueOrb:'fwd',exterminate:'up',sandCoffin:'fwd',heavenWheel:'up',fullCounter:'ctr',nebula:'fwd',elThor:'up',clayBirds:'fwd',magatama:'fwd',titanSmash:'up',amaterasu:'fwd',senbon:'fwd',pegasus:'flur',daiFunka:'up',gatsuga:'dash',armoredCharge:'dash',dismantle:'fwd',cruelSun:'up',stoneSpikes:'fwd',knives:'fwd',gates:'up',apShot:'fwd',divineDogs:'fwd',iceWall:'fwd',ruinEye:'up',quake:'fwd',timeSkip:'dash',lightSpeed:'flur',hellVortex:'ctr',dragonCharge:'dash',bokken:'flur',lightningRoar:'fwd',santen:'ctr',sharkBomb:'fwd',heiligPfeil:'up',graspHeart:'up',vectorShot:'fwd',flameBreath:'fwd',getsuga:'fwd',iai:'dash',odm:'dash',lotus:'dash',zigzag:'dash',shunpo:'dash',angelic:'dash',kunai:'fwd',explosion:'up',starfield:'up',bagua:'up',daggers:'up',hakai:'up',compass:'up',lotusIce:'up',dimRift:'up',blackDivider:'up',kaiten:'ctr',sunDance:'flur',spinSlash:'flur',ora:'flur',hokuto:'flur',lifeShot:'flur',flambage:'flur',divergent:'flur'};
/* per-fighter damage trim, applied on top of the old move's damage budget (tuned from AI sims) */
/* AI / auto-aim range override for moves whose reach differs from the old move */
const RG={IGNIS:[60,290],TANJIRO:[0,150],SANJI:[0,140],NEJI:[0,110],SPIRAL:[60,300],RENGOKU:[80,360],RASEN:[60,360],CHIDORI:[60,360],KAKASHI:[60,360],JOTARO:[0,130],KENSHIRO:[0,120],LEVI:[0,130],ITADORI:[0,120],GIORNO:[0,120],ZENITH:[100,420],PICCOLO:[150,700]};
Object.assign(RG,{GLACIO:[100,620],NULL:[100,520],MIMIC:[60,260],CHAOS:[60,520],VALKYRIE:[100,600],REAPER:[0,170],AQUA:[80,500],TESLA:[100,620],BOMBER:[140,520],PRISM:[100,620],TITAN:[40,300],CROW:[100,620],BLOOM:[100,520],COSMO:[0,150],MAGMA:[60,500],FANG:[0,300],GOLEM:[60,320],SUKUNA:[60,420],ESCANOR:[100,600],EDWARD:[60,520],DIO:[150,640],GILGAMESH:[100,640],BAKUGO:[100,620],MEGUMI:[60,560],SHOTO:[60,300],ANOS:[100,640],WHITEBEARD:[0,300],CHRONOS:[0,560],ASTRAEA:[0,200],ECLIPSE:[0,250],DRAKON:[80,460],SPECTRA:[0,150],TEMPEST:[100,700],SOLARA:[0,300],MAELSTROM:[60,520],YHWACH:[100,640],AINZ:[100,640],ACCELERATOR:[100,600]});
const TRIM={"IGNIS":1.08,"GALE":0.6,"TANJIRO":0.99,"SASUKE":1.66,"RENGOKU":1.28,"ACE":1.14,"MADARA":1.02,"MIKASA":1.4,"VEGETA":0.82,"FRIEZA":0.84,"YUTA":1.21,"PICCOLO":0.86,"GOHAN":0.96,"GENOS":0.95,"ULQUIORRA":0.93,"TRUNKS":0.83,"SPIRAL":1.66,"DUELIST":1.6,"ZENITH":1.34,"SERAPH":2.78,"MEGUMIN":1.08,"NEJI":1.79,"TOXIN":2.18,"KITSUNE":1.7,"LEVI":1.33,"GIORNO":0.86,"AKUMA":1.46,"KENSHIRO":1.34,"LEE":1.34,"NYX":1.01,"JOTARO":1.23,"AKAZA":1.12,"RONIN":1.12,"SABER":1.12,"AIZEN":1.12,"BROLY":1.12,"HOLLOW":1.12,"GOKU BLACK":1.12,"WHIS":1.12,"SPIRIT":1.12,"KAKASHI":1.12,"PHANTOM":1.12,"BEERUS":1.12,"JIREN":1.12,"JINWOO":1.12,"ALUCARD":1.12,"RIMURU":1.12,"LUFFY":1.12,"ZORO":1.12,"GRAVI":1.12,"COMET":1.12,"ESDEATH":1.12,"ATLAS":1.12,"ASTA":1.12,"SANJI":1.12,"ALLMIGHT":1.12,"ZEPHYR":1.12,"TOSHIRO":1.12,"BLITZ":1.12,"RASEN":1.12,"ZENO":1.12,"TOJI":1.12,"MOB":1.12,"GIYU":1.12,"YAMI":1.12,"KAIDO":1.12,"ITADORI":1.12};
Object.assign(TRIM,{GLACIO:0.83,NULL:1.42,MIMIC:1.06,CHAOS:1.06,VALKYRIE:0.96,REAPER:0.96,AQUA:1.26,TESLA:1.06,BOMBER:1.43,PRISM:1.16,TITAN:1.54,CROW:0.96,BLOOM:1.32,COSMO:1.59,MAGMA:1.25,FANG:1.16,GOLEM:1.72,SUKUNA:0.87,ESCANOR:1.06,EDWARD:1.16,DIO:0.75,GILGAMESH:0.91,BAKUGO:0.96,MEGUMI:1.60,SHOTO:0.74,ANOS:1.37,WHITEBEARD:1.21,CHRONOS:1.16,ASTRAEA:1.21,ECLIPSE:0.96,DRAKON:1.54,SPECTRA:1.79,TEMPEST:1.43,SOLARA:1.82,MAELSTROM:0.96,YHWACH:0.91,AINZ:1.21,ACCELERATOR:1.53});/* v14 trims (AI sims, 48 fights each vs the old move) */
const baseline={};
function install(){const out=[];for(const id in SPECIALS){const K=A.KIT[id];if(!K||!H[SPECIALS[id]])continue;if(!baseline[id])baseline[id]=K.s;const o=baseline[id];const T=budget(o)*(TRIM[id]||1);
  K.s=Object.assign({},o,{k:'sig',sg:SPECIALS[id],T,nm:o.nm,c:o.c,rg:RG[id]||o.rg,pose:POSES[SPECIALS[id]]||'fwd',d:Math.max(8,Math.round(T/6))});delete K.s.seq;out.push(id)}
 return out}
for(const k in H){const fn=H[k];H[k]=(...a)=>{try{fn(...a)}catch(err){oops('cast',k,err)}}}
const done=install();
const X={mover,add,hitAt,after,lock,timer,shake,gl,add_,ringP,ellRing,slashLine,crescent,bolt,drop,flameBall,snow,rune,star,shard,leaf,heart,spiral,fistP,text,burst,ground,fade,hand,tgt,ahead,foeX,every,R,toward,aimOf,swordP,sunP,volley,strikes,flurry,budget,cl,VW,GY,TAU,sg,oops};
window.BBSIG={clear(){E.length=0},H,tick,draw,SPECIALS,TRIM,install,budget,done,baseline,X};
})();
