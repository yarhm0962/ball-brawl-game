/* ===== v3.2.0 COSMIC GAROU - Cosmic Fear Mode: transformation cinematic, aura, ultimate cast-in =====
   TRANSFORMATION (drawn behind BBAN.tcine / in front BBAN.tfront the body, k = 0..1 over the 1.7 s cinematic)
     .00-.30  the world dims, stars come out, a pale shaft of light falls on him from above and a star chart starts to draw itself round him
     .30-.72  cosmic cracks split the ground, rubble floats, black flame climbs from his shoulders, violet rings roll out, ghost arms unfurl
     .72-1.0  white flash, the hair flares, his eyes and grin ignite, one huge ring, the star chart wraps his body
   AURA    black flame with a cream rim-light and violet streaks, orbiting stars, a ground ripple and a slow pulse of radiation
   ULT CAST-IN (BBCINE template 'garou'): water vortex for the base form, a star-lit void with a glaring face for Cosmic Garou
   Nothing here touches gameplay; every draw is wrapped in try/catch. */
(()=>{
const A=window.BBAPI,N=window.BBAN,C=window.BBCINE,G_=window.BBGAROU;if(!A||!N||!G_||!G_.PAL)return;
const TAU=Math.PI*2,VW=800,VH=400,GY=A.GY||335;
const {isG,PAL}=G_;
const R=(i,q)=>{const x=Math.sin(i*127.1+q*311.7)*43758.5453;return x-Math.floor(x)};
const sm=x=>x<0?0:x>1?1:x*x*(3-2*x);
const P=PAL(1),CRM='#ffe9c8';
const blend=(cx,on)=>{cx.globalCompositeOperation=on?'lighter':'source-over'};
const glow=(cx,x,y,r,c,a)=>{const g=cx.createRadialGradient(x,y,0,x,y,Math.max(1,r));g.addColorStop(0,c);g.addColorStop(1,'rgba(0,0,0,0)');cx.globalAlpha=a;cx.fillStyle=g;cx.beginPath();cx.arc(x,y,Math.max(1,r),0,TAU);cx.fill();cx.globalAlpha=1};

/* ---------- the face that ignites in the flash: slanted white eyes + wide grin, drawn over the head ---------- */
function face(cx,X,Y,r,a){const s=r/28*.82;cx.save();cx.translate(X,Y);cx.scale(s,s);blend(cx,1);
 for(const sd of[-1,1]){glow(cx,sd*9.5,-2.5,22,'#ffffff',.9*a)}
 blend(cx,0);cx.globalAlpha=a;cx.fillStyle='#fff';for(const sd of[-1,1]){const ex=sd*9.5,ey=-2.5;cx.beginPath();cx.moveTo(ex-sd*7.5,ey-3);cx.quadraticCurveTo(ex,ey-6,ex+sd*8,ey+2.4);cx.quadraticCurveTo(ex+sd,ey+4.2,ex-sd*7.5,ey-3);cx.closePath();cx.fill()}
 cx.beginPath();cx.moveTo(-16,8.5);cx.quadraticCurveTo(0,29,16,8.5);cx.quadraticCurveTo(0,15.5,-16,8.5);cx.closePath();cx.fill();cx.restore();cx.globalAlpha=1}

/* ---------- transformation: behind the body ---------- */
function back(cx,f,k){const t=performance.now()/1000,X=f.x,Y=f.y-f.r,r=f.r;cx.save();cx.lineCap='round';cx.lineJoin='round';
 /* dimming + stars */
 const dim=sm(k/.2)*(1-sm((k-.9)/.1));cx.globalAlpha=.62*dim;cx.fillStyle='#05021a';cx.fillRect(-80,-80,VW+160,VH+160);
 G_.stars(cx,t,dim,70);
 /* pale shaft of light from above (the moment it touches him) */
 const sh=sm((k-.04)/.12)*(1-sm((k-.42)/.18));if(sh>0){blend(cx,1);const g=cx.createLinearGradient(X-44,0,X+44,0);g.addColorStop(0,'rgba(220,210,255,0)');g.addColorStop(.5,'rgba(255,250,235,'+(.75*sh)+')');g.addColorStop(1,'rgba(220,210,255,0)');cx.fillStyle=g;cx.fillRect(X-44,-40,88,Y+60);blend(cx,0)}
 /* the star chart drawing itself round him */
 const cs=sm(k/.5)*(1-sm((k-.9)/.1));if(cs>0){cx.save();cx.translate(X,Y-20);cx.rotate(k*.5);const sc=70+cs*110;blend(cx,1);cx.strokeStyle=CRM;cx.lineWidth=2.2;cx.globalAlpha=.9*cs;cx.beginPath();
  const lim=Math.floor(G_.CLN.length*Math.min(1,k*2.2));for(let i=0;i<lim;i++){const l=G_.CLN[i];cx.moveTo(G_.CMAP[l[0]][0]*sc,G_.CMAP[l[0]][1]*sc);cx.lineTo(G_.CMAP[l[1]][0]*sc,G_.CMAP[l[1]][1]*sc)}cx.stroke();
  cx.fillStyle='#fff';for(const p of G_.CMAP){cx.beginPath();cx.arc(p[0]*sc,p[1]*sc,3.6,0,TAU);cx.fill()}cx.restore();blend(cx,0)}
 /* cracks + rubble */
 const g1=Math.min(1,Math.max(0,(k-.28)*4));if(g1>0){G_.cracks(cx,X,g1,1-sm((k-.9)/.1),P,340,13);
  for(let i=0;i<18;i++){const lift=sm((k-.3)*1.8)*(30+R(i,7)*160),rx=X+(R(i,9)-.5)*400*(.5+k),ry=GY-6-lift-Math.sin((t*.5+R(i,8))*TAU)*5;G_.rock(cx,rx,ry,4+R(i,10)*9,t*(R(i,11)-.5)*3+i,1-sm((k-.9)/.1),'#2a1a4a',CRM)}}
 /* black flame column with a cream rim, climbing from the shoulders */
 const fl=sm((k-.3)/.2)*(1-sm((k-.82)/.14));if(fl>0){for(let i=0;i<9;i++){const sd=(i/8)*2-1,bx=X+sd*r*1.15,h=(r*3.2+R(i,2)*r*2.6)*fl*(1-Math.abs(sd)*.3),sw=Math.sin(t*9+i*1.9)*r*.3;
   cx.beginPath();cx.moveTo(bx-r*.38,Y+r*.9);cx.quadraticCurveTo(bx-r*.25+sw,Y-h*.45,bx+sw*1.6,Y-h);cx.quadraticCurveTo(bx+r*.25+sw,Y-h*.45,bx+r*.38,Y+r*.9);cx.closePath();
   cx.fillStyle='rgba(8,4,20,.88)';cx.globalAlpha=fl;cx.fill();cx.strokeStyle=CRM;cx.lineWidth=2;cx.globalAlpha=.8*fl;cx.stroke();
   blend(cx,1);cx.strokeStyle=P.a;cx.lineWidth=2;cx.globalAlpha=.7*fl;cx.beginPath();cx.moveTo(bx+sw*.3,Y+r*.4);cx.quadraticCurveTo(bx+sw,Y-h*.45,bx+sw*1.5,Y-h*.85);cx.stroke();blend(cx,0)}}
 /* rings and spare arms */
 blend(cx,1);for(let i=0;i<4;i++){const kk=k*1.3-.3-i*.1;if(kk<=0||kk>=1)continue;cx.globalAlpha=(1-kk)*.8;cx.strokeStyle=i%2?P.b:P.a;cx.lineWidth=9*(1-kk)+1.5;cx.beginPath();cx.ellipse(X,GY-2,40+kk*420,(40+kk*420)*.17,0,0,TAU);cx.stroke();cx.strokeStyle='#fff';cx.lineWidth=2*(1-kk)+.6;cx.stroke()}blend(cx,0);
 const ar=sm((k-.45)/.25)*(1-sm((k-.9)/.1));if(ar>0)G_.ghostArms(cx,X,Y,ar,t,P,ar);
 /* the flash and the last huge ring */
 const fk=(k-.72)/.28;if(fk>0&&fk<1){blend(cx,1);cx.globalAlpha=Math.max(0,1-fk*2.4);cx.fillStyle='#fff';cx.fillRect(-80,-80,VW+160,VH+160);cx.globalAlpha=(1-fk)*.95;cx.strokeStyle='#fff';cx.lineWidth=15*(1-fk)+1;cx.beginPath();cx.arc(X,Y,30+fk*560,0,TAU);cx.stroke();cx.strokeStyle=P.a;cx.lineWidth=7*(1-fk)+1;cx.beginPath();cx.arc(X,Y,20+fk*430,0,TAU);cx.stroke();
  for(let i=0;i<18;i++){const an=i*TAU/18+.2,L0=r*1.2,L1=r*(3+R(i,3)*7)*fk*2;cx.globalAlpha=(1-fk)*.8;cx.strokeStyle=i%2?'#fff':P.b;cx.lineWidth=3.4;cx.beginPath();cx.moveTo(X+Math.cos(an)*L0,Y+Math.sin(an)*L0);cx.lineTo(X+Math.cos(an)*(L0+L1),Y+Math.sin(an)*(L0+L1));cx.stroke()}blend(cx,0)}
 cx.restore();cx.globalAlpha=1}

/* ---------- transformation: in front of the body ---------- */
function front(cx,f,k){const t=performance.now()/1000,X=f.x,Y=f.y-f.r,r=f.r;cx.save();blend(cx,1);
 /* cosmic energy gathering on him before the burst */
 const g=Math.min(1,k*1.8)*(1-sm((k-.74)/.08));for(let i=0;i<30;i++){const ph=(t*1.5+R(i,1))%1,an=R(i,2)*TAU+t*2,d=(1-ph)*r*4.5+r*.6;cx.globalAlpha=g*ph*.9;cx.fillStyle=i%3?P.b:'#fff';cx.fillRect(X+Math.cos(an)*d-1.5,Y+Math.sin(an)*d*.8-1.5,3,3)}
 /* eyes and grin ignite in the flash and stay lit as it fades */
 const fa=sm((k-.7)/.06)*(1-sm((k-.97)/.03));if(fa>0){blend(cx,1);for(const sd of[-1,1])glow(cx,X+sd*9.5*r/28*.82,Y-2.5*r/28*.82,r*.9,'#ffffff',.9*fa);cx.globalAlpha=fa*.8;cx.strokeStyle='#fff';cx.lineWidth=2.4;for(let i=0;i<2;i++){const sd=i?1:-1,ex=X+sd*9.5*r/28*.82,ey=Y-2.5*r/28*.82,L=r*(2.2+1.6*Math.sin(t*20+i));cx.beginPath();cx.moveTo(ex-L,ey);cx.lineTo(ex+L,ey);cx.moveTo(ex,ey-L*.5);cx.lineTo(ex,ey+L*.5);cx.stroke()}}
 cx.restore();cx.globalAlpha=1}

if(N.tcine){const o1=N.tcine;N.tcine=function(cx,f,k){if(isG(f)){try{back(cx,f,k)}catch(e){}return}return o1.apply(this,arguments)};
 const o2=N.tfront;N.tfront=function(cx,f,k){if(isG(f)){try{front(cx,f,k)}catch(e){}return}return o2&&o2.apply(this,arguments)}}

/* ---------- aura: black flame with a cream rim + violet streaks + orbiting stars (drawn relative to the body centre) ---------- */
function cosAura(cx,f,q){const r=f.r,t=A.G.t;cx.save();cx.lineCap='round';cx.lineJoin='round';
 const hg=cx.createRadialGradient(0,0,r*.4,0,0,r*3);hg.addColorStop(0,'rgba(24,8,56,.92)');hg.addColorStop(.55,'rgba(90,30,190,.5)');hg.addColorStop(1,'rgba(40,10,90,0)');cx.globalAlpha=.9*q;cx.fillStyle=hg;cx.beginPath();cx.arc(0,0,r*3,0,TAU);cx.fill();
 blend(cx,1);for(let i=0;i<16;i++){const x=(R(i,1)-.5)*r*4.2,ph=(t*1.1+R(i,2))%1,y0=r*1.3-ph*r*4.8,len=r*(.8+R(i,3)*1.4);cx.globalAlpha=q*(1-ph)*.55;cx.strokeStyle=i%3?'#a060ff':CRM;cx.lineWidth=1.2+R(i,4)*1.6;cx.beginPath();cx.moveTo(x,y0);cx.lineTo(x,y0-len);cx.stroke()}blend(cx,0);
 for(let i=0;i<9;i++){const sd=(i/8)*2-1,bx=sd*r*1.25,h=r*(2.8+R(i,5)*1.9)*(1-Math.abs(sd)*.38),sw=Math.sin(t*5+i*1.7)*r*.3;
  cx.beginPath();cx.moveTo(bx-r*.4,r*.8);cx.quadraticCurveTo(bx-r*.26+sw,-h*.45,bx+sw*1.6,-h);cx.quadraticCurveTo(bx+r*.26+sw,-h*.45,bx+r*.4,r*.8);cx.closePath();
  cx.fillStyle='rgba(10,5,22,.9)';cx.globalAlpha=q;cx.fill();cx.strokeStyle=CRM;cx.lineWidth=2.4;cx.globalAlpha=.95*q;cx.stroke();
  blend(cx,1);cx.strokeStyle=P.a;cx.lineWidth=2.2;cx.globalAlpha=.65*q;cx.beginPath();cx.moveTo(bx+sw*.3,r*.3);cx.quadraticCurveTo(bx+sw,-h*.45,bx+sw*1.5,-h*.85);cx.stroke();blend(cx,0)}
 blend(cx,1);for(let i=0;i<10;i++){const an=t*.9+i*TAU/10,x=Math.cos(an)*r*(1.8+.2*Math.sin(i)),y=Math.sin(an)*r*.75-r*.2;cx.globalAlpha=q*(.45+.55*Math.sin(t*6+i*2));cx.fillStyle=i%2?'#fff':CRM;cx.fillRect(x-1.6,y-1.6,3.2,3.2)}blend(cx,0);
 cx.globalAlpha=q*(.45+.25*Math.sin(t*3));cx.strokeStyle=P.b;cx.lineWidth=2.4;cx.beginPath();cx.ellipse(0,r*1.04,r*2.3,r*.6,0,0,TAU);cx.stroke();cx.strokeStyle=CRM;cx.lineWidth=1;cx.beginPath();cx.ellipse(0,r*1.04,r*1.6,r*.4,0,0,TAU);cx.stroke();
 cx.restore();cx.globalAlpha=1}
if(N.aura){const oa=N.aura;N.aura=function(cx,f,T,q){if(T&&isG(f)){try{cosAura(cx,f,q==null?1:q);return true}catch(e){}}return oa.apply(this,arguments)}}

/* ---------- ultimate cast-in template ---------- */
const T=C&&C.T,CIN=C&&C.CIN;
if(T&&CIN){
 T.garou=(cx,k,t,o,E,X,Y,f)=>{const cos=f&&f.tf>0,PP=PAL(cos?1:0);cx.save();cx.lineCap='round';
  if(cos){cx.globalAlpha=.42*E;cx.fillStyle='#05021a';cx.fillRect(-20,-20,VW+40,VH+40);G_.stars(cx,t,E,64);
   blend(cx,1);cx.strokeStyle=CRM;cx.lineWidth=2;cx.globalAlpha=.85*E;cx.save();cx.translate(X,Y-30);cx.rotate(t*.2);const sc=120+k*80;cx.beginPath();const lim=Math.floor(G_.CLN.length*Math.min(1,k*2.4));for(let i=0;i<lim;i++){const l=G_.CLN[i];cx.moveTo(G_.CMAP[l[0]][0]*sc,G_.CMAP[l[0]][1]*sc);cx.lineTo(G_.CMAP[l[1]][0]*sc,G_.CMAP[l[1]][1]*sc)}cx.stroke();cx.restore();
   for(let i=0;i<22;i++){const an=i*TAU/22,rin=380-k*260,L=70+R(i,1)*90;cx.globalAlpha=E*.5;cx.strokeStyle=i%2?PP.b:PP.a;cx.lineWidth=2;cx.beginPath();cx.moveTo(X+Math.cos(an)*rin,Y+Math.sin(an)*rin*.7);cx.lineTo(X+Math.cos(an)*(rin-L),Y+Math.sin(an)*(rin-L)*.7);cx.stroke()}
   const fa=sm((k-.3)/.25)*E;blend(cx,0);if(fa>0){face(cx,X,Y-6,70,fa)}}
  else{blend(cx,1);for(let a=0;a<3;a++){cx.strokeStyle=a%2?PP.b:PP.a;cx.lineWidth=5-a;cx.globalAlpha=E*.8;cx.beginPath();for(let i=0;i<=44;i++){const u=i/44,an=a*TAU/3+u*9+t*3,rr=(30+u*320)*sm(Math.min(1,k*2.2));i?cx.lineTo(X+Math.cos(an)*rr,Y+Math.sin(an)*rr*.55):cx.moveTo(X,Y)}cx.stroke()}
   for(let i=0;i<26;i++){const ph=(t*1.4+R(i,1))%1,an=R(i,2)*TAU,rr=40+ph*300;cx.globalAlpha=E*(1-ph)*.9;cx.fillStyle='#fff';cx.beginPath();cx.arc(X+Math.cos(an+ph*3)*rr,Y+Math.sin(an+ph*3)*rr*.6,3*(1-ph)+1,0,TAU);cx.fill()}}
  cx.restore();cx.globalAlpha=1};
 let CF=null;
 const cfg={0:'garou',2:'#ffffff',3:{},length:5};
 Object.defineProperty(cfg,1,{get:()=>CF&&CF.tf>0?'#c890ff':'#7ad0ff',enumerable:true});
 Object.defineProperty(cfg,4,{get:()=>CF&&CF.tf>0?'ALL LIFE ERADICATION FIST!':'ROARING AURA SKY RIPPING FIST!',enumerable:true});
 CIN.GAROU=cfg;
 /* the title card of the cast-in follows the form too */
 const rename=f=>{CF=f;try{const c=A.G&&A.G.cine;if(c&&c.f===f&&c.k==='u'&&isG(f)){const nm=f.tf>0?'ALL LIFE ERADICATION FIST':'ROARING AURA SKY RIPPING FIST';if(c.n!==nm)c.n=nm}}catch(e){}};
 for(const key of['bg','orb','screen']){const o=C[key];if(typeof o==='function')C[key]=function(cx,f){if(isG(f))rename(f);return o.apply(this,arguments)}}
}
})();
