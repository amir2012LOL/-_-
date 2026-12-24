/* ===== ЧАСТЬ 5: небесные острова — большая локация, секреты, тайна дяди Витали ===== */
(()=>{
const F=(c,a,b,w,h)=>{X.fillStyle=c;X.fillRect(a,b,w,h)};
const EL=(c,a,b,rx,ry)=>{X.fillStyle=c;X.beginPath();X.ellipse(a,b,rx,ry,0,0,7);X.fill()};
const view=x=>x-cam>-60&&x-cam<380;
const px=(g,c,a,b,w,h)=>{g.fillStyle=c;g.fillRect(a,b,w,h)};
const glw=(x,y,r,c,a)=>{if(!(a>0))return;const o=X.globalAlpha;X.globalAlpha=o*Math.min(1,a);GLW(x,y,r,0,`rgb(${c})`,`rgba(${c},0)`);X.globalAlpha=o};
/* --- новые находки --- */
IT.skykey=['🗝️','Латунный ключ'];IT.cloudpearl=['🔮','Облачная жемчужина'];
(window.DESC||(window.DESC={})).skykey='Ключ из хижины дяди Витали. Где-то в небе есть запертый сундук';
window.DESC.cloudpearl='Редкая находка: внутри жемчужины плывут маленькие облака';
window.DR.skykey=g=>{px(g,'#7a5a10',3,3,6,6);px(g,'#e8c040',4,4,4,4);px(g,'#3a2a08',5,5,2,2);px(g,'#c8a030',8,6,6,2);px(g,'#c8a030',11,8,2,3);px(g,'#c8a030',13,8,2,2)};
window.DR.cloudpearl=g=>{g.fillStyle='#5a8ac8';g.beginPath();g.arc(8,8,6,0,7);g.fill();g.fillStyle='#cfe8ff';g.beginPath();g.arc(8,8,5,0,7);g.fill();px(g,'#fff',5,5,3,2);px(g,'#8ac0f0',8,9,3,2)};
{const i=ACH.findIndex(a=>a[0]=='all');ACH.splice(i<0?ACH.length:i,0,['skypg','Страницы дяди','Собрать все записи дяди Витали'],['skysec','Хозяин небес','Открыть все сундуки небесных островов'])}
/* --- записи дяди (подсказки, тайна раскрывается постепенно) --- */
const PG=['Лес я знаю наизусть. Динозавры не злые — они просто у себя дома. Я обошёл всё: лес, шахту и небо. Три места — один маршрут.',
'Шахта. Я дошёл до самого конца. Лава шуток не любит, поэтому я оставил знак «В. Б.» — чтобы идущий следом знал: путь проходим.',
'Острова поднимаются год за годом — здесь время будто течёт вверх. Поэтому хижину я поставил на самой высокой точке: оттуда видно всё сразу.',
'Максим, я знал, что ты придёшь. Не спрашивай откуда — я видел это в подзорную трубу. Маяк зажигают не для кораблей, а для того, кто потерялся во времени. Остальное — при встрече.'];
const npg=()=>[1,2,3,4].filter(i=>S.fl['pg'+i]).length;
const gotPg=n=>{if(!S.fl['pg'+n]){S.fl['pg'+n]=1;toast('📖 Найдено страниц дяди: '+npg()+' из 4');if(npg()==4)unlock('skypg')}sv()};
const readPg=n=>say([['📜 Дневник дяди','Страница '+n+'. '+PG[n-1]]],()=>gotPg(n));
/* --- расширение уровней --- */
const ISL2=[[744,100,40,7],[806,88,40,8],[868,74,40,9],[1166,80,36,10],[1226,92,36,11],[1286,104,36,12]];
const STAT=[[930,70,210],[1350,110,260],[150,164,44],[296,90,24],[330,58,76],[1456,94,28],[1486,78,26],[1514,62,44]];
const LOOT={sk_under:[['fiber',6],['torch',3],['bandage',2],['berry',4],['crystal',2]],
 sk_garden:[['crystal',5],['feather',3],['bread',2],['berry',5],['bandage',2],['shield',1]],
 sk_light:[['crystal',8],['helmet2',1],['fossil',1],['amber',1],['torch',6],['steak',4]],
 sk_cloud:[['cloudpearl',1],['glaive',1],['crystal',10],['amber',2],['feather',5],['steak',4],['bandage',4]]};
function skyX(o){
 const f=S.fl,W=S.world,B=W.box||(W.box={}),E=o.E;o.w=1660;o.safe={x:30,y:150};
 ISL2.forEach(a=>{const s=[a[0],a[1],a[2],6];s.y0=a[1];s.i=a[3];o.sol.push(s)});
 STAT.forEach(a=>o.sol.push([a[0],a[1],a[2],a[2]>200?8:6]));
 const sign=(x,y,t)=>E.push({t:'skinfo',x,y,tx:t,act(){say([['Табличка',this.tx]])}});
 sign(60,150,'Небесные острова. Хижина дяди Витали — на самом высоком острове справа. Дальше на восток — висячий сад и маяк.');
 sign(706,90,'→ Висячий сад. Острова там качаются на ветру — прыгай уверенно.');
 sign(1126,70,'→ Старый маяк. Говорят, его зажигали ради одного-единственного гостя.');
 const item=(id,key,x,y)=>E.push({t:'item',id,x,y,key,pin:1});
 item('crystal','sk_c1',764,96);item('feather','sk_f1',826,84);item('crystal','sk_c2',888,70);item('berry','sk_b1',962,66);item('berry','sk_b2',1100,66);
 item('crystal','sk_c3',1184,76);item('feather','sk_f2',1400,106);item('crystal','sk_c4',1590,106);item('crystal','sk_c5',1468,90);item('crystal','sk_c6',186,160);
 [['sk_under',172,164],['sk_garden',1068,70],['sk_light',1550,62],['sk_cloud',372,58]].forEach(([k,x,y])=>{
  E.push({t:'chest',x,y,key:k,pf:1,c:[],lock:k=='sk_cloud'?'skykey':0});
  if(!B[k]&&!f[k]){const a=B[k]=Array(27).fill(null);LOOT[k].forEach((q,i)=>a[i]={id:q[0],n:q[1]})}});
 [[2,156,164],[3,1030,70],[4,1524,62]].forEach(([n,x,y])=>E.push({t:'pg',n,x,y,act(){readPg(this.n)}}));
 E.push({t:'harp',x:985,y:70,act(){const n=[392,523,659,784];n.forEach((q,i)=>setTimeout(()=>{try{snd(q)}catch(e){}},i*180));say([['Герой','Струны сами звенят на ветру… Мелодия кажется знакомой.']])}});
 E.push({t:'tele',x:1536,y:62,act(){say([['Герой','Через трубу видно всё сразу: лес, озеро, шахту, острова… и себя самого со стороны.'],['Герой','Странное чувство. Будто я уже стоял здесь.']])}});
 E.push({t:'cveil',x:366,y:60,x0:322,y0:18,w:90,h:42,a:1});
 /* дядя: диалоги зависят от найденных записей (первая беседа сохранена) */
 const u=E.find(e=>e.t=='talk'&&e.x==655);
 if(u){const a0=u.act;u.act=function(){const n=npg();if(!S.fl.skyT)return a0.call(this);
  if(n==4&&!S.fl.skyEnd)return say([['Дядя Виталя','Ты собрал все страницы. Значит, правда идёшь по моим следам.'],['Герой','Дядя, кто ты на самом деле?'],['Дядя Виталя','Тот, кто пришёл сюда раньше. Остальное узнаешь, когда придёт время. А пока — возьми, пригодится.']],()=>{if(add('crystal',5)){S.fl.skyEnd=1;toast('Дядя дал тебе 5 кристаллов')}sv()});
  if(n==4)return say([['Дядя Виталя','Теперь ты знаешь почти всё. Почти.']]);
  const m=[null,[['Дядя Виталя','Нашёл мои записи? Там не всё. Остальные страницы разбросаны по островам — я часто их ронял.'],['Герой','Ты что, специально их оставил?'],['Дядя Виталя','Скажем так: ветер помогал.']],
   [['Дядя Виталя','Сад на востоке — моё любимое место. Послушай арфу ветра, если дойдёшь.']],
   [['Дядя Виталя','Последняя страница — на маяке. Свет там зажигали ради тебя.']]][n];
  return m?say(m):a0.call(this)}}
}
function hutX(o){const E=o.E;
 E.push({t:'clue',k:'coat',x:50,y:150,act(){if(S.fl.pg1)return say([['Герой','Куртка дяди. Пахнет ветром и хвоей.']]);say([['Герой','В кармане куртки что-то шуршит…'],['📜 Дневник дяди','Страница 1. '+PG[0]]],()=>gotPg(1))}});
 E.push({t:'tele',x:165,y:150,act(){say([['Герой','Подзорная труба смотрит в небо за окном. На оправе что-то выгравировано:'],['','«Над четвёртым островом — облако, которого нет на карте».']],()=>{S.fl.tele=1;sv()})}});
 E.push({t:'clue',k:'bed',x:292,y:150,act(){if(S.fl.sk_key)return say([['Герой','Кровать дяди. Тёплое одеяло и мягкая подушка.']]);say([['Герой','Под подушкой что-то твёрдое…'],['','Найден латунный ключ!']],()=>{if(add('skykey',1)){S.fl.sk_key=1}sv()})}})}
const bP=window.build;
window.build=function(lv){const o=bP.apply(this,arguments);try{if(lv=='sky')skyX(o);else if(lv=='hut')hutX(o)}catch(e){console.error('part5 build',e)}return o};
/* --- логика: возврат на последний остров, ветер, сундуки, достижения --- */
const uP=window.upd;
window.upd=function(){const L=G.L,p=G.p;
 if(L&&L.lv=='sky'&&G.state=='play'&&p.y>168&&!G.cine&&!G.fadeB){const s=L.safe||{x:30,y:150};p.x=s.x;p.y=s.y-1;p.vy=0;p.vx=0;toast('Ветер подхватил тебя — вернулся на последний остров',2200)}
 uP.apply(this,arguments);
 if(!L||G.state!='play')return;
 try{
 if(L.lv=='sky'||L.lv=='hut')L.E.forEach(e=>{if(e.t=='chest'&&e.pf&&e.act&&!e.w5&&!e.w4){e.w5=1;const a=e.act;e.act=function(){const k=this.key;
  if(this.lock&&!S.fl[k]){if(!cnt(this.lock))return say([['','Сундук заперт на латунный замок. Ключ где-то в хижине дяди.']]);take(this.lock,1);toast('🗝️ Ключ повернулся в замке')}
  S.fl[k]=1;sv();return a.apply(this,arguments)}}});
 if(L.lv!='sky')return;
 if(!S.ach.skysec&&['sk_under','sk_garden','sk_light','sk_cloud'].every(k=>S.fl[k]))unlock('skysec');
 if(G.dlg||G.lock||G.cine||G.fadeB)return;
 if(p.g){const s=L.sol.find(s=>!s.dyn&&p.x>s[0]+5&&p.x<s[0]+s[2]-5&&Math.abs(p.y-s[1])<3);if(s)L.safe={x:p.x,y:p.y}}
 else if(p.x>1150&&p.x<1340){const dx=Math.sin(G.t/50)*.35;if(!hit(p.x+dx-4,p.y-16,8,16))p.x+=dx}
 }catch(e){}};
/* --- рисование предметов и находок --- */
const eIcon=(e,dy)=>{if(G.near!=e||!S.hint)return;const b=Math.sin(G.t/8)*1.5,x=e.x-cam,y=e.y-(dy||34)+b;F('#fff',x-5,y,10,9);X.fillStyle='#000';X.font='bold 7px monospace';X.textAlign='center';X.fillText('E',x,y+7.5)};
const spark=(x,y)=>{const b=Math.sin(G.t/10)*1.5;F('#ffe04a',x-1,y+b,3,3);F('#fff',x,y+1+b,1,1)};
const dP=window.drawE;
window.drawE=function(e){const t=e.t;
 if(t=='cveil'){const x0=e.x0-cam,p=G.p;if(x0>330||x0+e.w<-10)return;
  const inside=p.x>e.x0-2&&p.x<e.x0+e.w&&p.y>e.y0&&p.y<=e.y0+e.h+4;
  if(inside&&!S.fl.v_cloud){S.fl.v_cloud=1;snd(300);toast('Облачная комната!',2200);sv()}
  e.a+=((inside?.1:1)-e.a)*.1;X.save();X.globalAlpha=e.a;EL('#f4fbff',x0+e.w/2,e.y0+e.h*.55,e.w/2,e.h*.5);
  for(let i=0;i<14;i++)EL(i%2?'#fff':'#e4f2ff',x0+6+(i*29)%(e.w-8),e.y0+8+(i*17)%(e.h-8)+Math.sin(G.t/40+i)*1.5,13+i%3*3,7+i%2*3);X.restore();return}
 if(t=='skinfo'){const x=e.x-cam,y=e.y;if(x<-20||x>340)return;F('#6a4018',x-1,y-16,2,16);F('#a87a3a',x-9,y-23,18,9);F('#c8965a',x-9,y-23,18,2);F('#4a2c14',x-6,y-19,12,1);F('#4a2c14',x-6,y-16,8,1);eIcon(e,38);return}
 if(t=='pg'){const x=e.x-cam,y=e.y;if(x<-20||x>340)return;F('#8a6a3a',x-4,y-4,8,4);F('#f6ecd0',x-5,y-6,10,3);F('#8a7a58',x-3,y-5,6,1);if(!S.fl['pg'+e.n])spark(x,y-16);eIcon(e,30);return}
 if(t=='harp'){const x=e.x-cam,y=e.y;if(x<-20||x>340)return;F('#6a4018',x-8,y-22,3,22);F('#6a4018',x+5,y-22,3,22);F('#8a5a28',x-8,y-24,16,3);
  for(let i=0;i<5;i++){F('#f0e8b0',x-4+i*3,y-20+i,1,17-i+Math.sin(G.t/6+i)*.8)}eIcon(e,40);return}
 if(t=='tele'){const x=e.x-cam,y=e.y;if(x<-20||x>340)return;X.strokeStyle='#3a2a14';X.lineWidth=1.5;X.beginPath();X.moveTo(x,y-14);X.lineTo(x-6,y);X.moveTo(x,y-14);X.lineTo(x+6,y);X.moveTo(x,y-14);X.lineTo(x,y);X.stroke();
  X.strokeStyle='#c8a040';X.lineWidth=4;X.beginPath();X.moveTo(x-3,y-12);X.lineTo(x+13,y-24);X.stroke();X.strokeStyle='#e8d070';X.lineWidth=1.5;X.beginPath();X.moveTo(x-1,y-13);X.lineTo(x+11,y-22);X.stroke();F('#8ad8f0',x+12,y-26,2,4);
  if(G.L.lv=='hut'&&!S.fl.tele)spark(x,y-34);eIcon(e,44);return}
 if(t=='clue'){const x=e.x-cam,y=e.y;if((e.k=='coat'&&!S.fl.pg1)||(e.k=='bed'&&!S.fl.sk_key))spark(x,y-40);eIcon(e,e.k=='bed'?30:48);return}
 return dP.apply(this,arguments)};
/* --- фон: радуга, маяк, семена одуванчиков --- */
const bgP=window.bgLv;
window.bgLv=function(){bgP.apply(this,arguments);const L=G.L;if(!L||L.lv!='sky')return;
 try{const t=G.t;
 X.save();X.globalAlpha=.16;const rx=640-cam*.12;['#ff5a5a','#ffa83a','#ffe84a','#5ad85a','#4ab0ff','#8a6aff'].forEach((c,i)=>{X.strokeStyle=c;X.lineWidth=3;X.beginPath();X.arc(rx,150,120-i*3,Math.PI*1.1,Math.PI*1.9);X.stroke()});X.restore();
 const tx=1541-cam;if(tx>-40&&tx<360){X.fillStyle='#e8e0d0';X.beginPath();X.moveTo(tx-14,110);X.lineTo(tx+14,110);X.lineTo(tx+9,44);X.lineTo(tx-9,44);X.fill();
  F('#c8402a',tx-13,96,26,8);F('#c8402a',tx-11,74,22,8);F('#c8402a',tx-10,52,20,6);F('#4a2c14',tx-3,98,6,12);F('#8ad8f0',tx-2,84,4,5);
  F('#3a3a48',tx-11,32,22,12);F('#ffe88a',tx-8,34,16,8);X.fillStyle='#8e3a2a';X.beginPath();X.moveTo(tx-13,32);X.lineTo(tx,20);X.lineTo(tx+13,32);X.fill()}
 X.fillStyle='rgba(255,255,255,.7)';for(let i=0;i<7;i++){const sx=((i*61+t*.25*(1+i%3*.4))%340)-10,sy=30+(i*29+Math.sin(t/35+i)*10)%120;X.fillRect(sx,sy,1,1);X.fillRect(sx-1,sy-1,1,1)}
 }catch(e){}};
/* --- передний план: сад, арка ветров, бабочки, свет маяка, ветер --- */
const sP=window.solids;
window.solids=function(){sP.apply(this,arguments);const L=G.L;if(!L||L.lv!='sky')return;
 try{const t=G.t;
 if(view(1030)){for(let x=940;x<1136;x+=7){const q=(x*13)%7;F('#2f8a3a',x-cam,66-q%2,1,4);F(['#ff6a9a','#ffd23a','#fff','#9a7aff'][q%4],x-cam-1,64-q%2,3,3)}
  F('#d8d0c0',952-cam,40,5,30);F('#d8d0c0',974-cam,40,5,30);F('#e8e0d0',949-cam,36,32,6);F('#b8b0a0',949-cam,41,32,1);
  for(let i=0;i<4;i++){F('#3f8a3a',953-cam+i*7,42,1,8+(i*5)%9);F('#5fb04a',952-cam+i*7,48+(i*5)%9,3,2)}
  for(let i=0;i<4;i++){const bx=1000+Math.sin(t/37+i*2)*70+i*20,by=50+Math.sin(t/11+i)*6+i*5;F(['#ffb04a','#6ac8ff','#ff8ad0','#fff'][i],bx-cam,by,2,2);F('#ffffffaa',bx-cam+(t%10<5?2:-1),by-1,1,1)}}
 if(view(1260)){for(let i=0;i<6;i++){const wx=1166+((t*1.4+i*53)%190);X.fillStyle='rgba(255,255,255,.45)';X.fillRect(wx-cam,60+i*11+Math.sin(t/9+i)*2,10+i%3*4,1)}}
 if(view(1541)){const lx=1541-cam,d=Math.sin(t/60);glw(lx,38,50,'255,236,140',.32+Math.sin(t/14)*.08);X.fillStyle='rgba(255,246,160,.13)';X.beginPath();X.moveTo(lx,38);X.lineTo(lx+d*120,30);X.lineTo(lx+d*120,46);X.fill()}
 }catch(e){}};
/* --- кнопка «Записи дяди» в меню паузы --- */
try{const pn=$('pause').querySelector('.pn'),b=document.createElement('button');b.textContent='Записи дяди';
 b.onclick=()=>toast(npg()?PG.map((q,i)=>S.fl['pg'+(i+1)]?'📜 '+(i+1)+'. '+q:'… '+(i+1)+'. (не найдена)').join('<br>'):'Записей дяди пока нет. Ищи их на небесных островах.',9000);pn.insertBefore(b,pn.children[1])}catch(e){}
})();
