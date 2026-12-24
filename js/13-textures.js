(()=>{
const TX={},tx=k=>{if(TX[k])return TX[k];const c=document.createElement('canvas');c.width=c.height=32;const x=c.getContext('2d'),R=(f,a,b,w,h)=>{x.fillStyle=f;x.fillRect(a,b,w,h)};let s=k.length*97;const r=n=>(s=s*16807%2147483647)%n;
if(k=='stone'||k=='furnace'){R('#555',0,0,32,32);for(let j=0;j<32;j+=8)for(let i=-(j%16)/2;i<32;i+=10){R(['#888','#7a7a7a','#969696'][r(3)],i+1,j+1,8,6);R('#aaa',i+2,j+1,5,1)}}
else{R('#a9844f',0,0,32,32);for(let j=0;j<32;j+=8){R('#6e5230',0,j+7,32,1);R('#6e5230',r(26),j,1,7);for(let i=0;i<7;i++)R(r(2)?'#bc965c':'#94713f',r(28),j+r(6),4,1)}}
if(k=='furnace'){R('#222',0,0,32,2);R('#999',2,14,28,4);R('#0a0a0a',6,5,20,7);R('#0a0a0a',6,20,20,10)}
if(k=='table'){R('#b5673a',0,0,32,9);for(let i=7;i<28;i+=7)R('#4a2a18',i,0,2,9);R('#4a2a18',0,4,32,1);R('#3a2414',0,9,32,2);R('#3a2414',2,9,3,23);R('#3a2414',27,9,3,23);R('#ccc',9,16,4,9);R('#ccc',19,14,6,4);R('#3a2414',21,18,2,9)}
R('#0006',0,31,32,1);R('#0006',31,0,1,32);R('#fff3',0,0,32,1);return TX[k]=c};
window.TX=tx;
const W2=()=>{const w=S.world;w.gone=w.gone||{};w.pl=w.pl||[];return w};
const PLAN=[];
let blocks=[],built=null,ui_=null,clk=0,lastT=-1;
function prep(L){if(built===L)return;built=L;blocks=[];
if(L.gy)L.E.forEach(e=>{if(e.t=='item'&&!e.pin){const g=L.gy(e.x);if(e.y<g-20)e.y=g-6}});
if(L.lv=='forest')PLAN.forEach(([x,col])=>{const g=Math.floor(L.gy?L.gy(x+8):150);[...col].forEach((k,i)=>{const id=x+'_'+i;if(W2().gone[id])return;const b={id,x,y:g-16*(i+1),k:k=='s'?'stone':'wood',hp:k=='s'?6:4,sh:0};b.max=b.hp;b.s=[b.x,b.y,16,16];blocks.push(b);L.sol.push(b.s)})});
if(L.lv=='forest'&&L.gy)L.E.forEach(e=>{if(e.t!='item'||S.fl[e.key]||e.y<L.gy(e.x)-12)return;const b=blocks.find(q=>e.x>q.x-6&&e.x<q.x+22);if(b){let lo=b.x,hi=b.x+16;blocks.forEach(q=>{if(q.x<=hi&&q.x+16>=lo){lo=Math.min(lo,q.x);hi=Math.max(hi,q.x+16)}});e.x=(e.x-lo<hi-e.x)?lo-8:hi+8;e.y=L.gy(e.x)-5}});
W2().pl.forEach(ent)}
function ent(o){if(o.lv!=G.L.lv)return;G.L.E.push({t:'station',o,x:o.x+8,y:o.y+16,act(){ui_=o;open()}})}
const s0=window.solids;window.solids=()=>{s0();if(!G.L)return;
const put=(k,x,y)=>X.drawImage(tx(k),x-cam,y,16,16);
blocks.forEach(b=>{const j=b.sh>0?Math.sin(b.sh*2):0;if(b.sh>0)b.sh--;put(b.k,b.x+j,b.y);const n=b.max-b.hp;if(n){X.strokeStyle='#111';X.lineWidth=.7;X.beginPath();for(let i=0;i<Math.ceil(n/b.max*7);i++){const a=i*2.4,cx=b.x-cam+8+j,cy=b.y+8;X.moveTo(cx,cy);X.lineTo(cx+Math.cos(a)*4,cy+Math.sin(a)*5);X.lineTo(cx+Math.cos(a+.4)*8,cy+Math.sin(a+.4)*8)}X.stroke()}});
W2().pl.forEach(o=>{if(o.lv==G.L.lv){put(o.k,o.x,o.y);if(o.job){X.fillStyle=G.t%20<10?'#ff9a20':'#ffd040';X.fillRect(o.x-cam+3,o.y+10,10,5)}}})};
const b0=window.bgLv;window.bgLv=()=>{b0();if(G.L.lv!='forest')return;X.fillStyle='rgba(255,255,255,.5)';for(let i=0;i<5;i++){const x=(i*83+G.t*(.05+i*.01))%400-40,y=12+(i*17)%34;[[0,3,30,6],[7,0,14,5],[16,2,18,5]].forEach(a=>X.fillRect(x+a[0],y+a[1],a[2],a[3]))}};
const chips=(x,y,c,n)=>{for(let i=0;i<n;i++)G.fx.push({x,y,vx:(Math.random()-.5)*2.4,vy:-Math.random()*2,t:24,c})};
const a0=window.attack;window.attack=()=>{if(G.state!='play'||G.dlg||G.lock||G.invOpen||G.pause||G.cd>0)return;const p=G.p,s=S.inv[G.sel],id=s&&s.id,L=G.L;
if((id=='table'||id=='furnace')&&(L.lv=='forest'||L.lv=='cave')){const x=Math.floor((p.x+p.d*18)/16)*16,y=Math.floor(L.gy?L.gy(x+8):150)-16;if(W2().pl.some(o=>o.lv==L.lv&&o.x==x)||blocks.some(b=>b.x==x))return toast('Здесь занято');const o={k:id,lv:L.lv,x,y};W2().pl.push(o);ent(o);take(id,1);G.cd=20;return}
const b=blocks.find(b=>{const d=(b.x+8-p.x)*p.d;return d>-4&&d<24&&b.y<p.y+2&&b.y+16>p.y-30&&!blocks.some(u=>u.x==b.x&&u.y<b.y)});
if(b&&id!=(b.k=='stone'?'pick':'axe')){toast(b.k=='stone'?'Камень добывают киркой':'Дерево рубят топором');return a0()}
if(b){G.cd=14;G.swing=14;const fast=1;b.hp-=2;b.sh=10;snd(b.k=='stone'?150:210);const c=b.k=='stone'?'#999':'#b08850';chips(b.x+8,b.y+6,c,5);
if(b.hp<=0){if(!add(b.k,b.k=='stone'?2:1)){b.hp=1;return}chips(b.x+8,b.y+8,c,16);blocks.splice(blocks.indexOf(b),1);L.sol.splice(L.sol.indexOf(b.s),1);W2().gone[b.id]=1;sv()}return}
a0()};
const box=document.createElement('div');box.id='stbox';box.style.cssText='position:fixed;inset:0;z-index:50;display:none;background:#000a;align-items:center;justify-content:center;font:bold 13px monospace;color:#222';document.body.appendChild(box);
const REC=[['furnace','SSSS SSSS',1],['pick','SSS W  W ',1,{wood:3,stone:3,fiber:2}],['axe','SS SW  W ',1,{wood:3,stone:2,fiber:2}],['sword',' S  S  W ',1,{wood:2,stone:4,fiber:2}]];
const img=k=>k?`<img src="${(TX[k]||k=='table'||k=='furnace'?tx(k):k=='W'?tx('wood'):k=='S'?tx('stone'):ico(k)).toDataURL()}" style="width:100%;height:100%;image-rendering:pixelated">`:'';
const cell=h=>`<div style="width:30px;height:30px;background:#8b8b8b;border:2px solid;border-color:#373737 #fff #fff #373737">${h}</div>`;
function open(){G.invOpen=true;box.style.display='flex';const o=ui_;let h='';
if(o.k=='table')h=REC.map((r,i)=>`<div data-r="${i}" style="display:flex;gap:8px;align-items:center;margin:4px"><div style="display:grid;grid-template-columns:repeat(3,34px)">${[...r[1]].map(c=>cell(c==' '?'':img(c))).join('')}</div>➜${cell(img(r[0]))}<small>${Object.entries(r[3]||{stone:8}).map(([k,v])=>`<span style="color:${cnt(k)>=v?'#063':'#900'}">${IT[k][1]} ${cnt(k)}/${v}</span>`).join('<br>')}</small></div>`).join('');
else h=[['meat','steak','Жарить мясо'],['wheat','bread','Испечь хлеб (3 пшеницы)']].map(r=>`<div data-f="${r[0]},${r[1]}" style="display:flex;gap:6px;align-items:center;margin:8px">${cell(img(r[0]))}+${cell(img('W'))}➜${cell(img(r[1]))} ${r[2]}</div>`).join('')+(o.job?'Печь работает…':'');
box.innerHTML=`<div style="background:#c6c6c6;padding:8px;max-height:92%;overflow:auto"><button data-x>✕ Закрыть</button> <button data-t>Забрать блок</button><br>${o.k=='table'?'Верстак: нажмите на рецепт':'Печь: нажмите на рецепт'}<div style="display:flex;flex-wrap:wrap;max-width:420px">${h}</div></div>`}
const close=()=>{box.style.display='none';G.invOpen=false;ui();window.save&&save()};
box.onclick=e=>{const o=ui_,d=s=>e.target.closest(s);if(d('[data-x]'))return close();
if(d('[data-t]')){if(o.job)return toast('Печь ещё работает');if(!add(o.k,1))return;W2().pl.splice(W2().pl.indexOf(o),1);G.L.E=G.L.E.filter(q=>q.o!==o);return close()}
if(d('[data-r]')){const r=REC[d('[data-r]').dataset.r],c=Object.entries(r[3]||{stone:8});if(c.some(([k,v])=>cnt(k)<v))return toast('Не хватает ресурсов');if(!S.inv.includes(null)&&!cnt(r[0])&&!c.some(([k,v])=>S.inv.some(q=>q&&q.id==k&&q.n<=v)))return toast('Инвентарь полон');c.forEach(([k,v])=>take(k,v));add(r[0],1);toast('Готово: '+IT[r[0]][1]);open()}
if(d('[data-f]')){const[a,b]=d('[data-f]').dataset.f.split(',');if(o.job)return toast('Печь занята');const need=a=='wheat'?3:1;if(cnt(a)<need||!cnt('wood'))return toast(a=='wheat'?'Нужны 3 пшеницы и 1 дерево':'Нужны мясо и дерево');take(a,need);take('wood',1);o.job={out:b,t:300};open()}};
const hud=document.createElement('div');hud.style.cssText='position:absolute;right:2%;top:2%;z-index:6;background:#000a;color:#fff;padding:3px 8px;font:bold 13px monospace;pointer-events:none';$('c').parentNode.appendChild(hud);
const u0=window.upd;window.upd=()=>{if(!G.L)return u0();prep(G.L);const w=W2();
if(Math.abs(G.tod-lastT)>.01)w.clk=nf(G.tod)>.5?300:0;u0();
w.clk=((w.clk||0)+1/60)%600;const c=w.clk,t=c%300,night=c>=300;
lastT=G.tod=night?(t<270?.55+t/270*.35:.9+(t-270)/30*.099):(t<270?t/270*.4:.4+(t-270)/30*.15);
w.pl.forEach(o=>{if(o.job&&--o.job.t<=0){if(add(o.job.out,1)){toast('Печь: готово');o.job=null}else o.job.t=300}})};
let hk='';setInterval(()=>{const vis=G.state=='play'&&G.L&&!['home','bed','hut','pine'].includes(G.L.lv)&&!/^h_/.test(G.L.lv)?'block':'none';const c=S.world.clk||0,l=Math.ceil(300-c%300),t=(c>=300?'🌙 Ночь ':'☀ День ')+Math.floor(l/60)+':'+String(l%60).padStart(2,'0');if(vis+t!==hk){hk=vis+t;hud.style.display=vis;hud.textContent=t}},250);
})();
