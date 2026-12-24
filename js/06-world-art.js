(function(){
const Rr=(x,c,a,b,w,h)=>{x.fillStyle=c;x.fillRect(a,b,w,h)},rn=s=>()=>(s=(s*16807)%2147483647)/2147483647,
el=(x,c,a,b,rx,ry)=>{x.fillStyle=c;x.beginPath();x.ellipse(a,b,rx,ry,0,0,7);x.fill()},
po=(x,c,p)=>{x.fillStyle=c;x.beginPath();p.forEach((q,i)=>i?x.lineTo(q[0],q[1]):x.moveTo(q[0],q[1]));x.fill()};
function crisp(c){const x=c.getContext('2d'),w=c.width,h=c.height,d=x.getImageData(0,0,w,h),a=d.data;for(let i=3;i<a.length;i+=4)a[i]=a[i]>120?255:0;const b=new Uint8ClampedArray(a);for(let y=0;y<h;y++)for(let q=0;q<w;q++){const i=(y*w+q)*4;if(!a[i+3]&&((q>0&&a[i-1])||(q<w-1&&a[i+7])||(y>0&&a[i-w*4+3])||(y<h-1&&a[i+w*4+3]))){b[i]=36;b[i+1]=22;b[i+2]=32;b[i+3]=255}}d.data.set(b);x.putImageData(d,0,0)}
const SPC={},cv=(k,w,h,fn,cr)=>{if(SPC[k])return SPC[k];const c=document.createElement('canvas');c.width=w;c.height=h;fn(c.getContext('2d'));if(cr)crisp(c);return SPC[k]=c};
window.blit=bl;function bl(c,x,y,d,s=1){const w=c.width*.5*s,h=c.height*.5*s;X.save();X.translate(Math.round((x-cam)*2)/2,Math.round(y*2)/2);if(d<0)X.scale(-1,1);X.drawImage(c,-w/2,-h,w,h);X.restore()}
/* ---------- items ---------- */
Object.assign(IT,{stone:['🪨','Камень'],fiber:['🌿','Волокна'],seed:['🌱','Семена пшеницы'],wheat:['🌾','Пшеница'],steak:['🥩','Жареное мясо'],bread:['🍞','Хлеб'],torch:['🔥','Факел'],axe:['🪓','Топор'],pick:['⛏','Кирка'],hoe:['🌿','Мотыга'],shovel:['🥄','Лопата'],sword:['🗡','Меч'],bucket:['🪣','Ведро'],bucketw:['🪣','Ведро с водой'],tablet:['📱','Планшет — машина времени'],tablet_b:['📱','Сломанный планшет'],spear:['🔱','Копьё'],glaive:['🪓','Секира'],bandage:['🩹','Бинт']});
const NM=id=>IT[id]?IT[id][1]:id;
const DESC={wood:'Материал для крафта и костра',stone:'Материал для инструментов',fiber:'Нужны для рукояток и верёвок',seed:'Посади на влажную вспаханную землю',wheat:'Урожай. Из 3 штук — хлеб',meat:'Пожарь на костре (E)',steak:'Съедобно (Использовать)',bread:'Съедобно (Использовать)',torch:'В руке светит. Незаменим в темноте',axe:'Рубит деревья: 5 ударов',pick:'Добывает камень: 4 удара',hoe:'Вспахивает траву в грядку',shovel:'Убирает грядку, возвращая семена',sword:'Охота: 5–6 ударов (кнопка ⚔ / F)',spear:'Длинное копьё: бьёт издалека. Урон 2.6',glaive:'Тяжёлая секира: самый сильный удар, но медленная. Урон 3.4',bandage:'Лечит: нажми ⚔ / F, чтобы перевязать себя (+3 сердца) или человека рядом',bucket:'Набери воды у пруда или озера',bucketw:'Полей грядку — земля станет влажной',tablet:'Машина времени. Нажми ⚔/F, чтобы запустить',tablet_b:'Сбой… экран только мерцает',berry:'Съедобные ягоды',crystal:'Красивый кристалл',feather:'Перо птерозавра'};
const hd=x=>{for(let i=0;i<10;i++)Rr(x,i%2?'#7a4a1c':'#9a6a2c',2+i,12-i,2,2)},mt='#c8ccd8',md='#8a90a0';
const DR={wood:x=>{Rr(x,'#5a3010',1,6,14,8);Rr(x,'#8a5a2a',1,6,14,6);Rr(x,'#c89a5a',1,6,3,8);Rr(x,'#d8b070',2,8,1,3);Rr(x,'#6a4018',6,8,7,1);Rr(x,'#6a4018',5,11,8,1)},
stone:x=>{Rr(x,'#5a5a68',3,5,10,9);Rr(x,'#8a8a98',3,5,10,3);Rr(x,'#b0b0c0',4,5,3,2);Rr(x,'#4a4a58',9,10,4,4);Rr(x,'#6a6a78',5,3,6,3)},
fiber:x=>{for(let i=0;i<5;i++)Rr(x,i%2?'#4aa03a':'#7ad85a',3+i*2,3+i%3,2,11-i%3);Rr(x,'#c8b060',2,12,12,2)},
seed:x=>{[[3,8],[8,4],[9,10]].forEach(a=>{Rr(x,'#e8c060',a[0],a[1],3,4);Rr(x,'#9a7020',a[0]+1,a[1]+1,1,2)})},
wheat:x=>{for(let i=0;i<3;i++){Rr(x,'#6a8a2a',4+i*4,8,1,7);Rr(x,'#e8b830',3+i*4,2,3,7);Rr(x,'#fff0a0',3+i*4,2,1,5)}},
meat:x=>{Rr(x,'#c83a3a',3,3,9,8);Rr(x,'#f08a8a',4,4,5,3);Rr(x,'#8a2020',3,9,9,2);Rr(x,'#eee',10,10,4,2);Rr(x,'#fff',13,9,2,5)},
steak:x=>{Rr(x,'#7a4020',3,3,9,8);Rr(x,'#b8703a',4,4,5,3);Rr(x,'#5a2c14',3,9,9,2);Rr(x,'#eee',10,10,4,2);Rr(x,'#fff',13,9,2,5)},
bread:x=>{Rr(x,'#a8682a',2,6,12,7);Rr(x,'#e8a850',3,6,10,3);Rr(x,'#c8883a',3,9,10,3);Rr(x,'#a8682a',5,7,1,2);Rr(x,'#a8682a',9,7,1,2)},
torch:x=>{Rr(x,'#7a4a1c',7,6,3,9);Rr(x,'#c8501a',6,2,5,5);Rr(x,'#ff8a1a',6,1,5,5);Rr(x,'#ffd23a',7,2,3,4)},
axe:x=>{hd(x);Rr(x,mt,8,1,6,5);Rr(x,md,8,5,6,1);Rr(x,'#fff',9,2,3,1)},
pick:x=>{hd(x);Rr(x,mt,5,2,9,2);Rr(x,mt,12,3,2,4);Rr(x,mt,4,3,2,3);Rr(x,md,5,3,9,1)},
hoe:x=>{hd(x);Rr(x,mt,8,1,7,2);Rr(x,mt,8,1,2,6);Rr(x,md,8,5,2,1)},
shovel:x=>{hd(x);Rr(x,mt,10,0,5,7);Rr(x,md,10,6,5,1);Rr(x,'#fff',11,1,1,4)},
sword:x=>{for(let i=0;i<9;i++){Rr(x,'#e0e8f4',5+i,9-i,2,2);Rr(x,md,5+i,10-i,1,1)}Rr(x,'#8a5a2a',3,9,6,2);Rr(x,'#8a5a2a',2,12,2,3);Rr(x,'#ffd23a',3,10,4,1)},
bucket:x=>{Rr(x,'#6a6a78',3,6,10,8);Rr(x,'#b0b0c0',3,6,10,2);Rr(x,'#4a4a58',3,13,10,1);Rr(x,'#8a8a98',2,3,1,4);Rr(x,'#8a8a98',13,3,1,4);Rr(x,'#8a8a98',2,3,12,1)},
bucketw:x=>{DR.bucket(x);Rr(x,'#3aa0ff',4,6,8,2);Rr(x,'#9ad8ff',5,6,3,1)},
tablet:x=>{Rr(x,'#14141e',3,1,10,14);Rr(x,'#2a9aff',4,2,8,11);Rr(x,'#9ae0ff',5,3,6,2);Rr(x,'#fff',7,6,2,3);Rr(x,'#fff',6,6,4,1);Rr(x,'#fff',6,8,4,1)},
tablet_b:x=>{Rr(x,'#14141e',3,1,10,14);Rr(x,'#3a3a48',4,2,8,11);Rr(x,'#e84a4a',5,3,1,5);Rr(x,'#e84a4a',6,7,2,1);Rr(x,'#e84a4a',8,8,3,1);Rr(x,'#e84a4a',9,4,1,4)},
berry:x=>{[[4,6],[8,4],[7,9]].forEach(a=>{el(x,'#6a2ac8',a[0]+2,a[1]+2,2.5,2.5);Rr(x,'#c8a0ff',a[0]+1,a[1],1,1)});Rr(x,'#3a9a3a',7,2,3,2)},
crystal:x=>{po(x,'#4acaff',[[8,1],[13,7],[8,15],[3,7]]);po(x,'#b8f0ff',[[8,1],[10,7],[8,15]]);Rr(x,'#fff',7,4,1,2)},
feather:x=>{po(x,'#f0f0f8',[[13,1],[14,8],[5,14],[3,13],[7,6]]);Rr(x,'#c8c8d8',4,13,5,1)},
sock:x=>{Rr(x,'#fff',5,1,5,9);Rr(x,'#fff',5,8,9,5);Rr(x,'#3a5ad8',5,3,5,2);Rr(x,'#3a5ad8',5,7,5,2)}};
const ICO={};function icoCv(id){if(ICO[id])return ICO[id];const c=document.createElement('canvas');c.width=c.height=32;const g=c.getContext('2d');if(window.IC2&&IC2[id])IC2[id](g);else{g.scale(2,2);(DR[id]||DR.berry)(g);g.setTransform(1,0,0,1,0,0)}const m=g.getImageData(0,0,32,32),q=m.data,o=q.slice();for(let i=0;i<q.length;i+=4){const x=i/4%32,y=i/128|0;if(o[i+3]>99){const n=((x*7+y*13)%5-2)*6;q[i]+=n;q[i+1]+=n;q[i+2]+=n}else if([x>0&&-4,x<31&&4,y>0&&-128,y<31&&128].some(d=>d&&o[i+d+3]>99))q.set([20,12,12,255],i)}g.putImageData(m,0,0);return ICO[id]=c}
const icoURL=id=>{const c=icoCv(id);return c._u||(c._u=c.toDataURL())};
window.icoURL=icoURL;window.DR=DR;window.DESC=DESC;
window.ico=id=>icoCv(id);const heldId=()=>{const s=S.inv[G.sel];return s?s.id:null};
function gyOf(L,x){let b=999;L.sol.forEach(s=>{if(s[3]>=8&&x>=s[0]&&x<s[0]+s[2]&&s[1]>30&&s[1]<b)b=s[1]});return b==999?150:b}
const NMS={sam:'Сергей, 35 лет',lina:'Алина, 22 года',max:'Денис, 28 лет',bob:'Борис, 50 лет',str:'Игнат, 40 лет'},GK=['sam','lina','max','bob'];
/* ---------- state / save ---------- */
const fresh2=()=>({ch:1,inv:Array(20).fill(null),fl:{},lv:'home',x:110,rec:{},world:{cut:{},hp:{},plots:[]},ach:{},snd:1,hint:1,started:0});
let SV='ls2',SB='ls2b';const SM='ls2m',hs=s=>{let h=5381;for(let i=0;i<s.length;i++)h=((h<<5)+h+s.charCodeAt(i))|0;return h};
const snap=()=>({ch:S.ch,inv:S.inv,fl:S.fl,lv:S.lv,x:G.p.x,y:G.p.y,sel:G.sel,rec:S.rec,world:S.world,tod:G.tod,ach:S.ach,ver:2});
let SC='ls2c',ST='ls2t';
/* у каждой версии игры свой слот; прежнее сохранение остаётся у версии с пасхалками */
window.setSlot=m=>{const x=m=='egg'?'':'_'+m;SV='ls2'+x;SB='ls2b'+x;SC='ls2c'+x;ST='ls2t'+x};window.hasSave=()=>hasSave();
const gs=k=>{try{return localStorage.getItem(k)}catch(e){return null}},ss=(k,v)=>{try{localStorage.setItem(k,v);return localStorage.getItem(k)===v}catch(e){return false}},rmS=()=>[SV,SB,SC].forEach(k=>{try{localStorage.removeItem(k)}catch(e){}});
const parse=raw=>{try{const r=JSON.parse(raw);if(!r||r.v!=2||hs(r.js)!==r.s)return null;const d=JSON.parse(r.js);return d&&Array.isArray(d.inv)&&d.fl&&typeof d.lv=='string'&&d.ch>=1?d:null}catch(e){return null}};
const rd=k=>parse(gs(k)),loadSave=()=>rd(SV)||rd(SB)||rd(SC),hasSave=()=>!!loadSave(),best=()=>[SV,SB,SC].map(gs).find(parse);
let cpT=0,errT=0;
window.save=function(m){if(!S.started||G.state!='play'&&!m)return false;try{const js=JSON.stringify(snap()),rec=JSON.stringify({v:2,s:hs(js),js}),prev=gs(SV);
/* в резерв идёт только целая копия, повреждённая его не затрёт */
if(parse(prev)){ss(SB,prev);if(Date.now()-cpT>300000&&ss(SC,prev))cpT=Date.now()}
if(!ss(SV,rec)){if(parse(prev))ss(SV,prev);throw 1}
ss(SM,JSON.stringify({ach:S.ach,snd:S.snd,hint:S.hint}));if(m)toast('💾 Игра сохранена');return true}catch(e){if(m||Date.now()-errT>60000){errT=Date.now();toast('⚠ Не удалось сохранить игру. Скачайте копию в настройках',4000)}return false}};
/* перед удалением или заменой прогресс уходит в архив */
const archive=()=>{const raw=best();if(!raw)return true;const old=rd(ST);if(old&&old.ch>1&&parse(raw).ch<=1)return true;return ss(ST,raw)};
const wipe=()=>{if(!archive()){toast('Нет места для архива — прогресс не удалён',4000);return false}rmS();return true};
/* автосохранение при изменении инвентаря, заданий и мира */
let lastKey='';setInterval(()=>{if(G.state!='play'||!S.started||!G.L||G.dlg||G.lock||G.fadeB||G.cine)return;const key=JSON.stringify([S.ch,S.inv,S.fl,S.lv,S.rec,S.world],(k,v)=>k=='clk'||k=='t'||k=='g'||k=='tm'||k=='fuel'?undefined:v);if(key!==lastKey&&save())lastKey=key},3000);
addEventListener('pagehide',()=>save());document.addEventListener('visibilitychange',()=>{if(document.hidden)save()});
{let m=null;try{m=JSON.parse(localStorage.getItem(SM))}catch(e){}S=Object.assign(fresh2(),m||{})}
window.toMenu=function(){save();G.state='menu';$('menu').classList.add('on');$('tp').style.display='none';$('end').classList.remove('on');$('quest').style.display='none';$('bc').disabled=!hasSave()};
$('bc').disabled=!hasSave();$('bp').textContent='Новая игра';
$('be').onclick=()=>{wipe();const a=S.ach;S=Object.assign(fresh2(),{ach:a});toMenu()};
$('o3').onclick=()=>{if(!(Date.now()-(window._dc||0)<4000)){window._dc=Date.now();toast('Нажми ещё раз, чтобы удалить сохранение',4000)}else if(wipe()){window._dc=0;$('bc').disabled=1;toast('Сохранение удалено. Его можно вернуть в настройках',4000)}};
{const pn=$('pause').querySelector('.pn'),b=document.createElement('button');b.id='bsv';b.textContent='Сохранить игру';b.onclick=()=>save(1);pn.insertBefore(b,pn.children[1])}
window.start=function(cont){let d=null;if(cont){d=loadSave();if(!d)return toast('Сохранение не найдено')}else if(hasSave()&&!(Date.now()-(window._nc||0)<4000)){window._nc=Date.now();return toast('Сохранение будет заменено. Нажми «Новая игра» ещё раз',4000)}
if(!cont&&hasSave()&&!wipe())return;
$('menu').classList.remove('on');const a=S.ach,sn=S.snd,hi=S.hint;S=Object.assign(fresh2(),{ach:a,snd:sn,hint:hi,started:1});
if(d){const inv=(d.inv||[]).map(s=>s&&s.id=='tm'?{id:'tablet',n:1}:s);while(inv.length<20)inv.push(null);Object.assign(S,{ch:d.ch,inv,fl:d.fl||{},lv:d.lv,rec:d.rec||{},world:Object.assign({cut:{},hp:{},plots:[]},d.world||{})});Object.assign(S.ach,d.ach||{});G.sel=Math.min(8,d.sel||0)}else G.sel=0;
G.state='play';G.cine=0;G.lock=0;G.dlg=null;showD();G.fx=[];G.cd=0;G.swing=0;G.kb=0;$('tp').style.display=touch?'block':'none';
if(d&&d.lv=='world'){S.lv='forest';d.x=130;d.y=50}S.inv=S.inv.map(q=>q&&IT[q.id]?q:null);go(S.lv,d?d.x:110);if(d){G.p.y=d.lv=='world'?d.y||50:Math.min(d.y||50,140);if(d.tod!=null)G.tod=d.tod;toast('Игра загружена')}else{unlock('first');cut(1,()=>toast('Поговори с дядей Виталей (E)'))}ui()};
/* ---------- копии сохранения ---------- */
{const pn=$('set').querySelector('.pn'),back=pn.querySelector('.bk'),add_=(t,f)=>{const b=document.createElement('button');b.textContent=t;b.onclick=f;pn.insertBefore(b,back)};
pn.style.touchAction='pan-y';
const put=raw=>{if(!archive()||!ss(SV,raw))return toast('Не удалось записать сохранение');[SB,SC].forEach(k=>{try{localStorage.removeItem(k)}catch(e){}});const d=parse(raw);Object.assign(S.ach,d.ach||{});ss(SM,JSON.stringify({ach:S.ach,snd:S.snd,hint:S.hint}));$('bc').disabled=0;toast('Прогресс восстановлен. Нажми «Продолжить»',4000)};
let ut=0;add_('Вернуть прошлый прогресс',()=>{const raw=gs(ST);if(!parse(raw))return toast('Архив пуст');if(Date.now()-ut>4000){ut=Date.now();return toast('Нажми ещё раз: глава '+parse(raw).ch+' заменит текущую',4000)}ut=0;put(raw)});
add_('Скачать копию сохранения',()=>{const raw=best();if(!raw)return toast('Сохранения пока нет');const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([raw],{type:'application/json'}));a.download='noski-save.json';document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),5000);toast('Копия отправлена в загрузки')});
const fi=document.createElement('input');fi.type='file';fi.id='imp';fi.accept='.json,application/json';fi.style.display='none';document.body.appendChild(fi);
fi.onchange=()=>{const file=fi.files[0];fi.value='';if(!file)return;file.text().then(raw=>parse(raw)?put(raw):toast('Файл повреждён или это не сохранение',4000))};
add_('Загрузить копию из файла',()=>fi.click())}
/* ---------- UI: hotbar, inventory, crafting ---------- */
{const s=document.createElement('style');s.textContent='.sl img{width:78%;image-rendering:pixelated}.ip{display:flex;gap:.8em;max-height:82%;max-width:96%;overflow:auto;background:#150f3cee;border:.2em solid #6b5cff;border-radius:.6em;padding:.6em;align-items:flex-start}#ig2{display:grid;grid-template-columns:repeat(5,auto);gap:.2em}.sl.m{border-color:#4af;background:#243a7acc}#inf{min-height:3.2em;font-size:.8em;margin:.3em 0;max-width:15em}#ia button,.cr button{font-size:.75em;padding:.2em .5em;margin:.1em}#cl{display:flex;flex-direction:column;gap:.25em;font-size:.72em}.cr{display:flex;align-items:center;gap:.4em;background:#0006;padding:.2em .4em;border-radius:.3em}.cr img{width:2em;image-rendering:pixelated}.ok{color:#8f8}.no{color:#f88}#hot{pointer-events:auto}';document.head.appendChild(s)}
$('inv').innerHTML='<div class="ip"><div><b>Инвентарь (Tab)</b><div id="ig2"></div><div id="inf"></div><div id="ia"></div></div><div><b>Крафт</b><div id="cl"></div></div></div><button id="bx2">Закрыть</button>';
const REC=[['axe','Топор',{wood:3,stone:2,fiber:2},1],['pick','Кирка',{wood:3,stone:3,fiber:2},1],['hoe','Мотыга',{wood:2,stone:2,fiber:1},1],['shovel','Лопата',{wood:2,stone:1,fiber:1},1],['sword','Меч',{wood:2,stone:4,fiber:2},1],['torch','Факел ×2',{wood:1,fiber:1},2],['bucket','Ведро',{wood:2,stone:3},1],['bread','Хлеб',{wheat:3},1]];
let mv=null;
const canAdd=id=>S.inv.some(s=>s&&s.id==id)||S.inv.includes(null),can=r=>Object.entries(r[2]).every(([k,v])=>cnt(k)>=v)&&canAdd(r[0]);
const slotH=(i,c)=>{const s=S.inv[i];return `<div class="sl ${c}" data-i="${i}">${s?`<img src="${icoURL(s.id)}"><b>${s.n>1?s.n:''}</b>`:''}</div>`};
window.ui=function(){const q=$('quest');q.style.display=S.hint&&G.state=='play'?'block':'none';q.textContent='Гл.'+S.ch+' · '+Q();$('hot').innerHTML=[0,1,2,3,4].map(i=>slotH(i,i==G.sel?'s':'')).join('');if(G.invOpen)renderInv()};
function renderInv(){let h='';for(let i=0;i<20;i++)h+=slotH(i,(i<5&&i==G.sel?'s ':'')+(i===mv?'m':''));$('ig2').innerHTML=h;const s=mv!=null&&S.inv[mv];
$('inf').innerHTML=s?`<b>${NM(s.id)}</b> ×${s.n}<br><small>${DESC[s.id]||''}</small>`:'Нажми на ячейку, затем на другую — поменять местами. Первые 5 ячеек — панель быстрого доступа.';
$('ia').innerHTML=s?'<button data-a="hold">В руки</button><button data-a="use">Использовать</button><button data-a="d1">Выбросить 1</button><button data-a="da">Выбросить всё</button>':'';
$('cl').innerHTML=REC.map((r,i)=>`<div class="cr"><img src="${icoURL(r[0])}"><div><b>${r[1]}</b><br>${Object.entries(r[2]).map(([k,v])=>`<span class="${cnt(k)>=v?'ok':'no'}">${NM(k)} ${cnt(k)}/${v}</span>`).join(', ')}</div><button data-c="${i}" ${can(r)?'':'disabled'}>Создать</button></div>`).join('')}
function eat(i){const s=S.inv[i];if(!s)return;if(window.FOOD[s.id]){const fid=s.id;if(!--s.n)S.inv[i]=null;window.feed(fid);snd(500);ui();sv()}else if(s.id=='wheat'||s.id=='meat')toast(s.id=='meat'?'Сырое мясо лучше пожарить на костре':'Сырую пшеницу не съесть — испеки хлеб');else{if(i<5)G.sel=i;else{[S.inv[G.sel],S.inv[i]]=[S.inv[i],S.inv[G.sel]]}if(G.invOpen)togInv();toast('В руках: '+NM(heldId())+'. Нажми ⚔ / F')}ui()}
function drop(i,all){const s=S.inv[i];if(!s)return;const n=all?s.n:1;s.n-=n;if(s.n<=0)S.inv[i]=null;G.L.E.push({t:'drop',id:s.id,n,x:G.p.x+G.p.d*12,y:G.p.y-4,tm:90});ui();sv()}
$('inv').onclick=e=>{const sl=e.target.closest('#ig2 .sl'),a=e.target.closest('[data-a]'),c=e.target.closest('[data-c]');
if(e.target.id=='bx2')return togInv();
if(sl){const i=+sl.dataset.i;if(mv===null||mv==i)mv=mv==i?null:i;else{[S.inv[mv],S.inv[i]]=[S.inv[i],S.inv[mv]];mv=i;sv()}ui();return}
if(a&&mv!=null){const k=a.dataset.a;if(k=='hold'){if(mv<5)G.sel=mv;else{[S.inv[G.sel],S.inv[mv]]=[S.inv[mv],S.inv[G.sel]];mv=G.sel}}if(k=='use')return eat(mv);if(k=='d1')drop(mv,0);if(k=='da')drop(mv,1);if(!S.inv[mv])mv=null;ui();sv()}
if(c){const r=REC[+c.dataset.c];if(!can(r))return toast('Не хватает ресурсов');Object.entries(r[2]).forEach(([k,v])=>take(k,v));add(r[0],r[3]);S.rec[r[0]]=1;toast('Создано: '+r[1]);snd(600);ui();sv()}};
$('hot').onpointerdown=e=>{const d=e.target.closest('.sl');if(d){G.sel=+d.dataset.i;ui();toast(heldId()?NM(heldId()):'Руки свободны',900)}};
const ad0=window.add;window.add=function(id,n){const r=ad0(id,n);sv();return r};
/* ---------- quests ---------- */
window.Q=function(){const f=S.fl,c=S.ch;if(c==1)return f.talked?'Открой подарок под ёлкой (E)':'Поговори с дядей Виталей (E)';if(c==2)return 'Выбери планшет в панели и нажми ⚔ / F — запуск';
if(c==3)return S.lv=='cave'?(f.n0&&f.n1&&f.n2&&f.n3?'Ложись спать на свой спальник (E)':'Познакомься со всеми четырьмя (E)'):'Найди пещеру: поднимись на скалу справа → (факел — в панели)';
if(c==4)return Mt()>=3?'Вернись в пещеру и приготовь мясо на костре (E)':'Охота: меч в руки, бей зверя кнопкой ⚔ / F ('+Mt()+'/3 мяса)';
if(c==5)return 'Исследуй лес — иди на запад ←';if(c==6)return '…';if(c==7)return 'Тропа к озеру — в западной части леса ←';return 'Осмотрись в комнате (E)'};
/* ---------- build ---------- */
function mkNPC(k,i,x,lo,hi,L,bed){const e={t:'npc',k,i,x,y:gyOf(L,x),d:1,mode:'idle',tm:60+Math.random()*200,lo,hi,bed,n:NMS[k],act(){this.talk=170;if(this.k=='str')say([['Незнакомец','Спасибо, что приняли меня. С вами я наконец не одинок.'],['Незнакомец','Мы ещё найдём способ вернуться — или построим здесь свой дом.']]);else cave(this.i)}};return e}
function fireAct(e){if(S.ch==4&&Mt()>=3)return cook();if(cnt('wood')>0){take('wood',1);e.fuel=Math.min((e.fuel||0)+1500,4500);e.lit=1;toast('Вы подбросили дров в костёр');return ui()}
if(cnt('meat')>0){take('meat',1);give('steak',1);return toast('Мясо пожарено: жареное мясо +1')}toast(e.lit?'Нужны дрова, чтобы поддерживать огонь, или мясо для готовки.':'Костёр погас. Подбрось дров, чтобы разжечь.')}
function sleepAct(){const f=S.fl;if(S.ch==3){if(f.n0&&f.n1&&f.n2&&f.n3)say([['Боб','Уже поздно. Ложись, завтра рано вставать — нужна еда.'],['Герой','Спасибо вам. Не думал, что в таком месте найду друзей.'],['Лина','Спокойной ночи, Максим.']],()=>fade(()=>{chap(4);go('cave',200);G.tod=.02;add('sword');const i=S.inv.findIndex(s=>s&&s.id=='sword');if(i<5&&i>=0)G.sel=i;ui();
say([['','Утро. Максим просыпается от запаха дыма и тихих голосов.'],['Боб','Доброе утро, соня! Пора на охоту. Держи — это твой меч.'],['Герой','Спасибо, Борис! А как им пользоваться?'],['Боб','Выбери меч в панели и жми ⚔ или F рядом со зверем. Компсогната свалишь за пять ударов, трицератопса — за шесть.'],['Макс','Только не лезь к трицератопсу без нужды — он бодается.'],['Лина','Нам нужно три куска мяса. Возвращайся к костру — приготовим вместе.']])}));else say([['','Сначала познакомься со всеми четырьмя.']])}else say([['Герой','Я хорошо выспался.']])}
function newCave(){const o={lv:'cave',E:[],sol:[],w:480},E=o.E,f=S.fl;for(let i=0;i<30;i++){o.sol.push([i*16,0,16,16+((i*37)%11)]);const y=148+((i*29)%7>4?2:0)-(i>=19&&i<=23?3:0);o.sol.push([i*16,y,16,180-y])}
o.sol.push([330,116,72,6]);o.gy=x=>gyOf(o,x);const g=x=>o.gy(x);
E.push({t:'fire',x:250,y:g(250),fuel:3000,lit:1,act(){fireAct(this)}});
for(let i=0;i<5;i++)E.push({t:'bed',x:40+i*32,y:g(40+i*32),own:i,col:['#a8483a','#4a6aa8','#4aa86a','#c8a04a','#8a4aa8'][i],act:i==4?sleepAct:null});
E.push({t:'chest',x:365,y:116,key:'cc0',c:['torch','fiber'],act(){const e=this;if(f[e.key])return say([['','Ящик пуст.']]);f[e.key]=1;e.c.forEach(k=>add(k,2));say([['','Общие запасы группы: факелы ×2 и волокна ×2.']])}});
[['wood',300],['stone',312],['wood',150],['fiber',420]].forEach((a,i)=>E.push({t:'item',id:a[0],x:a[1],y:g(a[1])-5,key:'cv'+i}));
E.push({t:'door',k:'cave2',x:462,y:g(462),act(){fade(()=>go('forest',1570))}});
if(S.ch>=3){GK.forEach((k,i)=>{const e=mkNPC(k,i,S.ch==3?250+(i-1.5)*20:60+i*90,24,440,o,40+i*32);if(S.ch==3){e.mode='sit';e.tm=1e9;e.d=e.x<250?1:-1}E.push(e)});if(S.fl.str&&S.ch>=7)E.push(mkNPC('str',4,300,24,440,o,null))}
return o}
function addGroup(o,cx,rng){GK.forEach((k,i)=>o.E.push(mkNPC(k,i,cx+(i-1.5)*14,cx-rng,cx+rng,o,null)));if(S.fl.str&&S.ch>=7)o.E.push(mkNPC('str',4,cx+30,cx-rng,cx+rng,o,null))}
const b1=window.build;
window.build=function(lv){if(lv=='cave')return newCave();const o=b1(lv),f=S.fl,Wd=S.world;
if(lv=='home')o.E=o.E.filter(e=>e.t!='tm');
if(lv=='forest'){o.gy=x=>gyOf(o,x);const gy=o.gy;o.E=o.E.filter(e=>e.t=='chest'||e.k=='sign'||e.t=='npc'||e.t=='tm2');
for(let i=0;i<13;i++){const y=136-i*4;o.sol.push([1380+i*12,y,12,180-y])}o.sol.push([1536,84,64,96]);
o.E.push({t:'door',k:'cave',x:1580,y:84,act(){fade(()=>{go('cave',430);if(S.ch==3){unlock('cave');if(!S.fl.cs3){S.fl.cs3=1;say([['Герой','Огонь! Там кто-то есть… Надеюсь, они дружелюбные.']])}}})}});
const P=(id,xs)=>xs.forEach((x,i)=>o.E.push({t:'item',id,x,y:gy(x)-5,key:'p'+id+i}));
o.E.push({t:'item',id:'crystal',x:440,y:96,key:'pc0'},{t:'item',id:'feather',x:720,y:88,key:'pf0'});
[280,400,570,740,880,1010,1150,1250,1330].forEach((x,i)=>{const id='t'+i;if(!Wd.cut[id])o.E.push({t:'tree',id,x,y:gy(x),hp:Wd.hp[id]??5})});
[310,540,800,1040,1200].forEach((x,i)=>{const id='r'+i;if(!Wd.cut[id])o.E.push({t:'rock',id,x,y:gy(x),hp:Wd.hp[id]??4})});
o.E.push({t:'pond',x:220,y:gy(220)});
Wd.plots.forEach(q=>{q.t='plot';q.y=gy(q.x);q.act=plotAct;o.E.push(q)});
[300,520,780,980,1220,1340].forEach(x=>o.E.push({t:'dino',k:'comp',x,x0c:x,y:gy(x),hp:5,mhp:5,tm:0,wv:0,d:1}));[640,1000].forEach(x=>o.E.push({t:'dino',k:'tri',x,x0c:x,y:gy(x),hp:6,mhp:6,tm:0,wv:0,d:1}));
if(S.ch==4)addGroup(o,1290,70);if(S.ch==5||S.ch==6)addGroup(o,830,45);if(S.ch>=7)addGroup(o,1290,70)}
if(lv=='lake'){o.E=o.E.filter(e=>e.t!='npc');if(S.ch>=4)addGroup(o,110,95)}
return o};
function plotAct(){const q=this;if(q.st==2){q.st=0;q.g=0;give('wheat',2);give('seed',1+(Math.random()<.5?1:0));toast('🌾 Урожай собран: пшеница +2');sv()}else toast(q.st==1?(q.w>0?'Пшеница растёт…':'Грядка высохла — полей из ведра'):'Грядка вспахана. Полей водой и посади семена.')}
/* ---------- AI ---------- */
const POOL=['Как дела?','Дров маловато…','Красивый закат!','Мои носки…','Хочу домой.','Осторожно с трицератопсом','Ты слышал рёв?','Я проголодался'];
function npcAI(e,L){e.mv=0;if(e.lo==null)return;if(e.sayT>0)e.sayT--;if(e.talk>0){e.talk--;e.d=Math.sign(G.p.x-e.x)||e.d;return}
const cave=L.lv=='cave',night=cave&&S.ch>=4&&G.tod>.55&&G.tod<.95;
if(night&&e.bed&&e.mode!='sleep'&&e.mode!='togo'){e.mode='togo';e.tx=e.bed}if(!night&&e.mode=='sleep'){e.mode='idle';e.tm=80}
if(e.mode=='togo'||e.mode=='walk'||e.mode=='flee'){const dx=e.tx-e.x,sp=e.mode=='flee'?.8:.32;if(Math.abs(dx)>1.5){e.x+=Math.sign(dx)*sp;e.d=Math.sign(dx);e.mv=1}else{e.mode=e.mode=='togo'?'sleep':(e.next||'idle');e.next=0;e.tm=150+Math.random()*250}}
else if(e.mode=='sleep'){e.d=1}
else if(--e.tm<=0){const r=Math.random(),fx=(L.E.find(q=>q.t=='fire')||{x:250}).x;e.tm=60+Math.random()*150;
if(r<.28&&cave){e.mode='walk';e.tx=fx+(Math.random()*60-30);e.next='sit'}
else if(r<.55){e.mode='walk';e.tx=e.lo+Math.random()*(e.hi-e.lo);e.next='idle'}
else if(r<.8){const t=L.E.filter(q=>(q.t=='tree'||q.t=='rock'||q.t=='chest')&&!q.rm);const q=t.length?t[Math.random()*t.length|0]:null;e.mode='walk';e.tx=q?Math.max(e.lo,Math.min(e.hi,q.x-8)):e.lo+Math.random()*(e.hi-e.lo);e.next='gather';if(cave){e.tx=365}}
else{e.mode='idle'}}
if(e.mode=='idle'&&Math.abs(G.p.x-e.x)<30)e.d=Math.sign(G.p.x-e.x)||e.d;
if(e.mode=='sit'&&cave){const fr=L.E.find(q=>q.t=='fire');if(fr)e.d=fr.x>e.x?1:-1}
if(!e.sayT&&Math.random()<.0025){const o2=L.E.find(q=>q.t=='npc'&&q!=e&&Math.abs(q.x-e.x)<45);if(o2){e.say=POOL[Math.random()*POOL.length|0];e.sayT=220;e.d=o2.x>e.x?1:-1}}
e.x=Math.max(e.lo,Math.min(e.hi,e.x));e.y=gyOf(L,e.x)}
function dinoAI(e,L){const p=G.p;if(e.rex){e.x+=e.vx;e.on&&e.on();if(e.x>L.w+80)e.dead=1;return}
if(e.dead){if(e.rt>0&&--e.rt<=0){e.dead=0;e.hp=e.mhp;e.x=e.x0c}return}
if(e.hit>0)e.hit--;if(e.kb){e.x+=e.kb;e.kb*=.8;if(Math.abs(e.kb)<.1)e.kb=0}
const dx=p.x-e.x,ad=Math.abs(dx),nr=ad<55&&Math.abs(p.y-e.y)<30;let v=0;
if(e.k=='comp'){if(e.hurt>0){v=Math.sign(dx||1)*.8;e.hurt--}else if(nr)v=-Math.sign(dx||1)*.8}
else if(e.k=='tri'){if(e.aggro>0){e.aggro--;v=Math.sign(dx)*.75;if(ad<14&&Math.abs(p.y-e.y)<14&&G.pcd<=0){G.pcd=60;G.kb=-Math.sign(dx||1)*3.5;p.vy=-2;toast('Трицератопс боднул вас!',900)}}else if(ad<26&&Math.abs(p.y-e.y)<20)e.aggro=140}
if(!v){if(--e.tm<=0){const r=Math.random();e.st=r<.35?'idle':r<.7?'walk':'graze';e.tm=60+Math.random()*180;e.wv=e.st=='walk'?(Math.random()<.5?-1:1)*(e.k=='comp'?.3:.18):0}v=e.wv;if(Math.abs(e.x-e.x0c)>90)v=Math.sign(e.x0c-e.x)*.2}
e.x=Math.max(30,Math.min(1360,e.x+v));if(v)e.d=v>0?1:-1;e.mv=!!v;e.y=gyOf(L,e.x)}
/* ---------- actions ---------- */
const tgt=(L,t,fx,rg)=>{let b=null,bd=rg;L.E.forEach(e=>{if(e.t==t&&!e.rm){const d=Math.abs(e.x-fx);if(d<bd&&Math.abs(e.y-G.p.y)<30){bd=d;b=e}}});return b};
const part=(x,y,c,n)=>{for(let i=0;i<(n||6);i++)G.fx.push({x,y,vx:Math.random()*2-1,vy:-Math.random()*1.6,t:26,c})};
function hitTree(t){t.hp--;t.sh=8;part(t.x,t.y-14,'#8a5a2a');snd(180);S.world.hp[t.id]=t.hp;if(t.hp<=0){t.rm=1;S.world.cut[t.id]=1;delete S.world.hp[t.id];give('wood',3);give('fiber',2);give('berry',1);if(Math.random()<.4)give('seed',1);toast('Дерево срублено: дерево +3')}sv()}
function hitRock(r){r.hp--;r.sh=8;part(r.x,r.y-6,'#9a9aa8');snd(160);S.world.hp[r.id]=r.hp;if(r.hp<=0){r.rm=1;S.world.cut[r.id]=1;delete S.world.hp[r.id];give('stone',4);toast('Камень добыт: камень +4')}sv()}
const dmgOf=id=>({sword:2,axe:.6,pick:.5,shovel:.5,hoe:.4,spear:2.6,glaive:3.4})[id]||.4;
const RGW={spear:50,glaive:42},CDW={spear:22,glaive:32},ISW=id=>id=='sword'||!!RGW[id];
const NPCHIT=['Ай! Ты чего?!','Эй, потише! Больно же!','За что?! Я же свой!','Ты с ума сошёл?!','Ой! Убери оружие!'];
function hitAnimal(e,dm){e.hp-=dm;e.hit=10;e.kb=G.p.d*2.4;e.hurt=100;if(e.k=='tri')e.aggro=260;part(e.x,e.y-8,'#c33',5);snd(140);if(e.hp<=0){e.dead=1;e.rt=2600;const m=e.k=='tri'?3:1+(Math.random()<.3?1:0);toast('🍖 Мясо +'+m);give('meat',m);part(e.x,e.y-8,'#e88',8)}}
function till(){const p=G.p,L=G.L;if(L.lv!='forest')return toast('Здесь землю не вспахать — иди в лес.');const x=Math.round((p.x+p.d*12)/10)*10;if(x<30||x>1340||Math.abs(x-220)<36)return toast('Здесь нельзя копать.');if(S.world.plots.some(q=>Math.abs(q.x-x)<9))return toast('Тут уже есть грядка.');const q={t:'plot',x,y:gyOf(L,x),st:0,g:0,w:0,act:plotAct};S.world.plots.push(q);L.E.push(q);part(x,q.y-2,'#6a4a30',8);toast('Земля вспахана. Полей её из ведра.');sv()}
const plotNear=(fx,r)=>G.L.E.find(e=>e.t=='plot'&&Math.abs(e.x-fx)<r);
window.attack=function(){if(G.state!='play'||G.dlg||G.lock||G.cine||G.fadeB||G.pause||G.invOpen||G.cs||G.cd>0)return;const id=heldId(),p=G.p,L=G.L,fx=p.x+p.d*10;G.cd=26;G.swing=14;snd(250);
if(id=='tablet'){G.swing=0;return S.ch==2&&(L.lv=='home'||L.lv=='h_zal')?launch2():toast('Планшет сейчас не нужен.')}
if(id=='tablet_b'){G.swing=0;return toast('Планшет сломан — экран только мерцает.')}
if(id=='axe'){const t=tgt(L,'tree',fx,18);if(t)return hitTree(t)}
if(id=='pick'){const r=tgt(L,'rock',fx,18);if(r)return hitRock(r)}
if(id=='hoe')return till();
if(id=='shovel'){const q=plotNear(fx,14);if(q){S.world.plots.splice(S.world.plots.indexOf(q),1);q.rm=1;if(q.st==1)add('seed',1);part(q.x,q.y-2,'#6a4a30');toast('Грядка убрана');return sv()}}
if(id=='bucket'){const pd=L.E.find(e=>e.t=='pond'&&Math.abs(e.x-p.x)<46),lk=L.lv=='lake'&&p.x>190;if(pd||lk){S.inv[G.sel]={id:'bucketw',n:1};part(p.x+p.d*10,p.y-4,'#5ad0ff');toast('Ведро наполнено водой');ui();return sv()}return toast('Воду можно набрать у пруда или озера.')}
if(id=='bucketw'){const q=plotNear(fx,16);if(q){q.w=3600;S.inv[G.sel]={id:'bucket',n:1};part(q.x,q.y-4,'#5ad0ff',8);toast('Земля увлажнена 💧');ui();return sv()}return toast('Вылей воду на грядку (вспаханную мотыгой).')}
if(id=='seed'){const q=plotNear(fx,16);if(!q)return toast('Сначала вспаши землю мотыгой.');if(q.st!=0)return toast('Здесь уже растёт пшеница.');if(q.w<=0)return toast('Сначала полей землю из ведра.');q.st=1;q.g=0;take('seed',1);toast('Семена посажены 🌱');return sv()}
if(id=='bandage'){const m=S.world.me;let n=null,bd=34;L.E.forEach(e=>{if(e.t=='npc'){const d=Math.abs(e.x-p.x);if(d<bd&&Math.abs(e.y-p.y)<30){bd=d;n=e}}});
if(n){take('bandage',1);const was=n.inj>0;n.inj=0;part(n.x,n.y-18,'#ff6b8a',8);part(n.x,n.y-12,'#fff',5);toast((n.n?n.n+': ':'')+(was?'Спасибо! Мне сразу легче.':'Я в порядке, но спасибо за заботу!'),1600);return sv()}
if(m.h>=20)return toast('Здоровье полное — бинт не нужен.');
take('bandage',1);m.h=Math.min(20,m.h+6);part(p.x,p.y-18,'#ff6b8a',8);part(p.x,p.y-12,'#fff',5);toast('Рана перевязана: здоровье +3 ❤');return sv()}
if(window.FOOD[id]){const i=G.sel;return eat(i)}
if(id=='sword'||id=='axe'||id=='pick')G.cd=18;if(CDW[id])G.cd=CDW[id];let hit=0;const rg=RGW[id]||32;L.E.forEach(e=>{if(e.t=='dino'&&!e.dead&&!e.rex&&e.hp>0&&!hit){const dx=(e.x-p.x)*p.d;if(dx>-12&&dx<(e.k=='tri'?rg+10:rg)&&Math.abs(e.y-p.y)<30){hit=1;hitAnimal(e,dmgOf(id))}}});
if(!hit&&ISW(id))L.E.forEach(e=>{if(e.t=='npc'&&!hit){const dx=(e.x-p.x)*p.d;if(dx>-12&&dx<rg&&Math.abs(e.y-p.y)<30){hit=1;e.x+=p.d*7;if(e.lo!=null)e.x=Math.max(e.lo,Math.min(e.hi,e.x));e.hit=10;e.inj=(e.inj||0)+1;part(e.x,e.y-14,'#c33',6);snd(140);toast((e.n?e.n+': ':'')+NPCHIT[Math.random()*NPCHIT.length|0],1400)}}});
if(!hit){const t=tgt(L,'tree',fx,14),r=!t&&tgt(L,'rock',fx,14);if(t||r){G.cd=40;t?hitTree(t):hitRock(r)}}}
/* ---------- story overrides ---------- */
window.gift=function(){if(!S.fl.talked)return say([['Герой','Подарок под ёлкой! Но сначала надо поздороваться с дядей Виталей.']]);if(S.fl.opened)return;S.fl.opened=1;unlock('gift');
say([['Герой','Какая тяжёлая коробка… А на крышке нарисованы песочные часы?'],['Дядя','Открывай-открывай, не бойся!'],['Герой','Это… планшет? Совсем небольшой, и экран светится синим.'],['Дядя','Это не просто планшет, Максим. Это МАШИНА ВРЕМЕНИ. Я собирал её три года.'],['Герой','Дядя Виталя, вы шутите?!'],['Дядя','Ни капли. Выбираешь год, жмёшь «Запуск» — и ты там.'],['Герой','Но почему вы дарите её именно мне?'],['Дядя','Потому что ты единственный, кто всегда мечтал о настоящем приключении.'],['Герой','Подождите… В 2020 году я потерял свои любимые полосатые носки! Я так и не нашёл их.'],['Дядя','Ха-ха! Отличный повод проверить устройство. Только будь осторожен и возвращайся поскорее.'],['Герой','Обещаю! Выберу 2020-й и сразу отправлюсь за носками.']],()=>{add('tablet');const i=S.inv.findIndex(s=>s&&s.id=='tablet');if(i>=0&&i<5)G.sel=i;chap(2);toast('Планшет в руках! Нажми ⚔ / F (или кнопку атаки)',3500)})};
window.launch2=function(){const e=$('lm');e.classList.add('on');e.innerHTML='<div style="font-size:2em;border:.1em solid #4af;padding:.2em .8em;border-radius:.2em">2020</div><button class="g" id="go">Запуск!</button>';
$('go').onclick=()=>{e.innerHTML='<div style="background:#400;border:.1em solid #f33;padding:.5em 1em;text-align:center;border-radius:.3em;color:#f66"><div style="font-size:2em">⚠</div><b>Ошибка!</b><br>Вы попали в Юрский период!</div>';snd(150);setTimeout(()=>{e.classList.remove('on');fade(()=>{const i=S.inv.findIndex(s=>s&&s.id=='tablet');if(i>=0)S.inv[i]={id:'tablet_b',n:1};add('torch',2);go('forest',30);unlock('jur');chap(3);G.tod=.78;const t=S.inv.findIndex(s=>s&&s.id=='torch');if(t>=0&&t<5)G.sel=t;ui();
say([['Герой','Что?.. Это не 2020 год! Деревья огромные, воздух тёплый и влажный…'],['Герой','Планшет сломался: экран мерцает и не включается. «Вы попали в Юрский период»?! Серьёзно?'],['Герой','Так, спокойно, Максим. Темнеет, а я один в лесу. В рюкзаке нашлись два факела — они выручат.'],['Герой','Нужно найти укрытие. Вдалеке виднеется скала — пойду туда.']])},700)},1800)}};
window.cook=function(){if(S.ch!=4)return;take('meat',3);
say([['Боб','Отличная добыча! Давайте жарить прямо на огне.'],['Сэм','Я нарежу мясо, Денис, подкинь дров.'],['Лина','Пахнет невероятно! Максим, держи первую порцию.'],['Герой','Вкусно! Похоже на курицу, только с дымком.'],['Макс','Мы всё лучше обустраиваемся: есть еда, огонь и крыша над головой.'],['','Так проходит день за днём: охота, поиск ягод, ужин у костра. Целая неделя.'],['Боб','Пора изучить окрестности подальше. Вдруг найдём путь домой.'],['Герой','Тогда выдвигаемся на рассвете!']],()=>fade(()=>{chap(5);go('forest',1575)}))};
const rx=window.rex;window.rex=function(){rx();G.L.E.forEach(e=>{if(e.t=='npc'&&e.k!='str'){e.mode='flee';e.tx=Math.max(e.lo,e.x-50);e.talk=0}})};
/* ---------- update ---------- */
const ripe=q=>q.st==2;
window.upd=function(){if(G.cs||!G.L)return;const p=G.p,L=G.L,free=!G.dlg&&!G.lock&&!G.cine&&!G.fadeB;G.cd>0&&G.cd--;G.swing>0&&G.swing--;G.pcd>0&&G.pcd--;
if(free){let a=(K.arrowright||K.d?1:0)-(K.arrowleft||K.a?1:0)+G.ax;a=Math.max(-1,Math.min(1,a));p.vx=a*1.3;if(Math.abs(a)>.2)p.d=a>0?1:-1;if((K[' ']||K.w||K.arrowup||K.j||K.jj)&&p.g){p.vy=-4.4;p.g=0;snd(300)}}
else if(G.cine){p.vx=1.5;p.d=1;if(p.g&&p.x>200){p.vy=-3.6;p.g=0}}else p.vx=0;
const kb=G.kb||0;G.kb=Math.abs(kb)<.1?0:kb*.8;p.x+=p.vx+kb;
if(hit(p.x-4,p.y-16,8,16)){let k=1;while(k<=8&&hit(p.x-4,p.y-16-k,8,16))k++;if(k<=8&&p.g)p.y-=k;else p.x-=p.vx+kb}
p.vy=Math.min(p.vy+.22,6);p.y+=p.vy;p.g=0;
if(hit(p.x-4,p.y-16,8,16)){let n=0;if(p.vy>0){p.y=Math.floor(p.y);while(hit(p.x-4,p.y-16,8,16)&&n++<40)p.y--;p.g=1}else{p.y=Math.ceil(p.y);while(hit(p.x-4,p.y-16,8,16)&&n++<40)p.y++}p.vy=0}
p.x=Math.max(4,Math.min(L.w-4,p.x));if(p.y>230&&!G.cine)p.y=40;
if(G.cine&&p.y>168){G.cine=0;G.lock=1;snd(200);cut(7,()=>say([['Герой','Буль… Стоп! Я же не умею плавать!..']],()=>{G.lock=0;bedroom()}))}
if(S.ch!=3&&S.ch!=6&&S.ch<8&&L.lv!='home'&&L.lv!='bed')G.tod=(G.tod+.00012)%1;
let near=null,nd=24,rm=0;
L.E.forEach(e=>{if(e.sh>0)e.sh--;
if(e.t=='npc')npcAI(e,L);else if(e.t=='dino')dinoAI(e,L);
else if(e.t=='plot'){if(e.w>0){e.w--;if(e.st==1){e.g++;if(e.g>=2700){e.st=2;toast('🌾 Пшеница созрела!')}}}}
else if(e.t=='fire'&&e.fuel!=null){if(e.lit){e.fuel--;if(e.fuel<=0){e.lit=0;toast('Костёр погас!')}}if(e.lit&&e.fuel<1200&&L.E.some(q=>q.t=='npc'&&q.mode=='sit'&&Math.abs(q.x-e.x)<50))e.fuel+=1500}
else if(e.t=='item'&&!S.fl[e.key]&&Math.abs(e.x-p.x)<9&&Math.abs(e.y-(p.y-6))<16){if(canAdd(e.id)){S.fl[e.key]=1;add(e.id,1)}}
else if(e.t=='drop'){if(e.tm>0)e.tm--;else if(Math.abs(e.x-p.x)<10&&Math.abs(e.y-p.y)<20&&canAdd(e.id)){add(e.id,e.n);e.rm=1}}
if(e.rm)rm=1;
if(e.act&&!e.dead&&!e.rm&&(e.t!='plot'||ripe(e))){const d=Math.abs(e.x-p.x);if(d<nd&&Math.abs((e.y||150)-p.y)<30){nd=d;near=e}}});
if(rm)L.E=L.E.filter(e=>!e.rm);G.near=free?near:null;
G.fx.forEach(f=>{f.x+=f.vx;f.y+=f.vy;f.vy+=.1;f.t--});G.fx=G.fx.filter(f=>f.t>0);
if(S.ch==3&&L.lv=='forest'&&p.x>380&&!S.fl.sawD&&free){S.fl.sawD=1;say([['Герой','Что это там за горы с шеями?.. Это же… бронтозавры?!'],['Герой','Живые, огромные. Если это сон — очень реалистичный. А если нет…'],['Герой','Ладно, главное — не шуметь и держаться подальше от зубастых. Идём дальше к скале.']])}
if(G.t%1200==0)save()};
/* ---------- drawing ---------- */
const treeS=()=>TREE(),oldTree=()=>cv('tree3',100,140,x=>{Rr(x,'#4a2c17',44,60,14,80);Rr(x,'#6a4018',44,60,5,80);po(x,'#4a2c17',[[40,139],[48,122],[56,122],[64,139]]);[[50,40,36,26,'#14502a'],[28,52,26,18,'#1b6a34'],[72,52,26,18,'#1b6a34'],[50,28,28,20,'#238a3c'],[40,32,16,10,'#3aaa4c'],[58,22,12,8,'#58c860']].forEach(a=>el(x,a[4],a[0],a[1],a[2],a[3]));Rr(x,'#3a1c0c',52,70,2,60)},1);
const rockS=()=>cv('rock3',34,24,x=>{po(x,'#6a6a7a',[[2,22],[5,10],[14,3],[26,6],[32,22]]);po(x,'#9a9aaa',[[5,10],[14,3],[20,5],[12,12]]);po(x,'#4a4a5a',[[20,22],[26,6],[32,22]])},1);
const DEC=()=>[cv('fern',34,24,x=>{for(let i=0;i<7;i++){x.strokeStyle=i%2?'#2f9a3c':'#4cc44a';x.lineWidth=3;x.beginPath();x.moveTo(17,22);x.quadraticCurveTo(17+(i-3)*5,6,17+(i-3)*8,10+Math.abs(i-3)*2);x.stroke()}},1),cv('bush',34,22,x=>{el(x,'#1f6a30',17,14,15,8);el(x,'#2f9a3c',12,11,9,6);el(x,'#58c850',22,9,7,4);el(x,'#e8508a',9,8,1.5,1.5);el(x,'#ffd05a',24,12,1.5,1.5)},1),cv('mush',14,14,x=>{el(x,'#d33',7,6,6,4);Rr(x,'#eee',6,8,3,5);Rr(x,'#fff',4,4,2,2)},1),cv('flow',12,18,x=>{Rr(x,'#2a7a30',5,8,2,9);el(x,'#5ad0ff',6,6,3.5,3.5);el(x,'#fff',6,6,1,1)},1)];
function decor(L){if(L.lv!='forest')return;const D=DEC();for(let i=0;i<70;i++){const x=i*23+(i*53)%17;if(x>1370||x-cam<-20||x-cam>340)continue;bl(D[i%4],x,gyOf(L,x)+1,1,1)}}
const cliffS=()=>cv('cliff2',480,240,x=>{po(x,'#3a2e4c',[[0,240],[30,150],[90,70],[170,30],[260,0],[480,0],[480,240]]);po(x,'#4e4064',[[30,150],[90,70],[170,30],[260,0],[230,60],[150,110],[90,160]]);const r=rn(8);x.globalCompositeOperation='source-atop';for(let i=0;i<70;i++)el(x,i%2?'#52456c':'#2f2542',r()*470,10+r()*220,6+r()*14,4+r()*8);x.globalCompositeOperation='source-over';Rr(x,'#4aa83a',360,104,120,6);Rr(x,'#79e052',360,104,120,2);
po(x,'#56486e',[[396,108],[400,76],[408,54],[424,38],[446,34],[464,46],[474,70],[480,108]]);po(x,'#241a32',[[409,108],[413,80],[420,62],[434,50],[448,52],[459,66],[463,86],[470,108]]);po(x,'#0a0710',[[418,108],[422,82],[430,66],[443,61],[453,74],[456,92],[461,108]]);[[404,64,10,7],[415,47,12,8],[434,38,15,8],[455,44,13,9],[469,62,9,10],[399,98,12,10],[473,100,11,11]].forEach(q=>{el(x,'#665880',...q);el(x,'#7d6e98',q[0]-2,q[1]-2,q[2]*.5,q[3]*.4)});[[418,44,24],[444,40,30],[458,50,18]].forEach(v=>{for(let k=0;k<v[2];k+=4)el(x,k%8?'#2f8a3a':'#4cb04a',v[0]+(k%8?1:-1),v[1]+k,3,2.5)});},1);
const cavS=()=>cv('cavebg',960,360,x=>{x.fillStyle='#1b1220';x.fillRect(0,0,960,360);const r=rn(5);for(let i=0;i<170;i++)el(x,i%3?'#241829':'#2e2034',r()*960,r()*360,10+r()*28,6+r()*14);
for(let i=0;i<22;i++){const sx=i*44+r()*20,h=40+r()*70;po(x,'#120c16',[[sx,0],[sx+18,0],[sx+9,h]]);po(x,'#32243a',[[sx+9,0],[sx+18,0],[sx+9,h]])}
for(let i=0;i<10;i++){const cx=r()*940,cy=210+r()*80;po(x,'#3ab8e8',[[cx,cy],[cx+6,cy-18],[cx+12,cy]]);po(x,'#a8ecff',[[cx+6,cy-18],[cx+8,cy],[cx+12,cy]])}
for(let i=0;i<9;i++){const sx=r()*900;po(x,'#3a2c42',[[sx,300],[sx+30,262],[sx+70,300]])}});
const b2=window.bgLv;window.bgLv=function(){const lv=G.L.lv;if(lv=='cave'){X.drawImage(cavS(),-cam,0,480,180);return}b2();if(lv=='forest')bl(cliffS(),1480,150,1,1)};
const NPCP=(e)=>{const o=LK[e.k]||LK.sam;return o};
function drawNPC(e){const x=e.x,y=e.y,o=NPCP(e);
if(e.mode=='sleep'){const c0=cam;X.save();X.translate(Math.round((x+8-cam)*2)/2,Math.round((y-4)*2)/2);X.rotate(-Math.PI/2);cam=0;man(0,0,1,o,0);cam=c0;X.restore();if((G.t/40|0)%2){X.fillStyle='#cfe';X.font='bold 5px sans-serif';X.textAlign='left';X.fillText('z',x-cam+8,y-18);X.fillText('Z',x-cam+12,y-23)}return}
if(e.mode=='sit'){X.save();X.beginPath();X.rect(0,0,320,y-5);X.clip();man(x,y+4,e.d,o,0);X.restore();X.fillStyle=o.l||'#2b3a67';X.fillRect(x-cam+(e.d>0?-1:-8),y-5,9,3);X.fillStyle='#eee';X.fillRect(x-cam+(e.d>0?8:-9),y-5,2,3)}
else{man(x,y,e.d,o,e.mv);if(e.mode=='gather'){const a=Math.sin(G.t/4)*1.2;X.fillStyle='#8a5a2a';X.fillRect(x-cam+e.d*5+a,y-14,1.5,9);X.fillStyle='#b8b8c8';X.fillRect(x-cam+e.d*5+a-1,y-15,4,2)}}
if(G.near!=e&&e.n){X.font='bold 4.5px sans-serif';X.textAlign='center';X.lineWidth=1.2;X.strokeStyle='#000';const ly=place(x-cam,y-26,X.measureText(e.n).width+2,6);X.strokeText(e.n,x-cam,ly);X.fillStyle='#ffe9a8';X.fillText(e.n,x-cam,ly)}
if(e.sayT>0&&e.say){const w=e.say.length*2.3+6;X.fillStyle='#fff';X.fillRect(x-cam-w/2,y-42,w,9);X.fillStyle='#000';X.font='4px sans-serif';X.textAlign='center';X.fillText(e.say,x-cam,y-36)}}
function pr(e,dy){if(G.near==e&&S.hint){const b=Math.sin(G.t/8)*1.5,x=e.x-cam,y=e.y-34+b-(dy||0);X.fillStyle='#fff';X.fillRect(x-5,y,10,9);X.fillStyle='#000';X.font='bold 7px monospace';X.textAlign='center';X.fillText('E',x,y+7.5)}}
function drawPlot(q){const x=q.x-cam,y=q.y,w=q.w>0;X.fillStyle=w?'#3a2414':'#6a4a30';X.fillRect(x-6,y-1.5,12,3);X.fillStyle=w?'#2a1a0e':'#52361f';for(let i=0;i<4;i++)X.fillRect(x-5+i*3,y-1,1.5,2);
if(q.st>=1){const s=q.st==2?4:Math.min(3,1+Math.floor(q.g/700));for(let i=0;i<3;i++){const px=x-4+i*4,h=[2,4,7,9][s-1];X.fillStyle=s==4?'#e8b830':s==3?'#7ac040':'#4aa83a';X.fillRect(px,y-1.5-h,1.2,h);if(s>=3){X.fillStyle=s==4?'#fff0a0':'#9ae060';X.fillRect(px-.8,y-2-h,2.8,2)}if(s==2){X.fillStyle='#6ad04a';X.fillRect(px-1,y-5,3,1)}}}}
const d1=window.drawE;
window.drawE=e=>{const t=e.t,x=e.x,y=e.y;
if(t=='item'){if(S.fl[e.key])return;bl(icoCv(e.id),x,y+1.5+Math.sin(G.t/12+x)*1.5,1,.9);return}
if(t=='drop'){bl(icoCv(e.id),x,y+Math.sin(G.t/12)*1.5,1,.9);return}
if(t=='tree'){const s=e.sh>0?Math.sin(e.sh*2)*1.5:0;X.save();X.translate(s,0);bl(treeS(),x,y+1,1,1);X.restore();return}
if(t=='rock'){const s=e.sh>0?Math.sin(e.sh*2):0;X.save();X.translate(s,0);bl(rockS(),x,y+1,1,1);X.restore();return}
if(t=='pond'){const g=X.createLinearGradient(0,y,0,y+4);g.addColorStop(0,'#6ad0ff');g.addColorStop(1,'#1a6ac8');X.fillStyle='#2a5a2a';X.fillRect(x-30-cam,y-1,60,2);X.fillStyle=g;X.beginPath();X.ellipse(x-cam,y+.5,28,3.2,0,0,7);X.fill();X.fillStyle='#d8f4ff';for(let i=0;i<5;i++)X.fillRect(x-cam-18+i*8+Math.sin(G.t/20+i)*2,y-.5+(i%2),3,.6);return}
if(t=='plot'){drawPlot(e);pr(e);return}
if(t=='npc'){drawNPC(e);pr(e);return}
if(t=='dino'){if(e.dead)return;if(e.hit>0&&(G.t%4<2))X.globalAlpha=.45;dino(e.k,x,y,e.d,1);X.globalAlpha=1;if(e.mhp&&e.hp<e.mhp&&!e.rex){X.fillStyle='#000';X.fillRect(x-cam-8,y-(e.k=='tri'?30:18),16,3);X.fillStyle='#e33';X.fillRect(x-cam-7.5,y-(e.k=='tri'?29.5:17.5),15*Math.max(0,e.hp/e.mhp),2)}return}
if(t=='fire'){const lit=e.lit!==0;X.fillStyle='#4a2c17';X.fillRect(x-cam-9,y-3,18,3);X.fillStyle='#6a4018';X.fillRect(x-cam-7,y-5,14,2);X.fillStyle='#8a8a98';for(let i=0;i<7;i++)X.fillRect(x-cam-10+i*3.2,y-1.5,2.4,2);if(lit){[['#e8421a',8,12],['#ff8a1a',6,10],['#ffd23a',3.5,6]].forEach((a,i)=>{const w=a[1]+Math.sin(G.t/4+i),h=a[2]+Math.sin(G.t/3+i*2)*2;X.fillStyle=a[0];X.beginPath();X.moveTo(x-cam-w,y-4);X.quadraticCurveTo(x-cam-w*.4,y-4-h*.6,x-cam+Math.sin(G.t/5)*1.5,y-4-h);X.quadraticCurveTo(x-cam+w*.4,y-4-h*.6,x-cam+w,y-4);X.fill()});if(G.t%5==0&&G.fx.length<250)G.fx.push({x:x+Math.random()*6-3,y:y-12,vx:Math.random()*.4-.2,vy:-.6,t:30,c:'#ffd23a'})}else{X.fillStyle='rgba(120,120,130,.5)';X.fillRect(x-cam-1,y-8-(G.t/6)%8,2,3)}if(e.act)pr(e);return}
if(t=='bed'){X.fillStyle='#3a2a1a';X.fillRect(x-cam-13,y-2,26,2);X.fillStyle=e.col;X.fillRect(x-cam-13,y-6,26,5);X.fillStyle=sh2(e.col);X.fillRect(x-cam-13,y-6,26,1.5);X.fillStyle='#eee';X.fillRect(x-cam-13,y-8,7,4);if(e.own==4){X.fillStyle='#ffd23a';X.fillRect(x-cam-1,y-12,2,2)}pr(e);return}
if(t=='door'&&e.k=='cave'){pr(e,52);return}
if(t=='door'&&e.k=='cave2'){const g=X.createLinearGradient(0,y-36,0,y);g.addColorStop(0,'rgba(190,230,255,.9)');g.addColorStop(1,'rgba(120,200,120,.5)');X.fillStyle=g;X.fillRect(x-cam-8,y-34,16,34);X.fillStyle='#2a1c30';X.fillRect(x-cam-10,y-36,3,36);X.fillRect(x-cam+7,y-36,3,36);pr(e,6);return}
if(t=='tm2'){if(e.dead){X.fillStyle='#556';X.fillRect(x-cam-8,y-3,16,3);X.fillStyle='#14141e';X.fillRect(x-cam-3,y-5,5,3);X.fillStyle='#e84a4a';X.fillRect(x-cam+2,y-4,3,1);return}bl(rockS(),x,y+1,1,.9);const g=X.createRadialGradient(x-cam,y-12,1,x-cam,y-12,14);g.addColorStop(0,'rgba(120,220,255,.6)');g.addColorStop(1,'rgba(60,160,255,0)');X.fillStyle=g;X.fillRect(x-cam-16,y-28,32,32);bl(icoCv('tablet'),x,y-4,1,1.1);return}
if(t=='chest'&&e.key=='cc0'){}
d1(e)};
const sh2=c=>{const n=parseInt(c.slice(1),16);return '#'+[n>>16&255,n>>8&255,n&255].map(v=>Math.max(0,v-40).toString(16).padStart(2,'0')).join('')};
const DK=document.createElement('canvas');DK.width=320;DK.height=180;const dk=DK.getContext('2d');const mkSp=f=>{const c=document.createElement('canvas');c.width=c.height=200;const q=c.getContext('2d'),g=q.createRadialGradient(100,100,2,100,100,100);f(g);q.fillStyle=g;q.fillRect(0,0,200,200);return c};
const HS=mkSp(g=>{g.addColorStop(0,'rgba(0,0,0,1)');g.addColorStop(.6,'rgba(0,0,0,.6)');g.addColorStop(1,'rgba(0,0,0,0)')}),GS=mkSp(g=>{g.addColorStop(0,'rgba(255,170,60,1)');g.addColorStop(1,'rgba(255,120,0,0)')});
function drawHeld(){const id=heldId();if(!id)return;const p=G.p,c=icoCv(id),sw=G.swing>0?1-G.swing/14:-1,ang=sw<0?-.3:(-1.2+sw*2.4);X.save();X.translate(Math.round((p.x-cam+p.d*4)*2)/2,Math.round((p.y-10)*2)/2);X.scale(p.d,1);X.rotate(ang);X.drawImage(c,-2,-11,13,13);X.restore()}
window.draw=function(){X.setTransform(2,0,0,2,0,0);X.imageSmoothingEnabled=false;if(G.state=='menu'){menuScene();return}
X.save();const p=G.p,L=G.L,tc=Math.max(0,Math.min(L.w-320,p.x-160));G.snapc=0;cam=Math.round(tc*2)/2;
if(G.shake>0){G.shake--;X.translate((Math.random()-.5)*4,(Math.random()-.5)*4)}
bgLv();solids();decor(L);L.E.forEach(drawE);
man(p.x,p.y,p.d,L.lv=='bed'?LK.pj:LK.hero,!p.g||Math.abs(p.vx)>.1);drawHeld();
if(L.lv=='lake'){const g=X.createLinearGradient(0,146,0,180);g.addColorStop(0,'#5ad0ff');g.addColorStop(1,'#1a4ac8');X.globalAlpha=.85;X.fillStyle=g;X.fillRect(236-cam,148,120,40);X.globalAlpha=1;X.fillStyle='#d8f4ff';for(let i=0;i<16;i++)X.fillRect(238+(i*9+G.t/4)%90,150+(i*5)%22,3,.8)}
G.fx.forEach(f=>{X.fillStyle=f.c;X.fillRect(f.x-cam,f.y,1.2,1.2)});
const held=heldId(),nt=L.lv=='forest'||L.lv=='lake'?.62*nf(G.tod):L.lv=='cave'?.7:0;
if(nt>0){dk.setTransform(1,0,0,1,0,0);dk.globalCompositeOperation='source-over';dk.clearRect(0,0,320,180);dk.fillStyle=`rgba(4,4,30,${nt})`;dk.fillRect(0,0,320,180);dk.globalCompositeOperation='destination-out';
const hole=(x,y,r)=>dk.drawImage(HS,x-r,y-r,r*2,r*2);
L.E.forEach(e=>{if(e.t=='fire'&&e.lit!==0)hole(e.x-cam,e.y-8,95+Math.sin(G.t/4)*4)});if(held=='torch')hole(p.x-cam+p.d*4,p.y-12,100+Math.sin(G.t/7)*3+Math.sin(G.t/3)*2);if(L.lv=='cave')hole(440-cam,140,40);X.drawImage(DK,0,0,320,180);
if(nf(G.tod)>.3&&L.lv!='cave'){for(let i=0;i<(G.lite?8:22);i++){const fx=(i*47+Math.sin(G.t/50+i)*12)%320,fy=95+(i*29)%50+Math.cos(G.t/40+i)*6;X.fillStyle=`rgba(255,240,120,${.5+Math.sin(G.t/10+i)*.4})`;X.fillRect(fx,fy,1,1)}}}
X.globalCompositeOperation='lighter';const gl=(x,y,r,a)=>{X.globalAlpha=a;X.drawImage(GS,x-r,y-r,r*2,r*2);X.globalAlpha=1};
L.E.forEach(e=>{if(e.t=='fire'&&e.lit!==0)gl(e.x-cam,e.y-8,70+Math.sin(G.t/4)*4,.45)});if(held=='torch'){gl(p.x-cam+p.d*4,p.y-12,72+Math.sin(G.t/7)*3+Math.sin(G.t/3)*2,.34)}X.globalCompositeOperation='source-over';X.restore()};
window.tabletHand=(x,y,d,s)=>{const hx=x+d*10,hy=y-30,g=X.createRadialGradient(hx,hy,2,hx,hy,22);g.addColorStop(0,'rgba(120,220,255,.7)');g.addColorStop(1,'rgba(60,160,255,0)');X.save();X.globalCompositeOperation='lighter';X.fillStyle=g;X.fillRect(hx-24,hy-24,48,48);X.restore();X.save();X.translate(hx,hy);X.rotate(d*.1);X.drawImage(icoCv('tablet'),-7,-8,14,14);X.restore();X.fillStyle='#f1c27d';X.fillRect(hx-2+d*-3,hy+4,6,4)};
/* ---------- input ---------- */
const bA=document.createElement('button');bA.id='bA';bA.textContent='⚔';bA.style.cssText='right:15%;bottom:22%';$('tp').appendChild(bA);bA.onpointerdown=e=>{e.preventDefault();attack()};
addEventListener('keydown',e=>{const k=e.key.toLowerCase();if(G.state!='play')return;if(k=='f')attack();if(k=='5'){G.sel=4;ui()}});
$('c').addEventListener('pointerdown',e=>{if(e.pointerType=='mouse'&&e.button==0)attack()});
$('bx2').onclick=togInv;
ui();
})();
