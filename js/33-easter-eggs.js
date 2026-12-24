/* ===== ПАСХАЛКИ (10 секретов): отдельный слой поверх игры, старый код не менялся ===== */
(()=>{
const SC={},EGGS=['ramen','db','hat','pine','shrek','cheese','mc','amg','troll','banana'];
const R=(g,c,a,b,w,h)=>{g.fillStyle=c;g.fillRect(a,b,w,h)},
EL=(g,c,a,b,rx,ry)=>{g.fillStyle=c;g.beginPath();g.ellipse(a,b,rx,ry,0,0,7);g.fill()},
PO=(g,c,p)=>{g.fillStyle=c;g.beginPath();p.forEach((q,i)=>i?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1]));g.fill()};
/* тот же приём, что у спрайтов игры: жёсткий альфа-порог + тёмный контур #160c22, 1 пиксель спрайта = 0.5 игрового */
function crisp(c){const g=c.getContext('2d'),w=c.width,h=c.height,d=g.getImageData(0,0,w,h),a=d.data;for(let i=3;i<a.length;i+=4)a[i]=a[i]>120?255:0;
const b=new Uint8ClampedArray(a);for(let y=0;y<h;y++)for(let q=0;q<w;q++){const i=(y*w+q)*4;if(!a[i+3]&&((q>0&&a[i-1])||(q<w-1&&a[i+7])||(y>0&&a[i-w*4+3])||(y<h-1&&a[i+w*4+3]))){b[i]=22;b[i+1]=12;b[i+2]=34;b[i+3]=255}}d.data.set(b);g.putImageData(d,0,0)}
/* модели в стиле игры: блоки с тёмным контуром, светом сверху и тенью снизу */
const B=(g,c,hi,a,b,w,h)=>{R(g,'#241620',a-1,b-1,w+2,h+2);R(g,c,a,b,w,h);R(g,hi,a,b,w,1);R(g,'rgba(0,0,0,.3)',a,b+h-1,w,1)},Q=(g,c,a,b,w,h)=>R(g,c,a,b,w,h),
shade=c=>{const g=c.getContext('2d'),w=c.width,h=c.height,I=g.getImageData(0,0,w,h),a=I.data,o=a.slice(),ink=i=>!o[i+3]||o[i]+o[i+1]+o[i+2]<90;
for(let y=1;y<h-1;y++)for(let x=1;x<w-1;x++){const i=(y*w+x)*4;if(ink(i))continue;const k=ink(i-w*4)?1.22:ink(i+w*4)?.68:ink(i+4)?.8:(x*7+y*13)%23==0?.9:1;for(let j=0;j<3;j++)a[i+j]=o[i+j]*k}g.putImageData(I,0,0)},
crewM=g=>{B(g,'#8a1020','#b02030',5,17,6,14);B(g,'#c51a1a','#e84a3a',11,7,17,26);B(g,'#c51a1a','#e84a3a',12,33,6,6);B(g,'#8a1020','#b02030',21,33,6,6);B(g,'#8ac8e0','#e8faff',18,12,13,8);Q(g,'#fff',21,14,5,2);Q(g,'#8a1020',11,28,17,4)},
garyM=g=>{B(g,'#7ac0d0','#b0e8f0',3,19,27,4);B(g,'#7ac0d0','#b0e8f0',23,10,3,9);B(g,'#7ac0d0','#b0e8f0',29,10,3,9);[22,28].forEach(x=>{B(g,'#f4f4f4','#fff',x,4,5,5);Q(g,'#241620',x+2,6,2,2)});B(g,'#d85a8c','#f090b8',5,6,16,13);Q(g,'#a83a68',8,9,10,7);Q(g,'#f090b8',10,11,6,3);Q(g,'#a83a68',12,12,2,2);Q(g,'#8ac83c',6,17,3,2)},
banM=(g,f)=>{const d=[-2,0,2,0][f];B(g,'#d8404a','#f06a70',13+d,52,7,4);B(g,'#d8404a','#f06a70',25-d,52,7,4);B(g,'#c89018','#e8b830',16+d,43,3,9);B(g,'#c89018','#e8b830',26-d,43,3,9);
[[17,8,10,9],[14,16,15,11],[13,26,17,11],[15,36,14,8]].forEach(r=>B(g,'#f0cc30','#fff08a',...r));Q(g,'#f0cc30',17,15,10,30);Q(g,'#fff08a',17,18,3,22);B(g,'#6a4a1a','#8a6a2a',20,3,4,5);
[18,24].forEach(x=>{Q(g,'#fff',x,22,4,5);Q(g,'#241620',x+2,23,2,3)});Q(g,'#6a2a20',20,31,7,2);[[8,26-d*3],[34,26+d*3]].forEach(([x,y])=>{B(g,'#f0cc30','#fff08a',x<20?9:30,30,5,3);B(g,'#eee','#fff',x,y,5,5)})},
flwM=g=>{B(g,'#3a8a34','#5ab848',14,22,3,17);B(g,'#4aa83c','#7ad058',5,29,8,4);B(g,'#4aa83c','#7ad058',18,32,8,4);[[11,2],[3,10],[19,10],[11,18],[5,4],[17,4],[5,16],[17,16]].forEach(([x,y])=>B(g,'#f0b818','#ffe050',x,y,8,8));B(g,'#8a5a24','#b07a34',8,7,14,14);[11,17].forEach(x=>{Q(g,'#fff',x,11,3,4);Q(g,'#241620',x+1,12,2,3)});Q(g,'#ffd0a0',12,17,6,2)},
dumM=g=>{B(g,'#4a2c17','#6a4220',6,40,18,3);B(g,'#6a4220','#8d5c2e',13,29,4,11);B(g,'#b8863c','#d8a85a',3,17,24,4);B(g,'#b8863c','#d8a85a',9,15,12,15);B(g,'#d0a860','#e8c880',9,2,12,11);[12,17].forEach(x=>Q(g,'#241620',x,6,2,3));Q(g,'#6a4220',12,10,7,1);Q(g,'#d8404a',12,18,6,7);Q(g,'#f4ecd8',14,20,2,3);Q(g,'#6a4220',9,26,12,2);[3,25].forEach(x=>Q(g,'#e8c868',x,21,2,3))};
const mk=(k,w,h,fn)=>SC[k]||(SC[k]=(()=>{const c=document.createElement('canvas');c.width=w;c.height=h;fn(c.getContext('2d'));crisp(c);shade(c);return c})());
const bl=(c,x,y,d=1,s=1)=>{const w=c.width*.5*s,h=c.height*.5*s;X.save();X.translate(Math.round((x-cam)*2)/2,Math.round(y*2)/2);if(d<0)X.scale(-1,1);X.drawImage(c,-w/2,-h,w,h);X.restore()};
const pe=(e,dy)=>{if(G.near!=e||!S.hint)return;const b=Math.sin(G.t/8)*1.5,x=e.x-cam,y=e.y-dy+b;X.fillStyle='#fff';X.fillRect(x-5,y,10,9);X.fillStyle='#000';X.font='bold 7px monospace';X.textAlign='center';X.fillText('E',x,y+7.5)};
const heal=(f,h,t)=>{const m=S.world.me||(S.world.me={h:20,f:20});m.f=Math.min(20,m.f+f);m.h=Math.min(20,m.h+h);if(t)toast(t)};
function fnd(k,t){const F=S.fl.egf||(S.fl.egf={});if(F[k]){toast(t);return}F[k]=1;const n=EGGS.filter(q=>F[q]).length;toast(t+'<br><small>Секретов найдено: '+n+'/30</small>',3200);snd(740);if(EGGS.slice(0,10).every(q=>F[q]))setTimeout(()=>unlock('eggs'),3400);sv()}
window.EGG={fnd,EGGS};
ACH.push(['eggs','Охотник за секретами','Найти первые 10 пасхалок']);

/* ---------- предметы и иконки (32×32, стиль IC2) ---------- */
Object.assign(IT,{hitai:['','Повязка ниндзя'],onion:['','Лук'],cheese:['','Сыр'],dpick:['','Алмазная кирка']});
Object.assign(window.DESC,{hitai:'Выбери в руку и нажми ⚔/F — надеть или снять. С ней появляются теневые клоны',onion:'Еда. У лука есть слои. У огров тоже',cheese:'Еда. Трофей у мышиной норки',dpick:'Алмазная кирка из мира квадратов. Красивая, но шахта ей не рада'});
Object.assign(window.FOOD,{onion:[3,1,'У лука есть слои, как и у огров!'],cheese:[6,2,'Сыр! Придётся делиться с мышью.']});
Object.assign(IC2,{
hitai:g=>{PO(g,'#1f3a96',[[2,20],[9,21],[7,30],[1,28]]);PO(g,'#1f3a96',[[2,12],[30,10],[30,20],[2,22]]);PO(g,'#3a5ad0',[[2,12],[30,10],[30,13],[2,15]]);R(g,'#6a7080',8,9,16,14);R(g,'#c4cad8',9,10,14,12);R(g,'#eef2f8',9,10,14,2);g.strokeStyle='#4a5060';g.lineWidth=1.3;g.beginPath();g.arc(16,16.5,3.6,.5,5.4);g.stroke();R(g,'#4a5060',15,16,2,1)},
onion:g=>{EL(g,'#a86a20',16,19,10.5,9.5);EL(g,'#d8a040',16,18,10,8.5);EL(g,'#f0cc6c',12,15,4,5);PO(g,'#7ac040',[[13,11],[16,1],[19,11]]);PO(g,'#4a9a30',[[16,3],[19,11],[16,11]]);R(g,'#e8e0c0',14,28,4,3)},
cheese:g=>{PO(g,'#c8841a',[[3,19],[29,23],[29,28],[3,28]]);PO(g,'#e8a820',[[3,19],[29,23],[28,27],[3,26]]);PO(g,'#ffd84a',[[3,19],[26,7],[29,23]]);PO(g,'#fff0a0',[[3,19],[26,7],[24,12]]);EL(g,'#b87a10',12,23,2.2,1.8);EL(g,'#b87a10',21,25,2.6,1.8);EL(g,'#d09a18',14,16,2,1.3)},
dpick:g=>{g.save();g.translate(16,16);g.rotate(Math.PI/4);R(g,'#7a4a14',-1.7,-9,3.4,29);R(g,'#d6a050',-1.7,-9,2.2,29);R(g,'#ecc078',-1,-9,.8,29);
PO(g,'#1a8a98',[[-14.5,-4],[-10,-9],[-5,-11.5],[-2.5,-11.5],[-2.5,-6.5],[-6,-6.5],[-11,-5]]);PO(g,'#7af0e8',[[-14.5,-4],[-10,-9],[-5,-11.5],[-2.5,-11.5],[-2.5,-9.5],[-6,-8.5],[-11,-6.3]]);
PO(g,'#1a8a98',[[14.5,-4],[10,-9],[5,-11.5],[2.5,-11.5],[2.5,-6.5],[6,-6.5],[11,-5]]);PO(g,'#3ad0d0',[[14.5,-4],[10,-9],[5,-11.5],[2.5,-11.5],[2.5,-9.5],[6,-8.5],[11,-6.3]]);
R(g,'#168292',-3.4,-12,6.8,8.4);R(g,'#5ae8e0',-3.4,-12,3.2,8.4);R(g,'#d8fffc',-3,-12,1.2,8.4);g.restore()}});

/* ---------- спрайты ---------- */
const hatSp=()=>mk('hat',26,16,g=>{EL(g,'#c8982c',13,11.5,12.5,3.8);EL(g,'#f0d070',13,11,12,3);EL(g,'#e8c050',13,7,7.5,6);EL(g,'#f8e08c',11,5.5,4,3);R(g,'#d02a2a',6,8,14,2.4);R(g,'#8a1a1a',6,10.2,14,.8);for(let i=0;i<5;i++)R(g,'#c8982c',8+i*3,2.5+i%2,.8,3)});
const bandSp=()=>mk('band',18,6,g=>{R(g,'#2a4aa8',0,1,18,4);R(g,'#4a6ad0',0,1,18,1);R(g,'#c4cad8',6,0,7,6);R(g,'#eef2f8',6,0,7,1.2);R(g,'#4a5060',8,2,3,1);R(g,'#4a5060',8,2,1,3);R(g,'#4a5060',8,4,3,1)});
const stand=(g,s)=>{R(g,'#6a4220',4,4,5,62);R(g,'#6a4220',67,4,5,62);for(let i=0;i<6;i++){const c=i%2?'#f4ecd8':'#b8323a';R(g,c,2+i*12,2,12,15);PO(g,c,[[2+i*12,17],[14+i*12,17],[8+i*12,23]])}
R(g,'#8d5c2e',2,44,72,22);R(g,'#6a4220',2,52,72,1.5);R(g,'#6a4220',2,59,72,1.5);R(g,'#c8a060',0,41,76,5);R(g,'#e8c888',0,41,76,1.5);
EL(g,'#3a5ab0',38,40,12,5.5);EL(g,'#f4f8ff',38,36.5,12.5,4.2);if(!s){EL(g,'#f0cc68',38,36.8,10.5,3.2);EL(g,'#d8a838',35,38,6,1);EL(g,'#fff',31,36.5,3.5,2.2);EL(g,'#e8587a',31,36.5,1.6,1);EL(g,'#fff',44,36,3.5,2.3);EL(g,'#f0a820',44,36,1.5,1.2);for(let i=0;i<3;i++)R(g,'#3ac048',35+i*2.5,34.5,1.5,1.5)}else EL(g,'#c8d0e0',38,36.8,10.5,3.2)};
const STAR=[0,[[13,13]],[[9,10],[17,16]],[[13,8],[9,16],[17,16]],[[9,9],[17,9],[9,17],[17,17]],[[9,9],[17,9],[13,13],[9,17],[17,17]],[[9,8],[17,8],[7,13],[19,13],[9,18],[17,18]],[[13,7],[7,10],[19,10],[13,13],[7,17],[19,17],[13,20]]];
const pineSp=g=>{for(let i=0;i<7;i++){const a=(i-3)*.34,tx=36+Math.sin(a)*30,ty=24-Math.cos(a)*20;PO(g,i%2?'#3aa84a':'#2b8a3a',[[29,32],[tx,ty],[43,32]])}
EL(g,'#d8821c',36,64,24,38);EL(g,'#f09a2a',35,63,22,37);EL(g,'#f8c05a',28,52,10,22);g.save();g.beginPath();g.ellipse(36,64,24,38,0,0,7);g.clip();g.strokeStyle='#b8601a';g.lineWidth=1.3;g.beginPath();for(let k=-8;k<10;k++){g.moveTo(k*10,20);g.lineTo(k*10+60,108);g.moveTo(k*10+72,20);g.lineTo(k*10+12,108)}g.stroke();g.restore();
EL(g,'#5a3a1a',36,56,8.5,9);EL(g,'#6ac4ff',36,56,6.8,7.3);R(g,'#d8f4ff',32,52,3,3);EL(g,'#4a2c17',36,91,9.5,10.5);EL(g,'#8d5c2e',36,91,8,9);EL(g,'#7ac8f0',36,88,3,3);R(g,'#e0c040',41,92,2,2)};
const signSp=g=>{R(g,'#6a4220',14,14,4,32);PO(g,'#a9844f',[[1,2],[30,0],[31,11],[2,13]]);PO(g,'#8d5c2e',[[3,15],[28,16],[27,24],[2,23]]);R(g,'#7a1a1a',4,5,22,1.4);R(g,'#7a1a1a',4,8,15,1.4);R(g,'#7a1a1a',6,19,14,1.4);R(g,'#6a9a2a',24,11,2,4);R(g,'#6a9a2a',9,24,2,3)};
const barrelSp=g=>{EL(g,'#8d5c2e',12,17,11,12);R(g,'#8d5c2e',1,8,22,18);R(g,'#4a4a58',1,11,22,2);R(g,'#4a4a58',1,22,22,2);R(g,'#a9844f',4,8,2,18);EL(g,'#3a2414',12,7,10,3.5);EL(g,'#d8a040',9,6,3,2.6);EL(g,'#e8b858',15,6,3,2.6);R(g,'#7ac040',9,2,1,3);R(g,'#7ac040',15,2,1,3)};
const holeSp=g=>{g.fillStyle='#8c8e98';g.beginPath();g.arc(15,22,13,Math.PI,0);g.lineTo(28,22);g.lineTo(2,22);g.fill();g.fillStyle='#120a10';g.beginPath();g.arc(15,22,10.5,Math.PI,0);g.lineTo(25.5,22);g.lineTo(4.5,22);g.fill()};
const trapSp=s=>g=>{R(g,'#a87a38',0,8,34,10);R(g,'#e0b878',0,8,34,2);R(g,'#6a4220',0,16,34,2);R(g,'#8a8e98',5,5,5,4);g.fillStyle='#b8bec8';if(!s){R(g,'#b8bec8',26,0,2,9);R(g,'#b8bec8',5,4,23,1.6)}else{R(g,'#b8bec8',5,11,23,1.6);R(g,'#b8bec8',26,10,2,2)}};
const cheeseW=()=>mk('chw',16,12,g=>{PO(g,'#d89a18',[[0,10],[14,4],[16,10]]);PO(g,'#ffd84a',[[0,10],[12,2],[16,10]]);EL(g,'#b87a10',6,8,1.5,1.2);EL(g,'#b87a10',11,7.5,1.4,1)});
const jerSp=f=>mk('jer'+f,30,18,g=>{g.strokeStyle='#e8a0a8';g.lineWidth=1.3;g.beginPath();g.moveTo(6,13);g.quadraticCurveTo(0,13,1,6);g.stroke();EL(g,'#a8743c',14,12,9,5);EL(g,'#c8945c',16,14,5,2.5);EL(g,'#b8844c',22,10,5,4.2);EL(g,'#c8945c',19,5,3.6,3.6);EL(g,'#f0a8b0',19,5,2,2);EL(g,'#c8945c',25,5,3.4,3.4);EL(g,'#f0a8b0',25,5,1.8,1.8);R(g,'#111',24,9,1.4,1.6);R(g,'#e87a8a',27,10.5,1.6,1.6);R(g,'#a8743c',10+f*2,15,2,3);R(g,'#a8743c',17-f*2,15,2,3)});
const blk=g=>{let s=11;const r=()=>(s=s*16807%2147483647)/2147483647;for(let j=0;j<16;j++)for(let i=0;i<16;i++){const t=j<4||(j<6&&r()<.5);R(g,t?['#5fae3c','#4a9030','#79e052','#3f7a28'][r()*4|0]:['#8a5a2a','#6a4220','#a87840','#7a4a20'][r()*4|0],i*2,j*2,2,2)}};
const CRK=[[7,2,1,5],[6,7,3,1],[9,8,1,5],[3,5,4,1],[10,4,4,1],[5,11,1,4],[11,11,3,1],[2,9,3,1]];
const crew=g=>{R(g,'#8a0c24',0,14,8,16);R(g,'#c51111',1,14,7,15);R(g,'#c51111',7,6,20,26);EL(g,'#c51111',17,9,10,7);R(g,'#c51111',8,30,7,9);R(g,'#c51111',19,30,7,9);R(g,'#7a0838',21,10,6,22);R(g,'#7a0838',19,34,7,5);R(g,'#8a0c24',7,29,20,2);EL(g,'#7ac0dc',22,13,7.5,5.2);EL(g,'#9ed9ee',22,12.6,7,4.8);EL(g,'#e8fbff',24.5,11,3.4,1.6)};
const ventSp=g=>{R(g,'#4a4e5a',0,3,32,13);R(g,'#7a7e8a',1,4,30,11);R(g,'#9a9eaa',1,4,30,1.5);for(let i=0;i<4;i++)R(g,'#22242c',4,6.5+i*2.2,24,1.2);R(g,'#d0d4e0',2,5,1.5,1.5);R(g,'#d0d4e0',28.5,5,1.5,1.5);R(g,'#d0d4e0',2,12,1.5,1.5);R(g,'#d0d4e0',28.5,12,1.5,1.5)};
const frame=g=>{R(g,'#7a5a1a',0,0,44,52);R(g,'#b08a3a',1,1,42,50);R(g,'#f0d070',1,1,42,2);R(g,'#f0d070',1,1,2,50);R(g,'#7a5a1a',4,4,36,44)};
const paintL=g=>{frame(g);R(g,'#2b3560',5,5,34,14);R(g,'#7a4a70',5,19,34,8);R(g,'#e8a058',5,27,34,6);EL(g,'#ffd870',30,28,5,4);R(g,'#2a4a2a',5,33,34,14);EL(g,'#1f3a22',12,46,16,8);R(g,'#3a3048',17,26,11,12);R(g,'#3a3048',16,22,3,4);R(g,'#3a3048',26,22,3,4);R(g,'#ffd870',21,31,2,3)};
const paintT=g=>{frame(g);R(g,'#d8d8d8',5,5,34,42);EL(g,'#fff',22,27,13.5,17);PO(g,'#111',[[11,18],[19,19.5],[19,21],[11,20]]);PO(g,'#111',[[25,18],[33,14],[33,16],[25,20.5]]);EL(g,'#111',15,23,1.7,2.3);EL(g,'#111',28,22,1.7,2.3);R(g,'#111',21,25,3,1.2);
g.fillStyle='#111';g.beginPath();g.moveTo(8,31);g.quadraticCurveTo(22,50,36,31);g.quadraticCurveTo(22,38,8,31);g.fill();g.fillStyle='#fff';g.beginPath();g.moveTo(11,33);g.quadraticCurveTo(22,44,33,33);g.quadraticCurveTo(22,40,11,33);g.fill();for(let i=0;i<4;i++)R(g,'#111',14+i*5,35.5+(i%3==1?1.5:0),.8,3.5);R(g,'#9a9a9a',7,28,1,3);R(g,'#9a9a9a',36,28,1,3)};
const ban=(g,f)=>{g.save();g.translate(22,56);g.rotate([-.12,0,.12,0][f]);g.translate(-22,-56);g.lineCap='round';
const A=[[[3,17],[34,35]],[[3,34],[35,19]],[[2,17],[37,21]],[[3,36],[35,36]]][f],Lg=[[10,56,23,53],[12,53,25,56],[8,56,23,56],[12,53,26,53]][f];
g.strokeStyle='#f8d838';g.lineWidth=3.4;[[11,30,A[0]],[22,30,A[1]]].forEach(([x,y,p])=>{g.beginPath();g.moveTo(x,y);g.lineTo(p[0],p[1]);g.stroke();EL(g,'#fff',p[0],p[1],3.2,3.2)});
g.lineWidth=3.6;[[15,46,Lg[0],Lg[1]],[20,46,Lg[2],Lg[3]]].forEach(([x,y,a,b])=>{g.beginPath();g.moveTo(x,y);g.lineTo(a,b);g.stroke();R(g,'#d02a2a',a-3,b-1.5,7,3.5);R(g,'#fff',a-3,b+1.5,7,1.2)});
g.strokeStyle='#c8a010';g.lineWidth=16;g.beginPath();g.moveTo(25,9);g.quadraticCurveTo(9,27,17,46);g.stroke();g.strokeStyle='#f8d838';g.lineWidth=13;g.stroke();g.strokeStyle='#fff2a0';g.lineWidth=3;g.beginPath();g.moveTo(22,11);g.quadraticCurveTo(8,27,14,43);g.stroke();
R(g,'#6a4a1a',23,2,5,7);R(g,'#111',12,23,2.4,3.6);R(g,'#111',19,23,2.4,3.6);R(g,'#fff',12.2,23.2,1,1);R(g,'#fff',19.2,23.2,1,1);R(g,'#111',13,29,6,1.4);R(g,'#111',12,28,1.4,1.4);R(g,'#111',19,28,1.4,1.4);g.restore()};
const garySp=g=>{EL(g,'#8ac8d8',14,21,13,3.5);R(g,'#8ac8d8',24,8,3,13);R(g,'#8ac8d8',28,9,2,11);EL(g,'#fff',25.5,7,2.7,2.7);EL(g,'#fff',29.4,8,2.3,2.3);R(g,'#111',26,7,1.2,1.6);R(g,'#111',29.5,8,1,1.4);EL(g,'#e86a9a',12,12,9.5,9.5);EL(g,'#f4a0c0',12,12,6.5,6.5);EL(g,'#e86a9a',12,12,3.6,3.6);EL(g,'#fff',8,7,1.6,1.2)};
const tableSp=s=>g=>{R(g,'#8d5c2e',2,25,36,4);R(g,'#c8a060',2,25,36,1.4);R(g,'#6a4220',4,29,3,11);R(g,'#6a4220',33,29,3,11);EL(g,'#e8e8f0',20,24,12,2.4);if(!s){EL(g,'#d8923a',20,22,8,2.2);R(g,'#4a2410',12.5,19.5,15,2.6);R(g,'#5fc040',11.5,18.4,17,1.5);R(g,'#d8404a',12.5,17.3,15,1.4);EL(g,'#e8a84a',20,15.5,8.5,4.4);for(let i=0;i<4;i++)R(g,'#fbe0a0',14+i*3,14+i%2,1.2,1)}};

/* ---------- отрисовка пасхальных объектов ---------- */
const DR2={};
DR2.ramen=e=>{const s=S.fl.eg_ramen|0;bl(mk('rs'+(s?1:0),76,66,g=>stand(g,s)),e.x,e.y+1);
if(!s){X.fillStyle='rgba(255,255,255,.6)';for(let i=0;i<3;i++)X.fillRect(e.x-cam-4+i*4,e.y-29-(G.t/4+i*6)%9,1,3)}
if(s==1)bl(ico('hitai'),e.x+9,e.y-13,1,.55);pe(e,50)};
DR2.db=e=>{const n=e.n;if(S.fl['eg_db'+n])return;bl(mk('db'+n,26,26,g=>{EL(g,'#a84a08',13,13,12.5,12.5);EL(g,'#e07810',13,13,11,11);EL(g,'#ff9a1c',12,12,9.5,9.5);EL(g,'#ffc24a',10.5,10,6.5,6.5);EL(g,'#ffe6a0',8.5,7.5,2.8,2.2);STAR[n].forEach(([a,b])=>{R(g,'#d8281a',a-1.5,b-.5,3,1);R(g,'#d8281a',a-.5,b-1.5,1,3)})}),e.x,e.y-2+Math.sin(G.t/14+n)*1.2);
if((G.t+n*13)%70<4){X.fillStyle='#fff';X.fillRect(e.x-cam+3,e.y-13,1,1)}pe(e,24)};
DR2.hat=e=>{bl(mk('mast',34,66,g=>{R(g,'#6a4220',15,14,4,52);R(g,'#8d5c2e',15,14,1.5,52);R(g,'#6a4220',6,22,22,3);R(g,'#1c1c24',17,5,16,12);R(g,'#2c2c38',17,5,16,2);EL(g,'#f0f0f0',25,10,3.2,3);R(g,'#f0f0f0',23,12,4,2);R(g,'#1c1c24',23.5,10.5,1,1);R(g,'#1c1c24',26.5,10.5,1,1);PO(g,'#f0f0f0',[[19,14],[21,13],[31,17],[29,18]]);PO(g,'#f0f0f0',[[19,17],[21,18],[31,13],[29,12]]);R(g,'#4a4a52',10,63,14,3)}),e.x,e.y+1);
if(!S.fl.eg_hw2)bl(hatSp(),e.x-4,e.y-20.5+Math.sin(G.t/20)*.4);pe(e,44)};
DR2.pineh=e=>{bl(mk('pineh',72,104,pineSp),e.x,e.y+1);pe(e,58)};
DR2.shrek=e=>{const x=e.x-cam,y=e.y;X.fillStyle='#2f4018';X.beginPath();X.ellipse(x,y+.5,29,4.5,0,0,7);X.fill();X.fillStyle='#4e6a26';X.beginPath();X.ellipse(x,y+.5,26,3.2,0,0,7);X.fill();X.fillStyle='#7a9a3a';[[-14,0,6],[6,1,8],[14,-.5,5]].forEach(([a,b,w])=>X.fillRect(x+a,y+b,w,.6));
for(let i=0;i<3;i++){const t=(G.t/26+i*.37)%1;X.strokeStyle='rgba(190,230,110,'+(1-t)+')';X.lineWidth=.6;X.beginPath();X.arc(x-10+i*10,y-t*3,.8+t*1.4,0,7);X.stroke()}
bl(mk('sgn',32,46,signSp),e.x-20,e.y+1);bl(mk('brl',24,30,barrelSp),e.x+20,e.y+1);pe(e,46)};
DR2.tj=e=>{const s=S.fl.eg_cheese|0,hx=e.x-16,tx=e.x+8,j=e.j0!=null?(G.t-e.j0)/90:-1,run=j>=0&&j<1;
bl(mk('mh',30,22,holeSp),hx,e.y+1);if(s>=1&&!run&&G.t%160<120){X.fillStyle='#fff';X.fillRect(hx-cam-2,e.y-5,1,1);X.fillRect(hx-cam+2,e.y-5,1,1)}
bl(mk('tr'+s,34,18,trapSp(s?1:0)),tx,e.y+1);if(s<2||(run&&j<.5))bl(cheeseW(),tx-1,e.y-3.6);
if(run){const u=j<.5?j*2:2-j*2;bl(jerSp((G.t/5|0)%2),hx+4+(tx-hx-2)*u,e.y+1,j<.5?1:-1)}pe(e,38)};
DR2.mc=e=>{const s=S.fl.eg_mc|0,x=e.x,y=e.y;
if(s<1){const o=e.hs>0?(e.hs--,Math.sin(e.hs*2)*.8):0;X.save();X.translate(o,0);bl(mk('mcb',32,32,blk),x,y+1);X.fillStyle='rgba(20,10,0,.75)';for(let i=0;i<Math.min(8,(e.h|0)*2);i++){const c=CRK[i];X.fillRect(x-cam-8+c[0],y-15+c[1],c[2],c[3])}X.restore();
X.save();X.translate(x-cam+9,y-12);X.rotate(.55);X.drawImage(ico('dpick'),-8,-8,16,16);X.restore()}
else if(s==1){X.save();X.translate(x-cam,y-3);X.rotate(1.25);X.drawImage(ico('dpick'),-7,-7,14,14);X.restore()}
pe(e,s<1?32:16)};
DR2.amg=e=>{const s=S.fl.eg_amg|0,x=e.x,y=e.y,rt=e.run!=null?G.t-e.run:-1,u=rt>=0?Math.min(1,rt/40):0;
if(s==0||rt<44){const b=s==0?Math.sin(G.t/18)*.5:Math.abs(Math.sin(rt/2))*1.5;bl(mk('crew',34,40,crewM),x+u*22,y+1-b+u*7,1,1)}
bl(mk('vent',32,16,ventSp),x+22+(rt>=0&&rt<30?Math.sin(rt*2)*.5:0),y+1);pe(e,36)};
DR2.troll=e=>{const s=S.fl.eg_troll|0,x=e.x,y=e.y-30;let c=mk(s?'ptr':'pfr',44,52,s?paintT:paintL),sx=1;const fa=e.fa!=null?(G.t-e.fa)/22:2;
if(fa<1){sx=Math.max(.06,Math.abs(Math.cos(fa*Math.PI)));if(fa<.5)c=mk('pfr',44,52,paintL)}
X.save();X.translate(Math.round((x-cam)*2)/2,y);X.scale(sx,1);X.drawImage(c,-11,-26,22,26);X.restore();pe(e,68)};
DR2.banana=e=>{const pt=e.pty>G.t,f=(G.t/(pt?4:9)|0)%4;
if(pt){X.save();X.globalAlpha=.1+.06*Math.sin(G.t/3);X.fillStyle='hsl('+(G.t*7%360)+',90%,60%)';X.fillRect(0,0,320,150);X.restore()}
bl(mk('bn'+f,44,58,g=>banM(g,f)),e.x,e.y+1-(pt?Math.abs(Math.sin(G.t/4))*3:Math.abs(Math.sin(G.t/9))));
if(pt)for(let i=0;i<4;i++){X.fillStyle='hsl('+((G.t*7+i*90)%360)+',90%,65%)';X.fillRect(e.x-cam-16+i*10+Math.sin(G.t/5+i)*3,e.y-32-(G.t*1.2+i*9)%14,1.6,1.6)}pe(e,40)};
DR2.pdoor=e=>pe(e,50);
DR2.gary=e=>{bl(mk('gary',34,24,garyM),e.x,e.y+1);pe(e,18)};
DR2.patty=e=>{bl(mk('ptb'+(S.fl.eg_patty?1:0),40,40,tableSp(S.fl.eg_patty?1:0)),e.x,e.y+1);pe(e,28)};

/* ---------- действия ---------- */
const ACT={},TUNE=[330,392,440,392,330,262,330,392,440,523,440,392];
ACT.ramen=function(){const s=S.fl.eg_ramen|0;
if(!s)return say([['Герой','Ичираку-рамен! Пар идёт, нарутомаки плавает сверху.'],['Герой','Итадакимасу!'],['Герой','Вкуснотища! А на дне миски что-то блестит…']],()=>{S.fl.eg_ramen=1;heal(12,8);fnd('ramen','Рамен съеден — силы вернулись!')});
if(s==1)return say([['Герой','Повязка ниндзя с листиком! «Я стану Хокаге, даттебайо!»']],()=>{if(add('hitai',1)){S.fl.eg_ramen=2;sv();toast('Повязка: возьми в руку и нажми ⚔ / F — надеть',3000)}});
say([['Герой','Миска чистая. Хокаге бы одобрил.']])};
ACT.db=function(){const n=this.n;S.fl['eg_db'+n]=1;this.dead=1;snd(660);sv();const c=[1,2,3,4,5,6,7].filter(i=>S.fl['eg_db'+i]).length;
if(c<7)return toast('Шар дракона · '+n+(n==1?' звезда':n<5?' звезды':' звёзд')+'<br><small>Найдено шаров: '+c+'/7</small>',2800);G.sh=1;G.lock=1;snd(90)};
ACT.hat=function(){const f=S.fl;
if(!f.eg_hat)return say([['Герой','На мачте под чёрным флагом висит соломенная шляпа с красной лентой.'],['Герой','Надеваю. «Я стану Королём Пиратов!»']],()=>{f.eg_hat=1;f.eg_hw2=1;fnd('hat','Соломенная шляпа надета!')});
f.eg_hw2=f.eg_hw2?0:1;snd(f.eg_hw2?600:380);toast(f.eg_hw2?'Шляпа надета. Гому-гому!':'Шляпа снова висит на мачте',1800);sv()};
ACT.pineh=function(){fade(()=>{go('pine',50);fnd('pine','Кто живёт в ананасе на дне морском?')})};
ACT.pdoor=function(){fade(()=>go('forest',205))};
ACT.gary=function(){say([['Гэри',['Мяу.','Мяу-мяу!','Мррр-мяу.'][Math.random()*3|0]]])};
ACT.patty=function(){if(S.fl.eg_patty)return say([['Герой','Тарелка пуста. Секретный рецепт остаётся тайной.']]);S.fl.eg_patty=1;heal(10,5);sv();say([['Герой','Крабсбургер! Один укус — и я полон сил.']])};
ACT.shrek=function(){const f=S.fl,s=f.eg_shrek|0;
if(!s)return say([['Табличка','ОСТОРОЖНО: ОГР!'],['Табличка','Всем валить с моего болота. Это не просьба.'],['Герой','Мелким почерком ниже: «Лук — в бочке. Ослов не кормить — потом не уйдут».']],()=>{f.eg_shrek=1;fnd('shrek','Чьё-то очень болотистое болото')});
if(s==1)return say([['Герой','Заглядываю в бочку…'],['Герой','Лук! Свежий, с кучей слоёв.']],()=>{if(add('onion',1)){f.eg_shrek=2;sv()}});
say([['Болото','Буль-буль. (Вдалеке: «Ослы — в другом болоте»)']])};
ACT.tj=function(){const e=this,s=S.fl.eg_cheese|0;
if(!s)return say([['Герой','Сыр на мышеловке! Подозрительно… но так аппетитно. Осторожно беру.']],()=>{S.fl.eg_cheese=1;G.shake=10;snd(120);toast('ЩЁЛК!',1200);say([['Герой','АЙ! Мой палец!']]);sv()});
if(s==1)return say([['Герой','Ловушка уже сработала. Теперь сыр мой!']],()=>{S.fl.eg_cheese=2;e.j0=G.t;sv();setTimeout(()=>say([['Джерри','Пи-пи-пи!'],['Герой','Он утащил половину… но кусочек мне оставил.']],()=>{add('cheese',1);fnd('cheese','Сыр у мышиной норки!')}),1500)});
say([['Джерри','(выглядывает из норки и хихикает)']])};
ACT.mc=function(){const e=this,s=S.fl.eg_mc|0;
if(s==1)return say([['Герой','Из блока выпала алмазная кирка!']],()=>{if(add('dpick',1)){S.fl.eg_mc=2;sv()}});
if(s==2)return say([['Герой','Тут был блок травы. Ровно 1×1×1.']]);
e.h=(e.h|0)+1;e.hs=8;snd(140+e.h*30);for(let i=0;i<6;i++)G.fx.push({x:e.x+(Math.random()-.5)*10,y:e.y-8,vx:(Math.random()-.5)*2,vy:-Math.random()*2,t:22,c:i%2?'#6a4220':'#5fae3c'});
if(e.h<5)return toast(['Бью по блоку голыми руками…','Появились трещины','Ещё немного…','Рука уже болит!'][e.h-1],1400);
S.fl.eg_mc=1;snd(90);G.shake=8;fnd('mc','Блок сломан! Из него выпала кирка')};
ACT.amg=function(){const e=this,s=S.fl.eg_amg|0;
if(!s)return say([['Красный','Эй. Я тут просто… проверяю проводку.'],['Герой','В шахте? И стоишь у вентиляции.'],['Красный','Это не я. Я был в электрощитовой!'],['Герой','Подозрительно.'],['Красный','…Эм. Мне пора. Не смотри на меня!']],()=>{S.fl.eg_amg=1;e.run=G.t;snd(110);fnd('amg','Красный что-то скрывает…')});
if(s==1)return say([['Герой','Крышка вентиляции приоткрыта. Внутри лежит свёрток…']],()=>{if(add('crystal',2)){S.fl.eg_amg=2;toast('Красный забыл два кристалла — это его «задания»')}sv()});
say([['Красный','(из вентиляции) Это не я.']])};
ACT.troll=function(){const e=this;
if(!S.fl.eg_troll)return say([['Герой','Старая картина: закат над замком. Что-то с ней не так…'],['Герой','Рама качнулась!']],()=>{e.fa=G.t;S.fl.eg_troll=1;G.shake=14;snd(180);fnd('troll','Секретная картина!');setTimeout(()=>say([['Картина','Проблемы?']]),700)});
say([['Картина','Ты думал, за мной сейф?'],['Картина','Сейф был. Теперь здесь я. Проблемы?']])};
ACT.banana=function(){const e=this,go=()=>{e.pty=G.t+450;let n=0;const iv=setInterval(()=>{snd(TUNE[n++%TUNE.length]);if(n>36)clearInterval(iv)},175)};
if(!S.fl.eg_banana)return say([['Банан','(танцует и смотрит прямо на тебя)'],['Герой','В хижине дяди танцует банан. Я уже ничему не удивляюсь.'],['Банан','Тыц-тыц-тыц!']],()=>{fnd('banana','Танцующий банан!');go()});
go()};

/* ---------- размещение по локациям ---------- */
const SP=[['forest','ramen',1095],['forest','pineh',170],['forest','shrek',955],
['forest','db',485,{n:1}],['forest','db',1470,{n:2}],['lake','db',170,{n:3}],['sky','db',380,{n:4,y:60}],['deep','db',660,{n:5}],['castle','db',1985,{n:6}],['hut','db',258,{n:7}],
['lake','hat',212],['castle','tj',468],['sky','mc',1080],['deep','amg',1100],['castle','troll',1740],['hut','banana',120]];
function pine(){const o={lv:'pine',E:[],w:320,sol:[[0,150,320,30]]};o.gy=()=>150;
o.E.push({t:'egg',k:'pdoor',x:34,y:150,act:ACT.pdoor},{t:'egg',k:'gary',x:205,y:150,act:ACT.gary},{t:'egg',k:'patty',x:130,y:150,act:ACT.patty});return o}
function pineBg(){const c=SC.pbg||(SC.pbg=(()=>{const c=document.createElement('canvas');c.width=640;c.height=360;const g=c.getContext('2d');g.scale(2,2);
R(g,'#e8962a',0,0,320,150);g.strokeStyle='#c4701a';g.lineWidth=1.2;g.beginPath();for(let k=-10;k<26;k++){g.moveTo(k*14,0);g.lineTo(k*14+150,150);g.moveTo(k*14+150,0);g.lineTo(k*14,150)}g.stroke();
R(g,'#b8601a',0,0,320,9);R(g,'#f6b84e',0,9,320,2);R(g,'#7a5030',0,150,320,30);for(let i=0;i<20;i++)R(g,'#6a4220',i*16,150,1,30);R(g,'#4a2c17',0,148,320,3);R(g,'#a87840',0,151,320,1);
EL(g,'#5a3a1a',250,62,24,24);EL(g,'#8a5a28',250,62,21,21);EL(g,'#4ab8f0',250,62,17,17);EL(g,'#8ad8ff',250,56,12,9);EL(g,'#e8f8ff',244,54,2,2);EL(g,'#e8f8ff',255,66,1.5,1.5);R(g,'#2f9a3c',258,70,2,9);R(g,'#2f9a3c',255,72,2,7);
EL(g,'#4a2c17',34,128,21,23);EL(g,'#8d5c2e',34,128,18,20);EL(g,'#5a3a1a',34,120,6,6);EL(g,'#6ac4ff',34,120,4.6,4.6);R(g,'#e0c040',46,130,3,3);
R(g,'#5a3a1a',124,38,32,26);R(g,'#8ad8ff',126,40,28,22);EL(g,'#f0a0d8',140,48,7,5);for(let i=0;i<4;i++)R(g,'#f0a0d8',135+i*3,52,1,6);return c})());X.drawImage(c,0,0,320,180)}
const b0=window.build;
window.build=function(lv){if(lv=='pine')return pine();const o=b0.apply(this,arguments);
try{SP.forEach(([l,k,x,q])=>{if(l!=lv)return;q=q||{};if(k=='db'&&S.fl['eg_db'+q.n])return;let y=q.y;
if(y==null){y=o.gy&&lv!='castle'?o.gy(x):150;if(!(y>0&&y<170))y=150;if(lv=='sky'&&y>=150)y=70}
o.E.push(Object.assign({t:'egg',k,x,y,act:ACT[k]},q,{y}))})}catch(e){console.error('eggs build',e)}return o};
const bg0=window.bgLv;window.bgLv=function(){if(G.L.lv=='pine')return pineBg();return bg0.apply(this,arguments)};
const so0=window.solids;window.solids=function(){if(G.L.lv=='pine')return;return so0.apply(this,arguments)};
const d0=window.drawE;window.drawE=function(e){if(e.t!='egg')return d0.apply(this,arguments);if(e.x-cam<-70||e.x-cam>390)return;try{DR2[e.k]&&DR2[e.k](e)}catch(err){}};

/* ---------- логика кадра ---------- */
const u0=window.upd;window.upd=function(){u0.apply(this,arguments);try{tick()}catch(e){}};
function tick(){if(G.state!='play'||!G.L)return;const L=G.L,p=G.p;
if(G.sh>0){G.sh++;if(G.sh==110){G.lock=0;say([['Шэньлун','Я — Шэньлун! Семь шаров собраны. Назови своё желание!'],['Герой','Хочу, чтобы все нашли свои носки!'],['Шэньлун','Это желание превосходит мои силы… Но вот тебе награда за труд.']],()=>{heal(20,20);add('crystal',5);fnd('db','Шэньлун исполнил желание: силы полностью восстановлены, +5 кристаллов');G.shE=G.sh})}
if(G.shE&&G.sh-G.shE>60){G.sh=0;G.shE=0}}
const bn=L.lv=='hut'&&L.E.find(e=>e.k=='banana');if(bn&&bn.pty>G.t&&p.g&&!G.dlg&&!G.fadeB&&!G.lock&&G.t%32==0)p.vy=-2.2}

/* ---------- повязка ниндзя: надеть/снять по ⚔/F ---------- */
const a0=window.attack;window.attack=function(){const s=S.inv[G.sel];
if(s&&s.id=='hitai'&&G.state=='play'&&!G.dlg&&!G.lock&&!G.fadeB&&!G.pause&&!G.invOpen&&!(G.cd>0)){G.cd=14;S.fl.eg_hw=S.fl.eg_hw?0:1;snd(520);toast(S.fl.eg_hw?'Повязка надета: теневые клоны!':'Повязка снята',1600);sv();return}
return a0.apply(this,arguments)};

/* ---------- надетое на героя + Шэньлун (поверх кадра) ---------- */
const w0=window.draw;window.draw=function(){w0.apply(this,arguments);if(G.state!='play'||!G.L||G.cs)return;
try{X.save();X.setTransform(2,0,0,2,0,0);X.imageSmoothingEnabled=false;over();X.restore()}catch(e){try{X.restore()}catch(_){}}};
function over(){const p=G.p;
if(S.fl.eg_hw&&G.tr)[10,20].forEach(i=>{const t=G.tr[G.tr.length-1-i];if(t&&Math.abs(t.x-p.x)>3){X.globalAlpha=.38-i*.005;man(t.x,t.y,t.d,LK.hero,t.mv);X.globalAlpha=1}});
if(S.fl.eg_hw)bl(bandSp(),p.x,p.y-15.2,p.d);
if(S.fl.eg_hw2)bl(hatSp(),p.x,p.y-15.5,p.d);
if(G.sh>0){const t=G.sh,a=Math.min(1,t/40)*(G.shE?Math.max(0,1-(t-G.shE)/55):1);
X.fillStyle='rgba(4,6,24,'+(.62*a)+')';X.fillRect(0,0,320,180);if(t<14){X.fillStyle='rgba(255,255,255,'+.6*(1-t/14)+')';X.fillRect(0,0,320,180)}
X.globalAlpha=a;const hx=160+Math.sin(t/40)*6,hy=34,P=[];for(let i=0;i<48;i++){const u=i/47;P.push([hx+Math.sin(u*6.5+t/28)*(30+u*34),hy+8+u*150,Math.round(9-u*5)])}
P.forEach(([x,y,w])=>{X.fillStyle='#0e2a18';X.fillRect(Math.round(x-w/2)-1,Math.round(y)-1,w+2,w+2)});
P.forEach(([x,y,w],i)=>{X.fillStyle=i%2?'#2fa84a':'#3cc05a';X.fillRect(Math.round(x-w/2),Math.round(y),w,w);X.fillStyle='#bde87a';X.fillRect(Math.round(x-w/2)+1,Math.round(y)+w-3,w-2,2)});
X.fillStyle='#0e2a18';X.fillRect(hx-15,hy-13,32,26);X.fillStyle='#2fa84a';X.fillRect(hx-14,hy-12,30,24);X.fillStyle='#3cc05a';X.fillRect(hx-13,hy+2,28,9);
X.fillStyle='#e02020';X.fillRect(hx-9,hy-6,5,4);X.fillRect(hx+5,hy-6,5,4);X.fillStyle='#111';X.fillRect(hx-7,hy-5,2,2);X.fillRect(hx+7,hy-5,2,2);X.fillStyle='#fff';X.fillRect(hx-9,hy+8,3,2);X.fillRect(hx+8,hy+8,3,2);X.fillStyle='#0e2a18';X.fillRect(hx-8,hy+4,2,2);X.fillRect(hx+8,hy+4,2,2);
[-1,1].forEach(d=>{X.fillStyle='#e8e0a0';X.beginPath();X.moveTo(hx+d*10,hy-12);X.lineTo(hx+d*20,hy-28);X.lineTo(hx+d*5,hy-12);X.fill();X.fillRect(hx+d*14-(d>0?0:14),hy+6,14,1);X.fillRect(hx+d*15-(d>0?0:12),hy+10,12,1)});X.globalAlpha=1}}

/* ---------- 5 новых пасхалок ---------- */
EGGS.push('note','ear','seal','pet','dummy');
ACH.push(['x_note','Носковый список','Вписать носок в чёрную тетрадь'],['x_ear','Дыхание прибоя','Надеть волновые серьги'],['x_seal','Невесомость','Распечатать древний камень'],['x_pet','Искра дружбы','Найти Искрика'],['x_dummy','Один тычок','Отправить манекен в полёт']);
const got=(k,id,t)=>{fnd(k,t);setTimeout(()=>unlock(id),S.ach[id]?0:3300);sv()};
SP.push(['cave','note',400],['deep','ear',300],['castle','seal',250],['forest','pet',360],['forest','dummy',130]);
const sockSp=()=>mk('xsock',16,20,g=>{R(g,'#eee',4,2,7,12);R(g,'#eee',4,11,11,6);[4,8].forEach(y=>R(g,'#d8404a',4,y,7,2));R(g,'#d8404a',12,11,3,6)});
let fly=null;
DR2.note=e=>{const open=e.fa!=null&&G.t-e.fa<60;bl(mk(open?'xnbo':'xnb',28,26,g=>{R(g,'#6a4220',2,18,24,7);if(open){R(g,'#eee3cc',2,8,12,10);R(g,'#fff8e0',14,8,12,10);R(g,'#555',13,8,2,10);R(g,'#999',4,11,8,1);R(g,'#999',17,13,7,1)}else{R(g,'#14101c',6,3,16,15);R(g,'#3a3448',8,3,2,15);R(g,'#aaa',13,7,4,6);R(g,'#aaa',13,11,7,3)}}),e.x,e.y,1,1);pe(e,26)};
ACT.note=function(){if(document.getElementById('xm'))return;if(S.fl.x_nb)return toast('Чернила ещё не высохли: носок вот-вот вернётся');const e=this,m=document.createElement('div');m.id='xm';
 m.style.cssText='position:fixed;inset:0;z-index:60;display:flex;align-items:flex-start;justify-content:center;background:#0009;padding-top:8vh';
 m.innerHTML='<form style="background:#14101c;border:2px solid #aaa;border-radius:10px;padding:14px;width:min(84vw,340px);text-align:center;font-size:15px"><b>Чёрная тетрадь носков</b><p>«Чьё название впишут, тот носок ненадолго исчезнет».</p><input maxlength="24" placeholder="Название носка" style="width:90%;font-size:16px;padding:6px;user-select:text;touch-action:auto"><p><button class="g">Вписать</button> <button type="button">Закрыть</button></p></form>';
 document.body.appendChild(m);G.lock=1;const i=m.querySelector('input'),end=()=>{m.remove();G.lock=0};
 ['keydown','keyup','pointerdown','touchstart'].forEach(n=>m.addEventListener(n,v=>v.stopPropagation()));
 m.querySelector('[type=button]').onclick=end;
 m.querySelector('form').onsubmit=v=>{v.preventDefault();const name=i.value.replace(/[<>&]/g,'').trim();if(!name){i.placeholder='Сначала напиши название';return}end();
  if(!cnt('sock')&&!add('sock',1))return;take('sock',1);S.fl.x_nb={at:Date.now()+8000,name};e.fa=G.t;fly={t:G.t,x:G.p.x,y:G.p.y-10};snd(160);ui();got('note','x_note','Носок «'+name+'» исчез…')};i.focus()};
DR2.ear=e=>{bl(mk('xear',30,34,g=>{R(g,'#55565e',5,22,20,11);R(g,'#8c8e98',3,20,24,4);[9,21].forEach(x=>{R(g,'#e0c040',x-1,6,2,6);PO(g,'#3ab0f0',[[x,10],[x+4,17],[x,20],[x-4,17]]);R(g,'#e8f8ff',x-2,15,2,2)})}),e.x,e.y,1,1);if(G.t%12==0&&G.fx.length<200)G.fx.push({x:e.x+Math.random()*14-7,y:e.y-14,vx:0,vy:-.5,t:24,c:'#7ad8ff'});pe(e,30)};
const wear=()=>{S.fl.x_ear=S.fl.x_ear?0:1;snd(S.fl.x_ear?640:380);sv()};
ACT.ear=function(){const first=!S.fl.x_has;S.fl.x_has=1;wear();if(first)got('ear','x_ear','Секретные серьги надеты: вода слушается тебя!');else toast(S.fl.x_ear?'Серьги надеты':'Серьги сняты',1500)};
const eb=document.createElement('button');eb.id='xeb';eb.textContent='🌊';eb.title='Серьги: надеть или снять';eb.style.cssText='position:fixed;right:8px;top:53%;z-index:20;width:46px;height:46px;padding:0;border-radius:50%;display:none';document.body.appendChild(eb);
eb.onclick=()=>{if(G.state=='play'&&!G.lock&&!G.dlg)wear()};setInterval(()=>eb.style.display=G.state=='play'&&S.fl.x_has?'block':'none',400);
const lifting=e=>e.fa!=null&&G.t>=e.fa&&G.t-e.fa<360, amp=e=>Math.min(1,(G.t-e.fa)/50,(360-G.t+e.fa)/50);
DR2.seal=e=>{const on=lifting(e);bl(mk(on?'xso':'xsl',30,36,g=>{PO(g,'#3c3d44',[[4,35],[6,10],[15,2],[24,10],[26,35]]);PO(g,'#6a6c78',[[8,33],[9,12],[15,6],[18,12],[17,33]]);R(g,on?'#c890ff':'#e8d8a0',11,9,8,20);[13,18,23].forEach(y=>R(g,on?'#fff':'#a02828',12,y,6,2))}),e.x,e.y,1,1);
 if(on){const a=amp(e);for(let i=0;i<9;i++){const x=e.x-cam-72+i*18,y=e.y-4-a*(24+(i*17)%34)+Math.sin(G.t/14+i)*3;X.fillStyle='#160c22';X.fillRect(x-1,y-1,6+i%3*2,5+i%2*2);X.fillStyle=i%2?'#8c8e98':'#b890e8';X.fillRect(x,y,4+i%3*2,3+i%2*2)}X.strokeStyle='rgba(190,130,255,'+a*.6+')';X.beginPath();X.ellipse(e.x-cam,e.y-14,20+(G.t%40),10+(G.t%40)/2,0,0,7);X.stroke()}pe(e,38)};
ACT.seal=function(){if(lifting(this))return toast('Камень ещё гудит…');this.fa=G.t;G.shake=8;snd(120);got('seal','x_seal','Печать треснула: всё вокруг стало невесомым!')};
const crit=f=>mk('xcr'+f,30,30,g=>{[[9,4],[21,4]].forEach(([x,y])=>{R(g,'#2a6a9a',x-1,y,2,9);EL(g,'#ffe040',x,y,3,3)});EL(g,'#48c8d8',15,18,11,10);EL(g,'#a8f0f0',15,22,6,5);[11,19].forEach(x=>{EL(g,'#160c22',x,16,2,f?.7:2.5);R(g,'#fff',x-1,14,1,1)});R(g,'#160c22',14,20,2,1);R(g,'#2a6a9a',7,26+f,5,3);R(g,'#2a6a9a',18,27-f,5,3)});
DR2.pet=e=>{bl(mk(S.fl.x_pet?'xbo':'xbc',20,18,g=>{EL(g,'#7a48c0',10,10,8,7);if(S.fl.x_pet){R(g,'#160c22',3,8,14,4)}else{R(g,'#e0c040',2,9,16,2);PO(g,'#ffe870',[[10,6],[12,10],[10,14],[8,10]])}}),e.x,e.y,1,1);pe(e,20)};
ACT.pet=function(){if(S.fl.x_pet){S.fl.x_rest=S.fl.x_rest?0:1;sv();return toast(S.fl.x_rest?'Искрик отдыхает в капсуле':'Искрик снова с тобой!')}S.fl.x_pet=1;pet={x:this.x,y:this.y,d:1,L:G.L};this.fa=G.t;G.shake=6;snd(880);got('pet','x_pet','Из капсулы выскочил Искрик!')};
let pet=null;
DR2.dummy=e=>{let t=e.fa!=null?G.t-e.fa:999,x=e.x,y=e.y,a=0;if(t<80){const d=e.fd||1;x+=d*t*6;y-=t*3.2-t*t*.012;a=d*t*.35}else if(t<170)y=-99;else if(t<195)y=e.y-(195-t)*7;
 const c=mk('xdm',30,44,dumM);
 if(y>-60){X.save();X.translate(x-cam,y-11);X.rotate(a);X.drawImage(c,-7.5,-11,15,22);X.restore()}
 if(t<25){X.font='bold 14px sans-serif';X.textAlign='center';X.fillStyle='#ffd23a';X.strokeStyle='#160c22';X.lineWidth=3;X.strokeText('БАМ!',e.x-cam,e.y-32-t/3);X.fillText('БАМ!',e.x-cam,e.y-32-t/3)}
 if(t<18){X.strokeStyle='#fff';X.lineWidth=2;X.beginPath();X.arc(e.x-cam,e.y-12,t*3,0,7);X.stroke()}if(t>195)pe(e,30)};
ACT.dummy=function(){if(this.fa!=null&&G.t-this.fa<195)return;this.fa=G.t;this.fd=G.p.x<=this.x?1:-1;G.shake=16;snd(90);S.fl.x_punch=(S.fl.x_punch||0)+1;got('dummy','x_dummy','Один лёгкий тычок… Манекен улетел! (полётов: '+S.fl.x_punch+')')};
const xu=window.upd;window.upd=function(){xu.apply(this,arguments);const q=S.fl.x_nb;if(G.state!='play'||!G.L)return;
 /* новые пасхалки важнее гуляющих рядом спутников */
 const own=G.L.E.find(e=>e.t=='egg'&&['note','ear','seal','pet','dummy','flower','mimic','portal','pipe','xout','lever','btn','cake'].includes(e.k)&&!e.run&&Math.abs(e.x-G.p.x)<24&&Math.abs(e.y-G.p.y)<30);if(own)G.near=own;
 if(q&&Date.now()>q.at&&!G.dlg&&add('sock',1)){delete S.fl.x_nb;snd(720);toast('🧦 Носок «'+q.name+'» вернулся!');ui();sv()}
 if(S.fl.x_pet&&!S.fl.x_rest){const p=G.p;if(!pet||pet.L!=G.L||Math.abs(pet.x-p.x)>180)pet={x:p.x-p.d*18,y:p.y,d:p.d,L:G.L};const tx=p.x-p.d*20,v=(tx-pet.x)*.07;pet.x+=v;pet.y+=(p.y-pet.y)*.15;pet.mv=Math.abs(v)>.15;if(pet.mv)pet.d=v>0?1:-1}};
const xd=window.draw;window.draw=function(){const L=G.L,moved=[];
 if(L)L.E.filter(e=>e.k=='seal'&&lifting(e)).forEach(s=>L.E.forEach((e,i)=>{if(e!==s&&e.t!='npc'&&e.t!='cx'&&e.t!='door'&&Math.abs(e.x-s.x)<130){const h=amp(s)*(18+(i*13)%24)+Math.sin(G.t/15+i)*2;moved.push([e,e.y]);e.y-=h}}));
 try{xd.apply(this,arguments)}finally{moved.forEach(([e,y])=>e.y=y)}
 if(G.state!='play'||!G.L||G.cs)return;const p=G.p;X.save();X.setTransform(2,0,0,2,0,0);X.imageSmoothingEnabled=false;
 if(S.fl.x_ear)for(let i=0;i<3;i++){const u=(G.t/50+i/3)%1,r=10+u*18,a=G.t/12+i*2;X.lineWidth=3*(1-u)+1;X.strokeStyle='rgba(60,170,255,'+(1-u)+')';X.beginPath();X.ellipse(p.x-cam,p.y-10,r,r*.45,0,a,a+4);X.stroke();X.fillStyle='#e8f8ff';X.fillRect(p.x-cam+Math.cos(a+4)*r-1,p.y-10+Math.sin(a+4)*r*.45-1,3,3)}
 if(pet&&pet.L==G.L&&S.fl.x_pet&&!S.fl.x_rest){const h=pet.mv?Math.abs(Math.sin(G.t/5))*5:0;bl(crit(G.t%110<6?1:0),pet.x,pet.y-h,pet.d);if(G.t%40<8){X.fillStyle='#ffe040';X.fillRect(pet.x-cam-10,pet.y-16-h,2,2);X.fillRect(pet.x-cam+9,pet.y-9-h,2,2)}}
 if(fly){const t=G.t-fly.t;if(t>70)fly=null;else{X.globalAlpha=1-t/70;X.translate(fly.x-cam,fly.y-t*.8);X.rotate(t/8);X.drawImage(sockSp(),-4,-5,8,10)}}
 X.restore()};

/* ---------- ещё 5 пасхалок ---------- */
EGGS.push('flower','mimic','portal','ring','pipe');
ACH.push(['y_flower','Цветочная беседа','Заговорить с золотым цветком'],['y_mimic','Стой, сундук!','Догнать сбежавший сундук'],['y_portal','Заслуженный десерт','Решить загадку двух порталов'],['y_ring','Золотой разгон','Подобрать кольцо скорости'],['y_pipe','Подземная копилка','Спуститься по зелёной трубе']);
IT.cake=['🍰','Торт'];DESC.cake='Награда за сообразительность. Полностью восстанавливает силы';window.FOOD.cake=[20,20,'Торт настоящий и очень вкусный!'];
window.IC2.cake=g=>{R(g,'#8a4a2a',5,16,22,11);R(g,'#f6d8a0',5,19,22,3);R(g,'#f4f0ff',4,11,24,6);[7,13,19,25].forEach(x=>R(g,'#f4f0ff',x-1,16,3,3));EL(g,'#d8303a',16,8,4,4)};
SP.push(['forest','flower',520],['forest','ring',1000],['forest','pipe',830],['forest','portal',1130],['forest','mimic',1240]);
const near=(x,y,r)=>Math.abs(G.p.x-x)<r&&Math.abs(G.p.y-y)<16;
const choose=(title,text,opts,cb)=>{if(document.getElementById('xm'))return;const m=document.createElement('div');m.id='xm';m.style.cssText='position:fixed;inset:0;z-index:60;display:flex;align-items:flex-end;justify-content:center;background:#0006';
 m.innerHTML='<div style="background:#150f3c;border:2px solid #ffd23a;border-radius:10px;padding:10px 14px;margin-bottom:12px;width:min(92vw,460px);font-size:15px"><b style="color:#ffd23a">'+title+'</b><p>'+text+'</p>'+opts.map((o,i)=>'<button data-i="'+i+'" style="display:block;width:100%;margin-top:6px">'+o+'</button>').join('')+'</div>';
 document.body.appendChild(m);G.lock=1;m.onclick=v=>{const i=v.target.dataset.i;if(i==null)return;m.remove();G.lock=0;cb(+i)}};
/* 1. цветок */
DR2.flower=e=>{const s=Math.sin(G.t/22)*2;bl(mk('xfl',30,40,flwM),e.x+s*.5,e.y,1,1);pe(e,30)};
ACT.flower=function(){const n=S.fl.y_fl|0,T=n==0?['О! Путник. С цветами редко здороваются. Ты что-то ищешь?',[['Свои носки','Ветер как-то приносил один полосатый. Пах приключениями.'],['Ты умеешь говорить?','А ты умеешь слушать? Это встречается реже.']]]
 :n==1?['Снова ты! Пока тебя не было, я отрастил новый лепесток.',[['Красивый лепесток','Спасибо! Комплименты полезнее удобрений.'],['Что нового?','Сундук на востоке стал нервным. У него, кажется, выросли ноги.']]]
 :[['Третья встреча — это уже дружба. Официально.','Ночью зелёная труба гудит. Или это я напеваю.','Есть комната, где прямой путь не самый короткий.'][n%3],[['Рад поболтать','И я! Заходи, я тут надолго: корни.'],['Дай совет','За щитом есть кнопка. Сначала доберись до неё.']]];
 choose('Золотой цветок',T[0],T[1].map(o=>o[0]),i=>{S.fl.y_fl=n+1;say([['Цветок',T[1][i][1]]]);got('flower','y_flower','Цветок запомнил тебя')})};
/* 2. живой сундук */
DR2.mimic=e=>{const run=e.run,w=run?Math.sin(G.t/3):0,hop=e.hop&&G.t-e.hop<30?Math.sin((G.t-e.hop)/30*3.14)*34:0;
 bl(mk(run?'xmr':'xmc',34,32,g=>{R(g,'#8a5a24',4,8,26,17);R(g,'#b8782e',4,8,26,7);[5,27].forEach(x=>R(g,'#e0c040',x,8,3,17));R(g,'#e0c040',15,13,5,6);if(run){R(g,'#160c22',7,15,20,4);[9,13,21,25].forEach(x=>R(g,'#fff',x,15,2,3));[10,21].forEach(x=>{R(g,'#fff',x,9,4,4);R(g,'#160c22',x+2,10,2,2)});R(g,'#4a2c17',8,25,4,6);R(g,'#4a2c17',22,25,4,6)}}),e.x,e.y-hop-Math.abs(w)*3+(run?0:3),e.dir||1,1);if(!run&&!S.fl.y_mim)pe(e,24)};
ACT.mimic=function(){if(S.fl.y_mim)return toast('Сундук мирно дремлет. Набегался.');if(this.run)return;this.run=G.t;this.dir=G.p.x<this.x?1:-1;this.turn=0;snd(500);toast('Сундук отрастил ноги и удирает! Догони его!',2600)};
/* 3. порталы, 5. труба */
const out=()=>fade(()=>go('forest',S.fl.y_back||800));
const enter=(lv,x,cb)=>{S.fl.y_back=G.p.x;fade(()=>{go(lv,x);cb&&cb()})};
ACT.portal=()=>enter('prtl',34,()=>toast('Фиолетовый портал ведёт в зелёный. Рычаг переносит зелёный.',3800));
ACT.pipe=()=>enter('vault',40,()=>{got('pipe','y_pipe','Секретная копилка!')});
const hatch=c=>g=>{EL(g,c,17,12,14,7);EL(g,'#160c22',17,11,10,4);R(g,'#8c8e98',3,13,28,5)};
DR2.portal=e=>{bl(mk('xha',34,20,hatch('#8c60d8')),e.x,e.y,1,1);if(G.t%9==0&&G.fx.length<200)G.fx.push({x:e.x+Math.random()*12-6,y:e.y-6,vx:0,vy:-.6,t:26,c:'#c890ff'});pe(e,24)};
DR2.pipe=e=>{bl(mk('xpp',36,42,g=>{R(g,'#2f7a4a',7,10,22,32);R(g,'#56b870',10,10,5,32);R(g,'#2f7a4a',3,2,30,10);R(g,'#56b870',7,2,6,10);R(g,'#160c22',8,2,20,3);[14,34].forEach(y=>{R(g,'#c87a3a',6,y,24,3);[9,17,25].forEach(x=>R(g,'#ffd8a0',x,y+1,1,1))})}),e.x,e.y,1,1);pe(e,30)};
const PT=[[134,150],[212,150],[264,70]];
const portal=(x,y,c)=>{const a=G.t/12;X.fillStyle=c;X.beginPath();X.ellipse(x,y-12,8,14,0,0,7);X.fill();X.fillStyle='#160c22';X.beginPath();X.ellipse(x,y-12,5,11,0,0,7);X.fill();X.fillStyle='#fff';for(let i=0;i<4;i++)X.fillRect(x+Math.cos(a+i*1.57)*6,y-12+Math.sin(a+i*1.57)*12,1.5,1.5)};
function room(lv){const o={lv,E:[],w:320,gy:()=>150,sol:[[0,150,320,30]]},add_=(k,x,y,act)=>{const e={t:'egg',k,x,y,act};o.E.push(e);return e};
 add_('xout',lv=='prtl'?34:40,150,out);
 if(lv=='prtl'){o.g=0;o.sol.push([170,0,6,150],[244,70,76,6]);
  add_('lever',92,150,()=>{let g=(o.g+1)%3;snd(420);if(g==2&&!o.btn){g=0;toast('Щит над нишей гасит портал. Ищи кнопку за стеной.',2800)}o.g=g});
  add_('btn',304,150,()=>{if(!o.btn){o.btn=1;snd(700);G.shake=8;toast('Щит над нишей отключён!')}});
  add_('cake',298,70,function(){if(S.fl.y_cake)return;if(!add('cake',1))return toast('Освободи место в инвентаре');S.fl.y_cake=1;ui();got('portal','y_portal','Торт твой! Загадка решена')})}
 else{o.sol.push([72,118,50,6],[140,94,44,6],[204,118,50,6]);
  [[62,140],[84,108],[108,108],[150,84],[172,84],[160,140],[216,108],[240,108],[272,140],[298,140]].forEach(([x,y],i)=>add_('coin',x,y,null).i=i)}
 return o}
DR2.xout=e=>{bl(mk('xex',20,34,g=>{R(g,'#6a4220',2,2,16,32);R(g,'#a8733c',4,4,12,30);R(g,'#ffd23a',13,19,2,3)}),e.x,e.y,1,1);pe(e,26)};
DR2.lever=e=>{const g=G.L.g;bl(mk('xlv'+g,24,28,c=>{R(c,'#6a6c78',4,20,16,8);const x=[5,11,17][g];PO(c,'#d8a850',[[10,21],[14,21],[x+3,5],[x-1,5]]);EL(c,'#5ad878',x+1,5,3,3)}),e.x,e.y,1,1);pe(e,22)};
DR2.btn=e=>{const on=G.L.btn;bl(mk('xbt'+on,24,14,g=>{R(g,'#6a6c78',2,9,20,5);R(g,on?'#5ad878':'#d8404a',6,on?7:3,12,on?3:7)}),e.x,e.y,1,1);if(!on)pe(e,16)};
DR2.cake=e=>{if(S.fl.y_cake)return;bl(mk('xck',32,32,window.IC2.cake),e.x,e.y+3,1,1);pe(e,22)};
DR2.coin=e=>{if((S.fl.y_cn||{})[e.i])return;const x=e.x-cam,y=e.y+Math.sin(G.t/12+e.i),w=Math.abs(Math.cos(G.t/14+e.i))*4+1;X.fillStyle='#160c22';X.beginPath();X.ellipse(x,y,w+1,6,0,0,7);X.fill();X.fillStyle='#ffd23a';X.beginPath();X.ellipse(x,y,w,5,0,0,7);X.fill();X.fillStyle='#fff6b0';X.fillRect(x-.5,y-3,1,6)};
const yb=window.build;window.build=function(lv){return lv=='prtl'||lv=='vault'?room(lv):yb.apply(this,arguments)};
const ybg=window.bgLv;window.bgLv=function(){const L=G.L;if(L.lv!='prtl'&&L.lv!='vault')return ybg.apply(this,arguments);const v=L.lv=='vault';
 X.fillStyle=v?'#10261c':'#1c1c2c';X.fillRect(0,0,320,180);X.fillStyle=v?'#1a3a2a':'#2a2a40';for(let y=0;y<150;y+=14)for(let x=(y/14%2)*-12;x<320;x+=26)X.fillRect(x+1,y+1,24,12);
 L.sol.forEach(([x,y,w,h])=>{X.fillStyle='#160c22';X.fillRect(x,y,w,h);X.fillStyle=v?'#8a5a2a':'#6a6c88';X.fillRect(x,y+1,w,Math.min(h,30)-1);X.fillStyle=v?'#e0b860':'#a8aac8';X.fillRect(x,y+1,w,2)});
 if(L.lv=='prtl'){portal(62,150,'#9a5ae8');portal(...PT[L.g],'#38c868');if(!L.btn){X.fillStyle='rgba(110,230,255,'+(.25+Math.sin(G.t/8)*.1)+')';X.fillRect(244,30,76,40)}}};
const yso=window.solids;window.solids=function(){if(G.L.lv=='prtl'||G.L.lv=='vault')return;return yso.apply(this,arguments)};
/* 4. кольцо скорости */
let boost=0,trail=[];
DR2.ring=e=>{if(e.off>G.t)return;const x=e.x-cam,y=e.y-14+Math.sin(G.t/14)*2,w=Math.abs(Math.cos(G.t/16))*7+2;X.lineWidth=4;X.strokeStyle='#160c22';X.beginPath();X.ellipse(x,y,w,9,0,0,7);X.stroke();X.lineWidth=2;X.strokeStyle='#ffd23a';X.stroke();if(G.t%20<8){X.fillStyle='#fff';X.fillRect(x+w-1,y-7,2,2)}};
const yu=window.upd;window.upd=function(){yu.apply(this,arguments);if(G.state!='play'||!G.L)return;const L=G.L,p=G.p,free=!G.dlg&&!G.lock&&!G.fadeB&&!G.pause&&!G.invOpen;if(!free)return;
 const ring=L.E.find(e=>e.k=='ring');if(ring&&!(ring.off>G.t)&&near(ring.x,ring.y,10)){ring.off=G.t+1800;boost=G.t+720;snd(880);got('ring','y_ring','Золотой разгон на 12 секунд!')}
 if(G.t<boost){trail.push({x:p.x,y:p.y,d:p.d,mv:!!p.vx});if(trail.length>24)trail.shift();if(p.vx){const nx=Math.max(8,Math.min(L.w-8,p.x+p.vx*.8));if(!L.sol.some(([x,y,w,h])=>nx+4>x&&nx-4<x+w&&p.y-1>y&&p.y-16<y+h))p.x=nx}}else trail=[];
 const m=L.E.find(e=>e.k=='mimic');if(m&&m.run){const age=G.t-m.run;if(G.t>m.turn)m.dir=p.x<m.x?1:-1;if(age%150<105){m.x+=m.dir*1.15;if(m.x<60||m.x>1290){m.x=Math.max(60,Math.min(1290,m.x));m.dir*=-1;m.turn=G.t+110;m.hop=G.t}}m.y=L.gy(m.x);
  if(age>30&&!(m.hop&&G.t-m.hop<30)&&Math.abs(p.x-m.x)<12&&Math.abs(p.y-m.y)<30){m.run=0;S.fl.y_mim=1;add('crystal',3);add('steak',2);ui();got('mimic','y_mimic','Попался! Кристаллы ×3 и жареное мясо ×2')}}
 if(L.lv=='prtl'){const g=PT[L.g],a=near(62,150,7),b=near(g[0],g[1],7);if(p.x>176&&L.g==0){p.x=62;p.y=149;L.hold=1}
  if(!a&&!b)L.hold=0;else if(!L.hold){const [x,y]=a?g:[62,150];p.x=x;p.y=y-1;p.vx=p.vy=0;G.snapc=1;L.hold=1;snd(760)}}
 if(L.lv=='vault'){const c=S.fl.y_cn||(S.fl.y_cn={});L.E.forEach(e=>{if(e.k=='coin'&&!c[e.i]&&Math.abs(p.x-e.x)<9&&Math.abs(p.y-8-e.y)<14){c[e.i]=1;snd(900);const n=Object.keys(c).length;toast('Монеты: '+n+'/10',900);if(n==10){add('crystal',5);add('torch',3);add('bandage',3);ui();toast('Все монеты! Бонус: кристаллы ×5, факелы ×3, бинты ×3',3500)}sv()}})}};
const yd=window.draw;window.draw=function(){yd.apply(this,arguments);if(G.state!='play'||!G.L||G.cs||G.t>=boost)return;const p=G.p;X.save();X.setTransform(2,0,0,2,0,0);X.imageSmoothingEnabled=false;
 [6,12,18].forEach((i,k)=>{const t=trail[trail.length-1-i];if(t&&Math.abs(t.x-p.x)>3){X.globalAlpha=.4-k*.1;man(t.x,t.y,t.d,LK.hero,t.mv)}});X.globalAlpha=1;if(p.vx){X.fillStyle='#ffd23a';for(let i=0;i<4;i++)X.fillRect(p.x-cam-p.d*(12+(G.t*3+i*9)%22)-4,p.y-20+i*6,8,1)}X.restore()};
})();
