/* ===== v21 ANIME OVERHAUL - ENGINE: sprite painter, anime eyes, anime auras, transformation burst, cast FX ===== */
(()=>{
const A=window.BBAPI;if(!A||!window.BBDES)return;
const TAU=Math.PI*2,INK='#15101a',RS=A.RS,R=Math.random;
const hx=c=>/^#[0-9a-f]{6}$/i.test(c)?c:'#888888';
const mix=(c,t,k)=>{c=hx(c);t=hx(t);const p=v=>[1,3,5].map(i=>parseInt(v.slice(i,i+2),16)),a=p(c),b=p(t);return'#'+a.map((v,i)=>Math.round(v+(b[i]-v)*k).toString(16).padStart(2,'0')).join('')};
const dk=c=>mix(c,'#000000',.45),lt=c=>mix(c,'#ffffff',.5);
/* v21.2 GENDER MAP: female / neutral fighters keep the soft look; every other fighter gets the masculine face, collar and hair rules below */
const FEM=new Set('VALKYRIE AQUA BLOOM SERAPH GALE MEGUMIN SABER MIKASA ESDEATH ASTRAEA SOLARA MERUEM KAGUYA MADOKA'.split(' ')),NEU=new Set('MIMIC KITSUNE SPECTRA RIMURU WHIS SAITAMA'.split(' '));
/* v21.7 FACELESS MODE: no eyes, nose, mouth or eye/mouth-bound accessories. Set to false to restore faces. */
const FACELESS=true,FACE_ACC=['ws','tr','rings','ey','gl','bangl','scm','fg','burn'];
const isM=n=>!FEM.has(n)&&!NEU.has(n);
/* masculine collar: open V-neck showing the chest + angular lapels (replaces the bow-like collar flaps) */
const MCOL=(g,o)=>{if(!/^(jk|un|hy|ks|rb|cl|cp|sc)$/.test(o.os))return;g.save();g.translate(0,-4);g.lineJoin='round';g.fillStyle=o.skin;g.strokeStyle=INK;g.lineWidth=2;g.beginPath();g.moveTo(-6,19);g.lineTo(0,31);g.lineTo(6,19);g.closePath();g.fill();g.stroke();
 g.fillStyle=mix(o.out,'#ffffff',.12);for(const s of[-1,1]){g.beginPath();g.moveTo(s*6,18);g.lineTo(s*17,17);g.lineTo(s*9,31);g.lineTo(0,31);g.closePath();g.fill();g.stroke()}g.restore()};
/* ---------- parse DB ---------- */
const BASE={},FORM={};
BBDES.split('\n').forEach(l=>{const a=l.split('|');BASE[a[0]]={name:a[0],skin:a[1],hair:a[2],hs:a[3],eye:a[4],es:a[5],out:a[6],trim:a[7],os:a[8],acc:(a[9]||'-').split(',')}});
BBFORM.split('\n').forEach(l=>{const a=l.split('|');FORM[a[0]]={hair:a[1],hs:a[2],eye:a[3],es:a[4],out:a[5],trim:a[6],acc:a[7],au:a[8],ac:a[9],ac2:a[10]}});
/* ---------- hair ---------- */
const spikes=(g,n,a0,a1,len,w,inner,alt)=>{for(let i=0;i<n;i++){const u=n>1?i/(n-1):.5,an=(a0+(a1-a0)*u)*Math.PI/180,L=len+(i%2?alt||0:0),bx=Math.sin(an),by=-Math.cos(an),px=Math.cos(an),py=Math.sin(an);
 g.beginPath();g.moveTo(bx*(inner||20)-px*w,by*(inner||20)-py*w);g.lineTo(bx*L+px*w*.15,by*L+py*w*.15);g.lineTo(bx*(inner||20)+px*w,by*(inner||20)+py*w);g.closePath();g.fill();g.stroke()}};
const cap=(g,pts,sh)=>{g.save();g.beginPath();g.arc(0,0,28.4,0,TAU);g.clip();g.beginPath();g.moveTo(-32,-2);g.lineTo(-32,-34);g.lineTo(32,-34);g.lineTo(32,-2);for(let i=pts.length-1;i>=0;i--)g.lineTo(pts[i][0],pts[i][1]);g.closePath();g.fill();g.stroke();
 g.globalAlpha=.35;g.fillStyle='#fff';g.beginPath();g.ellipse(-9,-21,9,2.6,-.35,0,TAU);g.fill();g.restore()};
const SPK=[[26,-4],[22,-8],[18,-17],[12,-7],[6,-19],[0,-8],[-6,-18],[-12,-7],[-18,-17],[-22,-8],[-26,-4]];
const SWP=[[26,-4],[20,-9],[8,-13],[-6,-16],[-16,-9],[-24,2],[-27,-3]];
const BWL=[[26,-4],[22,-9],[10,-11],[0,-12],[-10,-11],[-22,-9],[-26,-4]];
const SLK=[[26,-6],[20,-16],[8,-22],[-8,-22],[-20,-16],[-26,-6]];
const MSY=[[26,-4],[20,-12],[13,-6],[6,-14],[0,-5],[-6,-13],[-12,-5],[-19,-12],[-26,-2]];
const MID=[[26,-2],[21,-10],[12,-15],[3,-9],[0,-18],[-3,-9],[-12,-15],[-21,-10],[-26,-2]];
/* v21.11 GOKU HAIR, redrawn from reference art.
   gk (base): chunky, asymmetric spikes swept sideways (biggest on the left), a rounded dome and four pointed bangs; grey light strip on each spike.
   gu (Ultra Instinct): tall, narrow, curved silver blades with white edges and blue-grey cores over a dark dome, two long bangs. Tips stay inside the sprite canvas (+-41). */
const lumi=c=>{c=hx(c);return .3*parseInt(c.slice(1,3),16)+.59*parseInt(c.slice(3,5),16)+.11*parseInt(c.slice(5,7),16)};
/* v21.15 GOKU HAIR rebuilt from the two reference images. Each spike is a hand-placed curved blade [baseX,baseY,tipX,tipY,halfWidth,bend] (head radius 28, y up = negative, tips stay inside +-49).
   gk (base): black hair, big asymmetric spikes swept to the left and right with a rounded dome, a tall thin spike on top and grey light slivers on the lower edge of every spike.
   gu (Ultra Instinct): a crown of tall silver-blue blades fanning upward, each with a white edge and a dark steel core, over a dark slate dome. Back row first, front row last. */
const GKB=[[-10,-22,-6,-47,7,-1],[-15,-20,-31,-43,9,-3],[-19,-13,-39,-29,8.5,-3],[-24,-7,-48,-18,8.5,-2],[-26,1,-46,4,8,-1],[-22,10,-30,15,6,-1],[18,-15,44,-12,8,2],[22,-4,48,-2,8,2],[20,7,32,11,6.5,1],[12,-21,27,-33,6.5,2]];
const GKU=[[-24,-10,-46,3,6,-2],[24,-10,47,8,6,2],[-23,-14,-47,-17,7,-2],[23,-14,48,-7,7,2],[-20,-18,-41,-34,7.5,-3],[20,-18,41,-28,7.5,3],[-14,-22,-27,-46,8,-3],[14,-22,28,-42,8,3],[-7,-24,-10,-49,8,-2],[6,-24,9,-48,8,2],[-1,-24,-1,-44,7,0]];
const GKBF=[[-19,-17,-30,-39,8,-2],[-7,-23,-11,-46,7,-1],[5,-24,10,-45,7,1],[17,-19,28,-37,7.5,2]];
const GKUF=[[-18,-18,-26,-43,8,-2],[-6,-23,-9,-48,7.5,-1],[7,-23,11,-47,7.5,1],[19,-18,28,-41,8,2]];
const GKS=(g,ui,T)=>{const hc=hx(g.fillStyle),
 fill=ui?mix(hc,'#9bb0d6',.5):hc,coreC=ui?'#3f517c':null,edgeC=ui?'#f6faff':mix(hc,'#8d93a6',.75);
 for(const e of T){const bx=e[0],by=e[1],tx=e[2],ty=e[3],w=e[4]*(ui?1.75:1.6),bend=e[5]*1.5,dx=tx-bx,dy=ty-by,L=Math.hypot(dx,dy),ux=dx/L,uy=dy/L,nx=-uy,ny=ux,mx=bx+dx*.5,my=by+dy*.5;
  const path=()=>{g.beginPath();g.moveTo(bx-nx*w,by-ny*w);g.quadraticCurveTo(mx-nx*w*.5+nx*bend,my-ny*w*.5+ny*bend,tx,ty);g.quadraticCurveTo(mx+nx*w*.85+nx*bend,my+ny*w*.85+ny*bend,bx+nx*w,by+ny*w);g.closePath()};
  g.fillStyle=fill;path();g.fill();g.stroke();
  g.save();g.lineCap='round';g.lineJoin='round';
  if(ui){/* dark steel core on the +n side, white edge on the -n side */
   g.fillStyle=coreC;g.beginPath();g.moveTo(bx+nx*w*.05,by+ny*w*.05);g.quadraticCurveTo(mx+nx*w*.1+nx*bend,my+ny*w*.1+ny*bend,tx-ux*L*.04,ty-uy*L*.04);g.quadraticCurveTo(mx+nx*w*.6+nx*bend,my+ny*w*.6+ny*bend,bx+nx*w*.85,by+ny*w*.85);g.closePath();g.fill();
   g.strokeStyle=edgeC;g.lineWidth=1.7;g.globalAlpha=.95;g.beginPath();g.moveTo(bx-nx*w*.78,by-ny*w*.78);g.quadraticCurveTo(mx-nx*w*.38+nx*bend,my-ny*w*.38+ny*bend,tx-ux*L*.06,ty-uy*L*.06);g.stroke()}
  else{g.strokeStyle=edgeC;g.lineWidth=2.1;g.globalAlpha=.95;g.beginPath();g.moveTo(bx-nx*w*.66,by-ny*w*.66);g.quadraticCurveTo(mx-nx*w*.32+nx*bend,my-ny*w*.32+ny*bend,tx-ux*L*.12,ty-uy*L*.12);g.stroke()}
  g.restore()}
};
const GKI=(g,ui)=>GKS(g,ui,ui?GKU:GKB);
const GKF=(g,ui)=>{const hc=hx(g.fillStyle),lite=lumi(hc)>150,sh=lite?mix(hc,'#4a63b8',.6):mix(hc,'#9aa0b8',.5);
  g.save();g.beginPath();g.arc(0,0,28.4,0,TAU);g.clip();
 const fr=ui?()=>{g.moveTo(34,-6);g.lineTo(27,2);g.lineTo(22,-9);g.lineTo(14,4);g.lineTo(8,-11);g.lineTo(0,5);g.lineTo(-7,-11);g.lineTo(-15,4);g.lineTo(-20,-9);g.lineTo(-27,2);g.lineTo(-34,-6)}
 :()=>{g.moveTo(34,-6);g.lineTo(28,1);g.lineTo(22,-10);g.lineTo(15,3);g.lineTo(9,-11);g.lineTo(1,4);g.lineTo(-6,-11);g.lineTo(-14,3);g.lineTo(-20,-10);g.lineTo(-27,1);g.lineTo(-34,-6)};
g.beginPath();g.moveTo(-34,-34);g.lineTo(34,-34);g.lineTo(34,-6);fr();g.lineTo(-34,-34);g.closePath();g.fill();
 if(ui){g.save();g.fillStyle=mix(hc,'#4a5c8c',.82);g.beginPath();g.moveTo(-34,-34);g.lineTo(34,-34);g.lineTo(34,-16);g.quadraticCurveTo(18,-22,3,-17);g.quadraticCurveTo(-10,-22,-24,-16);g.lineTo(-34,-18);g.closePath();g.fill();g.restore()}
 g.beginPath();fr();g.stroke();
 g.save();g.strokeStyle=sh;g.globalAlpha=.75;g.lineWidth=1.4;g.lineCap='round';g.beginPath();
 g.moveTo(15,-6);g.lineTo(15,0);g.moveTo(1,-6);g.lineTo(1,1);g.moveTo(-14,-6);g.lineTo(-14,0);g.stroke();g.restore();
 g.globalAlpha=ui?.28:.3;g.fillStyle='#fff';g.beginPath();g.ellipse(-9,-21,9,2.6,-.35,0,TAU);g.fill();g.restore();
 g.fillStyle=hc;GKS(g,ui,ui?GKUF:GKBF)};
const HAIR={
 sp:{b:g=>spikes(g,7,-72,72,41,6.5,19,4),f:g=>cap(g,SPK)},
 vg:{b:g=>{spikes(g,5,-26,26,50,7,19,4)},f:g=>cap(g,[[26,-3],[18,-8],[12,-16],[0,-18],[-12,-16],[-18,-8],[-26,-3]])},
 ss:{b:g=>{spikes(g,9,-80,80,46,7,19,6)},f:g=>cap(g,SPK)},
 nr:{b:g=>spikes(g,9,-82,82,38,5.4,20,3),f:g=>cap(g,MSY)},
 sk:{b:g=>spikes(g,9,-80,80,36,5.2,20,3),f:g=>cap(g,MSY)},
 lg:{b:g=>{for(const s of[-1,1]){g.beginPath();g.moveTo(s*14,-26);g.quadraticCurveTo(s*40,-8,s*34,36);g.quadraticCurveTo(s*26,32,s*22,8);g.closePath();g.fill();g.stroke()}g.beginPath();g.arc(0,-4,30,Math.PI,0);g.fill();g.stroke()},f:g=>cap(g,MID)},
 wv:{b:g=>{for(const s of[-1,1]){g.beginPath();g.moveTo(s*14,-26);g.bezierCurveTo(s*42,-10,s*20,10,s*38,36);g.quadraticCurveTo(s*24,38,s*16,14);g.closePath();g.fill();g.stroke()}g.beginPath();g.arc(0,-4,30,Math.PI,0);g.fill();g.stroke()},f:g=>cap(g,SWP)},
 pt:{b:g=>{g.beginPath();g.moveTo(10,-20);g.bezierCurveTo(44,-34,46,10,26,34);g.bezierCurveTo(30,12,22,0,12,-6);g.closePath();g.fill();g.stroke();g.beginPath();g.arc(0,-4,30,Math.PI,0);g.fill();g.stroke()},f:g=>cap(g,MID)},
 bb:{b:g=>{g.beginPath();g.arc(0,-3,31,Math.PI,0);g.lineTo(31,12);g.quadraticCurveTo(0,20,-31,12);g.closePath();g.fill();g.stroke()},f:g=>cap(g,BWL)},
 bw:{b:g=>{g.beginPath();g.arc(0,-3,30,Math.PI,0);g.fill();g.stroke()},f:g=>cap(g,BWL)},
 sw:{b:g=>{g.beginPath();g.arc(0,-3,30,Math.PI,0);g.fill();g.stroke();spikes(g,5,-60,60,34,6,22,2)},f:g=>cap(g,SWP)},
 sl:{b:g=>{g.beginPath();g.arc(0,-3,30,Math.PI,0);g.fill();g.stroke();spikes(g,5,-50,50,34,6,22,2)},f:g=>cap(g,SLK)},
 md:{b:g=>{spikes(g,7,-76,76,34,6,20,3)},f:g=>cap(g,MSY)},
 sh:{b:g=>{g.beginPath();g.arc(0,-3,30,Math.PI,0);g.fill();g.stroke()},f:g=>cap(g,MID)},
 mh:{b:g=>{spikes(g,11,-100,100,46,7.5,20,6);for(const s of[-1,1]){g.beginPath();g.moveTo(s*18,-18);g.quadraticCurveTo(s*44,0,s*38,32);g.quadraticCurveTo(s*28,22,s*22,2);g.closePath();g.fill();g.stroke()}},f:g=>cap(g,MID)},
 fl:{b:g=>{spikes(g,7,-70,70,44,6.5,20,6)},f:g=>cap(g,[[26,-3],[18,-8],[10,-17],[0,-9],[-10,-18],[-18,-8],[-26,-2]])},
 ln:{b:g=>{spikes(g,9,-95,95,44,6.5,20,5);for(const s of[-1,1]){g.beginPath();g.moveTo(s*16,-22);g.quadraticCurveTo(s*40,-4,s*36,34);g.quadraticCurveTo(s*26,28,s*20,6);g.closePath();g.fill();g.stroke()}},f:g=>cap(g,MID)},
 tw:{b:g=>{for(const s of[-1,1]){g.beginPath();g.moveTo(s*18,-20);g.bezierCurveTo(s*48,-26,s*50,10,s*36,34);g.bezierCurveTo(s*30,12,s*26,-2,s*18,-8);g.closePath();g.fill();g.stroke()}g.beginPath();g.arc(0,-4,30,Math.PI,0);g.fill();g.stroke()},f:g=>cap(g,BWL)},
 bn:{b:g=>{g.beginPath();g.arc(0,-3,30,Math.PI,0);g.fill();g.stroke();g.beginPath();g.arc(0,-36,8,0,TAU);g.fill();g.stroke()},f:g=>cap(g,MID)},
 pm:{b:g=>{g.beginPath();g.moveTo(-24,-18);g.quadraticCurveTo(0,-52,26,-18);g.closePath();g.fill();g.stroke()},f:g=>cap(g,SLK)},
 bd:{b:()=>{},f:()=>{}},
 hd:{b:g=>{g.beginPath();g.arc(0,-2,32,Math.PI*.9,Math.PI*.1,false);g.fill();g.stroke()},f:g=>cap(g,SLK)}
};
HAIR.gk={b:g=>GKI(g,0),f:g=>GKF(g,0)};HAIR.gu={b:g=>GKI(g,1),f:g=>GKF(g,1)};
/* ---------- outfit ---------- */
const band=(g,y0)=>{g.beginPath();g.moveTo(-31,y0);g.quadraticCurveTo(0,y0+11,31,y0);g.lineTo(31,34);g.lineTo(-31,34);g.closePath()};
const OUTFIT=(g,m,tr,os,fm)=>{g.save();g.translate(0,-4);try{OUTFIT0(g,m,tr,os,fm)}finally{g.restore()}};
const OUTFIT0=(g,m,tr,os,fm)=>{g.fillStyle=m;g.strokeStyle=INK;g.lineWidth=2.2;g.lineJoin='round';
 const hi=()=>{g.save();g.globalAlpha=.25;g.fillStyle='#fff';g.fillRect(-30,19,60,2.5);g.restore()};
  if(os==='gk'){/* v21.11 GOKU GI: mostly orange gi, small blue undershirt in the V-neck with lapel fold lines, blue obi with knot along the bottom, Turtle School emblem on the chest. fm=1 in a transformation: silver ki light on the edges. */
   const fold=mix(m,'#7a2f00',.5);
   band(g,10);g.fill();g.stroke();
   g.save();g.clip();g.fillStyle=fold;g.globalAlpha=.3;g.beginPath();g.ellipse(-22,27,15,8,.5,0,TAU);g.fill();g.globalAlpha=.2;g.fillStyle='#fff';g.beginPath();g.ellipse(-17,14.5,10,2.6,.5,0,TAU);g.fill();g.restore();
   g.save();g.strokeStyle=fold;g.lineWidth=1.6;g.lineCap='round';g.beginPath();g.moveTo(-12.5,12);g.lineTo(-1.5,24.5);g.moveTo(12.5,12);g.lineTo(1.5,24.5);g.stroke();g.restore();
   g.fillStyle=tr;g.beginPath();g.moveTo(-8.5,13);g.quadraticCurveTo(0,17.6,8.5,13);g.lineTo(0,23.8);g.closePath();g.fill();g.stroke();
   g.fillStyle=tr;g.beginPath();g.moveTo(-31,24.2);g.quadraticCurveTo(0,30.2,31,24.2);g.lineTo(31,29.8);g.quadraticCurveTo(0,35.8,-31,29.8);g.closePath();g.fill();g.stroke();
   g.save();g.strokeStyle=lt(tr);g.globalAlpha=.5;g.lineWidth=1.1;g.beginPath();g.moveTo(-22,25.6);g.quadraticCurveTo(0,31.2,22,25.6);g.stroke();g.restore();
   g.fillStyle=mix(tr,'#000000',.28);g.beginPath();g.roundRect(4,26,7.6,6,1.6);g.fill();g.lineWidth=1.8;g.stroke();
   g.fillStyle='#fffaf0';g.beginPath();g.arc(15,18.6,3.5,0,TAU);g.fill();g.lineWidth=1.4;g.stroke();
   g.strokeStyle=INK;g.lineWidth=.95;g.lineCap='round';g.beginPath();g.moveTo(13.2,17.2);g.lineTo(16.8,17.2);g.moveTo(13.2,18.8);g.lineTo(16.8,18.8);g.moveTo(13.2,20.4);g.lineTo(16.8,20.4);g.moveTo(15,16.8);g.lineTo(15,20.6);g.stroke();
   if(fm){g.save();g.strokeStyle='#eef4ff';g.globalAlpha=.9;g.lineWidth=1.3;g.lineCap='round';g.beginPath();g.moveTo(-8.5,13);g.lineTo(0,23.8);g.lineTo(8.5,13);g.moveTo(-25,14);g.lineTo(-19,21);g.moveTo(26,14);g.lineTo(21,20);g.stroke();g.restore()}
   return}
 if(os==='br'){band(g,20);g.fillStyle=tr;g.fill();g.stroke();g.strokeStyle=dk(tr);g.lineWidth=1.6;g.beginPath();g.moveTo(0,22);g.lineTo(0,34);g.stroke();return}
 if(os==='cp'||os==='cl'){g.beginPath();g.moveTo(-32,8);g.quadraticCurveTo(-28,22,-6,20);g.lineTo(0,29);g.lineTo(6,20);g.quadraticCurveTo(28,22,32,8);g.lineTo(32,34);g.lineTo(-32,34);g.closePath();g.fill();g.stroke();
  g.fillStyle=tr;g.beginPath();g.moveTo(-6,20);g.lineTo(0,29);g.lineTo(6,20);g.lineTo(3,19);g.lineTo(0,23);g.lineTo(-3,19);g.closePath();g.fill();g.stroke();
  g.fillStyle=dk(m);g.globalAlpha=.5;g.beginPath();g.moveTo(-24,12);g.quadraticCurveTo(-18,19,-8,19);g.lineTo(-10,15);g.closePath();g.fill();g.globalAlpha=1;return}
 if(os==='rb'||os==='ks'){band(g,15);g.fill();g.stroke();g.fillStyle=tr;g.beginPath();g.moveTo(-18,15);g.lineTo(10,34);g.lineTo(2,34);g.lineTo(-22,16);g.closePath();g.fill();g.beginPath();g.moveTo(18,15);g.lineTo(-6,34);g.lineTo(2,34);g.lineTo(22,17);g.closePath();g.fill();
  g.strokeStyle=INK;g.beginPath();g.moveTo(-18,15);g.lineTo(6,34);g.moveTo(18,15);g.lineTo(-4,34);g.stroke();g.fillStyle=dk(tr);g.fillRect(-31,28,62,6);return}
 if(os==='gi'){band(g,15);g.fill();g.stroke();g.strokeStyle=tr;g.lineWidth=5;g.beginPath();g.moveTo(-16,15);g.lineTo(5,34);g.moveTo(16,15);g.lineTo(-5,34);g.stroke();g.strokeStyle=INK;g.lineWidth=1.4;g.beginPath();g.moveTo(-19,15);g.lineTo(2,34);g.moveTo(19,15);g.lineTo(-2,34);g.stroke();g.fillStyle=tr;g.fillRect(-31,27,62,5);g.strokeStyle=INK;g.lineWidth=1.4;g.strokeRect(-31,27,62,5);return}
 if(os==='ar'){band(g,17);g.fill();g.stroke();g.fillStyle=tr;g.strokeStyle=INK;g.lineWidth=2;for(const s of[-1,1]){g.beginPath();g.ellipse(s*22,22,11,8,s*.5,0,TAU);g.fill();g.stroke()}g.beginPath();g.moveTo(-7,20);g.lineTo(7,20);g.lineTo(4,30);g.lineTo(-4,30);g.closePath();g.fill();g.stroke();hi();return}
 if(os==='un'){band(g,16);g.fill();g.stroke();g.fillStyle='#f6f6f6';g.beginPath();g.moveTo(-9,16);g.lineTo(0,27);g.lineTo(9,16);g.lineTo(6,15);g.lineTo(0,21);g.lineTo(-6,15);g.closePath();g.fill();g.stroke();g.fillStyle=tr;g.beginPath();g.moveTo(-3,21);g.lineTo(3,21);g.lineTo(4,32);g.lineTo(0,34);g.lineTo(-4,32);g.closePath();g.fill();g.stroke();return}
 if(os==='hy'){band(g,13);g.fill();g.stroke();g.strokeStyle=tr;g.lineWidth=2.4;g.beginPath();g.moveTo(-5,20);g.lineTo(-6,31);g.moveTo(5,20);g.lineTo(6,31);g.stroke();g.beginPath();g.moveTo(-26,14);g.quadraticCurveTo(0,28,26,14);g.stroke();return}
 if(os==='sc'){band(g,17);g.fill();g.stroke();return}
 /* jk default: jacket with zip + collar flaps */
 band(g,16);g.fill();g.stroke();g.strokeStyle=tr;g.lineWidth=2.2;g.beginPath();g.moveTo(0,20);g.lineTo(0,34);g.stroke();g.fillStyle=tr;g.beginPath();g.moveTo(-14,16);g.lineTo(-3,22);g.lineTo(-6,28);g.lineTo(-17,20);g.closePath();g.fill();g.stroke();g.beginPath();g.moveTo(14,16);g.lineTo(3,22);g.lineTo(6,28);g.lineTo(17,20);g.closePath();g.fill();g.stroke();hi()};
/* ---------- accessories ---------- */
const tokens=(a)=>{const o={};for(const t of a){if(!t||t==='-')continue;const p=t.split(':');o[p[0]]=p.slice(1)}return o};
const ACCB={/* behind head */
 cape:(g)=>{/* v21.5: cape hangs from the shoulders and flares out at both sides behind the body. It never drops below the ball's base (y 28), so it no longer looks like a skirt the head is hovering on. */g.fillStyle='#f6f6f6';g.strokeStyle=INK;g.lineWidth=2.2;for(const s of[-1,1]){g.beginPath();g.moveTo(s*14,8);g.quadraticCurveTo(s*40,6,s*38,20);g.quadraticCurveTo(s*37,27,s*30,26);g.quadraticCurveTo(s*26,22,s*20,24);g.lineTo(s*14,22);g.closePath();g.fill();g.stroke();g.strokeStyle='#c9ccd8';g.lineWidth=1.3;g.beginPath();g.moveTo(s*24,12);g.quadraticCurveTo(s*30,16,s*29,23);g.stroke();g.strokeStyle=INK;g.lineWidth=2.2}},
 hn:(g,c)=>{g.fillStyle=c.hair;for(const s of[-1,1]){g.beginPath();g.moveTo(s*8,-24);g.quadraticCurveTo(s*26,-30,s*21,-44);g.quadraticCurveTo(s*14,-33,s*3,-26);g.closePath();g.fill();g.stroke()}},
 ea:(g,c)=>{g.fillStyle=c.hair;for(const s of[-1,1]){g.beginPath();g.moveTo(s*7,-25);g.lineTo(s*24,-30);g.lineTo(s*19,-46);g.lineTo(s*5,-27);g.closePath();g.fill();g.stroke();g.fillStyle=mix(c.skin,'#ff9ab0',.5);g.beginPath();g.moveTo(s*9,-27);g.lineTo(s*20,-31);g.lineTo(s*18,-40);g.closePath();g.fill();g.fillStyle=c.hair}},
 wings:(g,c)=>{g.fillStyle=c.trim;for(const s of[-1,1]){g.beginPath();g.moveTo(s*14,0);g.quadraticCurveTo(s*46,-20,s*40,-38);g.quadraticCurveTo(s*34,-18,s*26,-12);g.quadraticCurveTo(s*40,-8,s*36,8);g.quadraticCurveTo(s*26,0,s*14,12);g.closePath();g.fill();g.stroke()}},
 tails:(g,c)=>{g.fillStyle=c.trim;for(let i=0;i<3;i++){g.save();g.rotate(.5+i*.38);g.beginPath();g.moveTo(24,6);g.quadraticCurveTo(46,-4,44,-26);g.quadraticCurveTo(34,-10,24,-6);g.closePath();g.fill();g.stroke();g.restore()}},
 dragon:(g,c)=>{g.fillStyle=c.trim;for(const s of[-1,1]){g.beginPath();g.moveTo(s*6,-24);g.quadraticCurveTo(s*30,-30,s*34,-48);g.quadraticCurveTo(s*22,-38,s*10,-28);g.closePath();g.fill();g.stroke()}}
};
const ACCF={/* in front of face */
 chk:(g)=>{g.save();g.beginPath();g.moveTo(-31,14);g.quadraticCurveTo(0,26,31,14);g.lineTo(31,34);g.lineTo(-31,34);g.closePath();g.clip();for(let r=0;r<4;r++)for(let c=-5;c<5;c++)if((r+c)&1){g.fillStyle='#14201a';g.fillRect(c*7,13+r*7,7,7)}g.restore()},
 capec:(g)=>{g.fillStyle='#f6f6f6';g.strokeStyle=INK;g.lineWidth=1.8;g.beginPath();g.moveTo(-17,13);g.quadraticCurveTo(0,22,17,13);g.lineTo(15,18);g.quadraticCurveTo(0,27,-15,18);g.closePath();g.fill();g.stroke();g.fillStyle='#d4af37';g.beginPath();g.arc(0,22.5,2.3,0,TAU);g.fill();g.stroke()},
 xs:(g)=>{g.strokeStyle='#8a2a2a';g.lineWidth=1.7;g.beginPath();g.moveTo(-3.5,19);g.lineTo(3.5,26);g.moveTo(3.5,19);g.lineTo(-3.5,26);g.stroke()},
 hbd:(g)=>{g.fillStyle='#2a3a7a';g.strokeStyle=INK;g.lineWidth=1.8;g.beginPath();g.moveTo(-28,-14);g.lineTo(-20,-18);g.lineTo(6,-8);g.lineTo(2,2);g.lineTo(-18,6);g.lineTo(-28,-4);g.closePath();g.fill();g.stroke();g.fillStyle='#c9d0e0';g.beginPath();g.roundRect(-20,-12,14,10,2);g.fill();g.stroke()},
 hb:(g,c,p)=>{const col=p[0]||'#1d3f8f',pl=p[1]||'#c9d4e6';g.fillStyle=col;g.beginPath();g.moveTo(-28,-15);g.quadraticCurveTo(0,-23,28,-15);g.lineTo(28,-8);g.quadraticCurveTo(0,-16,-28,-8);g.closePath();g.fill();g.stroke();g.fillStyle=pl;g.beginPath();g.roundRect(-10,-19,20,10,2);g.fill();g.stroke();g.strokeStyle=dk(pl);g.lineWidth=1.4;g.beginPath();g.moveTo(-5,-13);g.lineTo(5,-13);g.stroke()},
 gg:(g)=>{g.fillStyle='#e8a020';g.strokeStyle=INK;g.lineWidth=2;g.beginPath();g.roundRect(-24,-20,48,10,5);g.fill();g.stroke();g.fillStyle='#9ad8ff';for(const s of[-1,1]){g.beginPath();g.arc(s*10,-15,5.2,0,TAU);g.fill();g.stroke()}},
 hat:(g)=>{g.fillStyle='#f2d27a';g.strokeStyle='#7a5a10';g.lineWidth=2;g.beginPath();g.ellipse(0,-20,34,8,0,0,TAU);g.fill();g.stroke();g.beginPath();g.arc(0,-23,17,Math.PI,0);g.fill();g.stroke();g.fillStyle='#d42020';g.fillRect(-17,-26,34,6);g.strokeStyle='#7a5a10';g.strokeRect(-17,-26,34,6)},
 cap:(g)=>{g.fillStyle='#14204a';g.strokeStyle='#050a20';g.lineWidth=2;g.beginPath();g.arc(0,-20,18,Math.PI,0);g.fill();g.stroke();g.beginPath();g.ellipse(0,-20,27,5,0,0,TAU);g.fill();g.stroke();g.fillStyle='#ffd24a';g.beginPath();g.arc(0,-27,3,0,TAU);g.fill()},
 witch:(g)=>{g.fillStyle='#2a1030';g.strokeStyle='#ffd0e6';g.lineWidth=2;g.beginPath();g.ellipse(0,-20,34,8,0,0,TAU);g.fill();g.stroke();g.beginPath();g.moveTo(-15,-24);g.quadraticCurveTo(0,-34,22,-56);g.quadraticCurveTo(14,-34,15,-24);g.closePath();g.fill();g.stroke();g.fillStyle='#c2185b';g.fillRect(-15,-31,30,6)},
 sf:(g,c,p)=>{g.fillStyle=p[0]||'#f4f4f4';g.strokeStyle=p[1]||'#9a9aa4';g.lineWidth=1.6;g.beginPath();g.moveTo(-26,12);g.quadraticCurveTo(0,26,26,12);g.lineTo(28,22);g.quadraticCurveTo(0,38,-28,22);g.closePath();g.fill();g.stroke();g.beginPath();g.moveTo(16,24);g.lineTo(26,44);g.lineTo(12,40);g.closePath();g.fill();g.stroke()},
 mk:(g)=>{g.fillStyle='#2a3350';g.beginPath();g.moveTo(-26,4);g.quadraticCurveTo(0,10,26,4);g.lineTo(24,22);g.quadraticCurveTo(0,32,-24,22);g.closePath();g.fill();g.strokeStyle=INK;g.lineWidth=1.6;g.stroke()},
 ey:(g)=>{g.fillStyle='#14101a';g.beginPath();g.ellipse(-9.5,-3,7,8,0,0,TAU);g.fill();g.strokeStyle='#14101a';g.lineWidth=2;g.beginPath();g.moveTo(-28,-14);g.lineTo(28,-8);g.stroke()},
 sc:(g)=>{g.strokeStyle='#a03a3a';g.lineWidth=2.4;g.beginPath();g.moveTo(-14,-11);g.lineTo(-10,8);g.stroke();g.strokeStyle='#e8a0a0';g.lineWidth=1;g.beginPath();g.moveTo(-16,-4);g.lineTo(-8,-1);g.moveTo(-15,2);g.lineTo(-8,5);g.stroke()},
 ws:(g)=>{g.strokeStyle='#2a1500';g.lineWidth=2;for(const s of[-1,1])for(let i=-1;i<=1;i++){g.beginPath();g.moveTo(s*13,5+i*4);g.lineTo(s*24,3+i*6);g.stroke()}},
 tr:(g)=>{g.strokeStyle='#5a2a3a';g.lineWidth=2.4;for(const s of[-1,1]){g.beginPath();g.moveTo(s*10,6);g.quadraticCurveTo(s*8,12,s*12,20);g.stroke()}},
 eg:(g)=>{g.fillStyle='#f6d24a';g.strokeStyle=INK;g.lineWidth=1.4;for(const s of[-1,1]){g.beginPath();g.arc(s*27,6,3.2,0,TAU);g.fill();g.stroke()}},
 gl:(g)=>{g.strokeStyle='#2a2a33';g.lineWidth=1.8;g.fillStyle='#ffffff30';for(const s of[-1,1]){g.beginPath();g.roundRect(s*9.5-8,-10,16,14,4);g.fill();g.stroke()}g.beginPath();g.moveTo(-1.5,-5);g.lineTo(1.5,-5);g.stroke()},
 gm:(g)=>{g.fillStyle='#d42020';g.strokeStyle=INK;g.lineWidth=1.4;g.beginPath();g.moveTo(0,-23);g.lineTo(4,-18);g.lineTo(0,-13);g.lineTo(-4,-18);g.closePath();g.fill();g.stroke()},
 fg:(g)=>{g.fillStyle='#fff';g.strokeStyle=INK;g.lineWidth=1;for(const s of[-1,1]){g.beginPath();g.moveTo(s*4+(s>0?1:-1),10);g.lineTo(s*6.5,15);g.lineTo(s*2.5,11);g.closePath();g.fill();g.stroke()}},
 tt:(g)=>{g.strokeStyle='#2a1a3a';g.lineWidth=2.2;for(const s of[-1,1]){g.beginPath();g.moveTo(s*20,-2);g.lineTo(s*14,0);g.moveTo(s*21,4);g.lineTo(s*15,5);g.stroke()}},
 freck:(g)=>{g.fillStyle='#b8744a';for(const s of[-1,1])for(let i=0;i<3;i++){g.beginPath();g.arc(s*(17+i*2.6),3+(i%2)*3,1.1,0,TAU);g.fill()}},
 brows:(g)=>{g.fillStyle=INK;for(const s of[-1,1]){g.beginPath();g.ellipse(s*10,-15,7,3.2,s*-.1,0,TAU);g.fill()}},
 stache:(g,c)=>{g.fillStyle=c.hair;g.strokeStyle=INK;g.lineWidth=1.6;g.beginPath();g.moveTo(0,8);g.quadraticCurveTo(-14,6,-22,16);g.quadraticCurveTo(-8,14,0,12);g.quadraticCurveTo(8,14,22,16);g.quadraticCurveTo(14,6,0,8);g.closePath();g.fill();g.stroke()},
 cur:(g)=>{},curl:(g)=>{g.strokeStyle=INK;g.lineWidth=2;g.beginPath();g.moveTo(-9,-13);g.quadraticCurveTo(-13,-12,-12,-8);g.stroke()},
 curls:(g,c)=>{g.fillStyle=c.hair;g.strokeStyle=INK;g.lineWidth=2;for(const s of[-1,1])for(let i=0;i<3;i++){g.beginPath();g.arc(s*(24),-6+i*8,6,0,TAU);g.fill();g.stroke()}},
 ag:(g,c)=>{g.lineWidth=4.5;g.strokeStyle=INK;g.beginPath();g.moveTo(0,-25);g.quadraticCurveTo(2,-39,13,-37);g.stroke();g.lineWidth=2.6;g.strokeStyle=c.hair;g.stroke()},
 ribbon:(g,c)=>{g.fillStyle=c.trim;g.strokeStyle=INK;g.lineWidth=1.8;for(const s of[-1,1]){g.beginPath();g.moveTo(s*20,-20);g.lineTo(s*34,-28);g.lineTo(s*32,-14);g.closePath();g.fill();g.stroke()}},
 skull:(g)=>{g.fillStyle='#e8e4d0';g.strokeStyle=INK;g.lineWidth=1.6;g.beginPath();g.arc(0,-33,6,0,TAU);g.fill();g.stroke();g.fillStyle=INK;g.fillRect(-3,-35,2,3);g.fillRect(1,-35,2,3)},
 hairclip:(g)=>{g.fillStyle='#6ac8ff';g.strokeStyle=INK;g.lineWidth=1.4;for(const s of[-1,1]){g.beginPath();g.ellipse(s*14,-14,3.4,5,s*.5,0,TAU);g.fill();g.stroke()}},
 splitred:(g)=>{g.save();g.beginPath();g.rect(-40,-40,40,80);g.clip();g.fillStyle='#d42a2a';g.beginPath();g.arc(0,-3,30,Math.PI,0);g.fill();g.restore()},
 gillmarks:(g)=>{g.strokeStyle='#1a3a6a';g.lineWidth=2;for(const s of[-1,1])for(let i=0;i<3;i++){g.beginPath();g.moveTo(s*19,2+i*5);g.lineTo(s*26,0+i*5);g.stroke()}},
 scarL:(g)=>{g.strokeStyle='#a03a3a';g.lineWidth=2.4;g.beginPath();g.moveTo(12,-12);g.lineTo(18,0);g.stroke()},
 pierce:(g)=>{g.fillStyle='#d8d8e0';for(let i=-2;i<=2;i++){g.beginPath();g.arc(i*8,12,1.6,0,TAU);g.fill()}},
 bead:(g)=>{g.fillStyle='#e8e0d0';g.strokeStyle=INK;g.lineWidth=1.4;for(let i=0;i<8;i++){const a=.35+i*.3;g.beginPath();g.arc(Math.cos(a)*22,Math.sin(a)*22+8,3,0,TAU);g.fill();g.stroke()}},
 bandblind:(g)=>{g.fillStyle='#0a0a12';g.beginPath();g.moveTo(-28,-23);g.lineTo(28,-23);g.lineTo(28,-15);g.lineTo(-28,-15);g.closePath();g.fill()},
 mark:(g)=>{g.fillStyle='#c83a2a';g.beginPath();g.moveTo(-14,-18);g.quadraticCurveTo(-6,-14,-9,-7);g.quadraticCurveTo(-14,-11,-14,-18);g.fill()},
 tt4:(g)=>{g.strokeStyle='#1a0a14';g.lineWidth=2;for(const s of[-1,1]){g.beginPath();g.moveTo(s*14,-9);g.lineTo(s*20,-7);g.moveTo(s*14,12);g.lineTo(s*20,10);g.stroke()}g.beginPath();g.moveTo(-4,-14);g.lineTo(4,-14);g.stroke()},
 helm:(g)=>{g.strokeStyle='#c8c8d0';g.lineWidth=2.6;g.fillStyle='#2a2a33';g.beginPath();g.moveTo(-26,-4);g.lineTo(-26,-16);g.quadraticCurveTo(0,-30,26,-16);g.lineTo(26,-4);g.lineTo(18,-4);g.lineTo(18,-12);g.quadraticCurveTo(0,-20,-18,-12);g.lineTo(-18,-4);g.closePath();g.fill();g.stroke()},
 mask_h:()=>{},

 rings:(g)=>{g.fillStyle='#3b2d3e';g.globalAlpha=.78;for(const s of[-1,1]){g.beginPath();g.ellipse(s*9.6,-3,8.6,8.8,0,0,TAU);g.fill()}g.globalAlpha=1},
 scm:(g)=>{g.strokeStyle='#b4685a';g.lineWidth=2;g.beginPath();g.moveTo(11,6);g.lineTo(16,12.5);g.stroke();g.strokeStyle='#e8b0a0';g.lineWidth=.9;g.beginPath();g.moveTo(10,10);g.lineTo(15.5,8.6);g.stroke()},
 burn:(g)=>{g.fillStyle='#a5566a';g.globalAlpha=.85;g.beginPath();g.moveTo(5,-11);g.quadraticCurveTo(17,-14,21,-4);g.quadraticCurveTo(19,3,14,5);g.quadraticCurveTo(15,-1,10,-1);g.quadraticCurveTo(4,-4,5,-11);g.fill();g.globalAlpha=1},
 kensei:(g)=>{g.fillStyle='#f4f4f4';g.strokeStyle=INK;g.lineWidth=1.8;for(const s of[-1,1]){g.beginPath();g.roundRect(s*9-5.5,-34,11,9,2);g.fill();g.stroke()}g.beginPath();g.roundRect(-4.5,-37,9,7,2);g.fill();g.stroke()},
 bangl:(g,c)=>{g.fillStyle=c.hair;g.strokeStyle=INK;g.lineWidth=2;g.beginPath();g.moveTo(-1,-24);g.bezierCurveTo(-26,-16,-26,1,-13,9);g.bezierCurveTo(-11,3,-4,-3,-1,-24);g.closePath();g.fill();g.stroke()},
 hph:(g)=>{g.strokeStyle='#2a2a33';g.lineWidth=3.2;g.beginPath();g.arc(0,-3,29,Math.PI*1.02,Math.PI*1.98);g.stroke();g.fillStyle='#e07a20';g.strokeStyle=INK;g.lineWidth=1.8;for(const s of[-1,1]){g.beginPath();g.roundRect(s*28-4,-8,8,16,3);g.fill();g.stroke()}},
 hatace:(g)=>{g.fillStyle='#f08a24';g.strokeStyle='#6a3a10';g.lineWidth=2;g.beginPath();g.ellipse(0,-20,31,7,0,0,TAU);g.fill();g.stroke();g.beginPath();g.arc(0,-21,19,Math.PI,0);g.lineTo(19,-21);g.closePath();g.fill();g.stroke();g.fillStyle='#8a3a10';g.fillRect(-19,-24,38,4);g.fillStyle='#f4e4c0';g.strokeStyle=INK;g.lineWidth=1.1;for(const s of[-1,1]){g.beginPath();g.arc(s*8,-22,3.2,0,TAU);g.fill();g.stroke()}},
 pea:(g,c)=>{g.fillStyle=c.skin;g.strokeStyle=INK;g.lineWidth=2;for(const s of[-1,1]){g.beginPath();g.moveTo(s*27,-8);g.lineTo(s*43,-17);g.lineTo(s*28,3);g.closePath();g.fill();g.stroke()}},
 ant:(g,c)=>{g.strokeStyle=INK;g.lineWidth=2.6;g.lineCap='round';for(const s of[-1,1]){g.beginPath();g.moveTo(s*6,-27);g.quadraticCurveTo(s*9,-38,s*5,-43);g.stroke()}g.strokeStyle=c.skin;g.lineWidth=1.2;for(const s of[-1,1]){g.beginPath();g.moveTo(s*6,-27);g.quadraticCurveTo(s*9,-38,s*5,-43);g.stroke()}},
 turb:(g)=>{g.fillStyle='#f4f4f4';g.strokeStyle=INK;g.lineWidth=2;g.beginPath();g.moveTo(-28,-8);g.bezierCurveTo(-34,-40,34,-40,28,-8);g.quadraticCurveTo(0,-14,-28,-8);g.closePath();g.fill();g.stroke();g.strokeStyle='#c8ccd8';g.lineWidth=1.3;g.beginPath();g.moveTo(-24,-14);g.quadraticCurveTo(0,-22,24,-14);g.moveTo(-18,-24);g.quadraticCurveTo(0,-31,18,-24);g.stroke()},
 eg1:(g)=>{g.fillStyle='#5ad070';g.strokeStyle=INK;g.lineWidth=1.4;g.beginPath();g.arc(-27,6,3.2,0,TAU);g.fill();g.stroke();g.beginPath();g.moveTo(-27,9);g.lineTo(-27,14);g.stroke()},
 eg3:(g)=>{g.fillStyle='#f6d24a';g.strokeStyle=INK;g.lineWidth=1.3;for(let i=0;i<3;i++){g.beginPath();g.arc(-27.5,-1+i*5.5,2.5,0,TAU);g.fill();g.stroke()}},
 hl:(g)=>{g.strokeStyle='#ffe27a';g.lineWidth=4;g.beginPath();g.ellipse(0,-38,15,5,0,0,TAU);g.stroke()},
 /* v21.12 MAHORAGA FACE (reference art): pale blank face with a long raised ridge down the middle, vertical creases on the forehead, and two hands pressed over the sides with long fingers pointing in. No mouth. */
 mhf:(g,c)=>{const sk=c.skin,sh=mix(sk,'#23232c',.45),lo=mix(sk,'#ffffff',.55),hand=mix(sk,'#ffffff',.22);g.lineJoin='round';g.lineCap='round';
  /* v2.9.7d blank pale face with raised ridge (no eyes) */
  g.strokeStyle=sh;g.lineWidth=1.2;g.globalAlpha=.8;
  for(const s of[-1,1])for(const x of[15,19]){g.beginPath();g.moveTo(s*x,-27);g.quadraticCurveTo(s*x*.92,-20,s*(x-1.2),-13);g.stroke()}
  g.globalAlpha=1;
  /* soft face shadow either side of the ridge so it reads as raised */
  g.fillStyle=sh;g.globalAlpha=.22;for(const s of[-1,1]){g.beginPath();g.ellipse(s*6.5,-1,3.2,17,s*.06,0,TAU);g.fill()}g.globalAlpha=1;
  /* no eyes, no blush, no brows: blank pale face. heavy brow-ridge shadow + cheek hollows for a stern, masculine read */
  g.fillStyle=sh;g.globalAlpha=.2;g.fillRect(-14,-9,28,3.2);g.globalAlpha=.16;for(const s of[-1,1]){g.beginPath();g.ellipse(s*11,9,3.4,6,s*.35,0,TAU);g.fill()}g.globalAlpha=1;
  g.strokeStyle=sh;g.lineWidth=1.1;g.globalAlpha=.7;for(const s of[-1,1])for(const y of[-2,3]){g.beginPath();g.moveTo(s*7,y);g.quadraticCurveTo(s*10.5,y+1.2,s*14,y);g.stroke()}g.globalAlpha=1;
  /* raised central ridge, cel shaded */
  const rg=g.createLinearGradient(-5,0,5,0);rg.addColorStop(0,'#ffffff');rg.addColorStop(.35,lo);rg.addColorStop(.72,sk);rg.addColorStop(1,sh);
  g.fillStyle=rg;g.strokeStyle=INK;g.lineWidth=1.7;
  g.beginPath();g.moveTo(0,-25.5);g.bezierCurveTo(4.6,-19,5,-3,3.4,12);g.quadraticCurveTo(0,16.5,-3.4,12);g.bezierCurveTo(-5,-3,-4.6,-19,0,-25.5);g.closePath();g.fill();g.stroke();
  g.strokeStyle='rgba(255,255,255,.95)';g.lineWidth=1.1;g.beginPath();g.moveTo(-1.8,-20);g.quadraticCurveTo(-2.5,-6,-1.9,8);g.stroke();
  g.strokeStyle=sh;g.lineWidth=.9;g.beginPath();g.moveTo(1.5,-14);g.quadraticCurveTo(2,-2,1.4,9);g.stroke();
  for(const s of[-1,1]){
   g.fillStyle=hand;g.strokeStyle=INK;g.lineWidth=1.7;g.beginPath();g.moveTo(s*21,-21);g.quadraticCurveTo(s*35,-22,s*36,-4);g.quadraticCurveTo(s*35,12,s*22,17);g.quadraticCurveTo(s*25,0,s*21,-21);g.closePath();g.fill();g.stroke();
   for(let i=0;i<4;i++){const bx=s*33,by=-17+i*8.6,tx=s*(14.6+i*.4),ty=-11+i*5.6,dx=tx-bx,dy=ty-by,L=Math.hypot(dx,dy),nx=-dy/L,ny=dx/L,wb=3.1,wt=1.5;
    g.fillStyle=hand;g.beginPath();g.moveTo(bx+nx*wb,by+ny*wb);g.lineTo(tx+nx*wt,ty+ny*wt);g.quadraticCurveTo(tx+dx/L*wt*1.9,ty+dy/L*wt*1.9,tx-nx*wt,ty-ny*wt);g.lineTo(bx-nx*wb,by-ny*wb);g.closePath();g.fill();g.stroke();
    g.strokeStyle=sh;g.lineWidth=.9;g.beginPath();g.moveTo(bx+dx*.45+nx*wb*.5,by+dy*.45+ny*wb*.5);g.lineTo(bx+dx*.45-nx*wb*.5,by+dy*.45-ny*wb*.5);g.stroke();g.strokeStyle=INK}}}
};
const FORMACC={ms:['sc'],ds:['fg'],plate:[],drum:[],mask:[],sandarm:[],wings:[],tails:[],helm:['helm'],hn:[],bead:['bead'],tt:['tt'],mark:['mark:m'],ws:['ws'],tt4:['tt4'],splitred:['splitred:m','burn:m'],'-':[]};
/* ---------- sprite painter ---------- */
function paint(d,form){const DPR=window.devicePixelRatio||1,P=14,S=(28+P)*2,c=document.createElement('canvas');c.width=Math.round(S*(typeof window.DPR==='number'?window.DPR:DPR));c.height=c.width;
 const g=c.getContext('2d'),sc=c.width/S;g.setTransform(sc*(d.name==='GOKU'?.82:1),0,0,sc*(d.name==='GOKU'?.82:1),S/2*sc,S/2*sc);g.lineJoin='round';g.lineCap='round';
 const o=Object.assign({},d);if(form){for(const k of['hair','hs','eye','es','out','trim'])if(form[k]&&form[k]!=='-')o[k]=form[k];
  const fa=form.acc&&form.acc!=='-'?form.acc.split(','):[];o.acc=(d.acc||[]).concat(fa)}
 const M=isM(d.name)||d.name==='MIMIC';if(M){if(o.hs==='bb'||o.hs==='bn')o.hs='sk';else if(o.hs==='wv')o.hs='ln'}
 const ac=tokens(o.acc),C={hair:o.hair,skin:o.skin,trim:o.trim};
 g.fillStyle=o.hair;g.strokeStyle=INK;g.lineWidth=2.4;
 /* behind-head accessories + back hair */
 for(const k in ACCB)if(ac[k]){g.fillStyle=k==='wings'||k==='tails'||k==='dragon'?o.trim:o.hair;g.strokeStyle=INK;g.lineWidth=2.4;ACCB[k](g,C,ac[k])}
 const SPY=!!form&&/^(sp|vg|ss|nr|sk|md|fl|ln|mh)$/.test(o.hs);const H0=HAIR[o.hs]||HAIR.sh,H=M&&/^(lg|pt|ln|wv|sw|sl)$/.test(o.hs)?{b:H0.b,f:HAIR.sk.f}:H0;g.fillStyle=o.hair;g.strokeStyle=INK;g.lineWidth=2.4;
 if(form&&form.ac&&/^#/.test(form.ac)){g.save();g.shadowColor=form.ac;g.shadowBlur=5;g.strokeStyle=form.ac;g.lineWidth=2.2;if(SPY)g.scale(/^(mh|ln|ss)$/.test(o.hs)?.88:1,1.16);H.b(g);g.restore();g.strokeStyle=INK;g.lineWidth=2.4}
 if(SPY){g.save();g.scale(/^(mh|ln|ss)$/.test(o.hs)?.88:1,1.16);H.b(g);g.restore()}else H.b(g);
 /* head */
 g.fillStyle=INK;g.beginPath();g.arc(0,0,30.5,0,TAU);g.fill();
 g.fillStyle=o.skin;g.beginPath();g.arc(0,0,28,0,TAU);g.fill();
 g.save();g.beginPath();g.arc(0,0,28,0,TAU);g.clip();
 /* cel shading */
 g.fillStyle=dk(o.skin);g.globalAlpha=.28;g.beginPath();g.arc(-5,-6,34,0,TAU);g.arc(0,0,44,0,TAU,true);g.fill();g.globalAlpha=1;
 /* blush */
 if(!M){g.fillStyle='#ff6a7a';g.globalAlpha=.16;for(const s of[-1,1]){g.beginPath();g.ellipse(s*15,6,5.5,3,0,0,TAU);g.fill()}g.globalAlpha=1;if(!FACELESS){g.strokeStyle=dk(o.skin);g.lineWidth=1.3;g.beginPath();g.moveTo(1,3.2);g.lineTo(2.4,5.4);g.lineTo(.2,5.8);g.stroke()}}
 else{/* masculine face: jaw shadow, brow-ridge shadow, nose line */g.fillStyle=dk(o.skin);g.globalAlpha=.24;g.beginPath();g.ellipse(0,27,25,11,0,0,TAU);g.fill();g.globalAlpha=.16;g.fillRect(-28,-14,56,5);g.globalAlpha=1;if(!FACELESS){g.strokeStyle=dk(o.skin);g.lineWidth=1.7;g.beginPath();g.moveTo(1.5,0);g.lineTo(3.6,5.6);g.lineTo(0,6.2);g.stroke()}}
 OUTFIT(g,o.out,o.trim,o.os,!!form);if(M)MCOL(g,o);
 if(form){/* power-up clothing: glowing seams, torn hem, bright shoulder plates */g.save();g.translate(0,-4);g.strokeStyle=lt(o.trim);g.lineWidth=1.7;g.globalAlpha=.9;if(o.os!=='gk'){g.beginPath();g.moveTo(-24,18);g.lineTo(-17,31);g.moveTo(24,18);g.lineTo(17,31);g.moveTo(-3,26);g.lineTo(-6,33);g.moveTo(5,26);g.lineTo(8,33);g.stroke()}
  g.globalAlpha=1;g.fillStyle=INK;g.beginPath();g.moveTo(-31,30);for(let i=0;i<9;i++){g.lineTo(-31+i*7.7+3.8,i%2?30:34.5);g.lineTo(-31+(i+1)*7.7,30)}g.lineTo(31,36);g.lineTo(-31,36);g.closePath();g.fill();g.restore()}
 g.restore();
 /* inner rim */
 g.strokeStyle='#ffffff55';g.lineWidth=2;g.beginPath();g.arc(0,0,25.5,Math.PI*1.08,Math.PI*1.5);g.stroke();
 /* face-level accessories (under bangs for some) */
 const under=['chk','capec','xs','mk','sc','ws','tr','fg','tt','freck','brows','stache','curl','pierce','bead','tt4','gillmarks','scarL','rings','scm','burn','mhf'],
  over=['hbd','hb','gg','hat','cap','witch','sf','ey','eg','gl','gm','ag','curls','ribbon','skull','hairclip','splitred','bandblind','helm','hl','mark','kensei','bangl','hph','hatace','pea','ant','turb','eg1','eg3'];
 g.fillStyle=o.hair;g.strokeStyle=INK;g.lineWidth=2.4;
 for(const k of under)if(ac[k]&&ACCF[k]&&!(FACELESS&&FACE_ACC.includes(k))){g.save();g.beginPath();g.arc(0,0,28,0,TAU);g.clip();g.lineWidth=2;if(ac[k][0]==='m')g.scale(-1,1);ACCF[k](g,C,ac[k]);g.restore()}
 g.fillStyle=o.hair;g.strokeStyle=INK;g.lineWidth=2.4;H.f(g);
 if(form){g.save();g.strokeStyle=lt(o.hair);g.globalAlpha=.8;g.lineWidth=1.8;g.lineCap='round';g.beginPath();g.moveTo(-14,-19);g.lineTo(-8,-13);g.moveTo(-3,-22);g.lineTo(1,-14);g.moveTo(9,-20);g.lineTo(12,-14);g.stroke();g.restore()}
 for(const k of over)if(ac[k]&&ACCF[k]&&!(FACELESS&&FACE_ACC.includes(k))){g.save();g.fillStyle=o.hair;g.strokeStyle=INK;g.lineWidth=2;if(ac[k][0]==='m')g.scale(-1,1);ACCF[k](g,C,ac[k]);g.restore()}
 /* sparkle */
 g.fillStyle='#fff';g.globalAlpha=M?.2:.8;g.beginPath();g.moveTo(-15,-20);g.lineTo(-13.5,-15.5);g.lineTo(-9,-14);g.lineTo(-13.5,-12.5);g.lineTo(-15,-8);g.lineTo(-16.5,-12.5);g.lineTo(-21,-14);g.lineTo(-16.5,-15.5);g.closePath();g.fill();g.globalAlpha=1;
 return c}
/* ---------- install sprites ---------- */
const DM={};
function install(){for(let i=0;i<RS.length;i++){const t=RS[i],d=BASE[t.name];if(!d)continue;DM[t.name]=d;
  t.eye=d.eye;t.hair=d.hair;t.skin=d.skin;t.es=d.es;
  try{t.sp=paint(d);if(typeof SP!=='undefined')SP[i]=t.sp}catch(e){console.error('sprite',t.name,e)}
  const fr=FORM[t.name],fm=t.f2;
  if(fm&&fr){fm.eye=fr.eye&&fr.eye!=='-'?fr.eye:d.eye;fm.es=fr.es&&fr.es!=='-'?fr.es:d.es;fm.hair=fr.hair&&fr.hair!=='-'?fr.hair:d.hair;fm.au=fr.au;fm.ac=fr.ac;fm.ac2=fr.ac2;
   if(fr.ac&&/^#[0-9a-f]{6}$/i.test(fr.ac)){fm.main=fr.ac;fm.light=fr.ac2||fm.light}
   try{fm.sp=paint(d,fr)}catch(e){console.error('form',t.name,e)}}}}
install();
window.BBAN={faceless:FACELESS,paint,BASE,FORM,mix,dk,lt,install,isMale:isM};
})();
