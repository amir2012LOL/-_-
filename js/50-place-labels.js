let PL=[];
window.place=(x,y,w,h)=>{let n=0;while(n++<6&&PL.some(r=>Math.abs(r.x-x)<(r.w+w)/2&&Math.abs(r.y-y)<(r.h+h)/2))y-=h;PL.push({x,y,w,h});return y};
(()=>{const bg0=window.bgLv;window.bgLv=function(){const lv=G.L.lv;
if(lv=='bed'){const F=(c,a,b,w,h)=>{X.fillStyle=c;X.fillRect(a,b,w,h)};
F('#3c4c80',0,0,320,180);for(let x=0;x<320;x+=12)F('#46578e',x,0,5,112);
F('#d8b070',0,112,320,3);F('#2c3660',0,115,320,35);for(let x=8;x<320;x+=40)F('#384474',x,122,30,22);
F('#4a2c17',132,34,52,54);F('#1e3c8a',136,38,44,46);for(let i=0;i<14;i++)F('#fff',137+(i*13)%42,39+(i*11+(G.t/7|0))%43,1,1);F('#e8d8b8',157,38,2,46);F('#e8d8b8',136,60,44,2);F('#2a9a8a',124,30,10,62);F('#2a9a8a',182,30,10,62);
F('#c89a3a',60,48,30,24);F('#8cc8f0',62,50,26,20);F('#3a8a4a',62,62,26,8);
F('#8a5a2a',212,66,48,4);['#d33','#36c','#ffd23a','#4a8','#c4c','#e83','#36c'].forEach((c,i)=>F(c,216+i*6,52+i%3*2,4,14-i%3*2));
F('#8a5a2a',274,108,34,42);F('#6a4018',277,120,28,2);F('#ffd97a',282,94,18,12);F('#4a2c17',290,106,2,4);
F('#9a2a3a',96,150,150,4);F('#d8b070',100,151,142,1);return}
bg0.apply(this,arguments);
if((lv=='h_street'||lv=='sky')&&(S.world.clk||0)>=300){X.fillStyle='rgba(8,10,45,.62)';X.fillRect(0,0,320,180);X.fillStyle='#fff';for(let i=0;i<40;i++)X.fillRect((i*83)%320,(i*37)%90,1,1)}};
const d0=window.draw;window.draw=function(){PL=[];d0.apply(this,arguments);if(G.state!='play'||!G.L||G.L.lv!='lake')return;
const x0=236-cam;X.save();
['rgba(10,50,120,.25)','rgba(8,35,95,.35)'].forEach((c,i)=>{X.fillStyle=c;X.fillRect(x0,160+i*10,100,20-i*10)});
X.strokeStyle='#d8f4ff';X.lineWidth=1.5;X.beginPath();for(let i=0;i<=100;i+=2)X.lineTo(x0+i,148+Math.sin(i/7+G.t/14)*1.3);X.stroke();
for(let i=0;i<5;i++){X.fillStyle='#3a8a3a';X.fillRect(x0-6+i*3,138+i%3*3,1.5,13-i%3*3);X.fillStyle='#7a4a1c';X.fillRect(x0-6.5+i*3,136+i%3*3,2.5,4)}
X.restore()}})();
