/* ===== страховки от потери предметов и тупиков ===== */
(()=>{
/* вещи на земле сохраняются вместе с игрой */
const sync=()=>{const L=G.L;if(!L||!S.world||L._w!==S.world)return;const a=new Set([...(L.all||[]),...L.E]);
 (S.world.drops||(S.world.drops={}))[L.lv=='dig'?'deep':L.lv]=[...a].filter(e=>e.t=='drop'&&!e.rm).map(e=>({id:e.id,n:e.n,x:e.x,y:e.y+(L.off||0)}))};
const s0=window.save;window.save=function(){try{sync()}catch(e){console.error(e)}return s0.apply(this,arguments)};
const g0=window.go;window.go=function(){try{sync()}catch(e){console.error(e)}return g0.apply(this,arguments)};
const b0=window.build;window.build=function(lv){const o=b0.apply(this,arguments);o._w=S.world;
 ((S.world&&S.world.drops&&S.world.drops[o.lv])||[]).forEach(d=>{if(IT[d.id])o.E.push({t:'drop',id:d.id,n:d.n,x:d.x,y:d.y,tm:30})});
 /* если кристаллы потрачены до задания Макса, в лесу появляются новые */
 if(o.lv=='forest'&&o.gy&&S.ch>=5&&S.ch<=7&&!(S.fl.q&&S.fl.q.max==2)){
  const left=o.E.filter(e=>(e.t=='item'&&!S.fl[e.key]||e.t=='drop')&&e.id=='crystal').length,need=3-cnt('crystal')-left;
  for(let i=0;i<need;i++){const x=[760,900,1040][i];o.E.push({t:'item',id:'crystal',x,y:o.gy(x)-6,key:'mx'+(S.fl.mxn=(S.fl.mxn||0)+1),pin:1})}}
 return o};
})();
