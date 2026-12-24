/* ===== ЧАСТЬ 4: подземная пещера — паркур, награды, секреты, атмосфера; фикс выбора E у костра ===== */
(()=>{
const F=(c,a,b,w,h)=>{X.fillStyle=c;X.fillRect(a,b,w,h)};
const hs=n=>{const s=Math.sin(n*127.1+311.7)*43758.5453;return s-Math.floor(s)};
const me=()=>S.world.me||(S.world.me={h:20,f:20});
const save4=()=>{try{typeof sv=='function'&&sv()}catch(e){}};
const view=x=>x-cam>-50&&x-cam<370;
/* --- новые находки --- */
IT.amber=['🟠','Янтарь с жуком'];IT.fossil=['🦴','Окаменелый зуб'];
(window.DESC||(window.DESC={})).amber='Необычная находка: в смоле застыл древний жук';
window.DESC.fossil='Необычная находка: зуб хищника юрского периода';
const px=(g,c,a,b,w,h)=>{g.fillStyle=c;g.fillRect(a,b,w,h)};
window.DR.amber=g=>{px(g,'#7a3a08',4,3,8,11);px(g,'#c8741a',5,2,6,12);px(g,'#f0a82a',5,3,6,10);px(g,'#ffd870',6,4,2,3);px(g,'#3a2008',8,8,3,2);px(g,'#3a2008',7,9,1,3);px(g,'#3a2008',10,10,1,2)};
window.DR.fossil=g=>{px(g,'#8a7a5a',6,2,4,3);px(g,'#e8dcc0',5,4,6,8);px(g,'#fff4d8',6,5,2,5);px(g,'#b8a888',9,6,2,6);px(g,'#e8dcc0',6,11,4,3)};
ACH.push(['dsec','Искатель тайн','Найти тайную комнату в подземелье']);
/* --- сборка улучшенной пещеры --- */
const LOOT={
 dn_a:[['crystal',3],['feather',2],['fiber',6],['amber',1],['bandage',2]],
 dn_b:[['feather',4],['stone',8],['torch',4],['fossil',1],['steak',2]],
 dn_c:[['crystal',4],['steak',2],['bandage',3],['feather',2]],
 dn_s1:[['fossil',1],['fiber',8],['bandage',2],['torch',3]],
 dn_s2:[['amber',2],['crystal',3],['feather',3],['steak',2]],
 dsec1:[['crystal',6],['feather',5],['amber',2],['fossil',2],['torch',6],['steak',4],['bandage',4],['stone',10],['fiber',10]]};
function improve(o){
 const f=S.fl,W=S.world,B=W.box||(W.box={}),sol=o.sol,E=o.E,gy=x=>o.gy(x);
 o.dyn=[];o.w=2124;
 const slab=(x,y,w)=>{const s=[x,y,w,6];sol.push(s);return s};
 const crumb=(x,y,w)=>{const s=[x,y,w,6];s.dyn=1;sol.push(s);o.dyn.push({s,y0:y,st:0,tm:0});return s};
 const item=(id,key,x,y)=>E.push({t:'item',id,x,y,key,pin:1});
 /* лавовый провал №3 (1180–1260) и крошащиеся камни */
 for(let i=sol.length-1;i>=0;i--){const s=sol[i];if(s[1]>100&&s[2]==20&&s[0]>=1180&&s[0]<1260)sol.splice(i,1)}
 crumb(1194,148,18);crumb(1226,148,18);
 E.forEach(e=>{if(e.t=='dino'&&e.x0c==1180){e.x=e.x0c=1120;e.y=gy(1120)}});
 /* зона 1: входной грот — ступени и уступы */
 sol.push([150,134,18,46]);slab(186,118,46);slab(262,104,40);slab(330,70,60);
 item('crystal','dn0',208,112);item('crystal','dn1',282,98);
 /* зона 2: грибной грот — лестница уступов и тайный уступ */
 slab(520,124,36);slab(582,102,36);slab(640,84,44);slab(706,62,44);slab(784,72,48);
 const c2=E.find(e=>e.key=='dc2');if(c2){c2.x=662;c2.y=78;c2.pin=1}
 /* зона 3: кристальный зал — подъём к гнезду над лавой */
 slab(1010,122,40);crumb(1066,100,36);slab(1120,78,40);slab(1178,58,48);
 item('crystal','dn2',1030,116);item('feather','dn3',1140,72);
 /* зона 4: гнездо над парковым залом (достать можно только с колонны 1645) */
 slab(1668,40,30);
 /* финал: канат наверх, сундук и тайная комната */
 const pk=E.find(e=>e.key=='park');if(pk)pk.x=1784;
 for(let x=1800;x<2124;x+=20)sol.push([x,0,Math.min(20,2124-x),14]);
 sol.push([1800,90,324,90]);slab(1900,66,44);item('crystal','dn4',1920,60);item('crystal','dn5',1990,84);
 E.push({t:'door',k:'up',x:1758,y:90,act(){fade(()=>go('forest',690))}});
 E.push({t:'door',k:'up',x:2102,y:90,act(){fade(()=>go('forest',690))}});
 if(!f.dsec1){const w=[1808,14,10,76];w.dyn=1;w.wall=1;sol.push(w);
  E.push({t:'crack',x:1804,y:90,act(){if(S.fl.dsec1)return;S.fl.dsec1=1;w[1]=9999;this.rm=1;G.shake=14;snd(200);try{part(1812,60,'#8a74a0',14)}catch(e){}
   try{unlock('dsec')}catch(e){}toast('Камни осыпались — за ними тайная комната!',3200);save4()}})}
 /* сундуки с заранее заданной добычей: ничего не теряется, лишнее остаётся в сундуке */
 [['dn_a',728,62],['dn_b',1202,58],['dn_c',1683,40],['dsec1',2070,90],['dn_s1',372,70],['dn_s2',814,72]].forEach(([k,x,y])=>{
  E.push({t:'chest',x,y,key:k,pf:1,c:[]});
  if(!B[k]&&!f[k]){const a=B[k]=Array(27).fill(null);LOOT[k].forEach((q,i)=>a[i]={id:q[0],n:q[1]})}});
 /* скрытые ниши: каменная завеса прозрачна, только когда игрок внутри */
 [['dn_s1',326,14,68,62],['dn_s2',778,24,60,48]].forEach(([key,x0,y0,w,h])=>E.push({t:'veil',key,x:x0+w/2,y:y0+h,x0,y0,w,h,a:1}));
 /* гейзеры */
 [770,1090,1300].forEach((x,i)=>E.push({t:'geyser',x,y:gy(x),ph:i*83,st:0,hit:0}));
 /* надпись дяди у входа */
 E.push({t:'carve',x:96,y:gy(96),act(){say([['Надпись','«В. Б. прошёл до конца. Лава шуток не любит — смотри под ноги.»'],['Герой','Дядя Виталя… Значит, он тоже тут был.']])}});
 /* порядок: сундуки в конец, чтобы подсказка E не путалась */
 return o}
const bP=window.build;
window.build=function(lv){const o=bP.apply(this,arguments);if(lv=='deep'){try{improve(o)}catch(err){console.error('deep improve',err)}}return o};
/* --- возврат после лавы на последнюю твёрдую землю --- */
window.deepResp=function(p){const L=G.L,s=L.safe||{x:60,y:148},m=me();p.x=s.x;p.y=s.y-1;p.vy=0;p.vx=0;G.kb=0;G.snapc=1;
 if(m.h>5)m.h=Math.max(3,m.h-2);toast('Горячо! Ты вернулся на последнюю твёрдую землю')};
/* --- выбор цели для E: NPC важнее костра, учитываем направление взгляда --- */
function refineNear(L,p){
 if(!G.near||G.dlg||G.lock||G.cine||G.fadeB)return;
 const c=[];let npc=0;
 L.E.forEach(e=>{if(!e.act||e.dead||e.rm||e.t=='tm2'||(e.t=='plot'&&e.st!=2))return;const d=Math.abs(e.x-p.x);
  if(d<24&&Math.abs((e.y||150)-p.y)<30){c.push(e);if(e.t=='npc')npc++;if(e.t=='dino')npc=-99}});
 if(c.length<2||npc<1)return;
 let best=null,bs=1e9;
 c.forEach(e=>{const dx=e.x-p.x,s=Math.abs(dx)+((dx*p.d<-2)?14:0)+(e.t=='npc'?-6:0)+(e.t=='fire'?3:0);if(s<bs){bs=s;best=e}});
 if(best)G.near=best}
/* --- логика: крошащиеся камни, гейзеры, контрольная точка, сундуки --- */
const uP=window.upd;
window.upd=function(){uP.apply(this,arguments);const L=G.L,p=G.p;if(!L||G.state!='play')return;
 try{refineNear(L,p)}catch(e){}
 if(L.lv!='deep')return;
 L.E.forEach(e=>{if(e.t=='chest'&&e.pf&&e.act&&!e.w4){const a=e.act;e.w4=1;e.act=function(){S.fl[e.key]=1;save4();return a.apply(this,arguments)}}});
 if(G.dlg||G.lock||G.cine||G.fadeB)return;
 if(p.g){const ok=hit(p.x-5,p.y,2,6)&&hit(p.x+3,p.y,2,6);
  if(ok&&!(L.dyn||[]).some(d=>d.st<2&&Math.abs(p.y-d.y0)<2&&p.x+4>d.s[0]&&p.x-4<d.s[0]+d.s[2]))L.safe={x:p.x,y:p.y}}
 (L.dyn||[]).forEach(d=>{const s=d.s;
  if(d.st==0){if(p.g&&Math.abs(p.y-d.y0)<1.5&&p.x+4>s[0]&&p.x-4<s[0]+s[2]){d.st=1;d.tm=0;snd(180)}}
  else if(d.st==1){if(++d.tm>=28){d.st=2;d.tm=0;s[1]=9999}}
  else if(++d.tm>=240){const over=p.x+4>s[0]&&p.x-4<s[0]+s[2]&&p.y>d.y0-1&&p.y-16<d.y0+s[3];if(!over){d.st=0;s[1]=d.y0}}});
 L.E.forEach(e=>{if(e.t!='geyser')return;const t=(G.t+e.ph)%260;e.st=t<150?0:t<190?1:t<225?2:3;
  if(e.st!=2){e.hit=0;return}
  if(!e.hit&&Math.abs(p.x-e.x)<8&&p.y>e.y-38&&p.y-16<e.y){e.hit=1;const m=me();if(m.h>3)m.h=Math.max(3,m.h-3);G.kb=p.x<e.x?-2.5:2.5;p.vy=-2.5;p.g=0;snd(150);toast('Гейзер обжёг!',1400)}})};
/* --- рисование сущностей --- */
const eIcon=(e,dy)=>{if(G.near!=e||!S.hint)return;const b=Math.sin(G.t/8)*1.5,x=e.x-cam,y=e.y-(dy||34)+b;F('#fff',x-5,y,10,9);X.fillStyle='#000';X.font='bold 7px monospace';X.textAlign='center';X.fillText('E',x,y+7.5)};
const dP=window.drawE;
window.drawE=function(e){
 if(e.t=='veil'){const x=e.x0-cam,p=G.p;if(x>330||x+e.w<-10)return;
  const inside=p.x>e.x0-2&&p.x<e.x0+e.w+4&&p.y>e.y0&&p.y<=e.y+2;
  if(inside&&!S.fl['v_'+e.key]){S.fl['v_'+e.key]=1;snd(300);toast('Тайная ниша!',2200);save4()}
  e.a+=((inside?.12:1)-e.a)*.12;X.save();X.globalAlpha=e.a;
  F('#2c2b27',x,e.y0,e.w,e.h-4);
  for(let i=0;i<46;i++){const rx=hs(i+e.x0)*(e.w-6),ry=hs(i*3+e.x0)*(e.h-4);F(['#3b3a34','#4a4a40','#24342a','#55503f'][i%4],x+rx,e.y0+ry,3+i%4,2+i%3)}
  for(let i=4;i<e.w;i+=7){const q=hs(i+e.x0);F('#3f8a3a',x+i,e.y0+e.h-6,1,4+q*9);F('#5fb04a',x+i-1,e.y0+e.h-4+q*8,3,2)}
  X.restore();return}
 if(e.t=='geyser'){const x=e.x-cam,y=e.y;if(x<-30||x>350)return;
  F('#2a1c30',x-5,y-2,10,2);F('#4a3a54',x-4,y-3,8,1.5);
  if(e.st==0){if(G.t%24<3)F('#ffb02a',x-1+((G.t>>2)%3),y-5,1.5,1.5)}
  else if(e.st==1){const j=G.t%4<2?1:-1;F('#ff7a1a',x-3+j,y-6,2,3);F('#ffd23a',x+1-j,y-8,2,3);F('#e8481a',x-2,y-4,4,2)}
  else if(e.st==2){const h=36;X.fillStyle='#e8481a';X.fillRect(x-4,y-h,8,h);X.fillStyle='#ff8a1a';X.fillRect(x-3,y-h+2,6,h-2);X.fillStyle='#ffd23a';X.fillRect(x-1.5,y-h+6,3,h-6);
   for(let i=0;i<4;i++)F('#ffe08a',x-6+((G.t*3+i*17)%12),y-h-3-((G.t+i*9)%8),1.5,1.5)}
  else{X.globalAlpha=.35;F('#cfd8e8',x-3,y-10-((G.t>>1)%8),6,3);X.globalAlpha=1}
  return}
 if(e.t=='crack'){const x=e.x-cam,y=e.y;if(x<-30||x>350)return;
  const b=Math.sin(G.t/9)*1.5;X.fillStyle='rgba(255,220,120,'+(.5+Math.sin(G.t/10)*.4)+')';X.fillRect(x+4,y-44+b,2,2);X.fillRect(x+8,y-28-b,1.5,1.5);eIcon(e,50);return}
 if(e.t=='carve'){const x=e.x-cam,y=e.y;if(x<-30||x>350)return;
  F('#2a2030',x-9,y-26,18,20);F('#5a4a64',x-8,y-25,16,18);F('#8a74a0',x-8,y-25,16,1.5);F('#d8c890',x-5,y-20,10,1);F('#d8c890',x-5,y-16,7,1);F('#d8c890',x-5,y-12,9,1);eIcon(e,46);return}
 if(e.t=='chest'&&e.pf&&!S.fl[e.key]&&!G.lite){const x=e.x-cam;if(x>-30&&x<350){X.fillStyle='rgba(255,210,90,'+(.55+Math.sin(G.t/12+e.x)*.35)+')';X.fillRect(x-1+Math.sin(G.t/7)*5,e.y-14-((G.t>>1)%9),1.5,1.5)}}
 return dP.apply(this,arguments)};
/* --- декор: общие хелперы --- */
const flY=(L,x)=>{let b=null;for(const s of L.sol){if(s.dyn||s[1]<100||s[3]<30||s[2]<8)continue;if(x>=s[0]&&x<s[0]+s[2]&&(b==null||s[1]<b))b=s[1]}return b};
const glow=(x,y,r,c,a)=>{if(!(a>0))return;const o=X.globalAlpha;X.globalAlpha=o*Math.min(1,a);GLW(x,y,r,0,`rgb(${c})`,`rgba(${c},0)`);X.globalAlpha=o};
const ZONES=[[0,440,'40,90,170'],[440,960,'30,160,90'],[960,1400,'130,70,210'],[1400,1800,'230,80,20'],[1800,2124,'230,175,60']];
const zw=(cx,z)=>Math.max(0,Math.min(1,(Math.min(cx-z[0],z[1]-cx)+40)/80));
const LAVA=[[420,60],[940,60],[1180,80],[1440,60],[1500,60],[1560,60],[1620,60],[1680,60],[1740,60]];
function deco(L){if(L._d)return L._d;const d=L._d={mu:[],cr:[],st:[]};
 for(let x=490,i=0;x<930;x+=30+hs(i)*20,i++){const y=flY(L,x);if(y!=null&&Math.abs(x-770)>14&&Math.abs(x-96)>10)d.mu.push({x:Math.round(x),y,s:2+(hs(i+9)*3|0),c:i%3})}
 for(let x=1005,i=0;x<1395;x+=44+hs(i)*28,i++){const y=flY(L,x);if(y!=null&&Math.abs(x-1090)>12&&Math.abs(x-1300)>12)d.cr.push({x:Math.round(x),y,h:7+(hs(i+3)*9|0),c:i%2})}
 for(let x=20,i=0;x<430;x+=52+hs(i)*30,i++){const y=flY(L,x);if(y!=null)d.st.push({x:Math.round(x),y,h:5+(hs(i+5)*8|0)})}
 return d}
/* задний план: цвет зоны, сталактиты, капли, отблеск лавы, фреска */
const bgP=window.bgLv;
window.bgLv=function(){bgP.apply(this,arguments);const L=G.L;if(!L||L.lv!='deep')return;
 try{const cx=cam+160;
  ZONES.forEach(z=>{const a=zw(cx,z);if(a>0){X.fillStyle=`rgba(${z[2]},${.11*a})`;X.fillRect(0,0,320,180)}});
  for(let i=Math.floor(cam/46);i<(cam+330)/46;i++){const x=i*46+hs(i)*20,len=10+hs(i+2)*22,w=3+hs(i+4)*4,ch=L.ceil?L.ceil(x):14;if(x>1800&&x<1812)continue;
   X.fillStyle='#2a2036';X.beginPath();X.moveTo(x-w-cam,ch-1);X.lineTo(x+w-cam,ch-1);X.lineTo(x-cam,ch+len);X.fill();X.fillStyle='#3e3050';X.beginPath();X.moveTo(x-w-cam,ch-1);X.lineTo(x-w*.2-cam,ch-1);X.lineTo(x-cam,ch+len);X.fill();
   const tt=(G.t+i*37)%170;if(tt<26&&len>18){F('#8ad8ff',x-cam,ch+len+tt*3.2,1,2)}}
  const a4=zw(cx,ZONES[3]);if(a4>0){const g=X.createLinearGradient(0,180,0,105);g.addColorStop(0,`rgba(255,90,20,${.38*a4})`);g.addColorStop(1,'rgba(255,90,20,0)');X.fillStyle=g;X.fillRect(0,105,320,75);
   for(let i=0;i<(G.lite?4:10);i++){const ex=((i*53+G.t*.25)%320),ey=178-((G.t*.5+i*31)%100);X.globalAlpha=a4*.8;F(i%2?'#ffb02a':'#ff6a1a',ex,ey,1,1)}X.globalAlpha=1}
  const a5=zw(cx,ZONES[4]);if(a5>0){X.save();X.globalAlpha=.55*a5;const mx=1860-cam;
   F('#d8b060',mx+30,40,1,1);X.fillStyle='#d8b060';X.beginPath();X.arc(mx+44,36,7,0,7);X.fill();for(let k=0;k<8;k++){const an=k*.785;F('#d8b060',mx+44+Math.cos(an)*11,36+Math.sin(an)*11,2,1)}
   F('#c89a50',mx+80,70,40,5);F('#c89a50',mx+112,52,5,20);F('#c89a50',mx+108,48,12,5);F('#c89a50',mx+84,75,4,13);F('#c89a50',mx+104,75,4,13);F('#c89a50',mx+140,76,2,12);F('#c89a50',mx+139,72,4,4);F('#c89a50',mx+150,80,2,8);F('#c89a50',mx+149,76,4,4);F('#c89a50',mx+143,80,8,1.5);
   F('#d8b060',mx+176,60,6,12);F('#d8b060',mx+176,72,2,6);F('#d8b060',mx+180,72,2,6);F('#3a3aa0',mx+176,64,6,2);F('#3a3aa0',mx+176,68,6,2);
   X.restore()}
 }catch(e){}};
/* передний план: крошащиеся камни, тайная стена, лава №3, грибы, кристаллы, сталагмиты, свечение */
const sP=window.solids;
window.solids=function(){sP.apply(this,arguments);const L=G.L;if(!L||L.lv!='deep')return;
 try{const d=deco(L),t=G.t;
  d.st.forEach(q=>{if(!view(q.x))return;X.fillStyle='#2a2438';X.beginPath();X.moveTo(q.x-4-cam,q.y);X.lineTo(q.x+4-cam,q.y);X.lineTo(q.x-cam,q.y-q.h);X.fill();X.fillStyle='#463a58';X.beginPath();X.moveTo(q.x-4-cam,q.y);X.lineTo(q.x-1-cam,q.y);X.lineTo(q.x-cam,q.y-q.h);X.fill()});
  d.mu.forEach(q=>{if(!view(q.x))return;const x=q.x-cam,c=['#3affb0','#6a9aff','#ff6ad0'][q.c],h=q.s+3;F('#cfc8a8',x-.5,q.y-h,1.5,h);X.fillStyle=c;X.beginPath();X.ellipse(x,q.y-h,q.s+1.5,q.s*.7+1,0,Math.PI,0);X.fill();F('#fff',x-q.s*.5,q.y-h-q.s*.5,1,1)});
  d.cr.forEach(q=>{if(!view(q.x))return;const x=q.x-cam,c=q.c?['#c87aff','#e8c0ff']:['#4acaff','#b8f0ff'];X.fillStyle=c[0];X.beginPath();X.moveTo(x-3,q.y);X.lineTo(x,q.y-q.h);X.lineTo(x+3,q.y);X.fill();X.fillStyle=c[1];X.beginPath();X.moveTo(x-3,q.y);X.lineTo(x,q.y-q.h);X.lineTo(x,q.y);X.fill();
   X.fillStyle=c[0];X.beginPath();X.moveTo(x+3,q.y);X.lineTo(x+6,q.y-q.h*.55);X.lineTo(x+8,q.y);X.fill();F('#fff',x-.5,q.y-q.h+2,1,2)});
  (L.dyn||[]).forEach(q=>{const s=q.s;if(s[1]>900||!view(s[0]+s[2]/2))return;const j=q.st==1?(t%4<2?-1:1):0,x=s[0]-cam+j;
   F('#4a3a54',x,s[1],s[2],s[3]);F('#2a5a34',x,s[1],s[2],2.5);F('#4fa050',x,s[1],s[2],1);F('#2a1c30',x+2,s[1]+4,s[2]-4,1.5);if(q.st==1){F('#1a1020',x+s[2]*.5,s[1]+1,1,5)}});
  const w=L.sol.find(s=>s.wall);if(w&&w[1]<900&&view(w[0])){const x=w[0]-cam;F('#4a3a54',x,w[1],w[2],w[3]);F('#2e2238',x+1,w[1]+3,w[2]-2,w[3]-6);
   X.fillStyle='#14101e';[[2,10,6],[4,30,5],[1,50,7],[5,64,4]].forEach(c=>X.fillRect(x+c[0],w[1]+c[1],c[2],1));
   X.fillStyle='rgba(255,210,100,'+(.35+Math.sin(t/12)*.25)+')';X.fillRect(x+4,w[1]+8,1,60)}
  LAVA.forEach(l=>{if(l[0]>=1440||!view(l[0]+l[1]/2))return;F('#e8481a',l[0]-cam,164,l[1],16);for(let i=0;i<Math.floor(l[1]/8);i++)F('#ffb02a',l[0]-cam+i*8,164+Math.sin(t/10+i)*2,6,3)});
 }catch(e){}};
/* свет поверх темноты: лава, кристаллы, грибы, сундуки, факелы тайной комнаты */
const dwP=window.draw;
window.draw=function(){dwP.apply(this,arguments);const L=G.L;if(G.state!='play'||!L||L.lv!='deep')return;
 X.save();try{const d=deco(L),t=G.t;X.globalCompositeOperation='lighter';
  LAVA.forEach(l=>{if(view(l[0]+30))glow(l[0]+l[1]/2-cam,172,54+Math.sin(t/9)*4,'255,100,30',.30)});
  d.cr.forEach(q=>{if(view(q.x))glow(q.x-cam,q.y-q.h/2,24,q.c?'190,110,255':'80,200,255',.30)});
  if(!G.lite)d.mu.forEach(q=>{if(view(q.x))glow(q.x-cam,q.y-q.s-3,13,['60,255,180','110,150,255','255,110,210'][q.c],.30)});
  L.E.forEach(e=>{if(!view(e.x))return;
   if(e.t=='chest'&&e.pf&&!S.fl[e.key])glow(e.x-cam,e.y-6,20,'255,200,80',.30+Math.sin(t/14)*.1);
   if(e.t=='geyser'&&e.st==2)glow(e.x-cam,e.y-18,32,'255,140,40',.45);
   if(e.t=='geyser'&&e.st==1)glow(e.x-cam,e.y-6,14,'255,120,30',.30);
   if(e.t=='crack')glow(e.x+8-cam,e.y-36,18,'255,200,90',.18+Math.sin(t/12)*.1)});
  [[1840,52],[1990,50],[2096,56]].forEach(q=>{if(view(q[0])){F('#6a4a2a',q[0]-cam-1,q[1],2,6);glow(q[0]-cam,q[1]-2,46+Math.sin(t/6+q[0])*3,'255,190,80',.34)}});
  (L.dyn||[]).forEach(q=>{if(q.s[1]<900&&view(q.s[0]))glow(q.s[0]+q.s[2]/2-cam,q.s[1]-3,12,'255,120,50',.12)});
  }catch(e){}finally{X.restore()}};
})();
