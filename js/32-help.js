(()=>{const h=document.getElementById('help'),b=document.createElement('button');b.id='bHelp';b.textContent='Инструкция';
const q=document.getElementById('bq');q.parentNode.insertBefore(b,q);
const off=()=>h.classList.remove('on');b.onclick=()=>h.classList.add('on');document.getElementById('helpX').onclick=off;
addEventListener('keydown',e=>{if(e.key=='Escape')off()})})();
