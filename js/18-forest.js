(()=>{
const F=(c,a,b,w,h)=>{X.fillStyle=c;X.fillRect(Math.round(a),Math.round(b),w,h)};
const hs=i=>((i*7919+13)*16807%2147483647)/2147483647;
const EL=(c,a,b,rx,ry)=>{X.fillStyle=c;X.beginPath();X.ellipse(a,b,rx,ry,0,0,7);X.fill()};
const TRI=(c,p)=>{X.fillStyle=c;X.beginPath();p.forEach((q,i)=>i?X.lineTo(q[0],q[1]):X.moveTo(q[0],q[1]));X.fill()};
const GL=(x,y,r,rgb,a)=>{if(!(a>0))return;const o=X.globalAlpha;X.globalAlpha=o*Math.min(1,a);GLW(x,y,r,1,`rgb(${rgb})`,`rgba(${rgb},0)`);X.globalAlpha=o};
/* ---------- летучая мышь ---------- */
window.drawBat=(e,x,y,t)=>{x=Math.round(x);y=Math.round(y);
if(e.st==0){F('#8a6ab8',x-3,y,1,5);F('#8a6ab8',x+2,y,1,5);F('#6a4e90',x-2,y,4,6);F('#6a4e90',x-2,y-1,1,1);F('#6a4e90',x+1,y-1,1,1);F('#a888d8',x-1,y+1,2,2);return}
const up=Math.sin(t/2.2+e.ph)>0,wy=up?-4:3;
X.fillStyle='#6a4e90';
X.beginPath();X.moveTo(x-1,y);X.lineTo(x-9,y+wy);X.lineTo(x-7,y+1);X.lineTo(x-4,y+3);X.lineTo(x-1,y+2);X.fill();
X.beginPath();X.moveTo(x+1,y);X.lineTo(x+9,y+wy);X.lineTo(x+7,y+1);X.lineTo(x+4,y+3);X.lineTo(x+1,y+2);X.fill();
F('#a888d8',x-6,y+(up?-1:1),3,1);F('#a888d8',x+3,y+(up?-1:1),3,1);
F('#6a4e90',x-2,y-2,4,5);F('#6a4e90',x-2,y-4,1,2);F('#6a4e90',x+1,y-4,1,2);F('#ff4a4a',x-1,y-1,1,1);F('#ff4a4a',x+1,y-1,1,1)};
/* ---------- шахта: мыши ---------- */
const b3=window.build;
window.build=lv=>{const o=b3(lv);
if(lv=='deep'){o.ceil=x=>{let y=14;o.sol.forEach(s=>{if(s[1]==0&&x>=s[0]&&x<s[0]+s[2])y=s[3]});return y};
[160,300,470,610,760,900,1050,1200,1330,1480,1560,1690].forEach((x,i)=>{const hx=x+(i*13%9),hy=o.ceil(hx)+3;o.E.push({t:'bat',x:hx,y:hy,hx,hy,st:0,vx:0,vy:0,ph:i*1.7,cd:0,d:1,life:0})})}
return o};
function batAI(e,L,p){const m=S.world.me,t=G.t,dx=p.x-e.x,dy=p.y-9-e.y,d=Math.hypot(dx,dy);if(e.cd>0)e.cd--;
if(e.st==0){if(d<60){e.st=1;e.life=500+Math.random()*300|0}return}
if(e.st==1){e.life--;const a=Math.atan2(dy,dx)+Math.sin(t/17+e.ph)*1.1,sp=e.cd>0?-.9:1.05;
e.vx+=(Math.cos(a)*sp-e.vx)*.06;e.vy+=(Math.sin(a)*sp+Math.sin(t/9+e.ph)*.5-e.vy)*.06;
e.x=Math.max(4,Math.min(L.w-4,e.x+e.vx));e.y=Math.max(L.ceil(e.x)+3,Math.min(L.gy(e.x)-6,e.y+e.vy));
if(Math.abs(e.vx)>.1)e.d=e.vx>0?1:-1;
if(d<9&&e.cd<=0){e.cd=100;if(m&&m.h>3){if(Math.random()>=Math.min(.75,armDef()*.06))m.h--;snd(150)}}
if(e.life<=0||d>260)e.st=2;return}
if(d<45){e.st=1;e.life=400;return}
const hx=e.hx-e.x,hy=e.hy-e.y,hd=Math.hypot(hx,hy);if(hd<2){e.x=e.hx;e.y=e.hy;e.st=0;e.vx=e.vy=0}else{e.x+=hx/hd*.9;e.y+=hy/hd*.9;e.d=hx>0?1:-1}}
const u4=window.upd;window.upd=()=>{u4();const L=G.L;if(L&&L.lv=='deep'&&!G.dlg&&!G.lock&&!G.cine&&!G.fadeB)L.E.forEach(e=>{if(e.t=='bat')batAI(e,L,G.p)})};
const de4=window.drawE;window.drawE=e=>{if(e.t=='bat'){window.drawBat(e,e.x-cam,e.y,G.t);return}return de4(e)};
/* ---------- лагерь в пещере ---------- */
const cl=(L,x)=>{let y=16;L.sol.forEach(s=>{if(s[1]==0&&x>=s[0]&&x<s[0]+s[2])y=s[3]});return y};
function caveBack(L){const t=G.t,gy=L.gy;
for(let b=0;b<5;b++)for(let x=0;x<L.w;x+=8){const sx=x-cam;if(sx<-8||sx>320)continue;X.fillStyle='rgba(120,100,140,.07)';X.fillRect(sx,34+b*22+Math.sin(x/37+b*2)*5,8,3+(x*b%3))}
GL(462-cam,gy(462)-26,80,'170,235,255',.2);
[[150,0],[430,1]].forEach(([x,k])=>{const y=gy(x)-52,fl=Math.sin(t/5+k*3)*.04+Math.sin(t/11)*.03;GL(x-cam,y,70,'255,170,70',.2+fl);F('#2a1a10',x-cam-1,y,2,14);F('#5a3a1c',x-cam-3,y+10,6,2);F('#ffb020',x-cam-2,y-4,4,4);F('#ffe060',x-cam-1,y-6-(t>>2&1),2,4);F('#fff4b0',x-cam,y-3,1,2)});
[18,52,86,124,172,214,236,268,304,346,384,418,452].forEach((x,i)=>{const c=cl(L,x),len=10+hs(i)*24|0,w=3+hs(i+9)*4|0,sx=x-cam;TRI('#2a2030',[[sx-w,c-2],[sx+w,c-2],[sx,c+len]]);TRI('#3a2e44',[[sx-w,c-2],[sx,c-2],[sx,c+len]])});
[[70,26],[196,22],[340,34],[440,28]].forEach(([x,n],i)=>{const c=cl(L,x);for(let k=0;k<n;k+=2){const sw=Math.sin(t/40+i+k/6)*1.5*k/n;F('#35582a',x+sw-cam,c+k,1,2);if(k%6==0)F('#4f8a38',x+sw-cam+1,c+k,2,1)}});
for(let x=0;x<L.w;x+=5){const c=cl(L,x);if(hs(x)>.6){F('#2f5a2a',x-cam,c-1,5,2);F('#4a8a3a',x-cam+1,c-1,2,1)}}
[0,L.w].forEach((x,i)=>{const c=cl(L,i?L.w-2:1),sx=x-cam,d=i?-1:1;X.strokeStyle='rgba(230,230,240,.28)';X.lineWidth=1;X.beginPath();for(let k=1;k<5;k++){X.moveTo(sx,c+k*5);X.lineTo(sx+d*k*5,c)}X.moveTo(sx,c);X.lineTo(sx+d*22,c+22);X.stroke()});
[[206,0],[112,1],[424,2]].forEach(([x,i])=>{const tip=cl(L,x)+4,fl=gy(x),p=(t+i*47)%120;if(p<40){const q=p/40;F('#8ac8ff',x-cam,tip+q*q*(fl-tip),1,2)}else if(p<54){const r=(p-40)/2;X.strokeStyle='rgba(160,210,255,.5)';X.beginPath();X.ellipse(x-cam,fl,r,r/3,0,0,7);X.stroke()}else if(p>100)F('#8ac8ff',x-cam,tip,1,1)});
[100,260].forEach(x=>window.drawBat({st:0},x-cam,cl(L,x)+1,t))}
function caveFront(L){const t=G.t,gy=L.gy;
for(let x=4;x<L.w;x+=9){const k=hs(x);if(k>.45){const sx=x-cam;if(sx>-4&&sx<324)F(k>.8?'#4a4250':'#3a3340',sx,gy(x)+1+(k*5|0),2+(k*3|0),1)}}
for(let x=6;x<L.w;x+=11){const k=hs(x+5);if(k>.7){const sx=x-cam;if(sx>-4&&sx<324){EL('#4a4452',sx,gy(x),2.5,1.8);EL('#6a6472',sx-.7,gy(x)-.6,1.2,.8)}}}
const px=424-cam,py=gy(424);EL('#1c3452',px,py+1,17,2.6);EL('#2a5078',px,py+.5,14,1.8);F('#7ab4e8',px-6+Math.sin(t/20)*3,py,6,1);F('#fff',px+2+Math.cos(t/25)*4,py+1,2,1);
[336,372].forEach((x,i)=>{const b=gy(x)+1,h=12+i*6,sx=x-cam;TRI('#2a2030',[[sx-4,b],[sx+4,b],[sx,b-h]]);TRI('#463a52',[[sx-4,b],[sx,b],[sx,b-h]]);TRI('#2a2030',[[sx+4,b],[sx+9,b],[sx+7,b-h/2]])});
const fx=250-cam,fy=gy(250);EL('#3a2616',fx,fy+2,40,3.5);EL('#54381f',fx,fy+1.5,32,2.4);
for(let i=-3;i<=3;i++){const sx=fx+i*6.5,sy=fy+(Math.abs(i)==3?.5:1.5);EL('#4a4650',sx,sy,3.4,2.4);EL('#7a7682',sx-.8,sy-.7,1.8,1)}
[[218,-1],[284,1]].forEach(([x,d])=>{const sx=x-cam,sy=gy(x);EL('#5a3a1c',sx,sy-3,10,3.6);EL('#7a5428',sx,sy-4,9,2);EL('#c89a5a',sx+d*9,sy-3,2.2,3.2);EL('#8a5a28',sx+d*9,sy-3,.9,1.4)});
const rx=198-cam,ry=gy(198);F('#4a2c14',rx-12,ry-26,2,26);F('#4a2c14',rx+10,ry-26,2,26);F('#5a3a1c',rx-14,ry-26,28,2);
for(let i=0;i<4;i++){const sx=rx-8+i*6;F(i%2?'#a8442c':'#8a3424',sx,ry-24,3,9+i%2*3);F('#c8644a',sx,ry-24,3,1)}
const bx=14-cam,by=gy(14);F('#6a4220',bx-7,by-16,14,16);F('#8a5a2c',bx-7,by-16,14,2);F('#2a1a0e',bx-8,by-11,16,1);F('#2a1a0e',bx-8,by-5,16,1);F('#3a6a9a',bx-5,by-17,10,2);
[[326,'74,240,200'],[408,'200,74,240']].forEach(([x,c],i)=>{const sx=x-cam,sy=gy(x);GL(sx,sy-4,26,c,.18+Math.sin(t/30+i)*.05);for(let k=0;k<3;k++){F('rgb('+c+')',sx-4+k*4,sy-3-k%2*2,2,2);F('#3a3a4a',sx-3.5+k*4,sy-1-k%2*2,1,3)}});
for(let i=0;i<20;i++){const x=((i*53+t*.08*(1+i%3))%L.w),y=30+(i*29)%110+Math.sin(t/50+i)*4;F('rgba(255,230,180,.35)',x-cam,y,1,1)}}
const bg4=window.bgLv;window.bgLv=()=>{bg4();if(G.L.lv=='cave')caveBack(G.L)};
const so4=window.solids;window.solids=()=>{so4();if(G.L.lv=='cave')caveFront(G.L)};
})();
