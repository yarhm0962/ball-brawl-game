/* ===== BALL BRAWL: BOT VS BOT (v2.10.0) =====
   A spectator mode: pick ANY two fighters (owned or not) and ANY area (locked or not), then watch two AI bots fight.
   - Balanced stats: every bot gets the same health / energy / defence, and a per-fighter power multiplier (CAL, below) that was tuned by
     running thousands of simulated fights so no fighter is a pushover or an overpowered monster. "Original stats" turns this off.
   - Smart AI (BBX.think): the normal CPU brain plus a layer that reads incoming projectiles, beams, strikes, dashes and casts, then blocks, dodges,
     jumps, punishes stunned or recovering foes, avoids swinging into counters and dodges, crosses up blockers and charges KI only when it is safe.
   - Needs the hooks in js/12 (BBINT, BBX.act / think / finish / again). Nothing here touches campaign, versus or save data except S.bvb (settings).
   BBX.sim(a,b,opts) runs a fight with no drawing; it is what the balance table was tuned with. */
(()=>{
const I=window.BBINT;if(!I)return;
const {ui,bb,ctl,RS,Q}=I,rn=Math.random,cl=(v,a,b)=>v<a?a:v>b?b:v,sg=v=>v<0?-1:1;
const BASE={hp:320,dm:.5,spd:.35,em:100,er:26,ep:1,eh:3.4,sx:26,ux:72};/* everyone starts from these; spd = how much of a fighter's own speed edge is kept */
/* power multiplier per fighter (1 = average). Tuned by simulation (8 rounds x 12 random opponents x both sides, Smart AI); hp and damage each get sqrt(power). */
let CAL={
GOKU:0.402,IGNIS:0.579,GLACIO:0.687,BLITZ:2.255,NULL:0.914,ATLAS:0.541,MIMIC:0.083,ZEPHYR:2.458,
AKUMA:1.898,NYX:0.762,CHAOS:1.715,VALKYRIE:1.119,HOLLOW:0.896,REAPER:0.601,LUFFY:1.779,AQUA:1.117,
TESLA:2.432,GRAVI:1.873,TOXIN:0.765,PHANTOM:1.75,BOMBER:0.643,PRISM:2.451,TITAN:0.676,COMET:0.714,
SAITAMA:1.524,RASEN:0.822,CROW:1.06,SPIRAL:0.786,DUELIST:1.101,SPIRIT:1.043,ZENITH:1.621,BLOOM:1.278,
COSMO:0.717,SERAPH:1.507,KITSUNE:1.447,GALE:0.759,MAGMA:0.929,FANG:2.328,RONIN:1.912,GOLEM:0.451,
VEGETA:1.023,TANJIRO:1.372,LEVI:2.096,MEGUMIN:0.791,SUKUNA:1.723,KAKASHI:1.196,ESCANOR:0.546,EDWARD:0.835,
JOTARO:1.968,DIO:1.952,SASUKE:1.054,ZORO:0.897,KENSHIRO:1.155,GILGAMESH:0.908,RENGOKU:0.595,FRIEZA:0.819,
SABER:0.85,ACE:0.657,TOJI:1.927,ITADORI:0.806,BAKUGO:0.661,ALLMIGHT:1.297,MIKASA:1.611,BROLY:0.416,
NEJI:1.508,MADARA:0.712,ASTA:1.054,BEERUS:0.562,LEE:1.315,TOSHIRO:1.202,SANJI:1.527,GIYU:0.732,
YUTA:1.647,MEGUMI:1.362,SHOTO:1.131,AKAZA:1.394,PICCOLO:0.857,AIZEN:2.56,TRUNKS:0.936,MOB:0.943,
GOHAN:1.122,ZENO:1.227,"GOKU BLACK":0.933,ALUCARD:1.024,ANOS:1.762,RIMURU:1.157,JIREN:0.707,GENOS:1.284,
ULQUIORRA:1.141,ESDEATH:1.438,YAMI:0.897,WHITEBEARD:0.696,KAIDO:0.966,CHRONOS:1.24,ASTRAEA:0.853,ECLIPSE:0.721,
DRAKON:0.435,SPECTRA:2.26,TEMPEST:0.736,SOLARA:0.656,MAELSTROM:0.93,WHIS:0.737,YHWACH:0.812,JINWOO:0.898,
AINZ:0.478,GIORNO:0.335,ACCELERATOR:0.749,MERUEM:0.871,MUZAN:1.004,KAGUYA:0.787,MADOKA:0.645,GAROU:0.47};
const AIL=[['Normal',.6],['Smart',.85],['Genius',1]],TLS=[60,90,120];
const DEF={a:11,b:5,ar:0,bal:1,tl:90,ai:1,auto:0};
const ok=v=>Number.isInteger(v)&&v>=0&&v<RS.length;
function cfg(){const S=I.S,c=S.bvb=Object.assign({},DEF,S.bvb||{});
 if(!ok(c.a))c.a=DEF.a;if(!ok(c.b))c.b=DEF.b;if(c.a===c.b)c.b=(c.a+1)%RS.length;
 if(!(c.ar>=0&&c.ar<I.AREAS.length))c.ar=0;if(!TLS.includes(c.tl))c.tl=90;if(!(c.ai>=0&&c.ai<AIL.length))c.ai=1;c.bal=c.bal?1:0;c.auto=c.auto?1:0;return c}

/* ---------- fighter set-up ---------- */
function norm(f,team,c){
 const S=I.S,bonus=team===0?1+Math.floor((S.done|0)/6)*.06:1;/* hurt() gives team 0 a campaign-progress damage bonus; cancel it so both sides are equal */
 if(!c.bal){f.dm/=bonus;return f}
 const q=Math.sqrt(CAL[RS[f.di].name]||1);
 f.mh=f.hp=Math.round(BASE.hp*q);f.dm=BASE.dm*q/bonus;f.armor=0;f.sp=1+(f.sp-1)*BASE.spd;f.r=cl(f.r,26,32);
 f.em=BASE.em;f.en=BASE.em*.4;f.K=Object.assign({},f.K,{em:BASE.em,er:BASE.er,ep:BASE.ep,eh:BASE.eh,sx:BASE.sx,ux:BASE.ux});
 return f}
function build(c,skill){
 const mkB=(di,team,x)=>norm(I.mk(di,team,x,{in:I.mkIn(),ai:{a:skill>.9?.97:skill,tf:true,smart:1,sk:skill}}),team,c);
 return [mkB(c.a,0,200),mkB(c.b,1,I.VW-200)]}
function start(){
 const c=cfg();ctl.classList.remove('on');
 const fs=build(c,AIL[c.ai][1]);
 I.begin({mode:'bvb',fs,ar:c.ar,tl:c.tl,lowg:I.LOWG.includes(c.ar),ice:c.ar===2,spd:1});
 ctl.classList.remove('on');tools()}
function randomPair(){const c=cfg(),n=RS.length;c.a=rn()*n|0;do{c.b=rn()*n|0}while(c.b===c.a);I.save()}
/* headless fight used for balancing: returns {w:0|1|-1, t:seconds, a:hp%, b:hp%} */
function sim(a,b,o={}){
 const c=Object.assign({},DEF,{a,b,bal:1},o.cfg||{}),fs=build(c,o.skill||.85),tl=c.tl;
 const G={fs,bm:[],am:[],kills:0,pj:[],pa:[],po:[],fx:[],q:[],t:0,sh:0,hs:0,fl:0,sl:0,cm:0,ctm:0,mc:0,dmg:0,cd:0,over:null,cine:null,paused:0,mt:2,mod:'',lowg:0,mode:'bvb',tl,loc:0,ar:0,ice:0,tsT:0};
 const keep=I.G;I.setG(G);let t=0;
 try{for(let i=0;i<tl*62&&!G.over;i++)I.step(.0167)}finally{t=G.t;I.setG(keep);I.clearFX()}
 const A=fs[0],B=fs[1],pa=A.hp/A.mh,pb=B.hp/B.mh;
 return{w:G.over?G.over.w:(pa>pb?0:pb>pa?1:-1),t,a:pa,b:pb,sa:A.bs,sb:B.bs}}

/* ---------- smart AI ---------- */
let uid=0;
function track(f,G){
 const s=f.bs||(f.bs={taken:0,blk:0,dod:0,spc:0,ult:0,tf:0,hp:f.hp,gd:f.gd});
 if(f.hp<s.hp)s.taken+=s.hp-f.hp;s.hp=f.hp;
 if(f.blk&&f.gd<s.gd-.5)s.blk++;s.gd=f.gd;
 if(f.dg>0&&!s.dgOn)s.dod++;s.dgOn=f.dg>0;
 if(f.sa>50&&!s.saOn)s.ult++;s.saOn=f.sa>50;/* ultimates give super armour */
 if(f.tf>0&&!s.tfOn)s.tf++;s.tfOn=f.tf>0;
 if(f.cr>0&&!s.crOn&&!G.cine&&f.sa<=50)s.spc++;s.crOn=f.cr>0}
function think(f,dt){try{brain(f,dt)}catch(e){if(!think.w){think.w=1;console.warn('Bot AI error',e)}}}
function brain(f,dt){
 const G=I.G;if(!G||G.over)return;const t=I.near(f);if(!t)return;
 const b=f.br||(f.br={ag:.4+rn()*.6,dec:null,pun:0,ki:0,kiCd:1+rn()*2,run:0,rd:0,hp0:f.hp});
 track(f,G);
 if(G.cine||f.st>0||f.frz>0||f.dead)return;
 const In=f.in,sk=f.ai.sk||.85,GY=I.GY,VW=I.VW;
 const dx=t.x-f.x,ad=Math.abs(dx),dir=dx>=0?1:-1,gnd=f.y>=GY-.5;
 const front=dx*f.f>0,tfront=-dx*t.f>0;/* is the foe in front of me / am I in front of the foe */
 const canBlock=gnd&&f.gd>12&&f.as<=0&&f.lk<=0&&f.ac<=0&&front,canDodge=f.dc<=0&&f.dg<=0&&f.lk<=0;
 b.pun-=dt;b.kiCd-=dt;
 /* ---- 1. read the threats ---- */
 let th=null;const take=(k,tti,o)=>{if(!th||tti<th.tti)th=Object.assign({k,tti,key:k},o)};
 for(const p of G.pj){
  if(!p.own||p.own.team===f.team)continue;const id=p.uid||(p.uid=++uid),rx=f.x-p.x;
  if(p.bomb&&p.vy>0){const tt=Math.max(0,(GY-8-p.y)/Math.max(60,p.vy));if(Math.abs(p.x-f.x)<(p.br||70)+f.r+24&&tt<.65)take('zone',tt,{key:'p'+id,big:1,x:p.x})}
  else if(!p.h.has(f)&&(p.vx*rx>0||(p.hm&&Math.abs(rx)<280))){
   const tt=Math.abs(rx)/Math.max(80,Math.abs(p.vx));
   if(tt<.5&&(p.hm||Math.abs(p.y-(f.y-f.r))<p.r+f.r+32))take('proj',tt,{key:'p'+id,big:p.d>=20||p.d>=14&&f.hp<f.mh*.3?1:0})}}
 for(const m of G.bm){if(m.o.team===f.team||m.t<=0)continue;const ddx=(f.x-m.o.x)*m.o.f;
  if(ddx>0&&ddx<(m.len||600)+f.r&&Math.abs((f.y-f.r)-(m.o.y-m.o.r))<(m.w||40)+f.r*.6)take('beam',.05,{key:'b'+(m.t>0?'':'x')})}
 if((t.hq>0||t.ac>.2)&&ad<100+t.r&&tfront)take('melee',t.hq,{key:'m'+(t.cmb|0)+':'+Math.floor(G.t*3),fin:t.cmb%3===2});
 if(t.dd>0&&ad<280)take('dash',Math.max(.05,ad/720),{key:'d'+Math.floor(G.t*2),big:1});
 if(t.cr>.08&&ad<((t.K.s.rg&&t.K.s.rg[1])||420)+60)take('cast',.14,{key:'c'+Math.floor(G.t*2),big:1});
 if(t.lk>.1&&t.cr<=0&&t.as<=0&&ad<150)take('skill',.12,{key:'s'+Math.floor(G.t*2),big:1});
 /* ---- 2. react (with a human-ish reaction time and the odd miss) ---- */
 let acted=0;
 if(th){
  if(!b.dec||b.dec.k!==th.key||G.t-b.dec.t0>.7)b.dec={k:th.key,t0:G.t,seen:rn()<.45+sk*.55,at:G.t+(.015+rn()*.1)*(1.6-sk),done:0};
  if(b.dec.seen&&!b.dec.done&&G.t>=b.dec.at){
   b.dec.done=1;acted=1;let a=null;
   if(th.k==='beam')a=gnd?'jmp':null;
   else if(th.k==='zone')a='run';
   else if(th.big||th.k==='dash'||th.k==='cast'||th.k==='skill')a=canDodge?'dod':canBlock?'blk':null;
   else a=canBlock&&(!canDodge||rn()<.7+b.ag*.25)?'blk':canDodge?'dod':null;
   if(a)f.bs['r_'+th.k+'_'+a]=(f.bs['r_'+th.k+'_'+a]||0)+1;
   if(a==='blk')f.bk=Math.max(f.bk,th.k==='proj'?.4:.32);
   else if(a==='jmp')In.jmp=1;
   else if(a==='run'||a==='dod'){
    const wall=(dr)=>(dr<0&&f.x<90)||(dr>0&&f.x>VW-90);
    let dd=th.k==='zone'?(f.x<th.x?-1:1):(th.k==='proj'||rn()<.3)?-dir:dir;/* away from bombs and shots, usually THROUGH melee / dashes */
    if(wall(dd))dd=-dd;
    In.mx=dd;if(a==='dod'||canDodge){In.dod=1;b.pun=.6;if(f.dg<=0&&G.po.length<12)G.po.push({x:f.x,y:f.y-f.r-34,t:'DODGE!',c:'#9ad8ff',s:14,l:.7})}
    if(a==='run')b.run=.35,b.rd=dd}}}
 if(b.run>0){b.run-=dt;In.mx=b.rd}
 /* ---- 3. offence: never swing into a counter stance or a dodge, punish openings ---- */
 const bad=t.cnt>0||t.ic>.1||t.dg>0;
 if(canBlock&&(t.ac>.12||t.hq>0)&&tfront&&ad<115&&rn()<.55+b.ag*.35){In.atk=0;if(!acted&&b.pun<=0&&f.bk<=0&&rn()<.6)f.bk=.3}/* a foe is swinging: stay free to guard instead of trading blindly */
 if(bad){In.atk=In.spc=In.ult=0;if(t.cnt>0&&ad<130){In.mx=-dir*.6}}
 else if(!acted){
  const sx=I.cost(f,'sx'),ux=I.cost(f,'ux'),R=f.K.s.rg||[0,500],U=f.K.u.rg||[0,500];
  const open=t.st>.08||t.frz>.08||(t.lk>.15&&t.as<=0&&t.cr<=0);
  if(open||b.pun>0){
   if(ad<100)In.atk=1;
   if(open){if(f.en>=ux&&ad>=U[0]&&ad<=U[1]+30)In.ult=1;else if(f.en>=sx&&ad>=R[0]&&ad<=R[1])In.spc=1}}
  else if(t.blk&&tfront&&ad<150&&gnd&&rn()<dt*(.8+b.ag*1.2)){In.jmp=1;In.mx=dir}/* cross-up: hop over a blocker, they cannot guard their back */
  else if(ad<85&&rn()<dt*(3+b.ag*5))In.atk=1}
 /* power up when there is energy to spare */
 if(f.tf<=0&&RS[f.di].f2&&f.en>=I.TFC&&!th&&(f.hp<f.mh*.8||G.t>12))In.trf=1;
 /* ---- 4. KI charging: only when nothing can hurt us, and stop the moment something can ---- */
 const calm=!th&&ad>250&&t.as<=0&&t.lk<=0&&t.cr<=0&&t.dd<=0&&!G.pj.some(p=>p.own.team!==f.team);
 if(b.ki>0){
  if(!calm||f.en>=Math.min(f.em-4,f.K.ux+8)||f.hp<b.hp0-1){b.ki=0;b.kiCd=1.2+rn()*2;b.hp0=f.hp}
  else{b.ki-=dt;In.ki=1;In.mx=0;f.mx=0;In.atk=In.spc=In.ult=0}}
 else if(calm&&gnd&&b.kiCd<=0&&f.en<f.K.ux&&f.hp>f.mh*.2&&rn()<dt*3){b.ki=1.4+rn()*1.8;b.hp0=f.hp}
}

/* ---------- screens ---------- */
let slot='a',pf='all';
const ic=I.ic,card=(i,tag)=>`${I.orb(i)}<span>${RS[i].disp||RS[i].name}<small>${tag}</small></span>`;
function setup(){const c=cfg(),o=(k,l,v)=>`<button class="b s" data-a="bvbo" data-k="${k}">${l}<span>${v}</span></button>`;
 I.show(I.top('Bot vs Bot','home')+`<div class="bd"><div class="vs-c"><div class="vsr"><div class="f" data-a="bvbp1">${card(c.a,'BOT 1')}</div><button class="ib" data-a="bvbswap" aria-label="Swap sides">${ic('swap')}</button><div class="f" data-a="bvbp2">${card(c.b,'BOT 2')}</div></div>
 <div class="row">${o('bal','Stats',c.bal?'BALANCED':'ORIGINAL')}${o('ai','AI',AIL[c.ai][0].toUpperCase())}${o('tl','Time',c.tl+'s')}${o('auto','Endless',c.auto?'ON':'OFF')}</div>
 <div class="bvn">${c.bal?'Balanced: both bots get equal health and energy, plus a tuned power rating, so neither fighter is overpowered.':'Original stats: each fighter uses its real stats, so Mythic and OP fighters will crush weaker ones.'} All fighters and areas are unlocked here.</div>
 <div class="tabs">${I.AREAS.map((a,i)=>`<div class="tab ${c.ar===i?'on':''}" data-a="bvbar" data-i="${i}">${a.n}</div>`).join('')}</div>
 <div class="row"><button class="b" data-a="bvbrand">${ic('dice')}Random fighters</button><button class="b m" data-a="bvbgo">${ic('eye')}Watch fight</button></div></div></div>`)}
function info(i){const d=RS[i],K=I.kitOf(i),f2=d.f2;
 return `<div class="hd">${I.orb(i,'xl')}<div><h3 style="color:${d.main}">${d.disp||d.name}${d.pay?`<em>${I.PB[d.pay]}</em>`:''}</h3><div class="rl">${K.rl}</div></div></div><div class="mv"><small>Special</small><span>${K.s.nm}</span></div><div class="mv"><small>Ultimate</small><span>${K.u.nm}</span></div>${f2?`<div class="mv"><small>Transformation</small><span>${f2.disp||'Power up'}</span></div>`:''}`}
function picker(){const c=cfg(),sel=c[slot],other=c[slot==='a'?'b':'a'];
 const ls=RS.map((x,i)=>i).filter(i=>pf==='all'||(pf==='free'?!RS[i].pay:RS[i].pay===pf)).sort((a,b)=>(I.TR_ORDER[RS[a].pay||0]||0)-(I.TR_ORDER[RS[b].pay||0]||0)||a-b);
 I.show(I.top('Choose Bot '+(slot==='a'?1:2),'bvbdone')+`<div class="pk"><div class="pi">${info(sel)}</div><div class="pr2"><div class="tabs">${[['all','All'],['free','Free'],['R','Rare'],['E','Epic'],['L','Legend'],['M','Mythic'],['OP','OP']].map(q=>`<div class="tab ${I.TC[q[0]]||''} ${pf===q[0]?'on':''}" data-a="bvbflt" data-k="${q[0]}">${q[1]}</div>`).join('')}</div><div class="gr">${ls.map(i=>{const x=RS[i];return `<div class="f ${i===sel?'on':''}" data-a="bvbpf" data-i="${i}">${I.orb(i)}<span class="nm">${x.disp||x.name}</span>${x.pay?`<small>${I.PB[x.pay]}</small>`:''}${i===other?'<small>BOT '+(slot==='a'?2:1)+'</small>':''}</div>`}).join('')}</div></div></div>`)}
const nm=f=>RS[f.di].disp||RS[f.di].name;
function finish(){
 const G=I.G,o=G.over,A=G.fs[0],B=G.fs[1],c=cfg(),w=o.w,win=w===0?A:w===1?B:null;
 const sa=A.bs||{},sb=B.bs||{},row=(l,x,y)=>`<span>${x}</span><b>${l}</b><span>${y}</span>`,r=n=>Math.round(n||0);
 const ttl=win?nm(win)+' WINS':'DRAW';
 I.stop();
 I.show(`<div class="rsw"><div class="rsl"><div class="rs" style="color:#ffd84a">${ttl}</div><div class="st">${o.why} · ${Math.round(G.t)}s · ${AIL[c.ai][0]} AI · ${c.bal?'Balanced':'Original'} stats</div>
 <div class="bvt"><i>${nm(A)}</i><b></b><i>${nm(B)}</i>${row('Health left',Math.max(0,Math.round(A.hp/A.mh*100))+'%',Math.max(0,Math.round(B.hp/B.mh*100))+'%')}${row('Damage dealt',r(sb.taken),r(sa.taken))}${row('Blocks',r(sa.blk),r(sb.blk))}${row('Dodges',r(sa.dod),r(sb.dod))}${row('Specials',r(sa.spc),r(sb.spc))}${row('Ultimates',r(sa.ult),r(sb.ult))}${row('Transforms',r(sa.tf),r(sb.tf))}</div>
 ${c.auto?'<div class="st">Next random fight in <b id="bvbn">5</b>s</div>':''}</div>
 <div class="hr"><button class="b m" data-a="bvbagain">${ic('redo')}Rematch</button><button class="b" data-a="bvbnew">${ic('dice')}New fighters</button><button class="b" data-a="bvb">${ic('list')}Setup</button><button class="b r" data-a="home">${ic('home')}Menu</button></div></div>`);
 if(c.auto){let n=5;const g=G,tick=()=>{if(I.G!==g||!ui.classList.contains('on'))return;const e=Q('#bvbn',ui);if(!e)return;if(--n<=0){randomPair();start();return}e.textContent=n;setTimeout(tick,1000)};setTimeout(tick,1000)}}
/* ---------- on-screen speed controls ---------- */
let tb=null;
function tools(){
 if(tb)return;tb=document.createElement('div');tb.id='bvbT';
 tb.innerHTML='<em>BOT BATTLE</em>'+[.5,1,2,3].map(s=>`<button data-s="${s}">${s===.5?'½':s}×</button>`).join('');
 tb.addEventListener('click',e=>{const x=e.target.closest('button');if(!x)return;e.stopPropagation();const g=I.G;if(!g||g.mode!=='bvb')return;if(x.dataset.s)g.spd=+x.dataset.s});
 bb.appendChild(tb);
 setInterval(()=>{const g=I.G,on=g&&g.mode==='bvb'&&!g.over&&!g.paused&&!ui.classList.contains('on');tb.style.display=on?'flex':'none';if(on)tb.querySelectorAll('[data-s]').forEach(b=>b.classList.toggle('on',+b.dataset.s===(g.spd||1)))},200)}
addEventListener('keydown',e=>{const g=I.G;if(!g||g.mode!=='bvb'||e.repeat)return;const s={'1':.5,'2':1,'3':2,'4':3}[e.key];if(s)g.spd=s});

/* ---------- actions (wired into the UI by js/12) ---------- */
const leave=()=>{I.setG(null);I.stop()};
const act={
 bvb:()=>{leave();setup()},
 bvbp1:()=>{slot='a';picker()},bvbp2:()=>{slot='b';picker()},bvbdone:()=>setup(),
 bvbflt:t=>{pf=t.dataset.k;picker()},
 bvbpf:(t,i)=>{const c=cfg();c[slot]=i;I.save();Q('.pi',ui).innerHTML=info(i);ui.querySelectorAll('.gr .f').forEach(x=>x.classList.toggle('on',+x.dataset.i===i))},
 bvbswap:()=>{const c=cfg();[c.a,c.b]=[c.b,c.a];I.save();setup()},
 bvbo:t=>{const c=cfg(),k=t.dataset.k;if(k==='bal')c.bal^=1;else if(k==='auto')c.auto^=1;else if(k==='ai')c.ai=(c.ai+1)%AIL.length;else if(k==='tl')c.tl=TLS[(TLS.indexOf(c.tl)+1)%TLS.length];I.save();setup()},
 bvbar:(t,i)=>{cfg().ar=i;I.save();setup()},
 bvbrand:()=>{randomPair();setup()},
 bvbgo:()=>start(),bvbagain:()=>start(),bvbnew:()=>{randomPair();start()}};
window.BBX={act,think,finish,again:start,sim,start,cfg,get CAL(){return CAL},setCal:o=>{CAL=o||{}}};
})();
