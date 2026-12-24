(()=>{
const $=i=>document.getElementById(i),tp=$('tp'),coarse=matchMedia('(pointer:coarse)').matches;
const bj=$('bj'),bA=$('bA'),bE=$('bE'),bL=$('bLook'),bD=$('bDig');
const run=$('bRun');if(run)run.remove();
const bP=document.createElement('button');bP.id='bP';bP.textContent='☰';tp.appendChild(bP);
bP.onpointerdown=e=>{e.preventDefault();if(G.state=='play')togPause()};
if(coarse&&bD){bD.style.cssText='';bD.textContent='⛏↓';tp.appendChild(bD)}
tp.addEventListener('contextmenu',e=>e.preventDefault());
/* удержание: палец может чуть сползти, кнопка не отпускается */
function press(b,down,up){const end=()=>{b.classList.remove('on');up&&up()};
b.onpointerdown=e=>{e.preventDefault();e.stopPropagation();try{b.setPointerCapture(e.pointerId)}catch(_){}b.classList.add('on');down()};
b.onpointerup=b.onpointercancel=b.onlostpointercapture=end;b.onpointerleave=null;addEventListener('blur',end)}
press(bj,()=>K.j=1,()=>K.j=0);
const held=()=>{const i=S.inv[G.sel];return i?i.id:null};
const REPEAT=['sword','spear','glaive','axe','pick','ipick','dpick'];
let tm=0;const stop=()=>{clearInterval(tm);tm=0};
press(bA,()=>{stop();attack();const id=held();if(!id||REPEAT.includes(id))tm=setInterval(()=>{if(G.state!='play'||G.dlg||G.pause||G.invOpen)return stop();attack()},100)},stop);
/* предметы, которыми действуют кнопкой даже без цели рядом */
const USE=['hoe','shovel','bucket','bucketw','seed','bandage','tablet','tablet_b','table','furnace','hitai'];
const show=(b,v)=>{if(b)b.classList.toggle('off',!v)};
function update(){if(G.state!='play'||!G.L)return;
const L=G.L,p=G.p,id=held(),busy=!!(G.dlg||G.cs||G.cine||G.lock);
const near=(t,r)=>L.E.some(e=>e.t==t&&!e.dead&&!e.rm&&!e.rex&&Math.abs(e.x-p.x)<r&&Math.abs((e.y||150)-p.y)<36);
const rock=near('rock',34),mine=rock||near('tree',34),foe=near('dino',80);
const use=id&&(USE.includes(id)||(window.FOOD&&FOOD[id])||(id=='ipick'&&L.lv=='deep'));
const a=!busy&&(mine||foe||!!use);
show(bA,a);if(!a)stop();
const ic=mine&&!foe||id=='ipick'?'⛏':id&&window.FOOD&&FOOD[id]?'🍖':USE.includes(id)?'✋':'⚔';if(bA.textContent!=ic)bA.textContent=ic;
show(bE,!busy&&!!G.near);
show(bL,coarse||L.lv=='forest'||L.lv=='lake');
if(coarse&&bD)show(bD,!busy&&L.lv=='deep'&&S.inv.some(x=>x&&x.id=='ipick'))}
setInterval(update,100);
dispatchEvent(new Event('ctl-ready'));
})();
