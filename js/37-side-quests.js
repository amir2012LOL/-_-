/* ===== дополнительные задания, подсказки, бонус за добычу ===== */
(()=>{
const D=()=>S.fl.side||(S.fl.side={st:{},seen:{},sig:0});
const P={cave:['пещера',1575],deep:['шахта',690],sky:['небесный остров',250]},SIG=[150,850,1450],KIND={comp:1,tri:1,steg:1,brach:1};
let run=null,hold=0;
const SQ={
sam:{n:'Сэм',t:'Карта окрестностей',give:{torch:4,amber:1},ask:[['Сэм','Карта без пометок — просто бумажка. Загляни в пещеру, шахту и на небесный остров.'],['Сэм','Ничего тащить не надо. Только посмотреть.']],done:[['Сэм','Три новые отметки. Теперь это настоящая карта!']],
 ok:()=>Object.keys(P).every(k=>D().seen[k]),need:()=>Object.keys(P).map(k=>(D().seen[k]?'✔':'…')+P[k][0]).join(', ')},
lina:{n:'Лина',t:'Полевой дневник',give:{bandage:3,stew:1},ask:[['Лина','Мне нужны наблюдения! Подойди поближе к трём разным видам динозавров.'],['Лина','Только смотри, не дразни. Для науки они нужны довольными.']],done:[['Лина','Пушок, рога, пластины… Это лучшая страница в дневнике!']],
 ok:()=>Object.keys(D().seen).filter(k=>KIND[k]).length>=3,need:()=>'видов '+Math.min(3,Object.keys(D().seen).filter(k=>KIND[k]).length)+'/3'},
max:{n:'Макс',t:'Эхо сигнала',give:{crystal:2,torch:2},ask:[['Макс','Планшет ловит странное эхо. Три точки в лесу.'],['Макс','Встань на точку и замри на пару секунд. Стрелка покажет, куда идти.']],done:[['Макс','Три замера есть. Эхо идёт по кругу… будто кто-то уже пользовался тут машиной.']],
 ok:()=>D().sig>=3,need:()=>'точек '+D().sig+'/3'},
bob:{n:'Боб',t:'Разминка прораба',give:{steak:3},ask:[['Боб','Засиделся ты, парень. Добеги до флажка и вернись ко мне за 30 секунд.'],['Боб','Не успеешь — подойди снова, повторим.']],done:[['Боб','Успел! С такими ногами никакой рекс не страшен. Ну, почти.']],
 ok:()=>run&&run.flag&&G.t<=run.end,need:()=>!run||G.t>run.end?'поговори с Бобом, чтобы начать':(run.flag?'назад к Бобу':'к флажку')+' · '+Math.ceil((run.end-G.t)/60)+' с'}};
const open_=k=>S.ch>=4&&S.ch<8&&S.fl.q&&S.fl.q[k]==2&&D().st[k]!=2&&!(S.ch>=7&&S.fl.str&&!S.fl.council);
const active=()=>Object.keys(SQ).filter(k=>open_(k)&&D().st[k]==1);
const startRun=e=>{const x=e.x>700?e.x-450:e.x+450;run={x,flag:0,end:G.t+1800}};
function side(k,e){const q=SQ[k],d=D();e.talk=170;
 if(!d.st[k])return say(q.ask,()=>{d.st[k]=1;if(k=='bob')startRun(e);toast('📋 Доп. задание: '+q.t,3500);sv();ui()});
 if(q.ok())return say(q.done,()=>{const free=S.inv.filter(x=>!x).length;if(free<Object.keys(q.give).length)return toast('Освободи место в инвентаре и поговори снова',3500);d.st[k]=2;Object.entries(q.give).forEach(([i,n])=>add(i,n));toast('✔ '+q.t+': награда получена',3000);snd(800);sv();ui()});
 if(k=='bob'&&(!run||G.t>run.end))return say([['Боб','Ещё разок. Флажок ждёт, время пошло!']],()=>startRun(e));
 say([[q.n,'«'+q.t+'»: '+q.need()+'.']])}
const b0=window.build;window.build=lv=>{const o=b0(lv);o.E.forEach(e=>{if(e.t!='npc'||!SQ[e.k]||!e.act)return;const a=e.act;e.act=function(){return open_(this.k)?side(this.k,this):a.apply(this,arguments)}});return o};
const q0=window.Q;window.Q=()=>{const k=active()[0];return q0()+(k?' · ★ '+SQ[k].t+': '+SQ[k].need():'')};
const npc=k=>G.L.E.find(e=>e.t=='npc'&&e.k==k);
function target(){const k=active()[0];if(!k)return null;const d=D(),lv=G.L.lv,q=SQ[k];
 if(q.ok()){const n=npc(k);return n?{x:n.x,t:q.n}:null}
 if(lv!='forest')return null;
 if(k=='sam'){const c=Object.keys(P).filter(i=>!d.seen[i]).sort((a,b)=>Math.abs(P[a][1]-G.p.x)-Math.abs(P[b][1]-G.p.x))[0];return c?{x:P[c][1],t:P[c][0]}:null}
 if(k=='lina'){const c=G.L.E.filter(e=>e.t=='dino'&&KIND[e.k]&&!e.dead&&!d.seen[e.k]).sort((a,b)=>Math.abs(a.x-G.p.x)-Math.abs(b.x-G.p.x))[0];return c?{x:c.x,t:'динозавр'}:null}
 if(k=='max')return d.sig<3?{x:SIG[d.sig],t:'сигнал'}:null;
 if(run&&G.t<=run.end){if(!run.flag)return{x:run.x,t:'флажок',flag:1};const n=npc('bob');return n?{x:n.x,t:'Боб'}:null}
 const n=npc('bob');return n?{x:n.x,t:'Боб'}:null}
let n=0;const u0=window.upd;window.upd=function(){u0();if(G.state!='play'||!G.L||G.dlg||G.lock||G.fadeB)return;
 const d=D(),a=active();if(!a.length)return;const lv=G.L.lv,x=G.p.x;
 if(a.includes('sam')&&P[lv])d.seen[lv]=1;
 if(a.includes('lina'))G.L.E.forEach(e=>{if(e.t=='dino'&&KIND[e.k]&&!e.dead&&!d.seen[e.k]&&Math.abs(e.x-x)<55&&Math.abs(e.y-G.p.y)<50){d.seen[e.k]=1;snd(700);toast('📝 Новая запись в дневнике')}});
 if(a.includes('max')&&lv=='forest'&&d.sig<3){hold=Math.abs(SIG[d.sig]-x)<14&&!G.p.vx?hold+1:0;if(hold>90){hold=0;d.sig++;snd(800);toast('📡 Замер '+d.sig+'/3')}}
 if(run&&!run.flag&&lv=='forest'&&G.t<=run.end&&Math.abs(run.x-x)<12){run.flag=1;snd(700);toast('🚩 Теперь назад!')}
 if(run&&G.t<=run.end&&++n%60==0)ui()};
const w0=window.draw;window.draw=function(){w0.apply(this,arguments);if(G.state!='play'||!G.L||G.dlg)return;X.save();X.setTransform(2,0,0,2,0,0);X.textAlign='center';X.font='bold 7px sans-serif';
 const txt=(t,x,y,c)=>{X.lineWidth=2.5;X.strokeStyle='#1c1020';X.strokeText(t,x,y);X.fillStyle=c;X.fillText(t,x,y)};
 G.L.E.forEach(e=>{if(e.t=='npc'&&SQ[e.k]&&open_(e.k)&&(!D().st[e.k]||SQ[e.k].ok()))txt('★',e.x-cam,e.y-42+Math.sin(G.t/10)*2,'#ffd23a')});
 const g=S.hint&&target();if(g){const dx=g.x-G.p.x,sx=g.x-cam;
  if(g.flag&&sx>-10&&sx<330){X.fillStyle='#6a4220';X.fillRect(sx,G.p.y-22,2,22);X.fillStyle='#ff5a4a';X.fillRect(sx+2,G.p.y-22,10,7)}
  const px=Math.max(34,Math.min(286,G.p.x-cam));txt(Math.abs(dx)<20?'▼ здесь':dx<0?'◀ '+g.t:g.t+' ▶',px,Math.max(20,G.p.y-46),'#ffe9a8')}
 X.restore()};
const HINT={1:'Подойди к дяде и нажми E. Потом открой подарок под ёлкой.',2:'Выбери планшет в нижней панели и нажми ⚔.',3:'Познакомься со всеми четырьмя, потом ляг в спальник слева.',4:'Возьми меч и добудь 3 куска мяса. Мясо жарят на костре.',7:'Выполни задания спутников и заверши дела в лагере.'};
function list(){const d=D(),a=Object.keys(SQ).map(k=>(d.st[k]==2?'✔ ':d.st[k]==1?'★ ':'… ')+SQ[k].n+': '+SQ[k].t+(d.st[k]==1?' ('+SQ[k].need()+')':d.st[k]?'':S.fl.q&&S.fl.q[k]==2?' (поговори)':' (после основного)'));return '💡 '+(HINT[S.ch]||Q())+'<br><br><small>'+a.join('<br>')+'</small>'}
const pn=document.querySelector('#pause .pn'),b=document.createElement('button');b.id='bhint';b.textContent='💡 Подсказка';b.onclick=()=>toast(list(),7000);pn.insertBefore(b,pn.children[1]);pn.style.touchAction='pan-y';
/* каждая третья добыча приносит бонус */
const t0=window.toast;window.toast=function(t,ms){const w=String(t).startsWith('Дерево срублено'),s=String(t).startsWith('Камень добыт');if(w||s){S.fl.combo=(S.fl.combo||0)+1;if(S.fl.combo%3==0&&add(w?'wood':'stone',2))t+='<br>★ Удачный удар: ещё +2!';else t+='<br><small>до бонуса: '+(3-S.fl.combo%3)+'</small>'}return t0.call(this,t,ms)};
window.SIDE={SQ,D};
})();
