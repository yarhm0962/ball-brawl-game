/* ===== ELEMENT SYSTEM + COMBAT FEEL: every fighter gets an element, aura, windup, hit particles, smarter movement, wall slams, cinematic bars ===== */
{
const hr=(i,q)=>{const x=Math.sin(i*127.1+q*311.7)*43758.5453;return x-Math.floor(x)};
const hsl=c=>{if(typeof c!=='string'||c[0]!=='#')return[0,0,.8];c=c.slice(1);if(c.length===3)c=c.split('').map(x=>x+x).join('');const r=parseInt(c.slice(0,2),16)/255,g=parseInt(c.slice(2,4),16)/255,b=parseInt(c.slice(4,6),16)/255,mx=Math.max(r,g,b),mn=Math.min(r,g,b),l=(mx+mn)/2,d=mx-mn;let h=0;if(d){h=mx===r?((g-b)/d)%6:mx===g?(b-r)/d+2:(r-g)/d+4;h*=60;if(h<0)h+=360}return[h,d?d/(1-Math.abs(2*l-1)):0,l]};
const ELM=(col,sty)=>{if(/bolt|kirin|zig|chidori|clap|zap/.test(sty||''))return'volt';if(/flames|dragon|tiger/.test(sty||''))return'fire';if(/spikes/.test(sty||''))return'ice';const[h,s,l]=hsl(col);if(s<.18)return l>.55?'light':'dark';if(l<.2)return'dark';if(h<48||h>345)return'fire';if(h<68)return'volt';if(h<165)return'nature';if(h<200)return'ice';if(h<252)return'water';if(h<315)return'dark';return'spirit'};
const elOf=f=>f._el||(f._el=ELM(f.a.col||f.b.t.main,f.a.sty));
const bEl=b=>b._el||(b._el=ELM(b.t.main,''));
const tri=(x,y,ang,len,w)=>{ctx.beginPath();ctx.moveTo(x+Math.cos(ang)*len,y+Math.sin(ang)*len);ctx.lineTo(x+Math.cos(ang+1.57)*w,y+Math.sin(ang+1.57)*w);ctx.lineTo(x+Math.cos(ang-1.57)*w,y+Math.sin(ang-1.57)*w);ctx.closePath()};
const jag=(x,y,ang,len,seed,n=6,j=.9)=>{ctx.beginPath();ctx.moveTo(x,y);for(let i=1;i<=n;i++){ang+=(hr(i,seed)-.5)*j;x+=Math.cos(ang)*len/n;y+=Math.sin(ang)*len/n;ctx.lineTo(x,y)}ctx.stroke()};
/* element visuals while charging and on impact */
const elemFx=f=>{const a=f.a,b=f.b,o=f.o,t=f.t,hT=f.hT,n=a.hits||1,c=a.col||b.t.main,lt=b.t.light||'#fff',el=elOf(f);
 ctx.save();ctx.globalCompositeOperation='lighter';ctx.lineCap='round';ctx.lineJoin='round';
 if(t<hT){const k=Math.max(0,Math.min(1,t/hT)),x=b.x,y=b.y,r=b.r;
  if(el==='fire'){for(let i=0;i<11;i++){const px=x+(hr(i,1)-.5)*r*2.6,h=r*(1+k*2.4)*(.5+hr(i,2)),sw=Math.sin(t*9+i)*r*.35,by=y+r*.9;ctx.fillStyle=i%2?c:lt;ctx.globalAlpha=.3+k*.3;ctx.beginPath();ctx.moveTo(px-r*.28,by);ctx.quadraticCurveTo(px-r*.2+sw,by-h*.6,px+sw*1.4,by-h);ctx.quadraticCurveTo(px+r*.2+sw,by-h*.6,px+r*.28,by);ctx.fill()}}
  else if(el==='volt'){const q=Math.floor(t*28);ctx.lineWidth=2;for(let i=0;i<6;i++){const an=hr(i,q)*TAU,L=r*(1.8+k*2.6);ctx.strokeStyle=c;ctx.globalAlpha=.55;ctx.lineWidth=5;jag(x,y,an,L,q+i);ctx.strokeStyle='#fff';ctx.globalAlpha=.9;ctx.lineWidth=1.8;jag(x,y,an,L,q+i)}}
  else if(el==='ice'){for(let i=0;i<7;i++){const an=t*2.4+i*TAU/7,rr=r*(1.7+k*.9),px=x+Math.cos(an)*rr,py=y+Math.sin(an)*rr,z=6+k*7;ctx.fillStyle=lt;ctx.strokeStyle=c;ctx.lineWidth=2;ctx.globalAlpha=.75;ctx.beginPath();ctx.moveTo(px,py-z*1.5);ctx.lineTo(px+z*.7,py);ctx.lineTo(px,py+z*1.5);ctx.lineTo(px-z*.7,py);ctx.closePath();ctx.fill();ctx.stroke()}}
  else if(el==='dark'){for(let i=0;i<4;i++){ctx.strokeStyle=i%2?c:lt;ctx.lineWidth=5-i;ctx.globalAlpha=.55;ctx.beginPath();ctx.arc(x,y,r*(1.5+i*.45+k*.5),t*(2.2+i*.6)+i*1.7,t*(2.2+i*.6)+i*1.7+2.1);ctx.stroke()}}
  else if(el==='nature'){ctx.fillStyle=c;for(let i=0;i<10;i++){const ph=(t*.9+hr(i,3))%1,an=hr(i,4)*TAU+t*1.6,rr=r*(1.2+hr(i,5)*1.6);ctx.globalAlpha=(1-ph)*.8;ctx.beginPath();ctx.ellipse(x+Math.cos(an)*rr,y+Math.sin(an)*rr-ph*r*2.5,6,2.6,an,0,TAU);ctx.fill()}}
  else if(el==='water'){for(let i=0;i<3;i++){const ph=(t*1.5+i/3)%1;ctx.strokeStyle=i%2?lt:c;ctx.lineWidth=3*(1-ph)+1;ctx.globalAlpha=(1-ph)*.8;ci(x,y,r*(1+ph*3.2));ctx.stroke()}}
  else if(el==='light'){ctx.fillStyle='#fff';for(let i=0;i<10;i++){const an=t*1.3+i*TAU/10;ctx.globalAlpha=.35+k*.35;tri(x,y,an,r*(2.6+k*3.2)*(i%2?.6:1),3+k*3);ctx.fill()}}
  else{for(let i=0;i<9;i++){const ph=(t*1.1+hr(i,6))%1,an=hr(i,7)*TAU;ctx.fillStyle=i%2?c:lt;ctx.globalAlpha=(1-ph)*.8;const px=x+Math.cos(an)*r*(1.2+ph*1.4),py=y+Math.sin(an)*r*(1.2+ph*1.4)-ph*r;ctx.beginPath();ctx.arc(px,py,3.5*(1-ph)+1,0,TAU);ctx.fill()}}}
 else if(f.h>=1){const last=Math.min(n,f.h),u=t-(hT+(last-1)*(a.gap||0));
  if(u>=0&&u<.5&&(n<4||last%3===1)){const e=u/.5,al=1-e,x=o.x,y=o.y,r=o.r,sc=n>=4?.6:1;ctx.globalAlpha=al;
   if(el==='fire'){for(let i=0;i<8;i++){const an=-1.57+(i-3.5)*.32,L=r*(1.6+hr(i,1)*1.6)*sc*(.4+e);ctx.fillStyle=i%2?c:'#fff';ctx.globalAlpha=al*.7;tri(x+Math.cos(an)*r*.6,y+Math.sin(an)*r*.6,an,L,r*.28);ctx.fill()}}
   else if(el==='volt'){ctx.strokeStyle=c;ctx.lineWidth=5*al+1;for(let i=0;i<5;i++)jag(x,y,hr(i,last)*TAU,r*(2.2+e*2.6)*sc,i+last*3,7);ctx.strokeStyle='#fff';ctx.lineWidth=2*al+.5;for(let i=0;i<5;i++)jag(x,y,hr(i,last)*TAU,r*(2.2+e*2.6)*sc,i+last*3,7)}
   else if(el==='ice'){for(let i=0;i<12;i++){const an=i*TAU/12+hr(last,2),L=r*(1.4+hr(i,3)*1.7)*(.4+e*1.1)*sc;ctx.fillStyle=i%2?'#fff':c;ctx.globalAlpha=al*.85;tri(x+Math.cos(an)*r*.8,y+Math.sin(an)*r*.8,an,L,r*.2);ctx.fill()}}
   else if(el==='dark'){ctx.globalCompositeOperation='source-over';ctx.globalAlpha=al*.55;ctx.fillStyle='#05000c';ci(x,y,r*(2.4-e*1.2)*sc);ctx.fill();ctx.globalCompositeOperation='lighter';ctx.strokeStyle=c;ctx.lineWidth=4*al+1;ctx.globalAlpha=al;ci(x,y,r*(2.6-e*1.4)*sc);ctx.stroke();for(let i=0;i<6;i++){const an=i*TAU/6+e*2;ctx.globalAlpha=al*.8;ctx.lineWidth=3;ctx.beginPath();ctx.arc(x,y,r*(1.4+e),an,an+.9);ctx.stroke()}}
   else if(el==='light'){ctx.fillStyle='#fff';ctx.globalAlpha=al*.9;const L=r*(5+pwr(a)*4)*(.5+e*.6);tri(x,y,0,L,3.5*al+1);ctx.fill();tri(x,y,Math.PI,L,3.5*al+1);ctx.fill();tri(x,y,1.57,L*.7,3*al+1);ctx.fill();tri(x,y,-1.57,L*.7,3*al+1);ctx.fill()}
   else if(el==='water'){ctx.strokeStyle=lt;ctx.lineWidth=3*al+1;for(let i=0;i<9;i++){const an=-1.57+(i-4)*.36,L=r*(1.3+e*2.2+hr(i,4))*sc;ctx.beginPath();ctx.arc(x+Math.cos(an)*L,y+Math.sin(an)*L,3+hr(i,5)*3,0,TAU);ctx.stroke()}}
   else if(el==='nature'){ctx.fillStyle=c;for(let i=0;i<12;i++){const an=i*TAU/12+hr(last,8),L=r*(1.2+e*2.8)*sc;ctx.globalAlpha=al*.85;ctx.beginPath();ctx.ellipse(x+Math.cos(an)*L,y+Math.sin(an)*L,8,3,an,0,TAU);ctx.fill()}}
   else{ctx.fillStyle=lt;for(let i=0;i<10;i++){const an=i*TAU/10,L=r*(1.2+e*2.4)*sc;ctx.globalAlpha=al*.8;ci(x+Math.cos(an)*L,y+Math.sin(an)*L,3);ctx.fill()}}}}
 ctx.restore()};
const pwr=a=>Math.min(1,(a.dmg||10)/40);
const dA=drawFx;drawFx=function(f){dA(f);try{elemFx(f)}catch(e){}};
/* element particles on hit */
const sh1=strikeHit;strikeHit=function(f){sh1(f);try{const a=f.a,o=f.o,n=a.hits||1;if(!(n<4||f.h===1||f.h%4===0))return;const el=ELM(a.col||f.b.t.main,a.sty),c=a.col||f.b.t.main,lt=f.b.t.light||'#fff',k=n>=4?.5:1;
 if(el==='fire'){em(o.x,o.y,c,Math.round(12*k),380,-1.57,1.1);em(o.x,o.y,'#ffd23f',Math.round(8*k),260,-1.57,1.4)}
 else if(el==='ice'){em(o.x,o.y,'#fff',Math.round(14*k),520,0,3.14);em(o.x,o.y,c,Math.round(8*k),300,0,3.14)}
 else if(el==='volt'){for(let i=0;i<Math.max(1,Math.round(3*k));i++){const q=R()*TAU,L=60+R()*90;bolt(o.x,o.y,o.x+Math.cos(q)*L,o.y+Math.sin(q)*L,i%2?'#fff':c)}em(o.x,o.y,'#fff',Math.round(8*k),420,0,3.14)}
 else if(el==='dark'){em(o.x,o.y,c,Math.round(14*k),220,0,3.14);em(o.x,o.y,lt,Math.round(5*k),360,0,3.14)}
 else if(el==='nature'){em(o.x,o.y,c,Math.round(12*k),300,-1.57,1.3)}
 else if(el==='water'){em(o.x,o.y,lt,Math.round(14*k),360,-1.57,1.6);em(o.x,o.y,c,Math.round(6*k),240,-1.57,1.6)}
 else if(el==='light'){em(o.x,o.y,'#fff',Math.round(12*k),480,0,3.14);if(f.h===1)wave(o.x,o.y,150,c,.35)}
 else em(o.x,o.y,c,Math.round(10*k),340,0,3.14)}catch(e){}};
/* aura, smarter movement by fighter type, wall slams, cinematic bars */
const MELEE=b=>b._mel!==undefined?b._mel:(b._mel=b.t.ab.some(a=>a.t==='strike'&&(a.tp||/punch|gomu|claws|flurry|muda|ora|hokuto|detroit|cut|slam/.test(a.sty||''))));
const st2=step;step=function(dt){
 if(state==='play'){for(const b of balls){if(b.hp<=0)continue;const o=balls[1-b.side],s=b.s;b._pv=Math.hypot(b.vx,b.vy);b._mel=undefined;
  const el=bEl(b),r=b.r;
  if(el==='fire'){if(R()<dt*16)em(b.x+(R()-.5)*r*1.6,b.y+r*.5,b.t.main,1,120,-1.57,.5)}
  else if(el==='ice'){if(R()<dt*10)em(b.x+(R()-.5)*r*2.4,b.y-r,'#fff',1,45,1.57,.8)}
  else if(el==='volt'){if(R()<dt*9)em(b.x+(R()-.5)*r*2,b.y+(R()-.5)*r*2,'#fff6a0',1,250,R()*TAU,3.14)}
  else if(el==='dark'){if(R()<dt*10)em(b.x+(R()-.5)*r*2,b.y+r*.4,b.t.main,1,70,-1.57,.7)}
  else if(el==='nature'){if(R()<dt*8)em(b.x+(R()-.5)*r*2.4,b.y-r*.4,b.t.light,1,60,-.4,1.2)}
  else if(el==='water'){if(R()<dt*9)em(b.x+(R()-.5)*r*2,b.y+r*.7,b.t.light,1,80,-1.57,.5)}
  else if(R()<dt*9)em(b.x+(R()-.5)*r*2.4,b.y+(R()-.5)*r*2.4,b.t.light,1,40,-1.57,3.14);
  if(!(s.stun>0||s.freeze>0)){const dx=o.x-b.x,dy=o.y-b.y,d=Math.hypot(dx,dy)||1,ux=dx/d,uy=dy/d,rng=b.r+o.r;let K=0;
   if(MELEE(b)){if(d>rng+130)K=300}else{if(d<230)K=-260;else if(d>470)K=140}
   if(K){b.vx+=ux*K*dt;b.vy+=uy*K*dt}}}}
 st2(dt);
 if(state==='play')for(const b of balls){if(b.hp<=0||!(b._pv>720))continue;const wl=b.x<=b.r+1||b.x>=W-b.r-1||b.y<=b.r+1||b.y>=H-b.r-1;if(wl&&el-(b._sl||-9)>.6){b._sl=el;const o=balls[1-b.side];hurt(b,5,o);pop(b,'WALL SLAM!','#ffd23f',16);wave(b.x,b.y,130,'#fff',.35);fx(b.x,b.y,'#fff',18,320);burst(b.x,b.y,'#ffd23f',60,1);shake=Math.max(shake,16);hs=Math.max(hs,.05)}}};
const rd2=render;render=function(){rd2();if(typeof cut!=='undefined'&&cut&&cut.l>0){const k=Math.min(1,(cut.m-cut.l)*9,cut.l*9),h=H*.085*Math.max(0,k);if(h>0){ctx.save();ctx.setTransform(DPR,0,0,DPR,0,0);ctx.globalAlpha=1;ctx.fillStyle='#000';ctx.fillRect(0,0,W,h);ctx.fillRect(0,H-h,W,h);ctx.fillStyle=cut.col||'#fff';ctx.globalAlpha=.8;ctx.fillRect(0,h-2,W,2);ctx.fillRect(0,H-h,W,2);ctx.restore()}}};
}

