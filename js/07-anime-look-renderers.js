/* ===== ANIME LOOK PASS: shared renderers rebuilt to match how the moves look on screen ===== */
{
const mix=(c,t,k)=>{c=hx(c);t=hx(t);const p=v=>[1,3,5].map(i=>parseInt(v.slice(i,i+2),16)),a=p(c),b=p(t);return'#'+a.map((v,i)=>Math.round(v+(b[i]-v)*k).toString(16).padStart(2,'0')).join('')};
const lum=c=>{c=hx(c);return .3*parseInt(c.slice(1,3),16)+.59*parseInt(c.slice(3,5),16)+.11*parseInt(c.slice(5,7),16)};
const SPH=(x,y,r,C,M,K,t,al)=>{ctx.globalAlpha=al;GLW(C,x,y,r*2.8);const g=ctx.createRadialGradient(x-r*.25,y-r*.3,r*.05,x,y,r);g.addColorStop(0,K);g.addColorStop(.35,M);g.addColorStop(1,C);ctx.fillStyle=g;ci(x,y,r);ctx.fill();
 ctx.strokeStyle=K;ctx.lineWidth=Math.max(1.5,r*.08);for(let i=0;i<3;i++){const an=t*(10+i*4)+i*2.1;ctx.beginPath();ctx.arc(x,y,r*(.55+i*.18),an,an+1.3);ctx.stroke()}
 ctx.strokeStyle=M;ctx.lineWidth=2;for(let i=0;i<4;i++){let px=x,py=y,an=R()*TAU;ctx.beginPath();ctx.moveTo(px,py);for(let j=0;j<3;j++){an+=(R()-.5)*1.8;px+=Math.cos(an)*r*.55;py+=Math.sin(an)*r*.55;ctx.lineTo(px,py)}ctx.stroke()}
 ctx.globalAlpha=al*.6;ctx.strokeStyle=K;ctx.lineWidth=2;ci(x,y,r*1.06);ctx.stroke()};
/* energy beam: charge sphere with converging motes, wobbling layered beam (glow > colour > light > white core), optional double helix */
const BEAM2=o=>F=>{const{a,b,o:tg,t,hT,pa,ux,uy,col}=F,C=o.c||col,M=o.m||mix(C,'#ffffff',.55),K='#ffffff',W0=a.w||36,nx=-uy,ny=ux,sx=o.sx||1,
 x0=b.x+ux*(b.r+4),y0=b.y+uy*(b.r+4);
 if(t<hT){const q=t/hT,r=(o.ch||26)*(.3+q*.7),cx=b.x+ux*sx*(b.r+8),cy=b.y+uy*sx*(b.r+8);
  ctx.globalAlpha=.85;for(let i=0;i<14;i++){const ph=(t*2.2+i/14)%1,an=i*2.4+t*3,rr=(1-ph)*(r*3.2+30);ctx.fillStyle=i%3?M:K;ci(cx+Math.cos(an)*rr,cy+Math.sin(an)*rr,1.4+ph*2.2);ctx.fill()}
  SPH(cx,cy,r,C,M,K,t,.95);
  if(o.lt){ctx.strokeStyle=o.lt;ctx.lineWidth=2;ctx.globalAlpha=.9;for(let i=0;i<5;i++){let px=cx,py=cy,an=R()*TAU;ctx.beginPath();ctx.moveTo(px,py);for(let j=0;j<3;j++){an+=(R()-.5)*1.6;px+=Math.cos(an)*r*.9;py+=Math.sin(an)*r*.9;ctx.lineTo(px,py)}ctx.stroke()}}
  return}
 const L=900,N=38,len=L*Math.min(1,(t-hT)/.12+.15);
 const hw=(i,w)=>{const s=len*i/N;return w/2*Math.min(1,s/50+.25)*(1+.1*Math.sin(s*.045-t*46))};
 const poly=(w,al,fill)=>{ctx.globalAlpha=al*pa;ctx.fillStyle=fill;ctx.beginPath();for(let i=0;i<=N;i++){const s=len*i/N,h=hw(i,w);ctx.lineTo(x0+ux*s+nx*h,y0+uy*s+ny*h)}for(let i=N;i>=0;i--){const s=len*i/N,h=hw(i,w);ctx.lineTo(x0+ux*s-nx*h,y0+uy*s-ny*h)}ctx.closePath();ctx.fill()};
 ctx.globalCompositeOperation='lighter';poly(W0*1.8,.32,C);ctx.globalCompositeOperation='source-over';
 poly(W0,.96,C);poly(W0*.62,1,M);poly(W0*.3,1,K);
 ctx.strokeStyle=K;ctx.lineWidth=2;ctx.globalAlpha=pa*.7;for(let i=0;i<9;i++){const s=((t*1300+i*97)%len),h=(((i*5)%7)-3)/3*W0*.28;ln(x0+ux*s+nx*h,y0+uy*s+ny*h,x0+ux*(s+44)+nx*h,y0+uy*(s+44)+ny*h)}
 if(o.sp){for(let m=0;m<2;m++){ctx.strokeStyle=o.sp[m];ctx.lineWidth=5;ctx.globalAlpha=pa;ctx.beginPath();for(let i=0;i<=60;i++){const s=len*i/60,off=Math.sin(s*.09-t*36+m*Math.PI)*W0*.55;ctx[i?'lineTo':'moveTo'](x0+ux*s+nx*off,y0+uy*s+ny*off)}ctx.stroke()}}
 ctx.globalAlpha=pa;GLW(C,x0,y0,W0*1.9);GLW(M,tg.x,tg.y,W0*2.3);
 const e=Math.min(1,(t-hT)/.35);ctx.strokeStyle=M;ctx.lineWidth=6*(1-e)+1;ctx.globalAlpha=pa*(1-e*.6);ci(tg.x,tg.y,tg.r+e*(W0*1.6));ctx.stroke()};
Object.assign(SIG,{
kame:BEAM2({c:'#1e7bff',m:'#9fdcff',sx:-1,ch:30}),
flash:BEAM2({c:'#ffb300',m:'#ffe066',ch:40,lt:'#fff3a0'}),
rei:BEAM2({c:'#18d0b0',m:'#b6fff0',ch:16}),
sbc:BEAM2({c:'#ff9a1f',m:'#fff3a0',ch:16,sp:['#ffe24d','#c06bff']}),
beam:F=>BEAM2({ch:26})(F)});
/* Hollow Purple: Red and Blue circle in, collide in a flash, then a violet sphere with a void core erases the ground */
const PURP=F=>{const{b,o,t,hT,pa,ux,uy}=F,vx=-uy,vy=ux,p1=hT*.42,p2=hT*.55;
 if(t<p1){const q=t/p1,s=70*(1-q*.85),by=b.r+26;for(const[sg,C,M]of[[1,'#ff3b3b','#ffb0b0'],[-1,'#3b8bff','#b0d4ff']]){const cx=b.x+ux*by+vx*s*sg,cy=b.y+uy*by+vy*s*sg;SPH(cx,cy,12+q*8,C,M,'#fff',t,.95);ctx.globalAlpha=.4;ctx.strokeStyle=C;ctx.lineWidth=6;ln(cx,cy,b.x+ux*by+vx*s*sg*1.6,b.y+uy*by+vy*s*sg*1.6)}return}
 const cx0=b.x+ux*(b.r+34),cy0=b.y+uy*(b.r+34);
 if(t<p2){const q=(t-p1)/(p2-p1);ctx.globalAlpha=1;GLW('#ffffff',cx0,cy0,30+q*50);ctx.strokeStyle='#fff';ctx.lineWidth=4;ci(cx0,cy0,10+q*50);ctx.stroke();return}
 let x,y,r=24;
 if(t<hT){const q=(t-p2)/(hT-p2);x=cx0+(o.x-cx0)*q;y=cy0+(o.y-cy0)*q;ctx.globalAlpha=.55;ctx.strokeStyle='#1a0830';ctx.lineWidth=r*1.9;ln(cx0,cy0,x,y);ctx.strokeStyle='#a24dff';ctx.lineWidth=3;ctx.globalAlpha=.8;ln(cx0+vx*r*.95,cy0+vy*r*.95,x+vx*r*.95,y+vy*r*.95);ln(cx0-vx*r*.95,cy0-vy*r*.95,x-vx*r*.95,y-vy*r*.95)}
 else{x=o.x;y=o.y;r=24+(t-hT)*260}
 ctx.globalAlpha=pa;GLW('#a24dff',x,y,r*3);const g=ctx.createRadialGradient(x,y,r*.15,x,y,r);g.addColorStop(0,'#1a0630');g.addColorStop(.55,'#7a2bd9');g.addColorStop(.85,'#d9a8ff');g.addColorStop(1,'#fff');ctx.fillStyle=g;ci(x,y,r);ctx.fill();
 ctx.strokeStyle='#fff';ctx.lineWidth=2.5;for(let i=0;i<3;i++){ctx.globalAlpha=pa*(.6-i*.18);ci(x,y,r*(1.1+i*.22)+Math.sin(t*30+i)*3);ctx.stroke()}
 ctx.globalAlpha=pa;ctx.lineWidth=2;ctx.strokeStyle='#ff4d6d';ctx.beginPath();ctx.arc(x,y,r*.7,t*12,t*12+1.2);ctx.stroke();ctx.strokeStyle='#4d8dff';ctx.beginPath();ctx.arc(x,y,r*.7,t*12+Math.PI,t*12+Math.PI+1.2);ctx.stroke()};
/* energy sphere: forms beside the body, flies out with a trail, detonates in a white core, ring and rays */
SIG.orb=F=>{const{a,b,o,t,hT,pa,col,ux,uy}=F;if(a.dual)return PURP(F);
 const C=col,M=mix(C,'#ffffff',.5),K=(a.core&&lum(a.core)>150)?a.core:'#ffffff',r0=a.r||24;
 if(t<hT){const q=t/hT,cq=Math.min(1,q/.55),r=r0*(.35+cq*.65),sx=b.x+ux*(b.r+r*.6),sy=b.y+uy*(b.r+r*.6);
  if(q<.55)SPH(sx,sy-b.r*.6*(1-cq),r,C,M,K,t,.95);
  else{const m=(q-.55)/.45,x=sx+(o.x-sx)*m,y=sy+(o.y-sy)*m;ctx.globalAlpha=.4;ctx.strokeStyle=C;ctx.lineWidth=r*1.3;ln(sx,sy,x,y);SPH(x,y,r,C,M,K,t,1)}}
 else{const e=Math.min(1,(t-hT)/.45),r=r0*(1+e*3.2);ctx.globalAlpha=pa;GLW(C,o.x,o.y,r*3);ctx.fillStyle=K;ci(o.x,o.y,r*.55*(1-e*.6));ctx.fill();
  ctx.strokeStyle=M;ctx.lineWidth=7*(1-e)+1;ctx.globalAlpha=pa*(1-e*.5);ci(o.x,o.y,r);ctx.stroke();ctx.strokeStyle='#fff';ctx.lineWidth=3;ci(o.x,o.y,r*.7);ctx.stroke();
  for(let i=0;i<10;i++){const an=i*TAU/10+e;ln(o.x+Math.cos(an)*r*.8,o.y+Math.sin(an)*r*.8,o.x+Math.cos(an)*r*1.5,o.y+Math.sin(an)*r*1.5)}}};
/* dragon: tapered body with flame mane, horned head with open jaws, burst on impact */
SIG.dragon=F=>{const{a,b,o,t,hT,pa,col,k,ux,uy}=F,C=col,A=a.alt||mix(col,'#ffd23f',.5),vx=-uy,vy=ux,kf=t<hT?k:1,dx=o.x-b.x,dy=o.y-b.y,N=22;
 const P=j=>{const kk=Math.max(0,kf-j*.028),w=Math.sin(t*14+j*.7)*(26-j*.6)*Math.min(1,kk*3);return[b.x+dx*kk+vx*w,b.y+dy*kk+vy*w]};
 for(let j=N;j>=1;j--){const[x,y]=P(j),r=4+(1-j/N)*20;ctx.globalAlpha=pa*(.5+.5*(1-j/N));ctx.fillStyle=j%2?C:A;ci(x,y,r);ctx.fill();ctx.fillStyle=A;ctx.beginPath();ctx.moveTo(x-vx*r,y-vy*r);ctx.lineTo(x-ux*r*1.8-vx*r*1.4,y-uy*r*1.8-vy*r*1.4);ctx.lineTo(x-vx*r*.2,y-vy*r*.2);ctx.fill();ctx.beginPath();ctx.moveTo(x+vx*r,y+vy*r);ctx.lineTo(x-ux*r*1.8+vx*r*1.4,y-uy*r*1.8+vy*r*1.4);ctx.lineTo(x+vx*r*.2,y+vy*r*.2);ctx.fill()}
 const[hx2,hy2]=P(0);ctx.save();ctx.translate(hx2,hy2);ctx.rotate(Math.atan2(uy,ux));ctx.globalAlpha=pa;GLW(C,0,0,70);ctx.fillStyle=C;ctx.strokeStyle='#fff';ctx.lineWidth=2.5;ctx.beginPath();ctx.ellipse(0,0,26,19,0,0,TAU);ctx.fill();ctx.stroke();
 const jaw=.35+Math.sin(t*10)*.1;ctx.fillStyle=A;for(const s of[-1,1]){ctx.beginPath();ctx.moveTo(10,s*4);ctx.lineTo(46,s*(5+jaw*22));ctx.lineTo(36,s);ctx.closePath();ctx.fill()}
 ctx.fillStyle='#fff';for(const s of[-1,1]){ctx.beginPath();ctx.moveTo(-6,s*14);ctx.quadraticCurveTo(-26,s*30,-44,s*18);ctx.quadraticCurveTo(-24,s*20,-8,s*8);ctx.fill();ci(8,s*8,4);ctx.fill()}
 ctx.fillStyle='#200';ci(9,-8,2);ctx.fill();ci(9,8,2);ctx.fill();ctx.restore();
 if(t>=hT){const e=Math.min(1,(t-hT)/.35);ctx.globalAlpha=pa*(1-e*.5);GLW(C,o.x,o.y,90+e*60);ctx.strokeStyle=A;ctx.lineWidth=6*(1-e)+1;ci(o.x,o.y,o.r+e*80);ctx.stroke();ctx.strokeStyle='#fff';ctx.lineWidth=3;ci(o.x,o.y,o.r+e*50);ctx.stroke()}};
/* crescent wave (Getsuga style): bright fill with white edge, dark waves get a red edge */
SIG.cres=F=>{const{a,b,o,t,hT,pa,col,k,ux,uy}=F,r=a.r||40,dark=lum(col)<90,E=a.alt||(dark?'#ff3355':'#ffffff');
 if(t<hT){for(let j=3;j>=0;j--){const kk=Math.max(0,k-j*.06),x=b.x+(o.x-b.x)*kk,y=b.y+(o.y-b.y)*kk;ctx.save();ctx.translate(x,y);ctx.rotate(Math.atan2(uy,ux));ctx.globalAlpha=1-j*.28;GLW(dark?E:col,0,0,r*1.8);
   ctx.beginPath();ctx.arc(-r*.3,0,r*1.05,-1.15,1.15);ctx.arc(-r*.62,0,r*.945,1.15,-1.15,true);ctx.closePath();ctx.fillStyle=dark?'#0a0a14':col;ctx.fill();ctx.strokeStyle=E;ctx.lineWidth=4;ctx.stroke();if(!dark){ctx.strokeStyle='#fff';ctx.lineWidth=1.5;ctx.stroke()}ctx.restore()}}
 else{const an=Math.atan2(uy,ux)+1.2,L=r*3.2,c=Math.cos(an)*L,s=Math.sin(an)*L;ctx.globalAlpha=pa;for(const[cc,w]of[[dark?E:col,18*pa+2],[E,6*pa+1],['#fff',2]]){ctx.strokeStyle=cc;ctx.lineWidth=w;ln(o.x-c,o.y-s,o.x+c,o.y+s)}GLW(dark?E:col,o.x,o.y,r*2)}};
/* black flames with a coloured rim (Amaterasu look) */
SIG.flames=F=>{const{o,t,hT,pa,col}=F,g=Math.min(1,t/hT*1.4);ctx.globalAlpha=pa;GLW(col,o.x,o.y,o.r*2.4*g);
 for(let i=0;i<16;i++){const an=i*2.4,rr=o.r*(.1+.9*((i*37)%10)/10)*.85,x=o.x+Math.cos(an+t)*rr,y=o.y+Math.sin(an+t)*rr*.7+o.r*.4,h=(26+(i%4)*12)*g*(.8+.2*Math.sin(t*14+i)),w=(8+(i%3)*3)*g,sw=Math.sin(t*9+i)*6;
  ctx.beginPath();ctx.moveTo(x-w,y);ctx.quadraticCurveTo(x-w*.5+sw,y-h*.5,x+sw*1.6,y-h);ctx.quadraticCurveTo(x+w*.5+sw,y-h*.5,x+w,y);ctx.closePath();ctx.fillStyle='#0b0410';ctx.fill();ctx.lineWidth=2.4;ctx.strokeStyle=col;ctx.stroke()}};
/* lightning: forked bolt with glow, white core, ground flash and ring */
SIG.bolt=F=>{const{o,t,hT,pa,col}=F,post=t>=hT,s=Math.floor(t*(post?30:12));
 const path=(sd,x0,y0,x1,y1,J)=>{const p=[[x0,y0]];for(let i=1;i<10;i++){const q=i/10;p.push([x0+(x1-x0)*q+Math.sin(sd*12.9+i*7.7)*J*(1-q*.3),y0+(y1-y0)*q])}p.push([x1,y1]);return p};
 const draw=(p,w,c)=>{ctx.strokeStyle=c;ctx.lineWidth=w;ctx.beginPath();p.forEach((v,i)=>i?ctx.lineTo(v[0],v[1]):ctx.moveTo(v[0],v[1]));ctx.stroke()};
 const main=path(s,o.x+Math.sin(s)*20,0,o.x,o.y,30);
 if(!post){ctx.globalAlpha=.55;draw(main,2,col);return}
 ctx.globalCompositeOperation='lighter';ctx.globalAlpha=pa*.6;draw(main,16*pa+4,col);ctx.globalCompositeOperation='source-over';ctx.globalAlpha=pa;draw(main,6*pa+1,'#fff');
 for(let k=0;k<3;k++){const q=main[2+k*2],f=path(s+k*5,q[0],q[1],q[0]+(k%2?1:-1)*(70+k*20),q[1]+110+k*30,24);ctx.globalAlpha=pa*.8;draw(f,3,col);draw(f,1.2,'#fff')}
 ctx.globalAlpha=pa;GLW(col,o.x,o.y,90);ctx.strokeStyle=col;ctx.lineWidth=4;ctx.globalAlpha=pa*.7;ctx.beginPath();ctx.ellipse(o.x,o.y+o.r*.6,30+(t-hT)*300,10+(t-hT)*100,0,0,TAU);ctx.stroke()};
/* meteor: lava rock with glowing cracks and a burning tail, crater shockwave */
SIG.meteor=F=>{const{a,o,t,hT,pa,col}=F,q=t<hT?t/hT:1,e=q*q,r=a.r||38,x=o.x+(1-e)*300,y=o.y-(1-e)*360;
 if(t<hT){ctx.globalAlpha=.3+q*.4;ctx.fillStyle='#000';ctx.beginPath();ctx.ellipse(o.x,o.y+o.r*.6,Math.max(1,r*e),Math.max(1,r*.35*e),0,0,TAU);ctx.fill();
  for(let j=0;j<9;j++){ctx.globalAlpha=.7-j*.07;ctx.fillStyle=j%2?col:'#ffd23f';ci(x+j*20,y-j*24,r*(.9-j*.08));ctx.fill()}
  ctx.globalAlpha=1;GLW(col,x,y,r*3);ctx.fillStyle='#2a1208';ctx.strokeStyle=col;ctx.lineWidth=3;ctx.beginPath();for(let i=0;i<10;i++){const an=i*TAU/10+t*2,rr=r*(.8+.25*Math.sin(i*4.7));ctx.lineTo(x+Math.cos(an)*rr,y+Math.sin(an)*rr)}ctx.closePath();ctx.fill();ctx.stroke();
  ctx.strokeStyle='#ffd23f';ctx.lineWidth=2;for(let i=0;i<4;i++){const an=i*1.7+t;ln(x+Math.cos(an)*r*.2,y+Math.sin(an)*r*.2,x+Math.cos(an)*r*.7,y+Math.sin(an)*r*.7)}}
 else{const e2=Math.min(1,(t-hT)/.4);ctx.globalAlpha=pa;GLW(col,o.x,o.y,100+e2*80);ctx.strokeStyle='#fff';ctx.lineWidth=6*(1-e2)+1;ctx.beginPath();ctx.ellipse(o.x,o.y+o.r*.5,30+e2*160,12+e2*60,0,0,TAU);ctx.stroke();ctx.strokeStyle=col;ctx.lineWidth=3;ctx.stroke();
  for(let i=0;i<8;i++){const an=i*TAU/8;ln(o.x+Math.cos(an)*30,o.y+Math.sin(an)*30,o.x+Math.cos(an)*(60+e2*90),o.y+Math.sin(an)*(60+e2*90))}}};
/* Rasengan: bright blue sphere with fast white spiral streaks */
SIG.rasen=F=>{const{b,o,t,hT,pa,ux,uy}=F,sx=b.x+ux*(b.r+18),sy=b.y+uy*(b.r+18),q=t<hT?Math.pow(t/hT,2):1,x=sx+(o.x-sx)*q,y=sy+(o.y-sy)*q,r=t<hT?17:17+(t-hT)*90;
 ctx.globalAlpha=pa;GLW('#6fd0ff',x,y,r*2.8);const g=ctx.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,'#ffffff');g.addColorStop(.5,'#9fe0ff');g.addColorStop(1,'#2a8cff');ctx.fillStyle=g;ci(x,y,r);ctx.fill();
 ctx.strokeStyle='#ffffff';for(let i=0;i<6;i++){ctx.lineWidth=2.2;ctx.globalAlpha=pa*(.95-i*.1);const an=t*30+i*1.05;ctx.beginPath();ctx.arc(x,y,r*(.3+i*.11),an,an+2.2);ctx.stroke()}
 ctx.globalAlpha=pa*.7;ctx.strokeStyle='#bfeaff';ctx.lineWidth=2;ci(x,y,r*1.12);ctx.stroke();for(let i=0;i<6;i++){const an=t*8+i*1.05;ln(x+Math.cos(an)*r*1.2,y+Math.sin(an)*r*1.2,x+Math.cos(an+.5)*r*1.7,y+Math.sin(an+.5)*r*1.7)}};
/* Chidori: crackling white-blue ball with branching sparks and a jagged trail */
SIG.chidori=F=>{const{b,o,t,hT,pa,px,py}=F,E=t<hT?[px,py]:[o.x,o.y];ctx.globalAlpha=pa;
 ctx.strokeStyle='#8fc8ff';ctx.lineWidth=2.5;ctx.beginPath();ctx.moveTo(b.x,b.y);for(let i=1;i<=8;i++){const q=i/8,j=Math.sin(Math.floor(t*50)*7.7+i*9.1)*16*(1-q*.4);ctx.lineTo(b.x+(E[0]-b.x)*q-(E[1]-b.y)*.0+j*.4,b.y+(E[1]-b.y)*q+j)}ctx.stroke();
 GLW('#9fd4ff',E[0],E[1],50);const g=ctx.createRadialGradient(E[0],E[1],0,E[0],E[1],14);g.addColorStop(0,'#fff');g.addColorStop(1,'#6fb8ff');ctx.fillStyle=g;ci(E[0],E[1],14);ctx.fill();
 for(let m=0;m<9;m++){let x=E[0],y=E[1],an=R()*TAU;ctx.strokeStyle=m%3?'#bfe4ff':'#fff';ctx.lineWidth=m%3?1.8:3;ctx.beginPath();ctx.moveTo(x,y);for(let j=0;j<4;j++){an+=(R()-.5)*1.4;x+=Math.cos(an)*13;y+=Math.sin(an)*13;ctx.lineTo(x,y)}ctx.stroke()}};
/* per-move colour corrections from the source anime */
const fix=(n,i,p)=>{const t=D.find(x=>x.name===n);if(!t)return;for(const L of[t])if(L&&L.ab){const s=L.ab.filter(x=>x.t==='strike');if(s[i])Object.assign(s[i],p)}};
fix('CROW',0,{col:'#ff5a3a'});
const bk=D.find(x=>x.name==='HOLLOW');if(bk&&bk.f2){const s=bk.f2.ab.filter(x=>x.t==='strike');if(s[1])Object.assign(s[1],{col:'#101018',alt:'#ff3355'});if(s[0])Object.assign(s[0],{alt:'#ff3355'})}
}


