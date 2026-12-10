/* ===== BALL BRAWL: NEW AREAS 29-34 (v2.12.0) =====
   Painted scenery for six new campaign areas (levels 169-204) + their living-atmosphere recipes (js/23).
   Area data (names, bosses, stories) lives in js/12; this file only draws them.
     28 Thunder Peak Monastery   29 Sakura Moon Palace   30 Infinity Castle
     31 Twin Sun Plains          32 Cursed Metro Ruins    33 Moon Rabbit Realm */
(()=>{
const TAU=Math.PI*2;
const sn=(a,i)=>{const x=Math.sin(a*127.1+i*311.7)*43758.5;return x-Math.floor(x)};
function bg(k,A,VW,VH,GY){
 const m2=w=>{const c=document.createElement('canvas');c.width=w;c.height=VH;return c},FW=VW+240,NW=VW+400,
 sky=m2(VW),far=m2(FW),near=m2(NW),gd=m2(VW),S=sky.getContext('2d'),F=far.getContext('2d'),N=near.getContext('2d'),D=gd.getContext('2d');
 const lg=(g,y0,y1,c0,c1)=>{const q=g.createLinearGradient(0,y0,0,y1);q.addColorStop(0,c0);q.addColorStop(1,c1);return q},
 gl=(g,x,y,r,c)=>{const q=g.createRadialGradient(x,y,0,x,y,r);q.addColorStop(0,c);q.addColorStop(1,'#0000');g.fillStyle=q;g.fillRect(x-r,y-r,r*2,r*2)},
 pl=(g,p,c)=>{g.fillStyle=c;g.beginPath();p.forEach((q,i)=>i?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1]));g.closePath();g.fill()},
 dots=(n,c,a,ymax)=>{S.fillStyle=c;for(let i=0;i<n;i++){S.globalAlpha=a*(.3+sn(1,i)*.7);S.fillRect(sn(2,i)*VW,sn(3,i)*(ymax||GY*.8),2,2)}S.globalAlpha=1},
 disc=(g,x,y,r,c)=>{g.fillStyle=c;g.beginPath();g.arc(x,y,r,0,TAU);g.fill()},
 /* pagoda: tiers of curved roofs on a body */
 pagoda=(g,x,base,w,tiers,body,roof,trim,win)=>{let y=base,ww=w;for(let t=0;t<tiers;t++){const h=w*.2;g.fillStyle=body;g.fillRect(x-ww*.4,y-h,ww*.8,h);if(win){g.fillStyle=win;for(let j=-1;j<=1;j++)g.fillRect(x+j*ww*.24-3,y-h*.75,6,h*.5)}
   g.fillStyle=roof;g.beginPath();g.moveTo(x-ww*.62,y-h+2);g.quadraticCurveTo(x-ww*.34,y-h-2,x-ww*.28,y-h-w*.12);g.lineTo(x+ww*.28,y-h-w*.12);g.quadraticCurveTo(x+ww*.34,y-h-2,x+ww*.62,y-h+2);g.quadraticCurveTo(x,y-h+w*.05,x-ww*.62,y-h+2);g.fill();
   g.fillStyle=trim;g.fillRect(x-ww*.62,y-h,ww*1.24,2);y-=h+w*.1;ww*=.78}
  g.fillStyle=trim;g.fillRect(x-1.5,y-w*.2,3,w*.2)},
 /* cel highlight on trunk-like rect */
 pil=(g,x,y,w,h,c1,c2)=>{g.fillStyle=c1;g.fillRect(x,y,w,h);g.fillStyle=c2;g.fillRect(x+w*.62,y,w*.38,h)};
 if(k===28){/* THUNDER PEAK MONASTERY */
  S.fillStyle=lg(S,0,GY,'#070b1c','#3a5a8c');S.fillRect(0,0,VW,VH);dots(50,'#cfe0ff',.6,150);
  for(let i=0;i<9;i++){const x=sn(3,i)*VW,y=10+sn(4,i)*70,w=120+sn(5,i)*160;S.fillStyle='#16203c';S.globalAlpha=.85;S.beginPath();S.ellipse(x,y,w,26+sn(6,i)*22,0,0,TAU);S.fill();S.fillStyle='#2a3c66';S.beginPath();S.ellipse(x-10,y-8,w*.8,16,0,0,TAU);S.fill()}S.globalAlpha=1;
  gl(S,400,GY-40,300,'#7aa0e044');
  for(let i=0;i<3;i++){const c=['#2a3a62','#1c2848','#121a34'][i];F.fillStyle=c;F.beginPath();F.moveTo(0,GY);for(let x=0;x<=FW;x+=14)F.lineTo(x,GY-90-i*10-(Math.abs(Math.sin(x*(.006+i*.002)+i*2))*(150-i*25))-sn(8+i,x/14)*18);F.lineTo(FW,GY);F.fill();
   F.fillStyle='#e8f0ff'+(['55','44','33'][i]);F.beginPath();F.moveTo(0,GY);for(let x=0;x<=FW;x+=14){const y=GY-90-i*10-(Math.abs(Math.sin(x*(.006+i*.002)+i*2))*(150-i*25))-sn(8+i,x/14)*18;F.lineTo(x,y)}for(let x=FW;x>=0;x-=14){const y=GY-90-i*10-(Math.abs(Math.sin(x*(.006+i*.002)+i*2))*(150-i*25))-sn(8+i,x/14)*18;F.lineTo(x,y+7)}F.fill()}
  pagoda(F,640,GY-150,180,5,'#2a1a2a','#1a1226','#ffd84a','#ffd84a');gl(F,640,GY-200,120,'#ffd84a33');
  pagoda(F,200,GY-120,90,3,'#2a1a2a','#1a1226','#c8a02a','#ffd84a');
  for(let x=-10;x<FW;x+=170){F.strokeStyle='#0a1020';F.lineWidth=3;F.beginPath();F.moveTo(x,GY);F.lineTo(x,GY-24-sn(2,x)*18);F.stroke()}
  for(let x=30;x<NW;x+=150){const h=70+sn(3,x)*90;N.fillStyle='#0c1426';pl(N,[[x,GY],[x+14,GY-h],[x+28,GY-h*.6],[x+44,GY-h*.95],[x+56,GY]],'#0c1426');for(let j=0;j<4;j++)pl(N,[[x+28-30+j*4,GY-h*.15-j*h*.2],[x+28,GY-h*.55-j*h*.2-18],[x+28+30-j*4,GY-h*.15-j*h*.2]],'#0a1a24')}
  for(let x=90;x<NW;x+=300){N.fillStyle='#1a2236';N.fillRect(x,GY-120,12,120);N.fillStyle='#2a3450';N.fillRect(x+7,GY-120,5,120);N.fillStyle='#ffd84a';N.fillRect(x-14,GY-134,40,5);N.fillRect(x-4,GY-124,20,3);gl(N,x+6,GY-150,34,'#ffd84a55');pl(N,[[x+6,GY-150],[x+10,GY-134],[x+2,GY-134]],'#ffe890')}
  D.fillStyle=lg(D,GY,VH,'#2a3248','#121826');D.fillRect(0,GY,VW,VH-GY);D.fillStyle='#4a5a7e';D.fillRect(0,GY,VW,4);D.strokeStyle='#0a0e1a';D.lineWidth=2;for(let y=GY+22;y<VH;y+=22){D.beginPath();D.moveTo(0,y);D.lineTo(VW,y);D.stroke()}for(let y=GY+22,r=0;y<VH+22;y+=22,r++)for(let x=(r%2)*40;x<VW;x+=80){D.beginPath();D.moveTo(x,y-22);D.lineTo(x,y);D.stroke()}
  D.strokeStyle='#ffd84a99';D.lineWidth=2;for(let x=40;x<VW;x+=160){D.beginPath();D.arc(x,GY+36,13,0,TAU);D.stroke();D.beginPath();D.moveTo(x-9,GY+36);D.lineTo(x+9,GY+36);D.moveTo(x,GY+27);D.lineTo(x,GY+45);D.stroke()}
 }else if(k===29){/* SAKURA MOON PALACE */
  S.fillStyle=lg(S,0,GY,'#1a0a36','#ff9ac8');S.fillRect(0,0,VW,VH);dots(70,'#ffe8f4',.8,190);gl(S,400,125,340,'#ff8ac888');
  disc(S,400,125,82,'#fff0f6');S.fillStyle='#ffc8e0';for(const[x,y,r]of[[372,108,13],[420,140,18],[394,150,8],[430,100,7],[366,142,9]]){S.beginPath();S.arc(x,y,r,0,TAU);S.fill()}
  S.fillStyle='#ffffff88';S.beginPath();S.arc(400,125,82,0,TAU);S.arc(380,115,82,0,TAU,true);S.fill();
  for(let i=0;i<4;i++){F.fillStyle=['#7a3a7a','#5a2a64','#3e1c52','#2a1240'][i]+'cc';F.beginPath();F.moveTo(0,GY);for(let x=0;x<=FW;x+=16)F.lineTo(x,GY-60-i*8-(Math.abs(Math.sin(x*.006+i*1.7))*(90-i*10))-sn(9+i,x/16)*10);F.lineTo(FW,GY);F.fill()}
  pagoda(F,560,GY-96,200,5,'#4a1a4a','#2a0e34','#ff7ac0','#ffd8a0');gl(F,560,GY-170,150,'#ff9ac855');pagoda(F,310,GY-70,110,3,'#4a1a4a','#2a0e34','#ff7ac0','#ffd8a0');
  F.fillStyle='#2a0e34';F.fillRect(0,GY-30,FW,30);
  const tree=(g,x,h,w)=>{g.strokeStyle='#2a1226';g.lineWidth=w*.07;g.lineCap='round';g.beginPath();g.moveTo(x,GY);g.bezierCurveTo(x-w*.1,GY-h*.4,x+w*.12,GY-h*.7,x+w*.03,GY-h);g.stroke();g.beginPath();g.moveTo(x+w*.04,GY-h*.62);g.quadraticCurveTo(x+w*.3,GY-h*.8,x+w*.42,GY-h*.82);g.moveTo(x,GY-h*.5);g.quadraticCurveTo(x-w*.25,GY-h*.7,x-w*.4,GY-h*.74);g.stroke();
   for(let i=0;i<22;i++){const a=sn(x,i)*TAU,rr=sn(i,x)*w*.5,cx=x+Math.cos(a)*rr,cy=GY-h*.85+Math.sin(a)*rr*.5,r=w*(.1+sn(x,i+9)*.12);g.fillStyle=['#ff9ac8','#ffc0dc','#ff7ab4','#ffe0ee'][i%4];g.beginPath();g.arc(cx,cy,r,0,TAU);g.fill()}
   g.fillStyle='#ffffff55';for(let i=0;i<9;i++){g.beginPath();g.arc(x+(sn(i,x)-.5)*w*.8,GY-h*.95-sn(x,i)*w*.2,w*.05,0,TAU);g.fill()}};
  for(let x=70;x<NW;x+=260)tree(N,x,150+sn(1,x)*80,150+sn(2,x)*50);
  for(const x of[240,740]){N.fillStyle='#c8283a';N.fillRect(x-48,GY-130,12,130);N.fillRect(x+36,GY-130,12,130);N.fillStyle='#8a1a2a';N.fillRect(x-62,GY-146,124,12);N.fillStyle='#c8283a';N.fillRect(x-70,GY-156,140,10);N.fillRect(x-48,GY-104,96,8);N.fillStyle='#ff9ac8';N.fillRect(x-70,GY-156,140,3)}
  D.fillStyle=lg(D,GY,VH,'#4a2048','#1e0c24');D.fillRect(0,GY,VW,VH-GY);D.fillStyle='#ff9ac8';D.fillRect(0,GY,VW,4);D.strokeStyle='#ffc0dc44';D.lineWidth=2;for(let i=0;i<5;i++){D.beginPath();D.ellipse(400,GY+48,90+i*80,12+i*8,0,0,TAU);D.stroke()}
  for(let i=0;i<70;i++){D.fillStyle=['#ff9ac8','#ffc0dc','#ffe0ee'][i%3]+'cc';D.beginPath();D.ellipse(sn(1,i)*VW,GY+8+sn(2,i)*60,4,2,sn(3,i)*3,0,TAU);D.fill()}
 }else if(k===30){/* INFINITY CASTLE */
  S.fillStyle=lg(S,0,GY,'#07030e','#3a1428');S.fillRect(0,0,VW,VH);gl(S,400,200,360,'#ff6a3a33');
  const room=(g,x,y,w,h,rot,c)=>{g.save();g.translate(x,y);g.rotate(rot);g.fillStyle='#120610';g.fillRect(-w/2,-h/2,w,h);g.fillStyle='#2a1218';g.fillRect(-w/2,-h/2,w,6);g.fillRect(-w/2,h/2-6,w,6);g.fillStyle=c;for(let i=0;i<Math.floor(w/26);i++){g.fillRect(-w/2+10+i*26,-h/2+14,16,h-30)}g.fillStyle='#120610';for(let i=0;i<Math.floor(w/26);i++){g.fillRect(-w/2+17+i*26,-h/2+14,2,h-30);g.fillRect(-w/2+10+i*26,-h/2+h*.45,16,2)}g.fillStyle='#4a1a22';g.fillRect(-w/2-8,-h/2-10,w+16,8);g.restore()};
  for(const[x,y,w,h,r,c]of[[120,110,150,70,.22,'#ffb060aa'],[330,60,120,60,-.3,'#ff8a50aa'],[560,140,170,76,.12,'#ffc070aa'],[790,70,130,64,-.2,'#ff9a60aa'],[960,160,140,70,.3,'#ffb060aa'],[470,230,100,50,-.15,'#ff8a50aa']]){room(F,x,y,w,h,r,c);gl(F,x,y,w*.8,'#ff8a5033')}
  for(let i=0;i<5;i++){const x=80+i*220,y=GY-30-sn(4,i)*70;F.strokeStyle='#2a1218';F.lineWidth=7;F.beginPath();for(let s=0;s<8;s++){F.lineTo(x+s*14,y-s*10)}F.stroke();F.strokeStyle='#4a1a22';F.lineWidth=2;F.beginPath();for(let s=0;s<8;s++)F.lineTo(x+s*14,y-s*10-5);F.stroke()}
  for(let x=20;x<NW;x+=190){N.fillStyle='#1a0a10';N.fillRect(x,0,26,GY);N.fillStyle='#3a1620';N.fillRect(x+16,0,10,GY);N.fillStyle='#5a2430';N.fillRect(x-4,GY-14,34,14);N.fillRect(x-4,0,34,12);
   N.fillStyle='#4a1a22';N.fillRect(x+26,34,150,8);for(let j=0;j<3;j++){const lx=x+50+j*50,ly=42;N.strokeStyle='#0a0408';N.lineWidth=1.5;N.beginPath();N.moveTo(lx,ly);N.lineTo(lx,ly+16);N.stroke();gl(N,lx,ly+32,34,'#ff5a3a66');N.fillStyle='#e8402a';N.beginPath();N.ellipse(lx,ly+30,10,14,0,0,TAU);N.fill();N.fillStyle='#ffc070';N.fillRect(lx-6,ly+26,12,8);N.fillStyle='#2a0a0a';N.fillRect(lx-7,ly+16,14,3);N.fillRect(lx-7,ly+43,14,3)}}
  D.fillStyle=lg(D,GY,VH,'#3a1c1a','#160a0c');D.fillRect(0,GY,VW,VH-GY);D.fillStyle='#d8503a';D.fillRect(0,GY,VW,4);D.fillStyle='#e8c890';D.fillRect(0,GY+4,VW,3);
  for(let x=0,i=0;x<VW;x+=100,i++){D.fillStyle=i%2?'#2e1614':'#3a1c18';D.fillRect(x,GY+7,100,VH-GY);D.strokeStyle='#1a0808';D.lineWidth=3;D.strokeRect(x,GY+7,100,VH-GY);D.strokeStyle='#a8683a66';D.lineWidth=1.5;for(let y=GY+22;y<VH;y+=15){D.beginPath();D.moveTo(x+4,y);D.lineTo(x+96,y);D.stroke()}D.fillStyle='#d8503a';D.fillRect(x+46,GY+7,8,VH-GY)}
 }else if(k===31){/* TWIN SUN PLAINS */
  S.fillStyle=lg(S,0,GY,'#1a6a58','#dcffb4');S.fillRect(0,0,VW,VH);
  for(let i=0;i<7;i++){S.fillStyle='#ffffff33';S.beginPath();S.ellipse(sn(1,i)*VW,30+sn(2,i)*150,70+sn(3,i)*90,12+sn(4,i)*10,0,0,TAU);S.fill()}
  gl(S,250,105,230,'#fff8b0aa');disc(S,250,105,34,'#fffde0');gl(S,560,66,160,'#ffe08aaa');disc(S,560,66,21,'#fff2c0');
  for(const[x,w,h,c1,c2]of[[60,110,210,'#2a8a78','#1c6a5c'],[330,150,170,'#3a9a80','#26745e'],[620,100,250,'#2a8a78','#1c6a5c'],[850,170,190,'#3a9a80','#26745e'],[1000,90,150,'#2a8a78','#1c6a5c']]){F.fillStyle=c1;F.beginPath();F.moveTo(x-w/2,GY);F.lineTo(x-w*.4,GY-h*.7);F.quadraticCurveTo(x-w*.35,GY-h,x,GY-h);F.quadraticCurveTo(x+w*.35,GY-h,x+w*.4,GY-h*.7);F.lineTo(x+w/2,GY);F.fill();F.fillStyle=c2;F.beginPath();F.moveTo(x+w*.1,GY);F.lineTo(x+w*.12,GY-h*.9);F.quadraticCurveTo(x+w*.35,GY-h,x+w*.4,GY-h*.7);F.lineTo(x+w/2,GY);F.fill();F.fillStyle='#ffffff22';for(let j=0;j<5;j++)F.fillRect(x-w*.36+j*4,GY-h*.7+j*8,w*.5,2)}
  F.fillStyle='#38b08a';F.beginPath();F.moveTo(0,GY);for(let x=0;x<=FW;x+=20)F.lineTo(x,GY-24-Math.sin(x*.012)*12);F.lineTo(FW,GY);F.fill();
  for(let x=40;x<NW;x+=170){const h=60+sn(2,x)*70;N.strokeStyle='#5a3a22';N.lineWidth=10;N.lineCap='round';N.beginPath();N.moveTo(x,GY);N.quadraticCurveTo(x+10,GY-h*.6,x,GY-h);N.stroke();for(let j=0;j<3;j++){const rx=x+(j-1)*20,ry=GY-h-6+Math.abs(j-1)*8;N.fillStyle=['#9affc0','#7ae8a0','#b8ffd0'][j];N.beginPath();N.ellipse(rx,ry,24,16,(j-1)*.4,0,TAU);N.fill();N.fillStyle='#ffffff55';N.beginPath();N.ellipse(rx-5,ry-5,12,6,(j-1)*.4,0,TAU);N.fill()}}
  for(let x=100;x<NW;x+=270){N.fillStyle='#2aa0c0';N.beginPath();N.ellipse(x,GY-2,70,10,0,0,TAU);N.fill();N.fillStyle='#aaf0ff88';N.beginPath();N.ellipse(x-14,GY-4,38,4,0,0,TAU);N.fill()}
  D.fillStyle=lg(D,GY,VH,'#2aa8b8','#176a84');D.fillRect(0,GY,VW,VH-GY);D.fillStyle='#8affc8';D.fillRect(0,GY,VW,5);
  for(let x=0;x<VW;x+=9){const h=6+sn(1,x)*12;D.strokeStyle=['#5affc0','#8affd8','#3ad8b0'][(x/9)%3|0];D.lineWidth=2;D.beginPath();D.moveTo(x,GY+4);D.lineTo(x+3,GY-h+2);D.stroke()}
  D.fillStyle='#ffffff2a';for(let i=0;i<46;i++)D.fillRect(sn(2,i)*VW,GY+12+sn(3,i)*70,16,2);
 }else if(k===32){/* CURSED METRO RUINS */
  S.fillStyle=lg(S,0,GY,'#07030c','#6a1428');S.fillRect(0,0,VW,VH);dots(40,'#ffc8d8',.5,140);gl(S,330,110,300,'#ff2a4a66');disc(S,330,110,56,'#ff4a5a');disc(S,340,104,52,'#a81a30');S.fillStyle='#ff4a5a';S.beginPath();S.arc(330,110,56,0,TAU);S.arc(346,102,56,0,TAU,true);S.fill();
  for(let x=0;x<FW;x+=80){const h=100+sn(3,x)*180,w=54+sn(4,x)*24;F.fillStyle='#14081c';F.beginPath();F.moveTo(x,GY);F.lineTo(x,GY-h);F.lineTo(x+w*.4,GY-h-sn(5,x)*14);F.lineTo(x+w*.7,GY-h+sn(6,x)*30);F.lineTo(x+w,GY-h+10);F.lineTo(x+w,GY);F.fill();F.fillStyle='#1e0e2c';F.fillRect(x+w*.72,GY-h+14,w*.28,h);
   for(let y=GY-h+16;y<GY-8;y+=13)for(let j=0;j<3;j++){const r=sn(x+j,y);if(r>.8){F.fillStyle='#ff4a6a';F.fillRect(x+6+j*14,y,6,6)}else if(r>.72){F.fillStyle='#c060ff';F.fillRect(x+6+j*14,y,6,6)}}}
  gl(F,500,GY-110,160,'#c83aff22');
  for(let x=50;x<NW;x+=230){N.fillStyle='#240a30';N.fillRect(x,GY-150,6,150);N.fillRect(x-30,GY-150,66,5);N.strokeStyle='#14081c';N.lineWidth=1.5;N.beginPath();N.moveTo(x-30,GY-150);N.quadraticCurveTo(x+96,GY-120,x+230-30,GY-150);N.stroke();
   N.fillStyle='#e8d8c0';for(let j=1;j<5;j++){const t=j/5,lx=x-30+200*t,ly=(1-t)*(1-t)*(GY-150)+2*t*(1-t)*(GY-120)+t*t*(GY-150);N.fillRect(lx-3,ly,6,16);N.fillStyle='#c83a3a';N.fillRect(lx-1,ly+3,2,9);N.fillStyle='#e8d8c0'}}
  for(const x of[160,720,1020]){N.fillStyle='#c8283a';N.fillRect(x-40,GY-110,10,110);N.fillRect(x+30,GY-110,10,110);N.fillStyle='#5a0e1c';N.fillRect(x-54,GY-124,108,10);N.fillStyle='#c8283a';N.fillRect(x-62,GY-132,124,9);gl(N,x,GY-60,70,'#ff2a4a22')}
  D.fillStyle=lg(D,GY,VH,'#241a2c','#0c0812');D.fillRect(0,GY,VW,VH-GY);D.fillStyle='#8a3aff';D.fillRect(0,GY,VW,3);D.fillStyle='#e8d8c044';for(let x=20;x<VW;x+=90)D.fillRect(x,GY+36,46,4);
  D.strokeStyle='#c83aff';D.lineWidth=2;D.lineJoin='round';for(let x=30;x<VW;x+=130){D.beginPath();D.moveTo(x,GY+4);let cx=x,cy=GY+4;for(let s=0;s<5;s++){cx+=(sn(x,s)-.4)*30;cy+=12+sn(s,x)*12;D.lineTo(cx,cy)}D.stroke()}
 }else if(k===33){/* MOON RABBIT REALM */
  S.fillStyle=lg(S,0,GY,'#1a0830','#d8a0f0');S.fillRect(0,0,VW,VH);dots(120,'#ffffff',.9,230);gl(S,400,140,400,'#ffffff55');
  for(let i=5;i>=1;i--){S.strokeStyle=['#c85aff','#ff6ac8','#ffffff','#8ad8ff','#c85aff'][i-1]+'55';S.lineWidth=3;S.beginPath();S.arc(400,140,110+i*34,0,TAU);S.stroke()}
  disc(S,400,140,112,'#fffaff');S.fillStyle='#e8d0f4';for(const[x,y,r]of[[350,110,22],[430,170,26],[380,185,12],[455,115,10],[345,160,9]]){S.beginPath();S.arc(x,y,r,0,TAU);S.fill()}
  S.fillStyle='#d8b8ec';S.beginPath();S.ellipse(400,126,16,40,-.3,0,TAU);S.fill();S.beginPath();S.ellipse(430,122,13,36,.3,0,TAU);S.fill();disc(S,414,168,24,'#d8b8ec');
  for(let i=0;i<5;i++){F.fillStyle=['#5a3a8a','#4a2a78','#3a1e66'][i%3]+'cc';const x=50+i*230,y=GY-120-sn(2,i)*70;F.beginPath();F.moveTo(x-70,y+10);F.lineTo(x+70,y+10);F.lineTo(x+40,y+36);F.lineTo(x-10,y+90+sn(3,i)*30);F.lineTo(x-40,y+36);F.fill();F.fillStyle='#e8d0f4';F.fillRect(x-70,y,140,10);gl(F,x,y,70,'#ffffff33');pil(F,x-22,y-52,10,52,'#c8b0e0','#a890c8');pil(F,x+14,y-40,10,40,'#c8b0e0','#a890c8')}
  for(let x=40;x<NW;x+=190){const h=90+sn(2,x)*90;for(let j=-2;j<=2;j++){N.fillStyle=['#8a60c8','#b890e8','#d8b8f4','#b890e8','#8a60c8'][j+2];N.beginPath();N.moveTo(x+j*16,GY);N.quadraticCurveTo(x+j*26-8,GY-h*.5,x+j*34,GY-h+Math.abs(j)*18);N.quadraticCurveTo(x+j*20+10,GY-h*.5,x+j*16+22,GY);N.fill()}gl(N,x,GY-h*.6,70,'#d8b8f444')}
  D.fillStyle=lg(D,GY,VH,'#6a4a9a','#2a1650');D.fillRect(0,GY,VW,VH-GY);D.fillStyle='#ffffff';D.fillRect(0,GY,VW,3);
  gl(D,400,GY+2,300,'#ffffff44');D.fillStyle='#ffffff33';D.beginPath();D.ellipse(400,GY+46,80,34,0,0,TAU);D.fill();D.strokeStyle='#ffffff55';D.lineWidth=1.5;for(let i=0;i<6;i++){D.beginPath();D.ellipse(400,GY+46,40+i*60,14+i*10,0,0,TAU);D.stroke()}
  D.fillStyle='#ffffff55';for(let i=0;i<30;i++)D.fillRect(sn(1,i)*VW,GY+8+sn(2,i)*76,22,2)
 }
 return{sky,far,near,gd}}
window.BBNA={bg};
/* ---- atmosphere recipes (appended to BBAV.RC, indexes 28..33) ---- */
const M=(t,n,c,sz,o)=>['motes',Object.assign({t,n,c,sz},o)],VIG=(a,c,r)=>['vig',{a,c,r:r||.3}],GR=(c,a,m)=>['grade',{c,a,m}];
const STORM={lit:'#7f94c8',mid:'#4a5a8c',shade:'#222c52'},ROSE={lit:'#ffd8ec',mid:'#ff9ac8',shade:'#a8508a'},MINT={lit:'#ffffff',mid:'#e0ffd8',shade:'#8ad8b0'},VIO={lit:'#f4e8ff',mid:'#d0b0f0',shade:'#8a60c0'},BLOOD={lit:'#a8506a',mid:'#5a1a3a',shade:'#2a0a1c'};
const R=[
/* 28 Thunder Peak Monastery */{bl:{far:[.7,.8],near:[.65,.8]},
 sky:[['stars',{n:50,y:[0,130],c:['#ffffff','#cfe0ff'],a:.6}],['clouds',{n:7,y:[-10,110],sp:[14,30],sc:[1.2,2],par:.03,tint:STORM,a:.9}],['lightning',{x:[60,740],yEnd:250,c:'#ffe890',every:[2.2,5],flash:.42}],['lightning',{x:[300,700],yEnd:200,c:'#bfe0ff',every:[4,9],flash:.3}]],
 far:[['pulse',{x:640,y:185,r:130,c:'#ffd84a',a:.35,sp:1.4}],['mist',{y:220,h:110,c:'#a8c0e8',a:.3,sp:-10,par:.05}]],near:[['pulse',{x:390,y:185,r:40,c:'#ffd84a',a:.5,sp:2},],],gnd:[['gline',{c:'#ffd84a',a:.6}]],
 fg:[M('rain',60,['#cfe0ff'],[1,1],{vx:[-100,-130],vy:[600,760],a:.3,fg:1,par:.2}),M('spark',30,['#ffe890','#bfe0ff'],[1.2,2.4],{rise:[400,360],vy:[-30,-80],vx:[-10,14],sw:12,a:.8}),M('fly',20,['#ffe890'],[1,2],{vx:[-6,6],vy:[-10,-2],tw:1,a:.7,sw:14,y:[80,336]}),['flash',{c:'#d0e0ff'}],GR('#4a70c0',.22),VIG(.5,'#000818')]},
/* 29 Sakura Moon Palace */{bl:{sky:[.9,.5],far:[.7,.5]},
 sky:[['rays',{x:400,y:125,ang:1.57,spread:2.6,len:560,n:12,c:'#ffc0dc',a:.2}],['sun',{x:400,y:125,r:82,c:'#fff0f6',h:'#ff9ac8',rays:0,a:.7}],['clouds',{n:4,y:[40,150],sp:[3,7],sc:[1,1.6],par:.02,tint:ROSE,a:.45}],['shoot',{every:[4,9],ang:.55,c:'#ffd8ec'}]],
 far:[['birds',{n:4,y:[60,150],c:'#2a1030',sp:[18,26]}],['mist',{y:230,h:100,c:'#ffb0d8',a:.3,sp:5,par:.05}]],near:[],gnd:[['gline',{c:'#ff9ac8',a:.65}],['ripple',{c:'#ffc0dc',a:.4}]],
 fg:[M('petal',44,['#ffc4dc','#ff9ac8','#ffffff','#ffd8ec'],[3,5.5],{vx:[-40,-90],vy:[26,56],sw:30,rot:2.5}),M('fly',30,['#ffd8ec','#ffe890'],[1,2.2],{vx:[-6,6],vy:[-10,-2],tw:1,a:.8,sw:16,y:[60,336]}),M('petal',7,['#ffc4dc'],[10,16],{a:.5,par:.6,vx:[-110,-150],vy:[40,80],fg:1,sw:30}),['flare',{x:400,y:125,c:'#ffd0e8',c2:'#c8a0ff',a:.7}],GR('#ff7ac0',.2),VIG(.45,'#200028')]},
/* 30 Infinity Castle */{bl:{far:[.55,1],near:[.5,1]},
 sky:[['stars',{n:30,y:[0,100],c:['#ffd8c0'],a:.4}]],
 far:[['mist',{y:200,h:130,c:'#a83a28',a:.26,sp:6,par:.05}],['motes',{t:'lantern',n:12,c:['#ff8a50','#ffc070','#ff5a3a'],sz:[3,6],rise:[400,380],vy:[-10,-22],vx:[-3,3],sw:14,a:.9}]],near:[],gnd:[['gline',{c:'#ff6a3a',a:.8}]],
 fg:[M('dot',50,['#ffc070','#ff8a50'],[1,2.2],{vx:[-6,6],vy:[-12,-3],tw:1,a:.7,sw:12}),M('ash',22,['#6a4a42','#3a2a28'],[1.5,3],{vx:[-8,8],vy:[10,26],sw:14,a:.5}),['bokeh',{n:8,sz:[16,44],c:['#ff6a3a','#ffc070'],a:.09,par:.5}],GR('#ff5a30',.2),VIG(.55,'#100004')]},
/* 31 Twin Sun Plains */{bl:{sky:[.9,.5]},
 sky:[['rays',{x:250,y:105,ang:2.1,spread:1.3,len:600,n:9,c:'#fff8b0',a:.3}],['sun',{x:250,y:105,r:34,c:'#fffde0',h:'#fff0a0',rays:14}],['sun',{x:560,y:66,r:21,c:'#fff2c0',h:'#ffd070',rays:8}],['clouds',{n:6,y:[10,150],sp:[3,9],sc:[.8,1.5],par:.02,tint:MINT,a:.7}]],
 far:[['birds',{n:4,y:[60,140],c:'#14503e',sp:[22,30]}],['mist',{y:225,h:90,c:'#e0ffe0',a:.3,sp:5,par:.05}]],near:[],gnd:[['gline',{c:'#8affd0',a:.55}],['shimmer',{y:[300,334],n:8,a:.07,c:'#ffffff'}]],
 fg:[M('leaf',20,['#b8ffd0','#8affc0','#e0ffe0'],[2.6,4.4],{vx:[-30,-60],vy:[20,40],sw:20,rot:2}),M('dot',34,['#fff8c0','#c8ffe0'],[1,2.2],{vx:[-6,6],vy:[-9,-2],tw:1,a:.75,sw:14,y:[60,336]}),['flare',{x:250,y:105,c:'#fff8c0',c2:'#8affd0',a:.8}],GR('#8affc0',.14),VIG(.35,'#04281e')]},
/* 32 Cursed Metro Ruins */{bl:{sky:[.9,.5],far:[.6,.8]},
 sky:[['stars',{n:40,y:[0,140],c:['#ffc8d8'],a:.5}],['sun',{x:330,y:110,r:56,c:'#ff4a5a',h:'#ff2a4a',rays:0,a:.7}],['clouds',{n:5,y:[10,150],sp:[6,12],sc:[1.2,2],par:.03,tint:BLOOD,a:.6}],['lightning',{x:[60,740],yEnd:240,c:'#d870ff',every:[3.5,8],flash:.3}]],
 far:[['mist',{y:235,h:110,c:'#a83a8a',a:.3,sp:8,par:.06}]],near:[['mist',{y:270,h:80,c:'#c83aff',a:.18,sp:-10,par:.12}]],gnd:[['gline',{c:'#c83aff',a:.8}],['pulse',{x:400,y:345,r:380,c:'#8a3aff',a:.2,sp:1.3}]],
 fg:[M('rune',16,['#d870ff','#ff4a6a'],[5,9],{rise:[380,360],vy:[-14,-30],vx:[-4,4],sw:18,a:.8,tw:1}),M('ash',30,['#7a5a7a','#4a3050'],[1.5,3],{vx:[-14,-4],vy:[16,38],sw:16,a:.6}),M('ember',16,['#ff4a6a','#d870ff'],[1.2,2.4],{rise:[400,380],vy:[-24,-60],vx:[-8,12],sw:12,a:.8}),['bokeh',{n:6,sz:[16,40],c:['#c83aff','#ff4a6a'],a:.08,par:.5}],GR('#a030c0',.22),VIG(.6,'#080010')]},
/* 33 Moon Rabbit Realm */{bl:{sky:[.85,.6],far:[.7,.5]},
 sky:[['stars',{n:110,y:[0,250],c:['#ffffff','#f4d0ff','#c0d8ff'],a:.9}],['aurora',{y:30,h:150,cols:['#c85aff','#ff6ac8','#8ad8ff'],amp:16,a:.25,dy:18}],['sun',{x:400,y:140,r:112,c:'#fffaff',h:'#e8c0ff',rays:0,a:.75}],['halo',{x:400,y:140,r:170,ry:170,rings:[1,1.25,1.5],c:'#ffffff',a:.45,w:1.5,sp:8}],['shoot',{every:[3,7],ang:.5,c:'#f4e0ff'}]],
 far:[['mist',{y:230,h:110,c:'#e8c8ff',a:.28,sp:5,par:.05}]],near:[],gnd:[['gline',{c:'#ffffff',a:.8}],['ripple',{c:'#ffffff',a:.5}],['pulse',{x:400,y:352,r:320,c:'#f4e0ff',a:.2,sp:1.1}]],
 fg:[M('petal',22,['#ffffff','#f4e0ff','#e0c0ff'],[2.6,4.6],{vx:[-20,20],vy:[16,34],sw:30,rot:1.5}),M('orb',12,['#f4e0ff','#ffffff'],[5,9],{rise:[380,360],vy:[-12,-26],vx:[-3,3],sw:20,a:.45,tw:1}),M('shard',28,['#ffffff','#f4d0ff'],[2,3.6],{tw:1,a:.9,vx:[0,0],vy:[0,0],y:[20,330]}),['bokeh',{n:8,sz:[16,44],c:['#ffffff','#e0b0ff'],a:.1,par:.5}],['flare',{x:400,y:140,c:'#fff0ff',c2:'#c8a0ff',a:.8}],GR('#d090f0',.2),VIG(.5,'#100028')]}
];
const add=()=>{if(window.BBAV&&BBAV.RC)for(let i=0;i<R.length;i++)BBAV.RC[28+i]=R[i]};add();
/* v2.12.1: js/12 draws the home screen before the anime sprites (js/19) are installed, so fighters showed their OLD look until you left and re-entered home. Redraw once everything has loaded. */
const fixHome=()=>{try{if(window.BBINT&&!BBINT.G&&document.querySelector('.hm'))BBINT.home()}catch(e){}};
if(document.readyState==='complete')setTimeout(fixHome,0);else addEventListener('load',()=>setTimeout(fixHome,0));
})();
