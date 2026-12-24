/* ===== пасхалки 21–25: отдельный слой, прежний код не переписывается ===== */
(()=>{
const {fnd,EGGS}=window.EGG,IDS=['wall','chrono','pc','goldring','amber'];
EGGS.push(...IDS);
ACH.push(['z_wand','Платформа 9¾','Найти волшебную палочку'],['z_time','Обратно в настоящее','Побывать в другой эпохе'],['z_matrix','Зелёный код','Включить старый компьютер'],['z_ring','Моя прелесть','Найти золотое кольцо'],['z_amber','Парк у дома','Погладить динозаврика']);
const got=(k,id,t)=>{const had=S.ach[id];fnd(k,t);setTimeout(()=>unlock(id),had?0:3300);sv()};
const R=(c,x,y,w,h)=>{X.fillStyle=c;X.fillRect(x,y,w,h)};
const txt=(t,x,y,c,s=7)=>{X.font='bold '+s+'px monospace';X.textAlign='center';X.fillStyle=c;X.fillText(t,x,y)};
/* временные эффекты, в кадрах: на паузе не идут */
let wand=0,inv=0,mx=0,tick=0,pet=null,pat=0,run=S.fl;
const reset=()=>{if(run!==S.fl){run=S.fl;wand=inv=mx=pat=0;pet=null}};

const enter=(lv,x)=>{S.fl.z_back={x:G.p.x,lv:G.L.lv,tod:G.tod};fade(()=>{go(lv,x);sv()})};
const leave=()=>{const b=S.fl.z_back||{x:800,lv:'forest'};fade(()=>{go(b.lv,b.x);if(b.tod!=null)G.tod=b.tod;sv()})};
const ACT={
 wall(){snd(660);enter('hog',60);toast('Кирпичи расступились…')},
 exit(){leave()},
 wand(){if(!S.fl.z_has){S.fl.z_has=1;got('wall','z_wand','Волшебная палочка твоя! Кнопка 🪄 — поднять предметы')}cast()},
 chrono(){S.fl.z_left=900;snd(1000);G.shake=20;enter('era',80);toast('⏱ Курс на 2085 год!')},
 pc(){if(mx>0)return toast('Код ещё бежит…');mx=720;snd(1200);got('pc','z_matrix','Мир замедлился. Только ты движешься как обычно')},
 goldring(){if(!S.fl.z_rock){S.fl.z_rock=1;G.shake=8;snd(100);sv();return toast('Камень отодвинут. Что-то блестит!')}
  if(inv>0)return toast('Кольцо ещё действует');inv=720;snd(520);got('goldring','z_ring','Ты невидим на 12 секунд!')},
 amber(){if(!S.fl.z_amber){S.fl.z_amber=1;pet=null;G.shake=6;snd(880);toast('Янтарь треснул — из него выскочил малыш! Погладь его (E)',3200);sv()}else toast('В янтаре остался только комар')},
 pat(){if(pat>0)return;pat=90;snd(740);if(!(S.fl.egf||{}).amber)got('amber','z_amber','Динозаврик довольно урчит');else toast('Динозаврик урчит ❤',1200)}};
function cast(){if(!S.fl.z_has||wand>0)return;wand=480;snd(940);toast('✨ Левитация!',1200);ui()}

const egg=(k,x,y)=>({t:'z',k,x,y,act:ACT[k]});
const b0=window.build;window.build=function(lv){
 if(lv=='hog'||lv=='era'){const o={lv,E:[],w:320,gy:()=>150,sol:[[0,150,320,30]]};
  o.E.push(egg('exit',30,150));if(lv=='hog')o.E.push(egg('wand',220,150),{t:'item',id:'x',x:150,y:144,key:'z_no',deco:1},{t:'z',k:'book',x:130,y:150},{t:'z',k:'book',x:175,y:150},{t:'z',k:'book',x:262,y:150});
  o.E=o.E.filter(e=>!e.deco);return o}
 const o=b0.apply(this,arguments),at=(k,x)=>o.E.push(egg(k,x,o.gy?o.gy(x):150));
 if(o.lv=='forest'){at('wall',660);at('pc',780);at('chrono',1050);at('amber',460)}
 if(o.lv=='cave')at('goldring',215);
 return o};

const DRAW={
 wall(x,y){R('#160c22',x-13,y-35,26,35);for(let r=0;r<8;r++)for(let c=-1;c<3;c++){const a=Math.max(x-12,x-12+c*10+(r%2)*5),b=Math.min(x+12,x-3+c*10+(r%2)*5);if(b>a)R((r+c)%3?'#a8483a':'#8a3428',a,y-34+r*4.3,b-a,3.5)}R('#f4ecd8',x-8,y-29,16,9);txt('9¾',x,y-22,'#160c22')},
 exit(x,y){R('#160c22',x-10,y-32,20,32);R('#8a5a2a',x-8,y-30,16,30);R('#ffd23a',x+3,y-15,2,3)},
 wand(x,y){R('#160c22',x-12,y-12,24,12);R('#5a2a8a',x-10,y-10,20,10);R('#ffd23a',x-10,y-10,20,2);const b=Math.sin(G.t/14)*3;X.save();X.translate(x,y-24+b);X.rotate(-.7);R('#160c22',-11,-2,22,4);R('#c8964a',-10,-1,20,2);R('#fff',9,-1,3,2);X.restore();if(G.t%20<12)txt('✦',x+9,y-30+b,'#fff6b0',8)},
 book(x,y){const h=Math.sin(G.t/18+x)*2;const up=wand>0?26+h*3:0;R('#160c22',x-8,y-9-up,16,9);R(x%2?'#2a6a9a':'#3a8a4a',x-7,y-8-up,14,7);R('#f4ecd8',x-6,y-4-up,12,2)},
 chrono(x,y){R('#160c22',x-18,y-14,36,11);R('#c4cad8',x-16,y-13,32,8);R('#6a7080',x-16,y-7,32,2);R('#160c22',x-10,y-28,20,15);R('#4ac0ff',x-8,y-26,16,11);X.strokeStyle='#fff';X.beginPath();X.arc(x,y-20,4,0,7);X.moveTo(x,y-20);X.lineTo(x+Math.cos(G.t/8)*3,y-20+Math.sin(G.t/8)*3);X.stroke();[-11,11].forEach(d=>{X.fillStyle='#160c22';X.beginPath();X.arc(x+d,y-3,4,0,7);X.fill();R(G.t%16<8?'#ffd23a':'#ff7a1a',x+d-1,y-4,2,2)})},
 pc(x,y){R('#6a4220',x-13,y-8,26,3);R('#6a4220',x-11,y-5,2,5);R('#6a4220',x+9,y-5,2,5);R('#160c22',x-10,y-27,20,18);R('#d8d0b8',x-9,y-26,18,16);R('#0a1a0a',x-7,y-24,14,11);if(mx>0)for(let i=0;i<4;i++)txt((G.t+i*7>>3)&1,x-5+i*3.4,y-22+(G.t/3+i*5)%9,'#4aff6a',3.5);else R('#4aff6a',x-5,y-22,G.t%40<20?3:0,1.5);R('#d8d0b8',x-8,y-10,16,2)},
 goldring(x,y){const open=S.fl.z_rock;if(open&&inv<=0){const w=2+Math.abs(Math.cos(G.t/18))*3;X.lineWidth=3.5;X.strokeStyle='#160c22';X.beginPath();X.ellipse(x,y-7,w,5,0,0,7);X.stroke();X.lineWidth=2;X.strokeStyle='#ffd23a';X.stroke();if(G.t%30<10)txt('✦',x+6,y-11,'#fff',6)}
  const d=open?14:0;X.fillStyle='#160c22';X.beginPath();X.ellipse(x+d,y-7,11,9,0,0,7);X.fill();X.fillStyle='#6a6a7a';X.beginPath();X.ellipse(x+d,y-7,10,8,0,0,7);X.fill();R('#9a9aaa',x+d-6,y-12,7,3)},
 amber(x,y){X.fillStyle='#160c22';X.beginPath();X.ellipse(x,y-9,9,10,0,0,7);X.fill();X.fillStyle='#e8901a';X.beginPath();X.ellipse(x,y-9,8,9,0,0,7);X.fill();R('#ffd878',x-5,y-15,3,5);R('#2a1808',x-1,y-11,3,5);R('#2a1808',x,y-13,1,2);R('#fff0c0',x-4,y-10,3,1);R('#fff0c0',x+2,y-10,3,1);R('#2a1808',x-3,y-7,2,1);R('#2a1808',x+2,y-7,2,1)}};
function baby(x,y,d){X.save();X.translate(x,y-(pat>0?Math.abs(Math.sin(pat/7))*7:0));X.scale(d,1);
 R('#160c22',-8,-10,14,9);R('#160c22',1,-17,10,10);R('#5ac84a',-7,-9,12,7);R('#5ac84a',2,-16,8,9);R('#5ac84a',-12,-7,5,3);R('#d8f0a0',-4,-5,8,3);const s=pet&&pet.mv?(G.t>>3&1):0;R('#3a8a34',-6,-2,3,2+s);R('#3a8a34',1,-2,3,3-s);
 if(pat>0)R('#160c22',6,-13,3,1);else{R('#fff',5,-14,3,3);R('#160c22',7,-13,1,2)}R('#ff8aa0',8,-10,2,1);X.restore();
 if(pat>0)for(let i=0;i<3;i++)txt('❤',x-9+i*9,y-20-(90-pat+i*12)%30*.6,'#ff5a7a',7)}

const d0=window.drawE;window.drawE=function(e){if(e.t!='z')return d0.apply(this,arguments);
 const x=e.x-cam,y=e.y;if(x<-40||x>360)return;X.save();DRAW[e.k]&&DRAW[e.k](x,y);
 if(e.act&&G.near==e&&S.hint){R('#fff',x-5,y-46,10,9);txt('E',x,y-39,'#000')}X.restore()};
const bg=window.bgLv;window.bgLv=function(){const lv=G.L.lv;
 if(lv=='hog'){R('#221638',0,0,320,180);for(let y=0;y<150;y+=14)for(let x=(y/14%2)*-12;x<320;x+=26)R('#34244e',x+1,y+1,24,12);[70,200,290].forEach(x=>{R('#ffd878',x-2,42+Math.sin(G.t/20+x)*3,4,9);R('#ff8a1a',x-1,37+Math.sin(G.t/20+x)*3+(G.t>>3&1),2,4)});txt('Комната за стеной',160,46,'#ffe9a8',9);R('#6a4220',0,150,320,30);return}
 if(lv=='era'){R('#140a34',0,0,320,180);for(let i=0;i<11;i++){const x=i*31,h=40+(i*47)%70;R(i%2?'#2a1a5a':'#20306a',x,150-h,27,h);for(let j=8;j<h-6;j+=10)for(let k=4;k<22;k+=8)R((i+j+k+(G.t>>6))%5?'#4ae8ff':'#ff4ad8',x+k,150-h+j,3,4)}
  for(let i=0;i<3;i++){const x=(G.t*(1+i*.4)+i*130)%380-30,y=25+i*18;R('#c4cad8',x,y,18,5);R('#4ac0ff',x+5,y-3,8,3);R('#ff7a1a',x-6,y+2,6,2)}R('#3a3a58',0,150,320,30);R('#4ae8ff',0,150,320,2);txt('2085 · возврат через '+Math.ceil((S.fl.z_left||0)/60)+' с',160,46,'#fff',9);return}
 return bg.apply(this,arguments)};
const so=window.solids;window.solids=function(){if(G.L.lv=='hog'||G.L.lv=='era')return;return so.apply(this,arguments)};

const m0=window.man;window.man=function(x,y){const hide=inv>0&&G.state=='play'&&x===G.p.x&&y===G.p.y;if(!hide)return m0.apply(this,arguments);
 X.save();X.globalAlpha=inv<120&&G.t%16<8?.6:.18;try{m0.apply(this,arguments)}finally{X.restore()}};

const u0=window.upd;window.upd=function(){reset();const L=G.L;
 /* замедление: мир движется на четверть скорости, герой как обычно */
 const slow=mx>0&&L?L.E.filter(e=>e.t=='npc'||e.t=='dino').map(e=>[e,e.x]):null,tod=G.tod;
 if(inv>0&&L){G.pcd=Math.max(G.pcd||0,2);L.E.forEach(e=>{if(e.t=='dino'){e.aggro=0;e.hurt=0}})}
 u0.apply(this,arguments);
 if(slow){slow.forEach(([e,x])=>{if(!e.rex)e.x=x+(e.x-x)*.25});if(G.L===L)G.tod=tod+(G.tod-tod)*.25}
 if(G.state!='play'||!G.L)return;const p=G.p,free=!G.dlg&&!G.lock&&!G.fadeB&&!G.cine&&!G.cs;
 if(wand>0)wand--;if(inv>0)inv--;if(mx>0)mx--;if(pat>0)pat--;
 if(G.L.lv=='era'&&free&&--S.fl.z_left<=0){S.fl.z_left=0;snd(1000);G.shake=15;got('chrono','z_time','Возвращение в настоящее!');leave()}
 if(S.fl.z_amber){if(!pet||pet.L!==G.L||Math.abs(pet.x-p.x)>170)pet={L:G.L,x:p.x-p.d*24,y:p.y,d:p.d};
  const v=(p.x-p.d*24-pet.x)*(pat>0?0:.05);pet.x+=v;pet.y+=(p.y-pet.y)*.2;pet.mv=Math.abs(v)>.1;if(pet.mv)pet.d=v>0?1:-1}
 if(!free)return;
 /* пасхалка под ногами важнее спутников; малыш — когда рядом нет другой цели */
 const own=G.L.E.find(e=>e.t=='z'&&e.act&&Math.abs(e.x-p.x)<14&&Math.abs(e.y-p.y)<28);
 if(own)G.near=own;else if(pet&&!G.near&&Math.abs(pet.x-p.x)<34)G.near={t:'zpet',x:pet.x,y:pet.y,act:ACT.pat}};

const w0=window.draw;window.draw=function(){const L=G.L,moved=[];let held;
 if(G.state=='play'&&L){if(wand>0){const k=Math.min(1,(480-wand)/40,wand/40);L.E.forEach((e,i)=>{if(['item','drop','chest','rock','z'].includes(e.t)&&!['wall','exit','book','goldring'].includes(e.k)&&Math.abs(e.x-G.p.x)<110){moved.push([e,e.y]);e.y-=k*(22+i*7%16+Math.sin(G.t/14+i)*3)}})}
  if(inv>0){held=S.inv[G.sel];S.inv[G.sel]=null}}
 try{w0.apply(this,arguments)}finally{moved.forEach(([e,y])=>e.y=y);if(held!==undefined)S.inv[G.sel]=held}
 if(G.state!='play'||!G.L||G.cs)return;X.save();X.setTransform(2,0,0,2,0,0);
 if(pet&&pet.L===G.L&&S.fl.z_amber){const x=pet.x-cam;baby(x,pet.y,pet.d);if(G.near&&G.near.t=='zpet'&&S.hint&&pat<=0)txt('E ❤',x,pet.y-23,'#fff')}
 if(wand>0)moved.forEach(([e,y],i)=>txt('✦',e.x-cam+Math.sin(G.t/9+i)*9,y-18-(G.t+i*13)%24,'#fff6b0',6));
 if(mx>0){X.fillStyle='rgba(0,40,10,.35)';X.fillRect(0,0,320,180);X.globalAlpha=Math.min(1,mx/60);for(let i=0;i<26;i++){const y=(G.t*(.8+i%5*.3)+i*53)%240-40;for(let j=0;j<6;j++)txt((i*7+j+(G.t>>4))%3?'1':'0',i*13+5,y-j*7,j?'rgba(70,255,110,'+(.8-j*.13)+')':'#e0ffe0',7)}}
 X.restore()};

const btn=document.createElement('button');btn.id='zw';btn.textContent='🪄';btn.title='Палочка (R)';btn.style.cssText='position:fixed;left:8px;top:38%;z-index:20;width:46px;height:46px;padding:0;border-radius:50%;display:none';document.body.appendChild(btn);
const can=()=>G.state=='play'&&!G.dlg&&!G.lock&&!G.pause&&!G.invOpen&&!G.fadeB;
btn.onclick=()=>{if(can())cast();btn.blur()};addEventListener('keydown',e=>{if(e.code=='KeyR'&&!e.repeat&&can())cast()});
const pb=document.createElement('button');pb.textContent='🦕 Погладить';pb.id='zp';pb.className='g';pb.style.cssText='position:fixed;left:50%;bottom:31%;transform:translateX(-50%);z-index:20;display:none';document.body.appendChild(pb);
pb.onclick=()=>{if(can())ACT.pat();pb.blur()};
setInterval(()=>pb.style.display=can()&&S.fl.z_amber&&pet&&pet.L===G.L&&Math.abs(pet.x-G.p.x)<34?'block':'none',150);
setInterval(()=>btn.style.display=G.state=='play'&&S.fl.z_has?'block':'none',300);
})();
