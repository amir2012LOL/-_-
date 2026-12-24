/* === Пиксельный фон главного меню: Максим, команда и силуэт дяди вдали === */
(()=>{
if(!window.SPX)return;
const old=window.menuScene,{hh}=SPX.U,C={},GL={w:720,sol:[[400,149,320,31]]};
const R=(c,x,y,w,h)=>{X.fillStyle=c;X.fillRect(x,y,w,h)};
const mk=(k,f)=>{if(!C[k]){const c=document.createElement('canvas');c.width=640;c.height=360;const x=c.getContext('2d');x.scale(2,2);f(x);C[k]=c}return C[k]};
const put=(img,x,y,s=1)=>{const w=img.width/2*s,h=img.height/2*s;X.drawImage(img,Math.round(x-w/2),Math.round(y-h),w,h)};
/* небо: ступенчатый закат с дизерингом и пиксельное солнце */
const skyL=()=>mk('sky',x=>{const c=['#221a4a','#35235e','#53306c','#7a3d70','#a84e68','#d2685a','#ee8c52','#fab45c','#ffd87a'];
c.forEach((col,i)=>{x.fillStyle=col;x.fillRect(0,i*14,320,180);if(i)for(let q=0;q<320;q+=2){x.fillRect(q+(i&1),i*14-1,1,1);if(q%4==0)x.fillRect(q,i*14-3,1,1)}});
for(let y=-18;y<=18;y++){const w=Math.round(Math.sqrt(324-y*y));x.fillStyle=y<0?'#fff3b0':'#ffd66a';x.fillRect(236-w,66+y,w*2,1)}});
let SH;
/* дядя: тёмный силуэт с тонким светлым контуром, в просвете леса */
function uncle(x,y){if(!SH){const h=window.hs(LK.uncle,0);SH=['#ffe9a0','#1c1030'].map(col=>{const c=document.createElement('canvas');c.width=h.width;c.height=h.height;const q=c.getContext('2d');q.drawImage(h,0,0);q.globalCompositeOperation='source-in';q.fillStyle=col;q.fillRect(0,0,c.width,c.height);return c})}
[[-1,0],[1,0],[0,-1]].forEach(([a,b])=>put(SH[0],x+a*.5,y+b*.5,1.15));put(SH[1],x,y,1.15)}
function fire(x,y,t){R('rgba(255,150,50,.16)',x-22,y-9,44,14);R('rgba(255,180,70,.18)',x-13,y-7,26,10);
[-8,-4,3,7].forEach(d=>R('#8d8a92',x+d,y-1,3,3));R('#5a3418',x-7,y-1,14,2);
for(let i=-2;i<=2;i++){const h=10-Math.abs(i)*2+((t/6+i*3)%4|0);R('#ff6a1a',x+i*2-1,y-1-h,2,h);R('#ffd23a',x+i*2-1,y-1-h*.5,2,h*.5)}
for(let i=0;i<4;i++){const p=(t*.4+i*11)%30;R('#ffb040',x+Math.sin(p/5+i)*4,y-10-p,1,1)}}
/* новые модели динозавров из игры */
function beast(k,x,y,d,s){if(k=='rex')window.rexSpr();X.save();X.translate(x,y);X.scale(s,s);window.dinoImg({k,d,x:0},0,0,false);X.restore()}
function man(k,x,y,d,s){R('rgba(10,5,0,.35)',x-6*s,y-1,12*s,3);window.blit(window.hs(LK[k],0),x,y+1,d,s)}
const flower=(i,x,y)=>{const m=window.NEWIMG&&NEWIMG['f'+i];if(m&&m.complete&&m.width)put(m,x,y,.6)};
function scene(){const t=G.t;cam=0;G.tod=.5;X.imageSmoothingEnabled=false;
/* 1. небо и горы */
X.drawImage(skyL(),0,0,320,180);
for(let i=0;i<30;i++)if((i+(t/30|0))%7)R('#fff',(i*83)%320,(i*29)%36,.5,.5);
for(let i=0;i<4;i++){const x=(i*101+t*.05)%400-40,y=16+i*13;R('#c87890',x,y+4,34,3);R('#eaa0a0',x+4,y+2,24,3);R('#ffcab0',x+10,y,11,3)}
SPX.lay(SPX.mtn('a',94,24,'#8a78a8','#e8b8a0',3),0,-2);
SPX.lay(SPX.mtn('b',114,15,'#3f7a6a','#7ab090',7,1),0);
/* 2. дальний лес, над просветом свет заката */
for(let i=0;i<22;i++){const x=i*16+hh(i)*6-4;window.treeSpr(x,132,(x>130&&x<310?.2:.36)+hh(i+3)*.05,i,t,.45)}
R('#2f5e44',0,126,320,24);for(let i=0;i<44;i++)put(SPX.bush(i%2),i*8,132+hh(i)*3,.45);
[[24,'rgba(255,200,110,.14)'],[17,'rgba(255,215,130,.22)'],[11,'rgba(255,232,160,.34)']].forEach(([r,c])=>{for(let y=-r;y<=r;y+=2){const w=Math.sqrt(r*r-y*y)*.8|0;R(c,234-w,112+y,w*2,2)}});
/* 3. динозавры пасутся поодаль, за поляной */
/* 4. дядя за деревьями */
uncle(234,137);
window.treeSpr(208,143,.34,2,t);window.treeSpr(261,143,.35,5,t);
beast('rex',166,129,1,1);beast('tri',292,121,-1,1);
put(SPX.fern(0),224,145,.6);put(SPX.bush(0),244,143,.55);put(SPX.fern(2),252,147,.6);
/* 5. поляна */
cam=400;SPX.ground(GL);cam=0;
window.treeSpr(118,152,.66,1,t);window.treeSpr(338,154,.82,4,t);
beast('comp',137,166,1,.6);
[[126,157],[146,154],[221,152],[248,153],[312,160]].forEach(([x,y],i)=>flower(i,x,y));
/* 6. лагерь: команда у костра, Максим заметил силуэт */
man('max',282,156,-1,1.5);man('lina',263,163,1,1.5);man('str',304,162,-1,1.5);
fire(283,170,t);
man('bob',154,158,1,1.5);man('sam',171,162,1,1.5);
man('hero',198,170,1,2);
[8,50,100,232,316].forEach((x,i)=>put(SPX.fern(i%3),x,185,.8));
for(let i=0;i<14;i++)if(Math.sin(t/10+i)>-.3)R('#fff0a0',(i*53+t*.1*(1+i%3))%330,95+(i*29)%70+Math.sin(t/40+i)*4,1,1);}
window.menuScene=function(){X.save();try{scene()}catch(e){console.error(e);if(old)old()}X.restore()};
})();
