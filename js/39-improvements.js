/* ===== улучшения: меньше рутины, следопыт, жарка, подсказки ===== */
(()=>{
const css=document.createElement('style');css.textContent='#hb{position:fixed;right:8px;top:36%;z-index:20;width:46px;height:46px;padding:0;border-radius:50%;display:none}#mg{position:fixed;inset:0;z-index:60;display:flex;align-items:center;justify-content:center;background:#0008}#mg>div{background:#150f3c;border:2px solid #ffd23a;border-radius:12px;padding:14px;width:min(86vw,380px);max-height:90%;overflow:auto;text-align:center;font-size:15px}#mg button{display:block;width:100%;margin-top:8px}#mgb{position:relative;height:18px;background:#8a3a1e;margin:10px 0}#mgb i{position:absolute;left:36%;width:28%;height:100%;background:#2fb52f}#mgb b{position:absolute;top:-4px;width:6px;height:26px;background:#fff}';document.head.appendChild(css);
const free=()=>G.state=='play'&&!G.dlg&&!G.lock&&!G.fadeB&&!G.pause&&!G.invOpen&&!G.cine;
const modal=html=>{const m=document.createElement('div');m.id='mg';m.innerHTML='<div>'+html+'</div>';document.body.appendChild(m);G.lock=1;return m};
const close=m=>{m.remove();G.lock=0;ui();sv()};

/* деревья и камни падают за два удара; костры и грядки без повторов */
const b0=window.build;window.build=function(lv){const o=b0.apply(this,arguments);o.E.forEach(e=>{
 if(e.t=='tree'||e.t=='rock')e.hp=Math.min(e.hp,2);
 if(e.t=='fire'&&e.fuel!=null){const a=e.act;e.act=function(){const n=cnt('meat');if(S.ch>4&&this.lit&&n){take('meat',n);add('steak',n);toast('Мясо пожарено разом: +'+n);return ui()}a.apply(this,arguments)}}});return o};
const seen=new WeakSet(),wet=new WeakMap();

/* жарка на охотничьем ужине */
const c0=window.cook;window.cook=function(){if(S.ch!=4||cnt('meat')<3||G.fadeB||document.getElementById('mg'))return c0.apply(this,arguments);
 const m=modal('<b>Борис: «Не сожги ужин!»</b><div id="mgb"><i></i><b></b></div>Сними мясо, когда метка в зелёной зоне.<button class="g">Снять с огня</button>'),k=m.querySelector('#mgb b'),t0=performance.now();let v=0;
 (function f(t){if(!m.isConnected)return;v=(1-Math.cos((t-t0)/420))/2;k.style.left=v*98+'%';requestAnimationFrame(f)})(t0);
 m.querySelector('button').onclick=()=>{const ok=v>=.36&&v<=.64;close(m);c0();if(ok)add('steak',2);toast(ok?'Идеальная прожарка! Жареное мясо +2':'Немного подгорело, но съедобно',2600)}};

/* новое задание: определить динозавра по следу */
const TR=[[430,'Три узких пальца, след меньше ладони. Шаги частые и лёгкие.',0],[870,'Огромный круглый след с короткими тупыми пальцами. Рядом кора, ободранная рогом.',1],[1190,'Тяжёлый след, а позади — борозда и дырки от длинных шипов хвоста.',2]],DN=['Компсогнат','Трицератопс','Стегозавр'];
const trail=()=>S.ch>=4&&S.ch<8&&G.L&&G.L.lv=='forest'?TR[S.fl.tr||0]:null;
const tb=document.createElement('button');tb.textContent='🐾 Изучить след';tb.className='g';tb.style.cssText='position:fixed;left:50%;bottom:22%;transform:translateX(-50%);z-index:20;display:none';document.body.appendChild(tb);
tb.onclick=()=>{const t=trail();if(!t||!free())return;const m=modal('<b>След '+((S.fl.tr||0)+1)+' из 3</b><p>'+t[1]+'</p>'+DN.map((n,i)=>'<button data-i="'+i+'">'+n+'</button>').join('')+'<p id="mgn"></p><button data-i="x">Вернуться позже</button>');
 m.onclick=e=>{const i=e.target.dataset.i;if(i==null)return;if(i=='x')return close(m);if(+i!=t[2])return m.querySelector('#mgn').textContent='Сергей: «Не сходится. Смотри на пальцы и на то, что вокруг».';
  close(m);S.fl.tr=(S.fl.tr||0)+1;snd(800);if(S.fl.tr<3)toast('Верно! Следующий след дальше на восток →',3000);else{add('steak',3);add('bandage',2);add('torch',2);say([['Сэм','Все три следа верны. Теперь мы знаем, кто где ходит.'],['Боб','Следопыт! Держи припасы, заслужил.']])}sv()}};

/* подсказки: сначала намёк, по второму нажатию точные действия и стрелка */
const find=f=>G.L.E.filter(e=>!e.dead&&!e.rm&&f(e)).sort((a,b)=>Math.abs(a.x-G.p.x)-Math.abs(b.x-G.p.x))[0];
const door=k=>find(e=>e.k==k&&(e.t=='door'||e.t=='cx'));
function goal(){const f=S.fl,c=S.ch,lv=G.L.lv;
 if(c==1){if(!f.talked)return['Гость у ёлки ждёт.','Подойди к дяде и нажми E.',find(e=>e.k=='uncle')];const q=find(e=>e.t=='clue');return q?['Коробка заперта на код.','Осмотри подсказки на стене и у камина (E).',q]:['Пора открыть подарок.','Подойди к подарку под ёлкой и нажми E.',find(e=>e.t=='gift'||e.k=='gift')]}
 if(c==2)return['Подарок сам не заработает.','Выбери планшет в нижней панели и нажми ⚔ (F).'];
 if(c==3){if(lv=='cave'){const n=find(e=>e.t=='npc'&&!f['n'+e.i]);return n?['Познакомься с группой.','Поговори с каждым из четверых (E).',n]:['День был длинный.','Ляг на крайний правый из пяти спальников (E).',find(e=>e.t=='bed'&&e.act)]}
  const q=find(e=>e.t=='clue');return q?['Сначала пойми, куда ты попал.','Осмотри все странные находки в лесу (E).',q]:['Где-то горит огонь.','Поднимись по скале справа к пещере и нажми E у входа.',door('cave')]}
 if(c==4){const need=cnt('meat')<3;if(need&&lv=='forest')return['Группе нужен ужин: 3 куска мяса.','Возьми меч и бей маленьких динозавров кнопкой ⚔ (F).',find(e=>e.k=='comp')];if(need)return['Охотятся снаружи.','Выйди из пещеры в лес.',door('cave2')];return['Мяса хватает.','Нажми E у костра. Для бонуса поймай зелёную зону.',find(e=>e.t=='fire')]}
 if(c==5)return['Ищи то, что здесь не к месту.','Иди по лесу на запад.',{x:30}];
 if(c==7){const s=f.st||1,H=[['У Дениса есть идея.','Найди 3 кристалла (уступы, сундуки) и отдай Денису.',find(e=>e.id=='crystal')],['Сигнал идёт из-под земли.','Спустись в яму на западе леса.',door('hole')],['Ищи знак «В. Б.».','Копай железной киркой (G). Железная кирка — в сундуке у лестницы.',find(e=>e.t=='carve')],['Дядя оставил след в замке.','Разгадай гербы по летописи и прочти послание на троне.',door('gate')],['Посмотри вверх.','Поднимись на остров над лесом и дойди до хижины дяди.',door('sky')],['Дневник ведёт к маяку.','Собери 4 страницы на островах и зажги маяк на востоке.'],['Луч указывает на воду.',f.met?'Иди к озеру: тропа на западе.':'Поговори с незнакомцем у обломков машины.',f.met?door('sign'):find(e=>e.k=='str')]];return H[s-1]||H[0]}
 if(c==8)return['Комната помнит сон.','Осмотри носки и фотографию (E).',find(e=>e.t=='socks'&&!f.socks||e.t=='photo'&&!f.photo)];
 return null}
let key='',lvl=0,arrow=null,until=0,since=Date.now(),last='';
const hb=document.createElement('button');hb.id='hb';hb.textContent='💡';hb.title='Подсказка (H)';document.body.appendChild(hb);
function hint(){if(!free())return;const g=goal();if(!g)return;const k=g[0]+G.L.lv;lvl=k==key?1:0;key=k;since=Date.now();
 if(lvl){arrow=g[2];until=Date.now()+10000}toast('💡 '+g[lvl]+(lvl?'':'<br><small>Ещё раз — подробнее</small>'),4000)}
hb.onclick=hint;addEventListener('keydown',e=>{if(e.code=='KeyH'&&!e.repeat)hint()});
setInterval(()=>{const on=G.state=='play'&&G.L;hb.style.display=on&&S.hint?'block':'none';tb.style.display=on&&free()&&trail()&&Math.abs(G.p.x-trail()[0])<24?'block':'none';
 if(!on||!free())return;const g=goal(),k=g?g[0]:'';if(k!=last){last=k;since=Date.now();arrow=null}else if(S.hint&&k&&Date.now()-since>90000){since=Date.now();toast('Застрял? Нажми 💡',3000)}},300);
const u0=window.upd;window.upd=function(){u0.apply(this,arguments);if(!G.L)return;const P=G.L.E.filter(e=>e.t=='plot');P.forEach(p=>{
 if(!seen.has(p)&&p.act){const a=p.act;p.act=function(){if(this.st!=2)return a.call(this);G.L.E.filter(q=>q.t=='plot'&&q.st==2).forEach(q=>a.call(q))};seen.add(p)}
 if(p.w>=3598&&!(wet.get(p)>=3590))P.forEach(q=>{if(Math.abs(q.x-p.x)<45&&q.w<3590)q.w=3590});wet.set(p,p.w)})};
const d0=window.draw;window.draw=function(){d0.apply(this,arguments);if(G.state!='play'||!G.L||G.dlg)return;X.save();X.setTransform(2,0,0,2,0,0);
 const t=trail();if(t){X.fillStyle='#ffe9a8';const x=t[0]-cam,y=G.L.gy?G.L.gy(t[0]):150;[-4,0,4].forEach(d=>X.fillRect(x+d,y-5-(d?0:2),2,4));X.fillRect(x-2,y-2,6,2)}
 if(arrow&&Date.now()<until){const d=arrow.x-G.p.x;X.font='bold 9px sans-serif';X.textAlign='center';X.fillStyle='#ffd23a';X.fillText(Math.abs(d)<20?'▼ здесь':d<0?'◀ цель':'цель ▶',Math.max(30,Math.min(290,G.p.x-cam)),Math.max(20,G.p.y-56))}X.restore()};
})();
