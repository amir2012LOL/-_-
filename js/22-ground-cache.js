(()=>{
/* кэш земли между заходами на уровень (раньше каждый раз создавался новый холст ~4 МБ) */
const GCK={},b0=window.build;
window.build=lv=>{const o=b0(lv);o._k=lv+'|'+o.w+'|'+o.sol.length;if(GCK[o._k])o._gc=GCK[o._k];return o};
const d0=window.draw;
window.draw=function(){d0();const L=G.L;if(L&&L._gc&&L._k&&!GCK[L._k])GCK[L._k]=L._gc};
/* панель быстрого доступа перерисовывается только при изменении */
const u1=window.ui;let lk='';
window.ui=function(){const key=G.sel+'|'+S.inv.slice(0,9).map(s=>s?s.id+':'+s.n:'').join(',');
if(key===lk&&!G.invOpen){const q=$('quest');q.style.display=S.hint&&G.state=='play'?'block':'none';q.textContent='Гл.'+S.ch+' · '+Q();return}
lk=key;u1()};
})();
