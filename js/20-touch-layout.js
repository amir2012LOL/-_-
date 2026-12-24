(()=>{
const DEF={joy:[3,60],bj:[88,69],bA:[76,73],bE:[81,49],bDig:[65,73],bLook:[91,45],bi:[69,3],bP:[62,3],fs:[91,12]};
[...document.querySelectorAll('#tp button')].forEach(b=>{if(b.textContent=='🏃')b.id='bRun';if(b.textContent=='👁')b.id='bLook'});
let st={pos:{},sc:1};try{Object.assign(st,JSON.parse(localStorage.getItem('ls_ctl'))||{})}catch(e){}
const sv=()=>{try{localStorage.setItem('ls_ctl',JSON.stringify(st))}catch(e){}};
function apply(){document.documentElement.style.setProperty('--cs',st.sc);for(const k in DEF){const e=document.getElementById(k);if(!e)continue;const p=st.pos[k]||DEF[k],s=e.style;s.setProperty('right','auto','important');s.setProperty('bottom','auto','important');s.setProperty('left',p[0]+'%','important');s.setProperty('top',p[1]+'%','important')}}
apply();
let ed=0,drag=null,from='set';
const bar=document.createElement('div');bar.id='edb';bar.innerHTML='Перетащи кнопки куда удобно <button id="edr">Сбросить</button><button id="edo">Готово</button>';document.body.appendChild(bar);
const cl=(v,a,b)=>Math.max(a,Math.min(b,v));
addEventListener('pointerdown',e=>{if(!ed)return;const t=e.target.closest('#tp button,#joy,#fs');if(!t||!DEF[t.id])return;e.preventDefault();e.stopPropagation();const r=t.getBoundingClientRect();drag={e:t,dx:e.clientX-r.left,dy:e.clientY-r.top}},true);
addEventListener('pointermove',e=>{if(!drag)return;const r=drag.e.getBoundingClientRect(),W=innerWidth,H=innerHeight;st.pos[drag.e.id]=[+cl((e.clientX-drag.dx)/W*100,0,100-r.width/W*100).toFixed(1),+cl((e.clientY-drag.dy)/H*100,0,100-r.height/H*100).toFixed(1)];apply()},true);
addEventListener('pointerup',()=>{if(drag){drag=null;sv()}},true);
function enter(f){from=f;ed=1;document.body.classList.add('ctl','ed');['menu','set','pause'].forEach(i=>$(i).classList.remove('on'));$('tp').style.display='block';bar.style.display='flex'}
function leave(){ed=0;document.body.classList.remove('ctl','ed');bar.style.display='none';$('tp').style.display=G.state=='play'&&touch?'block':'none';$(from).classList.add('on')}
$('edo').onclick=leave;$('edr').onclick=()=>{st.pos={};sv();apply()};
const SZ=[.8,1,1.2,1.4],mk=(t,f)=>{const b=document.createElement('button');b.textContent=t;b.onclick=f;return b};
addEventListener('ctl-ready',apply);
const b2=mk('',()=>{st.sc=SZ[(SZ.indexOf(st.sc)+1)%SZ.length]||1;sv();apply();b2.textContent='Размер кнопок: '+Math.round(st.sc*100)+'%'});b2.textContent='Размер кнопок: '+Math.round(st.sc*100)+'%';
const sp=document.querySelector('#set .pn');sp.insertBefore(mk('Расположение кнопок',()=>enter('set')),sp.querySelector('.bk'));sp.insertBefore(b2,sp.querySelector('.bk'));
$('pause').querySelector('.pn').appendChild(mk('Расположение кнопок',()=>enter('pause')));
})();
