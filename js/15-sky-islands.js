(()=>{
const E=(x,c,a,b,r,q)=>{x.fillStyle=c;x.beginPath();x.ellipse(a,b,r,q,0,0,7);x.fill()};
const ISL=[[100,134,42],[160,120,42],[220,106,42],[280,114,42],[340,100,42],[400,90,40]];
const b0=window.build;window.build=lv=>{if(lv=='sky'){const o={lv,E:[],w:720,sol:[[0,150,80,8]]};ISL.forEach((a,i)=>{const s=[a[0],a[1],a[2],6];s.y0=a[1];s.i=i+1;o.sol.push(s)});o.sol.push([456,90,264,8]);
o.gy=q=>{const s=o.sol.find(s=>q>=s[0]&&q<s[0]+s[2]);return s?s[1]:150};
o.E.push({t:'door',k:'down',x:18,y:150,act(){fade(()=>go('forest',250))}});
o.E.push({t:'talk',x:655,y:90,act(){const f=S.fl;say(f.skyT?[['Дядя Виталя','Осторожнее на обратном пути, островки качаются.']]:[['Дядя Виталя','Добрался! Я знал, что ты допрыгнешь.'],['Герой','Дядя? Почему ты в хижине среди облаков?'],['Дядя Виталя','Отсюда видно всё время сразу. Твои носки где-то там, внизу.'],['Герой','Тогда я их найду.']],()=>{f.skyT=1})}});return o}
const o=b0(lv);if(lv=='forest')o.E.push({t:'door',k:'sky',x:250,y:o.gy(250),act(){fade(()=>{go('sky',40);toast('Прыгай по островкам к хижине дяди',3500)})}});return o};
const R=(c,a,b,w,h)=>{X.fillStyle=c;X.fillRect(a,b,w,h)};
const cloud=(a,b,s)=>{[[0,0,22,7],[-16,3,14,5],[17,3,15,5],[3,-5,12,7]].forEach(q=>E(X,'#ffffffcc',a+q[0]*s,b+q[1]*s,q[2]*s,q[3]*s))};
const isle=(x,y,w)=>{X.fillStyle='#6b4a32';X.beginPath();X.moveTo(x,y+2);X.lineTo(x+w,y+2);X.lineTo(x+w*.72,y+w*.18+9);X.lineTo(x+w*.5,y+Math.min(34,w*.4)+8);X.lineTo(x+w*.28,y+w*.16+9);X.fill();R('#4a3022',x+w*.3,y+7,w*.4,3);R('#8a8a94',x+w*.2,y+5,4,3);R('#46a032',x,y,w,4);R('#7ed84e',x,y,w,1.5);for(let i=3;i<w;i+=9)R('#46a032',x+i,y+3,2,3+i%4)};
const bg=window.bgLv;window.bgLv=()=>{if(G.L.lv!='sky')return bg();const g=X.createLinearGradient(0,0,0,180);g.addColorStop(0,'#2f7fe0');g.addColorStop(1,'#d8f2ff');R(g,0,0,320,180);for(let i=0;i<6;i++)cloud((i*97+G.t*(.08+i*.02))%420-50,25+i*29%80,.7)};
const so=window.solids;window.solids=()=>{const L=G.L;if(L.lv!='sky')return so();for(let i=0;i<8;i++)cloud((i*70-cam*.6+G.t*.15+700)%560-80,172,1.2);
L.sol.forEach(s=>isle(s[0]-cam,s[1],s[2]));
const h=585-cam;R('#7a5230',h,48,56,42);for(let i=52;i<90;i+=6)R('#4e321c',h,i,56,1);X.fillStyle='#8e3a2a';X.beginPath();X.moveTo(h-8,50);X.lineTo(h+28,24);X.lineTo(h+64,50);X.fill();R('#5a2418',h-8,48,72,3);R('#25160c',h+34,64,15,26);R('#ffd26a',h+8,60,14,12);R('#4e321c',h+14,60,2,12);R('#4e321c',h+8,65,14,2);R('#555',h+42,28,7,12);for(let i=0;i<3;i++)E(X,'#ffffff66',h+46+Math.sin(G.t/30+i)*3,22-((G.t/4+i*8)%24),3+i,3);
const u=655-cam,b=Math.sin(G.t/30);R('#141020',u-5,66+b,11,15);E(X,'#141020',u,61+b,6,6);R('#141020',u-5,80,4,10);R('#141020',u+2,80,4,10);R('#141020',u-8,68+b+(G.dlg?Math.sin(G.t/6)*2:0),3,11);R('#ffe9a8',u-3,60+b,2,1);R('#ffe9a8',u+1,60+b,2,1);
if(!G.dlg&&Math.abs(G.p.x-655)<60)cloud(u,42+b,.35)};
const de=window.drawE;window.drawE=e=>{if(e.k!='sky'&&e.k!='down'&&e.t!='talk')return de(e);if(e.t=='talk')return;const x=e.x-cam,y=e.y,b=Math.sin(G.t/20)*3;if(e.k=='sky'){isle(x-14,y-56+b,28);cloud(x,y-41+b,.45)}R('#6b4220',x-1,y-18,3,18);R('#c9a05a',x-13,y-22,26,10);X.fillStyle='#2a1808';X.font='bold 7px monospace';X.fillText(e.k=='sky'?'ОСТРОВ':'ВНИЗ',x-12,y-15)};
const u0=window.upd;window.upd=()=>{const L=G.L,p=G.p;if(L&&L.lv=='sky'){L.sol.forEach(s=>{if(!s.i)return;const y=s.y0+Math.sin(G.t/45+s.i)*3,d=y-s[1],on=p.g&&p.x+4>s[0]&&p.x-4<s[0]+s[2]&&Math.abs(p.y-s[1])<2;s[1]=y;if(on)p.y+=d});if(p.y>176){p.x=30;p.y=140;p.vy=0;toast('Сорвался! Попробуй ещё раз')}}u0()};
})();
