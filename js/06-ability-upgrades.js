/* ===== ABILITY UPGRADE PASS: runs after all fighters, forms and EX moves are built ===== */
(()=>{const seen=new WeakSet(),DM=1.22,r1=x=>Math.round(x*10)/10,r2=x=>Math.round(x*100)/100,r20=x=>Math.round(x*20)/20;
const XF=(f,k=1.35)=>{if(!f)return f;const n={};for(const q in f)n[q]=r20(f[q]*k);return n};
const DEF=(g,h)=>/bolt|kirin|zig|chidori|clap/.test(g)?{stun:.7}:/dragon|tiger|flames|pillar/.test(g)?{burn:3}:/spikes/.test(g)?{freeze:1}:h>=3?{slow:1}:/punch|gomu|sai|stonefist|gonfist|slam|drill|arm|dome|meteor|blast/.test(g)?{stun:.45}:{slow:1.4};
const ST_K={rage:1.35,haste:1.35,shield:1.3,reflect:1.3,regen:1.4,lifesteal:1.4,grow:1.3};
function strike(a){const h=a.hits||1;a.dmg=r1(a.dmg*DM);
 if(h>=3){a.hits=Math.ceil(h*1.3);a.gap=Math.max(.03,r2((a.gap||.06)*.9))}
 if(a.kb)a.kb=Math.round(a.kb*1.2);else if(a.dmg>=22)a.kb=160;
 if(a.shk)a.shk=Math.round(a.shk*1.25);else if(a.dmg>=16)a.shk=Math.round(10+a.dmg*.4);
 if(a.wv)a.wv=Math.round(a.wv*1.25);if(a.w)a.w=Math.round(a.w*1.2);if(a.r)a.r=Math.round(a.r*1.15);
 a.dur=r2(a.dur*.93);
 a.fx=a.fx?XF(a.fx):DEF(a.sty||'',h);
 if(a.dmg>=30&&!a.ls)a.ls=5}
function shot(a){a.dmg=r1(a.dmg*DM);a.spd=Math.round(a.spd*1.15);a.r=Math.round(a.r*1.12);
 if(a.ring)a.n+=2;else if(a.pierce){a.r=Math.round(a.r*1.1)}else if(a.n===1){a.n=2;a.spread=.14}else a.n+=1;
 if(a.n>1&&!a.ring)a.spread=r2((a.spread||.2)*1.1);
 a.home=a.home?r2(a.home*1.25):(a.n>=2?1.5:0);
 if(a.bounce)a.bounce+=1;if(a.kb)a.kb=Math.round(a.kb*1.25);
 a.fx=a.fx?XF(a.fx):(a.dmg>=10?{slow:.8}:a.fx)}
function up(a){if(!a||seen.has(a))return;seen.add(a);
 switch(a.t){
 case'strike':strike(a);break;
 case'shot':shot(a);break;
 case'dash':a.dmg=r1(a.dmg*DM*1.1);a.stun=Math.min(1.6,r20((a.stun||0)+.35));break;
 case'zap':a.dmg=r1(a.dmg*DM*1.1);a.stun=Math.min(1.6,r20((a.stun||0)+.35));break;
 case'blink':case'pull':a.dmg=r1(a.dmg*DM*1.25);break;
 case'nova':a.dmg=r1(a.dmg*DM);a.rad=Math.round(a.rad*1.2);a.kb=Math.round(a.kb*1.15);break;
 case'buff':for(const q in a.st)a.st[q]=r20(a.st[q]*(ST_K[q]||1.3));a.heal=r1((a.heal||3)*1.4);break;
 case'trap':a.dmg=r1(a.dmg*1.4);a.stun=r20(a.stun*1.2);a.dur=r1(a.dur*1.3);break;
 case'mines':a.n+=1;a.dmg=r1(a.dmg*DM);break}}
for(const t of D)for(const L of[t,t.f2])if(L){(L.ab||[]).forEach(up);if(L.ex&&!seen.has(L.ex)){seen.add(L.ex);strike(L.ex)}}
})();
