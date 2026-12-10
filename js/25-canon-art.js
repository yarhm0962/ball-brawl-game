/* ===== v22 CANON ART - hand-drawn character sprites =====
   Replaces the generic parametric painter (js/19b) for every fighter listed in ART below.
   Each entry draws that character's own hair, headwear, collar/outfit and signature details (and, if the fighter has a revive form, the form too).
   Fighters NOT listed here keep the old look until they get their own entry.
   Coordinates: head circle radius 28 at (0,0), y up = negative. Keep everything inside +-41.
   Entry:  NAME:{ base:(g,H)=>{...}, form:(g,H)=>{...} }   base / form each draw in 4 layers via H.layers({back,body,front}) -- see examples.
   FACELESS: eyes/nose/mouth are not drawn (game setting); eye-bound items like blindfolds are fine. */
(()=>{
const A=window.BBAPI,N=window.BBAN;if(!A||!N)return;
const TAU=Math.PI*2,INK='#15101a',RS=A.RS;
const mix=N.mix,dk=N.dk,lt=N.lt;

/* ---------- drawing toolkit ---------- */
const ln=(g,w,c)=>{g.lineWidth=w;g.strokeStyle=c||INK};
const poly=(g,pts,close=true)=>{g.beginPath();g.moveTo(pts[0][0],pts[0][1]);for(let i=1;i<pts.length;i++)g.lineTo(pts[i][0],pts[i][1]);if(close)g.closePath()};
/* smooth closed/open curve through points (Catmull-Rom -> bezier) */
const smooth=(g,pts,close=true,t=.5)=>{const n=pts.length,P=i=>pts[(i+n)%n];g.beginPath();g.moveTo(pts[0][0],pts[0][1]);const m=close?n:n-1;
 for(let i=0;i<m;i++){const p0=close?P(i-1):pts[Math.max(0,i-1)],p1=P(i),p2=close?P(i+1):pts[i+1],p3=close?P(i+2):pts[Math.min(n-1,i+2)];
  g.bezierCurveTo(p1[0]+(p2[0]-p0[0])*t/3*2*.5*1.0,p1[1]+(p2[1]-p0[1])*t/3*2*.5*1.0,p2[0]-(p3[0]-p1[0])*t/3*2*.5*1.0,p2[1]-(p3[1]-p1[1])*t/3*2*.5*1.0,p2[0],p2[1])}
 if(close)g.closePath()};
const fs=(g,fill,lw=2.2)=>{g.fillStyle=fill;g.fill();ln(g,lw);g.stroke()};
/* curved hair blade: base (bx,by) -> tip (tx,ty), half-width w, bend = sideways bulge. A lighter streak runs down one side, a darker one along the other. */
const blade=(g,bx,by,tx,ty,w,bend,fill,o={})=>{const dx=tx-bx,dy=ty-by,L=Math.hypot(dx,dy)||1,nx=-dy/L,ny=dx/L,mx=bx+dx*.5+nx*bend,my=by+dy*.5+ny*bend;
 const side=()=>{g.moveTo(bx-nx*w,by-ny*w);g.quadraticCurveTo(mx-nx*w*.9,my-ny*w*.9,tx,ty);g.quadraticCurveTo(mx+nx*w*.9,my+ny*w*.9,bx+nx*w,by+ny*w)};
 g.beginPath();side();g.closePath();g.fillStyle=fill;g.fill();ln(g,o.lw||2.2);g.beginPath();side();g.stroke();
 if(o.hi!==false){g.save();g.globalAlpha=o.ha||.55;g.strokeStyle=o.hc||lt(fill);g.lineWidth=1.2;g.lineCap='round';g.beginPath();g.moveTo(bx+dx*.18-nx*w*.35,by+dy*.18-ny*w*.35);g.quadraticCurveTo(mx-nx*w*.4,my-ny*w*.4,bx+dx*.82-nx*w*.05,by+dy*.82-ny*w*.05);g.stroke();g.restore()}};
/* fan of blades: list of [bx,by,tx,ty,w,bend] */
const fan=(g,list,fill,o)=>{for(const s of list)blade(g,s[0],s[1],s[2],s[3],s[4],s[5]||0,s[6]||fill,o)};
const inHead=(g,fn,r=28)=>{g.save();g.beginPath();g.arc(0,0,r,0,TAU);g.clip();fn();g.restore()};
const circ=(g,x,y,r)=>{g.beginPath();g.arc(x,y,r,0,TAU)};
const ell=(g,x,y,rx,ry,a=0)=>{g.beginPath();g.ellipse(x,y,rx,ry,a,0,TAU)};
const glowC=(g,x,y,r,c,a=.6)=>{const q=g.createRadialGradient(x,y,0,x,y,r);q.addColorStop(0,c);q.addColorStop(1,c+'00');g.save();g.globalAlpha=a;g.fillStyle=q;circ(g,x,y,r);g.fill();g.restore()};
const dots=(g,pts,r,c)=>{g.fillStyle=c;for(const p of pts){circ(g,p[0],p[1],r);g.fill()}};
/* head disc with outline, cel shading */
const head=(g,skin,o={})=>{g.fillStyle=INK;circ(g,0,0,30.5);g.fill();g.fillStyle=skin;circ(g,0,0,28);g.fill();
 g.save();circ(g,0,0,28);g.clip();g.fillStyle=dk(skin);g.globalAlpha=.26;g.beginPath();g.arc(-5,-6,34,0,TAU);g.arc(0,0,44,0,TAU,true);g.fill();
 if(o.jaw!==false){g.globalAlpha=.2;ell(g,0,27,25,11);g.fill()}g.restore()};
const rim=g=>{g.strokeStyle='#ffffff55';g.lineWidth=2;g.beginPath();g.arc(0,0,25.5,Math.PI*1.08,Math.PI*1.5);g.stroke()};
const spark=(g,a=.5)=>{g.save();g.fillStyle='#fff';g.globalAlpha=a;g.beginPath();g.moveTo(-15,-20);g.lineTo(-13.5,-15.5);g.lineTo(-9,-14);g.lineTo(-13.5,-12.5);g.lineTo(-15,-8);g.lineTo(-16.5,-12.5);g.lineTo(-21,-14);g.lineTo(-16.5,-15.5);g.closePath();g.fill();g.restore()};
/* cloth fold lines */
const fold=(g,x0,y0,x1,y1,c,w=1.3)=>{g.save();g.strokeStyle=c;g.lineWidth=w;g.globalAlpha=.7;g.beginPath();g.moveTo(x0,y0);g.quadraticCurveTo((x0+x1)/2+2,(y0+y1)/2,x1,y1);g.stroke();g.restore()};
/* chest "V" of skin between two lapels (opening), returns nothing */
const vOpen=(g,skin,w=7,d=14,y0=17)=>{g.fillStyle=skin;poly(g,[[-w,y0],[0,y0+d],[w,y0]]);g.fill();ln(g,1.8);g.stroke()};

/* hair cap: covers the head above a curved hairline (y0 at the sides, sag = how far it dips in the middle). Outlined. */
const cap=(g,fill,y0=-13,sag=4,hc)=>{g.save();g.beginPath();g.arc(0,0,28.6,0,TAU);g.clip();g.beginPath();g.moveTo(-32,y0);g.quadraticCurveTo(0,y0+sag*2,32,y0);g.lineTo(32,-40);g.lineTo(-32,-40);g.closePath();g.fillStyle=fill;g.fill();ln(g,2.3);g.beginPath();g.moveTo(-32,y0);g.quadraticCurveTo(0,y0+sag*2,32,y0);g.stroke();
 g.globalAlpha=.5;g.strokeStyle=hc||lt(fill);g.lineWidth=1.3;g.beginPath();g.moveTo(-19,-22);g.quadraticCurveTo(-4,-27,10,-24);g.stroke();g.restore()};
/* fringe = cap + list of hanging/ pointing locks */
const fringe=(g,fill,locks,o={})=>{cap(g,fill,o.y0,o.sag,o.hc);fan(g,locks,fill,{hc:o.hc,ha:o.ha})};
const H={circ,ln,poly,smooth,fs,blade,fan,cap,fringe,inHead,circ,ell,glowC,dots,head,rim,spark,fold,vOpen,mix,dk,lt,INK,TAU};

/* ---------- sprite factory (same size / DPR as the old painter) ---------- */
function make(fn,k=1){const DPR=window.devicePixelRatio||1,P=14,S=(28+P)*2,c=document.createElement('canvas');c.width=Math.round(S*(typeof window.DPR==='number'?window.DPR:DPR));c.height=c.width;
 const g=c.getContext('2d'),sc=c.width/S;g.setTransform(sc*k,0,0,sc*k,S/2*sc,S/2*sc);g.lineJoin='round';g.lineCap='round';fn(g,H);return c}
/* 3 layers: back (behind head: back hair, capes, scarf tails), body (skin disc + clothes, clipped to the head), front (hair fringe, headwear, front accessories) */
const build=(o)=>make((g)=>{
 if(o.back){g.save();g.lineWidth=2.4;g.strokeStyle=INK;o.back(g,H);g.restore()}
 head(g,o.skin,o);
 if(o.body){g.save();circ(g,0,0,28);g.clip();g.lineWidth=2;g.strokeStyle=INK;o.body(g,H);g.restore()}
 rim(g);
 if(o.front){g.save();g.lineWidth=2.4;g.strokeStyle=INK;o.front(g,H);g.restore()}
 spark(g,o.spark==null?.45:o.spark)},o.k||1);

/* ============================================================ THE ROSTER ============================================================ */
const ART={};
const BODY_OPEN=(g,H,l,r,y=14)=>{};

/* ---------- GOKU : Dragon Ball. Black hair: three heavy front bangs, big spikes swept sideways, one tall spike. Orange gi over blue undershirt. Form: Mastered Ultra Instinct (silver hair) ---------- */
const gokuBody=(g,H)=>{
 g.fillStyle='#f48a1c';g.fillRect(-30,13,60,22);
 g.fillStyle='#2a4fd9';H.poly(g,[[-9,13],[9,13],[4,24],[0,30],[-4,24]]);g.fill();H.ln(g,1.6);g.stroke();/* blue undershirt */
 g.fillStyle='#ffa83a';H.poly(g,[[-26,14],[-8,13],[3,33],[-8,35],[-27,22]]);g.fill();H.ln(g,2);g.stroke();/* left lapel (over right) */
 g.fillStyle='#e07a14';H.poly(g,[[26,14],[8,13],[-3,33],[8,35],[27,22]]);g.fill();H.ln(g,2);g.stroke();
 H.fold(g,-18,22,-12,31,'#a8540a');H.fold(g,17,22,11,31,'#a8540a')};
ART.GOKU={
 base:{skin:'#f7c9a0',k:.84,
  back:(g,H)=>H.fan(g,[[-8,-22,-16,-48,8.5,-3],[8,-23,20,-47,8.5,3],[-18,-16,-44,-34,9,-3],[-22,-8,-49,-16,8.5,-2],[19,-16,46,-26,9,3],[22,-6,48,-4,8,2]],'#15172a',{hc:'#4a4f78'}),
  body:gokuBody,
  front:(g,H)=>H.fringe(g,'#15172a',[[-2,-24,-3,-8,6.5,-1],[-14,-23,-20,-6,6,-1.5],[9,-24,14,-8,5.5,1.5],[-22,-16,-26,-2,4.5,-1],[21,-15,25,-5,4.5,1],[-9,-26,-14,-50,7.5,-2],[3,-27,8,-51,7,2],[-20,-22,-40,-40,8,-3]],{hc:'#4a4f78',y0:-15,sag:3})},
 form:{skin:'#f7c9a0',k:.82,
  back:(g,H)=>H.fan(g,[[-8,-22,-18,-50,8.5,-3],[8,-23,22,-50,8.5,3],[-18,-16,-46,-38,9,-3],[-22,-8,-50,-20,8.5,-2],[19,-16,47,-30,9,3],[22,-6,49,-8,8,2]],'#c9d3e2',{hc:'#fff',ha:.9}),
  body:gokuBody,
  front:(g,H)=>H.fringe(g,'#cfd8e8',[[-2,-24,-3,-8,6.5,-1],[-14,-23,-20,-6,6,-1.5],[9,-24,14,-8,5.5,1.5],[-22,-16,-26,-2,4.5,-1],[21,-15,25,-5,4.5,1],[-9,-26,-16,-52,7.5,-2],[3,-27,9,-53,7,2],[-20,-22,-42,-44,8,-3],[14,-24,32,-46,7,3]],{hc:'#ffffff',y0:-15,sag:3,ha:.9})}
};

/* ---------- NATSU : Fairy Tail. Salmon-pink hair swept back into wild spikes with a few short bangs, thick white scaly scarf, black vest with gold trim, red Fairy Tail mark on the right shoulder. Form: Dragon Force (scales on the cheeks, white-gold flare) ---------- */
const natsuBody=(g,H)=>{
 g.fillStyle='#e0b090';g.fillRect(-30,13,60,22);
 g.fillStyle='#1d1a22';H.poly(g,[[-30,14],[-10,14],[-4,36],[-30,36]]);g.fill();H.poly(g,[[30,14],[10,14],[4,36],[30,36]]);g.fill();
 H.ln(g,2);H.poly(g,[[-10,14],[-4,36]],false);g.stroke();H.poly(g,[[10,14],[4,36]],false);g.stroke();
 g.strokeStyle='#e8b830';g.lineWidth=2.2;g.beginPath();g.moveTo(-9.5,16);g.lineTo(-3.5,32);g.moveTo(9.5,16);g.lineTo(3.5,32);g.stroke();
 g.fillStyle='#d8302a';H.poly(g,[[20,19],[26,18],[27,25],[21,26]]);g.fill();g.strokeStyle='#8a1a14';g.lineWidth=1;g.stroke();
 H.fold(g,-22,22,-16,32,'#4a4458')};
const natsuScarf=(g,H)=>{g.fillStyle='#f6f6f8';g.beginPath();g.ellipse(0,25,28,8.5,0,0,TAU);g.fill();H.ln(g,2.3);g.stroke();
 g.save();g.beginPath();g.ellipse(0,25,27,7.5,0,0,TAU);g.clip();g.strokeStyle='#b8b8c6';g.lineWidth=1.1;for(let x=-26;x<=26;x+=5.5){g.beginPath();g.moveTo(x,16);g.lineTo(x+3.5,34);g.moveTo(x+5,16);g.lineTo(x-1.5,34);g.stroke()}g.restore()};
const natsuBack=(g,H,c,hc)=>{H.fan(g,[[-6,-22,-14,-48,9,-3],[8,-23,22,-48,9,3],[-18,-16,-44,-34,9.5,-3],[19,-16,45,-32,9.5,3],[-24,-6,-47,-8,8.5,-1],[24,-5,47,-6,8.5,1]],c,{hc});
 g.fillStyle='#f6f6f8';H.poly(g,[[14,22],[42,10],[44,28],[24,38]]);g.fill();H.ln(g,2.3);g.stroke();/* scarf tail */
 g.strokeStyle='#b8b8c6';g.lineWidth=1.1;for(const o of[0,6,12]){g.beginPath();g.moveTo(24+o*.6,32-o*.3);g.lineTo(34+o*.6,16-o*.3);g.stroke()}};
ART.IGNIS={
 base:{skin:'#f7c9a0',k:.86,
  back:(g,H)=>natsuBack(g,H,'#f5859a','#ffc0cc'),
  body:natsuBody,
  front:(g,H)=>{H.fringe(g,'#f5859a',[[5,-25,10,-9,5.5,1],[-8,-26,-13,-11,5.5,-1],[-20,-21,-27,-7,4.5,-1],[17,-22,24,-9,4.5,1],[-3,-28,-6,-50,7,-2],[10,-27,20,-48,7.5,2],[-16,-25,-30,-44,8,-3]],{hc:'#ffc0cc',y0:-17,sag:2});natsuScarf(g,H)}},
 form:{skin:'#f7c9a0',k:.82,
  back:(g,H)=>natsuBack(g,H,'#ff9ab0','#ffffff'),
  body:natsuBody,
  front:(g,H)=>{H.fringe(g,'#ff9ab0',[[5,-25,10,-9,5.5,1],[-8,-26,-13,-11,5.5,-1],[-20,-21,-27,-7,4.5,-1],[17,-22,24,-9,4.5,1],[-3,-28,-8,-54,7.5,-2],[10,-27,24,-52,8,2],[-16,-25,-34,-48,8.5,-3]],{hc:'#ffffff',y0:-17,sag:2,ha:.9});
   g.save();g.beginPath();g.arc(0,0,28,0,TAU);g.clip();g.fillStyle='#ffe9a8';g.strokeStyle='#d99a20';g.lineWidth=1;
   for(const s of[-1,1])for(let i=0;i<6;i++){const x=s*(15+i*2.2),y=-3+i*3.4;H.poly(g,[[x,y-2.6],[x+2.4,y],[x,y+2.6],[x-2.4,y]]);g.fill();g.stroke()}g.restore();natsuScarf(g,H)}}
};

/* ---------- GRAY : Fairy Tail. Short dark-navy spiky hair, bare chest, ice-blue Fairy Tail mark, silver cross necklace. Form: Devil Slayer (violet tribal bands) ---------- */
const grayBody=(g,H)=>{
 g.fillStyle='#f0cfb4';g.fillRect(-30,12,60,24);
 H.ln(g,1.6);g.globalAlpha=.75;g.beginPath();g.moveTo(-19,20);g.quadraticCurveTo(-9,29,-1,22);g.moveTo(1,22);g.quadraticCurveTo(9,29,19,20);g.stroke();g.globalAlpha=1;
 g.fillStyle='#2b6fd0';g.strokeStyle='#1a4a98';g.lineWidth=1;H.poly(g,[[11,24],[16,22],[20,25],[18,30],[13,30]]);g.fill();g.stroke();
 g.strokeStyle='#dfe6f2';g.lineWidth=1.6;g.beginPath();g.moveTo(-8,13);g.quadraticCurveTo(-6,26,-1,29);g.moveTo(8,13);g.quadraticCurveTo(6,26,1,29);g.stroke();
 g.fillStyle='#e8eef8';H.poly(g,[[-2.2,28],[2.2,28],[2.2,31],[4.6,31],[4.6,34],[2.2,34],[2.2,39],[-2.2,39],[-2.2,34],[-4.6,34],[-4.6,31],[-2.2,31]]);g.fill();H.ln(g,1.3);g.stroke()};
const grayHair=(g,H,c,hc,tall)=>{H.fringe(g,c,[[-13,-24,-17,-9,5,-1],[-1,-26,0,-8,5.5,0],[10,-25,15,-9,5,1],[20,-21,25,-7,4,1],[-22,-19,-27,-5,4,-1],[-7,-27,-12,-44-(tall||0),7,-2],[6,-28,12,-45-(tall||0),7,2],[-18,-24,-32,-38,7,-3],[18,-23,32,-37,7,3]],{hc,y0:-15,sag:3})};
ART.GLACIO={
 base:{skin:'#f7d9c0',k:.9,
  back:(g,H)=>H.fan(g,[[-8,-22,-16,-44,8,-3],[8,-22,18,-45,8,3],[-20,-14,-42,-28,8,-3],[20,-14,42,-28,8,3]],'#1b2538',{hc:'#46587a'}),
  body:grayBody,
  front:(g,H)=>grayHair(g,H,'#1b2538','#46587a')},
 form:{skin:'#f7d9c0',k:.88,
  back:(g,H)=>H.fan(g,[[-8,-22,-18,-47,9,-3],[8,-22,20,-48,9,3],[-20,-14,-45,-30,9,-3],[20,-14,45,-30,9,3]],'#1b2538',{hc:'#8a6ae0'}),
  body:(g,H)=>{grayBody(g,H);g.strokeStyle='#4a2a8a';g.lineWidth=2.6;g.beginPath();g.moveTo(-27,15);g.quadraticCurveTo(-15,23,-9,16);g.moveTo(27,15);g.quadraticCurveTo(15,23,9,16);g.moveTo(-23,26);g.quadraticCurveTo(-13,32,-7,25);g.moveTo(23,26);g.quadraticCurveTo(13,32,7,25);g.stroke()},
  front:(g,H)=>{grayHair(g,H,'#1b2538','#8a6ae0',3);g.save();g.beginPath();g.arc(0,0,28,0,TAU);g.clip();g.strokeStyle='#4a2a8a';g.lineWidth=2.6;g.beginPath();g.moveTo(-25,-3);g.quadraticCurveTo(-19,7,-10,5);g.moveTo(25,-3);g.quadraticCurveTo(19,7,10,5);g.moveTo(-6,-11);g.lineTo(-3,-4);g.moveTo(6,-11);g.lineTo(3,-4);g.stroke();g.restore()}}
};

/* ---------- KILLUA : Hunter x Hunter. Silver-white spiky hair with long side locks, loose blue top over a pale collar. Form: Nen Godspeed (hair on end, blue lightning) ---------- */
const killuaBody=(g,H)=>{
 g.fillStyle='#3d63b0';g.fillRect(-30,13,60,22);
 g.fillStyle='#e8eefa';H.poly(g,[[-11,13],[11,13],[7,22],[0,29],[-7,22]]);g.fill();H.ln(g,1.8);g.stroke();
 g.fillStyle='#2c4c92';H.poly(g,[[-30,17],[-11,13],[-6,36],[-30,36]]);g.fill();H.ln(g,1.6);g.stroke();
 H.fold(g,-20,22,-14,32,'#1f3770');H.fold(g,19,22,13,32,'#1f3770')};
const killuaHair=(g,H,c,S,form)=>{H.fringe(g,c,[[-11,-25,-24,0,5.5,-2],[14,-24,25,-1,5.5,2],[-2,-26,-4,-12,5,-1],[6,-26,9,-13,4.5,1],[-6,-27,-13,-48-(form?4:0),7.5,-3],[4,-28,6,-50-(form?4:0),7.5,0],[14,-26,26,-46-(form?3:0),7.5,3],[-18,-24,-34,-42,7.5,-3],[22,-21,38,-34,7,3]],{hc:'#ffffff',y0:-15,sag:3,ha:.9});
 g.save();g.globalAlpha=.7;g.strokeStyle=S;g.lineWidth=1.2;g.beginPath();g.moveTo(-17,-18);g.lineTo(-20,-8);g.moveTo(16,-17);g.lineTo(19,-8);g.stroke();g.restore()};
ART.BLITZ={
 base:{skin:'#f7d9c0',k:.88,
  back:(g,H)=>H.fan(g,[[-8,-22,-14,-44,8,-3],[8,-22,16,-46,8,3],[-20,-14,-43,-30,8,-3],[20,-14,43,-30,8,3],[-26,4,-44,10,7,-2],[26,4,44,10,7,2]],'#eef1fa',{hc:'#fff',ha:.9}),
  body:killuaBody,front:(g,H)=>killuaHair(g,H,'#eef1fa','#b8c2dc')},
 form:{skin:'#f7d9c0',k:.84,
  back:(g,H)=>H.fan(g,[[-8,-22,-10,-50,8,-2],[8,-22,12,-51,8,2],[-18,-16,-34,-48,8,-3],[18,-16,36,-47,8,3],[-24,-6,-48,-24,8,-2],[24,-6,48,-24,8,2]],'#f4f7ff',{hc:'#fff',ha:.9}),
  body:killuaBody,
  front:(g,H)=>{killuaHair(g,H,'#f4f7ff','#b8c2dc',1);g.save();g.strokeStyle='#5ad0ff';g.lineWidth=1.9;g.shadowColor='#5ad0ff';g.shadowBlur=5;g.beginPath();g.moveTo(-19,-34);g.lineTo(-14,-26);g.lineTo(-18,-21);g.lineTo(-11,-13);g.moveTo(15,-37);g.lineTo(10,-29);g.lineTo(15,-24);g.lineTo(9,-14);g.stroke();g.restore()}}
};

/* ---------- GOJO : Jujutsu Kaisen. White spiky hair, black blindfold, black high-collar Jujutsu High uniform. Form: Unlimited Void (blindfold pulled down, Six Eyes light) ---------- */
const gojoBody=(g,H)=>{
 g.fillStyle='#14182a';g.fillRect(-30,12,60,24);
 g.fillStyle='#1e2440';H.poly(g,[[-19,9],[-9,10],[-8,26],[-21,26]]);g.fill();H.ln(g,1.8);g.stroke();H.poly(g,[[19,9],[9,10],[8,26],[21,26]]);g.fill();g.stroke();
 g.fillStyle='#d8b84a';circ(g,0,21,1.6);g.fill();circ(g,0,29,1.6);g.fill();
 g.strokeStyle='#000';g.globalAlpha=.4;g.lineWidth=1.3;g.beginPath();g.moveTo(0,10);g.lineTo(0,36);g.stroke();g.globalAlpha=1;
 H.fold(g,-23,20,-18,33,'#3a4260')};
const gojoHair=(g,H,c,hc,form)=>{H.fringe(g,c,[[-14,-25,-22,-8,5.5,-1.5],[0,-27,3,-9,6,.5],[13,-25,20,-8,5.5,1.5],[-23,-18,-29,-4,4.5,-1],[23,-17,29,-3,4.5,1],[-10,-27,-18,-47-(form?5:0),8,-3],[3,-29,6,-50-(form?5:0),8,1],[15,-26,28,-46-(form?4:0),8,3],[-22,-22,-42,-36,8,-3],[24,-20,42,-34,8,3]],{hc,y0:-14,sag:3.5,ha:.9})};
const blindfold=(g,H)=>{g.save();circ(g,0,0,28.5);g.clip();g.fillStyle='#0c0e16';g.fillRect(-30,-9,60,12);g.fillStyle='#232a44';g.fillRect(-30,-9,60,3);H.ln(g,2);g.strokeRect(-30,-9,60,12);g.restore()};
ART.NULL={
 base:{skin:'#f7d9c0',k:.88,
  back:(g,H)=>H.fan(g,[[-8,-22,-16,-45,8,-3],[8,-22,18,-46,8,3],[-20,-14,-43,-28,8,-3],[20,-14,43,-28,8,3]],'#f6f8ff',{hc:'#fff'}),
  body:gojoBody,front:(g,H)=>{gojoHair(g,H,'#f6f8ff','#fff');blindfold(g,H);H.fan(g,[[-14,-25,-22,-8,5.5,-1.5],[0,-27,3,-9,6,.5],[13,-25,20,-8,5.5,1.5]],'#f6f8ff',{hc:'#fff'})}},
 form:{skin:'#f7d9c0',k:.84,
  back:(g,H)=>H.fan(g,[[-8,-22,-14,-50,9,-3],[8,-22,16,-51,9,3],[-20,-14,-46,-32,9,-3],[20,-14,46,-32,9,3]],'#ffffff',{hc:'#bfe6ff'}),
  body:(g,H)=>{gojoBody(g,H);g.fillStyle='#0c0e16';H.poly(g,[[-25,15],[25,15],[23,21],[0,27],[-23,21]]);g.fill();H.ln(g,2);g.stroke()},
  front:(g,H)=>{gojoHair(g,H,'#ffffff','#bfe6ff',1);
   g.save();g.shadowColor='#7ad8ff';g.shadowBlur=9;g.fillStyle='#c8f2ff';for(const s of[-1,1]){H.ell(g,s*10,-3,6.5,2.3,s*.12);g.fill()}g.restore()}}
};

/* ---------- DEKU : My Hero Academia. Messy dark-green curls, freckles, green hero suit with white piping, grey respirator mouth-guard. Form: Full Cowl (green-white lightning veins) ---------- */
const dekuBody=(g,H)=>{
 g.fillStyle='#1f9d4a';g.fillRect(-30,13,60,23);
 g.fillStyle='#e8ecf0';H.poly(g,[[-30,16],[-26,13],[-6,16],[-4,34],[-9,34],[-24,25]]);g.fill();H.ln(g,1.6);g.stroke();H.poly(g,[[30,16],[26,13],[6,16],[4,34],[9,34],[24,25]]);g.fill();g.stroke();
 g.fillStyle='#8a929c';H.poly(g,[[-3,15],[3,15],[3,27],[-3,27]]);g.fill();
 g.fillStyle='#a8b0bc';H.poly(g,[[-14,7],[14,7],[12,17],[5,21],[-5,21],[-12,17]]);g.fill();H.ln(g,2);g.stroke();
 g.strokeStyle='#5a626e';g.lineWidth=1;for(const x of[-8,-4,0,4,8]){g.beginPath();g.moveTo(x,9);g.lineTo(x*.8,18);g.stroke()}};
const dekuHair=(g,H)=>{const c='#2a7a3c';
 for(const p of[[-24,-12,9],[-13,-21,10.5],[0,-26,10.5],[13,-21,10.5],[24,-12,9],[-5,-15,8],[9,-12,6.5],[-16,-9,6]]){H.circ(g,p[0],p[1],p[2]);g.fillStyle=c;g.fill();H.ln(g,2.1);g.stroke()}
 g.save();g.globalAlpha=.5;g.strokeStyle='#58b868';g.lineWidth=1.3;g.beginPath();g.arc(-6,-22,8,Math.PI*1.1,Math.PI*1.7);g.moveTo(11,-16);g.arc(9,-20,5,Math.PI*1.2,Math.PI*1.8);g.stroke();g.restore();
 g.fillStyle='#b0602a';for(const s of[-1,1])for(const q of[[11,1],[15,3],[12,5],[17,0]]){H.circ(g,s*q[0],q[1],.9);g.fill()}};
ART.ATLAS={
 base:{skin:'#f5c9a0',k:.92,
  back:(g,H)=>{for(const p of[[-18,-16,13],[0,-24,12],[18,-16,13],[-26,-4,11],[26,-4,11]]){H.circ(g,p[0],p[1],p[2]*1.15);g.fillStyle='#24683a';g.fill();H.ln(g,2.2);g.stroke()}},
  body:dekuBody,front:dekuHair},
 form:{skin:'#f5c9a0',k:.92,
  back:(g,H)=>ART.ATLAS.base.back(g,H),
  body:(g,H)=>{dekuBody(g,H);g.save();g.strokeStyle='#caffd6';g.lineWidth=1.7;g.shadowColor='#4aff7a';g.shadowBlur=5;g.beginPath();g.moveTo(-26,16);g.lineTo(-20,22);g.lineTo(-24,27);g.lineTo(-16,33);g.moveTo(26,16);g.lineTo(20,22);g.lineTo(24,27);g.lineTo(16,33);g.stroke();g.restore()},
  front:(g,H)=>{dekuHair(g,H);g.save();circ(g,0,0,28);g.clip();g.strokeStyle='#d8ffe0';g.lineWidth=1.9;g.shadowColor='#4aff7a';g.shadowBlur=6;g.beginPath();g.moveTo(-26,-9);g.lineTo(-20,-3);g.lineTo(-24,3);g.moveTo(26,-9);g.lineTo(20,-3);g.lineTo(24,3);g.moveTo(-2,-27);g.lineTo(2,-20);g.lineTo(-1,-14);g.stroke();g.restore()}}
};

/* ---------- MINATO : Naruto. Spiky yellow hair, two long bangs framing the face, Leaf headband, white Hokage cloak with red flame hem over a green jonin vest. Form: Kurama Mode (golden chakra cloak, black markings) ---------- */
const minatoBody=(g,H,form)=>{
 g.fillStyle='#4a6a3a';g.fillRect(-30,15,60,22);
 g.fillStyle='#f4f4f8';H.poly(g,[[-30,13],[-9,14],[-6,37],[-30,37]]);g.fill();H.poly(g,[[30,13],[9,14],[6,37],[30,37]]);g.fill();
 H.ln(g,2);H.poly(g,[[-9,14],[-6,37]],false);g.stroke();H.poly(g,[[9,14],[6,37]],false);g.stroke();
 g.fillStyle='#e8501a';for(const s of[-1,1]){H.poly(g,[[s*30,31],[s*26,25],[s*24,32],[s*20,26],[s*18,35],[s*30,37]]);g.fill()}
 g.fillStyle='#2e4a24';H.poly(g,[[-5,16],[5,16],[3,35],[-3,35]]);g.fill();
 if(form){g.save();g.globalAlpha=.55;g.fillStyle='#ffc23a';g.fillRect(-30,12,60,26);g.restore();g.fillStyle='#14100c';for(const s of[-1,1]){H.poly(g,[[s*24,16],[s*18,18],[s*21,25],[s*27,22]]);g.fill()}}};
const minatoFront=(g,H,form)=>{const c='#ffd84a',L='#fff0a0';
 H.fringe(g,c,[[-11,-25,-18,-14,5,-1],[9,-26,14,-13,5,1],[-2,-27,-4,-14,4.5,-1],[-9,-27,-16,-48,8,-3],[3,-28,7,-50,8,2],[16,-26,30,-44,8,3],[-20,-23,-40,-38,8,-3]],{hc:L,y0:-16,sag:2});
 for(const s of[-1,1])H.blade(g,s*19.5,-12,s*23,23,5,s*2,c,{hc:L});
 g.fillStyle='#1d3f8f';g.fillRect(-29,-14,58,9);H.ln(g,2);g.strokeRect(-29,-14,58,9);
 g.fillStyle='#c9d4e6';H.poly(g,[[-11,-15],[11,-15],[11,-4],[-11,-4]]);g.fill();H.ln(g,2);g.stroke();
 H.ln(g,1.3,'#5a6a88');g.beginPath();g.arc(0,-9.5,3,0,TAU);g.moveTo(3,-9.5);g.lineTo(6,-9.5);g.moveTo(-3,-9.5);g.lineTo(-6,-9.5);g.stroke();
 if(form){g.save();g.shadowColor='#ffd040';g.shadowBlur=9;g.strokeStyle='#ffe58a';g.lineWidth=1.7;g.beginPath();g.moveTo(-21,-26);g.lineTo(-26,-37);g.moveTo(21,-26);g.lineTo(27,-38);g.moveTo(0,-30);g.lineTo(0,-43);g.stroke();g.restore()}};
const minatoBack=(g,H,c,hc)=>{H.fan(g,[[-8,-22,-16,-45,8,-3],[8,-22,18,-47,8,3],[-20,-14,-44,-28,8,-3],[20,-14,44,-28,8,3],[-26,0,-45,6,7,-1],[26,0,45,6,7,1]],c,{hc});
 g.fillStyle='#f2f2f6';H.poly(g,[[-29,20],[-24,6],[-12,12],[12,12],[24,6],[29,20]]);g.fill();H.ln(g,2.2);g.stroke()};
ART.ZEPHYR={
 base:{skin:'#f5c9a0',k:.88,back:(g,H)=>minatoBack(g,H,'#ffd84a','#fff0a0'),body:(g,H)=>minatoBody(g,H,0),front:(g,H)=>minatoFront(g,H,0)},
 form:{skin:'#f5c9a0',k:.86,back:(g,H)=>{H.glowC(g,0,0,42,'#ffb800',.55);minatoBack(g,H,'#ffd84a','#fff0a0')},body:(g,H)=>minatoBody(g,H,1),front:(g,H)=>minatoFront(g,H,1)}
};

/* ---------- LUFFY : One Piece. Messy black hair under the straw hat with the red band, open red vest, X-shaped chest scar ---------- */
ART.LUFFY={
 base:{skin:'#f5c9a0',k:.9,
  back:(g,H)=>H.fan(g,[[-10,-18,-20,-40,8,-3],[10,-18,22,-40,8,3],[-24,-6,-42,-12,7,-2],[24,-6,42,-12,7,2]],'#151515',{hc:'#4a4a52'}),
  body:(g,H)=>{
   g.fillStyle='#f0c8a0';g.fillRect(-30,13,60,23);
   g.fillStyle='#d92a2a';H.poly(g,[[-30,14],[-9,14],[-6,37],[-30,37]]);g.fill();H.poly(g,[[30,14],[9,14],[6,37],[30,37]]);g.fill();
   H.ln(g,2);H.poly(g,[[-9,14],[-6,37]],false);g.stroke();H.poly(g,[[9,14],[6,37]],false);g.stroke();
   g.strokeStyle='#8a3a30';g.lineWidth=1.8;g.beginPath();g.moveTo(-5,18);g.lineTo(5,29);g.moveTo(5,18);g.lineTo(-5,29);g.stroke()},
  front:(g,H)=>{const c='#151515';
   H.cap(g,c,-8,3,'#4a4a52');
   for(const s of[-1,1])H.blade(g,s*24,-8,s*27,6,4.8,s,c,{hc:'#4a4a52'});
   g.fillStyle='#f2d27a';g.beginPath();g.ellipse(0,-17,42,12.5,0,0,TAU);g.fill();H.ln(g,2.4);g.stroke();
   g.save();g.beginPath();g.ellipse(0,-17,42,12.5,0,0,TAU);g.clip();g.strokeStyle='#c8a050';g.lineWidth=1;for(let r=8;r<42;r+=6){g.beginPath();g.ellipse(0,-17,r,r*.3,0,0,TAU);g.stroke()}g.restore();
   g.fillStyle='#f2d27a';g.beginPath();g.moveTo(-22,-19);g.bezierCurveTo(-22,-42,22,-42,22,-19);g.closePath();g.fill();H.ln(g,2.4);g.stroke();
   g.fillStyle='#d62020';g.fillRect(-22.4,-27,44.8,9);H.ln(g,2);g.strokeRect(-22.4,-27,44.8,9);
   g.save();g.globalAlpha=.5;g.strokeStyle='#fff3b8';g.lineWidth=1.3;g.beginPath();g.moveTo(-14,-34);g.quadraticCurveTo(-4,-39,8,-36);g.stroke();g.restore()}},
 form:{skin:'#f5c9a0',k:.82,
  back:(g,H)=>{for(const p of[[-22,-14,13],[-8,-26,14],[10,-27,14],[24,-14,13],[-30,0,11],[30,0,11],[0,-18,14]]){H.circ(g,p[0],p[1],p[2]);g.fillStyle='#f2f4fa';g.fill();H.ln(g,2.2);g.stroke()}},
  body:(g,H)=>{g.fillStyle='#f0c8a0';g.fillRect(-30,13,60,23);
   /* Gear 5: the vest turns white and a cloud-like ruff wraps the neck */
   g.fillStyle='#f4f6fb';H.poly(g,[[-30,14],[-9,14],[-6,37],[-30,37]]);g.fill();H.poly(g,[[30,14],[9,14],[6,37],[30,37]]);g.fill();
   H.ln(g,2);H.poly(g,[[-9,14],[-6,37]],false);g.stroke();H.poly(g,[[9,14],[6,37]],false);g.stroke();
   g.strokeStyle='#8a3a30';g.lineWidth=1.8;g.beginPath();g.moveTo(-5,18);g.lineTo(5,29);g.moveTo(5,18);g.lineTo(-5,29);g.stroke();
   g.fillStyle='#ffffff';for(let i=-4;i<=4;i++){H.circ(g,i*6.4,15+Math.abs(i)*.3,5.4);g.fill();H.ln(g,1.8);g.stroke()}},
  front:(g,H)=>{const c='#f4f6fb';
   for(const p of[[-18,-14,10],[-6,-22,11],[8,-22,11],[19,-14,10],[0,-15,9]]){H.circ(g,p[0],p[1],p[2]);g.fillStyle=c;g.fill();H.ln(g,2.1);g.stroke()}
   g.save();g.globalAlpha=.7;g.strokeStyle='#bcd4ff';g.lineWidth=1.3;g.beginPath();g.arc(-6,-22,7,Math.PI*1.1,Math.PI*1.7);g.stroke();g.restore()}}
};


/* ============================== BATCH 2 ============================== */
/* ---------- FRIEZA : Dragon Ball. Final form: smooth white head with a purple dome crown and two small crest nubs, purple shoulder plates, magenta chest gem. Form: Golden Frieza (everything gold, darker-gold plates) ---------- */
const friezaBody=(g,H,gold)=>{const w=gold?'#f2c43a':'#f2eef8',p=gold?'#b8780e':'#7a3ac8',pl=gold?'#ffe488':'#b080f0';
 g.fillStyle=w;g.fillRect(-30,13,60,23);
 for(const s of[-1,1]){g.fillStyle=p;H.poly(g,[[s*30,11],[s*14,15],[s*10,25],[s*27,35],[s*31,35]]);g.fill();H.ln(g,2);g.stroke();g.fillStyle=pl;g.globalAlpha=.55;H.poly(g,[[s*27,13],[s*18,16],[s*15,21],[s*26,27]]);g.fill();g.globalAlpha=1}
 g.fillStyle=gold?'#fff0b0':'#f0a0e8';H.poly(g,[[0,17],[4,23],[0,30],[-4,23]]);g.fill();H.ln(g,1.6);g.stroke();
 H.fold(g,-6,32,-8,35,gold?'#c89a20':'#b8b0c8')};
const friezaHead=(g,H,gold)=>{const p=gold?'#c98a12':'#7a3ac8',pl=gold?'#ffe488':'#b080f0';
 for(const s of[-1,1])H.blade(g,s*15,-24,s*19,-39,5.5,s*1.5,p,{hc:pl});
 H.cap(g,p,-11,3,pl);
 g.save();g.beginPath();g.arc(0,0,28,0,TAU);g.clip();g.strokeStyle=gold?'#8a5a08':'#4a1a88';g.lineWidth=2;g.beginPath();g.moveTo(0,-28);g.lineTo(0,-14);g.stroke();g.restore()};
ART.FRIEZA={
 base:{skin:'#f2eef8',k:.9,back:null,body:(g,H)=>friezaBody(g,H,0),front:(g,H)=>friezaHead(g,H,0)},
 form:{skin:'#f6cc40',k:.9,body:(g,H)=>friezaBody(g,H,1),front:(g,H)=>{friezaHead(g,H,1);g.save();g.globalAlpha=.55;g.strokeStyle='#fff8d0';g.lineWidth=2;g.beginPath();g.arc(0,0,23,Math.PI*1.1,Math.PI*1.4);g.stroke();g.restore()}}
};

/* ---------- GOHAN : Dragon Ball Z. Black spiky hair with a long centre bang, purple gi over a dark undershirt. Form: Beast (long white spikes, one upright forelock, torn gi) ---------- */
const gohanBody=(g,H,beast)=>{g.fillStyle='#6a3aa8';g.fillRect(-30,13,60,23);g.fillStyle='#1c2038';H.poly(g,[[-9,13],[9,13],[4,24],[0,31],[-4,24]]);g.fill();H.ln(g,1.6);g.stroke();
 g.fillStyle='#8250c8';H.poly(g,[[-26,14],[-8,13],[3,34],[-8,36],[-27,23]]);g.fill();H.ln(g,2);g.stroke();g.fillStyle='#5a2e96';H.poly(g,[[26,14],[8,13],[-3,34],[8,36],[27,23]]);g.fill();H.ln(g,2);g.stroke();
 if(beast){g.strokeStyle='#15101a';g.lineWidth=1.6;g.beginPath();g.moveTo(-24,26);g.lineTo(-19,29);g.lineTo(-22,33);g.moveTo(20,22);g.lineTo(25,26);g.lineTo(21,30);g.stroke()}
 H.fold(g,-19,23,-13,32,'#3a1a68')};
ART.GOHAN={
 base:{skin:'#f5c9a0',k:.86,back:(g,H)=>H.fan(g,[[-8,-22,-16,-46,8.5,-3],[8,-23,18,-47,8.5,3],[-18,-16,-42,-32,9,-3],[19,-16,43,-30,9,3]],'#1a1a22',{hc:'#4a4a62'}),
  body:(g,H)=>gohanBody(g,H,0),
  front:(g,H)=>H.fringe(g,'#1a1a22',[[-3,-24,-4,-2,6.5,-1],[-14,-23,-19,-8,5.5,-1],[10,-24,15,-8,5.5,1],[-22,-16,-26,-3,4.5,-1],[21,-15,25,-4,4.5,1],[-9,-26,-14,-48,7.5,-2],[5,-27,10,-49,7,2],[-20,-22,-40,-40,8,-3]],{hc:'#4a4a62',y0:-14,sag:3})},
 form:{skin:'#f5c9a0',k:.74,back:(g,H)=>H.fan(g,[[-8,-22,-20,-54,8.5,-3],[8,-23,22,-54,8.5,3],[-18,-16,-46,-42,9.5,-3],[-22,-6,-50,-18,9,-2],[19,-16,47,-38,9.5,3],[22,-6,50,-14,9,2]],'#e8ecf6',{hc:'#ffffff',ha:.9}),
  body:(g,H)=>gohanBody(g,H,1),
  front:(g,H)=>{H.fringe(g,'#eef1fa',[[-3,-24,-4,-4,6.5,-1],[-14,-23,-20,-6,6,-1.5],[10,-24,16,-6,5.5,1.5],[-22,-16,-27,0,4.5,-1],[21,-15,26,0,4.5,1],[-9,-26,-17,-54,7.5,-2],[6,-27,12,-55,7,2],[-20,-22,-44,-46,8,-3],[16,-24,36,-46,7.5,3]],{hc:'#ffffff',y0:-14,sag:3,ha:.9});H.blade(g,-1,-27,5,-51,3.4,3,'#eef1fa',{hc:'#fff'})}}
};

/* ---------- TRUNKS : Dragon Ball Z (Future). Lavender hair in centre-parted bangs, blue jacket, sword strap across the chest and sword hilt over the shoulder. Form: Super Saiyan (golden swept spikes) ---------- */
const trunksBody=(g,H)=>{g.fillStyle='#2a2c3c';g.fillRect(-30,13,60,23);g.fillStyle='#3a5ac8';H.poly(g,[[-30,14],[-10,13],[-5,36],[-30,36]]);g.fill();H.ln(g,2);g.stroke();H.poly(g,[[30,14],[10,13],[5,36],[30,36]]);g.fill();g.stroke();
 g.fillStyle='#2c46a0';H.poly(g,[[-30,14],[-14,14],[-11,20],[-30,22]]);g.fill();H.poly(g,[[30,14],[14,14],[11,20],[30,22]]);g.fill();
 g.strokeStyle='#8a5a30';g.lineWidth=3.6;g.beginPath();g.moveTo(-24,12);g.lineTo(18,36);g.stroke();g.strokeStyle='#d8a050';g.lineWidth=1.4;g.beginPath();g.moveTo(-24,12);g.lineTo(18,36);g.stroke();
 H.fold(g,-22,22,-16,32,'#1f3a88')};
const trunksBack=(g,H,c,hc)=>{g.fillStyle='#15101a';H.poly(g,[[17,-6],[24,-34],[28,-32],[22,-3]]);g.fill();g.fillStyle='#d8a030';H.poly(g,[[20,-30],[31,-34],[32,-30],[21,-26]]);g.fill();H.ln(g,1.6);g.stroke();/* sword hilt + guard above the right shoulder */
 H.fan(g,[[-24,-4,-30,22,6.5,-1.5],[24,-4,30,22,6.5,1.5]],c,{hc})};
ART.TRUNKS={
 base:{skin:'#f5c9a0',k:.9,back:(g,H)=>{H.fan(g,[[-8,-22,-14,-42,8,-3],[8,-23,16,-43,8,3],[-20,-14,-40,-28,8,-3],[20,-14,40,-28,8,3]],'#9a84e8',{hc:'#d0c4ff'});trunksBack(g,H,'#9a84e8','#d0c4ff')},
  body:trunksBody,
  front:(g,H)=>H.fringe(g,'#9a84e8',[[-3,-24,-9,-5,5.5,-1.5],[3,-24,10,-6,5.5,1.5],[-14,-23,-22,2,5.5,-1.5],[15,-23,23,2,5.5,1.5],[-23,-17,-28,6,4.5,-1],[23,-17,28,6,4.5,1],[-8,-27,-13,-44,7.5,-2],[8,-27,14,-44,7.5,2]],{hc:'#d0c4ff',y0:-15,sag:3})},
 form:{skin:'#f5c9a0',k:.84,back:(g,H)=>{H.fan(g,[[-8,-22,-16,-48,8.5,-3],[8,-23,18,-49,8.5,3],[-18,-16,-44,-36,9,-3],[19,-16,45,-34,9,3]],'#ffd84a',{hc:'#fff6b0'});trunksBack(g,H,'#ffd84a','#fff6b0')},
  body:trunksBody,
  front:(g,H)=>H.fringe(g,'#ffd84a',[[-3,-24,-9,-4,5.5,-1.5],[3,-24,10,-5,5.5,1.5],[-14,-23,-22,3,5.5,-1.5],[15,-23,23,3,5.5,1.5],[-23,-17,-28,6,4.5,-1],[23,-17,28,6,4.5,1],[-8,-27,-14,-50,7.5,-2],[5,-28,10,-51,7.5,2],[-18,-24,-38,-42,8,-3],[17,-24,36,-42,8,3]],{hc:'#fff6b0',y0:-15,sag:3})}
};

/* ---------- NARUTO (RASEN) : Naruto Shippuden. Spiky yellow hair, whisker marks, Leaf headband, orange jacket with a tall black-lined collar. Form: Baryon Mode (gold-red body glow with black bars) ---------- */
const narutoBody=(g,H,bar)=>{g.fillStyle=bar?'#ffb020':'#ff8a1a';g.fillRect(-30,13,60,23);g.fillStyle='#14141c';H.poly(g,[[-30,13],[-17,13],[-14,24],[-30,24]]);g.fill();H.poly(g,[[30,13],[17,13],[14,24],[30,24]]);g.fill();
 g.fillStyle=bar?'#ffe070':'#ffa840';H.poly(g,[[-17,12],[-5,13],[-3,28],[-16,24]]);g.fill();H.ln(g,1.8);g.stroke();H.poly(g,[[17,12],[5,13],[3,28],[16,24]]);g.fill();g.stroke();
 g.strokeStyle='#14141c';g.lineWidth=1.8;g.beginPath();g.moveTo(0,15);g.lineTo(0,36);g.stroke();
 if(bar){g.strokeStyle='#d02a0a';g.lineWidth=2;for(const s of[-1,1]){g.beginPath();g.moveTo(s*22,28);g.lineTo(s*14,34);g.stroke()}g.fillStyle='#14141c';for(const s of[-1,1])g.fillRect(s*23-3,30,6,2.4)}};
const narutoHead=(g,H,gold)=>{const c=gold?'#ffd030':'#ffd84a',L=gold?'#fff6a0':'#fff0a0';
 H.fringe(g,c,[[-11,-25,-17,-10,5,-1],[9,-26,14,-9,5,1],[-2,-27,-3,-12,4.5,0],[-9,-27,-17,-48,8,-3],[3,-28,6,-50,8,1],[14,-26,28,-46,8,3],[-20,-23,-42,-38,8,-3],[22,-22,42,-34,8,3]],{hc:L,y0:-16,sag:2});
 g.fillStyle='#1d3f8f';g.fillRect(-29,-15,58,9);H.ln(g,2);g.strokeRect(-29,-15,58,9);g.fillStyle='#c9d4e6';H.poly(g,[[-11,-16],[11,-16],[11,-5],[-11,-5]]);g.fill();H.ln(g,2);g.stroke();
 H.ln(g,1.3,'#5a6a88');g.beginPath();g.arc(0,-10.5,3,0,TAU);g.moveTo(3,-10.5);g.lineTo(6,-10.5);g.moveTo(-3,-10.5);g.lineTo(-6,-10.5);g.stroke();
 g.strokeStyle=gold?'#c02a08':'#7a4a20';g.lineWidth=1.3;for(const s of[-1,1])for(const dy of[-2,2,6]){g.beginPath();g.moveTo(s*13,dy+2);g.lineTo(s*22,dy+(dy>0?3:-1));g.stroke()}/* whisker marks */};
ART.RASEN={
 base:{skin:'#f0c090',k:.88,back:(g,H)=>H.fan(g,[[-8,-22,-16,-44,8,-3],[8,-23,18,-45,8,3],[-20,-14,-42,-28,8,-3],[20,-14,42,-28,8,3]],'#ffd84a',{hc:'#fff0a0'}),body:(g,H)=>narutoBody(g,H,0),front:(g,H)=>narutoHead(g,H,0)},
 form:{skin:'#f6c070',k:.86,back:(g,H)=>{H.glowC(g,0,0,42,'#ff9a10',.6);H.fan(g,[[-8,-22,-18,-48,8.5,-3],[8,-23,20,-49,8.5,3],[-20,-14,-44,-32,8.5,-3],[20,-14,44,-32,8.5,3]],'#ffd030',{hc:'#fff6a0'})},body:(g,H)=>narutoBody(g,H,1),
  front:(g,H)=>{narutoHead(g,H,1);g.save();g.beginPath();g.arc(0,0,28,0,TAU);g.clip();g.strokeStyle='#d02a0a';g.lineWidth=1.8;g.beginPath();g.moveTo(-24,4);g.lineTo(-18,12);g.moveTo(24,4);g.lineTo(18,12);g.stroke();g.fillStyle='#14141c';for(const s of[-1,1]){g.fillRect(s*20-4,-1,8,2.6);g.fillRect(s*18-4,16,8,2.6)}g.restore()}}
};

/* ---------- VEGETA : Dragon Ball Z. Black flame-up hair with a deep widow's peak, blue bodysuit, white Saiyan armour with gold shoulder tips. Form: Ultra Ego (violet armour and suit, violet hair sheen) ---------- */
const vegetaBody=(g,H,ue)=>{/* v3.1.5 Saiyan battle armour: blue spandex, white chest plate with a deep blue V neckline, big gold shoulder guards, gold waist trim */
 const suit=ue?'#6a2a9c':'#2547c8',suitD=ue?'#4a1a78':'#173290',arm=ue?'#ddd0f4':'#f6f6fa',armD=ue?'#a898cc':'#b8bccc',gold=ue?'#c860f0':'#f0b81e',goldD=ue?'#7a2aa8':'#a8740a';
 g.fillStyle=suit;g.fillRect(-30,12,60,24);g.fillStyle=suitD;g.fillRect(-30,28,60,8);
 /* chest plate */
 g.fillStyle=arm;H.poly(g,[[-30,16],[-15,12],[15,12],[30,16],[29,34],[20,36],[-20,36],[-29,34]]);g.fill();H.ln(g,2.1);g.stroke();
 g.fillStyle=armD;H.poly(g,[[-29,28],[29,28],[29,34],[20,36],[-20,36],[-29,34]]);g.fill();
 /* V neckline of the blue suit + collar */
 g.fillStyle=suit;H.poly(g,[[-11,12],[11,12],[6,24],[0,29],[-6,24]]);g.fill();H.ln(g,1.7);g.stroke();
 g.strokeStyle=armD;g.lineWidth=1.4;g.beginPath();g.moveTo(-17,17);g.lineTo(-11,27);g.moveTo(17,17);g.lineTo(11,27);g.moveTo(-26,22);g.lineTo(-19,32);g.moveTo(26,22);g.lineTo(19,32);g.stroke();
 /* gold waist trim */
 g.fillStyle=gold;g.fillRect(-29,32,58,3.4);g.strokeStyle=goldD;g.lineWidth=1;g.strokeRect(-29,32,58,3.4);
 /* shoulder guards */
 for(const sd of[-1,1]){g.fillStyle=gold;H.poly(g,[[sd*30,11],[sd*20,11],[sd*16,23],[sd*24,29],[sd*31,24]]);g.fill();H.ln(g,2);g.stroke();g.strokeStyle='#fff3b0';g.globalAlpha=.7;g.lineWidth=1.4;g.beginPath();g.moveTo(sd*27,14);g.lineTo(sd*22,22);g.stroke();g.globalAlpha=1}};
const vegetaHead=(g,H,c,L)=>{/* v3.1.5 the real flame hair: ONE tall tapered mass, deep M widow's peak, thick angry brows */
 g.save();g.fillStyle=c;H.ln(g,2.4);g.beginPath();
 const P=[[-28,-6],[-37,-18],[-35,-33],[-27,-30],[-26,-44],[-17,-36],[-14,-52],[-6,-38],[2,-53],[9,-38],[17,-51],[20,-36],[30,-44],[29,-28],[38,-24],[28,-6]];
 const Y=y=>y;g.moveTo(P[0][0],Y(P[0][1]));for(let i=1;i<P.length;i++)g.lineTo(P[i][0],Y(P[i][1]));g.closePath();g.fill();g.stroke();
 /* highlight streaks */
 g.strokeStyle=L;g.globalAlpha=.55;g.lineWidth=2;g.lineCap='round';for(const q of[[-14,-40,-12,-50],[2,-42,5,-54],[16,-40,21,-47],[-22,-33,-24,-42]]){g.beginPath();g.moveTo(q[0],q[1]);g.lineTo(q[2],q[3]);g.stroke()}g.globalAlpha=1;g.restore();
 /* hairline over the forehead: the widow's peak */
 g.save();g.beginPath();g.arc(0,0,28.6,0,TAU);g.clip();g.beginPath();g.moveTo(-32,-6);g.lineTo(-25,-18);g.lineTo(-14,-25);g.lineTo(-6,-17);g.lineTo(0,-9);g.lineTo(6,-17);g.lineTo(14,-25);g.lineTo(25,-18);g.lineTo(32,-6);g.lineTo(32,-40);g.lineTo(-32,-40);g.closePath();g.fillStyle=c;g.fill();H.ln(g,2.3);g.beginPath();g.moveTo(-32,-6);g.lineTo(-25,-18);g.lineTo(-14,-25);g.lineTo(-6,-17);g.lineTo(0,-9);g.lineTo(6,-17);g.lineTo(14,-25);g.lineTo(25,-18);g.lineTo(32,-6);g.stroke();
 /* thick scowling brows + a worry-line between them */
 g.fillStyle='#14121a';for(const sd of[-1,1]){g.beginPath();g.moveTo(sd*5,-4);g.lineTo(sd*19,-11);g.lineTo(sd*20,-8);g.lineTo(sd*7,-.5);g.closePath();g.fill()}
 g.restore()};
ART.VEGETA={
 base:{skin:'#f5c9a0',k:.86,body:(g,H)=>vegetaBody(g,H,0),front:(g,H)=>vegetaHead(g,H,'#17151e','#5a5a78')},
 form:{skin:'#f5c9a0',k:.84,back:(g,H)=>{H.glowC(g,0,-14,46,'#b04aff',.55)},body:(g,H)=>vegetaBody(g,H,1),front:(g,H)=>{vegetaHead(g,H,'#1c1030','#b070ff');g.save();g.strokeStyle='#e0a0ff';g.lineWidth=1.8;g.shadowColor='#b04aff';g.shadowBlur=6;g.lineCap='round';g.beginPath();g.moveTo(-12,-42);g.lineTo(-10,-52);g.moveTo(5,-46);g.lineTo(7,-58);g.moveTo(21,-42);g.lineTo(21,-52);g.stroke();g.restore()}}
};

/* ---------- BEERUS : Dragon Ball Super. Lilac-grey cat god: tall pointed ears, bare head, broad Egyptian-style collar (gold, purple and black bands). Form: Enraged (deeper violet skin, flattened ears, destruction crackle) ---------- */
const beerusBody=(g,H,rage)=>{g.fillStyle=rage?'#3a1a58':'#4a2a78';g.fillRect(-30,13,60,23);
 /* usekh collar: concentric curved bands */
 const bands=[['#d8b030',31],['#6a3aa8',26],['#e8c848',21],['#2a1a48',16]];for(const b of bands){g.fillStyle=b[0];g.beginPath();g.ellipse(0,3,b[1]*1.05,b[1]*.98,0,0,Math.PI);g.fill();H.ln(g,1.6);g.stroke()}
 g.fillStyle=rage?'#ff4a8a':'#58d0c8';for(const x of[-22,-13,-4.5,4.5,13,22])H.circ(g,x,17+Math.abs(x)*.12,1.8),g.fill()};
const beerusHead=(g,H,rage)=>{const sk=rage?'#8a6aa8':'#b9a8c8',dk2=rage?'#4a2a68':'#6a5a88';
 for(const s of[-1,1]){g.fillStyle=sk;H.poly(g,[[s*24,-8],[s*21,-46],[s*8,-22]]);g.fill();H.ln(g,2.2);g.stroke();g.fillStyle=dk2;H.poly(g,[[s*20,-12],[s*19,-38],[s*11,-22]]);g.fill()}
 g.save();g.beginPath();g.arc(0,0,28,0,TAU);g.clip();g.fillStyle=dk2;g.globalAlpha=.55;H.poly(g,[[-6,-28],[6,-28],[3,-14],[-3,-14]]);g.fill();g.restore();
 if(rage){g.save();g.strokeStyle='#ff4a8a';g.lineWidth=1.8;g.shadowColor='#ff2a6a';g.shadowBlur=6;g.beginPath();g.moveTo(-26,-10);g.lineTo(-20,-4);g.lineTo(-24,2);g.moveTo(26,-10);g.lineTo(20,-4);g.lineTo(24,2);g.stroke();g.restore()}};
ART.BEERUS={
 base:{skin:'#b9a8c8',k:.88,body:(g,H)=>beerusBody(g,H,0),front:(g,H)=>beerusHead(g,H,0)},
 form:{skin:'#9a7ab8',k:.88,back:(g,H)=>H.glowC(g,0,0,40,'#a02a8a',.45),body:(g,H)=>beerusBody(g,H,1),front:(g,H)=>beerusHead(g,H,1)}
};

/* ---------- WHIS : Dragon Ball Super. Pale periwinkle angel: swept-up white hair with one long curling forelock, tall wrapped collar in white and violet, blue halo above the head. Form: Angelic Mastery (silver-cyan hair, bright halo) ---------- */
const whisBody=(g,H,m)=>{g.fillStyle=m?'#5a4ac0':'#3a2a8a';g.fillRect(-30,13,60,23);
 g.fillStyle='#f4f4ff';g.beginPath();g.ellipse(0,19,29,12,0,0,TAU);g.fill();H.ln(g,2.2);g.stroke();g.fillStyle='#8a6ae0';g.beginPath();g.ellipse(0,21,22,8,0,0,TAU);g.fill();H.ln(g,1.8);g.stroke();g.fillStyle='#2a1a6a';g.beginPath();g.ellipse(0,22,13,4.4,0,0,TAU);g.fill();
 g.strokeStyle='#c8baf8';g.lineWidth=1.2;g.beginPath();g.moveTo(-26,28);g.quadraticCurveTo(0,36,26,28);g.stroke()};
const whisHead=(g,H,m)=>{const c=m?'#eaf6ff':'#f4f4ff',L=m?'#9ae8ff':'#ffffff';
 H.fringe(g,c,[[-12,-25,-19,-8,5,-1.5],[0,-27,-2,-10,4.5,0],[11,-26,19,-2,5.5,2],[-8,-27,-16,-46,7,-2],[2,-28,3,-49,7,0],[12,-26,24,-44,7,2],[-20,-22,-38,-36,7,-3]],{hc:L,y0:-15,sag:3});
 H.blade(g,12,-26,28,-6,4.6,5,c,{hc:L});/* the long forelock curling down the right side */
 /* halo */
 g.save();g.shadowColor=m?'#7ae0ff':'#58b8ff';g.shadowBlur=m?9:4;g.strokeStyle='#15101a';g.lineWidth=6;g.beginPath();g.ellipse(0,-40,15,4.6,0,0,TAU);g.stroke();g.strokeStyle=m?'#bff4ff':'#7ad0ff';g.lineWidth=3.2;g.beginPath();g.ellipse(0,-40,15,4.6,0,0,TAU);g.stroke();g.restore()};
ART.WHIS={
 base:{skin:'#b9c6f2',k:.84,body:(g,H)=>whisBody(g,H,0),front:(g,H)=>whisHead(g,H,0)},
 form:{skin:'#c4d2f8',k:.84,back:(g,H)=>H.glowC(g,0,-8,42,'#7ae0ff',.5),body:(g,H)=>whisBody(g,H,1),front:(g,H)=>whisHead(g,H,1)}
};

/* ---------- JIREN : Dragon Ball Super. Grey, bald, heavy-browed Pride Trooper in a red and black uniform with white piping. Form: Full Power (red aura, red veins across the head, brighter uniform) ---------- */
const jirenBody=(g,H,fp)=>{g.fillStyle=fp?'#e03030':'#b02424';g.fillRect(-30,13,60,23);g.fillStyle='#16161c';H.poly(g,[[-12,13],[12,13],[16,36],[-16,36]]);g.fill();H.ln(g,2);g.stroke();
 g.strokeStyle='#e8e8ee';g.lineWidth=2;g.beginPath();g.moveTo(-12,13);g.lineTo(-16,36);g.moveTo(12,13);g.lineTo(16,36);g.stroke();
 g.fillStyle='#8a8f98';H.poly(g,[[-6,13],[6,13],[3,22],[0,26],[-3,22]]);g.fill();H.ln(g,1.6);g.stroke();
 g.fillStyle=fp?'#ff6a5a':'#d83a3a';for(const s of[-1,1]){H.poly(g,[[s*30,14],[s*20,14],[s*18,26],[s*30,28]]);g.fill()}};
const jirenHead=(g,H,fp)=>{g.save();g.beginPath();g.arc(0,0,28,0,TAU);g.clip();g.strokeStyle='#4a4e58';g.lineWidth=2.2;g.beginPath();g.moveTo(-20,-9);g.quadraticCurveTo(0,-14,20,-9);g.stroke();/* heavy brow ridge */
 g.fillStyle='#707680';g.globalAlpha=.6;g.beginPath();g.ellipse(0,-22,16,6,0,0,TAU);g.fill();g.globalAlpha=1;
 if(fp){g.strokeStyle='#ff3a2a';g.lineWidth=2;g.shadowColor='#ff2a1a';g.shadowBlur=6;g.beginPath();g.moveTo(-14,-27);g.lineTo(-10,-19);g.lineTo(-15,-13);g.moveTo(14,-27);g.lineTo(10,-19);g.lineTo(15,-13);g.moveTo(0,-28);g.lineTo(-2,-21);g.stroke()}g.restore()};
ART.JIREN={
 base:{skin:'#9aa0a8',k:1,body:(g,H)=>jirenBody(g,H,0),front:(g,H)=>jirenHead(g,H,0)},
 form:{skin:'#a4aab2',k:1,back:(g,H)=>H.glowC(g,0,0,41,'#ff2a1a',.5),body:(g,H)=>jirenBody(g,H,1),front:(g,H)=>jirenHead(g,H,1)}
};

/* ---------- BROLY : Dragon Ball Super. Huge wild black spikes, brown fur pelt over the shoulders, gold collar. Form: Legendary Super Saiyan (green-gold mane, gold circlet) ---------- */
const brolyBody=(g,H)=>{g.fillStyle='#d8a070';g.fillRect(-30,13,60,23);g.fillStyle='#8a5a30';g.beginPath();g.moveTo(-31,12);for(let i=0;i<=10;i++){const x=-31+i*6.2;g.lineTo(x,i%2?30:36)}g.lineTo(31,12);g.closePath();g.fill();H.ln(g,2);g.stroke();
 g.fillStyle='#b88050';for(let i=0;i<8;i++){H.blade(g,-26+i*7.5,16,-26+i*7.5+2,28+(i%2)*4,2.6,1,'#b88050',{lw:1.4,hi:false})}
 g.fillStyle='#e0b838';g.beginPath();g.ellipse(0,15,17,5.5,0,0,TAU);g.fill();H.ln(g,2);g.stroke();g.strokeStyle='#fff0a0';g.lineWidth=1.2;g.beginPath();g.ellipse(0,14,14,3.4,0,Math.PI,TAU);g.stroke()};
ART.BROLY={
 base:{skin:'#e0a070',k:.78,back:(g,H)=>H.fan(g,[[-8,-22,-18,-54,10,-3],[8,-23,20,-55,10,3],[-18,-16,-46,-44,11,-3],[-22,-6,-52,-20,10,-2],[19,-16,47,-40,11,3],[22,-6,52,-16,10,2],[-14,-26,-32,-56,9,-3],[12,-26,30,-56,9,3]],'#14141c',{hc:'#46465a'}),
  body:brolyBody,front:(g,H)=>H.fringe(g,'#14141c',[[-4,-24,-6,-4,7,-1],[-16,-23,-23,-6,6.5,-1.5],[9,-24,15,-5,6,1.5],[-23,-15,-28,0,5,-1],[22,-14,27,1,5,1],[-9,-27,-18,-50,8.5,-3],[6,-28,12,-51,8.5,2]],{hc:'#46465a',y0:-13,sag:3})},
 form:{skin:'#e0a070',k:.74,back:(g,H)=>{H.glowC(g,0,-6,42,'#7aff5a',.45);H.fan(g,[[-8,-22,-18,-58,10,-3],[8,-23,20,-58,10,3],[-18,-16,-48,-48,11,-3],[-22,-6,-54,-22,10,-2],[19,-16,49,-44,11,3],[22,-6,54,-18,10,2],[-14,-26,-34,-60,9,-3],[12,-26,32,-60,9,3]],'#58d048',{hc:'#d8ff70'})},
  body:brolyBody,front:(g,H)=>{H.fringe(g,'#6adc50',[[-4,-24,-6,-3,7,-1],[-16,-23,-24,-5,6.5,-1.5],[9,-24,16,-4,6,1.5],[-23,-15,-29,1,5,-1],[22,-14,28,2,5,1],[-9,-27,-19,-54,8.5,-3],[6,-28,13,-55,8.5,2]],{hc:'#e0ff80',y0:-13,sag:3});g.fillStyle='#e8c030';g.fillRect(-29,-16,58,6);H.ln(g,2);g.strokeRect(-29,-16,58,6);g.fillStyle='#ff4a4a';H.circ(g,0,-13,3.2);g.fill();H.ln(g,1.4);g.stroke()}}
};

/* ---------- ZENO : Dragon Ball Super. Pale Omni-King with a glossy black bowl-cut, magenta robe and an enormous scalloped cream collar edged in gold. Form: True Zeno (long black hair, dark violet robe) ---------- */
const zenoBody=(g,H,t)=>{g.fillStyle=t?'#3a1a68':'#c0408a';g.fillRect(-30,13,60,23);
 g.fillStyle=t?'#e8dcc8':'#f8f0dc';g.beginPath();g.moveTo(-31,13);for(let i=0;i<=6;i++){const x=-31+i*10.3;g.quadraticCurveTo(x+5,i%2?38:34,x+10.3,22)}g.lineTo(31,13);g.closePath();g.fill();H.ln(g,2.2);g.stroke();
 g.strokeStyle='#e0b838';g.lineWidth=2;g.beginPath();g.moveTo(-28,17);g.quadraticCurveTo(0,30,28,17);g.stroke();g.fillStyle='#e03a3a';H.poly(g,[[0,22],[4,27],[0,32],[-4,27]]);g.fill();H.ln(g,1.6);g.stroke()};
ART.ZENO={
 base:{skin:'#f2d9c0',k:.94,back:(g,H)=>{g.fillStyle='#15151f';g.beginPath();g.arc(0,-2,31,0,TAU);g.fill();H.ln(g,2.4);g.stroke()},body:(g,H)=>zenoBody(g,H,0),
  front:(g,H)=>{/* bowl cut: smooth dome with a dead-straight fringe and rounded sides */
   g.save();g.beginPath();g.arc(0,0,28.8,0,TAU);g.clip();g.fillStyle='#15151f';g.beginPath();g.moveTo(-32,6);g.lineTo(-32,-40);g.lineTo(32,-40);g.lineTo(32,6);g.lineTo(26,6);g.lineTo(26,-11);g.lineTo(-26,-11);g.lineTo(-26,6);g.closePath();g.fill();H.ln(g,2.3);g.beginPath();g.moveTo(-26,6);g.lineTo(-26,-11);g.lineTo(26,-11);g.lineTo(26,6);g.stroke();g.globalAlpha=.4;g.strokeStyle='#6a6a88';g.lineWidth=1.4;g.beginPath();g.moveTo(-18,-23);g.quadraticCurveTo(0,-29,16,-23);g.stroke();g.restore()}},
 form:{skin:'#f2d9c0',k:.94,back:(g,H)=>{g.fillStyle='#0e0e18';g.beginPath();g.ellipse(0,6,32,34,0,0,TAU);g.fill();H.ln(g,2.4);g.stroke();H.glowC(g,0,0,42,'#8a3aff',.4)},body:(g,H)=>zenoBody(g,H,1),
  front:(g,H)=>H.fringe(g,'#0e0e18',[[-6,-25,-14,2,5.5,-2],[6,-25,14,2,5.5,2],[-18,-22,-26,10,5,-2],[18,-22,26,10,5,2],[0,-27,0,-8,4,0]],{hc:'#5a4a8a',y0:-12,sag:2})}
};

/* ---------- MADARA : Naruto Shippuden. Long wild black hair with two long face-framing bangs, red lamellar armour over black, high black collar. Form: Sage of Six Paths (long white hair, forehead horns, white robe with black marks, ring of truth-seeking orbs) ---------- */
const madaraBody=(g,H,sage)=>{g.fillStyle=sage?'#f2f2f6':'#16121c';g.fillRect(-30,13,60,23);
 if(!sage){g.fillStyle='#a31320';H.poly(g,[[-30,16],[-12,13],[-8,36],[-30,36]]);g.fill();H.ln(g,2);g.stroke();H.poly(g,[[30,16],[12,13],[8,36],[30,36]]);g.fill();g.stroke();
  g.strokeStyle='#5a0a12';g.lineWidth=1.4;for(let y=19;y<36;y+=5){g.beginPath();g.moveTo(-28,y);g.lineTo(-10,y-2);g.moveTo(28,y);g.lineTo(10,y-2);g.stroke()}g.fillStyle='#e0c040';for(const s of[-1,1])H.circ(g,s*14,20,1.6),g.fill()}
 else{g.strokeStyle='#15101a';g.lineWidth=1.8;g.beginPath();g.moveTo(0,13);g.lineTo(0,36);g.stroke();g.fillStyle='#15101a';for(const s of[-1,1]){H.circ(g,s*16,25,5);g.fill();g.fillStyle='#f2f2f6';H.circ(g,s*16-s*1.6,23.5,1.8);g.fill();g.fillStyle='#15101a'}}
 g.fillStyle=sage?'#d8d8e2':'#2a2432';H.poly(g,[[-17,10],[-7,12],[-6,22],[-19,22]]);g.fill();H.ln(g,1.6);g.stroke();H.poly(g,[[17,10],[7,12],[6,22],[19,22]]);g.fill();g.stroke()};
const madaraHair=(g,H,c,L,sage)=>{H.fringe(g,c,[[-9,-26,-17,-4,5.5,-1],[8,-26,16,-3,5.5,1],[-1,-27,-2,-12,4.5,0],[-19,-22,-25,2,5,-1],[19,-22,25,3,5,1],[-8,-27,-14,-46,7,-2],[5,-28,10,-47,7,2],[-20,-22,-38,-38,7.5,-3],[18,-23,36,-36,7.5,3]],{hc:L,y0:-14,sag:3});
 H.blade(g,-21,-8,-28,22,5,-2,c,{hc:L});H.blade(g,21,-8,28,22,5,2,c,{hc:L})};
ART.MADARA={
 base:{skin:'#f0c090',k:.86,back:(g,H)=>H.fan(g,[[-6,-20,-12,-46,8.5,-3],[8,-21,16,-47,8.5,3],[-18,-12,-42,-30,9.5,-3],[-24,0,-46,-6,9.5,-2],[19,-12,43,-28,9.5,3],[24,0,46,-4,9.5,2],[-22,6,-42,24,8,-2],[22,6,42,24,8,2],[-8,10,-14,34,8,-1],[8,10,14,34,8,1]],'#14081c',{hc:'#4a3a62'}),
  body:(g,H)=>madaraBody(g,H,0),front:(g,H)=>madaraHair(g,H,'#14081c','#4a3a62')},
 form:{skin:'#e8dcd0',k:.8,back:(g,H)=>{for(let i=0;i<6;i++){const a=-Math.PI*.9+i*Math.PI*.36,x=Math.cos(a)*36,y=Math.sin(a)*34-4;g.fillStyle='#15101a';H.circ(g,x,y,6);g.fill();g.strokeStyle='#c8c8e0';g.lineWidth=1.6;g.stroke()}
   H.fan(g,[[-6,-20,-12,-48,8.5,-3],[8,-21,16,-49,8.5,3],[-18,-12,-42,-32,9.5,-3],[-24,0,-46,-8,9.5,-2],[19,-12,43,-30,9.5,3],[24,0,46,-6,9.5,2],[-22,6,-42,26,8,-2],[22,6,42,26,8,2]],'#f4f4fa',{hc:'#ffffff'})},
  body:(g,H)=>madaraBody(g,H,1),front:(g,H)=>{madaraHair(g,H,'#f4f4fa','#ffffff',1);for(const s of[-1,1])H.blade(g,s*10,-25,s*13,-40,3.4,s*1,'#2a2432',{hc:'#6a5a82'})}}
};

/* ---------- KAIDO : One Piece. Tanned giant with long black hair, two curved ivory horns, thick black goatee, dark indigo kimono hanging open. Form: Azure Dragon (blue scales, longer horns, pale belly collar) ---------- */
const kaidoBody=(g,H,dr)=>{g.fillStyle=dr?'#2a6ac0':'#e0b890';g.fillRect(-30,13,60,23);g.fillStyle=dr?'#1a4a98':'#3a2a6a';H.poly(g,[[-30,13],[-8,13],[-2,36],[-30,36]]);g.fill();H.ln(g,2);g.stroke();H.poly(g,[[30,13],[8,13],[2,36],[30,36]]);g.fill();g.stroke();
 g.strokeStyle=dr?'#9ad8ff':'#6a5ab0';g.lineWidth=1.5;for(let i=0;i<4;i++){g.beginPath();g.arc(-18-i*2,26+i*2,5,Math.PI,TAU);g.stroke();g.beginPath();g.arc(18+i*2,26+i*2,5,Math.PI,TAU);g.stroke()}
 if(dr){g.fillStyle='#d8f0ff';H.poly(g,[[-6,14],[6,14],[4,34],[-4,34]]);g.fill();H.ln(g,1.6);g.stroke();g.strokeStyle='#9ab8d8';g.lineWidth=1;for(let y=18;y<34;y+=4){g.beginPath();g.moveTo(-5,y);g.lineTo(5,y);g.stroke()}}};
const kaidoHead=(g,H,dr)=>{const h=dr?'#10204a':'#14141c',L=dr?'#4a6ac8':'#46465a',ho=dr?'#e8f4ff':'#f0e8d0';
 for(const s of[-1,1]){g.fillStyle=ho;g.beginPath();g.moveTo(s*7,-21);g.quadraticCurveTo(s*(dr?34:30),-22,s*(dr?30:27),-(dr?50:44));g.quadraticCurveTo(s*(dr?14:13),-37,s*23,-12);g.closePath();g.fill();H.ln(g,2.2);g.stroke()}
 H.fringe(g,h,[[-10,-25,-17,-5,5.5,-1],[9,-25,16,-4,5.5,1],[-1,-27,-1,-9,4.5,0],[-21,-20,-27,6,5,-1],[21,-20,27,6,5,1]],{hc:L,y0:-14,sag:3});
 g.fillStyle=h;g.beginPath();g.moveTo(-9,22);g.quadraticCurveTo(0,38,9,22);g.quadraticCurveTo(0,26,-9,22);g.fill();H.ln(g,1.8);g.stroke();/* goatee */
 if(dr){g.save();g.beginPath();g.arc(0,0,28,0,TAU);g.clip();g.strokeStyle='#58b0ff';g.lineWidth=1.4;for(let i=0;i<5;i++)for(let j=0;j<3;j++){g.beginPath();g.arc(-20+i*10,-4+j*9,4,Math.PI,TAU);g.stroke()}g.restore()}};
/* AZURE DRAGON form (v3.1.5): scaled dragon head with a pale mane, swept antlers, cheek frills, whiskers and a dragon tail curling out behind */
const kdDragonBack=(g,H)=>{H.glowC(g,0,0,44,'#2a8aff',.5);
 H.fan(g,[[-10,-18,-24,-42,6,-2,'#e9f6ff'],[10,-18,24,-42,6,2,'#e9f6ff'],[-18,-8,-41,-27,6,-2,'#aee0ff'],[18,-8,41,-27,6,2,'#aee0ff'],[-22,2,-41,-6,5.5,-1.5,'#e9f6ff'],[22,2,41,-6,5.5,1.5,'#e9f6ff'],[0,-24,0,-42,5,0,'#aee0ff']],'#e9f6ff',{hc:'#ffffff'});
 g.lineCap='round';g.lineJoin='round';
 /* v3.1.5 tail: grows out of the MIDDLE OF HIS BACK (hidden root under the body), sweeps out behind him and curls up, with a dorsal fin along it */
 const tl=()=>{g.beginPath();g.moveTo(-8,6);g.bezierCurveTo(-26,8,-42,14,-47,0);g.bezierCurveTo(-50,-10,-45,-20,-38,-18)};
 for(const[w,c]of[[13,INK],[9,'#2a6ad0']]){g.strokeStyle=c;g.lineWidth=w;tl();g.stroke()}
 g.strokeStyle='#d7ecff';g.lineWidth=2;g.beginPath();g.moveTo(-24,9);g.bezierCurveTo(-36,11,-45,11,-48,2);g.stroke();
 g.fillStyle='#e9f6ff';for(const q of[[-30,8,-31,-1],[-40,12,-43,3],[-47,0,-55,-3],[-48,-10,-55,-15]]){H.poly(g,[[q[0]-4,q[1]],[q[2],q[3]],[q[0]+5,q[1]-1]]);g.fill();H.ln(g,1.6);g.stroke()}
 g.fillStyle='#e9f6ff';H.poly(g,[[-38,-18],[-44,-27],[-33,-23]]);g.fill();H.ln(g,1.6);g.stroke()};
const kdDragonBody=(g,H)=>{kaidoBody(g,H,1);
 g.strokeStyle='#123c9c';g.globalAlpha=.55;g.lineWidth=1.3;for(let r=0;r<8;r++)for(let i=0;i<9;i++){g.beginPath();g.arc(-30+i*8+(r%2)*4,-28+r*8,4.2,0,Math.PI);g.stroke()}g.globalAlpha=1;
 g.fillStyle='#7fc0ff';g.globalAlpha=.35;g.beginPath();g.ellipse(-8,-12,15,7,-.5,0,TAU);g.fill();g.globalAlpha=1};
const kdDragonFront=(g,H)=>{const h='#0c1d52',L='#3a5ac8';
 for(const s of[-1,1]){
  H.blade(g,s*8,-22,s*32,-48,5.6,s*-5,'#f1f7ff',{hc:'#ffffff'});H.blade(g,s*20,-36,s*41,-38,3.4,s*-2,'#f1f7ff',{hc:'#ffffff'});H.blade(g,s*27,-43,s*30,-50,2.6,0,'#f1f7ff',{hc:'#ffffff',hi:false});
  H.blade(g,s*25,-3,s*43,-13,4.6,s*-2,'#aee0ff',{hc:'#ffffff'});H.blade(g,s*26,5,s*43,3,4,s*-1.5,'#e9f6ff',{hc:'#ffffff'});
  for(const[w,c]of[[4.4,INK],[2,'#e6f6ff']]){g.strokeStyle=c;g.lineWidth=w;g.lineCap='round';g.beginPath();g.moveTo(s*24,12);g.bezierCurveTo(s*38,14,s*44,26,s*37,38);g.stroke()}}
 H.fringe(g,h,[[-10,-25,-17,-5,5.5,-1],[9,-25,16,-4,5.5,1],[-1,-27,-1,-9,4.5,0],[-21,-20,-27,6,5,-1],[21,-20,27,6,5,1]],{hc:L,y0:-14,sag:3});
 g.fillStyle='#7ad0ff';H.poly(g,[[0,-24],[4,-18],[2,-12],[0,-9],[-2,-12],[-4,-18]]);g.fill();H.ln(g,1.4);g.stroke();
 g.fillStyle=h;g.beginPath();g.moveTo(-9,22);g.quadraticCurveTo(0,38,9,22);g.quadraticCurveTo(0,26,-9,22);g.fill();H.ln(g,1.8);g.stroke()};
ART.KAIDO={
 base:{skin:'#e0b890',k:.84,back:(g,H)=>{H.fan(g,[[-14,-14,-30,-8,9,-1],[14,-14,30,-8,9,1],[-22,0,-40,20,8,-2],[22,0,40,20,8,2],[0,6,0,38,10,0]],'#14141c',{hc:'#46465a'})},body:(g,H)=>kaidoBody(g,H,0),front:(g,H)=>kaidoHead(g,H,0)},
 form:{skin:'#3a82e0',k:.8,back:kdDragonBack,body:kdDragonBody,front:kdDragonFront}
};

/* ---------- install: overrides sprites painted by js/19b ---------- */
function installArt(){
 for(let i=0;i<RS.length;i++){const t=RS[i],a=ART[t.name];if(!a)continue;
  try{if(a.base){t.sp=build(a.base);if(typeof SP!=='undefined')SP[i]=t.sp}}catch(e){console.error('canon art base',t.name,e)}
  try{if(a.form&&t.f2)t.f2.sp=build(a.form)}catch(e){console.error('canon art form',t.name,e)}}
 /* portraits (picker, shop, HUD) cache by sprite object, so they rebuild automatically */
}
installArt();
window.BBART={ART,H,build,make,installArt};
})();
