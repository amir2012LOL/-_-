(function(){
const o=document.createElement('div');o.style.cssText='position:fixed;inset:0;z-index:30;background:#000;display:none;opacity:0;transition:opacity .9s;font-family:sans-serif;color:#fff';
o.innerHTML='<canvas width="640" height="360" style="width:100%;height:100%;object-fit:contain"></canvas><div style="position:absolute;left:4vw;right:4vw;bottom:calc(10px + env(safe-area-inset-bottom,0px));background:#0b0a1ae6;border:2px solid #ffb42a;border-radius:10px;padding:10px 14px;font-size:clamp(14px,3.8vmin,20px);line-height:1.4"></div><div style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;text-align:center;padding:7vw;font-size:clamp(17px,5vmin,28px);line-height:1.5;background:#000"></div>';
document.body.appendChild(o);
const cv=o.children[0],x=cv.getContext('2d'),box=o.children[1],ttl=o.children[2];
const F=[['black','После того как у главного героя и его команды сломалась машина времени, они все объединились и решили жить вместе в одной пещере.'],['black','Так они прожили неделю. А потом решили сходить на озеро…'],['black','<b style="color:#ffb42a">7 сцена<br>Поход на озеро</b>'],
['lake','<b>Алина:</b> Вот это да! Какое красивое озеро!'],['swim','<b>Сергей:</b> Вода тёплая! Все купаться!'],['swim','<b>Борис:</b> Максим, а ты чего стоишь на берегу?'],['swim','<b>Максим:</b> Смотрите, как могу!'],['jump','<i>Максим разбежался и со всей силы прыгнул в воду!</i>'],['sink','<i>Его потянуло на дно…</i>'],['sink','<b>Максим:</b> Стоп! Я же не умею плавать!.. Буль… буль…'],['sink','<i>Он начинает тонуть. В глазах темнеет…</i>'],
['black','<b style="color:#ffb42a">8 сцена<br>Финал</b>'],['room','<b>Максим:</b> А-а-а!.. Что? Я дома, в своей комнате? Значит, это был сон…'],['room','<i>Он смотрит на комод. Там стоит фотография.</i>'],['photo','<i>На ней он и вся его команда, каждый со своими носками. 2020 год.</i>'],['room','<b>Максим:</b> А вот и мои носки… лежат около кровати. Так это был сон или нет?']];
let i=-1,t0=0,save=false,raf=0,busy=0;
const R=(c,a,b,w,h)=>{x.fillStyle=c;x.fillRect(a,b,w,h)},E=(c,a,b,rx,ry)=>{x.fillStyle=c;x.beginPath();x.ellipse(a,b,rx,ry||rx,0,0,7);x.fill()},P=(c,p)=>{x.fillStyle=c;x.beginPath();p.forEach((q,n)=>n?x.lineTo(...q):x.moveTo(...q));x.fill()},G2=(a,b,c1,c2)=>{const g=x.createLinearGradient(0,a,0,b);g.addColorStop(0,c1);g.addColorStop(1,c2);return g};
const man=(k,px,py,s=.8,rot=0,f=0)=>{x.save();x.translate(px,py);x.rotate(rot);x.imageSmoothingEnabled=false;x.drawImage(hs(LK[k],f),-18*s,-60*s,36*s,60*s);x.restore()};
const sock=(a,b,s=1)=>{R('#fff',a,b,4*s,8*s);R('#fff',a,b+6*s,8*s,4*s);R('#3a5ad8',a,b+2*s,4*s,s);R('#d33',a,b+4*s,4*s,s)};
const fish=(a,b,c,d)=>{E(c,a,b,6,3);P(c,[[a-d*5,b],[a-d*10,b-4],[a-d*10,b+4]]);E('#000',a+d*3,b-1,.8)};
const FR=['sam','lina','max','bob'];
function lake(m,t){R(G2(0,100,'#4aa8f0','#d8f0ff'),0,0,320,105);E('rgba(255,240,150,.4)',272,26,22);E('#ffe86a',272,26,13);
[[40,22],[140,34],[215,18]].forEach(([a,b],n)=>{const q=(a+t/90*(n+1))%360-20;[[0,0,15],[12,-5,11],[24,0,13]].forEach(c=>E('#fff',q+c[0],b+c[1],c[2],6))});
P('#7a8ac8',[[0,105],[60,45],[120,105]]);P('#6a7ab8',[[90,105],[180,38],[270,105]]);P('#fff',[[167,48],[180,38],[193,48],[180,45]]);P('#8a9ad0',[[210,105],[280,60],[340,105]]);
for(let n=0;n<26;n++){const a=n*13,h=20+n*7%14;P(n%2?'#2a7a48':'#1f5e3a',[[a-9,105],[a,105-h],[a+9,105]])}
R(G2(104,180,'#52d0f0','#0a2a78'),0,104,320,76);
for(let n=0;n<40;n++)R('rgba(255,255,255,.55)',(n*47+t/40)%330-5,108+n*17%62,6+n%5,1);
[[120,170,'#ffb02a',1],[250,160,'#ff6a8a',-1],[180,150,'#b8ff6a',1]].forEach(([a,b,c,d])=>fish((a+d*t/35+3200)%340-10,b,c,d));
for(let n=0;n<14;n++){const a=95+n*17;x.strokeStyle='#1a8a5a';x.lineWidth=3;x.beginPath();x.moveTo(a,180);x.quadraticCurveTo(a+Math.sin(t/400+n)*8,168,a+Math.sin(t/500+n)*5,158+n%3*4);x.stroke()}
[[130,118],[285,128],[225,112],[300,108]].forEach(([a,b],n)=>{E('#2e9a48',a,b,11,4);if(n%2)for(let k=-2;k<3;k++)E('#ff9ac8',a+k*3,b-3-(2-Math.abs(k)),2,4);E('#ffd23a',a,b-3,2)});
P('#e8c878',[[0,104],[66,104],[96,180],[0,180]]);P('#4ab84a',[[0,104],[58,104],[70,134],[0,150]]);for(let n=0;n<18;n++){const a=n*13%56,b=108+n*7%30;R('#2a8a3a',a,b,1,4);R(['#fff','#ff7ab8','#ffd23a'][n%3],a-1,b-1,3,2)}
for(let n=0;n<7;n++){const a=297+n*4;R('#3a7a30',a,88+n%3*5,1.5,30);E('#7a4a20',a+.7,88+n%3*5,2,5)}
R('#8a5a2a',40,116,46,6);R('#a8743a',40,115,46,2);[46,66,82].forEach(a=>R('#5a3818',a,121,4,14));
if(m=='lake')FR.forEach((k,n)=>man(k,16+n*17,132+n%2*9));
else FR.forEach((k,n)=>{const a=135+n*42,b=128+n%2*20+Math.sin(t/300+n)*2;x.save();x.beginPath();x.rect(a-20,0,40,b);x.clip();man(k,a,b+20);x.restore();E('rgba(255,255,255,.6)',a,b,15+Math.sin(t/200+n)*2,2.5);for(let q=0;q<3;q++)R('#e8faff',a-16+q*14,b-4-(t/60+q*5+n)%9,2,2)});
if(m!='jump')man('hero',74,116,.85);else{const p=Math.min(1,(t-t0)/1100);if(p<1)man('hero',74+p*120,116-Math.sin(p*Math.PI)*70+p*44,.85,p*3);else{const d=(t-t0-1100)/12;for(let n=0;n<16;n++){const q=Math.max(0,1-d/60);E(`rgba(230,250,255,${q})`,194+(n-8)*(2+d/12),158-Math.sin(n/15*3.14)*(20+n%3*9)*q,3)}}}}
function sink(t){const p=Math.min(1,(t-t0)/3000),d=i-8;R(G2(0,180,'#2aa0d8','#041038'),0,0,320,180);for(let n=0;n<6;n++)P('rgba(200,240,255,.1)',[[n*62,0],[n*62+16,0],[n*62-20,180],[n*62-55,180]]);
P('#2a3a50',[[0,180],[0,155],[50,168],[110,150],[190,172],[260,152],[320,166],[320,180]]);for(let n=0;n<16;n++){const a=n*21+5;x.strokeStyle=n%2?'#1a8a5a':'#2ab070';x.lineWidth=4;x.beginPath();x.moveTo(a,180);x.quadraticCurveTo(a+Math.sin(t/500+n)*12,155,a+Math.sin(t/600+n)*8,132+n%4*7);x.stroke()}
fish((t/30)%360-20,45,'#ffb02a',1);fish(340-(t/45)%360,95,'#ff6a8a',-1);const y=Math.min(165,70+d*35+p*30);man('hero',160+Math.sin(t/300)*5,y,1.1,Math.sin(t/250)*.35,(t/150|0)%2+1);
for(let n=0;n<18;n++){const b=y-40-(t/18+n*23)%110;x.strokeStyle='#cdf4ff';x.lineWidth=1;x.beginPath();x.arc(160+Math.sin(n*9+t/300)*16,b,1+n%3,0,7);x.stroke()}
R(`rgba(0,0,10,${Math.min(.9,d*.25+p*.15)})`,0,0,320,180)}
function room(t){R('#6a5a8a',0,0,320,135);for(let n=0;n<320;n+=22)R('#74649a',n,0,8,135);R(G2(135,180,'#9a6a3a','#5a3a20'),0,135,320,45);for(let n=0;n<320;n+=40)R('#6a4424',n,135,1,45);
R('#fff',132,22,56,46);R('#8ac8ff',135,25,50,40);E('#fff0a0',170,36,6);R('#fff',159,25,2,40);P('#d84a5a',[[126,18],[142,18],[132,72],[126,72]]);P('#d84a5a',[[194,18],[178,18],[188,72],[194,72]]);
R('#5a3418',14,86,10,60);R('#7a4a28',24,118,100,26);R('#fff',28,110,26,12);R('#3a6ad8',52,112,74,22);R('#5a8af0',52,112,74,4);R('#5a3418',118,138,6,12);
R('#8a5a2a',226,96,68,48);R('#a8743a',222,92,76,5);[104,118,132].forEach(b=>{R('#6a4018',232,b,56,10);R('#ffd23a',256,b+4,8,2)});
R('#ffd23a',244,66,34,26);R('#2a8a4a',247,69,28,20);FR.concat('hero').forEach((k,n)=>{man(k,251+n*5.2,88,.2)});
E('#d84a5a',178,160,42,8);man('hero',165,152,1.1);sock(130,148,1.4);sock(145,153,1.4)}
function photo(){R('#1a1020',0,0,320,180);R('#c8963a',38,6,244,134);R('#fff',44,12,232,122);R(G2(18,105,'#8ad0ff','#d8f0ff'),50,18,220,92);for(let n=0;n<12;n++)P('#2a7a48',[[48+n*19,92],[60+n*19,52],[72+n*19,92]].map(q=>[Math.min(270,Math.max(50,q[0])),q[1]]));R('#4ab84a',50,90,220,20);
['sam','lina','hero','max','bob'].forEach((k,n)=>{const a=72+n*44;man(k,a,108,1.05);sock(a+8,72,1.2)});x.fillStyle='#333';x.font='bold 13px sans-serif';x.textAlign='center';x.fillText('Наша команда · 2020',160,127)}
function loop(){if(o.style.display=='none')return;raf=requestAnimationFrame(loop);const t=performance.now(),m=F[i]&&F[i][0];x.setTransform(2,0,0,2,0,0);if(m=='lake'||m=='swim'||m=='jump')lake(m,t);else if(m=='sink')sink(t);else if(m=='room')room(t);else if(m=='photo')photo()}
function show(){const [m,s]=F[i];t0=performance.now();const b=m=='black';ttl.style.display=b?'flex':'none';box.style.display=b?'none':'block';(b?ttl:box).innerHTML=s+(b?'<br>':' ')+'<span style="opacity:.6">▶</span>';try{snd(m=='jump'?200:500)}catch(e){}}
function next(){const n=performance.now();if(busy||n-t0<(F[i]&&F[i][0]=='jump'?1500:350))return;if(++i<F.length)return show();
busy=1;o.style.opacity=0;setTimeout(()=>{o.style.display='none';cancelAnimationFrame(raf);G.lock=0;if(save){S.fl.socks=S.fl.photo=1;S.ch=8;S.lv='bed';S.x=60;G.L=build('bed');Object.assign(G.p,{x:60,y:140});unlock('swim');unlock('end');sv();ui()}$('end').classList.add('on')},900)}
function play(s){save=s;busy=0;i=0;G.lock=1;G.dlg=null;showD();o.style.display='block';show();loop();setTimeout(()=>o.style.opacity=1,30)}
o.onpointerdown=next;addEventListener('keydown',e=>{if(o.style.display!='none'){e.stopImmediatePropagation();e.preventDefault();if(!e.repeat)next()}},true);
/* финальный ролик: только после маяка и прыжка в озеро (раньше таймер запускал его сразу в 7-й главе и пропускал главы 7–13) */
const j0=window.jump;window.jump=function(){if(G.state=='play'&&S.ch==7&&(S.fl.st||1)>=7){if(o.style.display=='none')play(true);return}if(S.ch==7)return say([['Лина','Купаться пока рано: сначала разберёмся с сигналом и маяком.']]);return j0.apply(this,arguments)};
})();
