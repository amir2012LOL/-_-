(()=>{const L={bp:'Новая игра',bc:'Продолжить',bs:'Настройки',ba:'Достижения',bq:'Выход'};
const set=()=>{for(const k in L){const b=document.getElementById(k);if(b&&b.textContent!==L[k])b.textContent=L[k]}};
set();setInterval(set,500)})();
