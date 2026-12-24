(function(){
/* спринт */
const b=document.createElement('button');b.textContent='🏃';b.style.cssText='right:3%;bottom:30%';$('tp').appendChild(b);
b.onpointerdown=e=>{e.preventDefault();K.run=!K.run;b.style.background=K.run?'#2fb52f':'';toast(K.run?'Спринт включён':'Спринт выключен',900)};
/* подземный мир */
function deep(){const f=S.fl,W=S.world,o={lv:'deep',E:[],sol:[],w:1800},E=o.E,S2=o.sol;
for(let x=0;x<1400;x+=20){S2.push([x,0,20,14+(x*7%17)]);if((x>=420&&x<480)||(x>=940&&x<1000))continue;const y=148+(x/20%3)*2;S2.push([x,y,20,180-y])}

for(let x=1400;x<1800;x+=20)S2.push([x,0,20,14]);[[1470,126,28],[1530,104,24],[1590,104,20],[1645,80,20],[1700,100,18],[1750,90,50]].forEach(a=>S2.push([a[0],a[1],a[2],180-a[1]]));S2.push([1400,148,40,32]);E.push({t:'chest',x:1778,y:90,key:'park',big:1,act(){}});
o.gy=x=>{let y=150;S2.forEach(s=>{if(s[3]>=8&&s[1]>40&&x>=s[0]&&x<s[0]+s[2])y=s[1]});return y};
E.push({t:'door',k:'up',x:30,y:o.gy(30),act(){fade(()=>go('forest',690))}});
[[320,106],[630,102],[690,70],[1105,106],[1330,142]].forEach((a,i)=>E.push({t:'item',id:'crystal',x:a[0],y:a[1],key:'dc'+i}));
[130,380,560,820,1060,1260].forEach((x,i)=>{const id='dr'+i;if(!W.cut[id])E.push({t:'rock',id,x,y:o.gy(x),hp:W.hp[id]??4})});
[220,720,1180].forEach(x=>E.push({t:'dino',k:'comp',x,x0c:x,y:o.gy(x),hp:5,mhp:5,tm:0,wv:0,d:1}));
E.push({t:'chest',x:1360,y:o.gy(1360),key:'cdeep',act(){if(f.cdeep)return toast('Сундук пуст');f.cdeep=1;add('crystal',5);add('torch',3);add('steak',3);toast('Сокровище подземелья: кристаллы, факелы и мясо!',3000)}});
return o}
const b0=window.build;window.build=lv=>{if(lv=='deep')return deep();const o=b0(lv);if(lv=='forest')o.E.push({t:'door',k:'hole',x:690,y:o.gy(690),act(){fade(()=>{go('deep',60);toast('Подземный мир. Берегись лавы!',3000)})}});return o};
const e0=window.drawE;window.drawE=e=>{if(e.t=='door'&&(e.k=='hole'||e.k=='up')){const x=e.x-cam,y=e.y;if(e.k=='hole'){X.fillStyle='#6a6a7a';X.beginPath();X.ellipse(x,y,17,5,0,0,7);X.fill();X.fillStyle='#050308';X.beginPath();X.ellipse(x,y,13,3.5,0,0,7);X.fill()}
X.fillStyle='#a8783a';X.fillRect(x-6,y-(e.k=='up'?130:10),2,e.k=='up'?130:11);X.fillRect(x+4,y-(e.k=='up'?130:10),2,e.k=='up'?130:11);for(let i=0;i<(e.k=='up'?16:2);i++)X.fillRect(x-6,y-6-i*8,12,2);
if(G.near==e){X.fillStyle='#fff';X.fillRect(x-5,y-34,10,9);X.fillStyle='#000';X.font='bold 7px monospace';X.textAlign='center';X.fillText('E',x,y-27)}return}e0(e)};
const g0=window.bgLv;window.bgLv=()=>{if(G.L.lv!='deep')return g0();X.fillStyle='#17101f';X.fillRect(0,0,320,180);
[[.25,'#241a30',70],[.55,'#33243e',46]].forEach(([f,c,s])=>{X.fillStyle=c;const off=(cam*f)%s;for(let i=-1;i<320/s+2;i++){const x=i*s-off;X.beginPath();X.moveTo(x,0);X.lineTo(x+s/3,40+s/2);X.lineTo(x+s*.7,0);X.fill();X.beginPath();X.moveTo(x,180);X.lineTo(x+s/2,150-s/2);X.lineTo(x+s,180);X.fill()}})};
const s0=window.solids;window.solids=()=>{if(G.L.lv!='deep')return s0();G.L.sol.forEach(s=>{if(s.dyn)return;R(s[0],s[1],s[2],s[3],'#4a3a54');if(s[1]>0){R(s[0],s[1],s[2],2,'#8a74a0');if(s[3]>8)R(s[0]+6,s[1]+10,3,2,'#6a5878')}})};
const w0=window.draw;window.draw=()=>{w0();if(G.state!='play'||G.L.lv!='deep')return;
[420,940,1440,1500,1560,1620,1680,1740].forEach(x=>{R(x,164,60,16,'#e8481a');for(let i=0;i<8;i++)R(x+i*8,164+Math.sin(G.t/10+i)*2,6,3,'#ffb02a')});
const px=G.p.x-cam,py=G.p.y-10,h=S.inv[G.sel],r=h&&h.id=='torch'?170:115,g=X.createRadialGradient(px,py,20,px,py,r);g.addColorStop(0,'rgba(5,3,12,0)');g.addColorStop(1,'rgba(5,3,12,.88)');X.fillStyle=g;X.fillRect(0,0,320,180);
for(let i=0;i<40;i++){const x=i*37+11-cam;if(x<0||x>320)continue;X.fillStyle=['#4af0ff','#c87aff','#6aff9a'][i%3];X.globalAlpha=.5+Math.sin(G.t/20+i)*.4;X.fillRect(x,20+(i*53)%100,2,3)}X.globalAlpha=1};
/* ходьба динозавров и бег */
const u0=window.upd;window.upd=()=>{if(G.L)G.L.E.forEach(e=>{if(e.t=='dino'&&!e.rex&&!(e.tm>-1e9))e.tm=1});
const x0=G.p.x;u0();const p=G.p;if(!G.L||G.dlg||G.lock||G.cine||G.fadeB)return;
if(Math.abs(p.x-x0)>.1&&p.vx){const ex=p.vx*(K.shift||K.run?.6:.3);p.x=Math.max(4,Math.min(G.L.w-4,p.x+ex));if(hit(p.x-4,p.y-16,8,16))p.x-=ex}
if(G.L.lv=='deep'&&p.y>176){if(window.deepResp)window.deepResp(p);else{p.x=p.x>1400?1420:60;p.y=60;p.vy=0;G.snapc=1;toast('Горячо! Попробуй ещё раз')}}};
})();
