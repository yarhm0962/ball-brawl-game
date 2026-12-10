/* ===== v3.2.0 GAROU - hand-drawn sprites (One Punch Man, Mythic) =====
   BASE : the Hero Hunter. Tall jagged silver-white hair with ice-blue shading, a blood streak running down the left of his face,
          dark bruise-shadows, a black sleeveless gi with crossed lapels and a ragged red cloth round the neck whose tail flies behind him.
   FORM : COSMIC GAROU (Cosmic Fear Mode). Black skin mapped with a glowing star-chart (constellation lines + stars), spiked hair that is
          pure black with a cream rim-light, a violet nebula haze, two spare ghost arms curling out behind, a crimson cloth that now glows,
          white glowing eyes and a wide white grin (the one fighter in the game with a visible face, because the grin IS the character:
          set GAROU_FACE=false below to hide it).
   Coordinates: head circle r=28 at (0,0), y up = negative. Same toolkit as js/25 (BBART.H). */
(()=>{
const AR=window.BBART;if(!AR||!AR.H||!AR.ART)return;
const H=AR.H,TAU=Math.PI*2,INK=H.INK;
const GAROU_FACE=true;

/* ---------- shared bits ---------- */
/* hair spike with a cream rim-light behind it (used by the cosmic form) */
const rimBlade=(g,bx,by,tx,ty,w,bend,fill,rim)=>{H.blade(g,bx,by,tx,ty,w+2.1,bend,rim,{lw:.4,hi:false});H.blade(g,bx,by,tx,ty,w,bend,fill,{lw:1,hc:rim,ha:.75})};
/* tail of the red cloth, flying behind him */
const cloth=(g,cos)=>{const c=cos?'#e0243e':'#b81d2c',d=cos?'#7a0a1e':'#5e0a14';
 g.save();
 if(cos){H.glowC(g,-30,14,26,'#ff2a4a',.55)}
 g.fillStyle=c;H.poly(g,[[-12,20],[-28,7],[-42,12],[-37,18],[-45,25],[-34,28],[-37,37],[-20,32],[-8,30]]);g.fill();H.ln(g,2.2);g.stroke();
 g.fillStyle=d;g.globalAlpha=.55;H.poly(g,[[-14,24],[-32,14],[-40,20],[-30,26]]);g.fill();g.globalAlpha=1;
 g.strokeStyle=cos?'#ffb0b8':'#e65a68';g.lineWidth=1.3;g.globalAlpha=.8;g.beginPath();g.moveTo(-14,21);g.quadraticCurveTo(-30,10,-41,14);g.stroke();g.globalAlpha=1;
 g.restore()};
/* cloth wound round the neck */
const neckCloth=(g,cos)=>{g.fillStyle=cos?'#e0243e':'#b81d2c';g.beginPath();g.ellipse(0,24,27,8,0,0,TAU);g.fill();H.ln(g,2.2);g.stroke();
 g.save();g.beginPath();g.ellipse(0,24,26,7,0,0,TAU);g.clip();g.strokeStyle=cos?'#ff8a98':'#7a0f1c';g.lineWidth=1.2;g.globalAlpha=.75;for(let x=-24;x<=24;x+=7){g.beginPath();g.moveTo(x,17);g.quadraticCurveTo(x+3,24,x-2,32);g.stroke()}g.restore();
 g.strokeStyle=cos?'#ffc0c8':'#e65a68';g.lineWidth=1.2;g.globalAlpha=.7;g.beginPath();g.ellipse(0,22.5,24,5.5,0,Math.PI*1.1,Math.PI*1.9);g.stroke();g.globalAlpha=1};

/* ======================================================= BASE ======================================================= */
const baseBack=(g)=>{cloth(g,0);
 /* shaded rear spikes (ice-blue) */
 H.fan(g,[[-12,-20,-32,-47,8.5,-4],[10,-21,29,-48,8.5,4],[-21,-12,-45,-30,9,-3],[-25,-2,-47,-8,8.5,-2],[21,-12,46,-29,9,3],[25,0,47,-4,8,2],[0,-24,-4,-51,8,-1]],'#b4cdee',{hc:'#e8f2ff',ha:.7})};
const baseBody=(g)=>{
 g.fillStyle='#e8bfa2';g.fillRect(-30,13,60,23);
 /* black sleeveless gi, crossed lapels */
 g.fillStyle='#17171f';H.poly(g,[[-30,13],[-9,13],[0,36],[-30,36]]);g.fill();H.ln(g,2);g.stroke();
 g.fillStyle='#101018';H.poly(g,[[30,13],[9,13],[-1,36],[30,36]]);g.fill();g.stroke();
 g.strokeStyle='#52526c';g.lineWidth=1.4;g.globalAlpha=.7;g.beginPath();g.moveTo(-9,14);g.lineTo(-1,34);g.moveTo(9,14);g.lineTo(1,34);g.stroke();g.globalAlpha=1;
 H.fold(g,-22,22,-15,33,'#3a3a50');H.fold(g,21,22,14,33,'#2e2e42');
 /* old scar + wrap on the chest */
 g.strokeStyle='#d9a98e';g.lineWidth=1.3;g.beginPath();g.moveTo(-3,19);g.lineTo(2,28);g.stroke();
 /* ---- face marks: dark bruise shadows, the blood streak, a cut ---- */
 g.save();g.globalAlpha=.4;g.fillStyle='#4a3050';H.ell(g,-9.5,-1,8,3.2,-.12);g.fill();H.ell(g,9.5,-1,8,3.2,.12);g.fill();g.globalAlpha=.22;H.ell(g,-14,9,7,5,.3);g.fill();g.restore();
 g.lineCap='round';g.lineJoin='round';
 const streak=()=>{g.beginPath();g.moveTo(-9,-3);g.bezierCurveTo(-12,2,-8,8,-12,15);g.bezierCurveTo(-14,20,-10,24,-11,29)};
 g.strokeStyle='#4a0610';g.lineWidth=5.2;streak();g.stroke();
 g.strokeStyle='#a8121f';g.lineWidth=3.2;streak();g.stroke();
 g.strokeStyle='#e04a56';g.lineWidth=1.1;g.globalAlpha=.8;g.beginPath();g.moveTo(-9.5,-1);g.bezierCurveTo(-12,3,-8.5,8,-12,14);g.stroke();g.globalAlpha=1;
 g.fillStyle='#a8121f';H.circ(g,-11,30.5,2.2);g.fill();/* drip */
 g.strokeStyle='#5a0a14';g.lineWidth=1.8;g.beginPath();g.moveTo(10,6);g.lineTo(15,13);g.stroke();/* cheek cut */
 g.strokeStyle='#b0242e';g.lineWidth=.9;g.beginPath();g.moveTo(10.2,6.5);g.lineTo(14.6,12.5);g.stroke();
 neckCloth(g,0)};
const baseFront=(g)=>{
 /* swept-back silver spikes with a fringe of ragged bangs */
 H.fringe(g,'#eef4ff',[[3,-24,8,-8,5.5,1],[-8,-25,-12,-9,5.5,-1],[-17,-22,-24,-8,5,-1.5],[14,-23,22,-9,4.5,1.5],[-1,-27,-4,-6,4.5,-.5],
  [-4,-28,-13,-51,8,-3],[7,-28,15,-52,8.5,3],[-14,-25,-32,-46,8.5,-3],[15,-24,32,-45,8.5,3],[-22,-18,-42,-28,7.5,-2],[22,-17,43,-26,7.5,2]],'#eef4ff',{hc:'#ffffff',y0:-14,sag:3,ha:.9});
 /* ice-blue shading on the spikes */
 H.fan(g,[[-4,-26,-10,-46,3.4,-2,'#8fb4e6'],[8,-26,12,-47,3.4,2,'#8fb4e6'],[-16,-23,-27,-41,3.4,-2,'#8fb4e6'],[17,-22,28,-40,3.4,2,'#8fb4e6']],'#8fb4e6',{hi:false,lw:1.1})};

/* ======================================================= COSMIC GAROU ======================================================= */
/* star-chart: the points and the lines between them are shared by the head and the chest so the map seems to run across his whole body */
const MAP=[[-20,-13],[-9,-21],[3,-13],[15,-19],[21,-5],[10,5],[-2,0],[-13,4],[-21,13],[-6,16],[9,21],[19,13],[-1,29],[-16,27],[15,28]];
const LINES=[[0,1],[1,2],[2,3],[3,4],[4,5],[5,6],[6,2],[6,7],[7,0],[7,8],[8,9],[9,10],[10,11],[5,10],[9,12],[12,13],[12,14],[11,14]];
const cosBack=(g)=>{
 H.glowC(g,0,-8,50,'#8a40ff',.6);H.glowC(g,0,-20,34,'#d8a8ff',.3);
 cloth(g,1);
 /* two ghost arms curling out of the dark behind his head */
 for(const s of[-1,1]){
  const arm=()=>{g.beginPath();g.moveTo(s*14,8);g.bezierCurveTo(s*32,13,s*45,-2,s*40,-22)};
  g.lineCap='round';g.strokeStyle=INK;g.lineWidth=11;arm();g.stroke();g.strokeStyle='#1b0f3a';g.lineWidth=7.6;arm();g.stroke();
  g.strokeStyle='#ffe8c8';g.lineWidth=1.4;g.globalAlpha=.85;g.beginPath();g.moveTo(s*17,5);g.bezierCurveTo(s*32,10,s*43,-1,s*38,-20);g.stroke();g.globalAlpha=1;
  g.fillStyle='#fff';for(const[px,py]of[[s*27,8],[s*38,3],[s*41,-9]]){H.circ(g,px,py,1.3);g.fill()}
  /* long clawed fingers */
  H.fan(g,[[s*40,-22,s*44,-40,2.2,s*-1.5],[s*40,-22,s*37,-41,2.2,s*1.2],[s*40,-22,s*49,-35,2,0]],'#1b0f3a',{hc:'#ffe8c8',ha:.9,lw:1.4})}
 /* hair: black spikes with a cream rim-light, radiating in every direction */
 const D='#0b0618',R_='#fff0d4';
 [[-12,-20,-33,-47,8,-4],[10,-21,30,-48,8,4],[-21,-12,-46,-31,9,-3],[-25,-2,-48,-9,8.5,-2],[21,-12,47,-29,9,3],[25,0,48,-5,8,2],[0,-24,-3,-52,8.5,-1],[-6,-23,-19,-51,7.5,-3],[6,-23,20,-51,7.5,3]].forEach(a=>rimBlade(g,a[0],a[1],a[2],a[3],a[4],a[5],D,R_))};
const cosBody=(g)=>{
 g.fillStyle='#0d0720';g.fillRect(-30,13,60,23);
 /* nebula haze */
 const q=g.createRadialGradient(-7,-5,2,0,0,32);q.addColorStop(0,'rgba(140,80,240,.34)');q.addColorStop(.6,'rgba(60,16,120,.14)');q.addColorStop(1,'rgba(20,6,50,0)');g.fillStyle=q;g.fillRect(-30,-30,60,70);
 /* torn black tank top */
 g.fillStyle='#09050f';H.poly(g,[[-30,13],[-9,13],[0,36],[-30,36]]);g.fill();H.ln(g,2);g.stroke();H.poly(g,[[30,13],[9,13],[-1,36],[30,36]]);g.fill();g.stroke();
 g.strokeStyle='#ffe8c8';g.lineWidth=1.3;g.globalAlpha=.8;g.beginPath();g.moveTo(-9,14);g.lineTo(-1,34);g.moveTo(9,14);g.lineTo(1,34);g.stroke();g.globalAlpha=1;
 /* the star-chart across skin and cloth */
 g.lineCap='round';g.strokeStyle='#ead2ff';g.lineWidth=.9;g.globalAlpha=.85;g.beginPath();for(const l of LINES){g.moveTo(MAP[l[0]][0],MAP[l[0]][1]);g.lineTo(MAP[l[1]][0],MAP[l[1]][1])}g.stroke();
 g.strokeStyle='#a060ff';g.lineWidth=2.4;g.globalAlpha=.3;g.beginPath();for(const l of LINES){g.moveTo(MAP[l[0]][0],MAP[l[0]][1]);g.lineTo(MAP[l[1]][0],MAP[l[1]][1])}g.stroke();g.globalAlpha=1;
 for(let i=0;i<MAP.length;i++){const p=MAP[i],big=i%3===0;H.glowC(g,p[0],p[1],big?6:4,'#ffffff',.9);g.fillStyle='#fff';H.circ(g,p[0],p[1],big?1.7:1.1);g.fill()}
 g.fillStyle='#fff';g.globalAlpha=.7;for(const p of[[-25,-3],[24,8],[-24,22],[26,-12],[3,-1],[-11,-9],[13,-10],[-4,10],[22,24],[-14,32],[8,34]]){H.circ(g,p[0],p[1],.6);g.fill()}g.globalAlpha=1;
 neckCloth(g,1)};
const cosFront=(g)=>{
 const D='#0b0618',R_='#fff0d4';
 /* fringe: black locks with the same rim-light */
 [[3,-24,8,-7,5.2,1],[-8,-25,-12,-8,5.2,-1],[-17,-22,-25,-7,4.8,-1.5],[14,-23,23,-8,4.5,1.5],[-1,-27,-3,-5,4.2,-.5],[-5,-27,-15,-51,7.5,-3],[8,-27,16,-52,8,3],[-15,-24,-33,-46,8,-3],[16,-23,33,-45,8,3]].forEach((a,i)=>i<5?H.blade(g,a[0],a[1],a[2],a[3],a[4],a[5],D,{hc:R_,ha:.9,lw:1.4}):rimBlade(g,a[0],a[1],a[2],a[3],a[4],a[5],D,R_));
 if(!GAROU_FACE)return;
 /* white glowing eyes, slanted and furious, and the wide white grin */
 for(const s of[-1,1]){const ex=s*9.5,ey=-2.5;
  H.glowC(g,ex,ey,12,'#ffffff',.55);
  g.fillStyle='#fff';g.beginPath();g.moveTo(ex-s*7.5,ey-3);g.quadraticCurveTo(ex,ey-6,ex+s*8,ey+2.4);g.quadraticCurveTo(ex+s*1,ey+4.2,ex-s*7.5,ey-3);g.closePath();g.fill();
  g.strokeStyle='#d8c0ff';g.lineWidth=.9;g.stroke()}
 /* grin */
 H.glowC(g,0,14,18,'#ffffff',.5);
 g.fillStyle='#fff';g.beginPath();g.moveTo(-16,8.5);g.quadraticCurveTo(0,29,16,8.5);g.quadraticCurveTo(0,15.5,-16,8.5);g.closePath();g.fill();g.strokeStyle='#0b0618';g.lineWidth=1.3;g.stroke();
 g.strokeStyle='#0b0618';g.lineWidth=1;for(let i=-3;i<=3;i++){const x=i*4.1,y0=10.4+Math.abs(i)*.1-(i*i)*.42;g.beginPath();g.moveTo(x,y0+1.6);g.lineTo(x,y0+6.2-Math.abs(i)*.7);g.stroke()}};

const ART=AR.ART;
ART.GAROU={
 base:{skin:'#f0cdb4',k:.82,back:baseBack,body:baseBody,front:baseFront},
 form:{skin:'#0b0618',k:.8,spark:0,back:cosBack,body:cosBody,front:cosFront}
};
AR.installArt();
window.BBGAROU=window.BBGAROU||{};
window.BBGAROU.art=ART.GAROU;
})();
