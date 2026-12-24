/* ===== пасхалки 26–30: собственные герои, отдельный слой ===== */
(()=>{
const {fnd,EGGS}=window.EGG;EGGS.push('tome','cap','twins','tv','chef');
ACH.push(['w_tome','Между строк','Разгадать загадку старой тетради'],['w_cap','Не разлей вода','Надеть живую шапку'],['w_twins','Два мнения','Поговорить с обеими головами'],['w_tv','Переключатель','Включить чудо-телевизор'],['w_chef','Приятного аппетита','Получить блюдо от ежа-повара'],['master','Мастер секретов','Найти все 30 пасхалок']);
const got=(k,id,t)=>{const had=S.ach[id];fnd(k,t);setTimeout(()=>unlock(id),had?0:3300);sv()};
const R=(c,x,y,w,h)=>{X.fillStyle=c;X.fillRect(x,y,w,h)},O=(c,x,y,a,b)=>{X.fillStyle=c;X.beginPath();X.ellipse(x,y,a,b,0,0,7);X.fill()},B=(c,x,y,a,b)=>{O('#160c22',x,y,a+1,b+1);O(c,x,y,a,b)};
const txt=(t,x,y,c,s=7)=>{X.font='bold '+s+'px sans-serif';X.textAlign='center';X.lineWidth=2;X.strokeStyle='#160c22';X.strokeText(t,x,y);X.fillStyle=c;X.fillText(t,x,y)};
IT.ragu=['🍲','Рагу ежа'];DESC.ragu='Горячее блюдо: полностью восстанавливает здоровье и сытость';window.FOOD.ragu=[20,20,'Как дома! Силы восстановлены'];
IC2.ragu=g=>{const e=(c,x,y,a,b)=>{g.fillStyle=c;g.beginPath();g.ellipse(x,y,a,b,0,0,7);g.fill()};e('#3a4a8a',16,21,13,8);e('#c8d0e8',16,17,13,5);e('#c8641a',16,17,11,3.5);e('#d8303a',12,16,2,2);e('#6a3a1a',20,17,3,2);g.fillStyle='#fff';g.fillRect(12,4,2,7);g.fillRect(19,2,2,8)};
let moth=0,style=0,cook=0,run=S.fl,friend=null;const cv=$('c');

function quiz(){if(document.getElementById('xm'))return;const m=document.createElement('div');m.id='xm';m.style.cssText='position:fixed;inset:0;z-index:60;display:flex;align-items:center;justify-content:center;background:#0008';
 m.innerHTML='<div style="background:#2a1a10;border:3px solid #c8964a;border-radius:8px;padding:10px 14px;width:min(90vw,380px);max-height:92vh;overflow:auto;text-align:center"><b style="color:#ffd23a">Тетрадь наблюдений</b><p id="rq">«Идёт за тобой весь день, а следов не оставляет. Что это?»</p>'+['Эхо','Тень','Носок'].map((a,i)=>'<button data-i="'+i+'" style="display:block;width:100%;margin-top:6px">'+a+'</button>').join('')+'<button data-i="x" style="display:block;width:100%;margin-top:10px;opacity:.7">Закрыть</button></div>';
 document.body.appendChild(m);G.lock=1;m.onclick=v=>{const i=v.target.dataset.i;if(i==null)return;if(i!='x'&&i!='1'){m.querySelector('#rq').textContent='Страницы недовольно шуршат. Подумай: что появляется на свету?';return}
  m.remove();G.lock=0;if(i=='1'){S.fl.w_solved=1;moth=240;G.shake=12;snd(300);G.lock=1}}}
const ACT={
 tome(){if(moth)return;S.fl.w_solved?(moth=240,G.lock=1,snd(300)):quiz()},
 cap(){S.fl.w_cap=S.fl.w_cap?0:1;friend=null;snd(S.fl.w_cap?800:380);if(S.fl.w_cap)got('cap','w_cap','Шапка на голове, и Тянучка уже рядом!');else toast('Шапка снята, Тянучка отдыхает');sv()},
 twins(e){const left=G.p.x<e.x,k=left?'w_l':'w_r',n=S.fl[k]|0;S.fl[k]=n+1;const lines=left?['Я Тик. Я за то, чтобы никуда не спешить.','Видел твой носок? Нет. Но искал очень медленно.','Правая голова опять всё перепутает.']:['А я Так! Побежали что-нибудь искать!','Носки? Обожаю! Один почти съел. Шутка.','Левый спит с открытыми глазами, не верь ему.'];
  say([[left?'Тик':'Так',lines[n%3]]],()=>{if(S.fl.w_l&&S.fl.w_r&&!(S.fl.egf||{}).twins)got('twins','w_twins','Обе головы тебе рады')});sv()},
 tv(){if(style>0)return toast('Передача ещё идёт');style=900;snd(1100);got('tv','w_tv','Мир стал бумажным на 15 секунд!')},
 kitchen(){S.fl.w_back=G.p.x;fade(()=>{go('kitchen',60);sv()})},
 out(){fade(()=>{go('forest',S.fl.w_back||315);sv()})},
 chef(){if(cook)return;const need={meat:1,berry:1,wood:1},miss=Object.keys(need).filter(k=>cnt(k)<1);
  if(miss.length)return say([['Ёж Пафнутий','Для рагу нужны мясо, ягоды и дрова. Не хватает: '+miss.map(k=>IT[k][1].toLowerCase()).join(', ')+'.']]);
  if(S.inv.indexOf(null)<0&&!cnt('ragu'))return toast('Освободи ячейку для блюда');
  Object.keys(need).forEach(k=>take(k,1));S.fl.w_pot=1;cook=180;snd(500);ui();sv()}};

const b0=window.build;window.build=function(lv){
 const mk=(o,k,x,y)=>o.E.push({t:'y',k,x,y,act(){ACT[k](this)}});
 if(lv=='kitchen'){const o={lv,E:[],w:320,gy:()=>150,sol:[[0,150,320,30]]};mk(o,'out',30,150);mk(o,'chef',210,150);return o}
 const o=b0.apply(this,arguments),at=(k,x)=>mk(o,k,x,o.gy?o.gy(x):150);
 if(o.lv=='forest'){at('tome',590);at('cap',900);at('twins',1200);at('kitchen',315)}
 if(o.lv=='cave')at('tv',300);return o};

const DRAW={
 tome(x,y){R('#160c22',x-9,y-13,18,13);R('#2a6a5a',x-8,y-12,16,11);R('#f4ecd8',x-8,y-3,16,2);O('#ffd23a',x,y-7,3,3);O('#160c22',x,y-7,1,2);if(G.t%40<10)txt('✦',x+9,y-13,'#fff6b0')},
 cap(x,y){R('#6a4220',x-2,y-10,4,10);if(!S.fl.w_cap)hat(x,y-11)},
 twins(x,y){const b=Math.sin(G.t/16);[-9,9].forEach(d=>R('#4a8a3a',x+d-2,y-5,5,5));B('#8a6a2a',x,y-10,13,9);O('#c8a048',x,y-12,7,5);[-1,1].forEach(s=>{const hx=x+s*17,hy=y-14+b*s*2;B('#7ac85a',hx,hy,6,6);R('#160c22',hx+s*2,hy-2,2,s<0&&G.t%90<50?1:3);R('#160c22',hx-2,hy+3,5,1)});txt('Тик',x-18,y-25,'#fff',5);txt('Так',x+18,y-25,'#fff',5)},
 tv(x,y){R('#160c22',x-14,y-27,28,23);R('#c86a3a',x-13,y-26,26,21);R(style>0?['#ff7ad8','#7affd8','#ffe04a'][(G.t>>3)%3]:'#2a3a4a',x-10,y-23,16,15);R('#ffd23a',x+8,y-21,3,3);R('#ffd23a',x+8,y-15,3,3);R('#160c22',x-9,y-4,3,4);R('#160c22',x+6,y-4,3,4);X.strokeStyle='#160c22';X.beginPath();X.moveTo(x-7,y-35);X.lineTo(x,y-27);X.lineTo(x+7,y-35);X.stroke()},
 kitchen(x,y){R('#160c22',x-16,y-26,32,26);R('#e8c888',x-14,y-24,28,24);for(let i=0;i<9;i++)R(i%2?'#d8404a':'#f4ecd8',x-18+i*4,y-32,4,8);R('#6a4220',x-6,y-17,12,17);txt('Кухня',x,y-35,'#ffe9a8',6)},
 out(x,y){R('#160c22',x-10,y-32,20,32);R('#8a5a2a',x-8,y-30,16,30);R('#ffd23a',x+3,y-15,2,3)},
 chef(x,y){R('#6a4220',x+10,y-16,34,16);R('#a8733c',x+8,y-18,38,3);B('#4a4a58',x+27,y-24,9,6);for(let i=0;i<3;i++)O('rgba(255,255,255,.6)',x+22+i*5,y-33-(G.t/(cook?2:5)+i*5)%14,2,2);
  const h=cook?Math.abs(Math.sin(G.t/6))*3:0,yy=y-h;for(let i=0;i<9;i++){const a=2.3+i*.45;R('#4a2c17',x+Math.cos(a)*10-2,yy-11+Math.sin(a)*10-2,5,5)}B('#8a5a2a',x,yy-10,9,10);B('#f0cc98',x+3,yy-12,6,6);R('#160c22',x+2,yy-14,2,2);R('#160c22',x+6,yy-14,2,2);O('#160c22',x+9,yy-11,2,2);R('#fff',x-3,yy-27,11,7);O('#fff',x+2,yy-27,7,4);if(cook){X.strokeStyle='#c8964a';X.lineWidth=2;X.beginPath();X.moveTo(x+8,yy-10);X.lineTo(x+27+Math.cos(G.t/5)*6,y-27);X.stroke()}}};
function hat(x,y){R('#160c22',x-6,y-5,12,7);R('#d8404a',x-5,y-4,10,5);R('#ffd23a',x-5,y-2,10,1.5);R('#f4f0ff',x-6,y,12,2);B('#4ac0ff',x,y-7,2.5,2.5)}
function jelly(x,y){const f=(G.t/240|0)%3,b=Math.sin(G.t/8);if(f==0){B('#38d8c8',x,y-7-b,8+b,7-b)}else if(f==1){B('#38d8c8',x,y-14,4,14);for(let i=1;i<4;i++)R('#a8fff0',x-4,y-i*7,8,2)}else{R('#160c22',x-1,y-18,3,18);B('#38d8c8',x,y-19,12,5)}
 const ey=f==0?y-8-b:f==1?y-22:y-20;[-3,2].forEach(d=>{R('#fff',x+d,ey,3,3);R('#160c22',x+d+1,ey+1,1.5,1.5)})}

const d0=window.drawE;window.drawE=function(e){if(e.t!='y')return d0.apply(this,arguments);const x=e.x-cam,y=e.y;if(x<-50||x>370)return;X.save();DRAW[e.k](x,y);
 if(G.near==e&&S.hint){R('#fff',x-5,y-50,10,9);X.fillStyle='#000';X.font='bold 7px monospace';X.textAlign='center';X.fillText('E',x,y-43)}X.restore()};
const bg=window.bgLv;window.bgLv=function(){if(G.L.lv!='kitchen')return bg.apply(this,arguments);R('#8a5a3a',0,0,320,180);for(let y=0;y<90;y+=15)for(let x=0;x<320;x+=15)R((x+y)%30?'#f4ecd8':'#c8dce8',x,y+50,14,14);R('#6a4220',0,40,320,5);for(let i=0;i<7;i++){B(['#d8404a','#4a6aa8','#c8a04a'][i%3],40+i*40,33,6,7)}R('#4a2c17',0,150,320,30)};
const so=window.solids;window.solids=function(){if(G.L.lv!='kitchen')return so.apply(this,arguments)};
/* забавная анимация героя, пока идёт передача */
const m0=window.man;window.man=function(x,y){if(!(style>0&&x===G.p.x&&y===G.p.y))return m0.apply(this,arguments);const k=Math.sin(G.t/5)*.3,px=x-cam;X.save();X.translate(px,y);X.scale(1+k,1-k);X.translate(-px,-y);try{m0.apply(this,arguments)}finally{X.restore()}};

const u0=window.upd;window.upd=function(){if(run!==S.fl){run=S.fl;moth=style=cook=0;friend=null}
 u0.apply(this,arguments);if(G.state!='play'||!G.L)return;const p=G.p;
 if(moth>0){G.lock=1;if(--moth==0){G.lock=0;got('tome','w_tome','Хранитель растворился в чернилах…')}}
 if(style>0)style--;if(cook>0)cook--;
 if(!cook&&S.fl.w_pot&&add('ragu',1)){S.fl.w_pot=0;snd(900);ui();got('chef','w_chef','🍲 Рагу готово! Съешь его из инвентаря')}
 if(S.fl.w_cap){if(!friend||friend.L!==G.L||Math.abs(friend.x-p.x)>170)friend={L:G.L,x:p.x+p.d*-34,y:p.y};friend.x+=(p.x-p.d*34-friend.x)*.04;friend.y+=(p.y-friend.y)*.2}
 const F=S.fl.egf||{};if(!S.ach.eggs&&EGGS.slice(0,10).every(k=>F[k]))unlock('eggs');if(!S.ach.master&&EGGS.every(k=>F[k]))setTimeout(()=>unlock('master'),6600);
 if(G.dlg||G.lock||G.fadeB||G.cine)return;const own=G.L.E.find(e=>e.t=='y'&&Math.abs(e.x-p.x)<(e.k=='twins'?28:e.k=='chef'?30:14)&&Math.abs(e.y-p.y)<28);if(own)G.near=own};

const w0=window.draw;window.draw=function(){w0.apply(this,arguments);const on=style>0&&G.state=='play';const f=on?'saturate(2.2) contrast(1.35) hue-rotate(25deg)':'';if(cv.style.filter!=f)cv.style.filter=f;
 if(G.state!='play'||!G.L||G.cs)return;const p=G.p;X.save();X.setTransform(2,0,0,2,0,0);
 if(friend&&friend.L===G.L&&S.fl.w_cap)jelly(friend.x-cam,friend.y);if(S.fl.w_cap)hat(p.x-cam,p.y-21);
 if(on){for(let y=4;y<180;y+=9)for(let x=(y%2)*4;x<320;x+=9)R('rgba(255,255,255,.28)',x,y,2,2);X.strokeStyle='#160c22';X.lineWidth=7;X.strokeRect(0,0,320,180);txt('бдыщ!',p.x-cam,p.y-34,'#ffe04a',9)}
 if(moth>0){const a=Math.min(1,moth/40,(240-moth)/30);X.globalAlpha=a;R('rgba(10,5,30,.6)',0,0,320,180);const w=Math.sin(G.t/6)*8;[-1,1].forEach(s=>{B('#5a3a9a',160+s*24,66-w*.4,20,26+w);O('#4ae8d8',160+s*26,62,6,8)});B('#2a1a4a',160,74,9,28);[-4,4].forEach(d=>O('#ffe870',160+d,58,2.5,3));txt('«Ты ищешь носки. Но кто ищет тебя?»',160,128,'#fff',10);X.globalAlpha=1}
 X.restore()};
})();
