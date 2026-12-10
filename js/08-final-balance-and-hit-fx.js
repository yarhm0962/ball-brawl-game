/* ===== FINAL PASS: Naruto fix, max 2 skills per form, anime hit effects ===== */
{
const NR=D.find(x=>x.name==='RASEN');
if(NR){
 const ras=NR.ab.find(x=>x.t==='strike'&&/rasen|orb/.test(x.sty))||NR.ab[0];
 Object.assign(ras,{tp:.45,sfx:'RASENGAN!',nm:'RASENGAN'});
 NR.pn='Rasengan';NR.desc='Teleports behind the enemy and drives in a Rasengan, then one clean teleporting punch';
 NR.ab=[ras,SK('punch',.7,.6,{dmg:33,kb:1000,col:'#ffa94d',w:26,imp:1,shk:34,wv:200,tp:.45,fx:{stun:.45},sfx:'UZUMAKI PUNCH!',nm:'UZUMAKI PUNCH'})];
 const B=NR.f2;
 if(B){const fin=B.ab[B.ab.length-1];fin.tp=.5;
  B.desc='Golden teleport punch, then a giant Rasengan';
  B.ab=[SK('punch',.6,.6,{dmg:44,kb:1300,col:'#ffd23f',w:34,imp:1,shk:42,wv:260,tp:.45,fx:{stun:.55},bs:{haste:4,shield:.6},sfx:'BARYON PUNCH!',nm:'BARYON PUNCH'}),fin]}
}
/* Luffy: the real canon moves - Pistol, Bazooka, Gigant */
{const LF=D.find(x=>x.name==='LUFFY');
 if(LF){LF.pn='Gomu Gomu no Pistol';LF.desc='Classic stretching punch, then the two-handed Bazooka';
  LF.ab=[SK('gomu',.8,.5,{dmg:19,kb:950,col:'#ff5050',w:18,imp:1,shk:24,wv:110,fx:{stun:.35},sfx:'GOMU GOMU NO PISTOL!',nm:'GOMU GOMU NO PISTOL'}),
         SK('gomu',.9,.5,{dmg:27,kb:1350,col:'#ffa63d',w:34,imp:1,shk:36,wv:200,fx:{stun:.55},sfx:'GOMU GOMU NO BAZOOKA!',nm:'GOMU GOMU NO BAZOOKA'})];
  const G5=LF.f2;
  if(G5){G5.pn='Gomu Gomu no Gigant';G5.desc='Gear 5: cartoon Bazooka, then a gigantic unstoppable fist';
   G5.ab=[SK('gomu',.85,.5,{dmg:28,kb:1400,col:'#ffffff',w:38,imp:1,shk:40,wv:240,fx:{stun:.55},sfx:'GOMU GOMU NO BAZOOKA!',nm:'GOMU GOMU NO BAZOOKA'}),
          SK('gomu',1.1,.5,{dmg:38,kb:1800,col:'#fff1b0',w:72,imp:1,shk:52,wv:380,fx:{stun:.7},sfx:'GOMU GOMU NO GIGANT!',nm:'GOMU GOMU NO GIGANT'})]}}}
/* never more than 2 skills (matches the 2 skill cooldowns): buffs are folded into the next move */
for(const t of D)for(const L of[t,t.f2]){if(!L||!L.ab||L.ab.length<=2)continue;
 const bu=L.ab.filter(x=>x.t==='buff'),rest=L.ab.filter(x=>x.t!=='buff');let keep;
 if(rest.length>=2){keep=[{...rest[0]},rest[rest.length-1]];const bs={};let bh=0;for(const q of bu){for(const k in q.st)bs[k]=Math.max(bs[k]||0,q.st[k]);bh+=q.heal||0}
  if(bu.length){keep[0].bs=bs;if(bh)keep[0].bh=bh}}
 else if(rest.length===1)keep=[rest[0],bu[0]];else keep=bu.slice(0,2);
 L.ab=keep}
/* stun-lock guard: stun lasts at most .7s, then .8s immunity, so skills always get to fire */
{const st0=step;step=function(dt){st0(dt);for(const b of balls){const s=b.s;if(b.stI>0){b.stI-=dt;s.stun=0}else if(s.stun>0){b.stT=(b.stT||0)+dt;if(b.stT>.7){s.stun=0;b.stT=0;b.stI=.8}}else b.stT=0}}}
/* anime impact: radial speed lines + flash on every strong hit */
var SLN={l:0,m:1,x:0,y:0,c:'#fff',big:0,t:0};
const sh0=strikeHit;strikeHit=function(f){const a=f.a;sh0(f);if(f.h===1||a.dmg>=20){SLN.l=SLN.m=a.ult?.5:a.dmg>=28?.34:.22;SLN.x=f.o.x;SLN.y=f.o.y;SLN.c=a.col||f.b.t.light;SLN.big=(a.dmg>=28||a.ult)?1:0}};
const rd0=render;render=function(){rd0();const now=performance.now(),dt=Math.min(.05,(now-(SLN.t||now))/1000);SLN.t=now;if(SLN.l<=0)return;SLN.l-=dt;
 const k=Math.max(0,SLN.l/SLN.m),n=SLN.big?48:30;ctx.save();ctx.setTransform(DPR,0,0,DPR,0,0);ctx.lineCap='round';
 for(let i=0;i<n;i++){const an=i/n*TAU+R()*.12,c=Math.cos(an),s=Math.sin(an),r0=46+R()*50+(1-k)*60,r1=r0+90+R()*220;ctx.globalAlpha=.85*k;ctx.strokeStyle=i%3?'#fff':SLN.c;ctx.lineWidth=(1+R()*2.4)*(SLN.big?1.5:1);ctx.beginPath();ctx.moveTo(SLN.x+c*r0,SLN.y+s*r0);ctx.lineTo(SLN.x+c*r1,SLN.y+s*r1);ctx.stroke()}
 if(SLN.big&&k>.75){ctx.globalAlpha=(k-.75)*1.4;ctx.fillStyle='#fff';ctx.fillRect(0,0,W,H)}
 ctx.restore()}
}

