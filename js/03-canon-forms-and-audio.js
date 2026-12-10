/* ===== CANON FORMS (revive when beaten) ===== */
{const NF={
PICCOLO:[FM('ORANGE PICCOLO','#ff8a1f','#ffd9a8','#5a2800','cross','Orange Piccolo','ORANGE PICCOLO!','Power surges, then a huge Special Beam Cannon',[{t:'buff',st:{rage:3,haste:3,shield:.5}},SK('sbc',.9,.6,{dmg:50,kb:450,col:'#ff8a1f',w:38,shk:34,wv:220,fx:{stun:.7},sfx:'SPECIAL BEAM CANNON!'})]),'PICCOLO \u00b7 ORANGE',{skin:'#ff9a3a',out:'#7a3aa8'}],
DIO:[FM('OVER HEAVEN DIO','#ffd84a','#fff6c0','#5a4a00','star','The World: Over Heaven','OVER HEAVEN!','Reality rewritten: a time-stopped fist barrage',[{t:'buff',st:{haste:4,rage:3}},SK('muda',.8,.2,{dmg:6,hits:16,gap:.04,hop:1,col:'#ffd84a',kb:60,sfx:'MUDA MUDA MUDA!'})]),'DIO \u00b7 OVER HEAVEN',{}],
MIKASA:[FM('ACKERMAN AWAKENING MIKASA','#d9d9e8','#ffffff','#2a2a44','sword','Ackerman Awakening','ACKERMAN POWER!','Power awakens: lightning-fast blade slashes',[{t:'buff',st:{haste:4,rage:2}},SK('flurry',.6,.15,{dmg:6,hits:10,gap:.05,hop:1,col:'#e8f0ff',kb:50,sfx:'SLASH!'})]),'MIKASA \u00b7 ACKERMAN',{}],
PHANTOM:[FM('SHUNKO YORUICHI','#ff9a2a','#ffe0a8','#5a2a00','bolt','Shunko','SHUNKO!','Lightning blazes off her back: a thunderous dash',[{t:'buff',st:{haste:4.5,shield:.4}},SK('shunpo',.6,.5,{dmg:44,col:'#ffcc33',kb:500,shk:30,sfx:'SHUNKO!'})]),'YORUICHI \u00b7 SHUNKO',{}],
BOMBER:[FM('C0 DEIDARA','#ffcc33','#fff0b0','#5a3a00','target','C0: Karura','C0!','Self-destruct: a colossal art explosion',[{t:'buff',st:{shield:.6}},SK('orb',.9,.8,{dmg:52,kb:900,r:50,col:'#ff9a2a',core:'#fff',shk:44,wv:300,fx:{burn:4},sfx:'ART IS AN EXPLOSION!'})]),'DEIDARA \u00b7 C0',{}],
AIZEN:[FM('HOGYOKU AIZEN','#d8a8ff','#ffffff','#3a1a5a','wing','Hogyoku Fusion','HOGYOKU!','Fused with the Hogyoku: overwhelming reiatsu',[{t:'buff',st:{rage:4,shield:.6}},SK('orb',1,.85,{dmg:50,kb:700,r:40,col:'#c06bff',core:'#fff',shk:38,wv:260,sfx:'HOGYOKU FUSION!'})]),'AIZEN \u00b7 HOGYOKU',{}],
TRUNKS:[FM('SUPER SAIYAN RAGE TRUNKS','#ffd23f','#fff3a0','#6b4a00','rays','Burning Attack','RAGE!','Super Saiyan rage: a huge Burning Attack',[{t:'buff',st:{rage:4,haste:2}},SK('beam',.95,.55,{dmg:52,kb:600,col:'#ffe066',w:50,shk:36,wv:230,sfx:'BURNING ATTACK!'})]),'TRUNKS \u00b7 SUPER SAIYAN',{}],
MOB:[FM('MOB 100%','#ff3a8a','#ffd0e8','#5a0a2a','star','100% Explosion','100%!!','Emotions peak: a psychic explosion',[{t:'buff',st:{rage:5,shield:.7}},SK('sphere3d',1,.8,{dmg:50,kb:800,col:'#ff3a8a',shk:40,wv:300,sfx:'100% EXPLOSION!'})]),'MOB \u00b7 100%',{}],
KITSUNE:[FM('YOKO KURAMA','#e8e8f0','#ffffff','#5a5a7a','moon','Spirit Fox: Rose Whip','YOKO KURAMA!','The silver fox spirit: a razor-sharp rose whip',[{t:'buff',st:{haste:3,shield:.5}},SK('flurry',.7,.2,{dmg:6,hits:12,gap:.07,col:'#e8e0ff',kb:60,fm:'whip',sfx:'ROSE WHIP LASH!'})]),'KURAMA \u00b7 YOKO',{}],
FANG:[FM('TWO-HEADED WOLF KIBA','#b0b8c8','#ffffff','#2a3040','claws','Garuga','TWO-HEADED WOLF!','Man-Beast Clone: a spinning double-fang tackle',[{t:'buff',st:{rage:3,haste:3}},SK('gatsuga',.8,.65,{dmg:46,kb:700,col:'#e8f0ff',shk:34,wv:220,sfx:'GARUGA!'})]),'KIBA \u00b7 TWO-HEADED WOLF',{}],
JOTARO:[FM('STAR PLATINUM: THE WORLD JOTARO','#6b8cff','#d0dcff','#0a1a5a','star','Star Platinum: The World','ZA WARUDO!','Time stops: a fist barrage in frozen time',[{t:'buff',st:{haste:4,shield:.6}},SK('ora',.8,.15,{dmg:6,hits:18,gap:.04,col:'#6b8cff',kb:60,fx:{stun:.6},sfx:'ORA ORA ORA!'})]),'JOTARO \u00b7 THE WORLD',{}],
GOHAN:[FM('BEAST GOHAN','#f0f0ff','#ffffff','#5a4a9a','rays','Beast Kamehameha','BEAST!','Beast awakens: a white-hot screaming beam',[{t:'buff',st:{rage:3,haste:3}},SK('kame',.95,.6,{dmg:54,kb:650,col:'#e8f0ff',w:52,shk:38,wv:230,sfx:'BEAST KAMEHAMEHA!'})]),'GOHAN \u00b7 BEAST',{skin:'#f5c9a0',out:'#6a3aa8',hair:'#eef0ff'}]};
for(const n in NF){const t=D.find(x=>x.name===n),[f,d,o]=NF[n];Object.assign(f,o);f.disp=d;F2[f.name]=f;t.f2=f;t.desc+='. When beaten, revives as '+d+'.';f.ex={...t.ex,dmg:Math.round(t.ex.dmg*1.2)}}}
const NFM={
LEE:FM('EIGHT GATES LEE','#ff5a3a','#ffd0c0','#4a0a00','star','Night Guy','GATE OF DEATH!','Eight Gates burst open, then a Night Guy blow',[{t:'buff',st:{haste:4,rage:4}},SK('punch',.8,.7,{dmg:52,kb:1500,col:'#ff4a2a',w:34,imp:1,shk:42,wv:300,sfx:'NIGHT GUY!'})]),
TOSHIRO:FM('BANKAI TOSHIRO','#bfefff','#ffffff','#0a3a5a','shard','Daiguren Hyorinmaru','BANKAI!','Ice wings and a giant ice dragon',[{t:'buff',st:{shield:.7,haste:3}},SK('dragon',.8,.8,{dmg:44,kb:300,col:'#bfefff',alt:'#ffffff',fx:{freeze:1.5},wv:150,sfx:'DAIGUREN HYORINMARU!'})]),
SANJI:FM('RAID SUIT SANJI','#2a8aff','#cfe6ff','#0a2a5a','bolt','Ifrit Jambe','RAID SUIT!','Raid Suit speed and a blazing Ifrit Jambe barrage',[{t:'buff',st:{haste:4,shield:.5}},SK('flurry',.6,.2,{dmg:6,hits:10,gap:.05,hop:1,col:'#ff6a2a',fx:{burn:5},kb:60,sfx:'IFRIT JAMBE!'})]),
GIYU:FM('DEMON SLAYER MARK GIYU','#2a6ad0','#cfe8ff','#0a1a40','waves','Constant Flux','MARK AWAKENED!','Marked Water Breathing whirls around the rival',[{t:'buff',st:{haste:3,regen:3}},SK('cres',.5,.7,{dmg:30,r:56,col:'#4aa8ff',kb:250,fx:{slow:1.5},shk:20,wv:140,sfx:'CONSTANT FLUX!'})]),
YUTA:FM('FULL RIKA YUTA','#ff6a8a','#ffe0e8','#4a0a1a','star','Rika Manifestation','RIKA!','Rika fully manifests and fires Pure Love',[{t:'buff',st:{shield:.8,rage:3}},SK('beam',.9,.6,{dmg:50,kb:600,col:'#ff6a9a',w:58,shk:38,wv:240,sfx:'PURE LOVE BEAM!'})]),
MEGUMI:FM('SHADOW GARDEN MEGUMI','#1a1a2a','#8ab0ff','#000000','target','Chimera Shadow Garden','DOMAIN EXPANSION!','A sea of shadow, then Max Elephant',[{t:'buff',st:{shield:.8}},SK('dome',.8,.7,{dmg:30,col:'#1a1a3a',fx:{stun:1.2},shk:22,wv:160,sfx:'CHIMERA SHADOW GARDEN!'}),SK('slam',.8,.7,{dmg:24,kb:500,r:44,col:'#3a3a6a',shk:26,sfx:'MAX ELEPHANT!'})])};
const NFD={'EIGHT GATES LEE':'LEE \u00b7 EIGHT GATES','BANKAI TOSHIRO':'TOSHIRO \u00b7 BANKAI','RAID SUIT SANJI':'SANJI \u00b7 RAID SUIT','DEMON SLAYER MARK GIYU':'GIYU \u00b7 MARK','FULL RIKA YUTA':'YUTA \u00b7 RIKA','SHADOW GARDEN MEGUMI':'MEGUMI \u00b7 DOMAIN'};
Object.assign(F2,NFM);D.forEach(t=>{const f=NFM[t.name];if(f){f.disp=NFD[f.name];t.f2=f;t.desc+='. When beaten, revives as '+f.disp+'.'}});
[['LEE','Hidden Lotus','tunnel','#9affb0','s'],['TOSHIRO','Sennen Hyoro','pillars3d','#bfefff','f'],['SANJI','Hell Memories','tunnel','#ff6a2a','b'],['GIYU','Dead Calm','gyro','#4aa8ff','w'],['YUTA','Cursed Speech: Don\u2019t Move','tunnel','#ff9ab0','s'],['MEGUMI','Max Elephant','pillars3d','#6a7aff','s'],['SHOTO','Flashfreeze Heatwave','sphere3d','#ff6a2a','b'],['AKAZA','Annihilation Type','meteor3d','#7ad8ff','-']].forEach(a=>{const t=D.find(x=>x.name===a[0]);t.ex={nm:a[1],...SK(a[2],1.1,.72,{dmg:DM[a[2]],kb:300,col:a[3],fx:FXM[a[4]],shk:28,wv:160,sfx:a[1].toUpperCase()+'!',pull:0})};if(t.f2)t.f2.ex={...t.ex,dmg:Math.round(t.ex.dmg*1.2)}});
{const B=(s)=>({t:'buff',st:s});
const NF3=[
['MIMIC','ADAPTED MAHORAGA','#e8e4c8','#fff8d0','#3a3626','target','Wheel of Dharma: Adapted','ADAPTATION COMPLETE!','Fully adapted, then a golden blade cleave',[B({shield:1.2,reflect:1.5}),SK('dharma',.7,.7,{dmg:44,kb:350,col:'#ffd24a',imp:1,shk:32,wv:220,sfx:'DIVINE SWORD OF EXTERMINATION!'})],'MAHORAGA \u00b7 ADAPTED'],
['AQUA','WATER BODY JUVIA','#40d9ff','#e6faff','#05406a','waves','Water Nebula: Flood','WATER BODY!','Turns to water: a crushing flood dragon',[B({regen:4,shield:.6}),SK('dragon',.8,.8,{dmg:38,kb:300,col:'#40d9ff',alt:'#e6faff',fx:{slow:2.5},wv:150,sfx:'WATER NEBULA!'})],'JUVIA \u00b7 WATER BODY'],
['GRAVI','ALL-PATHS PAIN','#ff9a3a','#ffe0b0','#2a1000','target','Almighty Push','ALL SIX PATHS!','Six Paths unite: Shinra Tensei, then Chibaku Tensei',[B({shield:.9,rage:3}),SK('slam',.7,.6,{dmg:30,kb:700,r:44,col:'#d9d0ff',shk:30,wv:220,sfx:'SHINRA TENSEI!'}),SK('vortex',.9,.8,{dmg:28,r:80,pull:1,col:'#a78bff',fx:{slow:1.5},shk:22,wv:180,sfx:'CHIBAKU TENSEI!'})],'PAIN \u00b7 ALL PATHS'],
['TOXIN','THIRD KAZEKAGE SASORI','#c8b040','#fff3b0','#4a3a10','cross','Iron Sand: Gathering','IRON SAND!','Kazekage puppet: a storm of iron sand needles',[B({shield:.8}),sh({n:10,ring:170,spd:520,r:7,dmg:7,home:5,shp:'dart',fx:{poison:4}},'#c6ff4a')],'SASORI \u00b7 KAZEKAGE'],
['PRISM','LOGIA LIGHT KIZARU','#fff3a0','#ffffff','#6b5a00','rays','Ama no Murakumo','LIGHT BODY!','Pure light: a lightspeed piercing beam',[B({haste:3.5}),SK('beam',.7,.4,{dmg:44,kb:300,col:'#ffe27a',w:28,shk:22,wv:160,sfx:'AMA NO MURAKUMO!'})],'KIZARU \u00b7 LIGHT BODY'],
['DUELIST','SPRIGGAN KIRITO','#2a2a44','#9fb4ff','#05050f','sword','Eclipse','ECLIPSE!','Twenty-seven blade strikes in a blur',[B({haste:3.5,shield:.5}),SK('xcut',.7,.2,{dmg:3,hits:27,gap:.03,col:'#9fb4ff',kb:30,sfx:'ECLIPSE!'})],'KIRITO \u00b7 ECLIPSE'],
['MAGMA','FLEET ADMIRAL AKAINU','#ff3a1a','#ffc2a0','#3a0a00','hex','Dai Funka: Great Eruption','GREAT ERUPTION!','Absolute Justice: molten fists rain from the sky',[B({rage:3,shield:.6}),SK('meteor',1,.8,{dmg:46,kb:600,col:'#ff4a1a',fx:{burn:6},imp:1,shk:38,wv:260,sfx:'GREAT ERUPTION!'})],'AKAINU \u00b7 FLEET ADMIRAL'],
['LEVI','STRONGEST SOLDIER LEVI','#dfe9f5','#ffffff','#2a3340','cross','Thunder Spear Spin','STRONGEST SOLDIER!','Blinding spin slashes with blades in hand',[B({haste:4,shield:.5}),SK('flurry',.7,.15,{dmg:5,hits:14,gap:.05,hop:1,col:'#dfe9f5',kb:50,fm:'slash',sword:1,sfx:'SPIN SLASH!'})],'LEVI \u00b7 STRONGEST SOLDIER'],
['MEGUMIN','ARCH-WIZARD MEGUMIN','#ff2a6a','#ffd0e0','#4d0a28','moon','Explosion: Full Mana','FULL MANA!','All mana poured in: the ultimate Explosion',[B({shield:1.2}),SK('nuke',1.5,.95,{dmg:80,kb:1100,col:'#ff5a8a',shk:56,wv:400,sfx:'EXPLOSION!!',imp:1})],'MEGUMIN \u00b7 FULL MANA'],
['EDWARD','TRUTH ALCHEMY EDWARD','#ffd24a','#fff6d0','#5a3a00','hex','Gate of Truth','NO CIRCLE NEEDED!','Clapless alchemy: stone spikes crush, then a guard',[B({shield:1}),SK('spikes',.55,.5,{dmg:34,col:'#d4a35a',fx:{stun:1.2},shk:24,wv:150,sfx:'TRUE ALCHEMY!'})],'EDWARD \u00b7 TRUTH'],
['KENSHIRO','MUSO TENSEI KENSHIRO','#ffffff','#9ad8ff','#1a2a5a','dots','Musou Tensei','MUSO TENSEI!','Pure and unblemished: a dazzling barrage of blue fists',[B({rage:4,shield:.6}),SK('hokuto',.7,.15,{dmg:4,hits:28,gap:.03,col:'#cfeaff',kb:60,sfx:'ATATATATATA!'})],'KENSHIRO \u00b7 MUSO TENSEI'],
['GILGAMESH','ARMORED GILGAMESH','#ffd24a','#fff6c0','#6b4200','rays','Gate of Babylon: Ea','KING OF HEROES!','The king arms himself: a golden armory, then Ea',[B({shield:1.2,rage:2}),SK('babylon',.8,.2,{dmg:6,hits:12,gap:.06,col:'#ffd24a',kb:60,sfx:'GATE OF BABYLON!'}),SK('enuma',1,.7,{dmg:52,kb:500,col:'#ff3a3a',shk:38,wv:260,sfx:'ENUMA ELISH!'})],'GILGAMESH \u00b7 ARMORED'],
['RENGOKU','UNBREAKABLE RENGOKU','#ff8a2a','#fff0a0','#5a1800','flame','Ninth Form: Final Stand','SET YOUR HEART ABLAZE!','Burning resolve: a flame tiger that will not stop',[B({haste:3,regen:3,rage:3}),SK('tiger',.7,.75,{dmg:48,kb:700,col:'#ff6a1f',fx:{burn:7},imp:1,shk:36,wv:230,sfx:'NINTH FORM: RENGOKU!'})],'RENGOKU \u00b7 FINAL STAND'],
['ACE','FLAME EMPEROR ACE','#ff9a2a','#ffe8b0','#5c1d00','flame','Dai Enkai: Entei','DAI ENKAI ENTEI!','Fire Fist at full power: a giant fire sphere',[B({haste:2,rage:3}),SK('orb',.9,.8,{dmg:46,kb:600,r:42,col:'#ff7a1a',core:'#fff2c0',fx:{burn:6},shk:34,wv:240,sfx:'DAI ENKAI: ENTEI!'})],'ACE \u00b7 FLAME EMPEROR'],
['TOJI','KILLER OF GODS TOJI','#2a2f3a','#e8ecf4','#05070a','sword','Chain of a Thousand Miles','KILLER OF GODS!','Chain and blades: a blur of lethal cuts',[B({haste:3,rage:3}),SK('flurry',.8,.2,{dmg:5,hits:14,gap:.05,hop:1,col:'#e8ecf4',kb:60,fm:'slash',sword:1,sfx:'INVERTED SPEAR OF HEAVEN!'})],'TOJI \u00b7 GOD KILLER'],
['ITADORI','BLACK FLASH ZONE ITADORI','#ff3355','#ffd0d8','#4a0a18','star','Black Flash Zone','THE ZONE!','Black Flash after Black Flash: distorted-space fists',[B({rage:4,haste:2}),SK('flurry',.7,.2,{dmg:6,hits:10,gap:.06,col:'#ff3355',kb:80,fm:'punch',sfx:'BLACK FLASH! BLACK FLASH!'}),SK('punch',.7,.7,{dmg:40,kb:1000,col:'#ff3355',w:24,imp:1,shk:34,wv:200,sfx:'BLACK FLASH!!'})],'ITADORI \u00b7 BLACK FLASH ZONE'],
['BAKUGO','KING EXPLOSION MURDER BAKUGO','#ff7a1f','#fff0b0','#5a2a00','dots','Howitzer Impact: Full','HOWITZER IMPACT!','Sweat-fueled spin: a colossal explosive blast',[B({rage:3}),SK('blast',.7,.4,{dmg:16,hits:5,gap:.09,col:'#ff9a1f',kb:300,shk:22,sfx:'BOOM!'}),SK('orb',.8,.8,{dmg:44,kb:800,r:36,col:'#ff7a1f',core:'#fff',shk:34,wv:240,sfx:'HOWITZER IMPACT!'})],'BAKUGO \u00b7 HOWITZER'],
['NEJI','HAKKE 128 PALMS NEJI','#e8f0ff','#ffffff','#2a2f55','target','128 Palms','128 PALMS!','Every chakra point struck: a storm of open palms',[B({shield:.6,haste:3}),SK('flurry',.7,.15,{dmg:4,hits:24,gap:.03,col:'#9fd0ff',kb:40,fx:{slow:1},fm:'palm',sfx:'128 PALMS!'})],'NEJI \u00b7 128 PALMS'],
['BEERUS','ENRAGED BEERUS','#c04aff','#f0d8ff','#2a0a50','moon','Hakai no Tama','HAKAI!!','The God of Destruction awakens: a world-erasing sphere',[B({rage:4,shield:.6}),SK('orb',1,.9,{dmg:54,kb:500,r:44,col:'#b04aff',core:'#fff',shk:40,wv:280,sfx:'SPHERE OF DESTRUCTION!'})],'BEERUS \u00b7 ENRAGED'],
['SHOTO','FULL POWER SHOTO','#ff6a2a','#e8f6ff','#1a2a40','shard','Flashfreeze Heatwave','FULL POWER!','Ice and fire together: a freezing wall, then a heatwave',[B({shield:.6,haste:2}),SK('spikes',.55,.5,{dmg:26,col:'#bfefff',fx:{freeze:1.6},shk:16,wv:130,sfx:'FLASHFREEZE!'}),SK('blast',.5,.4,{dmg:16,hits:4,gap:.09,col:'#ff6a2a',kb:260,shk:20,sfx:'HEATWAVE!'})],'SHOTO \u00b7 FULL POWER'],
['AKAZA','ANNIHILATION AKAZA','#ff7aa0','#a0e8ff','#4a1a30','star','Annihilation Type','ANNIHILATION TYPE!','Every compass needle at once: a storm of blows',[B({haste:3,rage:3}),SK('blast',.5,.4,{dmg:16,hits:6,gap:.07,col:'#7ad8ff',kb:300,shk:20,sfx:'COMPASS NEEDLE!'})],'AKAZA \u00b7 ANNIHILATION']];
for(const e of NF3){const t=D.find(x=>x.name===e[0]);if(!t||t.f2)continue;const f=FM(e[1],e[2],e[3],e[4],e[5],e[6],e[7],e[8],e[9]);f.disp=e[10];F2[f.name]=f;t.f2=f;t.desc+='. When beaten, revives as '+f.disp+'.';if(t.ex)f.ex={...t.ex,dmg:Math.round(t.ex.dmg*1.2)}}}
const BO_={};D.forEach(t=>{if(t.f2)BO_[t.f2.name]=t.name});
const EYC={NULL:'#5fc8ff',BLITZ:'#5ad2ff',SUKUNA:'#d01030',ITADORI:'#b8741a',SASUKE:'#c01020',ESCANOR:'#e0a020',ZENITH:'#e6a21a',RASEN:'#2a7fd9',ZEPHYR:'#2a7fd9',ATLAS:'#2fae5a',AKUMA:'#d02020',TANJIRO:'#a8321e',RENGOKU:'#f0a020',DIO:'#c01020',JOTARO:'#2fae9a',MEGUMIN:'#d02030',EDWARD:'#e0a020','MUI GOKU':'#c8d4e8',GOKU:'#1a1a1a',MADARA:'#c01020',BEERUS:'#e0c030'};
D.forEach(t=>t.eye=EYC[t.name]);Object.values(F2).forEach(f=>f.eye=EYC[f.name]||EYC[BO_[f.name]]);

'GOKU f5c9a0 ff7a00|IGNIS f5c9a0 2a2a2a|GLACIO f7d9c0 1b2538|BLITZ f7d9c0 3a5a9a|NULL f7d9c0 1a1a33|ATLAS f5c9a0 1f9d4a|MIMIC e8e4d8 8a8478|ZEPHYR f5c9a0 e8e8f0|AKUMA e8b48a 3a2a2a|NYX e8b48a 2a2a33|CHAOS f7d9c0 c8503a|VALKYRIE f5c9a0 c8ccd8|HOLLOW f5c9a0 1c1c26|REAPER f5c9a0 2a2a3a|LUFFY f5c9a0 d92a2a|AQUA f7d9c0 2a7fd9|TESLA f5c9a0 f2c94c|GRAVI f5c9a0 1a1a22|TOXIN f5c9a0 1a1a22|PHANTOM 9a6a48 ff9a2a|BOMBER f5c9a0 1a1a22|PRISM f5c9a0 e8d070|TITAN e8c090 3a4a3a|COMET e8b48a 2fb03a|SAITAMA ffe3c8 ffd23f|RASEN f0c090 ff8a1a|CROW f7d9c0 1a1a22|SPIRAL f5c9a0 2a5ab0|DUELIST f7d9c0 1a1a24|SPIRIT f5c9a0 2a8a4a|ZENITH f5c9a0 ffcc22|BLOOM f7d9c0 e8ecf5|COSMO e8b48a e8e0f0|SERAPH f7d9c0 4a7ad9|KITSUNE f7d9c0 2a4a8a|GALE f7d9c0 7aa8ff|MAGMA f0c090 8a1a1a|FANG f0c090 a0a8b0|RONIN f7d9c0 d98a8a|GOLEM f0c090 3d6a4a|VEGETA f5c9a0 2a4fd9|TANJIRO f5c9a0 2a7a4a|LEVI f7d9c0 3d6a4a|MEGUMIN f7d9c0 3a1a2a|SUKUNA f0c090 e8e4d8|KAKASHI f7d9c0 3a4a7a|ESCANOR e8b48a 6b4a2a|EDWARD f5c9a0 c8302a|JOTARO f5c9a0 1a2a5a|DIO f7d9c0 e8c83a|SASUKE f7d9c0 3a3a6a|ZORO e8b48a 3a8a3a|KENSHIRO f0c090 1a1a2a|GILGAMESH f5c9a0 ffd24a|RENGOKU f5c9a0 f2e6d0|FRIEZA f2eef8 b04aff|SABER f7d9c0 3a6bd9|ACE e8b48a ff7a1a|TOJI e8b48a 3a3f4a|ITADORI f5c9a0 2a2a4a|BAKUGO f5c9a0 3a3a3a|ALLMIGHT f5c9a0 2f6bd9|MIKASA f7d9c0 c8302a|BROLY e8b48a 2fc46a|NEJI f7d9c0 e8e4d8|MADARA f0c090 a31320|ASTA e8b48a 2a2a2a|BEERUS b9a8c8 9a6bd9'.split('|').forEach(l=>{const a=l.split(' '),t=D.find(x=>x.name===a[0]);if(t){t.skin='#'+a[1];t.out='#'+a[2]}});
{const FO={'YOKO KURAMA':{hair:'#f0f0ff'},'HOGYOKU AIZEN':{hair:'#f0e8ff'},'SUPER SAIYAN RAGE TRUNKS':{hair:'#ffe066'},'MOB 100%':{hair:'#3a3a4a'},'ORANGE PICCOLO':{skin:'#ff9a3a'},'SIX EYES GOJO':{hair:'#ffffff'},'FULL COWL 100% DEKU':{out:'#1f7a3a'},'BEAST GOHAN':{hair:'#eef0ff'},'GOLDEN FRIEZA':{skin:'#ffd24a',out:'#ffd24a'},'SABER ALTER':{skin:'#e8e0e0',out:'#1a1a22',hair:'#d8d8d8'},'BANKAI HOLLOW':{out:'#101018'},'SAGE OF SIX PATHS MADARA':{out:'#f0f0f8',hair:'#e8e8f0'},'GOD CLOTH SEIYA':{out:'#ffd24a'},'BERSERKER ARMOR GUTS':{out:'#1a1a1a'},'DEVIL UNION ASTA':{out:'#1a1a22'},'ASSAULT MODE MELIODAS':{skin:'#a8909a',hair:'#2a2a3a'},'BARYON RASEN':{out:'#ffd23f'},'EIGHT GATES LEE':{skin:'#e8604a'},'RAID SUIT SANJI':{out:'#2a8aff'}};const HF={'MUI GOKU':'#dfe6f2','GEAR 5 LUFFY':'#ffffff','BARYON RASEN':'#ffe066','THE ONE ESCANOR':'#ffd24a','LEGENDARY SUPER SAIYAN BROLY':'#cfff6a','GOLDEN FRIEZA':'#ffe27a'};D.find(x=>x.name==='PRISM').hair='#2a2a30';D.find(x=>x.name==='BEERUS').hair='#b9a8c8';ACC.BEERUS='ears';D.find(x=>x.name==='SAITAMA').glove='#d42020';D.find(x=>x.name==='EDWARD').glove='#f2f2f2';Object.values(F2).forEach(f=>{const b=D.find(x=>x.name===BO_[f.name]);if(b){const o=FO[f.name]||{};f.glove=b.glove;f.skin=o.skin||b.skin;f.out=o.out||b.out;f.hair=o.hair||HF[f.name]||b.hair||f.light}});D.forEach(t=>{if(!t.out)t.out=t.main})}
const HP={goku:[[-62,34,13,-8],[-38,38,12,-6],[-14,41,11,-2],[10,40,11,2],[34,38,12,6],[58,33,13,8]],
wild:[[-76,32,12],[-54,37,11],[-32,40,11],[-10,41,10],[12,41,10],[34,40,11],[56,37,11],[78,32,12]],
tufts:[[-62,32,13],[-36,36,12],[-10,37,12],[16,37,12],[42,35,12],[64,31,13]],
sweep:[[-70,36,11,-24],[-46,40,11,-24],[-22,41,11,-22],[4,41,11,-18],[28,38,11,-14],[52,33,11,-10]],
flame:[[-14,41,10],[0,41,10],[14,41,10],[-34,35,10,-4],[34,35,10,4]],
pomp:[[-28,36,15],[0,41,15],[28,36,15]],
allm:[[-52,33,10],[-24,41,8,-12],[0,37,10],[24,41,8,12],[52,33,10]]};
const CP={jag:[[24,-6],[17,-14],[11,-7],[5,-16],[0,-8],[-6,-16],[-11,-8],[-17,-15],[-24,-6]],peak:[[24,-6],[12,-20],[0,-11],[-12,-20],[-24,-6]],
bowl:[[28,-2],[20,-10],[0,-13],[-20,-10],[-28,-2]],part:[[24,-4],[10,-14],[0,-20],[-10,-14],[-24,-4]],cap:[[26,-4],[14,-14],[0,-19],[-14,-14],[-26,-4]],
sweepR:[[26,4],[18,-4],[6,-8],[-6,-14],[-18,-14],[-26,-8]],sweepL:[[26,-8],[18,-14],[6,-14],[-6,-8],[-18,-4],[-26,4]]};
const SD={
long(g){for(const k of[-1,1]){g.beginPath();g.moveTo(k*14,-24);g.quadraticCurveTo(k*40,-12,k*34,36);g.quadraticCurveTo(k*26,32,k*21,8);g.closePath();g.fill();g.stroke()}},
bob(g){for(const k of[-1,1]){g.beginPath();g.moveTo(k*14,-24);g.quadraticCurveTo(k*38,-14,k*33,12);g.quadraticCurveTo(k*26,16,k*22,4);g.closePath();g.fill();g.stroke()}},
curl(g){for(const k of[-1,1]){g.beginPath();g.moveTo(k*14,-24);g.quadraticCurveTo(k*40,-10,k*34,16);for(let i=0;i<3;i++)g.quadraticCurveTo(k*(40-i*5),22+i*6,k*(32-i*4),24+i*5);g.lineTo(k*22,8);g.closePath();g.fill();g.stroke()}},
pony(g){g.beginPath();g.moveTo(10,-24);g.quadraticCurveTo(40,-24,38,6);g.quadraticCurveTo(40,30,30,40);g.quadraticCurveTo(26,20,22,2);g.closePath();g.fill();g.stroke()},
twin(g){for(const k of[-1,1]){g.beginPath();g.moveTo(k*18,-22);g.quadraticCurveTo(k*42,-6,k*36,38);g.quadraticCurveTo(k*28,30,k*26,2);g.closePath();g.fill();g.stroke()}},
sidepony(g){g.beginPath();g.moveTo(16,-24);g.quadraticCurveTo(42,-24,38,0);g.quadraticCurveTo(38,22,30,30);g.quadraticCurveTo(28,10,22,-6);g.closePath();g.fill();g.stroke()},
braid(g){for(let i=0;i<5;i++){g.beginPath();g.ellipse(22+i*1.5,-6+i*9,5,6,.3,0,TAU);g.fill();g.stroke()}},
mane(g){for(const k of[-1,1]){g.beginPath();g.moveTo(k*14,-24);g.quadraticCurveTo(k*42,-14,k*36,12);for(let i=0;i<3;i++){g.lineTo(k*(34-i*2),18+i*8);g.lineTo(k*(40-i*3),26+i*8)}g.lineTo(k*24,12);g.closePath();g.fill();g.stroke()}}};
const HS2={};`GOKU goku jag - -
IGNIS sweep jag - -
GLACIO tufts jag - -
BLITZ wild jag - -
NULL sweep jag - -
ATLAS tufts jag - -
MIMIC - - - -
ZEPHYR wild part - strands
AKUMA wild jag mane -
NYX tufts jag - -
CHAOS tufts jag - -
VALKYRIE - cap long -
HOLLOW wild jag - -
REAPER tufts jag - -
LUFFY tufts jag - -
AQUA - cap curl -
TESLA - - - -
GRAVI wild jag - -
TOXIN tufts jag - -
PHANTOM - part pony strands
BOMBER - sweepR long -
PRISM puff - - -
TITAN tufts jag - -
COMET goku jag - -
SAITAMA - - - -
RASEN wild jag - -
CROW - part pony strands
SPIRAL wild jag - -
DUELIST sweep jag - -
SPIRIT pomp cap - -
ZENITH - part bob -
BLOOM - part long -
COSMO tufts jag - -
SERAPH - sweepR sidepony -
KITSUNE - part long -
GALE - cap twin -
MAGMA puff - - -
FANG tufts jag - -
RONIN - part pony strands
GOLEM - cap - -
VEGETA flame peak - -
TANJIRO tufts jag - -
LEVI - sweepL - -
MEGUMIN - bowl bob -
SUKUNA tufts jag - -
KAKASHI sweep jag - -
ESCANOR - cap long -
EDWARD - cap braid ahoge
JOTARO pomp cap - -
DIO sweep jag - -
SASUKE wild part - strands
ZORO tufts jag - -
KENSHIRO sweep jag - -
GILGAMESH sweep jag - -
RENGOKU flame part - strands
FRIEZA - - - -
SABER - cap - ahoge
ACE tufts jag - -
TOJI tufts cap - -
ITADORI tufts jag - -
BAKUGO wild jag - -
ALLMIGHT allm jag - -
MIKASA - bowl bob -
BROLY wild jag mane -
NEJI - cap long -
MADARA wild jag mane -
ASTA tufts jag - -
BEERUS - - - -
LEE - bowl bob -
TOSHIRO tufts jag - -
SANJI - sweepR - -
GIYU - cap pony -
YUTA tufts cap - -
MEGUMI wild jag - -
SHOTO - part - split
AKAZA tufts jag - -
PICCOLO - - - -
AIZEN - sweepR - -
TRUNKS - sweepL bob -
MOB - bowl bob -
GOHAN goku jag - -`.split('\n').forEach(l=>{const a=l.split(' ').map(x=>x==='-'?null:x);HS2[a[0]]=a.slice(1)});
const KEEPACC=new Set(['MIMIC','ESCANOR','KITSUNE','BEERUS']);
{const d=x=>D.find(q=>q.name===x);d('GOLEM').hair='#e8c860';d('SHOTO').hair='#f4f4f8'}
function hair(g,t,fr){const n=t.name,sp=HS2[n]||HS2[BO_[n]];if(!sp)return hair0(g,t,fr);const[pr,cp,sd,ex]=sp,c=t.hair||t.light;
 g.save();g.fillStyle=c;g.strokeStyle=t.dark;g.lineWidth=2.4;g.lineJoin='round';
 if(!fr){if(sd&&SD[sd])SD[sd](g);
  if(pr==='puff'){for(let i=0;i<9;i++){const a=(i-4)*.36;g.beginPath();g.arc(Math.sin(a)*27,2-Math.cos(a)*25,10,0,TAU);g.fill();g.stroke()}g.beginPath();g.arc(0,-4,29,Math.PI,0);g.fill()}
  else if(pr&&HP[pr])for(const[an,T,w,l]of HP[pr]){const a=an*Math.PI/180,w2=w*Math.PI/180,d=x=>[Math.sin(x),-Math.cos(x)],p1=d(a-w2),p2=d(a+w2),q=d(a+(l||0)*Math.PI/180);g.beginPath();g.moveTo(p1[0]*21,p1[1]*21);g.lineTo(q[0]*T,q[1]*T);g.lineTo(p2[0]*21,p2[1]*21);g.closePath();g.fill();g.stroke()}}
 else{if(cp&&CP[cp]){g.save();g.beginPath();g.arc(0,0,28,0,TAU);g.clip();
   const P=()=>{g.beginPath();g.moveTo(-30,-2);g.lineTo(-30,-30);g.lineTo(30,-30);g.lineTo(30,-2);CP[cp].forEach(q=>g.lineTo(q[0],q[1]));g.closePath()};
   P();g.fill();g.stroke();
   if(ex==='split'){g.save();g.beginPath();g.rect(-40,-40,40,80);g.clip();g.fillStyle='#d42a2a';P();g.fill();g.restore();P();g.stroke()}
   g.globalAlpha=.4;g.fillStyle='#fff';g.beginPath();g.ellipse(-9,-22,8,2.4,-.35,0,TAU);g.fill();g.restore()}
  if(ex==='strands')for(const k of[-1,1]){g.beginPath();g.moveTo(k*8,-22);g.quadraticCurveTo(k*24,-12,k*19,17);g.quadraticCurveTo(k*14,4,k*10,-6);g.closePath();g.fill();g.stroke()}
  if(ex==='ahoge'){g.lineWidth=4.5;g.strokeStyle=t.dark;g.beginPath();g.moveTo(0,-25);g.quadraticCurveTo(2,-38,13,-36);g.stroke();g.lineWidth=2.6;g.strokeStyle=c;g.stroke()}}
 g.restore()}
function hair0(g,t,fr){const n=t.name,s=HS_[n]||HS_[BO_[n]];if(!s)return;const c=t.hair||t.light;
 g.save();g.fillStyle=c;g.strokeStyle=t.dark;g.lineWidth=2.4;g.lineJoin='round';
 if(!fr){
  if(s==='spk'||s==='sai'){const N=s==='sai'?5:7,st=s==='sai'?.4:.34,h=s==='sai'?38:35;for(let i=0;i<N;i++){g.save();g.rotate((i-(N-1)/2)*st);g.beginPath();g.moveTo(-9,-21);g.lineTo(0,-h-(i%2)*4);g.lineTo(9,-21);g.closePath();g.fill();g.stroke();g.restore()}}
  else if(s==='lng'){for(const k of[-1,1]){g.beginPath();g.moveTo(k*16,-24);g.quadraticCurveTo(k*38,-10,k*32,34);g.quadraticCurveTo(k*24,30,k*20,8);g.closePath();g.fill();g.stroke()}g.beginPath();g.arc(0,-4,30,Math.PI,0);g.fill();g.stroke()}
  else{g.beginPath();g.arc(0,-3,s==='bob'?31:30,Math.PI,0);if(s==='bob'){g.lineTo(31,10);g.lineTo(-31,10)}g.closePath();g.fill();g.stroke();if(s==='swp')for(let i=0;i<5;i++){g.save();g.rotate((i-2)*.3);g.beginPath();g.moveTo(-8,-26);g.lineTo(1,-37-(i%2)*3);g.lineTo(8,-26);g.fill();g.stroke();g.restore()}}
 }else{
  g.beginPath();g.arc(0,0,28,0,TAU);g.clip();g.beginPath();g.moveTo(-30,-2);g.lineTo(-30,-30);g.lineTo(30,-30);g.lineTo(30,-2);
  if(s==='spk'||s==='sai')[[22,-8],[16,-15],[11,-8],[5,-16],[0,-8],[-6,-16],[-11,-8],[-17,-15],[-23,-6]].forEach(p=>g.lineTo(p[0],p[1]));
  else if(s==='swp'){g.quadraticCurveTo(16,-4,6,-15);g.lineTo(-4,-9);g.lineTo(-12,-17);g.lineTo(-24,-6)}
  else{g.lineTo(24,-6);g.quadraticCurveTo(12,-16,0,-20);g.quadraticCurveTo(-12,-16,-24,-6)}
  g.closePath();g.fill();g.stroke();g.globalAlpha=.4;g.fillStyle='#fff';g.beginPath();g.ellipse(-9,-22,8,2.4,-.35,0,TAU);g.fill()}
 g.restore()}
function acc(g,t){const A=ACC[t.name];if((HS2[t.name]||HS2[BO_[t.name]])&&!KEEPACC.has(t.name)&&!KEEPACC.has(BO_[t.name]))return;if(!A||(A==='spikes'&&(HS_[t.name]||HS_[BO_[t.name]])))return;g.fillStyle=t.hair||t.light;g.strokeStyle=t.dark;g.lineWidth=2.5;g.lineJoin='round';
 if(A==='horns'||A==='ears'){for(const s of[-1,1]){g.beginPath();if(A==='horns'){g.moveTo(s*8,-25);g.quadraticCurveTo(s*24,-30,s*20,-42);g.quadraticCurveTo(s*13,-32,s*2,-27)}else{g.moveTo(s*8,-25);g.lineTo(s*24,-30);g.lineTo(s*20,-44);g.lineTo(s*6,-27)}g.closePath();g.fill();g.stroke()}}
 else if(A==='halo'){g.strokeStyle='#ffe27a';g.lineWidth=4;g.beginPath();g.ellipse(0,-35,15,5,0,0,TAU);g.stroke()}
 else if(A==='crown'){g.beginPath();g.moveTo(-14,-26);g.lineTo(-14,-40);g.lineTo(-7,-33);g.lineTo(0,-42);g.lineTo(7,-33);g.lineTo(14,-40);g.lineTo(14,-26);g.closePath();g.fill();g.stroke()}
 else if(A==='tail'){g.beginPath();g.ellipse(25,-14,7,14,.5,0,TAU);g.fill();g.stroke()}else if(A==='twin'){for(const s of[-1,1]){g.beginPath();g.ellipse(s*27,-2,7,15,s*-.25,0,TAU);g.fill();g.stroke()}}else if(A==='antenna'){g.beginPath();g.moveTo(0,-26);g.lineTo(0,-38);g.stroke();g.beginPath();g.arc(0,-40,3.5,0,TAU);g.fill();g.stroke()}
 else if(A==='spikes'){for(let i=0;i<10;i++){g.save();g.rotate(i*TAU/10);g.beginPath();g.moveTo(-6,-24);g.lineTo(0,-40);g.lineTo(6,-24);g.closePath();g.fill();g.stroke();g.restore()}}}
const SKIN={IGNIS:['scarf'],SPIRAL:['goggles'],JOTARO:['cap'],LUFFY:['hat','xs'],RASEN:['whisk','band'],ZEPHYR:['band'],KAKASHI:['mask','xs'],CROW:['tear','band'],CHAOS:['love'],MEGUMIN:['witch'],TANJIRO:['check','love'],RONIN:['xs'],SAITAMA:['shine'],ATLAS:['freck'],COMET:[],PHANTOM:['tan'],GRAVI:['pierce'],NULL:['blind'],ESCANOR:[],ZENITH:['scar'],CHAOS:['love'],SPIRIT:[],FANG:['whisk'],NYX:['xs'],'THE ONE ESCANOR':[],'MANGEKYO KAKASHI':['mask']};
SKIN.CHAOS=['rings','love'];const ci2=(g,x,y,r)=>{g.beginPath();g.arc(x,y,r,0,TAU);g.fill()};
function skin(g,t){const a=SKIN[t.name];if(!a)return;g.save();g.lineCap='round';g.lineJoin='round';
 for(const k of a){
  if(k==='hat'){g.fillStyle='#f2d27a';g.strokeStyle='#7a5a10';g.lineWidth=2;g.beginPath();g.ellipse(0,-22,30,7,0,0,TAU);g.fill();g.stroke();g.beginPath();g.arc(0,-24,15,Math.PI,0);g.fill();g.stroke();g.fillStyle='#d42020';g.fillRect(-15,-27,30,5)}
  else if(k==='witch'){g.fillStyle='#2a1030';g.strokeStyle='#ffd0e6';g.lineWidth=2;g.beginPath();g.ellipse(0,-22,32,7,0,0,TAU);g.fill();g.stroke();g.beginPath();g.moveTo(-14,-24);g.lineTo(6,-52);g.lineTo(14,-24);g.closePath();g.fill();g.stroke();g.fillStyle='#c2185b';g.fillRect(-13,-30,26,5)}
  else if(k==='whisk'){g.strokeStyle='#2a1500';g.lineWidth=2;for(const s of[-1,1])for(let i=-1;i<=1;i++){g.beginPath();g.moveTo(s*12,6+i*4);g.lineTo(s*23,5+i*6);g.stroke()}}
  else if(k==='band'){g.fillStyle='#1d3f8f';g.fillRect(-27,-19,54,7);g.fillStyle='#c9d4e6';g.fillRect(-9,-20,18,9);g.strokeStyle='#1d3f8f';g.lineWidth=1.5;g.beginPath();g.moveTo(-4,-15);g.lineTo(4,-15);g.stroke()}
  else if(k==='mask'){g.fillStyle='#2a3350';g.beginPath();g.moveTo(-26,6);g.quadraticCurveTo(0,12,26,6);g.lineTo(24,22);g.quadraticCurveTo(0,32,-24,22);g.closePath();g.fill()}
  else if(k==='xs'){g.strokeStyle='#8a1a1a';g.lineWidth=2.5;g.beginPath();g.moveTo(-18,-3);g.lineTo(-12,5);g.moveTo(-12,-3);g.lineTo(-18,5);g.stroke()}
  else if(k==='tear'){g.strokeStyle='#5a1a2a';g.lineWidth=2.5;for(const s of[-1,1]){g.beginPath();g.moveTo(s*7,8);g.lineTo(s*10,18);g.stroke()}}
  else if(k==='love'){g.fillStyle='#d01818';g.fillRect(-4,-17,8,6)}
  else if(k==='check'){g.globalAlpha=.55;for(let i=-3;i<=3;i++)for(let j=0;j<2;j++){if((i+j)&1){g.fillStyle='#0b0b0b';g.fillRect(i*8-4,18+j*7,8,7)}}}
  else if(k==='shine'){g.fillStyle='#fff';g.globalAlpha=.7;g.beginPath();g.ellipse(-9,-17,7,3,-.5,0,TAU);g.fill()}
  else if(k==='freck'){g.fillStyle='#1d6a30';for(const s of[-1,1])for(let i=0;i<3;i++){g.beginPath();g.arc(s*(14+i*3),6+(i%2)*3,1.4,0,TAU);g.fill()}}
  else if(k==='spk'){g.fillStyle='#1d3d10';for(let i=-3;i<=3;i++){g.beginPath();g.moveTo(i*7-4,-24);g.lineTo(i*7,-36-(i&1?4:0));g.lineTo(i*7+4,-24);g.fill()}}
  else if(k==='cap'){g.fillStyle='#14204a';g.strokeStyle='#050a20';g.lineWidth=2;g.beginPath();g.arc(0,-20,18,Math.PI,0);g.fill();g.stroke();g.beginPath();g.ellipse(0,-20,27,5,0,0,TAU);g.fill();g.stroke();g.fillStyle='#ffd24a';ci2(g,0,-26,3)}
  else if(k==='blind'){g.fillStyle='#0a0a12';g.fillRect(-25,-15,50,6)}
  else if(k==='pierce'){g.fillStyle='#c8c8d0';for(let i=-2;i<=2;i++){g.beginPath();g.arc(i*8,12,1.6,0,TAU);g.fill()}}
  else if(k==='scar'){g.fillStyle='#ffe9a0';g.fillRect(-12,-19,24,3)}else if(k==='rings'){g.fillStyle='#3a1a2a';for(const s of[-1,1])ci2(g,s*9,-3,9)}else if(k==='scarf'){g.fillStyle='#f4f4f4';g.strokeStyle='#9a9aa4';g.lineWidth=1.5;g.beginPath();g.moveTo(-25,10);g.quadraticCurveTo(0,24,25,10);g.lineTo(27,19);g.quadraticCurveTo(0,35,-27,19);g.closePath();g.fill();g.stroke();g.beginPath();g.moveTo(14,22);g.lineTo(22,40);g.lineTo(10,36);g.closePath();g.fill();g.stroke()}else if(k==='goggles'){g.fillStyle='#ffb02e';g.strokeStyle='#222';g.lineWidth=2;for(const s of[-1,1]){ci2(g,s*10,-17,7);g.beginPath();g.arc(s*10,-17,7,0,TAU);g.stroke()}g.fillStyle='#9fe8ff';ci2(g,-10,-17,4);ci2(g,10,-17,4);g.fillStyle='#222';g.fillRect(-4,-19,8,3)}
  g.globalAlpha=1}g.restore()}
function sprite(t,px){
 const P=14,S=(28+P)*2,c=document.createElement('canvas');c.width=S*DPR;c.height=S*DPR;
 const g=c.getContext('2d');g.setTransform(DPR,0,0,DPR,0,0);g.translate(S/2,S/2);
 const r=28;
 acc(g,t);hair(g,t,0);g.fillStyle=t.dark;g.beginPath();g.arc(0,0,r+2.5,0,TAU);g.fill();
 g.fillStyle=t.skin||t.main;g.beginPath();g.arc(0,0,r,0,TAU);g.fill();
 g.save();g.beginPath();g.arc(0,0,r,0,TAU);g.clip();
 g.fillStyle=t.dark;g.globalAlpha=.4;g.beginPath();g.arc(-r*.35,-r*.4,r*1.25,0,TAU);g.arc(0,0,r*3,0,TAU,true);g.fill();
 g.globalAlpha=1;g.fillStyle=t.light;g.strokeStyle=t.light;g.lineWidth=2.4;g.lineCap=g.lineJoin='round';
 const k=t.k,M0=t.main;t.main=t.skin||M0;g.globalAlpha=0;
 switch(t.motif){
 case'rays':for(let i=0;i<k;i++){g.rotate(TAU/k);g.beginPath();g.moveTo(8,-3);g.lineTo(30,0);g.lineTo(8,3);g.fill()}break;
 case'flame':g.beginPath();g.moveTo(0,22);g.bezierCurveTo(-22,6,-6,-4,-2,-24);g.bezierCurveTo(16,-8,24,8,8,24);g.closePath();g.fill();g.fillStyle=t.main;g.beginPath();g.moveTo(0,16);g.bezierCurveTo(-9,6,0,0,2,-8);g.bezierCurveTo(12,4,8,12,0,16);g.fill();break;
 case'shard':for(let i=0;i<k+2;i++){g.rotate(TAU/(k+2));g.beginPath();g.moveTo(0,-4);g.lineTo(5,-14);g.lineTo(0,-27);g.lineTo(-5,-14);g.closePath();g.fill()}break;
 case'bolt':g.beginPath();g.moveTo(6,-26);g.lineTo(-12,2);g.lineTo(-1,2);g.lineTo(-7,26);g.lineTo(13,-4);g.lineTo(2,-4);g.closePath();g.fill();if(k>1){g.globalAlpha=.5;g.stroke();g.beginPath();g.arc(0,0,20,.4,2);g.stroke()}break;
 case'spiral':g.beginPath();for(let a=0;a<k*7+7;a+=.2){const rr=a*1.5;g.lineTo(Math.cos(a)*rr,Math.sin(a)*rr)}g.stroke();break;
 case'hex':for(const rr of[22,12]){g.beginPath();for(let i=0;i<6;i++)g.lineTo(Math.cos(i*TAU/6)*rr,Math.sin(i*TAU/6)*rr);g.closePath();g.stroke()}g.beginPath();g.arc(0,0,4,0,TAU);g.fill();break;
 case'target':for(const rr of[22,14,6]){g.beginPath();g.arc(0,0,rr,0,TAU);rr==6?g.fill():g.stroke()}break;
 case'swirl':for(let i=0;i<3;i++){g.rotate(TAU/3);g.beginPath();g.arc(10,0,14,-1.2,1.6);g.stroke()}break;
 case'wing':for(const s of[-1,1]){g.beginPath();g.moveTo(s*4,6);g.quadraticCurveTo(s*30,-6-(k-1)*6,s*22,-26);g.quadraticCurveTo(s*14,-10,s*4,-8);g.fill()}break;
 case'moon':g.beginPath();g.arc(0,0,20,0,TAU);g.fill();g.fillStyle=t.main;g.beginPath();g.arc(8+k*2,-4,17,0,TAU);g.fill();break;
 case'dots':for(let i=0;i<k;i++){const a=i*TAU/k;g.beginPath();g.arc(Math.cos(a)*19,Math.sin(a)*19,2.8,0,TAU);g.fill()}g.beginPath();g.arc(0,0,5,0,TAU);g.fill();break;
 case'stripes':g.rotate(-.7);for(let i=-1;i<2;i++)g.fillRect(-40,i*15-4,80,8);break;
 case'cross':g.fillRect(-4,-24,8,48);g.fillRect(-24,-4,48,8);g.beginPath();g.arc(0,0,16,0,TAU);g.stroke();break;
 case'star':g.beginPath();for(let i=0;i<10;i++){const rr=i%2?9:24,a=i*Math.PI/5-Math.PI/2;g.lineTo(Math.cos(a)*rr,Math.sin(a)*rr)}g.closePath();g.fill();break;
 case'claws':g.lineWidth=4;for(let i=-1;i<=1;i++){g.beginPath();g.moveTo(-14+i*11,-21);g.quadraticCurveTo(-6+i*11,0,-12+i*11,21);g.stroke()}break;
 case'feather':g.beginPath();g.moveTo(0,-26);g.bezierCurveTo(22,-10,22,12,0,26);g.bezierCurveTo(-22,12,-22,-10,0,-26);g.fill();g.strokeStyle=t.main;g.lineWidth=2;g.beginPath();g.moveTo(0,-22);g.lineTo(0,22);for(let i=-2;i<=2;i++){g.moveTo(0,i*8);g.lineTo(11,i*8-6);g.moveTo(0,i*8);g.lineTo(-11,i*8-6)}g.stroke();break;
 case'sword':g.rotate(-.8);g.fillRect(-3,-26,6,38);g.fillRect(-11,10,22,4);g.fillRect(-2,14,4,10);break;
 case'eye':g.beginPath();g.ellipse(0,0,23,12,0,0,TAU);g.stroke();g.beginPath();g.arc(0,0,7,0,TAU);g.fill();g.fillStyle=t.dark;g.beginPath();g.arc(0,0,3,0,TAU);g.fill();break;
 case'waves':for(let j=-1;j<2;j++){g.beginPath();for(let x=-26;x<=26;x+=4)g.lineTo(x,j*11+Math.sin(x*.28)*4);g.stroke()}break;
 }
 g.restore();t.main=M0;if(t.skin){g.save();g.beginPath();g.arc(0,0,r,0,TAU);g.clip();g.fillStyle=t.out;g.beginPath();g.moveTo(-30,15);g.quadraticCurveTo(0,25,30,15);g.lineTo(30,30);g.lineTo(-30,30);g.closePath();g.fill();g.strokeStyle=t.dark;g.lineWidth=2.2;g.beginPath();g.moveTo(-30,15);g.quadraticCurveTo(0,25,30,15);g.stroke();g.restore()}
 hair(g,t,1);skin(g,t);g.strokeStyle='#fff7';g.lineWidth=2;g.beginPath();g.arc(0,0,r-3,Math.PI*1.1,Math.PI*1.55);g.stroke();
 g.fillStyle='#fff';g.globalAlpha=.85;g.beginPath();g.moveTo(-14,-19);g.lineTo(-12,-14);g.lineTo(-7,-12);g.lineTo(-12,-10);g.lineTo(-14,-5);g.lineTo(-16,-10);g.lineTo(-21,-12);g.lineTo(-16,-14);g.closePath();g.fill();g.globalAlpha=1;
 return c;
}
const SP=D.map(t=>sprite(t)),SS=(28+14)*2;Object.values(F2).forEach(f=>f.sp=sprite(f));
const GL={};
function glow(col){return GL[col]||(()=>{const c=document.createElement('canvas');c.width=c.height=48;const g=c.getContext('2d');const q=g.createRadialGradient(24,24,0,24,24,24);q.addColorStop(0,col);q.addColorStop(.35,hx(col)+'99');q.addColorStop(1,hx(col)+'00');g.fillStyle=q;g.fillRect(0,0,48,48);return GL[col]=c})()}
const mkBG=()=>{const c=document.createElement('canvas');c.width=W*DPR;c.height=H*DPR;const g=c.getContext('2d');g.setTransform(DPR,0,0,DPR,0,0);
 const gr=g.createRadialGradient(W/2,H/2,40,W/2,H/2,Math.max(W,H)*.7);gr.addColorStop(0,'#1e222e');gr.addColorStop(1,'#0b0d12');g.fillStyle=gr;g.fillRect(0,0,W,H);
 g.strokeStyle='rgba(255,255,255,.05)';g.lineWidth=1;for(let x=0;x<=W;x+=60){g.beginPath();g.moveTo(x,0);g.lineTo(x,H);g.stroke()}for(let y=0;y<=H;y+=60){g.beginPath();g.moveTo(0,y);g.lineTo(W,y);g.stroke()}
 g.strokeStyle='rgba(255,255,255,.1)';g.lineWidth=2;g.beginPath();if(PT){g.moveTo(0,H/2);g.lineTo(W,H/2)}else{g.moveTo(W/2,0);g.lineTo(W/2,H)}g.stroke();g.beginPath();g.arc(W/2,H/2,70,0,TAU);g.stroke();
 g.strokeStyle='#4a5166';g.lineWidth=4;g.strokeRect(2,2,W-4,H-4);return c};let BG=mkBG();


let sel=[0,16],mode=0,side=0,state='menu',el=0,cdn=0,shake=0,fl=0,lastHit=-9,lastTs=0,hudT=0,rt=0;
let balls=[],pr=[],hz=[],pt=[],pp=[],wv=[],bl=[],an=[],fxs=[],qd=[],sd=0,sT=2,ko=0,hs=0,snd=1,imp=0,ix=0,iy=0,zm=0,gh=[],bu=[],cin=[],foc={l:0},dm=0,dc=[],slo=0,cut=null,fs=0,ifr=0,ifm=.1,ipx=0,ipy=0;
const G={on:0,round:1,hp:null},HS=10/3;
let MAXP=LOWP();const MAXP0=MAXP,clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
function LOWP(){return(/Android|iPhone|iPad/i.test(navigator.userAgent)||(navigator.hardwareConcurrency||8)<=4)?55:100}
function mk(s,t){
 const m=MODES[mode],q=STAT[t.name]||[100,1,1,1,1];let r=28,hp=Math.round((m.hp?m.hp*q[0]/100:q[0])*HS*(t.f2?1:1.15)),sm=1;
 if(m.giant){if(!s){r=38;hp=Math.round(170*HS);sm=.8}else{r=22;hp=Math.round(70*HS);sm=1.3}}
 sm*=q[1];const st={};ST.forEach(k=>st[k]=0);
 const a=(R()-.5)*.7+(s?Math.PI:0),sp=BASE*m.spd*sm;
 return{side:s,t,x:s?W*.76:W*.24,y:H*(.3+R()*.4),vx:Math.cos(a)*sp,vy:Math.sin(a)*sp,br:r,r,max:hp,hp,gh:hp,sm,cd:2+R(),fl:0,s:st,tr:[],atk:q[2],def:q[3],cdf:q[4],exok:0}
}
function fx(x,y,col,n,sp=240){for(let i=0;i<n&&pt.length<MAXP;i++){const a=R()*TAU,v=sp*(.25+R()*.8),l=.3+R()*.35;pt.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,l,m:l,col,r:1.5+R()*2.5})}}
function em(x,y,col,n,sp,ang,spr=.6){for(let i=0;i<n&&pt.length<MAXP;i++){const a=ang+(R()-.5)*spr*2,v=sp*(.4+R()*.8),l=.25+R()*.3;pt.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,l,m:l,col,r:1.5+R()*2,st:1})}}
function burst(x,y,col,sz,big){if(bu.length>8)bu.shift();bu.push({x,y,col,sz,l:.4,m:.4,big,a:R()*TAU})}
function pop(b,txt,col,sz=16){if(pp.length>16)pp.shift();pp.push({x:clamp(b.x,40,W-40),y:b.y-b.r-10,txt,col,sz,l:.8})}
function ann(txt,col){if(an.length>2)an.shift();an.push({txt,col,l:1.1})}
function wave(x,y,max,col,l=.4){if(wv.length>10)wv.shift();wv.push({x,y,max,col,l,m:l})}
function bolt(x1,y1,x2,y2,col){if(bl.length>6)bl.shift();const p=[[x1,y1]];for(let i=1;i<7;i++){const t=i/7,f=1-Math.abs(t-.5)*2;p.push([x1+(x2-x1)*t+(R()-.5)*18*f,y1+(y2-y1)*t+(R()-.5)*18*f])}p.push([x2,y2]);bl.push({p,col,l:.2})}


function oppRem(b,o){let m=0;for(const f of fxs)if(f.b===o)m=Math.max(m,f.tl-f.t);for(const q of qd)if(q.b===o)m=Math.max(m,q.d+(q.F?q.F.tl:.1));return m}
function ghost(b){gh.push({x:b.x,y:b.y,t:b.t,r:b.r,l:.35})}
let AC=null,bt=0;
const AUD=(()=>{let ac,mg,mu,rv,wt,ds,nb,mi=null,st=0,nx=0,act=0;const L={};
const rl=(k,ms)=>{const n=performance.now();if(n-(L[k]||0)<ms)return 0;L[k]=n;return 1};
const C=()=>{if(!snd)return null;try{if(!ac){ac=new(window.AudioContext||window.webkitAudioContext)();
 const c=ac.createDynamicsCompressor();c.threshold.value=-14;c.knee.value=8;c.ratio.value=6;c.attack.value=.003;c.release.value=.16;
 mg=ac.createGain();mg.gain.value=1.15;mg.connect(c);c.connect(ac.destination);
 mu=ac.createGain();mu.gain.value=.17;mu.connect(mg);
 const len=ac.sampleRate*.7|0,ib=ac.createBuffer(1,len,ac.sampleRate);for(let ch=0;ch<1;ch++){const d=ib.getChannelData(ch);for(let i=0;i<len;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/len,2.6)}
 rv=ac.createConvolver();rv.buffer=ib;const rg=ac.createGain();rg.gain.value=.5;rv.connect(rg);rg.connect(mg);
 wt=ac.createGain();wt.gain.value=.55;wt.connect(rv);
 ds=ac.createWaveShaper();const cu=new Float32Array(512);for(let i=0;i<512;i++){const x=i/256-1;cu[i]=(3+30)*x*.35/(1+30*Math.abs(x)*.35)*1.6}ds.curve=cu;ds.connect(mg);
 nb=ac.createBuffer(1,ac.sampleRate*2,ac.sampleRate);const d=nb.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1}
 if(ac.state==='suspended'){const rp=ac.resume();if(rp&&rp.catch)rp.catch(()=>{})}return ac}catch(e){return null}};
/* o: undefined=dry, 'w'=dry+reverb, 'd'=distorted, node=custom */
const out=(g,o)=>{if(o&&o.connect)g.connect(o);else if(o==='d')g.connect(ds);else{g.connect(mg);if(o==='w')g.connect(wt)}};
const T=(f1,f2,d,ty,v,dl=0,o)=>{const a=C();if(!a||act>30)return;const t=a.currentTime+dl,os=a.createOscillator(),g=a.createGain();act++;setTimeout(()=>act--,(d+dl)*1000+90);os.type=ty;os.frequency.setValueAtTime(f1,t);os.frequency.exponentialRampToValueAtTime(Math.max(20,f2),t+d);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(v,t+Math.min(.008,d/3));g.gain.exponentialRampToValueAtTime(.0001,t+d);os.connect(g);out(g,o);os.start(t);os.stop(t+d+.02)};
const N=(d,v,ft,f1,f2,dl=0,q=1,o)=>{const a=C();if(!a||act>30)return;const t=a.currentTime+dl,s=a.createBufferSource(),f=a.createBiquadFilter(),g=a.createGain();act++;setTimeout(()=>act--,(d+dl)*1000+90);s.buffer=nb;s.loop=true;f.type=ft;f.Q.value=q;f.frequency.setValueAtTime(f1,t);f.frequency.exponentialRampToValueAtTime(Math.max(30,f2),t+d);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(v,t+Math.min(.01,d/3));g.gain.exponentialRampToValueAtTime(.0001,t+d);s.connect(f);f.connect(g);out(g,o);s.start(t,Math.random());s.stop(t+d+.02)};
/* vocal shout / grunt: sawtooth through two formant filters + breath */
const shout=(f0,d,v,dl=0,f1=700,f2=1200)=>{const a=C();if(!a)return;const t=a.currentTime+dl,os=a.createOscillator(),g=a.createGain(),b1=a.createBiquadFilter(),b2=a.createBiquadFilter();
 os.type='sawtooth';os.frequency.setValueAtTime(f0*1.12,t);os.frequency.exponentialRampToValueAtTime(f0*.7,t+d);
 b1.type='bandpass';b1.frequency.value=f1;b1.Q.value=5;b2.type='bandpass';b2.frequency.value=f2;b2.Q.value=7;
 g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(v,t+.025);g.gain.setValueAtTime(v,t+d*.55);g.gain.exponentialRampToValueAtTime(.0001,t+d);
 os.connect(b1);os.connect(b2);b1.connect(g);b2.connect(g);out(g,'w');os.start(t);os.stop(t+d+.03);N(d*.8,v*.5,'bandpass',f2,f1,dl,2)};
const voice=(t,p=.6)=>{if(!snd||!window.speechSynthesis)return;try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(String(t).replace(/[\u2605\u2726!:\u2019']/g,' ').toLowerCase());u.pitch=p;u.rate=1.1;u.volume=1;speechSynthesis.speak(u)}catch(e){}};
const cat=(g,sx)=>{
 if(/beam|kame|flash|rei|nuke|rainbow|enuma|sbc/.test(g))return'beam';
 if(/bolt|kirin|chidori|zig|clap/.test(g))return'bolt';
 if(/spikes/.test(g))return'ice';
 if(/vortex|tornado|blackhole|nebula|tunnel|purple/.test(g))return'void';
 if(/dragon|tiger|flame|pillar(?!s)|magmafist/.test(g))return'fire';
 if(/orb|sun|blast|dball|meteor|dome|babylon|rasen|lance|slam|sphere|cube|roar|pillars3d|^ten$/.test(g))return'blast';
 if(/drill|gyro|saw/.test(g))return'drill';
 if(/cres|cut|tri|xcut|whirl|shunpo|knives|claws|dslay|dismantle|cleave|excal|dharma|firewheel/.test(g))return'slash';
 if(/flurry/.test(g))return/SLASH|SLICE|BLADE|CUT|STARBURST|SWORD|KNIFE|FLOWER|RIP|NEEDLE/i.test(sx)?'slash':'rapid';
 return'punch'};
const crackle=(n,v,sp=.03)=>{for(let i=0;i<n;i++)N(.04,v,'bandpass',2000+Math.random()*4000,800,i*sp+Math.random()*.02,3)};
const beat=(s,dl)=>{const b=s%16,bar=(s>>4)%4,r=[55,55,65.4,49][bar];
 if([0,6,8,11].includes(b))T(150,45,.2,'sine',.9,dl,mu);
 if(b===4||b===12){N(.15,.7,'bandpass',1800,900,dl,1,mu);T(220,120,.1,'triangle',.3,dl,mu)}
 if(b%2===0)N(.04,.2,'highpass',7000,9000,dl,1,mu);
 if([0,2,3,6,8,10,11,14].includes(b))T(r,r,.18,'sawtooth',.3,dl,mu);
 if(b%2===0){const f=[220,262,330,262,392,330,262,196][(b>>1)%8]*(bar>1?1.5:1);T(f,f,.09,'square',.07,dl,mu)}};
return{
hit(k){if(!rl('h',22))return;const p=Math.min(1,k/34),j=.9+Math.random()*.2,fast=performance.now()-(L.hl||0)<110;L.hl=performance.now();
 T((210+p*60)*j,45,.14+p*.26,'sine',.75+p*.4);
 N(.05+p*.05,.75+p*.3,'highpass',3600*j,1200,0,.8);
 N(.09+p*.08,.55+p*.3,'bandpass',1700*j,380,0,1.3);
 T(900*j,120,.05,'square',.16+p*.1);
 if(k>=10&&!fast){N(.22+p*.25,.55,'lowpass',1800,70,0,1,'w');T(110,30,.35+p*.3,'sine',.7+p*.3);if(rl('gr',140))shout((125+Math.random()*30)*(p>.6?.85:1),.16,.2+p*.12,0,520,1000)}
 if(k>=22&&!fast){T(70,24,.7,'sawtooth',.35,0,'d');crackle(5,.35,.035);N(.5,.4,'lowpass',900,50,0,1,'w')}},
strike(a,h,n){h=h||1;n=n||1;if(!rl('st',n>1?26:60))return;const c=cat(a.sty||'',a.sfx||''),j=.88+Math.random()*.24;
 switch(c){
 case'beam':T(180,1100,.35,'sawtooth',.2,0,'w');T(90,55,.9,'sine',.55);N(.9,.4,'bandpass',600,3500,0,2,'w');T(900,860,.7,'square',.06);N(.12,.5,'highpass',5000,8000);T(360,2400,.5,'triangle',.1,0,'w');T(45,30,1.1,'sine',.6);shout(130,.5,.25,.05,600,1000);crackle(4,.25,.05);break;
 case'bolt':for(let i=0;i<8;i++)N(.04,.5,'highpass',2500+Math.random()*3000,7000,i*.025,2);T(2400,200,.25,'square',.12);T(70,30,.5,'sine',.5);N(.6,.45,'lowpass',1200,60,.05,1,'w');break;
 case'slash':N(.1,.55,'bandpass',2500*j,7500,0,3);N(.06,.6,'highpass',5500,9000,.03,1);T(2600*j,2500*j,.28,'triangle',.12,.02,'w');T(3900*j,3800*j,.2,'sine',.06,.02);T(150,50,.08,'sine',.3);T(5200*j,5000*j,.4,'sine',.04,.03,'w');T(3300*j,3300*j,.3,'triangle',.03,.05,'w');break;
 case'rapid':T(260*j,90,.05,'square',.08);N(.07,.5,'bandpass',2000*j,5000,0,2);T(170*j,60,.08,'sine',.5);N(.04,.5,'highpass',3500,1500);break;
 case'fire':N(.6,.6,'bandpass',2200,150,0,1,'w');T(100,60,.7,'sawtooth',.28,0,'d');crackle(6,.3,.05);break;
 case'blast':T(110,26,.9,'sine',.9);N(.9,.7,'lowpass',2600,50,0,1,'w');T(55,22,1.2,'sawtooth',.4,0,'d');crackle(6,.35,.04);break;
 case'ice':N(.1,.6,'highpass',5000,9000);T(3000*j,2900,.25,'triangle',.12,0,'w');T(4200*j,4100,.2,'triangle',.08);T(200,60,.2,'sine',.4);for(let i=0;i<5;i++)T(3000+Math.random()*3000,2800,.09,'sine',.07,.04+i*.04);break;
 case'drill':T(90,210,.3,'sawtooth',.28,0,'d');N(.28,.5,'bandpass',1500,3200,0,6);T(70,40,.2,'sine',.4);break;
 case'void':N(.7,.45,'bandpass',200,2200,0,3,'w');T(300,50,.7,'sawtooth',.2);T(60,30,.5,'sine',.45);break;
 default:T(130,35,.24,'sine',.9);N(.06,.7,'lowpass',2800,300);N(.04,.5,'highpass',4000,1500);T(60,25,.3,'sine',.5)}},
windup(a){if(!rl('wu',70))return;const c=cat(a.sty||'',a.sfx||''),d=Math.max(.14,Math.min(.45,(a.dur||.6)*(a.at||.6)));
 if(c==='beam'||c==='blast'||c==='void'){T(110,500+d*800,d,'sawtooth',.14,0,'w');T(60,280,d,'sine',.3);N(d,.28,'bandpass',300,4000,0,3)}
 else if(c==='bolt'){crackle(Math.round(d*18),.28,.025);T(300,1800,d,'square',.07)}
 else if(c==='slash'){N(.16,.4,'bandpass',3000,9000,0,4);T(2200,3800,.13,'triangle',.08)}
 else if(c==='fire'){N(d,.35,'lowpass',200,1800,0,1,'w');T(70,170,d,'sawtooth',.14)}
 else if(c==='ice'){N(d,.3,'highpass',2000,7000);T(900,2400,d,'sine',.07)}
 else{N(d,.38,'bandpass',200,1700,0,1.5);T(80,220,d,'sine',.22)}},
shot(){if(!rl('s',60))return;T(900,300,.12,'sawtooth',.1,0,'w');N(.14,.3,'bandpass',2500,700,0,1.5);T(500,180,.1,'triangle',.09)},
proj(a){if(!rl('p',45))return;N(.09,.5,'highpass',3000,1000);T(700,150,.1,'square',.12);if(a&&a.r>=18)T(110,40,.28,'sine',.5)},
ricochet(){if(!rl('rc',60))return;T(1400,700,.08,'triangle',.1);N(.04,.3,'highpass',5000,6000)},
block(){if(!rl('bk',80))return;[1560,2340,3120].forEach((f,i)=>T(f,f*.98,.45-i*.08,'triangle',.16-i*.03,0,'w'));N(.05,.5,'highpass',5000,8000);T(200,100,.1,'sine',.3)},
parry(){T(2400,1800,.3,'triangle',.2,0,'w');T(1200,1190,.5,'sine',.15,0,'w');N(.08,.7,'highpass',4000,9000);T(180,60,.2,'sine',.6)},
guardBreak(){N(.25,.8,'bandpass',3000,400,0,2);T(400,60,.5,'sawtooth',.4,0,'d');T(1800,300,.4,'square',.15,0,'w');T(70,24,.7,'sine',.8);crackle(5,.4,.03)},
guardUp(){if(!rl('gu',90))return;T(500,900,.07,'triangle',.08);N(.05,.2,'highpass',4000,7000)},
dodge(){N(.15,.4,'bandpass',1200,5000,0,2);T(300,120,.12,'sine',.25)},
counter(){T(2000,300,.2,'square',.14);T(520,1040,.3,'triangle',.18,.05,'w');N(.1,.5,'highpass',4000,8000);T(100,40,.25,'sine',.5)},
clash(k){if(!rl('c',120))return;T(140,40,.22,'sine',.75);N(.08,.6,'bandpass',1100,300);T(620,610,.25,'square',.06,0,'w');T(930,920,.2,'triangle',.05,0,'w');N(.04,.5,'highpass',5000,3000)},
wall(){if(!rl('w',110))return;T(90,45,.1,'sine',.2);N(.04,.16,'lowpass',1500,300)},
dash(){N(.2,.55,'bandpass',800,6000,0,2);T(2000,200,.15,'sawtooth',.12);T(100,40,.15,'sine',.4,.1)},
blink(){T(1500,200,.18,'sine',.15,0,'w');N(.2,.4,'bandpass',4000,500,0,3);T(80,40,.15,'sine',.4,.08)},
zap(){for(let i=0;i<6;i++)N(.04,.5,'highpass',3000,7000,i*.025,2);T(2200,180,.22,'square',.12);T(80,30,.3,'sine',.4)},
pull(){N(.5,.5,'bandpass',2000,200,0,3,'w');T(500,60,.5,'sawtooth',.18);T(60,30,.4,'sine',.4,.35)},
nova(){T(120,24,.9,'sine',.9);N(.7,.6,'lowpass',2800,60,0,1,'w');T(65,22,1,'sawtooth',.3,0,'d');crackle(6,.3,.04)},
buff(s){s=s||{};[330,440,660,880].forEach((f,i)=>T(f,f*1.01,.22,'triangle',.1,i*.05,'w'));N(.4,.25,'highpass',2000,7000);
 if(s.rage){shout(90,.5,.3,0,400,700);T(50,60,.6,'sawtooth',.2,0,'d')}
 if(s.shield)T(1800,1790,.3,'triangle',.08,.1,'w');
 if(s.haste)N(.25,.35,'bandpass',500,5000,0,2);
 if(s.grow)T(70,40,.6,'sine',.5)},
trap(){N(.7,.5,'bandpass',900,300,0,1.5,'w');crackle(5,.3,.07);T(80,40,.5,'sine',.4)},
trapTick(){if(!rl('tt',150))return;T(300,150,.08,'sawtooth',.1)},
mineSet(){T(1200,1000,.05,'square',.08);T(700,600,.06,'square',.06,.07)},
boom(s){if(!rl('b',50))return;s=s||1;T(100,24,.8*s+.3,'sine',.9*s);N(.7*s+.2,.65*s,'lowpass',2400,60,0,1,'w');T(55,22,.9,'sawtooth',.3*s,0,'d');crackle(4,.3,.04)},
cast(u){N(.35,.4,'bandpass',300,3500,0,2,'w');T(160,900,.28,'sawtooth',.14,0,'w');shout(170,.3,.3,.02,700,1150);
 if(u){T(70,500,.6,'square',.12,0,'w');N(.6,.35,'highpass',500,5000);shout(120,.5,.35,0,600,900);T(55,30,.8,'sine',.5)}},
ult(t){[262,330,392,523,659].forEach((f,i)=>T(f,f*1.005,1.1,'sawtooth',.04,i*.04,'w'));T(30,20,1.2,'sine',.7);T(60,900,.8,'sawtooth',.2,0,'w');N(.8,.45,'bandpass',150,6000,0,3,'w');T(45,25,1,'sine',.6,.1);voice(t.pn,.45)},
ex(e){T(660,1320,.4,'triangle',.2,0,'w');T(990,1980,.5,'sine',.12,.05,'w');N(.4,.3,'highpass',2000,6000);T(60,26,.7,'sine',.6);shout(150,.4,.3,0,650,1100);voice(e.nm,.7)},
xform(f){T(80,1200,.9,'sawtooth',.22,0,'w');N(.9,.5,'bandpass',200,6000,0,3,'w');T(55,30,.9,'sine',.8,.8);N(.8,.65,'lowpass',2000,60,.8,1,'w');shout(100,.9,.4,.7,500,850);voice(f.txt||f.name,.35)},
ko(){this.music(0);T(300,40,1,'sawtooth',.35,0,'d');N(1.2,.6,'lowpass',2500,50,0,1,'w');T(55,22,1.6,'sine',.85);T(880,870,1.4,'sine',.1,.2,'w');shout(110,.8,.3,.1,450,800);voice('K O',.45)},
tick(){T(660,660,.12,'square',.14)},
fight(){T(330,990,.25,'sawtooth',.22,0,'w');N(.3,.45,'bandpass',500,4000,0,2);T(60,30,.5,'sine',.6);shout(150,.45,.35,.05,700,1200);voice('Fight',.45)},
music(on){clearInterval(mi);mi=null;if(!on)return;const a=C();if(!a)return;nx=a.currentTime+.1;st=0;mi=setInterval(()=>{if(!snd||!ac)return;while(nx<ac.currentTime+.25){beat(st,Math.max(0,nx-ac.currentTime));nx+=.1;st++}},40)}}})();

function beep(f,d,ty,v){if(!snd)return;const n=performance.now();if(n-bt<40)return;bt=n;try{AC=AC||new(window.AudioContext||window.webkitAudioContext)();const t0=AC.currentTime,o=AC.createOscillator(),g=AC.createGain();o.type=ty||'square';o.frequency.setValueAtTime(f,t0);o.frequency.exponentialRampToValueAtTime(Math.max(30,f*.5),t0+d);g.gain.setValueAtTime(v||.05,t0);g.gain.exponentialRampToValueAtTime(.0001,t0+d);o.connect(g);g.connect(AC.destination);o.start(t0);o.stop(t0+d)}catch(e){}}

