const $=s=>document.querySelector(s),R=Math.random,TAU=Math.PI*2;
const hx=c=>/^#[0-9a-f]{3}$/i.test(c)?'#'+c[1]+c[1]+c[2]+c[2]+c[3]+c[3]:c;
const cv=document.createElement('canvas'),ctx=cv.getContext('2d');
let PT=innerHeight>innerWidth*1.1,W=PT?480:720,H=PT?700:480;const DPR=Math.min(devicePixelRatio||1,/Android|iPhone|iPad/i.test(navigator.userAgent)?1:1.25),BASE=330;
cv.width=W*DPR;cv.height=H*DPR;
const sh=(n,c)=>({t:'shot',n:1,spread:0,spd:500,r:10,dmg:8,kb:0,fx:null,home:0,bounce:0,pierce:0,ring:0,col:c,...n});

const D=[
['GOKU','#ffc800','#fff3a0','#6b4a00','rays',12,'Kamehameha','Piercing beam, huge knockback',[sh({spd:1000,r:20,dmg:30,kb:220,pierce:1},'#8fd8ff')]],
['IGNIS','#ff5a1f','#ffd2a8','#5c1500','flame',1,'Fire Dragon','Homing fire that burns',[sh({spd:400,r:22,dmg:14,home:3,fx:{burn:4}},'#ff6a1f')]],
['GLACIO','#35b6ff','#d8f6ff','#043a5c','shard',1,'Ice Shards','Three shards that freeze',[sh({n:3,spread:.2,spd:560,r:10,dmg:9,fx:{freeze:1.5}},'#bfefff')]],
['BLITZ','#00e0c6','#c8fff4','#00453c','bolt',1,'Godspeed','Teleport strike and stun',[{t:'dash',dmg:22,stun:1.1}]],
['NULL','#9b4dff','#e3ccff','#2a0752','spiral',1,'Hollow Purple','Slow void orb, heavy hit',[sh({spd:220,r:30,dmg:34,home:2,fx:{slow:2}},'#a24dff')]],
['ATLAS','#38d95a','#d6ffd0','#053d13','hex',1,'Detroit Smash','Ground shock, big knockback',[{t:'nova',rad:200,dmg:24,kb:1100,col:'#3fe06a'}]],
['MIMIC','#9a9aa4','#e8e8ee','#333339','target',1,'Cleave','Fast cut then a brief shield',[sh({spd:800,r:14,dmg:16,fx:{slow:.8}},'#eee'),{t:'buff',st:{shield:1.1}}]],
['ZEPHYR','#ffcc00','#ffffcc','#806600','swirl',3,'Flying Raijin','Four kunai from all sides',[sh({n:4,ring:150,spd:520,r:7,dmg:8,home:5,shp:'kunai'},'#fff3a0')]],
['AKUMA','#d42020','#ffb0b0','#450505','wing',1,'Flame Tiger','Haste, rage and a rush',[{t:'buff',st:{haste:3.5,rage:3.5}},{t:'dash',dmg:10,stun:0}]],
['NYX','#e83e8c','#ffc8e8','#520429','moon',1,'Berserker','Rage with life steal',[{t:'buff',st:{rage:4,haste:3,lifesteal:4}}]],
['CHAOS','#ff7a00','#ffd9b0','#4d1f00','dots',8,'Sand Coffin','Traps and stuns the rival',[{t:'trap',dmg:6,stun:1.2,dur:3.2,col:'#ff9a2e'}]],
['VALKYRIE','#ff4d6d','#fff0f5','#5c0015','wing',2,'Requip','Eight blades from around',[sh({n:8,ring:160,spd:480,r:8,dmg:9,home:3,shp:'sword'},'#ffd1da')]],
['HOLLOW','#8b8bff','#e8e8ff','#252560','stripes',1,'Getsuga','Twin crescent waves',[sh({n:2,spread:.12,spd:640,r:20,dmg:20},'#a5a4ff')]],
['REAPER','#1f8a3c','#c8ffcb','#042208','cross',1,'Full Counter','Reflects the next hit, heals',[{t:'buff',st:{reflect:2.6},heal:8}]],
['LUFFY','#e03030','#ffc8c8','#450505','star',1,'Gum-Gum','Long fist, brutal knockback',[sh({spd:800,r:15,dmg:20,kb:700},'#ff5050')]],
['AQUA','#20e080','#d4ffea','#004d26','waves',1,'Water Wheel','Slowing wave, then regen',[sh({spd:500,r:24,dmg:14,fx:{slow:2.5}},'#8dffe0'),{t:'buff',st:{regen:3}}]],
['TESLA','#5fa8ff','#e0f0ff','#12306b','bolt',2,'Arc Lightning','Instant zap that stuns',[{t:'zap',dmg:16,stun:.8}]],
['GRAVI','#7a5cff','#d9d0ff','#1c1450','spiral',2,'Singularity','Yanks rival close and hurts',[{t:'pull',dmg:10}]],
['TOXIN','#9be12a','#eaffb5','#2f4a00','dots',6,'Venom Fan','Poison darts that slow',[sh({n:3,spread:.25,spd:480,r:11,dmg:6,home:2,shp:'dart',fx:{poison:4}},'#c6ff4a')]],
['PHANTOM','#b8c4d8','#f4f7ff','#2a3144','moon',2,'Shadow Step','Blinks behind rival, slashes',[{t:'blink',dmg:18}]],
['BOMBER','#ff9f1c','#ffe2a8','#5a3300','target',2,'Mine Field','Drops three armed mines',[{t:'mines',n:3,dmg:20}]],
['PRISM','#ff77d8','#ffe0f6','#5c0f4a','shard',2,'Spectrum','Six-way shotgun burst',[sh({n:6,spread:.6,spd:600,r:7,dmg:6},'#ffc4f0')]],
['TITAN','#7c6a55','#e6d6c0','#2b2218','hex',2,'Colossus','Grows, shields and enrages',[{t:'buff',st:{grow:4,shield:.9,rage:4}}]],
['COMET','#ff8a5c','#ffe0d0','#5a1d08','star',2,'Ricochet','Two shots that bounce',[sh({n:2,spread:.3,spd:560,r:12,dmg:13,bounce:3},'#ffa7f0')]]
].map(a=>({name:a[0],main:a[1],light:a[2],dark:a[3],motif:a[4],k:a[5],pn:a[6],desc:a[7],ab:a[8]}));
const SK=(sty,dur,at,o)=>({t:'strike',sty,dur,at,...o});
const AN={
GOKU:['Charges a beam that never misses',[SK('beam',.95,.6,{dmg:32,kb:260,col:'#8fd8ff',w:38,shk:26,wv:150})]],
IGNIS:['A fire dragon coils in and burns',[SK('dragon',.8,.8,{dmg:18,kb:150,col:'#ff6a1f',fx:{burn:4},wv:100})]],
GLACIO:['Ice spikes burst up and freeze',[SK('spikes',.6,.55,{dmg:16,col:'#bfefff',fx:{freeze:1.8},wv:110})]],
NULL:['Red and blue fuse into Purple',[SK('orb',1.2,.9,{dmg:38,kb:200,col:'#a24dff',r:30,dual:1,fx:{slow:2},shk:20,wv:200})]],
ATLAS:['A huge arm winds up and punches',[SK('punch',.8,.65,{dmg:28,kb:1100,col:'#3fe06a',w:30,imp:1,shk:34,wv:260})]],
MIMIC:['Slashes, then adapts behind a shield',[SK('cres',.5,.7,{dmg:16,r:30,col:'#eee',fx:{slow:.8}}),{t:'buff',st:{shield:1.1}}]],
HOLLOW:['A giant black crescent tears across',[SK('cres',.6,.8,{dmg:30,r:46,col:'#8b8bff',kb:200,shk:20,wv:120})]],
LUFFY:['Rubber arm stretches and never misses',[SK('arm',.6,.5,{dmg:24,kb:800,col:'#ff5050',w:18,imp:1,shk:16,wv:70})]],
TESLA:['Sky lightning always finds you',[SK('bolt',.55,.5,{dmg:20,col:'#bfe0ff',fx:{stun:.9},shk:14})]]
};
D.forEach(t=>{const x=AN[t.name];if(x){t.desc=x[0];t.ab=x[1]}});
const AN2={
BLITZ:['Teleports around the rival slashing',[SK('flurry',.8,.2,{dmg:6,hits:6,gap:.09,hop:1,col:'#2bffe0',sfx:'ZOOM!',fx:{stun:.9},kb:30})]],
AKUMA:['Hadou fireball and a burst of speed',[{t:'buff',st:{haste:2.5,rage:3}},SK('orb',.8,.6,{dmg:24,kb:300,r:22,col:'#ff4040',core:'#ffe0e0',shk:16,wv:110})]],
NYX:['Rage with life steal and crimson claws',[{t:'buff',st:{rage:3,haste:2,lifesteal:4}},SK('claws',.6,.4,{dmg:16,col:'#ff5aa8',kb:200,shk:12})]],
CHAOS:['Sand closes in and crushes',[SK('dome',1,.75,{dmg:26,col:'#d9a45b',fx:{stun:1.4},shk:16,wv:100})]],
AQUA:['A water dragon that heals as it strikes',[SK('dragon',.8,.8,{dmg:16,col:'#40d9ff',alt:'#bff6ff',fx:{slow:2.5},wv:110,sfx:'SPLASH!'}),{t:'buff',st:{regen:3}}]],
GRAVI:['A black hole drags the rival in',[SK('vortex',.9,.8,{dmg:12,r:60,pull:1,col:'#a78bff',fx:{slow:1},shk:14,wv:130})]],
PHANTOM:['Vanishes and slashes from behind',[SK('flurry',.6,.25,{dmg:6,hits:4,gap:.1,hop:1,col:'#cfd8ff',sfx:'SLICE!',kb:60}),{t:'buff',st:{shield:.6}}]],
BOMBER:['Palm blasts, then three armed mines',[SK('blast',.6,.4,{dmg:10,hits:3,gap:.13,col:'#ffa733',kb:200,shk:14}),{t:'mines',n:3,dmg:20}]],
PRISM:['Seven colored beams converge',[SK('rainbow',.8,.5,{dmg:24,kb:200,shk:14,col:'#ffc4f0'})]],
TITAN:['Grows huge, then slams down',[{t:'buff',st:{grow:4,shield:.9,rage:4}},SK('slam',.9,.7,{dmg:20,kb:600,r:40,col:'#e6d6c0',shk:28,wv:220})]]
};
D.forEach(t=>{const x=AN2[t.name];if(x){t.desc=x[0];t.ab=x[1]}});
[
['SAITAMA','#ffd23f','#fff4b0','#6b4f00','star',1,'Serious Punch','Winds up, teleports in, one huge punch',[SK('punch',1.1,.8,{dmg:45,kb:1500,col:'#ffd23f',w:28,tp:.55,imp:1,shk:42,wv:340})]],
['RASEN','#3aa8ff','#d9f1ff','#0c3a73','swirl',3,'Rasengan','Spinning sphere drives in',[SK('orb',.6,.9,{dmg:28,kb:900,col:'#6fd0ff',r:17,core:'#eaffff',shk:18,wv:120})]],
['CROW','#7a2bd9','#e2c7ff','#1a0836','moon',3,'Amaterasu','Black flames that burn long',[SK('flames',1.2,.6,{dmg:8,col:'#a24dff',fx:{burn:6},wv:80})]],
['SPIRAL','#00c2a0','#bfffee','#00443a','spiral',2,'Giga Drill','Drill that pierces three times',[SK('drill',.7,.6,{dmg:11,hits:3,gap:.1,kb:150,col:'#00e6c0',fx:{stun:.5},shk:12})]],
['DUELIST','#5c6bff','#d6dbff','#161b5c','stripes',2,'Starburst','Eight lightning slashes',[SK('flurry',.5,.3,{dmg:5,hits:8,gap:.06,col:'#fff',kb:40})]],
['SPIRIT','#2ee6a8','#d4ffee','#07503a','target',1,'Spirit Gun','Finger beam',[SK('beam',.75,.5,{dmg:26,kb:200,col:'#7dffd0',w:16,shk:14})]],
['ZENITH','#ffe14d','#fffbd1','#6b5700','bolt',2,'Thunder Clap','Lightning dash, bolt follow-up',[{t:'dash',dmg:12,stun:0},SK('bolt',.4,.5,{dmg:14,col:'#fff59d',fx:{stun:.6}})]],
['BLOOM','#ff9ec4','#fff0f6','#6b1f3d','dots',10,'Petal Storm','Ten petal blades converge',[sh({n:10,ring:170,spd:520,r:6,dmg:6,home:6,shp:'petal'},'#ffc2dc')]]
].forEach(a=>D.push({name:a[0],main:a[1],light:a[2],dark:a[3],motif:a[4],k:a[5],pn:a[6],desc:a[7],ab:a[8]}));
[
['COSMO','#6c5ce7','#dcd6ff','#1d1655','star',2,'Meteor Strike','Summons a falling meteor',[SK('meteor',1,.8,{dmg:36,kb:500,col:'#ff8a3d',imp:1,shk:34,wv:240})]],
['SERAPH','#ffd86b','#fffbe6','#6b4f00','feather',1,'Divine Judgment','A pillar of light falls and stuns',[SK('pillar',1,.6,{dmg:28,col:'#ffe9a0',fx:{stun:1.2},shk:20,wv:150})]],
['KITSUNE','#ff8f3d','#ffe3c8','#5a2600','flame',1,'Foxfire','Spirit flames chase from all sides',[sh({n:5,ring:160,spd:420,r:9,dmg:8,home:5,shp:'flame',fx:{burn:2}},'#9fe3ff')]],
['GALE','#8fe3d8','#e6fffb','#1d5a52','swirl',2,'Cyclone','A tornado batters and slows the rival',[SK('vortex',1,.8,{dmg:20,r:55,col:'#d6fff9',spin:14,kb:300,fx:{slow:2},shk:14,wv:120})]],
['MAGMA','#ff4d1a','#ffc2a0','#4d1100','hex',1,'Meteor Fist','A molten arm punches and burns',[SK('punch',.8,.65,{dmg:26,kb:900,col:'#ff6a2a',w:30,fx:{burn:5},imp:1,shk:30,wv:200})]],
['FANG','#9aa5b1','#eef2f6','#2a2f36','claws',1,'Feral Rend','Pounces in and rends with claws',[SK('claws',.7,.6,{dmg:24,tp:.4,col:'#ff5a5a',kb:300,shk:18,wv:100})]],
['RONIN','#c9c9d6','#ffffff','#2b2b38','sword',1,'Iaido','One draw, one cut across the arena',[SK('cut',.8,.75,{dmg:34,col:'#ff4d6d',imp:1,kb:200,shk:26})]],
['GOLEM','#a68a64','#f0e2c8','#3d2f1d','hex',2,'Rock Fists','Two giant stone punches',[SK('punch',1,.6,{dmg:16,hits:2,gap:.25,kb:700,col:'#c8a878',w:34,imp:1,shk:24,wv:150})]]
].forEach(a=>D.push({name:a[0],main:a[1],light:a[2],dark:a[3],motif:a[4],k:a[5],pn:a[6],desc:a[7],ab:a[8]}));
[
['VEGETA','#3a5bd9','#cfe0ff','#0d1a55','star',2,'Final Flash','Charged golden blast beam',[SK('beam',.9,.55,{dmg:34,kb:300,col:'#ffe066',w:44,shk:28,wv:170})]],
['TANJIRO','#2f9e6a','#d4ffe6','#073d24','waves',1,'Hinokami Kagura','Fire slash that burns, then haste',[SK('cres',.5,.75,{dmg:24,r:42,col:'#ff6a2a',kb:200,fx:{burn:5},shk:16,wv:110}),{t:'buff',st:{haste:3}}]],
['LEVI','#8a9bb0','#f0f5fa','#2a3340','cross',1,'Spin Slash','Nine blinding slashes, then a guard',[SK('flurry',.7,.15,{dmg:5,hits:9,gap:.06,hop:1,col:'#dfe9f5',sfx:'SLASH!',kb:50}),{t:'buff',st:{shield:.5}}]],
['MEGUMIN','#c2185b','#ffd0e6','#4d0a28','moon',2,'Explosion!','Long chant, then a city-leveling blast',[SK('blast',1.5,.95,{dmg:64,kb:900,col:'#ff5a8a',shk:50,wv:360,sfx:'EXPLOSION!',imp:1})]],
['SUKUNA','#d9435e','#ffd6dc','#4d0a14','claws',3,'Dismantle','Unseen cuts shred, then a finishing cleave',[SK('flurry',.6,.2,{dmg:6,hits:7,gap:.07,col:'#ff4d6d',kb:40,sfx:'SLASH!'}),SK('cut',.9,.85,{dmg:30,col:'#ff3355',imp:1,kb:200,shk:24})]],
['KAKASHI','#7d8fa8','#e8eef7','#222b3a','bolt',2,'Chidori','Lightning dash, then a thunder strike',[{t:'dash',dmg:16,stun:.8},SK('bolt',.4,.5,{dmg:22,col:'#9fd4ff',fx:{stun:.8},shk:14})]],
['ESCANOR','#ffb300','#fff3c2','#6b4200','flame',1,'Cruel Sun','Grows in rage, then a giant solar orb',[{t:'buff',st:{rage:3,grow:3}},SK('orb',1,.85,{dmg:42,kb:400,r:36,col:'#ffb300',core:'#fff7d0',shk:28,wv:200})]],
['EDWARD','#d4a35a','#fff0cc','#5a3a10','hex',1,'Alchemy','Stone spikes burst up, then a shield',[SK('spikes',.55,.5,{dmg:20,col:'#d4a35a',fx:{stun:1},shk:14,wv:100}),{t:'buff',st:{shield:.8}}]]
].forEach(a=>D.push({name:a[0],main:a[1],light:a[2],dark:a[3],motif:a[4],k:a[5],pn:a[6],desc:a[7],ab:a[8]}));
// ACCURACY PASS 1: canon signature moves
const AN3={
GOKU:['Cups hands, charges, then fires the Kamehameha',[SK('beam',.95,.65,{dmg:32,kb:260,col:'#8fd8ff',w:46,shk:28,wv:170,sfx:'KAMEHAMEHA!'})],'Kamehameha'],
IGNIS:['Dragon Slayer\u2019s fire roars out and burns',[SK('dragon',.8,.8,{dmg:18,kb:150,col:'#ff6a1f',alt:'#ffc247',fx:{burn:4},wv:100,sfx:'KARYU NO HOKO!'})],'Fire Dragon\u2019s Roar'],
NYX:['Berserker Armor, then a huge Dragonslayer swing',[{t:'buff',st:{rage:4,shield:.8}},SK('cut',.8,.75,{dmg:34,col:'#d8dce8',imp:1,kb:400,shk:30,sfx:'DRAGONSLAYER!'})],'Dragonslayer'],
COMET:['Charges all aura into one Rock punch',[{t:'buff',st:{rage:2.5}},SK('punch',1,.75,{dmg:40,kb:1300,col:'#ffe066',w:30,imp:1,shk:36,wv:300,sfx:'JAN-KEN-GUU!'})],'Jajanken: Rock'],
DUELIST:['Sixteen dual-blade strikes in a blur',[SK('flurry',.7,.2,{dmg:3,hits:16,gap:.04,col:'#bfd0ff',kb:30,sfx:'STARBURST STREAM!'})],'Starburst Stream'],
COSMO:['Hundreds of cosmos-charged meteor punches',[SK('flurry',.7,.15,{dmg:4,hits:14,gap:.05,hop:1,col:'#9fd0ff',kb:50,sfx:'PEGASUS RYUSEI KEN!'})],'Pegasus Meteor Fist'],
FANG:['Spins into a fanged drill tackle',[SK('drill',.7,.55,{dmg:12,hits:3,gap:.1,kb:250,col:'#e8f0ff',fx:{stun:.4},shk:14,sfx:'GATSUGA!'})],'Gatsuga'],
HOLLOW:['A blue-white crescent tears across',[SK('cres',.6,.8,{dmg:30,r:46,col:'#bfe6ff',kb:200,shk:20,wv:120,sfx:'GETSUGA TENSHOU!'})],'Getsuga Tenshou']
};
D.forEach(t=>{const x=AN3[t.name];if(x){t.desc=x[0];t.ab=x[1];t.pn=x[2]}});
const PAL=`GOKU #ff7a00 #ffe0bd #7a2f00 #15151f
IGNIS #ff8fa3 #ffd2a8 #5c1500 #ff8fa3
GLACIO #2a3a55 #bfefff #0a1424 #1b2538
BLITZ #eef2ff #7ad8ff #2a3a6a #eef2ff
NULL #f0f4ff #8fd0ff #1a1a33 #f0f4ff
ATLAS #1f9d4a #d6ffd0 #063d17 #1f6a30
MIMIC #e8e4d8 #ffd24a #2a2a33 #e8e4d8
ZEPHYR #ffd84a #ffffff #7a5a00 #ffd84a
AKUMA #8a1010 #f0c8a0 #1a0505 #8a1010
NYX #2a2a33 #c8c8d0 #0a0a0e #2a2a33
CHAOS #c8503a #e6c88a #4a1a10 #c8503a
VALKYRIE #c81d2a #e8ecf4 #4a050c #c81d2a
HOLLOW #1c1c26 #ff9a2a #000000 #ff8a1f
REAPER #f2dc7a #ffffff #5a4a10 #f2dc7a
LUFFY #d92a2a #ffe0b8 #4a0a0a #151515
AQUA #2a7fd9 #d4f2ff #0a2a5a #2a7fd9
TESLA #f2c94c #fff7c0 #5a3a00 #f2c94c
GRAVI #1a1a22 #d42020 #000000 #ff8a1f
TOXIN #d94a2a #e8c8a0 #4a1008 #d94a2a
PHANTOM #6b4430 #ff9a2a #2a1a3a #4a2a7a
BOMBER #f2d86a #d42020 #4a3a10 #f2d86a
PRISM #e8c83a #ffffff #5a4500 #e8c83a
TITAN #7a3a2a #e8d6c0 #2b1008 #2b1a10
COMET #2fb03a #ffe0b8 #0f3d10 #151a10
SAITAMA #ffd23f #ffe3c8 #6b4f00 #ffd23f
RASEN #ff8a1a #ffe566 #7a3a00 #ffd84a
CROW #1a1a28 #d42020 #000000 #1a1a28
SPIRAL #2a5ab0 #00e6c0 #0a1a3a #2a5ab0
DUELIST #1a1a24 #c9d4ff #05050a #1a1a24
SPIRIT #2a8a4a #9dffd0 #06301a #15151a
ZENITH #ffcc22 #ffffff #5a4200 #ffcc22
BLOOM #e8ecf5 #ffb3d9 #2a2a44 #1a1a24
COSMO #d9dce8 #ffd24a #3a2a6a #6b4a2a
KITSUNE #d93a3a #ffe0c8 #4a0a0a #d93a3a
GALE #3a6ad9 #e6fffb #0a2a6a #3a6ad9
MAGMA #d9341a #ffc2a0 #2a0a05 #1a1a1a
FANG #a0a8b0 #ffffff #3a2a1a #6b4a2a
RONIN #d9503a #ffffff #4a1a1a #c93a2a
VEGETA #2a4fd9 #ffffff #0a1a5a #111111
TANJIRO #2a7a4a #d4ffe6 #0a2a1a #7a2a2a
LEVI #3d6a4a #f0f5fa #1a2a20 #1a1a1a
MEGUMIN #4a2250 #ff4d6d #12081a #3a1a10
SUKUNA #ff9bb0 #1a0a14 #5a1a2a #ff9bb0
KAKASHI #c8ccd8 #2a3350 #222b3a #c8ccd8
EDWARD #c8302a #ffd84a #4a0a08 #ffd84a`;PAL.split('\n').forEach(l=>{const a=l.split(' '),t=D.find(x=>x.name===a[0]);if(t){t.main=a[1];t.light=a[2];t.dark=a[3];t.hair=a[4]}});
[
['JOTARO','#1a2a5a','#6b8cff','#050a20','star',1,'Star Platinum: The World','Stops time, then an ORA barrage',[{t:'buff',st:{shield:.6,haste:3}},SK('ora',.7,.15,{dmg:5,hits:14,gap:.04,col:'#8aa0ff',kb:50,sfx:'ORAORAORA!'})],'#14204a'],
['DIO','#e8c83a','#1a1a22','#4a3a00','target',1,'The World','Time stop, knives, then a MUDA punch',[{t:'buff',st:{shield:.5}},SK('knives',.7,.45,{dmg:5,hits:9,gap:.05,col:'#e8e8f0',kb:40,sfx:'ZA WARUDO!'}),SK('punch',.8,.7,{dmg:30,kb:900,col:'#ffd84a',w:26,imp:1,shk:30,wv:200,sfx:'MUDA MUDA!'})],'#f6dc6a'],
['SASUKE','#1a1a3a','#9a6bff','#050515','bolt',2,'Kirin','Darkens the sky, then a lightning dragon falls',[{t:'buff',st:{shield:.5,haste:2}},SK('kirin',1,.8,{dmg:44,kb:300,col:'#9a8bff',fx:{stun:1},shk:40,wv:250,sfx:'KIRIN!'})],'#1a1a3a'],
['ZORO','#3a8a3a','#d8dce8','#0f2a10','sword',1,'Three-Sword Style','Demon aura, then triple slashes',[{t:'buff',st:{rage:3,haste:2}},SK('tri',.8,.75,{dmg:40,kb:300,col:'#9affb0',imp:1,shk:30,wv:200,sfx:'ONI GIRI!'})],'#3a9a3a'],
['KENSHIRO','#1a1a2a','#8ad0ff','#000000','dots',7,'Hokuto Hyakuretsu Ken','A hundred blue-aura punches',[{t:'buff',st:{rage:3,shield:.5}},SK('hyaku',.7,.15,{dmg:4,hits:20,gap:.035,col:'#9ad8ff',kb:60,sfx:'ATATATATA!'})],'#15151f'],
['GILGAMESH','#ffd24a','#fff3b0','#6b4200','rays',8,'Gate of Babylon','Golden portals rain spears, then Enuma Elish',[{t:'buff',st:{shield:.8,rage:2}},SK('babylon',.8,.2,{dmg:7,hits:8,gap:.08,col:'#ffd24a',kb:60,sfx:'GATE OF BABYLON!'}),SK('enuma',1,.7,{dmg:44,kb:400,col:'#ff3a3a',shk:34,wv:220,sfx:'ENUMA ELISH!'})],'#f6e08a'],
['RENGOKU','#ff6a1f','#ffe066','#5a1800','flame',1,'Ninth Form: Rengoku','A blazing flame tiger crashes in',[{t:'buff',st:{haste:3,rage:2}},SK('tiger',.7,.75,{dmg:40,kb:600,col:'#ff6a1f',fx:{burn:5},imp:1,shk:32,wv:200,sfx:'RENGOKU!'})],'#ffb02e'],
['FRIEZA','#f0f0ff','#b04aff','#3a1a5a','moon',2,'Death Ball','Raises a finger, then a huge death ball',[{t:'buff',st:{shield:.7}},SK('dball',1.1,.9,{dmg:48,kb:700,col:'#d94aff',shk:36,wv:260,sfx:'DEATH BALL!'})],'#b04aff'],
['SABER','#3a6bd9','#ffe27a','#0a1a5a','sword',1,'Excalibur','Raises the sacred sword, golden light sweeps',[{t:'buff',st:{shield:.8,haste:2}},SK('cres',.9,.85,{dmg:40,r:72,col:'#ffe27a',kb:400,shk:34,wv:200,sfx:'EXCALIBUR!'})],'#ffe27a']
].forEach(a=>D.push({name:a[0],main:a[1],light:a[2],dark:a[3],motif:a[4],k:a[5],pn:a[6],desc:a[7],ab:a[8],hair:a[9]}));
const STAT={};`GOKU 110 1.05 1.15 1 .95
IGNIS 95 1 1.1 .95 1
GLACIO 100 .95 .95 1.1 1
BLITZ 85 1.3 .9 .9 .85
NULL 90 .85 1.3 1 1.15
ATLAS 135 .85 1.15 1.2 1.1
MIMIC 100 1 1 1.05 1
ZEPHYR 85 1.25 .85 .9 .85
AKUMA 100 1.1 1.15 .95 1
NYX 105 1.05 1 .95 1
CHAOS 110 .9 1 1.15 1.05
VALKYRIE 95 1.1 1 1 .95
HOLLOW 100 1 1.15 1 1
REAPER 105 .95 1 1.2 1.05
LUFFY 115 1.05 1.1 1 1
AQUA 105 1 .9 1.05 .95
TESLA 90 1.15 1 .9 .85
GRAVI 100 .9 1 1.1 1.05
TOXIN 90 1.05 .9 1 .9
PHANTOM 80 1.3 1.1 .8 .9
BOMBER 90 1 1.2 .9 1.1
PRISM 90 1.1 .9 .95 .9
TITAN 150 .75 1.15 1.3 1.15
COMET 90 1.25 1 .9 1
SAITAMA 130 1 1.5 1.1 1.2
RASEN 100 1.1 1.2 1 1
CROW 90 1 1.1 1.05 1.05
SPIRAL 110 1 1.15 1.05 1
DUELIST 85 1.2 .95 .9 .9
SPIRIT 95 1.05 1.1 1 1
ZENITH 85 1.35 1.05 .85 .9
BLOOM 90 1.15 .9 1 .9
COSMO 100 .95 1.3 .95 1.15
SERAPH 105 1 1.05 1.05 1
KITSUNE 95 1.15 1 .95 .9
GALE 90 1.2 .95 .95 .9
MAGMA 125 .9 1.2 1.1 1.1
FANG 100 1.15 1.1 .95 .95
RONIN 90 1.1 1.35 .85 1.05
GOLEM 140 .8 1.1 1.25 1.1
VEGETA 105 1.1 1.2 1 1
TANJIRO 105 1.1 1.05 1 .95
LEVI 85 1.35 1 .85 .85
MEGUMIN 70 .85 1.7 .8 1.4
SUKUNA 110 1.05 1.25 1 1
KAKASHI 95 1.15 1.05 1 .9
ESCANOR 125 .95 1.35 1.1 1.15
EDWARD 100 1 1 1.05 .95
JOTARO 115 1.05 1.2 1.1 1
DIO 105 1.1 1.15 1 1
SASUKE 95 1.2 1.15 .95 1
ZORO 110 1.05 1.25 1.05 1.05
KENSHIRO 100 1.15 1.2 1 .95
GILGAMESH 100 1 1.2 1 1.1
RENGOKU 105 1.2 1.15 1 1
FRIEZA 95 1.15 1.2 .9 1.15
SABER 105 1.1 1.15 1.1 1`.split('\n').forEach(l=>{const a=l.trim().split(' ');STAT[a[0]]=a.slice(1).map(Number)});
Object.values(STAT).forEach(a=>{a[0]=115+(a[0]-100)*.12;for(let i=1;i<5;i++)a[i]=1+(a[i]-1)*.2});
const ACC={GOKU:'spikes','MUI GOKU':'spikes',AKUMA:'horns',REAPER:'horns',NYX:'ears',KITSUNE:'ears',FANG:'ears',TESLA:'antenna',TITAN:'crown',GOLEM:'crown',SERAPH:'halo',MAGMA:'spikes',VEGETA:'spikes',SUKUNA:'horns',ESCANOR:'halo',KAKASHI:'ears'};
Object.assign(ACC,{SASUKE:'spikes',ZORO:'spikes',KENSHIRO:'spikes',RENGOKU:'spikes',DIO:'spikes',GILGAMESH:'spikes',FRIEZA:'horns',SABER:'antenna',PHANTOM:'ears',RASEN:'spikes',KAKASHI:'spikes',COMET:'spikes',REAPER:'spikes',BLITZ:'spikes',NULL:'spikes',ZENITH:'spikes',BOMBER:'spikes',IGNIS:'spikes',SUKUNA:'spikes',HOLLOW:'spikes',KITSUNE:'ears'});
Object.assign(ACC,{NYX:'spikes',TITAN:'spikes',GOLEM:'spikes',MIMIC:'halo',ZEPHYR:'spikes',ATLAS:'spikes',TANJIRO:'spikes',SPIRIT:'spikes',DUELIST:'spikes',SPIRAL:'spikes',EDWARD:'antenna',SERAPH:'tail',GALE:'twin',AQUA:'twin',VALKYRIE:'twin',GLACIO:'spikes',TOXIN:'spikes'});
D.forEach(t=>{const h={SERAPH:'#ffd86b',VALKYRIE:'#a31320',AQUA:'#2a7fd9',GALE:'#3a6ad9'}[t.name];if(h)t.hair=h});
const MOT={REAPER:['eye',1],PHANTOM:['sword',1],NYX:['claws',1],DUELIST:['sword',2]};
D.forEach(t=>{const m=MOT[t.name];if(m){t.motif=m[0];t.k=m[1]}});
const F2={
GOKU:{name:'MUI GOKU',main:'#d5deef',light:'#ffffff',dark:'#3b4763',motif:'rays',k:16,pn:'UI Kamehameha',txt:'ULTRA INSTINCT!',desc:'Autonomous dodging, Instinct Barrage and the Ultra Instinct Kamehameha',ab:[{t:'buff',st:{shield:.7,haste:4}},SK('flurry',.5,.15,{dmg:7,hits:10,gap:.05,hop:1,col:'#e8f0ff',sfx:'DON DON DON!',kb:40}),SK('beam',.95,.75,{dmg:46,kb:420,col:'#dfe9ff',w:64,shk:36,wv:220})]},
SAITAMA:{name:'SERIOUS SAITAMA',main:'#ff7a2a',light:'#fff1c2',dark:'#5a1a00',motif:'star',k:2,pn:'Serious Series',txt:'SERIOUS MODE!',desc:'Punch barrage, then a world-shaking serious punch',ab:[{t:'buff',st:{haste:3,shield:.6}},SK('flurry',.6,.2,{dmg:9,hits:12,gap:.05,hop:1,col:'#c4161f',sfx:'ORA ORA ORA!',kb:60}),SK('punch',1,.8,{dmg:85,kb:1800,col:'#c4161f',w:34,tp:.55,imp:1,shk:46,wv:380})]}};
const FM=(n,m,l,d,mo,pn,txt,desc,ab)=>({name:n,main:m,light:l,dark:d,motif:mo,k:2,pn,txt,desc,ab});
Object.assign(F2,{
VEGETA:FM('ULTRA EGO VEGETA','#9b30ff','#f0d4ff','#2a0654','star','Hakai','ULTRA EGO!','Destruction beam',[{t:'buff',st:{rage:4,shield:.6}},SK('beam',.9,.5,{dmg:52,kb:420,col:'#c06bff',w:62,shk:38,wv:230})]),
LUFFY:FM('GEAR 5 LUFFY','#f5f5ff','#ffffff','#7a7a99','star','Bajrang Gun','GEAR 5!','Cartoon giant fist',[{t:'buff',st:{haste:4,grow:4,rage:3}},SK('punch',1,.65,{dmg:50,kb:1500,col:'#ffffff',w:44,imp:1,shk:44,wv:320,sfx:'BOING!'})]),
RASEN:FM('BARYON RASEN','#ffd23f','#fff8d0','#6b4f00','swirl','Baryon Rasengan','BARYON MODE!','Golden barrage, giant Rasengan',[{t:'buff',st:{haste:4,shield:.6}},SK('flurry',.5,.15,{dmg:6,hits:8,gap:.06,hop:1,col:'#ffe066',kb:50,sfx:'WOOSH!'}),SK('orb',.7,.85,{dmg:48,kb:1000,col:'#ffd23f',r:30,core:'#fff',shk:34,wv:240})]),
AKUMA:FM('SHIN AKUMA','#7a0000','#ff6a6a','#150000','wing','Messatsu Gou Hado','SATSUI NO HADO!','Raging fire barrage, heavy hadou',[{t:'buff',st:{rage:5,haste:3}},SK('blast',.5,.4,{dmg:12,hits:4,gap:.1,col:'#ff3030',kb:200,shk:16}),SK('orb',.8,.8,{dmg:44,kb:500,r:30,col:'#ff2020',core:'#fff',shk:30,wv:230})]),
ZENITH:FM('THUNDER GOD ZENITH','#fff176','#ffffff','#6b5a00','bolt','Honoikazuchi','THUNDER GOD!','Teleporting lightning slashes',[{t:'dash',dmg:20,stun:0},SK('flurry',.5,.15,{dmg:6,hits:8,gap:.05,hop:1,col:'#fff59d',kb:40,fx:{stun:.6},sfx:'ZZZAP!'}),SK('bolt',.4,.5,{dmg:28,col:'#fffbd0',fx:{stun:1.2},shk:20})]),
TANJIRO:FM('SUN BREATH TANJIRO','#ff3d2e','#ffd6a8','#4d0a00','flame','Dance of the Fire God','HINOKAMI!','Burning cuts and a fire dragon',[{t:'buff',st:{haste:4,regen:3}},SK('cres',.5,.7,{dmg:28,r:50,col:'#ff5a1f',kb:200,fx:{burn:6},shk:20,wv:130}),SK('dragon',.8,.8,{dmg:24,kb:150,col:'#ff6a1f',fx:{burn:6},wv:110})]),
SUKUNA:FM('TRUE SUKUNA','#b0102f','#ffc2cc','#2a0008','claws','Malevolent Shrine','MALEVOLENT SHRINE!','Domain of endless cuts',[{t:'buff',st:{rage:4,shield:.5}},SK('dome',.7,.6,{dmg:20,col:'#ff3355',fx:{stun:1},shk:16,wv:120}),SK('flurry',.6,.2,{dmg:6,hits:10,gap:.05,col:'#ff4d6d',kb:40,sfx:'SLASH!'}),SK('cut',.9,.85,{dmg:42,col:'#ff3355',imp:1,kb:300,shk:32})]),
ESCANOR:FM('THE ONE ESCANOR','#ffd24a','#fffbe0','#7a4a00','flame','Cruel Sun: The One','THE ONE!','A blazing sun burns all',[{t:'buff',st:{rage:5,grow:5}},SK('orb',.9,.8,{dmg:56,kb:600,r:46,col:'#ffcc33',core:'#fff',shk:38,wv:260,fx:{burn:5}})]),
KAKASHI:FM('MANGEKYO KAKASHI','#c21a2b','#ffd0d4','#2a0309','target','Kamui Raikiri','MANGEKYO!','Phases in with a lightning blade',[{t:'buff',st:{shield:1}},{t:'blink',dmg:22},SK('bolt',.4,.5,{dmg:34,col:'#9fd4ff',fx:{stun:1},shk:20})]),
CROW:FM('SUSANOO CROW','#8a2be2','#e8d0ff','#1a0636','moon','Totsuka Blade','SUSANOO!','Spirit warrior guards and strikes',[{t:'buff',st:{shield:1.2,reflect:2}},SK('cut',.8,.7,{dmg:36,col:'#c07bff',imp:1,kb:300,shk:28}),SK('flames',1.2,.6,{dmg:10,col:'#a24dff',fx:{burn:7},wv:90})]),
HOLLOW:FM('BANKAI HOLLOW','#222233','#ff4455','#050508','stripes','Final Getsuga','BANKAI!','Twin giant black crescents',[{t:'buff',st:{haste:4,rage:3}},SK('cres',.5,.7,{dmg:30,r:50,col:'#111122',kb:250,shk:22,wv:140}),SK('cres',.7,.85,{dmg:38,r:64,col:'#ff3355',kb:300,shk:30,wv:180})]),
ATLAS:FM('FULL COWL ATLAS','#2bd96a','#d6ffe4','#033d1a','hex','Delaware Smash','FULL COWL!','Bursting power, giant punch',[{t:'buff',st:{haste:3,shield:.5}},SK('punch',.8,.6,{dmg:48,kb:1600,col:'#4dff88',w:38,imp:1,shk:42,wv:300})]),
SPIRIT:FM('DEMON YUSUKE','#8a3fff','#e6d4ff','#1d0a45','target','Shotgun Rei','DEMON BLOOD!','Ripping shotgun beam',[{t:'buff',st:{rage:4,haste:2}},SK('beam',.7,.45,{dmg:42,kb:300,col:'#b78bff',w:36,shk:26}),SK('flurry',.5,.2,{dmg:5,hits:6,gap:.06,col:'#d9c2ff',kb:40})]),
SPIRAL:FM('TENGEN TOPPA','#ff6ad5','#ffe0f6','#5c0f4a','spiral','Giga Drill Maximum','TENGEN TOPPA!','Galaxy drill through the rival',[{t:'buff',st:{haste:3,shield:.6}},SK('drill',.7,.55,{dmg:20,hits:5,gap:.1,kb:200,col:'#ff6ad5',fx:{stun:.6},shk:16})]),
IGNIS:FM('DRAGON FORCE IGNIS','#ff8a00','#fff0a0','#6b2a00','flame','Fire Dragon Roar','DRAGON FORCE!','Flaming scales, huge dragon',[{t:'buff',st:{rage:4,haste:2}},SK('dragon',.8,.8,{dmg:38,kb:300,col:'#ff6a1f',alt:'#ffc247',fx:{burn:7},wv:150})]),
VALKYRIE:FM('HEAVENS WHEEL VALKYRIE','#ff6a8a','#fff0f5','#5c0015','wing','Circle Sword','HEAVENS WHEEL!','Storm of swords',[{t:'buff',st:{shield:.8,haste:3}},sh({n:12,ring:170,spd:520,r:8,dmg:8,home:4,shp:'sword'},'#ffd1da')]),
BLOOM:FM('BANKAI BLOOM','#ffb3d9','#fff0f6','#6b1f3d','dots','Senbonzakura','BANKAI!','A thousand blades converge',[{t:'buff',st:{shield:.7}},sh({n:16,ring:190,spd:560,r:6,dmg:6,home:7,shp:'petal'},'#ffc2dc')]),
CHAOS:FM('SHUKAKU CHAOS','#c9a04b','#fff0c0','#4d3a10','dots','Sand Tempest','SHUKAKU!','Giant sand crush',[{t:'buff',st:{shield:1.2}},SK('dome',.9,.7,{dmg:44,col:'#d9a45b',fx:{stun:1.6},shk:26,wv:180})]),
NULL:FM('UNLIMITED VOID NULL','#4d2bff','#e0d8ff','#0b0638','spiral','Unlimited Void','UNLIMITED VOID!','Domain stuns, then purple orb',[{t:'buff',st:{shield:.8}},SK('vortex',.8,.6,{dmg:14,r:70,pull:1,col:'#6a4dff',fx:{stun:1.2},shk:14,wv:130}),SK('orb',1,.9,{dmg:52,kb:300,col:'#a24dff',r:36,dual:1,fx:{slow:2},shk:26,wv:240})]),
BLITZ:FM('NEN BLITZ','#7dffef','#ffffff','#003d36','bolt','Godspeed Whirlwind','LIGHTNING NEN!','Teleport-slashing lightning spree',[{t:'buff',st:{haste:4,shield:.5}},SK('flurry',.8,.15,{dmg:6,hits:12,gap:.07,hop:1,col:'#7dffef',sfx:'ZOOM!',fx:{stun:1},kb:30})])});
Object.assign(F2,{
GLACIO:FM('DEVIL SLAYER GLACIO','#4a5fd0','#cfe0ff','#0a1030','shard','Ice Devil\u2019s Rage','DEVIL SLAYER!','Demon-slaying ice burst',[{t:'buff',st:{rage:4,shield:.6}},SK('spikes',.6,.55,{dmg:28,col:'#9fd0ff',fx:{freeze:1.8},shk:18,wv:140})]),
ZEPHYR:FM('KURAMA MODE MINATO','#ffa51a','#fff3b0','#6b3400','flame','Chakra Rasengan','KURAMA MODE!','Golden chakra, giant Rasengan',[{t:'buff',st:{haste:4,shield:.6}},SK('rasen',.6,.9,{dmg:44,kb:1000,col:'#ffcc33',shk:28,wv:200})]),
NYX:FM('BERSERKER ARMOR GUTS','#15151c','#ff3a3a','#000000','claws','Berserker Rampage','BERSERKER ARMOR!','Armor rage and a huge Dragonslayer chop',[{t:'buff',st:{rage:5,haste:3,lifesteal:5}},SK('dslay',.8,.7,{dmg:46,col:'#ff2a2a',imp:1,kb:500,shk:26,wv:200})]),
REAPER:FM('ASSAULT MODE MELIODAS','#2a2a4a','#ff4466','#0a0a18','cross','Hellblaze','ASSAULT MODE!','Demon power: counter and hellfire',[{t:'buff',st:{reflect:3,rage:4}},SK('flames',1.2,.6,{dmg:12,col:'#ff3a3a',fx:{burn:6},wv:90})]),
TESLA:FM('RAIGO ENEL','#ffe066','#ffffff','#6b5a00','bolt','Raigo','RAIGO!','A giant thunder cloud crashes down',[{t:'buff',st:{shield:.8,haste:3}},SK('bolt',.5,.5,{dmg:40,col:'#fffbd0',fx:{stun:1.4},shk:22,wv:160})]),
TITAN:FM('FOUNDING TITAN EREN','#8a7a66','#f1e6d4','#2b2218','hex','Founding Titan','FOUNDING TITAN!','A colossal fist crushes everything',[{t:'buff',st:{grow:5,shield:.9,rage:4}},SK('slam',.9,.7,{dmg:46,kb:700,r:50,col:'#e6d6c0',shk:28,wv:240})]),
COMET:FM('ADULT GON','#3fe05a','#e6ffe0','#0f3d10','star','Jajanken: Rock','ADULT GON!','Overflowing aura, giant Rock fist',[{t:'buff',st:{rage:5,haste:3}},SK('gonfist',1,.8,{dmg:58,kb:1600,col:'#ffe066',imp:1,shk:34,wv:300})]),
COSMO:FM('GOD CLOTH SEIYA','#ffd24a','#fffbe0','#6b4a00','wing','Pegasus Comet Fist','GOD CLOTH!','Golden cosmos, a storm of meteor fists',[{t:'buff',st:{haste:4,shield:.6}},SK('rain',.7,.15,{dmg:5,hits:16,gap:.04,col:'#ffe27a',kb:50,sfx:'PEGASUS SUI SEI KEN!'})]),
SERAPH:FM('STAR DRESS LUCY','#ffb34a','#fff3d0','#6b3a00','star','Urano Metria: Star Dress','STAR DRESS!','Celestial spirit power and a falling pillar',[{t:'buff',st:{shield:.7,haste:2}},SK('pillar',1,.6,{dmg:42,col:'#ffe9a0',fx:{stun:1.4},shk:20,wv:170})]),
GALE:FM('DRAGON FORCE WENDY','#e06ad9','#ffe0fb','#4a104a','swirl','Sky Dragon\u2019s Roar','DRAGON FORCE!','Pink dragon scales, giant roaring tornado',[{t:'buff',st:{haste:4,regen:3}},SK('tornado',1,.8,{dmg:34,r:60,col:'#ffb3f5',kb:300,fx:{slow:2},shk:18,wv:150})]),
RONIN:FM('BATTOSAI KENSHIN','#b01818','#ffe0d0','#300000','sword','Ryu Tsui Sen','BATTOSAI!','Manslayer speed, flying dragon strike',[{t:'buff',st:{haste:4,rage:3}},SK('cut',.6,.7,{dmg:42,col:'#ff4d4d',imp:1,kb:300,shk:24})]),
GOLEM:FM('ARMORED TITAN REINER','#9a8a70','#efe4c8','#2a2218','hex','Armored Tackle','ARMORED TITAN!','Hardened armor, crushing fists',[{t:'buff',st:{shield:1.2,rage:3}},SK('stonefist',1,.6,{dmg:24,hits:2,gap:.25,kb:800,col:'#c8a878',imp:1,shk:26,wv:170})]),
SASUKE:FM('RINNEGAN SASUKE','#7a55e0','#eadcff','#1a0a40','target','Amenotejikara','RINNEGAN!','Space-swap teleport, then Kirin',[{t:'buff',st:{shield:.6,haste:3}},{t:'blink',dmg:18},SK('kirin',1,.8,{dmg:44,kb:300,col:'#9a8bff',fx:{stun:1.2},shk:30,wv:200})]),
ZORO:FM('ENMA ZORO','#2e9a42','#ffe0a0','#0a2a10','sword','King of Hell Three-Sword Style','KING OF HELL!','Conqueror\u2019s Haki and black blades',[{t:'buff',st:{rage:4,haste:2}},SK('tri',.8,.75,{dmg:50,kb:400,col:'#8affa0',imp:1,shk:30,wv:220})]),
FRIEZA:FM('GOLDEN FRIEZA','#ffd24a','#fffbe0','#6b4a00','moon','Golden Death Beam','GOLDEN FRIEZA!','Golden speed and a piercing beam',[{t:'buff',st:{haste:4,shield:.5}},SK('beam',.7,.4,{dmg:46,kb:300,col:'#ffd23f',w:26,shk:22,wv:160})]),
SABER:FM('SABER ALTER','#1a1a2a','#ff3a5a','#000000','sword','Excalibur Morgan','EXCALIBUR MORGAN!','Corrupted dark sword light',[{t:'buff',st:{rage:4,shield:.6}},SK('excal',.9,.85,{dmg:50,r:72,col:'#9a3aff',kb:500,shk:34,wv:240})])
});
D.forEach(t=>{const f=F2[t.name];if(f){t.f2=f;t.desc+='. When beaten, revives as '+f.name+'.'}});
const DN={GOKU:'GOKU',IGNIS:'NATSU',GLACIO:'GRAY',BLITZ:'KILLUA',NULL:'GOJO',ATLAS:'DEKU',MIMIC:'MAHORAGA',ZEPHYR:'MINATO',AKUMA:'AKUMA',NYX:'GUTS',CHAOS:'GAARA',VALKYRIE:'ERZA',HOLLOW:'ICHIGO',REAPER:'MELIODAS',LUFFY:'LUFFY',AQUA:'JUVIA',TESLA:'ENEL',GRAVI:'PAIN',TOXIN:'SASORI',PHANTOM:'YORUICHI',BOMBER:'DEIDARA',PRISM:'KIZARU',TITAN:'EREN',COMET:'GON',SAITAMA:'SAITAMA',RASEN:'NARUTO',CROW:'ITACHI',SPIRAL:'SIMON',DUELIST:'KIRITO',SPIRIT:'YUSUKE',ZENITH:'ZENITSU',BLOOM:'BYAKUYA',COSMO:'SEIYA',SERAPH:'LUCY',KITSUNE:'KURAMA',GALE:'WENDY',MAGMA:'AKAINU',FANG:'KIBA',RONIN:'KENSHIN',GOLEM:'REINER',VEGETA:'VEGETA',TANJIRO:'TANJIRO',LEVI:'LEVI',MEGUMIN:'MEGUMIN',SUKUNA:'SUKUNA',KAKASHI:'KAKASHI',ESCANOR:'ESCANOR',EDWARD:'EDWARD',
'MUI GOKU':'GOKU · ULTRA INSTINCT','SERIOUS SAITAMA':'SAITAMA · SERIOUS','ULTRA EGO VEGETA':'VEGETA · ULTRA EGO','GEAR 5 LUFFY':'LUFFY · GEAR 5','BARYON RASEN':'NARUTO · BARYON','SHIN AKUMA':'SHIN AKUMA','THUNDER GOD ZENITH':'ZENITSU · THUNDER GOD','SUN BREATH TANJIRO':'TANJIRO · SUN BREATH','TRUE SUKUNA':'SUKUNA · TRUE FORM','THE ONE ESCANOR':'ESCANOR · THE ONE','MANGEKYO KAKASHI':'KAKASHI · MANGEKYO','SUSANOO CROW':'ITACHI · SUSANOO','BANKAI HOLLOW':'ICHIGO · BANKAI','FULL COWL ATLAS':'DEKU · FULL COWL','DEMON YUSUKE':'YUSUKE · DEMON','TENGEN TOPPA':'SIMON · TENGEN TOPPA','DRAGON FORCE IGNIS':'NATSU · DRAGON FORCE','HEAVENS WHEEL VALKYRIE':'ERZA · HEAVEN’S WHEEL','BANKAI BLOOM':'BYAKUYA · BANKAI','SHUKAKU CHAOS':'GAARA · SHUKAKU','UNLIMITED VOID NULL':'GOJO · UNLIMITED VOID','NEN BLITZ':'KILLUA · NEN'};
Object.assign(DN,{'DEVIL SLAYER GLACIO':'GRAY · DEVIL SLAYER','KURAMA MODE MINATO':'MINATO · KURAMA MODE','BERSERKER ARMOR GUTS':'GUTS · BERSERKER ARMOR','ASSAULT MODE MELIODAS':'MELIODAS · ASSAULT MODE','RAIGO ENEL':'ENEL · RAIGO','FOUNDING TITAN EREN':'EREN · FOUNDING TITAN','ADULT GON':'GON · ADULT','GOD CLOTH SEIYA':'SEIYA · GOD CLOTH','STAR DRESS LUCY':'LUCY · STAR DRESS','DRAGON FORCE WENDY':'WENDY · DRAGON FORCE','BATTOSAI KENSHIN':'KENSHIN · BATTOSAI','ARMORED TITAN REINER':'REINER · ARMORED TITAN','RINNEGAN SASUKE':'SASUKE · RINNEGAN','ENMA ZORO':'ZORO · ENMA','GOLDEN FRIEZA':'FRIEZA · GOLDEN','SABER ALTER':'SABER · ALTER'});
D.forEach(t=>t.disp=DN[t.name]||t.name);Object.values(F2).forEach(f=>f.disp=DN[f.name]||f.name);D.forEach(t=>{if(t.f2)t.desc=t.desc.replace(t.f2.name,t.f2.disp)});
D.forEach(t=>{if(t.name==='AKUMA'){t.pn='Shun Goku Satsu';t.desc='Grab, then the Raging Demon barrage';t.ab=[{t:'buff',st:{rage:3,haste:2}},SK('flurry',.7,.15,{dmg:6,hits:12,gap:.05,hop:1,col:'#ff3030',kb:60,sfx:'SHUN GOKU SATSU!'})]}});
const CALL={LUFFY:'GOMU GOMU NO PISTOL!',SAITAMA:'SERIOUS PUNCH!',RASEN:'RASENGAN!',CROW:'AMATERASU!',SPIRAL:'GIGA DRILL BREAKER!',SPIRIT:'SPIRIT GUN!',VEGETA:'FINAL FLASH!',TANJIRO:'HINOKAMI KAGURA!',SUKUNA:'DISMANTLE!',NULL:'HOLLOW PURPLE!',ATLAS:'DETROIT SMASH!',RONIN:'RYU NO HIRAMEKI!',GLACIO:'ICE MAKE: LANCE!',ZENITH:'THUNDERCLAP & FLASH!',EDWARD:'ALCHEMY!',MAGMA:'DAI FUNKA!',TESLA:'EL THOR!',PRISM:'YASAKANI NO MAGATAMA!',KAKASHI:'RAIKIRI!',BLITZ:'GODSPEED!',COSMO:'PEGASUS RYUSEI KEN!',ESCANOR:'CRUEL SUN!',MEGUMIN:'EXPLOSION!',LEVI:'SPIN SLASH!',GALE:'SKY DRAGON ROAR!'};
D.forEach(t=>{const c=CALL[t.name],a=c&&t.ab.find(x=>x.t==='strike'&&!x.sfx);if(a)a.sfx=c});
const FIX={
PRISM:['Yasakani no Magatama','Kizaru turns to light: a barrage of light beams, then Yata no Kagami',[{t:'buff',st:{haste:2}},SK('flurry',.7,.2,{dmg:5,hits:12,gap:.05,col:'#fff3a0',kb:40,sfx:'YASAKANI!'}),SK('beam',.7,.5,{dmg:24,kb:250,col:'#fff0a0',w:30,shk:16,sfx:'YATA NO KAGAMI!'})]],
GRAVI:['Banshō Ten\u2019in','Pain pulls the rival in, then Shinra Tensei crushes',[SK('vortex',.9,.8,{dmg:14,r:60,pull:1,col:'#a78bff',fx:{slow:1},shk:14,wv:130,sfx:'BANSHO TEN\u2019IN!'}),SK('slam',.7,.6,{dmg:16,kb:400,r:34,col:'#d9d0ff',shk:18,sfx:'SHINRA TENSEI!'})]],
TESLA:['El Thor','Enel hurls a huge lightning spear that stuns',[SK('bolt',.6,.5,{dmg:28,col:'#fff3a0',fx:{stun:1.1},shk:20,sfx:'EL THOR!'})]],
BOMBER:['C2 Dragon','Deidara\u2019s clay blasts, then three armed mines',[SK('blast',.6,.4,{dmg:12,hits:3,gap:.13,col:'#ffa733',kb:200,shk:14,sfx:'KATSU!'}),{t:'mines',n:3,dmg:22}]]};
D.forEach(t=>{const x=FIX[t.name];if(x){t.pn=x[0];t.desc=x[1];t.ab=x[2]}});
{const L=D.find(t=>t.name==='LUFFY');L.pn='Gomu Gomu no Pistol';L.desc='Arm stretches like rubber, winds back, then snaps forward';L.ab=[SK('gomu',1,.55,{dmg:26,kb:800,col:'#ff5050',w:16,imp:1,shk:20,wv:90,sfx:'GOMU GOMU NO PISTOL!'})];
 F2.LUFFY.ab[1]=SK('gomu',1.2,.55,{dmg:52,kb:1600,col:'#ffffff',w:36,imp:1,shk:44,wv:320,sfx:'BAJRANG GUN!'});
 const K=D.find(t=>t.name==='KITSUNE');K.pn='Rose Whip Lash';K.desc='Kurama\u2019s thorned rose whip lashes in a flurry';K.ab=[SK('flurry',.8,.2,{dmg:6,hits:8,gap:.08,col:'#ff5a7a',kb:60,sfx:'ROSE WHIP!'})]}
{const S=D.find(t=>t.name==='SAITAMA'),sp=SK('sai',1,.75,{dmg:45,kb:1500,col:'#ffd23f',tp:.8,bh:1,frz:1,imp:1,shk:42,wv:340,sfx:'SERIOUS PUNCH!'});S.pn='Serious Punch';S.desc=S.desc.replace('Winds up, teleports in, one huge punch','Teleports behind the rival, then punches instantly');S.ab=[sp];
 F2.SAITAMA.ab[2]=SK('sai',1,.75,{dmg:85,kb:1800,col:'#c4161f',tp:.8,bh:1,frz:1,imp:1,shk:46,wv:380,sfx:'SERIOUS PUNCH!'})}
const SG={GOKU:'kame',IGNIS:'roar',GLACIO:'lance',BLITZ:'zig',CHAOS:'sandfist',KAKASHI:'chidori',RASEN:'rasen',VEGETA:'flash',SPIRIT:'rei',MEGUMIN:'nuke',COSMO:'rain',AKUMA:'ten',LEVI:'whirl',DUELIST:'xcut'};
CALL.CHAOS='SABAKU KYU!';D.forEach(t=>{const c=CALL[t.name],a=c&&t.ab.find(x=>x.t==='strike'&&!x.sfx);if(a)a.sfx=c;if(SG[t.name])t.ab.forEach(x=>{if(x.t==='strike')x.sty=SG[t.name]})});
const SG2={ATLAS:[['punch','detroit']],COMET:[['punch','gonfist']],MAGMA:[['punch','magmafist']],GOLEM:[['punch','stonefist']],DIO:[['punch','muda']],MIMIC:[['cres','dharma']],TANJIRO:[['cres','firewheel']],SABER:[['cres','excal']],ESCANOR:[['orb','sun']],PHANTOM:[['flurry','shunpo']],ZENITH:[['bolt','clap']],GALE:[['vortex','tornado']],FANG:[['drill','gatsuga']],NYX:[['cut','dslay']],SUKUNA:[['flurry','dismantle'],['cut','cleave']],JOTARO:[['ora','star']],KENSHIRO:[['hyaku','hokuto']]};
D.forEach(t=>{(SG2[t.name]||[]).forEach(([f,to])=>t.ab.forEach(x=>{if(x.t==='strike'&&x.sty===f)x.sty=to}))});
const NEWEX='\nACE|Entei: Flame Emperor|sphere3d|#ff7a1a|b\nTOJI|Playful Cloud|saw|#cfd6e6|-\nITADORI|Divergent Fist|tunnel|#ff3355|s\nBAKUGO|AP Shot Auto-Cannon|meteor3d|#ffb21f|b\nALLMIGHT|Texas Smash|sphere3d|#ffe27a|s\nMIKASA|ODM Gear Slash|gyro|#e8eef7|-\nBROLY|Gigantic Omegastorm|sphere3d|#7dff9a|b\nNEJI|Kaiten|gyro|#9fd0ff|s\nMADARA|Limbo: Border Jail|blackhole3d|#8a5aff|w\nASTA|Demon Dweller Sword|tunnel|#dcdcdc|-\nBEERUS|Sphere of Destruction|blackhole3d|#b04aff|w';
[
['ACE','#ff7a1a','#ffd9a8','#5c1d00','flame',1,'Hiken','Fire Fist: a roaring flame fist scorches the rival',[{t:'buff',st:{haste:1.5}},SK('dragon',.7,.8,{dmg:30,kb:300,col:'#ff7a1a',alt:'#ffd23f',fx:{burn:5},wv:130,sfx:'HIKEN!'})],'#14100c'],
['TOJI','#3a3f4a','#d6dae6','#0a0c10','sword',1,'Inverted Spear of Heaven','No cursed energy, just a blur of blade cuts',[SK('flurry',.8,.2,{dmg:6,hits:10,gap:.05,hop:1,col:'#cfd6e6',kb:50,sfx:'SLASH!'})],'#14161c'],
['ITADORI','#ff8fb0','#ffd9e6','#5a1a30','star',1,'Black Flash','Distorted-space punch crackling with black lightning',[{t:'buff',st:{rage:2,haste:1.5}},SK('punch',.7,.7,{dmg:34,kb:700,col:'#ff3355',w:20,imp:1,shk:30,wv:160,sfx:'BLACK FLASH!'})],'#ff8fb0'],
['BAKUGO','#ffb21f','#fff0b0','#5a3a00','dots',6,'Howitzer Impact','Explosive spinning blasts with fiery shockwaves',[SK('blast',.6,.4,{dmg:11,hits:3,gap:.1,col:'#ff9a1f',kb:250,shk:20,sfx:'BOOM!'})],'#e8d07a'],
['ALLMIGHT','#2f6bd9','#ffe27a','#0a1f5a','star',1,'United States of Smash','A smash barrage, then one heroic final punch',[{t:'buff',st:{shield:.4,rage:2}},SK('flurry',.6,.2,{dmg:5,hits:8,gap:.05,col:'#ffe27a',kb:70,sfx:'SMASH!'}),SK('punch',.7,.7,{dmg:28,kb:900,col:'#ffe27a',w:24,imp:1,shk:34,wv:240,sfx:'UNITED STATES OF SMASH!'})],'#ffe27a','ALL MIGHT'],
['MIKASA','#c8302a','#f3e6d8','#2a0a0a','cross',1,'Nape Strike','ODM gear spin carves through the nape',[{t:'buff',st:{haste:2}},SK('cut',.6,.7,{dmg:30,col:'#dfe9f5',imp:1,kb:300,shk:24,sfx:'NAPE STRIKE!'})],'#14101a'],
['BROLY','#2fc46a','#d4ffe0','#063d1a','rays',1,'Eraser Cannon','Legendary Super Saiyan fires a huge green blast',[{t:'buff',st:{rage:3}},SK('beam',.9,.6,{dmg:36,kb:500,col:'#7dff9a',w:52,shk:34,wv:200,sfx:'ERASER CANNON!'})],'#d8ffb0'],
['NEJI','#cfd6ee','#ffffff','#2a2f55','target',1,'Eight Trigrams 64 Palms','Strikes every chakra point in a blur of palms',[{t:'buff',st:{shield:.4}},SK('flurry',.7,.15,{dmg:4,hits:16,gap:.04,col:'#9fd0ff',kb:40,fx:{slow:1},sfx:'64 PALMS!'})],'#3a2a22'],
['MADARA','#5a2a7a','#d9b8ff','#150820','moon',1,'Tengai Shinsei','Calls a giant meteor down from the sky',[{t:'buff',st:{shield:.6}},SK('meteor',1,.8,{dmg:36,kb:500,col:'#ff8a3d',imp:1,shk:34,wv:240,sfx:'TENGAI SHINSEI!'})],'#14081c'],
['ASTA','#2a2a2a','#e8e8e8','#050505','cross',1,'Black Divider','An anti-magic demon-slayer slash cuts through all',[{t:'buff',st:{rage:2.5}},SK('cres',.6,.75,{dmg:34,r:60,col:'#dcdcdc',kb:300,shk:26,wv:150,sfx:'BLACK DIVIDER!'})],'#e8e8e8'],
['BEERUS','#9a6bd9','#e8d4ff','#2a1450','moon',1,'Hakai','Destruction: a violet sphere erases everything',[SK('orb',.9,.8,{dmg:38,kb:300,r:34,col:'#b04aff',core:'#fff',shk:30,wv:220,sfx:'HAKAI!'})],'#9a6bd9']
].forEach(a=>{D.push({name:a[0],main:a[1],light:a[2],dark:a[3],motif:a[4],k:a[5],pn:a[6],desc:a[7],ab:a[8],hair:a[9],disp:a[10]||a[0]});STAT[a[0]]=[118,1,1,1,1]});
const NF={
ALLMIGHT:FM('ONE FOR ALL 100% ALL MIGHT','#ffd23f','#fff8d0','#7a2a00','star','United States of Smash','PLUS ULTRA!','Full-power Smash that shakes the whole arena',[{t:'buff',st:{haste:3,rage:4,shield:.5}},SK('punch',.9,.7,{dmg:52,kb:1500,col:'#ffd23f',w:30,imp:1,shk:44,wv:320,sfx:'PLUS ULTRA!'})]),
BROLY:FM('LEGENDARY SUPER SAIYAN BROLY','#7dff3a','#eaffc8','#1a4d00','rays','Gigantic Roar','LEGENDARY SUPER SAIYAN!','Berserk aura and a colossal green blast',[{t:'buff',st:{rage:5,shield:.6}},SK('beam',.9,.55,{dmg:54,kb:700,col:'#9aff4a',w:70,shk:40,wv:260,sfx:'GIGANTIC ROAR!'})]),
MADARA:FM('SAGE OF SIX PATHS MADARA','#f0e8ff','#ffffff','#3a2a6a','moon','Truth-Seeking Orbs','SIX PATHS SAGE!','Truth-Seeking Orbs, then a gravity crush',[{t:'buff',st:{shield:1,haste:2}},SK('flurry',.5,.2,{dmg:6,hits:8,gap:.06,col:'#cfd0ff',kb:40,sfx:'TRUTH-SEEKERS!'}),SK('vortex',.8,.7,{dmg:30,r:70,pull:1,col:'#b8a8ff',fx:{slow:1.5},shk:24,wv:180})]),
ASTA:FM('DEVIL UNION ASTA','#1a1a22','#ff3355','#000000','cross','Black Meteorite','DEVIL UNION!','Demon power: a black meteor slash',[{t:'buff',st:{rage:5,haste:2}},SK('slam',.8,.7,{dmg:48,kb:600,r:46,col:'#ff3355',shk:34,wv:240,sfx:'BLACK METEORITE!'})])};
Object.assign(F2,NF);
D.forEach(t=>{const f=NF[t.name];if(f){f.disp=f.name;t.f2=f;t.desc+='. When beaten, revives as '+f.disp+'.'}});
const EXT=`GOKU|Spirit Bomb|sphere3d|#7fc8ff|b
IGNIS|Iron Fist Meteor|meteor3d|#ff6a1f|b
GLACIO|Ice Make: Floor|pillars3d|#bfefff|f
BLITZ|Yo-Yo Rotation|saw|#2bffe0|s
NULL|Cursed Technique: Blue|blackhole3d|#4d8dff|w
ATLAS|Manchester Smash|meteor3d|#3fe06a|s
MIMIC|Wheel of Dharma|gyro|#ffd24a|w
ZEPHYR|Flying Thunder Rasengan|sphere3d|#ffe14d|s
AKUMA|Ashura Senku|tunnel|#ff3030|-
NYX|Dragonslayer Slam|pillars3d|#c8c8d8|-
CHAOS|Sand Prison Cube|cube|#d9a45b|s
VALKYRIE|Purgatory Armor|gyro|#ff6a8a|s
HOLLOW|Hollow Cero|tunnel|#ff3355|-
REAPER|Hell Blaze|blackhole3d|#ff3a2a|b
LUFFY|Elephant Gun|meteor3d|#ff5050|s
AQUA|Water Slicer|saw|#40d9ff|w
TESLA|Raigo Thunder Drums|sphere3d|#ffe066|s
GRAVI|Chibaku Tensei|blackhole3d|#a78bff|w
TOXIN|Hundred Puppets|cube|#c6ff4a|p
PHANTOM|Shunko|tunnel|#b07bff|s
BOMBER|C4 Karura|sphere3d|#ffa733|b
PRISM|Yata no Kagami|tunnel|#fff0a0|s
TITAN|Rumbling|pillars3d|#a8855f|s
COMET|Jajanken: Scissors|saw|#ffe066|-
SAITAMA|Table Flip|cube|#ffd23f|s
RASEN|Rasenshuriken|saw|#6fd0ff|-
CROW|Tsukuyomi|tunnel|#c01040|s
SPIRAL|Lagann Impact|tunnel|#00e6c0|s
DUELIST|Horizontal Square|cube|#9fb4ff|-
SPIRIT|Rei Gun Burst|sphere3d|#7dffd0|-
ZENITH|Thunder Sixfold|tunnel|#fff59d|s
BLOOM|Thousand Blades|gyro|#ffc2dc|-
COSMO|Athena Exclamation|sphere3d|#ffe27a|-
SERAPH|Regulus Judgement|pillars3d|#ffe9a0|s
KITSUNE|Rose Whip|gyro|#ff5a5a|p
GALE|Sky Dragon Wing|tunnel|#d6fff9|w
MAGMA|Ryusei Kazan|meteor3d|#ff6a2a|b
FANG|Garoga|tunnel|#e8f0ff|-
RONIN|Kuzuryusen|gyro|#ff4d6d|-
GOLEM|Stone Fortress|cube|#c8a878|s
VEGETA|Big Bang Attack|sphere3d|#ffe066|b
TANJIRO|Sun Halo Dragon|saw|#ff6a2a|b
LEVI|Thunder Spear|meteor3d|#dfe9f5|-
MEGUMIN|Lightning of Judgment|pillars3d|#ff5a8a|s
SUKUNA|Fuga|tunnel|#ff3355|b
KAKASHI|Kamui|blackhole3d|#9a6bff|w
ESCANOR|Pride Flare|sphere3d|#ffcc33|b
EDWARD|Alchemic Pillars|pillars3d|#d4a35a|s
JOTARO|Time Stop|tunnel|#6b8cff|s
DIO|Road Roller|meteor3d|#ffd84a|s
SASUKE|Susanoo Arrow|gyro|#9a8bff|s
ZORO|Asura Nine-Sword|gyro|#7dffa0|-
KENSHIRO|Hokuto Zankaiken|tunnel|#9ad8ff|-
GILGAMESH|Ea|blackhole3d|#ffd24a|w
RENGOKU|Rising Scorching Sun|sphere3d|#ff6a1f|b
FRIEZA|Supernova|sphere3d|#ff4a8a|b
SABER|Excalibur Morgan|blackhole3d|#7a3aff|w`,DM={cube:30,sphere3d:34,tunnel:28,meteor3d:36,saw:30,pillars3d:32,gyro:28,blackhole3d:26},FXM={s:{stun:.9},b:{burn:4},f:{freeze:1.3},w:{slow:2.5},p:{poison:4}};
(EXT+NEWEX).split('\n').forEach(l=>{const a=l.split('|'),t=D.find(x=>x.name===a[0]);if(t)t.ex={nm:a[1],...SK(a[2],1.1,.72,{dmg:DM[a[2]],kb:300,col:a[3],fx:FXM[a[4]],shk:28,wv:160,sfx:a[1].toUpperCase()+'!',pull:a[2]==='blackhole3d'?1:0})}});
const CN={GLACIO:['Ice-Make: Lance','A volley of ice spears fly out and freeze'],AQUA:['Water Nebula','Whirling water traps and slices the rival','nebula'],GRAVI:['Bansho Tennin','Pulls the rival in with gravity'],TOXIN:['Hiruko Poison Tail','Poisoned needles from the puppet tail slow the rival'],BOMBER:['C1: Explosive Clay','Palm blasts, then clay spiders become mines'],PRISM:['Yasakani no Magatama','Seven light beams converge'],TITAN:['Attack Titan','Transforms huge, then punches','punch'],TESLA:['El Thor','Sky lightning always finds you'],MIMIC:['Sword of Extermination','Slashes, then adapts behind a shield'],SERAPH:['Urano Metria','Celestial light falls and stuns'],GALE:['Sky Dragon\u2019s Roar','A roaring tornado batters and slows'],MAGMA:['Dai Funka','Magma fists rain down and burn'],GOLEM:['Armored Titan Charge','Two giant armored punches'],PHANTOM:['Shunpo','Flash-steps behind the rival and strikes'],BLOOM:['Senbonzakura','A thousand blades converge']},
EXN={KITSUNE:['Death Tree','pillars3d'],IGNIS:['Fire Dragon\u2019s Iron Fist'],LEVI:['Ackerman Awakening'],MEGUMIN:['Explosion Magic','tunnel'],NYX:['Beast of Darkness'],ZEPHYR:['Flying Raijin: Round Slash']};
D.forEach(t=>{const c=CN[t.name];if(c){t.pn=c[0];t.desc=c[1]+(t.f2?'. When beaten, revives as '+t.f2.disp+'.':'');const a=t.ab.find(x=>x.t==='strike');if(a){a.sfx=c[0].toUpperCase()+'!';if(c[2])a.sty=c[2]}}const e=EXN[t.name];if(e&&t.ex){t.ex.nm=e[0];t.ex.sfx=e[0].toUpperCase()+'!';if(e[1])t.ex.sty=e[1]}});
D.forEach(t=>{if(t.f2&&t.ex)t.f2.ex={...t.ex,dmg:Math.round(t.ex.dmg*1.2)}});
const TGT=26,tot=ab=>ab.reduce((s,a)=>s+(a.dmg?a.dmg*(a.hits||1)*(a.t==='shot'?(a.n||1)*.6:a.t==='mines'?(a.n||1)*.5:1):0),0);
D.forEach(t=>{for(const L of[t,t.f2])if(L){const T=tot(L.ab);if(T>0){const k=Math.max(.55,Math.min(1.6,TGT*(L===t?1:1.3)/T));L.ab.forEach(a=>{if(a.dmg)a.dmg=Math.round(a.dmg*k*10)/10})}}});
const MODES=[
{n:'Classic',d:'Even duel. Sudden death after 40 seconds.',spd:1.12,dmg:1,cd:4.4},
{n:'Blitz',d:'Faster balls, double damage, quicker powers. Sudden death at 30s.',spd:1.35,dmg:2,cd:2.6,sdt:30},
{n:'Giant',d:'P1 is a slow tank, P2 a small fast striker. Sudden death at 50s.',spd:1.12,dmg:1,cd:4.4,giant:1,sdt:50},
{n:'Gauntlet',d:'Beat 5 rivals that get tougher. Round 5 is a boss. Heal 30 between rounds.',spd:1.05,dmg:1,cd:4.2,gaunt:1,sdt:55},
{n:'Roulette',d:'Every power cast is a random ball’s power.',spd:1.12,dmg:1,cd:3,roul:1},
{n:'Meteor',d:'Meteors rain down and hit both balls. Dodge or tank.',spd:1.12,dmg:1,cd:4.4,storm:1},
{n:'Overdrive',d:'60 HP, super fast, powers every 2.4s. Brutal.',spd:1.25,dmg:1.5,cd:2.4,hp:60,sdt:25},
{n:'Chaos',d:'Random powers and falling meteors at once. Sudden death at 35s.',spd:1.2,dmg:1.25,cd:2.8,roul:1,storm:1,sdt:35},
{n:'Giant Rush',d:'Giant tank vs. tiny striker, with fast powers.',spd:1.2,dmg:1.2,cd:3,giant:1,sdt:45}];
const ST=['burn','poison','freeze','stun','slow','haste','rage','shield','reflect','regen','lifesteal','grow'];
const SC={burn:'#ff8a3d',poison:'#a5e83a',freeze:'#bfefff',stun:'#ffe680',slow:'#ffb3d6',haste:'#fff',rage:'#ff3030',shield:'#ffffff',reflect:'#4dff88',regen:'#4dffc0',lifesteal:'#ff77b8',grow:'#d8c7a8'};


const HS_={GOKU:'sai',IGNIS:'spk',GLACIO:'spk',BLITZ:'spk',NULL:'spk',ATLAS:'spk',ZEPHYR:'spk',AKUMA:'lng',NYX:'spk',CHAOS:'bob',VALKYRIE:'lng',HOLLOW:'spk',REAPER:'spk',LUFFY:'bob',AQUA:'lng',GRAVI:'spk',TOXIN:'bob',PHANTOM:'lng',BOMBER:'lng',PRISM:'bob',TITAN:'bob',COMET:'spk',RASEN:'spk',CROW:'lng',SPIRAL:'spk',DUELIST:'swp',SPIRIT:'swp',ZENITH:'swp',BLOOM:'lng',COSMO:'spk',SERAPH:'lng',KITSUNE:'lng',GALE:'lng',MAGMA:'bob',FANG:'spk',RONIN:'lng',GOLEM:'bob',VEGETA:'sai',TANJIRO:'bob',LEVI:'swp',MEGUMIN:'bob',SUKUNA:'spk',KAKASHI:'spk',ESCANOR:'swp',EDWARD:'lng',DIO:'swp',SASUKE:'spk',ZORO:'spk',KENSHIRO:'spk',GILGAMESH:'sai',RENGOKU:'spk',SABER:'swp',ACE:'bob',TOJI:'bob',ITADORI:'spk',BAKUGO:'spk',ALLMIGHT:'sai',MIKASA:'bob',BROLY:'sai',NEJI:'lng',MADARA:'lng',ASTA:'spk'};
[['LEE','#2f9a3a','#e8ffd8','#0f3a14','star',1,'Primary Lotus','Taijutsu combo: a blur of kicks and punches',[{t:'buff',st:{haste:2}},SK('flurry',.7,.2,{dmg:5,hits:10,gap:.05,hop:1,col:'#9affb0',kb:60,sfx:'PRIMARY LOTUS!'})],'#14141c','ROCK LEE','#f0c090','#2f9a3a','bob'],
['TOSHIRO','#9fd8ff','#f2faff','#14406a','shard',1,'Ryusenka','Hyorinmaru\u2019s ice dragon coils in and freezes',[SK('dragon',.8,.8,{dmg:30,kb:200,col:'#bfefff',alt:'#ffffff',fx:{freeze:1.4},wv:120,sfx:'RYUSENKA!'})],'#f2f4ff','TOSHIRO','#f7d9c0','#1c1c26','spk'],
['SANJI','#3a3a4a','#ffd84a','#05050a','dots',1,'Diable Jambe','Kicks heated white-hot, a blazing kick barrage',[{t:'buff',st:{haste:2}},SK('flurry',.7,.2,{dmg:6,hits:9,gap:.06,hop:1,col:'#ff8a2a',fx:{burn:4},kb:70,sfx:'DIABLE JAMBE!'})],'#f2d86a','SANJI','#f7d9c0','#1a1a22','swp'],
['GIYU','#2a4aa0','#9fd4ff','#0a1a40','waves',1,'Water Surface Slash','A smooth Water Breathing slash that slows',[SK('cres',.5,.75,{dmg:28,r:44,col:'#4aa8ff',kb:200,fx:{slow:1},shk:16,wv:110,sfx:'WATER SURFACE SLASH!'})],'#14141c','GIYU','#f7d9c0','#1a1a22','bob'],
['YUTA','#e8ecf5','#ff6a8a','#2a2a44','star',1,'Pure Love Beam','Rika\u2019s beam of pure love',[{t:'buff',st:{shield:.5}},SK('beam',.8,.55,{dmg:34,kb:400,col:'#ff6a9a',w:40,shk:26,wv:180,sfx:'PURE LOVE BEAM!'})],'#14141c','YUTA','#f7d9c0','#e8ecf5','swp'],
['MEGUMI','#2a3a6a','#8ab0ff','#080c20','target',1,'Divine Dogs','Shadow hounds hunt the rival down',[sh({n:2,spread:.2,spd:560,r:12,dmg:12,home:4,shp:'dart'},'#cfd6ff')],'#14141c','MEGUMI','#f7d9c0','#1a2a4a','spk'],
['SHOTO','#6ac8ff','#ff6a3d','#1a2a40','shard',1,'Heaven-Piercing Ice Wall','Ice wall rises, then Prominence Burn flares',[SK('spikes',.55,.5,{dmg:16,col:'#bfefff',fx:{freeze:1.6},shk:12,wv:100,sfx:'ICE WALL!'}),SK('blast',.5,.4,{dmg:12,hits:3,gap:.1,col:'#ff6a2a',kb:200,shk:14,sfx:'PROMINENCE BURN!'})],'#f4f4f8','SHOTO','#f7d9c0','#3a4a6a','swp'],
['AKAZA','#ff9ab0','#7ad8ff','#4a1a30','star',1,'Compass Needle','Destructive Death: a blue compass and brutal punches',[SK('blast',.5,.4,{dmg:14,hits:3,gap:.09,col:'#7ad8ff',kb:300,shk:16,sfx:'COMPASS NEEDLE!'})],'#ff9ab0','AKAZA','#e8d4e0','#e8e8f0','bob']
].forEach(a=>{D.push({name:a[0],main:a[1],light:a[2],dark:a[3],motif:a[4],k:a[5],pn:a[6],desc:a[7],ab:a[8],hair:a[9],disp:a[10],skin:a[11],out:a[12]});STAT[a[0]]=[118,1,1,1,1];HS_[a[0]]=a[13]});
