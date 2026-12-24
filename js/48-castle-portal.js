/* ===== ПОРТАЛ У ВОРОТ ЗАМКА: выход на поверхность ===== */
(()=>{
const b0=window.build;window.build=lv=>{const L=b0(lv);if(lv=='castle')L.E.push({t:'cx',dr:'surf',portal:1,x:112,y:150,act(){if(G.fadeB)return;snd(760);fade(()=>{go('forest',690);toast('Портал вынес тебя на поверхность!',3000)})}});return L};
const d0=window.drawE;window.drawE=function(e){if(!e.portal)return d0.apply(this,arguments)};
const w0=window.draw;window.draw=function(){w0.apply(this,arguments);const L=G.L;if(!L||L.lv!='castle'||G.state!='play'||G.cs)return;const e=L.E.find(q=>q.portal);if(!e)return;
 const x=e.x-cam,y=e.y-22,t=G.t;if(x<-30||x>350)return;X.save();X.setTransform(2,0,0,2,0,0);
 const el=(c,rx,ry)=>{X.fillStyle=c;X.beginPath();X.ellipse(x,y,rx,ry,0,0,7);X.fill()};
 el('rgba(90,220,255,.22)',19+Math.sin(t/9)*2,27);el('#7a4ae8',14,22);el('#38c8e8',11,19);el('#14143a',7,14);
 for(let i=0;i<10;i++){const a=t/14+i*.63,r=1-((t/60+i/10)%1);X.fillStyle='#e8ffff';X.fillRect(x+Math.cos(a)*11*r,y+Math.sin(a)*19*r,1.5,1.5)}
 X.font='bold 6px sans-serif';X.textAlign='center';const s=G.near==e?'На поверхность (E)':'Портал';X.fillStyle='rgba(20,16,32,.85)';const n=X.measureText(s).width+8;X.fillRect(x-n/2,e.y-60,n,10);X.fillStyle='#fff';X.fillText(s,x,e.y-53);X.restore()};
})();
