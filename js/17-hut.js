(()=>{
const F=(c,a,b,w,h)=>{X.fillStyle=c;X.fillRect(a,b,w,h)};
ACH.push(['hut','Наследство','Прочитать записку дяди']);
const pr=e=>{if(G.near==e&&S.hint){const b=Math.sin(G.t/8)*1.5,x=e.x-cam,y=e.y-44+b;X.fillStyle='#fff';X.fillRect(x-5,y,10,9);X.fillStyle='#000';X.font='bold 7px monospace';X.textAlign='center';X.fillText('E',x,y+7.5)}};
/* ---------- уровни ---------- */
const b1=window.build;
window.build=lv=>{
 if(lv=='hut'){
  const o={lv,E:[],w:320,sol:[[0,150,320,30]]};o.gy=()=>150;
  o.E.push({t:'door',k:'hutout',x:26,y:150,act(){fade(()=>go('sky',627))}});
  o.E.push({t:'note',x:80,y:150,act(){
   say([['📜 Записка','Для моего племянника Максима'],
        ['📜 Записка','Привет! Я знал, что ты попадёшь сюда и найдёшь этот дом. Поэтому он достаётся тебе, и вещи в нём тоже твои.'],
        ['📜 Записка','Твой дядя']],()=>{S.fl.noteRead=1;unlock('hut');sv()})}});
  o.E.push({t:'chest',x:225,y:150,key:'hutbox',big:1,c:[],act(){}});
  return o}
 const o=b1(lv);
 if(lv=='sky')o.E.push({t:'door',k:'hut',x:627,y:90,act(){
  fade(()=>{go('hut',44);if(!S.fl.hutIn){S.fl.hutIn=1;say([['Герой','Вот это да… Внутри так уютно!'],['Герой','На столе что-то лежит. А рядом стоит сундук.']])}})}});
 return o};
/* ---------- фон и мебель ---------- */
function hutBg(){
 F('#6e4a2c',0,0,320,150);
 for(let x=0;x<320;x+=16){F(x%32?'#7a5433':'#724e2f',x,0,15,150);F('#4a2f1a',x+15,0,1,150)}
 for(let i=0;i<50;i++)F('#5a3a22',(i*37)%316,14+(i*53)%124,5,1);
 F('#3a2312',0,0,320,12);F('#4e3119',0,12,320,3);F('#3a2312',0,144,320,6);F('#5a3a1c',0,143,320,1);
 F('#8a5a30',0,150,320,30);
 for(let i=0;i<3;i++)F('#5a3a1c',0,150+i*10,320,1);
 for(let r=0;r<3;r++)for(let x=(r%2)*30;x<320;x+=60)F('#5a3a1c',x,150+r*10,1,10);
 /* окно в небо */
 F('#3a2312',124,28,72,70);
 const g=X.createLinearGradient(0,32,0,94);g.addColorStop(0,'#3a8ae8');g.addColorStop(1,'#d8f2ff');X.fillStyle=g;X.fillRect(128,32,64,62);
 for(let i=0;i<3;i++){const cx=128+((G.t*.12+i*30)%90)-20;X.fillStyle='#ffffffcc';X.beginPath();X.ellipse(cx,50+i*14,9,3.5,0,0,7);X.fill();X.beginPath();X.ellipse(cx+6,48+i*14,6,3,0,0,7);X.fill()}
 F('#3a2312',158,32,4,62);F('#3a2312',128,62,64,4);F('#5a3a1c',120,96,80,5);
 F('#a22a2a',116,28,12,66);F('#a22a2a',192,28,12,66);F('#7a1e1e',116,28,4,66);F('#7a1e1e',200,28,4,66);F('#c8963a',112,26,92,3);
 /* луч света */
 X.globalAlpha=.1;X.fillStyle='#fff';X.beginPath();X.moveTo(128,94);X.lineTo(192,94);X.lineTo(226,150);X.lineTo(150,150);X.fill();X.globalAlpha=1;
 /* картина */
 F('#c8963a',218,24,36,28);F('#8ad0ff',221,27,30,22);F('#4a7a4a',221,40,30,9);F('#6a5a8a',226,34,10,15);F('#ffe86a',243,31,4,4);
 /* полка */
 F('#4a2f1a',200,72,64,4);F('#3a2312',204,76,3,6);F('#3a2312',257,76,3,6);
 [['#d33',204,12],['#36c',211,14],['#2a9a4a',218,10],['#ffd23a',225,13]].forEach(a=>{F(a[0],a[1],72-a[2],6,a[2])});
 F('#7ad0ff',236,62,7,10);F('#fff',236,62,7,2);F('#ff9a3a',246,64,7,8);F('#fff',246,64,7,2);F('#2f9a3c',255,58,7,14);F('#58c850',253,58,4,5);
 /* подвесной фонарь */
 F('#222',84,15,1,20);F('#3a2a14',80,34,9,10);F('#ffd26a',82,36,5,6);
 const lg=X.createRadialGradient(84.5,40,2,84.5,40,70);lg.addColorStop(0,'rgba(255,200,100,.28)');lg.addColorStop(1,'rgba(255,200,100,0)');X.fillStyle=lg;X.fillRect(10,0,150,150)}
function hutFront(){
 /* ковёр */
 X.fillStyle='#7a2222';X.beginPath();X.ellipse(160,163,54,9,0,0,7);X.fill();X.fillStyle='#a8483a';X.beginPath();X.ellipse(160,163,46,6,0,0,7);X.fill();X.fillStyle='#e8c46a';X.beginPath();X.ellipse(160,163,24,3,0,0,7);X.fill();
 /* стол */
 F('#6a4218',60,131,5,19);F('#6a4218',95,131,5,19);F('#4a2a10',62,140,36,2);
 F('#a8763a',54,126,52,6);F('#c8965a',54,126,52,2);F('#7a5226',54,131,52,1);
 /* кружка */
 F('#d8d8e8',96,120,5,6);F('#8a5a2a',96,120,5,1);
 /* кровать */
 F('#3a2312',264,118,5,32);F('#3a2312',312,134,5,16);F('#4a2f1a',264,140,53,8);
 F('#e8e0d0',268,132,46,9);F('#fff',269,127,15,6);F('#2a5aa0',284,130,30,12);F('#4a7ad0',284,130,30,3);F('#2a5aa0',284,142,30,3);
 /* крючки у двери */
 F('#3a2312',46,92,12,2);F('#c33',48,94,6,10);F('#a82a2a',48,94,2,10)}
const bg2=window.bgLv;window.bgLv=()=>{if(G.L.lv=='hut')return hutBg();return bg2()};
const so2=window.solids;window.solids=()=>{if(G.L.lv=='hut')return hutFront();return so2()};
const de2=window.drawE;window.drawE=e=>{
 if(e.k=='hut')return;
 if(e.k=='hutout'){const x=e.x,y=e.y;F('#3a2312',x-13,y-37,26,37);const g=X.createLinearGradient(0,y-34,0,y);g.addColorStop(0,'#3a8ae8');g.addColorStop(1,'#d8f2ff');X.fillStyle=g;X.fillRect(x-10,y-34,20,34);F('#ffffffcc',x-6,y-20+Math.sin(G.t/30)*1.5,10,3);F('#5a3a1c',x-13,y-39,26,3);pr(e);return}
 if(e.t=='note'){const x=e.x,y=e.y-28;F('#e8dcb8',x-7,y,14,3);F('#f6ecd0',x-6,y-1,12,2);F('#8a7a58',x-4,y,8,1);if(!S.fl.noteRead){const b=Math.sin(G.t/10)*1.5;F('#ffe04a',x-1,y-9+b,3,3);F('#fff',x,y-8+b,1,1)}pr(e);return}
 return de2(e)};
})();
