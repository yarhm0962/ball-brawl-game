/* v3.1.5 VEGETA - ULTRA EGO transformation cinematic.
   Drawn behind (BBAN.tcine) and in front of (BBAN.tfront) the body while he powers up.
   k = 0..1:  .00-.30 the ground cracks, rubble floats, blue-white ki sputters round him
              .30-.72 a violet pillar of flame climbs to the sky, a double helix of sparks winds up it, shock rings roll out
              .72-1.0 the pillar collapses into his body, a white-violet flash, hair flares, a final huge ring
   Nothing here touches gameplay.  Everything is wrapped in try/catch by the caller. */
(function(){
'use strict';
const TAU=Math.PI*2,isV=f=>f&&/VEGETA/.test((f.name||'')+(f.di!=null&&window.BBTEST&&BBTEST.RS&&BBTEST.RS[f.di]?BBTEST.RS[f.di].name:''));
const rn=(i,j)=>{const x=Math.sin(i*127.1+j*311.7)*43758.5453;return x-Math.floor(x)};
const sm=x=>x<0?0:x>1?1:x*x*(3-2*x);
const PUR='#b050ff',MAG='#ff5ad8',ICE='#bfe4ff',WHT='#fff4ff';
const blend=(cx,on)=>{cx.globalCompositeOperation=on?'lighter':'source-over'};
function pillar(cx,X,Y,k,t,r){const p=sm((k-.28)/.18)*(1-sm((k-.74)/.2));if(p<=0.01)return;
 const top=Y-r*9*p-320*p,w=r*(1.3+.5*Math.sin(t*14))*(.6+.4*p);cx.save();blend(cx,1);
 const g=cx.createLinearGradient(0,Y+r,0,top);g.addColorStop(0,'rgba(255,255,255,.95)');g.addColorStop(.25,'rgba(210,150,255,.75)');g.addColorStop(.7,'rgba(140,60,230,.4)');g.addColorStop(1,'rgba(120,40,200,0)');
 cx.globalAlpha=p;cx.fillStyle=g;cx.beginPath();cx.moveTo(X-w,Y+r);cx.lineTo(X-w*.55,top);cx.lineTo(X+w*.55,top);cx.lineTo(X+w,Y+r);cx.closePath();cx.fill();
 /* licking flames up the column */
 for(let i=0;i<16;i++){const sd=(i/15)*2-1,ph=(t*1.5+rn(i,1))%1,hh=(Y-top)*(.45+rn(i,2)*.55),bx=X+sd*w*.9,sw=Math.sin(t*10+i)*w*.25;
  const gg=cx.createLinearGradient(0,Y+r,0,Y+r-hh);gg.addColorStop(0,'rgba(255,255,255,.9)');gg.addColorStop(.5,'rgba(190,100,255,.6)');gg.addColorStop(1,'rgba(160,60,255,0)');cx.fillStyle=gg;cx.globalAlpha=p*(.55+.3*ph);
  cx.beginPath();cx.moveTo(bx-w*.18,Y+r);cx.quadraticCurveTo(bx-w*.1+sw,Y+r-hh*.55,bx+sw*1.6,Y+r-hh);cx.quadraticCurveTo(bx+w*.1+sw,Y+r-hh*.55,bx+w*.18,Y+r);cx.closePath();cx.fill()}
 /* double helix of sparks winding up the pillar */
 for(let h=0;h<2;h++){cx.strokeStyle=h?MAG:ICE;cx.lineWidth=3;cx.globalAlpha=p*.9;cx.beginPath();for(let j=0;j<=40;j++){const q=j/40,y=Y+r-(Y-top)*q,x=X+Math.sin(q*12-t*11+h*Math.PI)*w*(1.1+q*.4);j?cx.lineTo(x,y):cx.moveTo(x,y)}cx.stroke()}
 cx.restore()}
function ground(cx,X,GYv,k,t){const g=Math.min(1,k*3.4),a=1-sm((k-.86)/.14);if(g<=0)return;cx.save();
 for(let i=0;i<12;i++){const sd=i<6?-1:1,L=(70+rn(i,3)*190)*g;cx.globalAlpha=a;cx.strokeStyle='#100810';cx.lineWidth=4;cx.beginPath();cx.moveTo(X,GYv);cx.lineTo(X+sd*L*.35,GYv+3+rn(i,4)*4);cx.lineTo(X+sd*L*.7,GYv+1+rn(i,5)*5);cx.lineTo(X+sd*L,GYv+3+rn(i,6)*4);cx.stroke();blend(cx,1);cx.strokeStyle=k>.3?PUR:ICE;cx.lineWidth=1.6;cx.globalAlpha=a*(.6+.4*Math.sin(t*20+i));cx.stroke();blend(cx,0)}
 /* floating rubble, slowly lifting and spinning */
 for(let i=0;i<22;i++){const lift=sm(k*1.6)*(30+rn(i,7)*150),ph=(t*.35+rn(i,8))%1,rx=X+(rn(i,9)-.5)*360*(.5+k),ry=GYv-6-lift-Math.sin(ph*TAU)*5,sz=4+rn(i,10)*9,rot=t*(rn(i,11)-.5)*3+i;cx.save();cx.translate(rx,ry);cx.rotate(rot);cx.globalAlpha=a;cx.fillStyle=i%2?'#4e443e':'#7a7068';cx.strokeStyle='#1c1612';cx.lineWidth=1.6;cx.beginPath();cx.moveTo(-sz,0);cx.lineTo(-sz*.2,-sz);cx.lineTo(sz,-sz*.3);cx.lineTo(sz*.5,sz*.8);cx.closePath();cx.fill();cx.stroke();cx.restore()}
 cx.restore()}
function rings(cx,X,Y,GYv,k,t){cx.save();blend(cx,1);
 for(let i=0;i<4;i++){const kk=k*1.25-.3-i*.1;if(kk<=0||kk>=1)continue;const R_=40+kk*420,a=(1-kk)*(.35+.4*(k>.7));cx.globalAlpha=a;cx.strokeStyle=i%2?MAG:PUR;cx.lineWidth=9*(1-kk)+1.5;cx.beginPath();cx.ellipse(X,GYv-2,R_,R_*.17,0,0,TAU);cx.stroke();cx.strokeStyle=WHT;cx.lineWidth=2.4*(1-kk)+.6;cx.stroke()}
 /* the last, huge ring at the flash */
 const fk=(k-.8)/.2;if(fk>0){cx.globalAlpha=(1-fk)*.9;cx.strokeStyle=WHT;cx.lineWidth=14*(1-fk)+1;cx.beginPath();cx.arc(X,Y,30+fk*520,0,TAU);cx.stroke();cx.strokeStyle=PUR;cx.lineWidth=6*(1-fk)+1;cx.beginPath();cx.arc(X,Y,20+fk*400,0,TAU);cx.stroke()}
 cx.restore()}
function bolts(cx,X,Y,k,t,r){cx.save();blend(cx,1);const n=3+Math.floor(k*9);cx.lineCap='round';
 for(let i=0;i<n;i++){const an=rn(i,Math.floor(t*12))*TAU,L=r*(1.4+rn(i,2)*2.6)*(.5+k),x0=X+Math.cos(an)*r*.9,y0=Y+Math.sin(an)*r*.9;let x=x0,y=y0;cx.beginPath();cx.moveTo(x,y);for(let j=1;j<=6;j++){x=x0+Math.cos(an)*L*j/6+(rn(i+j,Math.floor(t*30))-.5)*r*.6;y=y0+Math.sin(an)*L*j/6+(rn(i,j+Math.floor(t*30))-.5)*r*.6;cx.lineTo(x,y)}
  cx.globalAlpha=.9;cx.strokeStyle=k<.3?ICE:(i%2?MAG:PUR);cx.lineWidth=3.2;cx.stroke();cx.strokeStyle='#fff';cx.lineWidth=1.2;cx.stroke()}
 cx.restore()}
function back(cx,f,k){const t=performance.now()/1000,X=f.x,Y=f.y-f.r,r=f.r,GYv=f.y;
 ground(cx,X,GYv,k,t);
 /* ki sputtering round him: blue-white at first, then violet */
 cx.save();blend(cx,1);const gl=cx.createRadialGradient(X,Y,r*.4,X,Y,r*(2.6+k*3));gl.addColorStop(0,k<.3?'rgba(190,225,255,.6)':'rgba(190,110,255,.65)');gl.addColorStop(1,'rgba(160,60,255,0)');cx.fillStyle=gl;cx.globalAlpha=.35+.5*Math.min(1,k*2);cx.beginPath();cx.arc(X,Y,r*(2.6+k*3),0,TAU);cx.fill();cx.restore();
 pillar(cx,X,Y,k,t,r);rings(cx,X,Y,GYv,k,t);bolts(cx,X,Y,k,t,r);
 /* speed lines streaming upward */
 cx.save();blend(cx,1);cx.strokeStyle=WHT;cx.lineWidth=2;for(let i=0;i<18;i++){const ph=(t*1.9+rn(i,5))%1,x=X+(rn(i,6)-.5)*r*4.4,y=GYv-ph*420;cx.globalAlpha=(1-ph)*.6*Math.min(1,k*3);cx.beginPath();cx.moveTo(x,y);cx.lineTo(x,y-26-rn(i,7)*50);cx.stroke()}cx.restore()}
function front(cx,f,k){const t=performance.now()/1000,X=f.x,Y=f.y-f.r,r=f.r;
 /* flickering violet flame licking up in front of the body, then the final white-violet flash */
 cx.save();blend(cx,1);const p=Math.min(1,k*2)*(1-sm((k-.9)/.1));
 for(let i=0;i<9;i++){const sd=(i/8)*2-1,bx=X+sd*r*.95,hh=r*(1.2+rn(i,1)*1.3)*p,sw=Math.sin(t*12+i*1.7)*r*.14,g=cx.createLinearGradient(0,Y+r,0,Y+r-hh);g.addColorStop(0,'rgba(255,255,255,.5)');g.addColorStop(.5,'rgba(190,100,255,.45)');g.addColorStop(1,'rgba(160,60,255,0)');cx.fillStyle=g;cx.beginPath();cx.moveTo(bx-r*.16,Y+r);cx.quadraticCurveTo(bx+sw,Y+r-hh*.5,bx+sw*1.5,Y+r-hh);cx.quadraticCurveTo(bx+sw+r*.1,Y+r-hh*.5,bx+r*.16,Y+r);cx.closePath();cx.fill()}
 const fl=k>.74?Math.max(0,1-Math.abs(k-.8)/.07):0;if(fl>0){cx.globalAlpha=fl*.9;const g=cx.createRadialGradient(X,Y,0,X,Y,r*5);g.addColorStop(0,'#fff');g.addColorStop(.35,'rgba(230,200,255,.85)');g.addColorStop(1,'rgba(170,80,255,0)');cx.fillStyle=g;cx.beginPath();cx.arc(X,Y,r*5,0,TAU);cx.fill();for(let i=0;i<12;i++){const an=i*TAU/12+t;cx.strokeStyle='#fff';cx.lineWidth=3;cx.globalAlpha=fl*.8;cx.beginPath();cx.moveTo(X+Math.cos(an)*r,Y+Math.sin(an)*r);cx.lineTo(X+Math.cos(an)*r*(4+rn(i,3)*4),Y+Math.sin(an)*r*(4+rn(i,3)*4));cx.stroke()}}
 cx.restore()}
const N_=window.BBAN;
if(N_&&N_.tcine){const o1=N_.tcine;N_.tcine=function(cx,f,k){if(isV(f)){try{back(cx,f,k)}catch(e){}return}return o1.apply(this,arguments)};
 const o2=N_.tfront;N_.tfront=function(cx,f,k){if(isV(f)){try{front(cx,f,k)}catch(e){}return}return o2&&o2.apply(this,arguments)}}
window.BBVEG={back,front};
})();
