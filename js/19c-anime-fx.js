/* ===== v21 ANIME OVERHAUL - live anime eyes, transformation auras, transformation burst, cast-charge FX ===== */
(()=>{
const A=window.BBAPI,N=window.BBAN;if(!A||!N)return;
const TAU=Math.PI*2,RS=A.RS,INK='#15101a',rnd=Math.random,mix=N.mix;
const ok=c=>typeof c==='string'&&/^#[0-9a-f]{6}$/i.test(c);
/* ================= EYES ================= */
function eyes(cx,f,k,T,t,ang,dead){
 if(N.faceless)return true;/* faceless mode: nothing drawn for eyes, brows, nose or mouth */
 const d=f.f,fm=t.f2,form=T&&fm&&fm.es?fm:null,es=(form?fm.es:t.es)||'r',ec=(form?fm.eye:t.eye)||'#222';
 if(!t.es&&!t.hair)return false;
 if(T&&form)ang=true;
 if(/SAITAMA/.test(t.name||''))return false;
 const B0=(N.BASE&&N.BASE[t.name])||{},acs=B0.acc||[],hasA=k=>acs.some(a=>a===k||a.indexOf(k+':')===0),hid=hasA('bangl:m')?1:hasA('bangl')?-1:(t.name==='KAKASHI'?1:0);
 const hurt=f.hp<f.mh*.3;cx.lineCap='round';cx.lineJoin='round';
 const sharp=/^(s|n|sh|mg|sl|rg|cb)$/.test(es),kind=es==='k',dot=es==='d',M=!!(N.isMale&&N.isMale(t.name));
 for(const e of[-1,1]){
  const ex=e*9.6*k+d*1.8*k,ey=-3*k;
  if(hid===e&&!dead&&!(t.name==='KAKASHI'&&T))continue;/* canon: the character's LEFT eye (viewer's right) is hidden - Kakashi's headband, Sanji's and Deidara's bangs */
  if(dead){cx.strokeStyle=INK;cx.lineWidth=1.8*k;cx.beginPath();cx.moveTo(ex-3*k,ey-3*k);cx.lineTo(ex+3*k,ey+3*k);cx.moveTo(ex+3*k,ey-3*k);cx.lineTo(ex-3*k,ey+3*k);cx.stroke();continue}
  const W=(dot?2.3:es==='n'?6:5.7)*k,Hh=(dot?2.8:es==='n'?3.4:sharp?(ang?3.4:4.8):kind?6.6:7.2)*k*(ang&&!dot?.82:1)*(hurt&&!dot?.9:1)*(M&&!dot?.86:1);
  /* eye shape path: slanted for sharp eyes (outer corner raised), rounded for kind/round */
  const sl=sharp?-e*1.6*k:(kind?e*.5*k:0),outer=e;
  const path=()=>{cx.beginPath();cx.moveTo(ex-outer*-W*1,ey);
   cx.moveTo(ex-W,ey+sl*(-1)*.0);cx.ellipse(ex,ey,W,Hh,sharp?e*-.12:0,0,TAU)};
  /* sclera */
  const scl=es==='cb'?'#0e0e16':es==='bk'?'#e8e4fa':es==='ss'||es==='bl'?mix(ec,'#ffffff',.35):'#ffffff';
  cx.save();path();cx.fillStyle=scl;cx.fill();cx.clip();
  if(!dot&&es!=='bk'){
   const ir=es==='bl'||es==='ss'?null:ec,ix=ex+d*1.5*k,iy=ey+.6*k,iw=W*.72,ih=Hh*.96;
   if(ir){const g=cx.createLinearGradient(0,iy-ih,0,iy+ih);g.addColorStop(0,mix(ir,'#000000',.55));g.addColorStop(.55,ir);g.addColorStop(1,mix(ir,'#ffffff',.55));
    cx.fillStyle=g;cx.beginPath();cx.ellipse(ix,iy,iw,ih,0,0,TAU);cx.fill();
    if(es==='sl'){cx.fillStyle=INK;cx.beginPath();cx.ellipse(ix,iy,1*k,ih*.9,0,0,TAU);cx.fill()}
    else if(es==='rg'){cx.strokeStyle=mix(ir,'#000000',.4);cx.lineWidth=.8*k;for(let i=1;i<4;i++){cx.beginPath();cx.ellipse(ix,iy,iw*i/4,ih*i/4,0,0,TAU);cx.stroke()}}
    else if(es==='sh'||es==='mg'){cx.fillStyle=INK;cx.beginPath();cx.arc(ix,iy,1*k,0,TAU);cx.fill();for(let i=0;i<3;i++){const a=i*TAU/3-1.57;cx.beginPath();cx.arc(ix+Math.cos(a)*iw*.6,iy+Math.sin(a)*ih*.6,.85*k,0,TAU);cx.fill()}}
    else{cx.fillStyle=INK;cx.beginPath();cx.ellipse(ix,iy,iw*.42,ih*.5,0,0,TAU);cx.fill()}}
   /* highlights: big upper-left + small lower-right (anime sparkle) */
   if(es!=='sh'&&es!=='mg'||true){cx.fillStyle='#fff';cx.beginPath();cx.arc(ix-iw*.36,iy-ih*.38,Math.max(.9*k,iw*(M?.2:.3)),0,TAU);cx.fill();if(!M){cx.globalAlpha=.8;cx.beginPath();cx.arc(ix+iw*.35,iy+ih*.42,.6*k,0,TAU);cx.fill();cx.globalAlpha=1}}
  }else if(dot){cx.fillStyle=INK;cx.beginPath();cx.arc(ex+d*1*k,ey,1.9*k,0,TAU);cx.fill();cx.fillStyle='#fff';cx.beginPath();cx.arc(ex+d*1*k-.6*k,ey-.7*k,.6*k,0,TAU);cx.fill()}
  else if(es==='bk'){cx.strokeStyle='#b8b0e8';cx.lineWidth=.7*k;for(let i=-2;i<=2;i++){cx.beginPath();cx.moveTo(ex+i*1.4*k,ey-Hh);cx.lineTo(ex+i*.9*k,ey-Hh*.4);cx.stroke()}}
  cx.restore();
  /* thick upper lid line + lash flick, lower lid hint */
  cx.strokeStyle=INK;cx.lineWidth=(kind?2.4:2.9)*k*(M?1.25:1);cx.beginPath();cx.ellipse(ex,ey,W,Hh,sharp?e*-.12:0,Math.PI*1.04,Math.PI*1.96);cx.stroke();
  if(!M){cx.lineWidth=1.3*k;cx.beginPath();cx.moveTo(ex+e*W*.92,ey-Hh*.3);cx.lineTo(ex+e*(W+2.4*k),ey-Hh*(kind?.9:.55));cx.stroke()}
  if(!dot&&!sharp&&!M){cx.lineWidth=.9*k;cx.globalAlpha=.55;cx.beginPath();cx.ellipse(ex,ey,W,Hh,0,Math.PI*.12,Math.PI*.88);cx.stroke();cx.globalAlpha=1}
  if(T&&form&&!dead){cx.save();cx.globalCompositeOperation='lighter';cx.strokeStyle=ok(ec)?ec:'#fff';cx.lineCap='round';cx.globalAlpha=.75;cx.lineWidth=2.2*k;cx.beginPath();cx.moveTo(ex+e*W,ey-.5*k);cx.lineTo(ex+e*(W+10*k),ey-3.4*k);cx.stroke();cx.globalAlpha=.5;cx.lineWidth=1.2*k;cx.beginPath();cx.moveTo(ex+e*W,ey+.8*k);cx.lineTo(ex+e*(W+7*k),ey+.2*k);cx.stroke();cx.restore()}
  /* brows */
  if(!hasA('nobrow')){cx.strokeStyle=INK;cx.lineWidth=(sharp?2.7:2)*k*(M?1.55:1)*(hasA('thick')?1.9:1);cx.beginPath();
   const by=(ang?-10:M?-11.2:-12.2)*k,bi=e*4.6*k+d*1.8*k,bo=e*14*k+d*1.8*k;
   if(sharp){cx.moveTo(bi,by+(ang?2.3:.8)*k);cx.lineTo(bo,by-(ang?1.5:2.6)*k)}else if(kind){cx.moveTo(bi,by+.4*k);cx.quadraticCurveTo((bi+bo)/2,by-2.4*k,bo,by+1*k)}else{cx.moveTo(bi,by+(ang?1.6:.2)*k);cx.quadraticCurveTo((bi+bo)/2,by-1.4*k,bo,by-(ang?.4:0)*k)}
   if(!dot)cx.stroke()}
 }
 /* Sukuna: second pair of eyes under the first */
 if(t.name==='SUKUNA'&&!dead){for(const e of[-1,1]){const ex=e*10.4*k+d*1.8*k,ey=6.2*k;cx.fillStyle='#fff';cx.beginPath();cx.ellipse(ex,ey,4.4*k,2.1*k,0,0,TAU);cx.fill();cx.fillStyle=ok(ec)?ec:'#c01030';cx.beginPath();cx.ellipse(ex+d*1*k,ey,2*k,1.9*k,0,0,TAU);cx.fill();cx.strokeStyle=INK;cx.lineWidth=1.5*k;cx.beginPath();cx.ellipse(ex,ey,4.4*k,2.1*k,0,Math.PI*1.04,Math.PI*1.96);cx.stroke()}}
 /* mouth */
 cx.strokeStyle=INK;cx.lineWidth=1.7*k;cx.beginPath();const mx=d*3*k;
 if(f.as>0||f.dd>0){cx.fillStyle='#7a1a2a';cx.ellipse(mx,9.4*k,3.4*k,2.8*k,0,0,TAU);cx.fill();cx.stroke();cx.fillStyle='#fff';cx.fillRect(mx-2.2*k,7.6*k,4.4*k,1.2*k)}
 else if(hurt){cx.moveTo(mx-3.6*k,11*k);cx.quadraticCurveTo(mx,8.4*k,mx+3.6*k,11*k);cx.stroke()}
 else if(T){cx.moveTo(mx-4*k,9*k);cx.quadraticCurveTo(mx,12*k,mx+4.4*k,8.2*k);cx.stroke()}
 else{cx.moveTo(mx-3.6*k,9.4*k);cx.quadraticCurveTo(mx,(M?10.1:11)*k,mx+3.6*k,9.4*k);cx.stroke()}
 if(T){/* glowing eyes in transformation */cx.save();cx.globalCompositeOperation='lighter';cx.globalAlpha=.55;cx.fillStyle=ok(ec)?ec:'#fff';for(const e of[-1,1]){cx.beginPath();cx.arc(e*9.6*k+d*3*k,-2.6*k,6.4*k,0,TAU);cx.fill()}cx.restore()}
 return true}
/* ================= AURAS ================= */
const tongue=(cx,bx,by,ang,len,w,col,al)=>{const cs=Math.cos(ang),sn=Math.sin(ang),px=-sn,py=cs;cx.globalAlpha=al;cx.fillStyle=col;cx.beginPath();cx.moveTo(bx+px*w,by+py*w);
 cx.bezierCurveTo(bx+px*w*1.5+cs*len*.35,by+py*w*1.5+sn*len*.35,bx+px*w*.35+cs*len*.75,by+py*w*.35+sn*len*.75,bx+cs*len+Math.sin(G().t*9+ang*5)*w*.5,by+sn*len);
 cx.bezierCurveTo(bx-px*w*.35+cs*len*.75,by-py*w*.35+sn*len*.75,bx-px*w*1.5+cs*len*.35,by-py*w*1.5+sn*len*.35,bx-px*w,by-py*w);cx.closePath();cx.fill()};
const G=()=>A.G;
/* ===== v21.8 ELITE AURA LAYER: runs for EVERY fighter form. Common layers (rim light, light pillar, rising wisps, double energy helix, ground shockwaves + glowing cracks) plus one signature effect per aura type. ===== */
const hs=(i,m=1)=>{const v=Math.sin(i*127.1+m*311.7)*43758.5453;return v-Math.floor(v)};
function aura2(cx,c,c2,ty,r,tt,q,hi){
 cx.save();cx.globalCompositeOperation='lighter';cx.lineCap='round';cx.lineJoin='round';
 const pul=.5+.5*Math.sin(tt*7);
 /* light pillar behind the body */
 {const pw=r*(1.05+.14*Math.sin(tt*6)),gp=cx.createLinearGradient(0,-r*7.5,0,r*1.2);gp.addColorStop(0,c+'00');gp.addColorStop(.55,c+'38');gp.addColorStop(1,c2+'70');cx.globalAlpha=.6*q;cx.fillStyle=gp;cx.fillRect(-pw,-r*7.5,pw*2,r*8.7);
  cx.globalAlpha=.25*q;cx.fillRect(-pw*.4,-r*7.5,pw*.8,r*8.7)}
 /* rim light */
 cx.strokeStyle=c;cx.globalAlpha=(.45+.35*pul)*q;cx.lineWidth=r*.2;cx.beginPath();cx.arc(0,0,r*1.13,0,TAU);cx.stroke();
 cx.strokeStyle=c2;cx.globalAlpha=.75*q;cx.lineWidth=r*.07;cx.beginPath();cx.arc(0,0,r*1.06,0,TAU);cx.stroke();
 /* rising aura wisps */
 const nw=hi?16:8;cx.lineWidth=2.4;
 for(let i=0;i<nw;i++){const ph=(tt*1.15+hs(i)*1)%1,x0=(hs(i,2)-.5)*r*2.5,y0=r*.95-ph*r*4.6,len=r*(.7+hs(i,3)*.9)*(1-ph*.4),sw=Math.sin(tt*4+i)*r*.2;
  cx.globalAlpha=Math.sin(ph*Math.PI)*.8*q;cx.strokeStyle=i%3?c:c2;cx.beginPath();cx.moveTo(x0,y0);cx.quadraticCurveTo(x0+sw,y0-len*.5,x0+sw*.4,y0-len);cx.stroke()}
 /* double energy helix */
 for(let h=0;h<2;h++){cx.strokeStyle=h?c2:c;cx.lineWidth=h?1.6:3.2;cx.beginPath();
  for(let j=0;j<=26;j++){const u=j/26,a=u*TAU*1.7+tt*5+h*Math.PI,x=Math.sin(a)*r*(1.3-u*.4),y=r*1-u*r*3.8;j?cx.lineTo(x,y):cx.moveTo(x,y)}
  cx.globalAlpha=.5*q;cx.stroke()}
 /* ground: expanding shockwaves + glowing cracks + dust */
 for(let i=0;i<3;i++){const ph=(tt*.9+i/3)%1;cx.globalAlpha=(1-ph)*.7*q;cx.strokeStyle=i%2?c2:c;cx.lineWidth=4*(1-ph)+1;cx.beginPath();cx.ellipse(0,r*1.04,r*(1.2+ph*2.6),r*(.3+ph*.5),0,0,TAU);cx.stroke()}
 cx.strokeStyle=c2;cx.lineWidth=2.2;cx.globalAlpha=.55*q;
 for(let i=0;i<7;i++){const sd=i%2?-1:1,L=r*(1.1+hs(i,4)*1.0),a=.15+hs(i,5)*.5;cx.beginPath();cx.moveTo(sd*r*.5,r*1.04);cx.lineTo(sd*(r*.5+L*.55),r*1.04+L*a*.25);cx.lineTo(sd*(r*.5+L),r*1.04+L*a*.2);cx.stroke()}
 /* ---- signature effect per aura type ---- */
 const orb=(n,rx,ry,sp,fn)=>{for(let i=0;i<n;i++){const a=i*TAU/n+tt*sp;fn(Math.cos(a)*rx,Math.sin(a)*ry-r*.2,a,i)}};
 if(ty==='fl'||ty==='bl'){/* flying sparks + heat flare */
  for(let i=0;i<(hi?14:7);i++){const ph=(tt*1.3+hs(i,6))%1,a=-Math.PI/2+(hs(i,7)-.5)*1.9,d=r*(1+ph*3.6);cx.globalAlpha=(1-ph)*.95*q;cx.fillStyle=i%2?c2:'#fff';cx.save();cx.translate(Math.cos(a)*d,Math.sin(a)*d);cx.rotate(a);cx.fillRect(-4,-1,8,2);cx.restore()}}
 if(ty==='lt'){/* persistent forked lightning wrapped around the body */
  cx.lineWidth=2.4;for(let i=0;i<(hi?5:3);i++){const a=hs(i+(tt*9|0),8)*TAU;let x=Math.cos(a)*r*1.1,y=Math.sin(a)*r*1.1;cx.globalAlpha=.95*q;cx.strokeStyle=c2;cx.beginPath();cx.moveTo(x,y);
   for(let j=1;j<=5;j++){x+=Math.cos(a+(hs(i+j,9)-.5)*1.6)*r*.42;y+=Math.sin(a+(hs(i+j,10)-.5)*1.6)*r*.42;cx.lineTo(x,y)}cx.stroke()}
  cx.globalAlpha=.4*q;cx.fillStyle=c2;cx.beginPath();cx.arc(0,0,r*(1.15+.1*Math.sin(tt*30)),0,TAU);cx.fill()}
 if(ty==='ic'){/* orbiting ice shards + frost mist */
  cx.fillStyle=c2;orb(8,r*1.75,r*1.25,.9,(x,y,a)=>{cx.globalAlpha=.9*q;cx.save();cx.translate(x,y);cx.rotate(a+tt);cx.beginPath();cx.moveTo(0,-11);cx.lineTo(4,0);cx.lineTo(0,11);cx.lineTo(-4,0);cx.closePath();cx.fill();cx.restore()});
  const mg=cx.createRadialGradient(0,r*1.05,0,0,r*1.05,r*2.6);mg.addColorStop(0,'#ffffff88');mg.addColorStop(1,'#ffffff00');cx.globalAlpha=.6*q;cx.fillStyle=mg;cx.beginPath();cx.ellipse(0,r*1.05,r*2.6,r*.7,0,0,TAU);cx.fill()}
 if(ty==='dk'){/* writhing shadow tendrils with a lit core */
  cx.globalCompositeOperation='source-over';for(let i=0;i<7;i++){const a=i*TAU/7+tt*.6,w=Math.sin(tt*3+i)*r*.6,x1=Math.cos(a)*r*1.2,y1=Math.sin(a)*r*1.2,x2=Math.cos(a+.5)*r*2.6+w,y2=Math.sin(a+.5)*r*2.6-r*.5;cx.strokeStyle='#14081c';cx.globalAlpha=.7*q;cx.lineWidth=r*.28;cx.beginPath();cx.moveTo(x1,y1);cx.quadraticCurveTo((x1+x2)/2+w,(y1+y2)/2,x2,y2);cx.stroke();cx.strokeStyle=c;cx.globalAlpha=.7*q;cx.lineWidth=2;cx.stroke()}}
 if(ty==='bl'){cx.globalCompositeOperation='source-over';for(let i=0;i<6;i++){const ph=(tt*.8+i/6)%1,x=(hs(i,11)-.5)*r*2.2,y=-ph*r*3.4;cx.globalAlpha=(1-ph)*.85*q;cx.fillStyle='#9a0a0a';cx.beginPath();cx.ellipse(x,y+r*.8,r*.1,r*.2,0,0,TAU);cx.fill()}}
 if(ty==='gd'){/* angelic halo, god rays, sparkles */
  cx.save();cx.rotate(tt*.15);cx.fillStyle=c2;cx.globalAlpha=.12*q;for(let i=0;i<10;i++){const a=i*TAU/10;cx.beginPath();cx.moveTo(0,0);cx.lineTo(Math.cos(a-.07)*r*5,Math.sin(a-.07)*r*5);cx.lineTo(Math.cos(a+.07)*r*5,Math.sin(a+.07)*r*5);cx.closePath();cx.fill()}cx.restore();
  cx.strokeStyle=c2;cx.lineWidth=3.2;cx.globalAlpha=.9*q;cx.beginPath();cx.ellipse(0,-r*1.95,r*.95,r*.26,0,0,TAU);cx.stroke();cx.strokeStyle=c;cx.lineWidth=1.5;cx.beginPath();cx.ellipse(0,-r*1.95,r*1.15,r*.34,0,0,TAU);cx.stroke();
  cx.fillStyle='#fff';for(let i=0;i<8;i++){const ph=(tt*.7+hs(i,12))%1,x=(hs(i,13)-.5)*r*3,y=r*1.2-ph*r*3.8;cx.globalAlpha=Math.sin(ph*Math.PI)*q;cx.fillRect(x-5,y-.8,10,1.6);cx.fillRect(x-.8,y-5,1.6,10)}}
 if(ty==='wt'){/* orbiting water drops and rings */
  cx.fillStyle=c2;orb(9,r*1.6,r*1.1,1.1,(x,y)=>{cx.globalAlpha=.85*q;cx.beginPath();cx.arc(x,y,r*.12,0,TAU);cx.fill()});
  cx.strokeStyle=c;cx.lineWidth=2;for(let i=0;i<2;i++){cx.globalAlpha=.6*q;cx.beginPath();cx.ellipse(0,0,r*(1.5+i*.4),r*(.5+i*.1),tt*(i?-1:1)*.9,0,TAU);cx.stroke()}}
 if(ty==='wd'){/* tornado arcs */
  cx.strokeStyle=c2;cx.lineWidth=3;for(let i=0;i<4;i++){const a0=tt*3+i*1.6,y=-r*(.8-i*.5);cx.globalAlpha=.7*q;cx.beginPath();cx.ellipse(0,y,r*(1.5-i*.1),r*.42,0,a0,a0+2.2);cx.stroke()}}
 if(ty==='sp'){/* orbiting spirit flames */
  cx.fillStyle=c2;orb(5,r*1.7,r*1.15,.8,(x,y,a)=>{cx.globalAlpha=.85*q;cx.save();cx.translate(x,y);cx.rotate(a+Math.PI/2);cx.beginPath();cx.moveTo(0,-r*.4);cx.quadraticCurveTo(r*.22,-r*.05,0,r*.2);cx.quadraticCurveTo(-r*.22,-r*.05,0,-r*.4);cx.fill();cx.restore()})}
 if(ty==='sd'){/* sand ring storm */
  cx.fillStyle=c;for(let i=0;i<(hi?40:20);i++){const a=i*2.399+tt*(1.2+hs(i,14)),ph=(tt*.5+hs(i,15))%1,rr=r*(1.5+hs(i,16)*1.1);cx.globalAlpha=.85*q;cx.fillRect(Math.cos(a)*rr,Math.sin(a)*rr*.5-ph*r*2+r*.5,3.4,3.4)}}
 if(ty==='ps'){/* rotating rune hexagon */
  cx.save();cx.rotate(tt*.8);cx.strokeStyle=c2;cx.lineWidth=2.2;cx.globalAlpha=.8*q;cx.beginPath();for(let i=0;i<=6;i++){const a=i*TAU/6;i?cx.lineTo(Math.cos(a)*r*1.95,Math.sin(a)*r*1.95):cx.moveTo(Math.cos(a)*r*1.95,Math.sin(a)*r*1.95)}cx.stroke();
  cx.strokeStyle=c;cx.rotate(-tt*1.6);cx.beginPath();for(let i=0;i<=3;i++){const a=i*TAU/3;i?cx.lineTo(Math.cos(a)*r*1.55,Math.sin(a)*r*1.55):cx.moveTo(Math.cos(a)*r*1.55,Math.sin(a)*r*1.55)}cx.stroke();cx.restore()}
 if(ty==='st'){/* orbiting planets */
  cx.strokeStyle=c2;cx.lineWidth=1.4;cx.globalAlpha=.4*q;cx.beginPath();cx.ellipse(0,-r*.2,r*1.9,r*1.25,0,0,TAU);cx.stroke();
  cx.fillStyle='#fff';orb(3,r*1.9,r*1.25,.7,(x,y,a,i)=>{cx.globalAlpha=.95*q;cx.beginPath();cx.arc(x,y,r*(.1+i*.04),0,TAU);cx.fill()})}
 cx.restore();cx.globalAlpha=1}
function aura(cx,f,T,q){
 if(!T||f.di==null||f.boss)return false;const t=RS[f.di],fm=t&&t.f2;if(!fm||!fm.au)return false;
 const r=f.r,tt=G().t,c=ok(fm.ac)?fm.ac:(ok(f.c2)?f.c2:'#ffd84a'),c2=ok(fm.ac2)?fm.ac2:'#ffffff',ty=fm.au,hi=A.QL>1;
 cx.save();
 /* soft halo */
 cx.globalCompositeOperation='lighter';
 const g=cx.createRadialGradient(0,0,r*.5,0,0,r*2.9);g.addColorStop(0,c+'aa');g.addColorStop(.5,c+'33');g.addColorStop(1,c+'00');cx.globalAlpha=.7*q;cx.fillStyle=g;cx.beginPath();cx.arc(0,0,r*2.9,0,TAU);cx.fill();
 cx.globalCompositeOperation='source-over';
 /* flame / energy tongues (anime aura crown): tall, sharp, flickering */
 const shape={fl:[15,2.2,.34],bl:[15,2.3,.36],gd:[13,1.9,.28],lt:[11,1.8,.22],dk:[13,2,.38],ic:[9,1.4,.3],wt:[11,1.5,.4],wd:[9,1.6,.2],sp:[12,1.9,.34],sd:[11,1.5,.3],ps:[9,1.3,.26],st:[11,1.7,.24]}[ty]||[12,1.8,.3],n=hi?shape[0]:Math.ceil(shape[0]*.6);
 /* v21.2 anime flame crown: three layered, merged flame sheets (outer colour, inner accent, white core) rising from the shoulders, tallest in the middle, swaying */
 {const nn=hi?7:5,hs=shape[1]/2.2,LY=[[1,c,.62],[.7,c2,.72],[.42,'#ffffff',.85]];
  for(let L=0;L<3;L++){const sc=LY[L][0],kk=L?.8:1;cx.globalAlpha=LY[L][2]*q;cx.fillStyle=LY[L][1];cx.beginPath();
   const bx=i=>Math.cos(-Math.PI*(1.12-1.24*i/nn))*r*1.12*kk,by=i=>Math.sin(-Math.PI*(1.12-1.24*i/nn))*r*1.0*kk+r*.3;
   cx.moveTo(bx(0),by(0));
   for(let i=0;i<nn;i++){const u=(i+.5)/nn,mid=1-Math.abs(u-.5)*1.5,fl=.5+.5*Math.sin(tt*9+i*2.4+L*1.3),h=r*(1.5+(2.5+hs*.8)*mid*(.72+.4*fl))*sc,sw=Math.sin(tt*5+i*1.9)*r*.28,
     px=(bx(i)+bx(i+1))/2*1.1+sw,py=-h+r*.3;
    cx.quadraticCurveTo(bx(i)+(px-bx(i))*.1,py+h*.5,px,py);cx.quadraticCurveTo(bx(i+1)+(px-bx(i+1))*.1,py+h*.5,bx(i+1),by(i+1))}
   cx.closePath();cx.fill()}}
 cx.globalAlpha=1;
 /* type overlays */
 const arc=(x0,y0,x1,y1,col,wd)=>{let px=x0,py=y0;cx.strokeStyle=col;cx.lineWidth=wd;cx.beginPath();cx.moveTo(px,py);for(let j=1;j<=5;j++){const u=j/5;cx.lineTo(x0+(x1-x0)*u+(rnd()-.5)*r*.7*(j<5),y0+(y1-y0)*u+(rnd()-.5)*r*.7*(j<5))}cx.stroke()};
 if(ty==='lt'||ty==='gd'&&rnd()<.35){for(let i=0;i<(hi?3:1);i++){const a=rnd()*TAU;cx.globalAlpha=q;arc(Math.cos(a)*r*.9,Math.sin(a)*r*.9,Math.cos(a+.5)*r*2.1,Math.sin(a+.5)*r*2.1,c2,3);arc(Math.cos(a)*r*.9,Math.sin(a)*r*.9,Math.cos(a+.5)*r*2.1,Math.sin(a+.5)*r*2.1,c,1.3)}}
 if(ty==='gd'){cx.globalAlpha=.13*q;cx.fillStyle=c2;for(let i=-3;i<=3;i++){const x=i*r*.55,h=r*(2.6+Math.sin(tt*5+i)*.7);cx.fillRect(x-1.5,-h-r*.4,3,h)}}
 if(ty==='ic'){cx.globalAlpha=.85*q;for(let i=0;i<7;i++){const a=i*TAU/7+Math.sin(tt*1.4+i)*.25,rr=r*(1.5+.25*Math.sin(tt*2+i));cx.fillStyle=i%2?c2:c;cx.beginPath();const x=Math.cos(a)*rr,y=Math.sin(a)*rr*.9-r*.3;cx.moveTo(x,y-9);cx.lineTo(x+4,y);cx.lineTo(x,y+9);cx.lineTo(x-4,y);cx.closePath();cx.fill()}}
 if(ty==='dk'||ty==='bl'){cx.globalAlpha=.28*q;for(let i=0;i<7;i++){const ph=(tt*.7+i/7)%1,x=Math.sin(i*5.1)*r*1.1,y=r*.9-ph*r*3.4;cx.fillStyle=ty==='bl'?'#2a0000':'#14081c';cx.beginPath();cx.arc(x,y,r*(.28+ph*.3),0,TAU);cx.fill()}}
 if(ty==='wt'){cx.strokeStyle=c2;cx.lineWidth=2.5;for(let i=0;i<3;i++){const ph=(tt*.9+i/3)%1;cx.globalAlpha=(1-ph)*.7*q;cx.beginPath();cx.ellipse(0,r*1.05,r*(1.1+ph*1.4),r*(.28+ph*.3),0,0,TAU);cx.stroke()}}
 if(ty==='wd'){cx.strokeStyle=c2;cx.lineWidth=2.2;cx.lineCap='round';for(let i=0;i<8;i++){const ph=(tt*1.6+i/8)%1,x=Math.sin(i*4.3)*r*1.2,y=r*.9-ph*r*3;cx.globalAlpha=(1-ph)*.8*q;cx.beginPath();cx.moveTo(x,y);cx.quadraticCurveTo(x+r*.35,y-r*.35,x+r*.1,y-r*.8);cx.stroke()}}
 if(ty==='sp'){cx.globalAlpha=.5*q;cx.fillStyle=c2;for(let i=0;i<6;i++){const ph=(tt*.6+i/6)%1,x=Math.sin(i*3.7)*r*1.2,y=r*.8-ph*r*2.8;cx.beginPath();cx.ellipse(x,y,r*.14,r*.24,0,0,TAU);cx.fill()}}
 if(ty==='sd'){cx.fillStyle=c;for(let i=0;i<22;i++){const ph=(tt*.8+i/22)%1,a=i*2.4+tt*1.5,rr=r*(1.2+ph*1.3);cx.globalAlpha=(1-ph)*.9*q;cx.fillRect(Math.cos(a)*rr,Math.sin(a)*rr*.9-ph*r,3,3)}}
 if(ty==='ps'){cx.strokeStyle=c;cx.lineWidth=2.4;for(let i=0;i<3;i++){const ph=(tt*.7+i/3)%1;cx.globalAlpha=(1-ph)*.8*q;cx.beginPath();cx.arc(0,0,r*(1.2+ph*1.5),0,TAU);cx.stroke()}}
 if(ty==='st'){cx.fillStyle='#fff';for(let i=0;i<14;i++){const ph=(tt*.5+i/14)%1,x=Math.sin(i*7.3)*r*1.7,y=r*1.2-ph*r*3.2;cx.globalAlpha=Math.sin(ph*Math.PI)*q;cx.beginPath();cx.moveTo(x,y-4);cx.lineTo(x+1.4,y);cx.lineTo(x,y+4);cx.lineTo(x-1.4,y);cx.closePath();cx.fill();cx.fillRect(x-4,y-.7,8,1.4)}}
 /* embers rising */
 cx.fillStyle=c2;for(let i=0;i<(hi?10:5);i++){const ph=(tt*.9+i/10)%1,x=Math.sin(i*6.1)*r*1.3,y=r*.9-ph*r*3.1;cx.globalAlpha=(1-ph)*.9*q;cx.fillRect(x-1.5,y-1.5,3,3)}
 /* ground ring */
 cx.globalAlpha=.5*q;cx.strokeStyle=c;cx.lineWidth=3;cx.beginPath();cx.ellipse(0,r*1.02,r*(1.5+.1*Math.sin(tt*8)),r*.34,0,0,TAU);cx.stroke();
 cx.restore();cx.globalAlpha=1;try{aura2(cx,c,c2,ty,r,tt,Math.min(1,q),hi)}catch(e){}return true}
/* ================= TRANSFORMATION BURST (inside the transform cinematic, world coordinates) ================= */
function tcine(cx,f,k){
 const t=RS[f.di],fm=t.f2||{},c=ok(fm.ac)?fm.ac:(ok(f.tc)?f.tc:'#ffd84a'),c2=ok(fm.ac2)?fm.ac2:'#ffffff',x=f.x,y=f.y-f.r,gy=A.GY,tt=G().t;
 cx.save();cx.lineCap='round';
 /* anime speed lines converging then exploding */
 const burst=k>.66,n=44;cx.globalCompositeOperation='lighter';
 for(let i=0;i<n;i++){const a=i*TAU/n+Math.sin(i*12.9)*.05,L=140+((i*37)%90)*3,rin=burst?60+(k-.66)*1800:Math.max(30,320-k*360),r0=rin,r1=rin+L*(burst?1:.5);
  cx.globalAlpha=(burst?Math.max(0,1-(k-.66)*3):.55)*(.35+(i%3)*.2);cx.strokeStyle=i%3?c:c2;cx.lineWidth=1.5+(i%4);cx.beginPath();cx.moveTo(x+Math.cos(a)*r0,y+Math.sin(a)*r0);cx.lineTo(x+Math.cos(a)*r1,y+Math.sin(a)*r1);cx.stroke()}
 /* energy pillar */
 const pw=(18+k*70)*(burst?1.6:1),gp=cx.createLinearGradient(x-pw,0,x+pw,0);gp.addColorStop(0,c+'00');gp.addColorStop(.5,c2);gp.addColorStop(1,c+'00');cx.globalAlpha=Math.min(1,k*1.4)*(burst?.55:.35);cx.fillStyle=gp;cx.fillRect(x-pw,-200,pw*2,gy+200);
 /* rising rocks + ground cracks */
 cx.globalCompositeOperation='source-over';cx.fillStyle='#2a2430';cx.strokeStyle=c;cx.lineWidth=1.5;
 for(let i=0;i<9;i++){const sd=Math.sin(i*91.7),rx=x+sd*180+(i-4)*14,rise=Math.max(0,k*1.5-i*.05)*(60+((i*53)%70)),ry=gy-rise;cx.globalAlpha=Math.min(1,k*2)*.9;cx.beginPath();cx.moveTo(rx-9,ry+10);cx.lineTo(rx-4,ry-8);cx.lineTo(rx+6,ry-6);cx.lineTo(rx+10,ry+9);cx.closePath();cx.fill();cx.stroke()}
 cx.strokeStyle=c2;cx.lineWidth=2.5;cx.globalAlpha=Math.min(1,k*2);for(let i=0;i<7;i++){const a=Math.PI*(.04+i*.15),L=(60+((i*41)%80))*Math.min(1,k*2.2);cx.beginPath();cx.moveTo(x,gy+4);cx.lineTo(x+Math.cos(a)*L*(i%2?-1:1)*1.3,gy+4+Math.sin(a)*L*.22);cx.lineTo(x+Math.cos(a)*L*1.7*(i%2?-1:1),gy+4+Math.sin(a)*L*.34);cx.stroke()}
 /* shockwave rings + white flash on the transformation instant */
 if(burst){const e=k-.66;for(let i=0;i<3;i++){const rr=Math.max(0,e-i*.025)*1900;cx.globalAlpha=Math.max(0,.9-e*3.2);cx.strokeStyle=i?c:c2;cx.lineWidth=10-i*3;cx.beginPath();cx.arc(x,y,rr,0,TAU);cx.stroke()}
  cx.globalCompositeOperation='lighter';const fl=Math.max(0,.9-e*5);if(fl>0){cx.globalAlpha=fl;cx.fillStyle='#fff';cx.fillRect(x-900,-500,1800,1300)}}
 /* lightning arcs in the form's colour */
 cx.globalCompositeOperation='source-over';for(let i=0;i<2+(k*3|0);i++){const bx=x+(rnd()-.5)*320;cx.globalAlpha=.9;A.jag&&0;let px=bx,py=-60;cx.strokeStyle=c;cx.lineWidth=5;cx.beginPath();cx.moveTo(px,py);for(let j=1;j<=7;j++){px+=(x-px)*.18+(rnd()-.5)*50;py=-60+(y+40+60)*j/7;cx.lineTo(px,py)}cx.stroke();cx.strokeStyle='#fff';cx.lineWidth=1.8;cx.stroke()}
 /* v21.8: particles spiralling into the body while charging, star flare + ground ripples + tinted flash on the burst */
 cx.globalCompositeOperation='lighter';
 if(!burst){for(let i=0;i<36;i++){const ph=(k*1.6+i/36)%1,a=i*2.399+k*9,d=(1-ph)*260+20;cx.globalAlpha=ph*.9;cx.fillStyle=i%2?c2:c;cx.fillRect(x+Math.cos(a)*d-2,y+Math.sin(a)*d*.8-2,4,4)}}
 else{const e=k-.66,sz=Math.min(1,e*5)*520*(1-Math.min(1,e*1.4)*.5);cx.globalAlpha=Math.max(0,1-e*2.4);cx.fillStyle=c2;cx.beginPath();for(let i=0;i<8;i++){const a=i*Math.PI/4+.2,rr=i%2?sz*.22:sz;cx.lineTo(x+Math.cos(a)*rr,y+Math.sin(a)*rr)}cx.closePath();cx.fill();
  for(let i=0;i<3;i++){const rr=Math.max(0,e-i*.04)*1500;cx.globalAlpha=Math.max(0,.8-e*2.6);cx.strokeStyle=i?c:c2;cx.lineWidth=7-i*2;cx.beginPath();cx.ellipse(x,gy,rr,rr*.16,0,0,TAU);cx.stroke()}
  const fl2=Math.max(0,.5-e*3);if(fl2>0){cx.globalAlpha=fl2;cx.fillStyle=c;cx.fillRect(x-900,-500,1800,1300)}}
 cx.restore();cx.globalAlpha=1}
/* ================= CAST CHARGE FX (replaces nothing: sits behind the poses) ================= */
function cast(cx,f,r,d,c,p){
 const col=ok(c.c)?c.c:(ok(f.c2)?f.c2:'#ffffff'),tt=G().t,pw=Math.min(1,p*2.2)*(1-Math.max(0,(p-.75)*4));if(pw<=0)return;
 cx.save();cx.globalCompositeOperation='lighter';cx.lineCap='round';
 /* converging streaks toward the hands (fixed directions, no rotation) */
 for(let i=0;i<12;i++){const a=i*TAU/12+Math.sin(i*5.3)*.2,ph=(tt*1.8+i/12)%1,r0=r*(3.2-2.2*ph),r1=r0-r*.8*(1-ph*.4);cx.globalAlpha=pw*.55*ph;cx.strokeStyle=i%3?col:'#fff';cx.lineWidth=1.6+ph*1.6;cx.beginPath();cx.moveTo(d*r*.9+Math.cos(a)*r0,r*.2+Math.sin(a)*r0);cx.lineTo(d*r*.9+Math.cos(a)*r1,r*.2+Math.sin(a)*r1);cx.stroke()}
 /* glyph ring on the floor */
 cx.globalAlpha=pw*.7;cx.strokeStyle=col;cx.lineWidth=2.5;cx.beginPath();cx.ellipse(0,r*1.04,r*(1.6+.5*pw),r*.36,0,0,TAU);cx.stroke();cx.globalAlpha=pw*.4;cx.beginPath();cx.ellipse(0,r*1.04,r*(1+.35*pw),r*.22,0,0,TAU);cx.stroke();
 /* rising sparks */
 cx.fillStyle='#fff';for(let i=0;i<8;i++){const ph=(tt*1.1+i/8)%1,x=Math.sin(i*4.7)*r*1.4;cx.globalAlpha=pw*(1-ph);cx.fillRect(x-1.5,r*1.1-ph*r*3.2,3,3)}
 cx.restore();cx.globalAlpha=1}
window.BBAN.eyes=eyes;window.BBAN.aura=aura;window.BBAN.tcine=tcine;window.BBAN.cast=cast;window.BBAN.has=f=>{try{const t=RS[f.di];return !!(t&&t.f2&&t.f2.au)}catch(e){return false}};
})();
