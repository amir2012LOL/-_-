/* ===== Часть 2: подсказки к подарку, переход во времени, первые задания ===== */
(()=>{
const H='Герой';
const C={
 ph:{lv:'home',x:108,q:1,t:[[H,'Старое фото: дядя Виталя в мастерской, весь в проводах. Позади него — огромные песочные часы.'],[H,'На обороте: «Чтобы открыть подарок, вспомни, что ты потерял».']]},
 card:{lv:'home',x:255,q:1,t:[[H,'Открытка у камина: «Максиму. Замок открывается годом твоей самой обидной пропажи».'],[H,'Пропажа… Мои полосатые носки! Это был 2020 год.']]},
 step:{lv:'forest',x:130,c:3,t:[[H,'След… длиннее моей руки. И вода в нём ещё мутная — кто-то прошёл здесь недавно.'],[H,'Это точно не 2020 год.']]},
 egg:{lv:'forest',x:400,c:3,t:[[H,'Гнездо и скорлупа размером с футбольный мяч. Динозавры. Настоящие!'],[H,'Лучше уйти, пока не вернулась мама.']]},
 sock:{lv:'forest',x:760,c:3,t:[[H,'Тряпка на ветке… Это носок! Обычный, фабричный. В Юрском периоде?!'],[H,'Значит, я тут не первый. Где-то должны быть люди.']]},
 note:{lv:'forest',x:860,c:4,t:[['Записка','«День сорок первый. Искал носки, попал не туда. Аппарат цел, спрятал его за деревьями. И.»'],[H,'Какой ещё аппарат? Неужели вторая машина времени? Надо осмотреть лес получше.']]}
};
const F=id=>S.fl['k_'+id], n3=()=>['step','egg','sock'].filter(F).length, gifts=()=>(F('ph')?1:0)+(F('card')?1:0);
const fresh3=()=>S.ch==3&&!S.fl.told&&!S.fl.cs3;

const b0=window.build;
const put=(o,lv)=>{const f=S.fl;
 for(const id in C){const c=C[id];const z=lv=='h_zal'&&c.lv=='home';if(c.lv!=lv&&!z||F(id)||o.E.some(e=>e.t=='clue'&&e.id==id))continue;
  if(c.lv=='home'&&(f.opened||S.ch>1))continue;
  if(lv=='forest'&&(c.c==3?!fresh3():S.ch<4||S.ch>5))continue;
  o.E.push({t:'clue',id,x:z?(id=='ph'?402:468):c.x,y:c.lv=='home'?150:o.gy(c.x),act(){
   if(c.q&&!S.fl.talked)return say([[H,'Сначала поздороваюсь с дядей.']]);
   const e=this;say(c.t,()=>{S.fl['k_'+id]=1;e.dead=1;snd(700);ui();sv();
    if(c.q&&gifts()==2)toast('Код найден! Открой подарок под ёлкой',3000);
    if(c.c==3&&n3()==3)say([[H,'Так, спокойно. Проверю планшет…'],['Планшет','ОШИБКА КАЛИБРОВКИ. Заданный год: 2020. Фактический: 150 000 000 лет до н. э. Заряд: 0%.'],[H,'Машина работает неправильно! Без заряда домой не вернуться.'],[H,'Вон там, справа, дымок. Где дым — там огонь, а где огонь — там люди. Иду!']])});
  }})}};
window.putClues=put;window.build=lv=>{const o=b0(lv);put(o,lv);
 if(lv=='forest'){const d=o.E.find(e=>e.t=='door'&&e.k=='cave');if(d){const a=d.act;d.act=function(){if(fresh3()&&n3()<3)return say([[H,'Сначала надо осмотреться и понять, куда я попал ('+n3()+'/3).']]);a.call(this)}}}
 return o};

const d0=window.drawE;
window.drawE=e=>{if(e.t!='clue')return d0(e);if(e.dead)return;
 const x=Math.round(e.x-cam),y=Math.round(e.y),R=(c,a,b,w,h)=>{X.fillStyle=c;X.fillRect(x+a,y+b,w,h)};
 if(e.id=='ph'){R('#c8963a',-6,-30,12,14);R('#bfe0ff',-4,-28,8,10)}
 else if(e.id=='card'){R('#fff',-5,-8,10,8);R('#d33',-2,-6,4,4)}
 else if(e.id=='step'){R('#2a1a0e',-7,-2,14,3);R('#2a1a0e',-9,-5,4,3);R('#2a1a0e',-2,-6,4,3);R('#2a1a0e',5,-5,4,3)}
 else if(e.id=='egg'){R('#6a4a2a',-10,-3,20,4);R('#eee4c8',-7,-9,6,7);R('#eee4c8',2,-7,5,5)}
 else if(e.id=='sock'){R('#fff',-2,-16,4,9);R('#fff',-2,-9,8,4);R('#3a5ad8',-2,-14,4,1);R('#d33',-2,-11,4,1)}
 else{R('#e8d8a8',-5,-7,10,7);R('#6a5030',-3,-5,6,1);R('#6a5030',-3,-3,6,1)}
 X.fillStyle='#ffe86a';X.font='bold 9px sans-serif';X.textAlign='center';X.fillText(G.near==e?'E':'!',x,y-34+Math.sin(G.t/8)*2)};

/* Глава 1: дядя даёт загадку, коробка заперта на код */
const u0=window.uncle;
window.uncle=function(){
 if(S.fl.talked){if(!S.fl.opened&&gifts()<2)return say([['Дядя','На коробке кодовый замок. Подсказки где-то в комнате: посмотри на стену и у камина.']]);return u0()}
 const s=window.say;window.say=(l,cb)=>s(l.concat([['Дядя','Только вот незадача: коробка заперта на код. Настоящий искатель приключений разгадает!'],['Герой','Ладно. Принимаю вызов!'],['Дядя','Иди к ёлке и проверь подарки!']]),cb);
 try{u0()}finally{window.say=s}};
const g0=window.gift;
window.gift=function(){
 if(S.fl.talked&&!S.fl.opened){
  if(gifts()<2)return say([['Герой','Замок с четырьмя цифрами. Надо найти подсказки в комнате ('+gifts()+'/2).']]);
  if(!S.fl.unlk){S.fl.unlk=1;sv();G.shake=30;[500,650,800,1000].forEach((f,i)=>setTimeout(()=>snd(f),i*140));
   return say([['Герой','2… 0… 2… 0… Щёлк!'],['','Коробка вздрогнула. Гирлянда мигнула, а из щели пробился синий свет.']],g0)}}
 g0()};

/* Глава 2: прыжок во времени */
let busy=0;const l0=window.launch2;
window.launch2=function(){if(busy)return;l0();const b=$('go'),h=b.onclick,e=$('lm');
 b.onclick=()=>{busy=1;G.lock=1;let i=0;
  const Y=['2026','2023','2020','2019…','1812…','1000 лет до н. э.','1 000 000 лет до н. э.','150 000 000 лет до н. э.'];
  const stop=()=>{clearInterval(t);busy=0;G.lock=0};
  const t=setInterval(()=>{if(G.state!='play'){stop();e.classList.remove('on');return}
   if(i>=Y.length){stop();h();return}
   e.innerHTML='<div style="text-align:center;padding:.4em 1em;color:'+(i<3?'#8df':'#f86')+'"><div style="font-size:1.6em">'+Y[i]+'</div><small>'+(i<3?'Перемещение…':'Стой! Мы пролетели 2020-й!')+'</small></div>';
   G.shake=20;snd(900-i*100);i++},550)}};

/* Глава 3: пробуждение в другом мире */
const up=window.upd;
window.upd=function(){up();
 if(G.L&&G.L.lv=='forest'&&S.lv=='forest'&&G.state=='play')put(G.L,'forest');
 if(G.state=='play'&&fresh3()&&S.lv=='forest'&&!S.fl.w3&&!G.dlg&&!G.fadeB&&!G.lock&&!G.cs&&!G.pause&&!G.invOpen){S.fl.w3=1;sv();
  say([['','Жаркий влажный воздух. Вместо снега — папоротники выше человека. Вдалеке дымится вулкан.'],['Герой','Где ёлка? Где дом?.. Это что, птеродактиль?!'],['','Земля дрогнула от далёкого рёва.'],['Герой','Без паники. Надо осмотреться: пройдусь вправо и изучу всё странное (отмечено «!»).']])}};

const q0=window.Q;
window.Q=()=>{const f=S.fl;
 if(S.ch==1&&f.talked&&!f.opened)return gifts()<2?'Найди подсказки к замку в комнате: '+gifts()+'/2':'Открой подарок под ёлкой (E)';
 if(fresh3()&&S.lv=='forest')return n3()<3?'Осмотрись, ищи «!»: '+n3()+'/3':'Иди на дым — пещера справа →';
 return q0()+(S.ch>=4&&S.ch<=5&&S.lv=='forest'&&!F('note')?' · в лесу кто-то оставил записку':'')};
})();
