/* ===== СТАРИННЫЙ ЗАМОК (новая локация, старый код не менялся) ===== */
(()=>{
const F=(c,x,y,w,h)=>{X.fillStyle=c;X.fillRect(x,y,w,h)};
const read=(t,x)=>say([[t,x]]);
const give=l=>l.map(([k,n])=>{add(k,n);return IT[k][1]+' ×'+n}).join(', ');
function castle(){
 const f=S.fl,E=[],o={lv:'castle',w:2240,E,sol:[[0,150,2240,30]]},s=o.sol;
 for(let i=0;i<8;i++){s.push([890+i*8,142-i*8,8,38+i*8]);s.push([1074-i*8,142-i*8,8,38+i*8])}
 s.push([954,86,120-8-0,94].map((v,i)=>i==2?64:v)); /* верх лестницы */
 s.push([976,56,40,5],[548,138,14,12],[562,130,16,20],[578,140,12,10]);
 [1440,1760,2080].forEach(x=>s.push([x,0,160,180]));
 const gate=[1240,0,12,150];if(!f.cGate)s.push(gate);
 const hot=(x,y,dr,act)=>E.push({t:'cx',x,y,dr,act});
 const chest=(key,x,y,list,need)=>E.push({t:'cx',dr:'chest',key,x,y,act(){if(f[key])return read('','Сундук пуст.');if(need&&!f[need])return read('','Замок сундука из чёрного железа. Нужен старый ключ.');f[key]=1;read('Сундук','Найдено: '+give(list));sv()}});
 const tp=(x,y,dr,to,msg,need)=>hot(x,y,dr,()=>{if(need&&!need())return;fade(()=>{Object.assign(G.p,{x:to,y:120,vx:0,vy:0});G.snapc=1;toast(msg,3000)})});
 E.push({t:'cx',dr:'door',x:18,y:150,act(){fade(()=>{go('deep',700);move(G.L,top(100)-150);G.p.y=149;win(G.L)})}});
 /* ворота и двор */
 hot(80,150,'note',()=>read('Надпись у ворот','«Мы отправились за носками и застряли здесь. Эти стены мы сложили сами. Грейся у нашего очага».'));
 chest('cs1',150,150,[['torch',2],['bread',2]]);
 tp(330,150,'well',1940,'Крипта под двором…',()=>{if(S.inv.some(q=>q&&q.id=='torch'))return 1;read('Колодец','Вода ушла, вниз ведут скобы. Без факела там не спуститься. (Факел есть у ворот.)')});
 /* коридор */
 hot(500,150,'note',()=>read('Роспись на стене','Люди строят башню у реки. Над ними солнце. Один камень внизу стены выкрашен в красный…'));
 hot(640,150,'red',()=>{if(f.cNiche)return read('','Ниша за камнем пуста.');f.cNiche=1;read('Тайник','Камень поддаётся! Внутри: '+give([['bandage',2],['crystal',1]]));sv()});
 /* библиотека */
 hot(720,150,'book',()=>read('Летопись Орвенов','«Сначала взошло солнце. Потом мы пришли по реке. И лишь после выросла башня». Так открывается тронный зал.'));
 hot(775,150,'book',()=>read('Дневник писаря','«Зима третья. Река отступает, колодец пуст. Ключ от казны я отнёс предкам, вниз».'));
 tp(845,150,'shelf',1615,'Шкаф повернулся: тайный ход!');
 /* покои на галерее */
 hot(960,86,'note',()=>read('Детский рисунок','Мама, папа, двое детей и большая рыжая собака на стене замка.'));
 chest('cs2',996,56,[['crystal',2],['feather',2]]);
 hot(1100,150,'note',()=>read('Накрытый стол','Миски так и стоят. На лавке недошитая рубаха. Уходили в спешке.'));
 /* зал гербов */
 const need=['sun','wave','tower'];let got=[];
 [['tower',1140],['sun',1175],['wave',1210]].forEach(([k,x])=>hot(x,150,k,()=>{
  if(f.cGate)return toast('Решётка уже поднята');
  if(k!=need[got.length]){got=[];snd(150);return toast('Щелчок… рычаги вернулись назад. Поищите летопись.',2800)}
  got.push(k);snd(500);if(got.length<3)return toast('Рычаг встал на место ('+got.length+'/3)');
  f.cGate=1;o.sol.splice(o.sol.indexOf(gate),1);G.shake=20;sv();toast('Решётка тронного зала поднялась!',3000)}));
 /* тронный зал */
 hot(1330,150,'throne',()=>read('Послание на троне','«Тому, кто тоже пришёл за носками: мы искали дорогу домой и ушли за реку. Замок теперь твой».'));
 chest('cs3',1400,150,[['sword',1],['crystal',3],['steak',2]],'cKey');

 /* рычаг-ловушка в тронном зале: пол проваливается и герой падает на поверхность */
 E.push({t:'cx',dr:'lever',x:1288,y:150,on:0,act(){
  if(this.on)return;this.on=1;G.lock=1;G.cFall=1;snd(180);toast('Вы потянули рычаг…',1600);G.shake=10;
  setTimeout(()=>{snd(120)},250);
  setTimeout(()=>{const xa=1258,xb=1318;s[0]=[0,150,xa,30];s.push([xb,150,2240-xb,30]);G.shake=30;snd(90);setTimeout(()=>snd(70),150);toast('Пол провалился!',1500)},700);
  setTimeout(()=>{fade(()=>{G.lock=0;G.cFall=0;go('forest',690);toast('Вы провалились сквозь землю и вылетели на поверхность!',3500)})},1250)}});
 /* тайная комната */
 tp(1615,150,'arch',830,'Снова библиотека');
 chest('cs4',1710,150,[['seed',3],['bandage',2],['bread',2]]);
 hot(1665,150,'book',()=>read('Спрятанное письмо','«Если придут чужие, дети знают этот ход. За книгами их никто не найдёт».'));
 /* крипта */
 tp(1940,150,'arch',350,'Вы поднялись во двор');
 hot(2045,150,'tomb',()=>{if(f.cKey)return read('Гробница','Первый лорд Орвен. Покойся с миром.');f.cKey=1;read('Гробница','В каменных ладонях статуи лежит старый ключ. Он открывает казну у трона.');sv()});
 return o}

const ROOMS=[[0,200,'Ворота'],[200,440,'Внутренний двор'],[440,680,'Длинный коридор'],[680,880,'Библиотека'],[880,1080,'Галерея и покои'],[1080,1240,'Зал трёх гербов'],[1240,1440,'Тронный зал'],[1600,1760,'Тайная комната'],[1920,2080,'Крипта']];
/* ===== пиксельная графика замка: палитра и блоки как на поверхности ===== */
const INK='#1c1418',O=(c,x,y,w,h)=>{F(INK,x-1,y-1,w+2,h+2);F(c,x,y,w,h)},TC={};
const tile=(k,bw,bh,cols,mor,hi)=>TC[k]||(TC[k]=(()=>{const c=document.createElement('canvas');c.width=128;c.height=96;const x=c.getContext('2d');let s=k.length*977+5;const r=n=>(s=s*16807%2147483647)%n,R=(f,a,b,w,h)=>{x.fillStyle=f;x.fillRect(a,b,w,h)};R(mor,0,0,128,96);
 for(let j=0;j<96;j+=bh)for(let i=-((j/bh)%2)*(bw/2);i<128;i+=bw){const col=cols[r(cols.length)],m=r(12);[i,i+128].forEach(a=>{R(col,a+1,j+1,bw-1,bh-1);R(hi,a+2,j+1,bw-4,1);R(hi,a+1,j+2,1,bh-4);R('rgba(0,0,0,.28)',a+2,j+bh-1,bw-2,1);R(mor,a+bw-1,j+1,1,1);R('rgba(255,255,255,.12)',a+4,j+4,3,1);
  if(m==1){R(mor,a+7,j+1,1,4);R(mor,a+8,j+5,1,3);R(mor,a+9,j+7,2,1)}if(m==2){R(mor,a+bw-4,j+1,3,2);R(mor,a+bw-3,j+3,1,1)}if(m==3){R('#3c6a28',a+2,j+bh-3,8,2);R('#5f8e32',a+3,j+bh-4,4,1);R('#7fa63e',a+6,j+bh-3,1,1)}})}
 return c})());
const WALL=()=>tile('wall',16,12,['#5e5b63','#66636b','#57545d'],'#37343d','#7a7780'),STONE=()=>tile('floor',24,12,['#888888','#7a7a7a','#969696'],'#4a4a52','#b4b4b8');
function fill(t,x,y,w,h){X.save();X.imageSmoothingEnabled=false;X.beginPath();X.rect(x,y,w,h);X.clip();for(let i=x-((x+cam)%128+128)%128;i<x+w;i+=128)for(let j=y;j<y+h;j+=96)X.drawImage(t,i,j);X.restore()}
function glow(x,y,r){GLW(x,y,r,1,'rgba(255,170,70,.34)','rgba(255,120,40,0)')}
function torch(a,y){glow(a,y-4,30+Math.sin(G.t/7+a)*3);O('#6e5230',a-1,y,3,9);O('#55565e',a-3,y,7,2);const f=(G.t>>3)%2;F('#e8561a',a-2,y-6-f,5,6+f);F('#ffb03a',a-1,y-5,3,5);F('#fff2a0',a,y-3,1,3)}
function column(a,top,h){O('#74717a',a-6,top,12,h);F('#96969c',a-4,top,2,h);F('#4f4c55',a+3,top,3,h);for(let j=top+14;j<top+h-8;j+=18)F(INK,a-6,j,12,1);O('#8c8e98',a-10,top,20,6);O('#8c8e98',a-9,top+h-7,18,7);F('#bcbfc8',a-10,top,20,1);F(INK,a-1,top+22,1,7);F(INK,a,top+29,1,5);F('#3c6a28',a-9,top+h-9,9,3);F('#5f8e32',a-6,top+h-11,3,2)}
function web(a,y,d){X.strokeStyle='rgba(220,220,230,.35)';X.lineWidth=.6;X.beginPath();for(let i=0;i<4;i++){X.moveTo(a,y);X.lineTo(a+d*(22-i*6),y+i*7)}for(let k=7;k<22;k+=7){X.moveTo(a+d*k,y+1);X.quadraticCurveTo(a+d*k*.6,y+k*.4,a,y+k)}X.stroke()}
function arched(c,a,y,w,h){X.fillStyle=c;X.beginPath();X.moveTo(a-w/2,y);X.lineTo(a-w/2,y-h+w/2);X.arc(a,y-h+w/2,w/2,Math.PI,0);X.lineTo(a+w/2,y);X.fill()}
function door(a,y,w,h){arched(INK,a,y,w+14,h+8);arched('#8c8e98',a,y,w+12,h+7);arched(INK,a,y,w+2,h+1);arched('#8d5c2e',a,y,w,h);for(let i=-w/2+5;i<w/2;i+=6)F('#6a4220',a+i,y-h+w/3,1,h-w/3);[.18,.55].forEach(k=>{O('#55565e',a-w/2,y-h*k-3,w,3);for(let i=-w/2+3;i<w/2;i+=7)F('#bcbfc8',a+i,y-h*k-2,1,1)});F(INK,a,y-h,1,h);[-5,3].forEach(i=>{O('#e8b040',a+i,y-h*.38,3,4);F(INK,a+i+1,y-h*.38+1,1,2)})}
function bg(){F('#17141a',0,0,320,180);fill(WALL(),0,0,320,150);F('rgba(10,6,20,.22)',0,0,320,26);
 const c=(x,w)=>x-cam<340&&x+w-cam>-20;
 if(c(200,240)){const a=200-cam,g=X.createLinearGradient(0,0,0,150);g.addColorStop(0,'#2b3560');g.addColorStop(1,'#b07a62');X.fillStyle=g;X.fillRect(a,0,240,150);
  for(let i=0;i<24;i++)F('#e8e8ff',a+(i*67)%236,(i*29)%58,1,1);
  [[8,44,108],[184,48,126],[56,128,62]].forEach(([d,w,h])=>{fill(WALL(),a+d,150-h,w,h);for(let i=0;i<w-6;i+=14){O('#66636b',a+d+i,143-h,8,7);F('#7a7780',a+d+i,143-h,8,1)}for(let i=10;i<w-8;i+=28){arched(INK,a+d+i+4,174-h,10,16);arched('#2b3560',a+d+i+4,173-h,8,14)}});
  const t=a+120;O('#4a321f',t-4,70,8,80);[[-28,62,26],[2,50,28],[-14,42,12],[4,80,22]].forEach(([d,y,w])=>O('#4a321f',t+d,y,w,3));F('#6e5230',t-2,70,2,80)}
 [120,480,600,1120,1200,1290,1390,1980].forEach(x=>{if(!c(x-10,40))return;const a=x-cam+8;arched(INK,a,78,24,50);arched('#8c8e98',a,77,22,48);arched('#2b3560',a,73,16,40);arched('#5a6a9a',a,73,16,22);F(INK,a,34,1,39);F(INK,a-8,52,16,1);F(INK,a-8,63,16,1);F('#bcbfc8',a-4,42,2,6);O('#96969c',a-13,78,26,3);X.fillStyle='rgba(170,190,240,.09)';X.beginPath();X.moveTo(a-8,81);X.lineTo(a+8,81);X.lineTo(a+40,150);X.lineTo(a+8,150);X.fill()});
 [540,1270,1360].forEach(x=>{const a=x-cam;O('#e8b040',a-4,27,26,3);O('#8e1f28',a,30,18,50);F('#b83a42',a+2,30,3,50);for(let i=0;i<18;i+=6)O('#8e1f28',a+i+1,80,4,5);O('#e8b040',a+5,46,8,10);F('#fff2a0',a+7,48,2,3)});
 [700,742,784,1630,1720].forEach(x=>{const a=x-cam;O('#6a4220',a,58,32,92);for(let r=0;r<4;r++){F('#2a1a10',a+2,62+r*22,28,17);for(let i=0;i<9;i++){const h=12+(i*5+x+r)%5;F(['#8e1f28','#3f7a48','#b08a3a','#4a4a8a'][(i*3+r+x)%4],a+3+i*3,79+r*22-h,2,h);F('#e8dcb8',a+3+i*3,81+r*22-h,2,1)}F('#a9844f',a,79+r*22,32,3)}web(a,58,1)});
 if(c(960,120)){const a=1028-cam;O('#6a4220',a,128,44,22);O('#8e1f28',a+2,124,40,9);O('#e8dcb8',a+32,120,10,6);O('#6a4220',a+43,108,4,42)}
 if(c(1080,60)){const a=1100-cam;O('#a9844f',a-18,134,36,4);[-15,12].forEach(d=>O('#6a4220',a+d,138,3,12));[-12,2,11].forEach(d=>O('#c8a070',a+d,130,6,3));O('#e8dcb8',a-4,126,3,8)}
 if(c(1300,60)){const a=1330-cam;F('#8e1f28',a-26,40,52,110);[-26,23].forEach(d=>F('#e8b040',a+d,40,3,110))}
 if(c(1920,160))[1970,2015].forEach(x=>{const a=x-cam;arched(INK,a,110,28,34);arched('#2a2630',a,109,26,32);O('#e8e0cc',a-4,96,8,7);F(INK,a-2,99,2,2);F(INK,a+1,99,2,2);O('#e8e0cc',a-7,107,14,2)});
 [200,440,680,880,1080,1240,1440,1600,1760,1920,2080].forEach(x=>{if(c(x-12,24)){column(x-cam,14,136);web(x-cam+6,20,1)}});
 TORCH.forEach(x=>{if(c(x-30,60))torch(x-cam,82)})}
const TORCH=[60,230,410,520,660,860,910,1060,1140,1225,1305,1420,1660,1950,2040];
function prop(e){const a=Math.round(e.x-cam),y=Math.round(e.y),k=e.dr;if(a<-40||a>360||k=='gate')return;
 if(k=='chest'){const op=S.fl[e.key];O('#8d5c2e',a-9,y-10,18,10);F('#a9844f',a-9,y-7,18,1);if(op){O('#6a4220',a-9,y-19,18,5);F(INK,a-8,y-10,16,3);F('#6a4220',a-8,y-9,16,1)}else{O('#a9844f',a-9,y-15,18,5);F('#c8a060',a-8,y-15,16,1)}[-7,5].forEach(d=>F('#55565e',a+d,y-(op?10:15),2,op?10:15));O('#e8b040',a-2,y-9,4,4);F(INK,a-1,y-8,1,2)}
 if(k=='note'||k=='book'){O('#6e5230',a-2,y-12,4,12);O('#6e5230',a-7,y-2,14,2);O('#a9844f',a-10,y-15,20,3);O('#e8dcb8',a-8,y-20,16,4);if(k=='book'){O('#8e1f28',a-9,y-16,18,1);F(INK,a,y-20,1,4)}for(let i=0;i<3;i++){F('#8a7a58',a-6+i,y-19+i*1.4,4,.6);F('#8a7a58',a+2,y-19+i*1.4,4,.6)}}
 if(k=='well'){[-13,10].forEach(d=>O('#6a4220',a+d,y-36,3,24));O('#8d5c2e',a-17,y-41,34,5);F(INK,a,y-36,1,14);O('#6a4220',a-3,y-24,7,6);O('#888888',a-15,y-14,30,14);F('#b4b4b8',a-15,y-14,30,2);F('#08060a',a-11,y-13,22,3);for(let i=-15;i<14;i+=8){F(INK,a+i,y-8,1,8);F(INK,a+i+4,y-11,1,4)}F(INK,a-15,y-8,30,1);F('#3c6a28',a-15,y-3,10,3)}
 if(k=='red'){O('#a4463a',a-7,y-20,14,10);F('#d07060',a-6,y-20,11,1);F(INK,a-1,y-19,1,4);F(INK,a,y-15,1,3)}
 if(k=='shelf'){O('#6a4220',a-16,y-72,32,72);for(let r=0;r<4;r++){F('#2a1a10',a-14,y-69+r*18,28,13);for(let i=0;i<8;i++)F(['#8e1f28','#3f7a48','#b08a3a'][(i+r)%3],a-13+i*3.4,y-68+r*18+(i%3),2,12-(i%3));F('#a9844f',a-16,y-56+r*18,32,3)}O('#e8b040',a+4,y-34,3,6)}
 if(k=='arch')door(a,y,24,42);if(k=='door'){door(a,y,32,62);X.font='7px serif';X.fillStyle='#ffe0a0';X.fillText('В шахту · E',a-18,y-74)}
 if(k=='sun'||k=='wave'||k=='tower'){O('#888888',a-12,y-57,24,26);F('#b4b4b8',a-12,y-57,24,2);O('#4a4a58',a-9,y-53,18,14);O('#4a4a58',a-5,y-39,10,4);
  if(k=='sun'){O('#ffc83a',a-4,y-50,8,8);[[-1,-53],[-1,-40],[-8,-47],[6,-47]].forEach(p=>F('#ffc83a',a+p[0],y+p[1],2,3))}if(k=='wave')for(let j=0;j<2;j++)for(let i=0;i<7;i++)F('#5aa8f0',a-8+i*2.4,y-50+j*6+(i%2)*2,3,2);if(k=='tower'){F('#e8dcb8',a-4,y-49,8,10);[-5,-1,3].forEach(d=>F('#e8dcb8',a+d,y-52,2,3));F(INK,a-1,y-44,2,5)}
  O('#888888',a-6,y-5,12,5);O('#a9844f',a-1,y-18,3,13);O('#8e1f28',a-3,y-22,7,5)}
 if(k=='lever'){const wy=y-34;F('#3e3b45',a-6,wy-2,12,9);F('#55525b',a-5,wy-1,10,7);F('#2e2b34',a-1,wy+2,2,2);X.save();X.translate(a,wy+3);X.rotate(e.on?1.1:-1.1);F('#2e2b34',-1,-8,3,9);F('#6b6872',-1,-8,2,8);F('#7a7780',-2,-10,4,3);X.restore()}
 if(k=='throne'){O('#b08a3a',a-13,y-54,26,54);F('#ffd860',a-13,y-54,2,54);O('#8e1f28',a-8,y-47,16,30);F('#b83a42',a-6,y-45,3,26);[-13,-2,9].forEach(d=>O('#e8b040',a+d,y-60,4,6));O('#8e1f28',a-10,y-17,20,5);[-18,12].forEach(d=>{O('#b08a3a',a+d,y-24,6,4);O('#6a4220',a+d+1,y-19,4,19)});F('#5aa8f0',a-2,y-53,4,4)}
 if(k=='tomb'){O('#7a7a7a',a-24,y-13,48,13);F('#969696',a-24,y-13,48,2);for(let i=-18;i<20;i+=12)O('#57545d',a+i,y-9,6,6);O('#969696',a-21,y-20,42,6);O('#a8a8b0',a+9,y-27,8,7);F(INK,a+12,y-24,3,1);O('#b4b4b8',a-4,y-24,8,4);F('#3c6a28',a-24,y-3,12,3);F(INK,a-8,y-13,1,6)}
}
const dk=document.createElement('canvas');dk.width=320;dk.height=180;const d=dk.getContext('2d');
const bB=window.build,bG=window.bgLv,sS=window.solids,dD=window.draw;
window.build=function(lv){if(lv=='castle')return castle();if(['dig','m1','m2','m3','under','shaft'].includes(lv))lv='deep';const o=bB.call(this,lv);
 return lv=='deep'?setup(o):o};
window.bgLv=function(){const l=G.L.lv;if(l=='dig')return F('#120d0c',0,0,320,180);return l=='castle'?bg():bG.apply(this,arguments)};
window.solids=function(){const L=G.L;if(L.lv=='dig')return digDraw(L);
 if(L.lv!='castle'){sS.apply(this,arguments);if(L.lv=='deep'){holes(L);L.E.forEach(e=>{if(e.t=='cx')prop(e)})}return}
 L.sol.forEach(q=>{const a=Math.round(q[0]-cam),[,y,w,h]=q;if(a>330||a+w<-10)return;if(w==160){F('#050407',a,0,160,180);F('#7a7780',a,150,2,30);return}
  if(q[0]==1240){for(let i=1;i<12;i+=4){O('#8c8e98',a+i,0,2,146);F('#bcbfc8',a+i,146,1,4)}for(let j=18;j<140;j+=28)O('#55565e',a-1,j,14,3);return}
  fill(STONE(),a,y,w,h);F(INK,a,y,w,1);F('#bcbfc8',a,y+1,w,1);F(INK,a,y,1,h);if(y==150)for(let i=9-((q[0]+cam)%1);i<w;i+=47){F('#3c6a28',a+i,y,9,3);F('#5f8e32',a+i+2,y-2,1,3);F('#7fa63e',a+i+5,y-1,1,2)}});
 L.E.forEach(e=>{if(e.t=='cx')prop(e)});[462,1254,1372].forEach(x=>{if(G.cFall&&x==1254)return;const a=x-cam;O('#4a4a58',a,148,20,2);if(G.t%130<55)for(let i=1;i<20;i+=5){X.fillStyle='#dce8f4';X.beginPath();X.moveTo(a+i,148);X.lineTo(a+i+2,139);X.lineTo(a+i+4,148);X.fill()}})};
window.draw=function(){dD.apply(this,arguments);const L=G.L;if(!L||L.lv!='castle'&&!(L.lv=='deep'&&L.off>0)||G.state=='menu')return;
 d.globalCompositeOperation='source-over';d.clearRect(0,0,320,180);d.fillStyle=L.lv=='castle'?'rgba(6,4,14,.36)':depth()>=85?'rgba(6,4,14,.08)':'rgba(6,4,14,.4)';d.fillRect(0,0,320,180);d.globalCompositeOperation='destination-out';
 const s=S.inv[G.sel],r=L.lv=='castle'?(s&&s.id=='torch'?135:95):180,px=G.p.x-cam,py=G.p.y-10,g=d.createRadialGradient(px,py,8,px,py,r);g.addColorStop(0,'#000');g.addColorStop(1,'rgba(0,0,0,0)');d.fillStyle=g;d.fillRect(0,0,320,180);
 if(L.lv=='castle')TORCH.forEach(x=>{const a=x-cam;if(a<-60||a>380)return;GLW(a,80,62,4,'rgba(0,0,0,.85)','rgba(0,0,0,0)',d)});
 X.drawImage(dk,0,0);dd=L.lv!='castle'&&DG.find(d=>depth()>=d[0]&&depth()<=d[1]+1),m=L.lv!='castle'?[0,0,dd?dd[2]:'Глубокая шахта']:ROOMS.find(m=>G.p.x>=m[0]&&G.p.x<m[1]);if(m){X.font='8px serif';X.textAlign='center';X.fillStyle='#d8c89a';X.fillText(m[2],160,44);X.textAlign='left'}};
/* ===== КОПАЕМ ПРЯМО В ШАХТЕ: без переходов, камера идёт за героем, 100 блоков ===== */
IT.ipick=['⛏','Железная кирка'];
if(window.IC2)IC2.ipick=g=>{g.fillStyle='#7a5030';g.save();g.translate(16,16);g.rotate(.78);g.fillRect(-2,-9,4,24);g.fillStyle='#dce8f4';g.fillRect(-13,-11,26,5);g.fillRect(-15,-8,5,5);g.fillRect(10,-8,5,5);g.restore()};
const top=r=>148+16*r;
const DG=[[12,18,'Подземелье первых','«Я Марк. Прыгнул на машине времени за своими носками и очутился среди ящеров».',[['bread',2],['torch',2]]],
[32,38,'Заброшенная штольня','«Нас уже десять. Все пришли за носками, и никто не смог вернуться».',[['bandage',2],['crystal',2]]],
[52,58,'Лагерь переселенцев','«Мы построили дома и развели огонь. Дети родились уже здесь».',[['steak',3],['seed',3]]],
[72,78,'Нижние выработки','«Замок под нами. После обвала он ушёл под землю. Берегись ловушек».',[['crystal',4],['feather',3]]],
[89,99,'Заброшенный замок']];
const box=(E,key,x,y,list)=>E.push({t:'cx',dr:'chest',key,x,y,act(){if(S.fl[key]&&!(key=='ipk'&&!S.inv.some(q=>q&&q.id=='ipick')))return read('','Сундук пуст.');S.fl[key]=1;read('Сундук','Найдено: '+give(list));sv()}});
const dug=()=>S.world.dg2||(S.world.dg2={});
const isFloor=s=>s[2]==20&&s[1]>100&&s[1]<160&&!s.dyn;
const gap=c=>c>=21&&c<=23||c>=47&&c<=49;
/* что находится в клетке (колонка, ряд) под шахтой */
function cell(c,r){if(c<0||c>69||r>=100)return 'rock';if(r<1||gap(c)&&r<3||r>=89||dug()[c+','+r])return null;
 for(let i=0;i<4;i++){const d=DG[i];if(r<d[0]-1||r>d[1]+1)continue;const l=((c-i*5)%17+17)%17;if(l<1||l>16)continue;
  if(r>=d[0]&&r<=d[1]&&l>1&&l<16)return null;return r==d[1]+1&&l==11?'lava':'brick'}
 return r<HARD+(c*7%3)?'st':'hard'}
const HARD=45;
/* текстуры пород в стиле блока камня основной игры (tx('stone')) */
const RK={},rockTex=(k,v)=>RK[k+v]||(RK[k+v]=(()=>{const cv=document.createElement('canvas');cv.width=20;cv.height=16;const x=cv.getContext('2d'),R=(f,a,b,w,h)=>{x.fillStyle=f;x.fillRect(a,b,w,h)};let s=v*977+(k=='st'?13:71);const r=n=>(s=s*16807%2147483647)%n;
 if(k=='st'){R('#555555',0,0,20,16);for(let j=0;j<2;j++){const y=j*8,cut=j?3+r(4):9+r(4);[[0,cut],[cut,20-cut]].forEach(([a,w])=>{const c=['#888888','#7a7a7a','#969696'][r(3)];R(c,a+1,y+1,w-1,6);R(c,a+2,y,w-3,8);R('#aaaaaa',a+2,y+1,w-4,1);R('#666666',a+2,y+6,w-3,1);R('#666666',a+2+r(Math.max(1,w-5)),y+3+r(2),2,1);R('#aaaaaa',a+2+r(Math.max(1,w-4)),y+3+r(3),1,1)})}}
 else{R('#22232c',0,0,20,16);R('#4a4d5c',1,1,18,14);R('#767a8c',1,1,18,2);R('#666a7c',1,1,2,14);R('#31333f',1,13,18,2);R('#383a47',17,2,2,13);
  R('#555868',4,4,12,8);R('#6c7082',5,4,6+r(3),2);R('#3a3c49',8+r(4),8,5,3);const a=6+r(6);R('#22232c',a,5,1,3);R('#22232c',a+1,8,1,2);R('#22232c',a+2,10,2,1);
  [[1,1],[16,1],[1,12],[16,12]].forEach(([a,b])=>{R('#22232c',a,b,3,3);R('#9ca2b4',a,b,2,2);R('#e4e9f0',a,b,1,1)})}
 return cv})());
const drawRock=(k,id,x,y)=>{const[c,r]=id.split(',').map(Number);X.save();X.imageSmoothingEnabled=false;X.drawImage(rockTex(k,(c*5+r*3)%4),x,y,20,16);X.restore()};
function win(L){const off=L.off,c0=Math.floor(G.p.x/20),r0=Math.floor((G.p.y+off-148)/16),w=[];
 for(let r=Math.max(1,r0-11);r<=Math.min(100,r0+9);r++)for(let c=c0-17;c<=c0+17;c++){const k=cell(c,r);if(k){const b=[c*20,top(r)-off,20,16];b.k=k;b.dyn=1;b.id=c+','+r;w.push(b)}}
 L.win=w;L.sol=L.base.concat(w)}
function setup(o){const E=o.E,D=dug();o.off=0;o.base=o.sol.filter(s=>!(isFloor(s)&&s[0]<1400&&D[s[0]/20+',0']));o.sol=o.base;
 box(E,'ipk',60,o.gy(60),[['ipick',1],['torch',2]]);
 DG.slice(0,4).forEach((d,i)=>{const y=top(d[1]+1);for(let k=-1;k<5;k++)[[4,0],[9,1],[14,2]].forEach(([l,t])=>{const c=i*5+17*k+l,x=c*20+10;if(c<0||c>69)return;
   if(t==1)E.push({t:'cx',dr:'note',x,y,act(){read('Записка',d[3])}});else box(E,'rm'+i+'_'+c,x,y,t?d[4]:[['crystal',i+1],['bread',1]])})});
 E.push({t:'cx',dr:'gate',x:700,y:top(100),act(){fade(()=>{go('castle',44);toast('Заброшенный замок переселенцев',3500)})}});
 return o}
function move(L,n){L.all=L.all||L.E;L.off+=n;L.base.forEach(s=>s[1]-=n);L.all.forEach(e=>{e.y-=n});L.E=L.off>0?L.all.filter(e=>e.t=="cx"):L.all}
const depth=()=>Math.max(0,Math.floor((G.p.y+(G.L.off||0)-146)/16));
const deepLv=()=>G.L&&G.L.lv=='deep'&&G.L.base;
/* пока герой под землёй, спрятать эффекты верхней шахты */
const under=fn=>function(){const L=G.L;if(deepLv()&&L.off>0){L.lv='dig';try{return fn.apply(this,arguments)}finally{if(L.lv=='dig')L.lv='deep'}}return fn.apply(this,arguments)};
function castleView(L){const y=top(100)-L.off;if(y-180>180)return;const Y=Math.round(y),a=Math.round(700-cam);
 fill(WALL(),0,Y-176,320,176);F('rgba(10,6,20,.3)',0,Y-176,320,40);
 [40,150,260,370,480,580,820,920,1030,1140,1250,1360].forEach((x,i)=>{const q=x-cam;if(q<-40||q>360)return;column(q,Y-150,150);if(i%2==0)web(q+6,Y-144,1);torch(q+(x<700?28:-28),Y-52);if(Math.abs(x-700)>130){O('#a9844f',q+(x<700?44:-84),Y-30,40,12);X.font='7px serif';X.fillStyle=INK;X.fillText(x<700?'ворота →':'← ворота',q+(x<700?48:-80),Y-21)}});
 if(a>-110&&a<430){[-78,78].forEach(d=>{fill(STONE(),a+d-18,Y-160,36,160);F(INK,a+d-18,Y-160,1,160);F(INK,a+d+17,Y-160,1,160);for(let i=-20;i<18;i+=14)O('#969696',a+d+i,Y-169,9,9);O('#8e1f28',a+d-9,Y-126,18,44);O('#e8b040',a+d-4,Y-112,8,10);torch(a+d,Y-52)});
  arched(INK,a,Y,118,154);arched('#969696',a,Y,116,152);X.strokeStyle=INK;X.lineWidth=1;for(let i=0;i<=12;i++){const g=Math.PI+i*Math.PI/12;X.beginPath();X.moveTo(a+Math.cos(g)*42,Y-94+Math.sin(g)*42);X.lineTo(a+Math.cos(g)*58,Y-94+Math.sin(g)*58);X.stroke()}for(let j=12;j<94;j+=16)[-58,42].forEach(d=>F(INK,a+d,Y-j,16,1));
  door(a,Y,70,126);O('#e8b040',a-9,Y-150,18,14);F('#8e1f28',a-6,Y-147,12,8);F('#3c6a28',a-58,Y-5,22,5);F('#5f8e32',a+40,Y-60,6,14);F('#3c6a28',a+44,Y-76,4,20);
  if(Math.abs(G.p.x-700)<30){O('#2a2630',a-30,Y-48,60,13);X.font='bold 8px serif';X.fillStyle='#ffe0a0';X.fillText('E — войти',a-20,Y-39)}}
 fill(STONE(),0,Y,320,30);F(INK,0,Y,320,1)}
function digDraw(L){const off=L.off;
 DG.forEach((d,i)=>{const t=top(d[0])-off,b=top(d[1]+1)-off;if(i>3||t>180||b<0)return;
  for(let k=-1;k<5;k++){const a=(i*5+17*k+2)*20-cam;if(a>320||a+280<0)continue;F('#241c1a',a,t,280,b-t);for(let y=t+8;y<b;y+=12)for(let x=(y-t)%24?0:10;x<270;x+=28)F('#2e2523',a+x,y,20,8);
   for(let x=20;x<280;x+=80){F('#4a321f',a+x,t,6,b-t);F('#4a321f',a+x-10,t,26,5);F('#ffb03a',a+x+40,t+30,4,6);F('#5a3a1c',a+x+41,t+36,2,8)}}});
 castleView(L);
 (L.win||[]).forEach(q=>{const x=q[0]-cam,y=q[1];if(y>180||y<-16||x>320||x<-20)return;
  if(q.k=='lava'){F('#d8481a',x,y,20,16);F('#ffb03a',x+(G.t/4+q[0])%16,y+1,4,2);return}
  if(q.k=='st'||q.k=='hard'){drawRock(q.k,q.id,x,y);return}
  F(q.k=='rock'?'#2a262c':'#6a6068',x,y,20,16);F('rgba(0,0,0,.35)',x,y+15,20,1);F('rgba(0,0,0,.2)',x+19,y,1,16);F('rgba(255,255,255,.08)',x+4,y+4,5,3)});
 L.base.forEach(q=>{if(q[1]<180&&q[1]+q[3]>0&&q[0]-cam<320&&q[0]+q[2]>cam){if(isFloor(q)&&q[0]<1400)drawRock('st',q[0]/20+',0',q[0]-cam,q[1]);else F('#55565e',q[0]-cam,q[1],q[2],isFloor(q)?16:q[3])}});
 L.E.forEach(e=>{if(e.t=='cx')prop(e)})}
/* яма в полу, пока камера ещё наверху */
function holes(L){const D=dug();for(let c=0;c<70;c++)if(D[c+',0']&&c*20+20>cam&&c*20<cam+320){F('#0c0807',c*20-cam,148,20,32);L.win&&L.win.forEach(q=>{if(q[0]==c*20&&q[1]<180)q.id&&(q.k=='st'||q.k=='hard')&&drawRock(q.k,q.id,q[0]-cam,q[1])})}}
function dig(side,only){const L=G.L,p=G.p;if(G.state!='play'||G.dlg||G.lock||G.fadeB||G.pause||G.invOpen||!deepLv()||G.cd>0)return;
 if(!S.inv.some(x=>x&&x.id=='ipick'))return toast('Нужна железная кирка: открой сундук у лестницы (E)',3000);
 win(L);const at=(x,y)=>L.sol.find(b=>(b.dyn&&(b.k=='st'||b.k=='hard'||b.k=='brick')||isFloor(b)&&b[0]<1400)&&x>=b[0]&&x<b[0]+20&&y>=b[1]&&y<b[1]+(b.dyn?16:14));
 if(only)p.d=side;let list=[];if(side)list=[...new Set([at(p.x+p.d*9,p.y-2),at(p.x+p.d*9,p.y-13)].filter(Boolean))];
 if(!list.length&&only)return toast('Сбоку нечего копать — подойди к стене вплотную',1400);
 if(!list.length)list=[...new Set([at(p.x-4,p.y+4),at(p.x+3,p.y+4)].filter(Boolean))];
 if(!list.length)return toast('Здесь не копается — отойди в сторону',1200);
 G.cd=10;G.swing=10;snd(160);list.forEach(b=>{if(b.dyn)dug()[b.id]=1;else{dug()[b[0]/20+',0']=1;L.base.splice(L.base.indexOf(b),1)}
  for(let i=0;i<5;i++)G.fx.push({x:p.x,y:p.y,vx:(Math.random()-.5)*2,vy:-Math.random()*2,t:20,c:b.k=='hard'?'#6c7082':'#969696'})});
 if(Math.random()<.2)add('stone',1);win(L);sv()}
const down=()=>K[' ']||K.w||K.arrowup||K.j||K.jj;
const uS=under(window.upd);window.upd=function(){if(deepLv())win(G.L);uS.apply(this,arguments);const L=G.L,p=G.p;if(!L||G.state!='play'||G.dlg||G.fadeB)return;
 if(L.lv=='castle'){const t=G.t%130<55&&[[462,20],[1254,20],[1372,20]].filter(q=>!(G.cFall&&q[0]==1254)).find(([x,w])=>p.x>x-3&&p.x<x+w+3&&p.y>140);if(t){p.x=t[0]-30;p.y=120;G.shake=8;toast('Ловушка! Дождись, пока шипы спрячутся')}return}
 if(!deepLv())return;
 if(L.win.some(b=>b.k=='lava'&&p.x+3>b[0]&&p.x-3<b[0]+20&&Math.abs(b[1]-p.y)<3)){p.x+=26;p.y-=20;p.vy=0;toast('Горячо! Обходи лаву')}
 if(down()&&!p.g&&p.y+L.off>156&&hit(p.x-7,p.y-12,14,8))p.vy=Math.min(p.vy,-2);
 let n=0;if(L.off>0){if(p.y>64)n=Math.max(0,Math.min(p.y-64,6,top(100)-150-L.off));else if(p.y<40)n=-Math.min(40-p.y,L.off,6)}else if(p.y>154&&dug()[Math.floor(p.x/20)+',0'])n=Math.min(p.y-154,6);
 n=Math.trunc(n);if(n){move(L,n);p.y-=n;win(L)}};
const aS=window.attack;window.attack=function(){const L=G.L,p=G.p,s=S.inv[G.sel];
 if(deepLv()&&s&&s.id=='ipick'&&!L.E.some(e=>(e.t=='rock'&&!e.rm||e.t=='dino'&&!e.dead)&&Math.abs(e.x-p.x)<26&&Math.abs(e.y-p.y)<24))return dig(p.d);return aS.apply(this,arguments)};
const b=document.createElement('div');b.id='bDig';b.style.cssText='position:fixed;right:8px;top:22%;z-index:50;display:none;gap:5px';
document.body.appendChild(b);let hold=0;
[['◀⛏',-1],['⛏▼',0],['⛏▶',1]].forEach(([n,d])=>{const k=document.createElement('button');k.textContent=n;k.style.cssText='width:56px;height:44px;padding:0;white-space:nowrap;font:bold 15px sans-serif;background:#5a3a1c;color:#fff;border:2px solid #d8a860;border-radius:10px;touch-action:none';
 const go_=()=>d?dig(d,1):dig();k.onpointerdown=e=>{e.preventDefault();e.stopPropagation();clearInterval(hold);go_();hold=setInterval(go_,280)};b.appendChild(k)});
['pointerup','pointercancel','blur'].forEach(n=>addEventListener(n,()=>clearInterval(hold)));
addEventListener('keydown',e=>{if(e.code!='KeyG')return;const d=(K.arrowright||K.d?1:0)-(K.arrowleft||K.a?1:0);d?dig(d,1):dig()});
setInterval(()=>{b.style.display=touch&&G.state=='play'&&deepLv()?'flex':'none'},200);
const dr=under(window.draw);window.draw=function(){dr.apply(this,arguments);const L=G.L;return;
 const y=L.lv=='deep'?-Math.min(100,depth()):L.lv=='castle'?-100:0,t='X: '+Math.floor(G.p.x/20)+'   Y: '+y;
 X.save();X.font='bold 7px monospace';X.textAlign='right';X.fillStyle='rgba(0,0,0,.65)';const n=X.measureText(t).width;X.fillRect(312-n,26,n+6,11);X.fillStyle='#fff';X.fillText(t,315,34);X.restore()};
})();
