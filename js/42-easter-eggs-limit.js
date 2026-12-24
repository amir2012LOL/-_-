/* не больше 2 пасхалок на локации: найденные уходят, на их место встают следующие */
(()=>{const b=window.build,NAME={tj:'cheese',pineh:'pine'},STEP=['ramen','shrek','mc','amg','cheese'],MAIN=['forest','lake','sky','deep','cave','castle','hut'];
window.build=function(lv){const o=b.apply(this,arguments);if(!o||!MAIN.includes(o.lv||lv))return o;
const F=S.fl.egf||{},egg=e=>e.t=='egg'||e.t=='y'||e.t=='z',keep=[];
o.E.filter(egg).sort((a,c)=>a.x-c.x).forEach(e=>{const n=NAME[e.k]||e.k,todo=e.k=='db'?!S.fl['eg_db'+e.n]:!F[n]||(STEP.includes(n)&&S.fl['eg_'+n]===1);
if(todo&&keep.length<2&&keep.every(q=>Math.abs(q.x-e.x)>=300))keep.push(e)});
o.E=o.E.filter(e=>!egg(e)||keep.includes(e));return o}})();
