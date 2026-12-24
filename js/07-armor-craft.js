(function(){
const NEW={helmet:['Шлем из перьев',{feather:1,fiber:2},'#e8e0c0'],chest:['Нагрудник',{fiber:4,wood:2},'#8a6a3a'],legs:['Поножи',{fiber:3},'#5a7a3a'],boots:['Ботинки',{fiber:2,wood:1},'#6a4020'],shield:['Щит',{wood:4,stone:1},'#a87838']},AK=Object.keys(NEW);
const SH=[[[3,4,10,7],[3,9,3,4],[10,9,3,4]],[[2,3,3,4],[11,3,3,4],[4,4,8,10]],[[4,2,8,4],[4,6,3,9],[9,6,3,9]],[[3,6,4,8],[9,6,4,8],[2,12,5,3],[9,12,5,3]],[[3,2,10,8],[5,10,6,3],[7,13,2,2]]];
AK.forEach((k,i)=>{IT[k]=['🛡',NEW[k][0]];DESC[k]=i<4?'Броня: меньше отбрасывает от ударов':'Щит во второй руке';DR[k]=x=>{SH[i].forEach(r=>{x.fillStyle=NEW[k][2];x.fillRect(...r);x.fillStyle='rgba(255,255,255,.35)';x.fillRect(r[0],r[1],r[2],1)})}});
const NEW2={helmet:['Каменный шлем',{stone:4,fiber:2,feather:1},'#8d94a6'],chest:['Каменный нагрудник',{stone:8,fiber:4},'#7c8497'],legs:['Каменные поножи',{stone:6,fiber:3},'#6f778a'],boots:['Каменные ботинки',{stone:4,fiber:2},'#5d6578'],shield:['Каменный щит',{wood:3,stone:5},'#9aa2b4']};
AK.forEach((k,i)=>{const id=k+'2';IT[id]=['🛡',NEW2[k][0]];DESC[id]=i<4?'Каменная броня: защита вдвое лучше':'Каменный щит: защита вдвое лучше';DR[id]=x=>{SH[i].forEach(r=>{x.fillStyle=NEW2[k][2];x.fillRect(...r);x.fillStyle='rgba(255,255,255,.4)';x.fillRect(r[0],r[1],r[2],1);x.fillStyle='rgba(0,0,0,.3)';x.fillRect(r[0],r[1]+r[3]-1,r[2],1)})}});
const NEW3={helmet:['Костяной шлем',{feather:3,meat:1,stone:2},'#e6dcc0'],chest:['Костяной нагрудник',{feather:3,meat:3,stone:4},'#d8ccaa'],legs:['Костяные поножи',{feather:2,meat:2,stone:3},'#cabd98'],boots:['Костяные ботинки',{feather:1,meat:1,stone:2},'#b8aa84'],shield:['Костяной щит',{feather:2,meat:2,wood:4},'#d8ccaa']};
const NEW4={helmet:['Кристальный шлем',{crystal:4,stone:2,fiber:1},'#5fd8ee'],chest:['Кристальный нагрудник',{crystal:7,stone:4,fiber:2},'#44c0e0'],legs:['Кристальные поножи',{crystal:5,stone:3,fiber:2},'#38a8cc'],boots:['Кристальные ботинки',{crystal:3,stone:2,fiber:1},'#2c90b8'],shield:['Кристальный щит',{crystal:5,stone:3,wood:2},'#5fd8ee']};
[[3,NEW3,'Костяная броня'],[4,NEW4,'Кристальная броня']].forEach(([n,N,t])=>AK.forEach((k,i)=>{const id=k+n;IT[id]=['🛡',N[k][0]];DESC[id]=t+(n==3?': крепче каменной':': самая крепкая');DR[id]=x=>{SH[i].forEach(r=>{x.fillStyle=N[k][2];x.fillRect(...r);x.fillStyle='rgba(255,255,255,.5)';x.fillRect(r[0],r[1],r[2],1);x.fillStyle='rgba(0,0,0,.3)';x.fillRect(r[0],r[1]+r[3]-1,r[2],1)})}}));
window.armTier=a=>+((a.id.match(/\d$/)||[1])[0]);
window.armDef=()=>{const A=(S.world&&S.world.ar)||[];return Math.round(A.reduce((t,a)=>t+(a?[0,1,2,2.4,3][armTier(a)]:0),0))};
window.armDmg=n=>{const d=armDef();return Math.max(1,Math.round(n*(1-Math.min(d>12?.85:d>10?.8:.7,d*.07))))};
IT.table=['🛠','Верстак'];IT.furnace=['🔥','Печь'];['table','furnace'].forEach(k=>{DESC[k]='Возьмите в руку и нажмите ⚔, чтобы поставить';DR[k]=x=>x.drawImage(window.TX?TX(k):new Image(),0,0,16,16)});
const REC=[['table',{wood:4},1],['axe',{wood:3,stone:2,fiber:2},1],['pick',{wood:3,stone:3,fiber:2},1],['hoe',{wood:2,stone:2,fiber:1},1],['shovel',{wood:2,stone:1,fiber:1},1],['sword',{wood:2,stone:4,fiber:2},1],['torch',{wood:1,fiber:1},2],['bucket',{wood:2,stone:3},1],['bread',{wheat:3},1],['bandage',{fiber:3},2],['stew',{steak:1,berry:2,wood:1},1],...AK.map(k=>[k,NEW[k][1],1]),...AK.map(k=>[k+'2',NEW2[k][1],1]),...AK.map(k=>[k+'3',NEW3[k][1],1]),...AK.map(k=>[k+'4',NEW4[k][1],1])];
const pad=()=>{while(S.inv.length<36)S.inv.push(null);S.world.cg=S.world.cg||[null,null,null,null];S.world.ar=S.world.ar||[null,null,null,null,null]};
const arr=t=>t=='i'?S.inv:t=='c'?S.world.cg:S.world.ar;
let sel=null,book=false,want=null;
const st=document.createElement('style');st.textContent=`#inv{position:fixed;z-index:9;background:#000b;font-size:14px;overflow:auto}
.mc{--s:calc(min(94vw,92vh,500px)/9.6);width:calc(var(--s)*9 + 14px);background:#c6c6c6;color:#333;border:3px solid;border-color:#fff #555 #555 #fff;padding:7px;margin:auto}
.mc .s{width:var(--s);height:var(--s);box-sizing:border-box;background:#8b8b8b;border:2px solid;border-color:#373737 #fff #fff #373737;position:relative;display:flex;align-items:center;justify-content:center;flex:none}
.mc .s.m{background:#d8d8a0}.mc img{width:84%;image-rendering:pixelated}.mc .s b{position:absolute;right:1px;bottom:-1px;color:#fff;text-shadow:1px 1px #000;font-size:12px}
.g9{display:grid;grid-template-columns:repeat(9,var(--s));margin-top:7px}.top{display:flex;align-items:flex-start}
#pv{width:calc(var(--s)*3);height:calc(var(--s)*4);background:#000;image-rendering:pixelated}.cg{display:grid;grid-template-columns:repeat(2,var(--s))}
.mc button{font-size:12px;padding:3px 8px;margin:3px 2px}#hot .sl{width:1.75em;height:1.75em}`;document.head.appendChild(st);
document.body.appendChild($('inv'));
const slot=(t,i,empty)=>{const s=arr(t)[i];return `<div class="s ${sel&&sel[0]==t&&sel[1]==i?'m':''}" data-t="${t}" data-i="${i}">${s?`<img src="${icoURL(s.id)}">${s.n>1?`<b>${s.n}</b>`:''}`:empty?`<img style="opacity:.25;filter:brightness(0)" src="${icoURL(empty)}">`:''}</div>`};
function match(){const h={};S.world.cg.forEach(s=>s&&(h[s.id]=(h[s.id]||0)+s.n));const ok=REC.filter(r=>Object.keys(r[1]).length==Object.keys(h).length&&Object.entries(r[1]).every(([k,v])=>h[k]>=v));const sum=r=>Object.values(r[1]).reduce((a,b)=>a+b);return ok.find(r=>r[0]==want)||ok.sort((a,b)=>sum(b)-sum(a))[0]}
function render(){pad();const r=match(),s=sel&&arr(sel[0])[sel[1]];
$('inv').innerHTML=`<div class="mc"><div class="top"><div>${AK.slice(0,4).map((k,i)=>slot('a',i,k)).join('')}</div><canvas id="pv" width="240" height="320"></canvas><div style="align-self:flex-end">${slot('a',4,'shield')}</div>
<div style="margin-left:auto"><b>Крафт</b> <span style="font-size:12px">🛡 ${window.armDef?armDef():0}</span><div style="display:flex;align-items:center;gap:4px"><div class="cg">${[0,1,2,3].map(i=>slot('c',i)).join('')}</div>➡<div class="s" data-res="1">${r?`<img src="${icoURL(r[0])}"><b>${r[2]>1?r[2]:''}</b>`:''}</div></div><button data-a="book">📗 Рецепты</button></div></div>
${book?`<div style="height:calc(var(--s)*3);overflow:auto;margin-top:7px">${REC.map(r=>`<button data-r="${r[0]}" style="opacity:${Object.entries(r[1]).every(([k,v])=>cnt(k)>=v)?1:.5}">${IT[r[0]][1]}: ${Object.entries(r[1]).map(([k,v])=>IT[k][1]+' '+v).join(', ')}</button>`).join('')}</div>`:`<div class="g9">${Array.from({length:27},(_,i)=>slot('i',i+9)).join('')}</div>`}
<div class="g9">${Array.from({length:9},(_,i)=>slot('i',i)).join('')}</div>
<div>${s?`<b>${IT[s.id][1]}</b> <button data-a="eat">Съесть</button><button data-a="drop">Выбросить</button>`:'Нажми на предмет, потом на ячейку'} <button data-a="x">Закрыть</button></div></div>`;doll()}
const fits=(t,i,s)=>t!='a'||!s||s.id.replace(/\d$/,'')==AK[i];
function stash(){S.world.cg.forEach((s,j)=>{if(!s)return;let q=S.inv.find(x=>x&&x.id==s.id);if(q)q.n+=s.n;else{const i=S.inv.indexOf(null);if(i<0)return;S.inv[i]=s}S.world.cg[j]=null})}
$('inv').onclick=e=>{const d=e.target.closest('[data-t]'),a=e.target.closest('[data-a]'),rb=e.target.closest('[data-r]');
if(e.target.closest('[data-res]')){const r=match();if(!r)return;if(!S.inv.includes(null)&&!cnt(r[0]))return toast('Инвентарь полон');Object.entries(r[1]).forEach(([k,v])=>S.world.cg.forEach((s,j)=>{if(s&&s.id==k&&v){const n=Math.min(v,s.n);s.n-=n;v-=n;if(!s.n)S.world.cg[j]=null}}));add(r[0],r[2]);snd(600);want=null}
else if(rb){const r=REC.find(r=>r[0]==rb.dataset.r);stash();if(!Object.entries(r[1]).every(([k,v])=>cnt(k)>=v))return toast('Не хватает ресурсов');Object.entries(r[1]).forEach(([id,n],j)=>{take(id,n);S.world.cg[j]={id,n}});want=r[0];book=false;sel=null}
else if(d){const t=d.dataset.t,i=+d.dataset.i;if(!sel){if(arr(t)[i])sel=[t,i]}else{const A=arr(sel[0]),B=arr(t),x=A[sel[1]],y=B[i];if(!(A===B&&sel[1]==i)&&x&&fits(t,i,x)&&fits(sel[0],sel[1],y)){if(y&&y.id==x.id){y.n+=x.n;A[sel[1]]=null}else{A[sel[1]]=y;B[i]=x}}sel=null}}
else if(a){const k=a.dataset.a;if(k=='x')return togInv();if(k=='book')book=!book;if(sel&&(k=='eat'||k=='drop')){const A=arr(sel[0]),s=A[sel[1]];if(k=='eat'){if(!window.FOOD[s.id])return toast('Это не еда');const fid=s.id;if(!--s.n)A[sel[1]]=null;window.feed(fid)}else{if(['tm','tablet','tablet_b','ipick','skykey'].includes(s.id))return toast('Этот предмет нужен по сюжету — выбросить нельзя');G.L.E.push({t:'drop',id:s.id,n:s.n,x:G.p.x+G.p.d*12,y:G.p.y-4,tm:90});A[sel[1]]=null}sel=null}}
sv();ui()};
window.togInv=function(){pad();G.invOpen=!G.invOpen;$('inv').classList.toggle('on',G.invOpen);sel=null;book=false;want=null;if(!G.invOpen){stash();sv()}ui()};
let look=0;addEventListener('pointermove',e=>{const c=$('pv');if(c){const r=c.getBoundingClientRect();look=Math.max(-1,Math.min(1,(e.clientX-r.left-r.width/2)/120))}});
function doll(){const c=$('pv');if(!c||!G.invOpen)return;if(window.doll2)return doll2(c,look);const x=c.getContext('2d'),A=S.world.ar,o=Math.round(look*3),sw=Math.round(Math.sin(Date.now()/500));
const B=(col,a,b,w,h)=>{x.fillStyle=col;x.fillRect(a,b,w,h);x.fillStyle='rgba(0,0,0,.28)';x.fillRect(look>0?a:a+w-3,b,3,h);x.fillStyle='rgba(255,255,255,.12)';x.fillRect(a,b,w,2)};
x.clearRect(0,0,60,80);B('#7a4b2a',17,28,26,18);
[[21,0],[30,1]].forEach(([a])=>{B(A[2]?NEW.legs[2]:'#2b3a67',a,48,9,22);B(A[3]?NEW.boots[2]:'#e8e8e8',a,68,9,A[3]?8:6);x.fillStyle='#d33';x.fillRect(a,71,9,1)});
B(A[1]?NEW.chest[2]:'#d33',21,26,18,23);B('#d33',12,26+sw,9,11);B('#d33',39,26-sw,9,11);B('#f1c27d',12,37+sw,9,12);B('#f1c27d',39,37-sw,9,12);
B('#f1c27d',20,6,20,20);B('#5a3320',19,3,22,7);B('#5a3320',19,10,3,8);B('#5a3320',38,10,3,6);
[24,33].forEach(a=>{x.fillStyle='#fff';x.fillRect(a+o,14,4,3);x.fillStyle='#1b1030';x.fillRect(a+1+o+(o>0),14,2,3)});x.fillStyle='#b0524a';x.fillRect(27+o,21,6,2);
if(A[0]){B(NEW.helmet[2],18,1,24,10);x.fillStyle='#d33';x.fillRect(28,0,4,4)}if(A[4]){B(NEW.shield[2],41,38,15,20);x.fillStyle='#888';x.fillRect(46,45,5,6)}}
setInterval(doll,80);
window.ui=function(){const q=$('quest');q.style.display=S.hint&&G.state=='play'?'block':'none';q.textContent='Гл.'+S.ch+' · '+Q();$('hot').innerHTML=Array.from({length:9},(_,i)=>{const s=S.inv[i];return `<div class="sl ${i==G.sel?'s':''}" data-i="${i}">${s?`<img src="${icoURL(s.id)}"><b>${s.n>1?s.n:''}</b>`:''}</div>`}).join('');if(G.invOpen)render()};
const s0=window.start;window.start=c=>{s0(c);pad();ui()};
addEventListener('keydown',e=>{if(G.state=='play'&&e.key>='6'&&e.key<='9'){G.sel=e.key-1;ui()}});
const m0=window.man;window.man=(x,y,d,o,mv)=>{m0(x,y,d,o,mv);const A=S.world&&S.world.ar;if(o!==LK.hero||!A||G.state!='play')return;[[0,-20,8,3],[1,-12,6,5],[2,-7,6,4],[3,-2,7,2]].forEach(([i,dy,w,h])=>A[i]&&R(x-w/2,y+dy,w,h,NEW[AK[i]][2]));if(A[4])R(x+d*4-2,y-12,4,7,NEW.shield[2])};
/* динозавры */
const steg=f=>{const k='_st'+f;if(window[k])return window[k];const c=window[k]=document.createElement('canvas');c.width=72;c.height=46;const x=c.getContext('2d'),E=(col,a,b,w,h)=>{x.fillStyle=col;x.beginPath();x.ellipse(a,b,w,h,0,0,7);x.fill()},T=(col,p)=>{x.fillStyle=col;x.beginPath();p.forEach((q,i)=>i?x.lineTo(...q):x.moveTo(...q));x.fill()};
[22,32,42,50].forEach((a,i)=>{x.fillStyle=i%2?'#56743a':'#3e5628';x.fillRect(a+((i+f)%2?3:-2),32,6,14)});T('#56743a',[[2,22],[22,22],[22,34]]);T('#eee',[[4,22],[2,14],[9,23]]);
[[16,20,7],[24,15,11],[34,12,13],[44,15,11],[52,20,7]].forEach(([a,b,h])=>T('#d8702a',[[a-6,b+6],[a,b-h],[a+6,b+6]]));E('#6a8e46',34,27,21,12);E('#a8bc70',36,33,15,5);E('#6a8e46',60,31,9,6);x.fillStyle='#111';x.fillRect(63,28,2,2);return c};
const d0=window.dino;window.dino=(k,x,y,d,s)=>{if(k=='steg')return blit(steg((G.t/14|0)%2),x,y+1,d,1);if(k=='brach'&&s==.8){const a=G.t/220+y;return d0(k,x+Math.sin(a)*45,y,Math.cos(a)>0?1:-1,s)}d0(k,x,y,d,s)};
const e0=window.drawE;window.drawE=e=>{if(e.t=='dino'&&!e.rex&&!e.mv){const t=G.t;G.t=0;e0(e);G.t=t}else e0(e)};
const b0=window.build;window.build=lv=>{const o=b0(lv);if(lv=='forest')[450,950].forEach(x=>o.E.push({t:'dino',k:'steg',x,x0c:x,y:o.gy(x),hp:8,mhp:8,tm:0,wv:0,d:1}));return o};
const u0=window.upd;window.upd=function(){const was=G.pcd>0;u0();if(!G.L)return;G.L.E.forEach(e=>{if(e.t=='dino'&&e.st!='walk'&&e.tm>50)e.tm=50});const A=S.world.ar;if(A&&!was&&G.pcd>0)G.kb*=1-A.filter(Boolean).length*.17;
if(G.p.g&&Math.abs(G.p.vx)>.5&&G.t%9==0)G.fx.push({x:G.p.x-G.p.d*4,y:G.p.y-1,vx:-G.p.d*.3,vy:-.4,t:16,c:'#b89a78'})};
/* атмосфера */
const w0=window.draw;window.draw=function(){w0();if(G.state!='play'||G.L.lv!='forest'&&G.L.lv!='lake')return;
for(let i=0;i<(G.lite?5:14);i++){const x=((i*53+G.t*(.15+i%3*.08)-cam*.8)%340+340)%340-10,y=(i*31+G.t*.22)%150;X.fillStyle=['#6ac848','#c8b040','#3a9a3c'][i%3];X.fillRect(x,y+Math.sin(G.t/20+i)*4,2,1.2)}
if(G.tod<.45&&!G.lite)for(let i=0;i<5;i++){const x=((i*150+Math.sin(G.t/60+i)*30-cam)%700+700)%700,y=105+i*5+Math.sin(G.t/17+i*2)*12,w=Math.abs(Math.sin(G.t/4+i))*3+.5;X.fillStyle=['#ffd23a','#ff7ab8','#6ad8ff'][i%3];X.fillRect(x-w,y,w,2);X.fillRect(x+.5,y,w,2)}};
})();
