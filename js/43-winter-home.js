/* Зимнее начало и дом: уровни движка игры */
(()=>{
const H='Герой',ST={},q=(t,n=H)=>say([[n,t]]);
const O=(x,y,w,h,c)=>{R(x-1,y-1,w+2,h+2,'#1c1020');R(x,y,w,h,c);R(x,y,w,1,'rgba(255,255,255,.3)');R(x,y+h-2,w,2,'rgba(0,0,0,.25)')};
const e=(k,x,n,o)=>Object.assign({t:'h',k,x,y:150,n},o),dr=(x,to,at,n)=>e('door',x,n,{to,at}),back=at=>dr(24,'hall',at,'Прихожая');
const W=(x,c)=>e('ward',x,'Шкаф',{c}),N=(x,c)=>e('night',x,'Тумбочка',{c});
const L_=(to,x,at,n,up)=>e('ladder',x,n,{to,at,up});
const rooms={
street:[360,0,()=>[dr(250,'hall',60,'Дом'),e('snow',120,'Снеговик')]],
hall:[620,'#7a5a3a',()=>[dr(24,'street',236,'Улица'),dr(84,'bath',50,'Ванная'),dr(144,'wc',50,'Туалет'),dr(204,'zal',50,'Зал'),dr(264,'kit',50,'Кухня'),dr(334,'max',50,'Максим'),dr(420,'par',50,'Родители'),L_('attic',495,62,'Лестница на чердак',1),L_('cellar',565,62,'Спуск в подвал',0)]],
bath:[440,'#3f7580',()=>[back(84),e('sink',100,'Раковина'),N(152,'Зубные щётки и полотенца.'),e('tub',230,'Ванна'),e('wc',330,'Унитаз')]],
wc:[320,'#56705a',()=>[back(144),e('wc',160,'Унитаз'),W(240,'Мыло и бумага.')]],
kit:[520,'#8a6a40',()=>[back(264),e('sink',80,'Раковина'),e('stove',126,'Газовая плита'),N(170,'Ложки, вилки и скалка.'),e('fridge',214,'Холодильник'),e('dinner',340,'Обеденный стол'),W(470,'Тарелки и кружки.')]],
max:[480,'#3c4c80',()=>[back(334),e('bed',96,'Кровать Максима',{me:1}),N(150,'Фонарик и комикс.'),e('pc',214,'Компьютерный стол'),e('desk',300,'Письменный стол'),W(380,'Куртки и свитер.')]],
par:[460,'#7a4a62',()=>[back(420),e('bed',100,'Кровать родителей'),N(166,'Очки и книга.'),W(260,'Одежда мамы и папы.'),e('dresser',370,'Комод с зеркалом')]],
zal:[620,'#6b4a32',()=>[back(204),e('sofa',90,'Диван'),e('tv',164,'Телевизор'),e('fire',244,'Камин'),{t:'npc',n:'Дядя',x:320,y:150,d:-1,k:'uncle',act:()=>window.uncle()},e('tree',405,'Ёлка'),e('gift',455,'Подарки')]],
attic:[440,'#5a4030',()=>[L_('hall',40,495,'Вниз в прихожую',0),e('trunk',180,'Старый сундук'),e('scope',370,'Телескоп')]],
cellar:[440,'#4a4a52',()=>[L_('hall',40,565,'Наверх в прихожую',1),e('jars',170,'Банки с вареньем'),e('barrel',270,'Бочка'),e('boiler',370,'Котёл')]],
secret:[320,'#332c44',()=>[dr(40,'zal',244,'Зал'),e('chest',200,'Сундук')]]};
/* украшения комнат: только рисуются, не мешают кнопке E */
const win=(x,t,c='#b03a3a')=>{O(x-18,54,36,34,'#1e3c8a');for(let i=0;i<9;i++)R(x-16+(i*13)%31,56+(i*11+(t/8|0))%29,1,1,'#fff');R(x-1,54,2,34,'#e8d8b8');R(x-18,70,36,2,'#e8d8b8');R(x-22,50,44,3,'#4a2c17');R(x-22,53,7,37,c);R(x+15,53,7,37,c);O(x-21,89,42,3,'#c89860')};
const pic=(x,y,k)=>{O(x-14,y,28,21,'#c89a3a');R(x-11,y+3,22,15,['#8cc8f0','#f0b080','#28284a'][k]);if(k==0){R(x-11,y+12,22,6,'#3a8a4a');R(x+4,y+5,4,4,'#ffe060')}if(k==1){R(x-11,y+13,22,5,'#34609a');R(x-3,y+8,8,5,'#d04a3a')}if(k==2){R(x+3,y+5,5,5,'#fff0b0');for(let i=0;i<6;i++)R(x-9+i*3,y+5+(i*5)%9,1,1,'#fff')}};
const rug=(x,w,a,b)=>{O(x-w/2,145,w,5,a);for(let i=4;i<w-4;i+=10)R(x-w/2+i,147,5,2,b);for(let i=0;i<4;i++){R(x-w/2-3,145+i*1.4,2,1,b);R(x+w/2+1,145+i*1.4,2,1,b)}};
const clock=(x,y,t)=>{O(x-9,y,18,18,'#8a5a30');R(x-7,y+2,14,14,'#fff6e0');[[0,-5],[5,0],[0,5],[-5,0]].forEach(p=>R(x+p[0],y+9+p[1],1,1,'#333'));R(x,y+4,1,6,'#222');const q_=(t/30|0)%4,d=[[0,-1],[1,0],[0,1],[-1,0]][q_];for(let i=1;i<6;i++)R(x+d[0]*i,y+9+d[1]*i,1,1,'#d33')};
const shelf=(x,y,w)=>{O(x-w/2,y,w,3,'#8a5a30');for(let i=0;i<w-6;i+=5){const h=7+(i*3)%6;R(x-w/2+3+i,y-h,4,h,['#d44','#48c','#5a5','#da4','#a6c'][i/5%5])}};
const lamp=x=>{R(x-9,104,18,34,'rgba(255,220,120,.12)');O(x-7,100,14,9,'#f4c860');R(x-1,109,2,39,'#4a3a2a');O(x-7,147,14,3,'#4a3a2a')};
const hang=(x,t)=>{R(x,0,1,46,'#222');O(x-8,46,16,7,'#e0a040');R(x-3,53,6,3,'#fff0a0');X.fillStyle='rgba(255,230,140,.09)';X.beginPath();X.moveTo(x-cam-4,55);X.lineTo(x-cam+4,55);X.lineTo(x-cam+40,144);X.lineTo(x-cam-40,144);X.fill()};
const chair=(x,d)=>{O(x-7,134,14,3,'#a8713c');R(x-6,137,2,13,'#6a4020');R(x+4,137,2,13,'#6a4020');O(d<0?x-7:x+4,114,3,20,'#8a5a30')};
const plant=x=>{O(x-6,139,12,11,'#b85a34');[[-9,126],[-3,119],[3,124],[-2,130]].forEach(p=>O(x+p[0],p[1],7,9,'#2f8a45'))};
const boxes=x=>{O(x-18,130,22,20,'#b08048');O(x+5,135,18,15,'#c09058');O(x-13,115,17,15,'#a87840');[[-8,130],[13,135],[-6,115]].forEach(p=>R(x+p[0],p[1],3,8,'#e0c890'))};
function decor_(n,t){
if(n=='hall'){for(const x of[114,174,234,300])pic(x,72,(x/60|0)%3);clock(377,68,t);rug(250,420,'#8a2c34','#e0b050');O(445,80,34,3,'#6a4020');['#c44','#468','#686'].forEach((c,i)=>{O(447+i*11,83,8,18,c)});hang(130,t);hang(380,t);O(548,148,36,3,'#2a180c')}
if(n=='max'){win(150,t,'#2a9a8a');win(440,t,'#2a9a8a');pic(96,74,2);pic(342,68,1);shelf(300,92,46);rug(230,200,'#2a5ab0','#ffd35a');chair(238,1);chair(320,1);hang(230,t);O(428,132,10,18,'#d33');O(426,126,14,8,'#fff')}
if(n=='par'){pic(100,68,1);win(210,t,'#d8a0b8');win(320,t,'#d8a0b8');rug(200,190,'#a83858','#f0d0a0');lamp(132);plant(435)}
if(n=='kit'){win(276,t,'#e08830');win(424,t,'#e08830');for(let i=0;i<4;i++){const x=62+i*34;O(x,70,32,27,'#b97c42');R(x+15,72,2,23,'#6a4020');R(x+11,86,2,5,'#fd5');R(x+19,86,2,5,'#fd5')}for(let x=62;x<196;x+=4)for(let y=100;y<124;y+=6)R(x,y,3,5,(x+y)%8<4?'#d8e8e0':'#a8c8c0');O(62,128,134,4,'#e8e0d0');for(let x=64;x<194;x+=22){O(x,133,20,17,'#9a6434');R(x+8,137,5,2,'#fd5')}clock(340,62,t);rug(340,120,'#a84428','#f0d080');hang(340,t+1)}
if(n=='bath'){for(let x=0;x<440;x+=12)for(let y=108;y<144;y+=12)O(x+1,y+1,10,10,(x+y)/12%2?'#9ad0d8':'#c8e8ec');O(86,76,28,36,'#c89a3a');R(89,79,22,30,'#a8d8f0');R(92,82,3,14,'#fff');O(192,68,76,3,'#999');for(let i=0;i<4;i++)R(194+i*5,71,5,58,i%2?'#f0a0b0':'#fff');win(390,t,'#5ab0c0');shelf(152,92,30);O(280,96,12,22,'#e86a6a');rug(160,54,'#2a8a9a','#fff');rug(330,44,'#2a8a9a','#fff')}
if(n=='wc'){clock(96,68,t);pic(206,68,0);win(280,t,'#8ac070');O(182,120,10,9,'#fff');R(185,129,3,9,'#eee');rug(160,48,'#3a7a4a','#e0f0c0');plant(110);shelf(160,94,30)}
if(n=='zal'){pic(90,66,0);pic(244,62,1);win(130,t);win(360,t);win(520,t);for(let i=0;i<30;i++)R(14+i*20,44+(i%2)*3,3,3,(t/15+i|0)%3?['#f55','#5f8','#fd4'][i%3]:'#fff');rug(170,230,'#9a2c34','#f0c060');O(142,137,44,13,'#8a5a30');R(147,141,15,5,'#24140a');R(166,141,15,5,'#24140a');lamp(46);O(550,82,50,68,'#5a3418');for(let j=0;j<3;j++)shelf(575,101+j*22,42);plant(508);hang(320,t)}
if(n=='attic'){for(let i=0;i<60;i++){R(i*2,0,2,62-i,'#241610');R(438-i*2,0,2,62-i,'#241610')}for(const x of[100,220,330]){R(x,0,6,150,'#3a2416');R(x-24,40,54,4,'#3a2416')}O(264,54,32,32,'#1e3c8a');for(let i=0;i<8;i++)R(266+(i*13)%28,56+(i*11+(t/8|0))%28,1,1,'#fff');R(279,54,2,32,'#c89860');R(264,69,32,2,'#c89860');boxes(130);boxes(310);chair(235,-1);O(228,148,20,2,'#6a4020');for(const x of[106,336])for(let i=0;i<5;i++){R(x+i*5,44,1,22-i*4,'rgba(255,255,255,.4)');R(x,44+i*5,22-i*4,1,'rgba(255,255,255,.4)')}hang(180,t)}
if(n=='cellar'){for(let y=0;y<144;y+=14)for(let x=(y/14%2)*-14;x<440;x+=28)O(x+1,y+1,25,11,'#5c5c66');R(0,16,440,5,'#8a6a4a');R(0,24,440,3,'#a0522d');shelf(120,84,50);for(let j=0;j<2;j++){O(146,96+j*22,50,3,'#8a5a30')}boxes(100);O(212,132,22,18,'#c8a870');O(218,126,10,7,'#b09058');hang(220,t);O(310,142,30,8,'#a86830');for(let i=0;i<3;i++)O(312+i*10,136,7,7,'#d8b060')}}
const go_=(l,x)=>{G.lock=0;go('h_'+l,x)};
function menu(title,list){G.lock=1;const d=document.createElement('div');d.style.cssText='position:absolute;left:5%;right:5%;bottom:22%;z-index:60;background:#2a1c14ee;border:3px solid #d8a850;color:#fff;text-align:center;padding:8px;font:14px monospace';d.textContent=title;d.appendChild(document.createElement('br'));
list.concat([['Закрыть']]).forEach(([n,f])=>{const b=document.createElement('button');b.textContent=n;b.style.cssText='margin:3px;padding:8px 10px;font:14px monospace;background:#ffd35a;border:2px solid #7a4a1a';b.onclick=()=>{d.remove();G.lock=0;f&&f()};d.appendChild(b)});$('w').appendChild(d)}
function pc(){G.lock=1;const d=document.createElement('div');d.style.cssText='position:absolute;inset:0;z-index:60;background:#167a86;cursor:none;touch-action:none;color:#fff;font:14px monospace;text-align:center;padding-top:8%';const p=document.createElement('p');p.style.cssText='margin:8% 10%';
const btn=(n,f)=>{const b=document.createElement('button');b.textContent=n;b.style.cssText='margin:6px;padding:12px;background:#f2c14e;border:0;border-top:6px solid #b9862a;cursor:none;font:14px monospace';b.onclick=f;d.appendChild(b)};
[['Фото','Я и снеговик. Кот на ёлке.'],['Игры','Big Dig Castle: собрано 30 яиц!'],['Школа','Сочинение про каникулы.'],['Секрет','Камин: погаси огонь и нажми на кирпич.']].forEach(([n,t])=>btn(n,()=>p.textContent=t));btn('Выключить',()=>{d.remove();G.lock=0});d.appendChild(p);
const c=document.createElement('i');c.style.cssText='position:absolute;left:50%;top:50%;width:13px;height:19px;background:#fff;clip-path:polygon(0 0,100% 65%,55% 68%,75% 100%,50% 100%,35% 75%,0 95%);pointer-events:none';d.appendChild(c);
d.onpointermove=d.onpointerdown=v=>{const r=d.getBoundingClientRect();c.style.left=v.clientX-r.left+'px';c.style.top=v.clientY-r.top+'px'};$('w').appendChild(d)}
function use(){const o=this,k=o.k,s=o.s,flip=()=>s.on=!s.on;
if(k=='door'||k=='ladder')return go_(o.to,o.at);
if(k=='stove'){flip();snd(500)}
if(k=='dinner')menu('Обеденный стол',[['Поесть всей семьёй',()=>q('Мм, пельмени и мандарины! Очень вкусно.')],['Просто посидеть',()=>q('Уютно тут.')]]);
if(k=='desk')q('Мои тетрадки и фонарь. Уроки подождут до конца каникул!');
if(k=='dresser'){flip();if(s.on)q('В комоде старый фотоальбом.')}
if(k=='trunk'){flip();if(s.on)q('Ёлочные игрушки и дедушкина шапка!')}
if(k=='scope')q('Ого, сколько звёзд!');
if(k=='jars'){snd(600);q('Малиновое варенье. Бабушкин рецепт!')}
if(k=='barrel')q('Пахнет квашеной капустой.');
if(k=='boiler'){flip();q(s.on?'Котёл загудел, в доме станет тепло.':'Выключил котёл.')}
if(k=='ward'||k=='night'){flip();if(s.on)q('Внутри: '+o.c)}
if(k=='sink')flip();
if(k=='tub')menu('Ванна',[[s.on?'Закрыть кран':'Открыть кран',()=>{flip();s.d=0}],['Слить воду',()=>{s.on=0;s.d=1}]]);
if(k=='bed'){if(!o.me)return q('Это кровать только для родителей.');menu('Твоя кровать',[['Лечь спать',()=>{G.lock=1;const d=document.createElement('div');d.style.cssText='position:absolute;inset:0;z-index:60;background:#000;color:#fff;display:grid;place-items:center;font:24px monospace';d.textContent='Z z z…';$('w').appendChild(d);setTimeout(()=>{d.remove();G.lock=0;q('Доброе утро!')},2500)}]])}
if(k=='fridge'){s.on=1;menu('Что взять?',['Яблоко','Молоко','Сыр','Торт'].map(n=>[n,()=>{s.on=0;q(n+'… Ням!')}]).concat([['Закрыть дверцу',()=>s.on=0]]))}
if(k=='wc'){s.f=90;snd(150)}
if(k=='snow')q('Привет, снеговик!');
if(k=='sofa')q('Посижу минутку… Мягко!');
if(k=='tv')menu('Телевизор',['Мультики','Футбол','Космос','Новости'].map((n,i)=>[n,()=>{s.on=1;s.c=i}]).concat([['Выключить',()=>s.on=0]]));
if(k=='fire')menu('Камин',[[s.off?'Разжечь':'Потушить',()=>s.off=!s.off],['Странный кирпич',()=>{if(!s.off)return q('Горячо! Сначала потуши огонь.');flip()}]].concat(s.on?[['Войти в тайную комнату',()=>go_('secret',60)]]:[]));
if(k=='tree'){flip();snd(600)}
if(k=='gift'){if(!S.fl.talked)return q('Сначала поздороваюсь с дядей Виталей.');if(S.ch!=1||S.fl.opened)return q('Подарок уже открыт.');window.gift()}
if(k=='chest'){flip();if(s.on)q('Старые монеты и карта!')}}
const b0=window.build;window.build=lv=>{if(!String(lv).startsWith('h_'))return b0(lv);const r=rooms[lv.slice(2)];return{lv,w:r[0],wall:r[1],sol:[[0,150,r[0],30]],E:r[2]().map(o=>{if(o.t=='h'){o.act=use;o.s=ST[lv+o.k+o.x]||(ST[lv+o.k+o.x]={a:0,l:0})}return o})}};
const g0=window.bgLv;window.bgLv=()=>{const L=G.L,t=G.t;if(!L.lv.startsWith('h_'))return g0();
if(!L.wall){['#5a78b8','#7a98cc','#a8c0e0','#d0e0f0'].forEach((c,i)=>X.fillStyle=c,0);['#5a78b8','#7a98cc','#a8c0e0','#d0e0f0'].forEach((c,i)=>{X.fillStyle=c;X.fillRect(0,i*40,320,40)});
for(let x=10;x<360;x+=62)for(let i=0;i<5;i++){R(x-6-i*3,96+i*11,14+i*6,11,'#2c5a48');R(x-6-i*3,96+i*11,14+i*6,3,'#eef6ff')}
O(196,86,108,64,'#8a5a38');for(let y=94;y<150;y+=9)R(196,y,108,1,'#5a3820');for(let i=0;i<9;i++)O(188+i*7,80-i*4,124-i*14,4,i%3?'#eef6ff':'#cfe0f4');O(206,104,18,18,'#ffe488');O(276,104,18,18,'#ffe488');
R(0,150,360,30,'#eef6ff');return}
X.fillStyle=L.wall;X.fillRect(0,0,320,180);for(let x=0;x<L.w;x+=16){R(x,0,1,150,'rgba(0,0,0,.18)');R(x+1,0,1,150,'rgba(255,255,255,.06)')}R(0,144,L.w,6,'#3a2416');
decor_(L.lv.slice(2),t)};
const d0=window.drawE;window.drawE=o=>{if(o.t!='h')return d0(o);const s=o.s,x=o.x,k=o.k,t=G.t;s.a+=((s.on?1:0)-s.a)*.12;const a=s.a;
if(k=='door'){O(x-12,110,24,40,'#8a5a30');O(x-8,115,16,13,'#74481f');O(x-8,132,16,14,'#74481f');R(x+6,131,3,3,'#ffd35a')}
if(k=='ladder'){if(o.up){const top=0;O(x-12,top,3,150-top,'#a8713c');O(x+9,top,3,150-top,'#a8713c');for(let y=top+8;y<148;y+=11)O(x-10,y,20,3,'#c89050');O(x-18,0,36,6,'#140c08')}else{O(x-17,141,34,9,'#140c08');O(x-10,118,3,30,'#a8713c');O(x+7,118,3,30,'#a8713c');for(let y=124;y<146;y+=8)O(x-8,y,16,3,'#c89050')}}
if(k=='stove'){O(x-18,124,36,26,'#e8e8ec');O(x-13,133,26,13,'#333');R(x-10,136,20,7,s.on?'#e85':'#556');for(let i=0;i<3;i++)R(x-13+i*11,127,4,3,'#555');O(x-14,121,11,3,'#222');O(x+3,121,11,3,'#222');O(x+2,110,13,11,'#c33');R(x+1,109,15,2,'#ddd');if(s.on){for(let i=0;i<4;i++){R(x-13+i*3,118-(t/4+i&1),2,3+(t/4+i&1),'#4af')}R(x+7,100+(t/6%5),2,4,'rgba(255,255,255,.6)')}}
if(k=='dinner'){chair(x-40,-1);chair(x+40,1);O(x-30,126,60,5,'#b97c42');R(x-25,131,4,19,'#6a4020');R(x+21,131,4,19,'#6a4020');O(x-20,123,13,3,'#fff');O(x+7,123,13,3,'#fff');O(x-4,116,8,10,'#48c');R(x-1,110,2,6,'#2a8a45');R(x-3,108,6,3,'#f68')}
if(k=='desk'){O(x-24,129,48,4,'#b97c42');R(x-21,133,3,17,'#5a3418');O(x+6,133,16,17,'#8a5a30');R(x+11,137,6,2,'#fd5');O(x-19,126,13,3,'#fff');O(x-16,123,13,3,'#d55');O(x+10,111,9,6,'#fc4');R(x+14,117,2,12,'#333')}
if(k=='dresser'){O(x-20,122,40,28,'#8a5a30');for(let j=0;j<2;j++){O(x-17,125+j*12+(j?0:a*3),34,9,'#b97c42');R(x-3,128+j*12+(j?0:a*3),6,2,'#fd5')}O(x-13,84,26,34,'#c89a3a');R(x-10,87,20,28,'#a8d8f0');R(x-7,90,3,14,'#fff');R(x-1,118,2,4,'#6a4020')}
if(k=='trunk'){O(x-22,132,44,18,'#7a4a1c');R(x-22,138,44,2,'#fd5');O(x-22,126-a*10,44,6,'#a8682c');if(a>.5)['#f44','#4cf','#fd4'].forEach((c,i)=>O(x-13+i*11,128,6,6,c))}
if(k=='scope'){R(x,126,2,24,'#888');R(x-9,134,2,16,'#888');R(x+9,134,2,16,'#888');O(x-14,118,16,8,'#346');O(x-2,113,18,10,'#468')}
if(k=='jars'){O(x-22,100,44,50,'#6a4020');for(let j=0;j<3;j++){R(x-19,104+j*15,38,12,'#24140a');for(let i=0;i<4;i++){O(x-17+i*9,107+j*15,6,8,['#c33','#e90','#6a3','#a3a'][(i+j)%4]);R(x-17+i*9,105+j*15,6,2,'#ddd')}}}
if(k=='barrel'){O(x-13,122,26,28,'#8a5a30');O(x-15,129,30,14,'#8a5a30');R(x-15,128,30,2,'#444');R(x-15,143,30,2,'#444');O(x-11,119,22,3,'#6a4020')}
if(k=='boiler'){R(x-2,21,4,85,'#a0522d');O(x-16,105,32,42,'#b8c0c8');O(x-6,128,12,11,'#222');if(s.on)R(x-4,130+(t/5&1),8,7,'#f80');O(x-5,110,10,10,'#fff');R(x,112,1,4,'#d33');R(x-12,147,4,3,'#444');R(x+8,147,4,3,'#444')}
if(k=='snow'){O(x-10,134,20,16,'#fff');O(x-7,122,14,12,'#fff');O(x-5,113,10,9,'#fff');R(x-3,116,2,2,'#000');R(x+1,116,2,2,'#000');R(x,119,6,2,'#f80');R(x-7,122,14,3,'#d33')}
if(k=='ward'){O(x-17,100,34,50,'#6a4020');R(x-14,103,28,43,'#24140a');['#d44','#48c','#5a5'].forEach((c,i)=>O(x-11+i*8,108,6,20,c));const w=14-a*10;O(x-15,102,w,45,'#a8713c');O(x+15-w,102,w,45,'#a8713c');R(x-17+w,124,2,6,'#fd5');R(x+15-w,124,2,6,'#fd5')}
if(k=='night'){O(x-10,132,20,18,'#8a5a30');R(x-8,136,16,6,'#24140a');O(x-8-a,136+a*6,16+a*2,6,'#b97c42');R(x-2,138+a*6,4,2,'#fd5');O(x-4,123,8,5,'#fc6');R(x-1,128,2,4,'#333')}
if(k=='sink'){O(x-14,128,28,6,'#eee');O(x-9,134,18,16,'#9ab0bc');R(x-6,117,3,11,'#567');R(x-6,117,8,3,'#567');if(s.on){R(x,120,2,8+t%3,'#4bf');R(x-10,129,20,2,'#8df')}}
if(k=='tub'){s.l=Math.max(0,Math.min(1,s.l+(s.on?.004:0)-(s.d?.006:0)));O(x-34,130,68,16,'#f4f4f4');R(x-30,132,60,11,'#8aa4b4');const h=s.l*11;R(x-30,143-h,60,h,'#39d');R(x+27,114,3,16,'#567');R(x+20,114,10,3,'#567');if(s.on)R(x+20,117,2,26-h,'#4bf');R(x-28,146,6,4,'#567');R(x+22,146,6,4,'#567')}
if(k=='wc'){O(x+4,122,10,18,'#fff');O(x-10,136,18,7,'#eee');O(x-6,143,12,7,'#ddd');if(s.f>0){s.f--;R(x-8+(t%10<5?0:5),137,7,3,'#39d')}}
if(k=='fridge'){O(x-14,94,28,56,'#dfe8ee');R(x-12,96,24,52,'#fff8d0');for(let j=0;j<3;j++){R(x-12,114+j*15,24,2,'#999');O(x-8,106+j*15,7,7,['#e44','#fc3','#6b4'][j]);O(x+3,104+j*15,5,9,'#f9c')}const w=28*(1-a*.8);O(x-14,94,w,56,'#c4d4de');R(x-18+w,112,2,16,'#567')}
if(k=='bed'){O(x-30,120,6,30,'#6a4020');O(x-24,138,54,6,'#6a4020');O(x-23,131,52,7,'#fff');O(x-22,126,13,6,'#eef');O(x-6,129,35,10,o.me?'#3a68c8':'#a83858');for(let i=0;i<30;i+=8)R(x-3+i,133,2,2,'#fd5')}
if(k=='pc'){O(x-20,132,40,4,'#8a5a30');R(x-17,136,3,14,'#5a3418');R(x+14,136,3,14,'#5a3418');O(x-12,110,24,17,'#333');R(x-10,112,20,13,s.on?'#3af':'#135');R(x-2,127,4,5,'#333')}
if(k=='sofa'){O(x-26,126,52,16,'#2a7a68');O(x-22,137,44,9,'#3a9a84');O(x-30,132,8,16,'#1f5c4e');O(x+22,132,8,16,'#1f5c4e')}
if(k=='tv'){O(x-12,136,24,14,'#6a4020');O(x-22,104,44,31,'#222');R(x-20,106,40,27,'#1a2030');if(s.on){const c=s.c,p=t%34;R(x-20,106,40,27,['#7cf','#1c7a38','#10102a','#e8a0c0'][c]);if(c==0){O(x-16+p,120,7,7,'#fd3')}if(c==1){R(x,106,1,27,'#fff');R(x-18+p,115+p%9,3,3,'#fff')}if(c==2)for(let i=0;i<9;i++)R(x-18+(i*17)%36,108+(i*7+t/3)%23,1,1,'#fff');if(c==3){O(x-5,111,10,10,'#fc8');O(x-9,123,18,9,'#c24');R(x-2,118,4,t%10<5?1:2,'#000')}}}
if(k=='fire'){if(a>.02){O(x-18,108,36,42,'#100808')}const m=x-a*38;O(m-22,108,44,42,'#9a4438');for(let j=116;j<150;j+=8)R(m-22,j,44,1,'#c87868');O(m-25,104,50,5,'#5a3418');R(m-13,124,26,26,'#180c08');R(m-10,146,20,4,'#642');if(!s.off)for(let i=0;i<4;i++){const h=6+(t/3+i*5|0)%9;R(m-9+i*5,146-h,4,h,'#f70');R(m-8+i*5,146-h/2,2,h/2,'#fe4')}}
if(k=='tree'){R(x-4,138,8,12,'#4a2c17');for(let i=0;i<4;i++)for(let j=0;j<4;j++){const w=12+i*8+j*6;O(x-w/2,76+i*16+j*4,w,4,j%2?'#1f7a35':'#27903f')}for(let i=0;i<14;i++)R(x-9+(i*13)%18,84+i*4,2,2,s.on&&(t/10+i|0)%3==0?'#fff':i%2?'#f33':'#ff3');O(x-2,70,5,5,'#fd3')}
if(k=='gift')['#c33','#36c','#a4c'].forEach((c,i)=>{O(x-18+i*13,139,10,11,c);R(x-14+i*13,139,2,11,'#fd5')});
if(k=='chest'){O(x-18,135,36,15,'#7a4a1c');R(x-18,140,36,2,'#fd5');O(x-18,129-a*10,36,6,'#a8682c');if(a>.5)for(let i=-14;i<14;i+=6)R(x+i,132+(t/6+i&1),4,3,'#fe4')}
if(G.near==o){X.font='bold 6px sans-serif';X.textAlign='center';X.fillStyle='#fff';X.fillText(o.n,x-cam,66)}else if(k=='door'||k=='ladder'){X.font='bold 5px sans-serif';X.textAlign='center';if(o.n=='Дом'){X.fillStyle='#3a2414';X.fillRect(x-cam-10,100,20,8)}X.fillStyle='#fff';X.fillText(o.n,x-cam,106)}};
const s0=window.start;window.start=c=>{s0(c);if(!c&&G.state=='play'){csx();G.dlg=null;showD();G.cine=0;go_('street',40);q('Зима! Пора домой.')}};
})();
