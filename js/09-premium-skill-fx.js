/* ===== PREMIUM SKILL FX: charge-ups, lock-on, anime impact stars, slashes, combo counter, projectile cores ===== */
{
const hr=(i,q)=>{const x=Math.sin(i*127.1+q*311.7)*43758.5453;return x-Math.floor(x)};
const star=(x,y,r0,r1,n,rot)=>{ctx.beginPath();for(let i=0;i<n*2;i++){const a=rot+i*Math.PI/n,r=i%2?r0:r1;ctx.lineTo(x+Math.cos(a)*r,y+Math.sin(a)*r)}ctx.closePath()};
const SLASH=/^(cut|cres|xcut|slash|sai)$/;
const pfx=f=>{const a=f.a,b=f.b,o=f.o,t=f.t,hT=f.hT,n=a.hits||1,c=a.col||b.t.main,lt=b.t.light||'#fff',pw=Math.min(1,(a.dmg||10)/40),big=(a.dmg>=28)||a.ult;
 ctx.save();ctx.globalCompositeOperation='lighter';ctx.lineCap='round';ctx.lineJoin='round';
 if(t<hT){const k=Math.max(0,Math.min(1,t/hT)),x=b.x,y=b.y,R0=b.r;
  GLW(c,x,y,R0*(2.2+k*3+Math.sin(t*38)*.25));
  ctx.strokeStyle=c;ctx.lineWidth=1.8;
  for(let i=0;i<18;i++){const ph=(t*2.4+hr(i,1))%1,an=hr(i,2)*TAU,d0=R0*(6-ph*5),d1=d0+R0*1.5*(1-ph);ctx.globalAlpha=(1-ph)*(.25+k*.6);ln(x+Math.cos(an)*d0,y+Math.sin(an)*d0,x+Math.cos(an)*d1,y+Math.sin(an)*d1)}
  ctx.setLineDash([7,9]);ctx.lineDashOffset=-t*110;ctx.strokeStyle=lt;ctx.lineWidth=2;ctx.globalAlpha=.25+k*.5;ci(x,y,R0*(1.8+k*1.2));ctx.stroke();ctx.setLineDash([]);
  ctx.strokeStyle=c;ctx.lineWidth=3;ctx.globalAlpha=.75;ci(x,y,R0*(1.25+k*.55));ctx.stroke();
  ctx.fillStyle=lt;ctx.globalAlpha=.7;for(let i=0;i<8;i++){const an=t*3.2+i*TAU/8,rr=R0*(2.3+k),px=x+Math.cos(an)*rr,py=y+Math.sin(an)*rr;ctx.beginPath();ctx.moveTo(px+Math.cos(an)*8,py+Math.sin(an)*8);ctx.lineTo(px+Math.cos(an+2.4)*5,py+Math.sin(an+2.4)*5);ctx.lineTo(px+Math.cos(an-2.4)*5,py+Math.sin(an-2.4)*5);ctx.closePath();ctx.fill()}
  if(big){const g=ctx.createLinearGradient(0,y-R0*8,0,y+R0);g.addColorStop(0,'#000');g.addColorStop(.65,c);g.addColorStop(1,'#000');ctx.fillStyle=g;ctx.globalAlpha=.18+k*.4;ctx.fillRect(x-R0*1.5,y-R0*8,R0*3,R0*9);ctx.strokeStyle='#fff';ctx.lineWidth=2;for(let i=0;i<5;i++){const px=x+(hr(i,9)-.5)*R0*2.4,ph=(t*1.8+hr(i,4))%1;ctx.globalAlpha=(1-ph)*.7*k;ln(px,y+R0-ph*R0*8,px,y+R0-ph*R0*8-R0*1.6)}}
  if(pw>.4){const rr=o.r+34-k*18,rot=t*2.2;ctx.strokeStyle=lt;ctx.lineWidth=3;ctx.globalAlpha=.3+k*.6;for(let i=0;i<4;i++){const an=rot+i*Math.PI/2;ctx.beginPath();ctx.arc(o.x,o.y,rr,an,an+.5);ctx.stroke()}ctx.globalAlpha=.25+k*.5;ci(o.x,o.y,2.5);ctx.stroke()}}
 else if(f.h>=1){const last=Math.min(n,f.h),u=t-(hT+(last-1)*(a.gap||0));
  if(u>=0&&u<.45){const e=u/.45,al=1-e,x=o.x,y=o.y,sm=n>=4?.55:1;
   ctx.fillStyle='#fff';ctx.globalAlpha=al*.9;star(x,y,o.r*.45,o.r*(1.3+pw*1.5)*sm*(.6+e*.7),10,hr(last,3)*TAU);ctx.fill();
   ctx.fillStyle=c;ctx.globalAlpha=al*.65;star(x,y,o.r*.7,o.r*(2.1+pw*2)*sm*(.5+e),8,hr(last,5)*TAU);ctx.fill();
   GLW(c,x,y,o.r*(3+pw*3)*(1-e*.45));
   ctx.strokeStyle='#fff';ctx.globalAlpha=al;ctx.lineWidth=4*al+1;ci(x,y,o.r+e*(55+pw*80));ctx.stroke();ctx.strokeStyle=c;ctx.lineWidth=3*al+.5;ci(x,y,o.r+e*(35+pw*50));ctx.stroke();
   if(n<4||big){ctx.strokeStyle=lt;ctx.lineWidth=2;ctx.globalAlpha=al*.85;for(let i=0;i<8;i++){let px=x,py=y,an=hr(i+last,6)*TAU;ctx.beginPath();ctx.moveTo(px,py);const L=o.r*(1.2+e*3.2+pw*2);for(let j=1;j<=4;j++){an+=(hr(i*7+j,last)-.5)*.9;px+=Math.cos(an)*L/4;py+=Math.sin(an)*L/4;ctx.lineTo(px,py)}ctx.stroke()}}
   if(SLASH.test(a.sty)||a.sword||a.fm==='slash'){const an=hr(last,7)*1.2-.6-.6,L=o.r*(4+e*2);ctx.globalAlpha=al;ctx.strokeStyle=c;ctx.lineWidth=14*al+2;ln(x-Math.cos(an)*L,y-Math.sin(an)*L,x+Math.cos(an)*L,y+Math.sin(an)*L);ctx.strokeStyle='#fff';ctx.lineWidth=5*al+1;ln(x-Math.cos(an)*L,y-Math.sin(an)*L,x+Math.cos(an)*L,y+Math.sin(an)*L)}}}
 ctx.restore();
 if(n>=3&&f.h>=2&&t<f.tl+.5){const al=Math.min(1,(f.tl+.5-t)*3),z=16+Math.min(f.h,24)*.9,x=Math.min(W-60,o.x+o.r+34),y=Math.max(40,o.y-o.r-16);ctx.save();ctx.globalAlpha=al;ctx.font='900 italic '+z+'px "Trebuchet MS",sans-serif';ctx.textAlign='center';ctx.lineJoin='round';ctx.lineWidth=6;ctx.strokeStyle='#000';ctx.fillStyle=f.h%2?'#fff':c;ctx.translate(x,y);ctx.rotate(-.12);ctx.strokeText(f.h+' HITS',0,0);ctx.fillText(f.h+' HITS',0,0);ctx.restore()}};
const d0=drawFx;drawFx=function(f){d0(f);try{pfx(f)}catch(e){}};
/* projectile cores: white-hot centre, glow halo, tapered streak */
const projFX=()=>{ctx.save();ctx.globalCompositeOperation='lighter';ctx.lineCap='round';for(const p of pr){const a=p.a,c=a.col,sp=Math.hypot(p.vx,p.vy)||1,ux=p.vx/sp,uy=p.vy/sp,r=a.r||8;GLW(c,p.x,p.y,r*3.6);const g=ctx.createLinearGradient(p.x,p.y,p.x-ux*r*9,p.y-uy*r*9);g.addColorStop(0,c);g.addColorStop(1,'#000');ctx.strokeStyle=g;ctx.globalAlpha=.85;ctx.lineWidth=r*1.4;ln(p.x,p.y,p.x-ux*r*9,p.y-uy*r*9);ctx.strokeStyle='#fff';ctx.lineWidth=r*.5;ctx.globalAlpha=.9;ln(p.x,p.y,p.x-ux*r*4,p.y-uy*r*4);ctx.fillStyle='#fff';ctx.globalAlpha=.95;ci(p.x,p.y,r*.55);ctx.fill()}ctx.restore()};
const db0=drawBall;drawBall=function(b){if(b===balls[0]){try{projFX()}catch(e){}}db0(b)};
/* coloured edge flash on heavy hits + crash-proof loop */
const rd1=render;render=function(){try{rd1()}catch(e){try{ctx.restore();ctx.restore();ctx.restore()}catch(_){}ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over'}
 if(SLN.l>0&&SLN.big){const k=Math.max(0,SLN.l/SLN.m);ctx.save();ctx.setTransform(DPR,0,0,DPR,0,0);ctx.globalCompositeOperation='lighter';const g=ctx.createRadialGradient(W/2,H/2,Math.min(W,H)*.3,W/2,H/2,Math.hypot(W,H)/2);g.addColorStop(0,'#000');g.addColorStop(1,SLN.c);ctx.globalAlpha=k*.4;ctx.fillStyle=g;ctx.fillRect(0,0,W,H);ctx.restore()}};
const st1=step;step=function(dt){try{st1(dt)}catch(e){fxs.length=0;qd.length=0}};
}

