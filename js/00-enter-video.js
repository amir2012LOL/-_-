/* Видео: на ПК — клавиша Enter, на телефоне — кнопка 👁. Открывается каждый раз сначала и со звуком */
(()=>{
const phone=matchMedia('(pointer:coarse)').matches;
let box=null,v,wasPause;
const isOpen=()=>box&&box.style.display!='none';
function close(){v.pause();box.style.display='none';if(window.togPause)G.pause=wasPause}
function open(){
 if(!box){
  box=document.createElement('div');box.style.cssText='position:fixed;inset:0;z-index:1000;background:#000;touch-action:manipulation';
  v=document.createElement('video');v.src='assets/video/enter.mp4';v.playsInline=true;v.controls=true;v.preload='auto';v.style.cssText='width:100%;height:100%;object-fit:contain';v.onended=close;
  const x=document.createElement('button');x.textContent='✕';x.style.cssText='position:absolute;right:12px;top:calc(12px + env(safe-area-inset-top,0px));width:44px;height:44px;padding:0';x.onclick=close;
  box.append(v,x);box.style.display='none';document.body.appendChild(box)}
 if(!isOpen()&&window.togPause){wasPause=G.pause;G.pause=true;for(const k in K)K[k]=0;G.ax=0}
 box.style.display='block';v.currentTime=0;v.muted=false;v.volume=1;
 v.play().catch(()=>{}); /* если браузер не дал запустить, есть кнопка ▶ на самом видео */
}
addEventListener('keydown',e=>{
 if(/^(INPUT|TEXTAREA)$/.test(e.target.tagName))return;
 const enter=e.key=='Enter';
 if(!enter&&!isOpen())return;
 e.preventDefault();e.stopImmediatePropagation();
 if(e.repeat)return;
 if(isOpen()){if(enter||e.key=='Escape')close()}else open();
},true);
if(phone){
 const eye=e=>e.target.closest&&e.target.closest('#bLook')&&!document.body.classList.contains('ed');
 addEventListener('pointerdown',e=>{if(eye(e))e.stopImmediatePropagation()},true);
 addEventListener('click',e=>{if(eye(e)){e.stopImmediatePropagation();open()}},true);
}
})();
