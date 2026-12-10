/* ===== PRO FIGHTER AI: auto-block, parry, guard break (5s cooldown), dodge, punish ===== */
let LBK=0,THP=null,FORCE=0;
function pgInit(b){b.pgM=34*HS;b.pgD=b.pgM;b.pgB=0;b.pgT=9;b.pgC=0;b.pgBrk=0;b.pgH=0;b.pgR=.13+R()*.1;b.pgDg=0;b.pgW=0;b.pgRoll=0;b.pgDo=0}
function threatT(b,o){let m=1e9;THP=null;
 for(const f of fxs){if(f.b!==o||f.o!==b)continue;const a=f.a,n=a.hits||1;if(f.h<n){const t=f.hT+f.h*(a.gap||0)-f.t;if(t<m){m=t;THP=null}}}
 for(const p of pr){if(p.own!==o||p.hit)continue;const rx=b.x-p.x,ry=b.y-p.y,d=Math.hypot(rx,ry)||1,sp=Math.hypot(p.vx,p.vy)||1,cl=(p.vx*rx+p.vy*ry)/d;if(cl<60)continue;const miss=Math.abs(p.vx*ry-p.vy*rx)/sp;if(miss>b.r+p.a.r+10)continue;const t=Math.max(0,d-b.r-p.a.r)/cl;if(t<m){m=t;THP=p}}
 return m}
function proAI(b,o,dt){if(!b.pgM)pgInit(b);if(b.hp<=0||state!=='play')return;const s=b.s,was=b.pgB>0;
 if(b.pgB>0){b.pgB-=dt;b.pgT+=dt;b.pgH+=dt}else b.pgH=0;
 if(b.pgC>0){b.pgC-=dt;if(b.pgC<=0){b.pgC=0;if(b.pgBrk){b.pgBrk=0;b.pgD=b.pgM;pop(b,'GUARD UP','#9ad8ff',13)}}}
 else if(!(b.pgB>0)&&b.pgD<b.pgM)b.pgD=Math.min(b.pgM,b.pgD+b.pgM*.12*dt);
 if(b.pgDg>0)b.pgDg-=dt;
 if(s.stun>0||s.freeze>0){b.pgB=0;return}
 const th=threatT(b,o),prj=THP;
 if(th>.7){b.pgRoll=0}
 if(b.pgB>0){if(th<.2)b.pgB=Math.max(b.pgB,.15);if(b.pgH>1.5)b.pgB=0}
 if(was&&b.pgB<=0){b.pgB=0;b.pgC=Math.max(b.pgC,.4)}
 if(th<.45&&th>-.08&&!b.pgRoll){const r=R();b.pgRoll=r<.25?2:r<.88?1:3;b.pgDo=R()<.55}
 if(false&&prj&&b.pgRoll&&b.pgRoll!==3&&b.pgDo&&b.pgDg<=0&&b.pgB<=0&&th<.3&&th>.05){
  const sp=Math.hypot(prj.vx,prj.vy)||1;let px=-prj.vy/sp,py=prj.vx/sp;if((b.x-W/2)*px+(b.y-H/2)*py>0){px=-px;py=-py}
  b.vx+=px*620;b.vy+=py*620;b.pgDg=1.2;b.pgRoll=3;ghost(b);fx(b.x,b.y,b.t.light,8,200);AUD.dodge();return}
 if(b.pgB<=0&&b.pgC<=0&&!b.pgBrk&&b.pgD>0&&th<.45&&th>-.08&&b.pgRoll&&b.pgRoll!==3){
  const lead=b.pgRoll===2?.05:b.pgR;
  if(th<=lead){b.pgB=.3;b.pgT=0;b.pgH=0;AUD.guardUp()}}}
function proTempo(b,o,dt){if(!b.pgM)pgInit(b);
 if(b.cd>0&&b.cd<1.2&&(o.pgBrk||o.s.stun>.25||o.s.freeze>.25))b.cd=0;
 if(b.cd<=0&&o.pgB>0&&o.pgT>.08&&(b.pgW+=dt)<.45)b.cd=.05;else if(!(o.pgB>0))b.pgW=0}
function proSteer(b,o,dt){if(state!=='play'||b.hp<=0||b.s.stun>0||b.s.freeze>0)return;
 const dx=o.x-b.x,dy=o.y-b.y,d=Math.hypot(dx,dy)||1;if(d>b.r+o.r+110)return;
 const sp=Math.hypot(b.vx,b.vy)||1,ang=Math.atan2(b.vy,b.vx),away=Math.atan2(-dy,-dx);let df=away-ang;while(df>Math.PI)df-=TAU;while(df<-Math.PI)df+=TAU;
 const na=ang+Math.max(-1,Math.min(1,df))*Math.min(1,dt*3.2)*.8;b.vx=Math.cos(na)*sp;b.vy=Math.sin(na)*sp}
function drawGuard(b){if(!b.pgM||b.hp<=0)return;const x=b.x,y=b.y,r=b.r;ctx.save();
 if(b.pgB>0){const par=b.pgT<.1;ctx.globalAlpha=.9;ctx.lineWidth=par?5:4;ctx.strokeStyle=par?'#ffe27a':'#9ad8ff';ctx.beginPath();ctx.arc(x,y,r+9,0,TAU);ctx.stroke();ctx.globalAlpha=.16;ctx.fillStyle=par?'#ffe27a':'#9ad8ff';ctx.fill()}
 const w=44,h=5,bx=x-w/2,by=Math.min(H-14,y+r+9);
 if(b.pgBrk){ctx.globalAlpha=.9;ctx.fillStyle='#000a';ctx.fillRect(bx-1,by-1,w+2,h+2);ctx.fillStyle='#ff5a5a';ctx.fillRect(bx,by,w*Math.max(0,1-b.pgC/5),h);ctx.fillStyle='#fff';ctx.font='700 10px sans-serif';ctx.textAlign='center';ctx.fillText(b.pgC.toFixed(1)+'s',x,by-3)}
 else if(b.pgD<b.pgM-.5||b.pgB>0){ctx.globalAlpha=.9;ctx.fillStyle='#000a';ctx.fillRect(bx-1,by-1,w+2,h+2);ctx.fillStyle='#9ad8ff';ctx.fillRect(bx,by,w*Math.max(0,b.pgD/b.pgM),h)}
 ctx.restore()}
function hurt(t,a,src,kx,ky){
 LBK=0;if(t.hp<=0)return 0;a*=HS;const s=t.s;
 if(s.shield>0&&!FORCE){pop(t,'BLOCK','#fff',13);AUD.block();return 0}
 if(src&&t.pgB>0&&a>0&&!FORCE){
  if(kx!==undefined&&t.pgT<.1){LBK=1;t.pgB=.15;pop(t,'PARRY!','#ffd23f',20);AUD.parry();wave(t.x,t.y,110,'#ffd23f',.35);fx(t.x,t.y,'#ffd23f',16,320);hs=Math.max(hs,.07);shake=Math.max(shake,8);src.s.stun=Math.max(src.s.stun,.55);for(const f of fxs)if(f.b===src&&f.o===t)f.h=Math.max(f.h,f.a.hits||1);t.cd=Math.min(t.cd,.12);return 0}
  if(t.pgD>=a){LBK=1;t.pgD-=a;pop(t,'BLOCK','#9ad8ff',14);AUD.block();fx(t.x,t.y,'#9ad8ff',8,240);if(kx!==undefined){t.vx+=kx*.2;t.vy+=ky*.2}t.cd=Math.min(t.cd,.6);return 0}
  const ov=a-t.pgD;t.pgD=0;t.pgB=0;t.pgBrk=1;t.pgC=5;t.s.stun=Math.max(t.s.stun,.6);pop(t,'GUARD BREAK!','#ff5a5a',20);AUD.guardBreak();wave(t.x,t.y,130,'#ff5a5a',.4);fx(t.x,t.y,'#ff5a5a',22,360);shake=Math.max(shake,14);hs=Math.max(hs,.08);a=ov*.7}
 if(s.reflect>0&&!FORCE){s.reflect=0;AUD.counter();if(src&&src.hp>0){const d=Math.round(a*.8)+4*HS;src.hp-=d;src.fl=1;pop(src,'-'+d+' COUNTER','#4dff88',16);fx(src.x,src.y,'#4dff88',14)}t.hp=Math.min(t.max,t.hp+6*HS);return 0}
 if(s.freeze>0)a*=1.4;if(src&&src.atk)a*=src.atk;a/=t.def||1;
 a=Math.round(a);t.hp-=a;t.cd-=a*.03/HS;if(src)src.dd=(src.dd||0)+a;if(a>=20*HS)hs=.06;if(a>=18*HS){ifm=a>=28*HS?.13:.08;ifr=ifm;ipx=t.x;ipy=t.y}AUD.hit(a/HS);t.fl=1;{const k=a/HS;fx(t.x,t.y,src?src.t.light:'#fff',4+Math.min(22,k|0),260+k*5);if(k>=14)burst(t.x,t.y,src?src.t.main:'#fff',16+Math.min(26,k),k>=28);shake=Math.max(shake,Math.min(24,k*.8))}pop(t,'-'+a,a>=20*HS?'#ffd23f':'#fff',a>=20*HS?22:16);
 if(src&&src.s.lifesteal>0){const h=Math.round(a*.5);src.hp=Math.min(src.max,src.hp+h);pop(src,'+'+h,'#ff77b8',13)}
 if(kx!==undefined){t.vx+=kx;t.vy+=ky}
 return a}
function apply(t,f){if(f)for(const k in f)t.s[k]=Math.max(t.s[k],f[k])}
function shoot(b,o,a,x,y,off){AUD.shot();
 const an0=Math.atan2(o.y-y,o.x-x)+off;if(pr.length>30)pr.shift();
 pr.push({x,y,vx:Math.cos(an0)*a.spd,vy:Math.sin(an0)*a.spd,a,own:b,l:2.6,bn:a.bounce,hit:0})}
const AB={
 shot(b,o,a){
  if(a.ring){for(let i=0;i<a.n;i++){const an0=i/a.n*TAU+R();shoot(b,o,a,clamp(o.x+Math.cos(an0)*a.ring,20,W-20),clamp(o.y+Math.sin(an0)*a.ring*.8,20,H-20),0)}}
  else for(let i=0;i<a.n;i++)shoot(b,o,a,b.x,b.y,a.n>1?(i/(a.n-1)-.5)*a.spread*2:0);
  fx(b.x,b.y,a.col,10)},
 dash(b,o,a){AUD.dash();ghost(b);const d=Math.hypot(o.x-b.x,o.y-b.y)||1,nx=(o.x-b.x)/d,ny=(o.y-b.y)/d;
  bolt(b.x,b.y,o.x,o.y,b.t.light);b.s.shield=.35;b.x=o.x-nx*(b.r+o.r+4);b.y=o.y-ny*(b.r+o.r+4);b.vx=nx*560;b.vy=ny*560;
  hurt(o,a.dmg*MODES[mode].dmg,b);if(a.stun&&!LBK)o.s.stun=Math.max(o.s.stun,a.stun);fx(o.x,o.y,b.t.main,16);burst(o.x,o.y,b.t.main,70,1)},
 nova(b,o,a){AUD.nova();wave(b.x,b.y,a.rad,a.col,.5);fx(b.x,b.y,a.col,22,320);shake=24;
  const d=Math.hypot(o.x-b.x,o.y-b.y)||1;if(d<a.rad)hurt(o,a.dmg*MODES[mode].dmg,b,(o.x-b.x)/d*a.kb,(o.y-b.y)/d*a.kb)},
 buff(b,o,a){AUD.buff(a.st);for(const k in a.st)b.s[k]=Math.max(b.s[k],a.st[k]);if(a.heal){const hh=Math.round(a.heal*HS);b.hp=Math.min(b.max,b.hp+hh);pop(b,'+'+hh,'#4dff88',14)}fx(b.x,b.y,b.t.light,14);b.au=1;wave(b.x,b.y,60,b.t.main,.35);wave(b.x,b.y,110,'#fff',.5)},
 trap(b,o,a){AUD.trap();if(o.s.shield>0)return pop(o,'BLOCK','#fff',13);o.s.stun=Math.max(o.s.stun,a.stun);if(hz.length>4)hz.shift();hz.push({k:'trap',x:o.x,y:o.y,r:62,l:a.dur,m:a.dur,tk:0,own:b,a});fx(o.x,o.y,a.col,18)},
 zap(b,o,a){AUD.zap();bolt(b.x,b.y,o.x,o.y,'#bfe0ff');hurt(o,a.dmg*MODES[mode].dmg,b);if(!LBK)o.s.stun=Math.max(o.s.stun,a.stun);fx(o.x,o.y,'#bfe0ff',16);burst(o.x,o.y,'#bfe0ff',60,1)},
 pull(b,o,a){AUD.pull();const d=Math.hypot(b.x-o.x,b.y-o.y)||1;o.vx=(b.x-o.x)/d*900;o.vy=(b.y-o.y)/d*900;wave(o.x,o.y,120,b.t.main,.5);hurt(o,a.dmg*MODES[mode].dmg,b);if(!LBK)o.s.slow=1;fx(o.x,o.y,b.t.main,18);burst(o.x,o.y,b.t.main,60,1)},
 blink(b,o,a){AUD.blink();ghost(b);const sp=Math.hypot(o.vx,o.vy)||1;fx(b.x,b.y,b.t.main,12);b.x=clamp(o.x-o.vx/sp*(b.r+o.r+6),b.r,W-b.r);b.y=clamp(o.y-o.vy/sp*(b.r+o.r+6),b.r,H-b.r);b.s.shield=.5;bolt(b.x,b.y,o.x,o.y,b.t.light);hurt(o,a.dmg*MODES[mode].dmg,b,o.vx*.3,o.vy*.3);fx(b.x,b.y,b.t.main,12);burst(o.x,o.y,b.t.main,60,1)},
 strike(b,o,a){{const h0=a.dur*a.at;if(h0>.42)a={...a,dur:a.dur*.42/h0}}if(a.dmg>=22||(a.hits||1)>=4)dm=Math.max(dm,a.dur*a.at+.2);{const dd=Math.hypot(o.x-b.x,o.y-b.y)||1,k=a.tp?0:/punch|gomu|claws|flurry|drill|arm|detroit|gonfist|stonefist|gatsuga|shunpo|muda|hokuto|dismantle/.test(a.sty)?700:/beam|orb|dragon|cres|rainbow/.test(a.sty)?-240:0;b.vx+=(o.x-b.x)/dd*k;b.vy+=(o.y-b.y)/dd*k}{const F={a,b,o,t:0,h:0,dur:a.dur,hT:a.dur*a.at,tl:a.dur*a.at+((a.hits||1)-1)*(a.gap||0)},rem=oppRem(b,o),Dl=Math.min(1.4,rem+.1-F.hT);if(rem>0&&Dl>0&&state==='play')qd.push({b,o,d:Dl,F});else{AUD.windup(a);fxs.push(F)}}},
 mines(b,o,a){AUD.mineSet();if(hz.length>7)hz.shift();for(let i=0;i<a.n;i++)hz.push({k:'mine',x:60+R()*(W-120),y:50+R()*(H-100),r:15,l:9,m:9,own:b,a})}
};
for(const k of['dash','zap','blink','pull','nova','trap','shot','mines']){const f0=AB[k],g0=(b,o,a)=>{FORCE=1;try{f0(b,o,a)}finally{FORCE=0}};AB[k]=(b,o,a)=>{const rem=oppRem(b,o);if(rem>0&&state==='play')qd.push({b,o,d:rem+.1,fn:()=>g0(b,o,a)});else g0(b,o,a)}}
function use(b){
 const o=balls[1-b.side];const T=MODES[mode].roul?D[R()*D.length|0]:b.t;
 /* skills alternate: skill 1 fires, then skill 2, and skill 1 stays locked until skill 2 has come out */
 const abs=T.ab;b.sk=b.sk||[];let ix=(b.ai||0)%abs.length;if(state==='play'&&abs.length>1&&(b.sk[ix]||0)>0){const alt=abs.findIndex((_,j)=>!(b.sk[j]>0));if(alt<0){b.cd=Math.max(.15,Math.min(...b.sk)+.02);return}ix=alt}
 const cur=abs[ix],nm=abs.length>1?(cur.nm||(cur.t==='buff'?'POWER UP':(cur.sfx||T.pn).replace(/!+$/,''))):T.pn;b.ai=(ix+1)%abs.length;b.sk[ix]=2.6;b.hold=ix;b.cd*=abs.length>2?.45:abs.length>1?.6:1;
 if(state==='play'){const ul=((b.nc||0)+1)%3===0,L=!fs?.9:ul?.7:.5;cut={side:b.side,tag:!fs?'FIRST SKILL':ul?'ULTIMATE':'POWER',col:T.light,main:T.main,sp:b.t.sp||SP[D.indexOf(b.t)],nm:b.t.disp||b.t.name,mv:T.pn.toUpperCase(),l:L,m:L};fs=1;hs=Math.max(hs,L);dm=Math.max(dm,L+.1);foc={x:b.x,y:b.y,col:T.light,l:.9,m:.9};wave(b.x,b.y,260,T.main,.8);wave(b.x,b.y,140,'#fff',.5);AUD.ult(T)}b.nc=(b.nc||0)+1;b.exok=1;const ult=b.nc%3===0;if(cin.length>1)cin.shift();cin.push({txt:(ult?'★ ':'')+nm.toUpperCase()+(ult?'!!':'!'),col:T.light,main:T.main,side:b.side,l:ult?1.2:.95,m:ult?1.2:.95});foc={x:b.x,y:b.y,col:T.light,l:.45,m:.45};b.au=.7;AUD.cast(ult);fl=Math.max(fl,.3);shake=Math.min(22,shake+5);
 if(ult){wave(b.x,b.y,220,T.light,.6);wave(b.x,b.y,120,T.main,.4);shake=Math.min(30,shake+10);dm=Math.max(dm,.6);fx(b.x,b.y,T.light,24,380)}
 for(const a0 of[cur]){const a=ult?{...a0,ult:1,dmg:a0.dmg?a0.dmg*1.25:a0.dmg,kb:a0.kb?a0.kb*1.15:a0.kb,...(a0.st?{st:Object.fromEntries(Object.entries(a0.st).map(([k,v])=>[k,v*1.25]))}:{}),...(a0.t==='mines'?{n:a0.n+2}:{})}:a0;if(a.bs){for(const k in a.bs)b.s[k]=Math.max(b.s[k]||0,a.bs[k])}if(a.bh){const hh=Math.round(a.bh*HS);b.hp=Math.min(b.max,b.hp+hh);pop(b,'+'+hh,'#4dff88',14)}AB[a.t](b,o,a)}
}
function useEx(b){const o=balls[1-b.side],T=b.t,e=T.ex;if(!e||o.hp<=0)return;b.exok=0;if(cin.length>1)cin.shift();cin.push({txt:'\u2726 '+e.nm.toUpperCase()+'!',col:'#9ad8ff',main:T.main,side:b.side,l:1.1,m:1.1});foc={x:b.x,y:b.y,col:'#9ad8ff',l:.4,m:.4};b.au=.6;AUD.ex(e);shake=Math.min(24,shake+6);wave(b.x,b.y,160,'#9ad8ff',.5);AB.strike(b,o,{...e})}
function projHit(p,t){
 const a=p.a,o=p.own,d=Math.hypot(p.vx,p.vy)||1,mm=MODES[mode].dmg;
 AUD.proj(a);FORCE=1;try{hurt(t,a.dmg*mm,o,p.vx/d*a.kb,p.vy/d*a.kb)}finally{FORCE=0}if(LBK){fx(t.x,t.y,'#9ad8ff',6,200);return}apply(t,a.fx);
 if(a.r>=20)wave(t.x,t.y,a.r*4,a.col,.3);fx(t.x,t.y,a.col,10+(a.r|0));burst(t.x,t.y,a.col,22+a.r*2.2)}
const SFX={arm:'BOOM!',beam:'ZAAAP!',dragon:'ROAAR!',spikes:'CRACK!',orb:'BOOM!',punch:'DON!',cres:'SLASH!',bolt:'ZZZAP!',flames:'FWOOM!',flurry:'SLASH!',drill:'GRIND!',dome:'CRUSH!',vortex:'WHOOSH!',blast:'KABOOM!',meteor:'IMPACT!',pillar:'JUDGMENT!',claws:'RIP!',cut:'SLICE!',rainbow:'ZZZAP!'};
function strikeHit(f){FORCE=1;try{strikeHit0(f)}finally{FORCE=0}}
function strikeHit0(f){const a=f.a,b=f.b,o=f.o;if(o.hp<=0||b.hp<=0)return;AUD.strike(a,f.h,a.hits||1);const NN=a.hits||1,lite=NN>=4&&f.h>1&&f.h<NN&&f.h%3!==0;const d=Math.hypot(o.x-b.x,o.y-b.y)||1,kb=a.kb||0,col=a.col||b.t.main;
 hurt(o,a.dmg*MODES[mode].dmg,b,(o.x-b.x)/d*kb,(o.y-b.y)/d*kb);if(LBK){fx(o.x,o.y,'#9ad8ff',6,220);shake=Math.max(shake,5);return}apply(o,a.fx);if(a.ls&&f.h===1&&b.hp>0){const hh=Math.round(a.ls*HS);b.hp=Math.min(b.max,b.hp+hh);pop(b,'+'+hh,'#4dff88',14)}fx(o.x,o.y,col,lite?3:10+(a.dmg|0)/2);
 if(a.shk)shake=Math.max(shake,a.shk);if(lite){em(o.x,o.y,col,4,380,Math.atan2(o.y-b.y,o.x-b.x),.55)}else{if(a.wv)wave(o.x,o.y,a.wv,col,.4);burst(o.x,o.y,col,34+a.dmg*1.6,a.dmg>=20);em(o.x,o.y,col,12+a.dmg/2,430,Math.atan2(o.y-b.y,o.x-b.x),.55);em(o.x,o.y,'#fff',10,300,R()*TAU,3.14);wave(o.x,o.y,(a.wv||90)*.6,'#fff',.25)}if(a.dmg>=16&&dc.length<10)dc.push({x:o.x,y:o.y,r:18+a.dmg*.7,col,l:5,a:R()*TAU});if(a.dmg>=28||a.ult)slo=.1;if(a.ult){burst(o.x,o.y,'#fff',80+a.dmg,1);wave(o.x,o.y,(a.wv||100)*1.6,'#fff',.5);shake=Math.max(shake,30);hs=Math.max(hs,.09)}if(a.dmg>=28&&!a.imp){zm=.7;ix=o.x;iy=o.y;hs=Math.max(hs,.07)}
 const sx=a.sfx||SFX[a.sty];if(sx&&f.h===1)pp.push({x:clamp(o.x,50,W-50),y:Math.max(30,o.y-o.r-34),txt:sx,col:'#fff',sz:a.dmg>=28?30:22,l:1,rot:(R()-.5)*.5});
 if(a.imp){imp=.1;ix=o.x;iy=o.y;zm=1;hs=Math.max(hs,.1)}
 if(a.hop){ghost(b);const an=R()*TAU,dd=b.r+o.r+14;b.x=clamp(o.x+Math.cos(an)*dd,b.r,W-b.r);b.y=clamp(o.y+Math.sin(an)*dd,b.r,H-b.r);b.s.shield=Math.max(b.s.shield,.25)}
 if(a.pull){o.vx=(b.x-o.x)/d*900;o.vy=(b.y-o.y)/d*900}}
function endBattle(){
 if(state==='over')return;state='over';
 const [a,b]=balls,w=a.hp>0&&b.hp<=0?a:b.hp>0&&a.hp<=0?b:null;
 shake=22;fl=.4;ko=.9;AUD.ko();
 let title,sub,col=w?w.t.main:'#ffd23f',again='Play again',men='Change balls',pl='DRAW',wb=null;
 if(MODES[mode].gaunt){
  if(w===a){G.hp=Math.min(a.max,a.hp+30*HS);wb=a;pl='CHAMPION';if(G.round>=5){title='Champion!';sub='All 5 rivals beaten.';G.on=0;col='#ffd23f'}else{pl='ROUND '+G.round+' CLEAR';title='Round '+G.round+' clear';sub=Math.round(G.hp)+' HP carried over (+'+Math.round(30*HS)+').';G.round++;again='Next round';men='Forfeit'}}
  else{pl='ELIMINATED';title='Eliminated';sub='You fell in round '+G.round+'.';G.on=0}
 }else if(w){wb=w;pl='PLAYER '+(w.side+1)+' WINS';title=w.t.disp||w.t.name;sub='Defeated '+(balls[1-w.side].t.disp||balls[1-w.side].t.name)}
 else{title='Double K.O.';sub='Both fell at the same moment.'}
}


function transform(b){const f=b.t.f2;b.f2=1;b.ai=0;b.sk=[];b.hold=-1;b.t=f;b.hp=b.gh=b.max*.35;b.ls=0;ST.forEach(k=>b.s[k]=0);b.pgD=b.pgM;b.pgB=0;b.pgC=0;b.pgBrk=0;b.s.shield=1.6;b.sm*=1.1;b.cdm=.8;b.atk*=1.1;b.cd=.6;b.au=1.2;b.fl=1;
 cin.push({txt:f.txt,col:f.light,main:f.main,side:b.side,l:1.3,m:1.3});foc={x:b.x,y:b.y,col:f.light,l:.6,m:.6};dm=Math.max(dm,1.1);imp=.12;ix=b.x;iy=b.y;zm=1;hs=.15;slo=.6;shake=30;fl=.6;
 wave(b.x,b.y,260,f.main,.7);wave(b.x,b.y,160,'#fff',.5);fx(b.x,b.y,f.light,40,420);burst(b.x,b.y,f.main,130,1);AUD.xform(f);hudTheme()}
function emit(f,dt){const a=f.a,b=f.b,o=f.o,t=f.t,hT=f.hT,s=a.sty,c=a.col||b.t.main,dx=o.x-b.x,dy=o.y-b.y,an=Math.atan2(dy,dx),on=t>=hT,r=n=>R()<dt*n;
 if(!on&&r(30)){const q=R()*TAU;bolt(b.x+Math.cos(q)*b.r,b.y+Math.sin(q)*b.r,b.x+Math.cos(q)*(b.r+44),b.y+Math.sin(q)*(b.r+44),c)}if(!on&&a.dmg>=28){ix=b.x;iy=b.y;zm=Math.max(zm,.2+.7*t/hT)}
 if(!on&&s!=='bolt'&&s!=='flames'&&r(50))em(b.x+(R()-.5)*b.r*2,b.y+b.r*.8,c,1,130,-1.57,.35);
 if(s==='beam'&&on&&r(140)){const L=R()*480;em(b.x+Math.cos(an)*L,b.y+Math.sin(an)*L,c,2,220,an+(R()<.5?1.57:-1.57),.9)}
 else if(s==='dragon'&&r(110)){const k=on?1:t/hT;em(b.x+dx*k,b.y+dy*k,c,2,130,an+3.14,.9)}
 else if(s==='meteor'&&!on&&r(120)){const q=Math.pow(t/hT,2);em(o.x+(1-q)*260,o.y-(1-q)*320,c,2,160,-.88,.6)}
 else if(s==='pillar'&&on&&r(90))em(o.x+(R()-.5)*60,o.y+o.r,'#fff',2,170,-1.57,.25);
 else if(s==='vortex'&&r(100)){const q=R()*TAU,rr=(a.r||50)*1.8;em(o.x+Math.cos(q)*rr,o.y+Math.sin(q)*rr,c,2,170,q+3.14,.2)}
 else if(s==='flames'&&r(80))em(o.x+(R()-.5)*o.r*1.6,o.y+o.r*.4,c,1,100,-1.57,.5);
 else if(s==='dome'&&r(80)){const q=R()*TAU;em(o.x+Math.cos(q)*50,o.y+Math.sin(q)*50,c,1,90,-1.57,.7)}}
D.forEach(t=>{if(t.name==='PRISM')t.ab.forEach(a=>{if(a.t==='strike')a.col='#ffe066'})});
const busy=b=>fxs.some(f=>f.b===b)||qd.some(q=>q.b===b);
function step(dt){
 el+=dt;const m=MODES[mode],ramp=1+Math.min(.4,el*.008);
 for(const b of balls){
  const s=b.s;for(const k of ST)if(s[k]>0)s[k]=Math.max(0,s[k]-dt);
  proAI(b,balls[1-b.side],dt);if(b.au>0)b.au-=dt;if(b.pu>0)b.pu-=dt;if(b.f2&&R()<dt*25)em(b.x+(R()-.5)*b.r*2,b.y+(R()-.5)*b.r*2,b.t.light,1,160,R()*TAU,3);if(s.haste>0&&(b.gt=(b.gt||0)-dt)<=0){b.gt=.05;ghost(b)}if(s.rage>0&&R()<dt*40)em(b.x+(R()-.5)*b.r*2,b.y,'#ff6a3d',1,110,-1.57,.4);if(s.burn>0)b.hp-=4*HS*dt;if(s.poison>0)b.hp-=3*HS*dt;if(s.regen>0)b.hp=Math.min(b.max,b.hp+7*HS*dt);
  b.r+=(b.br*(s.grow>0?1.3:1)-b.r)*Math.min(1,dt*8);
  const ls=b.hp>0&&b.hp<b.max*.25;if(ls&&!b.ls){b.ls=1;ann('LAST STAND!',b.t.light);fx(b.x,b.y,b.t.main,20,320)}
  if(b.sk)for(let i=0;i<b.sk.length;i++)b.sk[i]-=dt;b.cd-=dt*(ls?1.7:1);proTempo(b,balls[1-b.side],dt);if(b.cd<=0&&!busy(b)&&s.freeze<=0&&s.stun<=0){b.cd=m.cd*(b.cdm||1)*b.cdf*.9;use(b);if(state!=='play')return}
  if(b.xc===undefined){b.xm=m.cd*1.8;b.xc=b.xm*.5}if(b.exok)b.xc=Math.max(0,b.xc-dt*(ls?1.4:1));if(b.xc<=0&&b.exok&&!busy(b)&&s.freeze<=0&&s.stun<=0&&b.t.ex){b.xm=m.cd*1.6*(.9+R()*.2);b.xc=b.xm*.5;useEx(b);if(state!=='play')return}
  const mv=s.stun>0||fxs.some(f=>f.b===b&&f.a.frz)?0:s.freeze>0?.3:1;
  const tg=BASE*m.spd*b.sm*ramp*(s.haste>0?1.6:1)*(s.slow>0||s.poison>0?.6:1);
  const sp=Math.hypot(b.vx,b.vy)||1,k=1+(tg/sp-1)*Math.min(1,dt*1.6);b.vx*=k;b.vy*=k;proSteer(b,balls[1-b.side],dt);
  b.x+=b.vx*dt*mv;b.y+=b.vy*dt*mv;let bn=0;
  if(b.x<b.r){b.x=b.r;b.vx=Math.abs(b.vx);bn=1}if(b.x>W-b.r){b.x=W-b.r;b.vx=-Math.abs(b.vx);bn=1}
  if(b.y<b.r){b.y=b.r;b.vy=Math.abs(b.vy);bn=1}if(b.y>H-b.r){b.y=H-b.r;b.vy=-Math.abs(b.vy);bn=1}
  if(bn){AUD.wall();const a=Math.atan2(b.vy,b.vx)+(R()-.5)*.15,v=Math.hypot(b.vx,b.vy);b.vx=Math.cos(a)*v;b.vy=Math.sin(a)*v;fx(b.x,b.y,b.t.main,2,90)}
  if(b.fl>0)b.fl=Math.max(0,b.fl-dt*4);
  b.tr.push(b.x,b.y);if(b.tr.length>12)b.tr.splice(0,2);
 }
 for(let i=pr.length-1;i>=0;i--){
  const p=pr[i],t=balls[1-p.own.side],a=p.a;p.l-=dt;
  if(a.home&&t.hp>0){const dx=t.x-p.x,dy=t.y-p.y,d=Math.hypot(dx,dy)||1;p.vx+=(dx/d*a.spd-p.vx)*a.home*dt;p.vy+=(dy/d*a.spd-p.vy)*a.home*dt}
  (p.tr=p.tr||[]).push(p.x,p.y);if(p.tr.length>14)p.tr.splice(0,2);if(R()<dt*30)em(p.x,p.y,a.col,1,60,Math.atan2(-p.vy,-p.vx),.8);p.x+=p.vx*dt;p.y+=p.vy*dt;
  if(!p.hit&&Math.hypot(t.x-p.x,t.y-p.y)<t.r+a.r){projHit(p,t);if(a.pierce)p.hit=1;else{pr.splice(i,1);continue}}
  let wl=0;if(p.x<a.r||p.x>W-a.r){p.vx*=-1;wl=1}if(p.y<a.r||p.y>H-a.r){p.vy*=-1;wl=1}
  if(wl){p.x=clamp(p.x,a.r,W-a.r);p.y=clamp(p.y,a.r,H-a.r);if(p.bn>0){p.bn--;p.hit=0;AUD.ricochet()}else{fx(p.x,p.y,a.col,5,100);pr.splice(i,1);continue}}
  if(p.l<=0)pr.splice(i,1)}
 for(let i=qd.length-1;i>=0;i--){const q=qd[i];q.d-=dt;if(q.b.hp<=0||q.o.hp<=0){qd.splice(i,1);continue}if(q.d<=0){qd.splice(i,1);if(q.fn)q.fn();else{AUD.windup(q.F.a);fxs.push(q.F)}}}
 for(let i=fxs.length-1;i>=0;i--){const f=fxs[i],a=f.a,n=a.hits||1;f.t+=dt;emit(f,dt);if(a.tp&&!f.tpd&&f.t>=f.hT*a.tp&&f.b.hp>0&&f.o.hp>0){f.tpd=1;f.tpT=f.t;const B=f.b,O=f.o,d=Math.hypot(O.x-B.x,O.y-B.y)||1;f.fr={x:B.x,y:B.y};ghost(B);{const gp=B.r+O.r+16,ex=(O.x-B.x)/d,ey=(O.y-B.y)/d,c=a.bh?[[1,0],[0,1],[0,-1],[-1,0]]:[[-1,0]];let bx=B.x,by=B.y;for(const[u,v]of c){const cx=clamp(O.x+(ex*u-ey*v)*gp,B.r,W-B.r),cy=clamp(O.y+(ey*u+ex*v)*gp,B.r,H-B.r);bx=cx;by=cy;if(Math.hypot(cx-O.x,cy-O.y)>=B.r+O.r+4)break}B.x=bx;B.y=by}B.s.shield=Math.max(B.s.shield,.6);fx(B.x,B.y,'#fff',16,300)}
 if(a.sty==='sai'&&f.tpd&&!f.pn&&f.t>=f.hT-.14){f.pn=1;f.b.pu=.3}
 while(f.h<n&&f.t>=f.hT+f.h*(a.gap||0)){f.h++;strikeHit(f)}if(f.t>f.tl+.25)fxs.splice(i,1)}
 if(m.storm){sT-=dt;if(sT<=0){sT=1.8;hz.push({k:'meteor',x:60+R()*(W-120),y:50+R()*(H-100),r:56,l:1,m:1})}}
 const SDT=MODES[mode].sdt||40;if(el>SDT){if(!sd){sd=1;ann('SUDDEN DEATH!','#ff3b3b')}for(const q of balls)q.hp-=(2+(el-SDT)*.15)*HS*dt}
 for(let i=hz.length-1;i>=0;i--){
  const h=hz[i];h.l-=dt;if(h.k==='meteor'){if(h.l<=0){AUD.boom(.8);for(const q of balls)if(Math.hypot(q.x-h.x,q.y-h.y)<h.r+q.r)hurt(q,14,null,(q.x-h.x)*4,(q.y-h.y)*4);wave(h.x,h.y,h.r*1.6,'#ff6a3d',.4);burst(h.x,h.y,'#ff6a3d',90,1);fx(h.x,h.y,'#ff6a3d',24,320);shake=Math.max(shake,16);hz.splice(i,1)}continue}const t=balls[1-h.own.side];h.tk-=dt;
  if(h.k==='trap'&&Math.hypot(t.x-h.x,t.y-h.y)<h.r&&h.tk<=0){h.tk=.4;AUD.trapTick();hurt(t,h.a.dmg*MODES[mode].dmg,h.own)}
  if(h.k==='mine'&&Math.hypot(t.x-h.x,t.y-h.y)<h.r+t.r){AUD.boom(.6);hurt(t,h.a.dmg*MODES[mode].dmg,h.own,(t.x-h.x)*6,(t.y-h.y)*6);wave(h.x,h.y,90,'#ffb347',.35);burst(h.x,h.y,'#ffb347',70,1);fx(h.x,h.y,'#ffb347',20,300);shake=14;hz.splice(i,1);continue}
  if(h.l<=0)hz.splice(i,1)}
 const[a,b]=balls,dx=b.x-a.x,dy=b.y-a.y,d=Math.hypot(dx,dy)||.01,md=a.r+b.r;
 if(d<md){const nx=dx/d,ny=dy/d,ov=md-d;a.x-=nx*ov/2;a.y-=ny*ov/2;b.x+=nx*ov/2;b.y+=ny*ov/2;
  const rv=(b.vx-a.vx)*nx+(b.vy-a.vy)*ny;
  if(rv<0){a.vx+=rv*nx;a.vy+=rv*ny;b.vx-=rv*nx;b.vy-=rv*ny;
   if(el-lastHit>.25){lastHit=el;const cd=x=>(5*m.dmg+(x.s.rage>0?9:0)+(x.s.haste>0?2:0)+(R()<.1?6:0))*(x.br>30?1.15:1);
    const da=cd(b),db=cd(a);AUD.clash(da+db);hurt(a,da,b);hurt(b,db,a);a.pu=b.pu=.3;a.pk=-(a.pk||1);b.pk=-(b.pk||1);
    fx(a.x+nx*a.r,a.y+ny*a.r,'#fff',8,260);shake=Math.min(18,shake+5)}}}
 for(const q of balls)if(q.hp<=0&&q.t.f2&&!q.f2)transform(q);if(a.hp<=0||b.hp<=0)endBattle()}
function effects(dt){
 const dr=Math.pow(.12,dt);
 for(let i=pt.length-1;i>=0;i--){const p=pt[i];p.x+=p.vx*dt;p.y+=p.vy*dt;p.vx*=dr;p.vy*=dr;if((p.l-=dt)<=0){pt[i]=pt[pt.length-1];pt.pop()}}
 for(let i=pp.length-1;i>=0;i--){pp[i].y-=44*dt;if((pp[i].l-=dt)<=0)pp.splice(i,1)}
 for(let i=wv.length-1;i>=0;i--)if((wv[i].l-=dt)<=0)wv.splice(i,1);
 for(let i=bl.length-1;i>=0;i--)if((bl[i].l-=dt)<=0)bl.splice(i,1);
 for(let i=an.length-1;i>=0;i--)if((an[i].l-=dt)<=0)an.splice(i,1);
 fl=Math.max(0,fl-dt*2.5);dm=Math.max(0,dm-dt);foc.l-=dt;if(ifr>0)ifr-=dt;if(cut&&(cut.l-=dt)<=0)cut=null;for(let i=dc.length-1;i>=0;i--)if((dc[i].l-=dt)<=0)dc.splice(i,1);for(let i=bu.length-1;i>=0;i--)if((bu[i].l-=dt)<=0)bu.splice(i,1);for(let i=cin.length-1;i>=0;i--)if((cin[i].l-=dt)<=0)cin.splice(i,1);shake=Math.max(0,shake-dt*70);imp=Math.max(0,imp-dt);zm=Math.max(0,zm-dt*3.5);for(let i=gh.length-1;i>=0;i--)if((gh[i].l-=dt)<=0)gh.splice(i,1)}


function render(){
 ctx.setTransform(DPR,0,0,DPR,0,0);ctx.drawImage(BG,0,0,W,H);
 for(const d of dc){const a=Math.min(1,d.l);ctx.globalAlpha=a*.55;ctx.fillStyle='#000';ctx.beginPath();ctx.ellipse(d.x,d.y,d.r,d.r*.7,0,0,TAU);ctx.fill();ctx.strokeStyle=d.col;ctx.lineWidth=2;ctx.globalAlpha=a*.8*Math.min(1,d.l/2);ctx.beginPath();for(let i=0;i<7;i++){const an=d.a+i*TAU/7,l=d.r*(1+(i%3)*.5);ctx.moveTo(d.x+Math.cos(an)*d.r*.3,d.y+Math.sin(an)*d.r*.3);ctx.lineTo(d.x+Math.cos(an+.15)*l*.6,d.y+Math.sin(an+.15)*l*.6);ctx.lineTo(d.x+Math.cos(an)*l,d.y+Math.sin(an)*l)}ctx.stroke()}ctx.globalAlpha=1;
 ctx.save();if(shake>.2)ctx.translate((R()-.5)*shake*.6,(R()-.5)*shake*.6);if(zm>0){const z=1+zm*.03;ctx.translate(ix,iy);ctx.scale(z,z);ctx.translate(-ix,-iy)}
 for(const h of hz){const a=Math.min(1,h.l/h.m*2);ctx.globalAlpha=a*.8;
  if(h.k==='meteor'){const c=1-h.l/h.m;ctx.globalAlpha=.25+c*.5;ctx.strokeStyle='#ff4d2e';ctx.fillStyle='#ff4d2e44';ctx.lineWidth=3;ctx.beginPath();ctx.arc(h.x,h.y,h.r*(.4+c*.6),0,TAU);ctx.fill();ctx.stroke()}else if(h.k==='trap'){ctx.fillStyle=hx(h.a.col)+'33';ctx.strokeStyle=h.a.col;ctx.lineWidth=3;ctx.beginPath();ctx.arc(h.x,h.y,h.r,0,TAU);ctx.fill();ctx.stroke()}
  else{ctx.fillStyle='#222';ctx.strokeStyle='#ffb347';ctx.lineWidth=2;ctx.beginPath();ctx.arc(h.x,h.y,h.r,0,TAU);ctx.fill();ctx.stroke();ctx.fillStyle=el*4%2<1?'#ff4d4d':'#ffb347';ctx.beginPath();ctx.arc(h.x,h.y,4,0,TAU);ctx.fill()}}
 ctx.lineWidth=3;for(const w of wv){const a=w.l/w.m;ctx.globalAlpha=a*.8;ctx.strokeStyle=w.col;ctx.beginPath();ctx.arc(w.x,w.y,Math.max(1,w.max*(1-a)),0,TAU);ctx.stroke();ctx.strokeStyle='#fff';ctx.lineWidth=1.5;ctx.beginPath();ctx.arc(w.x,w.y,Math.max(1,w.max*(1-a)*.92),0,TAU);ctx.stroke();ctx.lineWidth=3}
 if(dm>0){ctx.globalAlpha=1;ctx.fillStyle='rgba(4,3,14,'+Math.min(.12,dm*.5).toFixed(2)+')';ctx.fillRect(0,0,W,H)}
 if(foc.l>0){const a=foc.l/foc.m;ctx.globalAlpha=a*.22;ctx.strokeStyle=foc.col;for(let i=0;i<30;i++){const an=i*TAU/30+(i*7%5)*.04,r1=90+(i*37%70)+(1-a)*160,r2=r1+90+(i*53%120);ctx.lineWidth=1.5+(i%3);ln(foc.x+Math.cos(an)*r1,foc.y+Math.sin(an)*r1,foc.x+Math.cos(an)*r2,foc.y+Math.sin(an)*r2)}ctx.globalAlpha=1}
 for(const b of balls){const n=b.tr.length/2;for(let i=0;i<n;i++){ctx.globalAlpha=i/n*.22;ctx.fillStyle=b.t.main;ctx.beginPath();ctx.arc(b.tr[i*2],b.tr[i*2+1],b.r*(.35+i/n*.5),0,TAU);ctx.fill()}}
 ctx.globalAlpha=1;
 for(const p of pr){const a=p.a,g=glow(a.col);if(p.tr&&p.tr.length>3){ctx.lineCap='round';const n=p.tr.length/2;for(let i=1;i<n;i++){ctx.globalAlpha=i/n*.7;ctx.strokeStyle=a.col;ctx.lineWidth=a.r*1.5*i/n+1;ln(p.tr[i*2-2],p.tr[i*2-1],p.tr[i*2],p.tr[i*2+1])}}ctx.globalAlpha=.9;ctx.drawImage(g,p.x-a.r*2.2,p.y-a.r*2.2,a.r*4.4,a.r*4.4);if(a.shp){ctx.save();ctx.translate(p.x,p.y);ctx.rotate(Math.atan2(p.vy,p.vx));const s=a.r*1.6;ctx.fillStyle='#fff';ctx.strokeStyle=a.col;ctx.lineWidth=2;ctx.beginPath();if(a.shp==='petal')ctx.ellipse(0,0,s,s*.5,0,0,TAU);else if(a.shp==='kunai'){ctx.moveTo(s*1.4,0);ctx.lineTo(0,-s*.45);ctx.lineTo(-s*.5,0);ctx.lineTo(0,s*.45);ctx.closePath();ctx.moveTo(-s*.5+s*.35,0);ctx.arc(-s*.85,0,s*.35,0,TAU)}else if(a.shp==='sword'){ctx.rect(-s*.8,-s*.12,s*2.6,s*.24);ctx.rect(-s*.1,-s*.5,s*.2,s)}else if(a.shp==='dart'){ctx.moveTo(s*1.8,0);ctx.lineTo(-s,-s*.18);ctx.lineTo(-s,s*.18);ctx.closePath()}else if(a.shp==='flame'){ctx.moveTo(s*1.3,0);ctx.quadraticCurveTo(0,-s*.9,-s*1.2,-s*.2);ctx.quadraticCurveTo(-s*.6,0,-s*1.2,s*.2);ctx.quadraticCurveTo(0,s*.9,s*1.3,0)}else{ctx.moveTo(s*1.6,0);ctx.lineTo(-s*.4,-s*.55);ctx.lineTo(-s,0);ctx.lineTo(-s*.4,s*.55);ctx.closePath()}ctx.fill();ctx.stroke();ctx.restore()}else{ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(p.x,p.y,a.r*.55,0,TAU);ctx.fill()}}
 ctx.globalAlpha=1;
 for(const g of gh){ctx.globalAlpha=g.l/.35*.5;const s=g.r/28*SS;ctx.drawImage(g.t.sp||SP[D.indexOf(g.t)],g.x-s/2,g.y-s/2,s,s)}ctx.globalAlpha=1;
 for(const b of balls){drawBall(b);drawGuard(b)}for(const f of fxs)drawFx(f);
 for(const f of fxs){if(f.t>=f.hT&&f.t<f.hT+.3){const e=(f.t-f.hT)/.3,o=f.o,c=f.a.col||f.b.t.main;ctx.save();ctx.globalAlpha=1-e;ctx.strokeStyle='#fff';ctx.lineWidth=5*(1-e)+1;ci(o.x,o.y,o.r+e*70);ctx.stroke();ctx.strokeStyle=c;ctx.lineWidth=3;for(let k=0;k<3;k++){const an=f.hT*37+k*1.05,l=(o.r+30)*(1+e);ln(o.x-Math.cos(an)*l,o.y-Math.sin(an)*l,o.x+Math.cos(an)*l,o.y+Math.sin(an)*l)}ctx.restore()}}
 ctx.globalAlpha=1;
 ctx.save();ctx.globalCompositeOperation='lighter';for(const f of fxs){const c=f.a.col||f.b.t.main,gl=glow(c);if(f.t<f.hT){const k=f.t/f.hT,z=f.b.r*(2.4+k*3.2);ctx.globalAlpha=.25+k*.45;ctx.drawImage(gl,f.b.x-z,f.b.y-z,z*2,z*2)}else if(f.t<f.hT+.35){const e=(f.t-f.hT)/.35,z=f.o.r*(3+e*4);ctx.globalAlpha=(1-e)*.8;ctx.drawImage(gl,f.o.x-z,f.o.y-z,z*2,z*2)}}ctx.restore();ctx.globalAlpha=1;
 ctx.strokeStyle='#cfe6ff';ctx.lineWidth=2;for(const q of bl){ctx.globalAlpha=q.l/.2;ctx.strokeStyle=q.col;ctx.beginPath();q.p.forEach((v,i)=>i?ctx.lineTo(v[0],v[1]):ctx.moveTo(v[0],v[1]));ctx.stroke()}
 for(const q of bu){const a=q.l/q.m,e=1-a,r=q.sz*(.5+e*1.1);ctx.globalAlpha=a;ctx.fillStyle='#fff';ctx.strokeStyle=q.col;ctx.lineWidth=3;ctx.beginPath();for(let i=0;i<16;i++){const rr=(i%2?.38:1)*r*(1-e*.4),an=q.a+i*TAU/16;ctx.lineTo(q.x+Math.cos(an)*rr,q.y+Math.sin(an)*rr)}ctx.closePath();ctx.fill();ctx.stroke();ctx.lineWidth=2+a*3;ci(q.x,q.y,q.sz*(.3+e*1.6));ctx.stroke();
  if(q.big){ctx.lineWidth=4*a;ctx.beginPath();for(let i=0;i<10;i++){const an=q.a+i*TAU/10+i*.2,l2=r*(1.8+(i%3)*.5);ctx.moveTo(q.x+Math.cos(an)*r*.6,q.y+Math.sin(an)*r*.6);ctx.lineTo(q.x+Math.cos(an)*l2,q.y+Math.sin(an)*l2)}ctx.stroke()}}
 ctx.globalCompositeOperation='lighter';for(const p of pt){const a=p.l/p.m;ctx.globalAlpha=a;if(p.st){ctx.strokeStyle=p.col;ctx.lineWidth=Math.max(1,p.r*a);ln(p.x,p.y,p.x-p.vx*.05,p.y-p.vy*.05)}else{ctx.fillStyle=p.col;const s=p.r*a+.5;ctx.fillRect(p.x-s,p.y-s,s*2,s*2)}}ctx.globalCompositeOperation='source-over';
 ctx.globalAlpha=1;ctx.textAlign='center';ctx.textBaseline='middle';ctx.lineJoin='round';ctx.lineWidth=4;ctx.strokeStyle='#000a';
 for(const p of pp){ctx.globalAlpha=Math.min(1,p.l*2);ctx.save();ctx.translate(p.x,p.y);if(p.rot){ctx.rotate(p.rot);const z=1+Math.max(0,p.l-.8)*2.5;ctx.scale(z,z)}ctx.font='italic 800 '+p.sz+'px "Trebuchet MS",sans-serif';ctx.strokeText(p.txt,0,0);ctx.fillStyle=p.col;ctx.fillText(p.txt,0,0);ctx.restore()}
 an.forEach((q,i)=>{const t=1-q.l/1.1;ctx.globalAlpha=Math.min(1,q.l*3,t*8);ctx.font='900 '+Math.round(26+t*8)+'px "Trebuchet MS",sans-serif';ctx.lineWidth=6;ctx.strokeText(q.txt,W/2,70+i*34);ctx.fillStyle=q.col;ctx.fillText(q.txt,W/2,70+i*34)});
 ctx.restore();ctx.globalAlpha=1;
if(ifr>0){const inv=ifr>ifm/2;ctx.save();ctx.globalAlpha=inv?.4:.3;ctx.fillStyle=inv?'#fff':'#000';ctx.fillRect(0,0,W,H);ctx.globalAlpha=1;ctx.strokeStyle=inv?'#000':'#fff';ctx.lineWidth=2.5;for(let i=0;i<30;i++){const an=i*TAU/46+(i*13%7)*.03,r1=40+(i*29%60),r2=r1+260+(i*41%200);ln(ipx+Math.cos(an)*r1,ipy+Math.sin(an)*r1,ipx+Math.cos(an)*r2,ipy+Math.sin(an)*r2)}ctx.restore()}
 if(cut){const q=cut,t=1-q.l/q.m,e=1-Math.pow(1-Math.min(1,t*5),3),al=Math.min(1,q.l*5),dir=q.side?1:-1,cy=H/2,px=q.side?W-165:165;
  ctx.save();ctx.globalAlpha=al*.62;ctx.fillStyle='#04040a';ctx.fillRect(0,0,W,H);
  ctx.globalAlpha=al*.45;ctx.strokeStyle=q.col;ctx.lineWidth=2;for(let i=0;i<28;i++){const an=i*TAU/28+t*.25,r1=120+(i*37%60),r2=r1+130+(i*53%170);ln(W/2+Math.cos(an)*r1*1.7,cy+Math.sin(an)*r1,W/2+Math.cos(an)*r2*1.7,cy+Math.sin(an)*r2)}
  ctx.translate(dir*(1-e)*W,0);ctx.globalAlpha=al;ctx.fillStyle=q.main;ctx.beginPath();ctx.moveTo(-60,cy-72);ctx.lineTo(W+60,cy-98);ctx.lineTo(W+60,cy+78);ctx.lineTo(-60,cy+104);ctx.closePath();ctx.fill();
  ctx.fillStyle='#0b0c12';ctx.beginPath();ctx.moveTo(-60,cy-62);ctx.lineTo(W+60,cy-88);ctx.lineTo(W+60,cy+68);ctx.lineTo(-60,cy+94);ctx.closePath();ctx.fill();
  const bob=1+Math.sin(t*6)*.03,sz=230*bob;ctx.drawImage(q.sp,px-sz/2,cy-sz/2-14,sz,sz);
  const tx=q.side?W-300:300;ctx.textAlign=q.side?'right':'left';ctx.textBaseline='middle';ctx.lineJoin='round';
  ctx.font='900 13px "Trebuchet MS",sans-serif';ctx.fillStyle=q.col;ctx.fillText(q.tag+'  \u00b7  P'+(q.side+1),tx,cy-48);
  let fz=40;ctx.font='italic 900 '+fz+'px "Trebuchet MS",sans-serif';while(ctx.measureText(q.nm).width>380&&fz>16){fz-=2;ctx.font='italic 900 '+fz+'px "Trebuchet MS",sans-serif'}
  ctx.lineWidth=5;ctx.strokeStyle='#000';ctx.strokeText(q.nm,tx,cy-14);ctx.fillStyle='#fff';ctx.fillText(q.nm,tx,cy-14);
  fz=26;ctx.font='italic 900 '+fz+'px "Trebuchet MS",sans-serif';while(ctx.measureText(q.mv).width>380&&fz>14){fz-=2;ctx.font='italic 900 '+fz+'px "Trebuchet MS",sans-serif'}
  ctx.strokeText(q.mv,tx,cy+30);ctx.fillStyle=q.col;ctx.fillText(q.mv,tx,cy+30);ctx.restore()}
 for(const q of cin){const t=1-q.l/q.m,e=1-Math.pow(1-Math.min(1,t*7),3),dir=q.side?1:-1,y0=58+q.side*64,al=Math.min(1,q.l*6);
  ctx.save();ctx.translate(dir*(1-e)*W,0);ctx.globalAlpha=al*.4;ctx.fillStyle='#05050c';ctx.beginPath();ctx.moveTo(-60,y0);ctx.lineTo(W+60,y0-12);ctx.lineTo(W+60,y0+48);ctx.lineTo(-60,y0+60);ctx.closePath();ctx.fill();
  ctx.globalAlpha=al;ctx.fillStyle=q.main;ctx.beginPath();ctx.moveTo(-60,y0+60);ctx.lineTo(W+60,y0+48);ctx.lineTo(W+60,y0+55);ctx.lineTo(-60,y0+67);ctx.closePath();ctx.fill();
  ctx.strokeStyle=q.main;ctx.lineWidth=2;ctx.globalAlpha=al*.5;for(let i=0;i<10;i++){const x=(((i*83-t*dir*1500)%(W+160))+W+160)%(W+160)-80,y=y0+8+(i*17%36);ln(x,y,x+70+(i%3)*30,y)}
  ctx.globalAlpha=al;ctx.textAlign=q.side?'right':'left';const tx=q.side?W-36:36;ctx.font='italic 900 36px "Trebuchet MS",sans-serif';ctx.lineWidth=7;ctx.strokeStyle='#000';ctx.strokeText(q.txt,tx,y0+27);ctx.fillStyle=q.main;ctx.fillText(q.txt,tx+3,y0+30);ctx.fillStyle='#fff';ctx.fillText(q.txt,tx,y0+27);ctx.restore()}
 if(state==='cd'){const n=Math.ceil(cdn/.8);ctx.font='900 90px "Trebuchet MS",sans-serif';ctx.fillStyle='#f1ece2';ctx.fillText(Math.max(1,n),W/2,H/2)}
 if(imp>0){ctx.globalAlpha=Math.min(.22,imp*3);ctx.fillStyle='#fff';ctx.fillRect(0,0,W,H);ctx.strokeStyle='#000';ctx.lineWidth=3;ctx.beginPath();for(let i=0;i<36;i++){const an=i*TAU/36+i*.37,r1=40+(i%4)*14;ctx.moveTo(ix+Math.cos(an)*r1,iy+Math.sin(an)*r1);ctx.lineTo(ix+Math.cos(an)*900,iy+Math.sin(an)*900)}ctx.stroke();ctx.globalAlpha=1}
 if(fl>0){ctx.fillStyle='rgba(255,255,255,'+(fl*.07)+')';ctx.fillRect(0,0,W,H)}
 if(G.on&&(state==='play'||state==='cd')){ctx.font='800 14px "Trebuchet MS",sans-serif';ctx.fillStyle='#8d9099';ctx.fillText('ROUND '+G.round+' / 5'+(G.round===5?' · BOSS':''),W/2,18)}
}
const ln=(x1,y1,x2,y2)=>{ctx.beginPath();ctx.moveTo(x1,y1);ctx.lineTo(x2,y2);ctx.stroke()},ci=(x,y,r)=>{ctx.beginPath();ctx.arc(x,y,r,0,TAU)};
function drawArm(b,x2,y2,w){b._af=performance.now();if(!/LUFFY/.test(b.t.name)){const dx0=x2-b.x,dy0=y2-b.y,l0=Math.hypot(dx0,dy0),mx=b.r*3.6;if(l0>mx){x2=b.x+dx0/l0*mx;y2=b.y+dy0/l0*mx}}
 const dx=x2-b.x,dy=y2-b.y,l=Math.hypot(dx,dy)||1,an=Math.atan2(dy,dx),th=w*(1-Math.min(.4,l/800)),fr=w*.8+6;
 ctx.strokeStyle=b.t.dark;ctx.lineWidth=th+6;ln(b.x,b.y,x2,y2);
 ctx.strokeStyle=b.t.main;ctx.lineWidth=th;ln(b.x,b.y,x2,y2);
 ctx.strokeStyle=b.t.light;ctx.globalAlpha=.55;ctx.lineWidth=th*.28;ln(b.x,b.y-th*.22,x2,y2-th*.22);ctx.globalAlpha=1;
 ctx.fillStyle=b.t.main;ctx.strokeStyle=b.t.dark;ctx.lineWidth=5;ci(x2,y2,fr);ctx.fill();ctx.stroke();
 ctx.save();ctx.translate(x2,y2);ctx.rotate(an);ctx.strokeStyle=b.t.dark;ctx.lineWidth=3;for(let i=-1;i<=1;i++)ln(fr*.15,i*fr*.42,fr*.9,i*fr*.42);ctx.restore()}
const BM=(w0,cols,gc,rc,nr,ch)=>F=>{const{b,o,t,hT,pa,ux,uy,d}=F,x0=b.x+ux*(b.r+6),y0=b.y+uy*(b.r+6);
 if(t<hT){const q=ch*(.4+t/hT*.6);ctx.globalAlpha=.9;ctx.drawImage(glow(gc),x0-q*2,y0-q*2,q*4,q*4);ctx.fillStyle='#fff';ci(x0,y0,q*.4);ctx.fill();return}
 const x1=o.x+ux*700,y1=o.y+uy*700,w=w0*pa;ctx.globalAlpha=pa;cols.forEach((c,i)=>{ctx.strokeStyle=c;ctx.lineWidth=w*(1-i*.34);ln(x0,y0,x1,y1)});
 ctx.strokeStyle=rc;ctx.lineWidth=3;for(let i=0;i<nr;i++){const q=(t*2.2+i/nr)%1;ctx.beginPath();ctx.ellipse(x0+ux*d*q,y0+uy*d*q,w*.55,6,Math.atan2(uy,ux)+1.5708,0,TAU);ctx.stroke()}
 ctx.drawImage(glow(gc),o.x-w*2,o.y-w*2,w*4,w*4)};
const SIG={
kame:BM(50,['#2a8cff','#9fdcff','#fff'],'#8fd8ff','#cfeeff',3,34),
flash:BM(78,['#ffb300','#ffe066','#fff'],'#ffe066','#fff6c0',6,44),
rei:BM(14,['#18d0b0','#b6fff0','#fff'],'#7dffd0','#b6fff0',5,20),
roar(F){const{b,t,hT,k,pa,ux,uy,d}=F,kk=t<hT?k:1;for(let j=0;j<16;j++){const q=Math.max(0,kk-j*.02),w=Math.sin(t*20+j)*q*34,x=b.x+ux*(d*q+b.r)-uy*w,y=b.y+uy*(d*q+b.r)+ux*w;ctx.globalAlpha=pa*.8;ctx.fillStyle=j%3?'#ff6a1f':j%2?'#ffc247':'#fff3a0';ci(x,y,8+q*30);ctx.fill()}},
lance(F){const{b,o,t,hT,k,pa,ux,uy}=F,kk=t<hT?k:1;ctx.globalAlpha=pa;ctx.fillStyle='#e8fbff';ctx.strokeStyle='#7fd8ff';ctx.lineWidth=3;
 for(let i=-2;i<=2;i++){const f2=i*18*(1-kk*.6),x=b.x+(o.x-b.x)*kk-uy*f2,y=b.y+(o.y-b.y)*kk+ux*f2;ctx.beginPath();ctx.moveTo(x+ux*16,y+uy*16);ctx.lineTo(x-uy*6-ux*8,y+ux*6-uy*8);ctx.lineTo(x-ux*50,y-uy*50);ctx.lineTo(x+uy*6-ux*8,y-ux*6-uy*8);ctx.closePath();ctx.fill();ctx.stroke()}},
zig(F){const{b,o,t,pa,ux,uy}=F,s=Math.floor(t*40);ctx.globalAlpha=pa;for(const[c,w]of[['#2bffe0',5],['#fff',2]]){ctx.strokeStyle=c;ctx.lineWidth=w;ctx.beginPath();ctx.moveTo(b.x,b.y);for(let i=1;i<9;i++){const q=i/9,j=Math.sin(s*12.9+i*78.2)*34;ctx.lineTo(b.x+(o.x-b.x)*q-uy*j,b.y+(o.y-b.y)*q+ux*j)}ctx.lineTo(o.x,o.y);ctx.stroke()}},
sandfist(F){const{o,t,hT,k,pa}=F,e=t<hT?k:1,r=150-(150-o.r-8)*e;ctx.globalAlpha=pa;ctx.lineWidth=11;for(let i=0;i<14;i++){const an=i*TAU/14+t*1.5;ctx.strokeStyle=i%2?'#d9a45b':'#a87a3a';ln(o.x+Math.cos(an)*r,o.y+Math.sin(an)*r,o.x+Math.cos(an+.5)*(r+70),o.y+Math.sin(an+.5)*(r+70))}ctx.fillStyle='#d9a45b';ctx.globalAlpha=pa*.6*e;ci(o.x,o.y,o.r+10);ctx.fill();if(t>=hT){ctx.globalAlpha=pa;ctx.strokeStyle='#fff';ctx.lineWidth=4;ci(o.x,o.y,o.r+14);ctx.stroke()}},
chidori(F){const{b,o,t,hT,pa,px,py,ux,uy}=F,s=Math.floor(t*50),E=t<hT?[px,py]:[o.x,o.y];ctx.globalAlpha=pa;for(let m=0;m<4;m++){ctx.strokeStyle=m?'#8fc8ff':'#fff';ctx.lineWidth=m?2:3.5;ctx.beginPath();ctx.moveTo(b.x,b.y);for(let i=1;i<=7;i++){const q=i/7,j=Math.sin(s*7.7+m*31+i*9.1)*26*(1-q*.4);ctx.lineTo(b.x+(E[0]-b.x)*q-uy*j,b.y+(E[1]-b.y)*q+ux*j)}ctx.stroke()}ctx.drawImage(glow('#9fd4ff'),E[0]-30,E[1]-30,60,60)},
rasen(F){const{o,t,hT,pa,px,py}=F,c=t<hT?[px,py]:[o.x,o.y];ctx.globalAlpha=pa;ctx.drawImage(glow('#6fd0ff'),c[0]-44,c[1]-44,88,88);ctx.strokeStyle='#eaffff';ctx.lineWidth=3;for(let i=0;i<4;i++){const an=t*18+i*TAU/4;ctx.beginPath();ctx.arc(c[0],c[1],16,an,an+1.8);ctx.stroke()}ctx.fillStyle='#fff';ci(c[0],c[1],7);ctx.fill()},
nuke(F){const{b,o,t,hT,pa}=F;if(t<hT){const c=t/hT,x=b.x,y=b.y-46,r=26+c*14;ctx.globalAlpha=.4+c*.5;ctx.strokeStyle='#ff5a8a';ctx.lineWidth=3;ci(x,y,r);ctx.stroke();ci(x,y,r*.7);ctx.stroke();ctx.beginPath();for(let i=0;i<6;i++){const an=t*5+i*2*TAU/5;ctx.lineTo(x+Math.cos(an)*r,y+Math.sin(an)*r)}ctx.closePath();ctx.stroke();return}
 const e=clamp((t-hT)/.5,0,1),r=30+e*190;ctx.globalAlpha=pa;ctx.drawImage(glow('#ff9a3a'),o.x-r*1.6,o.y-r*1.6,r*3.2,r*3.2);ctx.fillStyle='#ffb36b';ci(o.x,o.y-r*.3,r*.6);ctx.fill();ctx.fillStyle='#fff';ci(o.x,o.y,r*.4);ctx.fill()},
rain(F){const{b,o,t,pa,ux,uy}=F;ctx.globalAlpha=pa;ctx.strokeStyle='#bfe0ff';ctx.lineWidth=3;for(let i=0;i<16;i++){const q=(t*3+i*.37)%1,f2=(((i*7)%5)-2)*14,q2=Math.max(0,q-.12);ln(b.x+(o.x-b.x)*q2-uy*f2,b.y+(o.y-b.y)*q2+ux*f2,b.x+(o.x-b.x)*q-uy*f2,b.y+(o.y-b.y)*q+ux*f2);ctx.drawImage(glow('#9fd0ff'),b.x+(o.x-b.x)*q-uy*f2-8,b.y+(o.y-b.y)*q+ux*f2-8,16,16)}},
ten(F){const{o,pa,a,f,post}=F;if(post||f.h>=(a.hits||1)-1){ctx.fillStyle='#fff';ctx.globalAlpha=pa*.07;ctx.fillRect(0,0,W,H);ctx.globalAlpha=pa;ctx.fillStyle='#ff2020';ctx.strokeStyle='#000';ctx.lineWidth=6;ctx.font='900 100px "Trebuchet MS",sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.strokeText('\u5929',o.x,o.y-20);ctx.fillText('\u5929',o.x,o.y-20)}else{ctx.globalAlpha=pa;ctx.strokeStyle='#ff3030';ctx.lineWidth=3;for(let i=0;i<6;i++){const an=f.h*2.4+i*1.1;ln(o.x+Math.cos(an)*90,o.y+Math.sin(an)*90,o.x-Math.cos(an)*90,o.y-Math.sin(an)*90)}}},
whirl(F){const{o,t,pa}=F;ctx.globalAlpha=pa;ctx.strokeStyle='#dfe9f5';ctx.lineWidth=4;for(let i=0;i<5;i++){const an=t*14+i*TAU/5;ctx.beginPath();ctx.arc(o.x,o.y,40+i*9,an,an+1.2);ctx.stroke()}ctx.strokeStyle='#fff';ctx.lineWidth=2;ctx.beginPath();ctx.arc(o.x,o.y,28,-t*12,-t*12+2);ctx.stroke()},
xcut(F){const{o,pa,f}=F,s=f.h%2?1:-1;ctx.globalAlpha=pa;for(const[c,w]of[['#bfd0ff',5],['#fff',2]]){ctx.strokeStyle=c;ctx.lineWidth=w;ln(o.x-s*70,o.y-70,o.x+s*70,o.y+70);ln(o.x+s*70,o.y-70,o.x-s*70,o.y+70)}}
};
const FS=(c1,c2,r)=>F=>{const{o,t,pa,f}=F;ctx.globalAlpha=pa;for(let i=0;i<10;i++){const an=t*31+i*2.4,rd=((i*37)%50)+12*Math.sin(t*40+i),x=o.x+Math.cos(an)*rd,y=o.y+Math.sin(an*1.3)*rd*.8;ctx.fillStyle=c1;ctx.strokeStyle=c2;ctx.lineWidth=2;ci(x,y,r);ctx.fill();ctx.stroke()}for(let i=0;i<5;i++){const an=f.h*2.4+i*1.26;ln(o.x+Math.cos(an)*60,o.y+Math.sin(an)*60,o.x+Math.cos(an)*110,o.y+Math.sin(an)*110)}};
Object.assign(SIG,{
ora:FS('#6b8cff','#fff',11),hyaku:FS('#8ad0ff','#fff',8),
enuma:BM(62,['#c01010','#ff6a4a','#fff'],'#ff4a3a','#ffb0a0',5,40),
knives(F){const{b,o,t,pa,ux,uy}=F;ctx.globalAlpha=.05*pa;ctx.fillStyle='#ffd800';ctx.fillRect(0,0,W,H);ctx.globalAlpha=pa;ctx.fillStyle='#e8e8f0';ctx.strokeStyle='#555';ctx.lineWidth=1.5;for(let i=0;i<9;i++){const q=(t*4+i*.11)%1,f2=(((i*5)%9)-4)*11,x=b.x+(o.x-b.x)*q-uy*f2,y=b.y+(o.y-b.y)*q+ux*f2;ctx.beginPath();ctx.moveTo(x+ux*14,y+uy*14);ctx.lineTo(x-uy*4-ux*8,y+ux*4-uy*8);ctx.lineTo(x+uy*4-ux*8,y-ux*4-uy*8);ctx.closePath();ctx.fill();ctx.stroke()}},
kirin(F){const{o,t,hT,pa}=F;ctx.globalAlpha=Math.min(.18,(t<hT?t/hT:1)*.18)*pa;ctx.fillStyle='#050515';ctx.fillRect(0,0,W,H);ctx.globalAlpha=pa;if(t<hT*.7)return;const s=Math.floor(t*40);for(const[c,w]of[['#7a6bff',14],['#dcd6ff',6],['#fff',2.5]]){ctx.strokeStyle=c;ctx.lineWidth=w*pa;ctx.beginPath();ctx.moveTo(o.x+Math.sin(s)*14,0);for(let i=1;i<8;i++)ctx.lineTo(o.x+Math.sin(s*3.1+i*5.7)*40*(1-i/9),o.y*i/8);ctx.lineTo(o.x,o.y);ctx.stroke()}ctx.drawImage(glow('#9a8bff'),o.x-80,o.y-80,160,160)},
tri(F){const{o,t,hT,pa}=F,e=t<hT?Math.min(1,t/hT*1.4):1;ctx.globalAlpha=pa;for(let i=-1;i<=1;i++){const y0=o.y+i*34;for(const[c,w]of[['#7dffa0',9],['#fff',3]]){ctx.strokeStyle=c;ctx.lineWidth=w;ln(o.x-110,y0-60,o.x-110+220*e,y0+60)}}ctx.drawImage(glow('#7dffa0'),o.x-60,o.y-60,120,120)},
babylon(F){const{b,o,t,pa,ux,uy}=F;ctx.globalAlpha=pa;ctx.strokeStyle='#ffd24a';ctx.lineWidth=3;for(let i=0;i<5;i++){const x=b.x-uy*(i-2)*34-ux*30,y=b.y+ux*(i-2)*34-uy*30-20+Math.abs(i-2)*8,r=14+Math.sin(t*12+i)*3;ci(x,y,r);ctx.stroke();ci(x,y,r*.5);ctx.stroke();const q=(t*5+i*.2)%1,sx=x+(o.x-x)*q,sy=y+(o.y-y)*q,an=Math.atan2(o.y-y,o.x-x),c=Math.cos(an),n=Math.sin(an);ctx.fillStyle='#fff3b0';ctx.beginPath();ctx.moveTo(sx+c*16,sy+n*16);ctx.lineTo(sx-c*14+n*4,sy-n*14-c*4);ctx.lineTo(sx-c*14-n*4,sy-n*14+c*4);ctx.fill()}},
tiger(F){const{b,o,t,hT,pa,px,py,ux,uy}=F,E=t<hT?[px,py]:[o.x,o.y];ctx.globalAlpha=pa;for(let j=10;j>=1;j--){const q=j/10,x=b.x+(E[0]-b.x)*(1-q*.6)-uy*Math.sin(t*14+j)*10,y=b.y+(E[1]-b.y)*(1-q*.6)+ux*Math.sin(t*14+j)*10;ctx.fillStyle=j%2?'#ff6a1f':'#ffc247';ci(x,y,14+(10-j)*2);ctx.fill()}
 ctx.fillStyle='#ff4a10';ci(E[0],E[1],34);ctx.fill();ctx.fillStyle='#ffd23f';ci(E[0],E[1],24);ctx.fill();ctx.fillStyle='#ff4a10';for(const s of[-1,1]){ctx.beginPath();ctx.moveTo(E[0]+s*14,E[1]-26);ctx.lineTo(E[0]+s*30,E[1]-48);ctx.lineTo(E[0]+s*30,E[1]-20);ctx.fill()}ctx.fillStyle='#300';for(const s of[-1,1]){ctx.beginPath();ctx.moveTo(E[0]+s*5,E[1]-4);ctx.lineTo(E[0]+s*16,E[1]-8);ctx.lineTo(E[0]+s*12,E[1]+2);ctx.fill()}ctx.beginPath();ctx.arc(E[0],E[1]+10,9,0,3.14);ctx.fill()},
dball(F){const{b,o,t,hT,pa}=F,c0=hT*.45;if(t<c0){const c=t/c0,r=6+c*30,x=b.x,y=b.y-b.r-14-c*30;ctx.globalAlpha=.9;ctx.strokeStyle='#fff';ctx.lineWidth=3;ln(b.x,b.y-b.r,x,y+r);ctx.drawImage(glow('#d94aff'),x-r*2,y-r*2,r*4,r*4);ctx.fillStyle='#b04aff';ci(x,y,r);ctx.fill();return}
 const q=Math.min(1,(t-c0)/(hT-c0)),c=t<hT?[b.x+(o.x-b.x)*q,b.y+(o.y-b.y)*q]:[o.x,o.y],r=t<hT?36:36+(t-hT)*160;ctx.globalAlpha=pa;ctx.drawImage(glow('#d94aff'),c[0]-r*2,c[1]-r*2,r*4,r*4);ctx.fillStyle='#8a2ad9';ci(c[0],c[1],r);ctx.fill();ctx.strokeStyle='#ffd0ff';ctx.lineWidth=3;ci(c[0],c[1],r*.6);ctx.stroke()}
});
const P3=(x,y,z,ax,ay,cx,cy,sc)=>{let c=Math.cos(ay),s=Math.sin(ay);const X=x*c+z*s;let Z=-x*s+z*c;c=Math.cos(ax);s=Math.sin(ax);const Y=y*c-Z*s;Z=y*s+Z*c;const f=300/(300+Z*sc);return[cx+X*f*sc,cy+Y*f*sc,Z]};
Object.assign(SIG,{
cube(F){const{o,t,hT,pa,col}=F,q=t<hT?t/hT:1,S=(14+q*36)*(t<hT?1:1+(t-hT)*1.5),cy=o.y-(1-q)*220,V=[];for(let i=0;i<8;i++)V.push(P3(i&1?1:-1,i&2?1:-1,i&4?1:-1,t*3.1,t*4.3,o.x,cy,S));
 const Q=[[0,1,3,2],[4,5,7,6],[0,1,5,4],[2,3,7,6],[0,2,6,4],[1,3,7,5]].map((f,i)=>({f,i,z:f.reduce((s,j)=>s+V[j][2],0)})).sort((a,b)=>b.z-a.z);
 ctx.globalAlpha=.4*pa;ctx.fillStyle='#000';ctx.beginPath();ctx.ellipse(o.x,o.y+S*.9,S*(.6+(1-q)*.4),S*.25,0,0,TAU);ctx.fill();ctx.globalAlpha=pa*.92;ctx.lineWidth=2;ctx.strokeStyle='#fff';
 for(const{f,i}of Q){ctx.beginPath();f.forEach((j,n)=>n?ctx.lineTo(V[j][0],V[j][1]):ctx.moveTo(V[j][0],V[j][1]));ctx.closePath();ctx.fillStyle=col;ctx.fill();ctx.fillStyle='rgba(0,0,0,'+(.08+i*.07)+')';ctx.fill();ctx.stroke()}},
sphere3d(F){const{b,o,t,hT,pa,col}=F,q=t<hT?t/hT:1,x=b.x+(o.x-b.x)*q,y=b.y-46*Math.sin(q*Math.PI)+(o.y-b.y)*q,r=16+q*30+(t>=hT?(t-hT)*150:0);ctx.globalAlpha=pa;ctx.drawImage(glow(col),x-r*2.2,y-r*2.2,r*4.4,r*4.4);const g=ctx.createRadialGradient(x-r*.4,y-r*.45,r*.1,x,y,r);g.addColorStop(0,'#fff');g.addColorStop(.35,col);g.addColorStop(1,'#000');ctx.fillStyle=g;ci(x,y,r);ctx.fill();ctx.strokeStyle='#fff';ctx.lineWidth=2.5;for(let i=0;i<2;i++){ctx.beginPath();ctx.ellipse(x,y,r*1.7,r*(.35+.2*Math.sin(t*5+i*2)),t*2+i*1.57,0,TAU);ctx.stroke()}},
tunnel(F){const{b,o,t,pa,col,ux,uy}=F,an=Math.atan2(uy,ux);ctx.lineWidth=3;ctx.strokeStyle=col;for(let i=0;i<9;i++){const z=(t*1.6+i/9)%1,x=b.x+(o.x-b.x)*z,y=b.y+(o.y-b.y)*z,s=8+z*z*80;ctx.globalAlpha=pa*(.25+z*.6);ctx.beginPath();ctx.ellipse(x,y,s*.35,s,an,0,TAU);ctx.stroke();if(i%3==0){ctx.strokeStyle='#fff';ctx.beginPath();ctx.ellipse(x,y,s*.3,s*.9,an,0,TAU);ctx.stroke();ctx.strokeStyle=col}}ctx.globalAlpha=pa;ln(b.x,b.y,o.x,o.y);ctx.drawImage(glow(col),o.x-50,o.y-50,100,100)},
meteor3d(F){const{o,t,hT,pa,col}=F,q=t<hT?t/hT:1,e=q*q,r=14+e*44,y=o.y-(1-e)*300;ctx.globalAlpha=.45*pa;ctx.fillStyle='#000';ctx.beginPath();ctx.ellipse(o.x,o.y+o.r*.6,6+e*70,3+e*26,0,0,TAU);ctx.fill();ctx.globalAlpha=pa;if(t>=hT){ctx.strokeStyle=col;ctx.lineWidth=5;ctx.beginPath();ctx.ellipse(o.x,o.y+o.r*.6,30+(t-hT)*320,12+(t-hT)*120,0,0,TAU);ctx.stroke();return}
 ctx.strokeStyle=col;ctx.lineWidth=r*.5;ln(o.x+14,y-r*3.4,o.x,y-r*.6);ctx.drawImage(glow(col),o.x-r*2,y-r*2,r*4,r*4);const g=ctx.createRadialGradient(o.x-r*.4,y-r*.4,2,o.x,y,r);g.addColorStop(0,'#fff');g.addColorStop(.4,col);g.addColorStop(1,'#220');ctx.fillStyle=g;ctx.beginPath();for(let i=0;i<9;i++){const a=i*TAU/9+t*3,rr=r*(.8+.2*Math.sin(i*5.3));ctx.lineTo(o.x+Math.cos(a)*rr,y+Math.sin(a)*rr)}ctx.closePath();ctx.fill()},
saw(F){const{b,o,t,hT,pa,col,ux,uy}=F,q=t<hT?t/hT:1,x=b.x+(o.x-b.x)*q-uy*Math.sin(q*Math.PI)*80,y=b.y+(o.y-b.y)*q+ux*Math.sin(q*Math.PI)*80;ctx.globalAlpha=.25*pa;ctx.drawImage(glow(col),x-60,y-60,120,120);ctx.globalAlpha=pa;ctx.translate(x,y);ctx.rotate(.5);ctx.scale(1,.45+.5*Math.abs(Math.cos(t*5)));ctx.rotate(t*16);ctx.fillStyle=col;ctx.strokeStyle='#fff';ctx.lineWidth=2.5;ctx.beginPath();for(let i=0;i<24;i++){const a=i*TAU/24,r=i%2?26:34;ctx.lineTo(Math.cos(a)*r,Math.sin(a)*r)}ctx.closePath();ctx.fill();ctx.stroke();ctx.fillStyle='#0008';ci(0,0,12);ctx.fill()},
pillars3d(F){const{o,t,hT,pa,col}=F,q=t<hT?Math.min(1,t/hT*1.3):1;ctx.globalAlpha=pa;for(let i=0;i<7;i++){const x=o.x+(i-3)*26,h=(40+((i*37)%5)*22)*q*(1-Math.abs(i-3)*.08),w=22,y=o.y+34;ctx.fillStyle=col;ctx.fillRect(x-w/2,y-h,w,h);ctx.fillStyle='#fff6';ctx.beginPath();ctx.moveTo(x-w/2,y-h);ctx.lineTo(x-w/2+8,y-h-9);ctx.lineTo(x+w/2+8,y-h-9);ctx.lineTo(x+w/2,y-h);ctx.fill();ctx.fillStyle='#0006';ctx.beginPath();ctx.moveTo(x+w/2,y-h);ctx.lineTo(x+w/2+8,y-h-9);ctx.lineTo(x+w/2+8,y-9);ctx.lineTo(x+w/2,y);ctx.fill()}},
gyro(F){const{o,t,hT,pa,col}=F,q=t<hT?t/hT:1,R2=110-70*q;ctx.globalAlpha=pa;ctx.strokeStyle=col;ctx.lineWidth=4;for(let i=0;i<3;i++){const tl=.25+.75*Math.abs(Math.sin(t*2.4+i*1.05)),rot=t*1.7+i*1.05,a=t*5+i*2.1,u=Math.cos(a)*R2,v=Math.sin(a)*R2*tl;ctx.beginPath();ctx.ellipse(o.x,o.y,R2,R2*tl,rot,0,TAU);ctx.stroke();ctx.fillStyle='#fff';ci(o.x+u*Math.cos(rot)-v*Math.sin(rot),o.y+u*Math.sin(rot)+v*Math.cos(rot),7);ctx.fill()}ctx.drawImage(glow(col),o.x-50,o.y-50,100,100)},
blackhole3d(F){const{o,t,hT,pa,col}=F,s=t<hT?t/hT:Math.max(.2,pa);ctx.globalAlpha=pa;ctx.drawImage(glow(col),o.x-110*s,o.y-110*s,220*s,220*s);ctx.translate(o.x,o.y);ctx.rotate(-.35);ctx.strokeStyle=col;for(let i=0;i<4;i++){ctx.lineWidth=7-i;ctx.globalAlpha=pa*(.8-i*.15);ctx.beginPath();ctx.ellipse(0,0,(78-i*10)*s,(22-i*3)*s,0,0,TAU);ctx.stroke()}ctx.globalAlpha=pa;ctx.fillStyle='#000';ci(0,0,20*s);ctx.fill();ctx.strokeStyle='#fff';ctx.lineWidth=2;ci(0,0,20*s);ctx.stroke();ctx.fillStyle='#fff';for(let i=0;i<14;i++){const a=t*(4+i%3)+i*.9,r=(78-(i%4)*10)*s;ci(Math.cos(a)*r,Math.sin(a)*r*.28,2.2);ctx.fill()}}
});
const GLW=(c,x,y,r)=>ctx.drawImage(glow(c),x-r,y-r,r*2,r*2),POS=F=>{const q=F.t<F.hT?F.k:1;return[F.b.x+(F.o.x-F.b.x)*q,F.b.y+(F.o.y-F.b.y)*q]};
const EXC=BM(72,['#2a6bff','#ffe27a','#fff'],'#ffe27a','#fff6c0',2,60);
Object.assign(SIG,{
detroit(F){const{b,o,t,hT,pa}=F,[x,y]=POS(F);ctx.globalAlpha=pa;drawArm(b,x,y,22);GLW('#3fe06a',x,y,70);ctx.strokeStyle='#b6ffc8';ctx.lineWidth=3;for(let i=0;i<6;i++){const a=t*30+i*1.05;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+Math.cos(a)*34,y+Math.sin(a)*34);ctx.lineTo(x+Math.cos(a+.35)*62,y+Math.sin(a+.35)*62);ctx.stroke()}if(t>=hT){ctx.strokeStyle='#3fe06a';ctx.lineWidth=7;ci(o.x,o.y,30+(t-hT)*420);ctx.stroke()}},
gonfist(F){const{t,hT,pa,ux,uy}=F,[x,y]=POS(F),r=t<hT?20+F.k*30:50;ctx.globalAlpha=pa;GLW('#ffe066',x,y,r*2.4);ctx.fillStyle='#ffd84a';ctx.strokeStyle='#fff';ctx.lineWidth=3;ci(x,y,r);ctx.fill();ctx.stroke();ctx.strokeStyle='#b8860b';for(let i=-1;i<=1;i++)ln(x+ux*r*.2-uy*i*r*.45,y+uy*r*.2+ux*i*r*.45,x+ux*r*.8-uy*i*r*.45,y+uy*r*.8+ux*i*r*.45);ctx.strokeStyle='#ffe066';ctx.lineWidth=2;for(let i=0;i<8;i++){const s=((t*3+i/8)%1)*90,j=(i-4)*8;ln(x-ux*(r+s)-uy*j,y-uy*(r+s)+ux*j,x-ux*(r+s+26)-uy*j,y-uy*(r+s+26)+ux*j)}},
magmafist(F){const{o,t,hT,pa}=F;ctx.globalAlpha=pa;for(let i=0;i<3;i++){const q=Math.max(0,Math.min(1,t/hT*1.4-i*.18)),e=q*q,x=o.x+(i-1)*46,y=o.y-(1-e)*320;if(q<=0)continue;GLW('#ff5a1f',x,y,54);ctx.fillStyle='#ff4a10';ctx.strokeStyle='#ffd23f';ctx.lineWidth=3;ci(x,y,22);ctx.fill();ctx.stroke();ctx.fillStyle='#3a0a00';ci(x,y,11);ctx.fill();ctx.strokeStyle='#ff8a2a';ctx.lineWidth=8;ln(x,y-22,x,y-90-i*10)}if(t>=hT){ctx.strokeStyle='#ff4a10';ctx.lineWidth=6;ci(o.x,o.y,24+(t-hT)*380);ctx.stroke();GLW('#ff6a1f',o.x,o.y,90)}},
stonefist(F){const{o,t,hT,pa,k}=F,e=t<hT?k*k:1,off=(1-e)*260+o.r+22;ctx.globalAlpha=pa;for(const s of[-1,1]){const x=o.x+s*off;ctx.fillStyle='#a68a64';ctx.strokeStyle='#3d2f1d';ctx.lineWidth=4;ctx.beginPath();for(let i=0;i<7;i++){const a=i*TAU/7+s,r=34+(i%2)*8;ctx.lineTo(x+Math.cos(a)*r,o.y+Math.sin(a)*r)}ctx.closePath();ctx.fill();ctx.stroke();ctx.strokeStyle='#d8c098';ctx.lineWidth=2;ln(x-10,o.y-14,x+8,o.y+10)}if(t>=hT){ctx.strokeStyle='#c8a878';ctx.lineWidth=6;ci(o.x,o.y,24+(t-hT)*320);ctx.stroke()}},
dharma(F){const{b,o,t,hT,pa}=F,w=(x,y,r,a)=>{if(window.BBMAH){BBMAH.wheel(ctx,x,y,r*1.47,{ang:a,spin:t<hT?8:20,glow:1,form:1,flash:t<hT?0:.35,K:t<hT?.3:.55,t});return}ctx.strokeStyle='#ffd24a';ctx.lineWidth=4;ci(x,y,r);ctx.stroke();ci(x,y,r*.35);ctx.stroke();for(let i=0;i<8;i++){const q=a+i*TAU/8;ln(x+Math.cos(q)*r*.35,y+Math.sin(q)*r*.35,x+Math.cos(q)*r*1.25,y+Math.sin(q)*r*1.25)}};ctx.globalAlpha=pa;if(t<hT){GLW('#ffd24a',b.x,b.y-b.r-26,60);w(b.x,b.y-b.r-26,26,t*3)}else{GLW('#ffd24a',o.x,o.y,80);w(o.x,o.y,40+(t-hT)*60,-t*6);ctx.strokeStyle='#fff';ctx.lineWidth=14*pa;ln(o.x-120,o.y-90,o.x+120,o.y+90);ctx.strokeStyle='#ffd24a';ctx.lineWidth=4;ln(o.x-120,o.y-90,o.x+120,o.y+90)}},
firewheel(F){const{b,o,t,hT,pa}=F,c=t<hT?b:o,rr=t<hT?b.r+18:40;ctx.globalAlpha=pa;GLW('#ff5a1f',c.x,c.y,rr*2);for(let i=0;i<5;i++){const a=t*(7+i)+i*1.3,r=rr+i*(t<hT?8:14);ctx.strokeStyle=i%2?'#ffd23f':'#ff4a10';ctx.lineWidth=9-i;ctx.beginPath();ctx.arc(c.x,c.y,r,a,a+2.1);ctx.stroke()}ctx.strokeStyle='#fff';ctx.lineWidth=2;ctx.beginPath();ctx.arc(c.x,c.y,rr+6,t*9,t*9+1.4);ctx.stroke()},
excal(F){const{b,t,hT}=F;if(t<hT){const c=t/hT,h=60+c*110;ctx.globalAlpha=.9;GLW('#ffe27a',b.x,b.y-b.r-h/2,50+c*40);ctx.fillStyle='#fff6c0';ctx.strokeStyle='#ffe27a';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(b.x,b.y-b.r-h);ctx.lineTo(b.x+7,b.y-b.r-10);ctx.lineTo(b.x-7,b.y-b.r-10);ctx.closePath();ctx.fill();ctx.stroke();return}EXC(F)},
sun(F){const{t,hT,pa,o}=F,[x,y0]=POS(F),y=t<hT?y0-(1-F.k)*60-30:o.y,r=t<hT?20+F.k*34:54+(t-hT)*200;ctx.globalAlpha=pa;GLW('#ffcc33',x,y,r*2.6);ctx.strokeStyle='#ffb300';ctx.lineWidth=4;for(let i=0;i<16;i++){const a=t*2+i*TAU/16,l=r*(1.5+(i%2)*.4);ln(x+Math.cos(a)*r*1.1,y+Math.sin(a)*r*1.1,x+Math.cos(a)*l,y+Math.sin(a)*l)}ctx.fillStyle='#ffb300';ci(x,y,r);ctx.fill();ctx.fillStyle='#fff7d0';ci(x,y,r*.7);ctx.fill()},
shunpo(F){const{o,t,pa,f}=F;ctx.globalAlpha=pa;for(let i=0;i<7;i++){const a=f.h*1.9+i*.9,L=70+(i%3)*30;for(const[c,w]of[['#7a4aff',7],['#ff9a2a',2.5]]){ctx.strokeStyle=c;ctx.lineWidth=w;ctx.beginPath();ctx.moveTo(o.x+Math.cos(a)*L,o.y+Math.sin(a)*L);ctx.lineTo(o.x+Math.cos(a)*L*.4+Math.sin(t*90+i)*8,o.y+Math.sin(a)*L*.4+Math.cos(t*90+i)*8);ctx.lineTo(o.x,o.y);ctx.stroke()}}GLW('#ff9a2a',o.x,o.y,50)},
clap(F){const{b,o,t,pa,ux,uy}=F,s=Math.floor(t*60);ctx.globalAlpha=.06*pa;ctx.fillStyle='#fff59d';ctx.fillRect(0,0,W,H);ctx.globalAlpha=pa;for(const[c,w]of[['#ffe14d',12],['#fff',4]]){ctx.strokeStyle=c;ctx.lineWidth=w;ctx.beginPath();ctx.moveTo(b.x,b.y);for(let i=1;i<6;i++){const q=i/6,j=Math.sin(s*5.3+i*3.1)*7;ctx.lineTo(b.x+(o.x-b.x)*q-uy*j,b.y+(o.y-b.y)*q+ux*j)}ctx.lineTo(o.x,o.y);ctx.stroke()}ctx.strokeStyle='#fff59d';ctx.lineWidth=3;for(let i=0;i<4;i++){const a=s*2+i*1.6;ln(o.x,o.y,o.x+Math.cos(a)*70,o.y+Math.sin(a)*70)}GLW('#fff59d',o.x,o.y,60)},
tornado(F){const{o,t,hT,pa}=F,g=t<hT?t/hT:1;ctx.globalAlpha=pa;ctx.lineWidth=4;for(let i=0;i<10;i++){const y=o.y+34-i*13*g,rx=(14+i*6)*g+1,a=t*14+i;ctx.strokeStyle=i%2?'#d6fff9':'#8fe3d8';ctx.beginPath();ctx.ellipse(o.x+Math.sin(a)*4,y,rx,rx*.28,0,a,a+4.2);ctx.stroke()}},
gatsuga(F){const{t,pa}=F,[x,y]=POS(F);ctx.globalAlpha=pa;GLW('#e8f0ff',x,y,60);ctx.lineWidth=6;for(let j=0;j<2;j++){const a=t*20+j*Math.PI;ctx.strokeStyle=j?'#fff':'#ff8a8a';ctx.beginPath();ctx.arc(x,y,28,a,a+2.4);ctx.stroke();const c=Math.cos(a+2.4),s=Math.sin(a+2.4);ctx.fillStyle='#fff';ctx.beginPath();ctx.moveTo(x+c*38,y+s*38);ctx.lineTo(x+c*26+s*8,y+s*26-c*8);ctx.lineTo(x+c*26-s*8,y+s*26+c*8);ctx.fill()}ctx.lineWidth=3;ctx.strokeStyle='#e8f0ff';ctx.beginPath();ctx.arc(x,y,42,-t*14,-t*14+1.6);ctx.stroke()},
dslay(F){const{b,o,t,hT,pa}=F;if(t<hT){const c=t/hT;ctx.save();ctx.translate(b.x+b.r*.6,b.y-b.r);ctx.rotate(-.7+c*.5);ctx.globalAlpha=.95;ctx.fillStyle='#d8dce8';ctx.strokeStyle='#222';ctx.lineWidth=3;ctx.fillRect(-9,-120,18,130);ctx.strokeRect(-9,-120,18,130);ctx.fillStyle='#444';ctx.fillRect(-14,10,28,8);ctx.restore();return}
 ctx.globalAlpha=pa;ctx.strokeStyle='#ff2a2a';ctx.lineWidth=26*pa+1;ln(o.x,o.y-260,o.x,o.y+46);ctx.strokeStyle='#fff';ctx.lineWidth=5*pa+1;ln(o.x,o.y-260,o.x,o.y+46);ctx.strokeStyle='#d8dce8';ctx.lineWidth=3;for(let i=0;i<9;i++){const a=.2+i*.34;ln(o.x+Math.cos(a)*14,o.y+46+Math.sin(a)*6,o.x+Math.cos(a)*(70+(i%3)*30),o.y+46+Math.sin(a)*(26+(i%3)*10))}ci(o.x,o.y+40,20+(t-hT)*300);ctx.stroke()},
dismantle(F){const{o,pa,f}=F;ctx.globalAlpha=pa;for(let i=0;i<9;i++){const h=(f.h*7+i)*12.9898,rx=Math.sin(h)*70,ry=Math.cos(h*1.7)*50,a=-.9+Math.sin(h*2.3)*.5,L=40+Math.abs(Math.sin(h*3.1))*70;for(const[c,w]of[['#ff3355',5],['#fff',1.8]]){ctx.strokeStyle=c;ctx.lineWidth=w;ln(o.x+rx-Math.cos(a)*L,o.y+ry-Math.sin(a)*L,o.x+rx+Math.cos(a)*L,o.y+ry+Math.sin(a)*L)}}},
cleave(F){const{o,t,hT,pa}=F;if(t<hT)return;ctx.globalAlpha=pa;GLW('#ff3355',o.x,o.y,90);for(let i=0;i<6;i++){const a=-1.2+i*.42,L=130;for(const[c,w]of[['#ff3355',8*pa+1],['#fff',2.5]]){ctx.strokeStyle=c;ctx.lineWidth=w;ln(o.x-Math.cos(a)*L,o.y-Math.sin(a)*L,o.x+Math.cos(a)*L,o.y+Math.sin(a)*L)}}},
star(F){const{b,o,t,pa,ux,uy}=F;ctx.globalAlpha=.5*pa;GLW('#6b8cff',b.x-ux*34,b.y-uy*34,70);ctx.fillStyle='#3a4cc0';ci(b.x-ux*34,b.y-uy*34,30);ctx.fill();ctx.globalAlpha=pa;for(let i=0;i<8;i++){const s=i%2?1:-1,j=(((i*37+Math.floor(t*30)*11)%9)-4)*5,x=o.x+j,y=o.y+((i*53%9)-4)*5,fr=((t*22+i*.25)%1),px=x-ux*(1-fr)*30,py=y-uy*(1-fr)*30;ctx.strokeStyle='#8aa0ff';ctx.lineWidth=11;ln(b.x-ux*34-uy*s*16,b.y-uy*34+ux*s*16,px,py);ctx.fillStyle='#d6dcff';ctx.strokeStyle='#fff';ctx.lineWidth=2;ci(px,py,13);ctx.fill();ctx.stroke()}},
hokuto(F){const{o,pa,f}=F,P=[[-60,-30],[-35,-12],[-12,-2],[10,6],[18,32],[50,28],[58,0]];ctx.globalAlpha=pa;GLW('#9ad8ff',o.x,o.y,80);ctx.strokeStyle='#9ad8ff';ctx.lineWidth=2;ctx.beginPath();P.forEach((p,i)=>i?ctx.lineTo(o.x+p[0],o.y+p[1]):ctx.moveTo(o.x+p[0],o.y+p[1]));ctx.stroke();ctx.fillStyle='#fff';P.forEach(p=>{ci(o.x+p[0],o.y+p[1],3.5);ctx.fill()});ctx.lineWidth=3;for(let i=0;i<5;i++){const a=f.h*2.1+i*1.3;ln(o.x+Math.cos(a)*18,o.y+Math.sin(a)*18,o.x+Math.cos(a)*56,o.y+Math.sin(a)*56)}},
muda(F){const{t,pa,o,ux,uy}=F,[x,y]=POS(F);ctx.globalAlpha=pa;ctx.strokeStyle='#ffd84a';ctx.lineWidth=3;ci(o.x,o.y,56);ctx.stroke();for(let i=0;i<12;i++){const a=i*TAU/12;ln(o.x+Math.cos(a)*48,o.y+Math.sin(a)*48,o.x+Math.cos(a)*56,o.y+Math.sin(a)*56)}ln(o.x,o.y,o.x+Math.cos(t*9)*40,o.y+Math.sin(t*9)*40);ln(o.x,o.y,o.x+Math.cos(t*3)*26,o.y+Math.sin(t*3)*26);GLW('#ffd84a',x,y,60);ctx.fillStyle='#ffd84a';ctx.strokeStyle='#4a3a00';ctx.lineWidth=4;ci(x,y,26);ctx.fill();ctx.stroke();ctx.strokeStyle='#ffe9a0';ctx.lineWidth=2;for(let i=0;i<6;i++)ln(x-ux*(30+i*14)-uy*(i-3)*7,y-uy*(30+i*14)+ux*(i-3)*7,x-ux*(60+i*14)-uy*(i-3)*7,y-uy*(60+i*14)+ux*(i-3)*7)},
nebula(F){const{o,t,pa}=F;ctx.globalAlpha=pa;GLW('#40d9ff',o.x,o.y,90);ctx.fillStyle='#40d9ff44';ci(o.x,o.y,70);ctx.fill();for(let i=0;i<4;i++){ctx.strokeStyle=i%2?'#bff6ff':'#2a9dff';ctx.lineWidth=9-i*1.5;ctx.beginPath();ctx.arc(o.x,o.y,34+i*13,t*8+i*1.5,t*8+i*1.5+3.4);ctx.stroke()}},
enuma(F){const{b,o,t,hT,pa,ux,uy}=F,x0=b.x+ux*(b.r+6),y0=b.y+uy*(b.r+6);if(t<hT){const c=t/hT;ctx.globalAlpha=.9;for(let i=0;i<3;i++){ctx.strokeStyle=['#c01010','#ffd24a','#fff'][i];ctx.lineWidth=4;ctx.beginPath();ctx.ellipse(b.x,b.y-b.r-20,34+c*20,8+i*5,t*(4+i*2),0,TAU);ctx.stroke()}GLW('#ff3a3a',b.x,b.y-b.r-20,40+c*40);return}
 ctx.globalAlpha=pa;for(let s=0;s<3;s++){ctx.strokeStyle=['#c01010','#ffd24a','#1a0000'][s];ctx.lineWidth=(s===2?10:7)*pa+1;ctx.beginPath();for(let i=0;i<=44;i++){const L=i*16,off=Math.sin(L*.045-t*22+s*2.1)*30*pa;ctx[i?'lineTo':'moveTo'](x0+ux*L-uy*off,y0+uy*L+ux*off)}ctx.stroke()}GLW('#ff4a3a',o.x,o.y,90)}
});
SIG.sbc=BM(26,['#ff9a1f','#c06bff','#fff'],'#ffd23f','#e9c4ff',4,30);
SIG.purple=F=>{const{b,t,hT,pa,ux,uy,px,py}=F,wu=hT*.45;ctx.globalAlpha=pa;
 if(t<wu){const q=t/wu,s=80*(1-q)+6;GLW('#ff3b3b',b.x-uy*s+ux*44,b.y+ux*s+uy*44,28+q*16);GLW('#3b8bff',b.x+uy*s+ux*44,b.y-ux*s+uy*44,28+q*16);return}
 GLW('#a24dff',px,py,70);GLW('#d9a8ff',px,py,34);ctx.fillStyle='#fff';ci(px,py,12);ctx.fill();ctx.strokeStyle='#d9a8ff';ctx.lineWidth=3;for(let i=0;i<3;i++){ci(px,py,22+i*9+Math.sin(t*30+i)*4);ctx.stroke()}};
SIG.ora=F=>FLR({...F,a:{...F.a,fm:'punch',arm:'#8aa0ff'},col:'#6b8cff'});
SIG.hyaku=F=>FLR({...F,a:{...F.a,fm:'punch'},col:'#8ad0ff'});
SIG.muda=F=>FLR({...F,a:{...F.a,fm:'punch',arm:'#ffd84a'},col:'#ffd84a'});
SIG.sai=F=>{const{b,o,t,hT,f,pa,ux,uy,a}=F;ctx.globalAlpha=pa;
 if(!f.tpd){const q=t/(hT*.6);GLW('#ffd23f',b.x,b.y,b.r*2.4);ctx.strokeStyle='#fff';ctx.lineWidth=3;ctx.globalAlpha=.6;for(let i=0;i<3;i++){ci(b.x,b.y,b.r+6+((q*40+i*14)%42));ctx.stroke()}return}
 const s=t-f.tpT,q=clamp(1-s/.25,0,1);
 if(q>0){ctx.globalAlpha=q*.8;ctx.strokeStyle='#fff';ctx.lineWidth=9*q+2;ln(f.fr.x,f.fr.y,b.x,b.y);ctx.strokeStyle=a.col;ctx.lineWidth=4;ln(f.fr.x,f.fr.y,b.x,b.y)}
 if(t<hT){const r=o.r+70*(1-(t-f.tpT)/Math.max(.05,hT-f.tpT));ctx.globalAlpha=.9;ctx.strokeStyle=a.col;ctx.lineWidth=4;ci(o.x,o.y,r);ctx.stroke();return}
 const h=t-hT,e=Math.min(1,h/.3);ctx.globalAlpha=pa*(1-e*.6);GLW(a.col,o.x,o.y,60+e*120);ctx.strokeStyle='#fff';ctx.lineWidth=6*(1-e)+1;ci(o.x,o.y,o.r+e*150);ctx.stroke();ctx.strokeStyle=a.col;ctx.lineWidth=3;ci(o.x,o.y,o.r+e*90);ctx.stroke();
 for(let i=0;i<14;i++){const an=i*TAU/14;ln(o.x+Math.cos(an)*(o.r+10+e*40),o.y+Math.sin(an)*(o.r+10+e*40),o.x+Math.cos(an)*(o.r+50+e*130),o.y+Math.sin(an)*(o.r+50+e*130))}
 ctx.lineWidth=10*(1-e)+1;ln(o.x,o.y,o.x+ux*(120+e*500),o.y+uy*(120+e*500))};
SIG.gomu=F=>{const{a,b,o,t,hT,f,ux,uy,pa}=F,t0=hT*.5,D0=Math.hypot(o.x-b.x,o.y-b.y),W=a.w||16,back=b.r+90;let L,wob;
 if(t<t0){const q=t/t0;L=-q*back;wob=0}
 else if(t<hT){const q=(t-t0)/(hT-t0);L=-back+(D0+back)*q*q;wob=(1-q)*9}
 else{const q=Math.min(1,(t-hT)/Math.max(.25,f.tl-hT));L=D0*(1-q*q);wob=Math.sin(q*20)*(1-q)*16}
 const sx=b.x+ux*b.r*.6,sy=b.y+uy*b.r*.6,fx2=b.x+ux*L,fy2=b.y+uy*L,nx=-uy,ny=ux,th=Math.max(5,W*(1-Math.min(.55,Math.abs(L)/(D0+back)*.7))),fr=W*1.05+4;
 const pts=[];for(let i=0;i<=16;i++){const u=i/16,w=Math.sin(u*Math.PI)*wob*Math.sin(u*11+t*40);pts.push([sx+(fx2-sx)*u+nx*w,sy+(fy2-sy)*u+ny*w])}
 const path=()=>{ctx.beginPath();pts.forEach((q,i)=>i?ctx.lineTo(q[0],q[1]):ctx.moveTo(q[0],q[1]));ctx.stroke()};
 ctx.globalAlpha=pa;ctx.strokeStyle=b.t.dark;ctx.lineWidth=th+7;path();ctx.strokeStyle=b.t.light;ctx.lineWidth=th;path();
 ctx.strokeStyle='#fff';ctx.globalAlpha=.45*pa;ctx.lineWidth=th*.25;path();ctx.globalAlpha=pa;
 ctx.fillStyle=b.t.light;ctx.strokeStyle=b.t.dark;ctx.lineWidth=5;ci(fx2,fy2,fr);ctx.fill();ctx.stroke();
 ctx.strokeStyle=b.t.dark;ctx.lineWidth=3;for(let i=-1;i<=1;i++)ln(fx2+ux*fr*.2+nx*i*fr*.42,fy2+uy*fr*.2+ny*i*fr*.42,fx2+ux*fr*.85+nx*i*fr*.42,fy2+uy*fr*.85+ny*i*fr*.42);
 if(t>=t0&&t<hT){ctx.strokeStyle='#fff';ctx.lineWidth=2.5;ctx.globalAlpha=.7;for(let i=-3;i<=3;i++){const s0=70+(i+3)*14;ln(fx2-ux*20+nx*i*12,fy2-uy*20+ny*i*12,fx2-ux*s0+nx*i*12,fy2-uy*s0+ny*i*12)}}
 if(t>=hT&&t<hT+.12){ctx.globalAlpha=1-(t-hT)/.12;ctx.strokeStyle='#fff';ctx.lineWidth=4;for(let i=0;i<8;i++){const an=i*TAU/8;ln(o.x+Math.cos(an)*fr,o.y+Math.sin(an)*fr,o.x+Math.cos(an)*(fr+26),o.y+Math.sin(an)*(fr+26))}}};
const FLR=F=>{const{a,b,o,t,col,pa,ux,uy,f}=F,K=a.fm||'slash',vx=-uy,vy=ux,n=Math.min(7,f.h),rub=a.rub,stand=false,
 sk=b.t.glove||b.t.skin||b.t.light,dd=Math.hypot(o.x-b.x,o.y-b.y),L=0,
 gx=b.x+ux*(stand?b.r*1.1:L),gy=b.y+uy*(stand?b.r*1.1:L),
 tp=i=>{const j=i*2.399;return[o.x+vx*Math.sin(j)*o.r*.8-ux*Math.cos(j*1.3)*o.r*.3,o.y+vy*Math.sin(j)*o.r*.8-uy*Math.cos(j*1.3)*o.r*.3]},
 tap=(x1,y1,x2,y2,w,c,al)=>{const mx=(x1+x2)/2,my=(y1+y2)/2,nx=-(y2-y1),ny=x2-x1,l=Math.hypot(nx,ny)||1;ctx.globalAlpha=al;ctx.fillStyle=c;ctx.beginPath();ctx.moveTo(x1,y1);ctx.quadraticCurveTo(mx+nx/l*w,my+ny/l*w,x2,y2);ctx.quadraticCurveTo(mx+nx/l*w*.25,my+ny/l*w*.25,x1,y1);ctx.fill()},
 star=(x,y,r,c,al)=>{ctx.globalAlpha=al;ctx.fillStyle=c;ctx.strokeStyle='#fff';ctx.lineWidth=2;ctx.beginPath();for(let z=0;z<12;z++){const rr=z%2?r*.45:r,an=z*TAU/12+f.h*.7;ctx.lineTo(x+Math.cos(an)*rr,y+Math.sin(an)*rr)}ctx.closePath();ctx.fill();ctx.stroke();ctx.fillStyle='#fff';ci(x,y,r*.28);ctx.fill()},
 fist=(x,y,r,c)=>{ctx.fillStyle=c;ctx.strokeStyle=b.t.dark;ctx.lineWidth=3;ci(x,y,r);ctx.fill();ctx.stroke()};
 ctx.lineCap=ctx.lineJoin='round';
 b._af=performance.now();if(rub&&f.h>0){const N=2,fr=Math.max(12,(a.w||16)*.6),ac=a.arm||sk;
  for(let m=0;m<N;m++){const ph=(t*15+m/N)%1,key=m+N*Math.floor(t*15+m/N),s=m%2?1:-1,[ex,ey]=tp(key*1.7),sx=b.x+vx*s*b.r*.7+ux*b.r*.4,sy=b.y+vy*s*b.r*.7+uy*b.r*.4,
   p=Math.pow(ph,.7),x=sx+(ex-sx)*p,y=sy+(ey-sy)*p,r=fr*(.55+.6*p),al=pa*(ph<.1?ph*10:1);
   ctx.globalAlpha=al*.5;ctx.strokeStyle=col;ctx.lineWidth=r*.8;ln(x-ux*r*1.2,y-uy*r*1.2,x,y);
   ctx.globalAlpha=al;fist(x,y,r,ac);
   if(ph>.82)star(ex,ey,14+fr*.6,col,al*.8)}
  ctx.strokeStyle='#fff';ctx.lineWidth=2;ctx.globalAlpha=pa*.55;for(let z=0;z<10;z++){const d0=((t*900+z*53)%120)+30,lo=(z-4.5)*o.r*.25;ln(o.x+vx*lo-ux*d0,o.y+vy*lo-uy*d0,o.x+vx*lo-ux*(d0+50),o.y+vy*lo-uy*(d0+50))}
  ctx.globalAlpha=1;return}
 if(K!=='ray'&&K!=='orb'&&K!=='whip'&&!rub){
  if(L>8){ctx.globalAlpha=pa*.45;ctx.strokeStyle=col;ctx.lineWidth=3;for(let z=-2;z<=2;z++)ln(b.x+vx*z*b.r*.35,b.y+vy*z*b.r*.35,gx+vx*z*b.r*.35,gy+vy*z*b.r*.35)}
  if(stand){ctx.globalAlpha=pa*.4;const s=b.r/28*SS;ctx.drawImage(b.t.sp||SP[D.indexOf(b.t)],gx-s/2,gy-s/2,s,s);ctx.globalAlpha=pa*.5;GLW(a.arm,gx,gy,b.r*2.2)}
  if(K==='palm'){ctx.globalAlpha=pa*.7;ctx.strokeStyle=col;ctx.lineWidth=2.5;ci(gx,gy,b.r+22);ctx.stroke();for(let z=0;z<8;z++){const an=z*TAU/8+t*3;ln(gx+Math.cos(an)*(b.r+22),gy+Math.sin(an)*(b.r+22),gx+Math.cos(an)*(b.r+32),gy+Math.sin(an)*(b.r+32))}}}
 for(let q=n-1;q>=0;q--){const i=f.h-1-q,s=i%2?1:-1,al=pa*(q?Math.max(.12,.7-q*.12):1),e=q?Math.max(.18,1-q*.32):.12+.88*Math.sin(Math.min(1,(((t-f.hT)%(a.gap||.12))+(a.gap||.12))%(a.gap||.12)/(a.gap||.12)*2.4)*1.5708),[tx,ty]=tp(i),
  ox=rub?b.x:gx,oy=(rub?b.y:gy)+(K==='kick'?b.r*.55:0),sx0=ox+vx*s*b.r*.75+ux*b.r*.3,sy0=oy+vy*s*b.r*.75+uy*b.r*.3,cl=a.rub?1:Math.min(1,b.r*3.4/(Math.hypot(tx-sx0,ty-sy0)||1)),hx=sx0+(tx-sx0)*e*cl,hy=sy0+(ty-sy0)*e*cl;
  ctx.globalAlpha=al;
  if(K==='punch'||K==='kick'||K==='palm'){
   const fr=rub?Math.max(12,(a.w||16)*.6):10,w=K==='kick'?13:rub?fr*.9:9,bend=rub?Math.sin(t*30+i)*12*(1-e*.4):s*6;
   ctx.globalAlpha=al;
   const limb=(c,lw)=>{ctx.strokeStyle=c;ctx.lineWidth=lw;ctx.beginPath();ctx.moveTo(sx0,sy0);ctx.quadraticCurveTo((sx0+hx)/2+vx*bend,(sy0+hy)/2+vy*bend,hx,hy);ctx.stroke()};
   if(q===0){b._af=performance.now();ctx.globalAlpha=al;const g2=-s,gx2=b.x+vx*g2*b.r*1.05+ux*b.r*.45,gy2=b.y+vy*g2*b.r*1.05+uy*b.r*.45;fist(gx2,gy2,9,sk)}
   if(q){}else if(K==='kick'){ctx.save();ctx.translate(hx,hy);ctx.rotate(Math.atan2(uy,ux));ctx.fillStyle=a.fire?'#ff8a2a':(b.t.out||b.t.dark);ctx.strokeStyle='#fff';ctx.lineWidth=2.5;ctx.beginPath();ctx.ellipse(0,0,19,10,0,0,TAU);ctx.fill();ctx.stroke();ctx.restore();if(a.fire)for(let z=0;z<4;z++){ctx.fillStyle=z%2?'#ffd23f':col;ci(hx-ux*z*9,hy-uy*z*9,11-z*2);ctx.fill()}}
   else if(K==='palm'){ctx.fillStyle=sk;ctx.strokeStyle=b.t.dark;ctx.lineWidth=3;ci(hx,hy,11);ctx.fill();ctx.stroke();ctx.strokeStyle=col;ctx.lineWidth=2;ci(hx,hy,18);ctx.stroke()}
   else fist(hx,hy,fr,a.arm&&!rub?a.arm:sk);
   star(tx,ty,q?12:(rub?24+fr*.5:26),col,al*(q?.5:.95));
   if(q===0){ctx.globalAlpha=al;ctx.strokeStyle='#fff';ctx.lineWidth=2.5;for(let z=0;z<7;z++){const an=z*TAU/7+f.h;ln(tx+Math.cos(an)*30,ty+Math.sin(an)*30,tx+Math.cos(an)*46,ty+Math.sin(an)*46)}ctx.strokeStyle=col;ci(tx,ty,32+((t*60)%14));ctx.stroke()}}
  else if(K==='slash'||K==='claw'){const an=i*2.4+.5,c1=Math.cos(an),s1=Math.sin(an),R0=K==='claw'?62:105,x1=o.x+c1*R0,y1=o.y+s1*R0,x2=o.x-c1*R0,y2=o.y-s1*R0,m=K==='claw'?1:0;
   for(let z=-m;z<=m;z++){const px=-s1*z*17,py=c1*z*17;tap(x1+px,y1+py,x2+px,y2+py,m?9:18,col,al);tap(x1+px,y1+py,x2+px,y2+py,m?3:6,'#fff',al)}
   if(a.sword){ctx.globalAlpha=al;ctx.strokeStyle='#e8eef7';ctx.lineWidth=4;ln(sx0,sy0,sx0+(x1-sx0)*.85,sy0+(y1-sy0)*.85);ctx.strokeStyle='#8a6a3a';ctx.lineWidth=6;ln(sx0-ux*6,sy0-uy*6,sx0+ux*6,sy0+uy*6)}
   if(q===0){ctx.globalAlpha=al;ctx.strokeStyle='#fff';ctx.lineWidth=2;for(let z=0;z<5;z++){const aa=an+1.57+(z-2)*.35;ln(o.x,o.y,o.x+Math.cos(aa)*30,o.y+Math.sin(aa)*30)}}}
  else if(K==='ray'){const an=i*2.399,sx=o.x+Math.cos(an)*170,sy=o.y+Math.sin(an)*170;ctx.strokeStyle=col;ctx.lineWidth=7;ln(sx,sy,tx,ty);ctx.strokeStyle='#fff';ctx.lineWidth=2.5;ln(sx,sy,tx,ty);GLW(col,tx,ty,34)}
  else if(K==='whip'){const bx=b.x+ux*b.r,by=b.y+uy*b.r,bd=s*28*(q?1:.5);ctx.strokeStyle=col;ctx.lineWidth=5;ctx.beginPath();ctx.moveTo(bx,by);ctx.quadraticCurveTo((bx+tx)/2+vx*bd,(by+ty)/2+vy*bd,tx,ty);ctx.stroke();ctx.strokeStyle='#fff';ctx.lineWidth=1.5;ctx.stroke();GLW(col,tx,ty,26)}
  else if(K==='orb'){ctx.fillStyle='#0a0a12';ctx.strokeStyle=col;ctx.lineWidth=3;ci(tx,ty,16);ctx.fill();ctx.stroke();ctx.globalAlpha=al*.5;ln(tx-ux*60,ty-uy*60,tx,ty)}}
 if(K==='punch'||K==='kick'||K==='palm'){ctx.strokeStyle='#fff';ctx.lineWidth=2;ctx.globalAlpha=pa*.55;for(let z=0;z<8;z++){const d0=((t*900+z*53)%110)+30,lo=(z-3.5)*o.r*.28;ln(o.x+vx*lo-ux*d0,o.y+vy*lo-uy*d0,o.x+vx*lo-ux*(d0+46),o.y+vy*lo-uy*(d0+46))}}
 ctx.globalAlpha=1};
SIG.rain=F=>FLR({...F,a:{...F.a,fm:'punch',arm:'#ffe27a'},col:F.a.col||'#bfe0ff'});
SIG.shunpo=F=>FLR({...F,a:{...F.a,fm:'kick'}});
{const h0=SIG.hokuto,t0=SIG.ten;SIG.hokuto=F=>{h0(F);FLR({...F,a:{...F.a,fm:'punch',arm:'#9ad8ff'}})};SIG.ten=F=>{t0(F);FLR({...F,a:{...F.a,fm:'kick'}})}}
const SWD={RONIN:[1,'#eef3ff',1.9,5],ZORO:[3,'#dfe6ee',1.8,5],TOJI:[1,'#cfd6e6',1.3,4],MIKASA:[2,'#e8eef7',1.6,4],LEVI:[2,'#e8eef7',1.6,4],GIYU:[1,'#4aa8ff',1.9,5],TANJIRO:[1,'#2a2a38',1.9,5],RENGOKU:[1,'#ff6a1f',2,5],SABER:[1,'#ffe27a',2.3,8],HOLLOW:[1,'#222233',2.6,12],DUELIST:[2,'#9fb4ff',1.8,4],ZENITH:[1,'#ffe14d',1.8,4],ASTA:[1,'#2a2a2a',2.5,10],NYX:[1,'#aab0c0',2.8,14],VALKYRIE:[1,'#e8ecf4',2,5],TOSHIRO:[1,'#bfefff',1.9,5],BLOOM:[1,'#ffc2dc',1.9,4]};
const SWS=/^(cres|cut|tri|excal|dslay|flurry|xcut|whirl|firewheel|dragon|tiger|clap|dharma|shunpo|slam|spikes)$/;
function sword(F){const{a,b,t,hT,pa,ux,uy}=F,S=SWD[b.t.name]||SWD[BO_[b.t.name]];if(!S||!SWS.test(a.sty))return;
 const[n,c,L,w]=S,an0=Math.atan2(uy,ux),multi=(a.hits||1)>2,sw=multi?Math.sin(t*38)*1.4:t<hT-.12?-1.9:t<hT+.1?-1.9+3*((t-hT+.12)/.22):1.1;
 ctx.lineCap='round';ctx.globalAlpha=Math.min(1,pa);
 if(!multi&&t>=hT-.12&&t<hT+.2){ctx.globalAlpha=pa*.55;ctx.strokeStyle=c;ctx.lineWidth=w*1.6;ctx.beginPath();ctx.arc(b.x,b.y,b.r*(.9+L*.6),an0+sw-.9,an0+sw);ctx.stroke();ctx.globalAlpha=pa}
 for(let i=0;i<n;i++){const an=an0+sw+(i-(n-1)/2)*.38,dx=Math.cos(an),dy=Math.sin(an),hx=b.x+dx*b.r*.9,hy=b.y+dy*b.r*.9,tx=hx+dx*L*b.r,ty=hy+dy*L*b.r;
  ctx.strokeStyle=b.t.dark;ctx.lineWidth=w+3;ln(hx,hy,tx,ty);ctx.strokeStyle=c;ctx.lineWidth=w;ln(hx,hy,tx,ty);ctx.strokeStyle='#fff';ctx.lineWidth=1.5;ln(hx,hy,tx,ty);
  ctx.strokeStyle='#8a6a3a';ctx.lineWidth=5;ln(hx-dy*7,hy+dx*7,hx+dy*7,hy-dx*7);ctx.strokeStyle=b.t.dark;ctx.lineWidth=6;ln(hx-dx*8,hy-dy*8,hx,hy)}
 ctx.globalAlpha=1}
function POSE(F){const{a,b,o,t,hT,pa,ux,uy,col}=F,s=a.sty,vx=-uy,vy=ux,c=Math.min(1,t/hT),on=t>=hT;ctx.globalAlpha=on?pa:1;ctx.lineCap='round';
 const HP=[],hand=()=>{},
 arm=(x,y)=>{HP.push([x,y])},
 fw=(d,l)=>[b.x+ux*d+vx*l,b.y+uy*d+vy*l],H=(d,l,r)=>{const[x,y]=fw(d,l);arm(x,y);hand(x,y,r)};
 if(s==='kame'){if(!on){const[x,y]=fw(-(b.r+8),0),r=6+c*20;GLW('#8fd8ff',x,y,r*2.4);ctx.fillStyle='#fff';ci(x,y,r*.5);ctx.fill();H(-(b.r+8),-9);H(-(b.r+8),9)}else{H(b.r+14,-7);H(b.r+14,7)}}
 else if(s==='flash'){const[x,y]=fw(b.r+22,0);if(!on)GLW('#ffe066',x,y,10+c*34);H(b.r+8,-7,7);H(b.r+20,0,9)}
 else if(s==='rei'){H(b.r+20,0,6);const[x,y]=fw(b.r+30,0);GLW(col,x,y,on?24:8+c*22)}
 else if(s==='sbc'){if(!on){const hx=b.x,hy=b.y-b.r-2;arm(hx,hy);hand(hx,hy,7);ctx.strokeStyle='#ffb02e';ctx.lineWidth=3;ctx.beginPath();for(let i=0;i<26;i++){const q=i*.5+t*22,r=i*(.5+c*.5);ctx.lineTo(hx+Math.cos(q)*r,hy-6+Math.sin(q)*r)}ctx.stroke()}else H(b.r+16,0,6)}
 else if(s==='rasen'&&!on){H(b.r+14,0,8)}
 else if(s==='chidori'&&!on){const[x,y]=fw(b.r*.6,-b.r*.9);arm(x,y);hand(x,y,8);ctx.strokeStyle='#9fd4ff';ctx.lineWidth=2.5;for(let i=0;i<6;i++){const q=i*1.3+t*60;ln(x,y,x+Math.cos(q)*24,y+Math.sin(q)*24)}}
 else if(s==='nuke'&&!on){const cx=b.x,cy=b.y-b.r-48,r=22+c*22;ctx.strokeStyle='#7a4a2a';ctx.lineWidth=5;ln(b.x+b.r+6,b.y-b.r-30,b.x+b.r+6,b.y+b.r);ctx.fillStyle='#ff5a8a';ci(b.x+b.r+6,b.y-b.r-32,6);ctx.fill();
  ctx.strokeStyle=col;ctx.lineWidth=3;ctx.globalAlpha=.4+c*.5;ctx.beginPath();ctx.ellipse(cx,cy,r,r*.35,0,0,TAU);ctx.stroke();ctx.beginPath();ctx.ellipse(cx,cy,r*.65,r*.22,0,0,TAU);ctx.stroke();for(let i=0;i<8;i++){const q=i*TAU/8+t*3;ln(cx+Math.cos(q)*r*.7,cy+Math.sin(q)*r*.25,cx+Math.cos(q)*r,cy+Math.sin(q)*r*.35)}}
 b._hp=HP.length?HP:null;b._ht=performance.now();ctx.globalAlpha=1}
function drawFx(f){drawFx0(f);try{EMB(f)}catch(e){}}
function mot(m,x,y,r,rot,c,w){ctx.save();ctx.translate(x,y);ctx.rotate(rot);ctx.strokeStyle=c;ctx.fillStyle=c;ctx.lineWidth=w||3;ctx.beginPath();
 const P=(n,f)=>{for(let i=0;i<n;i++){const q=i*TAU/n,rr=f?f(i):r;ctx.lineTo(Math.cos(q)*rr,Math.sin(q)*rr)}ctx.closePath()};
 switch(m){case'rays':for(let i=0;i<12;i++){const q=i*TAU/12;ctx.moveTo(Math.cos(q)*r*.4,Math.sin(q)*r*.4);ctx.lineTo(Math.cos(q)*r,Math.sin(q)*r)}ctx.stroke();break;
 case'flame':case'feather':for(let i=0;i<3;i++){ctx.moveTo(0,r);ctx.quadraticCurveTo((i-1)*r,0,(i-1)*r*.4,-r)}ctx.stroke();break;
 case'shard':case'sword':P(4,i=>i%2?r*.35:r);ctx.fill();break;
 case'bolt':ctx.moveTo(r*.3,-r);ctx.lineTo(-r*.4,0);ctx.lineTo(r*.2,0);ctx.lineTo(-r*.3,r);ctx.stroke();break;
 case'spiral':case'swirl':for(let i=0;i<40;i++){const q=i*.35;ctx.lineTo(Math.cos(q)*r*i/40,Math.sin(q)*r*i/40)}ctx.stroke();break;
 case'hex':P(6);ctx.stroke();break;case'target':ci(0,0,r);ctx.stroke();ci(0,0,r*.55);ctx.stroke();break;
 case'wing':case'claws':for(let i=-1;i<=1;i++){ctx.moveTo(-r*.5,i*r*.5);ctx.quadraticCurveTo(0,i*r*.5-r*.4,r*.6,i*r*.7)}ctx.stroke();break;
 case'moon':ctx.arc(0,0,r,.6,TAU-.6);ctx.stroke();break;case'dots':for(let i=0;i<7;i++){ci(Math.cos(i*2.4)*r*.8*i/7,Math.sin(i*2.4)*r*.8*i/7,3);ctx.fill()}break;
 case'stripes':for(let i=-2;i<=2;i++){ctx.moveTo(-r,i*r*.4);ctx.lineTo(r,i*r*.4+r*.2)}ctx.stroke();break;
 case'cross':ctx.moveTo(-r,0);ctx.lineTo(r,0);ctx.moveTo(0,-r);ctx.lineTo(0,r);ctx.stroke();break;
 case'waves':for(let j=-1;j<=1;j++){for(let i=0;i<=10;i++){const X=-r+i*r/5;ctx.lineTo(X,j*r*.5+Math.sin(i)*r*.18)}ctx.moveTo(-r,(j+1)*r*.5)}ctx.stroke();break;
 default:P(10,i=>i%2?r*.45:r);ctx.stroke()}ctx.restore()}

const Q=()=>ft>.034?.4:ft>.024?.7:1,_g=(c,x,y,r,al)=>{if((al!=null&&al<.04)||r<3)return;ctx.globalAlpha=al==null?1:al;GLW(c,x,y,r>220?220:r)},
_bolt=(x1,y1,x2,y2,j,c,w,sd)=>{ctx.strokeStyle=c;ctx.lineWidth=w;ctx.beginPath();ctx.moveTo(x1,y1);const n=9,dx=x2-x1,dy=y2-y1,l=Math.hypot(dx,dy)||1;for(let i=1;i<n;i++){const k=Math.sin(sd*7.1+i*12.9)*j;ctx.lineTo(x1+dx*i/n-dy/l*k,y1+dy*i/n+dx/l*k)}ctx.lineTo(x2,y2);ctx.stroke()},
_bm=(f,cA,cB,w)=>{const{b,o,t,hT}=f,pre=t<hT,c=Math.min(1,t/hT),u=t-hT,dx=o.x-b.x,dy=o.y-b.y,d=Math.hypot(dx,dy)||1,ux=dx/d,uy=dy/d,x0=b.x+ux*(b.r+14),y0=b.y+uy*(b.r+14);
 if(pre){const r=8+c*w*.7;_g(cB,x0,y0,r*3,.8);_g('#ffffff',x0,y0,r*1.4);ctx.strokeStyle=cA;ctx.lineWidth=2;for(let i=0;i<10;i++){const q=i*TAU/10+t*9,rr=r*(2.6-((t*3+i*.1)%1)*2);ctx.globalAlpha=.7;ln(x0+Math.cos(q)*rr,y0+Math.sin(q)*rr,x0+Math.cos(q)*rr*.7,y0+Math.sin(q)*rr*.7)}return}
 const fd=Math.max(0,1-u/.7);if(!fd)return;const ww=w*(1+Math.sin(u*40)*.06),L=d+260;
 for(const[k,cc,al]of[[1.5,cB,.35],[1,cA,.7],[.45,'#ffffff',1]]){ctx.globalAlpha=al*Math.min(1,fd*2);ctx.strokeStyle=cc;ctx.lineWidth=ww*k;ln(x0,y0,x0+ux*L,y0+uy*L)}
 ctx.strokeStyle='#fff';ctx.lineWidth=2;for(let i=0;i<6;i++){const p=((u*3+i/6)%1)*L;ctx.globalAlpha=.6*fd;ln(x0+ux*p,y0+uy*p,x0+ux*(p+40),y0+uy*(p+40))}
 _g(cB,o.x,o.y,ww*2.6,fd);_g('#ffffff',o.x,o.y,ww*1.1,fd);_g(cA,x0,y0,ww*1.6,fd)},
OVR={GOKU:f=>_bm(f,'#8fd8ff','#2a7fff',46),VEGETA:f=>_bm(f,'#ffe066','#ff9a1a',54),SPIRIT:f=>_bm(f,'#7dffd0','#00c28a',20),
RASEN:f=>{const{b,o,t,hT}=f,pre=t<hT,a=Math.atan2(o.y-b.y,o.x-b.x),x=pre?b.x+Math.cos(a)*(b.r+22):o.x,y=pre?b.y+Math.sin(a)*(b.r+22):o.y,r=pre?12+10*t/hT:30+Math.max(0,1-(t-hT)*2)*30;_g('#6fd0ff',x,y,r*2.6,.8);_g('#ffffff',x,y,r*1.1);ctx.strokeStyle='#eaffff';ctx.lineWidth=2.5;for(let i=0;i<5;i++){ctx.globalAlpha=.8;ctx.beginPath();for(let j=0;j<24;j++){const q=j*.3+t*22+i*1.26,rr=r*(.3+j/24*.75);ctx.lineTo(x+Math.cos(q)*rr,y+Math.sin(q)*rr*.9)}ctx.stroke()}},
IGNIS:f=>{const{b,o,t,hT}=f;if(t<hT)return;const u=t-hT,fd=Math.max(0,1-u/.8),dx=o.x-b.x,dy=o.y-b.y,d=Math.hypot(dx,dy)||1,ux=dx/d,uy=dy/d;for(let i=0;i<30;i++){const p=(u*2.4+i*.071)%1,sp=p*34*Math.sin(i*5.3);_g(p<.5?'#ffd23f':'#ff5a1f',b.x+ux*(b.r+p*d*1.05)-uy*sp,b.y+uy*(b.r+p*d*1.05)+ux*sp,10+p*34,fd*(1-p*.5))}},
TESLA:f=>{const{o,t,hT}=f,u=t-hT;if(t<hT){for(let i=0;i<3;i++){ctx.globalAlpha=.4;_bolt(o.x+(i-1)*50,0,o.x+(i-1)*10,o.y-80,16,'#bfe0ff',1.5,t*30+i)}return}const fd=Math.max(0,1-u/.5);if(!fd)return;for(let i=0;i<4;i++){ctx.globalAlpha=fd;_bolt(o.x+Math.sin(i)*20,0,o.x,o.y,30,i?'#6fb0ff':'#fff',i?3:7-i,u*50+i*3)}_g('#9fd0ff',o.x,o.y,120*fd)},
NULL:f=>{const{b,o,t,hT}=f,c=Math.min(1,t/hT),a=Math.atan2(o.y-b.y,o.x-b.x),nx=-Math.sin(a),ny=Math.cos(a);if(t<hT){const s=(1-c)*60,x=b.x+Math.cos(a)*(b.r+30),y=b.y+Math.sin(a)*(b.r+30);_g('#ff3b3b',x+nx*s,y+ny*s,26+c*14);_g('#3b7bff',x-nx*s,y-ny*s,26+c*14);if(c>.8)_g('#c06bff',x,y,60,(c-.8)*5)}else{const u=t-hT,fd=Math.max(0,1-u/.8);_g('#a24dff',o.x,o.y,60+u*120,fd);_g('#ffffff',o.x,o.y,20,fd);ctx.strokeStyle='#d6a8ff';ctx.lineWidth=4;ctx.globalAlpha=fd;ctx.beginPath();ctx.arc(o.x,o.y,40+u*260,0,TAU);ctx.stroke()}},
MEGUMIN:f=>{const{b,o,t,hT}=f;if(t<hT){const c=t/hT,cx=b.x,cy=b.y-b.r-30;ctx.strokeStyle='#ff5a8a';for(let k=0;k<3;k++){ctx.globalAlpha=.4+.5*c;ctx.lineWidth=2.5;const r=(28+k*20)*(.4+c*.6);ctx.beginPath();ctx.ellipse(cx,cy,r,r*.32,0,0,TAU);ctx.stroke();for(let i=0;i<8;i++){const q=i*TAU/8+t*(k%2?-3:3);ln(cx+Math.cos(q)*r,cy+Math.sin(q)*r*.32,cx+Math.cos(q)*(r+7),cy+Math.sin(q)*(r+7)*.32)}}_g('#ff5a8a',cx,cy,30+c*30,.6*c);return}const u=t-hT,fd=Math.max(0,1-u/1.1);if(!fd)return;for(let i=0;i<4;i++)_g(['#ffffff','#ffd23f','#ff5a1f','#ff3b5c'][i],o.x,o.y-i*30*u,(60+i*50)*(.3+u*2.2),fd*(1-i*.15));ctx.strokeStyle='#ffe0e0';ctx.lineWidth=8*fd;ctx.globalAlpha=fd;ctx.beginPath();ctx.ellipse(o.x,o.y+o.r*.8,40+u*420,(40+u*420)*.3,0,0,TAU);ctx.stroke()},
SUKUNA:f=>{const{o,t,hT}=f;if(t<hT)return;const u=t-hT,fd=Math.max(0,1-u/.6);for(let i=0;i<14;i++){const s=u*14-i*.5;if(s<0||s>1.4)continue;const q=i*2.399,l=130*Math.min(1,s*2),cx=o.x+Math.sin(i*3.7)*o.r,cy=o.y+Math.cos(i*5.1)*o.r;ctx.globalAlpha=fd*(s<1?1:1.4-s);ctx.strokeStyle=i%3?'#ff3355':'#fff';ctx.lineWidth=2+i%3;ln(cx-Math.cos(q)*l,cy-Math.sin(q)*l,cx+Math.cos(q)*l,cy+Math.sin(q)*l)}},
KAKASHI:f=>{const{b,o,t,hT}=f,a=Math.atan2(o.y-b.y,o.x-b.x),x=t<hT?b.x+Math.cos(a)*(b.r+16):o.x,y=t<hT?b.y+Math.sin(a)*(b.r+16):o.y;_g('#9fd4ff',x,y,34+Math.sin(t*50)*5,.9);for(let i=0;i<7;i++)_bolt(x,y,x+Math.cos(i*.9+t*30)*46,y+Math.sin(i*.9+t*30)*46,10,i%2?'#fff':'#7fc0ff',2,t*60+i)},
SAITAMA:f=>{const{o,t,hT}=f;if(t<hT)return;const u=t-hT,fd=Math.max(0,1-u/.5);if(!fd)return;ctx.strokeStyle='#fff';ctx.globalAlpha=fd;ctx.lineWidth=3;for(let i=0;i<22;i++){const q=i*TAU/22,r0=30+u*300;ln(o.x+Math.cos(q)*r0,o.y+Math.sin(q)*r0,o.x+Math.cos(q)*(r0+90),o.y+Math.sin(q)*(r0+90))}_g('#ffffff',o.x,o.y,160*fd,fd);ctx.strokeStyle='#fff';ctx.lineWidth=10*fd;ctx.beginPath();ctx.arc(o.x,o.y,30+u*500,0,TAU);ctx.stroke()},
TANJIRO:f=>{const{o,t,hT}=f;if(t<hT)return;const u=t-hT,fd=Math.max(0,1-u/.6);if(!fd)return;for(let k=0;k<3;k++){ctx.globalAlpha=fd*(1-k*.25);ctx.strokeStyle=k?'#ff6a2a':'#fff0c0';ctx.lineWidth=9-k*2;ctx.beginPath();ctx.arc(o.x,o.y,50+k*22+u*60,u*9+k,u*9+k+3.6);ctx.stroke()}for(let i=0;i<14;i++){const q=i*1.7+u*6,r=40+i*5+u*50;_g(i%2?'#ffd23f':'#ff5a1f',o.x+Math.cos(q)*r,o.y+Math.sin(q)*r-u*30,9,fd)}},
GLACIO:f=>{const{o,t,hT}=f;if(t<hT)return;const u=t-hT,fd=Math.max(0,1-u/.8),g=Math.min(1,u*6);ctx.globalAlpha=fd;for(let i=0;i<7;i++){const an=i*TAU/7,bx=o.x+Math.cos(an)*(30+i%2*18),by=o.y+Math.sin(an)*(22+i%2*10)+16,h=g*(50+i%3*24);ctx.fillStyle=i%2?'#d8f6ff':'#8fd8ff';ctx.strokeStyle='#fff';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(bx-8,by);ctx.lineTo(bx+(i%2?5:-5),by-h);ctx.lineTo(bx+8,by);ctx.closePath();ctx.fill();ctx.stroke()}_g('#bfefff',o.x,o.y,90*fd,.5*fd)},
BLITZ:f=>{const{o,t,hT}=f;if(t<hT)return;const u=t-hT,fd=Math.max(0,1-u/.6);for(let i=0;i<9;i++){const q=i*2.1+Math.floor(u*18)*1.3,r=o.r*(1.4+i%3*.4);ctx.globalAlpha=fd;ctx.strokeStyle=i%2?'#2bffe0':'#fff';ctx.lineWidth=2.5;ln(o.x+Math.cos(q)*r,o.y+Math.sin(q)*r,o.x-Math.cos(q)*r,o.y-Math.sin(q)*r)}_g('#2bffe0',o.x,o.y,70*fd,fd)}};

Object.assign(OVR,{
LUFFY:f=>{const{b,o,t,hT}=f;if(t<hT){for(let i=0;i<6;i++){const p=(t*2+i/6)%1;_g('#ffd0e0',b.x+Math.sin(i*2.3)*b.r,b.y-b.r*.2-p*50,14+p*10,.5*(1-p))}return}const u=t-hT,fd=Math.max(0,1-u/.5);if(!fd)return;ctx.strokeStyle='#ff5050';ctx.globalAlpha=fd;ctx.lineWidth=8*fd;ctx.beginPath();ctx.arc(o.x,o.y,20+u*220,0,TAU);ctx.stroke();for(let i=0;i<8;i++){const q=i*TAU/8;ctx.lineWidth=4;ln(o.x+Math.cos(q)*(30+u*150),o.y+Math.sin(q)*(30+u*150),o.x+Math.cos(q)*(60+u*220),o.y+Math.sin(q)*(60+u*220))}_g('#ff8080',o.x,o.y,110*fd,fd)},
HOLLOW:f=>{const{b,o,t,hT}=f;if(t<hT){const c=t/hT;_g('#bfe6ff',b.x,b.y,60+c*40,c*.5);return}const u=t-hT,p=Math.min(1,u*4),fd=Math.max(0,1-u/.7),a=Math.atan2(o.y-b.y,o.x-b.x);for(let j=0;j<5;j++){const pp=Math.max(0,p-j*.06);ctx.save();ctx.translate(b.x+(o.x-b.x)*pp,b.y+(o.y-b.y)*pp);ctx.rotate(a);ctx.globalAlpha=fd*(1-j*.2);for(const[w,cc]of[[22,'#4aa8ff'],[10,'#bfe6ff'],[4,'#ffffff']]){ctx.strokeStyle=cc;ctx.lineWidth=w;ctx.beginPath();ctx.arc(-40,0,70,-1.1,1.1);ctx.stroke()}ctx.restore()}},
AKUMA:f=>{const{b,o,t,hT}=f,a=Math.atan2(o.y-b.y,o.x-b.x);if(t<hT){_g('#ff2a2a',b.x+Math.cos(a)*(b.r+18),b.y+Math.sin(a)*(b.r+18),20+30*t/hT,.9);return}const u=t-hT,p=Math.min(1,u*5),fd=Math.max(0,1-u/.7);for(let i=0;i<8;i++){const pp=Math.max(0,p-i*.05);_g(i?'#ff5a1f':'#ffe0e0',b.x+(o.x-b.x)*pp,b.y+(o.y-b.y)*pp,34-i*3,fd*(1-i*.1))}if(p>=1){ctx.strokeStyle='#ff2a2a';ctx.globalAlpha=fd;ctx.lineWidth=6*fd;ctx.beginPath();ctx.arc(o.x,o.y,20+u*180,0,TAU);ctx.stroke()}},
VALKYRIE:f=>{const{b,o,t,hT}=f;if(t<hT){for(let i=0;i<8;i++){const q=i*TAU/8+t*3;_g('#ffd1da',b.x+Math.cos(q)*(b.r+40),b.y+Math.sin(q)*(b.r+40),12+Math.sin(t*20+i)*5,.9)}return}const u=t-hT,fd=Math.max(0,1-u/.6);if(!fd)return;ctx.strokeStyle='#fff';ctx.globalAlpha=fd;for(let i=0;i<3;i++){const q=i*1.05+u*2,l=110*Math.min(1,u*8);ctx.lineWidth=4-i;ln(o.x-Math.cos(q)*l,o.y-Math.sin(q)*l,o.x+Math.cos(q)*l,o.y+Math.sin(q)*l)}_g('#ff4d6d',o.x,o.y,80*fd,fd)},
GRAVI:f=>{const{o,t,hT}=f,u=Math.max(0,t-hT);ctx.globalCompositeOperation='source-over';const g=t<hT?t/hT:1,fd=t<hT?1:Math.max(0,1-u/.8);for(let i=0;i<Math.ceil(24*Q());i++){const p=(t*1.2+i/24)%1,r=(1-p)*130*g,q=i*.7+(1-p)*6;_g('#a78bff',o.x+Math.cos(q)*r,o.y+Math.sin(q)*r*.6,7,fd*p)}ctx.globalAlpha=fd;ctx.fillStyle='#05020c';ci(o.x,o.y,22*g);ctx.fill();ctx.strokeStyle='#c4b0ff';ctx.lineWidth=3;ctx.beginPath();ctx.ellipse(o.x,o.y,38*g,14*g,t*2,0,TAU);ctx.stroke()},
COSMO:f=>{const{o,t,hT}=f;if(t<hT)return;const u=t-hT,fd=Math.max(0,1-u/.8);for(let i=0;i<12;i++){const s=u*5-i*.3;if(s<0||s>1)continue;const tx=o.x+Math.sin(i*4.1)*o.r*1.2,ty=o.y+Math.cos(i*2.3)*o.r,sx=tx-220,sy=ty-320,x=sx+(tx-sx)*s,y=sy+(ty-sy)*s;ctx.globalAlpha=fd;ctx.strokeStyle='#ffb36b';ctx.lineWidth=5;ln(x-(tx-sx)*.25,y-(ty-sy)*.25,x,y);_g('#ffffff',x,y,22,fd);if(s>.9)_g('#9fd0ff',tx,ty,50,fd)}},
SERAPH:f=>{const{o,t,hT}=f,c=Math.min(1,t/hT);if(t<hT){ctx.globalAlpha=.3*c;ctx.strokeStyle='#fff3b0';ctx.lineWidth=6*c;ln(o.x,0,o.x,o.y);return}const u=t-hT,fd=Math.max(0,1-u/.8);for(const[w,cc]of[[60,'#ffcf4a'],[34,'#ffe9a0'],[12,'#ffffff']]){ctx.globalAlpha=fd*.8;ctx.strokeStyle=cc;ctx.lineWidth=w*(1+Math.sin(u*30)*.05);ln(o.x,0,o.x,o.y)}ctx.strokeStyle='#fff3b0';ctx.lineWidth=4;ctx.beginPath();ctx.ellipse(o.x,o.y+o.r*.8,30+u*90,(30+u*90)*.3,0,0,TAU);ctx.stroke();for(let i=0;i<8;i++){const p=(u*1.5+i/8)%1;_g('#ffffff',o.x+Math.sin(i*5)*50,o.y-p*160,8,fd*(1-p))}},
GALE:f=>{const{o,t,hT}=f,g=t<hT?t/hT:1,fd=t<hT?1:Math.max(0,1-(t-hT)/.9);ctx.strokeStyle='#d6fff9';for(let k=0;k<14;k++){const h=k/13,y=o.y+36-h*170*g,r=(14+h*58)*g;ctx.globalAlpha=fd*(.35+.4*(1-h));ctx.lineWidth=3;ctx.beginPath();ctx.ellipse(o.x,y,r,r*.25,0,t*10+k,t*10+k+3.5);ctx.stroke()}_g('#8fe3d8',o.x,o.y,90*g,.4*fd)},
MAGMA:f=>{const{b,o,t,hT}=f,a=Math.atan2(o.y-b.y,o.x-b.x);if(t<hT){_g('#ff6a2a',b.x+Math.cos(a)*(b.r+16),b.y+Math.sin(a)*(b.r+16),24+30*t/hT,.9);return}const u=t-hT,fd=Math.max(0,1-u/.8);for(let i=0;i<12;i++){const q=i*.9+1,v=60+i%4*35;_g(i%3?'#ff6a1f':'#ffd23f',o.x+Math.cos(q)*v*u*2,o.y-Math.abs(Math.sin(q))*v*u*2.4+u*u*260,12-u*6,fd)}ctx.strokeStyle='#ff8a2a';ctx.globalAlpha=fd;ctx.lineWidth=4;for(let i=0;i<6;i++){const q=i*1.05;ln(o.x+Math.cos(q)*20,o.y+o.r*.8+Math.sin(q)*6,o.x+Math.cos(q)*(40+u*150),o.y+o.r*.8+Math.sin(q)*(12+u*40))}},
RONIN:f=>{const{b,o,t,hT}=f;if(t<hT){ctx.strokeStyle='#fff';ctx.globalAlpha=.35*t/hT;ctx.lineWidth=1.5;for(let i=0;i<10;i++){const q=i*TAU/10;ln(o.x+Math.cos(q)*300,o.y+Math.sin(q)*300,o.x+Math.cos(q)*(300-260*t/hT),o.y+Math.sin(q)*(300-260*t/hT))}return}const u=t-hT,fd=Math.max(0,1-u/.6),a=Math.atan2(o.y-b.y,o.x-b.x)+.5,dx=Math.cos(a),dy=Math.sin(a);for(const[w,cc]of[[26,'#ff4d6d'],[9,'#ffffff']]){ctx.globalAlpha=fd;ctx.strokeStyle=cc;ctx.lineWidth=w*Math.min(1,u*10)*fd;ln(o.x-dx*420,o.y-dy*420,o.x+dx*420,o.y+dy*420)}_g('#ffffff',o.x,o.y,90*fd,fd*Math.max(0,1-u*8))},
FRIEZA:f=>{const{b,o,t,hT}=f;if(t<hT){const c=t/hT,x=b.x,y=b.y-b.r-40;_g('#c06bff',x,y,30+c*80,.7);_g('#ff8ad8',x,y,12+c*36);return}const u=t-hT,fd=Math.max(0,1-u/.8);for(let i=0;i<10;i++){const q=i*TAU/10+u*2;_g('#ff8ad8',o.x+Math.cos(q)*u*160,o.y+Math.sin(q)*u*160,16,fd)}ctx.strokeStyle='#c06bff';ctx.globalAlpha=fd;ctx.lineWidth=8*fd;ctx.beginPath();ctx.arc(o.x,o.y,30+u*300,0,TAU);ctx.stroke();_g('#ffffff',o.x,o.y,100*fd,fd)},
SASUKE:f=>{const{o,t,hT}=f,u=t-hT;if(t<hT){for(let i=0;i<4;i++){ctx.globalAlpha=.35*t/hT;_bolt(o.x+(i-1.5)*60,0,o.x+(i-1.5)*20,o.y-120,20,'#9fb0ff',2,t*40+i)}return}const fd=Math.max(0,1-u/.6);if(!fd)return;ctx.globalAlpha=fd;_bolt(o.x,0,o.x,o.y,34,'#6b7bff',22,u*40);ctx.globalAlpha=fd;_bolt(o.x,0,o.x,o.y,26,'#ffffff',8,u*40+1);for(let i=0;i<5;i++){ctx.globalAlpha=fd;_bolt(o.x,o.y,o.x+Math.cos(i*1.3+u*20)*120,o.y+Math.sin(i*1.3+u*20)*80,16,'#bfc8ff',3,u*70+i)}_g('#9fb0ff',o.x,o.y,150*fd,fd)},
ZORO:f=>{const{b,o,t,hT}=f;if(t<hT){for(let i=0;i<3;i++)_g('#7dff9a',b.x+(i-1)*(b.r+8),b.y-b.r*.2,14+t*20,.5);return}const u=t-hT,fd=Math.max(0,1-u/.6),a=Math.atan2(o.y-b.y,o.x-b.x);for(let i=0;i<3;i++){const s=u*9-i*.7;if(s<0)continue;const q=a+(i-1)*.7+1.57,l=150*Math.min(1,s*2);ctx.globalAlpha=fd;ctx.strokeStyle=i===1?'#ffffff':'#5dff8a';ctx.lineWidth=7-i;ln(o.x-Math.cos(q)*l,o.y-Math.sin(q)*l,o.x+Math.cos(q)*l,o.y+Math.sin(q)*l)}_g('#5dff8a',o.x,o.y,80*fd,fd*.7)},
ESCANOR:f=>{const{b,o,t,hT}=f,pre=t<hT,x=pre?b.x:o.x,y=pre?b.y-b.r-50:o.y,r=pre?20+50*t/hT:60+Math.max(0,1-(t-hT)*1.2)*60,fd=pre?1:Math.max(0,1-(t-hT)/.9);_g('#ffb300',x,y,r*2.6,.8*fd);_g('#fff7d0',x,y,r*1.2,fd);ctx.strokeStyle='#ffd23f';ctx.globalAlpha=fd;ctx.lineWidth=3;for(let i=0;i<16;i++){const q=i*TAU/16+t*1.5;ln(x+Math.cos(q)*r*1.1,y+Math.sin(q)*r*1.1,x+Math.cos(q)*r*(1.5+i%3*.3),y+Math.sin(q)*r*(1.5+i%3*.3))}}
});

const _tx=(q,x,y,z,c,al)=>{ctx.save();ctx.globalCompositeOperation='source-over';ctx.globalAlpha=al;ctx.font='900 '+z+'px "Trebuchet MS",sans-serif';ctx.textAlign='center';ctx.lineWidth=5;ctx.lineJoin='round';ctx.strokeStyle='#000';ctx.strokeText(q,x,y);ctx.fillStyle=c;ctx.fillText(q,x,y);ctx.restore()},
_ora=(f,cA,cB,txt)=>{const{b,o,t,hT}=f;if(t<hT){_g(cB,b.x,b.y,b.r*3,.4*t/hT);return}const u=t-hT,fd=Math.max(0,1-u/.7);if(!fd)return;const n=Math.floor(u*22);for(let i=0;i<5;i++){const k=n-i,x=o.x+Math.sin(k*12.9)*o.r*.9,y=o.y+Math.cos(k*7.3)*o.r*.9;_g(i?cB:'#ffffff',x,y,i?30:50,fd*(1-i*.18));ctx.strokeStyle=cA;ctx.globalAlpha=fd*(1-i*.18);ctx.lineWidth=3;for(let z=0;z<6;z++){const q=z*TAU/6+k;ln(x+Math.cos(q)*14,y+Math.sin(q)*14,x+Math.cos(q)*38,y+Math.sin(q)*38)}}_tx(txt,o.x+Math.sin(n*3.1)*10,o.y-o.r-26-Math.cos(n*5)*6,26,cA,fd)},
_stm=(f,c1,c2,N,sz)=>{const{b,o,t,hT}=f;if(t<hT)return;const u=t-hT,fd=Math.max(0,1-u/.8),dx=o.x-b.x,dy=o.y-b.y,d=Math.hypot(dx,dy)||1,ux=dx/d,uy=dy/d;for(let i=0;i<Math.ceil(N*Q());i++){const p=(u*2.4+i/N)%1,sp=p*40*Math.sin(i*5.3);_g(p<.5?c1:c2,b.x+ux*(b.r+p*d*1.05)-uy*sp,b.y+uy*(b.r+p*d*1.05)+ux*sp,sz+p*sz*2,fd*(1-p*.5))}};
Object.assign(OVR,{
JOTARO:f=>_ora(f,'#8aa0ff','#5a6bd9','ORA!'),
DIO:f=>{const{b,t,hT}=f;if(t<hT){ctx.globalAlpha=.6;ctx.strokeStyle='#ffd84a';ctx.lineWidth=4;ctx.beginPath();ctx.arc(b.x,b.y,b.r+20+t/hT*300,0,TAU);ctx.stroke()}_ora(f,'#ffd84a','#c8a020','MUDA!')},
KENSHIRO:f=>{_ora(f,'#9ad8ff','#4aa8ff','ATATATA!');const{o,t,hT}=f,u=t-hT;if(u>.3){const fd=Math.max(0,1-(u-.3)/.5),P=[[0,0],[.6,.3],[1.2,.5],[1.8,.4],[2.4,.1],[2.8,-.4],[3.4,-.7]],X=p=>o.x+(p[0]-1.7)*20,Y=p=>o.y-o.r-50+p[1]*20;ctx.strokeStyle='#9ad8ff';ctx.globalAlpha=fd;ctx.lineWidth=2;ctx.beginPath();P.forEach((p,i)=>i?ctx.lineTo(X(p),Y(p)):ctx.moveTo(X(p),Y(p)));ctx.stroke();P.forEach(p=>_g('#ffffff',X(p),Y(p),12,fd))}},
RENGOKU:f=>{_stm(f,'#ffd23f','#ff3b1f',34,12);const{o,t,hT}=f;if(t<hT)return;const u=t-hT,fd=Math.max(0,1-u/.7);ctx.strokeStyle='#ff9a1f';ctx.globalAlpha=fd;ctx.lineWidth=8;for(let i=-1;i<=1;i++){ctx.beginPath();ctx.arc(o.x+i*22,o.y,70,-.9+i*.1,.9+i*.1);ctx.stroke()}},
GILGAMESH:f=>{const{b,o,t,hT}=f,u=t-hT,P=i=>[b.x+(i-2.5)*42,b.y-b.r-50-(i%2)*30];for(let i=0;i<6;i++){const[x,y]=P(i);ctx.strokeStyle='#ffd24a';ctx.lineWidth=3;ctx.globalAlpha=t<hT?t/hT:Math.max(0,1-u/.8);ctx.beginPath();ctx.ellipse(x,y,16,16,0,0,TAU);ctx.stroke();ctx.beginPath();ctx.ellipse(x,y,9,9,0,t*6,t*6+4.5);ctx.stroke();_g('#ffd24a',x,y,34,.6*ctx.globalAlpha);if(t>=hT){const s=u*6-i*.12;if(s>0&&s<1.3){const q=Math.min(1,s),px=x+(o.x-x)*q,py=y+(o.y-y)*q,a=Math.atan2(o.y-y,o.x-x);ctx.globalAlpha=.9;ctx.strokeStyle='#fff3b0';ctx.lineWidth=4;ln(px-Math.cos(a)*44,py-Math.sin(a)*44,px,py);_g('#ffe48a',px,py,22)}}}},
SABER:f=>{_bm(f,'#ffe48a','#2a5cff',56);const{b,t,hT}=f;if(t<hT){const c=t/hT;ctx.strokeStyle='#ffe48a';ctx.globalAlpha=.8;ctx.lineWidth=6;ln(b.x,b.y-b.r,b.x,b.y-b.r-90*c);_g('#fff3b0',b.x,b.y-b.r-90*c,40,.8)}},
PICCOLO:f=>{const{b,o,t,hT}=f,dx=o.x-b.x,dy=o.y-b.y,d=Math.hypot(dx,dy)||1,ux=dx/d,uy=dy/d;if(t<hT){const a=t/hT;for(let i=0;i<8;i++){const q=t*30+i;ctx.globalAlpha=a;_bolt(b.x+ux*(b.r+14),b.y+uy*(b.r+14),b.x+ux*(b.r+14)+Math.cos(q)*30,b.y+uy*(b.r+14)+Math.sin(q)*30,8,'#ffb02e',2,q)}return}const u=t-hT,fd=Math.max(0,1-u/.6);if(!fd)return;const x0=b.x+ux*(b.r+14),y0=b.y+uy*(b.r+14),L=d+240;for(let k=0;k<2;k++){ctx.globalAlpha=fd;ctx.strokeStyle='#ffb02e';ctx.lineWidth=5;ctx.beginPath();for(let i=0;i<=44;i++){const p=i/44*L,off=Math.sin(p*.09-u*40+k*Math.PI)*11;ctx.lineTo(x0+ux*p-uy*off,y0+uy*p+ux*off)}ctx.stroke()}ctx.strokeStyle='#fff';ctx.lineWidth=5;ctx.globalAlpha=fd;ln(x0,y0,x0+ux*L,y0+uy*L);_g('#ffb02e',o.x,o.y,60*fd,fd)},
MOB:f=>{const{b,o,t,hT}=f;if(t<hT){const c=t/hT;for(let k=0;k<3;k++){const r=((c*2+k/3)%1)*160;ctx.globalAlpha=.6*(1-r/160);ctx.strokeStyle='#ff7ad9';ctx.lineWidth=3;ctx.beginPath();ctx.arc(b.x,b.y,b.r+r,0,TAU);ctx.stroke()}return}const u=t-hT,fd=Math.max(0,1-u/.9);if(!fd)return;_g('#ff7ad9',o.x,o.y,(90+u*160),fd*.8);_g('#7affea',o.x,o.y,60+u*90,fd*.6);ctx.strokeStyle='#ffd6f6';ctx.lineWidth=4;ctx.globalAlpha=fd;ctx.beginPath();ctx.arc(o.x,o.y,40+u*240,0,TAU);ctx.stroke();for(let i=0;i<5;i++)_bolt(o.x,o.y,o.x+Math.cos(i*1.26+u*9)*90,o.y+Math.sin(i*1.26+u*9)*90,14,'#ffffff',2,u*50+i)},
LEVI:f=>{const{b,o,t,hT}=f;if(t<hT){ctx.strokeStyle='#cfd8e6';ctx.globalAlpha=.7;ctx.lineWidth=1.5;ln(b.x,b.y,b.x-110,b.y-90);ln(b.x,b.y,b.x+110,b.y-90);return}const u=t-hT,fd=Math.max(0,1-u/.7);if(!fd)return;ctx.strokeStyle='#ffffff';for(let i=0;i<9;i++){const q=u*26+i*.7,r=o.r*(1.2+i%3*.35);ctx.globalAlpha=fd*(1-i*.07);ctx.lineWidth=2.5;ctx.beginPath();ctx.arc(o.x,o.y,r,q,q+.9);ctx.stroke()}_g('#dfe9f5',o.x,o.y,80*fd,fd*.6)},
EDWARD:f=>{const{b,o,t,hT}=f;if(t<hT){for(let i=0;i<4;i++){ctx.globalAlpha=t/hT;_bolt(b.x-14,b.y-4,b.x+14,b.y-4,12,'#9fd4ff',2,t*40+i)}return}const u=t-hT,fd=Math.max(0,1-u/.8),g=Math.min(1,u*7);ctx.globalAlpha=fd;for(let i=0;i<7;i++){const an=i*TAU/7,bx=o.x+Math.cos(an)*(30+i%2*18),by=o.y+Math.sin(an)*(22+i%2*10)+16,h=g*(52+i%3*22);ctx.fillStyle=i%2?'#d4a35a':'#a67c3d';ctx.strokeStyle='#fff3d0';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(bx-9,by);ctx.lineTo(bx+(i%2?5:-5),by-h);ctx.lineTo(bx+9,by);ctx.closePath();ctx.fill();ctx.stroke()}for(let i=0;i<4;i++){ctx.globalAlpha=fd;_bolt(o.x-50,o.y+20,o.x+50,o.y+20,14,'#9fd4ff',2,u*50+i)}},
BAKUGO:f=>{const{b,o,t,hT}=f;if(t<hT){for(let i=0;i<6;i++){_g('#ffa733',b.x+Math.cos(i*2.4+t*20)*b.r,b.y+Math.sin(i*2.4+t*20)*b.r,10,.7)}return}const u=t-hT,fd=Math.max(0,1-u/.8);for(let i=0;i<7;i++){const s=u*9-i*.35;if(s<0||s>1.2)continue;const x=o.x+Math.sin(i*4.7)*o.r,y=o.y+Math.cos(i*3.1)*o.r,r=20+s*70;_g('#ffffff',x,y,r*.6,fd*(1-s*.5));_g('#ff8a1f',x,y,r*1.6,fd*(1-s*.6))}},
ALLMIGHT:f=>{const{b,o,t,hT}=f;if(t<hT){ctx.strokeStyle='#ffe066';ctx.lineWidth=3;for(let i=0;i<8;i++){const x=b.x+Math.sin(i*5)*b.r,p=(t*3+i/8)%1;ctx.globalAlpha=.7*(1-p);ln(x,b.y+b.r,x,b.y+b.r-p*90)}return}const u=t-hT,fd=Math.max(0,1-u/.6);if(!fd)return;ctx.strokeStyle='#ffffff';ctx.globalAlpha=fd;ctx.lineWidth=3;for(let i=0;i<20;i++){const q=i*TAU/20,r=40+u*260;ln(o.x+Math.cos(q)*r,o.y+Math.sin(q)*r,o.x+Math.cos(q)*(r+80),o.y+Math.sin(q)*(r+80))}_g('#4aa8ff',o.x,o.y,140*fd,fd);_tx('SMASH!',o.x,o.y-o.r-30,28,'#ffe066',fd)},
ATLAS:f=>{const{o,t,hT}=f;if(t<hT)return;const u=t-hT,fd=Math.max(0,1-u/.8),y=o.y+o.r*.85;for(let k=0;k<2;k++){const r=30+(u-k*.12)*320;if(r<30)continue;ctx.globalAlpha=fd;ctx.strokeStyle=k?'#d6ffd0':'#3fe06a';ctx.lineWidth=7-k*3;ctx.beginPath();ctx.ellipse(o.x,y,r,r*.3,0,0,TAU);ctx.stroke()}ctx.strokeStyle='#3fe06a';ctx.lineWidth=4;ctx.globalAlpha=fd;for(let i=0;i<9;i++){const q=i*.7;ln(o.x,y,o.x+Math.cos(q)*(60+u*200),y+Math.sin(q)*(20+u*60))}_g('#3fe06a',o.x,o.y,100*fd,fd*.7)}
});

const _crs=(f,c1,c2)=>{const{b,o,t,hT}=f;if(t<hT){_g(c2,b.x,b.y,60+40*t/hT,.5*t/hT);return}const u=t-hT,p=Math.min(1,u*4),fd=Math.max(0,1-u/.7),a=Math.atan2(o.y-b.y,o.x-b.x);for(let j=0;j<5;j++){const pp=Math.max(0,p-j*.06);ctx.save();ctx.translate(b.x+(o.x-b.x)*pp,b.y+(o.y-b.y)*pp);ctx.rotate(a);ctx.globalAlpha=fd*(1-j*.2);for(const[w,cc]of[[22,c1],[10,c2],[4,'#ffffff']]){ctx.strokeStyle=cc;ctx.lineWidth=w;ctx.beginPath();ctx.arc(-40,0,70,-1.1,1.1);ctx.stroke()}ctx.restore()}},
_orb=(f,c1,c2)=>{const{b,o,t,hT}=f,a=Math.atan2(o.y-b.y,o.x-b.x);if(t<hT){_g(c1,b.x+Math.cos(a)*(b.r+18),b.y+Math.sin(a)*(b.r+18),20+30*t/hT,.9);return}const u=t-hT,p=Math.min(1,u*5),fd=Math.max(0,1-u/.7);for(let i=0;i<8;i++){const pp=Math.max(0,p-i*.05);_g(i?c2:'#ffffff',b.x+(o.x-b.x)*pp,b.y+(o.y-b.y)*pp,34-i*3,fd*(1-i*.1))}if(p>=1){ctx.strokeStyle=c1;ctx.globalAlpha=fd;ctx.lineWidth=6*fd;ctx.beginPath();ctx.arc(o.x,o.y,20+u*180,0,TAU);ctx.stroke()}},
_slc=(f,c1,c2)=>{const{o,t,hT}=f;if(t<hT)return;const u=t-hT,fd=Math.max(0,1-u/.6);for(let i=0;i<9;i++){const q=i*2.1+Math.floor(u*18)*1.3,r=o.r*(1.4+i%3*.4);ctx.globalAlpha=fd;ctx.strokeStyle=i%2?c1:c2;ctx.lineWidth=2.5;ln(o.x+Math.cos(q)*r,o.y+Math.sin(q)*r,o.x-Math.cos(q)*r,o.y-Math.sin(q)*r)}_g(c1,o.x,o.y,70*fd,fd)},
_stk=(f,c1,c2,n)=>{const{b,o,t,hT}=f;if(t<hT){_g(c1,b.x,b.y,b.r*2.6,.35*t/hT);return}const u=t-hT,fd=Math.max(0,1-u/.6);if(!fd)return;for(let i=0;i<n;i++){const s=u*(8+n)-i*.5;if(s<0)continue;const q=i*2.399+.4,l=140*Math.min(1,s*2.2);ctx.globalAlpha=fd;ctx.strokeStyle=i%2?c1:c2;ctx.lineWidth=2+i%3;ln(o.x-Math.cos(q)*l,o.y-Math.sin(q)*l,o.x+Math.cos(q)*l,o.y+Math.sin(q)*l)}_g(c1,o.x,o.y,80*fd,fd*.6)},
_ltn=(f,c1,c2,w)=>{const{o,t,hT}=f,u=t-hT;if(t<hT){for(let i=0;i<4;i++){ctx.globalAlpha=.35*t/hT;_bolt(o.x+(i-1.5)*60,0,o.x+(i-1.5)*20,o.y-120,20,c1,2,t*40+i)}return}const fd=Math.max(0,1-u/.6);if(!fd)return;ctx.globalAlpha=fd;_bolt(o.x,0,o.x,o.y,34,c1,w,u*40);ctx.globalAlpha=fd;_bolt(o.x,0,o.x,o.y,26,c2,w*.35,u*40+1);for(let i=0;i<5;i++){ctx.globalAlpha=fd;_bolt(o.x,o.y,o.x+Math.cos(i*1.3+u*20)*120,o.y+Math.sin(i*1.3+u*20)*80,16,c2,3,u*70+i)}_g(c1,o.x,o.y,150*fd,fd)},
_pil=(f,c1,c2)=>{const{o,t,hT}=f,c=Math.min(1,t/hT);if(t<hT){ctx.globalAlpha=.3*c;ctx.strokeStyle=c2;ctx.lineWidth=6*c;ln(o.x,0,o.x,o.y);return}const u=t-hT,fd=Math.max(0,1-u/.8);for(const[w,cc]of[[60,c1],[34,c2],[12,'#ffffff']]){ctx.globalAlpha=fd*.8;ctx.strokeStyle=cc;ctx.lineWidth=w*(1+Math.sin(u*30)*.05);ln(o.x,0,o.x,o.y)}ctx.strokeStyle=c2;ctx.lineWidth=4;ctx.beginPath();ctx.ellipse(o.x,o.y+o.r*.8,30+u*90,(30+u*90)*.3,0,0,TAU);ctx.stroke();for(let i=0;i<8;i++){const p=(u*1.5+i/8)%1;_g('#ffffff',o.x+Math.sin(i*5)*50,o.y-p*160,8,fd*(1-p))}},
_shk=(f,c1,c2)=>{const{o,t,hT}=f;if(t<hT)return;const u=t-hT,fd=Math.max(0,1-u/.8),y=o.y+o.r*.85;for(let k=0;k<2;k++){const r=30+(u-k*.12)*320;if(r<30)continue;ctx.globalAlpha=fd;ctx.strokeStyle=k?c2:c1;ctx.lineWidth=7-k*3;ctx.beginPath();ctx.ellipse(o.x,y,r,r*.3,0,0,TAU);ctx.stroke()}ctx.strokeStyle=c1;ctx.lineWidth=4;ctx.globalAlpha=fd;for(let i=0;i<9;i++){const q=i*.7;ln(o.x,y,o.x+Math.cos(q)*(60+u*200),y+Math.sin(q)*(20+u*60))}_g(c1,o.x,o.y,100*fd,fd*.7)},
_smk=(f,c1,c2,txt)=>{const{b,o,t,hT}=f;if(t<hT){_g(c1,b.x,b.y,b.r*3,.4*t/hT);return}const u=t-hT,fd=Math.max(0,1-u/.6);if(!fd)return;ctx.strokeStyle='#ffffff';ctx.globalAlpha=fd;ctx.lineWidth=3;for(let i=0;i<20;i++){const q=i*TAU/20,r=40+u*260;ln(o.x+Math.cos(q)*r,o.y+Math.sin(q)*r,o.x+Math.cos(q)*(r+80),o.y+Math.sin(q)*(r+80))}_g(c2,o.x,o.y,140*fd,fd);_tx(txt,o.x,o.y-o.r-30,28,c1,fd)},
_mtr=(f,c1,c2)=>{const{o,t,hT}=f;if(t<hT)return;const u=t-hT,fd=Math.max(0,1-u/.8);for(let i=0;i<12;i++){const s=u*5-i*.3;if(s<0||s>1)continue;const tx=o.x+Math.sin(i*4.1)*o.r*1.2,ty=o.y+Math.cos(i*2.3)*o.r,sx=tx-220,sy=ty-320,x=sx+(tx-sx)*s,y=sy+(ty-sy)*s;ctx.globalAlpha=fd;ctx.strokeStyle=c1;ctx.lineWidth=5;ln(x-(tx-sx)*.25,y-(ty-sy)*.25,x,y);_g('#ffffff',x,y,22,fd);if(s>.9)_g(c2,tx,ty,50,fd)}},
_vtx=(f,c1,c2)=>{const{o,t,hT}=f,u=Math.max(0,t-hT),g=t<hT?t/hT:1,fd=t<hT?1:Math.max(0,1-u/.8);for(let i=0;i<Math.ceil(24*Q());i++){const p=(t*1.2+i/24)%1,r=(1-p)*130*g,q=i*.7+(1-p)*6;_g(i%2?c1:c2,o.x+Math.cos(q)*r,o.y+Math.sin(q)*r*.6,7,fd*p)}_g(c1,o.x,o.y,60*g,.4*fd)},
_drl=(f,c1,c2,w)=>{const{b,o,t,hT}=f,a=Math.atan2(o.y-b.y,o.x-b.x),pre=t<hT,u=t-hT,p=pre?0:Math.min(1,u*4),fd=pre?1:Math.max(0,1-u/.8),x=b.x+(o.x-b.x)*p+Math.cos(a)*(b.r+8),y=b.y+(o.y-b.y)*p+Math.sin(a)*(b.r+8);ctx.save();ctx.translate(x,y);ctx.rotate(a);ctx.globalAlpha=fd;ctx.fillStyle=c1;ctx.strokeStyle=c2;ctx.lineWidth=2.5;ctx.beginPath();ctx.moveTo(w*1.6,0);ctx.lineTo(-w*.4,-w);ctx.lineTo(-w*.4,w);ctx.closePath();ctx.fill();ctx.stroke();for(let i=0;i<4;i++){const q=((t*5+i/4)%1)*w*2-w*.4,h=w*(1-(q+w*.4)/(w*2));ctx.beginPath();ctx.moveTo(q,-h);ctx.lineTo(q,h);ctx.stroke()}ctx.restore();_g(c2,x,y,w*3,.5*fd);if(p>=1){ctx.strokeStyle=c2;ctx.globalAlpha=fd;ctx.lineWidth=5*fd;ctx.beginPath();ctx.arc(o.x,o.y,20+u*150,0,TAU);ctx.stroke()}},
_whp=(f,c)=>{const{b,o,t,hT}=f;if(t<hT)return;const u=t-hT,fd=Math.max(0,1-u/.7),sw=Math.sin(Math.min(1,u*5)*Math.PI),e=Math.min(1,u*6),mx=(b.x+o.x)/2-(o.y-b.y)*.35*sw,my=(b.y+o.y)/2+(o.x-b.x)*.35*sw,ex=b.x+(o.x-b.x)*e,ey=b.y+(o.y-b.y)*e;ctx.globalAlpha=fd;for(const[w,cc]of[[9,c],[3,'#ffffff']]){ctx.strokeStyle=cc;ctx.lineWidth=w;ctx.beginPath();ctx.moveTo(b.x,b.y);ctx.quadraticCurveTo(b.x+(mx-b.x)*e,b.y+(my-b.y)*e,ex,ey);ctx.stroke()}ctx.fillStyle=c;for(let i=1;i<7;i++){const p=i/7*e,x=(1-p)*(1-p)*b.x+2*(1-p)*p*mx+p*p*o.x,y=(1-p)*(1-p)*b.y+2*(1-p)*p*my+p*p*o.y;ci(x,y,4);ctx.fill()}_g(c,ex,ey,50,fd)},
_plm=(f,c1,c2)=>{const{o,t,hT}=f,g=t<hT?t/hT:1,fd=t<hT?1:Math.max(0,1-(t-hT)/.9),y=o.y+o.r*.8,r=30+g*70;ctx.globalAlpha=fd;ctx.strokeStyle=c1;ctx.lineWidth=3;ctx.beginPath();ctx.ellipse(o.x,y,r,r*.32,0,0,TAU);ctx.stroke();ctx.beginPath();ctx.ellipse(o.x,y,r*.55,r*.18,0,0,TAU);ctx.stroke();for(let i=0;i<8;i++){const q=i*TAU/8+t*2;ln(o.x+Math.cos(q)*r*.6,y+Math.sin(q)*r*.2,o.x+Math.cos(q)*r*1.1,y+Math.sin(q)*r*.35)}_g(c2,o.x,y,r*1.4,.5*fd);if(t>=hT)for(let i=0;i<10;i++){const q=Math.floor((t-hT)*20)*1.7+i*2.1;_g('#ffffff',o.x+Math.cos(q)*o.r,o.y+Math.sin(q*1.3)*o.r,14,fd)}},
_pet=(f,c1,c2)=>{const{o,t,hT}=f;if(t<hT)return;const u=t-hT,fd=Math.max(0,1-u/.9);for(let i=0;i<Math.ceil(36*Q());i++){const p=(u*1.6+i/36)%1,q=i*.9+u*5,r=(1-p)*(50+i%5*28);_g(i%2?c1:c2,o.x+Math.cos(q)*r,o.y+Math.sin(q)*r*.8,6+i%3*2,fd*(.4+p*.6))}},
_bak=(f,c1,c2)=>{const{b,o,t,hT}=f;if(t<hT){for(let i=0;i<6;i++)_g(c1,b.x+Math.cos(i*2.4+t*20)*b.r,b.y+Math.sin(i*2.4+t*20)*b.r,10,.7);return}const u=t-hT,fd=Math.max(0,1-u/.8);for(let i=0;i<7;i++){const s=u*9-i*.35;if(s<0||s>1.2)continue;const x=o.x+Math.sin(i*4.7)*o.r,y=o.y+Math.cos(i*3.1)*o.r,r=20+s*70;_g(c2,x,y,r*.6,fd*(1-s*.5));_g(c1,x,y,r*1.6,fd*(1-s*.6))}},
_tnd=(f,c)=>{const{o,t,hT}=f,g=t<hT?t/hT:1,fd=t<hT?1:Math.max(0,1-(t-hT)/.9);ctx.strokeStyle=c;for(let k=0;k<14;k++){const h=k/13,y=o.y+36-h*170*g,r=(14+h*58)*g;ctx.globalAlpha=fd*(.35+.4*(1-h));ctx.lineWidth=3;ctx.beginPath();ctx.ellipse(o.x,y,r,r*.25,0,t*10+k,t*10+k+3.5);ctx.stroke()}_g(c,o.x,o.y,90*g,.4*fd)},
_spk=(f,c1,c2)=>{const{o,t,hT}=f;if(t<hT)return;const u=t-hT,fd=Math.max(0,1-u/.8),g=Math.min(1,u*6);ctx.globalAlpha=fd;for(let i=0;i<7;i++){const an=i*TAU/7,bx=o.x+Math.cos(an)*(30+i%2*18),by=o.y+Math.sin(an)*(22+i%2*10)+16,h=g*(50+i%3*24);ctx.fillStyle=i%2?c1:c2;ctx.strokeStyle='#ffffff';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(bx-8,by);ctx.lineTo(bx+(i%2?5:-5),by-h);ctx.lineTo(bx+8,by);ctx.closePath();ctx.fill();ctx.stroke()}_g(c1,o.x,o.y,90*fd,.5*fd)},
_ras=(f,c)=>{const{b,o,t,hT}=f,pre=t<hT,a=Math.atan2(o.y-b.y,o.x-b.x),x=pre?b.x+Math.cos(a)*(b.r+22):o.x,y=pre?b.y+Math.sin(a)*(b.r+22):o.y,r=pre?12+10*t/hT:30+Math.max(0,1-(t-hT)*2)*30;_g(c,x,y,r*2.6,.8);_g('#ffffff',x,y,r*1.1);ctx.strokeStyle='#ffffff';ctx.lineWidth=2.5;for(let i=0;i<5;i++){ctx.globalAlpha=.8;ctx.beginPath();for(let j=0;j<24;j++){const q=j*.3+t*22+i*1.26,rr=r*(.3+j/24*.75);ctx.lineTo(x+Math.cos(q)*rr,y+Math.sin(q)*rr*.9)}ctx.stroke()}},
_whl=(f,c)=>{const{o,t,hT}=f,g=t<hT?t/hT:1,fd=t<hT?1:Math.max(0,1-(t-hT)/.9),r=30+g*40;ctx.globalAlpha=fd;if(window.BBMAH){BBMAH.wheel(ctx,o.x,o.y,r*1.47,{ang:t*5,spin:18,glow:1,form:1,flash:fd*.4,K:.55,t});_g(c,o.x,o.y,r*2.4,.4*fd);return}ctx.strokeStyle=c;ctx.lineWidth=4;ctx.beginPath();ctx.arc(o.x,o.y,r,0,TAU);ctx.stroke();ctx.beginPath();ctx.arc(o.x,o.y,r*.3,0,TAU);ctx.stroke();for(let i=0;i<8;i++){const q=i*TAU/8+t*3;ln(o.x+Math.cos(q)*r*.3,o.y+Math.sin(q)*r*.3,o.x+Math.cos(q)*(r+14),o.y+Math.sin(q)*(r+14))}_g(c,o.x,o.y,r*2.4,.4*fd)},
_bf=f=>{const{o,t,hT}=f;if(t<hT)return;const u=t-hT,fd=Math.max(0,1-u/.5);for(let i=0;i<8;i++){ctx.globalAlpha=fd;_bolt(o.x,o.y,o.x+Math.cos(i*.785+.3)*130,o.y+Math.sin(i*.785+.3)*130,16,i%2?'#ff3355':'#ffffff',3,i+Math.floor(u*20))}_g('#ff3355',o.x,o.y,120*fd,fd*.8);ctx.strokeStyle='#ff3355';ctx.lineWidth=6*fd;ctx.beginPath();ctx.arc(o.x,o.y,20+u*240,0,TAU);ctx.stroke()};
const _wh=f=>{_whl(f,'#ffd24a');_crs(f,'#ffd24a','#fff3b0')};
Object.assign(OVR,{
MIMIC:_wh,MAHORAGA:_wh,
ZEPHYR:f=>_stk(f,'#fff3a0','#ffd84a',5),MINATO:f=>_ras(f,'#ffa51a'),
NYX:f=>_crs(f,'#d8dce8','#ffffff'),GUTS:f=>{_shk(f,'#ff3a3a','#ffffff');_crs(f,'#ff3a3a','#ffd0d0')},
CHAOS:f=>_vtx(f,'#d9a45b','#f2d58a'),
REAPER:f=>_stm(f,'#8dff9a','#1f8a3c',24,10),MELIODAS:f=>_stm(f,'#ff6a3d','#7a2aff',28,11),
AQUA:f=>_vtx(f,'#40d9ff','#bff6ff'),JUVIA:f=>_vtx(f,'#40d9ff','#e0fbff'),
ENEL:f=>_ltn(f,'#ffe066','#ffffff',26),PAIN:f=>{_shk(f,'#ff9a3a','#ffffff');_vtx(f,'#ff9a3a','#ffd9b0')},
PHANTOM:f=>_slc(f,'#cfd8ff','#6a7cff'),YORUICHI:f=>{_slc(f,'#ff9a2a','#fff3a0');_ltn(f,'#ff9a2a','#ffffff',10)},
BOMBER:f=>_bak(f,'#f2d86a','#ffffff'),DEIDARA:f=>_bak(f,'#ffcc33','#ffffff'),
PRISM:f=>_bm(f,'#fff3a0','#e8c83a',30),KIZARU:f=>_bm(f,'#ffffff','#fff3a0',20),
TITAN:f=>_shk(f,'#c46a4a','#ffd2a0'),EREN:f=>{_shk(f,'#a89a80','#ffffff');_mtr(f,'#d9c9a8','#ffffff')},
COMET:f=>_smk(f,'#ffe066','#3fe05a','GUU!'),GON:f=>_smk(f,'#ffe066','#3fe05a','GUU!'),
CROW:f=>_stm(f,'#a24dff','#ff4dd2',30,10),
SPIRAL:f=>_drl(f,'#00e6c0','#bfffee',20),TOPPA:f=>_drl(f,'#ff6ad5','#ffffff',30),
DUELIST:f=>_stk(f,'#bfd0ff','#ffffff',16),KIRITO:f=>_stk(f,'#8a8aff','#ffffff',12),
YUSUKE:f=>_bm(f,'#b36bff','#5a1fff',34),ZENITH:f=>_ltn(f,'#fff176','#ffffff',22),
BLOOM:f=>_pet(f,'#ffb3d9','#ffffff'),SEIYA:f=>_ora(f,'#ffd24a','#9fd0ff','PEGASUS!'),
LUCY:f=>_pil(f,'#ffb34a','#fff0c0'),KITSUNE:f=>_whp(f,'#ff3a3a'),KURAMA:f=>_whp(f,'#ffffff'),
WENDY:f=>_tnd(f,'#e06ad9'),AKAINU:f=>_mtr(f,'#ff6a1a','#ff3a1a'),MADARA:f=>_mtr(f,'#ff8a3d','#ffd23f'),
FANG:f=>_drl(f,'#e8f0ff','#9aa5b1',20),KIBA:f=>_drl(f,'#ffffff','#7aa0ff',26),
KENSHIN:f=>_stk(f,'#ff4d6d','#ffffff',4),GOLEM:f=>_shk(f,'#c8a878','#ffffff'),REINER:f=>_shk(f,'#9a8a70','#ffffff'),
ACE:f=>_stm(f,'#ffd23f','#ff7a1a',30,12),TOJI:f=>_stk(f,'#cfd8e6','#ffffff',5),
ITADORI:_bf,MIKASA:f=>_stk(f,'#ff5a5a','#ffffff',3),
BROLY:f=>_bm(f,'#7dff3a','#1f8a3c',48),NEJI:f=>_plm(f,'#9fb8ff','#6a8aff'),
ASTA:f=>_crs(f,'#cfcfd8','#ffffff'),BEERUS:f=>{_orb(f,'#c04aff','#ffffff');_vtx(f,'#c04aff','#e8c8ff')},
LEE:f=>_ora(f,'#2fff6a','#ffffff','LOTUS!'),TOSHIRO:f=>_stm(f,'#bfefff','#4aa8ff',30,12),
SANJI:f=>_stm(f,'#ff8a2a','#ffd23f',26,10),GIYU:f=>_crs(f,'#2a6ad0','#bff6ff'),
YUTA:f=>_bm(f,'#ff8ac8','#ffffff',40),MEGUMI:f=>_ltn(f,'#6a8aff','#ffffff',18),
SHOTO:f=>{_spk(f,'#9fd8ff','#ffffff');_stm(f,'#ff6a2a','#ffd23f',22,10)},
AKAZA:f=>_plm(f,'#ff9ab0','#ff5a8a'),AIZEN:f=>_ltn(f,'#d8a8ff','#ffffff',20),
TRUNKS:f=>_bm(f,'#ffd23f','#ff8a1f',40),GOHAN:f=>_bm(f,'#8fd8ff','#a46aff',46)
});
OVR.ALLMIGHT=OVR.ALLMIGHT;OVR['ALL MIGHT']=OVR.ALLMIGHT;
function EMB(f){const a=f.a,b=f.b,o=f.o,t=f.t,hT=f.hT,T=b.t,m=T.motif||'star',h=T._h!=null?T._h:(T._h=[...T.name].reduce((s,c)=>s*31+c.charCodeAt(0)|0,7)>>>0),dir=h&1?1:-1,n=3+h%4,col=T.light||'#fff';
 const pre=t<hT,c=Math.min(1,t/hT);ctx.save();ctx.lineCap=ctx.lineJoin='round';const K=T._k!==undefined?T._k:(T._k=Object.keys(OVR).find(k=>T.name===k||T.name.endsWith(' '+k)||T.name.startsWith(k+' '))||null);{if(K){ctx.save();ctx.globalCompositeOperation='lighter';try{OVR[K](f)}catch(e){}ctx.restore()}}
 if(pre){const R=b.r+14+c*20;ctx.globalAlpha=.35+.5*c;if(!K)for(let i=0;i<n;i++)mot(m,b.x+Math.cos(i*TAU/n+t*4*dir)*R,b.y+Math.sin(i*TAU/n+t*4*dir)*R,9+c*7,t*6*dir+i,T.main,2.5);
  if(T.pn){ctx.globalAlpha=Math.min(1,t*6);ctx.font='900 13px "Trebuchet MS",sans-serif';ctx.textAlign='center';ctx.lineWidth=4;ctx.strokeStyle='#000c';ctx.fillStyle=T.main;const y=b.y-b.r-56;ctx.strokeText(T.pn.toUpperCase(),b.x,y);ctx.fillText(T.pn.toUpperCase(),b.x,y)}}
 else if(!K){const p=Math.min(1,(t-hT)/.5),al=1-p;ctx.globalAlpha=al;for(let i=0;i<n;i++){const q=i*TAU/n+h%7+p*3*dir,r=20+p*(46+h%30);mot(m,o.x+Math.cos(q)*r,o.y+Math.sin(q)*r,12+(h%5)*2,q+p*5*dir,i%2?T.main:col,3)}
  ctx.globalAlpha=al*.8;mot(m,o.x,o.y,30+p*50,p*4*dir,col,4);const W2=24+p*140;ctx.globalAlpha=al*.7;ctx.strokeStyle=col;ctx.lineWidth=7*al+1;ctx.beginPath();ctx.ellipse(o.x,o.y+o.r*.85,W2,W2*.3,0,0,TAU);ctx.stroke();ctx.strokeStyle='#fff';ctx.lineWidth=2;ctx.stroke();ctx.fillStyle=T.dark||'#333';for(let i=0;i<9;i++){const q=i*.7+h%5,v=70+(i%4)*40;ci(o.x+Math.cos(q)*v*p,o.y+Math.sin(q)*v*p*.6-Math.sin(p*3.14)*60-(i%3)*8+p*p*90,4-p*2);ctx.fill()}}
 ctx.restore()}
function drawFx0(f){
 const a=f.a,b=f.b,o=f.o,t=f.t,hT=f.hT,col=a.col||b.t.main,post=t>=f.tl,pa=post?clamp(1-(t-f.tl)/.25,0,1):1,k=t<hT?t/hT:post?pa:1;
 const dx=o.x-b.x,dy=o.y-b.y,d=Math.hypot(dx,dy)||1,ux=dx/d,uy=dy/d,px=b.x+dx*k,py=b.y+dy*k;
 ctx.lineCap=ctx.lineJoin='round';ctx.globalAlpha=1;
 if(t<hT&&a.sty!=='flames'&&a.sty!=='bolt'){const c=t/hT;ctx.strokeStyle=col;ctx.globalAlpha=.3+.6*c;ctx.lineWidth=2.5;for(let i=0;i<14;i++){const an=i*TAU/14+t*2,r1=b.r+6+90*(1-((t*2.4+i/14)%1));ln(b.x+Math.cos(an)*r1,b.y+Math.sin(an)*r1,b.x+Math.cos(an)*(r1+14),b.y+Math.sin(an)*(r1+14))}ctx.lineWidth=2+c*3;ci(b.x,b.y,b.r+8+(1-c)*30);ctx.stroke();ctx.globalAlpha=1}
 {ctx.save();const PF={a,b,o,t,hT,pa,ux,uy,col};POSE(PF);sword(PF);ctx.restore();ctx.globalAlpha=1}
 if(SIG[a.sty]){ctx.save();SIG[a.sty]({a,b,o,t,hT,col,k,pa,post,ux,uy,px,py,d,f});ctx.restore();return}
 switch(a.sty){
 case'arm':{drawArm(b,px,py,a.w||18);if(t<hT){ctx.strokeStyle='#fff';ctx.lineWidth=2.5;ctx.globalAlpha=.7;for(let i=-3;i<=3;i++){const ox=-uy*i*12,oy=ux*i*12,s0=80+(i+3)*13;ln(px-ux*20+ox,py-uy*20+oy,px-ux*s0+ox,py-uy*s0+oy)}ctx.globalAlpha=1}break}
 case'punch':{const w=a.w||24,cx=b.x-ux*(b.r+18),cy=b.y-uy*(b.r+18),t0=hT*(a.tp||.45);let fxp,fyp;
 if(t<t0){const j=Math.min(1,t/t0)*3;fxp=cx+(R()-.5)*j;fyp=cy+(R()-.5)*j;ctx.globalAlpha=.7;ctx.strokeStyle=col;ctx.lineWidth=3;for(let i=0;i<10;i++){const an=i*TAU/10+t*6,r1=b.r+6+((t*80+i*19)%24);ln(b.x+Math.cos(an)*r1,b.y+Math.sin(an)*r1,b.x+Math.cos(an)*(r1+10),b.y+Math.sin(an)*(r1+10))}ctx.globalAlpha=1}
 else{const q=Math.min(1,(t-t0)/(hT-t0)),e=t<hT?q*q:pa;fxp=cx+(o.x-cx)*e;fyp=cy+(o.y-cy)*e}
 if(f.fr){const g=clamp(1-(t-f.tpT)/.3,0,1);ctx.globalAlpha=g*.8;ctx.strokeStyle='#fff';ctx.lineWidth=12*g+2;ln(f.fr.x,f.fr.y,b.x,b.y);ctx.strokeStyle=col;ctx.lineWidth=3;ci(f.fr.x,f.fr.y,b.r+g*10);ctx.stroke();ctx.globalAlpha=1}
 drawArm(b,fxp,fyp,w);
 if(t>=t0&&t<hT){ctx.strokeStyle='#fff';ctx.lineWidth=2.5;ctx.globalAlpha=.8;for(let i=-4;i<=4;i++){const ox=-uy*i*11,oy=ux*i*11,s0=110+((i+4)*37%50)*1.6;ln(fxp-ux*30+ox,fyp-uy*30+oy,fxp-ux*s0+ox,fyp-uy*s0+oy)}ctx.globalAlpha=1}
 break}
 case'beam':if(t<hT){const c=t/hT,s=24+c*70,gx=b.x+ux*(b.r+8),gy=b.y+uy*(b.r+8);ctx.globalAlpha=.9;ctx.drawImage(glow(col),gx-s,gy-s,s*2,s*2);ctx.globalAlpha=1;ctx.fillStyle='#fff';ci(gx,gy,4+c*8);ctx.fill()}else{const w=a.w*pa*(1+.15*Math.sin(t*70)),ex=o.x+ux*400,ey=o.y+uy*400;ctx.strokeStyle=col;ctx.globalAlpha=.55*pa+.2;ctx.lineWidth=w*1.5;ln(b.x,b.y,ex,ey);ctx.globalAlpha=1;ctx.strokeStyle='#fff';ctx.lineWidth=w*.6;ln(b.x,b.y,ex,ey);ctx.strokeStyle=col;ctx.lineWidth=3;ctx.globalAlpha=pa*.8;for(let i=0;i<9;i++){const s0=(t*1100+i*80)%720,cx=b.x+ux*s0,cy=b.y+uy*s0,hw=w*(.9+.3*Math.sin(i));ln(cx+uy*hw,cy-ux*hw,cx-uy*hw,cy+ux*hw)}ctx.globalAlpha=1}break;
 case'dome':{const rr=o.r+8+(1-clamp(t/hT,0,1))*70;ctx.globalAlpha=pa;ctx.fillStyle=hx(col)+'55';ctx.strokeStyle=col;ctx.lineWidth=4;ci(o.x,o.y,rr);ctx.fill();ctx.stroke();ctx.fillStyle=col;for(let i=0;i<10;i++){const an=i*TAU/10+t*2;ci(o.x+Math.cos(an)*rr,o.y+Math.sin(an)*rr,4);ctx.fill()}break}
 case'vortex':{const rr=(a.r||50)*clamp(t/hT,0,1);ctx.globalAlpha=pa;ctx.fillStyle='#0a0414';ci(o.x,o.y,rr*.5);ctx.fill();ctx.strokeStyle=col;ctx.lineWidth=3;for(let i=0;i<4;i++){const an=t*(a.spin||9)+i*TAU/4;ctx.beginPath();ctx.arc(o.x,o.y,rr,an,an+1.2);ctx.stroke();ctx.beginPath();ctx.arc(o.x,o.y,rr*.65,-an,-an+1);ctx.stroke()}break}
 case'meteor':if(t<hT){const q=k*k,x=o.x+(1-q)*260,y=o.y-(1-q)*320;ctx.globalAlpha=.9;ctx.drawImage(glow(col),x-60,y-60,120,120);ctx.globalAlpha=1;ctx.fillStyle='#3a1608';ci(x,y,20);ctx.fill();ctx.strokeStyle=col;ctx.lineWidth=4;ctx.stroke();ctx.globalAlpha=.5;ctx.lineWidth=8;ln(x,y,x+90,y-110);ctx.fillStyle=col;for(let j=1;j<7;j++){ctx.globalAlpha=.5-j*.06;ci(x+j*15,y-j*19,19-j*2);ctx.fill()}}break;
 case'pillar':{const on=t>=hT,w=on?60*pa+8:6+t/hT*14;ctx.globalAlpha=on?pa*.8:.5;ctx.fillStyle=col;ctx.fillRect(o.x-w/2,0,w,o.y+o.r);ctx.globalAlpha=on?pa:.6;ctx.fillStyle='#fff';ctx.fillRect(o.x-w*.25,0,w*.5,o.y+o.r);if(on){ctx.strokeStyle=col;ctx.lineWidth=4;ctx.globalAlpha=pa;ctx.beginPath();ctx.ellipse(o.x,o.y+o.r,w*.9+(1-pa)*50,w*.28+(1-pa)*14,0,0,TAU);ctx.stroke()}break}
 case'claws':if(t>=hT){ctx.globalAlpha=pa;ctx.strokeStyle='#fff';ctx.lineWidth=7;for(let i=-1;i<=1;i++)ln(o.x-34+i*16,o.y-40,o.x+6+i*16,o.y+42);ctx.strokeStyle=col;ctx.lineWidth=3;for(let i=-1;i<=1;i++)ln(o.x-34+i*16,o.y-40,o.x+6+i*16,o.y+42)}break;
 case'cut':if(t>=hT){const c=Math.cos(-.5)*900,s=Math.sin(-.5)*900;ctx.globalAlpha=pa*.35;ctx.strokeStyle=col;ctx.lineWidth=30*pa;ln(o.x-c,o.y-s,o.x+c,o.y+s);ctx.globalAlpha=pa;ctx.strokeStyle='#fff';ctx.lineWidth=2+pa*10;ln(o.x-c,o.y-s,o.x+c,o.y+s);ctx.strokeStyle=col;ctx.lineWidth=2;ln(o.x-c,o.y-s,o.x+c,o.y+s)}break;
 case'blast':if(t>=hT){ctx.globalAlpha=pa;ctx.fillStyle=col;ctx.strokeStyle='#fff';ctx.lineWidth=3;ctx.beginPath();for(let i=0;i<16;i++){const rr=(i%2?20:46)+f.h*10,an=i*TAU/16+f.h;ctx.lineTo(o.x+Math.cos(an)*rr,o.y+Math.sin(an)*rr)}ctx.closePath();ctx.fill();ctx.stroke()}break;
 case'rainbow':if(t>=hT){ctx.globalAlpha=pa;for(let i=0;i<7;i++){ctx.strokeStyle='hsl('+(42+i*3)+',100%,'+(58+i*5)+'%)';const off=(i-3)*9;ctx.globalAlpha=pa*.3;ctx.lineWidth=16*pa+2;ln(b.x-uy*off,b.y+ux*off,o.x,o.y);ctx.globalAlpha=pa;ctx.lineWidth=6*pa+1;ln(b.x-uy*off,b.y+ux*off,o.x,o.y)}}break;
 case'dragon':{const kf=t<hT?k:1;ctx.globalAlpha=pa;for(let j=13;j>=0;j--){const kk=Math.max(0,kf*(1-j/16)),w=Math.sin(t*16+j*.8)*22*Math.min(1,kk*3),x=b.x+dx*kk-uy*w,y=b.y+dy*kk+ux*w;ctx.fillStyle=j%2?(a.alt||'#ffc247'):col;ci(x,y,j?17-j*.9:24);ctx.fill();if(!j){ctx.drawImage(glow(col),x-56,y-56,112,112);ctx.fillStyle='#fff';ci(x+ux*8-uy*7,y+uy*8+ux*7,4);ctx.fill();ci(x+ux*8+uy*7,y+uy*8-ux*7,4);ctx.fill()}}break}
 case'orb':{const s0=a.dual?.4:0;if(t<hT*s0){const c=t/(hT*s0),s=44*(1-c);ctx.fillStyle='#ff4d4d';ci(b.x-s,b.y-20,11);ctx.fill();ctx.fillStyle='#4d8dff';ci(b.x+s,b.y-20,11);ctx.fill()}else if(t<hT){const q=(t-hT*s0)/(hT*(1-s0)),x=b.x+dx*q,y=b.y+dy*q,r=a.r*(.9+.1*Math.sin(t*30));ctx.globalAlpha=.9;ctx.drawImage(glow(col),x-r*2.4,y-r*2.4,r*4.8,r*4.8);ctx.globalAlpha=1;ctx.fillStyle=a.core||'#120622';ci(x,y,r*.65);ctx.fill();ctx.strokeStyle='#fff';ctx.lineWidth=3;for(let i=0;i<3;i++){const an=t*14+i*TAU/3;ctx.beginPath();ctx.arc(x,y,r*.8,an,an+1.2);ctx.stroke()}}break}
 case'cres':if(t<hT){const r=a.r;for(let j=3;j>=0;j--){const kk=Math.max(0,k-j*.07);ctx.save();ctx.translate(b.x+dx*kk,b.y+dy*kk);ctx.rotate(Math.atan2(dy,dx));ctx.globalAlpha=1-j*.25;ctx.strokeStyle=col;ctx.lineWidth=12;ctx.beginPath();ctx.arc(-r*.4,0,r,-1,1);ctx.stroke();ctx.strokeStyle='#fff';ctx.lineWidth=4;ctx.beginPath();ctx.arc(-r*.4,0,r,-1,1);ctx.stroke();ctx.restore()}}break;
 case'spikes':{const g=clamp(t/hT*1.2,0,1);ctx.globalAlpha=pa;ctx.fillStyle=col;ctx.strokeStyle='#3a2a10';ctx.lineWidth=2.5;for(let i=0;i<7;i++){const an=i*TAU/7,rr=32+(i%2)*16,bx=o.x+Math.cos(an)*rr,by=o.y+Math.sin(an)*rr*.7+12,h=g*(44+(i%3)*16);ctx.beginPath();ctx.moveTo(bx-9,by);ctx.lineTo(bx+9,by);ctx.lineTo(bx+(i%2?3:-3),by-h);ctx.closePath();ctx.fill();ctx.stroke()}break}
 case'slam':if(t<hT){const q=k*k;ctx.globalAlpha=.3+q*.4;ctx.fillStyle='#000';ci(o.x,o.y+o.r*.6,o.r*(.6+q*.5));ctx.fill();ctx.globalAlpha=1;ctx.fillStyle=col;ctx.strokeStyle=b.t.dark;ctx.lineWidth=5;ci(o.x,o.y-240*(1-q),a.r);ctx.fill();ctx.stroke()}else{ctx.strokeStyle=col;ctx.lineWidth=4;ctx.globalAlpha=pa;ctx.beginPath();for(let i=0;i<9;i++){const an=i*TAU/9+.3,l=70+(i%3)*40;ctx.moveTo(o.x+Math.cos(an)*20,o.y+Math.sin(an)*20);ctx.lineTo(o.x+Math.cos(an)*l,o.y+Math.sin(an)*l)}ctx.stroke()}break;
 case'bolt':{const post2=t>=hT;ctx.strokeStyle=col;ctx.lineWidth=post2?8:2;ctx.globalAlpha=post2?pa:.5;ctx.beginPath();ctx.moveTo(o.x,0);for(let i=1;i<=9;i++)ctx.lineTo(i<9?o.x+Math.sin(i*12.9+(post2?1:t*40))*26:o.x,o.y*i/9);ctx.stroke();if(post2){ctx.strokeStyle='#fff';ctx.lineWidth=3;ctx.stroke()}break}
 case'flames':{ctx.globalAlpha=pa;for(let i=0;i<7;i++){const an=i*.9+t*3,rr=o.r*(.3+.5*((i*37)%10)/10),x=o.x+Math.cos(an)*rr,y=o.y+Math.sin(an)*rr-Math.abs(Math.sin(t*9+i))*10,s=(6+(i%3)*3)*Math.min(1,t/hT*1.5);ctx.fillStyle='#14041f';ctx.strokeStyle=col;ctx.lineWidth=2;ci(x,y,s);ctx.fill();ctx.stroke()}break}
 case'flurry':FLR({a,b,o,t,col,pa,ux,uy,f});break;
 case'drill':ctx.save();ctx.translate(px,py);ctx.rotate(Math.atan2(dy,dx));ctx.globalAlpha=pa;ctx.fillStyle=col;ctx.strokeStyle='#fff';ctx.lineWidth=2.5;ctx.beginPath();ctx.moveTo(34,0);ctx.lineTo(-14,-20);ctx.lineTo(-14,20);ctx.closePath();ctx.fill();ctx.stroke();for(let i=0;i<4;i++){const x=((t*160+i*12)%48)-14,w=20*(1-(x+14)/48);ctx.beginPath();ctx.moveTo(x,-w);ctx.lineTo(x,w);ctx.stroke()}ctx.restore();break;
 }
}
function aura(b){const s=b.s,tm=el;let c=null,p=0;
 if(s.rage>0){c='#ff3a2a';p=1}else if(s.haste>0){c='#7ffcff';p=.7}else if(s.grow>0){c='#ffd23f';p=.9}else if(s.lifesteal>0){c='#ff77b8';p=.8}
 if(b.ls&&b.hp>0&&!c){c='#ff8a3d';p=.8}if(b.f2&&!c){c=b.t.main;p=.9}
 if(b.au>0){c=c||b.t.main;p=Math.max(p,Math.min(1,b.au/.7))}
 if(!c)return;ctx.save();ctx.globalCompositeOperation='lighter';
 if(b.au>0){const q=Math.min(1,b.au/.7),gr=ctx.createLinearGradient(0,0,0,b.y);gr.addColorStop(0,hx(c)+'00');gr.addColorStop(1,hx(c)+'aa');ctx.globalAlpha=q*.2;ctx.fillStyle=gr;ctx.fillRect(b.x-b.r*(.5+q*.5),0,b.r*(1+q),b.y)}
 ctx.globalAlpha=.55*p;ctx.drawImage(glow(c),b.x-b.r*2.1,b.y-b.r*2.1,b.r*4.2,b.r*4.2);ctx.fillStyle=c;
 for(let i=0;i<8;i++){const an=i*TAU/8+Math.sin(tm*3+i)*.15,h=(14+(Math.sin(tm*17+i*1.9)+1)*11)*p*(b.r/28),ca=Math.cos(an),sa=Math.sin(an);
  ctx.beginPath();ctx.moveTo(b.x+Math.cos(an-.22)*b.r,b.y+Math.sin(an-.22)*b.r);ctx.lineTo(b.x+ca*(b.r*.95+h),b.y+sa*(b.r*.95+h)-h*.5);ctx.lineTo(b.x+Math.cos(an+.22)*b.r,b.y+Math.sin(an+.22)*b.r);ctx.closePath();ctx.globalAlpha=.7*p;ctx.fill()}
 ctx.restore()}
function hands(b){if(performance.now()-(b._af||0)<70)return;
 const o=balls[1-b.side],a=Math.atan2(o.y-b.y,o.x-b.x),k=b.r/28,pu=b.pu>0?Math.sin(Math.min(1,1-b.pu/.3)*Math.PI):0,bob=Math.sin(el*4)*1.5*k,near=Math.cos(a)>=0?1:-1;
 ctx.globalAlpha=1;ctx.lineCap='round';
 const hp=performance.now()-(b._ht||0)<70&&b._hp,pt=hp?(hp.length>1?[...hp].sort((p,q)=>p[0]-q[0]):[hp[0]]):null;
 for(const sg of[-1,1]){const act=b.pu>0&&sg===near,sx=b.x+sg*b.r*.8,sy=b.y+5*k;let x=b.x+sg*(b.r+7*k),y=b.y+8*k+bob;{const tg=pt&&(pt.length>1?pt[sg<0?0:1]:(sg===near?pt[0]:null));if(tg){x=tg[0];y=tg[1]}}
  if(act){const tx=b.x+Math.cos(a)*(b.r+16*k),ty=b.y+Math.sin(a)*(b.r+16*k);x+=(tx-x)*pu;y+=(ty-y)*pu}
    ctx.fillStyle=b.t.glove||b.t.skin||b.t.light;ctx.strokeStyle=b.t.dark;ctx.lineWidth=3;ci(x,y,(act?10.5:8)*k);ctx.fill();ctx.stroke();
  if(act&&pu>.5){ctx.strokeStyle='#fff';ctx.lineWidth=2;ctx.globalAlpha=.8;for(let i=-1;i<=1;i++){const px=Math.cos(a+1.57)*i*7*k,py=Math.sin(a+1.57)*i*7*k;ln(x-Math.cos(a)*14*k+px,y-Math.sin(a)*14*k+py,x-Math.cos(a)*30*k+px,y-Math.sin(a)*30*k+py)}ctx.globalAlpha=1}}}
function face(b,a,k){const bz=busy(b),low=b.hp<b.max*.3&&b.hp>0,dead=b.hp<=0,kk=/KAKASHI/.test(b.t.name);
 for(const e of[-1,1]){const ex=b.x+e*9.5*k,ey=b.y-3*k,rx=5.3*k,ry=(bz?5:6.4)*k;
  ctx.fillStyle='#fff';ctx.strokeStyle='#15101a';ctx.lineWidth=1.7*k;ctx.beginPath();ctx.ellipse(ex,ey,rx,ry,0,0,TAU);ctx.fill();ctx.stroke();
  if(dead){ctx.strokeStyle='#e33';ctx.lineWidth=2*k;ln(ex-3*k,ey-3*k,ex+3*k,ey+3*k);ln(ex+3*k,ey-3*k,ex-3*k,ey+3*k)}
  else{const px=ex+Math.cos(a)*1.8*k,py=ey+Math.sin(a)*1.8*k;ctx.fillStyle=b.t.eye||'#2a1a14';ctx.beginPath();ctx.ellipse(px,py,3.6*k,(bz?3.8:4.6)*k,0,0,TAU);ctx.fill();ctx.fillStyle='#0a0a0e';ci(px,py,1.9*k);ctx.fill();ctx.fillStyle='#fff';ci(px-1.3*k,py-1.8*k,1.4*k);ctx.fill();ci(px+1.3*k,py+1.6*k,.7*k);ctx.fill()}
  const sl=bz?1:low?-.4:.35;ctx.strokeStyle='#1a1014';ctx.lineWidth=2.4*k;ctx.lineCap='round';ln(ex-e*rx*1.15,ey-ry-(5-sl*4)*k,ex+e*rx*1.15,ey-ry-(3+sl*2)*k)}
 if(!dead&&!kk){ctx.strokeStyle='#5a2a2a';ctx.lineWidth=1.8*k;ctx.lineCap='round';
  if(bz){ctx.fillStyle='#3a0e14';ctx.beginPath();ctx.ellipse(b.x,b.y+9*k,4.2*k,3.6*k,0,0,TAU);ctx.fill();ctx.fillStyle='#ff6a7a';ctx.beginPath();ctx.ellipse(b.x,b.y+10.6*k,2.4*k,1.4*k,0,0,TAU);ctx.fill();ctx.stroke()}
  else if(low){ctx.beginPath();ctx.arc(b.x,b.y+12*k,3.6*k,Math.PI+.3,TAU-.3);ctx.stroke()}
  else{ctx.beginPath();ctx.arc(b.x,b.y+7*k,3.6*k,.25,Math.PI-.25);ctx.stroke()}}}
function drawBall(b){
 aura(b);const s=b.r/28*SS;ctx.globalAlpha=.4;ctx.fillStyle='#000';ctx.beginPath();ctx.ellipse(b.x,b.y+b.r*.98,b.r*.95,b.r*.28,0,0,TAU);ctx.fill();ctx.globalAlpha=1;ctx.drawImage(b.t.sp||SP[D.indexOf(b.t)],b.x-s/2,b.y-s/2,s,s);{const g=ctx.createRadialGradient(b.x-b.r*.4,b.y-b.r*.45,b.r*.1,b.x,b.y,b.r);g.addColorStop(0,'#ffffff4d');g.addColorStop(.5,'#ffffff00');g.addColorStop(1,'#00000070');ctx.fillStyle=g;ci(b.x,b.y,b.r);ctx.fill()}
 ctx.globalAlpha=.9;ctx.strokeStyle=b.side?'#46c2ff':'#ff6a3d';ctx.lineWidth=3;ci(b.x,b.y,b.r+3);ctx.stroke();ctx.globalAlpha=1;hands(b);
 ctx.font='900 11px "Trebuchet MS",sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.lineWidth=3;ctx.lineJoin='round';ctx.strokeStyle='#000b';ctx.fillStyle=b.side?'#46c2ff':'#ff6a3d';ctx.strokeText('P'+(b.side+1),b.x,b.y-b.r-17);ctx.fillText('P'+(b.side+1),b.x,b.y-b.r-17);
 if(state==='over'&&b.hp>0){ctx.font='900 16px "Trebuchet MS",sans-serif';ctx.strokeStyle='#000';ctx.lineWidth=4;ctx.fillStyle='#ffd23f';ctx.strokeText('WINNER',b.x,b.y-b.r-36);ctx.fillText('WINNER',b.x,b.y-b.r-36)}
 const o=balls[1-b.side],a=Math.atan2(o.y-b.y,o.x-b.x),k=b.r/28;
 face(b,a,k);
 if(b.ls&&b.hp>0){ctx.globalAlpha=.4+Math.sin(el*14)*.25;ctx.strokeStyle='#ff3b3b';ctx.lineWidth=3;ci(b.x,b.y,b.r+7);ctx.stroke();ctx.globalAlpha=1}
 if(b.fl>0){ctx.globalAlpha=b.fl*.6;ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(b.x,b.y,b.r,0,TAU);ctx.fill();ctx.globalAlpha=1}
 if(b.s.shield>0){ctx.save();ctx.translate(b.x,b.y);ctx.rotate(el*1.5);ctx.globalAlpha=.25+Math.sin(el*12)*.1;ctx.fillStyle='#bfe8ff';ctx.strokeStyle='#fff';ctx.lineWidth=3;ctx.beginPath();for(let q=0;q<6;q++)ctx.lineTo(Math.cos(q*TAU/6)*(b.r+12),Math.sin(q*TAU/6)*(b.r+12));ctx.closePath();ctx.fill();ctx.stroke();ctx.restore();ctx.globalAlpha=1}
 let i=0;ctx.lineWidth=2.5;
 for(const k2 of ST){if(b.s[k2]>0){const c=SC[k2];
  if(k2==='shield'||k2==='reflect'||k2==='rage'||k2==='grow'){ctx.strokeStyle=c;ctx.globalAlpha=.5+Math.sin(el*12)*.3;ctx.beginPath();ctx.arc(b.x,b.y,b.r+5,0,TAU);ctx.stroke()}
  else if(k2==='freeze'){ctx.globalAlpha=.35;ctx.fillStyle=c;ctx.beginPath();ctx.arc(b.x,b.y,b.r,0,TAU);ctx.fill()}
  else{ctx.globalAlpha=.9;ctx.fillStyle=c;for(let j=0;j<3;j++){const an0=el*(k2==='stun'?5:3)+j*TAU/3+i;ctx.beginPath();ctx.arc(b.x+Math.cos(an0)*(b.r+8+i*2),b.y+Math.sin(an0)*(b.r+8+i*2),2.4,0,TAU);ctx.fill()}}
  ctx.globalAlpha=1;i++}}
 if(state==='play'&&b.hp>0){const m=MODES[mode].cd,p=clamp(1-b.cd/m,0,1);ctx.strokeStyle=p>.95?'#ffd23f':b.t.light;ctx.globalAlpha=.7;ctx.lineWidth=2;ctx.beginPath();ctx.arc(b.x,b.y,b.r+11,-Math.PI/2,-Math.PI/2+p*TAU);ctx.stroke();ctx.globalAlpha=1}
 if(b.hp<=0){ctx.strokeStyle='#ff5a6e';ctx.lineWidth=4;const z=b.r*.5;ctx.beginPath();ctx.moveTo(b.x-z,b.y-z);ctx.lineTo(b.x+z,b.y+z);ctx.moveTo(b.x+z,b.y-z);ctx.lineTo(b.x-z,b.y+z);ctx.stroke()}
}









/* canon second skill for fighters that only had one skill */
const SH=(o,c,nm)=>({...sh(o,c),nm}),CAN2={
GOKU:SK('dragon',.8,.75,{dmg:30,kb:500,col:'#ffc800',alt:'#fff3a0',wv:140,shk:24,sfx:'DRAGON FIST!'}),
IGNIS:SK('claws',.6,.5,{dmg:22,col:'#ff6a1f',fx:{burn:4},kb:200,shk:16,sfx:'FIRE DRAGON TALON!'}),
GLACIO:SK('slam',.7,.65,{dmg:24,kb:500,r:44,col:'#bfefff',fx:{freeze:1.2},shk:24,sfx:'ICE-MAKE: HAMMER!'}),
BLITZ:{t:'zap',dmg:16,stun:.8,nm:'LIGHTNING PALM'},
NULL:{t:'pull',dmg:10,nm:'CURSED TECHNIQUE: BLUE'},
ATLAS:{t:'pull',dmg:12,nm:'BLACKWHIP'},
ZEPHYR:SK('rasen',.8,.6,{dmg:26,kb:600,col:'#5ac8ff',shk:26,wv:150,sfx:'RASENGAN!'}),
CHAOS:{t:'buff',st:{shield:1.4},nm:'SAND SHIELD'},
VALKYRIE:SK('cres',.6,.65,{dmg:28,r:60,col:'#ff4a2a',kb:250,fx:{burn:4},shk:22,wv:130,sfx:'FLAME EMPRESS SLASH!'}),
HOLLOW:SK('beam',.8,.55,{dmg:30,kb:350,col:'#ff3030',w:34,shk:26,wv:160,sfx:'CERO!'}),
LUFFY:SK('flurry',.6,.15,{dmg:5,hits:14,gap:.04,hop:1,col:'#ff7a5a',kb:50,sfx:'GOMU GOMU GATLING!'}),
TESLA:SK('orb',.9,.8,{dmg:30,kb:400,r:34,col:'#f2e04a',core:'#fff',fx:{stun:.8},shk:26,wv:180,sfx:'RAIGO!'}),
TOXIN:SH({n:8,ring:150,spd:480,r:7,dmg:7,home:3,shp:'sword',fx:{poison:3}},'#c6ff4a','HUNDRED PUPPETS'),
SAITAMA:SK('flurry',.6,.15,{dmg:5,hits:14,gap:.04,hop:1,col:'#ffd23f',kb:50,sfx:'CONSECUTIVE NORMAL PUNCHES!'}),
RASEN:SK('flurry',.6,.15,{dmg:5,hits:12,gap:.05,hop:1,col:'#ffa94d',kb:50,sfx:'UZUMAKI BARRAGE!'}),
CROW:{t:'buff',st:{reflect:2.4,shield:.6},nm:'YATA MIRROR'},
SPIRAL:{t:'dash',dmg:22,stun:.5,nm:'LAGANN IMPACT'},
DUELIST:{t:'dash',dmg:20,stun:.4,nm:'VORPAL STRIKE'},
SPIRIT:SH({n:5,spread:.5,spd:700,r:8,dmg:7,home:1.5},'#7dffd0','SPIRIT SHOTGUN'),
BLOOM:SK('cres',.6,.65,{dmg:28,r:64,col:'#ff9ac8',kb:250,shk:20,wv:130,sfx:'SHUKEI HAKUTEIKEN!'}),
COSMO:{t:'dash',dmg:24,stun:.6,nm:'PEGASUS ROLLING CRASH'},
SERAPH:SH({spd:620,r:16,dmg:22,kb:300},'#ffd86b','REGULUS IMPACT'),
KITSUNE:{t:'trap',dmg:6,stun:1.2,dur:3.2,col:'#3fae4a',nm:'DEVIL PLANT'},
GALE:SH({n:2,spread:.3,spd:700,r:12,dmg:11,home:1},'#bfe0ff','SKY DRAGON WING ATTACK'),
MAGMA:SK('meteor',.9,.8,{dmg:32,kb:400,col:'#ff5a1f',fx:{burn:5},shk:28,wv:180,sfx:'DAI FUNKA!'}),
FANG:{t:'dash',dmg:20,stun:.5,nm:'GAROUGA'},
RONIN:SK('flurry',.7,.15,{dmg:5,hits:9,gap:.06,hop:1,col:'#e8f0ff',kb:50,sfx:'KUZURYUSEN SLASH!'}),
GOLEM:{t:'buff',st:{shield:1.3,grow:2},nm:'ARMORED TITAN'},
VEGETA:SK('beam',.85,.6,{dmg:32,kb:350,col:'#c06bff',w:36,shk:26,wv:150,sfx:'GALICK GUN!'}),
MEGUMIN:{t:'buff',st:{shield:.8},nm:'EXPLOSION CHANT'},
TOJI:SK('whirl',.7,.5,{dmg:26,r:60,col:'#c8c8d4',kb:300,shk:20,wv:140,sfx:'PLAYFUL CLOUD!'}),
BAKUGO:SH({n:3,spread:.12,spd:800,r:10,dmg:9},'#ffb02e','AP SHOT: AUTO-CANNON'),
BEERUS:SK('vortex',.9,.6,{dmg:20,r:80,pull:1,col:'#b46bff',fx:{slow:1.5},shk:18,wv:140,sfx:'HAKAI!'}),
TOSHIRO:SH({n:8,ring:150,spd:480,r:8,dmg:8,home:3},'#bfefff','HYOTEN HYAKKASO'),
GIYU:SK('cut',.6,.6,{dmg:26,col:'#4aa8ff',kb:250,shk:18,wv:120,sfx:'WATER SURFACE SLASH!'}),
MEGUMI:SK('bolt',.5,.5,{dmg:24,col:'#ffe066',fx:{stun:.8},shk:16,sfx:'NUE!'}),
AKAZA:SH({n:5,spread:.3,spd:760,r:10,dmg:8,home:1},'#7ad8ff','AIR TYPE'),
GOHAN:SK('beam',.7,.5,{dmg:26,kb:300,col:'#ffe066',w:30,shk:22,wv:130,sfx:'MASENKO!'}),
REAPER:SK('flames',.8,.7,{dmg:30,kb:350,col:'#2a2a3a',alt:'#ff3a3a',fx:{burn:4},wv:140,sfx:'HELLBLAZE!'})};
D.forEach(t=>{for(const L of[t,t.f2])if(L&&L.ab&&L.ab.length===1){const a=L.ab[0];const c=L===t&&CAN2[t.name];
 if(c)L.ab.push({...c});
 else if(a.t==='buff')L.ab.push({t:'dash',dmg:14,stun:.4,nm:'RUSH'});
 else L.ab.push({...sh({n:3,spread:.22,spd:620,r:9,dmg:8,home:1.5},L.light||t.light),nm:'BARRAGE'})}});
const TD=ab=>ab.reduce((q,x)=>q+(x.t==='strike'?(x.dmg||0)*(x.hits||1):x.t==='shot'?(x.dmg||0)*(x.n||1)*.7:x.t==='mines'?(x.dmg||0)*(x.n||3)*.4:(x.dmg||0)),0);
const NRM=(ab,tg)=>{const t=TD(ab);if(t>0){const k=Math.max(.6,Math.min(1.7,tg/t));ab.forEach(x=>{if(x.dmg)x.dmg=+(x.dmg*k).toFixed(1)})}
 ab.forEach(x=>{if(x.fx){if(x.fx.stun)x.fx.stun=Math.min(x.fx.stun,1);if(x.fx.freeze)x.fx.freeze=Math.min(x.fx.freeze,1.2)}if(x.stun)x.stun=Math.min(x.stun,1);if(x.kb)x.kb=Math.min(x.kb,900)})};
D.forEach(t=>{NRM(t.ab,32);if(t.f2)NRM(t.f2.ab,40)});
















