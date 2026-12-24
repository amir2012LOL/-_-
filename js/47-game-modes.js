/* ===== РЕЖИМЫ ИГРЫ: стандарт / с пасхалками / открытый мир ===== */
(()=>{
const M={std:['Версия: Стандарт'],egg:['Версия: С пасхалками'],open:['Версия: Открытый мир']};
const has=m=>{window.setSlot(m);const r=window.hasSave();window.setSlot(MODE);return r};
let MODE='egg';try{const m=localStorage.getItem('ls_mode');if(M[m])MODE=m}catch(e){}
window.setSlot(MODE);
const use=m=>{MODE=m;window.setSlot(m);try{localStorage.setItem('ls_mode',m)}catch(e){}};
const el=(t,css,txt)=>{const e=document.createElement(t);if(css)e.style.cssText=css;if(txt!=null)e.innerHTML=txt;return e};
/* что убирается в стандартной версии */
const b0=window.build;window.build=lv=>{const L=b0(lv);if(MODE=='std'){L.E=L.E.filter(e=>!['egg','y','z'].includes(e.t))}
 if(MODE=='open')loot(L,lv);return L};
/* сокровища открытого мира */
const SPOTS={forest:1,lake:1,cave:1,castle:1,h_street:1,h_hall:1};
function loot(L,lv){if(!SPOTS[lv])return;const x=60+Math.random()*(Math.min(L.w,1500)-120)|0;L.E.push({t:'loot',x,y:L.gy&&(lv=='forest'||lv=='lake')?L.gy(x):150,act(){
 if(this.rm)return;const P=[['crystal',5],['amber',2],['steak',4],['bread',4],['torch',3],['bandage',3],['wood',10],['stone',10],['fossil',1]],a=P[Math.random()*P.length|0];
 if(!add(a[0],a[1]))return;this.rm=1;S.fl.loot=(S.fl.loot|0)+1;snd(900);toast('💰 Сокровище №'+S.fl.loot+': '+IT[a[0]][1]+' ×'+a[1],2600);sv();ui();
 if(S.fl.loot%10==0){add('crystal',20);toast('🏆 '+S.fl.loot+' сокровищ! Бонус: 20 кристаллов',3500)}}})}
const d0=window.drawE;window.drawE=function(e){if(e.t!='loot')return d0.apply(this,arguments);if(e.rm)return;const x=e.x-cam,y=e.y;if(x<-20||x>340)return;
 const R=(c,a,b,w,h)=>{X.fillStyle=c;X.fillRect(a,b,w,h)};R('#1c1020',x-9,y-13,18,13);R('#e8a820',x-8,y-12,16,11);R('#ffd84a',x-8,y-12,16,4);R('#7a4a14',x-8,y-8,16,1.5);R('#fff6c0',x-1.5,y-9,3,4);
 if((G.t/14|0)%2){R('#fff',x+9,y-18,1.5,5);R('#fff',x+7.5,y-16.5,5,1.5)}
 if(G.near==e){X.font='bold 6px sans-serif';X.textAlign='center';X.fillStyle='#fff';X.fillText('Сокровище (E)',x,y-22)}};
/* строка задания */
const q0=window.Q;window.Q=()=>MODE=='open'?'Ищи сокровища! Найдено: '+(S.fl.loot|0):q0();
const u0=window.ui;window.ui=function(){u0.apply(this,arguments);if(MODE=='open'){const q=$('quest');if(q)q.textContent='🌍 '+Q()}};
/* окна */
const close=()=>{const d=document.getElementById('modes');if(d)d.remove()};
function win(title){close();const d=el('div','position:fixed;inset:0;z-index:2147482500;background:#080c0ae0;display:flex;flex-direction:column;align-items:center;gap:8px;overflow:auto;padding:12px;box-sizing:border-box;font-family:monospace;color:#fff');d.id='modes';
 d.appendChild(el('div','font:bold 18px monospace;color:#ffcf5a;margin-top:auto',title));document.body.appendChild(d);return d}
function btn(d,html,f,col){const b=el('button','',html);b.style.cssText='flex:none;width:min(92vw,420px);padding:10px;border-radius:8px;border:2px solid #2a1808;cursor:pointer;font:bold 15px monospace';b.style.setProperty('background',col||'#7d5230','important');b.style.setProperty('color','#fff0cc','important');['position:static','height:auto','width:min(92vw,420px)','margin:0','line-height:1.3'].forEach(s=>{const [k,v]=s.split(':');b.style.setProperty(k,v,'important')});b.onclick=f;d.appendChild(b);return b}
const end=d=>d.appendChild(el('div','margin-bottom:auto'));
function choose(){const d=win('Выбери версию');
 Object.entries(M).forEach(([k,[n]])=>btn(d,n,()=>pick(k),k=='open'?'#2f6e22':k=='egg'?'#6c3626':'#5f3b1f'));
 btn(d,'Назад',close);end(d)}
function pick(k){if(!has(k))return begin(k);const d=win(M[k][0]);
 btn(d,'Продолжить',()=>{close();use(k);window.start(1)},'#2f6e22');
 btn(d,'Начать заново',()=>{const c=win('Старое сохранение этой версии заменится. Начать?');btn(c,'Да, начать заново',()=>begin(k),'#8f3426');btn(c,'Нет',choose);end(c)});
 btn(d,'Назад',choose);end(d)}
function begin(k){close();use(k);window._nc=Date.now();window.start(0);if(G.state=='play'&&k=='open')openStart()}
function openStart(){csx();G.dlg=null;showD();G.cine=0;G.lock=0;Object.assign(S.fl,{talked:1,house:1});S.ch=13;
 [['sword',1],['axe',1],['pick',1],['torch',5],['bread',8],['bandage',3]].forEach(a=>add(a[0],a[1]));
 go('forest',690);save();setTimeout(()=>{G.dlg=null;say([['Проводник','Это открытый мир: сюжета нет, гуляй где хочешь!'],['Проводник','Кнопка 🗺 — быстрое перемещение. В локациях прячутся золотые сундучки. Найди как можно больше!']])},400)}
/* карта быстрых перемещений */
const map=el('button','',"🗺");map.style.cssText='position:fixed;right:8px;top:45%;z-index:2147481000;width:44px;height:44px;border-radius:50%;border:2px solid #2a1808;font-size:20px;background:#7d5230;display:none';document.body.appendChild(map);
const P=[['🌴 Лес','forest',690],['💧 Озеро','lake',80],['🕳 Пещера','cave',200],['⛏ Под землю','deep',60],['🏰 Замок','castle',44],['☁️ Небо','sky',60],['🏠 Дом','h_hall',120],['❄️ Улица','h_street',120],['🧞 К джинну','h_secret',500]];
map.onclick=()=>{map.blur();if(G.state!='play'||G.dlg||G.lock||G.fadeB)return;const d=win('Куда отправиться?');P.forEach(([n,l,x])=>btn(d,n,()=>{close();go(l,x)}));btn(d,'Назад',close);end(d)};
setInterval(()=>{map.style.display=MODE=='open'&&G.state=='play'?'block':'none'},300);
const bp=$('bp'),label=()=>{if(bp.textContent!='Играть')bp.textContent='Играть'};label();new MutationObserver(label).observe(bp,{childList:true,characterData:true,subtree:true});
bp.onclick=choose;
$('bc').onclick=()=>window.start(1);
const tm=window.toMenu;window.toMenu=function(){tm.apply(this,arguments);close()};
$('bc').disabled=!window.hasSave();
})();
