/* ===== BARRAGE LOOKS: fists, kicks, palms, whips... per fighter ===== */
{const KM={LUFFY:['punch','#f5c9a0'],SAITAMA:['punch'],'SERIOUS SAITAMA':['punch'],RASEN:['punch'],'BARYON RASEN':['punch'],'MUI GOKU':['punch'],ALLMIGHT:['punch'],'DEMON YUSUKE':['punch'],LEE:['punch'],NEJI:['palm'],SANJI:['kick',0,1],'RAID SUIT SANJI':['kick',0,1],PRISM:['ray'],'SAGE OF SIX PATHS MADARA':['orb'],KITSUNE:['whip'],'NEN BLITZ':['claw']},NH=new Set(['LUFFY','SAITAMA','SERIOUS SAITAMA','RASEN','BARYON RASEN','ALLMIGHT','NEJI']);
 for(const t of D)for(const L of[t,t.f2])if(L)L.ab.forEach(a=>{if(a.t==='strike'&&a.sty==='flurry'){const k=KM[L.name];if(k){a.fm=k[0];if(k[1])a.arm=k[1];if(k[2])a.fire=1}if(NH.has(L.name))delete a.hop}})}
{const RUB=new Set(['LUFFY','GEAR 5 LUFFY']),SW=new Set(['RONIN','TOJI','MIKASA','ACKERMAN AWAKENING MIKASA','THUNDER GOD ZENITH','LEVI']),NOH=/^(punch|kick|palm|claw)$/,NOHS=/^(rain|muda|ora|hyaku|hokuto|star)$/;
 {const l=D.find(x=>x.name==='LUFFY'),g=l&&l.f2;if(g&&!g.ab.some(x=>x.sfx==='GOMU GOMU NO DAWN GATLING!')){g.ab.splice(1,0,SK('flurry',.7,.15,{dmg:5,hits:16,gap:.04,col:'#ffffff',kb:60,fm:'punch',w:30,sfx:'GOMU GOMU NO DAWN GATLING!'}));NRM(g.ab,40)}}
 for(const t of D)for(const L of[t,t.f2])if(L)L.ab.forEach(a=>{if(a.t!=='strike')return;if(NOH.test(a.fm||'')||NOHS.test(a.sty))delete a.hop;if(RUB.has(L.name)&&a.sty==='flurry'){a.rub=1;a.fm='punch';a.arm='#f5c9a0'}if(SW.has(L.name)&&a.sty==='flurry'&&!NOH.test(a.fm||'')){a.sword=1;a.fm='slash'}})}
/* melee = teleport in, then short real arms (only rubber Luffy stretches) */
{const MEL=a=>!a.rub&&!a.tp&&(/^(punch|detroit|gonfist|stonefist|magmafist|muda|ora|hokuto|claws|dismantle|whirl)$/.test(a.sty)||(a.sty==='flurry'&&!/^(ray|orb|whip)$/.test(a.fm||'')));
 for(const t of D)for(const L of[t,t.f2])if(L)L.ab.forEach(a=>{if(a.t==='strike'&&MEL(a))a.tp=/punch|detroit|fist/.test(a.sty)?.45:.4})}

