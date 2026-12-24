(()=>{const q=id=>document.getElementById(id),rot=q('rotHint');let skip=0,last='';
rot.querySelector('button').onclick=()=>{skip=1;rot.style.display='none'};
q('quest').addEventListener('pointerdown',e=>{e.stopPropagation();q('quest').classList.toggle('full');layout()});
const vis=e=>e&&e.offsetWidth&&getComputedStyle(e).visibility!='hidden';
function layout(){const vw=innerWidth,vh=innerHeight,set=(e,p,v)=>{if(e&&e.style[p]!==v)e.style[p]=v};
set(rot,'display',!skip&&vh>vw*1.15&&matchMedia('(pointer:coarse)').matches?'flex':'none');
document.body.classList.toggle('talk',vis(q('dlg')));
/* задание не заходит под верхние кнопки */
const top=['fs','bP','bi'].map(q).filter(vis).map(e=>e.getBoundingClientRect()).filter(r=>r.top<vh*.25),quest=q('quest');
const left=Math.min(vw*.62,...top.filter(r=>r.left>vw*.3).map(r=>r.left-16));
set(quest,'maxWidth',Math.max(150,left-8|0)+'px');
const qb=vis(quest)?quest.getBoundingClientRect().bottom:0,w=q('w').getBoundingClientRect(),bars=q('bars');
/* здоровье под заданием, уведомления под верхней панелью */
if(bars)set(bars,'top',qb?Math.max(6,qb+5-w.top|0)+'px':'');
set(q('toast'),'top',Math.max(qb,...top.map(r=>r.bottom),vh*.06)+8+'px');
/* окно инвентаря по размеру экрана */
const box=q('inv').firstElementChild;if(box&&vis(box)){const k=Math.min(vw*.95/box.offsetWidth,vh*.95/box.offsetHeight,1.8);set(box,'transform','scale('+k.toFixed(2)+')')}}
addEventListener('resize',layout);setInterval(layout,200);layout()})();
