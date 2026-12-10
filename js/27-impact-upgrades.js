/* Extra wind-up and impact effects for selected SP / ultimate moves. Visual and shake only: no damage changes. */
(()=>{const S=window.BBSIG,A=window.BBAPI;if(!S||!S.X||!A||!A.KIT)return;
const {add,shake,add_,ringP,ellRing,GY,TAU}=S.X;
const COL={LUFFY:'#ff8a6a',IGNIS:'#ff7a20',GENOS:'#ffb030',RIMURU:'#6ac8ff','GOKU BLACK':'#ff5ac0',AIZEN:'#b080ff',KAKASHI:'#9ad8ff',REAPER:'#a040ff',SUKUNA:'#ff2a3a',SPECTRA:'#cfe8ff',TEMPEST:'#ffe840',YAMI:'#8a4ad0'};
for(const id in COL){const K=A.KIT[id];if(!K)continue;for(const k of['s','u'])if(K[k])K[k].fx27={c:COL[id],ult:k==='u'}}
const rays=(cx,x,y,r0,len,n,w,c,a,spin)=>{cx.globalAlpha=a;cx.strokeStyle=c;cx.lineWidth=w;cx.lineCap='round';for(let i=0;i<n;i++){const t=i*TAU/n+spin;cx.beginPath();cx.moveTo(x+Math.cos(t)*r0,y+Math.sin(t)*r0);cx.lineTo(x+Math.cos(t)*(r0+len),y+Math.sin(t)*(r0+len));cx.stroke()}cx.globalAlpha=1};
const impact=(x,y,c,big)=>{shake(big?20:10);const z=big?1.5:1;add({dur:.55,dr:(cx,e,u,k)=>{const p=1-k;add_(cx,0);ringP(cx,x,y,(12+u*280)*z,7*p+1,c,p);ringP(cx,x,y,(6+u*170)*z,3*p+1,'#ffffff',p);rays(cx,x,y,(20+u*200)*z,50*p*z,big?14:9,4*p+1,c,p,u);ellRing(cx,x,GY,(30+u*420)*z,8+u*28,5*p+1,c,p)}})};
window.BBFX27=(f,s)=>{const o=s.fx27;
 add({dur:.4,dr:(cx,e,u,k)=>{add_(cx,0);rays(cx,f.x,f.y-f.r,30+90*(1-k),28,o.ult?14:8,3,o.c,k,u*3);ellRing(cx,f.x,GY,20+110*(1-k),5+10*(1-k),3,o.c,k)}});
 let v=A.near(f),hp=v?v.hp:0,left=o.ult?3:1,wait=0;
 add({dur:o.ult?4:2.2,dr:()=>{},up:(dt,e)=>{wait-=dt;const t=A.near(f);if(!t)return;if(t!==v){v=t;hp=t.hp;return}if(t.hp<hp&&left>0&&wait<=0){left--;wait=.55;impact(t.x,t.y-t.r,o.c,o.ult)}hp=t.hp}})};
})();
