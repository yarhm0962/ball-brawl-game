/* ===== v12 ANIME LEGENDS: 10 new overpowered fighters, all from anime franchises =====
   4 MYTHIC (paid: bought in the Shop > Mythic tab with coins or gems, NOT on the Spin Wheel)
   6 OP     (paid: Shop > OP tab)
   The three spin-only Mythics (HIT, AIOLIA, ENDEAVOR) are untouched and stay Daily-Spin exclusive.
   Row: [name,main,light,dark,motif,k,special,ultimate,hair,skin,outline,eye,hairstyle-src,0,form[name,main,light,hair,eye,shout],gem,coin] */
LEGENDS.push(
['WHIS','#8f86ee','#eae6ff','#241a58','star',9,'Angelic Rush','Heavenly Stillness','#f4f4ff','#b9c6f2','#3a2a8a','#ffd84a','DIO',0,['WHIS \u00b7 ANGELIC MASTERY','#dfe8ff','#ffffff','#e8f0ff','#d8f4ff','ANGELIC MASTERY!'],900,18000],
['YHWACH','#e6e6f2','#ffffff','#14142a','feather',6,'Heilig Pfeil Volley','The Almighty','#12121c','#e8d2bc','#3a2a5a','#c8a0ff','NEJI',0,['YHWACH \u00b7 THE ALMIGHTY','#ffffff','#e8e0ff','#ffffff','#a060ff','THE ALMIGHTY!'],800,16000],
['JINWOO','#1c1c42','#9a6aff','#05050f','swirl',5,'Dagger Dance','Arise: Shadow Monarch','#0a0a14','#f0d6bc','#2a1a5a','#9a50ff','SASUKE',0,['JIN-WOO \u00b7 SHADOW MONARCH','#0a0a1e','#c09aff','#1a0a3a','#d070ff','ARISE!'],750,15000],
['AINZ','#2c1a42','#dcb4ff','#0a0512','target',7,'Grasp Heart','Fallen Down','#e8e4d0','#e8e4d0','#4a2a6a','#ff3030','SAITAMA','halo',['AINZ \u00b7 SUPREME BEING','#120820','#ff9aff','#e8e4d0','#ff2020','SUPREME BEING!'],1000,20000],
['GIORNO','#e2b232','#fff4c4','#4a3008','star',8,'Life Shot Barrage','Return to Zero','#f4d868','#f6e2ca','#7a5410','#5ac078','DIO',0,['GIORNO \u00b7 GOLD EXPERIENCE REQUIEM','#ffe880','#ffffff','#fff0a0','#ff80ff','REQUIEM!'],300,6000],
['ACCELERATOR','#e8e8f4','#ffffff','#1e1e32','wing',3,'Vector Reflection','Plasma Storm','#f6f6fa','#f0e6e6','#3a2a3a','#ff2438','AIZEN',0,['ACCELERATOR \u00b7 BLACK WINGS','#12121e','#ff3a5a','#ffffff','#ff2040','BLACK WINGS!'],330,6800],
['MERUEM','#6a4a8a','#eadcff','#1a1030','wing',2,'Royal Wing Flash','Perfect Being','#f2f0fa','#b8a8cc','#2a1a40','#ffd84a','NEJI','antenna',['MERUEM \u00b7 PERFECT BEING','#2a1440','#d8a0ff','#ffffff','#ff4a4a','PERFECT BEING!'],1600,32000],
['MUZAN','#8a0a1e','#ffb4bc','#1a0206','claws',5,'Blood Whip Lash','Tendril Annihilation','#0a0a10','#efe0e0','#3a0a14','#ff2030','AIZEN',0,['MUZAN \u00b7 KING OF DEMONS','#1a0208','#ff2a44','#0a0a10','#ff2030','KING OF DEMONS!'],1700,34000],
['KAGUYA','#e6e0f4','#ffffff','#3a3260','moon',3,'Gravity Seal','Infinite Tsukuyomi','#1a1224','#f6f2f8','#6a5aa0','#c8a0ff','NEJI','horns',['KAGUYA \u00b7 GODDESS OF CHAKRA','#fff4dc','#ffffff','#ffffff','#ff80e0','GODDESS OF CHAKRA!'],1700,34000],
['MADOKA','#ff9ac8','#fff0f8','#7a2a5a','star',0,'Purification Arrows','Law of Cycles','#ff8ac0','#f8dcc8','#8a2a5a','#ff6aa8','JOTARO','halo',['MADOKA \u00b7 ULTIMATE MADOKA','#fff0f8','#ffd0ea','#ffb0d8','#ffd84a','ULTIMATE MADOKA!'],1800,36000],
['GAROU','#262a44','#e6eeff','#080a18','waves',4,'Water Stream Rock Smashing Fist','Roaring Aura Sky Ripping Fist','#e9f1ff','#f0cdb4','#2a1a3a','#ffffff','SASUKE',0,['COSMIC GAROU','#0a0618','#e8d8ff','#120a22','#ffffff','COSMIC FEAR MODE!'],1800,36000],
);
/* names shown in menus / HUD (internal ids stay short) */
Object.assign(LGD,{JINWOO:'SUNG JIN-WOO',AINZ:'AINZ OOAL GOWN',GIORNO:'GIORNO GIOVANNA',MERUEM:'MERUEM',MUZAN:'MUZAN KIBUTSUJI',KAGUYA:'KAGUYA OTSUTSUKI',MADOKA:'MADOKA KANAME',GAROU:'GAROU'});
Object.assign(LGV,{GAROU:['water','void'],MERUEM:['psy','void'],MUZAN:['blade','dark'],KAGUYA:['void','ki'],MADOKA:['ki','gold'],WHIS:['psy','void'],YHWACH:['gold','void'],JINWOO:['dark','dark'],AINZ:['void','psy'],GIORNO:['gold','gold'],ACCELERATOR:['psy','elec']});
Object.assign(LGQ,{GAROU:'Call me the Hero Hunter. I will become the ultimate monster.',MERUEM:'I am the king. This world is my board.',MUZAN:'I am perfection. Every demon kneels to me.',KAGUYA:'Return to the one who gave you life.',MADOKA:'I will end every despair, for everyone.',WHIS:'Master the flow, and even a god will not touch you.',YHWACH:'I have seen the future. In it, you have already lost.',JINWOO:'Arise. Every shadow answers to me.',AINZ:'Bow before the supreme being of Nazarick.',GIORNO:'I have a dream. And you will not take it from me.',ACCELERATOR:'Every force that touches me is mine to turn around.'});
/* face marks / accessories */
ACC.AINZ='halo';KEEPACC.add('AINZ');
Object.assign(BBK,{
/* ---------- MYTHIC (paid) ---------- */
WHIS:{hp:1.9,dm:1.75,sp:1.22,df:1.04,r:29,ar:2,rl:'Angel Attendant',tr:'M',py:'M',pc:18000,pg:900,pw:2.9,
 s:{k:'tele',nm:'Angelic Rush',c:'#c8d0ff',kb:340,st:.7,ic:.35,hits:6,d:13,beh:1,rg:[0,560]},
 u:{k:'seq',seq:[{k:'stop',nm:'Heavenly Stillness',c:'#e0e8ff',dur:1.7,hits:9,fd:2.4,vis:'sl',tint:'#14183a',d:12},{k:'blast',nm:'',c:'#c8d0ff',t:1.8,at:'self',rad:320,kb:1000,st:1,pil:1,fx:{bn:3,bc:'#c8d0ff'},d:150}],nm:'Heavenly Stillness',c:'#e0e8ff',rg:[0,580]},
 em:108,er:30,ep:1.4,eh:3.6,sx:28,ux:72,tx:62},
YHWACH:{hp:2.0,dm:1.7,sp:1.0,df:1.1,r:32,ar:3,rl:'Quincy King',tr:'M',py:'M',pc:16000,pg:800,pw:2.9,
 s:{k:'rain',nm:'Heilig Pfeil Volley',c:'#e8f0ff',n:22,gap:.05,area:420,sp:900,r:11,kb:150,br:60,d:12.5,rg:[60,680]},
 u:{k:'seq',seq:[{k:'stop',nm:'The Almighty',c:'#ffffff',dur:1.8,hits:10,fd:2.5,vis:'ring',tint:'#1a1030',d:11},{k:'rain',nm:'',c:'#e8e0ff',t:1.9,n:9,gap:.06,area:200,sp:1000,r:12,kb:300,br:70,st:.4,d:26}],nm:'The Almighty',c:'#ffffff',rg:[0,700]},
 em:112,er:29,ep:1.3,eh:3.4,sx:30,ux:75,tx:64},
JINWOO:{hp:1.8,dm:1.8,sp:1.28,df:1.0,r:28,ar:5,rl:'Shadow Monarch',tr:'M',py:'M',pc:15000,pg:750,pw:2.9,
 s:{k:'tele',nm:'Dagger Dance',c:'#9a6aff',kb:300,st:.7,ic:.3,hits:8,d:11,beh:1,fx:{},rg:[0,520]},
 u:{k:'seq',seq:[{k:'buff',nm:'Arise: Shadow Monarch',c:'#a070ff',dur:10,rage:1.4,haste:1.15,arm:.3,d:0},{k:'rush',nm:'',c:'#8a5aff',t:.6,n:18,gap:.07,kb:200,ld:2.6,lkb:900,tele:1,d:10}],nm:'Arise: Shadow Monarch',c:'#a070ff',rg:[0,420]},
 em:104,er:28,ep:1.3,eh:3.6,sx:26,ux:70,tx:60},
AINZ:{hp:2.0,dm:1.72,sp:.96,df:1.12,r:31,ar:3,rl:'Supreme Overlord',tr:'M',py:'M',pc:20000,pg:1000,pw:3.0,
 s:{k:'bind',nm:'Grasp Heart',c:'#d8b0ff',dur:1.3,rng:620,kb:0,st:.9,d:95,rg:[0,620]},
 u:{k:'seq',seq:[{k:'bomb',nm:'Fallen Down',c:'#ffd0ff',mode:'drop',ch:1.0,r:84,sp:520,br:270,kb:1000,st:1,d:330},{k:'blast',nm:'',c:'#d8b0ff',t:1.4,at:'self',rad:340,kb:1000,st:.8,pil:1,d:120}],nm:'Fallen Down',c:'#ffd0ff',rg:[100,720]},
 em:114,er:27,ep:1.2,eh:3.3,sx:30,ux:76,tx:66},
MERUEM:{hp:1.9,dm:1.8,sp:1.26,df:1.02,r:30,ar:2,rl:'Speedster \u00b7 Chimera Ant King',tr:'M',py:'M',pc:32000,pg:1600,pw:3.0,
 s:{k:'tele',nm:'Royal Wing Flash',c:'#d8a8ff',kb:320,st:.7,ic:.3,hits:4,d:12,beh:1,big:1,rg:[0,560]},
 u:{k:'seq',seq:[{k:'stop',nm:'Perfect Being',c:'#e8c8ff',dur:1.3,hits:8,fd:2.2,vis:'ring',tint:'#1a0a2a',d:10},{k:'rush',nm:'',c:'#d8a8ff',t:1.4,n:14,gap:.07,kb:200,ld:2.6,lkb:900,tele:1,d:10},{k:'beam',nm:'Royal Cannon',c:'#ff80ff',t:2.5,ch:0,dur:.7,w:80,len:900,d:20}],nm:'Perfect Being',c:'#e8c8ff',rg:[0,600]},
 em:108,er:29,ep:1.3,eh:3.5,sx:27,ux:72,tx:64},
MUZAN:{hp:1.9,dm:1.72,sp:1.1,df:1.05,r:29,ar:5,rl:'Technician \u00b7 Demon Progenitor',tr:'M',py:'M',pc:34000,pg:1700,pw:3.0,
 s:{k:'stretch',nm:'Blood Whip Lash',c:'#ff2a44',len:380,w:34,kb:300,st:.4,n:3,gap:.1,fx:{bn:4,bc:'#ff2a44'},d:16,rg:[60,420]},
 u:{k:'seq',seq:[{k:'bind',nm:'Tendril Seizure',c:'#ff2a44',dur:1.2,rng:700,kb:0,st:0,d:9},{k:'pillar',nm:'',c:'#ff2a44',t:.1,n:8,gap:.07,step:50,dir:'foe',w:44,h:140,kb:500,st:.6,d:36},{k:'blast',nm:'Tendril Annihilation',c:'#ff2a44',t:1.2,dl:.1,at:'foe',rad:260,kb:1000,st:1,air:1,pil:1,d:110}],nm:'Tendril Annihilation',c:'#ff2a44',rg:[100,700]},
 em:106,er:28,ep:1.2,eh:3.4,sx:26,ux:70,tx:62},
KAGUYA:{hp:1.88,dm:1.78,sp:1.05,df:1.08,r:30,ar:3,rl:'Zoner \u00b7 Rabbit Goddess',tr:'M',py:'M',pc:34000,pg:1700,pw:3.0,
 s:{k:'well',nm:'Gravity Seal',c:'#c8a0ff',at:'foe',dur:1.2,tick:.12,rad:240,pull:900,kb:0,d:6,rg:[80,520]},
 u:{k:'seq',seq:[{k:'stop',nm:'Infinite Tsukuyomi',c:'#ff80c8',dur:1.5,hits:0,fd:0,vis:'ring',tint:'#2a1030',d:0},{k:'proj',nm:'Truth-Seeking Orbs',c:'#2a1a3a',t:1.5,n:9,spr:.5,hm:1,sp:520,r:22,kb:400,st:.5,ex:70,ring:1,d:30}],nm:'Infinite Tsukuyomi',c:'#ff80c8',rg:[0,700]},
 em:112,er:27,ep:1.2,eh:3.3,sx:28,ux:74,tx:66},
MADOKA:{hp:1.85,dm:1.85,sp:1.1,df:1.08,r:29,ar:0,rl:'Glass cannon \u00b7 Law of Cycles',tr:'M',py:'M',pc:36000,pg:1800,pw:3.1,
 s:{k:'proj',nm:'Purification Arrows',c:'#ffb0d8',n:5,spr:.2,sp:1100,r:12,pi:1,kb:240,st:.3,hm:1,d:20,rg:[120,640]},
 u:{k:'seq',seq:[{k:'buff',nm:'Law of Cycles',c:'#ffd0ea',dur:8,rage:1.3,haste:1.1,arm:.3,heal:.12,d:0},{k:'beam',nm:'Ultimate Arrow',c:'#ff9ac8',t:.5,ch:.8,dur:1,w:100,len:960,d:26}],nm:'Law of Cycles',c:'#ffd0ea',rg:[150,720]},
 em:110,er:28,ep:1.3,eh:3.4,sx:28,ux:74,tx:66},
GAROU:{hp:1.88,dm:1.84,sp:1.34,df:1.02,r:28,ar:5,rl:'Hero Hunter \u00b7 Flowing Water Fist',tr:'M',py:'M',pc:36000,pg:1800,pw:3.1,
 s:{k:'tele',nm:'Water Stream Rock Smashing Fist',c:'#5ab4ff',kb:520,st:.8,ic:.5,hits:3,d:20,beh:1,rg:[0,520]},
 u:{k:'seq',seq:[{k:'stop',nm:'Roaring Aura Sky Ripping Fist',c:'#9ad8ff',dur:1.2,hits:6,fd:2.2,vis:'ring',tint:'#0a1a3a',d:10},{k:'blast',nm:'',c:'#e8f6ff',t:1.3,at:'self',rad:300,kb:1000,st:1,pil:1,fx:{bn:2,bc:'#9ad8ff'},d:120}],nm:'Roaring Aura Sky Ripping Fist',c:'#9ad8ff',rg:[0,560]},
 em:108,er:30,ep:1.3,eh:3.5,sx:26,ux:70,tx:62},
/* ---------- OVERPOWERED (paid) ---------- */
GIORNO:{hp:1.4,dm:1.4,sp:1.12,df:1.02,r:28,ar:5,rl:'Life Giver',tr:'OP',py:'OP',pc:6000,pg:300,pw:2.3,
 s:{k:'flurry',nm:'Life Shot Barrage',c:'#ffd84a',t:.2,n:16,gap:.05,rng:105,kb:100,ld:2.3,lkb:760,d:6.8,rg:[0,300]},
 u:{k:'seq',seq:[{k:'stop',nm:'Return to Zero',c:'#fff0a0',dur:1.4,hits:0,fd:0,vis:'ring',tint:'#2a2410',d:0},{k:'flurry',nm:'',c:'#ffd84a',t:1.4,n:20,gap:.06,rng:115,kb:140,ld:2.9,lkb:900,d:9}],nm:'Return to Zero',c:'#fff0a0',rg:[0,560]},
 em:100,er:27,ep:1.1,eh:3.5,sx:25,ux:70,tx:62},
ACCELERATOR:{hp:1.35,dm:1.45,sp:1.05,df:.96,r:27,ar:4,rl:'Vector Controller',tr:'OP',py:'OP',pc:6800,pg:330,pw:2.4,
 s:{k:'counter',nm:'Vector Reflection',c:'#ff8aa0',dur:1.25,mult:3.3,kb:1000,d:34,rg:[0,150]},
 u:{k:'seq',seq:[{k:'buff',nm:'Black Wings',c:'#ff3a5a',dur:9,rage:1.3,haste:1.1,arm:.35,d:0},{k:'rain',nm:'Plasma Storm',c:'#ff6a8a',t:.5,n:28,gap:.06,area:540,sp:900,r:12,kb:200,br:70,d:12.5}],nm:'Plasma Storm',c:'#ff6a8a',rg:[0,620]},
 em:98,er:26,ep:1.0,eh:3.0,sx:24,ux:72,tx:64},
});
