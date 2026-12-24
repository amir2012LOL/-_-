(()=>{
const me=()=>S.world.me||(S.world.me={h:20,f:20}),boxes=()=>S.world.box||(S.world.box={});
const st=document.createElement('style');st.textContent=`#bars{position:absolute;left:2%;top:13%;z-index:6;pointer-events:none;font:12px sans-serif;color:#fff;text-shadow:1px 1px #000}#bars .row{display:flex;gap:1px;margin-bottom:3px;height:var(--ic)}#bars img{width:var(--ic);height:var(--ic);image-rendering:pixelated;display:block}#bars{--ic:clamp(12px,3.4vmin,19px)}#bars.low .hp{animation:lw .5s infinite}@keyframes lw{50%{transform:translateY(-2px)}}
#box{position:fixed;inset:0;z-index:50;display:none;background:#000a;align-items:center;justify-content:center}#box>div{background:#c6c6c6;border:3px solid;border-color:#fff #555 #555 #fff;padding:6px;font:bold 12px monospace;color:#333}#box .g{display:grid;grid-template-columns:repeat(9,var(--c));margin:3px 0}#box .c{width:var(--c);height:var(--c);box-sizing:border-box;background:#8b8b8b;border:2px solid;border-color:#373737 #fff #fff #373737;position:relative}#box img{width:100%;height:100%;image-rendering:pixelated}#box b{position:absolute;right:1px;bottom:0;color:#fff;text-shadow:1px 1px #000}#box button{float:right}`;document.head.appendChild(st);
const bars=document.createElement('div');bars.id='bars';$('c').parentNode.appendChild(bars);
const ov=document.createElement('div');ov.id='box';document.body.appendChild(ov);
let cur=null;
function show(){const a=boxes()[cur],cell=(s,i,w)=>`<div class="c" data-w="${w}" data-i="${i}">${s?`<img src="${ico(s.id).toDataURL()}"><b>${s.n>1?s.n:''}</b>`:''}</div>`;
ov.style.setProperty('--c',Math.min(innerWidth/11,(innerHeight-70)/(Math.ceil(a.length/9)+Math.ceil(S.inv.length/9)+.4))+'px');
ov.innerHTML=`<div><button>✕</button>${a.length>27?'Большой сундук':'Сундук'}<div class="g">${a.map((s,i)=>cell(s,i,'b')).join('')}</div>Инвентарь<div class="g">${S.inv.map((s,i)=>cell(s,i,'p')).join('')}</div></div>`}
ov.onclick=e=>{if(e.target.tagName=='BUTTON'){ov.style.display='none';G.invOpen=false;ui();window.save&&save();return}
const c=e.target.closest('.c');if(!c)return;const b=boxes()[cur],from=c.dataset.w=='b'?b:S.inv,to=from==b?S.inv:b,i=+c.dataset.i,s=from[i];if(!s)return;
let j=to.findIndex(x=>x&&x.id==s.id);if(j<0)j=to.findIndex(x=>!x);if(j<0)return toast('Нет места');
if(to[j])to[j].n+=s.n;else to[j]={...s};from[i]=null;show();ui()};
const POOL=[['wood',2,8,10],['stone',2,8,9],['fiber',2,6,9],['berry',2,6,7],['torch',2,6,7],['seed',1,4,6],['wheat',1,4,6],['meat',1,3,5],['steak',1,3,5],['bread',1,3,5],['crystal',1,4,4],['feather',1,3,4],['axe',1,1,2],['pick',1,1,2],['hoe',1,1,2],['shovel',1,1,2],['sword',1,1,2],['bucket',1,1,2],['spear',1,1,2],['glaive',1,1,1],['bandage',1,3,8],['helmet',1,1,1],['boots',1,1,1],['shield',1,1,1],['chest2',1,1,1],['helmet2',1,1,1]];
function roll(a,e){const [lo,hi]=e.big?[10,16]:(e.key=='cdeep'||e.key=='park')?[6,10]:[4,7],n=Math.min(a.length,lo+Math.floor(Math.random()*(hi-lo+1))),pool=POOL.slice(),slots=a.map((_,i)=>i);
for(let k=0;k<n&&pool.length;k++){let r=Math.random()*pool.reduce((t,q)=>t+q[3],0),j=0;while(j<pool.length-1&&(r-=pool[j][3])>=0)j++;const q=pool.splice(j,1)[0],si=slots.splice(Math.floor(Math.random()*slots.length),1)[0];a[si]={id:q[0],n:q[1]+Math.floor(Math.random()*(q[2]-q[1]+1))}}}
function open(e){cur=e.key;const B=boxes();if(!B[cur]){const a=B[cur]=Array(e.big?54:27).fill(null);if(!S.fl[cur]&&cur!='big')roll(a,e);S.fl[cur]=1;try{sv()}catch(_){}}G.invOpen=true;ov.style.display='flex';show()}
function prep(L){if(L.lv=='cave'&&!L.E.some(e=>e.key=='big'))L.E.push({t:'chest',x:325,y:116,key:'big',big:1,c:[],act(){}});
L.E.forEach(e=>{if(e.t!='chest'||e.boxed)return;e.boxed=1;if(e.key=='cdeep')e.loot=[['crystal',5],['torch',3],['steak',3]];else if(e.key=='park'){e.loot=[['crystal',15],['sword',1],['steak',8],['torch',6]]}else e.loot=(e.c||[]).map(k=>[k,2]);e.act=()=>open(e)})}
const d0=window.drawE;window.drawE=e=>{if(e.t=='chest'&&e.big){const x=e.x,n=G.near;if(n==e)G.near=null;e.x=x-6;d0(e);G.near=n;e.x=x+6;d0(e);e.x=x}else d0(e)};
let last=0;const u0=window.upd;
window.upd=()=>{if(!G.L)return u0();prep(G.L);const m=me(),was=G.pcd>0;u0();const L=G.L,p=G.p;
if(!was&&G.pcd>0)m.h-=armDmg(3);
if(!(G.pcd>0))L.E.some(e=>{if(e.t=='dino'&&e.k=='comp'&&!e.dead&&e.hurt>0&&Math.abs(e.x-p.x)<12&&Math.abs(e.y-p.y)<18){G.pcd=60;G.kb=Math.sign(p.x-e.x||1)*2.5;if(Math.random()>=Math.min(.75,armDef()*.06))m.h-=1;return true}});
if(G.dlg||G.lock||G.cine)return;last++;
if(last%(K.run||K.shift?600:1200)==0&&m.f>0)m.f--;
if(last%180==0&&m.f>=14&&m.h<20)m.h++;
if(last%300==0&&m.f==0&&m.h>2)m.h--;
if(m.h<=0){m.h=20;m.f=Math.max(m.f,10);go(S.lv,S.lv=='deep'?60:110);toast('Вы потеряли сознание и очнулись у входа',3000)}};
const PX=(rows,pal,l,r)=>{const c=document.createElement('canvas');c.width=c.height=9;const q=c.getContext('2d');rows.forEach((row,y)=>[...row].forEach((ch,x)=>{if(ch=='.')return;const p=pal[ch];q.fillStyle=(x<4.5?l:r)?p[0]:p[1];q.fillRect(x,y,1,1)}));return c.toDataURL()};
const HR=['.ooo.ooo.','oHHRoRRRo','oHRRRRRRo','oRRRRRRRo','oRRRRRRDo','.oRRRRDo.','..oRRDo..','...oRo...','....o....'],HP={o:['#1a0000','#0c0405'],R:['#e8262a','#3b2326'],H:['#ff9a9a','#4a3033'],D:['#9a0f14','#2e1a1c']};
const DR=['..ooooo..','.oMMMMMo.','oMHMMMMMo','oMHMMMMMo','oMMMMMMDo','.oMMMMDo.','..oDDoWo.','....oWWWo','.....ooo.'],DP={o:['#2a1000','#120a04'],M:['#d4802e','#3a2f26'],H:['#f6b866','#463a2e'],D:['#8a4a18','#2c231a'],W:['#f4ecd8','#5a5348']};
const IM={h:[PX(HR,HP,0,0),PX(HR,HP,1,0),PX(HR,HP,1,1)],f:[PX(DR,DP,0,0),PX(DR,DP,0,1),PX(DR,DP,1,1)]};
let lastK='';
setInterval(()=>{const on=G.state=='play';bars.style.display=on?'block':'none';if(!on){ov.style.display='none';return}const m=me(),h=Math.max(0,Math.min(20,Math.round(m.h))),f=Math.max(0,Math.min(20,Math.round(m.f))),k=h+','+f;if(k==lastK)return;lastK=k;
let a='',b='';for(let i=0;i<10;i++){const v=h-i*2,n=v>=2?2:v==1?1:0;a+=`<img src="${n==2?IM.h[2]:n==1?IM.h[1]:IM.h[0]}">`}
for(let i=0;i<10;i++){const v=f-(9-i)*2,n=v>=2?2:v==1?1:0;b+=`<img src="${n==2?IM.f[2]:n==1?IM.f[1]:IM.f[0]}">`}
bars.classList.toggle('low',h<=6);bars.innerHTML=`<div class="row hp">${a}</div><div class="row">${b}</div>`},200);
})();
