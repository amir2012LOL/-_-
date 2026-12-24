(()=>{const on=()=>G.L&&G.L.lv=='h_street',F=(c,x,y,w,h)=>{X.fillStyle=c;X.fillRect(Math.round(x),Math.round(y),w,h)},
EL=(c,x,y,a,b)=>{X.fillStyle=c;X.beginPath();X.ellipse(x,y,a,b,0,0,7);X.fill()};
let steps=[],balls=[],puffs=[],held=0,last=0,lx=0,born=0,wob=0,L0=null;
const pine=(x,y,h)=>{F('#2a2030',x-2,y-8,4,8);for(let i=0;i<4;i++){const w=h*.42-i*h*.07,t=y-8-i*h*.2;X.fillStyle='#1d3f4a';X.beginPath();X.moveTo(x-w,t);X.lineTo(x,t-h*.34);X.lineTo(x+w,t);X.fill();X.strokeStyle='#cfe0f8';X.lineWidth=2;X.beginPath();X.moveTo(x-w*.8,t-3);X.lineTo(x,t-h*.34);X.lineTo(x+w*.8,t-3);X.stroke()}};
const bg0=window.bgLv;window.bgLv=function(){if(!on())return bg0.apply(this,arguments);
const g=X.createLinearGradient(0,0,0,150);g.addColorStop(0,'#141a3e');g.addColorStop(1,'#52639a');F(g,0,0,320,180);
for(let i=0;i<40;i++)F('#cdd8ff',(i*83)%320,(i*37)%70,1,1);EL('#f4f0d0',40,42,10,10);
EL('#7486b4',60-cam*.2,158,130,48);EL('#64769f',270-cam*.2,160,150,54);
for(let i=0;i<9;i++)pine(i*47+8-cam*.5,146,38+(i*13)%20);
const h=250-cam;F('#24141c',h-47,93,94,57);F('#6a4232',h-45,95,90,55);for(let y=103;y<150;y+=8)F('#53301f',h-45,y,90,1);
F('#54545f',h+22,58,11,26);F('#e8f2ff',h+20,55,15,4);for(let i=0;i<4;i++){const a=(G.t/3+i*14)%56;EL(`rgba(200,205,230,${.4-a/150})`,h+28+Math.sin(a/9)*4+a/6,52-a/2,3+a/14,3+a/14)}
for(let i=0;i<9;i++){const w=112-i*11;F('#3a2430',h-w/2,93-i*5,w,5);F(i%2?'#dbe8fa':'#eef6ff',h-w/2,93-i*5,w,3)}
for(let i=0;i<12;i++)F('#cfe4ff',h-52+i*9,98,2,3+i%3*2);
[-32,32].forEach(d=>{const gl=X.createRadialGradient(h+d,117,2,h+d,117,26);gl.addColorStop(0,'rgba(255,200,100,.45)');gl.addColorStop(1,'rgba(255,200,100,0)');F(gl,h+d-26,91,52,52);F('#3a2014',h+d-10,107,20,20);F('#ffd880',h+d-8,109,16,16);F('#8a5a30',h+d-1,109,2,16);F('#8a5a30',h+d-8,116,16,2);F('#eef6ff',h+d-11,126,22,3)})};
const so0=window.solids;window.solids=function(){if(!on())return so0.apply(this,arguments);
F('#b9cbe8',0,150,320,30);F('#eef6ff',0,150,320,5);F('#d6e4f8',0,155,320,4);for(let i=0;i<50;i++)F('#fff',(i*53-cam%320+640)%320,160+(i*7)%18,2,1);
const k=Math.min(1,(G.t-born)/3600);[[20,26],[96,20],[192,22],[308,30],[352,24]].forEach((d,i)=>{const r=d[1]*(.8+k*.5);X.save();X.beginPath();X.rect(0,0,320,152);X.clip();EL('#c9d8f2',d[0]-cam,152,r,5+k*6+i%2*2);EL('#eef6ff',d[0]-cam-3,151,r*.8,3+k*5);X.restore()});
steps.forEach(f=>{X.globalAlpha=Math.max(0,1-(G.t-f.t)/900);EL('#7d93c0',f.x-cam,f.y,2.6,1.2)});X.globalAlpha=1};
const de0=window.drawE;window.drawE=function(e){if(!on()||(e.k!='door'&&e.k!='snow'))return de0(e);const x=e.x-cam;
if(e.k=='door'){F('#24141c',x-13,112,26,38);F('#7a4a2c',x-11,114,22,36);F('#5e3620',x-7,118,14,12);F('#5e3620',x-7,134,14,12);F('#ffd35a',x+6,133,2,3);EL('#2f7a48',x,122,4,4);F('#d33',x-1,125,3,2);F('#eef6ff',x-15,109,30,4);F('#dbe8fa',x-16,149,32,3)}
else{const w=wob>0?Math.sin(wob--/2)*2:0;EL('rgba(40,60,110,.35)',x,150,15,3);EL('#c3d3ee',x,141,12,10);EL('#e6f0fd',x-2,139,9,8);EL('#c3d3ee',x+w,126,8,8);EL('#e6f0fd',x-1+w,125,6,6);EL('#d6e4f8',x+w*1.5,113,6,6);F('#1c1a30',x-3+w,111,1,2);F('#1c1a30',x+2+w,111,1,2);F('#e8842a',x+w,114,6,2);F('#a83440',x-7+w,118,14,3);F('#a83440',x+3+w,120,3,8);F('#1c1a30',x+w,126,1,1);F('#1c1a30',x+w,131,1,1);F('#3a2414',x-19,128,9,1);F('#3a2414',x+10,126,10,1);F('#2a2038',x-6+w,106,12,3);F('#2a2038',x-4+w,99,8,8)}
if(G.near==e){X.font='bold 6px sans-serif';X.textAlign='center';X.fillStyle='#fff';X.fillText(e.n,x,92)}};
const puff=(x,y)=>{for(let i=0;i<10;i++)puffs.push({x,y,vx:Math.random()*2-1,vy:-Math.random()*1.6,a:30})};
function snowAct(){if(!on()||G.state!='play'||G.dlg||G.pause||G.invOpen)return;const p=G.p;
if(!held){held=1;puff(p.x+p.d*6,149)}else{held=0;balls.push({x:p.x+p.d*7,y:p.y-13,vx:p.d*3.4,vy:-1.8})}snd(held?250:500)}
const b=document.getElementById('bSnow');b.onpointerdown=e=>{e.preventDefault();snowAct()};
addEventListener('keydown',e=>{if(e.code=='KeyR'&&!e.repeat)snowAct()});
setInterval(()=>{b.style.display=G.state=='play'&&on()?'block':'none';b.textContent=held?'❄ Бросить (R)':'❄ Слепить (R)'},150);
const d0=window.draw;window.draw=function(){d0.apply(this,arguments);if(G.state!='play'||!on()){held=0;balls=[];return}
if(L0!==G.L){L0=G.L;born=G.t;steps=[];puffs=[]}
const p=G.p,n=Math.min(6,Math.max(0,G.t-last));last=G.t;
if(p.g&&Math.abs(p.x-lx)>9){steps.push({x:p.x,y:151.5+(steps.length%2)*2,t:G.t});lx=p.x;if(steps.length>60)steps.shift()}
for(let i=0;i<n;i++){balls.forEach(q=>{q.x+=q.vx;q.y+=q.vy;q.vy+=.13;const man=Math.abs(q.x-120)<11&&q.y>104&&q.y<150,wall=Math.abs(q.x-250)<45&&q.y>95&&q.y<150;if(man||wall||q.y>=150||q.x<0||q.x>G.L.w){q.dead=1;puff(q.x,Math.min(q.y,149));if(man)wob=30}});balls=balls.filter(q=>!q.dead);
puffs.forEach(q=>{q.x+=q.vx;q.y+=q.vy;q.vy+=.09;q.a--});puffs=puffs.filter(q=>q.a>0)}
for(let i=0;i<110;i++){const v=.25+(i%5)*.09;F('rgba(255,255,255,.85)',((i*97+Math.sin(G.t/40+i)*9-cam*(.6+i%3*.2))%320+320)%320,(i*41+G.t*v)%152,i%7?1:2,i%7?1:2)}
balls.forEach(q=>EL('#fff',q.x-cam,q.y,2.8,2.8));puffs.forEach(q=>F('#fff',q.x-cam,q.y,2,2));
if(held)EL('#fff',p.x-cam+p.d*7,p.y-11,3,3)}})();
