/* === Реалистичный мир под стиль динозавров === */
(()=>{
const cv2=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),c);return c};
const hh=i=>{const s=Math.sin(i*127.1+311.7)*43758.5453;return s-Math.floor(s)};
const rn=s=>()=>(s=s*16807%2147483647)/2147483647;
const EL=(x,c,a,b,rx,ry)=>{x.fillStyle=c;x.beginPath();x.ellipse(a,b,rx,ry,0,0,7);x.fill()};
const PO=(x,c,p)=>{x.fillStyle=c;x.beginPath();p.forEach((q,i)=>i?x.lineTo(q[0],q[1]):x.moveTo(q[0],q[1]));x.fill()};
function cr(c){const x=c.getContext('2d'),w=c.width,h=c.height,d=x.getImageData(0,0,w,h),a=d.data;for(let i=3;i<a.length;i+=4)a[i]=a[i]>110?255:0;const b=new Uint8ClampedArray(a);for(let y=0;y<h;y++)for(let q=0;q<w;q++){const i=(y*w+q)*4;if(!a[i+3]&&((q>0&&a[i-1])||(q<w-1&&a[i+7])||(y>0&&a[i-w*4+3])||(y<h-1&&a[i+w*4+3]))){b[i]=18;b[i+1]=22;b[i+2]=16;b[i+3]=255}}d.data.set(b);x.putImageData(d,0,0);return c}
const LY={},SPR={};
const spr=(k,w,h,f)=>SPR[k]||(SPR[k]=cr(cv2(w,h,f)));
/* --- хуки: прячем старую плоскую графику --- */
let skipG=0,skipD=0;
const fr=X.fillRect,di=X.drawImage,BAD={'#46b83a':1,'#79e052':1,'#4fc43f':1,'#2b7a34':1},OLD={'34x24':1,'34x22':1,'14x14':1,'12x18':1};
X.fillRect=function(a,b,c,d){if(skipG&&BAD[this.fillStyle])return;return fr.call(this,a,b,c,d)};
X.drawImage=function(im){if(skipD&&im instanceof HTMLCanvasElement&&OLD[im.width+'x'+im.height])return;return di.apply(this,arguments)};
/* --- горы с текстурой и дымкой --- */
function mtn(k,base,amp,c0,c1,sd,tex){return LY[k]||(LY[k]=cv2(1280,360,x=>{const r=rn(sd),ph=[r()*6,r()*6,r()*6,r()*6],g=x.createLinearGradient(0,(base-amp)*2,0,360);g.addColorStop(0,c0);g.addColorStop(1,c1);
const ys=[];for(let i=0;i<1280;i++){const u=i/1280*6.2832;ys.push(base*2-amp*2*(Math.sin(u*3+ph[0])*.55+Math.sin(u*7+ph[1])*.3+Math.sin(u*13+ph[2])*.14+Math.sin(u*29+ph[3])*.05))}
x.fillStyle=g;ys.forEach((y,i)=>x.fillRect(i,y|0,1,360));
ys.forEach((y,i)=>{const s=ys[(i+5)%1280]-ys[(i+1275)%1280];if(s<-1){x.fillStyle='rgba(255,238,210,.22)';x.fillRect(i,y|0,1,46)}else if(s>1){x.fillStyle='rgba(15,10,50,.24)';x.fillRect(i,y|0,1,46)}x.fillStyle='rgba(255,245,225,.3)';x.fillRect(i,y|0,1,1)});
if(tex)for(let n=0;n<1100;n++){const i=r()*1280|0,y=ys[i]+3+r()*80;x.fillStyle=r()>.5?'rgba(28,66,48,.55)':'rgba(130,160,115,.35)';x.fillRect(i,y|0,2,2)}}))}
const lay=(c,f,y)=>{const w=c.width/2,o=-((cam*f)%w);X.drawImage(c,o,y||0,w,c.height/2);X.drawImage(c,o+w,y||0,w,c.height/2)};
const volc=()=>LY.v||(LY.v=cv2(260,160,x=>{const g=x.createLinearGradient(0,0,260,0);g.addColorStop(0,'#8c7ab2');g.addColorStop(.55,'#5a4a80');g.addColorStop(1,'#3a2e5c');PO(x,g,[[0,160],[96,30],[164,30],[260,160]]);
x.strokeStyle='rgba(20,10,50,.35)';for(let i=0;i<15;i++){x.beginPath();x.moveTo(100+i*4.5,32);x.lineTo(i*18+8,160);x.stroke()}
EL(x,'#ff7a22',130,31,34,5);EL(x,'#ffd060',130,31,18,2.5);x.globalCompositeOperation='destination-out';const f=x.createLinearGradient(0,95,0,160);f.addColorStop(0,'rgba(0,0,0,0)');f.addColorStop(1,'rgba(0,0,0,1)');x.fillStyle=f;x.fillRect(0,95,260,65)}));
function volcano(cx,by){X.drawImage(volc(),cx-65,by-80,130,80);const t=G.t,g=0;GLW(cx,by-65,26,1,'rgba(255,140,50,.55)','rgba(255,100,30,0)');
for(let i=0;i<9;i++){const p=((t*.25+i*14)%126)/126;X.fillStyle=`rgba(${95+i*5},${85+i*4},115,${.5*(1-p)})`;X.beginPath();X.arc(cx+Math.sin(t/60+i)*4+p*26,by-68-p*70,4+p*11,0,7);X.fill()}}
function falls(x,y){const t=G.t;X.fillStyle='#4a4268';X.fillRect(x-24,y-52,56,52);X.fillStyle='#5f5688';X.fillRect(x-24,y-52,18,52);X.fillStyle='#38305a';X.fillRect(x+16,y-52,16,52);X.fillStyle='#3e6a48';X.fillRect(x-26,y-55,60,5);
X.fillStyle='#bfe3f4';X.fillRect(x-4,y-50,9,50);X.fillStyle='#fff';for(let i=0;i<9;i++)X.fillRect(x-3+i%4*2,y-50+(t*1.6+i*13)%48,1,5);
X.fillStyle='rgba(235,248,255,.35)';for(let i=0;i<4;i++){X.beginPath();X.ellipse(x+.5+Math.sin(t/30+i)*3,y-1-i*2,13-i,4,0,0,7);X.fill()}}
const ptr=(x,y,s)=>{const f=Math.sin(G.t/7+x)*5*s;X.fillStyle='#3b3a4c';X.beginPath();X.moveTo(x-12*s,y+f);X.quadraticCurveTo(x-5*s,y-2*s,x,y);X.quadraticCurveTo(x+5*s,y-2*s,x+12*s,y+f);X.lineTo(x+4*s,y+2*s);X.lineTo(x-4*s,y+2*s);X.fill();X.fillRect(x+2*s,y-.5*s,9*s,1.2*s);PO(X,'#3b3a4c',[[x+3*s,y],[x-3*s,y-4*s],[x+1*s,y+1*s]])};
function cliff(){if(G.L.lv!='forest'||1340-cam>330)return;const P=[[1340,180],[1380,138],[1440,104],[1498,62],[1552,36],[1620,28],[1620,180]];X.save();X.translate(-cam,0);X.beginPath();P.forEach((q,i)=>i?X.lineTo(q[0],q[1]):X.moveTo(q[0],q[1]));
const g=X.createLinearGradient(0,30,0,150);g.addColorStop(0,'#6e6290');g.addColorStop(1,'#2e2640');X.fillStyle=g;X.fill();X.clip();
X.strokeStyle='rgba(15,10,30,.3)';for(let i=0;i<9;i++){X.beginPath();X.moveTo(1340,150-i*12);X.lineTo(1620,140-i*13+Math.sin(i)*7);X.stroke()}
for(let i=0;i<30;i++){EL(X,'#3f6a3c',1360+hh(i)*200,60+hh(i+9)*100,4+hh(i+3)*6,1.6)}
X.strokeStyle='rgba(225,205,255,.4)';X.beginPath();P.slice(1,6).forEach((q,i)=>i?X.lineTo(q[0],q[1]):X.moveTo(q[0],q[1]));X.stroke();
PO(X,'#0c0812',[[1556,84],[1558,58],[1570,44],[1586,38],[1600,46],[1606,84]]);X.strokeStyle='#8a8498';X.lineWidth=2;X.stroke();const w=X.createRadialGradient(1584,80,2,1584,80,22);w.addColorStop(0,'rgba(255,170,70,.45)');w.addColorStop(1,'rgba(255,120,30,0)');X.fillStyle=w;X.fillRect(1560,50,44,40);X.restore()}
function palms(k,sd,n,h0,h1,c){return LY[k]||(LY[k]=cv2(1280,360,x=>{const r=rn(sd),by=300;for(let i=0;i<n*2;i++)EL(x,c[0],r()*1280,by-r()*14,26+r()*26,10+r()*10);
for(let i=0;i<n;i++){const px=r()*1280,h=h0+r()*(h1-h0),lean=(r()-.5)*h*.5;[-1280,0,1280].forEach(o=>{const bx=px+o;if(bx<-120||bx>1400)return;const tx=bx+lean,ty=by-h;x.strokeStyle='#3a2c1e';x.lineWidth=3;x.beginPath();x.moveTo(bx,by);x.quadraticCurveTo(bx+lean*.1,by-h*.6,tx,ty);x.stroke();for(let j=0;j<8;j++)frond(x,tx,ty,-1.57+(j-3.5)*.55+(r()-.5)*.2,h*.38,(j<4?-1:1)*(.9+r()*.4),c)})}}))}
function newBg(){window.sky();lay(mtn('a',94,24,'#78b4a8','#d2eee4',3),.04,-2);volcano(70-cam*.1,120);lay(mtn('b',114,15,'#3f8a6a','#98d0b0',7,1),.12);falls(236-cam*.2,132);
for(let i=0;i<3;i++)ptr((G.t*(.3+i*.08)+i*130)%420-50,30+i*14+Math.sin(G.t/50+i)*4,.7+i*.2);
X.globalAlpha=.85;lay(palms('pf',5,26,50,86,['#2a5a4a','#3f8a64','#7fc08a']),.28);X.globalAlpha=1;
const hz=X.createLinearGradient(0,92,0,146);hz.addColorStop(0,'rgba(200,215,235,0)');hz.addColorStop(1,'rgba(200,215,235,.3)');X.fillStyle=hz;X.fillRect(0,92,320,54);
lay(palms('pn',9,18,90,150,['#173f2a','#2c7a3c','#62b84a']),.5);cliff();
const dk=Math.max(0,1-Math.abs(G.tod-.5)*8);if(dk>0){X.fillStyle=`rgba(255,110,60,${.2*dk})`;X.fillRect(0,0,320,180)}
if(G.tod<.45)for(let i=0;i<3;i++){X.fillStyle='rgba(255,250,200,.07)';X.beginPath();X.moveTo(60+i*90,0);X.lineTo(90+i*90,0);X.lineTo(30+i*90+Math.sin(G.t/80+i)*8,150);X.lineTo(i*90,150);X.fill()}}
const bgO=window.bgLv;window.bgLv=function(){const lv=G.L.lv;if(lv!='forest'&&lv!='lake')return bgO();try{newBg()}catch(e){bgO()}};
/* --- земля: почва, корни, камни, трава --- */
const gt=()=>LY.gt||(LY.gt=cv2(128,128,x=>{const r=rn(11);x.fillStyle='#4d3928';x.fillRect(0,0,128,128);
for(let i=0;i<700;i++){x.fillStyle=['#3b2b1e','#5f4932','#6e5740','#2c2017'][r()*4|0];x.fillRect(r()*128|0,r()*128|0,1+(r()*4|0),1+(r()*2|0))}
for(let i=0;i<16;i++){const a=r()*124,b=r()*124;EL(x,'#6f6c68',a,b,3+r()*3,2+r()*2);EL(x,'#9b978c',a-1,b-1,2,1.2)}
x.strokeStyle='#2b1c11';x.lineWidth=1.5;for(let i=0;i<5;i++){x.beginPath();let px=r()*128,py=r()*60;x.moveTo(px,py);for(let k=0;k<4;k++){px+=r()*14-4;py+=6+r()*8;x.lineTo(px,py)}x.stroke()}}));
function ground(L){if(!L._gc)L._gc=cv2(L.w*2,360,x=>{x.scale(2,2);const P=x.createPattern(gt(),'repeat');P.setTransform(new DOMMatrix().scale(.5));L.sol.forEach(s=>{if(s[2]<=4||s[1]+s[3]<180)return;const a=s[0],y=s[1],w=s[2];x.fillStyle=P;x.fillRect(a,y,w,s[3]);const g=x.createLinearGradient(0,y,0,180);g.addColorStop(0,'rgba(20,12,6,0)');g.addColorStop(.35,'rgba(20,12,6,.25)');g.addColorStop(1,'rgba(8,4,10,.75)');x.fillStyle=g;x.fillRect(a,y,w,s[3]);
const sa=(a<320||(a>820&&a<1020)),rk=a>=1380,sd=sa||rk;if(sd){x.fillStyle=rk?'rgba(100,96,120,.8)':'rgba(205,175,105,.6)';x.fillRect(a,y,w,s[3])}x.fillStyle=rk?'#5a5668':sa?'#b99c5e':'#2f6a24';x.fillRect(a,y-.5,w,4);x.fillStyle=rk?'#7a7690':sa?'#dcc88a':'#55a32e';x.fillRect(a,y-.5,w,2);x.fillStyle=rk?'#a09cb8':sa?'#f2e4b0':'#8bcf3e';x.fillRect(a,y-.5,w,1);
for(let i=0;i<w*2;i++){const px=a+i/2,h=hh(px*7+y);if(h>.35&&!sd){x.fillStyle=h>.8?'#a8dc4a':h>.6?'#5fa832':'#3c8a28';x.fillRect(px,y-1-h*3,.5,2+h*3)}if(hh(px*3+1)>.6&&!sd){x.fillStyle='#2f6a24';x.fillRect(px,y+3.5,.5,1+hh(px)*3)}}})});X.drawImage(L._gc,-cam,0,L.w,180)}
function groundOld(L){if(!LY.gp){LY.gp=X.createPattern(gt(),'repeat');LY.gp.setTransform(new DOMMatrix().scale(.5))}X.save();X.translate(-cam,0);
L.sol.forEach(s=>{if(s[2]<=4||s[1]+s[3]<180||s[0]+s[2]<cam-4||s[0]>cam+324)return;const x=s[0],y=s[1],w=s[2];X.fillStyle=LY.gp;X.fillRect(x,y,w,s[3]);
const g=X.createLinearGradient(0,y,0,180);g.addColorStop(0,'rgba(20,12,6,0)');g.addColorStop(.35,'rgba(20,12,6,.25)');g.addColorStop(1,'rgba(8,4,10,.75)');X.fillStyle=g;X.fillRect(x,y,w,s[3]);
X.fillStyle='#2b4a22';X.fillRect(x,y-.5,w,4);X.fillStyle='#4f7a2e';X.fillRect(x,y-.5,w,2);X.fillStyle='#7fa63e';X.fillRect(x,y-.5,w,1);
for(let i=0;i<w*2;i++){const px=x+i/2,h=hh(px*7+y);if(h>.35){X.fillStyle=h>.8?'#9abf48':h>.6?'#5f8e32':'#3c6a28';X.fillRect(px,y-1-h*3,.5,2+h*3)}if(hh(px*3+1)>.6){X.fillStyle='#2b4a22';X.fillRect(px,y+3.5,.5,1+hh(px)*3)}}});X.restore()}
/* --- юрская растительность: папоротники, цикады, хвощи, кусты --- */
const FC=[['#20401f','#3f7a30','#6fa83c'],['#1c3a22','#336a34','#5c9a44'],['#2f4a1c','#5a8a2c','#92b840']];
function frond(x,bx,by,a,len,dr,c){let px=bx,py=by,ang=a;const n=len/1.6|0;for(let i=0;i<n;i++){const t=i/n;ang+=dr/n;const nx=px+Math.cos(ang)*1.6,ny=py+Math.sin(ang)*1.6,w=Math.sin(t*3.1)*len*.17+.8;x.lineWidth=1.2;x.strokeStyle=c[0];x.beginPath();x.moveTo(px,py);x.lineTo(nx,ny);x.stroke();
[[1,c[1]],[-1,c[2]]].forEach(([s,cc])=>{x.strokeStyle=cc;x.beginPath();x.moveTo(nx,ny);x.lineTo(nx+(-Math.sin(ang)*s+Math.cos(ang)*.6)*w,ny+(Math.cos(ang)*s+Math.sin(ang)*.6)*w);x.stroke()});px=nx;py=ny}}
const fern=v=>spr('fn'+v,56,40,x=>{const r=rn(v*31+5);for(let i=0;i<9;i++)frond(x,28,38,-1.57+(i-4)*.33+(r()-.5)*.1,14+r()*12,(i-4)*.2,FC[v])});
const cyc=v=>spr('cy'+v,110,110,x=>{const r=rn(v*17+3),h=36+v*10;PO(x,'#5a4126',[[44,108],[47,108-h],[63,108-h],[66,108]]);for(let j=0;j<h;j+=5)for(let i=0;i<3;i++)EL(x,j%10?'#7b5a37':'#4a331d',49+i*5+(j%10?2:0),106-j,2.4,2);for(let i=0;i<13;i++)frond(x,55,108-h,-1.57+(i-6)*.27+(r()-.5)*.1,26+r()*8,(i-6)*.17,FC[v%3])});
const tfn=v=>spr('tf'+v,110,110,x=>{const r=rn(v*7+1),h=56+v*8;PO(x,'#4a3520',[[52,108],[54,108-h],[58,108-h],[60,108]]);for(let j=0;j<h;j+=4)EL(x,'#6a4d2e',56,106-j,3,1.3);for(let i=0;i<9;i++)frond(x,56,108-h,-1.57+(i-4)*.36+(r()-.5)*.1,28+r()*6,(i-4)*.3,FC[(v+1)%3])});
const hor=v=>spr('hr'+v,48,70,x=>{const r=rn(v*5+9);for(let k=0;k<6;k++){const bx=8+k*6+r()*3,h=30+r()*34;x.strokeStyle='#4f7a3a';x.lineWidth=1.4;x.beginPath();x.moveTo(bx,68);x.lineTo(bx+(r()-.5)*4,68-h);x.stroke();for(let j=6;j<h;j+=5){x.strokeStyle='#86b25a';x.lineWidth=1;const yy=68-j,s=(1-j/h)*4+2;x.beginPath();x.moveTo(bx-s,yy+3);x.lineTo(bx,yy);x.lineTo(bx+s,yy+3);x.stroke()}}});
const bush=v=>spr('bs'+v,44,30,x=>{const r=rn(v*13+2);[['#2c5a2a',22,20,19,9],['#3f7a34',15,16,11,8],['#5f9a42',28,14,9,6]].forEach(a=>EL(x,a[0],a[1],a[2],a[3],a[4]));for(let i=0;i<5;i++)EL(x,v?'#8a2a5a':'#c8963a',8+r()*28,10+r()*12,1.5,1.5)});
const rock=v=>spr('rk'+v,44,32,x=>{const r=rn(v*9+2);PO(x,'#6d6a72',[[2,30],[5,16],[14,6],[28,3],[40,14],[42,30]]);PO(x,'#8d8a92',[[5,16],[14,6],[28,3],[26,14],[12,18]]);PO(x,'#4b4952',[[26,14],[28,3],[40,14],[42,30],[30,30]]);PO(x,'#b3b0b4',[[14,6],[28,3],[24,8],[16,10]]);for(let i=0;i<40;i++){x.fillStyle=r()>.5?'rgba(30,28,36,.35)':'rgba(220,220,230,.25)';x.fillRect(4+r()*36|0,6+r()*22|0,1+(r()*2|0),1)}EL(x,'#4f7a38',12+r()*6,27,6,2.4)});
const palm=v=>spr('pm'+v,120,150,x=>{const r=rn(v*11+4),lean=(v-1)*8,tx=60+lean,ty=34;x.strokeStyle='#6a4a2a';x.lineWidth=7;x.beginPath();x.moveTo(60,148);x.quadraticCurveTo(60-lean*.5,90,tx,ty);x.stroke();x.strokeStyle='#4a3018';x.lineWidth=1;for(let j=0;j<14;j++){const t=j/14,py=148-t*114;x.beginPath();x.moveTo(56+lean*t*.6,py);x.lineTo(65+lean*t*.6,py+2);x.stroke()}
for(let i=0;i<9;i++)frond(x,tx,ty,-1.57+(i-4)*.5+(r()-.5)*.15,38+r()*8,(i<4?-1:1)*(.9+r()*.4)*(i==4?.3:1),FC[v%3]);
for(let k=0;k<3;k++){const bx=tx-8+k*8,by=ty+4;x.strokeStyle='#4a7a2a';x.lineWidth=1.5;x.beginPath();x.moveTo(tx,ty);x.lineTo(bx,by+4);x.stroke();for(let b=0;b<4;b++)EL(x,b%2?'#f2d230':'#e0be1e',bx+(b-1.5)*2.2,by+9+b*3,2.6,6)}});
const ship=()=>spr('sh',150,100,x=>{x.save();x.translate(75,60);x.rotate(-.12);PO(x,'#6a4a2a',[[-68,-10],[68,-26],[56,22],[-50,34]]);PO(x,'#8a6a40',[[-68,-10],[68,-26],[66,-18],[-66,-2]]);x.strokeStyle='#3a2616';x.lineWidth=2;for(let i=0;i<7;i++){x.beginPath();x.moveTo(-56+i*17,-6-i*2);x.lineTo(-48+i*16,30-i*1.5);x.stroke()}x.fillStyle='#2a1a0e';for(let i=0;i<4;i++)x.fillRect(-30+i*22,-18-i*3,5,10);x.strokeStyle='#5a3c20';x.lineWidth=4;x.beginPath();x.moveTo(8,-14);x.lineTo(16,-60);x.stroke();PO(x,'#cfc6a8',[[16,-58],[46,-44],[40,-26],[14,-30]]);x.restore()});
const ruin=()=>spr('rn',130,100,x=>{const g='#8d8a82',d='#5e5b56';PO(x,g,[[6,98],[6,40],[22,34],[30,44],[40,30],[40,98]]);PO(x,d,[[32,98],[32,40],[40,30],[40,98]]);x.fillStyle=g;x.fillRect(58,30,14,68);x.fillStyle=d;x.fillRect(66,30,6,68);x.fillRect(54,26,22,5);PO(x,g,[[84,98],[84,56],[100,48],[124,58],[124,98]]);x.fillStyle='#2a2830';x.beginPath();x.arc(104,76,9,Math.PI,0);x.lineTo(113,98);x.lineTo(95,98);x.fill();x.strokeStyle='#4a8a3a';x.lineWidth=2;for(let i=0;i<5;i++){x.beginPath();x.moveTo(12+i*22,34+i*4);x.quadraticCurveTo(16+i*22,60,10+i*22,80);x.stroke()}for(let i=0;i<30;i++){x.fillStyle='rgba(20,20,30,.3)';x.fillRect(8+hh(i)*110|0,40+hh(i+7)*55|0,3,1)}});
window.SPX={ground,mtn,volc,lay,palm,ship,ruin,cyc,tfn,hor,fern,bush,rock,U:{hh,cv2,EL,PO,rn,cr,spr}};
const shd=(x,y,rx)=>{X.fillStyle='rgba(8,10,6,.28)';X.beginPath();X.ellipse(x-cam,y+.6,rx,rx*.2,0,0,7);X.fill()};
function decor2(L){if(L.lv!='forest'||!L.gy)return;for(let i=0;i<64;i++){const x=i*26+(hh(i)*22|0);if(x>1370||x-cam<-40||x-cam>360)continue;const k=hh(i+50),y=L.gy(x)+1,sw=Math.sin(G.t/45+i)*.035;
const s=k<.22?palm(i%3):k<.3?cyc(i%3):k<.4?tfn(i%2):k<.5?hor(i%2):k<.75?fern(i%3):bush(i%2),w=s.width/2,h=s.height/2;X.save();X.translate(x-cam,y);X.fillStyle='rgba(0,0,0,.22)';X.beginPath();X.ellipse(0,0,w*.32,1.6,0,0,7);X.fill();X.transform(1,0,sw*(k<.18?.4:1),1,0,0);X.drawImage(s,-w/2,-h,w,h);X.restore()}
[[72,ruin],[400,ship],[1120,ship]].forEach(([x,f])=>{if(x-cam<-90||x-cam>410)return;const s=f(),w=s.width/2,h=s.height/2;X.drawImage(s,Math.round((x-cam-w/2)*2)/2,Math.max(...[-.45,-.25,0,.25,.45].map(k=>L.gy(x+w*k)))+3-h,w,h)})}
const s9=window.solids;window.solids=function(){const L=G.L,lv=L.lv;if(lv!='forest'&&lv!='lake')return s9();skipG=1;try{s9()}finally{skipG=0}try{ground(L);decor2(L)}catch(e){}skipD=1};
/* --- тени, камни, финальная цветокоррекция --- */
const dE=window.drawE;window.drawE=e=>{skipD=0;const lv=G.L&&G.L.lv;if(lv=='forest'||lv=='lake'){if(e.t=='dino'&&!e.dead&&!e.rex)shd(e.x,e.y,{comp:9,tri:17,steg:22}[e.k]||12);else if(e.t=='tree'&&!e.rm)shd(e.x,e.y,13);
else if(e.t=='rock'&&!e.rm){const s=rock((e.x*7|0)%3),w=s.width/2,h=s.height/2;shd(e.x,e.y,w*.45);X.drawImage(s,Math.round((e.x-cam-w/2+(e.sh>0?Math.sin(e.sh*2):0))*2)/2,e.y+1.5-h,w,h);return}}dE(e)};
const m9=window.man;window.man=(x,y,d,o,mv)=>{if(G.state=='play'&&G.L&&(G.L.lv=='forest'||G.L.lv=='lake'))shd(x,y,6);m9(x,y,d,o,mv)};
function grade(){const st=G.state;if(st!='menu'&&!(G.L&&(G.L.lv=='forest'||G.L.lv=='lake')))return;const n=st=='menu'?0:nf(G.tod);X.save();X.setTransform(2,0,0,2,0,0);
X.fillStyle='rgba(255,215,140,.07)';X.fillRect(0,0,320,180);
X.drawImage(LY.vg||(LY.vg=cv2(320,180,x=>{const v=x.createRadialGradient(160,90,70,160,90,200);v.addColorStop(0,'rgba(0,0,0,0)');v.addColorStop(1,'rgba(6,6,16,.42)');x.fillStyle=v;x.fillRect(0,0,320,180)})),0,0);X.restore()}
let cy=0,lk=0;const lb=document.createElement('button'),tg=()=>{lk^=1;lk?lb.style.setProperty('background','#2fb52f','important'):lb.style.removeProperty('background');if(window.toast)toast(lk?'Взгляд вверх (повторное нажатие — вернуть)':'Обычный вид',1200)};lb.textContent='👁';lb.style.cssText='right:15%;bottom:40%';$('tp').appendChild(lb);lb.onpointerdown=e=>{e.preventDefault();tg()};
addEventListener('keydown',e=>{if(!e.repeat&&e.key.toLowerCase()=='q'&&G.state=='play')tg()});
function lookDraw(){const ok=G.state=='play'&&G.L&&(G.L.lv=='forest'||G.L.lv=='lake');cy+=((ok&&lk?30:0)-cy)*.14;if(cy<.5)return;const dy=Math.round(cy*2);X.save();X.setTransform(1,0,0,1,0,0);X.drawImage(C,0,0,640,360,0,dy,640,360);X.setTransform(2,0,0,2,0,0);
const a=skyC(G.tod)[0],g=X.createLinearGradient(0,0,0,cy);g.addColorStop(0,`rgb(${a.map(v=>v*.55|0)})`);g.addColorStop(1,`rgb(${a})`);X.fillStyle=g;X.fillRect(0,0,320,cy);X.save();X.beginPath();X.rect(0,0,320,cy);X.clip();
if(nf(G.tod)>.2){X.fillStyle='#fff';for(let i=0;i<30;i++)X.fillRect((i*83)%320,(i*37)%cy,1,1)}
for(let i=0;i<6;i++){const px=((i*83+G.t*.06*(1+i%2)-cam*.04)%400+400)%400-40,py=cy-8-i*5;X.fillStyle='rgba(255,255,255,.6)';[[0,0,14,5],[10,-4,10,6],[22,0,13,4]].forEach(q=>{X.beginPath();X.ellipse(px+q[0],py+q[1],q[2],q[3],0,0,7);X.fill()})}
for(let i=0;i<4;i++)ptr((G.t*(.4+i*.1)+i*110)%420-50-cam*.05,cy-6-i*7+Math.sin(G.t/40+i)*3,.9+i*.2);
X.restore();X.restore()}
const d9=window.draw;window.draw=function(){skipD=0;d9();try{grade();lookDraw()}catch(e){}};
})();
