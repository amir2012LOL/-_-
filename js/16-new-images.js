(()=>{const D={"tri": "assets/images/tri.png", "comp": "assets/images/comp.png", "steg": "assets/images/steg.png", "tree": "assets/images/tree.png", "f0": "assets/images/f0.png", "f1": "assets/images/f1.png", "f2": "assets/images/f2.png", "f3": "assets/images/f3.png", "f4": "assets/images/f4.png", "f5": "assets/images/f5.png"},I={};for(const k in D){I[k]=new Image();I[k].src=D[k]}window.NEWIMG=I;
const FG={};
const rexImg=()=>{if(I.rex)return I.rex;const m=I.steg;if(!m||!m.complete||!m.width)return 0;const c=document.createElement('canvas');c.width=m.width;c.height=m.height;const q=c.getContext('2d');q.drawImage(m,0,0);q.globalCompositeOperation='source-atop';q.fillStyle='rgba(135,55,22,.4)';q.fillRect(0,0,c.width,c.height);c.complete=true;return I.rex=c};
let rexR;window.rexSpr=()=>{const m=rexImg();if(!m)return 0;if(!rexR){rexR=document.createElement('canvas');rexR.width=m.width*1.5;rexR.height=m.height*1.5;const q=rexR.getContext('2d');q.imageSmoothingEnabled=false;q.translate(rexR.width,0);q.scale(-1,1);q.drawImage(m,0,0,rexR.width,rexR.height)}return rexR};
window.treeSpr=(sx,sy,sc,seed,t,fog)=>{const m=I.tree;if(!m||!m.complete||!m.width)return 0;
let src=m;if(fog){if(!FG[fog]){const c=document.createElement('canvas');c.width=m.width;c.height=m.height;const q=c.getContext('2d');q.drawImage(m,0,0);q.globalCompositeOperation='source-atop';q.fillStyle=`rgba(120,150,200,${fog})`;q.fillRect(0,0,c.width,c.height);FG[fog]=c}src=FG[fog]}
const w=m.width*sc,h=m.height*sc;
X.save();X.imageSmoothingEnabled=false;X.translate(Math.round(sx),Math.round(sy));if(seed&1)X.scale(-1,1);
if(!fog){X.fillStyle='rgba(0,0,0,.18)';X.beginPath();X.ellipse(0,0,w*.32,2.2,0,0,7);X.fill()}
const ST=G.lite?m.height:8;for(let r=0;r<m.height;r+=ST){const rh=Math.min(ST,m.height-r),k=Math.max(0,(m.height*.7-r)/(m.height*.7)),o=Math.sin(t/38+seed+r*.05)*1.6*k*sc*2;
X.drawImage(src,0,r,m.width,rh,-w/2+o,-h+r*sc,w,rh*sc+.6)}
X.restore();return 1};
window.bgTrees=()=>{[[.35,.27,10,.38,140,1000],[.6,.36,7,.18,146,1100]].forEach(([f,sc,n,fog,gy,P],L)=>{for(let i=0;i<n;i++){const wx=i*P/n+(i*53%37)-18,j=.85+((i*7+L*3)%5)*.075,x=((wx-cam*f)%P+P)%P-90;if(x>340)continue;window.treeSpr(x,gy,sc*j,i*5+L,G.t,fog)}})};
window.dinoImg=(e,x,y,mv)=>{const m=I[e.k];if(!m||!m.complete||!m.width||e.rex||e.dead)return 0;
const w=m.width/2,h=m.height/2,flip=e.k=='comp'?e.d<0:e.d>0,ph=G.t/5+e.x/9,bob=mv?Math.abs(Math.sin(ph))*1.2:0;
X.save();X.imageSmoothingEnabled=false;X.translate(Math.round(x*2)/2,y+1-bob);if(flip)X.scale(-1,1);
if(mv&&!G.lite){X.rotate(Math.sin(ph)*.02);const ls=Math.floor(m.height*.66),lh=m.height-ls;
X.drawImage(m,0,0,m.width,ls,-w/2,-h,w,ls/2+.5);
for(let sx=0;sx<m.width;sx+=8){const sw=Math.min(8,m.width-sx),p=ph+((sx+sw/2)/m.width<.5?0:Math.PI);
for(let r=ls;r<m.height;r+=8){const rh=Math.min(8,m.height-r),f=(r-ls+rh/2)/lh;
X.drawImage(m,sx,r,sw,rh,-w/2+sx/2+Math.sin(p)*3.2*f,-h+r/2-Math.max(0,Math.cos(p))*2.4*f+bob,sw/2+.3,rh/2+.8)}}}
else{const br=Math.sin(G.t/30+e.x)*.5;X.drawImage(m,-w/2,-h-br,w,h+br)}
X.restore();return 1};
const d0=window.drawE;window.drawE=e=>{const x=e.x-cam,y=e.y;
if(e.t=='tree'&&!e.rm&&I.tree.complete){const m=I.tree,w=m.width/2,sh=e.sh>0?Math.sin(e.sh*2)*1.5:0;X.imageSmoothingEnabled=false;
const ST=G.lite?m.height:8;for(let r=0;r<m.height;r+=ST){const h=Math.min(ST,m.height-r),k=Math.max(0,(115-r)/115),o=Math.round((sh+Math.sin(G.t/38+e.x+r*.05)*2.2*k+Math.sin(G.t/11+r*.6)*.5*(k>0))*2)/2;
X.drawImage(m,0,r,m.width,h,x-w/2+o,y+1-(m.height-r)/2,w,h/2+.3)}return}
if(e.t=='dino'&&e.rex&&!e.dead&&rexImg()){X.save();X.fillStyle='rgba(0,0,0,.28)';X.beginPath();X.ellipse(x,y+1,34,5,0,0,7);X.fill();X.translate(x,y);X.scale(1.5,1.5);window.dinoImg({k:'rex',d:e.d,x:e.x},0,0,!!e.vx);X.restore();return}
const m=e.t=='dino'&&!e.rex&&!e.dead&&I[e.k];if(!m||!m.complete)return d0(e);
const h=m.height/2;window.dinoImg(e,x,y,e.mv);
if(e.hp<e.mhp){X.fillStyle='#300';X.fillRect(x-10,y-h-5,20,3);X.fillStyle='#e33';X.fillRect(x-10,y-h-5,20*Math.max(0,e.hp)/e.mhp,3)}};
const s0=window.solids;window.solids=()=>{s0();const L=G.L;if(!L||L.lv!='forest'||!L.gy)return;X.imageSmoothingEnabled=false;
for(let i=0,fx=40;fx<L.w-20;i++,fx+=37+(i*29%31)){const m=I['f'+i%6],x=fx-cam;if(x<-20||x>340||!m.complete)continue;const w=m.width/2,h=m.height/2;
X.save();X.translate(x,L.gy(fx)+1);X.transform(1,0,-Math.sin(G.t/28+i*1.7)*.18,1,0,0);X.drawImage(m,-w/2,-h,w,h);X.restore()}};
})();
