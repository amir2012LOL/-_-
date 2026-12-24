const C=document.getElementById('c'),X=C.getContext('2d',{alpha:false}),$=i=>document.getElementById(i),W=$('w');
const CUT=[];
const IT={wood:['🪵','Дерево'],berry:['🫐','Ягоды'],feather:['🪶','Перо птерозавра'],crystal:['💎','Кристалл'],meat:['🍖','Мясо динозавра'],tm:['⏳','Машина времени'],sock:['🧦','Носок']};
const ACH=[['first','Первый шаг','Начать игру'],['gift','Подарок дяди','Открыть подарок'],['jur','Юрский период','Попасть к динозаврам'],['cave','Огонёк в ночи','Найти пещеру'],['hunt','Охотник','Добыть 3 куска мяса'],['met','Незнакомец','Встретить чужака'],['rex','Рекс!','Увидеть Рекса'],['swim','Бульк!','Прыгнуть в воду'],['col','Собиратель','Собрать 10 предметов'],['end','Конец','Пройти игру']];
const CH=['','Новогодний подарок','Ошибка во времени','Ночлег в пещере','Первая неделя','Находка в лесу','Разрушенная машина времени','Озеро','Пробуждение'];
const fresh=()=>({ch:1,inv:Array(12).fill(null),fl:{},lv:'home',x:60});
let S=Object.assign(fresh(),{ach:{},snd:1,hint:1,started:0}),G={state:'menu',t:0,ax:0,p:{x:0,y:0,vx:0,vy:0,d:1,g:0},tr:[],tod:.5,sel:0,L:null},K={},cam=0,AC;
try{const s=JSON.parse(localStorage.getItem('ls1'));if(s)S=Object.assign(S,s)}catch(e){}
/* кэш свечений: градиент рисуется один раз, дальше только drawImage */
const GLC=new Map();window.GLW=(x,y,r,r0,c0,c1,g=X)=>{const R=Math.max(1,Math.round(r)),k=R+'|'+r0+'|'+c0+'|'+c1;let s=GLC.get(k);
if(!s){if(GLC.size>160)GLC.delete(GLC.keys().next().value);s=document.createElement('canvas');s.width=s.height=R*4;const q=s.getContext('2d');q.scale(2,2);const gr=q.createRadialGradient(R,R,r0,R,R,R);gr.addColorStop(0,c0);gr.addColorStop(1,c1);q.fillStyle=gr;q.fillRect(0,0,R*2,R*2);GLC.set(k,s)}
const sm=g.imageSmoothingEnabled;g.imageSmoothingEnabled=true;g.drawImage(s,x-r,y-r,r*2,r*2);g.imageSmoothingEnabled=sm};
let svT;const sv=()=>{clearTimeout(svT);svT=setTimeout(()=>window.save&&window.save(),150)};
function cut(n,cb){cb&&cb()}
function csx(){if(!G.cs)return;const c=G.cs;G.cs=null;$('cs').classList.remove('on');c.cb&&c.cb()}
function snd(f){if(!S.snd)return;try{AC=AC||new AudioContext();const o=AC.createOscillator(),g=AC.createGain();o.type='square';o.frequency.value=f;g.gain.value=.04;g.gain.exponentialRampToValueAtTime(.001,AC.currentTime+.12);o.connect(g);g.connect(AC.destination);o.start();o.stop(AC.currentTime+.12)}catch(e){}}
function toast(t,ms=2200){const e=$('toast');e.innerHTML=t;e.style.opacity=1;clearTimeout(toast.h);toast.h=setTimeout(()=>e.style.opacity=0,ms)}
function unlock(id){if(S.ach[id])return;S.ach[id]=1;const a=ACH.find(x=>x[0]==id);toast('Достижение: '+a[1]+'<br><small>'+a[2]+'</small>');snd(700);sv()}
function add(id,n=1){let s=S.inv.find(x=>x&&x.id==id)||null;if(!s){const i=S.inv.indexOf(null);if(i<0){toast('Инвентарь полон');return false}s=S.inv[i]={id,n:0}}s.n+=n;S.fl.col=(S.fl.col||0)+n;if(S.fl.col>=10)unlock('col');if(id=='meat'&&cnt('meat')>=3)unlock('hunt');snd(520);ui();return true}
const cnt=id=>S.inv.reduce((t,x)=>t+(x&&x.id==id?x.n:0),0);
function take(id,n){for(let i=0;i<S.inv.length&&n>0;i++){const s=S.inv[i];if(s&&s.id==id){const k=Math.min(n,s.n);s.n-=k;n-=k;if(s.n<=0)S.inv[i]=null}}ui()}
let pick=-1;
function ui(){const sl=(i,c)=>{const s=S.inv[i];return `<div class="sl ${c&&i==G.sel?'s':''}" data-i="${i}" title="${s?IT[s.id][1]:''}">${s?IT[s.id][0]+'<b>'+s.n+'</b>':''}</div>`};
$('hot').innerHTML=[0,1,2,3].map(i=>sl(i,1)).join('');$('ig').innerHTML=S.inv.map((_,i)=>sl(i,0)).join('');
$('quest').style.display=S.hint&&G.state=='play'?'block':'none';$('quest').textContent='Гл.'+S.ch+' · '+Q()}
$('ig').onclick=e=>{const d=e.target.closest('.sl');if(!d)return;const i=+d.dataset.i;if(pick<0){pick=i;d.classList.add('s')}else{[S.inv[pick],S.inv[i]]=[S.inv[i],S.inv[pick]];pick=-1;ui();sv()}};
const Mt=()=>cnt('meat');
function Q(){const f=S.fl,c=S.ch;if(c==1)return f.talked?'Открой подарок под ёлкой':'Поговори с дядей (E)';if(c==2)return 'Запусти машину времени (E)';
if(c==3)return S.lv=='cave'?(f.n0&&f.n1&&f.n2&&f.n3?'Ложись спать на спальник слева':'Познакомься со всеми четырьмя (E)'):'Найди пещеру с костром — иди вправо →';
if(c==4)return Mt()>=3?'Вернись в пещеру и пожарь мясо на костре':'Добудь 3 куска мяса: охота на компсогнатов ('+Mt()+'/3)';
if(c==5)return 'Исследуй местность — иди по лесу';if(c==6)return '…';if(c==7)return 'Иди к озеру — тропа слева ←';return 'Осмотрись в комнате (E)'}
function chap(n){S.ch=n;toast('<b>Глава '+n+'</b><br>'+CH[n],3000);sv();ui()}
function say(l,cb){G.dlg={l,i:0,cb};showD()}
function showD(){const d=G.dlg,e=$('dlg');if(!d){e.style.display='none';return}e.style.display='block';e.innerHTML='<i>'+d.l[d.i][0]+'</i>'+d.l[d.i][1]}
function adv(){const d=G.dlg;if(!d)return;snd(400);if(++d.i>=d.l.length){G.dlg=null;showD();d.cb&&d.cb()}else showD()}
$('dlg').onpointerdown=adv;
function fade(fn,ms=600){G.fadeB=1;$('fade').style.opacity=1;setTimeout(()=>{fn();$('fade').style.opacity=0;G.fadeB=0},ms)}
/* ---------- drawing helpers ---------- */
const R=(x,y,w,h,c)=>{X.fillStyle=c;X.fillRect(Math.round(x-cam),Math.round(y),w,h)};
const mix=(a,b,t)=>a.map((v,i)=>Math.round(v+(b[i]-v)*t));
const D=[[74,160,255],[190,235,255]],Kd=[[70,30,140],[255,130,50]],N=[[6,6,32],[30,30,80]];
const ST=[[0,D],[.4,D],[.5,Kd],[.6,N],[.9,N],[.95,Kd],[1,D]];
function skyC(t){for(let i=1;i<ST.length;i++)if(t<=ST[i][0]){const a=ST[i-1],b=ST[i],k=(t-a[0])/(b[0]-a[0]);return [mix(a[1][0],b[1][0],k),mix(a[1][1],b[1][1],k)]}return D}
const nf=t=>t<.4?0:t<.55?(t-.4)/.15:t<.9?1:t<1?(1-t)/.1:0;
function sky(){const [a,b]=skyC(G.tod),g=X.createLinearGradient(0,0,0,150);g.addColorStop(0,`rgb(${a})`);g.addColorStop(1,`rgb(${b})`);X.fillStyle=g;X.fillRect(0,0,320,180);
const n=nf(G.tod);if(n>.2){X.fillStyle='#fff';for(let i=0;i<40;i++){if((i+G.t/30|0)%7)X.fillRect((i*83)%320,(i*37)%90,1,1)}}
const sx=40+(G.tod%.55)/.55*240;if(G.tod<.55){X.fillStyle='#fff3a0';X.beginPath();X.arc(sx,70-Math.sin((G.tod/.55)*Math.PI)*40,11,0,7);X.fill()}else{X.fillStyle='#e8eeff';X.beginPath();X.arc(260-(G.tod-.55)*300,30,8,0,7);X.fill()}}
function mts(f,c,base,amp,fr){X.fillStyle=c;const o=cam*f;for(let x=0;x<320;x+=4){const y=base-amp*(Math.sin((x+o)*fr)+Math.sin((x+o)*fr*2.3)*.5);X.fillRect(x,y,4,180-y)}}
function volcano(){const x=70-cam*.2;X.fillStyle='#4a3a7a';X.beginPath();X.moveTo(x-50,120);X.lineTo(x-8,60);X.lineTo(x+8,60);X.lineTo(x+50,120);X.fill();X.fillStyle='#ff6a1a';X.fillRect(x-8,58,16,3);X.fillRect(x-1,60,2,16);X.fillStyle='rgba(60,40,70,.7)';for(let i=0;i<5;i++)X.fillRect(x-4+Math.sin(G.t/30+i)*5,50-i*7,10-i,6)}
function falls(){const x=200-cam*.35;X.fillStyle='#4d3f78';X.fillRect(x-20,70,60,70);X.fillStyle='#bfe6ff';X.fillRect(x,72,12,68);X.fillStyle='#fff';for(let i=0;i<8;i++)X.fillRect(x+1+(i*3)%10,72+(G.t*2+i*17)%66,1,5)}
function trees(f,col,sp,h){const o=cam*f;X.fillStyle=col;for(let k=-1;k<320/sp+2;k++){const x=k*sp-(o%sp);X.fillRect(x+sp/2-2,140-h,4,h);X.fillRect(x+sp/2-9,140-h-7,18,10);X.fillRect(x+sp/2-5,140-h-12,10,6)}}
const Bz=(c)=>X.fillStyle=c;
function ptero(x,y){const f=Math.sin(G.t/6+x)*3;Bz('#c0502a');X.fillRect(x,y,6,2);X.fillRect(x-7,y-1+f,7,2);X.fillRect(x+6,y-1+f,7,2);X.fillRect(x+6,y,4,1)}
function man(x,y,d,o,mv){const s=mv?Math.sin(G.t*.35)*2:0,l=o.l||'#2b3a67',h=o.hood?'#e6e6f0':'#f1c27d';
R(x-3,y-5,2,5+(s>0?-1:0),l);R(x+1,y-5,2,5+(s<0?-1:0),l);R(x-3,y-11,6,6,o.c);if(o.coat)R(x-3,y-8,6,8,o.c);
if(o.bp)R(d>0?x-6:x+3,y-10,3,5,o.bp);R(x-3,y-17,6,6,h);if(o.hood)R(x-4,y-18,8,3,'#e6e6f0');else R(x-3,y-18,6,2,o.h||'#3a2a1a');
if(o.hat){R(x-5,y-18,10,1,o.hat);R(x-3,y-21,6,3,o.hat)}if(o.gl)R(x+(d>0?0:-3),y-15,3,1,'#222');if(o.gg)R(x-3,y-18,6,2,'#2a7bff');
R(x+(d>0?1:-2),y-14,1,2,'#000');if(o.bd)R(x-3,y-12,6,2,'#5a3a1a')}
const LK={hero:{c:'#d33',h:'#5a3320',bp:'#7a4b2a'},pj:{c:'#9ad',h:'#5a3320'},uncle:{c:'#b89b6e',mu:1,h:'#4a2c17',gl:1,l:'#333'},sam:{c:'#665',hat:'#222',gl:1,bp:'#432'},lina:{c:'#ddd',hood:1,l:'#ccc'},max:{c:'#2a3a8a',gg:1,bp:'#2a7bff'},bob:{c:'#a88a5a',h:'#3a2a1a',gl:1,bd:1},str:{c:'#222a44',hat:'#3a2a1a',coat:1,gl:1,bp:'#2a7bff',l:'#222'}};
function dino(k,x,y,d,sc){const Q=(dx,dy,w,h,c)=>R(d>0?x+dx:x-dx-w,y+dy,w,h,c),m=Math.sin(G.t/8)*1;
if(k=='comp'){Q(-5,-6,10,4,'#5fae3c');Q(4,-9,5,4,'#5fae3c');Q(-10,-6,6,2,'#4a9030');Q(-3,-2,2,2+m,'#3a7a28');Q(2,-2,2,2-m,'#3a7a28');Q(7,-8,1,1,'#000')}
if(k=='tri'){Q(-10,-12,20,9,'#8a6a4a');Q(8,-12,8,8,'#8a6a4a');Q(5,-17,4,12,'#a5503a');Q(14,-14,4,2,'#fff');Q(-8,-3,3,3+m,'#6a4a2a');Q(5,-3,3,3-m,'#6a4a2a');Q(11,-10,1,1,'#000')}
if(k=='brach'){Q(-14,-18,28,12,'#6a8a5a');Q(-12,-6,4,6+m,'#5a7a4a');Q(6,-6,4,6-m,'#5a7a4a');Q(10,-36,5,20,'#6a8a5a');Q(12,-39,8,5,'#6a8a5a');Q(-22,-14,9,4,'#6a8a5a')}
if(k=='rex'){Q(-14,-26,26,16,'#8a4a32');Q(8,-36,18,11,'#8a4a32');Q(10,-26,16,2,'#fff');Q(-8,-10,6,10+m,'#6a3a28');Q(2,-10,6,10-m,'#6a3a28');Q(-28,-24,15,6,'#8a4a32');Q(10,-25,2,2,'#f5d020');Q(11,-18,4,2,'#222')}}
/* ---------- levels ---------- */
function build(lv){const E=[],o={lv,E,sol:[],w:320},ad=e=>(E.push(e),e),f=S.fl;
if(lv=='home'){o.sol=[[0,150,320,30],[196,118,50,5]];ad({t:'npc',n:'Дядя',x:215,y:150,d:-1,k:'uncle',act:uncle});ad({t:'gift',x:150,y:150,act:gift});if(f.opened)ad({t:'tm',x:100,y:150,act:launch});ad({t:'fire',x:280,y:150})}
if(lv=='forest'){o.w=1600;let x=0,i=0;while(x<1600){const y=140+Math.round((Math.sin(i*.8)*4+Math.sin(i*.31)*5)/2)*2;o.sol.push([x,y,32,180-y]);x+=32;i++}
const gy=x=>o.sol[Math.min(49,x/32|0)][1];o.gy=gy;
[[150,'wood'],[260,'berry'],[440,'crystal',100],[560,'berry'],[720,'feather',92],[860,'wood'],[1120,'crystal',96],[1250,'berry'],[1400,'feather'],[1480,'wood']].forEach((a,i)=>ad({t:'item',id:a[1],x:a[0],y:a[2]||gy(a[0])-6,key:'i'+i}));
[[600,['wood','berry']],[1180,['crystal','feather']]].forEach((a,i)=>ad({t:'chest',x:a[0],y:gy(a[0]),key:'c'+i,c:a[1],act(){const e=this;if(f[e.key])return say([['','Сундук пуст.']]);f[e.key]=1;e.c.forEach(k=>add(k,2));say([['','В сундуке: '+e.c.map(k=>IT[k][0]).join(' ')+' ×2']])}}));
[300,520,780,980,1220,1350].forEach(x=>ad({t:'dino',k:'comp',x,x0:x,y:gy(x),vx:.3,d:1,act:S.ch==4?hunt:0}));[640,1000].forEach(x=>ad({t:'dino',k:'tri',x,x0:x,y:gy(x),vx:.15,d:1}));
ad({t:'door',k:'cave',x:1570,y:gy(1570),act(){fade(()=>{go('cave',60);if(S.ch==3){unlock('cave');if(!S.fl.cs3){S.fl.cs3=1;cut(3)}}})}});ad({t:'door',k:'sign',x:28,y:gy(28),act(){if(S.ch>=7)fade(()=>go('lake',40));else say([['Табличка','Тропа к озеру. Туда пока рано.']])}});
if(S.ch==5){ad({t:'tm2',x:925,y:gy(925),id:'m',act(){window.machineFound()}})}else if(S.ch==6)ad({t:'tm2',x:925,y:gy(925),dead:1})}
if(lv=='cave'){o.sol=[[0,150,320,30],[0,0,320,30]];ad({t:'fire',x:160,y:150});const nm=['Сэм','Лина','Макс','Боб'],ks=['sam','lina','max','bob'];
nm.forEach((n,i)=>ad({t:'npc',n,x:[112,134,186,208][i],y:150,d:i<2?1:-1,k:ks[i],act(){cave(i)}}));
ad({t:'bed',x:55,y:150,act(){if(S.ch==3){if(f.n0&&f.n1&&f.n2&&f.n3)say([['Герой','Ну и денёк… Спокойной ночи.']],()=>fade(()=>{go('cave',60);chap(4);G.tod=.02;cut(4)}));else say([['','Сначала познакомься со всеми.']])}else say([['Герой','Я выспался.']])}});
ad({t:'fire',x:160,y:150,act(){cook()}});ad({t:'door',k:'cave2',x:300,y:150,act(){fade(()=>go('forest',1540))}})}
if(lv=='lake'){o.sol=[[0,150,232,30],[236,0,4,180]];o.w=320;ad({t:'door',k:'sign',x:12,y:150,act(){fade(()=>go('forest',60))}});ad({t:'npc',n:'',x:60,y:150,d:1,k:'sam',act(){say([['Сергей','Вода тёплая!']])}});ad({t:'edge',x:216,y:150,act:jump})}
if(lv=='bed'){o.sol=[[0,150,320,30]];ad({t:'bed2',x:70,y:150});ad({t:'socks',x:180,y:150,act(){f.socks=1;say([['Герой','Мои любимые полосатые носки! Они же были там… во сне?']],endChk)}});ad({t:'photo',x:245,y:150,act(){f.photo=1;say([['Герой','Фото: несколько человек на фоне леса. Я узнаю их…']],endChk)}})}
return o}
/* ---------- story ---------- */
function uncle(){if(S.fl.talked)return say([['Дядя','Ну же, открывай подарок!']]);say([['Дядя','С Новым годом! Я давно тебя не видел…'],['Дядя','У меня для тебя особенный подарок. Он под ёлкой!']],()=>{S.fl.talked=1;ui();sv()})}
function gift(){if(!S.fl.talked)return say([['Герой','Сначала надо поздороваться с дядей.']]);if(S.fl.opened)return;S.fl.opened=1;add('tm');unlock('gift');
say([['Герой','Это… МАШИНА ВРЕМЕНИ?! Невероятно!'],['Герой','Хм… В 2020 году я потерял любимые носки. Отправлюсь туда и найду их!']],()=>{G.L.E.push({t:'tm',x:100,y:150,act:launch});chap(2)})}
function launch(){cut(2,launch2)}function launch2(){const e=$('lm');e.classList.add('on');e.innerHTML='<div style="font-size:2em;border:.1em solid #4af;padding:.2em .8em;border-radius:.2em">2020</div><button class="g" id="go">Запуск!</button>';
$('go').onclick=()=>{e.innerHTML='<div style="background:#400;border:.1em solid #f33;padding:.5em 1em;text-align:center;border-radius:.3em;color:#f66"><div style="font-size:2em">⚠</div><b>Ошибка!</b><br>Вы попали в Юрский период!</div>';snd(150);setTimeout(()=>{e.classList.remove('on');fade(()=>{take('tm',1);go('forest',30);unlock('jur');chap(3);G.tod=.78},700)},1800)}}
const CV=[[['Сэм','Привет! Присаживайся к огню. Я Сэм.'],['Сэм','Я искал свои потерянные носки, а машина закинула меня сюда.']],[['Лина','Я Лина. Ты не первый такой гость!'],['Лина','Я тоже отправилась за носками — и вот мы в Юре.']],[['Макс','Макс. Не бойся, динозавры к пещере не лезут.'],['Макс','Носки, говоришь? Та же история, брат.']],[['Боб','Боб. Ложись у огня, завтра будем охотиться.'],['Боб','Нас здесь четверо. Теперь вас пятеро.']]];
function cave(i){const f=S.fl,pre=f.told?[]:[['Герой','Я попал сюда из-за ошибки машины времени… Хотел найти свои носки.']];f.told=1;if(S.ch>=4)return say([[['Сэм','Лина','Макс','Боб'][i],['Дичь сама себя не поймает!','Днём красиво, ночью страшно.','Огонь — главное в лагере.','Отдыхай, пока можно.'][i]]]);
say(pre.concat(CV[i]),()=>{f['n'+i]=1;ui();sv();if(f.n0&&f.n1&&f.n2&&f.n3)toast('Пора спать — спальник слева')})}
function hunt(){const e=this;if(e.dead)return;e.dead=1;add('meat');toast('🍖 Мясо: '+Mt()+'/3');ui()}
function cook(){if(S.ch!=4)return say([['','Тёплый костёр.']]);if(Mt()<3)return say([['Боб','Нужно 3 куска мяса.']]);take('meat',3);
say([['','Группа жарит мясо динозавра на костре, ужинает и ложится спать.'],['','Так проходит целая неделя: охота, костёр, отдых…']],()=>fade(()=>{go('forest',1540);chap(5)}))}
function stranger(){cut(5,stranger2)}function stranger2(){const f=S.fl;f.met=1;unlock('met');
say([['Герой','Эй! Ты кто?'],['Незнакомец','Я здесь из-за потерянных носков. Как и вы.'],['Незнакомец','Моя машина времени уцелела! Я помогу всем вернуться домой.'],['Все','Ура!!!']],()=>{chap(6);rex()})}
function rex(){const L=G.L,m=L.E.find(e=>e.t=='tm2'),r={t:'dino',k:'rex',x:m.x+260,y:m.y,d:-1,vx:-2.2,rex:1};L.E.push(r);G.lock=1;unlock('rex');
r.on=()=>{if(r.x<=m.x+14&&!m.dead){m.dead=1;G.shake=25;snd(90);r.vx=0;G.lock=0;cut(6,()=>say([['Рекс','РРРРРАААААУУУ!'],['Герой','Машина времени… разрушена!'],['Незнакомец','Домой нам не вернуться… Можно мне к вам в команду?'],['Сэм','Конечно! Добро пожаловать!']],()=>{S.fl.str=1;r.vx=2.5;r.d=1;chap(7)}))}}}
function jump(){if(S.ch<7)return;unlock('swim');say([['Герой','Смотрите, как могу!']],()=>{G.L.sol.pop();G.cine=1})}
function endChk(){if(S.fl.socks&&S.fl.photo){unlock('end');setTimeout(()=>{$('end').classList.add('on')},800)}}
/* ---------- game flow ---------- */
function go(lv,x){S.lv=lv;G.L=build(lv);Object.assign(G.p,{x,y:50,vx:0,vy:0,g:0,d:1});G.tr=[];if(lv=='forest')G.tod={3:.78,4:.02,5:.1,6:.5,7:.2}[S.ch]??.1;sv();ui()}
function start(cont){$('menu').classList.remove('on');if(!cont){const a=S.ach,s=S.snd,h=S.hint;S=Object.assign(fresh(),{ach:a,snd:s,hint:h,started:1});}else if(!S.started)return;G.state='play';G.cine=0;G.lock=0;G.dlg=null;showD();$('tp').style.display=touch?'block':'none';
if(S.ch==8)S.fl.socks=S.fl.photo=0;go(S.lv,S.x||60);unlock('first');if(!cont){cut(1,()=>say([['','Новый год. Все уже сложили подарки под ёлку…']]))}ui()}
function bedroom(){fade(()=>{go('bed',60);G.tod=.1;chap(8);cut(8,()=>say([['Герой','Ой… Я дома, в своей кровати? Всё это был сон после Нового года?'],['Герой','Но что это лежит у кровати?!']]))},1500)}
/* ---------- update ---------- */
function hit(x,y,w,h){return G.L.sol.some(s=>x<s[0]+s[2]&&x+w>s[0]&&y<s[1]+s[3]&&y+h>s[1])}
function upd(){if(G.cs)return;const p=G.p,L=G.L,free=!G.dlg&&!G.lock&&!G.cine&&!G.fadeB;
if(free){let a=(K.arrowright||K.d?1:0)-(K.arrowleft||K.a?1:0)+G.ax;a=Math.max(-1,Math.min(1,a));p.vx=a*1.3;if(Math.abs(a)>.2)p.d=a>0?1:-1;if((K[' ']||K.w||K.arrowup||K.j||K.jj)&&p.g){p.vy=-4.4;p.g=0;snd(300)}}
else if(G.cine){p.vx=1.5;p.d=1;if(p.g&&p.x>200){p.vy=-3.6;p.g=0}}else p.vx=0;
p.x+=p.vx;if(hit(p.x-4,p.y-16,8,16)){let k=1;while(k<=8&&hit(p.x-4,p.y-16-k,8,16))k++;if(k<=8)p.y-=k;else p.x-=p.vx}
p.vy=Math.min(p.vy+.22,6);p.y+=p.vy;p.g=0;if(hit(p.x-4,p.y-16,8,16)){if(p.vy>0){while(hit(p.x-4,p.y-16,8,16))p.y--;p.g=1}else while(hit(p.x-4,p.y-16,8,16))p.y++;p.vy=0}
p.x=Math.max(4,Math.min(L.w-4,p.x));if(p.y>230&&!G.cine)p.y=40;
if(G.cine&&p.y>168){G.cine=0;G.lock=1;snd(200);cut(7,()=>say([['Герой','Буль… Стоп! Я же не умею плавать!..']],()=>{G.lock=0;bedroom()}))}
G.tr.push({x:p.x,y:p.y,d:p.d,mv:Math.abs(p.vx)>.1});if(G.tr.length>90)G.tr.shift();
if(![3,6].includes(S.ch)||L.lv!='forest'){if(L.lv=='forest'&&S.ch!=8)G.tod=(G.tod+.00018)%1}
let near=null,nd=22;L.E.forEach(e=>{if(e.t=='dino'){if(e.dead)return;if(e.rex){e.x+=e.vx;e.on&&e.on();if(e.x>L.w+60)e.dead=1;return}
if(e.k=='comp'&&S.ch==4&&Math.abs(e.x-p.x)<45)e.vx=Math.sign(e.x-p.x||1)*.9;else e.vx=Math.sign(e.vx||1)*.3;e.x+=e.vx;if(Math.abs(e.x-e.x0)>60)e.x0=e.x+(e.vx>0?-1:1)*50;e.d=e.vx>0?1:-1;e.y=L.gy?L.gy(e.x):e.y}
if(e.t=='item'&&!S.fl[e.key]&&Math.abs(e.x-p.x)<9&&Math.abs(e.y-(p.y-6))<14){if(add(e.id,1))S.fl[e.key]=1}
if(e.act&&!e.dead&&!(e.t=='tm2')){const d=Math.abs(e.x-p.x);if(d<nd&&Math.abs((e.y||150)-p.y)<30){nd=d;near=e}}});G.near=free?near:null;
if(S.fl.str&&S.ch>=7&&L.lv!='forest'&&L.lv!='lake')S.fl.str=1;
if(G.shake>0)G.shake--;if(G.t%40==0)ui()}
function act(){if(G.state!='play'||G.invOpen||G.pause)return;if(G.cs)return csx();if(G.dlg)return adv();if(G.lock||G.cine||G.fadeB)return;if(G.near&&G.near.act){G.near.act.call(G.near)}}
/* ---------- render ---------- */
function bgLv(){const lv=G.L.lv,L=G.L;
if(lv=='forest'||lv=='lake'){sky();volcano();mts(.1,'#5b4a9a',100,18,.02);falls();mts(.25,'#3d3a82',118,14,.03);[[.15,0],[.1,60]].forEach(a=>{});
const bx=[[40,126],[160,132],[420,128],[700,130],[1000,128]];bx.forEach(b=>{const x=((b[0]+G.t*.12-cam*.35)%1000+1000)%1000-80;dino('brach',x,b[1],1,1)});
ptero(80+(G.t*.4)%360-30,40+Math.sin(G.t/40)*6);ptero(200+(G.t*.3)%380-30,28);trees(.6,'#1d4a2c',44,34);trees(.8,'#14361f',60,48)}
else if(lv=='home'){X.fillStyle='#6b4a32';X.fillRect(0,0,320,180);X.fillStyle='#5a3c28';for(let x=0;x<320;x+=16)X.fillRect(x,0,1,150);R(120,30,34,40,'#142a5a');R(122,32,30,36,'#1e3c8a');X.fillStyle='#fff';for(let i=0;i<8;i++)X.fillRect(122+(i*13+G.t/8)%30,32+(i*17+G.t/6)%36,1,1);R(136,30,2,40,'#6b4a32');
R(32,100,6,50,'#4a2c17');X.fillStyle='#1f7a35';[[20,62],[28,80],[34,100]].forEach(a=>R(a[0]-0,a[1]+0,0,0,'#000'));for(let i=0;i<4;i++)R(16+i*3,70+i*12,32-i*6,14,'#1f7a35');for(let i=0;i<10;i++)R(22+(i*7)%22,74+(i*11)%40,2,2,i%2?'#f33':'#ff3');R(14,142,10,8,'#c33');R(26,144,8,6,'#36c');R(262,110,40,40,'#4a3a3a');R(268,122,28,28,'#111')}
else if(lv=='cave'){X.fillStyle='#1b1218';X.fillRect(0,0,320,180);X.fillStyle='#2c2028';for(let i=0;i<60;i++)X.fillRect((i*47)%320,(i*29)%150,4,3);R(20,128,60,8,'#6a4a2a');R(34,114,16,14,'#5a3a1a')}
else{X.fillStyle='#4a3e6a';X.fillRect(0,0,320,180);R(190,24,50,60,'#3a2a1a');const g=X.createLinearGradient(0,24,0,84);g.addColorStop(0,'#ff9a5a');g.addColorStop(1,'#ffd8a0');X.fillStyle=g;X.fillRect(194,28,42,52);R(280,50,24,60,'#3a2a50')}}
function drawE(e){const x=e.x,y=e.y,t=e.t;
if(t=='npc')man(x,y,e.d,LK[e.k],0);
if(t=='gift'){R(x-9,y-12,18,12,S.fl.opened?'#3a5ac8':'#2a7bff');R(x-9,y-12,18,3,'#9fd0ff');if(!S.fl.opened)R(x-1,y-12,2,12,'#ffd23a')}
if(t=='tm'){R(x-12,y-26,24,26,'#3a4a8a');R(x-8,y-22,16,16,'#0a1a4a');X.fillStyle=`rgba(80,200,255,${.6+Math.sin(G.t/8)*.3})`;X.beginPath();X.arc(x-cam,y-14,7,0,7);X.fill()}
if(t=='tm2'){if(e.dead){R(x-12,y-6,24,6,'#556');R(x-6,y-9,8,4,'#778')}else{R(x-12,y-24,24,24,'#3a4a8a');X.fillStyle=`rgba(80,200,255,${.6+Math.sin(G.t/8)*.3})`;X.beginPath();X.arc(x-cam,y-12,7,0,7);X.fill()}}
if(t=='chest'){const o=S.fl[e.key];R(x-7,y-9,14,9,o?'#9a6a2a':'#6a4018');R(x-7,y-9,14,3,'#8a5a22');if(!o)R(x-1,y-6,2,3,'#ffd23a')}
if(t=='item'&&!S.fl[e.key]){const b=Math.sin(G.t/12+x)*2;R(x-2,y+b-2,5,5,{wood:'#8a5a2a',berry:'#7a3ac8',crystal:'#4af',feather:'#fff'}[e.id])}
if(t=='dino'&&!e.dead)dino(e.k,x,y,e.d,1);
if(t=='fire'){R(x-8,y-3,16,3,'#4a2c17');const f=Math.sin(G.t/3)*1.5;R(x-4,y-10+f,8,7,'#ff7a1a');R(x-2,y-14+f,4,6,'#ffd23a')}
if(t=='door'&&e.k!='sign'){R(x-10,y-28,20,28,'#4a4a5a');R(x-7,y-24,14,24,'#0a0710')}
if(t=='door'&&e.k=='sign'){R(x-1,y-16,2,16,'#6a4018');R(x-7,y-20,14,7,'#a87a3a')}
if(t=='bed'){R(x-14,y-8,28,8,'#5a2a8a');R(x-14,y-10,10,4,'#ddd')}
if(t=='bed2'){R(x-30,y-12,60,12,'#2a2a8a');R(x-30,y-22,8,22,'#6a4018');R(x-22,y-18,14,6,'#ddd')}
if(t=='socks'){R(x-5,y-4,4,4,'#fff');R(x+1,y-4,4,4,'#fff');R(x-5,y-2,4,1,'#36c');R(x+1,y-2,4,1,'#36c')}
if(t=='photo'){R(x-14,y-14,28,14,'#6a4018');R(x-10,y-34,20,16,'#2a2a2a');R(x-9,y-33,18,14,'#4a8a4a')}
if(t=='edge'){}
if(e.act&&G.near==e&&S.hint){const b=Math.sin(G.t/8)*1.5;R(x-5,y-34+b-(e.t=='dino'?6:0),10,9,'#fff');X.fillStyle='#000';X.font='bold 8px monospace';X.fillText('E',x-cam-2,y-27+b-(e.t=='dino'?6:0))}}
function solids(){const lv=G.L.lv;G.L.sol.forEach(s=>{if(s[3]>150&&s[1]<5)return;if(s[2]<=4)return;const c=lv=='forest'||lv=='lake'?['#4a3320','#3fae3f']:lv=='cave'?['#3a3040','#4a4050']:['#4a3626','#7a5a3a'];if(lv=='cave'&&s[1]==0){R(s[0],0,s[2],s[3],'#2c2028');return}R(s[0],s[1],s[2],s[3],c[0]);R(s[0],s[1],s[2],3,c[1]);X.fillStyle='rgba(0,0,0,.2)';for(let i=0;i<s[2];i+=8)if(s[3]>10)X.fillRect(s[0]+i-cam,s[1]+8+(i*7)%20,3,2)})}
function draw(){X.save();if(G.state=='menu'){X.restore();return}
const p=G.p,L=G.L;cam=Math.max(0,Math.min(L.w-320,p.x-160));if(G.shake>0)X.translate((Math.random()-.5)*4,(Math.random()-.5)*4);
bgLv();solids();L.E.forEach(drawE);
const fo=S.ch>=4&&(L.lv=='forest'||L.lv=='lake');if(fo){const n=S.fl.str&&S.ch>=7?5:4,ks=['sam','lina','max','bob','str'];for(let i=0;i<n;i++){const t=G.tr[G.tr.length-1-12*(i+1)]||G.tr[0]||p;man(t.x,t.y,t.d,LK[ks[i]],t.mv)}}
man(p.x,p.y,p.d,L.lv=='bed'?LK.pj:LK.hero,Math.abs(p.vx)>.1&&p.g);
if(L.lv=='lake'){const g=X.createLinearGradient(0,140,0,180);g.addColorStop(0,'#4ac0ff');g.addColorStop(1,'#1a4ac8');X.globalAlpha=.8;X.fillStyle=g;X.fillRect(236-cam,148,100,40);X.globalAlpha=1;X.fillStyle='#fff';for(let i=0;i<12;i++)X.fillRect(240+(i*9+G.t/4)%80,150+(i*5)%20,3,1)}
const n=L.lv=='forest'||L.lv=='lake'?nf(G.tod):L.lv=='cave'?.5:0;if(n>0){X.fillStyle=`rgba(4,4,30,${.6*n})`;X.fillRect(0,0,320,180)}
X.globalCompositeOperation='lighter';L.E.filter(e=>e.t=='fire').forEach(e=>{const gx=e.x-cam,gy=e.y-8,g=X.createRadialGradient(gx,gy,2,gx,gy,70+Math.sin(G.t/4)*4);g.addColorStop(0,'rgba(255,170,60,.5)');g.addColorStop(1,'rgba(255,120,0,0)');X.fillStyle=g;X.fillRect(gx-80,gy-80,160,160)});X.globalCompositeOperation='source-over';X.restore()}
function menuScene(){G.tod=.5;cam=0;sky();volcano();mts(.1,'#5b4a9a',100,18,.02);falls();mts(.25,'#3d3a82',118,14,.03);ptero(150+(G.t*.3)%200,36);ptero(220+(G.t*.25)%100,22);
dino('brach',140,130,1,1);dino('brach',100,134,1,.7);dino('rex',300,112,-1,1);trees(.6,'#1d4a2c',44,34);trees(.8,'#14361f',60,48);
R(0,148,320,32,'#2a5a3a');R(170,146,150,34,'#3a2f4f');R(170,146,150,3,'#4a8a4a');man(225,146,-1,LK.hero,0);
X.fillStyle=`rgba(80,200,255,${.7+Math.sin(G.t/8)*.2})`;X.beginPath();X.arc(280,130,16,0,7);X.fill();X.strokeStyle='#3a4a8a';X.lineWidth=4;X.stroke();X.fillStyle='#fff';X.beginPath();X.arc(280,130,6,0,7);X.fill();R(190,142,4,4,'#fff');R(196,142,4,4,'#fff');
R(0,0,20,150,'#1a3a22')}
/* ---------- input ---------- */
let touch=matchMedia('(pointer:coarse)').matches||'ontouchstart' in window;
addEventListener('keydown',e=>{const k=e.key.toLowerCase();K[k]=1;if(G.state!='play')return;if(k=='e')act();if(k==' ')G.cs?csx():G.dlg&&adv();if(k=='tab'){e.preventDefault();togInv()}if(k=='escape')togPause();if(k>='1'&&k<='4'){G.sel=k-1;ui()}if(k==' '||k.startsWith('arrow'))e.preventDefault()});
addEventListener('keyup',e=>K[e.key.toLowerCase()]=0);
function togInv(){G.invOpen=!G.invOpen;$('inv').classList.toggle('on',G.invOpen);pick=-1;ui()}
function togPause(){if(G.invOpen)return togInv();G.pause=!G.pause;$('pause').classList.toggle('on',G.pause)}
const hold=(id,k)=>{const b=$(id);b.onpointerdown=e=>{e.preventDefault();K[k]=1};['onpointerup','onpointercancel','onpointerleave'].forEach(n=>b[n]=()=>K[k]=0)};hold('bj','j');
$('bE').onpointerdown=e=>{e.preventDefault();act()};$('bi').onpointerdown=e=>{e.preventDefault();if(G.state=='play')togInv()};
const jy=$('joy'),kn=$('kn');let jid=null;
const jm=e=>{const r=jy.getBoundingClientRect(),dx=(e.clientX-r.left-r.width/2)/(r.width/2),dy=(e.clientY-r.top-r.height/2)/(r.height/2);G.ax=Math.abs(dx)<.2?0:Math.max(-1,Math.min(1,dx*1.3));K.jj=0;K.run=Math.abs(dx)>1.15?1:0;kn.style.transform=`translate(${Math.max(-40,Math.min(40,dx*40))}%,${Math.max(-40,Math.min(40,dy*40))}%)`};
jy.onpointerdown=e=>{jid=e.pointerId;jy.setPointerCapture(jid);jm(e)};jy.onpointermove=e=>{if(e.pointerId==jid)jm(e)};
const jr=()=>{jid=null;G.ax=0;K.jj=0;K.run=0;kn.style.transform=''};jy.onpointerup=jr;jy.onpointercancel=jr;jy.addEventListener('lostpointercapture',jr);
$('bx').onclick=togInv;$('br').onclick=togPause;$('bm').onclick=()=>{G.pause=0;$('pause').classList.remove('on');toMenu()};
function toMenu(){S.x=G.p.x;sv();G.state='menu';$('menu').classList.add('on');$('tp').style.display='none';$('end').classList.remove('on');$('quest').style.display='none';$('bc').disabled=!S.started}
$('be').onclick=()=>{S=Object.assign(fresh(),{ach:S.ach,snd:S.snd,hint:S.hint,started:0});toMenu()};
$('cs').onpointerdown=csx;$('bq').onclick=()=>{sv();toast('Прогресс сохранён. Спасибо за игру!')};$('bp').onclick=()=>start(0);$('bc').onclick=()=>start(1);
const pn=i=>{['menu','set','ach'].forEach(k=>$(k).classList.remove('on'));$(i).classList.add('on')};
$('bs').onclick=()=>{setT();pn('set')};$('ba').onclick=()=>{$('al').innerHTML=ACH.map(a=>`<div style="opacity:${S.ach[a[0]]?1:.4}"><span class="am${S.ach[a[0]]?' on':''}"></span><b>${a[1]}</b> — ${a[2]}</div>`).join('');pn('ach')};
document.querySelectorAll('.bk').forEach(b=>b.onclick=()=>pn('menu'));
const setT=()=>{$('o1').textContent='Звук: '+(S.snd?'вкл':'выкл');$('o2').textContent='Подсказки и задания: '+(S.hint?'вкл':'выкл')};
$('o1').onclick=()=>{S.snd^=1;sv();setT()};$('o2').onclick=()=>{S.hint^=1;sv();setT()};$('o3').onclick=()=>{if(confirm('Удалить прогресс?')){S=Object.assign(fresh(),{ach:S.ach,snd:S.snd,hint:S.hint,started:0});sv();$('bc').disabled=1}};
$('bc').disabled=!S.started;
function rs(){W.style.setProperty('--u',W.clientWidth/320+'px')}addEventListener('resize',rs);rs();
setInterval(()=>{if(G.state=='play'){S.x=G.p.x}},3000);
let last=0,acc=0;let fa=16.7,lp=0;requestAnimationFrame(function loop(now){requestAnimationFrame(loop);const dt=now-(lp||now);lp=now;fa+=(Math.min(dt,40)-fa)*.02;acc+=Math.min(100,now-(last||now));last=now;let n=0;while(acc>=16.6){acc-=16.667;G.t++;if(G.state=='play'&&!G.pause&&!G.invOpen)upd();n++}if(n&&!((G.pause||G.invOpen)&&G.state=='play'&&now-(G.dr||0)<66)){G.dr=now;const t0=performance.now();draw();G.ms=(G.ms||3)*.97+(performance.now()-t0)*.03;if(!G.lite&&G.state=='play'&&(G.ms>9||fa>21))G.lite=1;if(G.fx&&G.fx.length>250)G.fx.splice(0,G.fx.length-250)}});
const clearKeys=()=>{for(const k in K)if(k!='run')K[k]=0;G.ax=0};addEventListener('blur',clearKeys);document.addEventListener('visibilitychange',clearKeys);
