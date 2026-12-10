/* ===== v21.14 MAHORAGA ABILITIES - canon Jujutsu Kaisen designs, anime presentation =====
   SPECIAL  "Sword of Extermination"  (replaces BBSIG.H.exterminate): the exorcism blade is conjured from golden-white light in his hands, he winds it up overhead (body leans back, hands raised),
            then brings it down in one fast two-handed cleave: the body lunges and leans into the swing, the blade sweeps a lit smear, bites into the ground, and the hit lands the frame the blade arrives.
   ULTIMATE "Wheel of Dharma"         (replaces BBSIG.H.u_MIMIC): the wheel above his head turns through all 8 notches (a click, a ring and a lit sphere per notch) until ADAPTATION IS COMPLETE;
            white impact frame, then he cuts in with the Sword of Extermination: overhead cleave, rising cut, then a leaping overhead slam that opens a pillar of light.
   SWORD RIG: both moves use ONE rig. A rig is a list of keyframes (hand position, blade angle, body lean / lunge / squash, glow). From it the code derives the body pose (js/12 asks BBMAH.pose(f)),
              a two-bone arm for each hand (shoulder -> elbow -> hand, the far arm hidden behind the body), the sword gripped between the hands, a swept smear that follows the real blade path,
              afterimages, and the ground clip (the blade bites into the floor instead of passing through it). Hits fire from the rig clock, so they land exactly when the blade arrives.
   Uses BBSIG.X helpers (js/13) and BBMAH (js/20). Damage comes from the same budget (s.T) as the old moves, so balance is unchanged. */
(()=>{
const S=window.BBSIG,A=window.BBAPI;if(!S||!S.X||!S.H||!A)return;
const {add,hitAt,after,lock,shake,gl,add_,ringP,ellRing,star,burst,ground,tgt,ahead,R,cl,GY,VW,TAU,sg,oops,fade}=S.X;
const G=()=>A.G,MH=()=>window.BBMAH;
const ease=u=>1-Math.pow(1-Math.max(0,Math.min(1,u)),3),INK='#17100a',SKIN='#ebe7da',SKIN2='#b9b3a1';
const wheelKick=(f,spin,flash)=>{const m=MH();if(m&&m.isMah(f)){const s=m.state(f);s.spin=Math.max(s.spin,spin);s.flash=Math.max(s.flash,flash||0);s.pulse=1}};

/* ---------- the Sword of Extermination (guard at the origin, blade along +x, grip and ring pommel behind it; d mirrors it) ---------- */
function exSword(cx,x,y,L,ang,d,glow){
 cx.save();cx.translate(x,y);cx.scale(d,1);cx.rotate(ang);cx.lineJoin='round';cx.lineCap='round';
 const W=L*.17,bl=L*.06,teeth=6,top=()=>{cx.moveTo(bl,-W*.8);cx.lineTo(L*.93,-W*.78);cx.lineTo(L,-W*.2);cx.lineTo(L*.96,W*.1)},
  blade=()=>{cx.beginPath();top();const st=(L*.9-bl)/teeth;for(let i=0;i<teeth;i++){const xt=L*.9-i*st,dp=W*(.72+.2*i/teeth);cx.lineTo(xt,dp);cx.lineTo(xt-st*.52,W*(.42+.1*i/teeth))}cx.lineTo(bl,W*.95);cx.closePath()};
 /* grip (wrapped) + pommel ring */
 const gw=L*.042;cx.fillStyle='#3a2a18';cx.strokeStyle=INK;cx.lineWidth=2.4;cx.beginPath();cx.roundRect(-L*.26,-gw,L*.26,gw*2,L*.02);cx.fill();cx.stroke();
 cx.strokeStyle='#c48420';cx.lineWidth=1.6;for(let i=1;i<6;i++){cx.beginPath();cx.moveTo(-L*.043*i-L*.012,-gw);cx.lineTo(-L*.043*i+L*.014,gw);cx.stroke()}
 cx.fillStyle='#f2c25a';cx.strokeStyle=INK;cx.lineWidth=2.4;cx.beginPath();cx.arc(-L*.31,0,L*.055,0,TAU);cx.fill();cx.stroke();cx.fillStyle=INK;cx.beginPath();cx.arc(-L*.31,0,L*.022,0,TAU);cx.fill();
 /* vajra guard: two curved prongs and a gem */
 cx.fillStyle='#e0ac3a';cx.strokeStyle=INK;cx.lineWidth=2.4;
 for(const s of[-1,1]){cx.beginPath();cx.moveTo(-L*.012,0);cx.quadraticCurveTo(-L*.05,s*W*.9,L*.016,s*W*1.6);cx.quadraticCurveTo(L*.065,s*W*.9,L*.05,s*W*.2);cx.closePath();cx.fill();cx.stroke()}
 cx.beginPath();cx.ellipse(L*.014,0,L*.03,W*.36,0,0,TAU);cx.fill();cx.stroke();
 /* blade */
 const bg=cx.createLinearGradient(0,-W,0,W);bg.addColorStop(0,'#fffdf2');bg.addColorStop(.5,'#e9e6da');bg.addColorStop(1,'#b0ab97');
 cx.fillStyle=bg;cx.strokeStyle=INK;cx.lineWidth=Math.max(2.4,L*.014);blade();cx.fill();cx.stroke();
 cx.strokeStyle='#d9a63a';cx.lineWidth=Math.max(1.4,L*.008);cx.beginPath();cx.moveTo(bl+L*.03,-W*.1);cx.lineTo(L*.88,-W*.12);cx.stroke();
 cx.strokeStyle='rgba(255,255,255,.85)';cx.lineWidth=Math.max(1,L*.006);cx.beginPath();cx.moveTo(bl+L*.05,-W*.55);cx.lineTo(L*.8,-W*.6);cx.stroke();
 if(glow>0){cx.globalCompositeOperation='lighter';cx.fillStyle='rgba(255,226,140,'+(.5*glow)+')';blade();cx.fill();cx.strokeStyle='rgba(255,246,200,'+glow+')';cx.lineWidth=Math.max(2,L*.02);cx.stroke()}
 cx.restore()}

/* ---------- arms and hands ---------- */
function ik(S0,H,l1,l2,sgn){
 let dx=H.x-S0.x,dy=H.y-S0.y,D=Math.hypot(dx,dy)||.001;const mx=(l1+l2)*.998;
 if(D>=mx){return{e:{x:S0.x+dx*.5,y:S0.y+dy*.5},h:H}}
 const a=(l1*l1-l2*l2+D*D)/(2*D),h=Math.sqrt(Math.max(0,l1*l1-a*a)),ux=dx/D,uy=dy/D;
 return{e:{x:S0.x+ux*a-uy*h*sgn,y:S0.y+uy*a+ux*h*sgn},h:H}}
function limb(cx,S0,H,r,sgn){
 const k=ik(S0,H,r*1.05,r*1.05,sgn),w=r*.3;cx.lineCap='round';cx.lineJoin='round';
 const path=()=>{cx.beginPath();cx.moveTo(S0.x,S0.y);cx.lineTo(k.e.x,k.e.y);cx.lineTo(H.x,H.y)};
 cx.strokeStyle=INK;cx.lineWidth=w+3.4;path();cx.stroke();
 cx.strokeStyle=SKIN;cx.lineWidth=w;path();cx.stroke();
 cx.strokeStyle=SKIN2;cx.lineWidth=Math.max(1,w*.22);cx.globalAlpha*=.8;cx.beginPath();cx.moveTo(S0.x+w*.18,S0.y+w*.2);cx.lineTo(k.e.x+w*.18,k.e.y+w*.2);cx.lineTo(H.x+w*.18,H.y+w*.2);cx.stroke();cx.globalAlpha/=.8;
 cx.fillStyle=SKIN;cx.strokeStyle=INK;cx.lineWidth=2;cx.beginPath();cx.arc(k.e.x,k.e.y,w*.52,0,TAU);cx.fill();cx.stroke();/* elbow */
 cx.fillStyle=SKIN;cx.strokeStyle=INK;cx.lineWidth=2.2;cx.beginPath();cx.arc(S0.x,S0.y,w*.62,0,TAU);cx.fill();cx.stroke()}
function fist(cx,x,y,rad,wa){
 cx.save();cx.translate(x,y);cx.rotate(wa);
 cx.fillStyle=SKIN;cx.strokeStyle=INK;cx.lineWidth=2.2;cx.beginPath();cx.ellipse(0,0,rad*1.05,rad*.95,0,0,TAU);cx.fill();cx.stroke();
 cx.strokeStyle=INK;cx.lineWidth=1.4;for(let i=-1;i<=1;i++){cx.beginPath();cx.moveTo(i*rad*.45,-rad*.7);cx.lineTo(i*rad*.45-rad*.08,rad*.55);cx.stroke()}
 cx.fillStyle='rgba(255,255,255,.55)';cx.beginPath();cx.ellipse(-rad*.3,-rad*.4,rad*.28,rad*.16,-.5,0,TAU);cx.fill();
 cx.restore()}

/* ---------- the sword rig ---------- */
const EAS={lin:u=>u,io:u=>u*u*(3-2*u),in:u=>u*u*u,in2:u=>u*u,out:u=>1-Math.pow(1-u,3)};
const CH=['hx','hy','a','rot','lx','ly','sx','sy','gl','ap','tm'];
/* keys: {t, hx,hy (front hand, in ball radii from the body centre, +x toward the enemy, -y up), a (blade angle: 0 forward, -PI/2 up, +PI/2 down), rot (lean, + = forward), lx,ly (body shift), sx,sy (squash), gl, ap (blade grown 0..1), tm (tremble), e (ease INTO this key)} */
function makeRig(keys){
 const K=[];let prev={hx:1,hy:-.2,a:-1.3,rot:0,lx:0,ly:0,sx:1,sy:1,gl:.3,ap:1,tm:0};
 for(const k of keys){const o=Object.assign({},prev,{tm:0},k);K.push(o);prev=o}
 return u=>{let a=K[0],b=K[0],q=0;
  if(u>K[0].t){let i=1;for(;i<K.length;i++)if(u<=K[i].t)break;if(i>=K.length){a=b=K[K.length-1]}else{a=K[i-1];b=K[i];q=(EAS[b.e||'io'])((u-a.t)/(b.t-a.t))}}
  const o={};for(const c of CH)o[c]=a[c]+(b[c]-a[c])*q;return o}}
const bobOf=f=>f.dead?0:Math.sin(G().t*(2+f.di%4*.6)+f.di)*(1+f.di%3*.5)*(Math.abs(f.vx||0)<30?1:.3);
const poseOf=(d,r,Q)=>({lx:d*Q.lx*r,ly:Q.ly*r+r*(1-Q.sy),rot:d*Q.rot,sx:Q.sx,sy:Q.sy});
/* world state of the rig at rig-time u */
function world(f,rg,u,bob){
 const {d,r,L}=rg,Q=rg.fn(u),Lc=L*(.4+.6*Math.min(1,Q.ap)),tm=Q.tm*r;
 const C={x:f.x+d*Q.lx*r,y:f.y-r+(bob||0)+Q.ly*r+r*(1-Q.sy)},rot=d*Q.rot,cr=Math.cos(rot),sr=Math.sin(rot);
 const sh=(x,y)=>{const px=x*d*Q.sx*r,py=y*Q.sy*r;return{x:C.x+px*cr-py*sr,y:C.y+px*sr+py*cr}};
 const H1={x:C.x+d*Q.hx*r+Math.sin(u*83)*tm,y:C.y+Q.hy*r+Math.cos(u*71)*tm},ux=d*Math.cos(Q.a),uy=Math.sin(Q.a);
 return{Q,C,rot,Lc,sh,H1,u:{x:ux,y:uy},wa:Math.atan2(uy,ux),O:{x:H1.x+ux*.07*Lc,y:H1.y+uy*.07*Lc},H2:{x:H1.x-ux*.12*Lc,y:H1.y-uy*.12*Lc}}}
/* swept smear: the area between the blade's middle and tip over the last moments, from the real path */
function smear(cx,f,rg,u,fa){
 const N=11,dt=.0105,pts=[];let om=0;
 for(let j=0;j<=N;j++){const uj=u-j*dt;if(uj<0)break;const w=world(f,rg,uj,0);pts.push({a:{x:w.O.x+w.u.x*w.Lc*.32,y:w.O.y+w.u.y*w.Lc*.32},b:{x:w.O.x+w.u.x*w.Lc*.99,y:w.O.y+w.u.y*w.Lc*.99},ang:w.Q.a})}
 if(pts.length>1)om=Math.abs(pts[0].ang-pts[1].ang)/dt;
 const sp=cl((om-3)/9,0,1)*fa;if(sp<.03)return;
 for(let j=0;j<pts.length-1;j++){const p=pts[j],q=pts[j+1],al=Math.pow(1-j/pts.length,1.4)*sp;
  cx.globalAlpha=al*.55;cx.fillStyle='#ffd978';cx.beginPath();cx.moveTo(p.a.x,p.a.y);cx.lineTo(p.b.x,p.b.y);cx.lineTo(q.b.x,q.b.y);cx.lineTo(q.a.x,q.a.y);cx.closePath();cx.fill();
  cx.globalAlpha=al;cx.strokeStyle='#fffdf0';cx.lineWidth=3.2*(1-j/pts.length)+.6;cx.beginPath();cx.moveTo(p.b.x,p.b.y);cx.lineTo(q.b.x,q.b.y);cx.stroke()}
 cx.globalAlpha=1}
/* draw the whole rig: far arm, smear, afterimages, sword (clipped at the ground), near arm */
function drawRig(cx,f,rg,u,fa){
 const {d,r}=rg,w=world(f,rg,u,bobOf(f)),Q=w.Q,vis=Q.ap>.02;
 /* conjure light at the hands */
 add_(cx,1);gl(cx,w.H1.x,w.H1.y,r*(1.6+Q.ap*1.2),'#fff0b0',.34*fa*(.4+.6*Q.gl));add_(cx,0);
 if(rg.gather&&u<rg.gather){const q=u/rg.gather;add_(cx,1);for(let i=0;i<14;i++){const p=(q*1.6+i/14)%1,an=R(i,3)*TAU,rr=(1-p)*(70+R(i,4)*60);cx.globalAlpha=p*.9*fa;cx.fillStyle=i%2?'#ffe08a':'#fff';cx.fillRect(w.H1.x+Math.cos(an)*rr-1.5,w.H1.y+Math.sin(an)*rr-1.5,3,3)}cx.globalAlpha=1;add_(cx,0)}
 const S2=w.sh(-.85,.3),S1=w.sh(.85,.3);
 /* far arm + far hand: only the part outside the body is visible */
 cx.save();cx.globalAlpha=fa;cx.beginPath();cx.rect(-3000,-3000,7000,7000);cx.ellipse(w.C.x,w.C.y,r*Q.sx*.98,r*Q.sy*.98,w.rot,0,TAU,true);cx.clip('evenodd');
 if(vis){limb(cx,S2,w.H2,r,1);fist(cx,w.H2.x,w.H2.y,r*.3,w.wa)}cx.restore();
 if(vis){
  cx.save();cx.beginPath();cx.rect(-3000,-3000,7000,GY+7+3000);cx.clip();
  smear(cx,f,rg,u,fa);
  /* afterimages along the real path */
  const spd=Math.abs(rg.fn(u).a-rg.fn(Math.max(0,u-.012)).a)/.012;
  if(spd>6){for(let j=4;j>=1;j--){const wj=world(f,rg,Math.max(0,u-j*.016),0);cx.globalAlpha=(.2-.04*j)*fa;exSword(cx,wj.O.x,wj.O.y,wj.Lc,wj.Q.a,d,0)}cx.globalAlpha=1}
  cx.globalAlpha=fa*Math.min(1,Q.ap*3);exSword(cx,w.O.x,w.O.y,w.Lc,Q.a,d,Q.gl);cx.globalAlpha=1;cx.restore()}
 /* near arm + near hand over the grip */
 cx.save();cx.globalAlpha=fa;if(vis){limb(cx,S1,w.H1,r,1);fist(cx,w.H1.x,w.H1.y,r*.32,w.wa)}else{limb(cx,S1,w.H1,r,1);fist(cx,w.H1.x,w.H1.y,r*.3,w.wa)}cx.restore();
 return w}
/* the blade tip in the world at rig-time u */
const tipAt=(f,rg,u)=>{const w=world(f,rg,u,0);return{x:w.O.x+w.u.x*w.Lc*.97,y:w.O.y+w.u.y*w.Lc*.97}};
/* register the rig and return the effect; hits are fired from the rig clock */
function startRig(f,rg,dur,events,extra){
 const e=add({dur,dr:(cx,e,u)=>{const fa=u>dur-.3?Math.max(0,(dur-u)/.3):1;if(!A.OK(f)&&f.hp<=0){return}const w=drawRig(cx,f,rg,u,fa);if(extra)extra(cx,e,u,w,fa)},
  up:(dt,e)=>{if(!A.OK(f)){e.dead=1;return}for(const ev of events){if(!ev.done&&e.u>=ev.t){ev.done=1;try{ev.fn(e)}catch(err){oops('ev','mahoraga',err)}}}}});
 MH()&&MH().setRig(f,e,u=>poseOf(rg.d,rg.r,rg.fn(u)));return e}

/* anime impact frame: black wedges + white speed lines radiating from a point */
function speedLines(cx,x,y,n,r0,r1,a,seed){
 for(let i=0;i<n;i++){const an=R(i,seed)*TAU,l0=r0*(1+R(i,seed+3)*.5),l1=r1*(.55+R(i,seed+7)*.6),w=.035+R(i,seed+9)*.05,cs=Math.cos(an),sn=Math.sin(an);
  cx.globalAlpha=a;cx.fillStyle='#050308';cx.beginPath();cx.moveTo(x+cs*l0,y+sn*l0);cx.lineTo(x+Math.cos(an-w)*l1,y+Math.sin(an-w)*l1);cx.lineTo(x+Math.cos(an+w)*l1,y+Math.sin(an+w)*l1);cx.closePath();cx.fill();
  cx.globalAlpha=a*.9;cx.strokeStyle='#fff8d8';cx.lineWidth=1.5;cx.beginPath();cx.moveTo(x+cs*(l0+8),y+sn*(l0+8));cx.lineTo(x+cs*l1*.9,y+sn*l1*.9);cx.stroke()}
 cx.globalAlpha=1}
/* sparks of positive energy rising from a point */
function motes(cx,x,y,u,n,spread,hgt,seed,col){
 for(let i=0;i<n;i++){const p=Math.min(1,u/(.5+R(i,seed)*.5)),px=x+(R(i,seed+1)-.5)*spread*(.4+p),py=y-p*hgt*(.4+R(i,seed+2)*.8);cx.globalAlpha=(1-p)*.95;cx.fillStyle=i%3?col:'#fff';const z=2+R(i,seed+4)*3.5;cx.save();cx.translate(px,py);cx.rotate(p*3+i);cx.fillRect(-z/2,-z*1.2,z,z*2.4);cx.restore()}
 cx.globalAlpha=1}
/* ground bite: a jagged crack and flying chips where the blade enters the floor */
function bite(cx,x,u,k,seed){
 const q=Math.min(1,u*9),a=Math.max(0,1-k);cx.globalAlpha=a;cx.strokeStyle='#1a1208';cx.lineWidth=3;cx.beginPath();cx.moveTo(x,GY+3);
 for(let i=1;i<=7;i++){const s=i%2?1:-1;cx.lineTo(x+s*i*14*q+R(i,seed)*8,GY+3+Math.abs(R(i,seed+2))*10*q+(i%2?0:4))}cx.stroke();
 cx.strokeStyle='#ffe9a0';cx.lineWidth=1.4;cx.stroke();
 for(let i=0;i<10;i++){const p=Math.min(1,u*(1.6+R(i,seed+5))),px=x+(R(i,seed+6)-.5)*120*p,py=GY-Math.sin(p*Math.PI)*(30+R(i,seed+7)*60);cx.globalAlpha=(1-p)*.9;cx.fillStyle=i%2?'#5a4a2a':'#e8d8a0';cx.fillRect(px-2,py-2,4,4)}
 cx.globalAlpha=1}

/* ---------- SPECIAL: Sword of Extermination ---------- */
S.H.exterminate=(f,s,m)=>{try{
 const D=s.T*m,r=f.r,hs={_vt:'blade'},L=Math.max(150,r*5),t0=tgt(f),d=t0?(t0.x>=f.x?1:-1):f.f;f.f=d;
 const dx=t0?Math.abs(t0.x-f.x):200,er=t0?t0.r:28,aEnd=.3,hxE=1.15,reach0=hxE*r+L*Math.cos(aEnd),lunge=cl((dx-er*.35-reach0)/r,0,2.4);
 const IMP=.74,DUR=1.5;
 const rg={d,r,L,gather:.26,fn:makeRig([
  {t:0,   hx:.9, hy:-.1,a:-1.25,rot:0,   lx:0,    sx:1,   sy:1,   gl:.15,ap:0},
  {t:.26, hx:1.0,hy:-.3,a:-1.3, rot:-.05,lx:0,    sx:1.05,sy:.94, gl:.6, ap:1,e:'out'},
  {t:.5,  hx:-.1,hy:-1.7,a:-2.4,rot:-.34,lx:-.3,  sx:.98,sy:1.07,gl:1,  e:'io'},
  {t:.6,  hx:-.12,hy:-1.74,a:-2.46,rot:-.38,lx:-.34,sx:.98,sy:1.08,gl:1, tm:.05,e:'lin'},
  {t:IMP, hx:hxE,hy:0,   a:aEnd,rot:.44, lx:lunge,sx:1.12,sy:.9,  gl:1,  tm:0,e:'in'},
  {t:IMP+.08,hx:hxE-.03,hy:.04,a:aEnd-.07,rot:.38,lx:lunge*.96,sx:1.06,sy:.95,gl:.9,e:'out'},
  {t:1.0, hx:hxE-.03,hy:.04,a:aEnd-.07,rot:.38,lx:lunge*.96,sx:1.04,sy:.96,gl:.6,e:'lin'},
  {t:1.32,hx:.95,hy:-.3,a:-1.2, rot:0,   lx:0,    sx:1,   sy:1,   gl:.3, e:'io'}])};
 lock(f,DUR+.05);wheelKick(f,20,.5);
 startRig(f,rg,DUR,[{t:IMP-.015,fn:()=>{
  const x=ahead(f,200),G_=G(),w=world(f,rg,IMP,0),tx=cl(w.O.x+w.u.x*w.Lc*.97,30,VW-30);
  hitAt(f,s,x,GY-110,170,230,D,950,.8,{hs,big:1});wheelKick(f,26,1);
  shake(18);G_.fl=Math.max(G_.fl,.75);G_.tsC='#0a0810';G_.tsT=Math.max(G_.tsT||0,.16);
  burst(tx,GY-70,'#ffe08a',240,.6,{star:1});ground(tx,'#fff0b0',230,.6);A.pt(tx,GY-60,'#ffe08a',20,340,.5);
  add({x:tx,dur:.55,dr:(cx,e,u,k)=>{add_(cx,0);if(u<.14)speedLines(cx,tx,GY-90,26,30,330,1-u/.14,5);bite(cx,tx,u,k,7);add_(cx,1);
   const q=1-k;cx.globalAlpha=q;cx.strokeStyle='#fff3b0';cx.lineWidth=5*q+1;cx.beginPath();cx.ellipse(tx,GY-6,60+k*230,10+k*26,0,0,TAU);cx.stroke();
   cx.fillStyle='#fff6c8';cx.globalAlpha=q*.8;cx.fillRect(tx-14*q,GY-340*Math.min(1,u*8),28*q,340*Math.min(1,u*8));motes(cx,tx,GY-10,u,22,180,260,11,'#ffe08a')}})}}],
  (cx,e,u,w,fa)=>{/* the blade dissolves into golden motes at the end */
   if(u>DUR-.38){const q=(u-(DUR-.38))/.38;add_(cx,1);for(let i=0;i<16;i++){const p=i/15,px=w.O.x+w.u.x*w.Lc*p+(R(i,2)-.5)*14,py=w.O.y+w.u.y*w.Lc*p-q*(30+R(i,3)*60);cx.globalAlpha=(1-q)*.9;cx.fillStyle=i%2?'#ffe08a':'#fff';cx.fillRect(px-2,py-2,4,4)}cx.globalAlpha=1;add_(cx,0)}});
 }catch(err){oops('cast','exterminate',err)}};

/* ---------- ULTIMATE: Wheel of Dharma ---------- */
if(window.BBMAH){BBMAH.ultWheel=(cx,f,u,k,a)=>{
 const NOTCH=.15,n=Math.min(8,Math.floor(u/NOTCH)),fr=Math.min(1,(u%NOTCH)/(NOTCH*.45)),done=u>=NOTCH*8,ang=done?TAU:(n+ease(fr))*Math.PI/4;
 const r=f.r*(1.3+ease(k*2.2)*.6),x=f.x,y=f.y-f.r*3.6-r*.2,fl=done?Math.max(0,1-(u-NOTCH*8)/.35):0,ws={ang,lit:n,glow:Math.min(1,n/8),flash:Math.max(fl,(u%NOTCH)<.06&&n<8?.45:0),form:done,spin:0,K:.5,lean:-(f.f||1)*.06,roll:0,t:u};
 BBMAH.state(f).hideT=(A.G.t||0)+.12;cx.globalAlpha=a;
 BBMAH.wheel(cx,x,y,r,ws);
 cx.globalCompositeOperation='lighter';
 if(!done&&n>0){const q=(u%NOTCH)/NOTCH;cx.globalAlpha=a*(1-q)*.8;cx.strokeStyle='#ffe9a0';cx.lineWidth=3;BBMAH.ringPulse(cx,x,y,r,ws,r*.82*(1+q*.9));cx.stroke()}
 for(let i=0;i<10;i++){const p=(u*.8+i/10)%1;cx.globalAlpha=a*(1-p)*.8;cx.fillStyle=i%2?'#fff3b0':'#ffd25a';cx.fillRect(x+(R(i,2)-.5)*r*2.2,y+r*.3+p*r*1.6,2.5,6)}
 cx.globalAlpha=1}}

S.H.u_MIMIC=(f,s,m)=>{try{
 const D=s.T*m,hs={_vt:'blade'},PH=1.35,r=f.r,L=Math.max(200,r*6.2);
 S.U.aura({style:'wheel',c1:'#ffe08a',c2:'#fff',dur:PH,rage:1.4,haste:1.1,arm:.3,t:7})(f,s,m);
 lock(f,PH+2.3);f.xt=Math.max(f.xt||0,PH+2.3);
 /* eight clicks of the wheel */
 for(let i=0;i<8;i++)after(f,.15*(i+1),()=>{wheelKick(f,14,.3);shake(i===7?10:3);A.pt(f.x,f.y-f.r*3,'#ffe08a',5,160,.3);try{A.SFX.hit()}catch(_){}});
 /* dark vignette while the wheel turns */
 add({dur:PH,dr:(cx,e,u,k)=>{cx.globalAlpha=fade(k,.12,.3)*.42;cx.fillStyle='#08060c';cx.fillRect(-300,-600,VW+600,2400);cx.globalAlpha=1}});
 /* ADAPTATION COMPLETE: white impact frame from the wheel */
 after(f,PH-.08,()=>{const G_=G();G_.fl=Math.max(G_.fl,.9);shake(14);const wx=f.x,wy=f.y-f.r*3.4;
  add({dur:.3,dr:(cx,e,u,k)=>{add_(cx,0);speedLines(cx,wx,wy,30,40,520,1-k,21);add_(cx,1);gl(cx,wx,wy,160*(1-k*.4),'#fff3b0',1-k)}})});
 /* the cut: overhead cleave, rising cut, leaping overhead slam of the Sword of Extermination */
 after(f,PH,()=>{
  const t=tgt(f),tx=t?t.x:ahead(f,260),dd=tx>=f.x?1:-1;f.f=dd;
  burst(f.x,f.y-f.r,'#ffe08a',150,.4,{star:1});f.x=cl(tx-dd*140,30,VW-30);burst(f.x,f.y-f.r,'#fff3b0',150,.4,{star:1});
  const I1=.27,I2=.51,I3=1.14,DUR=2.0,aE=.42,hxE=1.15;
  const rg={d:dd,r,L,gather:.12,fn:makeRig([
   {t:0,  hx:-.15,hy:-1.65,a:-2.35,rot:-.3, lx:-.2,ly:0,  sx:1,   sy:1.05,gl:.6,ap:0},
   {t:.1, hx:-.15,hy:-1.65,a:-2.35,rot:-.3, lx:-.2,ly:0,  sx:1,   sy:1.05,gl:1, ap:1,e:'out'},
   {t:.15,hx:-.18,hy:-1.7, a:-2.4, rot:-.33,lx:-.22,ly:0, sx:1,   sy:1.06,gl:1, tm:.04,e:'lin'},
   {t:I1, hx:hxE, hy:0,    a:aE,   rot:.46, lx:.5,  ly:0, sx:1.12,sy:.9,  gl:1, tm:0,e:'in'},
   {t:I1+.08,hx:hxE-.04,hy:.04,a:aE-.06,rot:.4,lx:.46,ly:0,sx:1.05,sy:.95,gl:.9,e:'out'},
   {t:.4, hx:hxE-.04,hy:.04,a:aE-.06,rot:.4,lx:.46,ly:0,   sx:1.03,sy:.97,gl:.8,e:'lin'},
   {t:.56,hx:.7,  hy:-1.45,a:-1.55,rot:-.22,lx:.3,  ly:0, sx:.95,sy:1.08,gl:1, e:'in'},
   {t:.8, hx:-.2, hy:-1.8, a:-2.5, rot:-.42,lx:-.1, ly:-.85,sx:.96,sy:1.1,gl:1, e:'io'},
   {t:1.0,hx:-.22,hy:-1.84,a:-2.55,rot:-.45,lx:-.12,ly:-.9,sx:.96,sy:1.1,gl:1,tm:.06,e:'lin'},
   {t:I3, hx:1.2, hy:.05,  a:.5,   rot:.5,  lx:.6,  ly:0, sx:1.16,sy:.86, gl:1, tm:0,e:'in'},
   {t:I3+.1,hx:1.16,hy:.08,a:.44,  rot:.44, lx:.56, ly:0, sx:1.06,sy:.95, gl:.9,e:'out'},
   {t:1.7,hx:1.16,hy:.08,  a:.44,  rot:.44, lx:.56, ly:0, sx:1.03,sy:.97, gl:.6,e:'lin'},
   {t:1.95,hx:.95,hy:-.3,  a:-1.2, rot:0,   lx:0,   ly:0, sx:1,   sy:1,   gl:.3,e:'io'}])};
  const cut=(frac,kb,big,col)=>()=>{const t2=tgt(f),x=t2?t2.x:ahead(f,150),G_=G();hitAt(f,s,x,GY-100,200,240,D*frac,kb,big?.9:.4,{hs,big:big?1:0});wheelKick(f,24,.8);shake(big?24:10);G_.fl=Math.max(G_.fl,big?1:.5);G_.tsC='#0a0810';G_.tsT=Math.max(G_.tsT||0,.14);
   burst(x,GY-90,col,big?300:200,.55,{star:1});A.pt(x,GY-80,col,big?26:14,360,.5);
   add({x,dur:big?.9:.4,dr:(cx,e,u,k)=>{add_(cx,0);if(u<.14)speedLines(cx,x,GY-95,big?36:24,30,big?440:300,1-u/.14,big?31:41);if(big||u<.3)bite(cx,x,u,k,big?13:17);add_(cx,1);motes(cx,x,GY-10,u,big?30:14,200,300,17,col)}})};
  const c1=cut(.3,500,0,'#ffe08a'),c2=cut(.3,600,0,'#fff3b0'),c3=cut(.4,1100,1,'#ffe08a');
  startRig(f,rg,DUR,[
   {t:I1-.015,fn:c1},{t:I2,fn:c2},
   {t:I3-.015,fn:()=>{const t2=tgt(f),x=t2?t2.x:ahead(f,150);ground(x,'#fff0b0',320,.8);
    add({x,dur:.9,dr:(cx,e,u,k)=>{const p=Math.min(1,u*7),q=1-k;add_(cx,1);cx.globalAlpha=q;cx.fillStyle='#ffe08a';cx.fillRect(x-70*q*p,0,140*q*p,GY);cx.fillStyle='#fff';cx.fillRect(x-24*q*p,0,48*q*p,GY);
     cx.strokeStyle='#fff3b0';cx.lineWidth=6*q+1;cx.beginPath();cx.ellipse(x,GY-6,80+k*340,12+k*34,0,0,TAU);cx.stroke();cx.globalAlpha=1}});c3()}}],
   (cx,e,u,w,fa)=>{if(u>DUR-.4){const q=(u-(DUR-.4))/.4;add_(cx,1);for(let i=0;i<18;i++){const p=i/17,px=w.O.x+w.u.x*w.Lc*p+(R(i,2)-.5)*14,py=w.O.y+w.u.y*w.Lc*p-q*(30+R(i,3)*60);cx.globalAlpha=(1-q)*.9;cx.fillStyle=i%2?'#ffe08a':'#fff';cx.fillRect(px-2,py-2,4,4)}cx.globalAlpha=1;add_(cx,0)}})})
 }catch(err){oops('ult','MIMIC',err)}};
})();
