/* ===== СЕКРЕТНАЯ АДМИН-ПАНЕЛЬ ===== */
(()=>{
const PASS='NOSKI2026',A={spd:1,jmp:1,fly:0,clip:0,god:0};let ok=false,qty=10,tab=0;
const el=(t,css,txt)=>{const e=document.createElement(t);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;return e};
const BTN='margin:2px;padding:7px 8px;font:bold 12px monospace;background:#c8894a;color:#fff;text-shadow:1px 1px #000;border:2px solid #5a3418;border-radius:6px;cursor:pointer';
const btn=(n,f,css)=>{const b=el('button',BTN+';'+(css||''),n);b.onclick=()=>{f(b);b.blur()};return b};
const playing=()=>G.state=='play'&&G.L;
/* незаметная точка в левом нижнем углу */
const dot=el('div','position:fixed;left:0;bottom:0;width:26px;height:26px;z-index:2147483000;cursor:default;touch-action:manipulation');
dot.appendChild(el('i','position:absolute;left:5px;bottom:5px;width:4px;height:4px;border-radius:50%;background:#fff;opacity:.18'));
dot.onpointerdown=e=>{e.stopPropagation();e.preventDefault()};dot.onclick=()=>{if(!playing())return;if(document.getElementById('adm'))return close();ok?panel():login()};
document.body.appendChild(dot);
let locked=false;
function close(){const d=document.getElementById('adm');if(d)d.remove();if(locked){G.lock=0;locked=false}}
function win(title){close();if(!G.lock){G.lock=1;locked=true}
 const d=el('div','position:fixed;left:50%;top:50%;transform:translate(-50%,-50%);width:min(94vw,520px);max-height:92vh;overflow:auto;z-index:2147483001;background:#241c6cf2;border:3px solid #ffd35a;border-radius:12px;padding:8px;color:#fff;text-align:center;font:13px monospace;box-sizing:border-box;touch-action:pan-y');d.id='adm';
 d.appendChild(el('div','font:bold 16px monospace;margin-bottom:4px',title));d.appendChild(btn('✕ Закрыть',close,'width:98%'));
 ['keydown','keyup'].forEach(n=>d.addEventListener(n,e=>e.stopPropagation()));
 document.body.appendChild(d);return d}
function login(){const d=win('🔒 Введите пароль'),i=el('input','margin:8px 4px;padding:8px;width:60%;font:14px monospace;text-align:center'),m=el('div','color:#ff8080;min-height:16px');i.type='password';i.autocomplete='off';
 const go_=()=>{if(i.value.trim().toUpperCase()==PASS){ok=true;panel()}else{m.textContent='Неверный пароль';i.value=''}};
 i.addEventListener('keydown',e=>{if(e.key=='Enter')go_();if(e.key=='Escape')close()});
 d.appendChild(i);d.appendChild(btn('Войти',go_));d.appendChild(m);i.focus()}
/* предметы */
const STORY=['tm','tablet','tablet_b','sock','socks','genkey','skykey'];
const CATS=['🛠 Инструменты','⛏ Руды и ресурсы','🍖 Еда','🛡 Броня','🎒 Прочее'];
const SETS=[['axe','pick','ipick','dpick','hoe','shovel','sword','spear','glaive','bucket','bucketw','torch','bandage'],['wood','stone','fiber','crystal','amber','fossil','cloudpearl','feather','seed','wheat'],['berry','bread','steak','meat','stew','ragu','cake','onion','cheese']];
const armor=id=>/^(helmet|chest|legs|boots|shield)\d?$/.test(id);
function cat(c){if(c==3)return Object.keys(IT).filter(armor);if(c<3)return SETS[c].filter(id=>IT[id]);return Object.keys(IT).filter(id=>!armor(id)&&!STORY.includes(id)&&!SETS.some(s=>s.includes(id)))}
function icon(id){const c=el('canvas','width:28px;height:28px;image-rendering:pixelated;display:block;margin:0 auto');c.width=c.height=16;const g=c.getContext('2d');
 try{if(window.DR&&DR[id]){DR[id](g);return c}}catch(e){}g.font='12px serif';g.textAlign='center';g.textBaseline='middle';g.fillText(IT[id][0]||'❔',8,9);return c}
function giveItem(id){const one=armor(id)||SETS[0].slice(0,11).includes(id);if(add(id,one?1:qty))toast('Выдано: '+IT[id][1]+(one?'':' ×'+qty),1200)}
const me=()=>S.world.me||(S.world.me={h:20,f:20});
function tp(lv){close();go(lv,{forest:690,lake:80,cave:200,deep:60,castle:44,sky:60,h_hall:120}[lv])}
function panel(){const d=win('⭐ Админ-панель');
 const slider=(label,key,max)=>{const r=el('label','display:flex;align-items:center;gap:8px;margin:6px 4px'),t=el('span','width:110px;text-align:left',label+' ×'+A[key]),s=el('input','flex:1');s.type='range';s.min=.5;s.max=max;s.step=.5;s.value=A[key];s.oninput=()=>{A[key]=+s.value;t.textContent=label+' ×'+s.value};r.append(t,s);d.appendChild(r)};
 slider('Скорость','spd',6);slider('Прыжок','jmp',4);
 const tg=(label,key)=>btn(label+': '+(A[key]?'вкл':'выкл'),b=>{A[key]=A[key]?0:1;b.textContent=label+': '+(A[key]?'вкл':'выкл');pad()},'width:48%');
 d.append(tg('🕊 Полёт','fly'),tg('👻 Сквозь стены','clip'),tg('🛡 Режим бога','god'),
  btn('☀️ День / ночь',()=>{G.tod=G.tod>.3&&G.tod<.9?.1:.55},'width:48%'),
  btn('❤️ Вылечить',()=>{const m=me();m.h=m.f=20;ui()},'width:48%'),btn('🔄 Сбросить скорость',()=>{A.spd=A.jmp=1;panel()},'width:48%'));
 d.appendChild(el('div','margin-top:8px;font-weight:bold','— Телепорт —'));
 [['Лес','forest'],['Озеро','lake'],['Пещера','cave'],['Под землю','deep'],['Замок','castle'],['Небо','sky'],['Дом','h_hall']].forEach(([n,l])=>d.appendChild(btn(n,()=>tp(l))));
 d.appendChild(el('div','margin-top:8px;font-weight:bold','— Креатив —'));
 const tabs=el('div'),qs=el('div'),grid=el('div','display:grid;grid-template-columns:repeat(auto-fill,minmax(86px,1fr));gap:4px;margin-top:6px');
 const draw=()=>{[...tabs.children].forEach((b,i)=>b.style.outline=i==tab?'3px solid #5aff6a':'none');[...qs.children].forEach(b=>b.style.outline=+b.dataset.q==qty?'3px solid #5aff6a':'none');
  grid.textContent='';cat(tab).forEach(id=>{const b=btn('',()=>giveItem(id),'margin:0;font-size:10px');b.append(icon(id),el('div','',IT[id][1]));grid.appendChild(b)})};
 CATS.forEach((n,i)=>tabs.appendChild(btn(n,()=>{tab=i;draw()})));
 [1,10,64].forEach(n=>{const b=btn('×'+n,()=>{qty=n;draw()});b.dataset.q=n;qs.appendChild(b)});
 d.append(tabs,qs,grid);draw()}
/* кнопки вверх/вниз для телефона во время полёта */
let padEl=null,up=0,down=0;
function pad(){const need=A.fly||A.clip;if(!need){if(padEl){padEl.remove();padEl=null}up=down=0;return}if(padEl||!('ontouchstart'in window))return;
 padEl=el('div','position:fixed;right:6px;top:38%;z-index:2147482000;display:grid;gap:8px');
 [['▲',v=>up=v],['▼',v=>down=v]].forEach(([n,f])=>{const b=el('button',BTN+';width:46px;height:46px;opacity:.75;touch-action:none',n);b.onpointerdown=e=>{e.preventDefault();f(1)};b.onpointerup=b.onpointercancel=b.onpointerleave=()=>f(0);padEl.appendChild(b)});document.body.appendChild(padEl)}
/* физика */
const realHit=window.hit,u0=window.upd;
window.upd=function(){const L=G.L,p=G.p;if(!L||!p)return u0.apply(this,arguments);
 const x0=p.x,y0=p.y,g0=p.g,flying=A.fly||A.clip;
 u0.apply(this,arguments);
 if(A.god){const m=me();m.h=m.f=20}
 if(G.L!==L||G.cs||G.dlg||G.lock||G.cine||G.fadeB||G.state!='play')return;
 const blocked=(x,y)=>!A.clip&&realHit(x-4,y-16,8,16);
 const ax=Math.max(-1,Math.min(1,(K.arrowright||K.d?1:0)-(K.arrowleft||K.a?1:0)+G.ax));
 const slide=(dx,dy)=>{const n=Math.ceil(Math.max(Math.abs(dx),Math.abs(dy))/2)||1;for(let i=0;i<n;i++){if(!blocked(p.x+dx/n,p.y))p.x+=dx/n;if(!blocked(p.x,p.y+dy/n))p.y+=dy/n}};
 if(flying){const v=(down||K.s||K.arrowdown?1:0)-(up||K.w||K.arrowup||K[' ']||K.j||K.jj?1:0);
  p.x=x0;p.y=y0;slide(ax*1.6*A.spd,v*1.6*A.spd);p.vy=0;p.g=A.fly?0:1}
 else{if(A.spd!=1&&ax){const dx=p.x-x0;if(dx*ax>0){if(A.spd<1)p.x=x0+dx*A.spd;else slide(dx*(A.spd-1),0)}}
  if(A.jmp!=1&&g0&&p.vy<-3.5)p.vy*=Math.sqrt(A.jmp)}
 p.x=Math.max(4,Math.min(L.w-4,p.x));if(flying)p.y=Math.max(18,Math.min(172,p.y))};
/* выключили «сквозь стены» внутри стены — выталкиваем наверх */
setInterval(()=>{if(!A.clip&&playing()&&!G.lock){let n=0;while(n++<200&&G.p.y>18&&realHit(G.p.x-4,G.p.y-16,8,16))G.p.y--}},300);
})();
