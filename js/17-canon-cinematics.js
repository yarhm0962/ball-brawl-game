/* ===== v20 CANON ULTIMATE CINEMATICS =====
   The 1.5 s cast-in that plays before every ultimate used to be one shared look (same speed lines, same glowing orb at the hands).
   Now every fighter has its own canon intro: Sharingan / Rinnegan / Six Eyes close-ups, drawn sword flashes, fist smashes, ki-aura columns, stopped clocks,
   lightning storms, elemental vortexes, magic circles, the Eight Gates, constellations, shadow armies, domain lotuses, glass-crack quakes, Gate of Babylon portals, puppet strings...
   Hooked from the cinematic block in js/12 (BBCINE.bg / BBCINE.orb / BBCINE.screen). Edit CIN at the bottom to retune a fighter:  ID:[template,color1,color2,{options},'SHOUT'] */
(()=>{
const A=window.BBAPI;if(!A||!A.RS)return;
const TAU=Math.PI*2,VW=800,VH=400;
const R=(i,q)=>{const x=Math.sin(i*127.1+q*311.7)*43758.5453;return x-Math.floor(x)};
const ez=x=>x<0?0:x>1?1:x*x*(3-2*x);
const H6=c=>typeof c==='string'&&/^#[0-9a-f]{3}$/i.test(c)?'#'+c[1]+c[1]+c[2]+c[2]+c[3]+c[3]:c;/* v21.15: '#fff'+'00' is not a colour and made effects throw */
const gl=(cx,x,y,r,c,a)=>{const g=cx.createRadialGradient(x,y,0,x,y,Math.max(1,r));g.addColorStop(0,c);g.addColorStop(1,H6(c)+'00');cx.globalAlpha=a==null?1:a;cx.fillStyle=g;cx.beginPath();cx.arc(x,y,Math.max(1,r),0,TAU);cx.fill();cx.globalAlpha=1};
const ln=(cx,x0,y0,x1,y1,w,c,a)=>{cx.globalAlpha=a==null?1:a;cx.strokeStyle=c;cx.lineWidth=w;cx.beginPath();cx.moveTo(x0,y0);cx.lineTo(x1,y1);cx.stroke();cx.globalAlpha=1};
const bolt=(cx,x0,y0,x1,y1,t,c,w,sd,j)=>{const n=9,q=Math.floor(t*22);cx.beginPath();cx.moveTo(x0,y0);for(let i=1;i<n;i++){const u=i/n;cx.lineTo(x0+(x1-x0)*u+(R(i+sd,q)-.5)*j*2,y0+(y1-y0)*u+(R(i+sd,q+9)-.5)*j*2)}cx.lineTo(x1,y1);cx.strokeStyle=c;cx.lineWidth=w;cx.stroke();cx.strokeStyle='#fff';cx.lineWidth=Math.max(1,w*.35);cx.stroke()};
const star4=(cx,x,y,r,c,a,rot)=>{cx.save();cx.translate(x,y);cx.rotate(rot||0);cx.globalAlpha=a==null?1:a;cx.fillStyle=c;cx.beginPath();for(let i=0;i<8;i++){const rr=i%2?r*.22:r,an=i*Math.PI/4;cx.lineTo(Math.cos(an)*rr,Math.sin(an)*rr)}cx.closePath();cx.fill();cx.restore();cx.globalAlpha=1};
const leaf=(cx,x,y,s,ang,c)=>{cx.save();cx.translate(x,y);cx.rotate(ang);cx.fillStyle=c;cx.beginPath();cx.moveTo(-s,0);cx.quadraticCurveTo(0,-s*.6,s,0);cx.quadraticCurveTo(0,s*.6,-s,0);cx.fill();cx.restore()};
const ringS=(cx,x,y,r,w,c,a)=>{cx.globalAlpha=a==null?1:a;cx.strokeStyle=c;cx.lineWidth=w;cx.beginPath();cx.arc(x,y,Math.max(0,r),0,TAU);cx.stroke();cx.globalAlpha=1};
const poly=(cx,x,y,r,n,rot)=>{cx.beginPath();for(let i=0;i<=n;i++){const a=rot+i*TAU/n;i?cx.lineTo(x+Math.cos(a)*r,y+Math.sin(a)*r):cx.moveTo(x+Math.cos(a)*r,y+Math.sin(a)*r)}};
const star=(cx,x,y,n,r,rot,sk)=>{cx.beginPath();for(let i=0;i<=n;i++){const a=rot+i*sk*TAU/n;i?cx.lineTo(x+Math.cos(a)*r,y+Math.sin(a)*r):cx.moveTo(x+Math.cos(a)*r,y+Math.sin(a)*r)}};

/* ---------- eye close-ups ---------- */
const tomoe=(cx,x,y,r,a)=>{const px=x+Math.cos(a)*r,py=y+Math.sin(a)*r;cx.fillStyle='#000';cx.beginPath();cx.arc(px,py,r*.2,0,TAU);cx.fill();cx.strokeStyle='#000';cx.lineWidth=r*.12;cx.lineCap='round';cx.beginPath();cx.moveTo(px,py);cx.quadraticCurveTo(px+Math.cos(a+1.5)*r*.45,py+Math.sin(a+1.5)*r*.45,px+Math.cos(a+.75)*r*.62,py+Math.sin(a+.75)*r*.62);cx.stroke()};
const disc=(cx,x,y,r,c0,c1)=>{const g=cx.createRadialGradient(x,y,r*.1,x,y,r);g.addColorStop(0,c0);g.addColorStop(1,c1);cx.fillStyle=g;cx.beginPath();cx.arc(x,y,r,0,TAU);cx.fill()};
const IRIS={
 sharin:(cx,x,y,r,t,o)=>{disc(cx,x,y,r,'#ff4a3a','#8a0000');ringS(cx,x,y,r*.62,3,'#000');cx.fillStyle='#000';cx.beginPath();cx.arc(x,y,r*.2,0,TAU);cx.fill();for(let i=0;i<3;i++)tomoe(cx,x,y,r*.46,t*3+i*TAU/3)},
 mangek:(cx,x,y,r,t,o)=>{disc(cx,x,y,r,'#ff3a3a','#7a0010');ringS(cx,x,y,r*.96,3,'#000');cx.fillStyle='#000';for(let i=0;i<3;i++){const a=t*1.6+i*TAU/3,p=(an,rr)=>[x+Math.cos(an)*rr,y+Math.sin(an)*rr];cx.beginPath();cx.moveTo(...p(a,r*.17));cx.quadraticCurveTo(...p(a+.95,r*.78),...p(a+.5,r*.94));cx.quadraticCurveTo(...p(a+.42,r*.52),...p(a-.12,r*.2));cx.closePath();cx.fill()}cx.beginPath();cx.arc(x,y,r*.2,0,TAU);cx.fill();ringS(cx,x,y,r*.26,3,'#ff3a3a')},
 rinne:(cx,x,y,r,t,o)=>{disc(cx,x,y,r,'#d8c8ff','#8a70c8');for(let i=1;i<=6;i++)ringS(cx,x,y,r*i/6.4,3,'#3a2a78');cx.fillStyle='#000';cx.beginPath();cx.arc(x,y,r*.07,0,TAU);cx.fill()},
 rinnetomoe:(cx,x,y,r,t,o)=>{IRIS.rinne(cx,x,y,r,t,o);for(let i=0;i<3;i++)tomoe(cx,x,y,r*.5,-t*2+i*TAU/3)},
 six:(cx,x,y,r,t,o)=>{disc(cx,x,y,r,'#ffffff','#2a8aff');gl(cx,x,y,r*1.6,'#8fd0ff',.7);cx.fillStyle='#02081a';cx.beginPath();cx.arc(x,y,r*.22,0,TAU);cx.fill();cx.strokeStyle='#bfe8ff';cx.lineWidth=2;for(let i=0;i<14;i++){const a=i*TAU/14+t;cx.beginPath();cx.moveTo(x+Math.cos(a)*r*.3,y+Math.sin(a)*r*.3);cx.lineTo(x+Math.cos(a)*r*.9,y+Math.sin(a)*r*.9);cx.stroke()}},
 byak:(cx,x,y,r,t,o)=>{disc(cx,x,y,r,'#f4f2ff','#c8c4f0');ringS(cx,x,y,r*.97,3,'#a8a2dc');cx.fillStyle='#8a82c8';cx.beginPath();cx.arc(x,y,r*.1,0,TAU);cx.fill()},
 slit:(cx,x,y,r,t,o)=>{disc(cx,x,y,r,o.c1||'#ffb02e','#5a1000');cx.fillStyle='#000';cx.beginPath();cx.ellipse(x,y,r*.15,r*.82,0,0,TAU);cx.fill();ringS(cx,x,y,r*.96,3,'#000')}
};
const T={};
T.eye=(cx,k,t,o,E,X,Y,f)=>{const open=ez(Math.min(1,k*2.6)),x0=VW*.5,y0=VH*.46,w=270,h=82*open;
 if(o.kam){const sx=x0+w+70,sy=y0;cx.globalAlpha=.8*E;cx.strokeStyle='#a090ff';cx.lineWidth=4;cx.beginPath();for(let i=0;i<=60;i++){const a=-t*5+i*.34,rr=i*1.9;i?cx.lineTo(sx+Math.cos(a)*rr,sy+Math.sin(a)*rr):cx.moveTo(sx,sy)}cx.stroke();gl(cx,sx,sy,120,'#a090ff',.5*E)}
 cx.globalAlpha=.88*E;cx.fillStyle='#000';cx.fillRect(0,y0-125,VW,250);cx.globalAlpha=E;
 const path=()=>{cx.beginPath();cx.moveTo(x0-w,y0);cx.quadraticCurveTo(x0,y0-h*2,x0+w,y0);cx.quadraticCurveTo(x0,y0+h*2,x0-w,y0);cx.closePath()};
 cx.save();path();cx.clip();cx.fillStyle=o.sc||'#efe9e2';cx.fillRect(x0-w,y0-h*2,w*2,h*4);
 if(o.v==='byak'){cx.strokeStyle='#6a5ac0';cx.lineWidth=2;for(let i=0;i<12;i++){const s=i<6?-1:1,j=i%6;cx.beginPath();cx.moveTo(x0+s*(w-6),y0+(j-2.5)*5);cx.lineTo(x0+s*(w*.58),y0+(j-2.5)*14+Math.sin(t*3+i)*3);cx.stroke()}}
 IRIS[o.v||'sharin'](cx,x0,y0,100,t,o);
 const g=cx.createLinearGradient(0,y0-h*2,0,y0+h*2);g.addColorStop(0,'rgba(0,0,0,.6)');g.addColorStop(.3,'rgba(0,0,0,0)');g.addColorStop(.7,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(0,0,0,.45)');cx.fillStyle=g;cx.fillRect(x0-w,y0-h*2,w*2,h*4);
 cx.globalAlpha=.85*E;cx.fillStyle='#fff';cx.beginPath();cx.ellipse(x0-34,y0-36,18,9,-.5,0,TAU);cx.fill();cx.restore();
 cx.globalAlpha=E;cx.strokeStyle='#000';cx.lineWidth=8;path();cx.stroke();cx.globalAlpha=1};

/* ---------- drawn sword flashes ---------- */
T.blade=(cx,k,t,o,E,X,Y)=>{const n=o.n||1,sp=o.sp||.65,a0=o.ang==null?-.45:o.ang;cx.globalAlpha=.5*E;cx.fillStyle='#000';cx.fillRect(0,0,VW,VH);
 for(let j=0;j<n;j++){const ang=a0+(j-(n-1)/2)*sp,ph=k*2.4-j*.13,p=ez(ph);if(p<=0)continue;const dx=Math.cos(ang),dy=Math.sin(ang),L=720*p,fa=Math.max(0,1-Math.max(0,ph-1)*1.6)*E;
  cx.globalAlpha=fa;cx.strokeStyle=o.c1;cx.lineWidth=30*(1-p*.55);cx.lineCap='round';cx.beginPath();cx.moveTo(X-dx*L,Y-dy*L);cx.lineTo(X+dx*L,Y+dy*L);cx.stroke();
  cx.strokeStyle='#fff';cx.lineWidth=7;cx.beginPath();cx.moveTo(X-dx*L,Y-dy*L);cx.lineTo(X+dx*L,Y+dy*L);cx.stroke();
  if(j===0&&ph<.9){const sx=X-dx*(520-ph*900),sy=Y-dy*(520-ph*900);cx.save();cx.translate(sx,sy);cx.rotate(ang);cx.globalAlpha=E;cx.fillStyle='#e8f0ff';cx.beginPath();cx.moveTo(-170,-5);cx.lineTo(150,-5);cx.lineTo(190,0);cx.lineTo(150,5);cx.lineTo(-170,5);cx.fill();cx.fillStyle=o.c2||'#c0a040';cx.fillRect(-176,-14,10,28);cx.fillStyle='#2a1a10';cx.fillRect(-250,-6,76,12);cx.restore()}}
 const gp=ez(Math.min(1,k*2.4));star4(cx,X,Y,70*Math.sin(gp*Math.PI)+6,'#fff',E,t*2);gl(cx,X,Y,90*gp,o.c1,.5*E);cx.globalAlpha=1};

/* ---------- fist smash ---------- */
T.fist=(cx,k,t,o,E,X,Y)=>{for(let i=0;i<40;i++){const a=i*TAU/40+R(i,1)*.2,r0=60+R(i,2)*80+k*40,r1=r0+120+R(i,3)*260;ln(cx,X+Math.cos(a)*r0,Y+Math.sin(a)*r0,X+Math.cos(a)*r1,Y+Math.sin(a)*r1,2+R(i,4)*3,o.c1,.5*E)}
 /* v21.5: the giant screen-filling fist/arm that used to be drawn here is removed (not canon). Only a charging energy glow, speed lines and an impact flash remain. */
 const e=ez(Math.min(1,k*2.6)),fx=X,fy=Y-20;gl(cx,fx,fy,60+e*150,o.c1,.55*E);
 if(k>.45){const q=Math.min(1,(k-.45)*3);star4(cx,fx,fy,160*q,'#fff',E*(1-q*.4),k*3);ringS(cx,fx,fy,40+q*260,5,o.c2||'#fff',E*(1-q))}cx.globalAlpha=1};

/* ---------- ki aura column ---------- */
T.aura=(cx,k,t,o,E,X,Y)=>{const w=70+ez(k*2)*70;const g=cx.createLinearGradient(0,0,0,VH);g.addColorStop(0,H6(o.c1)+'00');g.addColorStop(.55,o.c1);g.addColorStop(1,o.c2||'#ffffff');cx.globalAlpha=.65*E;cx.fillStyle=g;cx.fillRect(X-w,0,w*2,VH);cx.globalAlpha=.9*E;cx.fillStyle='#fff';cx.fillRect(X-w*.35,0,w*.7,VH);
 for(let i=0;i<16;i++){const u=((t*.55+R(i,1))%1),yy=Y+90-u*380,xx=X+(R(i,2)-.5)*430;cx.globalAlpha=E*(1-u);cx.fillStyle=i%3?'#2a2018':o.c2||'#fff';cx.save();cx.translate(xx,yy);cx.rotate(R(i,3)*6+t*2);cx.fillRect(-6-R(i,4)*8,-4,12+R(i,5)*10,8);cx.restore()}
 cx.lineCap='round';for(let i=0;i<5;i++){cx.globalAlpha=E;bolt(cx,X+(R(i,5)-.5)*60,0,X+(R(i,6)-.5)*320,Y+60,t+i,o.c2||'#ffe84a',3,i,26)}gl(cx,X,Y+70,150,o.c1,.7*E);cx.globalAlpha=1};

/* ---------- time-stop clock ---------- */
T.clock=(cx,k,t,o,E,X,Y)=>{const x=VW/2,y=VH/2-6,r=138;cx.globalAlpha=.35*E;cx.fillStyle=o.c2||'#ffe89a';cx.beginPath();cx.arc(x,y,r+22,0,TAU);cx.fill();ringS(cx,x,y,r,8,o.c1,E);ringS(cx,x,y,r-14,2,'#fff',E*.8);
 for(let i=0;i<12;i++){const a=i*TAU/12-Math.PI/2,big=i%3===0;ln(cx,x+Math.cos(a)*(r-10),y+Math.sin(a)*(r-10),x+Math.cos(a)*(r-(big?36:24)),y+Math.sin(a)*(r-(big?36:24)),big?7:3,o.c1,E)}
 const stop=k>.62,m=stop?-Math.PI/2:-Math.PI/2+(1-ez(k/.62))*0+ez(k/.62)*TAU*4+0,h=stop?-Math.PI/2:-Math.PI/2+ez(k/.62)*TAU/3;ln(cx,x,y,x+Math.cos(m)*(r-26),y+Math.sin(m)*(r-26),6,'#fff',E);ln(cx,x,y,x+Math.cos(h)*(r-60),y+Math.sin(h)*(r-60),9,o.c1,E);
 if(stop){const q=Math.min(1,(k-.62)*6);ringS(cx,x,y,r+q*300,6,'#fff',E*(1-q));cx.globalAlpha=.22*E*(1-q);cx.fillStyle='#fff';cx.fillRect(0,0,VW,VH)}cx.globalAlpha=1};

/* ---------- lightning storm ---------- */
T.storm=(cx,k,t,o,E,X,Y)=>{const fl=Math.sin(t*46)>.4;if(fl){cx.globalAlpha=.22*E;cx.fillStyle='#fff';cx.fillRect(0,0,VW,VH)}cx.lineCap='round';
 for(let i=0;i<(o.n||5);i++){const q=Math.floor(t*14+i*3);const x0=(R(i,q)-.1)*VW*1.1;cx.globalAlpha=E*(R(i,q+4)>.3?1:.3);bolt(cx,x0,-10,X+(R(i,q+7)-.5)*(o.sp||260),Y+70,t+i,o.c1,5,i,34)}
 gl(cx,X,Y+10,140+k*80,o.c1,.55*E);for(let i=0;i<10;i++){const a=R(i,Math.floor(t*20))*TAU;cx.globalAlpha=E;bolt(cx,X,Y,X+Math.cos(a)*110,Y+Math.sin(a)*110,t,o.c2||'#fff',3,i,12)}cx.globalAlpha=1};

/* ---------- elemental vortex ---------- */
T.vortex=(cx,k,t,o,E,X,Y)=>{const N=76,ty=o.v||'fire',sp=o.s||3,rm=ez(Math.min(1,k*1.8));
 for(let i=0;i<N;i++){const u=i/N,a=i*.62+t*sp*(i%2?1:-.7),rad=24+u*(o.rad||230)*rm,px=X+Math.cos(a)*rad,py=Y+10+Math.sin(a)*rad*.5-u*(o.rise||120)*rm,s=3+R(i,1)*7,al=E*(.35+.65*(1-u));
  if(ty==='fire'||ty==='lava'||ty==='dark'||ty==='gold'){gl(cx,px,py,s*2.6,i%2?o.c1:o.c2,al*.9);if(ty==='dark'){cx.globalAlpha=al;cx.fillStyle='#000';cx.beginPath();cx.arc(px,py,s*.6,0,TAU);cx.fill()}}
  else if(ty==='ice'){cx.globalAlpha=al;cx.fillStyle=i%2?o.c1:'#fff';cx.save();cx.translate(px,py);cx.rotate(a);cx.beginPath();cx.moveTo(0,-s*1.8);cx.lineTo(s*.8,0);cx.lineTo(0,s*1.8);cx.lineTo(-s*.8,0);cx.fill();cx.restore()}
  else if(ty==='water'||ty==='wind'){cx.globalAlpha=al;cx.strokeStyle=i%2?o.c1:o.c2;cx.lineWidth=2+s*.4;cx.beginPath();cx.arc(X,Y+10-u*(o.rise||120)*rm,rad,a,a+.5+u,false);cx.scale&&0;cx.stroke()}
  else if(ty==='sand'){cx.globalAlpha=al;cx.fillStyle=i%2?o.c1:o.c2;cx.fillRect(px-s*.5,py-s*.5,s,s)}
  else{cx.globalAlpha=al;leaf(cx,px,py,s*2.4,a+1.5,i%2?o.c1:o.c2)}}
 ringS(cx,X,Y+58,60+rm*120+Math.sin(t*6)*8,4,o.c1,E*.7);gl(cx,X,Y,120,o.c1,.4*E);cx.globalAlpha=1};

/* ---------- magic circle ---------- */
T.circle=(cx,k,t,o,E,X,Y)=>{const n=o.n||6,rr=ez(Math.min(1,k*2));cx.save();cx.translate(X,Y+52);cx.scale(1,.3);cx.globalAlpha=E;cx.strokeStyle=o.c1;cx.lineWidth=5;cx.beginPath();cx.arc(0,0,210*rr,0,TAU);cx.stroke();cx.lineWidth=3;cx.beginPath();cx.arc(0,0,176*rr,0,TAU);cx.stroke();cx.strokeStyle=o.c2||'#fff';star(cx,0,0,n,176*rr,t*.9,2>=n/2?1:2);cx.stroke();poly(cx,0,0,176*rr,n,-t*.6);cx.stroke();for(let i=0;i<24;i++){const a=i*TAU/24+t*.3;cx.beginPath();cx.moveTo(Math.cos(a)*180*rr,Math.sin(a)*180*rr);cx.lineTo(Math.cos(a)*206*rr,Math.sin(a)*206*rr);cx.stroke()}cx.restore();
 cx.globalAlpha=.8*E;ringS(cx,X,Y-20,125*rr,5,o.c1);ringS(cx,X,Y-20,104*rr,2,o.c2||'#fff');cx.strokeStyle=o.c1;cx.lineWidth=3;star(cx,X,Y-20,n,104*rr,-t,2>=n/2?1:2);cx.stroke();poly(cx,X,Y-20,104*rr,n,t*.7);cx.stroke();
 const g=cx.createLinearGradient(0,0,0,VH);g.addColorStop(0,H6(o.c1)+'00');g.addColorStop(1,o.c1);cx.globalAlpha=.4*E*rr;cx.fillStyle=g;cx.fillRect(X-90,0,180,VH);cx.globalAlpha=1};

/* ---------- Eight Gates ---------- */
T.gate=(cx,k,t,o,E,X,Y)=>{const cols=['#7aff9a','#7aff9a','#7aff9a','#ffee60','#ffee60','#ff9a3a','#ff3a3a','#ffffff'];for(let i=0;i<8;i++){const x=VW*(.12+.76*i/7),y=VH*.2+Math.abs(i-3.5)*7,on=k*9>i+.4;gl(cx,x,y,on?36+Math.sin(t*14+i)*4:14,on?cols[i]:'#444444',on?E:E*.4);ringS(cx,x,y,15,3,on?'#fff':'#666',E);if(on&&i===7)ringS(cx,x,y,22+Math.sin(t*20)*3,3,'#000',E)}
 cx.lineCap='round';for(let i=0;i<22;i++){const u=(t*.7+R(i,1))%1,xx=X+(R(i,2)-.5)*150;cx.globalAlpha=E*(1-u)*.8;cx.strokeStyle=k>.55?'#ff3a3a':'#ff8a8a';cx.lineWidth=3;cx.beginPath();cx.moveTo(xx,Y+90-u*260);cx.quadraticCurveTo(xx+Math.sin(t*5+i)*18,Y-u*260,xx+Math.sin(t*4+i)*10,Y-30-u*260);cx.stroke()}gl(cx,X,Y,110+k*80,k>.55?'#ff2020':'#7aff9a',.5*E);cx.globalAlpha=1};

/* ---------- constellations ---------- */
T.stars=(cx,k,t,o,E,X,Y)=>{const pts=[];for(let i=0;i<16;i++)pts.push([60+R(i,1)*680,30+R(i,2)*260]);const sh=Math.min(16,k*40);cx.lineWidth=1.5;for(let i=1;i<sh;i++){ln(cx,pts[i-1][0],pts[i-1][1],pts[i][0],pts[i][1],1.5,o.c2||'#fff',E*.6)}
 for(let i=0;i<sh;i++){const s=10+R(i,3)*14+Math.sin(t*8+i)*3;gl(cx,pts[i][0],pts[i][1],s*2.2,o.c1,E*.8);star4(cx,pts[i][0],pts[i][1],s,'#fff',E,t+i)}
 if(k>.5){const q=ez((k-.5)*2);gl(cx,X,Y-20,40+q*120,o.c1,E*.8);star4(cx,X,Y-20,60+q*160,'#fff',E,t*2);for(let i=0;i<8;i++){const a=i*TAU/8;ln(cx,X,Y-20,X+Math.cos(a)*(80+q*320),Y-20+Math.sin(a)*(80+q*320),3,o.c1,E*.7)}}cx.globalAlpha=1};

/* ---------- shadow army ---------- */
T.shadow=(cx,k,t,o,E,X,Y)=>{const g=cx.createLinearGradient(0,VH*.4,0,VH);g.addColorStop(0,H6(o.c1)+'00');g.addColorStop(1,o.c1);cx.globalAlpha=.8*E;cx.fillStyle=g;cx.fillRect(0,VH*.4,VW,VH*.6);const up=1-ez(Math.min(1,k*2.2));
 for(let r=0;r<2;r++)for(let i=0;i<9;i++){const x=40+i*88+(r?44:0)+(R(i,r)-.5)*20,h=(r?64:84)+R(i,r+3)*18,y=VH-34-r*40+up*(120+r*30);cx.globalAlpha=E;cx.fillStyle=r?'#0a0612':'#030108';cx.beginPath();cx.arc(x,y-h,h*.17,0,TAU);cx.fill();cx.beginPath();cx.moveTo(x-h*.34,y);cx.lineTo(x-h*.22,y-h*.82);cx.lineTo(x+h*.22,y-h*.82);cx.lineTo(x+h*.34,y);cx.fill();if(!up||up<.3){cx.fillStyle=o.c2||'#ff4a4a';cx.fillRect(x-h*.1,y-h*1.02,h*.07,3);cx.fillRect(x+h*.03,y-h*1.02,h*.07,3)}}
 for(let i=0;i<14;i++){const u=(t*.4+R(i,5))%1;gl(cx,R(i,6)*VW,VH-u*260,26,o.c1,E*.4*(1-u))}cx.globalAlpha=1};

/* ---------- gathering orb ---------- */
T.orb=(cx,k,t,o,E,X,Y,f)=>{const ox=o.up?X:X+(f?f.f:1)*90,oy=o.up?Y-150:Y-8,r=18+k*(o.big||70);
 for(let i=0;i<34;i++){const a=R(i,1)*TAU,d=(1-((k*1.6+R(i,2))%1))*(o.spread||330);gl(cx,ox+Math.cos(a)*d,oy+Math.sin(a)*d*.8,6,o.c1,E*.9)}
 gl(cx,ox,oy,r*2.6,o.c1,.55*E);cx.globalAlpha=E;cx.fillStyle=o.c1;cx.beginPath();cx.arc(ox,oy,r,0,TAU);cx.fill();gl(cx,ox,oy,r*.8,'#ffffff',E);ringS(cx,ox,oy,r*1.35+Math.sin(t*14)*3,3,'#fff',E*.8);
 if(o.star)for(let i=0;i<4;i++){const a=t*4+i*TAU/4;cx.globalAlpha=E;cx.fillStyle='#fff';cx.save();cx.translate(ox,oy);cx.rotate(a);cx.beginPath();cx.moveTo(r*.4,0);cx.lineTo(r*1.5,r*.18);cx.lineTo(r*2.1,0);cx.lineTo(r*1.5,-r*.18);cx.fill();cx.restore()}
 cx.globalAlpha=1};

/* ---------- claw gashes ---------- */
T.claw=(cx,k,t,o,E,X,Y)=>{cx.globalAlpha=.4*E;cx.fillStyle='#000';cx.fillRect(0,0,VW,VH);for(let j=0;j<3;j++){const p=ez(k*2.6-j*.2);if(p<=0)continue;const x0=X-190+j*90,y0=18,x1=x0+330*p,y1=y0+(VH-30)*p;cx.globalAlpha=E;cx.fillStyle=o.c1;cx.beginPath();cx.moveTo(x0,y0);cx.lineTo(x1+16,y1-16);cx.lineTo(x1,y1);cx.lineTo(x0-12,y0+10);cx.fill();cx.strokeStyle='#fff';cx.lineWidth=3;cx.beginPath();cx.moveTo(x0+2,y0+4);cx.lineTo(x1,y1);cx.stroke();gl(cx,x1,y1,60,o.c1,E*.6)}cx.globalAlpha=1};

/* ---------- blazing sun ---------- */
T.sun=(cx,k,t,o,E,X,Y)=>{const sx=X,sy=Y-34,r=64+ez(k*2)*50;gl(cx,sx,sy,r*3.2,o.c1,.5*E);for(let i=0;i<20;i++){const a=t*.9+i*TAU/20,l=r*(1.5+.55*Math.sin(t*6+i*1.7));cx.globalAlpha=.8*E;cx.fillStyle=i%2?o.c1:o.c2;cx.beginPath();cx.moveTo(sx+Math.cos(a-.08)*r,sy+Math.sin(a-.08)*r);cx.lineTo(sx+Math.cos(a)*l,sy+Math.sin(a)*l);cx.lineTo(sx+Math.cos(a+.08)*r,sy+Math.sin(a+.08)*r);cx.fill()}
 cx.globalAlpha=E;cx.fillStyle=o.c1;cx.beginPath();cx.arc(sx,sy,r,0,TAU);cx.fill();gl(cx,sx,sy,r*.9,'#ffffff',E);for(let i=0;i<9;i++){cx.globalAlpha=.16*E;cx.strokeStyle=o.c2;cx.lineWidth=2;cx.beginPath();for(let x=0;x<=VW;x+=20)cx.lineTo(x,50+i*38+Math.sin(x*.03+t*6+i)*6);cx.stroke()}cx.globalAlpha=1};

/* ---------- erasure ---------- */
T.erase=(cx,k,t,o,E,X,Y)=>{const r=ez(Math.min(1,k*1.5))*560,dk=!!o.dark;cx.globalAlpha=(dk?.9:.8)*E;cx.fillStyle=dk?'#000':'#fff';cx.beginPath();cx.arc(X,Y,r,0,TAU);cx.fill();for(let i=0;i<110;i++){const a=R(i,1)*TAU,rr=r*(.85+R(i,2)*.3),s=5+R(i,3)*16;cx.globalAlpha=E*(1-R(i,4)*.6);cx.fillStyle=i%3?(dk?'#000':'#fff'):o.c1;cx.fillRect(X+Math.cos(a)*rr,Y+Math.sin(a)*rr,s,s)}ringS(cx,X,Y,r,6,o.c1,E);cx.globalAlpha=1};

/* ---------- domain lotus / hand-seal bloom ---------- */
T.lotus=(cx,k,t,o,E,X,Y)=>{const x=VW/2,y=VH/2-10,sc=ez(Math.min(1,k*2));for(let l=0;l<3;l++)for(let i=0;i<10;i++){const a=i*TAU/10+t*.5*(l%2?1:-1),d=(30+l*34)*sc;leaf(cx,x+Math.cos(a)*d,y+Math.sin(a)*d,(70+l*22)*sc,a,(i+l)%2?o.c1:o.c2);cx.globalAlpha=1}cx.globalAlpha=E*.8;ringS(cx,x,y,190*sc,5,o.c2,E);ringS(cx,x,y,150*sc,2,'#fff',E*.7);poly(cx,x,y,150*sc,4,t);cx.strokeStyle=o.c1;cx.lineWidth=3;cx.globalAlpha=E;cx.stroke();poly(cx,x,y,150*sc,4,t+Math.PI/4);cx.stroke();gl(cx,x,y,70*sc,'#ffffff',E*.8);cx.globalAlpha=1};

/* ---------- reality cracks ---------- */
T.crack=(cx,k,t,o,E,X,Y)=>{const p=ez(Math.min(1,k*2.2));cx.lineCap='round';cx.lineJoin='round';for(let i=0;i<15;i++){const a=R(i,1)*TAU,L=(120+R(i,2)*340)*p;cx.beginPath();cx.moveTo(X,Y);let x=X,y=Y,aa=a;for(let s=1;s<=7;s++){aa+=(R(i,s+3)-.5)*.7;x+=Math.cos(aa)*L/7;y+=Math.sin(aa)*L/7;cx.lineTo(x,y)}cx.strokeStyle=o.c1;cx.globalAlpha=E*.55;cx.lineWidth=(o.black?10:7);cx.stroke();cx.globalAlpha=E;cx.strokeStyle=o.black?'#000':'#fff';cx.lineWidth=o.black?5:2;cx.stroke()}
 for(let i=0;i<3;i++)ringS(cx,X,Y,((k*1.4+i/3)%1)*420,5,o.c2||o.c1,E*.6);gl(cx,X,Y,90,o.c1,.5*E);cx.globalAlpha=1};

/* ---------- Gate of Babylon ---------- */
T.portals=(cx,k,t,o,E,X,Y)=>{for(let i=0;i<16;i++){const on=ez(k*2.6-i*.045);if(on<=0)continue;const a=-Math.PI+i*Math.PI/15,x=VW/2+Math.cos(a)*350,y=VH*.62+Math.sin(a)*250,r=26*on;gl(cx,x,y,r*2.2,o.c1,E*.6);ringS(cx,x,y,r,3,'#fff',E);ringS(cx,x,y,r*.6,2,o.c2||o.c1,E);const tx=X,ty=Y,dx=tx-x,dy=ty-y,L=Math.hypot(dx,dy),q=Math.max(0,k*2.3-.4-i*.04);if(q>0){const px=x+dx*Math.min(1,q),py=y+dy*Math.min(1,q),an=Math.atan2(dy,dx);cx.save();cx.translate(px,py);cx.rotate(an);cx.globalAlpha=E;cx.fillStyle=o.c1;cx.beginPath();cx.moveTo(26,0);cx.lineTo(0,-5);cx.lineTo(-40,-3);cx.lineTo(-40,3);cx.lineTo(0,5);cx.fill();cx.restore()}}cx.globalAlpha=1};

/* ---------- puppet strings ---------- */
T.strings=(cx,k,t,o,E,X,Y)=>{const p=ez(Math.min(1,k*2));for(let i=0;i<22;i++){const x0=R(i,1)*VW,x1=X+(R(i,2)-.5)*200*(1-p*.6),y1=Y-10+(R(i,3)-.5)*120;cx.globalAlpha=E*.8;cx.strokeStyle=o.c1;cx.lineWidth=2;cx.beginPath();cx.moveTo(x0,0);cx.quadraticCurveTo((x0+x1)/2+Math.sin(t*5+i)*20,y1*.5,x1,y1);cx.stroke();gl(cx,x1,y1,10,o.c1,E)}
 for(let j=0;j<5;j++){const x=80+j*160,y=VH*.58+Math.sin(t*3+j)*10;cx.globalAlpha=E*.9;cx.fillStyle='#120a06';cx.beginPath();cx.arc(x,y-34,13,0,TAU);cx.fill();cx.fillRect(x-14,y-22,28,46);cx.fillStyle=o.c1;cx.fillRect(x-4,y-36,3,3);cx.fillRect(x+3,y-36,3,3)}cx.globalAlpha=1};

/* ---------- light beams ---------- */
T.rays=(cx,k,t,o,E,X,Y)=>{const n=14,sp=ez(Math.min(1,k*2.2));for(let i=0;i<n;i++){const a=i*TAU/n+t*.4,L=700*sp;cx.globalAlpha=.55*E;cx.fillStyle=i%2?o.c1:o.c2;cx.beginPath();cx.moveTo(X,Y);cx.lineTo(X+Math.cos(a-.05)*L,Y+Math.sin(a-.05)*L);cx.lineTo(X+Math.cos(a+.05)*L,Y+Math.sin(a+.05)*L);cx.fill()}gl(cx,X,Y,150,'#ffffff',E);for(let i=0;i<7;i++){const a=t*2+i*TAU/7;cx.globalAlpha=E;cx.fillStyle='#fff';cx.save();cx.translate(X+Math.cos(a)*120,Y+Math.sin(a)*70);cx.rotate(a);cx.fillRect(-14,-6,28,12);cx.restore()}cx.globalAlpha=1};

/* ---------- Wheel of Dharma ---------- */
T.wheel=(cx,k,t,o,E,X,Y)=>{const x=X,y=Y-40,r=60+ez(k*2)*50,ro=t*1.2+ez(k)*3;gl(cx,x,y,r*2.4,o.c1,.5*E);if(window.BBMAH){cx.globalAlpha=E;BBMAH.wheel(cx,x,y,r*1.47,{ang:ro*1.6,spin:16,glow:1,form:1,flash:.5*(1-k),K:.5,t});BBMAH.wheel(cx,X,Y-150,48,{ang:ro*1.2,spin:6,glow:.8,form:1,K:.3,t});cx.globalAlpha=1;return}ringS(cx,x,y,r,7,o.c1,E);ringS(cx,x,y,r*.45,4,o.c1,E);for(let i=0;i<8;i++){const a=ro+i*TAU/8;ln(cx,x+Math.cos(a)*r*.45,y+Math.sin(a)*r*.45,x+Math.cos(a)*r*1.18,y+Math.sin(a)*r*1.18,6,o.c1,E);cx.globalAlpha=E;cx.fillStyle='#fff';cx.beginPath();cx.arc(x+Math.cos(a)*r*1.22,y+Math.sin(a)*r*1.22,6,0,TAU);cx.fill()}ringS(cx,X,Y-150,58,5,o.c1,E);cx.globalAlpha=1};

/* ---------- drill spiral ---------- */
T.drill=(cx,k,t,o,E,X,Y)=>{for(let a=0;a<3;a++)for(let i=0;i<40;i++){const u=i/40,an=a*TAU/3+u*9+t*2.5,rr=20+u*320*ez(k*2);gl(cx,X+Math.cos(an)*rr,Y+Math.sin(an)*rr*.6,5,o.c1,E*(1-u)*.9)}
 const e=ez(Math.min(1,k*2.2)),tx=X+60+300*e;cx.globalAlpha=E;cx.fillStyle=o.c1;cx.beginPath();cx.moveTo(tx,Y);cx.lineTo(X-30,Y-70);cx.lineTo(X-30,Y+70);cx.closePath();cx.fill();cx.strokeStyle='#fff';cx.lineWidth=4;for(let i=0;i<7;i++){const q=((i/7+t*1.3)%1);cx.beginPath();cx.moveTo(X-30+(tx-X+30)*q,Y-70*(1-q));cx.lineTo(X-30+(tx-X+30)*q-24,Y+70*(1-q));cx.stroke()}gl(cx,tx,Y,60,'#fff',E);cx.globalAlpha=1};

const CIN={
 /* ---- Fairy Tail ---- */
 IGNIS:['vortex','#ff5a1f','#ffd84a',{v:'fire'},'KARYU NO TEKKEN!'],GLACIO:['vortex','#bfefff','#ffffff',{v:'ice'},'ICE-MAKE: FLOOR!'],VALKYRIE:['blade','#d8e0ff','#ff5a7a',{n:5,sp:.5,ang:-.25},'REQUIP!'],AQUA:['vortex','#4ab0ff','#ffffff',{v:'water',s:2.4},'WATER SLICER!'],
 GALE:['vortex','#b8f0ff','#ffffff',{v:'wind',s:4},'TROIA!'],TEMPEST:['storm','#9ae8ff','#fff',{n:6},'RAGING BOLT!'],DRAKON:['vortex','#ff7a2a','#ffd84a',{v:'fire',rad:300,s:2},'FIRE DRAGON KING’S ROAR!'],SERAPH:['stars','#ffe066','#fff',{},'REGULUS IMPACT!'],SOLARA:['vortex','#ffd84a','#fff',{v:'petal'},'KOTEN ZANSHUN!'],
 /* ---- Jujutsu Kaisen ---- */
 NULL:['eye','#6ab8ff','#fff',{v:'six',sc:'#f4f8ff'},'HOLLOW PURPLE.'],SUKUNA:['lotus','#d02030','#2a0610',{},'DOMAIN EXPANSION!'],ITADORI:['crack','#ff2040','#ff2040',{black:1},'BLACK FLASH!'],TOJI:['blade','#ff3a3a','#aaa',{n:1,ang:-.9},'INVERTED SPEAR OF HEAVEN!'],YUTA:['lotus','#c8a0ff','#4a2a7a',{},'DON’T MOVE.'],MEGUMI:['shadow','#1a1030','#9a8aff',{},'MAX: ELEPHANT!'],MIMIC:['wheel','#ffe08a','#fff',{},'ADAPTING...'],
 /* ---- Dragon Ball ---- */
 GOKU:['orb','#bfe8ff','#fff',{up:1,big:110,spread:420,star:1},'SPIRIT BOMB!'],VEGETA:['aura','#ffe84a','#fff',{},'FINAL FLASH!'],GOHAN:['orb','#8fd8ff','#fff',{big:90},'MASENKO...!'],'GOKU BLACK':['aura','#e0509a','#ffd0f0',{},'DIVINE JUSTICE!'],FRIEZA:['orb','#d070ff','#fff',{up:1,big:100,spread:300},'SUPERNOVA!'],PICCOLO:['orb','#ffe066','#fff',{up:1,big:80},'LIGHT GRENADE!'],TRUNKS:['orb','#b080ff','#fff',{big:80,star:1},'HEAT DOME ATTACK!'],BEERUS:['orb','#b46bff','#fff',{big:100},'HAKAI.'],JIREN:['aura','#ff4040','#ffd0d0',{},'THIS IS MY PRIDE!'],BROLY:['aura','#6aff8a','#d8ffe0',{},'GIGANTIC OMEGASTORM!'],ZENO:['erase','#ff80d0','#fff',{},'ERASE.'],WHIS:['circle','#e0e8ff','#9aa8ff',{n:5},'HEAVENLY STILLNESS'],
 /* ---- One Piece ---- */
 LUFFY:['fist','#ffd0a0','#fff',{fc:'#f0c8a0'},'GOMU GOMU NO...!'],ZORO:['blade','#7aff9a','#c0a040',{n:3,sp:.55,ang:-.2},'ASURA!'],SANJI:['vortex','#ff6a1a','#ffd84a',{v:'fire',rad:160,rise:200,s:5},'DIABLE JAMBE!'],MAGMA:['vortex','#ff5a1f','#3a0a00',{v:'lava'},'RYUSEI KAZAN!'],ACE:['vortex','#ff7a2a','#ffe066',{v:'fire',s:2.6},'HIKEN!'],WHITEBEARD:['crack','#e8f4ff','#a8d0ff',{},'GURA GURA!'],KAIDO:['aura','#ff6a2a','#ffe0b0',{},'BLAST BREATH!'],PRISM:['rays','#fff2a0','#ffffff',{},'YATA NO KAGAMI!'],
 /* ---- Naruto ---- */
 RASEN:['orb','#7ad8ff','#fff',{big:80,star:1},'RASENSHURIKEN!'],ZEPHYR:['blade','#ffd040','#fff',{n:5,sp:.45,ang:-.1},'FLYING RAIJIN!'],CROW:['eye','#c02030','#fff',{v:'mangek',sc:'#d8c8c0'},'TSUKUYOMI!'],SASUKE:['storm','#a8d8ff','#c0a0ff',{n:5},'KIRIN!'],KAKASHI:['eye','#a090ff','#fff',{v:'sharin',kam:1},'KAMUI!'],NEJI:['eye','#b8b4e0','#fff',{v:'byak'},'128 PALMS!'],MADARA:['eye','#c8a870','#fff',{v:'rinnetomoe'},'TENGAI SHINSEI!'],GRAVI:['eye','#b9a6e8','#fff',{v:'rinne'},'CHIBAKU TENSEI!'],KITSUNE:['vortex','#2a8a3a','#9aff7a',{v:'leaf'},'DEATH TREE!'],CHAOS:['vortex','#d8b878','#8a6a3a',{v:'sand',s:2},'SAND BURIAL!'],TOXIN:['strings','#6ad8ff','#fff',{},'HUNDRED PUPPETS!'],BOMBER:['orb','#ffffff','#ffd84a',{big:70,star:1},'KATSU!'],MAELSTROM:['vortex','#3a9aff','#bfe0ff',{v:'water'},'WATER PRISON!'],KAGUYA:['eye','#ff80c8','#fff',{v:'rinne',sc:'#f2e8f0'},'INFINITE TSUKUYOMI!'],GRAVI_:0,
 /* ---- Bleach ---- */
 HOLLOW:['crack','#ff2030','#000',{black:1},'CERO!'],BLOOM:['vortex','#ffb0d0','#fff',{v:'petal',s:2},'BANKAI: SENBONZAKURA!'],AIZEN:['lotus','#7a3aff','#14041e',{},'HADO 90: KUROHITSUGI!'],ULQUIORRA:['storm','#10ff90','#fff',{n:4},'LANZA DEL RELAMPAGO!'],TOSHIRO:['vortex','#bfefff','#fff',{v:'ice',s:2},'SENNEN HYORO!'],PHANTOM:['storm','#6ad8ff','#fff',{n:3,sp:120},'SHUNKO!'],
 /* ---- Demon Slayer / AoT ---- */
 TANJIRO:['sun','#ff6a3a','#ffd84a',{},'HINOKAMI KAGURA!'],RENGOKU:['vortex','#ff6a1a','#ffe066',{v:'fire',rad:260,s:3.4},'SET YOUR HEART ABLAZE!'],ZENITH:['storm','#ffe84a','#fff',{n:6},'THUNDERCLAP AND FLASH!'],GIYU:['vortex','#4aa8ff','#e0f4ff',{v:'water',s:1.6},'WATER BREATHING!'],AKAZA:['circle','#8ad8ff','#fff',{n:8},'COMPASS NEEDLE!'],MUZAN:['eye','#ff2a44','#fff',{v:'slit',sc:'#e8d0d0'},'TENDRIL ANNIHILATION!'],
 LEVI:['blade','#dfe6f0','#9aa',{n:6,sp:.4,ang:-.15},'THIS IS ACKERMAN!'],MIKASA:['blade','#d8d8e8','#9aa',{n:4,sp:.55,ang:.25},'ODM SLASH!'],TITAN:['crack','#a08060','#6a4a2a',{},'TATAKAE!'],GOLEM:['crack','#a89070','#fff',{},'WARHAMMER!'],
 /* ---- MHA / OPM / misc ---- */
 ATLAS:['fist','#7fe08a','#fff',{fc:'#f1c9a0'},'DETROIT SMASH!'],BAKUGO:['orb','#ffb02e','#fff',{big:80,star:1},'HOWITZER IMPACT!'],ALLMIGHT:['fist','#ffd23f','#fff',{fc:'#f6d2a8'},'UNITED STATES OF SMASH!'],SHOTO:['vortex','#ff8a5a','#9ad8ff',{v:'fire',s:3},'FLASHFREEZE HEATWAVE!'],MOB:['crack','#ff7ad0','#fff',{},'100%!!'],SAITAMA:['fist','#ff7a2a','#fff',{fc:'#f6d2a8'},'SERIOUS PUNCH!'],GENOS:['fist','#ffb02e','#fff',{fc:'#9aa0b0'},'MACHINE GUN BLOW!'],
 /* ---- others ---- */
 BLITZ:['storm','#ffe84a','#9ad8ff',{n:4},'GODSPEED!'],NYX:['claw','#ff3a2a','#fff',{},'BERSERKER ARMOR!'],AKUMA:['claw','#ff2a2a','#fff',{},'TEN!'],REAPER:['vortex','#6a2a8a','#ff2040',{v:'dark',s:2.4},'HELLBLAZE!'],TESLA:['storm','#ffee60','#fff',{n:7,sp:340},'RAIGO!'],COMET:['aura','#ff8a1e','#ffe0a0',{},'JAJANKEN: GUU!'],SPIRAL:['drill','#5af078','#fff',{},'WHO THE HELL DO YOU THINK I AM?!'],DUELIST:['stars','#6ac8ff','#fff',{},'STARBURST STREAM!'],SPIRIT:['orb','#7dffd0','#fff',{big:60},'SPIRIT SHOTGUN!'],COSMO:['stars','#ffe08a','#fff',{},'ATHENA EXCLAMATION!'],FANG:['claw','#c8c0b0','#fff',{},'GAROGA!'],RONIN:['blade','#e8f0ff','#aaa',{n:9,sp:.28,ang:-.5},'KUZURYUSEN!'],
 MEGUMIN:['circle','#ff5a2a','#ffd0a0',{n:5},'EXPLOSION!'],ESCANOR:['sun','#ffcf3a','#ff7a1a',{},'THE ONE!'],EDWARD:['circle','#c8b8a0','#ffd84a',{n:3},'ALCHEMY!'],JOTARO:['fist','#9a7aff','#fff',{fc:'#8a70e8'},'ORA ORA ORA!'],DIO:['clock','#e8d048','#ffe89a',{},'ZA WARUDO!'],KENSHIRO:['fist','#ff9a3a','#fff',{fc:'#f0c8a0'},'ATATATATATA!'],GILGAMESH:['portals','#ffd84a','#ff3a2a',{},'GATE OF BABYLON!'],SABER:['blade','#ffe48a','#fff',{n:1,ang:-.7},'EXCALIBUR!'],ASTA:['blade','#2a2a3a','#aaa',{n:2,sp:.8,ang:-.3},'DEMON DWELLER SWORD!'],LEE:['gate','#ff4a4a','#fff',{},'GATE OF DEATH!'],
 ALUCARD:['shadow','#3a0008','#ff2030',{},'RELEASE: CROMWELL!'],ANOS:['circle','#b080ff','#fff',{n:7},'DEMON KING’S ORIGIN!'],RIMURU:['circle','#fff0a0','#ffffff',{n:6},'RAPHAEL: MEGIDDO!'],ESDEATH:['vortex','#9ae8ff','#fff',{v:'ice',s:2.6,rad:300},'ABSOLUTE ZERO!'],YAMI:['circle','#b040ff','#ff40a0',{n:9},'DARK ZONE!'],CHRONOS:['clock','#ffd84a','#fff2b0',{},'TIME CAGE!'],ASTRAEA:['storm','#fff6c0','#ffd84a',{n:7,sp:200},'LIGHTNING PLASMA!'],ECLIPSE:['vortex','#ffb040','#ff4a1a',{v:'fire',rad:260},'PROMINENCE BURN!'],SPECTRA:['blade','#a0fff0','#fff',{n:4,sp:.5,ang:.2},'SHIROYASHA RUSH!'],YHWACH:['erase','#ffffff','#000',{dark:1},'THE ALMIGHTY.'],JINWOO:['shadow','#2a1060','#c0a0ff',{},'ARISE!'],AINZ:['circle','#ffd0ff','#7a30c0',{n:8},'FALLEN DOWN!'],GIORNO:['vortex','#ffd84a','#fff0a0',{v:'gold',s:2},'GOLD EXPERIENCE REQUIEM!'],ACCELERATOR:['aura','#ff6a8a','#201010',{},'PLASMA STORM!'],MERUEM:['circle','#e8c8ff','#a060ff',{n:6},'PERFECT BEING.'],MADOKA:['stars','#ffd0ea','#fff',{},'LAW OF CYCLES!']
};
delete CIN.GRAVI_;
let SX=VW/2,SY=VH/2,CUR=null,CUR_F=null;
const env=k=>Math.min(1,k*6)*Math.min(1,(1-k)*7);
const cfgOf=f=>{try{return CIN[A.RS[f.di].name]||null}catch(e){return null}};
window.BBCINE={CIN,T,
 bg(cx,f,k,sx,sy){const c=cfgOf(f);if(!c)return false;SX=sx;SY=sy;CUR=c;CUR_F=f;try{cx.save();gl(cx,sx,sy,320,c[1],.38*env(k));cx.restore()}catch(e){}return true},
 orb(cx,f,k){return !!cfgOf(f)},
 screen(cx,f,k,cine){const c=cfgOf(f);if(!c)return;try{cx.save();cx.globalAlpha=1;cx.globalCompositeOperation='source-over';cx.lineCap='round';const E=env(k),t=A.G?A.G.t:k*3,fn=T[c[0]];if(fn)fn(cx,k,t,Object.assign({c1:c[1],c2:c[2]},c[3]||{}),E,SX,SY,f);
  const sh=c[4];if(sh&&k>.12){const q=ez((k-.12)*5),sz=40*(.7+.3*q);cx.globalAlpha=Math.min(1,q)*Math.min(1,(1-k)*6);cx.translate(VW/2,VH*.27);cx.rotate(-.05);cx.font='900 italic '+sz+'px Impact,"Arial Black",sans-serif';cx.textAlign='center';cx.textBaseline='middle';while(sz>16&&cx.measureText(sh).width>VW-90){sz-=2;cx.font='900 italic '+sz+'px Impact,"Arial Black",sans-serif'}cx.lineJoin='round';cx.lineWidth=Math.max(6,sz*.2);cx.strokeStyle='#000';cx.strokeText(sh,0,0);cx.fillStyle=c[1];cx.fillText(sh,0,0);cx.lineWidth=2;cx.strokeStyle='#fff';cx.strokeText(sh,0,0)}
  cx.restore()}catch(e){try{cx.restore()}catch(x){}}}};
})();
