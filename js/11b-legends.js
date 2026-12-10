/* ===== v10.1 LEGENDS: 8 new fighters (3 MYTHIC spin-exclusive, 3 OP, 2 EPIC) =====
   Roster row: [name,main,light,dark,motif,k,special,ultimate,hair,skin,outline,eye,hairstyle-src,0,form[name,main,light,hair,eye,shout],gem,coin] */
const LEGENDS=[
['CHRONOS','#6a4aa0','#d8c8ff','#1a1030','target',8,'Time Skip','Time Cage','#15151f','#b8a8c4','#2a1a40','#ffe040','MADARA',0,['HIT \u00b7 PURE PROGRESSION','#40e0ff','#d8ffff','#ffffff','#fff060','PURE PROGRESSION!'],0,0],
['ASTRAEA','#e8b830','#fff4c0','#4a3000','star',12,'Lightning Bolt','Lightning Plasma','#f0c860','#f8e4d4','#8a5a10','#40a0ff','NEJI',0,['AIOLIA \u00b7 CHRYSAOR LEO','#fff0a0','#ffffff','#ffffff','#ff90ff','SEVENTH SENSE!'],0,0],
['ECLIPSE','#e04a1a','#ffb060','#2a0a05','flame',3,'Hellflame Vortex','Prominence Burn','#e03010','#f0c8a8','#401008','#40c0ff','GOKU',0,['ENDEAVOR \u00b7 PROMINENCE BURN','#40c0ff','#d0f0ff','#80e0ff','#ffffff','PROMINENCE BURN!'],0,0],
['DRAKON','#c02020','#ff9a7a','#3a0808','claws',5,'Dragon King\u2019s Charge','Fire Dragon King\u2019s Roar','#e8c040','#d8a880','#7a1010','#ffd020','ZORO',0,['IGNEEL \u00b7 FIRE DRAGON KING','#ffc030','#fff0b0','#ff4020','#ff2020','FIRE DRAGON KING!'],250,5000],
['SPECTRA','#5a78b8','#e0ecff','#14204a','sword',9,'Wooden Sword Counter','Shiroyasha Rush','#ffffff','#f4e8e0','#2a3a7a','#d04040','SASUKE',0,['GINTOKI \u00b7 SHIROYASHA','#8ab0ff','#ffffff','#ffffff','#ff6060','SHIROYASHA!'],270,5400],
['TEMPEST','#3a8aff','#c8f0ff','#0a1a5a','bolt',6,'Lightning Dragon\u2019s Roar','Raging Bolt','#f8f060','#f0d0b0','#2a4aaa','#fff060','GILGAMESH',0,['LAXUS \u00b7 LIGHTNING DRAGON MODE','#fff060','#ffffff','#ffffff','#60e0ff','LIGHTNING DRAGON MODE!'],300,6000],
['SOLARA','#ffb030','#fff4c0','#5a3000','rays',4,'Santen Kesshun','Koten Zanshun','#ff6a30','#f6d8b8','#c07010','#ff8020','JOTARO',0,['ORIHIME \u00b7 SHUN SHUN RIKKA','#ffe860','#ffffff','#fff8c0','#ffffff','SHUN SHUN RIKKA!'],0,0],
['MAELSTROM','#2a7ad0','#a8e0ff','#06204a','waves',7,'Water Shark Bomb','Water Prison','#1a2a50','#7aa8d8','#144a90','#f0f0ff','LEE',0,['KISAME \u00b7 SHARKSKIN','#40a0ff','#ffffff','#a0d0ff','#ffffff','SAMEHADA!'],0,0]];
const LGV={CHRONOS:['gold','psy'],ASTRAEA:['gold','ki'],ECLIPSE:['dark','fire'],DRAKON:['fire','fist'],SPECTRA:['blade','blade'],TEMPEST:['elec','elec'],SOLARA:['gold','fire'],MAELSTROM:['water','water']};
const LGQ={CHRONOS:'Time is mine to skip. Yours to lose.',ASTRAEA:'My fists move at the speed of light.',ECLIPSE:'I will stand at the top, no matter the cost.',DRAKON:'A dragon\u2019s fire burns away everything.',SPECTRA:'The sword I swing protects what I care about.',TEMPEST:'Thunder answers only to me.',SOLARA:'I will protect everyone with my power.',MAELSTROM:'The sea drags every prey into its depths.'};
/* real anime display names (internal ids stay the same so saves keep working) */
const LGD={CHRONOS:'HIT',ASTRAEA:'AIOLIA',ECLIPSE:'ENDEAVOR',DRAKON:'IGNEEL',SPECTRA:'GINTOKI',TEMPEST:'LAXUS',SOLARA:'ORIHIME',MAELSTROM:'KISAME'};
Object.assign(BBK,{
CHRONOS:{hp:1.2,dm:1.2,sp:1.2,df:1,r:28,ar:5,rl:'Time Assassin',tr:'M',py:'M',pc:0,pg:0,pw:2.7,
 s:{k:'stop',nm:'Time Skip',c:'#ffd84a',dur:1.4,hits:6,fd:2,vis:'sl',tint:'#3a2a0a',d:10.5,rg:[0,560]},
 u:{k:'seq',seq:[{k:'stop',nm:'Time Cage',c:'#ffe89a',dur:1.2,hits:0,fd:0,vis:'ring',tint:'#2a2410',d:0},{k:'flurry',nm:'',c:'#ffd84a',t:1.2,n:14,gap:.07,rng:110,kb:140,ld:2.4,lkb:900,d:8}],nm:'Time Cage',c:'#ffe89a',rg:[0,560]},
 em:100,er:26,ep:1.4,eh:3.2,sx:30,ux:70,tx:66},
ASTRAEA:{hp:1.25,dm:1.38,sp:1.1,df:1,r:29,ar:3,rl:'Golden Saint',tr:'M',py:'M',pc:0,pg:0,pw:2.6,
 s:{k:'rain',nm:'Lightning Bolt',c:'#fff2a0',n:20,gap:.06,area:340,sp:800,r:11,kb:150,br:60,d:11.5,rg:[80,560]},
 u:{k:'flurry',nm:'Lightning Plasma',c:'#fff6c0',n:16,gap:.05,rng:130,ld:2,kb:90,lkb:750,spin:1,d:19.4,fx:{bn:4,bc:'#ffe066'},rg:[0,190]},
 em:105,er:25,ep:1.2,eh:3,sx:29,ux:78,tx:68},
ECLIPSE:{hp:1.5,dm:1.4,sp:1,df:.95,r:32,ar:1,rl:'Flame Hero',tr:'M',py:'M',pc:0,pg:0,pw:2.8,
 s:{k:'well',nm:'Hellflame Vortex',c:'#ff8a1f',at:'front',dur:.9,tick:.1,rad:280,pull:1000,kb:0,d:7,rg:[60,420]},
 u:{k:'seq',seq:[{k:'buff',nm:'Hellflame Aura',c:'#ffb040',dur:8,rage:1.3,arm:.3,d:0},{k:'blast',nm:'Prominence Burn',c:'#ffb040',t:.5,at:'self',rad:420,kb:1100,st:1,fx:{bn:5,bc:'#ff8a1f'},pil:1,d:165}],nm:'Prominence Burn',c:'#ffb040',rg:[0,360]},
 em:98,er:25,ep:1,eh:3,sx:32,ux:76,tx:70},
DRAKON:{hp:1.35,dm:1.08,sp:.95,df:.9,r:33,ar:1,rl:'Dragon King',tr:'OP',py:'OP',pc:0,pg:0,pw:2.3,
 s:{k:'dash',nm:'Dragon King\u2019s Charge',c:'#ff4a2a',sp:1300,dur:.45,kb:520,st:.6,fx:{bn:3,bc:'#ff5a2a'},d:100,rg:[80,420]},
 u:{k:'seq',seq:[{k:'leap',nm:'Fire Dragon King\u2019s Roar',c:'#ff7a2a',kb:900,st:.8,rad:240,d:110},{k:'beam',nm:'',c:'#ffb040',t:.9,ch:0,dur:.6,w:60,len:800,d:14}],nm:'Fire Dragon King\u2019s Roar',c:'#ff7a2a',rg:[100,420]},
 em:100,er:27,ep:.8,eh:2.9,sx:28,ux:74,tx:66},
SPECTRA:{hp:1.12,dm:1.34,sp:1.36,df:1,r:27,ar:2,rl:'Samurai',tr:'OP',py:'OP',pc:0,pg:0,pw:2.2,
 s:{k:'counter',nm:'Wooden Sword Counter',c:'#7affe0',dur:1,mult:2.6,kb:900,d:30,rg:[0,140]},
 u:{k:'rush',nm:'Shiroyasha Rush',c:'#a0fff0',n:12,gap:.07,kb:200,ld:2.6,lkb:900,tele:1,d:9,rg:[0,380]},
 em:96,er:27,ep:1.1,eh:3.4,sx:24,ux:70,tx:64},
TEMPEST:{hp:1.28,dm:1.45,sp:1.14,df:1,r:29,ar:0,rl:'Lightning Slayer',tr:'OP',py:'OP',pc:0,pg:0,pw:2.3,
 s:{k:'bolt',nm:'Lightning Dragon\u2019s Roar',c:'#8fe0ff',n:1,area:0,w:84,kb:480,st:.8,aim:1,dl:.3,d:42,rg:[0,700]},
 u:{k:'rain',nm:'Raging Bolt',c:'#9ae8ff',n:28,gap:.06,area:520,sp:900,r:12,kb:200,br:70,d:12.5,rg:[0,600]},
 em:102,er:26,ep:1.1,eh:3.1,sx:28,ux:76,tx:68},
SOLARA:{hp:1.52,dm:1.14,sp:.96,df:.86,r:30,ar:4,rl:'Healer',tr:'E',py:'E',pc:2800,pg:140,pw:1.4,
 s:{k:'buff',nm:'Santen Kesshun',c:'#ffe08a',dur:6,rage:1.15,haste:1.1,arm:.4,heal:.15,d:0,rg:[0,300]},
 u:{k:'dash',nm:'Koten Zanshun',c:'#ffd84a',sp:1350,dur:.4,kb:760,st:.6,d:216,fx:{bn:4,bc:'#ffd84a'},rg:[60,420]},
 em:104,er:24,ep:1.2,eh:3.2,sx:30,ux:74,tx:68},
MAELSTROM:{hp:1.2,dm:0.95,sp:1.04,df:1,r:29,ar:3,rl:'Swordsman',tr:'E',py:'E',pc:3400,pg:170,pw:1.45,
 s:{k:'pillar',nm:'Water Shark Bomb',c:'#6ad0ff',n:8,gap:.08,step:75,dir:'both',w:46,h:120,kb:430,st:.5,d:56,rg:[60,480]},
 u:{k:'seq',seq:[{k:'well',nm:'Water Prison',c:'#3a9aff',at:'front',dur:1.1,tick:.1,rad:300,pull:1100,kb:0,d:7},{k:'blast',nm:'',c:'#6ad0ff',t:1.1,at:'self',rad:260,kb:900,st:.8,pil:1,d:125}],nm:'Water Prison',c:'#3a9aff',rg:[0,400]},
 em:100,er:25,ep:1.1,eh:3,sx:27,ux:72,tx:67}});
