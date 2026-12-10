/* ===== BALL BRAWL: CAMPAIGN (60 levels, 10 areas, 1 enemy per level) + VERSUS + mobile controls. Reuses roster RS from 01/02. ===== */
(()=>{
const Q=(s,e=document)=>e.querySelector(s),cl=(v,a,b)=>v<a?a:v>b?b:v,rn=Math.random,sg=v=>v<0?-1:1;
const FN='Impact,"Arial Black",sans-serif',VW=800,VH=400,GY=335,TAU=Math.PI*2;
const HY_=0,SK='bb_save_v2';let STARTER=11;/* STARTER = the free fighter new players begin with (Goku is a paid fighter since v16.6) */
let S={done:0,stars:{},hero:STARTER,snd:1,vib:1,tc:0,cs:1,coin:300,gem:60,own:{},up:{h:0,d:0,e:0},vs:{p1:STARTER,p2:5,m:'ai',df:1,ar:0}};
try{const raw=localStorage.getItem(SK);Object.assign(S,JSON.parse(raw||'{}'));S.own=S.own||{};/* v16.6: Goku became a paid fighter. Saves from before that keep him (once); new saves start without him. */if(!S.gk){S.gk=1;if(raw)S.own.GOKU=1}}catch(e){}
const save=()=>{try{localStorage.setItem(SK,JSON.stringify(S))}catch(e){}};
const cv=Q('#g'),cx=cv.getContext('2d'),ui=Q('#ui'),ctl=Q('#ctl'),bb=Q('#bb'),pz=Q('#bpz');
/* Graphics quality: QL 2=high, 1=low, 0=ultra-low. Auto mode (S.gq=0) starts from device guess and steps DOWN if frames are slow. */
const LOWDEV=(()=>{try{const m=navigator.deviceMemory||4,c=navigator.hardwareConcurrency||4,mob=/Android|iPhone|iPad|Mobile|Silk/i.test(navigator.userAgent)||matchMedia('(pointer:coarse)').matches;return (mob&&(m<=4||c<=6))||m<=2||c<=2}catch(e){return false}})();
const autoQ=()=>S.gq===1?1:S.gq===2?2:(LOWDEV?1:2);
let QL=autoQ(),fEma=16.7,fCnt=0,fSkip=0;
const RS=D.slice(),TH={};STARTER=Math.max(0,RS.findIndex(t=>t.name==='VALKYRIE'));/* Erza = strongest free fighter */
{const OPS=[
['ZENO','#c0408a','#ffc8e8','#4a0a3a','target',5,'Erase Beam','Omni-King Erasure','#15151f','#f2d9c0','#c0408a','#2a2a2a','LEE',0,['TRUE ZENO','#ffd84a','#fff6c0','#ffffff','#ffcc00','OMNI-KING!'],300,6000],
['GOKU BLACK','#3a3a50','#c8c8e0','#0a0a1a','rays',12,'Divine Scythe Beam','Black Kamehameha','#15151f','#e8b890','#2a2a30','#5a5a80','GOKU',0,['ROSE GOKU BLACK','#ff5aa0','#ffd0e8','#ff7ab8','#ff90c0','SUPER SAIYAN ROSE!'],200,4000],
['ALUCARD','#a01020','#ff9aa0','#3a0008','wing',2,'Casull Shot','Release: Cromwell','#1a1a22','#e8dcd0','#b01020','#ff2030','DIO',0,['CROMWELL ALUCARD','#ff2030','#ffc0c8','#2a0a10','#ff4050','CROMWELL RELEASE!'],150,3000],
['ANOS','#6a2aa8','#e0c0ff','#1a0a3a','hex',6,'Ruin Annihilation','Demon King Origin','#2a2438','#e8dcd0','#3a1a5a','#c030ff','MADARA',0,['ABSOLUTE ANOS','#c030ff','#f0d8ff','#e8d8ff','#ff60ff','DEMON KING AWAKENS!'],240,4800],
['RIMURU','#3a6ae0','#c8d8ff','#0a1a5a','waves',3,'Gluttony Devour','Raphael: Megiddo','#5ab0ff','#f5d9c0','#3a6ae0','#ffc030','NEJI',0,['DEMON LORD RIMURU','#9a5aff','#e0d0ff','#c8a0ff','#ff5ad0','TRUE DEMON LORD!'],160,3200],
['JIREN','#8a909a','#e0e4ea','#2a2e38','star',5,'Power Impact','Meteor Burst',0,'#9aa0a8','#c02a2a','#ff4040',0,0,['FULL POWER JIREN','#ff3a3a','#ffd0d0',0,'#ff8080','FULL POWER!'],240,4800],
['GENOS','#6a7080','#e8ecf4','#1a1d28','hex',4,'Incineration Cannon','Mach Incinerate','#ffe066','#b8c0cc','#2a2a30','#ffb02e','GILGAMESH',0,['OVERDRIVE GENOS','#ff8a2a','#ffe0b0','#fff2a0','#ffcc00','OVERDRIVE!'],100,2000],
['ULQUIORRA','#e8f0e8','#ffffff','#3a4a40','wing',4,'Cero Oscuras','Lanza del Relampago','#15151f','#e8f0e8','#f4f4f4','#10c070','SASUKE',0,['SEGUNDA ETAPA ULQUIORRA','#4a4a60','#e8f0e8','#15151f','#10ff90','RESURRECCION!','#ffffff'],160,3200],
['ESDEATH','#7ac8ff','#e8f6ff','#0a2a5a','shard',6,'Mahapadma','Absolute Zero','#7ac8ff','#f5d9c0','#2a3a6a','#3a8aff','NEJI',0,['DEMON EXTRACT ESDEATH','#7ae8ff','#ffffff','#ffffff','#a0e8ff','DEMON EXTRACT!'],170,3400],
['YAMI','#4a2a8a','#c8a8ff','#10082a','moon',2,'Dimension Slash','Black Divider','#15151f','#e8c8a0','#1a1a22','#7a3aff','ZORO',0,['DARK ZONE YAMI','#6a2aff','#d0b8ff','#2a1a4a','#b080ff','DARK MAGIC UNLEASHED!'],120,2400],
['WHITEBEARD','#2a4a8a','#c8dcff','#0a1a3a','waves',4,'Gura Gura Quake','Tremor Cataclysm','#f0f0f0','#e8c8a0','#2a4a8a','#2a2a2a','DIO',0,['QUAKE LORD WHITEBEARD','#e8f0ff','#ffffff','#ffffff','#7ad0ff','QUAKE FRUIT AWAKENED!'],190,3800],
['KAIDO','#3a2a6a','#c8b8ff','#10082a','claws',3,'Thunder Bagua','Blast Breath','#1a1a22','#e8c8a0','#3a2a6a','#c02030','NEJI',0,['AZURE DRAGON KAIDO','#2a8aff','#c8e4ff','#2a5aff','#7ad0ff','DRAGON FORM!'],220,4400]];
for(const o of OPS){const[name,main,light,dark,motif,k,pn,ult,hair,skin,out,eye,src,acc,fm,gem,coin]=o;
 if(src){if(HS2[src])HS2[name]=HS2[src];if(HS_[src])HS_[name]=HS_[src]}if(acc){ACC[name]=acc;KEEPACC.add(name)}
 const t={name,main,light,dark,motif,k,pn,desc:pn,hair:hair||undefined,disp:name,skin,out,eye,ex:{nm:ult},op:1,gem,coin};
 const f={name:fm[0],main:fm[1],light:fm[2],dark:dark,motif,k:k+4,pn:ult,txt:fm[5],disp:fm[0],eye:fm[4],skin:fm[7]||skin,out:fm[6]||out,hair:fm[3]||undefined};
 BO_[f.name]=name;t.f2=f;t.sp=sprite(t);f.sp=sprite(f);RS.push(t)}}
const BASEN=RS.length;
for(const[name,main,light,dark,motif,k,pn,ult,hair,skin,out,eye,src,acc,fm,gem,coin]of LEGENDS){if(HS2[src])HS2[name]=HS2[src];if(HS_[src])HS_[name]=HS_[src];
 const t={name,main,light,dark,motif,k,pn,desc:pn,hair,disp:LGD[name]||name,skin,out,eye,ex:{nm:ult},op:1,gem,coin};
 const f={name:fm[0],main:fm[1],light:fm[2],dark,motif,k:k+4,pn:ult,txt:fm[5],disp:fm[0],eye:fm[4],skin,out,hair:fm[3]};
 BO_[f.name]=name;t.f2=f;t.sp=sprite(t);f.sp=sprite(f);RS.push(t)}
/* distinct designs: no two fighters share the same body colour */
for(const[n,m,l,dk]of[['PRISM','#8fe8ff','#e6fbff','#0a4a66'],['EDWARD','#d4a35a','#fff0cc','#5a3a10'],['BLOOM','#ff9ec4','#fff0f6','#6b1f3d']]){const i=RS.findIndex(t=>t.name===n);if(i>=0){const t=RS[i];t.main=m;t.light=l;t.dark=dk;t.sp=sprite(t);if(typeof SP!=='undefined'&&SP[i])SP[i]=t.sp}}
const ownd=i=>!RS[i].pay||!!S.own[RS[i].name],PB={R:'RARE',E:'EPIC',L:'LEGENDARY',M:'MYTHIC',OP:'OP'},TR_ORDER={0:0,R:1,E:2,L:3,M:4,OP:5},TC={free:'rt t-f',R:'rt t-r',E:'rt t-e',L:'rt t-l',M:'rt t-m',OP:'rt t-o',f:'rt t-f',r:'rt t-r',e:'rt t-e',l:'rt t-l',m:'rt t-m',o:'rt t-o'};
/* v21.11: portraits (picker, home, shop, spin, HUD) follow FACELESS mode too. The eyes used to be hard-drawn here on top of every sprite, so faces still showed in the fighter picker. The cache is keyed to the sprite, so a portrait made before the anime sprites were installed is rebuilt. */
const THS={};function thumb(i){const t=RS[i],spr=t.sp||SP[i];if(TH[i]&&THS[i]===spr)return TH[i];const c=document.createElement('canvas');c.width=c.height=128;const g=c.getContext('2d');g.drawImage(spr,0,0,128,128);const k=128/84,ex=9.5*k,ey=64-3*k;
 if(!(window.BBAN&&BBAN.faceless))for(const e of[-1,1]){const x=64+e*ex;g.fillStyle='#fff';g.strokeStyle='#15101a';g.lineWidth=1.6*k;g.beginPath();g.ellipse(x,ey,5.3*k,6.2*k,0,0,Math.PI*2);g.fill();g.stroke();g.fillStyle=t.eye||'#222';g.beginPath();g.ellipse(x,ey+.5*k,3.2*k,4.3*k,0,0,Math.PI*2);g.fill();g.fillStyle='#111';g.beginPath();g.arc(x,ey+.5*k,1.7*k,0,Math.PI*2);g.fill();g.fillStyle='#fff';g.beginPath();g.arc(x-k,ey-1.6*k,1.1*k,0,Math.PI*2);g.fill()}
 THS[i]=spr;return TH[i]=c.toDataURL()}
const cur=()=>`<div class="cur"><span>&#x1FA99; ${S.coin}</span><span>&#x1F48E; ${S.gem}</span></div>`;
const UP=()=>({h:1+Math.min(10,S.up.h)*.08,d:1+Math.min(10,S.up.d)*.06,e:1+Math.min(10,S.up.e)*.12});
const IC={ki:'<path d="M12 2v5M9.5 4.5L12 2l2.5 2.5"/><circle cx="12" cy="15" r="5.5"/><path d="M12 11.5v7M8.5 15h7"/>',bag:'<path d="M5 8h14l-1 12H6zM9 8V6a3 3 0 0 1 6 0v2"/>',check:'<path d="M5 12l5 5 9-10"/>',lock:'<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',swords:'<path d="M4 4l9 9M20 4l-9 9M10 13l-4 4M14 13l4 4M5 16l3 3M19 16l-3 3"/>',bolt:'<path d="M13 3L5 14h6l-1 7 8-11h-6z"/>',ball:'<circle cx="12" cy="12" r="8"/><path d="M4 12h16M12 4a12 12 0 0 1 0 16"/>',gear:'<circle cx="12" cy="12" r="3"/><circle cx="12" cy="12" r="7"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3"/>',skull:'<path d="M5 12a7 7 0 0 1 14 0v3l-2 1v3H7v-3l-2-1z"/><circle cx="9.5" cy="12" r="1.3"/><circle cx="14.5" cy="12" r="1.3"/>',star:'<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>',home:'<path d="M4 11l8-7 8 7M6 10v10h12V10M10 20v-6h4v6"/>',back:'<path d="M15 5l-7 7 7 7"/>',pause:'<path d="M9 5v14M15 5v14"/>',play:'<path d="M8 5l11 7-11 7z"/>',redo:'<path d="M20 12a8 8 0 1 1-2.5-5.8M20 4v5h-5"/>',full:'<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>',snd:'<path d="M4 9v6h4l5 4V5L8 9z"/><path d="M16 9a4 4 0 0 1 0 6M18.5 6.5a8 8 0 0 1 0 11"/>',mute:'<path d="M4 9v6h4l5 4V5L8 9z"/><path d="M17 9l4 6M21 9l-4 6"/>',vib:'<rect x="8" y="4" width="8" height="16" rx="2"/><path d="M4 8v8M20 8v8M2 10v4M22 10v4"/>',touch:'<path d="M9 11V5a2 2 0 0 1 4 0v6M13 10a2 2 0 0 1 4 0v4a6 6 0 0 1-6 6h-1a5 5 0 0 1-4-2l-2-3 2-1.5 2 1.5"/>',size:'<path d="M5 19L19 5M5 19v-5M5 19h5M19 5v5M19 5h-5"/>',trash:'<path d="M5 7h14M10 7V4h4v3M7 7l1 13h8l1-13"/>',list:'<path d="M5 7h14M5 12h14M5 17h14"/>',fist:'<path d="M7 11V8a1.5 1.5 0 0 1 3 0M10 8V6.5a1.5 1.5 0 0 1 3 0V8M13 7.5a1.5 1.5 0 0 1 3 0V9M16 9a1.5 1.5 0 0 1 3 0v4a6 6 0 0 1-6 6h-1a5 5 0 0 1-5-5v-3a1.5 1.5 0 0 1 1.5-1.5"/>',jump:'<path d="M6 11l6-6 6 6M6 18l6-6 6 6"/>',dodge:'<path d="M3 8h9M3 12h13M3 16h9M16 7l5 5-5 5"/>',shield:'<path d="M12 3l7 3v5c0 5-3 8-7 10-4-2-7-5-7-10V6z"/>',burst:'<circle cx="12" cy="12" r="3"/><path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5L18 18M18 6l-2.5 2.5M8.5 15.5L6 18"/>',flame:'<path d="M12 3c1 4 5 5 5 10a5 5 0 0 1-10 0c0-2 1-3 2-4 0 2 1 3 2 3 0-3-1-6 1-9z"/>',ult:'<path d="M5 5l6 7-6 7M19 5l-6 7 6 7"/>',vs:'<path d="M4 5l5 14 3-9M20 5l-5 14"/>'};
IC.eye='<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>';IC.dice='<rect x="4" y="4" width="16" height="16" rx="3"/><circle cx="9" cy="9" r="1.2"/><circle cx="15" cy="15" r="1.2"/><circle cx="15" cy="9" r="1.2"/><circle cx="9" cy="15" r="1.2"/>';IC.swap='<path d="M4 8h14M14 4l4 4-4 4M20 16H6M10 12l-4 4 4 4"/>';
const ic=(n,c='')=>`<svg class="ic ${c}" viewBox="0 0 24 24" aria-hidden="true">${IC[n]}</svg>`;
const stars=n=>[1,2,3].map(i=>ic('star',i<=n?'on':'off')).join('');
const orb=(i,c='')=>`<img class="o ${c}" src="${thumb(i)}" alt="">`;
/* ---------- audio ---------- */
let ac;const tone=(f,d,t='square',v=.07,s=0)=>{if(!S.snd)return;try{ac=ac||new(window.AudioContext||window.webkitAudioContext)();const n=ac.currentTime,o=ac.createOscillator(),g=ac.createGain();o.type=t;o.frequency.setValueAtTime(f,n);o.frequency.exponentialRampToValueAtTime(Math.max(30,f+s),n+d);g.gain.setValueAtTime(v,n);g.gain.exponentialRampToValueAtTime(.001,n+d);o.connect(g);g.connect(ac.destination);o.start(n);o.stop(n+d)}catch(e){}};
const SFX={ui:()=>tone(600,.06,'triangle'),hit:()=>tone(200,.1,'square',.09,-120),big:()=>tone(90,.25,'sawtooth',.12,-40),blk:()=>tone(700,.05,'triangle'),jmp:()=>tone(280,.12,'sine',.06,300),dg:()=>tone(900,.12,'sine',.05,-600),spc:()=>tone(300,.3,'sawtooth',.07,700),ult:()=>tone(70,.9,'sawtooth',.13,500),tf:()=>tone(120,1,'sawtooth',.12,1000),ko:()=>tone(300,.6,'square',.1,-250),win:()=>{tone(523,.15);setTimeout(()=>tone(659,.15),150);setTimeout(()=>tone(784,.3),300)},lose:()=>tone(200,.7,'sawtooth',.1,-120),tk:()=>tone(440,.08,'square',.05)};
/* KI recovery speed, energy capacity, ability costs: per fighter, see em/er/ep/eh/sx/ux/tx in js/11-fighter-kits.js */
let _vt=0;const vib=n=>{if(!S.vib||!navigator.vibrate||document.hidden)return;const t=performance.now();if(t-_vt<120)return;_vt=t;try{navigator.vibrate(n)}catch(e){}};const vibStop=()=>{try{navigator.vibrate&&navigator.vibrate(0)}catch(e){}};
/* ---------- content ---------- */
const ARCH=[
{id:'str',n:'Striker',sp:1.1,dm:1,hp:1,s:'beam',tf:'Beams grow huge and pierce'},
{id:'bru',n:'Bruiser',sp:.92,dm:1.2,hp:1.15,s:'nova',tf:'Every hit staggers foes'},
{id:'spd',n:'Speedster',sp:1.3,dm:.9,hp:.95,s:'dash',tf:'Double jump + faster combos'},
{id:'zon',n:'Zoner',sp:1,dm:.95,hp:1,s:'fan',tf:'Fires 5 projectiles at once'},
{id:'grd',n:'Guardian',sp:.9,dm:1,hp:1.3,s:'orb',tf:'Takes half damage'},
{id:'trk',n:'Trickster',sp:1.15,dm:1,hp:1,s:'tele',tf:'Hits steal life'}];
const AREAS=[
{n:'Sunlit Dojo',a:['#6ec6ff','#d9f4ff','#3f9b3a','#2a6e2a'],k:0},{n:'Crimson Dunes',a:['#ff9d4a','#ffe0a8','#c2763a','#8a4a22'],k:1},
{n:'Frostpeak',a:['#9fd8ff','#f2fbff','#e8f4fb','#8ab6d4'],k:2},{n:'Magma Core',a:['#3a0c0c','#d8431a','#2a1410','#ff5a1f'],k:3},{n:'Void Citadel',a:['#0a0620','#4a1a7a','#1a1030','#b06bff'],k:4},
{n:'Storm Coast',a:['#1a2a3a','#5a7a90','#2a3e48','#6a9aaa'],k:5},{n:'Jade Jungle',a:['#8fe0a0','#e8ffd8','#2a6a3a','#1a4a28'],k:6},
{n:'Sky Temple',a:['#4a90ff','#f0f8ff','#d8e4f0','#a8bcd8'],k:7},{n:'Shadow Necropolis',a:['#14061e','#3a1048','#1a1020','#a02870'],k:8},{n:'Celestial Throne',a:['#06041a','#2a1a5a','#241a40','#ffd84a'],k:9},
{n:'Neon Metropolis',a:['#0a0a2a','#ff3df0','#161638','#31f0ff'],k:10,b:9},{n:'Ancient Colosseum',a:['#ffb36a','#ffe9c0','#c89a5a','#7a5428'],k:11,b:6},{n:'Abyssal Depths',a:['#02102a','#0a4a8a','#06203a','#3aa0ff'],k:12,b:5},{n:'Cosmic Rift',a:['#12042a','#8a2aa8','#2a1048','#ff6bf0'],k:13,b:7},
{n:'Crystal Caverns',a:['#0e1a3a','#2a3a7a','#1a1c34','#5ae8ff'],k:14},{n:'Clockwork Foundry',a:['#3a2412','#d89a4a','#2a2018','#ffb04a'],k:15},{n:'Toxic Wasteland',a:['#2a3a10','#a8c83a','#2a3018','#7aff4a'],k:16},{n:'Dragon Graveyard',a:['#2a0808','#c8381a','#2a1412','#ff4a2a'],k:17},
{n:'Aurora Archipelago',a:['#050d24','#1e7a78','#15283a','#7affc8'],k:18},{n:'Lantern Harbor',a:['#0e1030','#6a3a8a','#1a1a30','#ffb86a'],k:19},{n:'Ember Observatory',a:['#0a0820','#3a2a6a','#201830','#ffd070'],k:20},{n:'Sunforge Sanctum',a:['#2a0a00','#ff9a2a','#2a1408','#fff0a0'],k:21},
{n:'Glowshroom Marsh',a:['#04161a','#0f4a44','#14282a','#5affd0'],k:22},{n:'Warlord Bastion',a:['#3a0e1a','#ff8a4a','#2a1a1c','#c83a3a'],k:23},{n:'Starfall Desert',a:['#050818','#2a3a8a','#3a3050','#7ae8ff'],k:24},
{n:'Quantum Datacore',a:['#02140a','#0a3a1a','#08180e','#4aff7a'],k:25},{n:'Shattered Heaven',a:['#8ab8ff','#fff4d8','#e8e0d0','#ffd84a'],k:26},{n:'Omega Singularity',a:['#000000','#2a0a3a','#120818','#ffffff'],k:27},
{n:'Thunder Peak Monastery',a:['#070b1c','#3a5a8c','#1c2436','#ffd84a'],k:28},{n:'Sakura Moon Palace',a:['#1a0a36','#ff9ac8','#3a1830','#ff7ac0'],k:29},{n:'Infinity Castle',a:['#07030e','#5a2a3a','#2a1418','#ff6a3a'],k:30},
{n:'Twin Sun Plains',a:['#1a6a58','#dcffb4','#2a9aa8','#7affc0'],k:31},{n:'Cursed Metro Ruins',a:['#07030c','#6a1428','#161018','#c83aff'],k:32},{n:'Moon Rabbit Realm',a:['#1a0830','#d8a0f0','#2a1a40','#ffffff'],k:33}];
const TOTAL=AREAS.length*6,HZC={3:'#ff7a30',5:'#ffee60',8:'#ff4090',10:'#31f0ff',12:'#4a8aff',14:'#7ae8ff',15:'#ffb04a',16:'#7aff4a',17:'#ff4a2a',18:'#7affc8',20:'#ffd070',21:'#fff0a0',22:'#5affd0',23:'#ff5a3a',24:'#7ae8ff',25:'#4aff7a',26:'#ffd84a',27:'#d080ff',28:'#ffe890',29:'#ff9ac8',30:'#ff6a3a',31:'#8affc0',32:'#c83aff',33:'#f4e0ff'},LOWG=[4,7,13,18,26,27,30,33];
const BOSS=[
{n:'BROLY',c:'#ff7a1f',mv:['charge','charge','slam','flurry'],sp:1,r:38,ar:0,d:'Telegraphed charges and ground slams'},
{n:'GAARA',c:'#b06bff',mv:['tele','fan','orbs','rain'],sp:1.1,r:34,ar:0,d:'Teleports, bullet fans, homing orbs, meteor rain'},
{n:'ESDEATH',c:'#2ee6d0',mv:['flurry','tele','charge','flurry'],sp:1.55,r:30,ar:0,d:'Blindingly fast flurries and ambushes'},
{n:'AKAINU',c:'#9aa7b8',mv:['slam','wave','charge','wave'],sp:.7,r:46,ar:.5,d:'Armored: shrugs off half damage, shockwaves'},
{n:'ANOS',c:'#ff2d55',mv:['charge','tele','fan','slam','rain','flurry','wave','orbs'],sp:1.2,r:40,ar:.25,d:'Uses every pattern and transforms at half health'},
{n:'ENEL',c:'#4ad8ff',mv:['wave','rain','fan','charge'],sp:1.1,r:40,ar:.1,d:'Shockwaves, lightning rain and crushing charges'},
{n:'KURAMA',c:'#7aff4a',mv:['orbs','tele','flurry','fan'],sp:1.25,r:32,ar:0,d:'Homing venom orbs, bullet fans and ambushes'},
{n:'WENDY',c:'#ffe066',mv:['tele','fan','rain','charge','wave'],sp:1.35,r:34,ar:.15,d:'Teleports, golden bullet storms and divine charges'},
{n:'SUKUNA',c:'#d02a70',mv:['slam','charge','flurry','wave','tele'],sp:1.1,r:42,ar:.35,d:'Armored: relentless slams, slashes and shockwaves'},
{n:'ZENO',c:'#ffd84a',mv:['charge','tele','fan','slam','rain','flurry','wave','orbs'],sp:1.3,r:42,ar:.3,d:'Uses every pattern and transforms at half health'},
{n:'GENOS',c:'#31f0ff',mv:['tele','flurry','fan','charge'],sp:1.5,r:30,ar:0,d:'Glitch teleports and neon bullet fans'},
{n:'WHITEBEARD',c:'#ffb04a',mv:['slam','charge','wave','flurry'],sp:.95,r:46,ar:.4,d:'Armored arena champion: crushing slams and charges'},
{n:'ULQUIORRA',c:'#3a7aff',mv:['wave','orbs','rain','slam','charge'],sp:1.15,r:44,ar:.25,d:'Tidal shockwaves, homing orbs and deep-sea rain'},
{n:'JIREN',c:'#ff6bf0',mv:['charge','tele','fan','slam','rain','flurry','wave','orbs'],sp:1.4,r:42,ar:.3,d:'Final boss: every pattern, transforms at half health'}
,{n:'KIZARU',c:'#7ae8ff',mv:['slam','orbs','fan','wave'],sp:1.1,r:40,ar:.3,d:'Armored crystal guardian: shard fans and slams'},
{n:'REINER',c:'#ffb04a',mv:['charge','slam','wave','flurry'],sp:1,r:44,ar:.35,d:'Armored machine: steam charges and piston slams'},
{n:'SASORI',c:'#8aff3a',mv:['orbs','fan','tele','rain','flurry'],sp:1.3,r:34,ar:.1,d:'Toxic orbs, bullet fans and ambushes'},
{n:'KAIDO',c:'#ff4a2a',mv:['charge','tele','fan','slam','rain','flurry','wave','orbs'],sp:1.45,r:44,ar:.3,d:'Every pattern, transforms at half health'},
{n:'LUCY',c:'#7affc8',mv:['tele','fan','orbs','rain','wave'],sp:1.4,r:36,ar:.2,d:'Teleports between islands, aurora bullet fans and light rain'},
{n:'ZORO',c:'#ffb86a',mv:['charge','slam','orbs','flurry','wave'],sp:1.25,r:42,ar:.35,d:'Armored ghost captain: lantern orbs, anchor slams, boarding charges'},
{n:'WHIS',c:'#ffd070',mv:['orbs','fan','rain','tele','slam','wave'],sp:1.35,r:40,ar:.3,d:'Orbiting planets, star-map bullet fans and gravity slams'},
{n:'ESCANOR',c:'#fff0a0',mv:['charge','tele','fan','slam','rain','flurry','wave','orbs'],sp:1.55,r:44,ar:.3,d:'Every pattern, transforms at half health'},
{n:'KISAME',c:'#5affd0',mv:['orbs','wave','fan','slam','flurry'],sp:1.3,r:46,ar:.35,d:'Armored swamp beast: spore orbs, tidal waves and head slams'},
{n:'MADARA',c:'#ff5a3a',mv:['charge','tele','flurry','slam','wave','fan'],sp:1.6,r:40,ar:.3,d:'Blinding blade rushes, banner slams and war-cry shockwaves'},
{n:'AIOLIA',c:'#7ae8ff',mv:['rain','slam','orbs','wave','charge','fan'],sp:1.35,r:48,ar:.4,d:'Armored meteor giant: star rain, crushing slams and comet charges'},
{n:'ACCELERATOR',c:'#4aff7a',mv:['tele','fan','flurry','orbs','rain','charge','wave'],sp:1.7,r:36,ar:.25,d:'Glitch teleports, code-bullet fans and instant flurries'},
{n:'YHWACH',c:'#ffd84a',mv:['charge','tele','fan','slam','rain','flurry','wave','orbs'],sp:1.65,r:42,ar:.35,d:'Every pattern, transforms at half health, relentless holy storms'},
{n:'AINZ OOAL GOWN',c:'#d080ff',mv:['charge','tele','fan','slam','rain','flurry','wave','orbs'],sp:1.85,r:46,ar:.4,d:'Former final boss: every pattern, brutal speed, transforms at half health'},
{n:'SASUKE',c:'#8ab0ff',mv:['tele','flurry','wave','charge','fan'],sp:1.9,r:36,ar:.3,d:'Chidori charges, lightning waves and instant teleport flurries'},
{n:'BYAKUYA',c:'#ff9ac8',mv:['orbs','fan','rain','tele','wave','flurry'],sp:1.9,r:36,ar:.3,d:'A thousand petal blades: orb swarms, bullet fans and petal rain'},
{n:'MUZAN KIBUTSUJI',c:'#ff4a6a',mv:['slam','charge','flurry','tele','wave','orbs'],sp:1.95,r:42,ar:.4,d:'Armored demon king: whip flurries, ambushes and crushing slams'},
{n:'FRIEZA',c:'#d8a0ff',mv:['orbs','fan','rain','tele','slam','wave','charge'],sp:2,r:38,ar:.35,d:'Death beams, homing orbs and planet-cracking slams'},
{n:'YUTA',c:'#8a6aff',mv:['tele','flurry','charge','slam','rain','fan','wave'],sp:2.05,r:40,ar:.35,d:'Cursed technique master: mimic strikes, slashes and curse rain'},
{n:'KAGUYA OTSUTSUKI',c:'#f4e0ff',mv:['charge','tele','fan','slam','rain','flurry','wave','orbs'],sp:2.1,r:46,ar:.45,d:'True final boss: every pattern, godlike speed, transforms at half health'}];
const MODS={'':['Standard','No modifiers'],lowg:['Low Gravity','Floaty jumps and long knockback'],fast:['Swift Foes','Enemies move 30% faster'],armor:['Armored Foes','Enemies take 25% less damage'],meteor:['Meteor Storm','Meteors fall from the sky'],time:['Time Attack','Win within 75 seconds']};
const MK=['','lowg','fast','armor','meteor','time'];
const DIF={h1:.03,h2:.012,d1:.024,d2:.009,sp:1.5};
const lvl=L=>{const ar=Math.floor((L-1)/6),bs=L%6===0?BOSS[ar]:null,ch=!bs&&L%6===3,m=bs||ch?'':MK[(L-1)%6]||'',es=[];
 const hpm=1+Math.min(1.25,(L-1)*.03),dmm=1+Math.min(.25,(L-1)*.008),xx=Math.max(0,L-30),hx=1+Math.min(xx,20)*DIF.h1+Math.max(0,xx-20)*DIF.h2,dx=1+Math.min(xx,20)*DIF.d1+Math.max(0,xx-20)*DIF.d2;   /* v19: hard ramp past level 30 - levels 50-168 need near-max upgrades */
 es.push({di:(L*7+ar*5)%BASEN,hp:(40+L*3.2)*hpm*hx*(ch?2.2:1),hx,dm:(.55+L*.026)*dmm*dx*(ch?1.2:1),sp:Math.min(DIF.sp,1+L*.008)+(m==='fast'?.3:0),a:Math.min(.99,.25+L*.022+(ch?.2:0)),tf:L>=15||ch,el:ch||(L>=10&&L%4===0)||(L>=60&&L%6===1)});
 return{L,ar,bs,ch,m,es,t:m==='time'?75:0}};
const ST=()=>1+Math.floor(S.done/6)*.1;
/* ---------- input ---------- */
const mkIn=()=>({mx:0,blk:0,ki:0,atk:0,jmp:0,dod:0,spc:0,ult:0,trf:0});
const I1=mkIn(),I2=mkIn(),K={};
const KM1={a:['mx',-1],d:['mx',1],w:'jmp',s:'blk',j:'atk',k:'spc',l:'ult',u:'dod',i:'trf',o:'ki'};
const KM2={arrowleft:['mx',-1],arrowright:['mx',1],arrowup:'jmp',arrowdown:'blk',',':'atk','.':'spc','/':'ult',';':'dod',"'":'trf','[':'ki'};
function kin(I,M,k,dn){const m=M[k];if(!m)return;if(Array.isArray(m)){K[k]=dn;I.mx=(K[Object.keys(M).find(x=>M[x][1]===1&&M[x][0]==='mx')]?1:0)-(K[Object.keys(M).find(x=>M[x][1]===-1)]?1:0)}else if(m==='blk'||m==='ki')I[m]=dn?1:0;else if(dn)I[m]=1}
addEventListener('keydown',e=>{if(!G||e.repeat)return;const k=e.key.toLowerCase();if(k==='escape'||k==='p'){e.preventDefault();return pause()}kin(I1,KM1,k,1);if(G.mode==='vs'&&G.loc)kin(I2,KM2,k,1);else if(KM2[k]&&!['arrowleft','arrowright','arrowup','arrowdown'].includes(k))0;if(['arrowleft','arrowright','arrowup','arrowdown'].includes(k))e.preventDefault()});
addEventListener('keyup',e=>{const k=e.key.toLowerCase();kin(I1,KM1,k,0);kin(I2,KM2,k,0)});
/* touch: floating joystick + buttons */
const jz=Q('#jz'),joy=Q('#joy'),knob=Q('i',joy);let jid=null,jo=null,jem=10;
const loc=e=>{const r=bb.getBoundingClientRect();return ROT?[e.clientY-r.top,r.right-e.clientX]:[e.clientX-r.left,e.clientY-r.top]};
function joyIdle(){jem=parseFloat(getComputedStyle(ctl).fontSize)||10;const z=jem*13;joy.style.width=joy.style.height=z+'px';joy.style.left=(jem*3)+'px';joy.style.top=(bb.clientHeight-z-jem*3)+'px';knob.style.transform='';joy.classList.remove('act')}
let _jx=-1e9,_jy=-1e9;
function jmove(e){const R=jem*6.5,z=jem*13,[x,y]=loc(e);if(Math.abs(x-_jx)<1.2&&Math.abs(y-_jy)<1.2)return;_jx=x;_jy=y;let dx=x-jo[0],dy=y-jo[1];const d=Math.hypot(dx,dy);if(d>R){jo[0]+=dx/d*(d-R);jo[1]+=dy/d*(d-R);dx=dx/d*R;dy=dy/d*R}
 joy.style.left=(jo[0]-z/2)+'px';joy.style.top=(jo[1]-z/2)+'px';knob.style.transform=`translate(${dx}px,${dy}px)`;const nx=dx/R,ny=dy/R,m=Math.abs(nx);I1.mx=m<.18?0:sg(nx)*Math.min(1,.4+m*.75);
 if(ny<-.6){if(!joy.up){I1.jmp=1;joy.up=1}}else if(ny>-.35)joy.up=0}
jz.addEventListener('pointerdown',e=>{e.preventDefault();if(jid!==null)return;jid=e.pointerId;_jx=_jy=-1e9;try{jz.setPointerCapture(jid)}catch(x){}const [x,y]=loc(e),z=jem*13;jo=[cl(x,z/2+8,bb.clientWidth*.5),cl(y,z/2+8,bb.clientHeight-z/2-8)];joy.classList.add('act');jmove(e)});
jz.addEventListener('pointermove',e=>{if(e.pointerId===jid)jmove(e)});
['pointerup','pointercancel','lostpointercapture'].forEach(v=>jz.addEventListener(v,e=>{if(e.pointerId===jid){jid=null;I1.mx=0;joy.up=0;joyIdle()}}));
const BI={bA:['fist','ATTACK'],bJ:['jump','JUMP'],bD:['dodge','DODGE'],bB:['shield','BLOCK'],bS:['burst','SPECIAL'],bU:['bolt','ULT'],bT:['flame','TRANSFORM'],bK:['ki','RECOVER']};
for(const id in BI)Q('#'+id).innerHTML=ic(BI[id][0])+`<span class="lb">${BI[id][1]}</span>`;
Q('#bpz').innerHTML=ic('pause');
[['bA','atk'],['bJ','jmp'],['bD','dod'],['bS','spc'],['bU','ult'],['bT','trf'],['bB','blk'],['bK','ki']].forEach(([id,k])=>{const b=Q('#'+id),own=new Set();
 b.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();if(own.size&&b.classList.contains('dn')){own.add(e.pointerId);return}own.clear();own.add(e.pointerId);try{b.setPointerCapture(e.pointerId)}catch(x){}b.classList.add('dn');if(k!=='blk'&&k!=='ki')vib(8);I1[k]=1});
 const up=e=>{own.delete(e.pointerId);if(own.size)return;b.classList.remove('dn');if(k==='blk'||k==='ki')I1[k]=0;vibStop()};['pointerup','pointercancel','lostpointercapture'].forEach(v=>b.addEventListener(v,up))});
function resetIn(){Object.assign(I1,mkIn());jid=null;joyIdle();document.querySelectorAll('.tb').forEach(b=>b.classList.remove('dn'))}
['contextmenu','selectstart','dragstart','gesturestart'].forEach(v=>bb.addEventListener(v,e=>e.preventDefault()));
/* v11.4: stop the OS long-press haptic/callout on held touch controls */
['touchstart','touchmove','touchend'].forEach(v=>ctl.addEventListener(v,e=>{if(e.cancelable)e.preventDefault()},{passive:false}));
/* ---------- game state ---------- */
let G=null,raf=0,lt=0,bg=null,hudT=0;
const foes=f=>G.fs.filter(e=>e.team!==f.team&&e.hp>0);
const near=f=>{let b=null,d=1e9;for(const e of foes(f)){const k=Math.abs(e.x-f.x);if(k<d){d=k;b=e}}return b};
const KIND={rays:'kame',cross:'kame',star:'kame',hex:'barrage',target:'barrage',dots:'barrage',eye:'bolt',bolt:'bolt',spiral:'nova',waves:'nova',flame:'flame',shard:'slash',sword:'slash',claws:'slash',moon:'slash',stripes:'rush',swirl:'orb',wing:'orb',feather:'orb'};
const UL={rays:'b',cross:'b',star:'b',hex:'b',target:'b',dots:'b',eye:'s',bolt:'s',spiral:'q',waves:'q',flame:'m',shard:'x',sword:'x',claws:'x',moon:'x',stripes:'x',swirl:'m',wing:'m',feather:'m'};
function mk(di,team,x,o={}){if(team===1&&x>VW-300&&ctl.classList.contains('on'))x-=140;const d=RS[di],K=kitOf(di),a=ARCH[K.ar]||ARCH[0],mh=Math.round((o.hp||100)*K.hp),f2=d.f2;
 return{di,K,a,team,x,y:GY,vx:0,vy:0,f:team?-1:1,r:o.r||K.r,hp:mh,mh,en:Math.round(Math.max(K.em,TFC)*.4),em:Math.max(K.em,TFC),tf:0,ac:0,as:0,hq:0,st:0,cr:0,sa:0,rs:0,cc:0,pz:0,pzt:0,pk:0,pt:9,kw:0,hl:0,hd:1,cp:0,cst:0,ne:0,nt:0,dc:0,dg:0,ic:0,gd:40,blk:0,dm:(o.dm||1)*K.dm,sp:K.sp*(o.sp||1),cmb:0,ct:0,jm:0,dd:0,dh:new Set,dsd:0,ai:o.ai||null,boss:o.boss||null,armor:cl(1-K.df*(1-(o.armor||0)),-.4,.7),name:o.name||d.disp||d.name,c:o.c||d.main,c2:o.c2||d.light,c3:d.dark,in:o.in||mkIn(),ht:0,at:0,mx:0,bk:0,tele:0,bm:null,bt:2,slam:0,ph:0,dead:0,xt:0,lk:0,frz:0,sl:0,cnt:0,op:d.op,eg:o.eg||1,elite:o.elite,tc:(f2&&(f2.hair||f2.main))||d.light,tm:(f2&&f2.main)||d.main}}
function revert(f){f.saUntil=0;f.saCd=0;if(window.BBGOKU)BBGOKU.off(f);if(f.c0){f.c=f.c0;f.c2=f.c20;f.name=f.nm0;f.c0=0}}
const TM=['ac','as','st','cr','sa','rs','cp','hl','ne','nt','dc','dg','ic','ht','bk','xt','lk','frz','sl','cnt'];
const pt=(x,y,c,n=6,sp=200,l=.5)=>{for(let i=0;i<(QL>1?n:(n+1)>>1)&&G.pa.length<(QL>1?160:QL?80:45);i++){const a=rn()*TAU,s=sp*(.3+rn());G.pa.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s-40,l:l*(.5+rn()),m:l,c})}};
const pop=(x,y,t,c='#fff',s=18)=>G.po.push({x,y,t,c,s,l:.9});
const ring=(x,y,r,c,l=.4)=>G.fx.push({k:'ring',x,y,r,c,l,m:l});
function P(f,ang,o){const d=f.f;G.pj.push({x:f.x+d*f.r,y:f.y-f.r,vx:Math.cos(ang)*d*(o.sp||600),vy:Math.sin(ang)*(o.sp||600),r:o.r||14,d:o.d||10,kb:o.kb||250,own:f,c:o.c||f.c2,l:o.l||2,pi:o.pi,hm:o.hm,g:o.g,h:new Set,st:o.st||.3,bomb:o.bomb})}
function nova(x,r,d,kb,st,own,c,fx,air,s){ring(x,GY-6,r,c||own.c2,.5);pt(x,GY-10,c||own.c2,14,300);let tot=0;for(const e of foes(own))if(Math.abs(e.x-x)<r+e.r&&(air||e.y>GY-90))tot+=hit(own,e,d,kb,st,s||{fx},{})||0;return tot}
function koChk(a,e){if(e.hp<=0){e.hp=0;e.dead=1;e.f=sg(e.x-a.x)*-1;if(e.team===1&&a.team===0)G.kills++;G.sl=.7;SFX.ko();pt(e.x,e.y-20,e.c,30,400,.9);ring(e.x,e.y-20,120,'#fff',.5);G.fl=.5}}
/* ---------- energy + stun helpers ---------- */
const gain=(f,v)=>{if(f&&f.K&&f.hp>0&&f.em)f.en=Math.min(f.em,f.en+v*(f.eg||1))};
/* v21.10: every fighter pays the same KI to transform, whatever their max energy (fighters with less than 100 max energy are raised to 100 so they can always afford it) */
const TFC=100;
const cost=(f,k)=>Math.round(f.K[k]*(f.tf>0&&k!=='tx'?.8:1));
/* a landed hit that causes stun cancels whatever the victim was doing: wind-ups, queued move parts, dashes, boss telegraphs */
function interrupt(e){e.hq=0;if(e.cps)e.cps.t=0;e.as=0;e.dd=0;e.tele=0;e.lk=0;e.slam=0;e.kc=0;e.pt=9;
 for(const q of G.q)if(q.o===e)q.x=1;
 if(e.cp>0&&e.cst){e.cp=0;const b=Math.round(e.cst*.5);e.en=Math.min(e.em,e.en+b);pop(e.x,e.y-e.r-44,'CAST INTERRUPTED','#ff9a5a',13)}
 if(e.ai&&e.bf)for(const k in e.bf)e.bf[k]=0}
/* per-fighter punch impact: look follows the fighter's motif */
const IMP={sword:'slash',shard:'slash',moon:'slash',claws:'claw',stripes:'claw',flame:'fire',bolt:'zap',eye:'zap',wing:'feather',feather:'feather',spiral:'swirl',swirl:'swirl',waves:'wave',star:'star',rays:'star',cross:'star',hex:'pix',target:'pix',dots:'pix'};
function impact(a,e,o){const t=RS[a.di],k=IMP[t.motif]||'star',fin=o.fin,ps=o.ps|0,s=sg(e.x-a.x),x=e.x-s*e.r*.7,y=e.y-e.r*(ps===2&&!fin?1:.95),cc=a.tf>0?a.c2:(t.light||a.c2),mc=t.main||a.c;
 G.fx.push({k:'sp',x,y,c:cc,l:.22,m:.22,s:fin?66:ps===1?44:34});
 G.fx.push({k:'hl',x,y,c:cc,l:.2,m:.2,s:fin?96:62});
 pt(x,y,cc,fin?12:6,fin?380:250,.3);
 switch(k){
  case'slash':for(let i=0,n=fin?2:1;i<n;i++)G.fx.push({k:'sl',x,y,a:(s>0?-.7:.7)+ps*.5+i*1.5,c:mc,l:.26,m:.26});break;
  case'claw':for(let i=-1;i<=1;i++)G.fx.push({k:'sl',x:x+i*9,y:y+i*9,a:s>0?-.9:.9,c:mc,l:.26,m:.26});break;
  case'fire':pt(x,y,'#ff8a30',fin?14:8,300,.5);pt(x,y,'#ffd84a',5,200,.35);ring(x,y,fin?110:70,'#ff7a30',.3);break;
  case'zap':G.fx.push({k:'zp',x,y,c:mc,l:.24,m:.24,s:fin?84:54});if(fin)G.fx.push({k:'lt',x:e.x,l:.3,m:.3,c:mc});break;
  case'feather':pt(x,y,'#ffffff',fin?12:7,170,.8);pt(x,y,cc,5,150,.8);ring(x,y,60,cc,.3);break;
  case'swirl':ring(x,y,fin?100:64,mc,.36);ring(x,y,fin?58:34,'#fff',.28);break;
  case'wave':ring(x,y,fin?135:86,cc,.42);ring(x,y,fin?80:50,'#fff',.3);break;
  case'star':G.fx.push({k:'sp',x,y,c:'#fff',l:.3,m:.3,s:(fin?66:40)*1.5});pt(x,y,'#fff',6,320,.35);break;
  default:pt(x,y,mc,fin?12:7,300,.4);ring(x,y,fin?90:56,cc,.3)}
 if(fin){ring(x,y,150,cc,.4);G.fx.push({k:'cr',x:e.x,r:130,c:cc,l:.4,m:.4});pt(e.x,GY,'#ddd',8,180,.5)}
 const f0=k==='fire'?110:k==='zap'?1100:k==='wave'?170:k==='feather'?520:k==='slash'||k==='claw'?800:260;
 tone(f0+ps*40,fin?.16:.08,k==='wave'||k==='feather'?'sine':k==='zap'||k==='slash'?'sawtooth':'square',fin?.12:.08,-f0*.45)}
function hurt(a,e,d,kb,st,o={}){if(e.hp<=0||e.ic>0||G.over)return 0;if(e.ui&&window.BBGOKU&&BBGOKU.dodge(a,e,d,o))return 0;if(e.tf>0&&window.BBSAI&&BBSAI.counter&&BBSAI.counter(a,e,d,o))return 0;
if(window.BBMAH&&BBMAH.hit(a,e,d,o))return 0;/* v21.12 Mahoraga: Adaptation passive */
  if(o.dot){e.hp-=d;e.ht=.08;pop(e.x+(rn()-.5)*18,e.y-e.r-22,Math.max(1,Math.round(d)),o.col||'#ff9a40',13);koChk(a,e);return d}
  d*=a.dm*(a.tf>0?(window.BBSAI&&BBSAI.is(a)?2.1:1.5):1)*(a.bu&&a.bu.t>0?a.bu.rage:1)*(a.team===0?ST()*(1+Math.floor(S.done/6)*.06)/ST():1);
  if(e.cnt>0&&!o.nc&&a!==e&&a.hp!=null){const cs=e.cs||{},cc=cs.c||e.c2;e.cnt=0;e.lk=0;pop(e.x,e.y-82,'COUNTER!',cc,22);ring(e.x,e.y-e.r,120,cc,.4);G.fx.push({k:'sp',x:e.x,y:e.y-e.r,c:cc,l:.3,m:.3,s:84});SFX.big();G.hs=Math.max(G.hs,.1);hurt(e,a,Math.max(cs.d||12,d*(cs.mult||2)),cs.kb||700,.7,{nc:1,big:1});return 0}
  const fr=(a.x-e.x)*e.f>0;
 if(e.blk&&fr&&!o.pb){d*=.12;e.gd-=d*4+4;e.vx=sg(e.x-a.x)*kb*.25;pt(e.x+e.f*e.r,e.y-e.r,'#9ad8ff',5,150,.3);SFX.blk();gain(e,1.5);if(e.gd<=0){e.st=.9;e.blk=0;e.gd=40;interrupt(e);pop(e.x,e.y-70,'GUARD BREAK','#9ad8ff',16)}}
 else{if(e.tf>0&&e.a.id==='grd')d*=.5;d*=1-e.armor;if(e.bu&&e.bu.t>0)d*=1-e.bu.arm;e.xt=0;
  /* ---- hit-stun: every unblocked hit that stuns also interrupts. Light hits chain into combos with diminishing stun; a finisher or long combo grants a short wake-up window. Bosses use a poise bar. Ultimates have super armor. ---- */
  let stn=st*(a.tf>0&&a.a&&a.a.id==='bru'?1.8:1),brk=0;const hv=stn>=.6,sa=e.sa>0;
  if(e.boss){e.pz+=d;e.pzt=2.2;if(e.pz>=e.mh*.07){e.pz=0;stn=Math.max(stn,.55);brk=1}else stn*=.3}
  if(sa)stn=0;
  else if(!hv&&!brk){if(e.rs>0)stn=0;else if(e.st>0){e.cc++;stn*=Math.max(.45,1-.1*e.cc)}}
  if(stn>0){if(stn>=.15)interrupt(e);e.st=Math.max(e.st,stn);if(brk||e.cc>=7){e.rs=Math.max(e.rs,e.st+.4);e.cc=0}if(brk){pop(e.x,e.y-e.r-40,'STAGGERED','#ffe14a',16);ring(e.x,e.y-e.r,100,'#ffe14a',.35)}}
  if(!sa){e.vx=sg(e.x-a.x)*kb*(e.boss?.4:1)*(G.lowg?1.4:1);if(stn>.2&&!e.boss&&(!o.pu||o.fin))e.vy=-kb*.35;if(stn>0||o.pu){e.hl=.28;e.hd=sg(e.x-a.x)}}
  else d*=.85;
  e.hp-=d;e.ht=.15;
  gain(a,o.pu?(a.K?a.K.eh:3)*(o.fin?1.8:1):Math.min(1,d*.02));gain(e,Math.min(4,d*.25));
  if(a.tf>0&&a.a&&a.a.id==='trk')a.hp=Math.min(a.mh,a.hp+d*.25);
  if(o.pu)impact(a,e,o);else impactT(a,e,o.th,d)
  pop(e.x+(rn()-.5)*20,e.y-60,Math.round(d),d>20?'#ff5a5a':'#fff',d>20?26:18);
  G.sh=Math.max(G.sh,o.pu?(o.fin?9:o.ps===1?4:3):Math.min(14,d/2.5));G.hs=Math.max(G.hs,o.pu?(o.fin?.1:.05):d>20?.09:.04);
  if(!o.pu)d>20?SFX.big():SFX.hit();
  if(a.team===0){G.cm++;G.ctm=1.6;G.mc=Math.max(G.mc,G.cm);G.dmg+=d}
  koChk(a,e)}
  return d}
/* basic attack: jab -> cross -> finisher. Wind-up, strike frame, follow-through and recovery are animated from f.pt (see atkStyle) */
function strike(f){const T=f.tf>0,ps=f.cmb%3,fin=ps===2,rg=(62+(f.boss?14:0)+(fin?10:0))*(T?1.15:1);let h=0;
 if(f.pt>.4){f.pt=fin?.1:.08;f.as=Math.max(f.as,fin?.3:.24)}f.pk=ps;
 if(fin)G.fx.push({k:'arc',x:f.x+f.f*f.r*.5,y:f.y-f.r,d:f.f,c:f.c2,l:.2,m:.2,i:2,s:rg*1.1});
 for(const e of foes(f)){const dx=(e.x-f.x)*f.f;if(dx>-10&&dx<rg+e.r&&Math.abs(e.y-f.y)<64){if(hurt(f,e,[6.3,6.7,10][ps],[90,115,470][ps],[.34,.34,.7][ps],{pu:1,fin:fin?1:0,ps}))h++}}
 if(h){pt(f.x+f.f*(f.r+20),f.y-f.r,f.c2,3,120,.2)}else{pt(f.x+f.f*(f.r+24),f.y-f.r*.8,f.c2,2,100,.2);tone(fin?130:170,.07,'sine',.04,-60)}}
function noEn(f){if(f.ai||f.nt>0)return;f.nt=.4;f.ne=.6;pop(f.x,f.y-f.r-46,'NOT ENOUGH KI','#ff7a8a',15);tone(130,.14,'square',.07,-50)}
function beam(f,o){G.bm.push({o:f,t:o.dur,m:o.dur,w:o.w,len:o.len,d:o.d,c:o.c,tk:.05,fx:o.fx,kb:o.kb,sp:o});f.lk=o.dur;G.fx.push({k:'ring',x:f.x+f.f*f.r,y:f.y-f.r,r:90,c:o.c,l:.3,m:.3});G.sh=Math.max(G.sh,10);SFX.big()}
/* ---------- fighter kits: unique stats + canon moves (data: js/11-fighter-kits.js) ---------- */
const DEFK={hp:1,dm:1,sp:1,df:1,em:100,er:25,ep:1,eh:3.4,sx:26,ux:75,tx:70,r:28,ar:0,rl:'Fighter',tr:'B',pw:1,s:{k:'proj',nm:'Blast',n:1,d:12,sp:600,r:14,rg:[120,600]},u:{k:'proj',nm:'Burst',n:1,d:40,sp:700,r:40,rg:[100,600]}};
const LEGENDARY_IDS=['VEGETA','BROLY','BEERUS','MADARA','AIZEN','ESCANOR','ZORO'];
const KIT={};for(const t of RS){const k=typeof BBK!=='undefined'&&BBK[t.name];if(k){KIT[t.name]=k;t.pay=k.py==='F'?0:k.py;if(t.pay&&(t.pay!=='OP'||!t.coin)){t.coin=k.pc||t.coin;t.gem=k.pg||t.gem}t.pn=k.s.nm||t.pn;t.ex=Object.assign(t.ex||{},{nm:k.u.nm||(t.ex&&t.ex.nm)||t.pn})}}
for(const t of RS)if(LEGENDARY_IDS.includes(t.name)){t.pay='L';t.coin=Math.round((t.coin||3000)*1.6/100)*100;t.gem=Math.round((t.gem||150)*1.6/5)*5}
for(const t of RS){if(t.pay==='OP'){t.coin=Math.round((t.coin||3000)*2.5/100)*100;t.gem=Math.round((t.gem||150)*2.5/5)*5}else if(t.pay==='M'){t.coin=Math.max(30000,t.coin||0);t.gem=Math.max(1500,t.gem||0)}}/* v2.7.2: OP x2.5 price, Mythic floor 30000 coins / 1500 gems */
const kitOf=i=>KIT[RS[i].name]||DEFK;
/* ---------- ability visual themes: every move gets a look (projectile shape, beam style, impact, cast pose) from its name, kind and the fighter's motif ---------- */
const VTR=[['petal',/senbon/],['sand',/sand|coffin|burial/],['gold',/babylon|enuma/],['quake',/gura|quake|tremor|rumbling/],
 ['void',/erase|the world|tsukuyomi|kamui|omni-king|hand of truth|dimension|dark zone|time stop/],
 ['psy',/shinra|chibaku|psychic|100%|kaiten|compass|sphere of destruction|hakai|kurohitsugi|hado 90|heat dome/],
 ['fire',/fire|flame|katon|hiken|enkai|entei|funka|kazan|\bsun\b|blaze|inferno|flare|burning|incinerat|hinokami|rengoku|flambage|jambe|amaterasu|hell memories|ninth form|fifth form/],
 ['ice',/ice|frost|freez|ryusenka|hyoro|absolute zero|mahapadma|heaven-piercing|flashfreeze/],
 ['elec',/thunder|raijin|lightning|el thor|raigo|chidori|kirin|bagua|honoikazuchi|clap|relampago|megiddo|godspeed|shunko|black flash|whirlwind rush/],
 ['water',/water|nebula|slicer|dead calm/],
 ['spin',/rasen|drill|spiral|tengen|gatsuga|garoga|giga|kaiten/],
 ['wind',/wind|sky dragon|invisible air|troia|tornado/],
 ['dark',/dark|shadow|hollow|black|oscuras|release|hell|curse|purple|ruin|malevolent|divider|devour|gluttony|dragonslayer|berserker|dismantle|demon|origin|death tree|cursed/],
 ['blade',/sword|slash|scythe|kagura|battou|vorpal|wheel|requip|extermination|asura|santoryu|tora gari|nape|odm|ichibugin|starburst|dance|purgatory|kuzuryusen|spin slash|primary lotus/],
 ['bullet',/casull|shot|cannon|shotgun|gun|clay|c1|c4|knife|puppet|needle|spear|howitzer|gate|karura/],
 ['fist',/punch|smash|ora ora|ken\b|jajanken|lotus|palm|pistol|elephant|hyakuretsu|annihilation|divergent|whip|tail|chain|rush|kassatsu|satsu|jambe|zone|awakening/],
 ['ki',/kame|galick|flash|masenko|cero|beam|nova|supernova|eraser|omegastorm|love|grenade|spirit|bomb|burst|meteor|exclamation|regulus|metria|athena|hadoken|power impact|destruction|megiddo|explosion|pegasus/]];
const VTM={petal:'petal',sand:'sand',gold:'gold',quake:'quake',void:'void',psy:'psy',fire:'fire',ice:'ice',elec:'elec',water:'water',spin:'spin',wind:'wind',dark:'dark',blade:'blade',bullet:'bullet',fist:'fist',ki:'ki'};
const VTF={flame:'fire',bolt:'elec',eye:'elec',waves:'water',shard:'ice',wing:'wind',feather:'wind',moon:'blade',sword:'blade',claws:'blade',spiral:'spin',swirl:'spin',star:'ki',rays:'ki',cross:'ki',hex:'psy',target:'psy',dots:'psy',stripes:'fist'};
const VTO={GOKU:['ki','ki'],IGNIS:['fire','fire'],GLACIO:['ice','ice'],BLITZ:['elec','elec'],NULL:['psy','psy'],ATLAS:['fist','fist'],MIMIC:['blade','blade'],ZEPHYR:['elec','blade'],AKUMA:['ki','fist'],NYX:['dark','dark'],CHAOS:['sand','sand'],VALKYRIE:['blade','blade'],HOLLOW:['dark','dark'],REAPER:['fire','fire'],LUFFY:['fist','fist'],TESLA:['elec','elec'],TOXIN:['bullet','bullet'],BOMBER:['bullet','ki'],PRISM:['gold','ki'],TITAN:['quake','quake'],COMET:['fist','ki'],SAITAMA:['fist','fist'],RASEN:['spin','spin'],CROW:['fire','void'],SPIRAL:['spin','spin'],DUELIST:['blade','blade'],SPIRIT:['ki','ki'],ZENITH:['elec','elec'],BLOOM:['petal','petal'],COSMO:['ki','ki'],SERAPH:['psy','gold'],KITSUNE:['fist','dark'],GALE:['wind','wind'],MAGMA:['fire','fire'],FANG:['spin','spin'],GOLEM:['quake','quake'],VEGETA:['ki','ki'],MEGUMIN:['fire','fire'],ESCANOR:['fire','fire'],EDWARD:['quake','gold'],JOTARO:['fist','void'],DIO:['bullet','void'],SASUKE:['fire','elec'],ZORO:['blade','blade'],KENSHIRO:['fist','fist'],GILGAMESH:['gold','gold'],RENGOKU:['fire','fire'],FRIEZA:['ki','ki'],SABER:['wind','gold'],ACE:['fire','fire'],TOJI:['fist','blade'],ITADORI:['fist','elec'],BAKUGO:['bullet','fire'],ALLMIGHT:['fist','fist'],MIKASA:['blade','blade'],BROLY:['ki','ki'],NEJI:['psy','fist'],MADARA:['fire','fire'],ASTA:['dark','dark'],BEERUS:['psy','psy'],LEE:['fist','fist'],TOSHIRO:['ice','ice'],SANJI:['fire','fire'],GIYU:['water','water'],YUTA:['ki','void'],MEGUMI:['dark','dark'],SHOTO:['ice','ice'],AKAZA:['psy','fist'],PICCOLO:['ki','ki'],AIZEN:['void','dark'],TRUNKS:['ki','ki'],MOB:['psy','psy'],GOHAN:['ki','ki'],ZENO:['void','void'],'GOKU BLACK':['blade','ki'],ALUCARD:['bullet','dark'],ANOS:['dark','dark'],RIMURU:['dark','elec'],JIREN:['ki','ki'],GENOS:['fire','bullet'],ULQUIORRA:['dark','dark'],ESDEATH:['ice','ice'],YAMI:['dark','void'],WHITEBEARD:['quake','quake'],KAIDO:['elec','fire'],TANJIRO:['fire','fire'],LEVI:['blade','blade'],SUKUNA:['blade','void'],KAKASHI:['elec','void'],AQUA:['water','water'],PHANTOM:['wind','elec'],GRAVI:['psy','psy']};
Object.assign(VTO,{RONIN:['blade','blade'],CHRONOS:['void','void'],ASTRAEA:['elec','elec'],ECLIPSE:['fire','fire'],DRAKON:['fire','fire'],SPECTRA:['blade','blade'],TEMPEST:['elec','elec'],SOLARA:['gold','blade'],MAELSTROM:['water','water'],PRISM:['gold','gold']});
function vtOf(f,s,isU){if(!s)return'ki';if(s._vt)return s._vt;const nm=(s.nm||'').toLowerCase(),di=f&&f.di!=null?f.di:-1,n=di>=0?RS[di].name:'';let v=null;
 const o=VTO[n];if(o&&f){const K=KIT[n];if(K){if(K.s===s)v=o[0];else if(K.u===s||(K.u.seq&&K.u.seq.includes(s)))v=o[1]}}
 if(!v)for(const[t,re]of VTR)if(re.test(nm)){v=t;break}
 if(!v)v=s.cr?'blade':VTF[di>=0&&RS[di].motif]||(s.k==='beam'?'ki':'ki');
 return s._vt=v}
const VTP={fire:['#ff7a1f','#ffd84a'],ice:['#bfefff','#ffffff'],elec:['#ffe14a','#ffffff'],water:['#4ab8ff','#bfefff'],wind:['#d8fff0','#ffffff'],dark:['#7a3aff','#2a0a3a'],blade:['#e8f4ff','#ffffff'],petal:['#ffb0d0','#ffffff'],sand:['#c8a060','#e8d4a0'],gold:['#ffd84a','#fff2a0'],psy:['#c060ff','#ffffff'],fist:['#ffffff','#ffd84a'],ki:['#ffffff','#bfefff'],bullet:['#ffd84a','#ff7a30'],spin:['#7ad0ff','#ffffff'],void:['#ffffff','#7a3aff'],quake:['#c8a060','#ffffff']};
/* ===== v9.1 visuals: themed projectiles / beams / impacts / cast poses, and the transformation look ===== */
const pal=(t,i)=>VTP[t]?VTP[t][i]:'#fff';
function drawPJ(p){const o=p.own,vt=o&&p.sp?vtOf(o,p.sp):'ki',r=p.r,a=Math.atan2(p.vy,p.vx),t=G.t,c=p.c,hi=QL>1&&G.pj.length<12,sp=Math.hypot(p.vx,p.vy)||1;
 cx.save();cx.translate(p.x,p.y);cx.lineCap='round';cx.lineJoin='round';
 const tail=(col,al,w)=>{const tl=Math.min(r*5,sp*.07);cx.globalAlpha=al;cx.strokeStyle=col;cx.lineWidth=w;cx.beginPath();cx.moveTo(0,0);cx.lineTo(-p.vx/sp*tl,-p.vy/sp*tl);cx.stroke();cx.globalAlpha=1};
 if(hi){cx.shadowColor=vt==='dark'||vt==='void'?'#7a3aff':c;cx.shadowBlur=14}
 switch(vt){
 case'fire':for(let i=6;i>=0;i--){const q=i/6;cx.globalAlpha=1-q*.65;cx.fillStyle=i<2?'#fff':i<4?'#ffd84a':c;cx.beginPath();cx.arc(-Math.cos(a)*i*r*.5,-Math.sin(a)*i*r*.5-Math.sin(t*30+i*1.3)*r*.2,r*(1-q*.55),0,TAU);cx.fill()}break;
 case'ice':cx.rotate(a);tail(c,.0,1);cx.fillStyle='#e8fbff';cx.strokeStyle=c;cx.lineWidth=2.5;cx.beginPath();cx.moveTo(r*1.7,0);cx.lineTo(0,-r*.75);cx.lineTo(-r*1.3,0);cx.lineTo(0,r*.75);cx.closePath();cx.fill();cx.stroke();cx.strokeStyle='#fff';cx.lineWidth=1.5;cx.beginPath();cx.moveTo(-r*.9,0);cx.lineTo(r*1.3,0);cx.stroke();break;
 case'elec':tail(c,.4,r*1.2);cx.fillStyle=c;cx.beginPath();cx.arc(0,0,r*.75,0,TAU);cx.fill();cx.fillStyle='#fff';cx.beginPath();cx.arc(0,0,r*.4,0,TAU);cx.fill();cx.shadowBlur=0;for(let i=0;i<3;i++){const q=rn()*TAU;jag(0,0,Math.cos(q)*r*2,Math.sin(q)*r*2,3,r*.7,[['#fff',2],[c,1]])}break;
 case'water':tail(c,.35,r*1.4);cx.globalAlpha=.9;cx.fillStyle=c;cx.beginPath();cx.arc(0,0,r,0,TAU);cx.fill();cx.globalAlpha=.55;cx.fillStyle='#fff';cx.beginPath();cx.ellipse(-r*.3,-r*.3,r*.35,r*.22,-.6,0,TAU);cx.fill();cx.globalAlpha=.6;cx.strokeStyle='#fff';cx.lineWidth=2;cx.beginPath();cx.arc(0,0,r*1.25+Math.sin(t*14)*r*.1,0,TAU);cx.stroke();cx.fillStyle='#bfefff';for(let i=1;i<3;i++){cx.beginPath();cx.arc(-Math.cos(a)*r*i*1.4,-Math.sin(a)*r*i*1.4,r*.5/i,0,TAU);cx.fill()}cx.globalAlpha=1;break;
 case'wind':cx.rotate(a);for(let i=0;i<3;i++){cx.globalAlpha=1-i*.25;cx.strokeStyle=i?c:'#fff';cx.lineWidth=4-i;cx.beginPath();cx.arc(-i*r*.7,0,r*(1.1+i*.35),-1,1);cx.stroke()}cx.globalAlpha=1;break;
 case'dark':cx.globalAlpha=.4;cx.fillStyle='#7a3aff';cx.beginPath();cx.arc(0,0,r*1.5,0,TAU);cx.fill();cx.globalAlpha=1;cx.fillStyle='#10061a';cx.strokeStyle=c;cx.lineWidth=3;cx.beginPath();cx.arc(0,0,r,0,TAU);cx.fill();cx.stroke();cx.shadowBlur=0;cx.fillStyle=c;for(let i=0;i<3;i++){const q=t*8+i*2.1;cx.beginPath();cx.arc(Math.cos(q)*r*1.3,Math.sin(q)*r*1.3,r*.2,0,TAU);cx.fill()}break;
 case'blade':cx.rotate(a);cx.fillStyle='#fff';cx.beginPath();cx.arc(0,0,r*1.7,-1.25,1.25);cx.arc(-r*.7,0,r*1.6,1.1,-1.1,true);cx.closePath();cx.fill();cx.strokeStyle=c;cx.lineWidth=3;cx.stroke();break;
 case'petal':for(let i=0;i<6;i++){const q=t*10+i*1.05;cx.save();cx.translate(Math.cos(q)*r*1.1,Math.sin(q)*r*1.1);cx.rotate(q);cx.fillStyle=i%2?c:'#fff';cx.beginPath();cx.ellipse(0,0,r*.55,r*.25,0,0,TAU);cx.fill();cx.restore()}cx.fillStyle=c;cx.beginPath();cx.arc(0,0,r*.35,0,TAU);cx.fill();break;
 case'spin':tail(c,.4,r*1.2);cx.fillStyle=c;cx.beginPath();cx.arc(0,0,r,0,TAU);cx.fill();cx.strokeStyle='#fff';cx.lineWidth=2.5;for(let i=0;i<3;i++){cx.save();cx.rotate(t*18+i*1.05);cx.beginPath();cx.ellipse(0,0,r*1.3,r*.45,0,0,TAU);cx.stroke();cx.restore()}cx.fillStyle='#fff';cx.beginPath();cx.arc(0,0,r*.4,0,TAU);cx.fill();break;
 case'bullet':cx.rotate(a);cx.strokeStyle=c;cx.lineWidth=r*.9;cx.beginPath();cx.moveTo(-r*2.2,0);cx.lineTo(r*1.2,0);cx.stroke();cx.strokeStyle='#fff';cx.lineWidth=r*.35;cx.stroke();cx.fillStyle='#fff';cx.beginPath();cx.arc(r*1.3,0,r*.45,0,TAU);cx.fill();break;
 case'sand':for(let i=0;i<8;i++){cx.fillStyle=i%2?c:'#e8d4a0';const w=r*(.3+rn()*.35);cx.fillRect((rn()-.5)*r*2.4-w/2,(rn()-.5)*r*2.4-w/2,w,w)}break;
 case'gold':cx.rotate(a);cx.globalAlpha=.5;cx.strokeStyle='#ffd84a';cx.lineWidth=r*.9;cx.beginPath();cx.moveTo(-r*2.8,0);cx.lineTo(r*1.2,0);cx.stroke();cx.globalAlpha=1;cx.strokeStyle='#fff2a0';cx.lineWidth=r*.35;cx.beginPath();cx.moveTo(-r*2.6,0);cx.lineTo(r*1.2,0);cx.stroke();cx.fillStyle='#ffd84a';cx.strokeStyle='#fff';cx.lineWidth=2;cx.beginPath();cx.moveTo(r*2.2,0);cx.lineTo(r*1.1,-r*.55);cx.lineTo(r*1.1,r*.55);cx.closePath();cx.fill();cx.stroke();break;
 case'psy':for(let i=0;i<3;i++){const q=((t*3+i/3)%1);cx.globalAlpha=1-q;cx.strokeStyle=c;cx.lineWidth=3;cx.beginPath();cx.arc(0,0,r*(.5+q*1.2),0,TAU);cx.stroke()}cx.globalAlpha=1;cx.fillStyle='#1a0a2a';cx.strokeStyle='#fff';cx.lineWidth=2;cx.beginPath();cx.arc(0,0,r*.55,0,TAU);cx.fill();cx.stroke();break;
 case'fist':tail('#fff',.5,r*.5);cx.fillStyle=c;cx.strokeStyle='#15101a';cx.lineWidth=3;cx.beginPath();cx.arc(0,0,r,0,TAU);cx.fill();cx.stroke();cx.strokeStyle='#15101a';cx.lineWidth=2;for(let i=-1;i<=1;i++){cx.beginPath();cx.moveTo(Math.cos(a)*r*.3-Math.sin(a)*i*r*.5,Math.sin(a)*r*.3+Math.cos(a)*i*r*.5);cx.lineTo(Math.cos(a)*r*.9-Math.sin(a)*i*r*.5,Math.sin(a)*r*.9+Math.cos(a)*i*r*.5);cx.stroke()}break;
 case'void':cx.fillStyle='#050008';cx.strokeStyle='#fff';cx.lineWidth=3;cx.beginPath();cx.arc(0,0,r,0,TAU);cx.fill();cx.stroke();cx.strokeStyle='#7a3aff';cx.lineWidth=2;cx.beginPath();cx.arc(0,0,r*(1.25+Math.sin(t*12)*.1),t*6,t*6+4);cx.stroke();break;
 case'quake':cx.rotate(a);for(let i=0;i<2;i++){cx.strokeStyle=i?'#fff':c;cx.lineWidth=6-i*3;cx.beginPath();cx.arc(-i*r*.5,0,r*(1.3+i*.5),-.95,.95);cx.stroke()}break;
 default:tail(c,.45,r*1.8);cx.globalAlpha=.5;cx.strokeStyle=c;cx.lineWidth=3;cx.beginPath();cx.arc(0,0,r*(1.45+Math.sin(t*14)*.1),0,TAU);cx.stroke();cx.globalAlpha=1;cx.fillStyle=c;cx.beginPath();cx.arc(0,0,r,0,TAU);cx.fill();cx.shadowBlur=0;cx.fillStyle='#fff';cx.beginPath();cx.arc(0,0,r*.5,0,TAU);cx.fill()}
 cx.restore()}
function drawBeam(b){const o=b.o,e=Math.min(1,(b.m-b.t)/.12),L=b.len*e,d=o.f,x0=o.x+d*o.r*.8,y0=o.y-o.r,x1=x0+d*L,w=b.w*(1+Math.sin(G.t*60)*.1)*(b.t<.15?b.t/.15:1),vt=vtOf(o,b.sp),t=G.t,LL=Math.max(L,1);cx.lineCap='round';
 let ly=[[.3,2.1,b.c],[.9,1,b.c],[1,.42,'#fff']];
 if(vt==='fire')ly=[[.35,2.2,'#ff5a1f'],[.9,1.1,b.c],[1,.5,'#ffe9a0']];
 else if(vt==='dark'||vt==='void')ly=[[.4,2.2,b.c],[1,1.05,'#10061a'],[.9,.3,b.c]];
 else if(vt==='ice')ly=[[.3,2,'#bfefff'],[.95,.9,'#fff'],[1,.4,b.c]];
 else if(vt==='gold')ly=[[.35,2.2,'#ffd84a'],[.9,1,'#fff2a0'],[1,.4,'#fff']];
 for(const[a,m,c]of ly){cx.globalAlpha=a;cx.strokeStyle=c;cx.lineWidth=w*m;cx.beginPath();cx.moveTo(x0,y0);cx.lineTo(x1,y0);cx.stroke()}
 if(vt==='elec'){for(let i=0;i<2;i++)jag(x0,y0,x1,y0,Math.max(4,L/40|0),w*.9,[[b.c,3],['#fff',1.5]])}
 else if(vt==='water'||vt==='wind'){cx.globalAlpha=.9;cx.strokeStyle='#fff';cx.lineWidth=3;for(let k=-1;k<=1;k+=2){cx.beginPath();for(let x=0;x<=L;x+=12){const yy=y0+Math.sin(x*.05-t*25+k)*w*.5*k;x?cx.lineTo(x0+d*x,yy):cx.moveTo(x0,yy)}cx.stroke()}}
 else if(vt==='spin'){cx.strokeStyle='#fff';cx.lineWidth=3;cx.globalAlpha=.9;for(let x=0;x<L;x+=34){cx.beginPath();cx.ellipse(x0+d*x,y0,6,w*.55*Math.abs(Math.sin(x*.1-t*30))+3,0,0,TAU);cx.stroke()}}
 else if(vt==='ice'){cx.fillStyle='#fff';cx.globalAlpha=.9;for(let x=20;x<L;x+=46){cx.beginPath();cx.moveTo(x0+d*x,y0-w*.55);cx.lineTo(x0+d*(x+12),y0);cx.lineTo(x0+d*x,y0+w*.55);cx.closePath();cx.fill()}}
 else if(vt==='fire'){cx.globalAlpha=.85;for(let i=0;i<9;i++){const xx=(t*900+i*131)%LL,yy=y0+Math.sin(t*20+i)*w*.5;cx.fillStyle=i%2?'#ffd84a':'#ff7a1f';cx.beginPath();cx.arc(x0+d*xx,yy,w*.2,0,TAU);cx.fill()}}
 else if(vt==='dark'||vt==='void'||vt==='psy'){cx.globalAlpha=.85;cx.strokeStyle=b.c;cx.lineWidth=3;for(let i=0;i<6;i++){cx.beginPath();cx.arc(x0+d*((t*700+i*160)%LL),y0,w*.7,0,TAU);cx.stroke()}}
 else if(vt==='gold'){cx.globalAlpha=.8;cx.strokeStyle='#fff';cx.lineWidth=2;for(let k=-2;k<=2;k++){cx.beginPath();cx.moveTo(x0,y0+k*w*.28);cx.lineTo(x1,y0+k*w*.28);cx.stroke()}}
 cx.globalAlpha=1;cx.fillStyle='#fff';for(let i=0;i<8;i++){const xx=x0+d*((t*1600+i*137)%LL);cx.fillRect(xx,y0+(i%3-1)*w*.3,28,3)}
 for(const[rx,c]of[[.6,b.c],[.35,'#fff']]){cx.fillStyle=c;cx.globalAlpha=.9;cx.beginPath();cx.arc(x0,y0,w*rx,0,TAU);cx.fill()}cx.globalAlpha=.6;cx.fillStyle=b.c;cx.beginPath();cx.arc(x1,y0,w*.8,0,TAU);cx.fill();cx.globalAlpha=1}
function drawPil(e,h){const th=e.th;
 if(th==='ice'||th==='gold'||th==='bullet'){cx.fillStyle=th==='ice'?'#e8fbff':'#ffe9a0';cx.strokeStyle=e.c;cx.lineWidth=3;for(const[o,w,m]of[[-16,10,.7],[0,14,1],[16,10,.7]]){cx.beginPath();cx.moveTo(e.x+o-w,GY+4);cx.lineTo(e.x+o,GY-h*m);cx.lineTo(e.x+o+w,GY+4);cx.closePath();cx.fill();cx.stroke()}return 1}
 if(th==='fire'){const g=cx.createLinearGradient(0,GY,0,GY-h);g.addColorStop(0,'#ffd84a');g.addColorStop(.5,'#ff7a1f');g.addColorStop(1,'#ff7a1f00');cx.fillStyle=g;cx.beginPath();cx.moveTo(e.x-28,GY+4);cx.quadraticCurveTo(e.x-32,GY-h*.5,e.x+Math.sin(G.t*20)*8,GY-h);cx.quadraticCurveTo(e.x+32,GY-h*.5,e.x+28,GY+4);cx.fill();return 1}
 if(th==='elec'){jag(e.x,GY-h,e.x,GY,7,34,[[e.c,9],['#fff',3]]);return 1}
 if(th==='dark'||th==='void'||th==='psy'){cx.fillStyle='#10061a';cx.strokeStyle=e.c;cx.lineWidth=4;cx.beginPath();cx.moveTo(e.x-22,GY+4);cx.lineTo(e.x-8,GY-h);cx.lineTo(e.x+8,GY-h*.9);cx.lineTo(e.x+22,GY+4);cx.closePath();cx.fill();cx.stroke();return 1}
 if(th==='water'||th==='wind'){cx.fillStyle=e.c;cx.globalAlpha*=.8;cx.beginPath();cx.moveTo(e.x-24,GY+4);cx.quadraticCurveTo(e.x-30,GY-h*.6,e.x,GY-h);cx.quadraticCurveTo(e.x+30,GY-h*.6,e.x+24,GY+4);cx.fill();cx.strokeStyle='#fff';cx.lineWidth=2;cx.stroke();return 1}
 return 0}
function impactT(a,e,th,d){const x=e.x-sg(e.x-a.x)*e.r*.4,y=e.y-e.r,big=d>30,c=a.c2,sp=(col,sz)=>G.fx.push({k:'sp',x,y,c:col,l:.22,m:.22,s:sz});
 switch(th){
  case'fire':sp('#ff7a1f',big?64:40);pt(x,y,'#ff8a30',big?14:7,320,.5);pt(x,y,'#ffd84a',4,200,.4);break;
  case'ice':sp('#bfefff',big?60:38);pt(x,y,'#ffffff',big?12:7,300,.5);G.fx.push({k:'sl',x,y,a:.8,c:'#bfefff',l:.25,m:.25});G.fx.push({k:'sl',x,y,a:-.8,c:'#fff',l:.25,m:.25});break;
  case'elec':G.fx.push({k:'zp',x,y,c:'#ffe14a',l:.25,m:.25,s:big?86:56});pt(x,y,'#fff',5,300,.3);break;
  case'water':ring(x,y,big?100:60,'#4ab8ff',.35);pt(x,y,'#bfefff',big?12:7,260,.6);break;
  case'wind':G.fx.push({k:'sl',x,y,a:0,c:'#d8fff0',l:.25,m:.25});G.fx.push({k:'sl',x,y,a:.5,c:'#fff',l:.22,m:.22});pt(x,y,'#fff',5,260,.5);break;
  case'dark':ring(x,y,big?110:66,'#7a3aff',.4);pt(x,y,'#7a3aff',big?12:7,260,.5);pt(x,y,'#10061a',5,200,.5);break;
  case'blade':G.fx.push({k:'sl',x,y,a:-.7,c,l:.26,m:.26});if(big)G.fx.push({k:'sl',x,y,a:.7,c:'#fff',l:.26,m:.26});sp('#fff',34);break;
  case'petal':pt(x,y,'#ffb0d0',big?14:9,200,.8);pt(x,y,'#fff',5,160,.8);ring(x,y,56,'#ffb0d0',.3);break;
  case'sand':pt(x,y,'#c8a060',big?14:9,240,.6);pt(x,y,'#e8d4a0',5,200,.5);break;
  case'gold':sp('#ffd84a',big?70:44);ring(x,y,big?100:60,'#ffd84a',.35);break;
  case'psy':ring(x,y,big?130:80,'#c060ff',.4);ring(x,y,big?70:40,'#fff',.3);break;
  case'void':ring(x,y,big?120:70,'#fff',.4);pt(x,y,'#7a3aff',6,260,.4);break;
  case'fist':sp('#fff',big?72:46);G.fx.push({k:'hl',x,y,c:'#fff',l:.2,m:.2,s:big?100:64});pt(x,y,c,6,300,.3);break;
  case'bullet':sp('#ffd84a',big?50:30);pt(x,y,'#ffd84a',5,340,.25);break;
  case'quake':G.fx.push({k:'cr',x:e.x,r:big?170:110,c:'#c8a060',l:.4,m:.4});pt(e.x,GY,'#c8a060',8,200,.6);ring(x,y,70,'#fff',.3);break;
  default:pt(x,y,c,6+d/3|0,250);sp(c,d>20?52:30);if(big)ring(x,y,90,'#fff',.25)}}
/* cast pose: arms thrust, raised, rushing, flurrying or guarding depending on the move; hand count varies per fighter */
const POSE={beam:'fwd',proj:'fwd',blast:'fwd',bomb:'fwd',bind:'fwd',well:'fwd',stretch:'fwd',rain:'up',pillar:'up',bolt:'up',stop:'up',buff:'up',dash:'dash',rush:'dash',tele:'dash',leap:'dash',flurry:'flur',counter:'ctr'};
const poseK=s=>s.pose||POSE[s.k==='seq'?(s.seq[0]&&s.seq[0].k):s.k]||'fwd';
/* v15.2 CANON ORB GATE: the glowing hand orb / charge orb is only drawn for fighters whose anime move really is a held energy ball or ki beam
   (Dragon Ball ki users, Hadoken, Gojo's Blue/Purple, Rasengan, Spirit Gun, Cero, Genos' cannon, Cruel Sun...). Everyone else casts with bare hands/weapons and relies on their own signature effect. */
const ORBK=new Set(['GOKU','VEGETA','GOHAN','TRUNKS','PICCOLO','FRIEZA','BROLY','GOKU BLACK','BEERUS','AKUMA','SPIRIT','GENOS','ULQUIORRA','NULL','RASEN','ESCANOR']);
const KISG=new Set(['galick','deathBeam','masenko','burning','helixBeam','hadoken','spiritGun','eraserCannon','hakai','cannon','ceroOscuras','blueOrb','rasengan','cruelSun']);
const orbOK=(f,s)=>{if(!s||s.orb===false)return false;if(s.orb===true||f.boss)return true;const n=f.di!=null&&RS[f.di]?RS[f.di].name:'';if(n==='HOLLOW')return s.k==='beam';if(!ORBK.has(n))return false;if(s.k==='sig')return KISG.has(s.sg);return /^(beam|proj|blast|bomb|well)$/.test(s.k)};
function setPose(f,s){f._ps=((f._ps|0)+1)%2;const d=Math.max(.45,Math.min(1.8,f.lk+.15)),sx=s.k==='seq'&&s.seq[0]?s.seq[0]:s;f.cps={k:poseK(s),t:d,m:d,c:s.c||f.c2,th:vtOf(f,s),orb:orbOK(f,sx)}}
function castPose(f,r,d){const c=f.cps;if(!c||c.t<=0)return;if(window.BBMAH&&BBMAH.holding&&BBMAH.holding(f))return;/* v21.14: Mahoraga is holding the Sword of Extermination with both hands */if(c.k==='ui'&&window.BBGOKU&&BBGOKU.pose(cx,f,r,d))return;const p=1-c.t/c.m,t=RS[f.di],sk=t.skin||t.light||'#fff',col=c.c||pal(c.th,0),one=f.di%2===1,k=c.k,ch=Math.min(1,p/.45),th=Math.min(1,Math.max(0,(p-.4)/.2));
 const arm=()=>{};try{window.BBAN&&BBAN.cast&&BBAN.cast(cx,f,r,d,c,p)}catch(e){}
 const hand=(x,y,rr)=>{(f._ch||(f._ch=[])).push([x,y,rr])};
 const orb=(x,y,rr)=>{if(!c.orb)return;glow(x,y,rr*2,col);cx.fillStyle='#fff';cx.globalAlpha=.9;cx.beginPath();cx.arc(x,y,rr*.55,0,TAU);cx.fill();cx.globalAlpha=1};
 if(k==='fwd'){const hx=d*r*(.2+ch*.1+th*1.1),hy=r*.05;
  if(one){const ex=hx+d*r*.5*th;arm(d*r*.78,r*.38,ex,hy+r*.25,r*.28);hand(ex,hy+r*.25,r*.34);orb(ex+d*r*(.5+.4*th),hy+r*.25,r*(.3+.45*ch)*(1+th*.3))}
  else{arm(d*r*.78,r*.3,hx,hy,r*.26);arm(d*r*.6,r*.55,hx,hy+r*.5,r*.26);hand(hx,hy,r*.3);hand(hx,hy+r*.5,r*.3);orb(hx+d*r*(.5+.5*th),hy+r*.25,r*(.3+.5*ch)*(1+th*.35))}}
 else if(k==='up'){const hy=-r*(.95+.7*ch);hand(d*r*.42,hy,r*.32);hand(-d*r*.9,r*.35-th*r*.1,r*.28);orb(d*r*.42,hy-r*.55,r*(.3+.5*ch))}
 else if(k==='dash'){cx.globalAlpha=.6*(1-p);cx.strokeStyle=col;cx.lineWidth=3;for(let i=-1;i<=1;i++){cx.beginPath();cx.moveTo(-d*r*.9,i*r*.5);cx.lineTo(-d*r*(2.2+i*i*.3),i*r*.5);cx.stroke()}cx.globalAlpha=1;arm(d*r*.78,r*.38,d*r*1.5,r*.3,r*.3);hand(d*r*1.5,r*.3,r*.4)}
 else if(k==='flur'){/* ANIME BARRAGE: two fists piston straight out of fixed lanes (no orbiting), with after-images and speed lines */
  const w=G.t*13,lane=[-.02,.34];cx.save();for(let i=0;i<2;i++){const ph=Math.abs(Math.sin(w+i*Math.PI/2)),ex=ph*ph,hx=d*r*(.62+1.35*ex),hy=r*lane[i];
   for(let g=3;g>=1;g--){const u=Math.max(0,ex-g*.16);cx.globalAlpha=.18*ex*(4-g)/3;cx.fillStyle=col;cx.beginPath();cx.arc(d*r*(.62+1.35*u),hy,r*.27,0,TAU);cx.fill()}
   cx.globalAlpha=.55*ex;cx.strokeStyle='#fff';cx.lineWidth=2;cx.beginPath();cx.moveTo(hx-d*r*.5,hy-r*.12);cx.lineTo(hx-d*r*1.5,hy-r*.12);cx.moveTo(hx-d*r*.4,hy+r*.12);cx.lineTo(hx-d*r*1.2,hy+r*.12);cx.stroke();
   if(ex>.85){cx.globalAlpha=(ex-.85)*6;cx.fillStyle='#fff';cx.beginPath();for(let z=0;z<8;z++){const a=z*TAU/8,rr=z%2?r*.16:r*.42;cx.lineTo(hx+d*r*.35+Math.cos(a)*rr,hy+Math.sin(a)*rr)}cx.closePath();cx.fill()}
   hand(hx,hy,r*.3)}cx.restore();cx.globalAlpha=1}
 else if(k==='slash'){/* ANIME DRAW-CUT: both hands grip low behind the hip, then whip across the body in one arc, blade-light follows */
  const q=th>0?th:0,a0=d*(-.5-ch*.15),sw=ch<1?0:q,ang=-1.25+sw*2.5,gx=d*r*(.2+Math.cos(ang)*r*.0+.55*Math.sin(sw*Math.PI)),gy=r*(.45-.6*Math.sin(sw*Math.PI*.9));
  const hx=d*r*(ch<1?-.35+ch*.15:-.2+sw*1.5),hy=r*(ch<1?.55:.5-.9*Math.sin(sw*Math.PI));
  cx.save();if(sw>0){cx.globalAlpha=.8*(1-sw*.4);cx.strokeStyle=col;cx.lineWidth=r*.28;cx.lineCap='round';cx.beginPath();cx.arc(0,r*.1,r*2.1,d>0?-1.9+sw*2.5-.9:Math.PI+1.9-sw*2.5+.9,d>0?-1.9+sw*2.5:Math.PI+1.9-sw*2.5,d<0);cx.stroke();cx.globalAlpha=.9;cx.strokeStyle='#fff';cx.lineWidth=r*.09;cx.stroke()}cx.restore();
  hand(hx,hy,r*.3);hand(hx-d*r*.22,hy+r*.18,r*.28)}
 else if(k==='charge'){/* ki-gather: cupped hands low at the hip, pulsing, then pushed out */
  const pu=1+.12*Math.sin(G.t*30),hx=-d*r*(.15)+d*r*th*1.6,hy=r*(.5-th*.3);
  hand(hx,hy,r*.3*pu);hand(hx+d*r*.34,hy-r*.12,r*.3*pu);orb(hx+d*r*.7,hy-r*.05,r*(.35+.4*ch))}
 else if(k==='ctr'){arm(-r*.8,r*.4,d*r*.9,r*.3,r*.26);arm(r*.8,r*.4,d*r*.35,r*.3,r*.26);hand(d*r*.9,r*.3,r*.28);hand(d*r*.35,r*.3,r*.28)}}
/* transformation look: layered additive flame aura, energy mane behind the head, glowing eyes, rim light */
function aura(f,T,q=1){if(T&&f.ui&&window.BBGOKU){BBGOKU.aura(cx,f,q);return}if(T&&window.BBAN&&BBAN.aura&&!(window.BBSAI&&BBSAI.is&&BBSAI.is(f)&&BBSAI.active(f))&&BBAN.aura(cx,f,T,q))return;if(T&&window.BBSAI&&BBSAI.aura&&BBSAI.is(f)&&BBSAI.active(f)){BBSAI.aura(cx,f,q);return}const r=f.r,c0=T?f.c2:(f.boss?f.boss.c:f.c),c=/^#[0-9a-f]{6}$/i.test(c0)?c0:'#ffd84a',tt=G.t,hi=QL>1,pw=T?1:.5,n=hi?11:7;
 cx.save();
 if(hi){cx.globalAlpha=(T?.5:.28)*q;const g=cx.createRadialGradient(0,0,r*.5,0,0,r*2.6);g.addColorStop(0,H6(c)+'cc');g.addColorStop(1,H6(c)+'00');cx.fillStyle=g;cx.beginPath();cx.arc(0,0,r*2.6,0,TAU);cx.fill();cx.globalCompositeOperation='lighter'}
 else{cx.globalAlpha=(T?.22:.12)*q;cx.fillStyle=c;cx.beginPath();cx.arc(0,0,r*1.9,0,TAU);cx.fill()}
 for(let L=0;L<(QL?2:1);L++)for(let i=0;i<n;i++){const u=i/(n-1),ang=-Math.PI*(.97-.94*u),fl=.55+.45*Math.sin(tt*10+i*2.1+L*1.3),len=r*(.7+1.05*pw*fl)*(L?.62:1)*(1+Math.abs(Math.sin(ang))*.5),w=r*(L?.2:.34),cs=Math.cos(ang),sn=Math.sin(ang),bx=cs*r*.9,by=sn*r*.9,px=-sn,py=cs,tx=bx+cs*len+Math.sin(tt*6+i)*r*.1,ty=by+sn*len-r*.3*pw;
  cx.globalAlpha=Math.min(1,(L?.55:.42)*q*(T?1.15:.6));cx.fillStyle=L?'#ffffff':c;cx.beginPath();cx.moveTo(bx+px*w,by+py*w);cx.quadraticCurveTo(bx+px*w*1.3+cs*len*.5,by+py*w*1.3+sn*len*.5,tx,ty);cx.quadraticCurveTo(bx-px*w*1.3+cs*len*.5,by-py*w*1.3+sn*len*.5,bx-px*w,by-py*w);cx.closePath();cx.fill()}
 cx.restore();
 if(QL&&T&&rn()<.5*q){cx.globalAlpha=q;const a=rn()*TAU;jag(Math.cos(a)*r,Math.sin(a)*r,Math.cos(a+.4)*r*2,Math.sin(a+.4)*r*2,4,r*.5,[['#fff',2],[c,1]])}cx.globalAlpha=1}
function crown(f){const r=f.r,t=RS[f.di],fm=t.f2,c=f.c2,c2=(fm&&fm.hair)||f.tc||'#fff',tt=G.t,n=7,sw=-f.f*.3;
 cx.save();if(QL>1)cx.globalCompositeOperation='lighter';
 for(let L=0;L<2;L++){const sc=L?1:1.2;cx.beginPath();for(let i=0;i<=n;i++){const u=i/n,a0=-Math.PI*(.96-.92*u)+sw*.4;
   if(i)cx.lineTo(Math.cos(a0-.1)*r*.96,Math.sin(a0-.1)*r*.96);
   const tipR=r*(1.5+.45*Math.sin(tt*11+i*1.7)+(i===3?.35:0))*sc,a1=-Math.PI*(.96-.92*(u+.5/n))+sw;cx.lineTo(Math.cos(a1)*tipR,Math.sin(a1)*tipR-r*.1)}
  cx.closePath();cx.globalAlpha=L?.85:.45;cx.fillStyle=L?c2:c;cx.fill();if(L){cx.globalAlpha=.9;cx.strokeStyle='#fff';cx.lineWidth=2;cx.stroke()}}
 cx.restore();cx.globalAlpha=1}
const trailC=p=>{const o=p.own,vt=o&&p.sp?vtOf(o,p.sp):'ki',P=VTP[vt]||[p.c,p.c];return rn()<.4?p.c:P[rn()<.5?0:1]};

/* ---------- move engine ---------- */
const alive=f=>f.hp>0&&!G.over,OK=f=>alive(f)&&f.st<=0&&f.frz<=0;
function afx(e,x,own){if(!x||e.hp<=0||e.sa>0)return;if(x.frz)e.frz=Math.max(e.frz||0,e.boss?x.frz*.4:x.frz),e.frc=x.fc||'#bfefff';if(x.sl)e.sl=Math.max(e.sl||0,x.sl);if(x.bn){e.bn=Math.max(e.bn||0,x.bn);e.bc=x.bc||'#ff8a30';e.bo=own}}
function hit(f,e,d,kb,st,s,o){o=o||{};if(s&&!o.th)o.th=vtOf(f,s);const r=hurt(f,e,d,kb,st,o);if(r){if(s){if(s.fx)afx(e,s.fx,f);if(s.ls)f.hp=Math.min(f.mh,f.hp+r*s.ls);if(s.nul){e.en=0;pop(e.x,e.y-90,'METER DRAINED','#c8a0ff',16)}}}return r}
function PJ(f,a,s,m,ring){const dd=f.f,v=s.sp||600,r=s.r||14,ab=ring!=null;G.pj.push({x:ab?f.x:f.x+dd*f.r,y:s.gnd?GY-r:f.y-f.r+(s.y||0),vx:ab?Math.cos(ring)*v:Math.cos(a)*dd*v,vy:ab?Math.sin(ring)*v:Math.sin(a)*v,r,d:(s.d||10)*m,kb:s.kb||250,own:f,c:s.c||f.c2,l:s.l||2,pi:s.pi,hm:s.hm,cr:s.cr,g:s.g,h:new Set,st:s.st==null?.3:s.st,fx:s.fx,ex:s.ex,br:s.ex,ls:s.ls,fl:s.fl,sp:s})}
function cast(f,s,u){if(s&&(s.nm||u))f.cn=(u?'U:':'S:')+(s.nm||'');const n0=G.q.length;cast0(f,s,u);for(let i=n0;i<G.q.length;i++)G.q[i].o=f;if(u)f.sa=Math.max(f.sa,.9,Math.max(f.lk,f.dd,f.xt)+.25)}
function cast0(f,s,u){const T=f.tf>0,m=T?1.22:1;
 if(s.k==='seq'){let L=0;for(const p of s.seq)L=Math.max(L,(p.t||0)+(p.dur||0)+(p.dl||0));f.lk=Math.max(f.lk,Math.min(L,2.6)+.15);for(const p of s.seq)G.q.push({t:p.t||0,fn:()=>{if(alive(f)&&(f.st<=0||p.k==='buff'))run(f,p,m,T,u)}});return}
 run(f,s,m,T,u)}
function run(f,s,m,T,u){const d=f.f,tg=near(f),c=s.c||f.c2,dm=(s.d||0)*m,gp=s.gap||.1,hx=f.x+d*f.r,hy=f.y-f.r;
 switch(s.k){
 case'sig':{const H=window.BBSIG&&window.BBSIG.H[s.sg];if(H){H(f,s,m,T,u);if(s.fx27&&window.BBFX27)BBFX27(f,s)}else PJ(f,0,{sp:600,r:14,d:12},m);break}
 case'beam':{const ch=s.ch||.3,dur=s.dur||.5;f.lk=Math.max(f.lk,ch+dur);G.fx.push({k:'ch',o:f,l:ch,m:ch,c});G.q.push({t:ch,fn:()=>{if(alive(f)&&f.st<=0&&f.frz<=0)beam(f,{dur,w:s.w*(T?1.2:1),len:s.len||800,d:dm,c,fx:s.fx,kb:s.kb,st:s.st})}});break}
 case'proj':{const n0=s.n||1,n=Math.max(1,Math.round(n0*(T&&n0>1?1.25:1))),gap=s.gap||0,dl=s.ch||s.dl||0;f.lk=Math.max(f.lk,dl+(n-1)*gap+.18);if(dl)G.fx.push({k:'ch',o:f,l:dl,m:dl,c});
  for(let i=0;i<n;i++)G.q.push({t:dl+i*gap,fn:()=>{if(!OK(f))return;const b=s.a||0,sc=(i-(n-1)/2);let a=b;if(s.ring){PJ(f,0,s,m,TAU*i/n);return}
   if(gap){a=b+(rn()-.5)*(s.rnd||0)+sc*(s.spr||0)*.4}else{a=b+(n>1?sc*(s.spr||.2):0)+(s.rnd?(rn()-.5)*s.rnd:0)}PJ(f,a,s,m)}});break}
 case'rain':{const n=Math.round((s.n||8)*(T?1.2:1));f.lk=Math.max(f.lk,.3+n*gp*.35);G.fx.push({k:'ch',o:f,l:.25,m:.25,c});
  for(let i=0;i<n;i++)G.q.push({t:.2+i*gp,fn:()=>{if(G.over)return;const e=near(f),x=cl((e?e.x:f.x+d*220)+(rn()-.5)*(s.area||300),20,VW-20);G.pj.push({x,y:-30,vx:0,vy:s.sp||800,r:s.r||18,d:dm,kb:s.kb||300,own:f,c,l:2,h:new Set,st:.3,bomb:1,br:s.br||70,fx:s.fx,sp:s})}});break}
 case'pillar':{const n=Math.round((s.n||6)*(T?1.2:1)),step=s.step||65,w=s.w||44,org=s.dir==='foe'?(tg?tg.x:f.x+d*200):f.x;f.lk=Math.max(f.lk,.25+n*gp*.5);
  for(let i=1;i<=n;i++)G.q.push({t:(s.dl||0)+i*gp,fn:()=>{if(G.over)return;const ds=s.dir==='both'?[-1,1]:s.dir==='foe'?[0]:[d];for(const q of ds){const x=cl(s.dir==='foe'?org+(i%2?1:-1)*Math.ceil((i-1)/2)*step:org+q*i*step,15,VW-15);G.fx.push({k:'pil',x,l:.6,m:.6,c,s:s.h||100,th:vtOf(f,s)});for(const e of foes(f))if(Math.abs(e.x-x)<w+e.r*.4&&(s.air||e.y>GY-90))hit(f,e,dm,s.kb||400,s.st==null?.4:s.st,s,{pb:1});pt(x,GY,'#ddd',4,200,.4)}G.sh=Math.max(G.sh,s.shk||7)}});break}
 case'bolt':{const n=Math.round((s.n||3)*(T&&(s.n||3)>1?1.2:1)),gap=s.gap||.16,dl=s.dl||.2,x0=tg?tg.x:f.x+d*200;f.lk=Math.max(f.lk,.2+Math.min(n*gap*.4,1)+(s.dl||0));ring(x0,GY-4,60,c,dl+.1);
  for(let i=0;i<n;i++)G.q.push({t:dl+i*gap,fn:()=>{if(G.over)return;const tt=near(f),x=cl((tt?tt.x:x0)+(s.aim&&!i?0:(rn()-.5)*(s.area||130)),20,VW-20);G.fx.push({k:'lt',x,l:.3,m:.3,c});for(const e of foes(f))if(Math.abs(e.x-x)<(s.w||50))hit(f,e,dm,s.kb||300,s.st==null?.4:s.st,s,{pb:1});ring(x,GY-5,70,'#fff',.3);pt(x,GY-10,c,8,300);G.sh=Math.max(G.sh,s.shk||7);tone(900,.15,'sawtooth',.06,-500)}});break}
 case'rush':{const n=Math.round(s.n*(T?1.2:1)),gap=s.gap||.1,ld=s.ld||2,tt=n*gap+.25;f.lk=Math.max(f.lk,tt);f.xt=Math.max(f.xt,tt);f.ic=Math.max(f.ic,tt);
  for(let i=0;i<n;i++)G.q.push({t:i*gap,fn:()=>{if(G.over||f.hp<=0)return;const e=near(f);if(!e)return;const last=i===n-1;
   f.x=cl(s.close?e.x-(sg(e.x-f.x)||1)*55:e.x-sg(i%2?1:-1)*55,30,VW-30);f.f=sg(e.x-f.x)||f.f;hit(f,e,last?dm*ld:dm,last?(s.lkb||700):(s.kb||220),last?.9:.25,s,{pb:1});
   if(s.lt)G.fx.push({k:'lt',x:e.x,l:.25,m:.25,c});G.fx.push({k:'sl',x:e.x,y:e.y-e.r,a:i*1.3+.4,c,l:.22,m:.22});pt(f.x,f.y-20,c,5,220);if(last&&s.pil){G.fx.push({k:'pil',x:e.x,l:.6,m:.6,c,s:150,th:vtOf(f,s)});G.sh=Math.max(G.sh,10)}}});break}
 case'dash':{f.dd=s.dur||.4;f.dh=new Set;f.dsd=dm;f.dsp=s;f.vx=f.f*(s.sp||1000);f.xt=Math.max(f.xt,f.dd);f.lk=0;ring(f.x,f.y-f.r,60,c,.25);break}
 case'tele':{if(!tg)break;f.ic=Math.max(f.ic,s.ic||.3);f.lk=Math.max(f.lk,.4);ring(f.x,f.y-f.r,70,c,.25);pt(f.x,f.y-20,c,10,250,.4);const hits=s.hits||1;
  G.q.push({t:.12,fn:()=>{const e=near(f);if(!e||f.hp<=0||G.over)return;f.x=cl(s.beh?e.x-e.f*58:e.x-(sg(e.x-f.x)||1)*58,30,VW-30);f.f=sg(e.x-f.x)||f.f;pt(f.x,f.y-20,c,8,250,.3);
   for(let i=0;i<hits;i++)G.q.push({t:i*.11,fn:()=>{const e2=near(f);if(!e2||f.hp<=0||G.over)return;hit(f,e2,dm,s.kb||300,s.st==null?.5:s.st,s,{pb:1});if(s.lt)G.fx.push({k:'lt',x:e2.x,l:.25,m:.25,c});G.fx.push({k:'sl',x:e2.x,y:e2.y-e2.r,a:i*1.4-.5,c,l:.22,m:.22});if(s.big){G.sh=Math.max(G.sh,12);ring(e2.x,e2.y-e2.r,110,c,.35)}}})}});break}
 case'stretch':{const n=s.n||1,ch=s.ch||0;f.lk=Math.max(f.lk,ch+n*gp+.22);if(ch)G.fx.push({k:'ch',o:f,l:ch,m:ch,c});
  for(let i=0;i<n;i++)G.q.push({t:ch+i*gp,fn:()=>{if(!OK(f))return;const dd=f.f,L=s.len||300,y=f.y-f.r,w=s.w||40;G.fx.push({k:'fst',x:f.x+dd*f.r,y,d:dd,len:L,w,c,l:.28,m:.28,big:s.big,wave:s.wave});f.as=.2;
   for(const e of foes(f)){const dx=(e.x-f.x)*dd;if(dx>0&&dx<L+e.r&&Math.abs((e.y-e.r)-y)<w+e.r*.6)hit(f,e,dm,s.kb||400,s.st==null?.4:s.st,s,{pb:1})}G.sh=Math.max(G.sh,s.big?16:s.wave?10:5);if(s.wave)ring(f.x+dd*L*.6,GY-10,90,c,.35)}});break}
 case'flurry':{const n=Math.round(s.n*(T?1.2:1)),gap=s.gap||.06,rg=s.rng||95,ld=s.ld||1,tt=n*gap+.3;f.lk=Math.max(f.lk,tt);f.xt=Math.max(f.xt,tt);
  for(let i=0;i<n;i++)G.q.push({t:i*gap,fn:()=>{if(G.over||f.hp<=0||f.st>0)return;const e=near(f);if(!e)return;const dx=e.x-f.x;f.f=sg(dx)||f.f;f.flr={t:G.t,rt:performance.now(),x:e.x,y:e.y-e.r,er:e.r,i};if(/SAITAMA/.test(RS[f.di].name||'')){const gp=f.r+e.r+30;if(Math.abs(dx)>gp+14||Math.abs(dx)<gp-30)f.x=cl(e.x-sg(dx)*gp,f.r,VW-f.r)}else if(Math.abs(dx)>rg-10)f.x=cl(f.x+sg(dx)*Math.min(Math.abs(dx)-(rg-30),110),f.r,VW-f.r);
   const last=i===n-1;if(Math.abs(e.x-f.x)<rg+e.r&&Math.abs(e.y-f.y)<80){hit(f,e,last?dm*ld:dm,last?(s.lkb||600):(s.kb||90),last?.45:.07,s,{pb:last?1:0});G.fx.push({k:'sp',x:e.x+(rn()-.5)*34,y:e.y-e.r+(rn()-.5)*34,c,l:.15,m:.15,s:last?60:34});if(s.spin||i%4===0)G.fx.push({k:'sl',x:e.x,y:e.y-e.r,a:i*1.1,c,l:.15,m:.15});if(last)G.sh=Math.max(G.sh,10)}}});break}
 case'blast':{const dl=s.dl==null?.45:s.dl,self=s.at==='self',x0=self?f.x:(tg?tg.x:f.x+d*220);f.lk=Math.max(f.lk,Math.min(dl,.6)+.2);if(s.ic)f.ic=Math.max(f.ic,s.ic);
  G.fx.push({k:'ring',x:x0,y:GY-6,r:s.rad,c,l:Math.max(.15,dl),m:Math.max(.15,dl)});
  G.q.push({t:dl,fn:()=>{if(G.over||f.hp<=0)return;const x=self?f.x:x0,tot=nova(x,s.rad,dm,s.kb||600,s.st==null?.5:s.st,f,c,s.fx,s.air,s);if(s.ls)f.hp=Math.min(f.mh,f.hp+tot*s.ls);
   if(s.pil||s.rad>=180)G.fx.push({k:'pil',x,l:.7,m:.7,c,s:Math.min(280,s.rad*1.1),th:vtOf(f,s)});G.sh=Math.max(G.sh,s.rad>=250?18:10);if(s.rad>=250)G.fl=Math.max(G.fl,.55)}});break}
 case'bomb':{const ch=s.ch||.6,r=s.r||44;f.lk=Math.max(f.lk,ch+.25);
  if(s.mode==='drop'){G.fx.push({k:'ob',x:f.x,y:f.y-f.r-70-r*.3,r,c,l:ch||.05,m:ch||.05,t:1});G.q.push({t:ch,fn:()=>{if(G.over||f.hp<=0)return;const e=near(f),xx=cl(e?e.x:f.x+d*220,30,VW-30);G.pj.push({x:xx,y:-70,vx:0,vy:s.sp||520,r,d:dm,kb:s.kb||700,own:f,c,l:3,h:new Set,st:s.st==null?.8:s.st,bomb:1,br:s.br||150,fx:s.fx,sp:s,big:1})}})}
  else{G.fx.push({k:'ch',o:f,l:ch,m:ch,c});G.q.push({t:ch,fn:()=>{if(!OK(f))return;PJ(f,0,Object.assign({},s,{ex:s.br,d:s.d,pi:s.pi}),m)}})}break}
 case'bind':{const e=tg;if(!e)break;const dur=s.dur||1;f.lk=Math.max(f.lk,.5);e.frz=Math.max(e.frz||0,e.boss?dur*.4:dur);e.frc=c;G.fx.push({k:'bd',o:e,l:dur,m:dur,c});ring(e.x,e.y-e.r,100,c,.35);SFX.spc();
  G.q.push({t:dur,fn:()=>{if(G.over||e.hp<=0)return;hit(f,e,dm,s.kb||0,s.st||0,s,{pb:1});pt(e.x,e.y-e.r,c,20,300,.5);G.sh=Math.max(G.sh,8)}});break}
 case'stop':{const dur=s.dur||1.8,hits=Math.round((s.hits||0)*(T?1.2:1));f.lk=Math.max(f.lk,dur+.35);f.ic=Math.max(f.ic,dur+.25);G.tsT=dur;G.tsC=s.tint||'#222244';G.fl=Math.max(G.fl,.5);G.sh=Math.max(G.sh,10);
  for(const e of foes(f)){e.frz=Math.max(e.frz||0,e.boss?dur*.4:dur);e.frc=c}
  for(let i=0;i<hits;i++)G.q.push({t:.35+(dur-.5)*i/Math.max(1,hits),fn:()=>{const e=near(f);if(!e||f.hp<=0||G.over)return;f.x=cl(e.x-(i%2?1:-1)*55,30,VW-30);f.f=sg(e.x-f.x)||f.f;hit(f,e,dm,70,0,s,{pb:1});
   if(s.vis==='sl')G.fx.push({k:'sl',x:e.x+(rn()-.5)*40,y:e.y-e.r+(rn()-.5)*40,a:rn()*3,c,l:.22,m:.22});else if(s.vis==='lt')G.fx.push({k:'lt',x:e.x,l:.25,m:.25,c});else ring(e.x,e.y-e.r,70,c,.25);pt(e.x,e.y-e.r,c,4,220,.3)}});
  if(s.fd)G.q.push({t:dur,fn:()=>{const e=near(f);if(!e||f.hp<=0||G.over)return;f.x=cl(e.x-(sg(e.x-f.x)||1)*55,30,VW-30);hit(f,e,dm*s.fd,800,.9,s,{pb:1});G.fx.push({k:'sp',x:e.x,y:e.y-e.r,c,l:.4,m:.4,s:110});ring(e.x,e.y-e.r,160,c,.5);G.sh=Math.max(G.sh,14)}});break}
 case'well':{const dur=s.dur||1,tick=s.tick||.15,rad=s.rad||240,x0=s.at==='foe'?(tg?tg.x:f.x+d*200):s.at==='self'?f.x:cl(f.x+d*170,30,VW-30);f.lk=Math.max(f.lk,Math.min(dur,.7)+.1);
  G.fx.push({k:'ob',x:x0,y:GY-60,r:Math.min(60,rad*.25),c,l:dur,m:dur,t:2});ring(x0,GY-10,rad,c,.45);
  for(let i=1;i*tick<=dur+.001;i++)G.q.push({t:i*tick,fn:()=>{if(G.over)return;for(const e of foes(f)){const dx=x0-e.x;if(Math.abs(dx)<rad+e.r){if(dm>0)hit(f,e,dm,0,.14,s,{pb:1});else e.st=Math.max(e.st,.14);e.vx=sg(dx)*Math.min(s.pull||600,Math.abs(dx)*6)}}pt(x0+(rn()-.5)*rad,GY-30-rn()*60,c,2,60,.4)}});break}
 case'counter':{f.cnt=s.dur||.9;f.cs={d:dm,mult:s.mult||2,kb:s.kb||700,c};f.lk=Math.max(f.lk,f.cnt);ring(f.x,f.y-f.r,90,c,.3);break}
 case'buff':{f.bu={t:s.dur||5,rage:s.rage||1,haste:s.haste||1,arm:s.arm||0,c};if(s.heal){f.hp=Math.min(f.mh,f.hp+f.mh*s.heal);pop(f.x,f.y-100,'+'+Math.round(s.heal*100)+'% HP','#6aff9a',16)}G.fx.push({k:'pl',x:f.x,c,l:.5,m:.5});ring(f.x,f.y-f.r,130,c,.45);f.lk=Math.max(f.lk,.2);break}
 case'leap':{f.vy=-760;f.vx=f.f*230;f.slam=1;f.slS=Object.assign({},s,{d:dm});f.lk=0;pt(f.x,GY,'#ddd',8,160,.4);break}
 default:PJ(f,0,{sp:600,r:14,d:12},m)}}
function special(f){const K=f.K,s=K.s,c=cost(f,'sx');if(f.tf>0&&window.BBSAI&&BBSAI.is(f)&&BBSAI.stance){f.en=Math.max(0,f.en-c);f.cst=c;f.vx=0;f.lk=Math.max(f.lk||0,.5);SFX.spc();BBSAI.stance(f);return}f.en=Math.max(0,f.en-c);f.cr=.28;f.cp=.5;f.cst=c;f.as=.3;SFX.spc();if(s.nm)pop(f.x,f.y-f.r-38,s.nm.toUpperCase()+'!',s.c||f.c2,20);cast(f,s,0);setPose(f,s);if(f.tf>0&&window.BBSAI&&BBSAI.is(f)&&BBSAI.stance)BBSAI.stance(f)}
function ultimate(f){const u=f.K.u;f.en=Math.max(0,f.en-cost(f,'ux'));f.cr=.4;f.cp=0;G.cine={t:1.5,T0:1.5,f,n:((f.tf>0&&/SAITAMA/.test(f.name||''))?'SERIOUS TABLE FLIP':(u.nm||f.name)).toUpperCase(),k:'u'};SFX.ult()}
function ultGo(f){G.fl=.7;G.sh=20;cast(f,f.K.u,1);setPose(f,f.K.u);G.ulf=f;G.ut=7;G.ug=.4;f.sa=99}
function transform(f){f.en=Math.max(0,f.en-TFC);const fm=RS[f.di].f2;G.cine={t:1.7,T0:1.7,f,n:(fm&&(fm.txt||fm.disp))||'POWER UP!',k:'t'};SFX.tf();vib([40,40,80,80,120])}
function tfGo(f){const fm=RS[f.di].f2;G.fx.push({k:'pl',x:f.x,c:f.tc,l:.9,m:.9});
 if(fm&&!f.boss){f.c0=f.c;f.c20=f.c2;f.nm0=f.name;f.c=f.tm;f.c2=f.tc;f.name=fm.disp||f.name}
 f.tf=999;/* v21.9: transformations last until the match ends */if(window.BBGOKU)BBGOKU.on(f);f.hp=Math.min(f.mh,f.hp+f.mh*.25);gain(f,f.em*.15);G.fl=.9;G.sh=18;
 ring(f.x,f.y,300,f.c2,.8);ring(f.x,f.y,170,'#fff',.55);ring(f.x,GY,240,f.c2,.7);G.fx.push({k:'cr',x:f.x,r:260,c:f.c2,l:.8,m:.8});pt(f.x,f.y-20,f.c2,44,560,1);pt(f.x,GY,'#ccc',20,300,.9);pop(f.x,f.y-100,((fm&&fm.disp)||'POWER UP').split(' \u00b7 ').pop()+'!','#ffd84a',28);pop(f.x,f.y-68,'ALL STATS UP!','#ffffff',16);
 for(const e of foes(f)){e.vx=sg(e.x-f.x)*260;e.vy=-180}}
/* ---------- fighter update ---------- */
function upd(f,dt){const I=f.in,T=f.tf>0,gnd=f.y>=GY-.5;
 for(const k of TM)if(f[k]>0)f[k]=Math.max(0,f[k]-dt);
  if(f.dead){f.vx*=.95;f.vy+=1500*dt;f.y=Math.min(GY,f.y+f.vy*dt);f.x+=f.vx*dt;return}
  if(f.bn>0){f.bn-=dt;f.bq=(f.bq||0)-dt;if(f.bq<=0){f.bq=.5;hurt(f.bo||f,f,2*((f.bo&&f.bo.dm)||1),0,0,{dot:1,col:f.bc});if(G.pa.length<150)pt(f.x,f.y-f.r,f.bc||'#ff8a30',3,90,.3)}}
  if(f.bu&&f.bu.t>0){f.bu.t-=dt;if(rn()<.5&&G.pa.length<150)G.pa.push({x:f.x+(rn()-.5)*40,y:f.y-rn()*50,vx:(rn()-.5)*30,vy:-120-rn()*100,l:.5,m:.5,c:f.bu.c})}
 if(T){f.sp2=1.25;f.tf-=dt;if(f.tf<=0){f.tf=0;revert(f);pop(f.x,f.y-80,'POWER DOWN','#aaa',16)}if(rn()<.8&&G.pa.length<150)G.pa.push({x:f.x+(rn()-.5)*40,y:f.y-rn()*50,vx:(rn()-.5)*30,vy:-160-rn()*120,l:.5,m:.5,c:rn()<.3?'#fff':f.c2})}
 if(!f.boss&&!f.kc)f.en=Math.min(f.em,f.en+f.K.ep*(T?2:1)*dt);
 f.pt=Math.min(9,f.pt+dt);if(f.cps&&f.cps.t>0){f.cps.t-=dt;if(f.lk>0)f.cps.s=1;else if(f.cps.s||f.hp<=0||G.over)f.cps.t=0}if(f.st<=0)f.cc=0;if(f.pzt>0)f.pzt-=dt;else if(f.pz>0)f.pz=Math.max(0,f.pz-f.mh*.05*dt);f.ct-=dt;if(f.ct<=0)f.cmb=0;
 if(f.boss)bossAI(f,dt);else if(f.ai&&f.frz<=0){ai(f,dt);if(f.ai.smart&&window.BBX)BBX.think(f,dt)}
 const tp=!!I.trf;I.trf=0;
 const B=f.bf||(f.bf={atk:0,jmp:0,dod:0,spc:0,ult:0});for(const k in B){if(I[k]){B[k]=.16;I[k]=0}else if(B[k]>0)B[k]-=dt}
 const can0=f.st<=0&&!G.cine&&f.dd<=0&&f.lk<=0&&f.frz<=0;
 /* KI RECOVERY: hold to power up (Super Saiyan style aura) and refill ki. Never transforms. */
 const chg=!!(can0&&I.ki&&gnd&&!f.boss&&f.as<=0&&f.ac<=0&&!f.tele);
 if(chg){if(!f.kc){f.kc=1;pop(f.x,f.y-90,'KI RECOVERY','#ffe14a',16)}
  const was=f.en;f.en=Math.min(f.em,f.en+f.K.er*dt*(f.eg||1)*(T?1.15:1));
  if(was<f.em&&f.en>=f.em){pop(f.x,f.y-100,'KI MAX!','#ffe14a',22);ring(f.x,f.y-f.r,110,'#ffe14a',.5);SFX.ui()}
  f.kt=(f.kt||0)-dt;if(f.kt<=0){f.kt=.2;tone(150+f.en/f.em*400,.22,'sawtooth',.035,160);ring(f.x,GY-4,50+f.en/f.em*50,'#ffe14a',.45)}
  if(G.pa.length<150&&rn()<.9)G.pa.push({x:f.x+(rn()-.5)*f.r*2.2,y:f.y-rn()*f.r*.6,vx:(rn()-.5)*24,vy:-170-rn()*180,l:.6,m:.6,c:rn()<.35?'#fff':'#ffe14a'});
  G.sh=Math.max(G.sh,1.5+f.en/f.em*2)}
 else f.kc=0;
 f.kq=(f.kq||0)+((chg?1:0)-(f.kq||0))*Math.min(1,dt*7);
 const can=can0&&!chg,mxv=chg?0:I.mx;
 f.blk=can&&I.blk&&gnd&&f.dg<=0&&f.as<=0?1:0;if(!f.blk&&f.gd<40)f.gd=Math.min(40,f.gd+9*dt);
  if(f.frz>0)f.vx*=Math.pow(.0004,dt);else if(f.st<=0&&f.dd<=0&&f.dg<=0){if(!f.blk&&!f.tele&&f.lk<=0){const sp=235*f.sp*(T?1.2:1)*(f.sl>0?.55:1)*(f.bu&&f.bu.t>0?f.bu.haste:1);f.vx+=(mxv*sp-f.vx)*Math.min(1,dt*(gnd?(G.ice?3.5:14):5));if(mxv&&f.as<=0)f.f=sg(mxv)}else f.vx*=Math.pow(.01,dt)}
 else if(f.st>0)f.vx*=Math.pow(.05,dt);
 if(can&&B.jmp>0&&!f.blk){if(gnd){B.jmp=0;f.vy=-(G.lowg?560:740);f.jm=1;SFX.jmp();pt(f.x,GY,'#fff',4,100,.25)}else if(T&&f.a.id==='spd'&&f.jm<2){B.jmp=0;f.vy=-680;f.jm=2;pt(f.x,f.y,f.c2,8,180,.3)}}
 if(can&&B.dod>0&&f.dc<=0){B.dod=0;ring(f.x,f.y-10,50,f.c2,.25);f.dg=.26;f.ic=.3;f.dc=.9;f.vx=(I.mx?sg(I.mx):f.f)*680;SFX.dg();pt(f.x,f.y-20,f.c2,6,120,.3)}
 if(can&&B.atk>0&&f.ac<=0&&!f.blk){B.atk=0;f.cmb=f.ct>0?f.cmb+1:0;f.ct=.7;const ps=f.cmb%3,fn=ps===2;f.ac=(T&&f.a.id==='spd'?.2:.32)+(fn?.16:0);f.as=fn?.3:.24;f.hq=fn?.1:.08;f.pt=0;f.pk=ps;f._pc=(f._pc|0)+1;f.pm=((ps===1)!==((f._pc&1)===1))?1:0;const tt=near(f),gx=tt?(tt.x-f.x)*f.f:-1;f.vx+=f.f*(gx>0&&gx<170?cl((gx-52)*13,70,720):90);if(fn)G.fx.push({k:'gh',x:f.x,y:f.y,f:f.f,r:f.r,c:f.c2,l:.2,m:.2});tone(200+ps*70,fn?.1:.06,'triangle',fn?.07:.045,fn?-90:60)}
 if(f.hq>0){f.hq-=dt;if(f.hq<=0)strike(f)}
 if(can&&B.spc>0&&f.cr<=0&&!f.blk&&!f.boss){B.spc=0;if(f.en>=cost(f,'sx'))special(f);else noEn(f)}
 if(can&&B.ult>0&&f.cr<=0&&!f.boss){B.ult=0;if(f.en>=cost(f,'ux'))ultimate(f);else noEn(f)}
 if(tp&&can0&&!T&&!f.boss){if(f.en>=TFC){f.kc=0;f.kq=0;transform(f)}else noEn(f)}
 if(f.dd>0){f.dd-=dt;for(const e of foes(f))if(!f.dh.has(e)&&Math.abs(e.x-f.x)<f.r+e.r&&Math.abs(e.y-f.y)<55){f.dh.add(e);const q=f.dsp;hit(f,e,f.dsd,q&&q.kb||520,q&&q.st!=null?q.st:.5,q,{})}if(G.pa.length<150)pt(f.x+f.f*f.r,f.y-f.r,(f.dsp&&f.dsp.c)||f.c2,2,200,.2)}
 f.vy+=(G.lowg?900:1800)*dt;f.x+=f.vx*dt;f.y+=f.vy*dt;
 if(f.y>=GY){if(f.vy>250&&f.slam){f.slam=0;const q=f.slS;q?nova(f.x,q.rad||190,q.d,q.kb||700,q.st||.7,f,q.c||f.c,q.fx,1,q):nova(f.x,200,20*(f.ph?1.3:1),600,.7,f,f.c);f.slS=null;G.sh=14;SFX.big()}if(f.vy>420)pt(f.x,GY,'#e8e8e8',6,110,.35);f.y=GY;f.vy=0;f.jm=0}
 f.x=cl(f.x,f.r,VW-f.r);if((f.dg>0||f.dd>0||f.xt>0||(T&&Math.abs(f.vx)>260))&&G.fx.length<40&&(f.gk=(f.gk||0)-dt)<=0){f.gk=.035;G.fx.push({k:'gh',x:f.x,y:f.y,f:f.f,r:f.r,c:f.c2,l:.22,m:.22})}}
function ai(f,dt){const t=near(f),I=f.in,A=f.ai,K=f.K;if(!t){I.mx=0;I.ki=0;return}
 const dx=t.x-f.x,ad=Math.abs(dx),T=f.tf>0;f.at-=dt;
 /* a stunned or frozen fighter cannot act: drop every input and buffered press so nothing fires the moment the stun ends */
 if(f.st>0||f.frz>0){I.mx=0;f.mx=0;I.ki=0;I.blk=0;I.atk=I.spc=I.ult=I.jmp=I.dod=I.trf=0;if(f.bf)for(const k in f.bf)f.bf[k]=0;return}
 if(f.bk>0)I.blk=1;else I.blk=0;
 if(f.as<=0&&!f.blk)f.f=dx>0?1:-1;
 /* ---- energy planning: charge KI / transform only when there is a real need ---- */
 const sxC=cost(f,'sx'),uxC=cost(f,'ux'),hpR=f.hp/f.mh,tR=t.hp/t.mh;
 if(f.sv==null){f.sv=rn()<A.a*.55;f.kw=2.5+rn()*3}/* "savers" hold energy for their ultimate */
 const wantTf=!f.boss&&A.tf&&!T&&(hpR<.5||(t.tf>0&&hpR<.85)||(hpR<tR-.22&&hpR<.72));
 const goal=f.boss?0:wantTf?TFC:f.en<sxC?sxC+3:(f.sv&&tR>.3&&tR<.9&&f.en<uxC)?uxC:0;
 const inc=G.pj.some(p=>p.own.team!==f.team&&Math.abs(p.x-f.x)<360&&(p.bomb||p.vx*(f.x-p.x)>0));
 const busy=t.as>0||t.lk>0||t.dd>0||t.tele>0||t.cnt>0;
 const danger=inc||ad<165||(busy&&ad<340),safe=!inc&&!busy&&(ad>245||t.st>.35||t.frz>.35);
 f.kw-=dt;if(I.ki){f.kcT-=dt;const end=goal<=0||f.en>=goal||f.kcT<=0;if(danger||end){I.ki=0;if(end&&!wantTf)f.kw=2+rn()*2.5}}
 if(f.at<=0){f.at=.1+(1-A.a)*.35;const r=rn();
  {const rg=K.s.rg,rn_=f.a.id==='zon'&&f.en<sxC+6;f.mx=rn_?(ad>Math.min(rg[1]-90,320)?sg(dx):ad<Math.max(rg[0]+40,170)?-sg(dx):0):ad>85?sg(dx):ad<35&&r<.3?-sg(dx):0;if(r<.05&&ad>200)f.mx=-f.mx;}
  if(t.as>0&&ad<110){if(r<A.a*(f.a.id==='grd'?.85:.55))f.bk=.35;else if(r<A.a*.7&&f.dc<=0)I.dod=1}
  if(ad<72&&rn()<.45+A.a*.45)I.atk=1;
  if(wantTf&&f.en>=TFC)I.trf=1;
  else{const R=K.s.rg;
   if(f.en>=sxC&&ad>=R[0]&&ad<=R[1]&&(!wantTf||rn()<.25)&&(!f.sv||f.en>=sxC+uxC*.6||t.st>.25||hpR<.4||T)&&(K.s.k==='counter'?t.as>0&&rn()<.6:rn()<(f.a.id==='zon'||f.a.id==='trk'?.75:.45)))I.spc=1;
   if(f.en>=uxC&&ad<=K.u.rg[1]+60&&(r<.55||t.st>.2||t.frz>.2||hpR<.45))I.ult=1}
  if(!I.ki&&goal>0&&f.en<goal&&safe&&(wantTf||f.kw<=0)&&rn()<.5+A.a*.4){I.ki=1;f.kcT=5;f.mx=0}
  if((t.y<GY-40&&ad<120&&rn()<.3)||rn()<.03)I.jmp=1}
 I.mx=I.ki?0:f.mx}
function bossAI(f,dt){const t=near(f),B=f.boss,I=f.in;if(!t)return;if(f.frz>0){I.mx=0;return}ai(f,dt);I.spc=I.ult=I.trf=I.ki=0;
 if(B.k==='x'&&!f.ph&&f.hp<f.mh/2){f.ph=1;f.tf=999;pop(f.x,f.y-90,'PHASE 2','#ff2d55',28);ring(f.x,f.y,260,B.c,.7);G.sh=14;f.sp*=1.15}
 else if(!B.k&&!f.ph&&f.hp<f.mh/2){f.ph=1;f.sp*=1.15;pop(f.x,f.y-90,'ENRAGED','#ff5a5a',24);ring(f.x,f.y,200,B.c,.6)}
 if(f.tele>0){f.tele-=dt;if(f.tele<=0){const n0=G.q.length;bMove(f,t,f.bm);for(let i=n0;i<G.q.length;i++)G.q[i].o=f}}
 else if(f.st<=0&&f.dd<=0&&(f.bt-=dt)<=0){f.bm=B.mv[(rn()*B.mv.length)|0];f.tele=f.bm==='flurry'||f.bm==='tele'?.35:.6;f.bt=(f.ph?1.2:2)+rn()*1.2;f.mx=0;f.in.mx=0}}
function bMove(f,t,m){const ph=f.ph;f.f=sg(t.x-f.x);SFX.spc();
 if(m==='charge'){f.dd=.5;f.dh=new Set;f.dsd=16;f.vx=f.f*1000}
 else if(m==='slam'){f.vy=-780;f.slam=1;f.vx=sg(t.x-f.x)*Math.min(300,Math.abs(t.x-f.x))}
 else if(m==='fan'){const n=ph?7:5;for(let i=0;i<n;i++)P(f,(i-(n-1)/2)*.2,{sp:480,r:11,d:9,c:f.boss.c})}
 else if(m==='tele'){f.x=cl(t.x-t.f*70,30,VW-30);f.f=sg(t.x-f.x);pt(f.x,f.y-20,f.boss.c,16,300);f.cmb=2;f.hq=.08;f.ac=0}
 else if(m==='flurry'){for(let i=0;i<(ph?8:5);i++)G.q.push({t:i*.12,fn:()=>{if(f.hp>0&&!G.over){const e=near(f);if(!e)return;f.f=sg(e.x-f.x);f.vx=f.f*480;f.cmb=i;strike(f)}}})}
 else if(m==='rain'){for(let i=0;i<(ph?9:6);i++)G.q.push({t:i*.15,fn:()=>{if(!G.over)G.pj.push({x:cl(t.x+(rn()-.5)*320,20,VW-20),y:-30,vx:0,vy:700,r:20,d:10,kb:300,own:f,c:f.boss.c,l:2,h:new Set,st:.4,bomb:1})}})}
 else if(m==='orbs'){for(let i=0;i<2;i++)P(f,-.5-i*.4,{sp:330,r:15,d:11,hm:1,l:3,c:f.boss.c})}
 else if(m==='wave'){for(const d of[-1,1])G.pj.push({x:f.x,y:GY-20,vx:d*(ph?520:400),vy:0,r:20,d:12,kb:400,own:f,c:f.boss.c,l:2.5,h:new Set,st:.5})}}
/* ---------- world update ---------- */
function step(dt){
 if(G.cine){const c=G.cine;c.t-=dt;const k=1-c.t/c.T0;G.sh=Math.max(G.sh,c.k==='t'?3+k*9:2+k*5);if(G.pa.length<120&&rn()<.7)G.pa.push({x:c.f.x+(rn()-.5)*140*(.5+k),y:GY,vx:(rn()-.5)*40,vy:-120-rn()*220,l:.8,m:.8,c:rn()<.5?'#ddd':c.f.c2});if(c.t<=0){G.cine=null;c.k==='u'?ultGo(c.f):tfGo(c.f)}return}
 const U=G.ulf;if(U){G.ut-=dt;const busy=U.lk>0||U.dd>0||G.q.some(q=>q.o===U&&!q.x)||G.bm.some(b=>b.o===U)||G.pj.some(p=>p.own===U);if(busy)G.ug=.35;else G.ug-=dt;
  if(U.hp<=0||G.ut<=0||G.ug<=0){G.ulf=null;U.sa=.4}else{U.sa=99;G.tsC='#10102a';G.tsT=Math.max(G.tsT||0,.3);for(const e of G.fs)if(e!==U&&e.team!==U.team&&e.hp>0){e.frz=Math.max(e.frz,.15);e.dd=0;e.hq=0}}}
 try{window.BBSIG&&window.BBSIG.tick&&window.BBSIG.tick(dt)}catch(e){}
 if(G.tsT>0)G.tsT-=dt;G.t+=dt;for(let i=G.q.length-1;i>=0;i--){const q=G.q[i];if(!q)continue;if(q.x){G.q.splice(i,1);continue}if(U&&q.o!==U)continue;if((q.t-=dt)<=0){G.q.splice(i,1);const n0=G.q.length;q.fn();for(let j=n0;j<G.q.length;j++)if(!G.q[j].o)G.q[j].o=q.o}}
 if(G.ctm>0&&(G.ctm-=dt)<=0)G.cm=0;
 for(const f of G.fs)upd(f,dt);
 for(let i=G.bm.length-1;i>=0;i--){const b=G.bm[i],o=b.o;b.t-=dt;if(b.t<=0||o.hp<=0||o.st>0||o.frz>0){G.bm.splice(i,1);o.lk=0;continue}b.tk-=dt;if(b.tk<=0){b.tk=.1;G.sh=Math.max(G.sh,b.w>50?11:6);const L=b.len*Math.min(1,(b.m-b.t)/.12);for(const e of foes(o)){const dx=(e.x-o.x)*o.f;if(dx>0&&dx<L&&Math.abs((e.y-e.r)-(o.y-o.r))<b.w+e.r*.7)hit(o,e,b.d,b.kb||170,.15,b.sp)}}}
 if(HZC[G.ar]&&!U){const hc=HZC[G.ar];G.gt=(G.gt==null?3:G.gt)-dt;if(G.gt<=0){G.gt=4+rn()*2;const gx=60+rn()*(VW-120);G.ge=G.ge||{dm:1,tf:0,team:-1,x:0,f:1,en:0,ul:0,c2:hc};ring(gx,GY-4,50,hc,.8);G.q.push({t:.8,fn:()=>{if(G.over)return;G.fx.push({k:'pil',x:gx,l:.6,m:.6,c:hc,s:200});pt(gx,GY,hc,16,350,.6);G.sh=Math.max(G.sh,8);G.ge.x=gx;for(const e of G.fs)if(e.hp>0&&Math.abs(e.x-gx)<36&&e.y>GY-130)hurt(G.ge,e,e.team?7:10,520,.5,{pb:1})}})}}
 for(const a of G.fs)for(const b of G.fs)if(a<b&&a.hp>0&&b.hp>0&&Math.abs(a.y-b.y)<40){const d=b.x-a.x,m=a.r+b.r-10;if(Math.abs(d)<m){const p=(m-Math.abs(d))/2*(d<0?-1:1);a.x=cl(a.x-p,a.r,VW-a.r);b.x=cl(b.x+p,b.r,VW-b.r)}}
 for(let i=G.pj.length-1;i>=0;i--){const p=G.pj[i];if(U&&p.own!==U)continue;if(p.hm){const t=near(p.own);if(t){const a=Math.atan2(t.y-14-p.y,t.x-p.x),s=Math.hypot(p.vx,p.vy),c=Math.atan2(p.vy,p.vx);let d=a-c;while(d>Math.PI)d-=TAU;while(d<-Math.PI)d+=TAU;const n=c+cl(d,-3*dt,3*dt);p.vx=Math.cos(n)*s;p.vy=Math.sin(n)*s}}
  if(p.g)p.vy+=p.g*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.l-=dt;if(G.pa.length<150&&rn()<.6)G.pa.push({x:p.x,y:p.y,vx:0,vy:0,l:.25,m:.25,c:trailC(p)});
  for(const e of foes(p.own))if(!p.h.has(e)&&Math.hypot(e.x-p.x,(e.y-e.r)-p.y)<p.r+e.r*.85){p.h.add(e);if(p.bomb||p.ex){nova(p.x,p.br||70,p.d,p.kb,p.st,p.own,p.c,p.fx,1,p.sp);p.l=0;break}hit(p.own,e,p.d,p.kb,p.st,p.sp,{});if(!p.pi)p.l=0}
  if((p.bomb||(p.ex&&p.g))&&p.y>=GY-8){nova(p.x,p.br||70,p.d,p.kb,p.st,p.own,p.c,p.fx,0,p.sp);p.l=0}
  if(p.l<=0||p.x<-60||p.x>VW+60)G.pj.splice(i,1)}
 if(G.mod==='meteor'&&!U&&(G.mt-=dt)<=0){G.mt=1.1;const o=G.fs.find(f=>f.team===1);G.pj.push({x:30+rn()*(VW-60),y:-30,vx:0,vy:650,r:18,d:8,kb:300,own:o||G.fs[1],c:'#ff7a30',l:2,h:new Set,st:.3,bomb:1,hz:1})}
 const hz=G.pj.filter(p=>p.hz);// hazards hurt only hero-team via foes(own)
 G.hud=G.hud;
 if(G.mode==='camp'){const h=G.fs[0];if(G.x)return xStep(dt);
  if(G.tl&&(G.tl-=dt)<=0)return end(false,'TIME UP');
  if(h.hp<=0)return end(false,'DEFEATED');
  if(!G.fs.some(f=>f.team===1&&f.hp>0)&&!G.q.length)return end(true,'VICTORY')}
 else{if((G.tl-=dt)<=0){G.tl=0;const a=G.fs[0].hp/G.fs[0].mh,b=G.fs[1].hp/G.fs[1].mh;return end(a>b?0:b>a?1:-1,'TIME UP')}
  for(const f of G.fs)if(f.hp<=0)return end(f.team?0:1,'K.O.')}}
function end(w,why){if(G.over)return;G.over={w,why,t:1.2};for(const b of G.bm)b.t=Math.min(b.t,.12);for(const q of G.fs)if(q.cps)q.cps.t=0;if(w===true&&G.mode==='camp'){G.win=1}}
function finish(){if(G.mode==='bvb'&&window.BBX)return BBX.finish();if(G.x)return finishX();const o=G.over,w=o.w;let h,coin=0,gem=0;
 const wrap=(t,col,st,btn)=>`<div class="rsw"><div class="rsl"><div class="rs" style="color:${col}">${t}</div>${st}</div><div class="hr">${btn}</div></div>`;
 const rw=()=>coin||gem?`<br><b class="rwd">+${coin} &#x1FA99; &nbsp; +${gem} &#x1F48E;</b>`:'';
 if(G.mode==='camp'){const L=G.lv.L,hp=G.fs[0].hp/G.fs[0].mh,star=w?(hp>.7?3:hp>.35?2:1):0;
  if(w){const first=L>S.done,prev=S.stars[L]||0,ua=first&&L%6===0&&L<TOTAL;coin=Math.round((40+L*10)*(first?1:.5))+G.kills*6;gem=(G.lv.bs?(first?15:3):0)+(star===3&&prev<3?3:0)+(ua?10:0)+(L===TOTAL&&first?40:0);
   SFX.win();S.done=Math.max(S.done,L);S.stars[L]=Math.max(prev,star);
   h=wrap(L===TOTAL?'GAME COMPLETE':'VICTORY','#ffd84a',`<div class="stars">${stars(star)}</div><div class="st">${winLine(L,star)}<br>Level ${L} cleared<br>${Math.round(G.dmg)} damage · best combo ${G.mc}${ua?`<br>${AREAS[Math.floor(L/6)].n} unlocked · hero +10% power`:''}RWD</div>`,(L<TOTAL?`<button class="b m" data-a="next">${ic('play')}Next level</button>`:'')+`<button class="b" data-a="retry">${ic('redo')}Replay</button><button class="b" data-a="camp">${ic('list')}Levels</button>`)}
  else{coin=G.kills*4;SFX.lose();h=wrap(o.why==='K.O.'?'DEFEATED':o.why,'#ff5a7a',`<div class="st">${loseTip(G.lv)}<br>Level ${L} · best combo ${G.mc}RWD</div>`,`<button class="b m" data-a="retry">${ic('redo')}Retry</button><button class="b" data-a="camp">${ic('list')}Levels</button><button class="b" data-a="home">${ic('home')}Menu</button>`)}}
 else{const n=w===-1?'DRAW':w===0?G.fs[0].name+' WINS':G.fs[1].name+' WINS';w===0||w===1?SFX.win():SFX.lose();
  if(!G.loc){coin=w===0?[20,40,70][S.vs.df]:5;gem=w===0&&S.vs.df===2?1:0}
  h=wrap(n,'#ffd84a',`<div class="st">${o.why} · ${Math.round(G.dmg)} damage · best combo ${G.mc}RWD</div>`,`<button class="b m" data-a="retry">${ic('redo')}Rematch</button><button class="b" data-a="vs">${ic('vs')}Fighters</button><button class="b" data-a="home">${ic('home')}Menu</button>`)}
 S.coin+=coin;S.gem+=gem;save();stop();show(h.replace('RWD',rw()))}
/* ---------- rendering ---------- */
function mkBG(k){if(k>=5||AREAS[k].b!=null)return mkBG2(k);return mkBG1(k)}
function mkBG2(k){const kk=AREAS[k].b!=null?AREAS[k].b:k;const m2=w=>{const c=document.createElement('canvas');c.width=w;c.height=VH;return c},A=AREAS[k].a,sn=(a,i)=>{const x=Math.sin(a*127.1+i*311.7)*43758.5;return x-Math.floor(x)};
 const sky=m2(VW),far=m2(VW+240),near=m2(VW+400),gd=m2(VW),SG=sky.getContext('2d'),FG=far.getContext('2d'),NG=near.getContext('2d'),GG=gd.getContext('2d');
 const ridge=(g,w,base,amp,seed,c1,c2)=>{const gr=g.createLinearGradient(0,base-amp,0,base);gr.addColorStop(0,c1);gr.addColorStop(1,c2||c1);g.fillStyle=gr;g.beginPath();g.moveTo(0,GY);for(let x=0;x<=w;x+=14)g.lineTo(x,base-amp*(.35+.65*Math.abs(Math.sin(x*.009+seed)*.6+Math.sin(x*.023+seed*2)*.4))*(.7+.3*sn(seed,x/14)));g.lineTo(w,GY);g.fill()};
 const tri=(g,x,y,w,h,c)=>{g.fillStyle=c;g.beginPath();g.moveTo(x-w/2,y);g.lineTo(x,y-h);g.lineTo(x+w/2,y);g.fill()};
 const glow=(g,x,y,r,c)=>{const q=g.createRadialGradient(x,y,0,x,y,r);q.addColorStop(0,c);q.addColorStop(1,'#0000');g.fillStyle=q;g.fillRect(x-r,y-r,r*2,r*2)};
 const cloud=(g,x,y,s,c)=>{g.fillStyle=c;for(let j=0;j<4;j++){g.beginPath();g.ellipse(x+j*22*s,y+(j%2)*5*s,(34-j*3)*s,13*s,0,0,TAU);g.fill()}};
 const stars=(n,a)=>{SG.fillStyle='#fff';for(let i=0;i<n;i++){SG.globalAlpha=a*(.3+sn(1,i)*.6);SG.fillRect(sn(2,i)*VW,sn(3,i)*GY*.75,2,2)}SG.globalAlpha=1};
 const bolt=(g,x,y,c)=>{g.strokeStyle=c;g.lineWidth=3;g.beginPath();g.moveTo(x,y);for(let i=1;i<=6;i++)g.lineTo(x+(i%2?18:-14)+i*4,y+i*26);g.stroke()};
 let gr=SG.createLinearGradient(0,0,0,GY);gr.addColorStop(0,A[0]);gr.addColorStop(1,A[1]);SG.fillStyle=gr;SG.fillRect(0,0,VW,VH);
 if(kk===5){for(let i=0;i<9;i++)cloud(SG,-20+i*100,20+sn(4,i)*80,2.3,'#0e171fcc');bolt(SG,170,0,'#fff6b0');bolt(SG,560,10,'#fff6b0');
  ridge(FG,VW+240,GY-16,60,2.4,'#2e6078','#1a3a4a');ridge(FG,VW+240,GY,36,5.1,'#3a7690','#224a5c');FG.fillStyle='#d8dde0';FG.fillRect(560,GY-190,34,170);FG.fillStyle='#c0303a';for(let y=0;y<3;y++)FG.fillRect(560,GY-180+y*50,34,16);FG.fillStyle='#2a2e34';FG.fillRect(552,GY-200,50,12);glow(FG,577,GY-206,70,'#ffee60aa');
  for(let x=60;x<VW+400;x+=170){NG.fillStyle='#3a2a1e';NG.fillRect(x,GY-60,12,60);NG.fillRect(x+60,GY-48,10,48)}tri(NG,330,GY,150,70,'#1e262c');tri(NG,720,GY,190,95,'#222c33');
  GG.fillStyle=A[2];GG.fillRect(0,GY,VW,VH-GY);GG.fillStyle=A[3];GG.fillRect(0,GY,VW,6);GG.fillStyle='#0004';for(let x=0;x<VW;x+=46)GG.fillRect(x,GY+8,2,VH-GY)}
 else if(kk===6){glow(SG,600,70,160,'#fffbc0cc');SG.fillStyle='#fffbd0';SG.beginPath();SG.arc(600,70,30,0,TAU);SG.fill();cloud(SG,80,50,1.4,'#ffffffaa');cloud(SG,380,85,1.2,'#ffffff88');
  ridge(FG,VW+240,GY-50,150,3.3,'#5aa878','#2e7a4e');ridge(FG,VW+240,GY-18,90,6.9,'#3e8a5a','#245e3a');
  for(let x=20;x<VW+400;x+=64){const h=150+sn(6,x)*130;NG.fillStyle='#2f7a3a';NG.fillRect(x,GY-h,14,h);NG.fillStyle='#5ab860';for(let y=GY-h+30;y<GY;y+=48)NG.fillRect(x-1,y,16,4);NG.fillStyle='#4aa850';NG.beginPath();NG.ellipse(x+7,GY-h,26,8,.4,0,TAU);NG.fill()}
  GG.fillStyle=A[2];GG.fillRect(0,GY,VW,VH-GY);GG.fillStyle='#4aa850';GG.fillRect(0,GY,VW,8);GG.fillStyle='#1a4a2866';for(let x=0;x<VW;x+=30)GG.fillRect(x,GY+14,16,3);GG.fillStyle='#7ae080';for(let x=0;x<VW;x+=22)GG.fillRect(x,GY-4,3,6)}
 else if(kk===7){glow(SG,640,90,170,'#fffbd0cc');SG.fillStyle='#fffbe0';SG.beginPath();SG.arc(640,90,38,0,TAU);SG.fill();for(let i=0;i<7;i++)cloud(SG,10+i*125,40+sn(5,i)*100,1.7,'#ffffffcc');
  for(const[x,y,w]of[[110,150,160],[420,100,200],[700,190,150],[960,130,170]]){FG.fillStyle='#8aa0c0';FG.beginPath();FG.moveTo(x-w/2,y);FG.lineTo(x,y+w*.45);FG.lineTo(x+w/2,y);FG.fill();FG.fillStyle='#7ac060';FG.fillRect(x-w/2,y-8,w,10);FG.fillStyle='#e8eef8';for(let i=0;i<4;i++)FG.fillRect(x-w/2+14+i*(w-40)/3,y-52,10,46);FG.fillRect(x-w/2+6,y-60,w-12,8)}
  for(const x of[70,300,560,830]){NG.fillStyle='#f4f8ff';NG.fillRect(x,GY-170,26,170);NG.fillRect(x-10,GY-182,46,14);NG.fillRect(x-8,GY-14,42,14);NG.fillStyle='#c8d4e8';NG.fillRect(x+8,GY-165,4,160)}
  GG.fillStyle=A[2];GG.fillRect(0,GY,VW,VH-GY);GG.fillStyle='#fff';GG.fillRect(0,GY,VW,7);GG.fillStyle='#a8bcd866';for(let x=0;x<VW;x+=64)GG.fillRect(x,GY+10,34,2);GG.fillStyle='#ffd84a88';GG.fillRect(0,GY+7,VW,2)}
 else if(kk===8){stars(40,.7);glow(SG,200,100,170,'#ff4090aa');SG.fillStyle='#ffc0e0';SG.beginPath();SG.arc(200,100,46,0,TAU);SG.fill();SG.fillStyle='#d04090';SG.beginPath();SG.arc(214,92,40,0,TAU);SG.fill();
  ridge(FG,VW+240,GY-30,110,2.9,'#2a0e34','#14061e');for(const x of[140,380,620,860]){FG.fillStyle='#10061a';FG.fillRect(x,GY-150,30,150);tri(FG,x+15,GY-150,50,70,'#10061a');FG.fillStyle='#ff4090';FG.fillRect(x+11,GY-110,8,14)}
  for(const x of[60,260,520,760]){NG.strokeStyle='#0c0412';NG.lineWidth=7;NG.beginPath();NG.moveTo(x,GY);NG.lineTo(x+4,GY-90);NG.lineTo(x-26,GY-150);NG.moveTo(x+4,GY-90);NG.lineTo(x+34,GY-140);NG.stroke()}for(let x=140;x<VW+400;x+=130){NG.fillStyle='#2a2036';NG.fillRect(x,GY-36,24,36);NG.beginPath();NG.arc(x+12,GY-36,12,Math.PI,0);NG.fill()}
  GG.fillStyle=A[2];GG.fillRect(0,GY,VW,VH-GY);GG.fillStyle=A[3];GG.fillRect(0,GY,VW,5);GG.strokeStyle='#ff409066';GG.lineWidth=2;for(let x=20;x<VW;x+=90){GG.beginPath();GG.moveTo(x,GY+6);GG.lineTo(x+16,GY+24);GG.lineTo(x+6,GY+44);GG.stroke()}}
 else{stars(110,1);glow(SG,400,120,260,'#7a4aff55');SG.strokeStyle='#ffd84a88';SG.lineWidth=3;SG.beginPath();SG.ellipse(400,120,230,34,-.15,0,TAU);SG.stroke();SG.fillStyle='#ffd84a';SG.beginPath();SG.arc(400,120,26,0,TAU);SG.fill();glow(SG,400,120,90,'#fff8c0cc');
  for(const[x,y,w]of[[110,160,110],[330,200,90],[560,150,120],[790,190,100]]){FG.fillStyle='#3a2a6a';FG.beginPath();FG.ellipse(x,y,w/2,10,0,0,TAU);FG.fill();FG.beginPath();FG.moveTo(x-w/2,y);FG.lineTo(x,y+w*.5);FG.lineTo(x+w/2,y);FG.fill()}
  for(const x of[60,250,640,830]){NG.fillStyle='#2a1c50';NG.fillRect(x,GY-200,34,200);NG.fillStyle='#ffd84a';NG.fillRect(x-6,GY-208,46,10);NG.fillRect(x-6,GY-12,46,12);NG.fillRect(x+15,GY-190,4,170)}
  NG.fillStyle='#ffd84a';NG.fillRect(350,GY-64,180,64);NG.fillRect(380,GY-120,120,56);NG.fillRect(406,GY-190,68,70);NG.fillStyle='#3a2a6a';NG.fillRect(414,GY-170,52,50);
  GG.fillStyle=A[2];GG.fillRect(0,GY,VW,VH-GY);GG.fillStyle=A[3];GG.fillRect(0,GY,VW,6);GG.strokeStyle='#ffd84a66';GG.lineWidth=2;for(let x=0;x<VW;x+=80){GG.beginPath();GG.moveTo(x,GY+6);GG.lineTo(x-30,VH);GG.stroke()}GG.fillStyle='#ffd84a22';GG.fillRect(0,GY+6,VW,VH-GY)}
 return{sky,far,near,gd}}
function mkBG1(k){const m2=(w)=>{const c=document.createElement('canvas');c.width=w;c.height=VH;return c},A=AREAS[k].a,sn=(a,i)=>{const x=Math.sin(a*127.1+i*311.7)*43758.5;return x-Math.floor(x)};
 const sky=m2(VW),far=m2(VW+240),near=m2(VW+400),gd=m2(VW),SG=sky.getContext('2d'),FG=far.getContext('2d'),NG=near.getContext('2d'),GG=gd.getContext('2d');
 const ridge=(g,w,base,amp,seed,c1,c2)=>{const gr=g.createLinearGradient(0,base-amp,0,base);gr.addColorStop(0,c1);gr.addColorStop(1,c2||c1);g.fillStyle=gr;g.beginPath();g.moveTo(0,GY);for(let x=0;x<=w;x+=14)g.lineTo(x,base-amp*(.35+.65*Math.abs(Math.sin(x*.009+seed)*.6+Math.sin(x*.023+seed*2)*.4))*(.7+.3*sn(seed,x/14)));g.lineTo(w,GY);g.fill()};
 const tri=(g,x,y,w,h,c)=>{g.fillStyle=c;g.beginPath();g.moveTo(x-w/2,y);g.lineTo(x,y-h);g.lineTo(x+w/2,y);g.fill()};
 const glow=(g,x,y,r,c)=>{const q=g.createRadialGradient(x,y,0,x,y,r);q.addColorStop(0,c);q.addColorStop(1,'#0000');g.fillStyle=q;g.fillRect(x-r,y-r,r*2,r*2)};
 let gr=SG.createLinearGradient(0,0,0,GY);gr.addColorStop(0,A[0]);gr.addColorStop(1,A[1]);SG.fillStyle=gr;SG.fillRect(0,0,VW,VH);
 if(k>=2){SG.fillStyle='#fff';for(let i=0;i<(k===2?30:80);i++){SG.globalAlpha=.3+sn(1,i)*.6;SG.fillRect(sn(2,i)*VW,sn(3,i)*GY*.7,2,2)}SG.globalAlpha=1}
 if(k===2){for(let b=0;b<3;b++){const g2=SG.createLinearGradient(0,40,0,170);g2.addColorStop(0,'#0000');g2.addColorStop(.5,['#5affb0aa','#7a8affaa','#b06bffaa'][b]);g2.addColorStop(1,'#0000');SG.fillStyle=g2;SG.beginPath();SG.moveTo(0,60+b*25);for(let x=0;x<=VW;x+=20)SG.lineTo(x,60+b*25+Math.sin(x*.012+b*2)*26);SG.lineTo(VW,200+b*25);SG.lineTo(0,200+b*25);SG.fill()}}
 glow(SG,k===4?190:620,k===4?110:85,k===1?170:110,k===3?'#ff8a3a':k===4?'#a070ff88':'#fff8c0cc');SG.fillStyle=k===1?'#fff0b8':k===3?'#ff9a4a':k===4?'#4a2a7a':k===2?'#f4fbff':'#fff7c0';SG.beginPath();SG.arc(k===4?190:620,k===4?110:85,k===1?62:k===4?52:34,0,TAU);SG.fill();
 if(k===4){SG.strokeStyle='#d8b0ff';SG.lineWidth=5;SG.beginPath();SG.ellipse(190,110,92,18,-.35,0,TAU);SG.stroke()}
 if(k<2){SG.fillStyle='#ffffffcc';for(let i=0;i<6;i++){const x=60+i*140+sn(4,i)*40,y=40+sn(5,i)*70;for(let j=0;j<4;j++){SG.beginPath();SG.ellipse(x+j*22,y+(j%2)*5,34-j*3,13,0,0,TAU);SG.fill()}}}
 if(k===0){ridge(FG,VW+240,GY-70,150,1.3,'#8fb4d0','#6a96b0');ridge(FG,VW+240,GY-30,80,4.1,'#5a9a6a','#3f7a4a')}
 if(k===1){ridge(FG,VW+240,GY-40,70,2.2,'#e0954f','#c2763a');for(const[x,h]of[[140,110],[330,80],[520,140]])tri(FG,x+60,GY-30,h*1.5,h,'#b5683a');ridge(FG,VW+240,GY-10,50,5.5,'#cf8444','#b36a30')}
 if(k===2){ridge(FG,VW+240,GY-50,200,3,'#ffffff','#7aa6c8');ridge(FG,VW+240,GY-20,110,6.2,'#e8f4fb','#8ab6d4')}
 if(k===3){ridge(FG,VW+240,GY-30,100,2,'#3a1410','#1a0a08');tri(FG,420,GY-20,420,300,'#2a0e0c');glow(FG,420,GY-318,110,'#ff6a20');FG.fillStyle='#ff5a1f';FG.fillRect(396,GY-322,48,10);FG.strokeStyle='#ff7a30';FG.lineWidth=4;for(const d of[-1,1]){FG.beginPath();FG.moveTo(420+d*10,GY-310);FG.lineTo(420+d*60,GY-200);FG.lineTo(420+d*40,GY-100);FG.stroke()}FG.fillStyle='#3a2a28aa';for(let i=0;i<5;i++){FG.beginPath();FG.ellipse(420+i*18-30,GY-350-i*26,34+i*8,18,0,0,TAU);FG.fill()}}
 if(k===4){for(const[x,y,w]of[[130,140,120],[360,100,90],[600,170,140],[820,120,100]]){FG.fillStyle='#2a1a50';FG.beginPath();FG.ellipse(x,y,w/2,12,0,0,TAU);FG.fill();FG.beginPath();FG.moveTo(x-w/2,y);FG.lineTo(x,y+w*.55);FG.lineTo(x+w/2,y);FG.fill();FG.fillStyle='#b06bff44';FG.fillRect(x-4,y-30,8,30)}}
 if(k===0){for(const x of[80,300,700,860]){NG.fillStyle='#5a3a2a';NG.fillRect(x+196,GY-70,12,70);NG.fillStyle='#ffb8d0';for(let j=0;j<7;j++){NG.beginPath();NG.arc(x+202+Math.cos(j*1.1)*34,GY-90+Math.sin(j*1.7)*22,24,0,TAU);NG.fill()}}NG.fillStyle='#8a2a2a';NG.fillRect(300,GY-120,12,120);NG.fillRect(420,GY-120,12,120);NG.fillRect(280,GY-132,172,15);NG.fillRect(296,GY-108,140,9);NG.fillStyle='#d8d0c0';for(const x of[200,560]){NG.fillRect(x,GY-30,14,30);NG.fillRect(x-4,GY-38,22,8)}}
 if(k===1){for(const x of[120,360,640,900]){NG.fillStyle='#2a6a3a';NG.fillRect(x,GY-60,12,60);NG.fillRect(x-14,GY-44,10,6);NG.fillRect(x-14,GY-44,5,20);NG.fillRect(x+16,GY-36,10,6);NG.fillRect(x+21,GY-36,5,18);NG.beginPath();NG.arc(x+6,GY-60,6,0,TAU);NG.fill()}ridge(NG,VW+400,GY+4,28,7.7,'#c2763a')}
 if(k===2){for(const x of[60,210,480,690,880]){for(let j=0;j<4;j++)tri(NG,x,GY-6-j*26,70-j*12,48,j%2?'#e8f4fb':'#2a5a4a');NG.fillStyle='#4a3a2a';NG.fillRect(x-4,GY-6,8,10)}}
 if(k===3){NG.fillStyle='#120605';NG.beginPath();NG.moveTo(0,GY);for(let x=0;x<=VW+400;x+=24)NG.lineTo(x,GY-14-sn(8,x/24)*70);NG.lineTo(VW+400,GY);NG.fill();glow(NG,300,GY,160,'#ff4a1055');glow(NG,800,GY,160,'#ff4a1055')}
 if(k===4){for(const x of[90,330,610,850]){NG.fillStyle='#1a1030';const h=100+sn(9,x)*120;NG.fillRect(x,GY-h,34,h);NG.fillRect(x-8,GY-h-10,50,12);NG.fillStyle='#b06bff';NG.fillRect(x+14,GY-h+10,6,h-20)}}
 GG.fillStyle=A[2];GG.fillRect(0,GY,VW,VH-GY);GG.fillStyle=A[3];GG.fillRect(0,GY,VW,6);GG.fillStyle='#0003';for(let x=0;x<VW;x+=50)GG.fillRect(x,GY+14,28,3);
 if(k===2){GG.fillStyle='#ffffff88';for(let x=0;x<VW;x+=90)GG.fillRect(x+20,GY+8,50,2)}
 if(k===3){GG.strokeStyle='#ff5a1f';GG.lineWidth=2;for(let x=20;x<VW;x+=70){GG.beginPath();GG.moveTo(x,GY+6);GG.lineTo(x+14,GY+22);GG.lineTo(x+4,GY+40);GG.stroke()}gr=GG.createLinearGradient(0,GY,0,VH);gr.addColorStop(0,'#ff5a1f55');gr.addColorStop(1,'#0000');GG.fillStyle=gr;GG.fillRect(0,GY,VW,VH-GY)}
 if(k===4){GG.strokeStyle='#b06bff';GG.lineWidth=2;for(let x=0;x<VW;x+=80){GG.beginPath();GG.moveTo(x,GY+6);GG.lineTo(x-30,VH);GG.stroke()}GG.beginPath();GG.moveTo(0,GY+30);GG.lineTo(VW,GY+30);GG.stroke()}
 return{sky,far,near,gd}}
function drawBG(px){if(window.BBAV&&BBAV.on){try{if(BBAV.draw(cx,px,G,bg,QL))return}catch(e){BBAV.on=0;console.warn('BBAV',e)}}const o=px-VW/2;cx.drawImage(bg.sky,0,0);cx.drawImage(bg.far,-120-o*.05,0);cx.drawImage(bg.near,-200-o*.13,0);cx.drawImage(bg.gd,0,0)}
function amb(dt){const k=G.ar,a=G.am;if(a.length<((k===5?64:38)>>(QL>1?0:1))&&rn()<.6)a.push({x:rn()*(k===5?VW+160:VW),y:(k>=3&&k!==5&&k!==6)?VH+5:-5,vx:k===5?-70-rn()*40:k===6?(rn()-.5)*70:k===1?60+rn()*80:(rn()-.5)*30,vy:k===5?280+rn()*170:k===6?35+rn()*40:k===7?-(12+rn()*22):k===0?30+rn()*30:k===2?50+rn()*60:k===1?(rn()-.5)*20:-(30+rn()*50),s:k===7?2.5+rn()*3:1.5+rn()*2.5});
 for(let i=a.length-1;i>=0;i--){const p=a[i];p.x+=p.vx*dt+Math.sin(G.t*2+i)*.3;p.y+=p.vy*dt;if(p.y<-10||p.y>VH+10||p.x>VW+20||p.x<-20)a.splice(i,1)}}
function spr(f){const t=RS[f.di];return f.tf>0&&t.f2&&t.f2.sp?t.f2.sp:(t.sp||SP[f.di])}
function jag(x0,y0,x1,y1,n,j,cols){const pts=[[x0,y0]];for(let i=1;i<n;i++){const t=i/n;pts.push([x0+(x1-x0)*t+(rn()-.5)*j,y0+(y1-y0)*t+(rn()-.5)*j])}pts.push([x1,y1]);cx.lineJoin='round';for(const[c,w]of cols){cx.strokeStyle=c;cx.lineWidth=w;cx.beginPath();pts.forEach((q,i)=>i?cx.lineTo(q[0],q[1]):cx.moveTo(q[0],q[1]));cx.stroke()}}
function face(f,k,T){const t=RS[f.di],d=f.f,ec=(T&&t.f2&&t.f2.eye)||t.eye||'#222',dead=f.hp<=0,ang=f.as>0||f.dd>0||f.st>0;
 if(window.BBAN&&BBAN.eyes&&BBAN.eyes(cx,f,k,T,t,ang,dead))return;
 if(/SAITAMA/.test(t.name||'')){/* canon Saitama: plain dot eyes, thin brows, flat mouth; sharp and serious in Serious mode */
  const sr=!!T||ang,hurt=f.hp<f.mh*.3;cx.lineCap='round';cx.strokeStyle='#15101a';cx.fillStyle='#15101a';
  for(const e of[-1,1]){const ex=e*9*k+d*1.8*k,ey=-3*k;
   if(dead){cx.lineWidth=1.8*k;cx.beginPath();cx.moveTo(ex-3*k,ey-3*k);cx.lineTo(ex+3*k,ey+3*k);cx.moveTo(ex+3*k,ey-3*k);cx.lineTo(ex-3*k,ey+3*k);cx.stroke()}
   else{cx.beginPath();cx.ellipse(ex,ey,(sr?2.5:2)*k,(sr?3:2.4)*k,0,0,TAU);cx.fill();if(sr){cx.fillStyle='#fff';cx.beginPath();cx.arc(ex-.7*k,ey-1*k,.7*k,0,TAU);cx.fill();cx.fillStyle='#15101a'}}
   cx.lineWidth=(sr?2.6:1.5)*k;cx.beginPath();if(sr){cx.moveTo(e*13*k+d*1.8*k,-11.5*k);cx.lineTo(e*4.5*k+d*1.8*k,-7*k)}else{cx.moveTo(e*12.5*k+d*1.8*k,-9.5*k);cx.lineTo(e*5.5*k+d*1.8*k,-9*k)}cx.stroke()}
  cx.lineWidth=1.5*k;cx.beginPath();if(hurt||(f.as>0&&!T)){cx.ellipse(d*3*k,9.5*k,2.6*k,2.2*k,0,0,TAU)}else if(sr){cx.moveTo(d*3*k-4*k,10.5*k);cx.quadraticCurveTo(d*3*k,8.6*k,d*3*k+4*k,10.5*k)}else{cx.moveTo(d*3*k-3.2*k,9.5*k);cx.lineTo(d*3*k+3.2*k,9.5*k)}cx.stroke();return}
 for(const e of[-1,1]){const ex=e*9.5*k+d*1.8*k,ey=-3*k;cx.fillStyle='#fff';cx.strokeStyle='#15101a';cx.lineWidth=1.6*k;cx.beginPath();cx.ellipse(ex,ey,5.3*k,(ang?4.6:6.2)*k,0,0,TAU);cx.fill();cx.stroke();
  if(dead){cx.beginPath();cx.moveTo(ex-3*k,ey-3*k);cx.lineTo(ex+3*k,ey+3*k);cx.moveTo(ex+3*k,ey-3*k);cx.lineTo(ex-3*k,ey+3*k);cx.stroke()}
  else{cx.fillStyle=ec;cx.beginPath();cx.ellipse(ex+d*1.6*k,ey+.5*k,3.2*k,4.3*k,0,0,TAU);cx.fill();cx.fillStyle='#111';cx.beginPath();cx.arc(ex+d*1.6*k,ey+.5*k,1.7*k,0,TAU);cx.fill();cx.fillStyle='#fff';cx.beginPath();cx.arc(ex+d*1.6*k-1*k,ey-1.6*k,1.1*k,0,TAU);cx.fill()}
  cx.strokeStyle='#15101a';cx.lineWidth=2.2*k;cx.beginPath();cx.moveTo(e*13.5*k+d*1.8*k,(ang?-9:-12)*k-(e===d?0:0));cx.lineTo(e*5*k+d*1.8*k,(ang?-6.5:-10.5)*k);cx.stroke()}
 cx.strokeStyle='#15101a';cx.lineWidth=1.8*k;cx.beginPath();if(f.as>0||f.hp<f.mh*.3){cx.ellipse(d*3*k,9*k,3.4*k,2.6*k,0,0,TAU)}else{cx.moveTo(d*3*k-4*k,9*k);cx.quadraticCurveTo(d*3*k,11*k,d*3*k+4*k,9*k)}cx.stroke();if(T){const gl=(t.f2&&t.f2.eye)||ec;cx.save();cx.globalCompositeOperation='lighter';cx.globalAlpha=.6;cx.fillStyle=gl;for(const e of[-1,1]){cx.beginPath();cx.arc(e*9.5*k+d*3.2*k,-2.5*k,6.5*k,0,TAU);cx.fill()}cx.restore()}}
function body(f){f._ch=null;f._ph=null;const t=RS[f.di],T=f.tf>0,r=f.r,sq=cl(1+Math.abs(f.vy)/3500,1,1.15),k=r/28,s=r/28*SS;
 cx.save();cx.translate(f.x,f.y-r+(f.dead?0:Math.sin(G.t*(2+f.di%4*.6)+f.di)*(1+f.di%3*.5)*(Math.abs(f.vx||0)<30?1:.3)));if(f.dead)cx.globalAlpha=Math.max(0,1-f.dead);else if(f.ic>0)cx.globalAlpha=.45;
 if(f.kq>.03&&!T){const q=f.kq,ga=cx.globalAlpha;cx.globalAlpha=ga*.55*q;if(QL>1){const g=cx.createRadialGradient(0,r,0,0,r,r*2.8);g.addColorStop(0,'#ffe14acc');g.addColorStop(1,'#ffe14a00');cx.fillStyle=g;cx.beginPath();cx.ellipse(0,r,r*2.8,r*.7,0,0,TAU);cx.fill()}cx.globalAlpha=ga;aura({r:r*(1+.1*q),c2:'#ffe14a'},true,q*(.55+.45*f.en/f.em))}
 if(T||f.boss){aura(f,T);if(T&&!f.boss&&!f.ui&&!(window.BBSAI&&BBSAI.is(f)&&BBSAI.active(f))&&!(window.BBAN&&BBAN.has&&BBAN.has(f)))crown(f)}else if(f.team===0&&f.en>=TFC&&!(f.kq>.03)){cx.globalAlpha=.35+.3*Math.sin(G.t*8);cx.strokeStyle='#ffd84a';cx.lineWidth=3;cx.beginPath();cx.arc(0,0,r+9+Math.sin(G.t*8)*3,0,TAU);cx.stroke();cx.globalAlpha=1}
 if(f.elite){cx.globalAlpha=.55+Math.sin(G.t*6)*.25;cx.strokeStyle='#ffd84a';cx.lineWidth=4;cx.beginPath();cx.arc(0,0,r+7,0,TAU);cx.stroke();cx.globalAlpha=1}
 if(f.boss){cx.fillStyle=f.boss.c;cx.beginPath();for(const q of[-1,1]){cx.moveTo(q*r*.5,-r*.8);cx.lineTo(q*r*.95,-r*1.6);cx.lineTo(q*r*.9,-r*.5)}cx.fill()}
 {const pa=pAnim(f);let lx=0,ly_=0,rot=0,sx_=1,sy_=1;if(pa){const ex=pa.ex,pw=Math.max(0,ex);lx=f.f*r*(ex<0?.16*ex:.24*pw);rot=f.f*((pa.ps===1)!==(f.pm===1)?-1:1)*(ex<0?.1*ex:.14*pw)*(pa.fin?1.5:1);sx_=1+.1*pw;sy_=1-.07*pw}if(f.flr&&performance.now()-f.flr.rt<140){const q=Math.max(0,1-(performance.now()-f.flr.rt)/95);lx+=f.f*r*.14*q;rot+=f.f*(f.flr.i%2?.12:-.12)*q}if(f.hl>0){const q=f.hl/.28;rot-=f.hd*.38*q;lx-=f.hd*r*.1*q;sx_*=1+.12*q;sy_*=1-.1*q}if(f.ui&&f.uiA&&window.BBGOKU){const L=BBGOKU.lean(f);if(L){lx+=L.lx;rot+=L.rot;sx_*=L.sx;sy_*=L.sy}}if(window.BBMAH&&BBMAH.pose){const P=BBMAH.pose(f);if(P){lx+=P.lx;ly_+=P.ly;rot+=P.rot;sx_*=P.sx;sy_*=P.sy}}/* v21.14 Mahoraga sword rig: lean / lunge / squash while he swings */cx.translate(lx,ly_);cx.rotate(rot);cx.scale(sx_,sy_)}
 {const pb=pAnim(f);if(pb&&((pb.ps===1)!==(f.pm===1))&&true)atkStyle(f,t,f.f,r,1)}
 try{window.BBMAH&&BBMAH.body(cx,f,r)}catch(_){}cx.scale(1/sq,sq);cx.drawImage(spr(f),-s/2,-s/2,s,s);
 if(QL>1){const g=cx.createRadialGradient(-r*.4,-r*.45,r*.1,0,0,r);g.addColorStop(0,'#ffffff40');g.addColorStop(.5,'#ffffff00');g.addColorStop(1,'#00000060');cx.fillStyle=g;cx.beginPath();cx.arc(0,0,r,0,TAU);cx.fill()}
 try{if(window.BBMAH&&BBMAH.over){cx.save();cx.scale(sq,1/sq);BBMAH.over(cx,f,r);cx.restore()}}catch(_){}/* v2.9.7 Mahoraga wheel overlay */
 if(T&&!f.boss){cx.globalAlpha=.55+.25*Math.sin(G.t*8);cx.strokeStyle=f.c2;cx.lineWidth=3;cx.beginPath();cx.arc(0,0,r*.98,0,TAU);cx.stroke();cx.globalAlpha=1}
 if(f.tele>0&&(G.t*20|0)%2){cx.globalAlpha=.6;cx.fillStyle='#fff';cx.beginPath();cx.arc(0,0,r,0,TAU);cx.fill();cx.globalAlpha=1}
 if(f.ht>0){cx.globalAlpha=.7;cx.fillStyle='#fff';cx.beginPath();cx.arc(0,0,r,0,TAU);cx.fill();cx.globalAlpha=1}
 face(f,k,T);const d=f.f;
 if(f.as>0||f.dd>0||f.pt<.4)atkStyle(f,t,d,r);if(f._link&&performance.now()-f._link.at<120&&f.st<=0&&!f.dead){const L=f._link,sp_=L.sp==null?r*.22:L.sp,hr_=L.hr==null?r*.3:L.hr;f._ch=[[L.x,L.y-sp_,hr_],[L.x,L.y+sp_,hr_]]}else if(f.cps&&f.cps.t>0)castPose(f,r,d);idleHands(f,t,d,r);
 if(f.blk){cx.strokeStyle='#9ad8ff';cx.lineWidth=5;cx.globalAlpha=.8;cx.beginPath();cx.arc(0,0,r+10,d>0?-1.2:Math.PI-1.2,d>0?1.2:Math.PI+1.2);cx.stroke();cx.globalAlpha=.15;cx.fillStyle='#9ad8ff';cx.fill()}
 if(f.st>0){cx.fillStyle='#ffe14a';for(let i=0;i<3;i++){const a=G.t*8+i*2.1;cx.fillRect(Math.cos(a)*r*.8-3,-r-8+Math.sin(a)*4,7,7)}}
  if(f.frz>0){cx.globalAlpha=.5;cx.fillStyle=f.frc||'#bfefff';cx.beginPath();cx.arc(0,0,r+2,0,TAU);cx.fill();cx.globalAlpha=.9;cx.strokeStyle='#fff';cx.lineWidth=2;for(let i=0;i<4;i++){const a=i*1.57+.5;cx.beginPath();cx.moveTo(Math.cos(a)*r*.3,Math.sin(a)*r*.3);cx.lineTo(Math.cos(a)*(r+8),Math.sin(a)*(r+8));cx.stroke()}cx.globalAlpha=1}
  if(f.cnt>0){cx.globalAlpha=.5+.4*Math.sin(G.t*20);cx.strokeStyle=(f.cs&&f.cs.c)||f.c2;cx.lineWidth=5;cx.beginPath();cx.arc(0,0,r+12,0,TAU);cx.stroke();cx.globalAlpha=1}
  if(f.sl>0){cx.fillStyle='#8ad0ff';for(let i=0;i<3;i++)cx.fillRect(-r+i*r*.8,r-2+Math.sin(G.t*6+i)*2,6,6)}
  cx.restore()}
/* ---------- polish helpers: glow, per-fighter attack look, cinematic + campaign text ---------- */
function glow(x,y,r,c,a=.95){cx.globalAlpha=a;if(QL>1){const g=cx.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,'#fff');g.addColorStop(.35,c);g.addColorStop(1,H6(c)+'00');cx.fillStyle=g;cx.beginPath();cx.arc(x,y,r,0,TAU);cx.fill()}else{cx.fillStyle=c;cx.beginPath();cx.arc(x,y,r*.6,0,TAU);cx.fill();cx.fillStyle='#fff';cx.beginPath();cx.arc(x,y,r*.25,0,TAU);cx.fill()}}
/* punch animation: returns swing state (ex = arm extension: <0 wind-up pull-back, 0..1 strike and hold, then retract) or null when idle */
const ez1=x=>1-Math.pow(1-cl(x,0,1),3);
function pAnim(f){const p=f.pt;if(p==null||p>=.4)return null;const ps=f.pk|0,fin=ps===2,W=fin?.1:.08,PA=fin?.36:.28;if(p>=PA)return null;
 let ex;if(p<W)ex=-.3*(p/W);else if(p<W+.05)ex=-.3+1.3*ez1((p-W)/.05);else if(p<W+.12)ex=1;else ex=1-ez1((p-W-.12)/(PA-W-.12));
 return{ex,ps,fin,W,PA,p}}
/* rubber arm: ONE continuous outlined tube from the shoulder to the wrist (no gaps, no floating fists). Also used by js/14 */
/* v1.6: every fighter's hands are two plain circles, one on each side. While punching, the circle itself flies out and lands the hit (no arm, no stretch). */
/* v3.1.5: Kaido's hands turn dragon-blue as soon as the form reveals (cinematic k>.72) and for the whole form */
function kaidoHand(f,t){if(!/KAIDO/.test(t.name||''))return null;const c=G.cine;if(f.tf>0||(c&&c.f===f&&c.k==='t'&&1-c.t/c.T0>.72))return '#3a82e0';return null}
function idleHands(f,t,d,r){if(f.dead||f.uiA)return;if(window.BBMAH&&BBMAH.holding&&BBMAH.holding(f))return;/* v21.14: his hands are on the sword grip (js/21 draws them) */
 const k=r/28,bob=Math.sin(G.t*4)*1.5*k,SA=/SAITAMA/.test(t.name||''),fk=SA?'#d92b2b':kaidoHand(f,t)||(t.skin||t.light||'#fff'),LUF=/LUFFY/.test(t.name||''),rest=r*.31,
  rp=sg=>[sg*(r+6*k),8*k+bob],T=[{x:0,y:0,r:rest},{x:0,y:0,r:rest}];
 for(let i=0;i<2;i++){const q=rp(i?1:-1);T[i].x=q[0];T[i].y=q[1]}
 const slot=sg=>sg<0?0:1,hv=f.hov&&G.t-f.hov.t<.08?f.hov.p:null;
 if(hv){for(const h of hv){const i=slot(h[3]),o=T[i];o.x=h[0]-f.x;o.y=h[1]-(f.y-r);o.r=h[2]}}
 else if(f.flr&&performance.now()-f.flr.rt<140){const F=f.flr,ex=Math.min(r*2.75,Math.max(r*1.6,Math.abs(F.x-f.x)-F.er*.45)),ey=Math.max(-r*.6,Math.min(r*.6,F.y-(f.y-r)));
  for(let i=0;i<2;i++){const wq=Math.max(0,1-(performance.now()-F.rt)/95),w=(F.i%2===i)?wq:.25*(1-wq),b=rp(i?1:-1),fwd=d>0?1:-1,rx=b[0]*(b[0]*fwd>0?1:.55);T[i].x=rx+(d*ex-rx)*w;T[i].y=b[1]+(ey+(i?-1:1)*r*.18-b[1])*w;T[i].r=rest*(1+.4*w);T[i].w=w}}
 else if(f._ch&&f._ch.length){const c=f._ch,sd=(c.length===1&&f._ps)?-d:d;for(let j=0;j<Math.min(2,c.length);j++){const i=slot(j?-sd:sd),o=T[i];o.x=c[j][0];o.y=c[j][1];o.r=Math.max(rest,c[j][2]*.8)}}
 else if(f._ph){const h=f._ph,i=slot(h.side),o=T[i],q=rp(h.side<0?-1:1),u=Math.min(1,h.pw*1.8);
  o.x=q[0]+(h.x-q[0])*u-d*r*.55*h.wb;o.y=q[1]+(h.y-q[1])*u+r*.18*h.wb;o.r=rest+(h.r-rest)*u}
 const H=f._hs||(f._hs=[{x:T[0].x,y:T[0].y,r:rest},{x:T[1].x,y:T[1].y,r:rest}]),nw=performance.now()/1000,dt=f._hT==null?0:Math.max(0,Math.min(.05,nw-f._hT));f._hT=nw;const kk=1-Math.exp(-dt*34),act=[0,0];if(hv)for(const h of hv)act[slot(h[3])]=1;else if(f._ch&&f._ch.length){const sd2=(f._ch.length===1&&f._ps)?-d:d;act[slot(sd2)]=1;if(f._ch.length>1)act[slot(-sd2)]=1}else if(f._ph)act[slot(f._ph.side)]=1;if(f.flr&&performance.now()-f.flr.rt<140){act[0]=act[1]=1}
 cx.save();cx.globalAlpha=1;cx.fillStyle=fk;cx.strokeStyle='#15101a';cx.lineWidth=2.2;
 for(let i=0;i<2;i++){const h=H[i],o=T[i];if(Math.hypot(o.x-h.x,o.y-h.y)>r*6){h.x=o.x;h.y=o.y}const q2=act[i]?((f._ph&&!hv&&!(f._ch&&f._ch.length))||(f.flr&&performance.now()-f.flr.rt<140)?1:Math.max(kk,.7)):kk;h.x+=(o.x-h.x)*q2;h.y+=(o.y-h.y)*q2;h.r+=(o.r-h.r)*q2;
  if(LUF)rubberTube2(cx,i,h,r,bob,fk,d);
  cx.beginPath();cx.arc(h.x,h.y,h.r,0,TAU);cx.fill();cx.stroke();if(f._hk&&f._hk.i===i&&G.t-f._hk.t<.08&&window.BBHF){const K=f._hk;BBHF(cx,h.x,h.y,h.r,K.d,performance.now()/1000,K.pw,K.bk)}}
 if(f.flr&&performance.now()-f.flr.rt<140)for(let i=0;i<2;i++){const w=T[i].w||0,h=H[i],b=rp(i?1:-1);if(w<.15)continue;
  for(let g=1;g<=3;g++){const u=1-g*.2;cx.globalAlpha=w*.35/g;cx.beginPath();cx.arc(b[0]+(h.x-b[0])*u,b[1]+(h.y-b[1])*u,h.r*(1-g*.08),0,TAU);cx.fill();cx.stroke()}
  cx.globalAlpha=w*.8;cx.strokeStyle='#fff';cx.lineWidth=2;for(let z=-1;z<=1;z++){cx.beginPath();cx.moveTo(h.x-d*r*.5,h.y+z*r*.18);cx.lineTo(h.x-d*r*1.3,h.y+z*r*.18);cx.stroke()}
  if(w>.8){cx.globalAlpha=(w-.8)*5;cx.fillStyle='#fff7c8';cx.beginPath();for(let z=0;z<10;z++){const a=z*TAU/10,rr=z%2?r*.3:r*.75;cx.lineTo(h.x+d*r*.45+Math.cos(a)*rr,h.y+Math.sin(a)*rr)}cx.closePath();cx.fill()}cx.strokeStyle='#15101a'}
 cx.restore()}
/* v3.1.5 RUBBER ARM: Luffy's hand is always joined to its own shoulder by ONE outlined tube.  It thins as it stretches and bows slightly while it is still slack. */
function rubberTube2(cx,i,h,r,bob,fk,d){return;/* v3.1.5: no long arms - Luffy's punches are plain round fists */const sgn=i?1:-1,front=sgn===d,sx0=sgn*(r+6*r/28),sy0=8*r/28+bob,dx=h.x-sx0,dy=h.y-sy0,L=Math.hypot(dx,dy)||1;if(L<r*2.3)return;
 const ext=Math.min(1,(L-r*1.5)/(r*6)),w=Math.max(r*.22,Math.min(r*.58,h.r*1.05))*(1-.3*ext),nx=-dy/L,ny=dx/L,bow=r*.1*(1-ext)*(front?-1:1),
  ex=h.x-dx/L*h.r*.4,ey=h.y-dy/L*h.r*.4,mx=(sx0+ex)/2+nx*bow,my=(sy0+ey)/2+ny*bow;
 cx.save();/* both arms are drawn in FRONT of the body, leaving from the chest/front */cx.lineCap='round';cx.lineJoin='round';cx.strokeStyle='#15101a';cx.lineWidth=w+4.4;cx.beginPath();cx.moveTo(sx0,sy0);cx.quadraticCurveTo(mx,my,ex,ey);cx.stroke();
 cx.strokeStyle=fk;cx.lineWidth=w;cx.stroke();cx.strokeStyle='#ffffff';cx.globalAlpha=.28;cx.lineWidth=Math.max(1.5,w*.22);cx.beginPath();cx.moveTo(sx0+nx*w*.2,sy0+ny*w*.2);cx.quadraticCurveTo(mx+nx*w*.2,my+ny*w*.2,ex+nx*w*.2,ey+ny*w*.2);cx.stroke();cx.globalAlpha=1;cx.fillStyle=fk;cx.strokeStyle='#15101a';cx.lineWidth=2.2;cx.beginPath();cx.arc(sx0,sy0,r*.31,0,TAU);cx.fill();cx.stroke();cx.restore()}/* the resting hand stays a round hand; the arm stretches out of it */
function rubberTube(){}/* arms are gone: hands are plain circles (v1.6) */
window.BBRUBBER=rubberTube;
function atkStyle(f,t,d,r,bh){const a=pAnim(f);if(!a&&f.dd<=0)return;
 const ex=a?a.ex:1,ps=a?a.ps:0,fin=a?a.fin:0,m=t.motif,mc=t.main||'#fff',lc=t.light||'#fff',sk=t.skin||t.light||'#fff',kick=false,LU=/LUFFY/.test(t.name||'')&&true,SA=/SAITAMA/.test(t.name||''),ak=SA?'#f2c12e':sk,fk=SA?'#d92b2b':kaidoHand(f,t)||sk,pw=Math.max(0,ex),sz=fin?1.35:1,e=pw,rear=((ps===1)!==(f.pm===1))&&!kick&&!!a;if(rear!==!!bh)return;
 let fx,fy;const wb=Math.max(0,-ex)/.3;
 if(kick){fx=d*(r*.65+ex*r*(fin?1.5:1.25));fy=ps===1?r*.3:fin?r*.7-pw*r*.9:r*.75}
 else{fx=d*(r*.85+ex*r*(fin?1.6:1.45)+(ps===1?r*.1*pw:0));fy=(fin?r*.85-pw*r*1.05:ps===1?r*.42:r*.28)+wb*r*.3}
 cx.lineCap='round';cx.lineJoin='round';
 const sx0=kick?d*r*.3:rear?-d*r*.75:d*r*.78,sy0=kick?r*.8:r*.38,cpx=(sx0+fx)/2,cpy=(sy0+fy)/2+(kick?0:r*.32*(1-Math.min(1,pw)));
 const fist=()=>{if(kick){cx.fillStyle=fk;cx.strokeStyle='#15101a';cx.lineWidth=2;cx.beginPath();cx.ellipse(fx,fy,r*(.5+.1*pw),r*.36,d*.3,0,TAU);cx.fill();cx.stroke();return}f._ph={x:fx,y:fy,r:r*(.38+.08*pw)*(fin?1.12:1),side:rear?-d:d,pw,wb}};
 if(m!=='sword')fist();
 if(m==='sword'){cx.strokeStyle='#e8f4ff';cx.lineWidth=r*.16;cx.beginPath();cx.moveTo(fx-d*r*.2,fy+r*.5);cx.lineTo(fx+d*r*1.5*(.5+e*.5),fy-r*.7*(.5+e*.5));cx.stroke();cx.strokeStyle=mc;cx.lineWidth=r*.07;cx.stroke();cx.globalAlpha=.8*e;cx.strokeStyle='#fff';cx.lineWidth=3+fin*3;cx.beginPath();cx.arc(fx*.3,0,r*1.7*sz,d>0?-1.1:Math.PI-.5,d>0?.5:Math.PI+1.1);cx.stroke();cx.globalAlpha=1;fist()}
 else if(m==='claws'){cx.strokeStyle=lc;cx.lineWidth=3;for(let i=-1;i<=1;i++){cx.beginPath();cx.moveTo(fx,fy+i*r*.22);cx.lineTo(fx+d*r*.95*(.4+e*.6),fy+i*r*.35-r*.1);cx.stroke()}}
 else if(m==='flame'){cx.fillStyle=mc;for(let i=0;i<3+fin*2;i++){cx.globalAlpha=(.8-i*.15)*(.4+e*.6);cx.beginPath();cx.arc(fx-d*i*r*.35,fy-i*r*.12-Math.sin(G.t*30+i)*2,r*(.34-i*.05)*sz,0,TAU);cx.fill()}cx.globalAlpha=1}
 else if(m==='bolt'){cx.strokeStyle='#fff';cx.lineWidth=3;cx.beginPath();cx.moveTo(fx,fy);let px=fx,py=fy;for(let i=0;i<4+fin*2;i++){px+=d*r*.35;py+=(i%2?-1:1)*r*.3*(.5+rn());cx.lineTo(px,py)}cx.stroke();cx.strokeStyle=mc;cx.lineWidth=1.5;cx.stroke()}
 else if(m==='shard'){cx.fillStyle='#e8fbff';for(let i=-1;i<=1;i++){cx.beginPath();cx.moveTo(fx+d*r*.3,fy+i*r*.25);cx.lineTo(fx+d*r*(.4+.6*e)*sz,fy+i*r*.45);cx.lineTo(fx+d*r*.3,fy+i*r*.25+r*.12);cx.fill()}}
 else if(m==='wing'||m==='feather'){cx.strokeStyle=lc;cx.lineWidth=4;cx.globalAlpha=.8*e;for(let i=0;i<3;i++){cx.beginPath();cx.arc(fx*.4,0,r*(1.3+i*.25)*sz,d>0?-.9:Math.PI-.4,d>0?.4:Math.PI+.9);cx.stroke()}cx.globalAlpha=1}
 else if(m==='spiral'||m==='swirl'){cx.strokeStyle=mc;cx.lineWidth=3;cx.beginPath();for(let i=0;i<14;i++){const q=i*.7+G.t*20,w=r*(.15+i*.05)*(.5+e*.5)*sz;cx.lineTo(fx+Math.cos(q)*w,fy+Math.sin(q)*w)}cx.stroke()}
 else if(m==='waves'){cx.strokeStyle=lc;cx.lineWidth=3;for(let i=0;i<2+fin;i++){cx.beginPath();cx.arc(fx+d*r*.2,fy,r*(.55+i*.3)*(.5+e*.5),d>0?-1:Math.PI-1,d>0?1:Math.PI+1);cx.stroke()}}
 else if(m==='star'||m==='rays'){cx.strokeStyle='#fff';cx.lineWidth=2.5;for(let i=0;i<6;i++){const q=i*TAU/6+G.t*12;cx.beginPath();cx.moveTo(fx+Math.cos(q)*r*.45,fy+Math.sin(q)*r*.45);cx.lineTo(fx+Math.cos(q)*r*.85*(.6+e*.4)*sz,fy+Math.sin(q)*r*.85*(.6+e*.4)*sz);cx.stroke()}}
 else if(m==='moon'||m==='eye'||m==='target'){cx.strokeStyle=mc;cx.lineWidth=3+fin*2;cx.globalAlpha=.85*(.4+e*.6);cx.beginPath();cx.arc(fx+d*r*.5,fy,r*.7*sz,d>0?-1.3:Math.PI-1.3,d>0?1.3:Math.PI+1.3);cx.stroke();cx.globalAlpha=1}
 else{cx.strokeStyle=mc;cx.lineWidth=2.5;cx.globalAlpha=.7*(.4+e*.6);for(let i=-1;i<=1;i+=2){cx.beginPath();cx.moveTo(fx-d*r*.2,fy+i*r*.28);cx.lineTo(fx-d*r*.9*sz,fy+i*r*.35);cx.stroke()}cx.globalAlpha=1}}
const TFQ={GAROU:"The stars answer. He is no longer a man hunting heroes, he is the monster itself.",GOKU:"Instinct moves first. The body answers without a thought.",IGNIS:"Dragon fire floods his veins, hotter than any flame he ever ate.",GLACIO:"The devil inside answers the call. Cold steel, colder resolve.",BLITZ:"Every nerve turns to lightning. Nothing can keep pace.",NULL:"Infinity opens. Every sense drowns in everything at once.",ATLAS:"One For All floods every limb. The cowl cracks with raw power.",MIMIC:"The wheel turns once more. It has already seen this fight.",ZEPHYR:"Golden chakra wraps the Flash. The sky blinks and he is gone.",AKUMA:"Rage erases mercy. The fist of murderous intent rises.",NYX:"The armor drinks his rage. Pain becomes a weapon.",CHAOS:"Sand obeys, then the beast awakens beneath it.",VALKYRIE:"Wheel-shaped blades unfurl. A hundred swords answer her call.",HOLLOW:"Black reiatsu hugs the blade. Final form, final answer.",REAPER:"Darkness roars awake. The demon clan bows to its king.",LUFFY:"The drums of liberation beat. Gravity itself starts to laugh.",AQUA:"Her body becomes the tide. No blow can find the sea.",TESLA:"Drums of thunder crash. The god of the skies descends.",GRAVI:"Six paths, one will. The whole world pulls toward his palm.",TOXIN:"Iron sand rises like a swarm, every grain a blade.",PHANTOM:"Lightning hugs her limbs. Flash step meets thunder fist.",BOMBER:"Art is an explosion. His final canvas is himself.",PRISM:"He becomes light itself. Nothing is faster than a blink.",TITAN:"The Founder wakes. Footfalls of the Rumbling shake the ground.",COMET:"Hunger for the fight ages him in a flash. The wait is over.",SAITAMA:"He stops holding back. The air itself flinches.",RASEN:"Sage chakra burns bright. The tailed beast roars with him.",CROW:"Crimson armor forms around him. Nothing passes the blade.",SPIRAL:"Spiral power breaks the heavens. Who does he think he is?",DUELIST:"Two blades, zero hesitation. The eclipse begins.",SPIRIT:"Demon blood floods his veins. The arena holds its breath.",ZENITH:"He sleeps. One thunderclap later, it is already over.",BLOOM:"A thousand blades bloom like petals. Noble pride unfurls.",COSMO:"The God Cloth ignites. Even gods fear a Pegasus meteor.",SERAPH:"Celestial spirits answer. Stardust dresses her for war.",KITSUNE:"Nine tails burst into flame. The fox stops playing.",GALE:"Sky wind swells in her chest. The dragon inside flies free.",MAGMA:"Molten fury rises. The Great Admiral passes judgment.",FANG:"Two bodies, one wolf. The pack hunts as a single beast.",RONIN:"The legendary Battosai wakes. The blade remembers.",GOLEM:"Armored plates slam shut. A walking wall of war.",VEGETA:"Destruction without limit. Pride turns into raw power.",TANJIRO:"The sun breathes through his blade. Dawn arrives.",LEVI:"Humanity's strongest on the field. Every spin cuts deeper.",MEGUMIN:"Mana spills over. One more spell, then silence.",SUKUNA:"The King of Curses shows his true shape. Shrines rise.",KAKASHI:"The Mangekyo spins. Reality folds on command.",ESCANOR:"High noon, forever. The sun answers only to him.",EDWARD:"The Truth opens. No transmutation circle needed.",JOTARO:"Time halts. He walks through it like a hallway.",DIO:"Heaven rewrites itself. Fate is just another victim.",SASUKE:"The Rinnegan opens. Gravity bends to his will.",ZORO:"Three swords, one king of hell. Asura bares its teeth.",KENSHIRO:"Muso Tensei descends. His fists leave no room for fear.",GILGAMESH:"The king dons golden armor. Even the gates tremble.",RENGOKU:"Heart ablaze. His flames will never fade.",FRIEZA:"The tyrant shows his golden fury. Universes dim.",SABER:"Dark Excalibur hums, black and gleaming. The king rules again.",ACE:"The Fire Emperor ascends. Every ember kneels.",TOJI:"No cursed energy, no mercy. Only the killer of gods.",ITADORI:"The Zone opens. Black Flash after Black Flash.",BAKUGO:"Sweat turns to thunder. He will win, just louder.",ALLMIGHT:"A hero takes his final stand. Smile through the pain.",MIKASA:"The Ackerman blood awakens. Everything slows but her.",BROLY:"Legendary power surges. The ground cracks beneath him.",NEJI:"The Byakugan sees every point. Fate has nowhere to hide.",MADARA:"Sage of Six Paths. The moon answers him.",ASTA:"Demon and anti-magic merge. No limits, no excuses.",BEERUS:"The god of destruction wakes. Nap time is over.",LEE:"The gates burst open, one after another. Youth blazes red.",TOSHIRO:"Ice flowers bloom across the field. Winter takes its court.",SANJI:"The Raid Suit shimmers. A chef who kicks like thunder.",GIYU:"The mark blooms. Water flows still and deadly.",YUTA:"Rika answers love with fury. She will never let go.",MEGUMI:"The shadows hold a garden. Ten talismans breathe.",SHOTO:"Fire and ice together. His own power at last.",AKAZA:"Annihilation type. The pursuit of strength never ends.",PICCOLO:"Namekian might unlocked. A warrior steps beyond his god.",AIZEN:"The Hogyoku fuses with him. He transcends the heavens.",TRUNKS:"Rage lights his hair. The sword is already swinging.",MOB:"One hundred percent. Emotion overflows, psychic power runs loose.",GOHAN:"The beast awakens. The calm scholar roars.",ZENO:"Nothing is beyond his reach. He could erase it all.","GOKU BLACK":"Rose petals fall. Divine ki turns pink and cruel.",YAMI:"Dark magic floods the arena. Slashes cut dimensions.",WHITEBEARD:"The Quake-Quake fruit shakes the world itself.",KAIDO:"The azure dragon unfurls. The strongest creature roars.",ALUCARD:"Restrictions released. Every hound in the count's shadow wakes.",ANOS:"The Demon King remembers himself. The world remembers fear.",RIMURU:"The Great Sage speaks. A slime becomes a sovereign.",JIREN:"He opens his eyes. The arena falls silent.",GENOS:"Core overdrive. The demon cyborg will not fall.",ULQUIORRA:"Second stage. Black wings spread. Despair arrives.",ESDEATH:"The ice queen lowers her hand. Every foe freezes."};
const AREA_STORY=["Your journey begins. Warm sun, hard floors, and rivals who want your belt.","Scorching winds hide ambushes. Keep moving or get buried.","Ice underfoot and a blizzard above. Every mistake is slippery.","The ground boils beneath your feet. Finish fights before the floor melts.","A fortress outside time. Gravity is only a suggestion here.","Lightning cracks over black waves. Do not stand still.","Vines, venom and shadows. The jungle hunts those who hesitate.","Float above the clouds. Light gravity, heavy stakes.","Crimson light, restless dead, merciless strikes.","The final stage. Beyond the stars waits the King of All.","Neon lights, glitching floors and rivals who never stop moving.","The crowd roars. Only the strongest walk out of the arena sand.","Crushing pressure and glowing currents. Something huge circles below.","Reality tears open. A guardian holds the rift, but the road goes on.","Glittering tunnels hide guardians that shrug off every blow.","Steam, sparks and spinning blades. Watch the pistons.","Poisoned skies and rusted ruins. Nothing here forgives slow fighters.","Under a blood-red eclipse, the last dragon waits in a field of bones.","Floating islands drift beneath curtains of green light. One slip and you fall forever.","Paper lanterns sway over black water. The old harbor remembers every sailor it took.","Brass spheres turn across a painted sky. The stars here move on a tyrant's clock.","The final forge. A sun that never sets burns at the heart of the multiverse.","Spores drift through a drowned forest. Whatever glows here is hungry.","A burning fortress ruled by a ghost of war who has never lost. Every banner here is a trophy.","Stars fall like rain across a glass desert. Dodge, or be buried in light.","The world is a machine and you are a bug. Every system here is hunting you.","Heaven itself has shattered, and its almighty ruler wants the last word.","All paths bend into one point. Here the multiverse ends, and the final test begins.",
"Lightning splits the night above a monastery on the roof of the world. The monks left their swords behind.","An endless blossom storm under a giant pink moon. Every petal here is a blade.","Rooms fall upward, stairs lead nowhere, and a demon king waits at the heart of the maze.","Two suns, green skies and a tyrant who finds your whole planet adorable.","A ruined city drowned in curses. The red moon watches who walks out.","The moon opens its eye. Beyond the last boss, the goddess of the rabbit realm is still waiting."];
const BQ=[{e:"THE LEGENDARY SAIYAN",q:"Your screams are the only music I need."},{e:"THE KAZEKAGE OF THE SAND",q:"Sand buries every move you make."},{e:"THE ICE GENERAL",q:"Winter has no mercy, and neither do I."},{e:"THE FLEET ADMIRAL",q:"Burn evil down to the last ember."},{e:"THE DEMON KING OF TYRANNY",q:"Kneel. Even your despair is beneath me."},{e:"THE GOD OF THUNDER",q:"I am the lightning above every sea."},{e:"THE NINE-TAILED FOX",q:"The forest remembers every hunter."},{e:"THE SKY DRAGON SLAYER",q:"The wind is on my side today."},{e:"THE KING OF CURSES",q:"Entertain me before you die."},{e:"THE KING OF ALL",q:"Everything is small to me. Even you."},{e:"THE DEMON CYBORG",q:"Target locked. Incinerating."},{e:"THE STRONGEST MAN IN THE WORLD",q:"Come, brat. Test the walls of my ship."},{e:"THE FOURTH ESPADA",q:"Despair has a shape. I am showing you."},{e:"THE GRAY WARRIOR",q:"Strength is the only truth I have."},{e:"THE ADMIRAL OF LIGHT",q:"Faster than light is slow enough for you."},{e:"THE ARMORED TITAN",q:"I will hold this line until it breaks you."},{e:"THE PUPPET MASTER",q:"Everything beautiful should last forever."},{e:"THE STRONGEST CREATURE",q:"A drunk dragon still crushes everyone."},{e:"THE CELESTIAL SPIRIT MAGE",q:"Stars, answer me!"},{e:"THE PIRATE HUNTER",q:"Three swords. One road. Move aside."},{e:"THE ANGEL ATTENDANT",q:"Do try to keep up. It is all rather tedious."},{e:"THE SUN'S CHOSEN",q:"At noon, no one stands above me."},{e:"THE MONSTER OF THE MIST",q:"Samehada is hungry again."},{e:"THE GHOST OF THE UCHIHA",q:"Wake me when someone worth fighting arrives."},{e:"THE LEO GOLD SAINT",q:"Lightning plasma crosses the stars."},{e:"THE STRONGEST ESPER",q:"Every vector bends to me."},{e:"THE ALMIGHTY",q:"I foresee your ending, and I permit it."},{e:"THE SUPREME BEING",q:"Nazarick's will ends here."},
{e:"THE AVENGER",q:"Hatred is the only power I need."},{e:"THE CAPTAIN OF PETALS",q:"My blades will bloom across your defeat."},{e:"THE KING OF DEMONS",q:"I am a calamity that walks. You can only endure."},{e:"THE GALACTIC EMPEROR",q:"Do try not to scream. It is so tiresome."},{e:"THE CURSED PRODIGY",q:"Show me your technique. I will make it mine."},{e:"THE MOTHER OF CHAKRA",q:"Come into the moonlight. There is nowhere else to go."}];
const winLine=(L,star)=>L===TOTAL?BOSS[BOSS.length-1].n+' falls. The whole multiverse bows to you!':L%6===0?BOSS[Math.floor((L-1)/6)].n+' falls. '+AREAS[Math.floor((L-1)/6)].n+' is yours!':star===3?'FLAWLESS! Barely a scratch.':star===2?'Great fight! A solid victory.':'Close call... but a win is a win.';
const loseTip=l=>l.bs?'Tip: study the boss\u2019s telegraphs, dodge, then punish.':l.ch?'Tip: champions hit hard. Block, then counter.':({lowg:'Tip: floaty jumps. Block incoming strings.',fast:'Tip: foes are fast. Dodge, then counter.',armor:'Tip: armored foes. Save your ultimate for big hits.',meteor:'Tip: watch the sky. Dodge meteors first.',time:'Tip: be aggressive, the clock is ticking.'}[l.m]||'Tip: every ability costs energy. Hold KI Recovery when you are safe, and punch to gain ki.');
function cineTxt(c,k,f,tf,bh){const b=RS[f.di],fm=b.f2,col=tf?(f.tc||'#ffd84a'):(f.c2||'#fff'),sh=(k>.2&&k<.85)?(rn()-.5)*3:0,
 T=(t,x,y,font,fill,lw,a,sk)=>{cx.globalAlpha=a;cx.font=font;cx.lineWidth=lw;cx.strokeStyle=sk||'#000';cx.strokeText(t,x,y);cx.fillStyle=fill;cx.fillText(t,x,y);cx.globalAlpha=1},
 ez=x=>{x=cl(x,0,1);return 1+2.7*Math.pow(x-1,3)+1.7*Math.pow(x-1,2)},
 fz=(t,sz)=>{cx.font=sz+'px '+FN;while(sz>16&&cx.measureText(t).width>VW-60)cx.font=(--sz)+'px '+FN;return sz};
 cx.textAlign='center';cx.textBaseline='alphabetic';cx.lineJoin='round';
 const mainT=String(c.n).replace(/!+$/,'').toUpperCase(),y0=VH-bh-52-((tf&&window.BBGOKU&&BBGOKU.isGoku(f))?150:0);/* v21.11: Goku's power-up title block sits above him instead of covering his body */
 if(tf){const q=TFQ[b.name]||(b.name+' pushes past every limit.'),form=(fm&&fm.disp)||'';
  T(b.name+(k<.3?'  IS POWERING UP...':''),VW/2,y0-66,'17px '+FN,'#fff',4,Math.min(1,k*6));
  if(k>.15){const s=ez((k-.15)/.3),sz=fz(mainT+'!',Math.round(26+s*30));T(mainT+'!',VW/2+sh,y0-8,sz+'px '+FN,(window.BBGOKU&&BBGOKU.ttc(f))||'#ffd84a',8,Math.min(1,(k-.15)*6),f.c3||'#000')}
  if(k>.5){const a=Math.min(1,(k-.5)*5);T('\u2014 '+form+' \u2014',VW/2,y0+18,'20px '+FN,col,4,a)}
  if(k>.68){const n=Math.floor(cl((k-.68)/.28,0,1)*q.length);T(q.slice(0,n),VW/2,y0+42,'italic 14px system-ui','#fff',4,1)}}
 else{const role=(typeof BBK!=='undefined'&&BBK[b.name]&&BBK[b.name].rl)||'';
  T(f.name.toUpperCase()+'  \u00b7  ULTIMATE',VW/2,y0-46,'16px '+FN,'#fff',4,Math.min(1,k*6));
  if(k>.1){const s=ez((k-.1)/.3),sz=fz(mainT,Math.round(30+s*28));T(mainT,VW/2+sh,y0+4,sz+'px '+FN,col,8,Math.min(1,(k-.1)*6),f.c3||'#000');cx.strokeStyle=col;cx.lineWidth=4;cx.globalAlpha=Math.min(1,(k-.1)*4);cx.beginPath();cx.moveTo(VW/2-190*s,y0+14);cx.lineTo(VW/2+190*s,y0+14);cx.stroke();cx.globalAlpha=1}
  if(k>.55&&role)T('\u2014 '+role.toUpperCase()+' \u00b7 SIGNATURE TECHNIQUE \u2014',VW/2,y0+36,'italic 13px system-ui','#fff',4,Math.min(1,(k-.55)*4))}}
function introTxt(){const boss=G.lv&&G.lv.bs,tt=performance.now()/1000,e=G.cd>.8?Math.min(1,(1.6-G.cd)/.3):1;
 const tx=(t,y,font,fill,lw,a)=>{cx.globalAlpha=a==null?e:a;cx.font=font;cx.lineWidth=lw;cx.lineJoin='round';cx.strokeStyle='#000';cx.strokeText(t,VW/2,y);cx.fillStyle=fill;cx.fillText(t,VW/2,y);cx.globalAlpha=1};
 cx.textAlign='center';cx.textBaseline='alphabetic';
 if(G.cd<=.8){tx('FIGHT!',150,Math.round(70+(.8-G.cd)/.8*26)+'px '+FN,'#ffd84a',8,1);return}
 if(boss){const bs=G.lv.bs,bq=BQ[G.lv.ar]||{e:(bs&&bs.n)||"BOSS",q:""};cx.globalAlpha=e*(.22+.12*Math.sin(tt*18));cx.fillStyle='#ff1030';cx.fillRect(0,92,VW,150);cx.globalAlpha=1;
  tx('\u26A0  WARNING  \u00b7  BOSS BATTLE  \u26A0',116,'20px '+FN,'#ff4d6a',5);tx(bs.n,168,Math.round(46+e*22)+'px '+FN,bs.c,8);tx(bq.e,196,'20px '+FN,'#fff',5);tx('\u201c'+bq.q+'\u201d',226,'italic 16px system-ui','#ffd84a',4)}
 else if(G.mode==='camp'){const L=G.lv.L,ar=AREAS[G.lv.ar],foe=G.fs[1]?G.fs[1].name:'',line=G.lv.ch?'CHAMPION DUEL \u2014 one elite foe, enhanced power':G.lv.m?MODS[G.lv.m][0].toUpperCase()+' \u2014 '+MODS[G.lv.m][1]:AREA_STORY[G.lv.ar];
  tx('LEVEL '+L,140,'72px '+FN,'#ffd84a',8);tx(ar.n.toUpperCase(),176,'24px '+FN,'#fff',5);tx(G.fs[0].name+'  VS  '+foe,206,'20px '+FN,'#9fe8ff',5);
  cx.font='italic 14px system-ui';tx(line,232,'italic 14px system-ui','#fff',4)}
 else{tx('ROUND 1',140,'72px '+FN,'#ffd84a',8);tx(G.fs[0].name+'  VS  '+G.fs[1].name,190,'26px '+FN,'#fff',5)}}

function bar(x,y,w,h,p,c,c2){cx.fillStyle='#000a';cx.fillRect(x-2,y-2,w+4,h+4);cx.fillStyle=c2||'#333';cx.fillRect(x,y,w,h);cx.fillStyle=c;cx.fillRect(x,y,w*cl(p,0,1),h)}
const TI={};function timg(i){if(!TI[i]){const m=new Image();m.src=thumb(i);TI[i]=m}return TI[i]}
function rr(x,y,w,h,r){cx.beginPath();cx.moveTo(x+r,y);cx.arcTo(x+w,y,x+w,y+h,r);cx.arcTo(x+w,y+h,x,y+h,r);cx.arcTo(x,y+h,x,y,r);cx.arcTo(x,y,x+w,y,r);cx.closePath()}
function pbar(x,y,w,h,p,c1,c2,gh){rr(x,y,w,h,h/2);cx.fillStyle='#000a';cx.fill();if(gh>p){rr(x,y,Math.max(h,w*cl(gh,0,1)),h,h/2);cx.fillStyle='#ffffff66';cx.fill()}
 if(p>0){const g=cx.createLinearGradient(0,y,0,y+h);g.addColorStop(0,c1);g.addColorStop(1,c2||c1);rr(x,y,Math.max(h,w*cl(p,0,1)),h,h/2);cx.fillStyle=g;cx.fill()}}
const HW=268,HY=8;
function panel(f,x,right,boss,badge){const p=f.hp/f.mh,col=boss?f.boss.c:p>.5?'#3fe08a':p>.25?'#ffc84a':'#ff4d4d';f.hg=Math.max(f.hp,f.hg==null?f.hp:f.hg);f.hg+=(f.hp-f.hg)*.08;
 cx.save();cx.globalAlpha=.82;rr(x,HY,HW,60,12);cx.fillStyle='#0a0e1e';cx.fill();cx.globalAlpha=1;cx.lineWidth=2;cx.strokeStyle=right?'#ff4d6a':'#4ab8ff';rr(x,HY,HW,60,12);cx.stroke();
 const px=right?x+HW-34:x+34,py=HY+30;cx.beginPath();cx.arc(px,py,23,0,TAU);cx.fillStyle='#1d2547';cx.fill();cx.save();cx.beginPath();cx.arc(px,py,22,0,TAU);cx.clip();const im=timg(f.di);if(im.complete&&im.naturalWidth)cx.drawImage(im,px-26,py-24,52,52);cx.restore();cx.lineWidth=2;cx.strokeStyle=f.tf>0?'#ffd84a':'#ffffff55';cx.beginPath();cx.arc(px,py,23,0,TAU);cx.stroke();
 const bx=right?x+10:x+64,bw=HW-74;cx.textBaseline='top';cx.textAlign=right?'right':'left';cx.fillStyle='#fff';cx.font='14px '+FN;cx.lineWidth=3;cx.lineJoin='round';cx.strokeStyle='#000c';{const nx=right?bx+bw:bx;cx.strokeText(f.name,nx,HY+3,bw-64);cx.fillStyle=f.tf>0?'#ffd84a':'#fff';cx.fillText(f.name,nx,HY+3,bw-64)}
 {const ch=f.tf>0?(f.boss?'ENRAGED':(f.tf>100?'FORM ACTIVE':'FORM '+Math.ceil(f.tf)+'s')):f.kq>.3?'CHARGING KI':f.boss?'BOSS':f.en>=cost(f,'ux')?'ULT READY!':f.en>=TFC?'TRANSFORM!':f.en>=cost(f,'sx')?'SPECIAL READY':'';
 if(ch){const bl=.65+.35*Math.sin(performance.now()/110),nx=right?bx:bx+bw;cx.font='bold 10px system-ui';cx.textAlign=right?'left':'right';cx.lineWidth=3;cx.strokeStyle='#000c';cx.strokeText(ch,nx,HY+5);cx.globalAlpha=f.tf>0?1:bl;cx.fillStyle=f.tf>0||f.kq>.3?'#ffd84a':f.boss?'#ff7a8a':f.en>=cost(f,'ux')?'#fff2a0':f.en>=TFC?'#e0a6ff':'#9ff0ff';cx.fillText(ch,nx,HY+5);cx.globalAlpha=1}}
 pbar(bx,HY+20,bw,14,p,col,col,f.hg/f.mh);
 {const ht=Math.ceil(f.hp)+' / '+Math.ceil(f.mh);cx.textAlign='center';cx.textBaseline='middle';cx.font='bold 10px system-ui';cx.lineWidth=3;cx.strokeStyle='#000d';cx.strokeText(ht,bx+bw/2,HY+27.5);cx.fillStyle='#fff';cx.fillText(ht,bx+bw/2,HY+27.5);cx.textBaseline='top'}
 const my=HY+47;
 if(!boss&&!f.boss){const K=f.K,em=f.em,fl=f.ne>0&&((G.t*14|0)%2),chq=f.kq>.3,sxC=cost(f,'sx'),uxC=cost(f,'ux');
  pbar(bx,my,bw,7,f.en/em,fl?'#ff5a6a':chq?'#ffd84a':f.en>=uxC?'#bfefff':'#4ad8ff',fl?'#a01830':chq?'#ff9a1f':'#2a9ad8');
  for(const[v,c]of[[sxC,'#ffffffcc'],[uxC,'#ffd84a'],[TFC,'#c06bff']]){const px=bx+bw*cl(v/em,0,1);cx.fillStyle=c;cx.fillRect(px-.75,my-1,1.5,9)}
  cx.font='bold 9px system-ui';cx.lineWidth=2.5;cx.strokeStyle='#000b';cx.textBaseline='top';cx.textAlign='left';
  const l1='ENERGY '+Math.floor(f.en)+'/'+em;cx.strokeText(l1,bx+2,my-11);cx.fillStyle=fl?'#ff9aa8':'#bfefff';cx.fillText(l1,bx+2,my-11);
  cx.textAlign='right';const l2='SP '+sxC+'  ULT '+uxC+'  TF '+TFC;cx.strokeText(l2,bx+bw-2,my-11);cx.fillStyle='#d8e4ff';cx.fillText(l2,bx+bw-2,my-11);
  if(f.tf>0)pbar(bx,my+9,bw,3,f.tf/18,'#ffd84a','#ff9a1f')}
 if(badge){cx.textAlign=right?'left':'right';cx.fillStyle='#ff4d6a';cx.font='11px '+FN;cx.fillText(badge,right?x+4:x+HW-4,HY+HW*0+66-6+6)}
 cx.restore()}
function hud(){const a=G.fs[0],sc=G.mode==='camp';cx.textBaseline='top';
 panel(a,10,0);const rx=VW-HW-62;
 if(sc){const bs=G.fs.find(f=>f.boss&&f.hp>0),en=G.fs.filter(f=>f.team&&f.hp>0),tg=bs||en[0]||G.fs.find(f=>f.team);if(tg)panel(tg,rx,1,!!bs,!bs&&en.length>1?'x'+en.length:'');
  for(const f of en)if(f!==tg&&f.hp>0)pbar(f.x-24,f.y-f.r*2-18,48,6,f.hp/f.mh,'#ff4d4d','#c02a2a')}
 else panel(G.fs[1],rx,1);
 const mid=VW/2-4,lbl=sc?(G.x?XM[G.x.t][0].toUpperCase()+(G.x.t==='train'?'':' '+XW[G.x.t]+' '+(G.x.w+1)):'LEVEL '+G.lv.L)+' \u00b7 '+AREAS[G.lv.ar].n.toUpperCase():'VERSUS',tm=sc?(G.tl?Math.ceil(G.tl)+'s':''):String(Math.ceil(G.tl));
 cx.globalAlpha=.82;rr(mid-70,HY,140,sc?36:44,12);cx.fillStyle='#0a0e1e';cx.fill();cx.globalAlpha=1;cx.lineWidth=2;cx.strokeStyle='#ffffff33';rr(mid-70,HY,140,sc?36:44,12);cx.stroke();
 cx.textAlign='center';cx.fillStyle='#ffd84a';if(sc){cx.font='bold 9px system-ui';cx.fillText(lbl,mid,HY+6,132);cx.fillStyle='#fff';cx.font='15px '+FN;cx.fillText(tm||'\u221e',mid,HY+19)}else{cx.font='28px '+FN;cx.fillText(tm,mid,HY+8)}
 if(G.cm>1){cx.textAlign='left';cx.fillStyle='#ffd84a';cx.font='26px '+FN;cx.lineWidth=4;cx.strokeStyle='#000';cx.strokeText(G.cm+' HIT COMBO',14,82);cx.fillText(G.cm+' HIT COMBO',14,82);
  const cr=G.cm>=30?['GODLIKE!!','#ff4d6a']:G.cm>=20?['UNREAL!','#ff9a3a']:G.cm>=12?['AMAZING!','#ffd84a']:G.cm>=6?['GREAT!','#8aff7a']:G.cm>=3?['NICE','#9fe8ff']:null;if(cr){cx.font='16px '+FN;cx.lineWidth=3;cx.strokeText(cr[0],14,112);cx.fillStyle=cr[1];cx.fillText(cr[0],14,112)}}}
function render(){const sc=cv.width/VW;cx.setTransform(sc,0,0,sc,0,0);cx.globalCompositeOperation='source-over';cx.globalAlpha=1;cx.shadowBlur=0;
 const sh=G.sh>0?G.sh:0,c=G.cine;let fx0=VW/2,fy0=GY-110,z=1;const al=G.fs.filter(f=>f.hp>0);if(al.length){let mn=1e9,mx=-1e9;for(const f of al){mn=Math.min(mn,f.x);mx=Math.max(mx,f.x)}fx0=(mn+mx)/2;z=cl(1.4-(mx-mn)/600,1,1.3)}
 if(c){fx0=c.f.x;fy0=c.f.y-30;z=1.55}
 if(G.cxp==null){G.cxp=fx0;G.cyp=fy0;G.cz=1}
 const cz=G.cz=(G.cz||1)+(z-(G.cz||1))*.12;G.cxp+=(fx0-G.cxp)*.12;G.cyp+=(fy0-G.cyp)*.12;
 const hz=VW/2/cz,vz=VH/2/cz,px=cl(G.cxp,hz,VW-hz),py=cl(G.cyp,vz,VH-vz),cam=()=>{cx.translate(VW/2,VH/2);cx.scale(cz,cz);cx.translate(-px,-py)};
 cx.save();if(sh)cx.translate((rn()-.5)*sh,(rn()-.5)*sh);cam();drawBG(px);
 cx.globalAlpha=.75;if(!(window.BBAV&&BBAV.on))for(const p of G.am){cx.fillStyle=['#ffb8d0','#f0d090','#ffffff','#ff8a30','#c080ff','#cfe8ff','#9be07a','#ffffff','#d040ff','#ffd84a','#31f0ff','#ffe0a0','#7ae8ff','#ff6bf0','#cfe8ff','#ffd890','#b8ff6a','#ff7a3a','#7affc8','#ffb86a','#ffd070','#fff0a0','#5affd0','#ff9a5a','#bff4ff','#6aff9a','#fff4c0','#d8a0ff'][G.ar]||'#ffffff';cx.fillRect(p.x,p.y,p.s,G.ar===5?p.s*6:p.s)}cx.globalAlpha=1;
 for(const f of G.fs){cx.fillStyle='#0005';cx.beginPath();cx.ellipse(f.x,GY+4,Math.max(1,f.r*(1-(GY-f.y)/400)),6,0,0,TAU);cx.fill();cx.strokeStyle=f.team?'#ff4d4d':'#4ab8ff';cx.lineWidth=2;cx.beginPath();cx.ellipse(f.x,GY+4,f.r+4,8,0,0,TAU);cx.stroke()}
 for(const f of G.fs)if(f.tf>0&&!f.boss&&f.hp>0){cx.globalAlpha=.5+.3*Math.sin(G.t*8);cx.strokeStyle=f.c2;cx.lineWidth=3;cx.beginPath();cx.ellipse(f.x,GY+4,f.r*(1.6+.2*Math.sin(G.t*6)),11,0,0,TAU);cx.stroke();cx.globalAlpha=1}
 for(const f of G.fs)body(f);
 for(const b of G.bm)drawBeam(b);
for(const p of G.pj)drawPJ(p);try{PXD()}catch(e){}
for(const e of G.fx){const k=Math.max(0,e.l/e.m);cx.globalAlpha=k;
  if(e.k==='ring'){cx.strokeStyle=e.c;cx.lineWidth=8*k+2;cx.beginPath();cx.arc(e.x,e.y,Math.max(0,e.r*(1-k)),0,TAU);cx.stroke()}
  else if(e.k==='beam'){const w=30+90*Math.sin(k*Math.PI*.9),x0=e.d>0?e.x:0,x1=e.d>0?VW:e.x;cx.fillStyle=e.c;cx.fillRect(x0,e.y-w/2,x1-x0,w);cx.fillStyle='#fff';cx.fillRect(x0,e.y-w*.22,x1-x0,w*.44)}
  else if(e.k==='hl'){cx.strokeStyle='#fff';cx.lineWidth=3*k+1;cx.beginPath();for(let i=0;i<9;i++){const an=i/9*TAU+e.x*.1,r0=e.s*(.25+.5*(1-k)),r1=e.s*(.55+.7*(1-k));cx.moveTo(e.x+Math.cos(an)*r0,e.y+Math.sin(an)*r0);cx.lineTo(e.x+Math.cos(an)*r1,e.y+Math.sin(an)*r1)}cx.stroke()}
  else if(e.k==='zp'){for(let i=0;i<4;i++){const an=i*1.57+e.x;jag(e.x,e.y,e.x+Math.cos(an)*e.s,e.y+Math.sin(an)*e.s,4,14,[[e.c,5*k+1],['#fff',2*k+1]])}}
  else if(e.k==='gh'){cx.fillStyle=e.c;cx.beginPath();cx.arc(e.x,e.y-e.r,e.r*.95,0,TAU);cx.fill()}
  else if(e.k==='arc'){cx.save();cx.translate(e.x,e.y);cx.scale(e.d,1);cx.strokeStyle='#fff';cx.lineWidth=(e.i===2?11:7)*k+2;cx.beginPath();cx.arc(-e.s*.25,0,e.s*.8,-1.1+e.i*.45,.8+e.i*.45);cx.stroke();cx.strokeStyle=e.c;cx.lineWidth=3;cx.beginPath();cx.arc(-e.s*.25,0,e.s*.95,-1.1+e.i*.45,.8+e.i*.45);cx.stroke();cx.restore()}
  else if(e.k==='sp'){const L=e.s*(1.2-k);cx.strokeStyle='#fff';cx.lineWidth=3;cx.beginPath();for(let a=0;a<8;a++){const an=a*Math.PI/4+.2;cx.moveTo(e.x+Math.cos(an)*L*.3,e.y+Math.sin(an)*L*.3);cx.lineTo(e.x+Math.cos(an)*L,e.y+Math.sin(an)*L)}cx.stroke();cx.fillStyle=e.c;cx.beginPath();cx.arc(e.x,e.y,e.s*.35*k,0,TAU);cx.fill()}
  else if(e.k==='sl'){cx.strokeStyle='#fff';cx.lineWidth=6*k+1;cx.beginPath();cx.moveTo(e.x-Math.cos(e.a)*70,e.y-Math.sin(e.a)*70);cx.lineTo(e.x+Math.cos(e.a)*70,e.y+Math.sin(e.a)*70);cx.stroke();cx.strokeStyle=e.c;cx.lineWidth=2;cx.stroke()}
  else if(e.k==='cr'){const L=e.r*(1-k);cx.strokeStyle='#fff';cx.lineWidth=4;cx.beginPath();for(const d of[-1,1]){cx.moveTo(e.x,GY+2);for(let q=1;q<=6;q++)cx.lineTo(e.x+d*L*q/6,GY+2+(q%2?8:-3))}cx.stroke();cx.fillStyle=e.c;cx.globalAlpha=k*.5;cx.beginPath();cx.ellipse(e.x,GY,L,18*k,0,0,TAU);cx.fill()}
  else if(e.k==='lt'){jag(e.x,-10,e.x,GY,9,70,[[e.c,9*k+2],['#fff',3*k+1]])}
  else if(e.k==='pil'){const h=e.s*Math.sin((1-k)*Math.PI)*1.5;if(!(e.th&&drawPil(e,h))){cx.fillStyle=e.c;cx.strokeStyle='#fff';cx.lineWidth=3;cx.beginPath();cx.moveTo(e.x-22,GY+4);cx.lineTo(e.x-5,GY-h);cx.lineTo(e.x+6,GY-h*.85);cx.lineTo(e.x+22,GY+4);cx.closePath();cx.fill();cx.stroke()}}
  else if(e.k==='ch'&&!(e.o.cps&&e.o.cps.orb)){const o=e.o,q=1-k;cx.save();cx.globalAlpha=.55*k;cx.strokeStyle=e.c;cx.lineWidth=2.5;cx.beginPath();cx.arc(o.x,o.y-o.r,o.r*(1.15+q*.6),0,TAU);cx.stroke();cx.restore()}
  else if(e.k==='ch'){const o=e.o,q=1-k,x=o.x+o.f*o.r*1.1,y=o.y-o.r,r=Math.max(2,6+q*22);glow(x,y,r*2.2,e.c);cx.fillStyle='#fff';for(let i=0;i<8;i++){const a=i*.8+G.t*9,rr=(1-q)*70+r;cx.fillRect(x+Math.cos(a)*rr-1.5,y+Math.sin(a)*rr-1.5,3,3)}}
  else if(e.k==='pl'){const w=70*Math.sin(k*Math.PI);const g=cx.createLinearGradient(0,0,0,GY);g.addColorStop(0,H6(e.c)+'00');g.addColorStop(1,e.c);cx.fillStyle=g;cx.fillRect(e.x-w/2,0,w,GY);cx.fillStyle='#fff';cx.fillRect(e.x-w/6,0,w/3,GY)}
   else if(e.k==='pf'){const p=1-k,fxp=e.x-e.d*30*k,r=15;cx.globalAlpha=Math.min(1,k*3);cx.strokeStyle='#fff';cx.lineWidth=2.5;for(let i=-2;i<=2;i++){cx.beginPath();cx.moveTo(fxp-e.d*20,e.y+i*6);cx.lineTo(fxp-e.d*(50+Math.abs(i)*8),e.y+i*6);cx.stroke()}
    cx.fillStyle='#d92b2b';cx.strokeStyle='#15101a';cx.lineWidth=2.5;cx.beginPath();cx.arc(fxp,e.y,r,0,TAU);cx.fill();cx.stroke();cx.fillStyle='#fff';cx.beginPath();cx.rect(fxp-e.d*r*1.3-3,e.y-6,6,12);cx.fill();cx.stroke();cx.fillStyle='#ffffff90';cx.beginPath();cx.arc(fxp-3,e.y-4,3.5,0,TAU);cx.fill()}
   else if(e.k==='fst'){const p=1-k,q=p<.35?p/.35:1-(p-.35)/.65*.9,L=e.len*q,x1=e.x+e.d*L;cx.lineCap='round';cx.globalAlpha=Math.min(1,k*3);cx.strokeStyle=e.c;cx.lineWidth=e.w*.38;cx.beginPath();cx.moveTo(e.x,e.y);cx.lineTo(x1,e.y);cx.stroke();cx.strokeStyle='#fff';cx.lineWidth=e.w*.14;cx.stroke();cx.fillStyle=e.c;cx.strokeStyle='#15101a';cx.lineWidth=3;cx.beginPath();cx.arc(x1,e.y,e.w*(e.big?.8:.5),0,TAU);cx.fill();cx.stroke();cx.fillStyle='#fff';cx.beginPath();cx.arc(x1-e.d*e.w*.12,e.y-e.w*.1,e.w*.16,0,TAU);cx.fill();if(e.wave||e.big){cx.strokeStyle='#fff';cx.lineWidth=4;for(let i=0;i<3;i++){const xx=x1+e.d*(10+i*26*p);cx.beginPath();cx.moveTo(xx,e.y-e.w*(.5+i*.25));cx.lineTo(xx+e.d*12,e.y);cx.lineTo(xx,e.y+e.w*(.5+i*.25));cx.stroke()}}}
   else if(e.k==='ob'){const p=e.t===1?1-k:1,r=Math.max(3,e.r*(e.t===1?.15+.85*p:.7+.15*Math.sin(G.t*9)));glow(e.x,e.y,r*1.6,e.c);cx.fillStyle='#fff';for(let i=0;i<10;i++){const a=i*.63+G.t*7,rr=r*(1.2+.5*Math.sin(G.t*5+i));cx.fillRect(e.x+Math.cos(a)*rr-1.5,e.y+Math.sin(a)*rr-1.5,3,3)}}
   else if(e.k==='bd'){const o=e.o;cx.strokeStyle=e.c;cx.lineWidth=4;cx.globalAlpha=Math.min(1,k*2);for(let i=0;i<4;i++){const y=o.y-o.r+(i-1.5)*o.r*.55,w=o.r*(1.35-Math.abs(i-1.5)*.15);cx.beginPath();cx.ellipse(o.x,y,w,5+Math.sin(G.t*10+i)*2,0,0,TAU);cx.stroke()}}
  cx.globalAlpha=1}
 try{window.BBSIG&&window.BBSIG.draw&&window.BBSIG.draw(cx)}catch(e){}cx.globalAlpha=1;
 for(const p of G.pa){cx.globalAlpha=Math.max(0,p.l/p.m);cx.fillStyle=p.c;cx.fillRect(p.x-2,p.y-2,4,4)}cx.globalAlpha=1;
 cx.textAlign='center';for(const p of G.po){cx.globalAlpha=Math.min(1,p.l*2);cx.font=p.s+'px '+FN;cx.lineWidth=4;cx.strokeStyle='#000';cx.strokeText(p.t,p.x,p.y);cx.fillStyle=p.c;cx.fillText(p.t,p.x,p.y)}cx.globalAlpha=1;
 if(G.mod==='lowg'){}cx.restore();
 if(window.BBAV&&BBAV.on){try{BBAV.front(cx,G,QL,px)}catch(e){BBAV.on=0;console.warn('BBAV',e)}}

 if(G.tsT>0){const tq=G.ulf&&G.ulf.ui?.3:1;/* Ultra Instinct Goku: lighter tint so the silver effects stay bright */cx.fillStyle=G.tsC||'#222';cx.globalAlpha=Math.min(.5,G.tsT)*tq;cx.fillRect(0,0,VW,VH);cx.globalAlpha=Math.min(.35,G.tsT*.5)*tq;cx.fillStyle='#fff';for(let i=0;i<10;i++)cx.fillRect((i*97+G.t*40)%VW,0,2,VH);cx.globalAlpha=1}
 if(c){const f=c.f,k=1-c.t/c.T0,sx=(f.x-px)*cz+VW/2,sy=(f.y-f.r-py)*cz+VH/2,bh=Math.min(1,k*5)*46,tf=c.k==='t',fm=RS[f.di].f2;
  cx.fillStyle=`rgba(0,0,0,${Math.min(tf?.72:.6,k*3)})`;cx.fillRect(0,0,VW,VH);
  if(tf||!(window.BBCINE&&BBCINE.bg(cx,f,k,sx,sy))){cx.save();cx.translate(sx,sy);for(let i=0;i<30;i++){cx.rotate(TAU/30);cx.fillStyle=tf?f.tc:f.c2;cx.globalAlpha=.16+.25*Math.sin(G.t*30+i*1.7);cx.fillRect(60+k*50,-2,760,3+(i%3))}cx.restore();cx.globalAlpha=1;}
  cx.save();cx.translate(VW/2,VH/2);cx.scale(cz,cz);cx.translate(-px,-py);
  if(tf){const g2={...f,c2:f.tc,tf:1};cx.save();cx.translate(f.x,f.y-f.r);aura(g2,true,.3+k*.9);cx.restore();for(let i=0,n=2+(k*6|0);i<n;i++){const bx=f.x+(rn()-.5)*260;cx.globalAlpha=.9;jag(bx,-40,f.x+(rn()-.5)*50,f.y-f.r,8,50,[[f.tc,5],['#fff',2]])}cx.globalAlpha=1;try{window.BBAN&&BBAN.tcine&&BBAN.tcine(cx,f,k)}catch(e){}if(window.BBGOKU&&BBGOKU.isGoku(f))BBGOKU.cine(cx,f,k);if(window.BBSAI&&BBSAI.is(f))BBSAI.cine(cx,f,k)}
  cx.save();cx.translate((rn()-.5)*k*5,(rn()-.5)*k*5);body(f);if(tf&&fm&&fm.sp&&k>.72){const s=f.r/28*SS;cx.globalAlpha=Math.min(1,(k-.72)/.28);cx.drawImage(fm.sp,f.x-s/2,f.y-f.r-s/2,s,s);cx.globalAlpha=1}cx.restore();if(tf){try{window.BBAN&&BBAN.tfront&&BBAN.tfront(cx,f,k)}catch(e){}}
  if(!tf&&!(window.BBCINE&&BBCINE.orb(cx,f,k))){const q=8+k*34,x=f.x+f.f*f.r*1.3,y=f.y-f.r,g=cx.createRadialGradient(x,y,0,x,y,q*2);g.addColorStop(0,'#fff');g.addColorStop(.3,f.c2);g.addColorStop(1,f.c2+'00');cx.fillStyle=g;cx.beginPath();cx.arc(x,y,q*2,0,TAU);cx.fill();cx.fillStyle='#fff';for(let i=0;i<14;i++){const a=i*.9+G.t*10,rr=(1-k)*120+q;cx.fillRect(x+Math.cos(a)*rr-2,y+Math.sin(a)*rr-2,4,4)}}
  cx.restore();
  if(!tf&&window.BBCINE)BBCINE.screen(cx,f,k,c);
  cx.fillStyle='#000';cx.fillRect(0,0,VW,bh);cx.fillRect(0,VH-bh,VW,bh);cineTxt(c,k,f,tf,bh);cx.textBaseline='top'}
 if(G.fl>0){cx.fillStyle=`rgba(255,255,255,${Math.min(.8,G.fl)})`;cx.fillRect(0,0,VW,VH)}
 try{SCRFX()}catch(e){}
 hud();
 if(G.cd>0)introTxt();
 if(G.over){cx.save();cx.textAlign='center';cx.textBaseline='middle';cx.lineJoin='round';const big=G.over.w===true||G.over.why==='K.O.'?'K.O.!':G.over.why;
  cx.font='80px '+FN;cx.lineWidth=9;cx.strokeStyle='#000';cx.strokeText(big,VW/2,134);cx.fillStyle='#fff';cx.fillText(big,VW/2,134);
  {const sub=G.mode==='camp'?(G.over.w===true?'VICTORY!':'DEFEATED...'):(G.over.w===-1?'DRAW':(G.over.w===0?G.fs[0].name:G.fs[1].name)+' WINS!');cx.font='30px '+FN;cx.lineWidth=6;cx.strokeText(sub,VW/2,206);cx.fillStyle=G.over.w===true||G.mode!=='camp'?'#ffd84a':'#ff7a8a';cx.fillText(sub,VW/2,206)}
  cx.restore()}}
function buttons(){const h=G.fs[0],set=(id,rd,p,t)=>{const b=BTN[id]||(BTN[id]={el:Q('#'+id),lb:null,rd:null,pd:-1,t:null});if(!b.lb)b.lb=Q('.lb',b.el);
  rd=!!rd;if(b.rd!==rd){b.rd=rd;b.el.classList.toggle('rd',rd)}
  const pd=rd?0:Math.round(cl(1-p,0,1)*60)*6;if(b.pd!==pd){b.pd=pd;b.el.style.setProperty('--pd',pd+'deg')}
  if(t!=null&&b.t!==t){b.t=t;b.lb.textContent=t}};
 {const sx=cost(h,'sx'),ux=cost(h,'ux'),tx=TFC;set('bS',h.en>=sx,h.en/sx,'SPECIAL '+sx);set('bU',h.en>=ux,h.en/ux,'ULT '+ux);set('bT',h.en>=tx&&h.tf<=0,h.tf>0?1:h.en/tx,h.tf>0?(h.tf>100?'ACTIVE':Math.ceil(h.tf)+'s'):'FORM '+tx);set('bD',h.dc<=0,1-h.dc/.9);set('bK',h.en<h.em,h.en/h.em)}}
const BTN={};
/* ---------- loop / lifecycle ---------- */
function frame(ts){raf=requestAnimationFrame(frame);if(!G){clearFX();return}const raw=(ts-lt)/1000||.016,dt=Math.max(0,Math.min(.05,raw));lt=ts;
 if(!G.paused&&raw<.25){fEma+=(raw*1000-fEma)*.06;if(++fCnt>=90){fCnt=0;if(S.gq!==2&&QL>1&&fEma>25){QL--;fEma=16.7;bb.classList.add('lowfx')}}}
 if(!G.paused){if(G.cd>0){const n=Math.ceil(G.cd/.8);G.cd-=dt;if(Math.ceil(G.cd/.8)!==n&&G.cd>0)SFX.tk();for(const k of['atk','jmp','dod','spc','ult','trf']){I1[k]=0;I2[k]=0}}
  else if(G.over){G.over.t-=dt;G.sl=.4;const d2=dt*.3;if(G.hs>0)G.hs-=dt;else step2(d2);if(G.over.t<=0&&!G.done){G.done=1;finish();return}}
  else if(G.hs>0)G.hs-=dt;else step2((G.sl>0?dt*.4:dt)*(G.spd||1));
  if(G.sl>0)G.sl-=dt;if(G.sh>0)G.sh=Math.max(0,G.sh-dt*40);if(G.fl>0)G.fl-=dt*2;
  for(const a of[G.pa,G.po]){for(let i=a.length-1;i>=0;i--){const p=a[i];p.l-=dt;if(p.vx!=null){p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=300*dt}else p.y-=40*dt;if(p.l<=0)a.splice(i,1)}}
  for(let i=G.fx.length-1;i>=0;i--)if((G.fx[i].l-=dt)<=0)G.fx.splice(i,1);
  {const cap=QL>1?120:QL?70:45;if(G.fx.length>cap)G.fx.splice(0,G.fx.length-cap)}
  for(const f of G.fs)if(f.dead)f.dead+=dt;amb(dt)}
 if((hudT-=dt)<=0){hudT=.1;buttons()}
 if(QL>1){render()}else if(ts-(frame.lr||0)>=15&&(QL>0||(fSkip^=1))){frame.lr=ts;render()}}
function step2(dt){const n=Math.ceil(dt/.017),h=dt/n;for(let i=0;i<n&&!G.over||(G.over&&i<n);i++)step(h)}
/* v21.10: particles / overlays live outside G, so wipe them whenever a match ends or a new one starts */
function clearFX(){try{PX.length=0}catch(e){}try{AX.length=0;OVX.t=0}catch(e){}try{SLN.l=0}catch(e){}try{window.BBSIG&&BBSIG.clear&&BBSIG.clear()}catch(e){}}
function stop(){G&&(G.paused=1);clearFX();pz.style.display='none';ctl.classList.remove('on')}
function begin(g){G=Object.assign({fs:[],bm:[],am:[],kills:0,pj:[],pa:[],po:[],fx:[],q:[],t:0,sh:0,hs:0,fl:0,sl:0,cm:0,ctm:0,mc:0,dmg:0,cd:1.6,over:null,cine:null,paused:0,mt:2,mod:'',lowg:0},g);clearFX();
 Object.assign(I2,mkIn());bg=mkBG(G.ar);ui.classList.remove('on');bb.classList.remove('menu');pz.style.display='grid';fit();
 const touch=S.tc===1||(S.tc===0&&(matchMedia('(pointer:coarse)').matches||'ontouchstart' in window));ctl.classList.toggle('on',touch);ctl.style.setProperty('--k',[.85,1,1.2][S.cs]);resetIn();
 cancelAnimationFrame(raf);lt=performance.now();raf=requestAnimationFrame(frame)}
const BN=['BROLY','CHAOS','ESDEATH','MAGMA','ANOS','TESLA','KITSUNE','GALE','SUKUNA','ZENO','GENOS','WHITEBEARD','ULQUIORRA','JIREN','PRISM','GOLEM','TOXIN','KAIDO','SERAPH','ZORO','WHIS','ESCANOR','MAELSTROM','MADARA','ASTRAEA','ACCELERATOR','YHWACH','AINZ','SASUKE','BLOOM','MUZAN','FRIEZA','YUTA','KAGUYA'],ix=n=>RS.findIndex(t=>t.name===n);
function startLevel(L){const lv=lvl(L),u=UP(),b=ST();if(!ownd(S.hero))S.hero=STARTER;
 const h=mk(S.hero,0,160,{hp:100*b*u.h,dm:b*u.d,eg:u.e,in:I1});const fs=[h];
 lv.es.forEach((e,i)=>{const bo=lv.bs;let di=e.di;if(di===S.hero)di=(di+1)%RS.length;
  const o=bo?{di:ix(BN[lv.ar]),hp:(200+L*12-Math.max(0,L-30)*4)*(e.hx||1),dm:e.dm+.25,sp:bo.sp,r:bo.r,armor:bo.ar,boss:Object.assign({k:L%30===0?'x':0},bo),name:bo.n,c:bo.c,ai:{a:.9,tf:0}}:{di,hp:e.hp*(e.el?1.5:1),dm:e.dm*(e.el?1.15:1),sp:e.sp,ai:{a:e.a,tf:e.tf},armor:lv.m==='armor'?.25:0,r:lv.ch?38:e.el?31:28,elite:e.el};
  fs.push(mk(o.di,1,VW-160-i*90,o))});
 begin({mode:'camp',lv,fs,ar:lv.ar,mod:lv.m,lowg:lv.m==='lowg'||LOWG.includes(lv.ar),ice:lv.ar===2,tl:lv.t});G.lv=lv}
function startVS(){const v=S.vs,df=[.35,.6,.9][v.df],a=mk(ownd(v.p1)?v.p1:STARTER,0,200,{in:I1,hp:100*UP().h,dm:UP().d,eg:UP().e}),b=mk(v.p2,1,VW-200,v.m==='ai'?{ai:{a:df,tf:df>.5},dm:[.8,1,1.2][v.df]}:{in:I2});
 begin({mode:'vs',fs:[a,b],ar:v.ar,tl:60,loc:v.m==='loc',lowg:LOWG.includes(v.ar),ice:v.ar===2})}
function pause(){if(!G||G.over)return;if(G.paused){G.paused=0;ui.classList.remove('on');bb.classList.remove('menu');lt=performance.now();return}G.paused=1;resetIn();show(`<div class="top"><h2>Paused</h2></div><div class="pt"><button class="b m" data-a="resume">${ic('play')}Resume</button><button class="b" data-a="retry">${ic('redo')}Restart</button><button class="b" data-a="${G.x?'modes':G.mode==='camp'?'camp':G.mode==='bvb'?'bvb':'vs'}">${ic('list')}${G.x?'Modes':G.mode==='camp'?'Levels':G.mode==='bvb'?'Setup':'Fighters'}</button><button class="b" data-a="set">${ic('gear')}Settings</button><button class="b r" data-a="home">${ic('home')}Menu</button></div>`)}
pz.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();pause()});
/* ---------- extra game modes (v10) ---------- */
const XM={surv:['Survival','Endless waves. You heal a little between fights. How long can you last?','skull'],rush:['Boss Rush','Face every area boss back to back with short breaks.','swords'],tour:['Tournament','Win three bracket rounds against rising rivals. The final is a champion.','star'],train:['Training','Infinite KI and a harmless dummy. Practice combos and specials.','fist'],
 trial:['Time Rush','60 seconds on the clock. Every foe you drop adds 4 seconds. Chain KOs for a high score.','bolt'],iron:['Iron Gauntlet','Eight foes in a row with NO healing. Each is tougher than the last, and the last is an elite.','shield'],mirror:['Mirror Duel','Fight a stronger clone of your own fighter, three rounds.','vs']},XW={surv:'WAVE',rush:'BOSS',tour:'ROUND',trial:'KO',iron:'FOE',mirror:'ROUND'},XH={surv:.2,rush:.3,tour:.35,trial:.08,iron:0,mirror:.25},XN={tour:3,rush:BOSS.length,iron:8,mirror:3},XBU={surv:'waves',trial:'foes',rush:'/ '+BOSS.length+' bosses',tour:'/ 3 rounds',iron:'/ 8 foes',mirror:'/ 3 rounds'},XUN={surv:'waves cleared',trial:'foes defeated',rush:'bosses beaten',iron:'foes beaten',tour:'rounds won',mirror:'rounds won'},rnd=a=>a[Math.floor(rn()*a.length)];
function xArea(di,w,el){const un=AREAS.map((_,i)=>i).filter(i=>S.done>=i*6),ar=rnd(un);G.ar=ar;bg=mkBG(ar);G.lowg=LOWG.includes(ar);G.ice=ar===2;G.lv={L:w+1,ar,bs:null,ch:el,m:'',es:[{di}],t:0}}
function xFoe(w){const X=G.x,t=X.t;let di,o;
 if(t==='rush'){const ar=w%BOSS.length,L=ar*6+6,l=lvl(L),b=BOSS[ar],e=l.es[0];G.ar=ar;bg=mkBG(ar);G.lowg=LOWG.includes(ar);G.ice=ar===2;G.lv=l;
  return mk(ix(BN[ar]),1,VW-160,{hp:200+L*12,dm:e.dm+.25,sp:b.sp,r:b.r,armor:b.ar,boss:Object.assign({k:0},b),name:b.n,c:b.c,ai:{a:.9,tf:0}})}
 const pool=RS.map((_,i)=>i).filter(i=>i!==G.fs[0].di);
 if(t==='train'){di=ix('SAITAMA');o={hp:9999,dm:.0001,sp:1,ai:{a:.05,tf:0}}}
 else if(t==='tour'){di=rnd(pool);o={hp:55+w*45,dm:.6+w*.3,sp:1+w*.08,ai:{a:[.45,.7,.95][w],tf:w>0},r:w===2?34:28,elite:w===2}}
 else if(t==='iron'){const last=w===7;di=rnd(pool);o={hp:(46+w*26)*(last?1.5:1),dm:(.55+w*.1)*(last?1.2:1),sp:1+w*.045,ai:{a:Math.min(.97,.4+w*.08),tf:w>=3},r:last?36:28,elite:last};xArea(di,w,last)}
 else if(t==='mirror'){di=G.fs[0].di;o={hp:60+w*40,dm:.6+w*.28,sp:1+w*.06,ai:{a:[.5,.75,.95][w],tf:w>0},r:w===2?34:28,elite:w===2,name:'MIRROR '+((hero().disp||hero().name)+'').toUpperCase()};xArea(di,w,w===2)}
 else{const el=w%5===4,tr=t==='trial';di=rnd(pool);o={hp:(tr?28+w*5:36+w*7)*(el?1.8:1),dm:(tr?.5+w*.035:.5+w*.045)*(el?1.2:1),sp:Math.min(1.4,1+w*(tr?.01:.012)),ai:{a:Math.min(.97,.3+w*(tr?.022:.03)),tf:w>=8},r:el?34:28,elite:el};xArea(di,w,el)}
 return mk(di,1,VW-160,o)}
function startX(t){const u=UP(),b=ST(),h=mk(S.hero,0,160,{hp:100*b*u.h,dm:b*u.d,eg:u.e,in:I1});
 begin({mode:'camp',x:{t,w:0,d:0},fs:[h],ar:0,lv:{L:1,ar:0,bs:null,ch:0,m:'',es:[{di:0}],t:0},tl:t==='trial'?60:0});G.fs.push(xFoe(0))}
function xStep(dt){const X=G.x,h=G.fs[0];if(X.t==='train')h.en=h.em;
 if(h.hp<=0)return end(false,'DEFEATED');
 if(X.t==='trial'&&!G.over&&(G.tl-=dt)<=0){G.tl=0;return end(true,'TIME UP')}
 if(X.d>0){if((X.d-=dt)<=0){G.fs=G.fs.filter(f=>f===h||f.hp>0);G.fs.push(xFoe(X.w));pop(VW/2,110,XW[X.t]+' '+(X.w+1),'#ffd84a',30)}return}
 if(!G.fs.some(f=>f.team===1&&f.hp>0)&&!G.q.length){if(X.t==='train'){X.d=1;return}
  X.w++;if(X.w>=(XN[X.t]||1e9))return end(true,'VICTORY');
  if(XH[X.t]>0){h.hp=Math.min(h.mh,h.hp+h.mh*XH[X.t]);pop(h.x,h.y-70,'HEALED','#3fe08a',20)}if(X.t==='trial'){G.tl+=4;pop(h.x,h.y-100,'+4s','#ffd84a',22)}X.d=X.t==='trial'?.7:1.5}}
function finishX(){const o=G.over,X=G.x,w=o.w===true,t=X.t,B=S.bx=S.bx||{};let coin=0,gem=0;const n=X.w;
 if(t==='surv'){coin=n*14+G.kills*5;gem=Math.floor(n/5)}else if(t==='rush'){coin=n*60;gem=n*2+(w?20:0)}else if(t==='tour'){coin=n*80+(w?200:0);gem=w?8:0}else if(t==='trial'){coin=n*16+G.kills*5;gem=Math.floor(n/6)}else if(t==='iron'){coin=n*70+(w?300:0);gem=n+(w?12:0)}else if(t==='mirror'){coin=n*90+(w?250:0);gem=n*2+(w?6:0)}
 const nb=t!=='train'&&n>(B[t]||0);if(nb)B[t]=n;w?SFX.win():SFX.lose();S.coin+=coin;S.gem+=gem;save();stop();
 const ttl=t==='surv'?'WAVE '+(n+1):t==='trial'?'TIME UP':w?(t==='rush'?'RUSH CLEARED':t==='iron'?'GAUNTLET CLEARED':t==='mirror'?'MIRROR BROKEN':'CHAMPION'):'ELIMINATED';
 show(`<div class="rsw"><div class="rsl"><div class="rs" style="color:${w?'#ffd84a':'#ff5a7a'}">${ttl}</div><div class="st">${XM[t][0]} · ${n} ${XUN[t]}${nb?'<br><b class="rwd">NEW BEST!</b>':''} · best combo ${G.mc}<br><b class="rwd">+${coin} &#x1FA99; &nbsp; +${gem} &#x1F48E;</b></div></div><div class="hr"><button class="b m" data-a="retry">${ic('redo')}Play again</button><button class="b" data-a="modes">${ic('list')}Modes</button><button class="b" data-a="home">${ic('home')}Menu</button></div></div>`)}
function modes(){G=null;stop();const B=S.bx||{};show(top('Game modes','home',cur())+`<div class="bd"><div class="mg">${Object.keys(XM).map(k=>`<div class="mc m-${k}" data-a="xs" data-k="${k}">${ic(XM[k][2])}<b>${XM[k][0]}</b><small>${XM[k][1]}</small>${k==='train'?'':`<em>Best: ${B[k]||0} ${XBU[k]}</em>`}</div>`).join('')}</div></div>`)}
/* ---------- daily spin wheel (v10.1) ---------- */
Object.assign(VTO,LGV);Object.assign(TFQ,LGQ);
const dayKey=()=>{const d=new Date();return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate()};
const spinReady=()=>S.spin!==dayKey();/* one free spin per calendar day; an unused spin never carries over */
const untilNext=()=>{const n=new Date(),m=new Date(n.getFullYear(),n.getMonth(),n.getDate()+1),s=Math.max(0,Math.floor((m-n)/1000));return Math.floor(s/3600)+'h '+String(Math.floor(s%3600/60)).padStart(2,'0')+'m'};
const SPW=[['leg',2.5],['coinS',27.8],['coinL',17],['gemS',18],['gemL',8],['jackc',3],['jackg',2],['rare',12],['epic',7],['op',2.4],['m0',.1],['m1',.1],['m2',.1]];
const MYTH=['CHRONOS','ASTRAEA','ECLIPSE'],SLC={leg:[8],coinS:[0,4],gemS:[1],coinL:[2,7],rare:[3],gemL:[5],epic:[6],op:[9],jackc:[10],jackg:[10],m0:[11],m1:[11],m2:[11]};
const SLD=[['coinS','100+','#3a5a9a'],['gemS','5+','#7a3ac8'],['coinL','500+','#2a7a5a'],['rare','RARE','#2a8ad8'],['coinS','100+','#3a5a9a'],['gemL','25+','#a02ab0'],['epic','EPIC','#b05ae8'],['coinL','500+','#2a7a5a'],['leg','LEGEND','#e07a10'],['op','OP','#e0342e'],['jack','JACKPOT','#e0a020'],['myth','MYTHIC','#fff2a0']];
const rint=(a,b,s=1)=>a+Math.floor(rn()*((b-a)/s+1))*s;
function spinRoll(paid){let r=(window.crypto&&crypto.getRandomValues?crypto.getRandomValues(new Uint32Array(1))[0]/4294967296:rn())*100,id=SPW[SPW.length-1][0];for(const[k,w]of SPW){if(r<w){id=k;break}r-=w}
 const o={id,coin:0,gem:0,fi:-1,dup:0,tier:'c',title:'',sub:''},cls={rare:'R',epic:'E',leg:'L',op:'OP'}[id],comp={rare:25,epic:60,leg:100,op:120};
 if(id==='coinS'){o.coin=rint(100,250,10);o.title=o.coin+' Coins'}else if(id==='coinL'){o.coin=rint(400,800,50);o.title=o.coin+' Coins';o.tier='r'}
 else if(id==='gemS'){o.gem=rint(3,8);o.title=o.gem+' Gems';o.tier='r'}else if(id==='gemL'){o.gem=rint(15,30);o.title=o.gem+' Gems';o.tier='e'}
 else if(id==='jackc'){o.coin=2500;o.title='2,500 Coins';o.tier='j'}else if(id==='jackg'){o.gem=60;o.title='60 Gems';o.tier='j'}
 else{const pool=id[0]==='m'?[ix(MYTH[+id[1]])]:RS.map((_,i)=>i).filter(i=>RS[i].pay===cls&&!S.own[RS[i].name]);
  if(!pool.length||(id[0]==='m'&&S.own[RS[pool[0]].name])){o.gem=id[0]==='m'?300:comp[id];o.dup=1;o.title=id[0]==='m'?'Duplicate Mythic':'All '+cls+' owned';o.sub='Converted to '+o.gem+' gems';o.tier=id[0]==='m'?'m':id==='op'?'o':id==='leg'?'l':'e'}
  else{const i=id[0]==='m'?pool[0]:rnd(pool);o.fi=i;S.own[RS[i].name]=1;o.title=RS[i].disp||RS[i].name;o.sub=PB[RS[i].pay]+' FIGHTER UNLOCKED';o.tier=id[0]==='m'?'m':id==='op'?'o':id==='leg'?'l':id==='epic'?'e':'r'}}
 S.coin+=o.coin;S.gem+=o.gem;if(!paid)S.spin=dayKey();S.sw=(S.sw||0)+1;save();/* reward is saved BEFORE the animation, so a refresh cannot re-roll */
 const sl=SLC[id];o.slice=rnd(sl);return o}
const wsh=(h,t)=>{const n=parseInt(h.slice(1),16),f=v=>Math.round(t<0?v*(1+t):v+(255-v)*t);return'rgb('+f(n>>16)+','+f(n>>8&255)+','+f(n&255)+')'};
function wIcon(g,k,x,y,s,col){g.save();g.translate(x,y);g.lineJoin='round';g.lineWidth=s*.1;g.strokeStyle='#00000099';
 if(k==='coin'){g.fillStyle='#ffd84a';g.beginPath();g.arc(0,0,s*.5,0,7);g.fill();g.stroke();g.strokeStyle='#b87a14';g.lineWidth=s*.07;g.beginPath();g.arc(0,0,s*.33,0,7);g.stroke();g.fillStyle='#fff3a8';g.beginPath();g.arc(-s*.13,-s*.14,s*.1,0,7);g.fill()}
 else if(k==='gem'){const p=[[0,-.5],[.5,-.12],[0,.52],[-.5,-.12]];g.fillStyle='#7ae8ff';g.beginPath();p.forEach((q,i)=>g[i?'lineTo':'moveTo'](q[0]*s,q[1]*s));g.closePath();g.fill();g.stroke();g.fillStyle='#ffffffaa';g.beginPath();g.moveTo(0,-.5*s);g.lineTo(-.5*s,-.12*s);g.lineTo(0,-.12*s);g.closePath();g.fill();g.fillStyle='#2a8ad088';g.beginPath();g.moveTo(0,-.12*s);g.lineTo(.5*s,-.12*s);g.lineTo(0,.52*s);g.closePath();g.fill()}
 else if(k==='crown'){g.fillStyle='#ffd84a';g.beginPath();g.moveTo(-.5*s,.35*s);g.lineTo(-.5*s,-.25*s);g.lineTo(-.22*s,.05*s);g.lineTo(0,-.45*s);g.lineTo(.22*s,.05*s);g.lineTo(.5*s,-.25*s);g.lineTo(.5*s,.35*s);g.closePath();g.fill();g.stroke();g.fillStyle='#ff3d6e';g.beginPath();g.arc(0,.14*s,s*.09,0,7);g.fill()}
 else{const st=k==='spark',o=s*.54,ii=st?s*.17:s*.23,m=st?4:5;g.fillStyle=col||'#fff';g.beginPath();for(let q=0;q<m*2;q++){const r=q%2?ii:o,an=-Math.PI/2+q*Math.PI/m;g[q?'lineTo':'moveTo'](Math.cos(an)*r,Math.sin(an)*r)}g.closePath();g.fill();g.stroke()}
 g.restore()}
function drawWheel(c){const g=c.getContext('2d'),W=c.width,R=W/2,n=12,a=Math.PI*2/n,P=Math.PI*2,rr=R*.84;g.clearRect(0,0,W,W);
 let gr=g.createLinearGradient(0,0,W,W);gr.addColorStop(0,'#fff3b8');gr.addColorStop(.35,'#c88a22');gr.addColorStop(.65,'#7a4a0c');gr.addColorStop(1,'#ffe08a');
 g.fillStyle=gr;g.beginPath();g.arc(R,R,R-3,0,P);g.fill();
 g.fillStyle='#140e26';g.beginPath();g.arc(R,R,R*.925,0,P);g.fill();
 for(let i=0;i<24;i++){const q=i*P/24-Math.PI/2,x=R+Math.cos(q)*R*.96,y=R+Math.sin(q)*R*.96,on=i%2===0;if(on){g.fillStyle='#ffd84a44';g.beginPath();g.arc(x,y,W*.022,0,P);g.fill()}g.fillStyle=on?'#fff6c0':'#a8781e';g.beginPath();g.arc(x,y,W*.0125,0,P);g.fill()}
 for(let i=0;i<n;i++){const a0=-Math.PI/2+i*a,s=SLD[i],col=s[2],my=i===11;
  const fg=g.createRadialGradient(R,R,R*.12,R,R,rr);fg.addColorStop(0,wsh(col,-.55));fg.addColorStop(.45,col);fg.addColorStop(1,wsh(col,.22));
  g.fillStyle=fg;g.beginPath();g.moveTo(R,R);g.arc(R,R,rr,a0,a0+a);g.closePath();g.fill();
  if(i%2){g.fillStyle='#0000002a';g.beginPath();g.moveTo(R,R);g.arc(R,R,rr,a0,a0+a);g.closePath();g.fill()}
  g.strokeStyle='#ffe9a8aa';g.lineWidth=W*.006;g.beginPath();g.moveTo(R,R);g.lineTo(R+Math.cos(a0)*rr,R+Math.sin(a0)*rr);g.stroke();
  g.strokeStyle='#ffffff30';g.lineWidth=W*.012;g.beginPath();g.arc(R,R,rr-W*.008,a0+.03,a0+a-.03);g.stroke();
  const mid=a0+a/2,fl=Math.cos(mid)<-.01,sn=fl?-1:1;
  g.save();g.translate(R,R);g.rotate(mid+(fl?Math.PI:0));g.textAlign='center';g.textBaseline='middle';
  const k=s[0],ik=k.startsWith('coin')?'coin':k.startsWith('gem')?'gem':k==='jack'?'crown':k==='myth'?'spark':'star',tc={rare:'#7ac8ff',epic:'#e0b0ff',leg:'#ffc46a',op:'#ffb0a0'}[k],iw=W*.075;
  wIcon(g,ik,sn*rr*.8,0,iw,my?'#fff':tc||'#ffe27a');
  const outer=rr*.8-iw*.68,inner=W*.13,av=outer-inner;let fs=W*.05;g.font='900 '+fs+'px \"Arial Black\",Impact,system-ui,sans-serif';
  while(g.measureText(s[1]).width>av&&fs>W*.022){fs-=W*.002;g.font='900 '+fs+'px \"Arial Black\",Impact,system-ui,sans-serif'}
  g.lineJoin='round';g.lineWidth=W*.012;g.strokeStyle=my?'#fff8':'#000c';g.fillStyle=my?'#3a2a00':'#fff';
  const tx=sn*(outer+inner)/2;if(!my)g.strokeText(s[1],tx,W*.004);g.fillText(s[1],tx,W*.004);g.restore()}
 g.strokeStyle='#ffe9a8';g.lineWidth=W*.012;g.beginPath();g.arc(R,R,rr,0,P);g.stroke();
 const hub=g.createRadialGradient(R-W*.02,R-W*.02,2,R,R,W*.1);hub.addColorStop(0,'#fff6c0');hub.addColorStop(.6,'#d89a20');hub.addColorStop(1,'#7a4a0c');g.fillStyle=hub;g.beginPath();g.arc(R,R,W*.09,0,P);g.fill();g.strokeStyle='#2a1a06';g.lineWidth=W*.008;g.stroke();
 g.fillStyle='#1a1230';g.beginPath();g.arc(R,R,W*.056,0,P);g.fill();wIcon(g,'star',R,R+W*.002,W*.07,'#ffd84a')}
let spinning=0,swTm=0;
function spinScreen(){clearInterval(swTm);const rd=spinReady(),odds=SPW.reduce((m,[k,w])=>{const g=k[0]==='m'?'myth':k.startsWith('coin')?'c':k==='jackc'||k==='jackg'?'jack':k.startsWith('gem')?'g':k;m[g]=(m[g]||0)+w;return m},{});
 const row=(l,p,c)=>`<i style="background:${c}"></i><span>${l}</span><b>${+p.toFixed(1)}%</b>`;
 show(top('Daily spin','home',cur())+`<div class="sw"><div class="wh"><div class="wl"></div><svg class="wp" viewBox="0 0 60 80"><defs><linearGradient id="pg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff6c0"/><stop offset="1" stop-color="#ff3d6e"/></linearGradient></defs><path d="M30 78L7 24A25 25 0 1 1 53 24Z" fill="url(#pg)" stroke="#1a0a24" stroke-width="4" stroke-linejoin="round"/><circle cx="30" cy="24" r="8" fill="#fff" stroke="#1a0a24" stroke-width="3"/></svg><canvas id="wc" width="720" height="720"></canvas></div><div class="wi"><div class="wt ${rd?'rdy':''}"><em>${rd?'READY':'USED TODAY'}</em>${rd?'<b>1 free spin</b><span>Resets every day. Unused spins do not stack.</span>':'<b>Come back tomorrow</b><span>Next free spin in <u id="wn">'+untilNext()+'</u></span>'}</div><button class="b m ${rd?'':'dis'}" data-a="sgo" ${rd?'':'disabled'}>${ic('star')}${rd?'Spin now':'Spin used'}</button><div class=\"ps\"><button class=\"b\" data-a=\"sgc\"><svg class=\"ic\" viewBox=\"0 0 24 24\"><circle cx=\"12\" cy=\"12\" r=\"9\" fill=\"#ffd84a\"/></svg>Spin 1000</button><button class=\"b\" data-a=\"sgg\"><svg class=\"ic\" viewBox=\"0 0 24 24\"><path d=\"M12 2l8 8-8 12L4 10z\" fill=\"#7ae8ff\"/></svg>Spin 50</button></div><div class=\"ps p10\"><button class=\"b\" data-a=\"sg10c\"><svg class=\"ic\" viewBox=\"0 0 24 24\"><circle cx=\"12\" cy=\"12\" r=\"9\" fill=\"#ffd84a\"/></svg>10x Spin 10,000</button><button class=\"b\" data-a=\"sg10g\"><svg class=\"ic\" viewBox=\"0 0 24 24\"><path d=\"M12 2l8 8-8 12L4 10z\" fill=\"#7ae8ff\"/></svg>10x Spin 500</button></div><small class=\"pn\">Extra spins: 1000 coins or 50 gems, or 10 spins for 10,000 coins or 500 gems</small><div class="od"><h4>Drop rates</h4><div class="og">${row('Coins',(odds.c||0),'#5f8fe8')}${row('Gems',(odds.g||0),'#b45ae8')}${row('Jackpot',odds.jack,'#ffd84a')}${row('Rare fighter',odds.rare,'#2a9ae8')}${row('Epic fighter',odds.epic,'#b05ae8')}${row('Legendary fighter',odds.leg||0,'#ff9a1f')}${row('OP fighter',odds.op,'#ff4a3a')}${row('Mythic',odds.myth,'#fff2a0')}</div><small>Owned fighters convert to gems. Mythics (0.1% each): Hit, Aiolia, Endeavor.</small></div></div></div>`);
 drawWheel(Q('#wc',ui));if(!rd)swTm=setInterval(()=>{const e=Q('#wn',ui);if(!e)return clearInterval(swTm);e.textContent=untilNext();if(spinReady())spinScreen()},30000)}
function spinGo(m){m=m||'free';if(spinning)return;if(m==='free'&&!spinReady())return;
 if(m==='coin'){if(S.coin<1000){toast('Need 1000 coins');return}S.coin-=1000}else if(m==='gem'){if(S.gem<50){toast('Need 50 gems');return}S.gem-=50}
 spinning=1;const o=spinRoll(m!=='free'),wc=Q('#wc',ui),b=Q('[data-a=sgo]',ui);ui.querySelectorAll('[data-a=sgo],[data-a=sgc],[data-a=sgg],[data-a=sg10c],[data-a=sg10g]').forEach(x=>{x.disabled=true;x.classList.add('dis')});const cu0=Q('.top .cur',ui);if(cu0)cu0.outerHTML=cur()
 const fin=360*6-(o.slice+.5)*30+(rn()-.5)*20;wc.style.transition='none';wc.style.transform='rotate(0deg)';void wc.offsetWidth;wc.style.transition='transform 5.2s cubic-bezier(.12,.62,.08,1)';wc.style.transform='rotate('+fin+'deg)';
 for(let k=1;k<=26;k++)setTimeout(()=>{if(S.snd)tone(500+k*8,.03,'triangle',.05)},5200*Math.pow(k/26,1.6)*.96);
 setTimeout(()=>{spinning=0;o.tier==='m'||o.tier==='j'?SFX.win():SFX.ui();vib(o.tier==='m'?[80,40,80,40,200]:40);
  const chip=o.fi>=0?{r:'RARE',e:'EPIC',l:'LEGENDARY',o:'OVERPOWERED',m:'MYTHIC'}[o.tier]:o.dup?'DUPLICATE':o.tier==='j'?'JACKPOT':o.gem?'GEMS':'COINS',sub=o.fi>=0?'Fighter unlocked':(o.sub||'Added to your balance');
  const d=document.createElement('div');d.className='wr t-'+o.tier;d.innerHTML=`<div class=\"wrc\"><em>${chip}</em><div class=\"wra\">${o.fi>=0?orb(o.fi,'xl'):'<canvas class=\"wri\" width=\"220\" height=\"220\"></canvas>'}</div><b>${o.title}</b><span>${sub}</span><button class=\"b m\" data-a=\"wclose\">${ic('check')}Collect</button></div>`;
  const wri=Q('.wri',d);if(wri)wIcon(wri.getContext('2d'),o.gem?'gem':'coin',110,110,170);
  ui.appendChild(d);const cu=Q('.top .cur',ui);if(cu)cu.outerHTML=cur()},5500)}
/* ---------- 10x spin (v16.5): 10 paid spins at once for 10,000 coins or 500 gems; the wheel lands on the best prize, then a summary lists all 10 ---------- */
function spinGo10(m){if(spinning)return;
 if(m==='coin'){if(S.coin<10000){toast('Need 10,000 coins');return}S.coin-=10000}else{if(S.gem<500){toast('Need 500 gems');return}S.gem-=500}
 spinning=1;const rs=[];for(let i=0;i<10;i++)rs.push(spinRoll(true));
 const RK={c:0,r:1,e:2,j:2.5,l:3,o:4,m:5},best=rs.reduce((a,b)=>(RK[b.tier]||0)>(RK[a.tier]||0)?b:a),wc=Q('#wc',ui);
 ui.querySelectorAll('[data-a=sgo],[data-a=sgc],[data-a=sgg],[data-a=sg10c],[data-a=sg10g]').forEach(x=>{x.disabled=true;x.classList.add('dis')});const cu0=Q('.top .cur',ui);if(cu0)cu0.outerHTML=cur();
 const fin=360*6-(best.slice+.5)*30+(rn()-.5)*20;wc.style.transition='none';wc.style.transform='rotate(0deg)';void wc.offsetWidth;wc.style.transition='transform 5.2s cubic-bezier(.12,.62,.08,1)';wc.style.transform='rotate('+fin+'deg)';
 for(let k=1;k<=26;k++)setTimeout(()=>{if(S.snd)tone(500+k*8,.03,'triangle',.05)},5200*Math.pow(k/26,1.6)*.96);
 setTimeout(()=>{spinning=0;best.tier==='m'||best.tier==='j'?SFX.win():SFX.ui();vib(best.tier==='m'?[80,40,80,40,200]:40);
  const NM={r:'RARE',e:'EPIC',l:'LEGENDARY',o:'OP',m:'MYTHIC',j:'JACKPOT'},TC2={c:'#aab3d8',r:'#4aa8ff',e:'#c27aff',j:'#ffd84a',l:'#ff9a1f',o:'#ff6a4a',m:'#fff2a0'};
  let tc=0,tg=0;for(const o of rs){tc+=o.coin;tg+=o.gem}
  const rows=rs.map(o=>`<div style="border-left:.3em solid ${TC2[o.tier]||'#aab3d8'}"><b>${o.title}</b><small>${o.fi>=0?(NM[o.tier]||'')+' FIGHTER':o.dup?'DUPLICATE':o.tier==='j'?'JACKPOT':o.gem?'GEMS':'COINS'}</small></div>`).join('');
  const d=document.createElement('div');d.className='wr t-'+best.tier;d.innerHTML=`<div class="wrc w10c"><em>10x SPIN</em><div class="w10">${rows}</div><span>Total: ${tc?tc.toLocaleString()+' coins':''}${tc&&tg?' + ':''}${tg?tg+' gems':''}${!tc&&!tg?'fighters only':''}</span><button class="b m" data-a="wclose">${ic('check')}Collect</button></div>`;
  ui.appendChild(d);const cu=Q('.top .cur',ui);if(cu)cu.outerHTML=cur()},5500)}
/* ---------- menus ---------- */
let selL=null,selA=0,pick=null;
const SCR='.bd,.tabs,.gr,.sh,.pi,.pr2,.lv,.pt';
function scrKey(){const h=ui.querySelector('.top h2,.ttl');return h?h.textContent:''}
function show(h){let k0='',pos=null;try{k0=scrKey();pos=[...ui.querySelectorAll(SCR)].map(e=>[e.scrollLeft,e.scrollTop])}catch(e){}
 ui.innerHTML=h;ui.classList.add('on');bb.classList.add('menu');
 try{if(pos&&k0&&k0===scrKey()){const els=ui.querySelectorAll(SCR);if(els.length===pos.length)els.forEach((e,i)=>{e.scrollLeft=pos[i][0];e.scrollTop=pos[i][1]})}}catch(e){}}
const hero=()=>RS[S.hero];
const top=(t,back,ex='')=>`<div class="top">${back?`<button class="ib" data-a="${back}" aria-label="Back">${ic('back')}</button>`:''}<h2>${t}</h2>${ex}</div>`;
let tt=0;function toast(m){let e=Q('.tt',bb);if(!e){e=document.createElement('div');e.className='tt';bb.appendChild(e)}e.textContent=m;e.style.display='block';clearTimeout(tt);tt=setTimeout(()=>e.style.display='none',1800)}
function home(){G=null;stop();const nx=Math.min(S.done+1,TOTAL);selA=Math.floor((nx-1)/6);selL=null;const btn=(a,i,l,s,c='')=>`<button class="b ${c}" data-a="${a}">${ic(i)}<span class="bt">${l}<small>${s}</small></span></button>`;
 show(`<div class="bgfx"><i></i><i></i><i></i></div><div class="cur abs">${cur()}</div><div class="hm"><div class="hl"><div class="ttl">BALL<b>BRAWL</b></div><div class="hc">${orb(S.hero,'xl')}<div><b>${hero().disp||hero().name}</b><small>Equipped fighter</small></div></div><p class="sb">Campaign ${S.done} / ${TOTAL}</p><div class="pr"><i style="width:${S.done/TOTAL*100}%"></i></div></div><div class="hr">${btn('camp','swords','Campaign','Next: level '+nx,'m')}${btn('spin','star','Daily spin',spinReady()?'Free spin ready!':'Next in '+untilNext(),spinReady()?'gl':'')}${btn('modes','skull','Game modes','Survival, Boss Rush, Tournament')}${btn('vs','vs','Versus','CPU or local 2 players')}${btn('bvb','eye','Bot vs Bot','Watch two AIs fight')}${btn('shop','bag','Shop','Fighters and upgrades')}${btn('set','gear','Settings','Sound, controls, graphics')}</div></div>`)}
function camp(){const un=a=>S.done>=a*6,L0=selA*6+1;
 const A0=AREAS[selA],dn=[0,1,2,3,4,5].filter(i=>S.done>=L0+i).length,ts=[0,1,2,3,4,5].reduce((s,i)=>s+(S.stars[L0+i]||0),0);
 let h=top('Campaign','home',cur()+`<button class="b s" data-a="pickh">${orb(S.hero,'xs')}${hero().disp||hero().name}</button>`)+`<div class="bd"><div class="ab" style="--a1:${A0.a[0]};--a2:${A0.a[1]};--a3:${A0.a[3]}"><div><h3>${selA+1}. ${A0.n}</h3><small>${un(selA)?AREA_STORY[selA]:'Locked'}</small></div><div class="an">${dn}/6 cleared<br>${ts}/18 stars</div></div><div class="tabs">${AREAS.map((a,i)=>`<div class="tab ${i===selA?'on':''} ${un(i)?'':'lk'}" style="--a:${a.a[3]}" data-a="area" data-i="${i}">${un(i)?'':ic('lock')}${i+1}. ${a.n}</div>`).join('')}</div><div class="lv">`;
 for(let i=0;i<6;i++){const L=L0+i,ok=S.done>=L,av=L===S.done+1,lk=L>S.done+1,bs=L%6===0;h+=`<div class="c ${ok?'ok':av?'av':'lk'} ${bs?'bs':''} ${selL===L?'sel':''}" data-a="lv" data-i="${L}">${bs?ic('skull','bsk'):''}${lk?ic('lock'):L}<small>${ok?stars(S.stars[L]||1):av?'PLAY':''}</small></div>`}
 h+='</div>';
 if(!un(selA))h+=`<div class="dt"><div><h3>${AREAS[selA].n} is locked</h3>Defeat the boss of Level ${selA*6}, ${BOSS[selA-1].n}, to unlock this area.</div></div>`;
 else if(selL&&Math.floor((selL-1)/6)===selA){const l=lvl(selL),lk=selL>S.done+1;h+=`<div class="dt"><div><h3>Level ${selL}${l.bs?' - Boss: '+l.bs.n:''}</h3>${l.bs?'<i>\u201c'+(BQ[l.ar]||{q:''}).q+'\u201d</i><br>'+l.bs.d:l.ch?'Champion duel: one elite OP fighter':MODS[l.m][0]+': '+MODS[l.m][1]}<br>Opponent: <b>${l.bs?l.bs.n:(RS[(l.es[0].di===S.hero?(l.es[0].di+1)%RS.length:l.es[0].di)].disp||RS[(l.es[0].di===S.hero?(l.es[0].di+1)%RS.length:l.es[0].di)].name)}</b> · hero power x${ST().toFixed(1)}</div>${lk?`<b>${ic('lock')}</b>`:`<button class="b m" data-a="play">${ic('play')}Start</button>`}</div>`}
 else h+=`<div class="dt"><div><i>${AREA_STORY[selA]}</i><br>Tap a level to see its challenge. Beat each area boss to unlock the next area and gain +10% hero power.</div></div>`;
 show(h+'</div>');
 try{const tb=Q('.tabs',ui),on=tb&&tb.querySelector('.tab.on');if(on){const a=on.offsetLeft-tb.offsetLeft,l=tb.scrollLeft,w=tb.clientWidth;if(a<l||a+on.offsetWidth>l+w)tb.scrollLeft=Math.max(0,a-(w-on.offsetWidth)/2)}}catch(e){}}
let pv=0,shT='r';
const pc=(v,a,b)=>Math.round(cl((v-a)/(b-a),.06,1)*100);
function sbars(K){const R=[['HEALTH',pc(K.hp,.75,1.5)],['POWER',pc(K.dm,.8,1.6)],['SPEED',pc(K.sp,.85,1.3)],['DEFENSE',pc(1/K.df,.85,1.3)],['ENERGY',pc(Math.max(K.em,TFC),84,138)],['CHARGE',pc(K.er,17,40)]];return `<div class="sbars">${R.map(r=>`<span>${r[0]}</span><i><b style="width:${r[1]}%"></b></i>`).join('')}</div>`}
const shortForm=d=>{d=String(d||'Form');const i=d.lastIndexOf('·');return i>0?(d.slice(i+1).trim()||d):d};
function pinfo(sel){const d=RS[sel],K=kitOf(sel),a=ARCH[K.ar]||ARCH[0],own=ownd(sel),f2=d.f2;
 return `<div class="hd">${orb(sel,'xl')}<div><h3 style="color:${d.main}">${d.disp||d.name}${d.pay?`<em>${PB[d.pay]}</em>`:''}</h3><div class="rl">${K.rl}${d.pay?'':' · Free'}</div></div></div><div class="mv"><small>Special</small><span>${K.s.nm}<em class="ec">${K.sx} KI</em></span></div><div class="mv"><small>Ultimate</small><span>${K.u.nm}<em class="ec">${K.ux} KI</em></span></div>${f2?`<div class="mv"><small>Transformation</small><span>${shortForm(f2.disp)} · ${a.tf}<em class="ec">${TFC} KI</em></span></div>${d.name==='GOKU'&&window.BBGOKU?BBGOKU.rows():''}`:''}<div class="mv"><small>Energy</small><span>${Math.max(K.em,TFC)} max<em class="ec">charge ${K.er}/s</em></span></div>${sbars(K)}${own?'':MYTH.includes(d.name)?'<div class="own mth">Daily Spin exclusive<br>0.1% drop chance</div>':`<div class="own"><button class="b s" data-a="buy" data-i="${sel}" data-c="gem">&#x1F48E; ${d.gem}</button><button class="b s" data-a="buy" data-i="${sel}" data-c="coin">&#x1FA99; ${d.coin}</button></div>`}`}
let pfl='all';
function picker(){const sel=pick==='h'?S.hero:S.vs[pick];pv=sel;const ls=RS.map((x,i)=>i).filter(i=>pfl==='all'||(pfl==='free'?!RS[i].pay:pfl==='paid'?RS[i].pay:RS[i].pay===pfl)).sort((a,b)=>(TR_ORDER[RS[a].pay||0]||0)-(TR_ORDER[RS[b].pay||0]||0)||a-b);
 show(top('Choose fighter','pdone',cur())+`<div class="pk"><div class="pi">${pinfo(sel)}</div><div class="pr2"><div class="tabs">${[['all','All'],['free','Free'],['R','Rare'],['E','Epic'],['L','Legend'],['M','Mythic'],['OP','OP']].map(q=>`<div class="tab ${TC[q[0]]||''} ${pfl===q[0]?'on':''}" data-a="flt" data-k="${q[0]}">${q[1]}</div>`).join('')}</div><div class="gr">${ls.map(i=>{const x=RS[i];return `<div class="f ${i===sel?'on':''} ${ownd(i)?'':'lk'}" data-a="pf" data-i="${i}">${orb(i)}<span class="nm">${x.disp||x.name}</span>${x.pay?`<small>${PB[x.pay]}</small>`:''}${ownd(i)?'':ic('lock','lki')}</div>`}).join('')}</div></div></div>`)}
const UPD={h:['Vitality','+8% max health','shield'],d:['Power','+6% damage','fist'],e:['Ki charge','+12% energy gain','flame']};
const upc=k=>Math.round(120*Math.pow(1+S.up[k],1.6));
function shop(){const SC=[['f','Free',0],['r','Rare','R'],['e','Epic','E'],['l','Legendary','L'],['m','Mythic','M'],['o','OP','OP'],['u','Upgrades','']],cls=(SC.find(q=>q[0]===shT)||SC[1])[2],ops=RS.map((x,i)=>i).filter(i=>cls===0?!RS[i].pay:RS[i].pay===cls).sort((a,b)=>(MYTH.includes(RS[a].name)?1e9:RS[a].coin||0)-(MYTH.includes(RS[b].name)?1e9:RS[b].coin||0)),owned=ops.filter(ownd).length;
 show(top('Shop','home',cur())+`<div class="tabs">${SC.map(q=>`<div class="tab ${TC[q[0]]||''} ${shT===q[0]?'on':''}" data-a="stab" data-k="${q[0]}">${q[1]}${q[2]||q[0]==='f'?` <small>${RS.map((x,i)=>i).filter(i=>(q[2]===0?!RS[i].pay:RS[i].pay===q[2])&&ownd(i)).length}/${RS.filter(x=>q[2]===0?!x.pay:x.pay===q[2]).length}</small>`:''}</div>`).join('')}</div><div class="bd">`+(shT!=='u'?`<div class="sh">${ops.map(i=>{const d=RS[i],own=ownd(i),K=kitOf(i);return `<div class="sc ${own?'own':''}">${orb(i,'xl')}<div class="in"><b>${d.disp||d.name}</b><small>${K.rl}</small><small>${K.s.nm}<br>${K.u.nm}</small></div><div class="ac">${own?`<button class="b s on" data-a="useh" data-i="${i}">${ic('check')}${S.hero===i?'Equipped':'Equip'}</button>`:MYTH.includes(d.name)?`<button class="b s" data-a="spin">${ic('star')}Spin Wheel only</button>`:`<button class="b s" data-a="buy" data-i="${i}" data-c="gem">&#x1F48E; ${d.gem}</button><button class="b s" data-a="buy" data-i="${i}" data-c="coin">&#x1FA99; ${d.coin}</button>`}</div></div>`}).join('')}</div>`:Object.keys(UPD).map(k=>{const u=UPD[k],lv=S.up[k];return `<div class="ur">${ic(u[2])}<div><b>${u[0]} Lv ${lv}/10</b><small>${u[1]}</small><div class="pr"><i style="width:${lv*10}%"></i></div></div>${lv>=10?'<b>MAX</b>':`<button class="b s" data-a="upg" data-i="${k}">&#x1FA99; ${upc(k)}</button>`}</div>`}).join(''))+'</div>')}
function vsMenu(){const v=S.vs,f=(i,t)=>`${orb(i)}<span>${RS[i].disp||RS[i].name}<small>${t}</small></span>`;
 show(top('Versus','home')+`<div class="bd"><div class="vs-c"><div class="vsr"><div class="f" data-a="p1">${f(v.p1,'PLAYER 1')}</div><em>VS</em><div class="f" data-a="p2">${f(v.p2,v.m==='ai'?'CPU':'PLAYER 2')}</div></div>
 <div class="row"><button class="b s ${v.m==='ai'?'on':''}" data-a="m" data-i="ai">vs CPU</button><button class="b s ${v.m==='loc'?'on':''}" data-a="m" data-i="loc">Local 2P</button>${v.m==='ai'?['Easy','Normal','Hard'].map((n,i)=>`<button class="b s ${v.df===i?'on':''}" data-a="df" data-i="${i}">${n}</button>`).join(''):''}</div>
 <div class="tabs">${AREAS.map((a,i)=>{const o=S.done>=i*6;return`<div class="tab ${v.ar===i?'on':''} ${o?'':'lk'}" data-a="ar" data-i="${i}">${o?'':ic('lock')}${a.n}</div>`}).join('')}</div>
 <div class="row"><button class="b m" data-a="vstart">${ic('swords')}Fight</button></div></div></div>`)}
function settings(){const o=n=>n?'ON':'OFF';
 show(top('Settings',G?'pause2':'home')+`<div class="bd"><div class="sg"><button class="b" data-a="snd">${ic(S.snd?'snd':'mute')}Sound<span>${o(S.snd)}</span></button><button class="b" data-a="vib">${ic('vib')}Vibration<span>${o(S.vib)}</span></button><button class="b" data-a="tc">${ic('touch')}Touch UI<span>${['AUTO','ON','OFF'][S.tc]}</span></button><button class="b" data-a="cs">${ic('size')}Control size<span>${['SMALL','MEDIUM','LARGE'][S.cs]}</span></button><button class="b" data-a="gq">${ic('size')}Graphics<span>${['AUTO','LOW','HIGH'][S.gq|0]}</span></button><button class="b" data-a="fs">${ic('full')}Fullscreen<span>LANDSCAPE</span></button><button class="b r" data-a="rst">${ic('trash')}Reset progress</button></div></div>`)}
function uiAct(t){const a=t.dataset.a,i=+t.dataset.i;try{SFX.ui()}catch(x){}
 const A={home,modes,spin:spinScreen,sgo:()=>spinGo('free'),sgc:()=>spinGo('coin'),sgg:()=>spinGo('gem'),sg10c:()=>spinGo10('coin'),sg10g:()=>spinGo10('gem'),wclose:spinScreen,xs:()=>startX(t.dataset.k),camp:()=>camp(),area:()=>{selA=i;selL=null;camp()},lv:()=>{if(i>S.done+1){toast('Clear Level '+(i-1)+' first');return}selL=i;camp()},play:()=>startLevel(selL),
  next:()=>{selL=G.lv.L+1;selA=Math.floor((selL-1)/6);startLevel(selL)},retry:()=>G.x?startX(G.x.t):G.mode==='camp'?startLevel(G.lv.L):G.mode==='bvb'&&window.BBX?BBX.again():startVS(),resume:()=>pause(),
  pickh:()=>{pick='h';picker()},p1:()=>{pick='p1';picker()},p2:()=>{pick='p2';picker()},
  flt:()=>{pfl=t.dataset.k;picker()},pf:()=>{pv=i;if(ownd(i)||pick==='p2'){pick==='h'?S.hero=i:S.vs[pick]=i;save()}else toast(MYTH.includes(RS[i].name)?'Mythic: win it on the Daily Spin':RS[i].pay==='M'?'Mythic: buy it in the Shop':'Locked: unlock in the Shop');Q('.pi',ui).innerHTML=pinfo(i);ui.querySelectorAll('.f').forEach(x=>x.classList.toggle('on',+x.dataset.i===i))},
  shop:()=>shop(),stab:()=>{shT=t.dataset.k;shop()},useh:()=>{S.hero=i;save();shop()},upg:()=>{const k=t.dataset.i,c=upc(k);if(S.up[k]>=10)return;if(S.coin<c){toast('Not enough coins');return}S.coin-=c;S.up[k]++;save();shop()},
  buy:()=>{const d=RS[i],c=t.dataset.c,pr=c==='gem'?d.gem:d.coin;if(MYTH.includes(d.name)){toast('Mythic: win it on the Daily Spin');return}if(S[c]<pr){toast('Not enough '+(c==='gem'?'gems':'coins'));return}S[c]-=pr;S.own[d.name]=1;save();SFX.win();toast((d.disp||d.name)+' unlocked');Q('.sh',ui)?shop():picker()},
  pdone:()=>pick==='h'?camp():vsMenu(),vs:()=>{G=null;stop();vsMenu()},m:()=>{S.vs.m=t.dataset.i;save();vsMenu()},df:()=>{S.vs.df=i;save();vsMenu()},
  ar:()=>{if(S.done<i*6){toast('Defeat the boss of Level '+i*6+' to unlock');return}S.vs.ar=i;save();vsMenu()},vstart:startVS,
  set:settings,pause2:()=>{G.paused=0;pause()},snd:()=>{S.snd^=1;save();settings()},vib:()=>{S.vib^=1;save();settings()},tc:()=>{S.tc=(S.tc+1)%3;save();settings()},cs:()=>{S.cs=(S.cs+1)%3;save();settings()},
  gq:()=>{S.gq=((S.gq|0)+1)%3;QL=autoQ();fEma=16.7;fCnt=0;save();fit();settings()},
  fs:()=>land(1),
  rst:()=>{if(confirm('Erase all campaign progress?')){S.done=0;S.stars={};save();home()}}};
 try{if(A[a])A[a]();else if(window.BBX&&BBX.act&&BBX.act[a])BBX.act[a](t,i)}catch(err){console.error('UI action failed:',a,err)}}
/* v19.3: taps are activated on pointer-up from the element that was pressed (copying its data first), so a re-render, scroll nudge, fullscreen/rotation reflow or an animation between press and release can no longer swallow the click. A normal click is still accepted (keyboard / mouse / assistive tech). */
{let dn=null,paired=0,pt=0;
 /* v21.1 WEBVIEW-PROOF TAPS (AppMint / Android WebView / iOS WKWebView): a press is never thrown away just because the browser cancelled the pointer (tiny finger drift makes WebViews fire pointercancel and then no click at all). We keep the pressed element and activate on pointerup, OR on touchend after a pointercancel, OR on a plain click. A real scroll/drag (moved > 28px or the list scrolled) is still ignored. */
 const snap=el=>({dataset:Object.assign({},el.dataset)});
 const scr=el=>{let n=el,v=0;while(n&&n!==ui&&n.nodeType===1){v+=(n.scrollTop||0)+(n.scrollLeft||0);n=n.parentElement}return v};
 const fire=d=>{paired=1;clearTimeout(pt);pt=setTimeout(()=>{paired=0},600);uiAct(d.el.isConnected?d.el:d.t)};
 const okTap=(d,x,y)=>Math.hypot(x-d.x,y-d.y)<=28&&(!d.el.isConnected||scr(d.el)===d.sc)&&performance.now()-d.ts<900;
 ui.addEventListener('pointerdown',e=>{if(e.pointerType==='mouse'&&e.button!==0){dn=null;return}const el=e.target.closest&&e.target.closest('[data-a]');dn=el?{id:e.pointerId,x:e.clientX,y:e.clientY,el,t:snap(el),ts:performance.now(),sc:scr(el),can:0}:null},true);
 ui.addEventListener('pointercancel',()=>{if(dn)dn.can=1},true);
 ui.addEventListener('pointerup',e=>{const d=dn;if(!d||!ui.classList.contains('on'))return;dn=null;if(!okTap(d,e.clientX,e.clientY))return;fire(d)},true);
 ui.addEventListener('touchend',e=>{const d=dn;if(!d||!d.can||!ui.classList.contains('on'))return;dn=null;const t=e.changedTouches&&e.changedTouches[0];if(t&&!okTap(d,t.clientX,t.clientY))return;fire(d)},{capture:true,passive:true});
 ui.addEventListener('click',e=>{if(paired){paired=0;clearTimeout(pt);return}const t=e.target.closest('[data-a]');if(!t)return;uiAct(t)},true)}
/* ---------- layout + automatic landscape ---------- */
let ROT=false,lk=0;
function fit(){const iw=innerWidth,ih=innerHeight;ROT=ih>iw*1.02;const w=ROT?ih:iw,h=ROT?iw:ih,b=bb.style;
 b.width=w+'px';b.height=h+'px';b.transformOrigin='0 0';b.top='0';b.right='auto';b.bottom='auto';b.left=ROT?iw+'px':'0';b.transform=ROT?'rotate(90deg)':'none';
 bb.style.setProperty('--u',cl(h/360,.8,1.35));
 const s=Math.min(w/VW,h/VH),cw=Math.round(VW*s),ch=Math.round(VH*s),d=QL>1?Math.min(devicePixelRatio||1,1.5):QL?.8:.6;bb.classList.toggle('lowfx',QL<2);
 {const z=32*(parseFloat(bb.style.getPropertyValue('--u'))||1);pz.style.left=Math.round(w/2-z/2)+'px';pz.style.top=Math.round((h-ch)/2+(HY+52)*s)+'px'}
 cv.style.width=cw+'px';cv.style.height=ch+'px';cv.style.left=Math.round((w-cw)/2)+'px';cv.style.top=Math.round((h-ch)/2)+'px';cv.width=Math.round(cw*d);cv.height=Math.round(ch*d);joyIdle()}
async function land(force){const now=Date.now();if(!force&&now-lk<700)return;lk=now;const d=document.documentElement;
 try{if(!document.fullscreenElement&&d.requestFullscreen)await d.requestFullscreen({navigationUI:'hide'})}catch(e){}
 try{if(screen.orientation&&screen.orientation.lock)await screen.orientation.lock('landscape')}catch(e){}setTimeout(fit,120);setTimeout(fit,500)}
const coarse=matchMedia('(pointer:coarse)').matches;
if(coarse){let ltry=0;addEventListener('pointerup',()=>{if(document.fullscreenElement){ltry=0;return}if(ltry<3&&document.fullscreenEnabled!==false){ltry++;setTimeout(land,160)}},{capture:true,passive:true});try{screen.orientation.lock('landscape').catch(()=>{})}catch(e){}}
['resize','orientationchange','fullscreenchange'].forEach(v=>addEventListener(v,()=>{fit();setTimeout(fit,250)}));
if(screen.orientation)screen.orientation.addEventListener('change',()=>setTimeout(fit,100));
document.addEventListener('visibilitychange',()=>{if(document.hidden&&G&&!G.paused&&!G.over)pause()});
{const ok=v=>Number.isInteger(v)&&v>=0&&v<RS.length;if(!ok(S.hero))S.hero=STARTER;if(!ownd(S.hero))S.hero=STARTER;if(S.vs){if(!ok(S.vs.p1)||!ownd(S.vs.p1))S.vs.p1=STARTER;if(!ok(S.vs.p2))S.vs.p2=Math.min(5,RS.length-1)}}
fit();home();
function simMatch(a,b,df=.7,mx=70){const A=mk(a,0,200,{ai:{a:df,tf:true}}),B=mk(b,1,VW-200,{ai:{a:df,tf:true}});
 G={fs:[A,B],bm:[],am:[],kills:0,pj:[],pa:[],po:[],fx:[],q:[],t:0,sh:0,hs:0,fl:0,sl:0,cm:0,ctm:0,mc:0,dmg:0,cd:0,over:null,cine:null,paused:0,mt:2,mod:'',lowg:0,mode:'vs',tl:mx,loc:0,ar:0,ice:0,tsT:0};
 for(let i=0;i<mx*62&&!G.over;i++)step(.0167);const w=G.over?G.over.w:(A.hp/A.mh>B.hp/B.mh?0:1);G=null;return w}
function simLevel(L,h,ai=.7){const sv=JSON.stringify(S);S.hero=h;S.done=L-1;S.up={h:0,d:0,e:0};S.own[RS[h].name]=1;startLevel(L);const f=G.fs[0];f.ai={a:ai,tf:true};f.in=mkIn();for(let i=0;i<5000&&!G.over;i++)step(.0167);const w=!!G.over&&G.over.w===true;G=null;stop();S=Object.assign(S,JSON.parse(sv));return w}
/* ===== v11 POLISH: anime VFX, weapons, HUD, premium presentation (hooks wrap the v10 functions) ===== */
const PX=[],H6=c=>/^#[0-9a-f]{6}$/i.test(c)?c:'#ffffff',hr_=(i,q)=>{const x=Math.sin(i*127.1+q*311.7)*43758.5453;return x-Math.floor(x)};
const TIER={L:{c:'#ff9a1f',n:'LEGENDARY',k:'l'},M:{c:'#ffe066',n:'MYTHIC',k:'m'},OP:{c:'#ff5a4a',n:'OVERPOWERED',k:'o'},E:{c:'#c27aff',n:'EPIC',k:'e'},R:{c:'#4aa8ff',n:'RARE',k:'r'}};
const tierOf=i=>TIER[RS[i].pay]||{c:'#9aa3c7',n:'FREE',k:'f'};
const LQ=()=>QL>1?1:QL>0?.5:.25,prem=f=>{const p=RS[f.di].pay;return p==='OP'||p==='M'};
const rainbow=(o=0,l=62)=>'hsl('+((performance.now()/9+o)%360|0)+',95%,'+l+'%)';
function PP(x,y,vx,vy,l,c,s,k,g,a){if(PX.length>(QL>1?460:170))return;PX.push({x,y,vx,vy,l,m:l,c:H6(c),s,k:k||'d',g:g||0,a:a||0})}
/* anime impact: flash star, speed lines, shock ring, sparks, debris, ground crack */
function IMPX(x,y,c,pw,dir,grd){const q=LQ(),n=Math.round((8+pw*16)*q);c=H6(c);
 PP(x,y,0,0,.2,c,34+pw*60,'m');PP(x,y,0,0,.34,c,60+pw*110,'r');if(pw>.45)PP(x,y,0,0,.5,'#ffffff',40+pw*80,'r');
 for(let i=0;i<Math.round(10*q);i++)PP(x,y,0,0,.2,c,46+pw*70,'ln',0,i/10*TAU+hr_(i,x|0)*.5);
 for(let i=0;i<n;i++){const a=(dir?Math.atan2(0,dir)+(rn()-.5)*2.4:rn()*TAU),v=240+rn()*560*(.5+pw);PP(x,y,Math.cos(a)*v,Math.sin(a)*v-80,.28+rn()*.4,i%3?c:'#ffffff',2+rn()*3*(1+pw),'s',380)}
 for(let i=0;i<Math.round(5*q*pw);i++)PP(x,y,(rn()-.5)*300,-rn()*320,.5+rn()*.4,c,2+rn()*3,'d',900);
 if(grd&&pw>.4)PP(x,GY+2,0,0,.7,c,50+pw*120,'cr')}
const h0=hit;hit=function(f,e,d,kb,st,s,o){const r=h0(f,e,d,kb,st,s,o);try{if(G&&e&&e.hp!=null&&(d||0)>0){const pw=cl((d||5)/34,.18,1.25),vt=s&&s.c?s.c:f.c2;IMPX(e.x,e.y-e.r*.6,vt||f.c2,pw,f.f,e.y>GY-e.r-40)}}catch(_){}return r};
/* particle update + emitters (dt based) */
const st0=step;step=function(dt){st0(dt);try{if(!G||!G.fs){PX.length=0;return}
 for(let i=PX.length-1;i>=0;i--){const p=PX[i];p.l-=dt;if(p.l<=0){PX.splice(i,1);continue}p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=p.g*dt;if(p.k==='s'){p.vx*=.97}}
 if(G.over)return;const q=LQ()*dt;
 for(const p of G.pj){const vt=p.own&&p.sp?vtOf(p.own,p.sp):'ki',c=p.c,sp=Math.hypot(p.vx,p.vy)||1,bx=-p.vx/sp,by=-p.vy/sp;
  if(rn()<q*40){if(vt==='fire')PP(p.x+(rn()-.5)*p.r,p.y,bx*40,-60-rn()*140,.5,rn()<.5?'#ffd84a':'#ff6a1f',2+rn()*3,'d',-80);
   else if(vt==='ice')PP(p.x,p.y,bx*60+(rn()-.5)*80,40+rn()*60,.6,rn()<.5?'#ffffff':c,2+rn()*2.5,'d',120);
   else if(vt==='elec')PP(p.x,p.y,(rn()-.5)*600,(rn()-.5)*600,.16,rn()<.5?'#ffffff':c,2.2,'s');
   else if(vt==='water')PP(p.x,p.y,bx*80+(rn()-.5)*100,-80-rn()*80,.5,'#bfefff',2+rn()*2,'d',700);
   else if(vt==='dark'||vt==='void')PP(p.x+(rn()-.5)*p.r*2,p.y+(rn()-.5)*p.r*2,0,-50-rn()*60,.7,rn()<.5?'#7a3aff':c,2.5+rn()*3,'d',-30);
   else if(vt==='petal')PP(p.x,p.y,bx*50+(rn()-.5)*120,(rn()-.5)*120,.8,rn()<.5?'#ffd0e4':c,2.5,'d',60);
   else PP(p.x,p.y,bx*90+(rn()-.5)*90,(rn()-.5)*90,.4,rn()<.4?'#ffffff':c,1.8+rn()*2.4,'d')}}
 for(const b of G.bm){const o=b.o,d=o.f,x0=o.x+d*o.r*.8,y0=o.y-o.r,L=Math.min(b.len,b.len*Math.min(1,(b.m-b.t)/.12));
  if(rn()<q*70){const x=x0+d*L*rn();PP(x,y0+(rn()-.5)*b.w,(rn()-.5)*200,(rn()-.5)*320-60,.4,rn()<.5?'#ffffff':b.c,2+rn()*3,'s',200)}
  if(rn()<q*40)PP(x0+d*L,y0+(rn()-.5)*b.w*.8,d*(80+rn()*260),(rn()-.5)*300,.35,b.c,2+rn()*3,'s')}
 for(const f of G.fs){if(f.hp<=0)continue;const r=f.r,cc=f.c2||f.c;
  if(f.cps&&f.cps.orb&&f.cps.t>0&&rn()<q*55){const a=rn()*TAU,R=r*(1.8+rn()*1.6);PP(f.x+Math.cos(a)*R,f.y-r+Math.sin(a)*R,-Math.cos(a)*R*3.4,-Math.sin(a)*R*3.4,.3,rn()<.5?'#ffffff':cc,2+rn()*2.5,'d')}
  if(f.kq>.3&&rn()<q*50)PP(f.x+(rn()-.5)*r*2,f.y+r*.7,(rn()-.5)*30,-140-rn()*160,.7,rn()<.5?'#ffe14a':'#ffffff',2+rn()*2.5,'d',-60);
  if(f.tf>0&&rn()<q*34)PP(f.x+(rn()-.5)*r*1.8,f.y+r*.6,(rn()-.5)*40,-120-rn()*140,.8,rn()<.5?f.tc||cc:'#ffffff',2+rn()*3,'d',-40);
  if(prem(f)&&rn()<q*22){const m=RS[f.di].pay==='M';PP(f.x+(rn()-.5)*r*2.4,f.y+r*.8,(rn()-.5)*24,-70-rn()*100,1,m?(rn()<.5?'#fff6b0':'#ffe066'):(rn()<.5?'#ffd0c0':cc),1.8+rn()*2.2,'d',-20)}}
 }catch(e){PX.length=0}};
/* world-space particle draw (called from render after projectiles) */
function PXD(){if(!PX.length)return;cx.save();cx.lineCap='round';cx.lineJoin='round';
 cx.globalCompositeOperation='source-over';for(const p of PX){if(p.k!=='cr')continue;const k=p.l/p.m,L=p.s*(1-k*.6);cx.globalAlpha=Math.min(1,k*2);cx.strokeStyle='#14101c';cx.lineWidth=5;for(const d of[-1,1]){cx.beginPath();cx.moveTo(p.x,p.y);for(let i=1;i<=6;i++)cx.lineTo(p.x+d*L*i/6,p.y+(i%2?-5:3)*(1-i/8));cx.stroke()}cx.strokeStyle=p.c;cx.lineWidth=1.6;for(const d of[-1,1]){cx.beginPath();cx.moveTo(p.x,p.y);for(let i=1;i<=6;i++)cx.lineTo(p.x+d*L*i/6,p.y+(i%2?-5:3)*(1-i/8));cx.stroke()}}
 cx.globalCompositeOperation='lighter';
 for(const p of PX){const k=p.l/p.m,e=1-k;
  if(p.k==='d'){cx.globalAlpha=Math.min(1,k*1.6);cx.fillStyle=p.c;cx.beginPath();cx.arc(p.x,p.y,Math.max(.4,p.s*(.4+k*.6)),0,TAU);cx.fill()}
  else if(p.k==='s'){const L=.045;cx.globalAlpha=Math.min(1,k*2);cx.strokeStyle=p.c;cx.lineWidth=p.s*k+.5;cx.beginPath();cx.moveTo(p.x,p.y);cx.lineTo(p.x-p.vx*L,p.y-p.vy*L);cx.stroke();cx.strokeStyle='#fff';cx.lineWidth=Math.max(.5,p.s*k*.4);cx.stroke()}
  else if(p.k==='r'){const R=p.s*(1-Math.pow(k,2.2));cx.globalAlpha=k*.9;cx.strokeStyle=p.c;cx.lineWidth=7*k+1;cx.beginPath();cx.arc(p.x,p.y,R,0,TAU);cx.stroke();cx.strokeStyle='#fff';cx.lineWidth=2*k+.4;cx.beginPath();cx.arc(p.x,p.y,R*.94,0,TAU);cx.stroke()}
  else if(p.k==='m'){const R=p.s*(.55+e*.6);cx.globalAlpha=k;glow(p.x,p.y,R*1.4,p.c,k*.8);cx.fillStyle='#fff';cx.globalAlpha=k;cx.beginPath();for(let i=0;i<16;i++){const a=i*Math.PI/8+.3,r=i%2?R*.22:R;cx.lineTo(p.x+Math.cos(a)*r,p.y+Math.sin(a)*r)}cx.closePath();cx.fill()}
  else if(p.k==='ln'){const r0=p.s*(.25+e*.7),r1=p.s*(.7+e*1.4);cx.globalAlpha=k;cx.strokeStyle=p.c;cx.lineWidth=3.5*k+.5;cx.beginPath();cx.moveTo(p.x+Math.cos(p.a)*r0,p.y+Math.sin(p.a)*r0);cx.lineTo(p.x+Math.cos(p.a)*r1,p.y+Math.sin(p.a)*r1);cx.stroke()}}
 cx.restore();cx.globalAlpha=1}
/* projectile overlay: halo, tapered ghost trail, rotating flare */
const dpj0=drawPJ;drawPJ=function(p){dpj0(p);try{const c=H6(p.c),r=p.r,sp=Math.hypot(p.vx,p.vy)||1,ux=p.vx/sp,uy=p.vy/sp,t=G.t;cx.save();cx.globalCompositeOperation='lighter';
 glow(p.x,p.y,r*(2.8+Math.sin(t*16)*.25),c,.55);
 for(let i=1;i<=4;i++){cx.globalAlpha=.32-i*.06;cx.fillStyle=c;cx.beginPath();cx.arc(p.x-ux*r*i*1.15,p.y-uy*r*i*1.15,r*(1-i*.17),0,TAU);cx.fill()}
 if(QL>0){cx.translate(p.x,p.y);cx.rotate(t*5+p.x*.01);cx.globalAlpha=.8;cx.fillStyle='#fff';for(let i=0;i<4;i++){cx.rotate(Math.PI/2);cx.beginPath();cx.moveTo(0,-r*.22);cx.lineTo(r*2.5,0);cx.lineTo(0,r*.22);cx.closePath();cx.fill()}}
 cx.restore()}catch(e){}};
/* beam overlay: wide halo, travelling energy rings, head flare, muzzle bloom */
const dbm0=drawBeam;drawBeam=function(b){dbm0(b);try{const o=b.o,e=Math.min(1,(b.m-b.t)/.12),L=b.len*e,d=o.f,x0=o.x+d*o.r*.8,y0=o.y-o.r,x1=x0+d*L,w=b.w*(1+Math.sin(G.t*60)*.1)*(b.t<.15?b.t/.15:1),c=H6(b.c),t=G.t;
 cx.save();cx.globalCompositeOperation='lighter';
 cx.lineCap='round';cx.strokeStyle=c;cx.globalAlpha=.13;cx.lineWidth=w*2.7;cx.beginPath();cx.moveTo(x0,y0);cx.lineTo(x1,y0);cx.stroke();cx.strokeStyle='#fff';cx.globalAlpha=.1;cx.lineWidth=w*1.5;cx.beginPath();cx.moveTo(x0,y0);cx.lineTo(x1,y0);cx.stroke();
 const n=Math.max(2,Math.round(L/70));cx.lineWidth=3;for(let i=0;i<n;i++){const u=((t*2.6+i/n)%1),x=x0+d*L*u;cx.globalAlpha=.5*(1-u*.6);cx.strokeStyle=i%2?'#fff':c;cx.beginPath();cx.ellipse(x,y0,w*.16,w*.62,0,0,TAU);cx.stroke()}
 glow(x1,y0,w*1.7,c,.7);glow(x0,y0,w*1.5,c,.8);
 if(QL>0){cx.translate(x0,y0);cx.rotate(t*9);cx.fillStyle='#fff';cx.globalAlpha=.7;for(let i=0;i<6;i++){cx.rotate(Math.PI/3);cx.beginPath();cx.moveTo(0,-2);cx.lineTo(w*1.5,0);cx.lineTo(0,2);cx.fill()}}
 cx.restore()}catch(e){}};
/* weapons: katana with guard, grip, steel gradient, glow edge and a gradient swing arc; claws and generic crescents */
const as0=atkStyle;atkStyle=function(f,t,d,r,bh){const a=pAnim(f);if(!a&&f.dd<=0)return;const m=t.motif;
 const ex=a?a.ex:1,ps=a?a.ps:0,fin=a?a.fin:0,kick=false,pw=Math.max(0,ex),rear=((ps===1)!==(f.pm===1))&&!kick&&!!a;
 if(m==='sword'&&!kick){if(rear!==!!bh)return;t.motif='_sw';try{as0(f,t,d,r,bh)}finally{t.motif=m}
  const wb=Math.max(0,-ex)/.3,fx=d*(r*.85+ex*r*(fin?1.6:1.45)+(ps===1?r*.1*pw:0)),fy=(fin?r*.85-pw*r*1.05:ps===1?r*.42:r*.28)+wb*r*.3,mc=H6(t.main),sk=t.skin||t.light||'#fff';
  const sw=cl((ex+.3)/1.3,0,1),th=-1.75+sw*2.25+(fin?-.2:0),Lb=r*(2.1+fin*.5),sx=d*r*.7,sy=r*.3;
  cx.save();
  if(a&&pw>.2){for(let i=0;i<5;i++){const u=i/5;cx.globalAlpha=(.5-u*.42)*pw;cx.strokeStyle=i<2?'#fff':mc;cx.lineWidth=Math.max(1.5,r*(.5-u*.38));cx.lineCap='round';cx.beginPath();cx.arc(sx*.4,sy,Lb*(1.02+u*.18),d>0?th-1.5*sw-.2:Math.PI-th-.2,d>0?th:Math.PI-th+1.5*sw+.2,d<0);cx.stroke()}}
  cx.globalAlpha=1;cx.translate(fx,fy);cx.rotate(d>0?th:Math.PI-th);if(d<0)cx.scale(1,-1);
  if(QL>1&&pw>.3){cx.shadowColor=mc;cx.shadowBlur=14*pw}
  cx.fillStyle='#2a1c2e';cx.fillRect(-r*.5,-r*.07,r*.5,r*.14);cx.fillStyle='#c9a24a';cx.fillRect(-r*.18,-r*.06,r*.06,r*.12);cx.fillRect(-r*.34,-r*.06,r*.04,r*.12);
  cx.fillStyle='#e0b43a';cx.beginPath();cx.ellipse(0,0,r*.05,r*.2,0,0,TAU);cx.fill();
  const g=cx.createLinearGradient(0,-r*.1,0,r*.1);g.addColorStop(0,'#ffffff');g.addColorStop(.5,'#c8d8ee');g.addColorStop(1,'#6f86a8');cx.fillStyle=g;cx.beginPath();cx.moveTo(r*.05,-r*.1);cx.quadraticCurveTo(Lb*.55,-r*.18,Lb,-r*.02);cx.lineTo(Lb*.97,r*.04);cx.quadraticCurveTo(Lb*.55,r*.08,r*.05,r*.1);cx.closePath();cx.fill();
  cx.shadowBlur=0;cx.strokeStyle=mc;cx.globalAlpha=.55+.4*pw;cx.lineWidth=1.6;cx.beginPath();cx.moveTo(r*.15,-r*.1);cx.quadraticCurveTo(Lb*.55,-r*.18,Lb,-r*.02);cx.stroke();
  cx.restore();f._ph={x:fx,y:fy,r:r*(.3+.05*pw),side:rear?-d:d,pw,wb};return}
 as0(f,t,d,r,bh);
 if(a&&!bh&&pw>.5&&a.p<a.W+.14&&!rear){const k=(r*.85+ex*r),c=H6(t.main);cx.save();cx.globalCompositeOperation='lighter';cx.lineCap='round';
  if(m==='claws'){for(let i=-1;i<=1;i++){cx.globalAlpha=.8*pw;cx.strokeStyle=i?c:'#fff';cx.lineWidth=3-(i?1:0);cx.beginPath();cx.arc(d*r*.5,r*.1+i*r*.28,r*1.35,d>0?-.7:Math.PI-.7+1.4*0,d>0?.7:Math.PI+.7,d<0);cx.stroke()}}
  else if(m!=='sword'){cx.globalAlpha=.5*pw;cx.strokeStyle=c;cx.lineWidth=r*.2*(fin?1.4:1);cx.beginPath();cx.arc(d*r*.2,r*.2,k*.95,d>0?-.8:Math.PI-.8+1.6*0,d>0?.8:Math.PI+.8,d<0);cx.stroke();cx.globalAlpha=.8*pw;cx.strokeStyle='#fff';cx.lineWidth=2.2;cx.stroke()}
  cx.restore()}};
/* fighter presentation: rim light, premium ground sigil + light column (drawn around the original body) */
const bd0=body;body=function(f){let pm=0;try{if(f.hp>0&&!f.dead&&prem(f)){pm=1;const t=RS[f.di],M=t.pay==='M',c=M?rainbow(f.di*40):t.main,T=G.t;cx.save();cx.globalCompositeOperation='lighter';
  const g=cx.createLinearGradient(0,f.y-f.r*5,0,GY+4);g.addColorStop(0,'#0000');g.addColorStop(1,M?'#ffe06655':H6(t.main)+'44');cx.fillStyle=g;cx.fillRect(f.x-f.r*.9,f.y-f.r*5,f.r*1.8,GY+4-(f.y-f.r*5));
  cx.translate(f.x,GY+4);cx.scale(1,.24);cx.lineWidth=3;cx.strokeStyle=c;cx.globalAlpha=.7;cx.setLineDash([9,7]);cx.lineDashOffset=-T*40;cx.beginPath();cx.arc(0,0,f.r*2.2,0,TAU);cx.stroke();cx.setLineDash([]);cx.globalAlpha=.5;cx.rotate(T*.6);cx.beginPath();for(let i=0;i<5;i++){const a=i*TAU*2/5;cx.lineTo(Math.cos(a)*f.r*1.7,Math.sin(a)*f.r*1.7)}cx.closePath();cx.stroke();cx.restore()}}catch(e){}
 bd0(f);try{if(f.hp>0&&!f.dead){const t=RS[f.di],bob=0;cx.save();cx.translate(f.x,f.y-f.r);cx.globalCompositeOperation='lighter';cx.lineCap='round';cx.lineWidth=3.2;cx.strokeStyle=H6(t.light||'#ffffff');cx.globalAlpha=.55;cx.beginPath();cx.arc(0,0,f.r-1.5,f.f>0?.35:Math.PI-1.2,f.f>0?1.2:Math.PI-.35);cx.stroke();cx.strokeStyle='#fff';cx.globalAlpha=.4;cx.lineWidth=2.4;cx.beginPath();cx.arc(0,0,f.r-2,f.f>0?Math.PI+.55:-.9,f.f>0?Math.PI+1.15:-.35);cx.stroke();cx.restore()}}catch(e){}};
/* HUD: angled plates, tier-ringed portrait, segmented HP, notched KI bar */
const poly=(pts)=>{cx.beginPath();pts.forEach((q,i)=>i?cx.lineTo(q[0],q[1]):cx.moveTo(q[0],q[1]));cx.closePath()};
panel=function(f,x,right,boss,badge){const t=RS[f.di],tr=tierOf(f.di),p=cl(f.hp/f.mh,0,1),T=f.tf>0,hp1=boss?f.boss.c:p>.5?'#5cf5a8':p>.25?'#ffd45a':'#ff6b6b',hp2=boss?f.boss.c:p>.5?'#1fb870':p>.25?'#f09a1a':'#d0243a',team=right?'#ff4d6a':'#4ab8ff',Hh=64,sk=9;
 f.hg=Math.max(f.hp,f.hg==null?f.hp:f.hg);f.hg+=(f.hp-f.hg)*.08;const L=x,R=x+HW,s=right?-1:1;
 cx.save();const g=cx.createLinearGradient(0,HY,0,HY+Hh);g.addColorStop(0,'#1b2347ee');g.addColorStop(1,'#080b18ee');cx.fillStyle=g;
 poly(right?[[L+sk,HY],[R,HY],[R,HY+Hh],[L,HY+Hh]]:[[L,HY],[R-sk,HY],[R,HY+Hh],[L,HY+Hh]]);cx.fill();cx.lineWidth=1.6;cx.strokeStyle='#ffffff30';cx.stroke();
 cx.fillStyle=team;cx.globalAlpha=.9;cx.fillRect(right?R-3:L,HY,3,Hh);cx.globalAlpha=1;
 const px=right?R-32:L+34,py=HY+Hh/2;
 if(T||tr.k==='o'||tr.k==='m'){cx.save();cx.globalCompositeOperation='lighter';glow(px,py,34,T?'#ffd84a':tr.k==='m'?'#ffe066':tr.c,.55+.25*Math.sin(G.t*6));cx.restore()}
 cx.beginPath();cx.arc(px,py,24,0,TAU);cx.fillStyle='#10152e';cx.fill();cx.save();cx.beginPath();cx.arc(px,py,22.5,0,TAU);cx.clip();const im=timg(f.di);if(im.complete&&im.naturalWidth)cx.drawImage(im,px-27,py-26,54,54);cx.restore();
 cx.lineWidth=3;cx.strokeStyle=T?'#ffd84a':tr.k==='m'?rainbow(f.di*30):tr.k==='f'?'#ffffff66':tr.c;cx.beginPath();cx.arc(px,py,24,0,TAU);cx.stroke();
 const bx=right?L+14:L+66,bw=HW-82;cx.textBaseline='top';cx.textAlign=right?'right':'left';cx.lineJoin='round';
 {const nx=right?bx+bw:bx;cx.font='15px '+FN;cx.lineWidth=3.5;cx.strokeStyle='#000d';cx.strokeText(f.name,nx,HY+5,bw-70);cx.fillStyle=T?'#ffd84a':'#fff';cx.fillText(f.name,nx,HY+5,bw-70)}
 {const ch=T?(f.boss?'ENRAGED':(f.tf>100?'FORM ACTIVE':'FORM '+Math.ceil(f.tf)+'s')):f.kq>.3?'CHARGING KI':f.boss?'BOSS':f.en>=cost(f,'ux')?'ULT READY':f.en>=TFC?'TRANSFORM':f.en>=cost(f,'sx')?'SPECIAL':'';
  if(ch){const bl=.7+.3*Math.sin(performance.now()/110),nx=right?bx:bx+bw;cx.font='bold 10px system-ui';cx.textAlign=right?'left':'right';cx.lineWidth=3;cx.strokeStyle='#000d';cx.strokeText(ch,nx,HY+7);cx.globalAlpha=T?1:bl;cx.fillStyle=T||f.kq>.3?'#ffd84a':f.boss?'#ff7a8a':f.en>=cost(f,'ux')?'#fff2a0':f.en>=TFC?'#e0a6ff':'#9ff0ff';cx.fillText(ch,nx,HY+7);cx.globalAlpha=1}}
 const hy=HY+24,hh=15,sl=7;const bar=(w,fill,c1,c2)=>{poly([[bx+sl,hy],[bx+w,hy],[bx+w-sl,hy+hh],[bx,hy+hh]]);const gg=cx.createLinearGradient(0,hy,0,hy+hh);gg.addColorStop(0,c1);gg.addColorStop(1,c2);cx.fillStyle=gg;cx.fill()};
 cx.save();if(right){cx.translate(bx*2+bw,0);cx.scale(-1,1)}
 poly([[bx+sl,hy],[bx+bw,hy],[bx+bw-sl,hy+hh],[bx,hy+hh]]);cx.fillStyle='#000c';cx.fill();
 if(f.hg>f.hp){const w=Math.max(sl*2,bw*cl(f.hg/f.mh,0,1));poly([[bx+sl,hy],[bx+w,hy],[bx+w-sl,hy+hh],[bx,hy+hh]]);cx.fillStyle='#ffffff77';cx.fill()}
 if(p>0)bar(Math.max(sl*2,bw*p),1,hp1,hp2);
 cx.globalAlpha=.35;cx.fillStyle='#fff';cx.fillRect(bx+sl,hy+1,Math.max(0,bw*p-sl*2),2);cx.globalAlpha=.4;cx.fillStyle='#000';for(let i=1;i<10;i++)cx.fillRect(bx+bw*i/10-.5,hy,1,hh);cx.globalAlpha=1;
 cx.lineWidth=1.4;cx.strokeStyle='#ffffff40';poly([[bx+sl,hy],[bx+bw,hy],[bx+bw-sl,hy+hh],[bx,hy+hh]]);cx.stroke();cx.restore();
 {const ht=Math.ceil(f.hp)+' / '+Math.ceil(f.mh);cx.textAlign='center';cx.textBaseline='middle';cx.font='bold 10px system-ui';cx.lineWidth=3;cx.strokeStyle='#000d';cx.strokeText(ht,bx+bw/2,hy+hh/2+.5);cx.fillStyle='#fff';cx.fillText(ht,bx+bw/2,hy+hh/2+.5);cx.textBaseline='top'}
 const my=HY+46;
 if(!boss&&!f.boss){const K=f.K,em=f.em,fl=f.ne>0&&((G.t*14|0)%2),chq=f.kq>.3,sxC=cost(f,'sx'),uxC=cost(f,'ux'),ready=f.en>=uxC;
  cx.save();if(right){cx.translate(bx*2+bw,0);cx.scale(-1,1)}rr(bx,my,bw,7,3.5);cx.fillStyle='#000c';cx.fill();const ew=bw*cl(f.en/em,0,1);if(ew>1){const gg=cx.createLinearGradient(0,my,0,my+7);gg.addColorStop(0,fl?'#ff8a9a':chq?'#ffe680':ready?'#ffffff':'#7ae8ff');gg.addColorStop(1,fl?'#a01830':chq?'#ff9a1f':ready?'#9fe0ff':'#1f8ad0');rr(bx,my,Math.max(7,ew),7,3.5);cx.fillStyle=gg;cx.fill()}
  cx.lineWidth=1;cx.strokeStyle='#ffffff40';rr(bx,my,bw,7,3.5);cx.stroke();cx.restore();
  for(const[v,c]of[[sxC,'#ffffffdd'],[uxC,'#ffd84a'],[TFC,'#c06bff']]){const nx=right?bx+bw-bw*cl(v/em,0,1):bx+bw*cl(v/em,0,1);cx.fillStyle=c;cx.fillRect(nx-1,my-2,2,11)}
  cx.font='bold 9px system-ui';cx.lineWidth=2.5;cx.strokeStyle='#000c';cx.textBaseline='top';cx.textAlign=right?'right':'left';const l1='KI '+Math.floor(f.en)+'/'+em,nx=right?bx+bw:bx;cx.strokeText(l1,nx,my+9);cx.fillStyle=fl?'#ff9aa8':'#bfefff';cx.fillText(l1,nx,my+9);
  cx.textAlign=right?'left':'right';const l2='SP '+sxC+' \u00b7 ULT '+uxC+' \u00b7 TF '+TFC,nx2=right?bx:bx+bw;cx.strokeText(l2,nx2,my+9);cx.fillStyle='#d8e4ff';cx.fillText(l2,nx2,my+9)}
 if(tr.k!=='f'&&!boss){cx.font='bold 8px system-ui';cx.textAlign=right?'left':'right';cx.textBaseline='top';cx.fillStyle=tr.k==='m'?rainbow(f.di*30):tr.c;cx.fillText(tr.n,right?L+10:R-10,HY+Hh+3)}
 if(badge){cx.textAlign=right?'left':'right';cx.fillStyle='#ff4d6a';cx.font='11px '+FN;cx.fillText(badge,right?x+4:x+HW-4,HY+Hh+3)}
 cx.restore()};
/* screen-space: soft vignette always, coloured speed-lines + edge glow while an ultimate plays */
function SCRFX(){if(QL<1)return;const g=cx.createRadialGradient(VW/2,VH/2,VH*.42,VW/2,VH/2,VW*.62);g.addColorStop(0,'#0000');g.addColorStop(1,'#000000aa');cx.globalAlpha=.55;cx.fillStyle=g;cx.fillRect(0,0,VW,VH);cx.globalAlpha=1;
 const u=G.ulf&&G.ulf.hp>0?G.ulf:null;if(!u)return;const c=H6(u.c2||u.c),k=Math.min(1,(G.ut||0)/.6,1);cx.save();cx.globalCompositeOperation='lighter';
 const e=cx.createRadialGradient(VW/2,VH/2,VH*.3,VW/2,VH/2,VW*.62);e.addColorStop(0,'#0000');e.addColorStop(1,c);cx.globalAlpha=.3+.1*Math.sin(G.t*14);cx.fillStyle=e;cx.fillRect(0,0,VW,VH);
 cx.strokeStyle=c;cx.lineWidth=2;cx.globalAlpha=.35;const n=QL>1?38:18;for(let i=0;i<n;i++){const a=i/n*TAU+Math.floor(G.t*18)*.37,r0=VH*(.38+hr_(i,3)*.3),r1=r0+VH*(.25+hr_(i,5)*.5);cx.beginPath();cx.moveTo(VW/2+Math.cos(a)*r0*1.5,VH/2+Math.sin(a)*r0);cx.lineTo(VW/2+Math.cos(a)*r1*1.5,VH/2+Math.sin(a)*r1);cx.stroke()}
 cx.restore();cx.fillStyle='#000';cx.globalAlpha=.9;const bh=14;cx.fillRect(0,0,VW,bh);cx.fillRect(0,VH-bh,VW,bh);cx.globalAlpha=1}
/* ---------- menu presentation: animated fighter stage, tier frames, shop + grid decoration ---------- */
const STG={f:0};
function stageDraw(c,i,form,big){const g=c.getContext('2d'),W=c.width,Hc=c.height,t=RS[i],tr=tierOf(i),T=performance.now()/1000,M=tr.k==='m',P=tr.k==='o'||M,col=M?rainbow(0):tr.k==='f'?t.main:tr.c,mc=H6(t.main);
 g.clearRect(0,0,W,Hc);const cxp=W/2,cyp=Hc*.55,u=Hc/200;
 const bg=g.createRadialGradient(cxp,cyp,4,cxp,cyp,Math.max(W,Hc)*.75);bg.addColorStop(0,mc+'88');bg.addColorStop(.55,mc+'22');bg.addColorStop(1,'#0a0e1e00');g.fillStyle=bg;g.fillRect(0,0,W,Hc);
 g.save();g.globalCompositeOperation='lighter';const rays=P?18:tr.k==='f'?0:10;for(let k=0;k<rays;k++){const a=T*(P?.25:.12)+k*TAU/rays,w=TAU/rays*.34;g.globalAlpha=P?.16:.09;g.fillStyle=col;g.beginPath();g.moveTo(cxp,cyp);g.arc(cxp,cyp,Math.max(W,Hc),a,a+w);g.closePath();g.fill()}g.restore();
 g.save();g.translate(cxp,Hc*.86);g.scale(1,.26);g.strokeStyle=col;g.lineWidth=3*u/.26*.26+2;g.globalAlpha=.8;g.setLineDash([12*u,8*u]);g.lineDashOffset=-T*30;g.beginPath();g.arc(0,0,56*u,0,TAU);g.stroke();g.setLineDash([]);g.globalAlpha=.35;g.fillStyle=col;g.beginPath();g.arc(0,0,50*u,0,TAU);g.fill();if(P){g.globalAlpha=.6;g.rotate(T*.5);g.beginPath();for(let k=0;k<5;k++){const a=k*TAU*2/5;g.lineTo(Math.cos(a)*62*u,Math.sin(a)*62*u)}g.closePath();g.stroke()}g.restore();
 const sp=form&&t.f2&&t.f2.sp?t.f2.sp:(t.sp||SP[i]),sz=(big?112:104)*u*(1+.025*Math.sin(T*2.2)),by=Hc*.5+Math.sin(T*2)*4*u;
 g.save();g.globalAlpha=.5;g.fillStyle='#000';g.beginPath();g.ellipse(cxp,Hc*.87,34*u,7*u,0,0,TAU);g.fill();g.restore();
 if(form||P){g.save();g.globalCompositeOperation='lighter';const ag=g.createRadialGradient(cxp,by,10*u,cxp,by,70*u);ag.addColorStop(0,(form?'#ffd84a':M?'#ffe066':H6(col))+'99');ag.addColorStop(1,'#0000');g.fillStyle=ag;g.fillRect(0,0,W,Hc);g.restore()}
 try{if(window.BBMAH&&t.name==='MIMIC')BBMAH.stage(g,cxp,by-sz/3,sz/3,form)}catch(_){}
 g.drawImage(sp,cxp-sz/2,by-sz/2,sz,sz);
 g.save();g.globalCompositeOperation='lighter';const np=P?22:tr.k==='f'?6:12;for(let k=0;k<np;k++){const ph=(T*(.35+hr_(k,2)*.4)+hr_(k,1))%1,a=hr_(k,3)*TAU+T*.6,R=(36+hr_(k,4)*46)*u;g.globalAlpha=Math.sin(ph*Math.PI)*.9;g.fillStyle=k%2?'#fff':(M?rainbow(k*30):col);g.beginPath();g.arc(cxp+Math.cos(a)*R,Hc*.8-ph*Hc*.6+Math.sin(a)*8*u,(1.3+hr_(k,5)*2)*u,0,TAU);g.fill()}
 if(P){const sx=((T*.55)%1.6-.3)*W;g.globalAlpha=.3;const sg=g.createLinearGradient(sx-50*u,0,sx+50*u,Hc);sg.addColorStop(0,'#fff0');sg.addColorStop(.5,'#ffffffcc');sg.addColorStop(1,'#fff0');g.fillStyle=sg;g.fillRect(0,0,W,Hc)}g.restore()}
function mkStage(i,cls,w,h){const c=document.createElement('canvas'),dp=Math.min(2,devicePixelRatio||1);c.width=w*dp;c.height=h*dp;c.className=cls;c._i=i;c._f=0;const run=()=>{if(!c.isConnected)return;try{stageDraw(c,c._i,c._f,w>200)}catch(e){}c._r=requestAnimationFrame(run)};c._r=requestAnimationFrame(run);return c}
const pinfo0=pinfo;pinfo=function(s){return `<i class="pm" data-i="${s}"></i>`+pinfo0(s)};
let dco=null;function decorate(){if(!ui.classList.contains('on'))return;
 const pi=Q('.pi',ui);if(pi){const m=Q('.pm',pi),i=m?+m.dataset.i:null;if(i!=null&&!Q('.stg',pi)){const tr=tierOf(i),t=RS[i];pi.className='pi t-'+tr.k;const w=document.createElement('div');w.className='stg';const c=mkStage(i,'stc',360,210);w.appendChild(c);
   const tag=document.createElement('b');tag.className='tg';tag.textContent=tr.n;w.appendChild(tag);
   if(t.f2){const bt=document.createElement('button');bt.className='tf';bt.textContent='\u26A1 '+shortForm(t.f2.disp||'Form');bt.title=t.f2.disp||'';bt.onclick=e=>{e.stopPropagation();c._f=c._f?0:1;bt.classList.toggle('on',!!c._f)};w.appendChild(bt)}
   pi.insertBefore(w,pi.firstChild);const im=Q('.hd img',pi);if(im)im.remove();for(const v of pi.querySelectorAll(':scope>.mv')){const sm=Q('small',v);if(sm&&sm.textContent==='Energy')v.style.display='none'}}}
 for(const f of ui.querySelectorAll('.f[data-i]:not([data-d])')){f.dataset.d=1;const tr=tierOf(+f.dataset.i);f.classList.add('t-'+tr.k);if(tr.k==='o'||tr.k==='m')f.insertAdjacentHTML('beforeend','<i class="fl"></i>')}
 for(const s of ui.querySelectorAll('.sc:not([data-d])')){s.dataset.d=1;const b=Q('[data-i]',s),i=b?+b.dataset.i:-1;if(i<0)continue;const tr=tierOf(i);s.classList.add('t-'+tr.k);s.insertAdjacentHTML('afterbegin',`<em class="rb">${tr.n}</em>`+((tr.k==='o'||tr.k==='m')?'<i class="fl"></i>':''))}
 const hc=Q('.hc:not([data-d])',ui);if(hc){hc.dataset.d=1;const tr=tierOf(S.hero);hc.classList.add('t-'+tr.k);const im=Q('img.o',hc);if(im){const c=mkStage(S.hero,'hcs',110,110);im.replaceWith(c)}}
 for(const w of ui.querySelectorAll('.vsr .f:not([data-d])')){w.dataset.d=1}}
{const mo=new MutationObserver(()=>{if(dco)return;dco=requestAnimationFrame(()=>{dco=null;mo.disconnect();try{decorate()}catch(e){}mo.observe(ui,{childList:true,subtree:true})})});mo.observe(ui,{childList:true,subtree:true})}

/* ===== v11.1 ANIME PUNCH: heavier hit-stop, comic starbursts, speed lines, impact frames, afterimages, onomatopoeia, wall smash ===== */
const AX=[],OVX={t:0,m:.1,fin:0,c:'#ffffff',wx:VW/2,wy:GY-60,seed:0};
const SFXW=[['POW!','WHAP!','BAP!','THUD!'],['BAM!','CRACK!','WHAM!','SMACK!'],['BOOOM!!','KRAKOOM!!','DOOON!!','SHATTER!!']];
function AP(o){if(AX.length<(QL>1?90:40))AX.push(o)}
function ANP(a,e,o){const ps=o.ps|0,fin=!!o.fin,s=sg(e.x-a.x),t=RS[a.di],cc=H6(a.tf>0?a.c2:(t.light||a.c2)),mc=H6(t.main||a.c),x=e.x-s*e.r*.6,y=e.y-e.r*.95,q=LQ();
 /* feel: freeze frame, camera punch-in, shake; finisher gets a short slow-motion */
 G.hs=Math.max(G.hs,fin?.2:ps===1?.085:.065);
 G.sh=Math.max(G.sh,fin?22:ps===1?10:6.5);
 G.cz=Math.min(1.6,(G.cz||1)+(fin?.09:ps===1?.035:.022));
 if(fin){G.sl=Math.max(G.sl||0,.34);G.fl=Math.max(G.fl,.22)}
 /* impact: reuse v11 flash star, speed lines, shock ring, sparks, debris, ground crack */
 IMPX(x,y,cc,fin?1.15:ps===1?.68:.42,s,e.y>GY-e.r-40);
 /* comic starburst */
 const L=fin?.36:ps===1?.26:.2;AP({k:'bst',x,y,c:cc,c2:mc,l:L,m:L,s:fin?118:ps===1?76:58,seed:(rn()*997)|0,rot:rn()*TAU});
 /* streaming speed lines along the punch direction */
 for(let i=0,n=Math.round((fin?16:8)*q);i<n;i++)AP({k:'dl',x:x-s*(12+rn()*34),y:y+(rn()-.5)*e.r*2.6,d:s,L:(fin?240:150)+rn()*180,c:i%3?'#ffffff':cc,l:.2+rn()*.12,m:.32,w:1.4+rn()*(fin?3.6:2.4)});
 /* onomatopoeia */
 if(ps>0||rn()<.4){const w=SFXW[fin?2:ps];AP({k:'tx',x:Math.max(70,Math.min(VW-70,x+s*20+(rn()-.5)*30)),y:y-e.r*.9-rn()*16,t:w[(rn()*w.length)|0],c:cc,l:fin?.7:.5,m:fin?.7:.5,s:fin?34:ps===1?26:21,rot:(rn()-.5)*.5})}
 /* victim afterimage trail + attacker ghost dash on the finisher */
 e.axT=fin?.8:ps===1?.3:.2;e.axA=0;e.wsl=0;
 if(fin)for(let i=1;i<=3;i++)AP({k:'ai',x:a.x-a.f*i*28,y:a.y-a.r,s:a.r,c:H6(a.c2||a.c),l:.26,m:.26});
 /* impact frame (screen-space burst + vignette), kept short */
 OVX.t=OVX.m=fin?.3:ps===1?.13:.08;OVX.fin=fin?1:0;OVX.c=cc;OVX.wx=x;OVX.wy=y;OVX.seed=(rn()*997)|0}
const im1=impact;impact=function(a,e,o){im1(a,e,o);try{ANP(a,e,o)}catch(_){}};
const sk1=strike;strike=function(f){sk1(f);try{if(f.pk===2&&!f.boss)for(let i=1;i<=2;i++)AP({k:'ai',x:f.x-f.f*i*22,y:f.y-f.r,s:f.r,c:H6(f.c2||f.c),l:.2,m:.2})}catch(_){}};
/* update: decay effects, afterimages for launched victims, wall smash */
const st2=step;step=function(dt){st2(dt);try{if(!G||!G.fs){AX.length=0;OVX.t=0;return}
 for(let i=AX.length-1;i>=0;i--){const p=AX[i];p.l-=dt;if(p.l<=0){AX.splice(i,1);continue}if(p.k==='tx')p.y-=26*dt}
 if(OVX.t>0)OVX.t-=dt;
 for(const e of G.fs){if(e.hp<=0&&!e.dead)continue;if(e.wsl>0)e.wsl-=dt;
  if(e.axT>0){e.axT-=dt;const sp=Math.abs(e.vx)+Math.abs(e.vy);
   if(sp>260&&(e.axA=(e.axA||0)-dt)<=0){e.axA=.032;AP({k:'ai',x:e.x,y:e.y-e.r,s:e.r,c:H6(e.c2||e.c),l:.24,m:.24})}
   if(!(e.wsl>0)&&Math.abs(e.vx)>330&&(e.x<=e.r+3||e.x>=VW-e.r-3)){e.wsl=.6;const wx=e.x<VW/2?0:VW,wy=e.y-e.r,c=H6(e.c2||'#ffffff');
    G.sh=Math.max(G.sh,18);G.hs=Math.max(G.hs,.12);G.cz=Math.min(1.6,(G.cz||1)+.06);
    IMPX(wx,wy,c,1,wx?-1:1,0);ring(wx,wy,150,c,.4);pt(wx,wy,'#ddd',10,240,.6);
    AP({k:'tx',x:Math.max(80,Math.min(VW-80,e.x)),y:wy-46,t:'SMASH!!',c:c,l:.7,m:.7,s:34,rot:(rn()-.5)*.4});SFX.big();}}}
 }catch(_){AX.length=0}};
/* world-space draw: afterimages, speed lines, starbursts, SFX text */
function AXD(){if(!AX.length)return;cx.save();cx.lineCap='round';cx.lineJoin='round';
 cx.globalCompositeOperation='lighter';
 for(const p of AX){const k=p.l/p.m,e=1-k;
  if(p.k==='ai'){cx.globalAlpha=k*.42;cx.fillStyle=p.c;cx.beginPath();cx.arc(p.x,p.y,p.s*(.92+k*.1),0,TAU);cx.fill();cx.globalAlpha=k*.5;cx.strokeStyle='#ffffff';cx.lineWidth=2;cx.stroke()}
  else if(p.k==='dl'){const e2=1-Math.pow(k,2),a0=p.x+p.d*p.L*e2*.35,a1=p.x+p.d*p.L*e2;cx.globalAlpha=Math.min(1,k*1.8);cx.strokeStyle=p.c;cx.lineWidth=p.w*k+.4;cx.beginPath();cx.moveTo(a0,p.y);cx.lineTo(a1,p.y);cx.stroke()}}
 cx.globalCompositeOperation='source-over';
 for(const p of AX){if(p.k!=='bst')continue;const k=p.l/p.m,e=1-k,R=p.s*(.45+Math.min(1,e*4)*.55)*(1+e*.25),n=14;
  cx.save();cx.translate(p.x,p.y);cx.rotate(p.rot);cx.globalAlpha=Math.min(.9,k*2.2);
  cx.beginPath();for(let i=0;i<n*2;i++){const a=i*Math.PI/n,r=i%2?R*.42:R*(.8+hr_(i>>1,p.seed)*.5);cx.lineTo(Math.cos(a)*r,Math.sin(a)*r)}cx.closePath();
  cx.fillStyle=p.c;cx.fill();cx.strokeStyle='#14101c';cx.lineWidth=4;cx.stroke();
  cx.scale(.55,.55);cx.beginPath();for(let i=0;i<n*2;i++){const a=i*Math.PI/n+.12,r=i%2?R*.4:R*(.75+hr_(i>>1,p.seed+7)*.4);cx.lineTo(Math.cos(a)*r,Math.sin(a)*r)}cx.closePath();cx.fillStyle='#ffffff';cx.fill();cx.restore()}
 for(const p of AX){if(p.k!=='tx')continue;const k=p.l/p.m,e=1-k,sc=1+.4*Math.max(0,1-e*7)+e*.08;
  cx.save();cx.translate(p.x,p.y);cx.rotate(p.rot);cx.scale(sc,sc);cx.globalAlpha=Math.min(1,k*2.5);cx.font=p.s+'px '+FN;cx.textAlign='center';cx.textBaseline='middle';
  cx.lineWidth=9;cx.strokeStyle='#14101c';cx.strokeText(p.t,0,0);cx.lineWidth=4.5;cx.strokeStyle=p.c;cx.strokeText(p.t,0,0);cx.fillStyle='#ffffff';cx.fillText(p.t,0,0);cx.restore()}
 cx.restore();cx.globalAlpha=1}
const pxd1=PXD;PXD=function(){pxd1();try{AXD()}catch(e){}};
/* screen-space impact frame: edge vignette + converging speed lines aimed at the hit point */
function OVD(){if(!(OVX.t>0))return;const k=OVX.t/OVX.m,fin=OVX.fin;
 const cz=G.cz||1,hz=VW/2/cz,vz=VH/2/cz,px=cl(G.cxp==null?VW/2:G.cxp,hz,VW-hz),py=cl(G.cyp==null?VH/2:G.cyp,vz,VH-vz),sx=VW/2+(OVX.wx-px)*cz,sy=VH/2+(OVX.wy-py)*cz;
 cx.save();const g=cx.createRadialGradient(sx,sy,VH*.18,sx,sy,VW*.75);g.addColorStop(0,'#0000');g.addColorStop(1,fin?'#000000d0':'#000000a0');cx.globalAlpha=Math.min(1,k*1.6)*(fin?.9:.55);cx.fillStyle=g;cx.fillRect(0,0,VW,VH);
 const N=Math.round((fin?44:22)*LQ()),R0=VH*.3+(1-k)*VH*.15,R1=VW;cx.globalAlpha=Math.min(1,k*1.4)*(fin?.85:.55);cx.strokeStyle=OVX.fin?'#ffffff':OVX.c;
 for(let i=0;i<N;i++){const a=i/N*TAU+hr_(i,OVX.seed)*.12,w=(.8+hr_(i,OVX.seed+3)*2.4)*(fin?1.4:1),r0=R0*(.8+hr_(i,OVX.seed+5)*.9);cx.lineWidth=w;cx.beginPath();cx.moveTo(sx+Math.cos(a)*r0,sy+Math.sin(a)*r0);cx.lineTo(sx+Math.cos(a)*R1,sy+Math.sin(a)*R1);cx.stroke()}
 cx.restore();cx.globalAlpha=1}
const scr1=SCRFX;SCRFX=function(){scr1();try{OVD()}catch(e){}};
/* fist: wind-up charge glow, tapered motion smear and a hot fist at full extension */
const as3=atkStyle;atkStyle=function(f,t,d,r,bh){as3(f,t,d,r,bh);try{const a=pAnim(f);if(!a)return;const kick=false,rear=((a.ps===1)!==(f.pm===1))&&!kick;if(rear!==!!bh)return;
 const ps=a.ps,fin=a.fin,ex=a.ex,pw=Math.max(0,ex),cc=H6(f.tf>0?f.c2:(t.light||f.c2)),mc=H6(t.main||f.c);let fx,fy;
 if(kick){fx=d*(r*.65+ex*r*(fin?1.5:1.25));fy=ps===1?r*.3:fin?r*.7-pw*r*.9:r*.75}else{fx=d*(r*.85+ex*r*(fin?1.6:1.45)+(ps===1?r*.1*pw:0));fy=(fin?r*.85-pw*r*1.05:ps===1?r*.42:r*.28)+Math.max(0,-ex)/.3*r*.3}
 cx.save();cx.globalCompositeOperation='lighter';
 if(ex<0){const c=-ex/.3;glow(fx,fy,r*(.45+c*(fin?1.2:.45)),cc,.2+c*.3);if(fin&&rn()<.6*LQ())PP(f.x+fx+(rn()-.5)*r*2,f.y-f.r+fy+(rn()-.5)*r*2,0,0,.18,cc,2.5,'d')}
 else if(pw>.2&&a.p<a.W+.17){const Lm=r*(fin?2.4:1.5);cx.globalAlpha=.7*pw;cx.strokeStyle='#ffffff';cx.lineWidth=2;cx.beginPath();cx.moveTo(fx-d*Lm*.35,fy-r*.14);cx.lineTo(fx-d*Lm,fy-r*.14);cx.moveTo(fx-d*Lm*.3,fy+r*.14);cx.lineTo(fx-d*Lm*.85,fy+r*.14);cx.stroke();glow(fx,fy,r*(fin?1.1:.62),cc,.35*pw)}
 cx.restore();cx.globalAlpha=1}catch(_){}};

/* ===== v12 GAMEPLAY + ANIMATION + DESIGN PASS =====
   Parry, perfect dodge, double jump, role passives, last stand, run lean / landing squash / dust, signature scarves, balance nudges. */
TM.push('pb2','pcd','lsa','lsq');
const PASS={str:'+12% KI gain',bru:'Berserk: +15% damage under 40% HP',spd:'Faster dodge recovery',zon:'+10% damage on specials',grd:'Wider parry window, faster guard regen',trk:'Punches heal 15% of damage'};
/* one-time balance nudges (free fighters a little sturdier, Rare/Epic recover KI faster) */
for(const t of RS){const K=KIT[t.name];if(!K||K._v12)continue;K._v12=1;
 if(!t.pay&&K.tr!=='OP'){K.hp*=1.05;K.dm*=1.04}else if(t.pay==='R'||t.pay==='E'||t.pay==='L'){K.er*=1.08;K.eh*=1.06}}
/* weak-kit fixes: several multi-hit kits had near-zero per-hit damage, so these fighters could not keep up with their tier */
{const sc=(m,v)=>{if(!m)return;if(m.d!=null)m.d*=v;if(m.seq)for(const q of m.seq)sc(q,v)};
 const TUNE={JOTARO:{hp:1.08,dm:1.12,s:4.5,u:1.8},KENSHIRO:{hp:1.1,dm:1.1,s:5,u:2.2},LEVI:{s:3,u:1.6,hp:1.05},MIKASA:{s:1.3,u:1.5,hp:1.05},
  EDWARD:{hp:1.12,dm:1.18,s:1.15,u:1.2,sx:28,ux:80},SHOTO:{hp:1.12,dm:1.1},AIZEN:{hp:1.12,dm:1.12},ZEPHYR:{hp:1.1,dm:1.1},TESLA:{hp:1.1,dm:1.1},
  GRAVI:{hp:1.1,dm:1.1},NULL:{hp:1.08,dm:1.08},NEJI:{hp:1.1,dm:1.1},BAKUGO:{hp:1.1,dm:1.1},YUTA:{hp:1.1,dm:1.1},AKAZA:{hp:1.06,dm:1.06}};
 for(const n in TUNE){const K=KIT[n],q=TUNE[n];if(!K||K._tn)continue;K._tn=1;if(q.hp)K.hp*=q.hp;if(q.dm)K.dm*=q.dm;if(q.s)sc(K.s,q.s);if(q.u)sc(K.u,q.u);if(q.sx)K.sx=q.sx;if(q.ux)K.ux=q.ux}}
const mk1=mk;mk=function(di,team,x,o){const f=mk1(di,team,x,o);try{if(!f.boss&&f.a&&f.a.id==='str')f.eg=(f.eg||1)*1.12}catch(_){}return f};
const hu1=hurt;hurt=function(a,e,d,kb,st,o){o=o||{};let ar0=null;
 try{if(G&&e&&a&&a!==e&&e.hp>0&&!G.over&&!o.dot){
  const aid=a.a&&a.a.id,eid=e.a&&e.a.id;
  /* PARRY: a block pressed just before the hit deflects it and staggers the attacker (human players only) */
  if(!e.ai&&!e.boss&&e.blk&&!o.pb&&(a.x-e.x)*e.f>0&&e.ic<=0&&!(e.pcd>0)&&a!==G.ulf&&!(e.cnt>0)&&(e.bkt||0)<(eid==='grd'?.22:.16)){
   e.pcd=.4;e.pb2=2.2;interrupt(a);a.st=Math.max(a.st,a.boss?.28:.55);a.vx=sg(a.x-e.x)*280;gain(e,6);
   pop(e.x,e.y-e.r-48,'PARRY!','#9ad8ff',22);ring(e.x+e.f*e.r,e.y-e.r,90,'#9ad8ff',.3);G.fx.push({k:'sp',x:e.x+e.f*e.r,y:e.y-e.r,c:'#9ad8ff',l:.25,m:.25,s:60});
   G.hs=Math.max(G.hs,.1);G.sh=Math.max(G.sh,8);SFX.blk();return 0}
  /* PERFECT DODGE: dodging right into a hit slows time and powers up your next attacks */
  if(!e.ai&&e.ic>0&&e.dg>0&&e.dgs!=null&&G.t-e.dgs<.26&&!e.pdd){e.pdd=1;e.pb2=2.5;gain(e,10);G.sl=Math.max(G.sl||0,.4);
   pop(e.x,e.y-e.r-48,'PERFECT DODGE','#7affd8',20);ring(e.x,e.y-e.r,110,'#7affd8',.35);return 0}
  if(!o.dot){let m=1;if(a.pb2>0)m*=1.25;
   if(!a.boss){if(aid==='bru'&&a.hp<a.mh*.4){m*=1.15;if(!a.brk){a.brk=1;pop(a.x,a.y-a.r-50,'BERSERK!','#ff6a4a',20);ring(a.x,a.y-a.r,100,'#ff6a4a',.4)}}
    if(aid==='zon'&&!o.pu)m*=1.1}
   d*=m}
  if(e.lsa>0&&!e.boss){ar0=e.armor;e.armor=Math.min(.7,e.armor+.3)}
 }}catch(_){}
 const r=hu1(a,e,d,kb,st,o);
 try{if(ar0!=null)e.armor=ar0;
  if(r&&e&&a&&e.hp>0&&!e.boss&&!e.ls1&&e.hp<e.mh*.2&&!o.dot){e.ls1=1;e.lsa=2.5;gain(e,e.em*.25);pop(e.x,e.y-e.r-52,'LAST STAND!','#ffd84a',22);ring(e.x,e.y-e.r,130,'#ffd84a',.45);G.fl=Math.max(G.fl,.2)}
  if(r&&a&&a.a&&a.a.id==='trk'&&o.pu&&a.hp>0&&!a.boss)a.hp=Math.min(a.mh,a.hp+r*.15)}catch(_){}
 return r};
/* update hook: dodge timing, block timer, double jump, role passives, landing squash, run dust */
const up1=upd;upd=function(f,dt){let vy0=0,air=false;try{vy0=f.vy;air=f.y<GY-.5}catch(_){}
 up1(f,dt);
 try{if(f.dead||f.hp<=0)return;
  const id=f.a&&f.a.id;
  if(air&&f.y>=GY-.5&&vy0>300){f.lsq=.16;if(QL>0)pt(f.x,GY,'#e8e8e8',5,120,.3)}
  if(f.dg>.2&&!f._dgOn){f._dgOn=1;f.dgs=G.t;f.pdd=0}else if(f.dg<=0)f._dgOn=0;
  f.bkt=f.blk?(f.bkt||0)+dt:0;
  if(!f.boss){if(id==='spd'&&f.dc>.6)f.dc=.6;if(id==='grd'&&!f.blk&&f.gd<40)f.gd=Math.min(40,f.gd+9*dt)}
  const B=f.bf;
  if(B&&B.jmp>0&&!f.ai&&!f.boss&&f.y<GY-30&&f.jm<2&&f.st<=0&&!G.cine&&f.dd<=0&&f.lk<=0&&f.frz<=0&&!f.blk){B.jmp=0;f.vy=-(G.lowg?470:620);f.jm=2;f.vx+=(f.in&&f.in.mx?sg(f.in.mx):0)*60;pt(f.x,f.y,f.c2,8,180,.3);ring(f.x,f.y,40,f.c2,.25);SFX.jmp()}
  if(QL>0&&f.y>=GY-.5&&Math.abs(f.vx)>190&&f.dg<=0&&f.st<=0&&(f.dk=(f.dk||0)-dt)<=0){f.dk=.11;if(G.pa.length<120)G.pa.push({x:f.x-f.f*f.r*.6,y:GY-2,vx:-f.vx*.1+(rn()-.5)*30,vy:-30-rn()*30,l:.28,m:.28,c:'#d8d8d8'})}
 }catch(_){}};
/* signature scarf: every fighter trails one in its accent colour; longer and glowing for higher tiers */
function scarf(f){const t=RS[f.di],r=f.r,tm=G.t,sp=Math.abs(f.vx||0),d=-(f.f||1),tier=t.pay==='M'?3:t.pay==='OP'?2:t.pay?1:0;
 if(QL<1&&tier<2)return;
 const L=r*(.85+tier*.3)+Math.min(r*1.1,sp*.0026*r)+(f.vy<-200?r*.4:0),w=r*(.2+tier*.045),ph=tm*(5+sp*.004)+f.di,n=7;
 const c=H6(f.tf>0?f.c2:(t.light||'#ffffff')),c2=H6(f.tf>0?(f.tm||t.main):(t.main||'#888888')),ax=f.x+d*r*.5,ay=f.y-r*.3-(f.vy<-200?r*.3:0),top=[],bot=[];
 for(let i=0;i<=n;i++){const u=i/n,wv=Math.sin(ph-u*5)*r*.2*u,x=ax+d*L*u,y=ay+wv+u*r*.28+(sp<30?Math.sin(tm*2+f.di)*r*.04*u:0),h=w*(1-u*.55);top.push([x,y-h]);bot.push([x,y+h])}
 cx.save();cx.lineJoin='round';cx.beginPath();top.forEach((q,i)=>i?cx.lineTo(q[0],q[1]):cx.moveTo(q[0],q[1]));for(let i=n;i>=0;i--)cx.lineTo(bot[i][0],bot[i][1]);cx.closePath();
 cx.globalAlpha=f.ic>0?.4:.95;cx.fillStyle=c2;cx.fill();cx.lineWidth=2;cx.strokeStyle='#15101a';cx.stroke();
 cx.globalAlpha=(f.ic>0?.4:.95)*.9;cx.strokeStyle=tier===3?rainbow(f.di*40):c;cx.lineWidth=Math.max(1.5,w*.5);cx.beginPath();top.forEach((q,i)=>{const m=[q[0],(q[1]+bot[i][1])/2];i?cx.lineTo(m[0],m[1]):cx.moveTo(m[0],m[1])});cx.stroke();
 if(tier>=2&&QL>0){cx.globalCompositeOperation='lighter';cx.globalAlpha=.35;cx.strokeStyle=tier===3?'#ffe066':c;cx.lineWidth=w*1.6;cx.beginPath();top.forEach((q,i)=>{const m=[q[0],(q[1]+bot[i][1])/2];i?cx.lineTo(m[0],m[1]):cx.moveTo(m[0],m[1])});cx.stroke()}
 cx.restore()}
/* body hook: run lean, jump stretch, landing squash (pivot at the feet) + the scarf behind the body */
const bd3=body;body=function(f){if(!f||f.hp<=0||f.dead)return bd3(f);
 const run=(f.dg>0||f.st>0||f.frz>0)?0:cl((f.vx||0)/1100,-.17,.17),sq=f.lsq>0?f.lsq/.16:0,stt=f.vy<-250&&f.y<GY-10?cl(-f.vy/2600,0,.14):0;
 cx.save();cx.translate(f.x,f.y);cx.rotate(run);cx.scale(1+.2*sq-stt*.5,1-.18*sq+stt);cx.translate(-f.x,-f.y);
 try{scarf(f)}catch(_){}
 bd3(f);cx.restore()};
/* fighter panel: show the role passive */
const pinfo2=pinfo;pinfo=function(s){const h=pinfo2(s);try{const a=(ARCH[kitOf(s).ar]||ARCH[0]);const row=`<div class="mv"><small>Passive</small><span>${PASS[a.id]||''}</span></div>`,k='<div class="mv"><small>Energy</small>';return h.includes(k)?h.replace(k,row+k):h}catch(_){return h}};

/* ===== v15.1 HUD REBUILD: symmetric rounded plates, pill bars, centred timer, one consistent layout ===== */
const PW=292,PH=54,PM=12;let cmLast=0,cmPop=0;
function sbar(x,w,y,h,p,gh,c1,c2,right,pulse){const R=f=>right?[x+w*(1-f),w*f]:[x,w*f];
 cx.save();rr(x,y,w,h,h/2);cx.fillStyle='#04060d';cx.fill();cx.clip();
 if(gh>p){const r=R(cl(gh,0,1));cx.globalAlpha=.85;cx.fillStyle='#ffe9b0';cx.fillRect(r[0],y,r[1],h);cx.globalAlpha=1}
 if(p>0){const r=R(cl(p,0,1)),g=cx.createLinearGradient(0,y,0,y+h);g.addColorStop(0,c1);g.addColorStop(1,c2);cx.fillStyle=g;cx.fillRect(r[0],y,r[1],h);cx.globalAlpha=.28;cx.fillStyle='#fff';cx.fillRect(r[0],y,r[1],h*.42);cx.globalAlpha=1}
 cx.restore();rr(x,y,w,h,h/2);cx.lineWidth=1.5;cx.strokeStyle=pulse?`rgba(255,90,90,${.55+.45*Math.sin(G.t*12)})`:'#ffffff55';cx.stroke()}
function stx(t,x,y,font,fill,lw,al){cx.globalAlpha=al==null?1:al;cx.font=font;cx.lineWidth=lw;cx.lineJoin='round';cx.strokeStyle='#000d';cx.strokeText(t,x,y);cx.fillStyle=fill;cx.fillText(t,x,y);cx.globalAlpha=1}
function fitF(t,font,maxW,min){cx.font=font;const w=cx.measureText(t).width,m=/(\d+(?:\.\d+)?)px/.exec(font),s=+m[1];return w>maxW?font.replace(m[0],Math.max(min||8,s*maxW/w).toFixed(1)+'px'):font}
panel=function(f,x,right,boss,badge){const tr=tierOf(f.di),p=cl(f.hp/f.mh,0,1),T=f.tf>0,low=p<=.25&&f.hp>0,
 c1=boss?f.boss.c:p>.5?'#6bffb4':p>.25?'#ffe06a':'#ff7a7a',c2=boss?f.boss.c:p>.5?'#16b36a':p>.25?'#f0961a':'#d41f3a',team=right?'#ff4d6a':'#4ab8ff',L=x,R=x+PW,H=PH;
 f.hg=Math.max(f.hp,f.hg==null?f.hp:f.hg);f.hg+=(f.hp-f.hg)*.08;f.ed=f.ed==null?f.en:f.ed+(f.en-f.ed)*.2;
 cx.save();cx.lineJoin='round';const g=cx.createLinearGradient(0,HY,0,HY+H);g.addColorStop(0,'#1a2246f0');g.addColorStop(1,'#080b18f0');
 rr(L,HY,PW,H,11);cx.fillStyle=g;cx.fill();cx.lineWidth=1.5;cx.strokeStyle='#ffffff2a';cx.stroke();
 cx.fillStyle=team;rr(right?R-4:L,HY+9,4,H-18,2);cx.fill();
 const px=right?R-29:L+29,py=HY+H/2;
 if(T||tr.k==='o'||tr.k==='m'){cx.save();cx.globalCompositeOperation='lighter';glow(px,py,32,T?'#ffd84a':tr.k==='m'?'#ffe066':tr.c,.5+.2*Math.sin(G.t*6));cx.restore()}
 cx.beginPath();cx.arc(px,py,21,0,TAU);cx.fillStyle='#0c1128';cx.fill();cx.save();cx.beginPath();cx.arc(px,py,19.5,0,TAU);cx.clip();const im=timg(f.di);if(im.complete&&im.naturalWidth)cx.drawImage(im,px-24,py-23,48,48);cx.restore();
 cx.lineWidth=3;cx.strokeStyle=T?'#ffd84a':tr.k==='m'?rainbow(f.di*30):tr.k==='f'?'#ffffff77':tr.c;cx.beginPath();cx.arc(px,py,21,0,TAU);cx.stroke();
 const bx=right?L+14:L+60,bw=PW-74;
 const ch=T?(f.boss?'ENRAGED':(f.tf>100?'FORM ACTIVE':'FORM '+Math.ceil(f.tf)+'s')):f.kq>.3?'CHARGING':f.boss?'BOSS':f.en>=cost(f,'ux')?'ULT READY':f.en>=TFC?'TRANSFORM':f.en>=cost(f,'sx')?'SPECIAL':'';
 let pw=0;cx.textBaseline='middle';
 if(ch){const col=T||f.kq>.3?'#ffd84a':f.boss?'#ff7a8a':f.en>=cost(f,'ux')?'#fff2a0':f.en>=TFC?'#e0a6ff':'#7ae8ff';cx.font='10px '+FN;pw=cx.measureText(ch).width+14;const qx=right?bx:bx+bw-pw;cx.globalAlpha=T?1:.8+.2*Math.sin(performance.now()/130);rr(qx,HY+5,pw,14,7);cx.fillStyle=col;cx.fill();cx.fillStyle='#10142a';cx.textAlign='center';cx.fillText(ch,qx+pw/2,HY+12.5);cx.globalAlpha=1}
 cx.textAlign=right?'right':'left';stx(f.name,right?bx+bw:bx,HY+12,fitF(f.name,'14px '+FN,bw-pw-8,9),T?'#ffd84a':'#fff',3.5);
 const hh=boss||f.boss?19:17,hy=HY+21;sbar(bx,bw,hy,hh,p,f.hg/f.mh,c1,c2,right,low);
 cx.textAlign='center';stx(Math.ceil(f.hp)+' / '+Math.ceil(f.mh),bx+bw/2,hy+hh/2+.5,'bold 10px system-ui','#fff',3);
 if(!boss&&!f.boss){const K=f.K,em=f.em,fl=f.ne>0&&((G.t*14|0)%2),chq=f.kq>.3,ux=cost(f,'ux'),my=HY+42;
  sbar(bx,bw,my,6,cl(f.ed/em,0,1),0,fl?'#ff8a9a':chq?'#ffe680':f.en>=ux?'#ffffff':'#7ae8ff',fl?'#a01830':chq?'#ff9a1f':f.en>=ux?'#9fe0ff':'#1f8ad0',right,0);
  for(const[v,c]of[[cost(f,'sx'),'#ffffffdd'],[ux,'#ffd84a'],[TFC,'#c06bff']]){const fr=cl(v/em,0,1),nx=right?bx+bw-bw*fr:bx+bw*fr;cx.fillStyle=c;cx.fillRect(nx-1,my-1.5,2,9)}}
 if(badge){cx.textBaseline='top';cx.textAlign=right?'left':'right';cx.fillStyle='#ff4d6a';cx.font='11px '+FN;cx.fillText(badge,right?L+4:R-4,HY+H+3)}
 cx.restore()};
hud=function(){const a=G.fs[0],sc=G.mode==='camp';cx.textBaseline='top';
 panel(a,PM,0);const rx=VW-PM-PW;
 if(sc){const bs=G.fs.find(f=>f.boss&&f.hp>0),en=G.fs.filter(f=>f.team&&f.hp>0),tg=bs||en[0]||G.fs.find(f=>f.team);if(tg)panel(tg,rx,1,!!bs,!bs&&en.length>1?'x'+en.length:'');
  for(const f of en)if(f!==tg&&f.hp>0)pbar(f.x-24,f.y-f.r*2-18,48,6,f.hp/f.mh,'#ff4d4d','#c02a2a')}
 else panel(G.fs[1],rx,1);
 const mid=VW/2,lbl=sc?(G.x?XM[G.x.t][0].toUpperCase()+(G.x.t==='train'?'':' '+XW[G.x.t]+' '+(G.x.w+1)):'LEVEL '+G.lv.L):'',tm=sc?(G.tl?Math.ceil(G.tl)+'s':'\u221e'):String(Math.ceil(G.tl)),pw=116,ph=sc?46:42,lowT=!sc&&G.tl<=10&&G.tl>0;
 const g=cx.createLinearGradient(0,HY,0,HY+ph);g.addColorStop(0,'#1a2246f0');g.addColorStop(1,'#080b18f0');
 rr(mid-pw/2,HY,pw,ph,11);cx.fillStyle=g;cx.fill();cx.lineWidth=1.5;cx.strokeStyle=lowT?`rgba(255,90,90,${.5+.5*Math.sin(G.t*12)})`:'#ffffff2a';cx.stroke();
 cx.textAlign='center';cx.textBaseline='middle';if(lbl)stx(lbl,mid,HY+10,fitF(lbl,'bold 9px system-ui',pw-16,6),'#ffd84a',2.5);
 stx(tm,mid,lbl?HY+29:HY+ph/2+1,(lowT?'30':'26')+'px '+FN,lowT?'#ff6b6b':'#fff',4);
 if(G.cm>1){const n=G.cm;if(n!==cmLast){cmLast=n;cmPop=1}cmPop=Math.max(0,cmPop-.07);
  const cr=n>=30?['GODLIKE!!','#ff4d6a']:n>=20?['UNREAL!','#ff9a3a']:n>=12?['AMAZING!','#ffd84a']:n>=6?['GREAT!','#8aff7a']:n>=3?['NICE','#9fe8ff']:['','#ffffff'];
  cx.save();cx.translate(PM+4,118);cx.transform(1,0,-.14,1,0,0);cx.scale(1+cmPop*.4,1+cmPop*.4);cx.textAlign='left';cx.textBaseline='alphabetic';
  stx(String(n),0,0,'42px '+FN,cr[1],6);const w=cx.measureText(String(n)).width;stx('HITS',w+6,0,'16px '+FN,'#fff',4);if(cr[0])stx(cr[0],0,20,'14px '+FN,cr[1],4);cx.restore()}else cmLast=0;
 cx.textBaseline='top'};
const bt0=buttons;buttons=function(){bt0();try{const h=G.fs[0],L=(id,t)=>{const e=Q('#'+id+' .lb');if(e&&e.textContent!==t)e.textContent=t};L('bS','SP '+cost(h,'sx'));L('bU','ULT '+cost(h,'ux'));L('bT',h.tf>0?(h.tf>100?'ACTIVE':Math.ceil(h.tf)+'s'):'FORM '+TFC)}catch(e){}};
const it0=introTxt;introTxt=function(){if(G.cd>.8){const e=Math.min(1,(1.6-G.cd)/.3),g=cx.createLinearGradient(0,84,0,270);g.addColorStop(0,'#0000');g.addColorStop(.3,'#000c');g.addColorStop(.7,'#000c');g.addColorStop(1,'#0000');cx.save();cx.globalAlpha=e*.75;cx.fillStyle=g;cx.fillRect(0,84,VW,186);cx.restore()}it0()};

/* ===== v15 TYPE PASS: every big canvas word (FIGHT!, K.O., damage pops, ultimate names) now uses a clean heavy italic face, a thin outline and a soft drop shadow instead of Impact with a fat black stroke ===== */
const FNX='"Avenir Next Condensed","Avenir Next","Helvetica Neue","Segoe UI",Roboto,"Arial Narrow",Arial,sans-serif',FSZ=/(\d+(?:\.\d+)?)px/;
{const fd=Object.getOwnPropertyDescriptor(CanvasRenderingContext2D.prototype,'font');
 Object.defineProperty(cx,'font',{configurable:true,get(){return fd.get.call(this)},set(v){if(typeof v==='string'&&v.indexOf('Impact')>-1)v=v.replace(/^(?:italic |bold )?(\d+(?:\.\d+)?)px .*$/,(m,s)=>'italic 900 '+(+s*1.04).toFixed(1)+'px '+FNX);fd.set.call(this,v)}});
 const st0=cx.strokeText.bind(cx),fl0=cx.fillText.bind(cx),mine=()=>cx.font.indexOf('italic 900')===0,sz=()=>{const m=FSZ.exec(cx.font);return m?+m[1]:16};
 cx.strokeText=function(t,x,y,mw){if(!mine())return mw==null?st0(t,x,y):st0(t,x,y,mw);const s=sz(),lw=cx.lineWidth;cx.lineWidth=Math.min(lw,1.6+s*.07);try{if('letterSpacing' in cx)cx.letterSpacing=s>=20?(s*.03).toFixed(1)+'px':'0px'}catch(e){}cx.lineJoin='round';mw==null?st0(t,x,y):st0(t,x,y,mw);cx.lineWidth=lw};
 cx.fillText=function(t,x,y,mw){if(!mine())return mw==null?fl0(t,x,y):fl0(t,x,y,mw);const s=sz();cx.save();try{if('letterSpacing' in cx)cx.letterSpacing=s>=20?(s*.03).toFixed(1)+'px':'0px'}catch(e){}cx.shadowColor='#000b';cx.shadowBlur=s*.22;cx.shadowOffsetY=Math.max(1,s*.07);mw==null?fl0(t,x,y):fl0(t,x,y,mw);cx.restore()}}

/* ===== v15 AREAS: unique scenery for areas 11-14 + four new areas (Crystal Caverns, Clockwork Foundry, Toxic Wasteland, Dragon Graveyard) ===== */
function mkBG3(k){const kk=AREAS[k].k,A=AREAS[k].a,m2=w=>{const c=document.createElement('canvas');c.width=w;c.height=VH;return c},sn=(a,i)=>{const x=Math.sin(a*127.1+i*311.7)*43758.5;return x-Math.floor(x)};
 const sky=m2(VW),far=m2(VW+240),near=m2(VW+400),gd=m2(VW),S=sky.getContext('2d'),F=far.getContext('2d'),N=near.getContext('2d'),D=gd.getContext('2d'),FW=VW+240,NW=VW+400;
 const lg=(g,y0,y1,c0,c1)=>{const q=g.createLinearGradient(0,y0,0,y1);q.addColorStop(0,c0);q.addColorStop(1,c1);return q},
 gl=(g,x,y,r,c)=>{const q=g.createRadialGradient(x,y,0,x,y,r);q.addColorStop(0,c);q.addColorStop(1,'#0000');g.fillStyle=q;g.fillRect(x-r,y-r,r*2,r*2)},
 pl=(g,p,c)=>{g.fillStyle=c;g.beginPath();p.forEach((q,i)=>i?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1]));g.closePath();g.fill()},
 dots=(n,c,a)=>{S.fillStyle=c;for(let i=0;i<n;i++){S.globalAlpha=a*(.3+sn(1,i)*.7);S.fillRect(sn(2,i)*VW,sn(3,i)*GY*.8,2,2)}S.globalAlpha=1},
 gear=(g,x,y,r,c)=>{g.fillStyle=c;g.beginPath();for(let i=0;i<28;i++){const a=i/28*TAU,q=(i>>1)%2?r:r*1.16;g.lineTo(x+Math.cos(a)*q,y+Math.sin(a)*q)}g.fill();g.globalCompositeOperation='destination-out';g.beginPath();g.arc(x,y,r*.38,0,TAU);g.fill();g.globalCompositeOperation='source-over'},
 shard=(g,x,y,w,h,c1,c2)=>{pl(g,[[x-w/2,y],[x-w*.18,y-h],[x,y-h*1.06],[x,y]],c1);pl(g,[[x,y],[x,y-h*1.06],[x+w*.2,y-h*.9],[x+w/2,y]],c2)};
 S.fillStyle=lg(S,0,GY,A[0],A[1]);S.fillRect(0,0,VW,VH);
 if(kk===10){dots(60,'#fff',.7);gl(S,400,GY-60,240,'#ff3df088');S.fillStyle=lg(S,GY-175,GY-20,'#ffd84a','#ff3df0');S.beginPath();S.arc(400,GY-95,78,0,TAU);S.fill();S.fillStyle=A[0];for(let i=0;i<5;i++)S.fillRect(318,GY-70+i*14,164,3+i*1.5);
  for(let x=0;x<FW;x+=46){const h=60+sn(3,x)*150;F.fillStyle='#140b34';F.fillRect(x,GY-h,40,h);for(let y=GY-h+8;y<GY-6;y+=14)for(let j=0;j<3;j++)if(sn(x,y+j)>.55){F.fillStyle=sn(y,x)>.5?'#31f0ff':'#ff3df0';F.fillRect(x+6+j*11,y,6,6)}}
  for(let x=10;x<NW;x+=120){const h=140+sn(5,x)*130,c=sn(x,1)>.5?'#31f0ff':'#ff3df0';N.fillStyle='#07051a';N.fillRect(x,GY-h,70,h);N.fillStyle=c;N.fillRect(x,GY-h,70,4);N.fillRect(x+66,GY-h,4,h);N.fillRect(x+34,GY-h-26,2,26);gl(N,x+35,GY-h+29,40,c+'66');N.fillStyle=c;N.fillRect(x+12,GY-h+24,46,10)}
  D.fillStyle=A[2];D.fillRect(0,GY,VW,VH-GY);D.fillStyle=A[3];D.fillRect(0,GY,VW,4);D.strokeStyle='#31f0ff77';D.lineWidth=1.5;for(let x=-500;x<=1300;x+=90){D.beginPath();D.moveTo(400+(x-400)*.12,GY+4);D.lineTo(x,VH);D.stroke()}for(let i=1;i<7;i++){D.beginPath();D.moveTo(0,GY+4+i*i*1.9);D.lineTo(VW,GY+4+i*i*1.9);D.stroke()}}
 else if(kk===11){gl(S,640,90,190,'#fff4c8cc');S.fillStyle='#fff6d8';S.beginPath();S.arc(640,90,32,0,TAU);S.fill();
  F.fillStyle='#b98a52';F.fillRect(0,GY-160,FW,160);F.fillStyle='#7a5628';for(let x=0;x<FW;x+=56)for(const y of[GY-108,GY-50]){F.beginPath();F.arc(x+28,y,19,Math.PI,0);F.lineTo(x+47,y+30);F.lineTo(x+9,y+30);F.fill()}F.fillStyle='#d8b878';F.fillRect(0,GY-168,FW,10);for(let x=0;x<FW;x+=9){F.fillStyle=['#e8c8a0','#c0402a','#2a6ac0','#f0e0b0'][(sn(7,x)*4)|0];F.fillRect(x,GY-176+(x/9%2)*3,5,8)}
  for(let x=60;x<NW;x+=200){const br=sn(2,x)>.55;N.fillStyle='#eadcc0';N.fillRect(x,GY-(br?110:160),26,br?110:160);N.fillRect(x-6,GY-(br?118:168),38,9);N.fillRect(x-8,GY-12,42,12);N.fillStyle='#c8b894';N.fillRect(x+6,GY-(br?105:155),4,br?95:145);if(!br){N.fillStyle='#b0302a';N.fillRect(x+30,GY-150,70,34);pl(N,[[x+30,GY-116],[x+100,GY-116],[x+65,GY-98]],'#b0302a')}}
  D.fillStyle=lg(D,GY,VH,'#e0b070','#b88a48');D.fillRect(0,GY,VW,VH-GY);D.fillStyle=A[3];D.fillRect(0,GY,VW,5);D.strokeStyle='#8a5a2866';D.lineWidth=2;for(let i=0;i<3;i++){D.beginPath();D.ellipse(400,GY+60,260+i*140,22+i*14,0,0,TAU);D.stroke()}D.fillStyle='#8a5a2877';for(let x=20;x<VW;x+=70)D.fillRect(x+sn(1,x)*30,GY+16+sn(2,x)*50,10,4)}
 else if(kk===12){S.fillStyle=lg(S,0,GY,'#031a3c','#0a4a8a');S.fillRect(0,0,VW,VH);for(let i=0;i<7;i++){const x=i*130-20;pl(S,[[x,0],[x+46,0],[x+150,GY],[x+60,GY]],'#6ac8ff14')}dots(50,'#9ae8ff',.5);
  F.fillStyle='#03122a';F.beginPath();F.moveTo(0,GY);for(let x=0;x<=FW;x+=20)F.lineTo(x,GY-40-sn(4,x/20)*70);F.lineTo(FW,GY);F.fill();F.strokeStyle='#041a38';F.lineWidth=28;F.lineCap='round';for(const x of[260,560,900]){F.beginPath();F.moveTo(x,GY);F.bezierCurveTo(x-80,GY-120,x+90,GY-190,x+30,GY-290);F.stroke()}F.fillStyle='#3aa0ff';for(let i=0;i<14;i++)F.fillRect(sn(6,i)*FW,GY-30-sn(7,i)*200,3,3);
  for(let x=20;x<NW;x+=76){const h=70+sn(5,x)*110;N.strokeStyle=lg(N,GY-h,GY,'#7affd0','#0a6a6a');N.lineWidth=7;N.lineCap='round';N.beginPath();N.moveTo(x,GY);N.bezierCurveTo(x-20,GY-h*.4,x+20,GY-h*.7,x,GY-h);N.stroke()}for(const[x,y]of[[220,150],[640,110],[980,170]]){gl(N,x,y,60,'#7ae8ff77');N.fillStyle='#9aeaff99';N.beginPath();N.arc(x,y,20,Math.PI,0);N.fill();N.strokeStyle='#9aeaff88';N.lineWidth=2;for(let j=-2;j<=2;j++){N.beginPath();N.moveTo(x+j*7,y);N.quadraticCurveTo(x+j*9,y+22,x+j*5,y+44);N.stroke()}}
  D.fillStyle=lg(D,GY,VH,'#0a2a4a','#06182c');D.fillRect(0,GY,VW,VH-GY);D.fillStyle=A[3];D.fillRect(0,GY,VW,4);D.fillStyle='#3aa0ff55';for(let x=10;x<VW;x+=48)D.fillRect(x+sn(3,x)*20,GY+12+sn(4,x)*50,4,4);D.fillStyle='#0a1a30';for(let x=40;x<VW;x+=170)D.beginPath(),D.ellipse(x,GY+10,28,10,0,0,TAU),D.fill()}
 else if(kk===13){dots(150,'#fff',1);gl(S,150,90,170,'#ff6bf044');gl(S,640,150,220,'#7a4aff55');gl(S,420,60,150,'#2affd844');S.fillStyle='#e8a0ff';S.beginPath();S.arc(150,110,36,0,TAU);S.fill();S.fillStyle='#8a3aa8';S.beginPath();S.arc(160,104,30,0,TAU);S.fill();S.strokeStyle='#ffe0ff';S.lineWidth=4;S.beginPath();S.ellipse(150,110,66,12,-.3,0,TAU);S.stroke();
  const rx=[[500,0],[470,60],[505,110],[455,170],[490,225],[440,GY-40]];S.lineJoin='miter';for(const[w,c]of[[26,'#ff6bf033'],[12,'#ff6bf0aa'],[4,'#fff']]){S.strokeStyle=c;S.lineWidth=w;S.beginPath();rx.forEach((p,i)=>i?S.lineTo(p[0],p[1]):S.moveTo(p[0],p[1]));S.stroke()}
  for(const[x,y,w]of[[160,150,70],[430,110,50],[700,170,90],[930,120,60]]){pl(F,[[x-w/2,y],[x-w*.2,y-w*.4],[x+w*.3,y-w*.3],[x+w/2,y+w*.05],[x,y+w*.5]],'#2a1048');F.strokeStyle='#ff6bf0';F.lineWidth=2;F.stroke();gl(F,x,y+w*.6,30,'#ff6bf044')}
  for(const x of[70,250,610,850,1060]){const h=110+sn(4,x)*110;shard(N,x,GY,60,h,'#3a1a68','#1e0c40');N.strokeStyle='#ff6bf0';N.lineWidth=2;N.beginPath();N.moveTo(x,GY);N.lineTo(x,GY-h*1.06);N.stroke()}
  D.fillStyle=lg(D,GY,VH,A[2],'#0a0418');D.fillRect(0,GY,VW,VH-GY);D.fillStyle=A[3];D.fillRect(0,GY,VW,3);D.strokeStyle='#ff6bf066';D.lineWidth=1.5;for(let x=-200;x<1000;x+=100){D.beginPath();D.moveTo(x,VH);D.lineTo(x+70,GY+3);D.stroke()}dots(0,'#fff',0);D.fillStyle='#fff';for(let i=0;i<30;i++){D.globalAlpha=.2+sn(9,i)*.5;D.fillRect(sn(8,i)*VW,GY+8+sn(7,i)*(VH-GY-10),2,2)}D.globalAlpha=1}
 else if(kk===14){gl(S,400,GY-100,300,'#5ae8ff33');for(let x=-10;x<VW+40;x+=38){const h=30+sn(2,x)*100;pl(S,[[x,0],[x+36,0],[x+18,h]],'#141a38')}
  for(let x=60;x<FW;x+=150){const c=sn(5,x)>.5?['#5ae8ff','#2a9ac8']:['#ff7ae8','#a838a0'];gl(F,x,GY-40,90,c[0]+'44');for(let j=0;j<5;j++)shard(F,x+(j-2)*18,GY,22+j%2*10,50+sn(x,j)*80,c[0]+'cc',c[1]+'cc')}
  for(let x=30;x<NW;x+=210){const c=sn(6,x)>.5?['#8af0ff','#3aa0d0']:['#ffa0f0','#b848b0'];gl(N,x,GY-60,100,c[0]+'33');shard(N,x,GY,70,150+sn(x,3)*80,c[0],c[1]);shard(N,x+44,GY,40,90,c[0]+'dd',c[1]+'dd')}
  D.fillStyle=A[2];D.fillRect(0,GY,VW,VH-GY);D.fillStyle=A[3];D.fillRect(0,GY,VW,4);for(let x=20;x<VW;x+=80)shard(D,x+sn(1,x)*30,GY+30+sn(2,x)*30,12,18,'#5ae8ff88','#2a7aa888')}
 else if(kk===15){gl(S,400,GY-30,320,'#ffc06a55');
  for(const[x,y,r,c]of[[130,150,70,'#6a4424'],[300,90,46,'#7a5230'],[520,170,90,'#5a381c'],[760,100,56,'#7a5230'],[930,180,64,'#6a4424']])gear(F,x,y,r,c);for(const x of[200,610,860]){F.fillStyle='#3a2414';F.fillRect(x,GY-170,30,170);F.fillStyle='#8a8a8a55';for(let i=0;i<4;i++){F.beginPath();F.ellipse(x+15+i*10,GY-190-i*30,22+i*7,14,0,0,TAU);F.fill()}}
  for(let x=30;x<NW;x+=160){N.fillStyle='#8a5a22';N.fillRect(x,GY-190,22,190);N.fillStyle='#d8a050';N.fillRect(x+3,GY-190,5,190);for(let y=GY-170;y<GY;y+=50){N.fillStyle='#5a3a14';N.fillRect(x-5,y,32,9)}N.fillStyle='#ffb04a';for(let y=GY-160;y<GY;y+=50){N.beginPath();N.arc(x+11,y+22,2.4,0,TAU);N.fill()}}gl(N,200,GY,140,'#ff8a2a66');gl(N,760,GY,140,'#ff8a2a66');
  D.fillStyle=A[2];D.fillRect(0,GY,VW,VH-GY);D.fillStyle='#ffb04a';D.fillRect(0,GY,VW,5);D.fillStyle='#0008';for(let x=0;x<VW;x+=36)D.fillRect(x,GY+5,18,5);D.strokeStyle='#4a3822';D.lineWidth=2;for(let x=0;x<VW;x+=100){D.beginPath();D.moveTo(x,GY+10);D.lineTo(x,VH);D.stroke()}D.fillStyle='#8a6a3a';for(let x=8;x<VW;x+=100)for(let y=GY+22;y<VH;y+=36){D.beginPath();D.arc(x,y,2.4,0,TAU);D.fill()}}
 else if(kk===16){for(let i=0;i<7;i++){S.fillStyle='#6a8a2a77';S.beginPath();S.ellipse(i*140+sn(3,i)*40,40+sn(4,i)*110,90,26,0,0,TAU);S.fill()}gl(S,620,100,150,'#e8ff7a88');
  for(let x=0;x<FW;x+=130){const h=70+sn(3,x)*100;F.fillStyle='#16200c';F.fillRect(x,GY-h,100,h);F.fillRect(x+16,GY-h-60,18,60);F.fillRect(x+64,GY-h-36,14,36);gl(F,x+25,GY-h-64,30,'#8aff3a77');F.fillStyle='#8aff3a';for(let j=0;j<3;j++)F.fillRect(x+10+j*30,GY-h+14,10,6)}
  for(let x=40;x<NW;x+=140){if(sn(6,x)>.5){N.fillStyle='#4a5a2a';N.fillRect(x,GY-48,32,48);N.fillStyle='#c8e03a';N.fillRect(x,GY-34,32,7);N.fillStyle='#2a3416';N.fillRect(x-2,GY-50,36,5)}else{N.strokeStyle='#1a2010';N.lineWidth=6;N.lineCap='round';N.beginPath();N.moveTo(x,GY);N.lineTo(x+4,GY-100);N.lineTo(x-24,GY-140);N.moveTo(x+4,GY-80);N.lineTo(x+32,GY-120);N.stroke()}}
  D.fillStyle=A[2];D.fillRect(0,GY,VW,VH-GY);D.fillStyle='#5a7a22';D.fillRect(0,GY,VW,5);D.strokeStyle='#0008';D.lineWidth=2;for(let x=10;x<VW;x+=80){D.beginPath();D.moveTo(x,GY+5);D.lineTo(x+14,GY+22);D.lineTo(x+4,GY+40);D.stroke()}for(let x=60;x<VW;x+=190){gl(D,x,GY+30,50,'#7aff4a66');D.fillStyle='#8aff3a';D.beginPath();D.ellipse(x,GY+30,34,7,0,0,TAU);D.fill()}}
 else if(kk===18){S.fillStyle=lg(S,0,GY,'#050d24','#1e7a78');S.fillRect(0,0,VW,VH);dots(90,'#fff',.8);
  const rb=(y0,am,fr,ph,h,c,a)=>{S.globalAlpha=a;S.fillStyle=c;S.beginPath();for(let x=0;x<=VW;x+=16){const y=y0+Math.sin(x*fr+ph)*am;x?S.lineTo(x,y):S.moveTo(x,y)}for(let x=VW;x>=0;x-=16)S.lineTo(x,y0+Math.sin(x*fr+ph)*am+h);S.closePath();S.fill();S.globalAlpha=1};
  for(let w=0;w<5;w++){rb(30+w*7,36,.008,w*.35,130+w*16,'#7affc8',.08);rb(80+w*7,30,.006,2+w*.3,110+w*12,'#8a7aff',.07);rb(120+w*6,24,.011,4+w*.4,80+w*10,'#5ae8ff',.06)}
  for(let x=80;x<FW;x+=210){const y=GY-250+sn(2,x)*80,w=44+sn(3,x)*34;pl(F,[[x-w,y],[x+w,y],[x+w*.2,y+60+sn(4,x)*40],[x-w*.3,y+50]],'#0d2a40');F.fillStyle='#1a6a60';F.beginPath();F.ellipse(x,y,w,8,0,0,TAU);F.fill();F.fillStyle=lg(F,y,GY,'#aaffee99','#aaffee00');F.fillRect(x+w*.35,y+10,5,GY-y)}
  for(let x=60;x<NW;x+=290){const y=GY-150-sn(5,x)*90,w=70+sn(6,x)*30;pl(N,[[x-w,y],[x+w,y],[x+w*.35,y+90],[x-w*.1,y+135],[x-w*.5,y+70]],'#0a2236');N.fillStyle='#24a888';N.beginPath();N.ellipse(x,y,w,11,0,0,TAU);N.fill();for(let j=0;j<4;j++){const mx=x-w*.6+j*w*.4;gl(N,mx,y-14,26,'#7affc866');N.fillStyle='#b8ffe8';N.beginPath();N.arc(mx,y-12-(j%2)*6,5,Math.PI,0);N.fill();N.fillRect(mx-1.5,y-12-(j%2)*6,3,8)}N.strokeStyle='#9ad8ffcc';N.lineWidth=5;N.beginPath();N.arc(x+w*.2,y-62,40,0,TAU);N.stroke();gl(N,x+w*.2,y-62,56,'#9ad8ff33')}
  D.fillStyle=lg(D,GY,VH,'#173a4a','#0a1a2a');D.fillRect(0,GY,VW,VH-GY);D.fillStyle=A[3];D.fillRect(0,GY,VW,4);gl(D,400,GY+2,260,'#7affc833');D.fillStyle='#2ad8a8';for(let x=6;x<VW;x+=22){D.beginPath();D.moveTo(x,GY);D.lineTo(x+4,GY-5-sn(1,x)*7);D.lineTo(x+8,GY);D.fill()}D.strokeStyle='#7affc888';D.lineWidth=2;for(let i=0;i<3;i++){D.beginPath();D.ellipse(200+i*200,GY+44+(i%2)*14,52,9,0,0,TAU);D.stroke();D.beginPath();D.ellipse(200+i*200,GY+44+(i%2)*14,28,5,0,0,TAU);D.stroke()}D.strokeStyle='#0a1420';D.lineWidth=5;D.lineCap='round';for(let x=30;x<VW;x+=70){D.beginPath();D.moveTo(x,VH);D.quadraticCurveTo(x+10,VH-20-sn(2,x)*20,x-6,VH-46);D.stroke()}}
 else if(kk===19){S.fillStyle=lg(S,0,GY,'#0a0c26','#8a4a7a');S.fillRect(0,0,VW,VH);dots(60,'#ffe8d0',.7);gl(S,300,GY-70,260,'#ffb86a55');S.fillStyle='#fff0d0';S.beginPath();S.arc(300,120,46,0,TAU);S.fill();S.fillStyle='#e6c8a0';S.beginPath();S.arc(288,110,10,0,TAU);S.arc(314,134,7,0,TAU);S.fill();gl(S,300,120,130,'#ffe8c044');
  S.fillStyle='#ffd8a066';for(let i=0;i<6;i++)S.fillRect(300-80+i*6,GY-30+i*5,160-i*12,2);
  for(let x=40;x<FW;x+=230){const h=26+sn(2,x)*20;F.fillStyle='#120a22';F.fillRect(x-40,GY-h,80,h);F.fillRect(x-3,GY-h-90,6,90);pl(F,[[x+6,GY-h-86],[x+6,GY-h-14],[x+52,GY-h-14]],'#1a1030');pl(F,[[x-6,GY-h-80],[x-6,GY-h-14],[x-40,GY-h-14]],'#1a1030');F.fillStyle='#ffb86a';F.fillRect(x-14,GY-h+8,5,5);F.fillRect(x+10,GY-h+8,5,5)}
  F.fillStyle='#160c28';for(let x=0;x<FW;x+=170){F.beginPath();F.moveTo(x,GY-34);F.lineTo(x+26,GY-72);F.lineTo(x+80,GY-72);F.lineTo(x+106,GY-34);F.fill();F.fillRect(x+10,GY-34,86,34);F.fillStyle='#ffb86a';F.fillRect(x+30,GY-26,8,8);F.fillRect(x+66,GY-26,8,8);F.fillStyle='#160c28'}
  for(let x=20;x<NW;x+=190){N.fillStyle='#2a1a22';N.fillRect(x,GY-170,12,170);N.fillStyle='#4a2a30';N.fillRect(x-12,GY-170,36,8);N.fillRect(x,GY-120,12,6)}
  N.lineWidth=2;for(let x=26;x+190<NW+20;x+=190){N.strokeStyle='#1a0e14';N.beginPath();N.moveTo(x,GY-166);N.quadraticCurveTo(x+95,GY-120,x+190,GY-166);N.stroke();for(let j=1;j<5;j++){const t=j/5,lx=x+190*t,ly=(1-t)*(1-t)*(GY-166)+2*t*(1-t)*(GY-120)+t*t*(GY-166)+8,c=['#ff4a4a','#ffb040','#ffd84a','#ff7a3a'][(j+(x/190|0))%4];gl(N,lx,ly+10,34,c+'88');N.fillStyle=c;N.beginPath();N.ellipse(lx,ly+10,9,12,0,0,TAU);N.fill();N.fillStyle='#2a0e0e';N.fillRect(lx-6,ly-2,12,3);N.fillRect(lx-6,ly+20,12,3)}}
  D.fillStyle=lg(D,GY,VH,'#3a2420','#1a0e12');D.fillRect(0,GY,VW,VH-GY);D.fillStyle=A[3];D.fillRect(0,GY,VW,4);D.strokeStyle='#0a0408';D.lineWidth=2;for(let y=GY+22;y<VH;y+=24){D.beginPath();D.moveTo(0,y);D.lineTo(VW,y);D.stroke()}for(let x=0;x<VW;x+=96)for(let i=0;i<3;i++){const px=x+(i*37+((x/96|0)%2)*48)%96;D.beginPath();D.moveTo(px,GY+22+i*48);D.lineTo(px,GY+46+i*48);D.stroke()}for(const x of[160,480,780])gl(D,x,GY+28,90,'#ffb86a33')}
 else if(kk===20){S.fillStyle=lg(S,0,GY,'#080618','#4a3a7a');S.fillRect(0,0,VW,VH);dots(120,'#fff',.9);gl(S,420,GY-120,300,'#ffd07033');
  S.strokeStyle='#ffd07088';S.lineWidth=2;for(let i=0;i<4;i++){S.beginPath();S.ellipse(420,GY-130,120+i*74,34+i*20,-.18,0,TAU);S.stroke()}for(const[r,a,c]of[[1,.4,'#ff8a5a'],[2,2.1,'#5ad0ff'],[3,3.9,'#c8a0ff'],[4,5.4,'#ffe090']]){S.fillStyle=c;S.beginPath();S.arc(420+Math.cos(a)*(120+(r-1)*74),GY-130+Math.sin(a)*(34+(r-1)*20)-Math.cos(a)*(r-1)*10,5+r*2.5,0,TAU);S.fill()}S.fillStyle='#ffd070';S.beginPath();S.arc(420,GY-130,16,0,TAU);S.fill();
  for(let x=40;x<FW;x+=300){F.fillStyle='#17102e';F.beginPath();F.arc(x+60,GY-30,70,Math.PI,0);F.fill();F.fillRect(x-10,GY-30,140,30);F.fillStyle='#0a0618';pl(F,[[x+50,GY-98],[x+70,GY-98],[x+78,GY-30],[x+42,GY-30]],'#0a0618');F.strokeStyle='#ffd07055';F.lineWidth=2;F.beginPath();F.arc(x+60,GY-30,70,Math.PI,0);F.stroke()}
  for(let x=70;x<NW;x+=250){N.fillStyle='#2a1c4a';N.fillRect(x,GY-190,26,190);N.fillStyle='#ffd070';N.fillRect(x-6,GY-196,38,8);N.fillRect(x-6,GY-8,38,8);N.strokeStyle='#ffd070';N.lineWidth=3;N.beginPath();N.arc(x+13,GY-120,34,0,TAU);N.stroke();N.lineWidth=1.5;for(let j=0;j<12;j++){const a=j/12*TAU;N.beginPath();N.moveTo(x+13+Math.cos(a)*30,GY-120+Math.sin(a)*30);N.lineTo(x+13+Math.cos(a)*37,GY-120+Math.sin(a)*37);N.stroke()}N.beginPath();N.moveTo(x+13,GY-120);N.lineTo(x+13+22,GY-120-18);N.stroke();gl(N,x+13,GY-120,60,'#ffd07033')}
  D.fillStyle=lg(D,GY,VH,'#241a3c','#0e0a1e');D.fillRect(0,GY,VW,VH-GY);D.fillStyle=A[3];D.fillRect(0,GY,VW,4);D.strokeStyle='#ffd07077';D.lineWidth=1.5;for(let i=0;i<4;i++){D.beginPath();D.ellipse(400,GY+60,90+i*100,14+i*13,0,0,TAU);D.stroke()}const cs=[[120,GY+30],[230,GY+58],[330,GY+36],[470,GY+70],[600,GY+40],[720,GY+66]];D.beginPath();cs.forEach((q,i)=>i?D.lineTo(q[0],q[1]):D.moveTo(q[0],q[1]));D.stroke();D.fillStyle='#fff3c0';for(const q of cs){D.beginPath();D.arc(q[0],q[1],3,0,TAU);D.fill()}}
 else if(kk===21){S.fillStyle=lg(S,0,GY,'#1a0600','#c8581a');S.fillRect(0,0,VW,VH);gl(S,420,130,300,'#ffc86a88');for(let i=0;i<24;i++){const a=i/24*TAU;pl(S,[[420+Math.cos(a-.05)*60,130+Math.sin(a-.05)*60],[420+Math.cos(a)*(150+(i%3)*40),130+Math.sin(a)*(150+(i%3)*40)],[420+Math.cos(a+.05)*60,130+Math.sin(a+.05)*60]],'#ffd88a22')}S.fillStyle='#ffe8a0';S.beginPath();S.arc(420,130,70,0,TAU);S.fill();S.fillStyle='#180600';S.beginPath();S.arc(430,124,58,0,TAU);S.fill();S.strokeStyle='#fff0a0';S.lineWidth=3;S.beginPath();S.arc(420,130,70,0,TAU);S.stroke();
  for(let x=20;x<FW;x+=120){const h=120+sn(2,x)*90;F.fillStyle='#2a0e04';F.fillRect(x,GY-h,44,h);F.fillStyle='#4a1a08';F.fillRect(x-6,GY-h,56,10);F.fillStyle='#ffb04a';F.fillRect(x+20,GY-h+22,4,h*.5);gl(F,x+22,GY-h+40,28,'#ffb04a55')}
  for(let x=60;x<NW;x+=210){const y=GY-60-sn(4,x)*150;pl(N,[[x,y-46],[x+20,y],[x,y+46],[x-20,y]],'#ffd070');pl(N,[[x,y-46],[x+20,y],[x,y]],'#fff3b8');gl(N,x,y,50,'#ffd07066');N.strokeStyle='#ffe8a0';N.lineWidth=1.5;N.beginPath();N.moveTo(x,y-70);N.lineTo(x,y-120);N.stroke()}
  D.fillStyle=lg(D,GY,VH,'#2a1408','#120804');D.fillRect(0,GY,VW,VH-GY);D.fillStyle=A[3];D.fillRect(0,GY,VW,4);D.strokeStyle='#ffb04a';D.lineWidth=2.5;for(let x=10;x<VW;x+=84){D.beginPath();D.moveTo(x,GY+4);D.lineTo(x+16,GY+22);D.lineTo(x+4,GY+40);D.lineTo(x+22,GY+62);D.stroke()}gl(D,200,GY+30,120,'#ffb04a44');gl(D,620,GY+30,120,'#ffb04a44');D.strokeStyle='#ffd07044';D.lineWidth=1.5;D.beginPath();D.arc(420,GY+90,70,0,TAU);D.stroke();D.beginPath();D.arc(420,GY+90,40,0,TAU);D.stroke()}
 else if(kk===17){gl(S,600,105,230,'#ff4a2a66');S.fillStyle='#ff6a3a';S.beginPath();S.arc(600,105,56,0,TAU);S.fill();S.fillStyle='#120404';S.beginPath();S.arc(608,101,52,0,TAU);S.fill();dots(30,'#ffd0b0',.5);
  F.fillStyle='#3a0c0a';F.beginPath();F.moveTo(0,GY);for(let x=0;x<=FW;x+=16)F.lineTo(x,GY-50-60*Math.abs(Math.sin(x*.011))-sn(2,x/16)*14);F.lineTo(FW,GY);F.fill();F.strokeStyle='#d8c8b0';F.lineWidth=13;F.lineCap='round';for(let i=0;i<6;i++){const x=480+i*62,h=150-Math.abs(i-2.5)*18;F.beginPath();F.moveTo(x,GY-30);F.bezierCurveTo(x-24,GY-30-h,x+70,GY-40-h,x+90,GY-24);F.stroke()}F.fillStyle='#d8c8b0';F.beginPath();F.ellipse(190,GY-70,70,46,-.1,0,TAU);F.fill();F.fillRect(130,GY-60,120,40);F.fillStyle='#2a0806';F.beginPath();F.ellipse(168,GY-80,15,17,0,0,TAU);F.ellipse(212,GY-80,15,17,0,0,TAU);F.fill();
  for(let x=20;x<NW;x+=110){const h=40+sn(5,x)*90;pl(N,[[x-14,GY],[x+4,GY-h],[x+16,GY]],'#e8dcc4');pl(N,[[x+4,GY-h],[x+16,GY],[x+4,GY]],'#b8a888')}gl(N,300,GY,150,'#ff4a2a44');gl(N,860,GY,150,'#ff4a2a44');
  D.fillStyle=A[2];D.fillRect(0,GY,VW,VH-GY);D.fillStyle=A[3];D.fillRect(0,GY,VW,4);D.strokeStyle='#ff4a2a99';D.lineWidth=2;for(let x=30;x<VW;x+=96){D.beginPath();D.moveTo(x,GY+4);D.lineTo(x+12,GY+20);D.lineTo(x+2,GY+36);D.stroke()}D.fillStyle='#d8c8b055';for(let x=10;x<VW;x+=62)D.fillRect(x+sn(1,x)*20,GY+14+sn(2,x)*50,12,3)}

 else if(kk===22){S.fillStyle=lg(S,0,GY,A[0],A[1]);S.fillRect(0,0,VW,VH);dots(50,'#aaffe0',.6);gl(S,560,90,170,'#5affd044');S.fillStyle='#d8fff0';S.beginPath();S.arc(560,90,28,0,TAU);S.fill();
  for(let x=30;x<FW;x+=150){const h=110+sn(2,x)*100,w=70+sn(3,x)*40;F.fillStyle='#0a2a2a';F.fillRect(x-7,GY-h,14,h);F.fillStyle='#124a44';F.beginPath();F.ellipse(x,GY-h,w/2,w*.32,0,Math.PI,0);F.fill();gl(F,x,GY-h,w*.7,'#5affd044');F.fillStyle='#5affd0';for(let j=0;j<4;j++)F.fillRect(x-w*.3+j*w*.2,GY-h-w*.12,4,4)}
  for(let x=10;x<NW;x+=44){const h=26+sn(5,x)*60;N.strokeStyle='#0a2420';N.lineWidth=4;N.beginPath();N.moveTo(x,GY);N.quadraticCurveTo(x+8,GY-h*.6,x+(sn(6,x)-.5)*16,GY-h);N.stroke()}for(let x=60;x<NW;x+=170){const h=18+sn(7,x)*26;N.fillStyle='#1a6a5a';N.beginPath();N.ellipse(x,GY-h,18,12,0,Math.PI,0);N.fill();N.fillRect(x-3,GY-h,6,h);gl(N,x,GY-h-6,36,'#5affd066')}
  D.fillStyle=A[2];D.fillRect(0,GY,VW,VH-GY);D.fillStyle=A[3];D.fillRect(0,GY,VW,4);D.fillStyle='#5affd033';for(let x=30;x<VW;x+=120){D.beginPath();D.ellipse(x+sn(1,x)*30,GY+26,34,6,0,0,TAU);D.fill()}D.strokeStyle='#0008';D.lineWidth=2;for(let x=0;x<VW;x+=70){D.beginPath();D.moveTo(x,GY+4);D.lineTo(x+10,GY+30);D.stroke()}}
 else if(kk===23){S.fillStyle=lg(S,0,GY,A[0],A[1]);S.fillRect(0,0,VW,VH);gl(S,400,GY-30,300,'#ffb04a77');S.fillStyle='#ffd8a0';S.beginPath();S.arc(400,GY-40,60,Math.PI,0);S.fill();
  for(let x=-20;x<FW;x+=190){F.fillStyle='#240a12';F.fillRect(x,GY-120,150,120);for(let j=0;j<4;j++)F.fillRect(x+j*40,GY-134,22,16);F.fillRect(x+50,GY-210,50,90);F.beginPath();F.moveTo(x+44,GY-210);F.lineTo(x+75,GY-250);F.lineTo(x+106,GY-210);F.fill();F.fillStyle='#ffb04a';F.fillRect(x+68,GY-190,8,16);F.fillStyle='#c83a3a';F.fillRect(x+74,GY-250,2,-18);F.fillRect(x+76,GY-266,18,10)}
  for(let x=40;x<NW;x+=140){N.fillStyle='#14080c';N.fillRect(x,GY-110,5,110);N.fillStyle='#c83a3a';N.beginPath();N.moveTo(x+5,GY-110);N.lineTo(x+40,GY-98);N.lineTo(x+5,GY-70);N.fill();N.fillStyle='#14080c';N.beginPath();N.moveTo(x-6,GY-110);N.lineTo(x+2,GY-132);N.lineTo(x+10,GY-110);N.fill()}gl(N,200,GY,120,'#ff4a1055');gl(N,700,GY,120,'#ff4a1055');
  D.fillStyle=A[2];D.fillRect(0,GY,VW,VH-GY);D.fillStyle=A[3];D.fillRect(0,GY,VW,4);D.strokeStyle='#0009';D.lineWidth=2;for(let y=GY+18;y<VH;y+=22){D.beginPath();D.moveTo(0,y);D.lineTo(VW,y);D.stroke();for(let x=((y/22)%2)*30;x<VW;x+=60){D.beginPath();D.moveTo(x,y);D.lineTo(x,y+22);D.stroke()}}D.fillStyle='#ff4a1a44';for(let x=40;x<VW;x+=150)D.fillRect(x,GY+4,40,3)}
 else if(kk===24){S.fillStyle=lg(S,0,GY,A[0],A[1]);S.fillRect(0,0,VW,VH);dots(130,'#fff',1);S.strokeStyle='#bff4ff';S.lineCap='round';for(let i=0;i<9;i++){const x=sn(8,i)*VW,y=sn(9,i)*GY*.6;S.globalAlpha=.7;S.lineWidth=2;S.beginPath();S.moveTo(x,y);S.lineTo(x-70,y-40);S.stroke();gl(S,x,y,14,'#ffffffaa')}S.globalAlpha=1;
  F.fillStyle='#1a1a3a';F.beginPath();F.moveTo(0,GY);for(let x=0;x<=FW;x+=16)F.lineTo(x,GY-40-50*Math.abs(Math.sin(x*.007))-sn(3,x/16)*10);F.lineTo(FW,GY);F.fill();F.fillStyle='#2a2050';F.beginPath();F.moveTo(0,GY);for(let x=0;x<=FW;x+=16)F.lineTo(x,GY-10-26*Math.abs(Math.sin(x*.013+2)));F.lineTo(FW,GY);F.fill();
  for(let x=50;x<NW;x+=160){const h=40+sn(4,x)*70;pl(N,[[x-14,GY],[x-6,GY-h],[x+4,GY-h*.8],[x+16,GY]],'#7ae8ffcc');pl(N,[[x-6,GY-h],[x+4,GY-h*.8],[x+2,GY]],'#e8ffff');gl(N,x,GY-h/2,48,'#7ae8ff44')}
  D.fillStyle=A[2];D.fillRect(0,GY,VW,VH-GY);D.fillStyle=A[3];D.fillRect(0,GY,VW,3);D.fillStyle='#7ae8ff55';for(let x=0;x<VW;x+=38)D.fillRect(x+sn(1,x)*14,GY+8+sn(2,x)*50,3,3);D.strokeStyle='#ffffff18';D.lineWidth=2;for(let y=GY+20;y<VH;y+=18){D.beginPath();for(let x=0;x<=VW;x+=20)D.lineTo(x,y+Math.sin(x*.05+y)*3);D.stroke()}}
 else if(kk===25){S.fillStyle=lg(S,0,GY,A[0],A[1]);S.fillRect(0,0,VW,VH);S.fillStyle='#4aff7a';for(let i=0;i<60;i++){const x=sn(1,i)*VW,y=sn(2,i)*GY,h=14+sn(3,i)*50;S.globalAlpha=.1+sn(4,i)*.35;S.fillRect(x,y,2,h)}S.globalAlpha=1;gl(S,400,GY-80,300,'#4aff7a33');
  for(let x=0;x<FW;x+=90){const h=100+sn(2,x)*140;F.fillStyle='#06140a';F.fillRect(x,GY-h,70,h);F.fillStyle='#4aff7a';for(let y=GY-h+10;y<GY-10;y+=16)for(let xx=x+8;xx<x+62;xx+=14)if(sn(xx,y)>.55){F.globalAlpha=.4+sn(y,xx)*.5;F.fillRect(xx,y,6,6)}F.globalAlpha=1}
  for(let x=40;x<NW;x+=200){const y=GY-70-sn(4,x)*120,sz=24+sn(5,x)*16;N.strokeStyle='#4aff7a';N.lineWidth=2;N.strokeRect(x,y,sz,sz);N.strokeRect(x+8,y-8,sz,sz);N.beginPath();N.moveTo(x,y);N.lineTo(x+8,y-8);N.moveTo(x+sz,y);N.lineTo(x+sz+8,y-8);N.moveTo(x+sz,y+sz);N.lineTo(x+sz+8,y+sz-8);N.stroke();gl(N,x+sz/2,y+sz/2,40,'#4aff7a33')}
  D.fillStyle=A[2];D.fillRect(0,GY,VW,VH-GY);D.fillStyle=A[3];D.fillRect(0,GY,VW,3);D.strokeStyle='#4aff7a66';D.lineWidth=1.5;for(let x=-400;x<=1200;x+=80){D.beginPath();D.moveTo(400+(x-400)*.2,GY+3);D.lineTo(x,VH);D.stroke()}for(let y=GY+12;y<VH;y+=14){D.beginPath();D.moveTo(0,y);D.lineTo(VW,y);D.stroke()}}
 else if(kk===26){S.fillStyle=lg(S,0,GY,A[0],A[1]);S.fillRect(0,0,VW,VH);gl(S,620,80,200,'#fff8c8cc');S.fillStyle='#fffbe8';S.beginPath();S.arc(620,80,34,0,TAU);S.fill();for(let i=0;i<6;i++){S.fillStyle='#ffffffcc';const x=40+i*150,y=40+sn(5,i)*110;for(let j=0;j<4;j++){S.beginPath();S.ellipse(x+j*24,y+(j%2)*6,36-j*3,14,0,0,TAU);S.fill()}}
  for(const[x,y,w]of[[100,170,150],[400,120,180],[720,190,140],[980,140,160]]){F.fillStyle='#c8c0b0';F.beginPath();F.moveTo(x-w/2,y);F.lineTo(x,y+w*.4);F.lineTo(x+w/2,y);F.fill();F.fillStyle='#f4efe4';F.fillRect(x-w/2,y-10,w,12);F.fillStyle='#e8e0d0';for(let j=0;j<3;j++){const cx0=x-w/2+16+j*(w-40)/2;F.fillRect(cx0,y-70+j*8,12,60-j*8)}F.fillStyle='#ffd84a';F.fillRect(x-w/2,y-12,w,3)}
  for(const x of[70,290,560,800]){const h=110+sn(3,x)*60;N.fillStyle='#f4efe4';N.fillRect(x,GY-h,26,h);N.fillStyle='#d8d0c0';N.fillRect(x+16,GY-h,10,h);N.fillStyle='#fff';N.fillRect(x-8,GY-h-8,42,10);N.fillStyle='#ffd84a';N.fillRect(x-8,GY-h+2,42,3);N.fillStyle='#d8d0c0';N.beginPath();N.moveTo(x,GY-h*.55);N.lineTo(x+10,GY-h*.5);N.lineTo(x+4,GY-h*.4);N.lineTo(x+26,GY-h*.35);N.lineTo(x+26,GY);N.lineTo(x,GY);N.fill()}
  D.fillStyle=A[2];D.fillRect(0,GY,VW,VH-GY);D.fillStyle=A[3];D.fillRect(0,GY,VW,5);D.strokeStyle='#b8b0a0';D.lineWidth=2;for(let x=0;x<VW;x+=80){D.beginPath();D.moveTo(x,GY+5);D.lineTo(x,VH);D.stroke()}D.beginPath();D.moveTo(0,GY+34);D.lineTo(VW,GY+34);D.stroke();D.fillStyle='#ffd84a22';D.fillRect(0,GY+5,VW,10)}
 else if(kk===27){S.fillStyle=lg(S,0,GY,'#000','#1a0626');S.fillRect(0,0,VW,VH);dots(140,'#fff',.9);gl(S,400,130,300,'#a050ff44');for(let i=0;i<5;i++){S.strokeStyle=['#ff9a4a','#ffd88a','#fff','#d080ff','#7a50ff'][i];S.globalAlpha=.55-i*.06;S.lineWidth=7-i;S.beginPath();S.ellipse(400,130,250-i*30,34-i*5,-.12,0,TAU);S.stroke()}S.globalAlpha=1;S.fillStyle='#000';S.beginPath();S.arc(400,130,58,0,TAU);S.fill();S.strokeStyle='#fff';S.lineWidth=2;S.beginPath();S.arc(400,130,58,0,TAU);S.stroke();gl(S,400,130,100,'#ffffff55');
  for(let i=0;i<14;i++){const x=sn(2,i)*FW,y=GY-60-sn(3,i)*200,w=14+sn(4,i)*30;pl(F,[[x,y],[x+w,y+w*.3],[x+w*.6,y+w],[x-w*.4,y+w*.7]],'#2a1a40')}
  for(let x=40;x<NW;x+=190){const y=GY-40-sn(5,x)*160;N.strokeStyle='#a050ff88';N.lineWidth=2.5;N.beginPath();for(let a=0;a<9;a+=.3)N.lineTo(x+Math.cos(a)*a*5,y+Math.sin(a)*a*2.2);N.stroke();gl(N,x,y,30,'#a050ff33')}
  D.fillStyle=A[2];D.fillRect(0,GY,VW,VH-GY);D.fillStyle=A[3];D.fillRect(0,GY,VW,3);D.strokeStyle='#a050ff77';D.lineWidth=2;for(let r=30;r<180;r+=34){D.beginPath();D.ellipse(400,GY+60,r*2.4,r*.25,0,0,TAU);D.stroke()}D.strokeStyle='#ffffff22';for(let x=0;x<VW;x+=100){D.beginPath();D.moveTo(x,GY+3);D.lineTo(400+(x-400)*.3,VH);D.stroke()}}
 return{sky,far,near,gd}}
const mk0=mkBG;mkBG=function(k){if(AREAS[k].k>=28&&window.BBNA)return BBNA.bg(k,AREAS[k].a,VW,VH,GY);return AREAS[k].k>=10?mkBG3(k):mk0(k)};

window.BBINT={get bg(){return bg},get S(){return S},get G(){return G},setG:g=>{G=g},save,show,top,ic,orb,toast,mk,begin,home,ownd,get AREAS(){return AREAS},get LOWG(){return LOWG},ui,bb,ctl,mkIn,step,stop,clearFX,VW,GY,near,foes,IC,RS,kitOf,PB,TC,TR_ORDER,TFC,cost,pause,Q,get lastTouch(){return 0}};
window.BBAPI={get AREAS(){return AREAS},get PX(){return PX},get G(){return G},get QL(){return QL},foes,near,hit,hurt,pt,ring,pop,PJ,nova,beam,cl,rn,sg,TAU,GY,VW,glow,jag,KIT,RS,vtOf,SFX,tone,interrupt,alive,OK,setPose,kitOf};
window.BBTEST={spinRoll,spinReady,dayKey,SPW,startX,modes,home,camp,interrupt,cost,hurt,gain,simLevel,simMatch,KIT,RS,lvl,mk:(...a)=>mk(...a),get G(){return G},startLevel,startVS,step,S,ARCH,BOSS,I1,upd};
})();
