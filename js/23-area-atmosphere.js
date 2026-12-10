/* ===== BALL BRAWL: AREA ATMOSPHERE (v2.11.0) =====
   Anime-style living scenery for all 28 areas, layered on top of the painted backgrounds from js/12 (those are left untouched):
   - glowing suns / moons with halos, cel-shaded drifting clouds, god rays, twinkling stars, shooting stars, aurora ribbons
   - lightning + rain, lighthouse beam, fireworks, hover-car light trails, code rain, black-hole vortex, spinning cogs and dials
   - drifting petals / leaves / snow / embers / ash / fireflies / bubbles / lanterns / runes / sparkles
   - automatic BLOOM: bright parts of every painted layer (windows, lava, neon, crystals, lanterns...) get a soft glow
   - glowing ground edge with a travelling highlight, foreground bokeh and big blurred particles for depth, lens flare, colour grade, vignette
   Hooks live in js/12 (drawBG + front overlay). If anything here throws, BBAV.on is switched off and the original look returns.
   Quality: QL 2 = everything, QL 1 = half the particles, QL 0 = original look. Edit RC (recipes) at the bottom to retune an area. */
(()=>{
const VW=800,VH=400,GY=335,TAU=Math.PI*2,cl=(v,a,b)=>v<a?a:v>b?b:v;
const mr=s=>()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const cv=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};
const rgb=h=>{h=h.replace('#','');if(h.length===3)h=h.replace(/./g,'$&$&');const n=parseInt(h,16);return[n>>16&255,n>>8&255,n&255]};
const rgba=(h,a)=>{const[r,g,b]=rgb(h);return`rgba(${r},${g},${b},${a})`};
let Q=1;
/* ---------- sprite caches ---------- */
const SP={},BK={},VG={};
const spr=col=>SP[col]||(SP[col]=(()=>{const c=cv(64,64),x=c.getContext('2d'),g=x.createRadialGradient(32,32,0,32,32,32);g.addColorStop(0,rgba(col,1));g.addColorStop(.22,rgba(col,.55));g.addColorStop(.55,rgba(col,.16));g.addColorStop(1,rgba(col,0));x.fillStyle=g;x.fillRect(0,0,64,64);return c})());
const bokSpr=col=>BK[col]||(BK[col]=(()=>{const c=cv(64,64),x=c.getContext('2d');x.fillStyle=rgba(col,.35);x.beginPath();x.arc(32,32,30,0,TAU);x.fill();x.strokeStyle=rgba(col,.9);x.lineWidth=3;x.beginPath();x.arc(32,32,29,0,TAU);x.stroke();return c})());
const glow=(c,x,y,r,col,a)=>{c.globalAlpha=a;c.drawImage(spr(col),x-r,y-r,r*2,r*2)};
const vigSpr=(col,r)=>{const k=col+r;return VG[k]||(VG[k]=(()=>{const c=cv(VW,VH),x=c.getContext('2d'),g=x.createRadialGradient(VW/2,VH/2,VH*r,VW/2,VH/2,VW*.62);g.addColorStop(0,rgba(col,0));g.addColorStop(1,rgba(col,1));x.fillStyle=g;x.fillRect(0,0,VW,VH);return c})())};
/* cel-shaded cloud: flat bottom, hard-edged shadow band, bright top */
function cloudSpr(seed,tint){const w=260,h=110,r=mr(seed),c=cv(w,h),x=c.getContext('2d'),n=5+(r()*3|0),P=[];
 for(let i=0;i<n;i++){const pr=h*(.2+.2*Math.sin(Math.PI*(i+.5)/n))*(.85+r()*.4);P.push([w*(.14+.72*i/(n-1)),h*.66-pr*.5+(r()-.5)*h*.07,pr])}
 const shape=(ox,oy,col)=>{x.fillStyle=col;x.beginPath();for(const[p,q,rr]of P){x.moveTo(p+ox+rr,q+oy);x.arc(p+ox,q+oy,rr,0,TAU)}x.rect(w*.12+ox,h*.58+oy,w*.76,h*.2);x.fill()};
 shape(0,0,tint.shade);x.globalCompositeOperation='source-atop';shape(0,-h*.07,tint.mid);shape(-w*.012,-h*.14,tint.lit);
 x.globalCompositeOperation='destination-out';x.fillRect(0,h*.79,w,h);return c}
const CS={};const cloudSet=t=>{const k=t.lit+t.mid+t.shade;return CS[k]||(CS[k]=[1,2,3,4].map(i=>cloudSpr(i*97+13,t)))};
/* god rays */
function raySpr(p){const c=cv(VW,VH),x=c.getContext('2d'),r=mr((p.x*7+p.y*3+p.n)|0);x.globalCompositeOperation='lighter';
 for(let i=0;i<p.n;i++){const a=p.ang+(r()-.5)*p.spread,w=.025+r()*.06,ex=Math.cos(a)*p.len,ey=Math.sin(a)*p.len,g=x.createLinearGradient(p.x,p.y,p.x+ex,p.y+ey);g.addColorStop(0,rgba(p.c,.6));g.addColorStop(1,rgba(p.c,0));x.fillStyle=g;x.beginPath();x.moveTo(p.x,p.y);x.lineTo(p.x+Math.cos(a-w)*p.len,p.y+Math.sin(a-w)*p.len);x.lineTo(p.x+Math.cos(a+w)*p.len,p.y+Math.sin(a+w)*p.len);x.fill()}return c}
/* soft mist band that tiles horizontally */
function mistSpr(col,h){const c=cv(VW,h),x=c.getContext('2d'),r=mr(h*31+col.length);
 for(let i=0;i<14;i++){const px=r()*VW,py=h*(.3+r()*.4),rx=70+r()*110,ry=h*(.22+r()*.2);for(const o of[-VW,0,VW]){x.save();x.translate(px+o,py);x.scale(rx/ry,1);const g=x.createRadialGradient(0,0,0,0,0,ry);g.addColorStop(0,rgba(col,.6));g.addColorStop(1,rgba(col,0));x.fillStyle=g;x.beginPath();x.arc(0,0,ry,0,TAU);x.fill();x.restore()}}return c}
const MS={};const mistOf=(c,h)=>MS[c+h]||(MS[c+h]=mistSpr(c,h));
/* bloom: bright-pass of a painted layer, blurred by repeated down/up-scaling */
function bloomOf(src,thr,gain){try{const w=src.width>>2,h=src.height>>2,a=cv(w,h),x=a.getContext('2d');x.imageSmoothingEnabled=true;x.drawImage(src,0,0,w,h);
 const d=x.getImageData(0,0,w,h),p=d.data;
 for(let i=0;i<p.length;i+=4){const al=p[i+3]/255;if(al<.05){p[i]=p[i+1]=p[i+2]=0;p[i+3]=255;continue}
  const r=p[i],g=p[i+1],b=p[i+2],mx=Math.max(r,g,b)/255,mn=Math.min(r,g,b)/255,sat=mx>0?(mx-mn)/mx:0,lum=(.3*r+.59*g+.11*b)/255,e=Math.max(0,Math.max(lum-thr,(mx-thr)*sat*1.25))*gain*al*2.4;
  p[i]=Math.min(255,r*e);p[i+1]=Math.min(255,g*e);p[i+2]=Math.min(255,b*e);p[i+3]=255}
 x.putImageData(d,0,0);const w2=Math.max(2,w>>2),h2=Math.max(2,h>>2),b2=cv(w2,h2),y=b2.getContext('2d');y.imageSmoothingEnabled=true;y.drawImage(a,0,0,w2,h2);
 const wide=cv(w,h),z=wide.getContext('2d');z.imageSmoothingEnabled=true;z.drawImage(b2,0,0,w,h);return{t:a,w:wide}}catch(e){return null}}
const w2s=(G,px,x,y)=>{const z=G.cz||1,py=cl(G.cyp==null?VH/2:G.cyp,VH/2/z,VH-VH/2/z);return[(x-px)*z+VW/2,(y-py)*z+VH/2]};
const rr=(r,a,b)=>a+r()*(b-a);
const ST=c=>{c.globalCompositeOperation='source-over';c.globalAlpha=1};
const LT=c=>{c.globalCompositeOperation='lighter'};

/* ---------- ops: (ctx, time, params, shared state S, parallax offset o) ---------- */
const GLOWT={dot:1,ember:1,spark:1,fly:1,rune:1,shard:1,lantern:1,orb:1};
const OPS={
sun(c,t,p){LT(c);const pu=1+.05*Math.sin(t*1.3),A=p.a==null?1:p.a;glow(c,p.x,p.y,p.r*7*pu,p.h,.42*A);glow(c,p.x,p.y,p.r*3,p.h,.55*A);
 if(p.rays){c.globalAlpha=.06*A;c.fillStyle=p.h;c.save();c.translate(p.x,p.y);c.rotate(t*.035);for(let i=0;i<p.rays;i++){c.rotate(TAU/p.rays);c.beginPath();c.moveTo(0,0);c.lineTo(p.r*16,-p.r*.4);c.lineTo(p.r*16,p.r*.4);c.fill()}c.restore()}
 ST(c);if(p.d){c.fillStyle=p.c;c.beginPath();c.arc(p.x,p.y,p.r*p.d,0,TAU);c.fill()}
 c.globalAlpha=.45*A;c.strokeStyle=p.c;c.lineWidth=1.6;c.beginPath();c.arc(p.x,p.y,p.r*1.3+Math.sin(t*1.1)*1.5,0,TAU);c.stroke();ST(c)},
rays(c,t,p){const s=p.s||(p.s=raySpr(p));LT(c);c.globalAlpha=p.a*(.72+.28*Math.sin(t*.55+p.x*.01));c.save();c.translate(p.x,p.y);c.rotate(Math.sin(t*.17+p.y)*.035);c.drawImage(s,-p.x,-p.y);c.restore();ST(c)},
stars(c,t,p){const s=p.s||(p.s=(()=>{const r=mr(p.n*7+3);return Array.from({length:p.n},()=>({x:r()*VW,y:rr(r,p.y[0],p.y[1]),z:r()<.1?2:r()<.4?1.4:1,f:1+r()*3,ph:r()*9,c:p.c[r()*p.c.length|0]}))})()),n=Math.ceil(s.length*Q);
 for(let i=0;i<n;i++){const m=s[i],tw=.3+.7*Math.abs(Math.sin(t*m.f*.6+m.ph));c.globalAlpha=tw*(p.a||1);c.fillStyle=m.c;c.fillRect(m.x,m.y,m.z,m.z);if(m.z>1.9){c.globalAlpha=tw*.5;c.fillRect(m.x-3,m.y+.4,8,1);c.fillRect(m.x+.4,m.y-3,1,8)}}ST(c)},
shoot(c,t,p){const s=p.s||(p.s={n:0,l:[]});if(t>s.n){const r=Math.random;s.l.push({x:rr(r,60,VW),y:rr(r,0,120),t:t,a:p.ang+(r()-.5)*.2,v:rr(r,420,620)});s.n=t+rr(r,p.every[0],p.every[1])}
 LT(c);c.lineCap='round';for(let i=s.l.length-1;i>=0;i--){const m=s.l[i],age=t-m.t;if(age>.8){s.l.splice(i,1);continue}const d=age*m.v,hx=m.x+Math.cos(m.a)*d,hy=m.y+Math.sin(m.a)*d,L=90,tx=hx-Math.cos(m.a)*L,ty=hy-Math.sin(m.a)*L,g=c.createLinearGradient(hx,hy,tx,ty);const f=1-age/.8;g.addColorStop(0,rgba(p.c,f));g.addColorStop(1,rgba(p.c,0));c.strokeStyle=g;c.lineWidth=2.2;c.globalAlpha=1;c.beginPath();c.moveTo(hx,hy);c.lineTo(tx,ty);c.stroke();glow(c,hx,hy,9,p.c,f)}ST(c)},
aurora(c,t,p){LT(c);p.cols.forEach((col,i)=>{const ph=i*2.1,y0=p.y+i*(p.dy||18),g=c.createLinearGradient(0,y0-30,0,y0+p.h);g.addColorStop(0,rgba(col,0));g.addColorStop(.3,rgba(col,.55));g.addColorStop(1,rgba(col,0));c.fillStyle=g;c.globalAlpha=p.a*(.8+.2*Math.sin(t*.7+ph));c.beginPath();const N=26;
 for(let j=0;j<=N;j++){const x=j/N*VW,y=y0+Math.sin(x*.012+t*.5+ph)*p.amp+Math.sin(x*.027-t*.8+ph*2)*p.amp*.4;j?c.lineTo(x,y):c.moveTo(x,y)}
 for(let j=N;j>=0;j--){const x=j/N*VW;c.lineTo(x,y0+p.h*(.7+.3*Math.sin(x*.01+t*.3+ph))+Math.sin(x*.012+t*.5+ph)*p.amp)}c.fill()});ST(c)},
clouds(c,t,p,S,o){const set=cloudSet(p.tint),s=p.s||(p.s=(()=>{const r=mr(p.n*13+(p.y[0]|0));return Array.from({length:p.n},(_,i)=>({x:r()*(VW+300),y:rr(r,p.y[0],p.y[1]),sc:rr(r,p.sc[0],p.sc[1]),sp:rr(r,p.sp[0],p.sp[1]),k:i%4,a:rr(r,.8,1)}))})());
 for(const m of s){const w=260*m.sc,h=110*m.sc,x=(((m.x+m.sp*t)%(VW+w*1.4))+VW+w*1.4)%(VW+w*1.4)-w-o*(p.par||0);c.globalAlpha=m.a*(p.a==null?1:p.a);c.drawImage(set[m.k],x,m.y,w,h)}ST(c)},
mist(c,t,p,S,o){const m=mistOf(p.c,p.h),x=-(((t*p.sp)%VW)+VW)%VW-(o*(p.par||0))%VW;c.globalAlpha=p.a*(.85+.15*Math.sin(t*.4));c.drawImage(m,x,p.y);c.drawImage(m,x+VW,p.y);c.drawImage(m,x-VW,p.y);ST(c)},
motes(c,t,p,S,o,fg){const s=p.s||(p.s=(()=>{const r=mr(p.n*11+(p.t.charCodeAt(0)|0));return Array.from({length:p.n},()=>({x:r()*VW,y:r()*VH,vx:rr(r,p.vx?p.vx[0]:0,p.vx?p.vx[1]:0),vy:rr(r,p.vy?p.vy[0]:0,p.vy?p.vy[1]:0),sz:rr(r,p.sz[0],p.sz[1]),ph:r()*TAU,f:rr(r,.6,2.2),c:p.c[r()*p.c.length|0],o:r()*50}))})()),n=Math.ceil(s.length*Q),ty=p.t,gl=GLOWT[ty];
 c.globalCompositeOperation=gl?'lighter':'source-over';const A=p.a==null?1:p.a,sw=p.sw||0,par=p.par||0,ox=fg?-o*par:0;
 for(let i=0;i<n;i++){const m=s[i];let x,y,env=1;
  if(p.rise){const hg=p.rise[1],life=hg/Math.max(8,Math.abs(m.vy)),age=(t+m.o)%life;y=p.rise[0]+(m.vy<0?-1:1)*Math.abs(m.vy)*age*(p.dir||1);x=m.x+m.vx*age+Math.sin(t*m.f+m.ph)*sw;env=Math.min(1,age*2.5,(life-age)*2.5)}
  else{const y0=p.y?p.y[0]:0,hh=(p.y?p.y[1]-p.y[0]:VH)+60;x=((m.x+m.vx*t+Math.sin(t*m.f+m.ph)*sw)%(VW+80)+VW+80)%(VW+80)-40;y=y0+(((m.y+m.vy*t)%hh)+hh)%hh-30}
  x+=ox;if(x<-30||x>VW+30)continue;const tw=p.tw?.45+.55*Math.abs(Math.sin(t*m.f*2+m.ph)):1,a=A*env*tw,z=m.sz;if(a<.02)continue;
  switch(ty){
   case'dot':case'fly':case'orb':glow(c,x,y,z*3.2,m.c,a);break;
   case'ember':glow(c,x,y,z*3,m.c,a*(.6+.4*Math.sin(t*14+m.ph)));break;
   case'spark':c.globalAlpha=a;c.strokeStyle=m.c;c.lineWidth=1.4;c.beginPath();c.moveTo(x,y);c.lineTo(x-m.vx*.05,y-(m.vy<0?-1:1)*-4*z*.5-(m.vy||0)*.02);c.stroke();glow(c,x,y,z*2.4,m.c,a*.7);break;
   case'shard':{const k=Math.abs(Math.sin(t*m.f*1.5+m.ph));glow(c,x,y,z*3*k+2,m.c,a*.8);c.globalAlpha=a*k;c.fillStyle=m.c;c.fillRect(x-z*2.2,y-.5,z*4.4,1);c.fillRect(x-.5,y-z*2.2,1,z*4.4);break}
   case'rune':{c.globalAlpha=a;c.strokeStyle=m.c;c.lineWidth=1.3;c.save();c.translate(x,y);c.rotate(t*.8+m.ph);c.beginPath();c.moveTo(0,-z);c.lineTo(z*.7,0);c.lineTo(0,z);c.lineTo(-z*.7,0);c.closePath();c.stroke();c.restore();glow(c,x,y,z*2.6,m.c,a*.55);break}
   case'lantern':{const b=.75+.25*Math.sin(t*3+m.ph);glow(c,x,y,z*4.2,m.c,a*.5*b);c.globalAlpha=a*.95;c.fillStyle=m.c;c.fillRect(x-z*.55,y-z*.7,z*1.1,z*1.4);break}
   case'petal':case'leaf':case'feather':c.globalCompositeOperation='source-over';c.save();c.globalAlpha=a;c.translate(x,y);c.rotate(t*(p.rot||2)*.5+m.ph);c.scale(1,.3+.7*Math.abs(Math.sin(t*2.2+m.ph)));c.fillStyle=m.c;c.beginPath();
    if(ty==='leaf'){c.moveTo(-z*1.4,0);c.quadraticCurveTo(0,-z*.9,z*1.4,0);c.quadraticCurveTo(0,z*.9,-z*1.4,0)}else if(ty==='feather'){c.ellipse(0,0,z*1.6,z*.4,0,0,TAU)}else c.ellipse(0,0,z,z*.58,0,0,TAU);c.fill();c.restore();break;
   case'snow':c.globalAlpha=a;c.fillStyle=m.c;c.beginPath();c.arc(x,y,z,0,TAU);c.fill();break;
   case'ash':c.globalAlpha=a;c.fillStyle=m.c;c.save();c.translate(x,y);c.rotate(t+m.ph);c.fillRect(-z,-z*.4,z*2,z*.8);c.restore();break;
   case'rain':c.globalAlpha=a;c.strokeStyle=m.c;c.lineWidth=fg?1.6:1;c.beginPath();c.moveTo(x,y);c.lineTo(x-m.vx*.028,y-m.vy*.028);c.stroke();break;
   case'sand':c.globalAlpha=a;c.fillStyle=m.c;c.fillRect(x,y,z*9,1.2);break;
   case'bubble':c.globalAlpha=a;c.strokeStyle=m.c;c.lineWidth=1.2;c.beginPath();c.arc(x,y,z,0,TAU);c.stroke();c.globalAlpha=a*.7;c.fillStyle='#fff';c.fillRect(x-z*.4,y-z*.5,1.5,1.5);break;
   case'bokeh':c.globalAlpha=a;c.drawImage(bokSpr(m.c),x-z,y-z,z*2,z*2);break;
  }}ST(c)},
bokeh(c,t,p,S,o){const s=p.s||(p.s=(()=>{const r=mr(p.n*5+1);return Array.from({length:p.n},()=>({x:r()*VW,y:r()*VH,sz:rr(r,p.sz[0],p.sz[1]),vx:rr(r,-6,6),vy:rr(r,-5,5),ph:r()*9,c:p.c[r()*p.c.length|0]}))})()),n=Math.ceil(s.length*Q);LT(c);
 for(let i=0;i<n;i++){const m=s[i],x=((m.x+m.vx*t-o*(p.par||.3))%(VW+120)+VW+120)%(VW+120)-60,y=((m.y+m.vy*t)%(VH+120)+VH+120)%(VH+120)-60;c.globalAlpha=p.a*(.55+.45*Math.sin(t*.6+m.ph));c.drawImage(bokSpr(m.c),x-m.sz,y-m.sz,m.sz*2,m.sz*2)}ST(c)},
birds(c,t,p){const s=p.s||(p.s=(()=>{const r=mr(p.n*3+9);return Array.from({length:p.n},()=>({x:r()*VW,y:rr(r,p.y[0],p.y[1]),sp:rr(r,p.sp[0],p.sp[1]),ph:r()*9,sc:rr(r,.7,1.3)}))})());c.strokeStyle=p.c;c.lineWidth=1.5;c.lineCap='round';c.globalAlpha=p.a||.8;
 for(const m of s){const x=((m.x+m.sp*t)%(VW+80)+VW+80)%(VW+80)-40,y=m.y+Math.sin(t*.7+m.ph)*8,w=Math.sin(t*9+m.ph)*4.5*m.sc,k=m.sc;c.beginPath();c.moveTo(x-8*k,y-w);c.quadraticCurveTo(x-3.5*k,y-3.4*k,x,y);c.quadraticCurveTo(x+3.5*k,y-3.4*k,x+8*k,y-w);c.stroke()}ST(c)},
fish(c,t,p){const s=p.s||(p.s=(()=>{const r=mr(p.n+5);return Array.from({length:p.n},()=>({x:r()*VW,y:rr(r,p.y[0],p.y[1]),sp:rr(r,p.sp[0],p.sp[1]),ph:r()*9}))})());c.fillStyle=p.c;c.globalAlpha=p.a||.5;
 for(const m of s){const d=m.sp>0?1:-1,x=((m.x+m.sp*t)%(VW+100)+VW+100)%(VW+100)-50,y=m.y+Math.sin(t*1.2+m.ph)*6;c.beginPath();c.ellipse(x,y,7,2.8,0,0,TAU);c.fill();c.beginPath();c.moveTo(x-d*6,y);c.lineTo(x-d*12,y-3.5+Math.sin(t*10+m.ph)*1.2);c.lineTo(x-d*12,y+3.5+Math.sin(t*10+m.ph)*1.2);c.fill()}ST(c)},
cars(c,t,p){const s=p.s||(p.s=(()=>{const r=mr(p.n*17);return Array.from({length:p.n},()=>({x:r()*VW,y:rr(r,p.y[0],p.y[1]),sp:rr(r,p.sp[0],p.sp[1])*(r()<.5?1:-1),c:p.c[r()*p.c.length|0]}))})());LT(c);c.lineCap='round';
 for(const m of s){const x=((m.x+m.sp*t)%(VW+260)+VW+260)%(VW+260)-130,d=m.sp>0?1:-1,g=c.createLinearGradient(x,0,x-d*p.len,0);g.addColorStop(0,rgba(m.c,.95));g.addColorStop(1,rgba(m.c,0));c.strokeStyle=g;c.lineWidth=2.2;c.globalAlpha=1;c.beginPath();c.moveTo(x,m.y);c.lineTo(x-d*p.len,m.y);c.stroke();glow(c,x,m.y,7,m.c,.9)}ST(c)},
code(c,t,p){const s=p.s||(p.s=(()=>{const r=mr(77);return Array.from({length:p.n},()=>({x:Math.floor(r()*VW/6)*6,ph:r()*500,sp:rr(r,p.sp[0],p.sp[1]),l:6+(r()*9|0)}))})()),n=Math.ceil(s.length*Q);
 for(let i=0;i<n;i++){const m=s[i],tot=VH+m.l*9,head=((t*m.sp+m.ph)%tot);for(let k=0;k<m.l;k++){const y=head-k*9;if(y<0||y>GY)continue;c.globalAlpha=(1-k/m.l)*p.a*(k?1:1.6);c.fillStyle=k?p.c:'#d8ffe4';c.fillRect(m.x,y,3,6)}}ST(c)},
beam(c,t,p){const ph=t*p.sp,cx=Math.cos(ph),L=p.len*Math.abs(cx);if(L<24)return;const d=cx>0?1:-1,y1=p.y+Math.sin(ph)*10,g=c.createLinearGradient(p.x,p.y,p.x+d*L,y1);g.addColorStop(0,rgba(p.c,.85));g.addColorStop(1,rgba(p.c,0));LT(c);c.fillStyle=g;c.globalAlpha=p.a;c.beginPath();c.moveTo(p.x,p.y-2);c.lineTo(p.x+d*L,y1-p.w*Math.abs(cx));c.lineTo(p.x+d*L,y1+p.w*Math.abs(cx));c.lineTo(p.x,p.y+2);c.fill();glow(c,p.x,p.y,26,p.c,.7);ST(c)},
smoke(c,t,p){const A=p.a;c.globalCompositeOperation=p.add?'lighter':'source-over';p.pts.forEach((pt,pi)=>{for(let i=0,n=Math.ceil(p.n*Q);i<n;i++){const age=((t*p.rate+i/p.n+pi*.37)%1),x=pt[0]+Math.sin(age*5+i+pi)*8+(p.drift||0)*age,y=pt[1]-age*p.h,r=p.r*(.4+age*1.6);glow(c,x,y,r,p.c,A*Math.sin(Math.PI*Math.min(1,age*1.05)))}});ST(c)},
fireworks(c,t,p){const s=p.s||(p.s={n:t+1,l:[]});if(t>s.n){const r=Math.random;s.l.push({x:rr(r,120,680),y:rr(r,40,150),t:t,c:p.c[r()*p.c.length|0],c2:p.c[r()*p.c.length|0]});s.n=t+rr(r,p.every[0],p.every[1])}
 LT(c);for(let i=s.l.length-1;i>=0;i--){const b=s.l[i],age=t-b.t;if(age>2){s.l.splice(i,1);continue}if(age<.25)glow(c,b.x,b.y,70*(1-age*3),b.c,.5*(1-age*4));
  const N=Math.ceil(26*Q);for(let j=0;j<N;j++){const a=j/N*TAU+(j%2)*.1,v=(j%3?110:70),x=b.x+Math.cos(a)*v*age*(1-age*.2),y=b.y+Math.sin(a)*v*age*(1-age*.2)+38*age*age,f=Math.max(0,1-age/2)*(.6+.4*Math.sin(t*30+j));glow(c,x,y,3+f*2,j%2?b.c:b.c2,f)}}ST(c)},
ripple(c,t,p){const s=p.s||(p.s={n:0,l:[]});if(t>s.n){const r=Math.random;s.l.push({x:rr(r,40,VW-40),y:GY+rr(r,12,44),t:t});s.n=t+rr(r,.25,.7)}c.lineWidth=1.3;c.strokeStyle=p.c;
 for(let i=s.l.length-1;i>=0;i--){const m=s.l[i],age=t-m.t;if(age>1.6){s.l.splice(i,1);continue}c.globalAlpha=p.a*(1-age/1.6);c.beginPath();c.ellipse(m.x,m.y,6+age*34,1.5+age*7,0,0,TAU);c.stroke()}ST(c)},
gline(c,t,p){const A=p.a==null?1:p.a;LT(c);let g=c.createLinearGradient(0,GY-24,0,GY);g.addColorStop(0,rgba(p.c,0));g.addColorStop(1,rgba(p.c,.45));c.fillStyle=g;c.globalAlpha=A;c.fillRect(0,GY-24,VW,24);
 g=c.createLinearGradient(0,GY,0,GY+56);g.addColorStop(0,rgba(p.c,.4));g.addColorStop(1,rgba(p.c,0));c.fillStyle=g;c.fillRect(0,GY,VW,56);c.globalAlpha=.85*A;c.fillStyle=p.c;c.fillRect(0,GY-1,VW,2);
 const x=((t*(p.sp||90))%(VW+300))-150;glow(c,x,GY,60,p.c,.65*A);glow(c,(x+400)%(VW+300)-150,GY,40,p.c,.4*A);ST(c)},
pulse(c,t,p){LT(c);glow(c,p.x,p.y,p.r*(1+.08*Math.sin(t*p.sp)),p.c,p.a*(.72+.28*Math.sin(t*p.sp*1.31+p.x)));ST(c)},
halo(c,t,p){const rg=p.rings||[1];c.strokeStyle=p.c;c.lineWidth=p.w||1.4;LT(c);rg.forEach((k,i)=>{c.globalAlpha=p.a;c.setLineDash([6+i*3,10+i*4]);c.lineDashOffset=-t*(p.sp||14)*(i%2?-1:1);c.beginPath();c.ellipse(p.x,p.y,p.r*k,(p.ry||p.r)*k,p.rot||0,0,TAU);c.stroke()});c.setLineDash([]);ST(c)},
lightning(c,t,p,S){const s=p.s||(p.s={n:t+1.5,b:null});if(t>s.n){const r=Math.random,x0=rr(r,p.x[0],p.x[1]);const pts=[[x0,-10]];let x=x0,y=-10;while(y<p.yEnd){y+=rr(r,16,34);x+=rr(r,-26,26);pts.push([x,y])}s.b={pts,t:t,br:[]};for(let i=3;i<pts.length-1;i+=2)if(r()<.6){const q=pts[i],e=[[q[0],q[1]]];let bx=q[0],by=q[1];for(let k=0;k<3;k++){bx+=rr(r,6,34)*(r()<.5?-1:1);by+=rr(r,12,24);e.push([bx,by])}s.b.br.push(e)}
  S.fv=p.flash||.55;S.ft=t;s.n=t+rr(r,p.every[0],p.every[1]);if(r()<.45)s.d=t+.13}
 if(s.d&&t>s.d){S.fv=(p.flash||.55)*.8;S.ft=t;s.d=0}
 if(s.b&&t-s.b.t<.28){const k=1-(t-s.b.t)/.28;LT(c);c.lineJoin='round';const dr=(pts,w)=>{c.beginPath();pts.forEach((q,i)=>i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]));c.stroke()};
  c.globalAlpha=k*.55;c.strokeStyle=p.c;c.lineWidth=9;dr(s.b.pts);for(const b of s.b.br){c.lineWidth=5;dr(b)}c.globalAlpha=k;c.strokeStyle='#fff';c.lineWidth=2.4;dr(s.b.pts);for(const b of s.b.br){c.lineWidth=1.3;dr(b)}ST(c)}},
cog(c,t,p){c.save();c.translate(p.x,p.y);c.rotate(t*p.sp);c.fillStyle=p.c;c.globalAlpha=p.a;c.beginPath();const n=p.teeth||10;for(let i=0;i<n*2;i++){const a=i/(n*2)*TAU,r=i%2?p.r*.82:p.r;c.lineTo(Math.cos(a)*r,Math.sin(a)*r)}c.closePath();c.arc(0,0,p.r*.3,0,TAU,true);c.fill();c.restore();ST(c)},
vortex(c,t,p){const s=p.s||(p.s=(()=>{const r=mr(5);return Array.from({length:p.n},()=>({a:r()*TAU,o:r(),c:p.cols[r()*p.cols.length|0],z:rr(r,1.5,3)}))})()),n=Math.ceil(s.length*Q);LT(c);
 for(let i=0;i<n;i++){const m=s[i],age=((t*.11+m.o)%1),rad=p.r*(3.1-2.7*age),an=m.a+age*5+t*.15,x=p.x+Math.cos(an)*rad,y=p.y+Math.sin(an)*rad*.3;glow(c,x,y,m.z*(1.6+(1-age)*2.4),m.c,Math.sin(Math.PI*age)*.95)}
 c.globalAlpha=.35+.2*Math.sin(t*2);c.strokeStyle='#fff';c.lineWidth=1.6;c.beginPath();c.arc(p.x,p.y,p.r*(1.06+.02*Math.sin(t*2)),0,TAU);c.stroke();glow(c,p.x,p.y,p.r*2.2,p.g,.28);ST(c)},
band(c,t,p){c.save();LT(c);c.translate(400,140);c.rotate(-.34);for(const[w,a,o]of[[150,.5,0],[60,.7,10]]){const g=c.createLinearGradient(0,-w,0,w);g.addColorStop(0,rgba(p.c,0));g.addColorStop(.5,rgba(p.c,p.a*a*(.85+.15*Math.sin(t*.4+o))));g.addColorStop(1,rgba(p.c,0));c.fillStyle=g;c.fillRect(-720,-w+o,1440,w*2)}c.restore();ST(c)},
shimmer(c,t,p){const s=p.s||(p.s=(()=>{const r=mr(21);return Array.from({length:p.n},()=>({x:r()*VW,y:rr(r,p.y[0],p.y[1]),w:rr(r,90,260),f:rr(r,.8,2),ph:r()*9}))})());c.fillStyle=p.c;for(const m of s){c.globalAlpha=p.a*(.4+.6*Math.abs(Math.sin(t*m.f+m.ph)));c.fillRect(m.x+Math.sin(t*m.f+m.ph)*18,m.y+Math.sin(t*m.f*1.7+m.ph)*2,m.w,1.6)}ST(c)},
crowd(c,t,p){const s=p.s||(p.s=(()=>{const r=mr(33);return Array.from({length:p.n},()=>({x:r()*VW,y:rr(r,p.y[0],p.y[1]),f:rr(r,.7,2.4),ph:r()*9,c:p.c[r()*p.c.length|0]}))})());LT(c);for(const m of s){const k=Math.pow(Math.abs(Math.sin(t*m.f+m.ph)),10);if(k>.1)glow(c,m.x,m.y,2+k*5,m.c,k)}ST(c)},
/* screen-space only */
vig(c,t,p){c.globalAlpha=p.a;c.drawImage(vigSpr(p.c||'#000',p.r||.3),0,0);ST(c)},
grade(c,t,p){c.globalCompositeOperation=p.m||'soft-light';c.globalAlpha=p.a;c.fillStyle=p.c;c.fillRect(0,0,VW,VH);ST(c)},
flash(c,t,p,S){const v=(S.fv||0)*Math.exp(-(t-(S.ft||0))*7);if(v<.015)return;LT(c);c.globalAlpha=v;c.fillStyle=p.c;c.fillRect(0,0,VW,VH);ST(c)},
flare(c,t,p,S,o,fg,G,px){const[sx,sy]=w2s(G,px,p.x,p.y),dx=VW/2-sx,dy=VH/2-sy;LT(c);const k=.8+.2*Math.sin(t*.8);glow(c,sx,sy,90,p.c,.28*k);
 [[.45,14,.16],[.75,30,.1],[1.15,9,.22],[1.5,46,.08],[1.9,18,.12]].forEach(([f,r,a],i)=>{c.globalAlpha=a*k*p.a;c.drawImage(bokSpr(i%2?p.c2||p.c:p.c),sx+dx*f-r,sy+dy*f-r,r*2,r*2)});c.globalAlpha=.1*k*p.a;c.fillStyle=p.c;c.fillRect(0,sy-1,VW,2);ST(c)}
};
/* ---------- recipes (index = area number) ---------- */
const DAY={lit:'#ffffff',mid:'#e9f4ff',shade:'#b6d3f0'},WARM={lit:'#fff1d6',mid:'#ffd9a8',shade:'#e8a878'},DUSK={lit:'#9a8ab8',mid:'#6a5a90',shade:'#3e3466'},STORM={lit:'#6f8498',mid:'#485a6c',shade:'#2a3846'},GOLD={lit:'#fff8e0',mid:'#ffeab0',shade:'#f0c070'},NITE={lit:'#5a5a98',mid:'#3a3a70',shade:'#202048'},FROST={lit:'#ffffff',mid:'#e6f6ff',shade:'#bfe0f4'};
const M=(t,n,c,sz,o)=>['motes',Object.assign({t,n,c,sz},o)];
const VIG=(a,c,r)=>['vig',{a,c:c||'#000010',r:r||.3}],GR=(c,a,m)=>['grade',{c,a,m}];
const RC=[
/* 0 Sunlit Dojo */{bl:{far:[.8,.6],near:[.8,.5]},
 sky:[['rays',{x:617,y:85,ang:2.25,spread:.9,len:560,n:8,c:'#fff6c4',a:.28}],['sun',{x:617,y:85,r:24,c:'#fffbe0',h:'#ffe9a0',rays:14}],['clouds',{n:6,y:[18,130],sp:[3,8],sc:[.7,1.3],par:.02,tint:DAY}]],
 far:[['birds',{n:3,y:[50,130],c:'#22303f',sp:[22,30]}],['mist',{y:200,h:90,c:'#eaf7ff',a:.32,sp:4,par:.05}]],near:[],gnd:[['gline',{c:'#c8ff9a',a:.55}]],
 fg:[M('petal',26,['#ffc4dc','#ffa9c8','#ffffff'],[3,5],{vx:[-35,-75],vy:[28,52],sw:24,rot:2.5}),M('dot',34,['#fff6c0'],[1,2.2],{vx:[-5,5],vy:[-9,-3],tw:1,a:.7}),M('petal',5,['#ffc4dc'],[9,14],{a:.5,par:.5,vx:[-90,-130],vy:[40,70],fg:1,sw:30}),['flare',{x:617,y:85,c:'#fff0b0',c2:'#ffc0e0',a:.8}],GR('#ffd8a0',.16),VIG(.35,'#102040')]},
/* 1 Crimson Dunes */{bl:{sky:[.92,.5]},
 sky:[['rays',{x:619,y:83,ang:2.35,spread:1,len:640,n:9,c:'#ffe2a0',a:.26}],['sun',{x:619,y:83,r:43,c:'#fff0b8',h:'#ffc070',rays:18}],['clouds',{n:4,y:[30,140],sp:[6,12],sc:[1,1.6],par:.02,tint:WARM,a:.7}]],
 far:[['birds',{n:3,y:[70,150],c:'#4a2a1a',sp:[16,22]}],['mist',{y:215,h:100,c:'#ffd29a',a:.4,sp:14,par:.06}]],near:[],gnd:[['shimmer',{y:[280,334],n:14,a:.09,c:'#fff0c8'}],['gline',{c:'#ffd89a',a:.5}]],
 fg:[M('sand',46,['#ffe6b8','#fff0d0'],[1.5,3],{vx:[170,260],vy:[4,14],y:[210,400],a:.4,sw:3}),M('dot',24,['#ffe0a0'],[1,2],{vx:[30,60],vy:[-6,4],tw:1,a:.6}),M('sand',10,['#ffe6b8'],[4,6],{vx:[300,420],vy:[8,20],a:.22,fg:1,par:.6,y:[240,400]}),['flare',{x:619,y:83,c:'#ffd890',c2:'#ff9a60',a:.8}],GR('#ff9a50',.18),VIG(.4,'#301000')]},
/* 2 Frostpeak */{bl:{sky:[.92,.45],far:[.85,.35]},
 sky:[['aurora',{y:22,h:130,cols:['#5affb8','#8a7aff','#5ad8ff'],amp:14,a:.3,dy:16}],['sun',{x:619,y:86,r:33,c:'#ffffff',h:'#bfe8ff',rays:0}],['clouds',{n:5,y:[20,120],sp:[3,7],sc:[.8,1.4],par:.02,tint:FROST,a:.75}]],
 far:[['mist',{y:210,h:100,c:'#f4fbff',a:.45,sp:6,par:.05}]],near:[['mist',{y:240,h:90,c:'#ffffff',a:.3,sp:-9,par:.1}]],gnd:[['gline',{c:'#d6f2ff',a:.5}]],
 fg:[M('snow',60,['#ffffff'],[1.2,2.8],{vx:[-20,-8],vy:[26,48],sw:16,a:.85}),M('shard',30,['#dff6ff','#ffffff'],[1.5,3],{tw:1,y:[160,336],a:.9,vx:[-3,3],vy:[0,0]}),M('snow',9,['#ffffff'],[5,9],{a:.35,par:.6,vx:[-30,-12],vy:[50,90],sw:20,fg:1}),['flare',{x:619,y:86,c:'#e8f8ff',c2:'#a0d0ff',a:.6}],GR('#8ac8ff',.16),VIG(.3,'#102848')]},
/* 3 Magma Core */{bl:{far:[.5,.7],near:[.5,.8],gd:[.55,.9]},
 sky:[['pulse',{x:290,y:20,r:130,c:'#ff6a20',a:.6,sp:1.6}],['sun',{x:619,y:86,r:34,c:'#ffb070',h:'#ff7a30',rays:0}],['smoke',{pts:[[290,12]],c:'#3a1810',n:9,rate:.12,h:200,r:34,a:.45,drift:-40}],['lightning',{x:[120,700],yEnd:210,c:'#ffb070',every:[5,10],flash:.35}]],
 far:[['mist',{y:260,h:90,c:'#ff5a1f',a:.32,sp:10,par:.06}]],near:[],gnd:[['gline',{c:'#ff7a30',a:.9}],['pulse',{x:400,y:340,r:420,c:'#ff4a10',a:.2,sp:1.2}]],
 fg:[M('ember',46,['#ff9a3a','#ffd070','#ff6a20'],[1.5,3],{rise:[400,420],vy:[-60,-130],vx:[-12,22],sw:14,a:.95}),M('ember',8,['#ffb060'],[5,8],{rise:[420,440],vy:[-60,-110],vx:[-12,22],sw:16,a:.5,fg:1,par:.5}),['shimmer',{y:[250,336],n:12,a:.07,c:'#ffb070'}],['flash',{c:'#ff9a50'}],GR('#ff6a20',.2),VIG(.5,'#200000')]},
/* 4 Void Citadel */{bl:{near:[.55,.8],gd:[.5,.8]},
 sky:[['stars',{n:90,y:[0,250],c:['#ffffff','#d8c0ff','#a0c8ff'],a:.9}],['sun',{x:186,y:93,r:48,c:'#c8a0ff',h:'#9a5aff',rays:0,a:.5}],['shoot',{every:[4,9],ang:.55,c:'#d8c0ff'}],['lightning',{x:[60,740],yEnd:230,c:'#b070ff',every:[4,9],flash:.3}]],
 far:[['mist',{y:215,h:110,c:'#7a3ac8',a:.3,sp:7,par:.05}]],near:[],gnd:[['gline',{c:'#b06bff',a:.75}]],
 fg:[M('rune',14,['#c8a0ff','#8ad8ff'],[5,9],{rise:[380,360],vy:[-14,-30],vx:[-4,4],sw:20,a:.8,tw:1}),M('dot',40,['#c8a0ff','#ffffff'],[1,2],{vx:[-6,6],vy:[-12,-4],tw:1,a:.7}),['bokeh',{n:7,sz:[14,34],c:['#9a5aff','#5ad8ff'],a:.1,par:.5}],GR('#8040ff',.2),VIG(.5,'#05001a')]},
/* 5 Storm Coast */{bl:{far:[.6,.7]},
 sky:[['clouds',{n:8,y:[-10,110],sp:[22,40],sc:[1.2,2],par:.03,tint:STORM,a:.85}],['lightning',{x:[60,740],yEnd:260,c:'#bfe0ff',every:[2.5,6],flash:.3}],['beam',{x:478,y:140,len:620,w:26,sp:1.1,c:'#fff2b0',a:.5}],['motes',{t:'rain',n:90,c:['#cfe6ff'],sz:[1,1],vx:[-120,-140],vy:[560,700],a:.3}]],
 far:[['mist',{y:215,h:100,c:'#aac8d8',a:.34,sp:-12,par:.06}]],near:[],gnd:[['gline',{c:'#9fd8e8',a:.35}],['ripple',{c:'#bfe8ff',a:.5}]],
 fg:[M('rain',70,['#e0f0ff'],[1,1],{vx:[-150,-190],vy:[700,900],a:.4,fg:1,par:.2}),['flash',{c:'#cfe4ff'}],GR('#4a7aa0',.22),VIG(.5,'#000a18')]},
/* 6 Jade Jungle */{bl:{far:[.7,.4]},
 sky:[['rays',{x:600,y:60,ang:2.05,spread:1,len:600,n:9,c:'#f4ffc0',a:.32}],['sun',{x:600,y:69,r:28,c:'#fffbe0',h:'#e8ffa0',rays:10}]],
 far:[['mist',{y:180,h:120,c:'#e4ffe0',a:.35,sp:5,par:.05}]],near:[['rays',{x:520,y:-20,ang:1.95,spread:.7,len:520,n:6,c:'#f0ffc0',a:.18}]],gnd:[['gline',{c:'#b8ff8a',a:.45}]],
 fg:[M('leaf',20,['#7ad86a','#b8f08a','#4aa84a'],[3,5],{vx:[-25,-55],vy:[22,42],sw:20,rot:2}),M('fly',44,['#f4ffa0','#c8ff80'],[1,2],{vx:[-6,6],vy:[-8,3],tw:1,a:.9,sw:14,y:[60,336]}),M('leaf',5,['#2a8a3a'],[10,16],{a:.5,par:.6,vx:[-60,-100],vy:[30,50],sw:30,fg:1}),['flare',{x:600,y:69,c:'#f4ffb0',c2:'#a0ff90',a:.6}],GR('#a8ff80',.14),VIG(.4,'#042010')]},
/* 7 Sky Temple */{bl:{sky:[.9,.5],near:[.9,.4]},
 sky:[['rays',{x:639,y:90,ang:2.2,spread:1.1,len:640,n:10,c:'#fffbe0',a:.34}],['sun',{x:639,y:90,r:28,c:'#ffffff',h:'#fff0b0',rays:12}],['clouds',{n:7,y:[20,200],sp:[4,12],sc:[.9,1.6],par:.03,tint:DAY}]],
 far:[['birds',{n:5,y:[60,180],c:'#3a4a68',sp:[26,36]}]],near:[['clouds',{n:5,y:[220,330],sp:[8,16],sc:[1.2,2],par:.12,tint:DAY,a:.9}]],gnd:[['gline',{c:'#fff0b0',a:.5}]],
 fg:[M('feather',12,['#ffffff'],[3,5],{vx:[-10,10],vy:[16,30],sw:24,a:.8}),M('shard',26,['#fff6c0','#ffffff'],[1.5,3],{tw:1,a:.9,vx:[-3,3],vy:[0,0]}),['bokeh',{n:6,sz:[16,40],c:['#ffffff','#ffe9a0'],a:.12,par:.5}],['flare',{x:639,y:90,c:'#fff4c0',c2:'#a0d0ff',a:.9}],GR('#ffe8b0',.12),VIG(.25,'#102860')]},
/* 8 Shadow Necropolis */{bl:{sky:[.85,.5]},
 sky:[['stars',{n:60,y:[0,200],c:['#ffffff','#ffc0e8'],a:.8}],['sun',{x:200,y:93,r:46,c:'#ff7ac8',h:'#ff3a9a',rays:0}],['clouds',{n:5,y:[20,160],sp:[5,10],sc:[1,1.8],par:.03,tint:DUSK,a:.65}],['lightning',{x:[200,700],yEnd:230,c:'#c060ff',every:[6,12],flash:.25}]],
 far:[['birds',{n:5,y:[50,140],c:'#08020e',sp:[34,46],a:.95}],['mist',{y:230,h:110,c:'#b060c8',a:.34,sp:7,par:.06}]],near:[['mist',{y:270,h:80,c:'#8a40a8',a:.35,sp:-10,par:.12}]],gnd:[['gline',{c:'#ff3aa0',a:.7}]],
 fg:[M('fly',26,['#9affd8','#7ae8ff','#c8a0ff'],[2,3.5],{vx:[-8,8],vy:[-14,-4],sw:24,tw:1,a:.9,y:[80,340]}),['bokeh',{n:6,sz:[18,44],c:['#ff3aa0','#9a5aff'],a:.09,par:.5}],GR('#a030a0',.2),VIG(.55,'#100010')]},
/* 9 Celestial Throne */{bl:{near:[.6,.7],gd:[.6,.7]},
 sky:[['stars',{n:100,y:[0,260],c:['#ffffff','#ffe9a0'],a:.9}],['rays',{x:400,y:-30,ang:1.57,spread:1.4,len:520,n:9,c:'#ffd84a',a:.2}],['sun',{x:400,y:119,r:26,c:'#fff0a0',h:'#ffd84a',rays:16}],['halo',{x:400,y:119,r:230,ry:58,rings:[1,.82],c:'#ffd84a',a:.45,rot:-.08}],['shoot',{every:[3,7],ang:.6,c:'#fff0b0'}]],
 far:[],near:[],gnd:[['gline',{c:'#ffd84a',a:.9}]],
 fg:[M('dot',60,['#ffe9a0','#fff6d0','#ffd84a'],[1,2.4],{vx:[-5,5],vy:[-18,-5],tw:1,a:.85}),M('shard',22,['#fff0a0'],[2,3.5],{tw:1,a:.9,vx:[0,0],vy:[0,0],y:[40,336]}),['bokeh',{n:8,sz:[14,40],c:['#ffd84a','#fff0b0'],a:.1,par:.5}],GR('#ffd070',.14),VIG(.45,'#050020')]},
/* 10 Neon Metropolis */{bl:{near:[.55,1],gd:[.5,.9]},
 sky:[['stars',{n:40,y:[0,120],c:['#ffffff','#ffb0f0'],a:.6}],['sun',{x:386,y:186,r:57,c:'#ffb86a',h:'#ff4ad8',rays:0,a:.7}],['beam',{x:140,y:300,len:500,w:30,sp:.7,c:'#ff6af0',a:.28}],['beam',{x:690,y:290,len:500,w:30,sp:.5,c:'#31f0ff',a:.28}]],
 far:[['cars',{n:5,y:[110,260],c:['#ff6af0','#31f0ff','#ffffff'],sp:[90,170],len:50}]],near:[],gnd:[['gline',{c:'#31f0ff',a:.85}]],
 fg:[M('rain',46,['#8aeaff','#ff9af0'],[1,1],{vx:[-40,-60],vy:[520,680],a:.28}),['bokeh',{n:9,sz:[14,40],c:['#ff3df0','#31f0ff','#ffd84a'],a:.1,par:.4}],GR('#c030e0',.22),VIG(.45,'#0a0028')]},
/* 11 Ancient Colosseum */{bl:{sky:[.92,.4]},
 sky:[['rays',{x:639,y:88,ang:2.3,spread:1,len:620,n:8,c:'#fff0c0',a:.3}],['sun',{x:639,y:88,r:27,c:'#fff8e0',h:'#ffdc90',rays:12}],['clouds',{n:4,y:[20,110],sp:[4,9],sc:[.8,1.4],par:.02,tint:WARM,a:.6}]],
 far:[['crowd',{y:[188,198],n:70,c:['#ffffff','#ffd84a','#ff8a8a'],a:.9}],['birds',{n:4,y:[50,130],c:'#4a3018',sp:[20,28]}]],near:[],gnd:[['shimmer',{y:[290,334],n:8,a:.06,c:'#fff0c8'}],['gline',{c:'#ffe0a0',a:.5}]],
 fg:[M('petal',22,['#ff6a6a','#ffd84a','#ffffff','#6ab8ff'],[2.5,4],{vx:[-20,20],vy:[30,56],sw:30,rot:3}),M('dot',40,['#fff0c0'],[1,2],{vx:[8,22],vy:[-8,4],tw:1,a:.7}),['flare',{x:639,y:88,c:'#fff0c0',c2:'#ffb060',a:.7}],GR('#ffc070',.18),VIG(.4,'#301800')]},
/* 12 Abyssal Depths */{bl:{far:[.5,.6],near:[.5,.7]},
 sky:[['rays',{x:300,y:-30,ang:1.75,spread:1.1,len:520,n:11,c:'#6ac8ff',a:.28}],['rays',{x:600,y:-30,ang:1.45,spread:1,len:520,n:8,c:'#4aa8ff',a:.2}]],
 far:[['fish',{n:9,y:[80,230],c:'#0a3a5a',sp:[18,34],a:.55}],['mist',{y:200,h:130,c:'#2a8ae0',a:.2,sp:6,par:.05}]],near:[['mist',{y:280,h:80,c:'#1a5aa0',a:.3,sp:-8,par:.12}]],gnd:[['gline',{c:'#3aa0ff',a:.6}]],
 fg:[M('bubble',34,['#bfe8ff'],[1.5,4],{rise:[400,420],vy:[-26,-60],vx:[-4,4],sw:10,a:.6}),M('dot',50,['#7ae8ff','#aaffe8'],[1,2.2],{vx:[-8,8],vy:[-8,4],tw:1,a:.8,sw:12}),M('bubble',6,['#ffffff'],[8,13],{rise:[430,440],vy:[-30,-50],a:.3,fg:1,par:.6,sw:12}),GR('#1a60c0',.26),VIG(.6,'#000818')]},
/* 13 Cosmic Rift */{bl:{near:[.55,.9],gd:[.5,.8]},
 sky:[['stars',{n:100,y:[0,260],c:['#ffffff','#ffc0f8','#c0d0ff'],a:.9}],['sun',{x:150,y:110,r:38,c:'#ffb0ff',h:'#d040ff',rays:0,a:.6}],['shoot',{every:[2.5,6],ang:.5,c:'#ffd0ff'}],['lightning',{x:[300,700],yEnd:240,c:'#ff6bf0',every:[4,8],flash:.28}]],
 far:[['mist',{y:200,h:130,c:'#a030c8',a:.3,sp:6,par:.05}]],near:[],gnd:[['gline',{c:'#ff6bf0',a:.8}]],
 fg:[M('spark',34,['#ff9af0','#ffffff','#9ad8ff'],[1.5,3],{rise:[380,380],vy:[-30,-70],vx:[-10,10],sw:16,a:.8}),M('shard',22,['#ffd0ff','#ffffff'],[2,3.5],{tw:1,a:.9,vx:[0,0],vy:[0,0],y:[30,330]}),['bokeh',{n:8,sz:[16,42],c:['#ff6bf0','#8a6aff'],a:.1,par:.5}],GR('#c030d0',.22),VIG(.5,'#100020')]},
/* 14 Crystal Caverns */{bl:{far:[.5,.8],near:[.5,.8]},
 sky:[['rays',{x:300,y:-30,ang:1.62,spread:.5,len:480,n:6,c:'#7ae8ff',a:.25}],['rays',{x:560,y:-30,ang:1.5,spread:.45,len:480,n:5,c:'#ff9af0',a:.18}]],
 far:[['mist',{y:230,h:110,c:'#4a6ad0',a:.28,sp:5,par:.05}]],near:[],gnd:[['gline',{c:'#5ae8ff',a:.7}]],
 fg:[M('shard',46,['#ffffff','#9af0ff','#ffb0f8'],[2,4],{tw:1,a:.95,vx:[0,0],vy:[0,0],y:[170,334]}),M('fly',34,['#7ae8ff','#ff9af0'],[1,2],{vx:[-6,6],vy:[-10,-2],tw:1,a:.8,sw:14,y:[100,336]}),['bokeh',{n:7,sz:[16,40],c:['#5ae8ff','#ff9af0'],a:.1,par:.5}],GR('#4a60e0',.2),VIG(.55,'#000618')]},
/* 15 Clockwork Foundry */{bl:{far:[.6,.8],near:[.55,.8],gd:[.55,.8]},
 sky:[['rays',{x:700,y:-20,ang:2.0,spread:.8,len:560,n:7,c:'#ffd090',a:.22}],['cog',{x:50,y:60,r:60,sp:.15,c:'#4a2e18',a:.4,teeth:12}],['cog',{x:760,y:50,r:46,sp:-.2,c:'#4a2e18',a:.4,teeth:10}]],
 far:[['smoke',{pts:[[115,70],[536,58],[790,92]],c:'#e8dcc8',n:6,rate:.1,h:120,r:30,a:.28,drift:20}]],near:[],gnd:[['pulse',{x:400,y:338,r:380,c:'#ff8a30',a:.22,sp:1.7}],['gline',{c:'#ffb04a',a:.8}]],
 fg:[M('spark',44,['#ffb04a','#ffe090','#ff7a20'],[1.5,3],{rise:[400,340],vy:[-60,-130],vx:[-14,24],sw:10,a:.95}),M('dot',34,['#ffe0b0'],[1,2],{vx:[6,18],vy:[-8,-2],tw:1,a:.6}),['shimmer',{y:[260,336],n:10,a:.06,c:'#ffd090'}],GR('#ff9a40',.2),VIG(.5,'#180800')]},
/* 16 Toxic Wasteland */{bl:{far:[.6,.8],near:[.6,.8],gd:[.55,.8]},
 sky:[['clouds',{n:6,y:[-10,90],sp:[8,16],sc:[1.4,2.2],par:.03,tint:{lit:'#c8e060',mid:'#9ab838',shade:'#6a8420'},a:.55}],['lightning',{x:[100,700],yEnd:200,c:'#b8ff4a',every:[6,12],flash:.22}]],
 far:[['smoke',{pts:[[164,136],[296,118],[424,148],[554,168],[686,185]],c:'#6a8a28',n:6,rate:.09,h:130,r:34,a:.4,drift:34}],['mist',{y:240,h:100,c:'#a8d83a',a:.3,sp:9,par:.06}]],near:[],gnd:[['gline',{c:'#7aff4a',a:.7}]],
 fg:[M('bubble',30,['#c8ff7a'],[2,5],{rise:[336,70],vy:[-18,-40],vx:[-4,4],sw:8,a:.7,y:[300,336]}),M('fly',44,['#b8ff6a','#e8ff9a'],[1,2.4],{vx:[-8,8],vy:[-14,-3],tw:1,a:.8,sw:16,y:[80,336]}),['bokeh',{n:6,sz:[16,40],c:['#9aff4a','#e8ff6a'],a:.09,par:.5}],GR('#80c020',.24),VIG(.55,'#081400')]},
/* 17 Dragon Graveyard */{bl:{sky:[.8,.7],far:[.7,.5]},
 sky:[['sun',{x:601,y:100,r:57,c:'#ff6a3a',h:'#ff3a1a',rays:20,a:.8}],['pulse',{x:601,y:100,r:200,c:'#ff2a10',a:.25,sp:.9}],['lightning',{x:[100,500],yEnd:230,c:'#ff6a4a',every:[6,11],flash:.25}]],
 far:[['smoke',{pts:[[120,260],[420,250],[700,262]],c:'#2a0a06',n:6,rate:.08,h:160,r:36,a:.4,drift:30}],['mist',{y:250,h:90,c:'#ff4a2a',a:.3,sp:8,par:.06}]],near:[],gnd:[['gline',{c:'#ff4a2a',a:.8}]],
 fg:[M('ember',44,['#ff6a2a','#ffb04a','#ff3a1a'],[1.4,3],{rise:[400,420],vy:[-40,-100],vx:[-10,26],sw:14,a:.95}),M('ash',34,['#7a6a68','#4a3a38'],[1.5,3],{vx:[-14,-4],vy:[18,40],sw:18,a:.7}),M('ash',7,['#5a4a48'],[6,10],{vx:[-30,-10],vy:[40,70],sw:20,a:.35,fg:1,par:.6}),['shimmer',{y:[250,336],n:10,a:.06,c:'#ff9a70'}],GR('#ff3a1a',.22),VIG(.55,'#180000')]},
/* 18 Aurora Archipelago */{bl:{near:[.55,.8]},
 sky:[['stars',{n:90,y:[0,230],c:['#ffffff','#bffff0'],a:.9}],['aurora',{y:30,h:170,cols:['#5affd0','#7a8aff','#5ad8ff','#b0ff9a'],amp:20,a:.34,dy:18}],['shoot',{every:[4,9],ang:.5,c:'#e0fff8'}]],
 far:[['mist',{y:230,h:110,c:'#4ad8c0',a:.22,sp:6,par:.05}]],near:[],gnd:[['ripple',{c:'#7affd0',a:.5}],['gline',{c:'#7affc8',a:.6}]],
 fg:[M('fly',44,['#7affd0','#b8fff0','#9ab0ff'],[1.2,2.6],{vx:[-6,6],vy:[-14,-3],tw:1,a:.9,sw:18,y:[60,336]}),M('orb',9,['#7affd0'],[5,9],{rise:[380,360],vy:[-12,-24],vx:[-3,3],sw:20,a:.4,tw:1}),['bokeh',{n:7,sz:[16,42],c:['#5affd0','#8a9aff'],a:.09,par:.5}],GR('#20b8a0',.2),VIG(.5,'#00081a')]},
/* 19 Lantern Harbor */{bl:{far:[.55,1.1],near:[.55,1.1]},
 sky:[['stars',{n:50,y:[0,170],c:['#ffffff','#ffe0c0'],a:.7}],['sun',{x:300,y:121,r:46,c:'#fff0d0',h:'#ffc880',rays:0,a:.7}],['clouds',{n:4,y:[20,130],sp:[4,9],sc:[1,1.6],par:.03,tint:NITE,a:.5}],['fireworks',{every:[1.6,3.4],c:['#ff6a6a','#ffd84a','#6ad8ff','#ff9af0','#9aff8a']}]],
 far:[],near:[],gnd:[['gline',{c:'#ffb86a',a:.65}]],
 fg:[M('lantern',12,['#ffb050','#ff7a50','#ffd070'],[4,7],{rise:[400,380],vy:[-14,-26],vx:[2,10],sw:16,a:.95}),M('spark',20,['#ffd890'],[1.2,2.4],{rise:[330,300],vy:[-24,-50],vx:[-6,10],sw:8,a:.8}),['bokeh',{n:9,sz:[14,40],c:['#ffb050','#ff6a8a','#ffe090'],a:.1,par:.4}],GR('#ff9050',.17),VIG(.5,'#100020')]},
/* 20 Ember Observatory */{bl:{far:[.6,.8],near:[.6,.8]},
 sky:[['stars',{n:100,y:[0,250],c:['#ffffff','#ffe0a0','#c0c8ff'],a:.9}],['shoot',{every:[3,7],ang:.55,c:'#ffe0a0'}]],
 far:[['halo',{x:131,y:214,r:38,rings:[1,.7],c:'#ffd070',a:.8,sp:10}],['halo',{x:383,y:214,r:38,rings:[1,.7],c:'#ffd070',a:.8,sp:-10}],['halo',{x:633,y:214,r:38,rings:[1,.7],c:'#ffd070',a:.8,sp:10}]],near:[],gnd:[['gline',{c:'#ffd070',a:.7}]],
 fg:[M('ember',24,['#ffd070','#ffb050'],[1.2,2.6],{rise:[400,360],vy:[-16,-36],vx:[-6,10],sw:14,a:.8}),M('dot',50,['#ffe0a0','#ffffff'],[1,2],{vx:[-5,5],vy:[-10,-3],tw:1,a:.8}),['bokeh',{n:7,sz:[14,40],c:['#ffd070','#a0a0ff'],a:.09,par:.5}],GR('#ffa040',.14),VIG(.5,'#080018')]},
/* 21 Sunforge Sanctum */{bl:{far:[.55,.8],near:[.55,.8],gd:[.5,.8]},
 sky:[['sun',{x:421,y:129,r:68,c:'#fff0a0',h:'#ffb040',rays:28,a:.95}],['rays',{x:421,y:129,ang:1.57,spread:3.2,len:420,n:16,c:'#ffd070',a:.16}]],
 far:[],near:[],gnd:[['pulse',{x:400,y:340,r:420,c:'#ff9a20',a:.26,sp:1.4}],['gline',{c:'#ffd070',a:.95}]],
 fg:[M('spark',56,['#ffd070','#fff0a0','#ff9a30'],[1.5,3],{rise:[400,400],vy:[-50,-120],vx:[-12,16],sw:12,a:.95}),M('ember',10,['#ffc060'],[5,8],{rise:[420,440],vy:[-40,-90],a:.4,fg:1,par:.6,sw:16}),['shimmer',{y:[240,336],n:12,a:.07,c:'#ffd090'}],['flare',{x:421,y:129,c:'#ffd890',c2:'#ff8a40',a:.8}],GR('#ff9a20',.22),VIG(.5,'#180400')]},
/* 22 Glowshroom Marsh */{bl:{far:[.5,1.1],near:[.5,1.1]},
 sky:[['stars',{n:70,y:[0,200],c:['#ffffff','#b8fff0'],a:.8}],['sun',{x:479,y:90,r:29,c:'#e8fff4',h:'#7affd0',rays:0,a:.7}]],
 far:[['mist',{y:235,h:110,c:'#2affc0',a:.2,sp:6,par:.05}]],near:[],gnd:[['ripple',{c:'#7affd0',a:.5}],['gline',{c:'#5affd0',a:.7}]],
 fg:[M('fly',64,['#5affd0','#9affc8','#7ae8ff','#d0ff9a'],[1.3,3],{vx:[-8,8],vy:[-14,-2],tw:1,a:.95,sw:20,y:[80,336]}),M('orb',9,['#5affd0'],[6,10],{rise:[360,340],vy:[-10,-22],vx:[-3,3],sw:20,a:.35,tw:1}),['bokeh',{n:8,sz:[14,40],c:['#5affd0','#9ae8ff'],a:.1,par:.5}],GR('#10b890',.22),VIG(.55,'#000c10')]},
/* 23 Warlord Bastion */{bl:{far:[.55,.8],near:[.55,.9]},
 sky:[['rays',{x:400,y:320,ang:-1.57,spread:1.5,len:420,n:10,c:'#ff9a4a',a:.2}],['clouds',{n:5,y:[10,140],sp:[8,16],sc:[1.2,2],par:.03,tint:{lit:'#ff9a6a',mid:'#c85a4a',shade:'#6a2a3a'},a:.6}],['lightning',{x:[100,700],yEnd:210,c:'#ff9a5a',every:[7,13],flash:.2}]],
 far:[['birds',{n:6,y:[40,140],c:'#1a0608',sp:[22,34],a:.9}],['smoke',{pts:[[110,200],[330,200],[560,200],[780,200]],c:'#2a1010',n:5,rate:.07,h:110,r:30,a:.3,drift:26}],['mist',{y:260,h:90,c:'#ff6a3a',a:.25,sp:8,par:.06}]],near:[],gnd:[['gline',{c:'#ff4a3a',a:.7}]],
 fg:[M('ember',36,['#ff8a3a','#ffc070'],[1.2,2.6],{rise:[400,400],vy:[-26,-70],vx:[-8,22],sw:14,a:.9}),M('ash',24,['#6a5050','#3a2828'],[1.5,3],{vx:[-14,-4],vy:[16,36],sw:16,a:.6}),['bokeh',{n:6,sz:[16,40],c:['#ff6a3a','#ffb070'],a:.08,par:.5}],GR('#ff5a30',.2),VIG(.55,'#180008')]},
/* 24 Starfall Desert */{bl:{near:[.55,.8]},
 sky:[['stars',{n:130,y:[0,260],c:['#ffffff','#bfe8ff','#ffe0a0'],a:.95}],['band',{c:'#9ad0ff',a:.16}],['shoot',{every:[1.2,3],ang:.5,c:'#e0f4ff'}]],
 far:[['mist',{y:260,h:90,c:'#6a8ad0',a:.22,sp:10,par:.06}]],near:[],gnd:[['gline',{c:'#7ae8ff',a:.65}]],
 fg:[M('shard',34,['#bff4ff','#ffffff'],[2,3.8],{tw:1,a:.95,vx:[0,0],vy:[0,0],y:[220,334]}),M('sand',22,['#8aa8d8'],[1.5,3],{vx:[70,120],vy:[2,8],y:[260,400],a:.3}),M('dot',30,['#bff4ff'],[1,1.8],{vx:[-6,6],vy:[-8,-2],tw:1,a:.7}),['bokeh',{n:6,sz:[14,38],c:['#7ae8ff','#a0a8ff'],a:.08,par:.5}],GR('#4a60e0',.18),VIG(.5,'#020418')]},
/* 25 Quantum Datacore */{bl:{near:[.55,.9],gd:[.5,.9]},
 sky:[['code',{n:34,c:'#4aff7a',sp:[60,140],a:.5}]],far:[],near:[],gnd:[['cars',{n:6,y:[348,392],c:['#4aff7a','#d8ffe4'],sp:[80,200],len:40}],['gline',{c:'#4aff7a',a:.8}]],
 fg:[M('dot',34,['#4aff7a','#bfffd0'],[1,2],{vx:[-6,6],vy:[-12,-2],tw:1,a:.7}),['bokeh',{n:7,sz:[14,36],c:['#4aff7a','#9affc0'],a:.09,par:.5}],['shimmer',{y:[0,400],n:10,a:.05,c:'#9affc0'}],GR('#20c860',.2),VIG(.5,'#00100a')]},
/* 26 Shattered Heaven */{bl:{sky:[.9,.5],near:[.85,.35]},
 sky:[['rays',{x:619,y:60,ang:2.2,spread:1.3,len:680,n:12,c:'#fff4c0',a:.36}],['sun',{x:619,y:60,r:34,c:'#ffffff',h:'#ffe9a0',rays:16}],['clouds',{n:7,y:[20,220],sp:[5,13],sc:[.9,1.6],par:.03,tint:GOLD}]],
 far:[['birds',{n:4,y:[60,170],c:'#ffffff',sp:[24,34],a:.8}]],near:[['clouds',{n:4,y:[250,340],sp:[10,18],sc:[1.4,2.2],par:.12,tint:GOLD,a:.85}]],gnd:[['gline',{c:'#ffd84a',a:.8}]],
 fg:[M('shard',30,['#fff6c0','#ffffff','#ffd84a'],[2,4],{tw:1,a:.95,vx:[0,0],vy:[0,0],y:[20,330]}),M('feather',16,['#ffffff','#fff4d0'],[3,5],{vx:[-14,10],vy:[16,30],sw:24,a:.85}),['bokeh',{n:8,sz:[16,44],c:['#ffffff','#ffe9a0'],a:.12,par:.5}],['flare',{x:619,y:60,c:'#fff4c0',c2:'#ffc080',a:1}],GR('#ffe8a0',.14),VIG(.25,'#2a3060')]},
/* 27 Omega Singularity */{bl:{sky:[.8,.8]},
 sky:[['stars',{n:110,y:[0,300],c:['#ffffff','#d0b0ff','#ffd0a0'],a:.9}],['vortex',{x:400,y:129,r:59,n:96,cols:['#ffb070','#d890ff','#ffffff','#ff7a40'],g:'#c080ff'}],['shoot',{every:[3,7],ang:.45,c:'#e8d8ff'}]],
 far:[],near:[],gnd:[['gline',{c:'#ffffff',a:.55}],['pulse',{x:400,y:350,r:380,c:'#9a40ff',a:.18,sp:1.1}]],
 fg:[M('dot',50,['#d0a0ff','#ffffff'],[1,2],{vx:[-5,5],vy:[-12,-3],tw:1,a:.7}),M('spark',18,['#ffb070','#ffffff'],[1.4,2.6],{rise:[380,360],vy:[-30,-60],vx:[-10,10],sw:14,a:.8}),['bokeh',{n:7,sz:[16,44],c:['#9a40ff','#ff7ac8'],a:.09,par:.5}],GR('#6020c0',.24),VIG(.65,'#000008')]}
];
/* ---------- drawing ---------- */
const run=(c,list,t,S,o,fg,G,px)=>{for(const op of list){const p=op[1];if(p.bad)continue;try{OPS[op[0]](c,t,p,S,o,fg,G,px)}catch(e){p.bad=1;console.warn('BBAV op',op[0],e)}}};
const bl=(c,b,name,rc,ox,A)=>{const a=rc.bl&&rc.bl[name];if(!a||!b[name])return;const k=b[name];c.globalCompositeOperation='lighter';c.globalAlpha=Math.min(1,.55*A);c.drawImage(k.w,ox,0,k.src.width,k.src.height);c.globalAlpha=Math.min(1,.5*A);c.drawImage(k.t,ox,0,k.src.width,k.src.height);ST(c)};
function prep(rc,bg){const b={};for(const n of['sky','far','near','gd']){const a=rc.bl&&rc.bl[n];if(!a)continue;const k=bloomOf(bg[n],a[0],a[1]);if(k){k.src=bg[n];b[n]=k}}return b}
const API={on:1,RC,OPS,
 draw(cx,px,G,bg,QL){if(QL<1)return false;const k=G.ar,rc=RC[k];if(!rc||!bg||!bg.sky)return false;Q=QL>=2?1:.5;const S=G.av||(G.av={fv:0,ft:0}),t=performance.now()/1000,o=px-VW/2;
  const B=bg.av||(bg.av=prep(rc,bg)),pu=.85+.15*Math.sin(t*1.6);
  cx.drawImage(bg.sky,0,0);bl(cx,B,'sky',rc,0,1);run(cx,rc.sky,t,S,o);
  cx.drawImage(bg.far,-120-o*.05,0);bl(cx,B,'far',rc,-120-o*.05,pu);run(cx,rc.far,t,S,o);
  cx.drawImage(bg.near,-200-o*.13,0);bl(cx,B,'near',rc,-200-o*.13,pu);run(cx,rc.near,t,S,o);
  cx.drawImage(bg.gd,0,0);bl(cx,B,'gd',rc,0,pu);run(cx,rc.gnd,t,S,o);ST(cx);return true},
 front(cx,G,QL,px){const rc=RC[G.ar];if(!rc||QL<1)return;const S=G.av||(G.av={fv:0,ft:0});cx.save();run(cx,rc.fg,performance.now()/1000,S,px-VW/2,1,G,px);cx.restore()}};
window.BBAV=API;
})();
