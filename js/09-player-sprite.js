(function(){
/* персонаж: выше, округлый, с деталями */
const sh=(c,k)=>{if(c.length<7)c='#'+[...c.slice(1)].map(a=>a+a).join('');const n=parseInt(c.slice(1),16);return '#'+[n>>16&255,n>>8&255,n&255].map(v=>Math.max(0,Math.min(255,v+k)).toString(16).padStart(2,'0')).join('')};
/* пиксельная броня: тёмный контур, блики сверху, швы и заклёпки */
const INK='#241620',P=(x,c,a,b,w,h)=>{x.fillStyle=c;x.fillRect(a,b,w,h)},box=(x,c,hi,a,b,w,h)=>{P(x,INK,a-1,b-1,w+2,h+2);P(x,c,a,b,w,h);P(x,hi,a,b,w,1);P(x,'rgba(0,0,0,.3)',a,b+h-1,w,1)};
function armLeg(x,A,a){a=Math.round(a);if(A[2]){if(A[2].id=='legs2'){box(x,'#7c8497','#c4cadb',a,39,5,6);box(x,'#8d94a6','#dfe4f0',a,46,6,3);P(x,'#4a5064',a+2,41,1,3)}else{box(x,'#5a7a3a','#8fb05a',a,39,5,10);for(let j=41;j<49;j+=3)P(x,'#c8b070',a,j,5,1)}}
 if(A[3]){if(A[3].id=='boots2'){box(x,'#6f778a','#c4cadb',a,51,6,7);box(x,'#8d94a6','#dfe4f0',a+3,55,4,3);P(x,'#4a5064',a,54,6,1)}else{box(x,'#7a4a24','#a8743c',a,51,6,7);P(x,'#e8d8b0',a-1,50,8,2);P(x,'#3a2010',a+2,53,2,1);P(x,'#3a2010',a+2,55,2,1)}}}
function armChest(x,st){if(st){box(x,'#8d94a6','#c4cadb',11,23,14,14);[28,33].forEach(j=>{P(x,'#4a5064',11,j,14,1);P(x,'#c4cadb',11,j+1,14,1)});P(x,'#4a5064',18,24,1,12);[[12,25],[22,25],[12,30],[22,30]].forEach(([a,b])=>{P(x,'#eef1f8',a,b,1,1);P(x,'#4a5064',a+1,b+1,1,1)});P(x,'#4a5064',20,29,1,2);P(x,'#4a5064',21,31,1,1)}
 else{box(x,'#8a6a3a','#c8a468',11,23,14,14);for(let j=25;j<35;j+=2)for(let i=12+(j%4?1:0);i<24;i+=3)P(x,'#b8945a',i,j,2,1);for(let i=0;i<4;i++){P(x,'#3a2010',15+i,23+i*2,1,2);P(x,'#3a2010',21-i,23+i*2,1,2)}}
 box(x,'#4a2c17','#7a4a24',11,36,14,2);P(x,'#ffd23a',17,36,3,2)}
function armPad(x,st,a){a=Math.round(a);box(x,st?'#8d94a6':'#7a4a24',st?'#dfe4f0':'#c8a468',a-1,23,7,5);P(x,st?'#4a5064':'#3a2010',a-1,26,7,1);P(x,st?'#eef1f8':'#e8d8b0',a+2,24,1,1)}
function armHelm(x,st){if(st){box(x,'#8d94a6','#c4cadb',9,3,18,6);box(x,'#8d94a6','#dfe4f0',12,1,12,2);box(x,'#6f778a','#c4cadb',8,8,20,2);box(x,'#7c8497','#c4cadb',10,10,4,8);box(x,'#8d94a6','#dfe4f0',20,10,1,5);P(x,'#4a5064',17,2,1,6);[11,15,20,24].forEach(a=>P(x,'#eef1f8',a,6,1,1))}
 else{box(x,'#d8c8a0','#f4ecd0',9,4,18,5);box(x,'#8a6a3a','#c8a468',8,8,20,1);box(x,'#8a6a3a','#c8a468',10,10,4,6);for(let i=11;i<26;i+=3)P(x,'#5a3a1c',i,6,1,1);[['#d8404a',9],['#3a8ad8',13],['#e8b040',17]].forEach(([c,a])=>{box(x,c,'#fff2c8',a,1,2,4);P(x,c,a-1,0,2,2)})}}
function armShield(x,st){const c=st?'#8d94a6':'#a9844f',h=st?'#dfe4f0':'#d8b070';P(x,INK,23,26,11,13);P(x,INK,24,39,9,2);P(x,INK,26,41,5,2);P(x,st?'#c4cadb':'#7c8497',24,27,9,12);P(x,st?'#c4cadb':'#7c8497',25,39,7,1);P(x,c,25,28,7,10);P(x,c,26,38,5,3);P(x,h,25,28,7,1);if(st){P(x,'#4a5064',25,33,7,1);P(x,'#4a5064',28,28,1,12)}else for(let i=27;i<31;i+=2)P(x,'#6e5230',i,29,1,10);box(x,'#e8b040','#fff2a0',27,32,3,3)}
const PAL={3:{'#8d94a6':'#d8ccaa','#c4cadb':'#f2ead2','#dfe4f0':'#fffaea','#6f778a':'#a8986c','#7c8497':'#bcae88','#4a5064':'#6e5c3c','#eef1f8':'#fffdf2'},4:{'#8d94a6':'#44c0e0','#c4cadb':'#a8f0ff','#dfe4f0':'#e0fcff','#6f778a':'#24789c','#7c8497':'#2c98bc','#4a5064':'#14486a','#eef1f8':'#ffffff'}};
const tierOf=a=>a?armTier(a):0,skinned=(x,t)=>PAL[t]?{set fillStyle(v){x.fillStyle=PAL[t][v]||v},fillRect:(...r)=>x.fillRect(...r)}:x;
function gear(x,A,i,a){[2,3].forEach(k=>{const t=tierOf(A[k]);if(!t)return;const B=[];B[k]={id:t>1?(k==2?'legs2':'boots2'):(k==2?'legs':'boots')};armLeg(skinned(x,t),B,a)})}
function paint(x,o,f,A,lk){A=A||[];
/* пиксельный персонаж: только целые пиксели, три тона (свет, основа, тень) */
const R=(c,a,b,w,h)=>{x.fillStyle=c;x.fillRect(Math.round(a),Math.round(b),w,h)};
const rows=(c,y,l)=>l.forEach(([a,w],i)=>R(c,a,y+i,w,1));
const skin=o.hood?'#f6d3b0':'#f0bc86',sd=sh(skin,-38),sl=sh(skin,22),c=o.c,cd=sh(c,-42),cl=sh(c,34),pa=o.l||'#34477a',hair=o.h||'#4a2c17',w=f==1?2:f==2?-2:0,g=Math.round(lk||0);
/* рюкзак */
if(o.bp){R(o.bp,5,24,7,16);R(o.bp,6,23,5,1);R(sh(o.bp,42),6,24,4,2);R(sh(o.bp,-40),5,32,6,7);R(sh(o.bp,25),5,32,6,1);R('#e8c860',7,34,2,2)}
/* дальняя рука */
R(cd,9-w/2,25,4,11);R(sd,10-w/2,36,3,4);
/* ноги и кроссовки */
[[12-w,-30],[19+w,0]].forEach(([a,k])=>{const p=A[2]?(A[2].id=='legs2'?'#6f778a':'#5a7a3a'):pa;
R(sh(p,k),a,39,6,14);R(sh(p,k+28),a+4,40,1,12);R(sh(p,k-28),a,39,2,14);R(sh(p,k-22),a+2,46,3,1);R(sh(p,k+20),a,52,6,1);
const boot=A[3]?(A[3].id=='boots2'?'#5d6578':'#6a4020'):'#eceef2';R(boot,a,53,6,4);R(boot,a+3,55,5,2);R(A[3]?sh(boot,35):'#fff',a+1,53,3,1);R('#d23c3c',a,55,4,1);R('#2a2028',a,57,8,2);R('#8a7a74',a,57,8,1);});[12-w,19+w].forEach((a,i)=>gear(x,A,i,a));
/* туловище */
const hem=o.coat?48:39;R(c,11,24,14,hem-24);R(c,12,23,12,1);R(cd,11,25,3,hem-25);R(cl,22,25,2,10);R(sh(c,16),14,24,8,2);
R(cd,18,26,1,hem-27);R('#f2d46a',18,27,1,1);R('#f2d46a',18,31,1,1);R(cd,20,32,4,1);R(cl,20,31,4,1);R(cd,12,hem-1,13,1);
if(!o.coat){R('#3a2a1a',11,37,14,2);R('#ffd23a',17,37,3,2)}else{R('#3a2a1a',11,36,14,1);R(cl,19,39,1,9)}
/* воротник */
R(cl,13,23,4,2);R(cl,20,23,4,2);R('#e8e4da',17,23,3,3);
const tc=tierOf(A[1]);if(tc)armChest(skinned(x,tc),tc>1);
if(tc==3){R('#5a3a1c',13,24,10,1);[13,16,19,22].forEach(a=>{R('#fffaea',a,25,2,3);R('#a8986c',a+1,27,1,1)})}
if(tc==4){R('#14486a',16,26,5,7);R('#7af4ff',17,27,3,5);R('#fff',17,27,1,2)}
/* шея и голова */
R(sd,16,21,5,3);
if(o.hood)rows('#e4e4f2',1,[[13,10],[10,16],[9,19],[8,21],[7,23],[7,23],[7,8],[7,6],[7,5],[7,5],[7,5],[7,5],[7,5],[7,6],[7,6],[8,6],[8,7],[9,8],[10,9],[11,8],[13,6]]);
rows(skin,6,[[13,12],[12,14],[11,16],[11,16],[11,16],[11,16],[11,16],[11,16],[11,16],[11,16],[12,15],[12,14],[13,13],[14,11],[15,8]]);
R(sd,11,10,2,8);R(sd,14,19,9,1);R(sl,24,10,2,3);
if(!o.hood){R(skin,10,12,2,4);R(sd,11,13,1,2);
rows(hair,1,[[15,8],[12,14],[11,17],[10,18],[10,18],[9,19],[9,7],[9,5],[9,4],[9,4],[9,3],[10,2],[10,2],[11,1]]);
R(hair,16,7,4,1);R(hair,23,7,5,1);R(hair,26,8,2,2);R(sh(hair,38),16,3,7,1);R(sh(hair,38),14,4,4,1);R(sh(hair,62),18,2,3,1);R(sh(hair,-28),9,9,2,4)}
else{R('#c4c4da',8,8,2,11);R('#fff',12,2,9,2);R('#fff',9,5,2,3);R(hair,12,6,13,2);R(hair,12,8,3,3);R(hair,23,8,3,2);R(sh(hair,35),15,6,6,1)}
/* волосы: объём, чёлка и пряди сзади */
if(!o.hood&&!tierOf(A[0])){const hl=sh(hair,38),hd=sh(hair,-28);
rows(hair,9,[[7,6],[7,5],[7,5],[7,5],[8,4],[8,4],[8,4],[9,4],[10,3]]);R(hd,7,10,2,7);R(hl,10,11,1,5);
if(!o.hat){rows(hair,0,[[14,10],[11,16],[9,20],[8,22],[7,23],[7,23],[7,22],[7,11],[7,8]]);
R(hair,18,7,4,2);R(hair,19,9,2,1);R(hair,23,7,6,1);R(hair,27,8,2,3);R(hl,15,1,8,1);R(hl,12,3,5,1);R(hl,20,4,6,1);R(sh(hair,62),17,2,4,1);R(hd,9,6,2,5)}
else{R(hair,11,9,5,3);R(hair,23,9,5,1);R(hl,12,10,2,1)}}
if(o.hood){R(hair,10,6,16,2);R(hair,9,7,5,4);R(hair,9,11,3,12);R(hair,10,23,3,6);R(hair,24,8,3,3);R(hair,26,11,1,6);R(sh(hair,38),13,6,7,1);R(sh(hair,38),10,13,1,9)}
/* лицо */
[15,22].forEach(a=>{R(sh(hair,-12),a+g,10,4,1);R('#fff',a+g,12,4,3);R('#3a62c8',a+1+g,12,2,3);R('#140c20',a+2+g,13,1,2);R('#fff',a+1+g,12,1,1)});
R(sd,21+g,15,2,2);R(sl,22+g,15,1,1);R('#a4463c',18+g,18,5,1);R(sh(skin,-18),19+g,19,3,1);R('#e8907a',14+g,16,2,1);R('#e8907a',25,16,1,1);
if(o.hood){R('#140c20',14+g,12,1,1);R('#140c20',26,12,1,1);R('#d0606a',19+g,18,3,1)}
if(o.mu){R(sh(hair,10),17+g,17,7,1);[14,16,23,19].forEach((a,i)=>R(sh(skin,-55),a+g,19-(i==2),1,1));R('#a8a4a0',10,10,2,3)}
if(o.bd){const bc='#5a3a1c';rows(bc,16,[[12,3],[12,5],[13,13],[14,11],[15,9],[17,5]]);R(sh(bc,30),16,19,6,1);R('#a4463c',19+g,18,3,1);R(bc,17+g,17,7,1)}
if(o.gl){const k='#1a1420';[14,21].forEach(a=>{R(k,a+g,11,6,1);R(k,a+g,15,6,1);R(k,a+g,11,1,5);R(k,a+5+g,11,1,5);R('rgba(190,230,255,.45)',a+4+g,12,1,1)});R(k,20+g,12,1,1);R(k,11,12,3+g,1)}
if(o.gg){R('#1f2030',9,6,19,3);[14,22].forEach(a=>{R('#1f2030',a-1,4,7,6);R('#2a86ff',a,5,5,4);R('#9fd8ff',a+1,5,2,1)})}
if(o.hat){R(o.hat,8,7,22,2);R(sh(o.hat,-25),8,9,22,1);rows(o.hat,0,[[13,11],[12,14],[11,15],[11,16],[11,16],[11,16],[11,16]]);R(sh(o.hat,48),14,1,6,1);R('#a8743c',11,5,16,2)}
const th=tierOf(A[0]);if(th)armHelm(skinned(x,th),th>1);
if(th==3){[[7,1,-1],[27,1,1]].forEach(([a,b,d])=>{R('#fffaea',a,b+4,3,3);R('#f2ead2',a+d,b+1,2,4);R('#d8ccaa',a+d*2,b-1,1,3)})}
if(th==4){[[13,0,2],[17,-1,3],[22,0,2]].forEach(([a,b,h])=>{R('#14486a',a-1,b,4,h+1);R('#a8f0ff',a,b,2,h+1);R('#fff',a,b,1,2)})}
/* ближняя рука */
const ax=20-w/2;R(cd,ax-1,25,1,10);R(c,ax,24,5,10);R(cl,ax+3,25,1,8);R(cl,ax+1,24,3,1);R(sh(c,-22),ax,32,5,2);R(skin,ax+1,34,4,6);R(sd,ax+1,34,1,6);R(sl,ax+4,35,1,3);R(sd,ax+2,39,2,1);
if(tc){armPad(skinned(x,tc),tc>1,ax);if(tc>2){R(tc==3?'#fffaea':'#a8f0ff',ax+1,20,2,3);R(tc==3?'#d8ccaa':'#44c0e0',ax+4,21,1,2)}}
/* щит на дальней руке: не перекрывает меч и кирку */
const ts=tierOf(A[4]);if(ts){x.save();x.translate(-19,0);armShield(skinned(x,ts),ts>1);
if(ts==3){R('#fffaea',26,30,5,4);R('#3a2a1a',27,31,1,2);R('#3a2a1a',29,31,1,2);R('#d8ccaa',27,34,3,2)}
if(ts==4){R('#14486a',26,30,5,6);R('#7af4ff',27,31,3,4);R('#fff',27,31,1,2)}x.restore()}}
const M={};
window.hs=(o,f,A)=>{const k=JSON.stringify(o)+f+(A?A.map(a=>a?armTier(a):0).join(''):'');if(M[k])return M[k];const c=document.createElement('canvas');c.width=36;c.height=60;const x=c.getContext('2d');paint(x,o,f,A);
const d=x.getImageData(0,0,36,60),a=d.data;for(let i=3;i<a.length;i+=4)a[i]=a[i]>110?255:0;const b=a.slice();for(let i=0;i<a.length;i+=4){const q=i/4%36;if(!a[i+3]&&((q&&a[i-1])||(q<35&&a[i+7])||a[i-141]||a[i+147]))b.set([22,12,34,255],i)}d.data.set(b);x.putImageData(d,0,0);return M[k]=c};
window.man=(x,y,d,o,mv)=>blit(hs(o,mv?(G.t/7|0)%2+1:0,o===LK.hero&&G.state=='play'&&S.world?S.world.ar:null),x,y+1,d);
window.doll2=(c,look)=>{const x=c.getContext('2d');x.setTransform(1,0,0,1,0,0);x.clearRect(0,0,240,320);x.fillStyle='rgba(120,160,255,.18)';x.beginPath();x.ellipse(120,306,66,9,0,0,7);x.fill();x.setTransform(5,0,0,5,30,8+Math.sin(Date.now()/500)*2);paint(x,LK.hero,0,S.world.ar,look*1.2)};
/* подписи крупнее и выше */
const lab=(t,px,py,bg)=>{X.font='bold 6px sans-serif';X.textAlign='center';py=place(px,py,X.measureText(t).width+8,11);if(bg){const w=X.measureText(t).width+6;X.fillStyle='#fff';X.fillRect(px-w/2,py-7,w,10);X.fillStyle='#000'}else{X.lineWidth=1.6;X.strokeStyle='#000';X.strokeText(t,px,py);X.fillStyle='#ffe9a8'}X.fillText(t,px,py)};
const e0=window.drawE;window.drawE=e=>{if(e.t!='npc')return e0(e);const n=e.n,s=e.say;e.n='';e.say='';e0(e);e.n=n;e.say=s;if(e.mode=='sleep')return;if(e.sayT>0&&s)lab(s,e.x-cam,e.y-42,1);else if(G.near!=e&&n)lab(n.split(',')[0],e.x-cam,e.y-33)};
/* детали мира */
const s0=window.sky;window.sky=m=>{s0(m);for(let i=0;i<5;i++){const px=((i*83+G.t*.06*(1+i%2)-cam*.04)%400+400)%400-40,py=16+(i*23)%45;X.fillStyle='rgba(255,255,255,.55)';[[0,0,14,5],[10,-4,10,6],[22,0,13,4]].forEach(a=>{X.beginPath();X.ellipse(px+a[0],py+a[1],a[2],a[3],0,0,7);X.fill()})}
X.strokeStyle='#223';X.lineWidth=.7;for(let i=0;i<4;i++){const px=(G.t*.25+i*17)%380-30,py=52+i%2*6+i*2,f=Math.sin(G.t/8+i)*2;X.beginPath();X.moveTo(px-3,py-f);X.lineTo(px,py);X.lineTo(px+3,py-f);X.stroke()}};
const v0=window.solids;window.solids=()=>{v0();const L=G.L,lv=L.lv;if(lv!='forest'&&lv!='lake'&&lv!='deep')return;for(let x=Math.floor(cam/13)*13;x<cam+330;x+=13){if(lv=='deep'&&((x>412&&x<485)||(x>932&&x<1005)))continue;let y=999;L.sol.forEach(s=>{if(s[3]>=8&&s[1]>40&&x>=s[0]&&x<s[0]+s[2]&&s[1]<y)y=s[1]});if(y>178)continue;const h=(x*37)%11;
R(x,y+6+h%5,3,2,'#8a7a6a');R(x+5,y+14+h,2,2,'#2a1c14');
if(lv=='deep'){if(h<3){R(x+1,y-5,1.5,5,'#ddd');R(x-1,y-7,6,3,['#4af0ff','#c87aff','#6aff9a'][h])}else if(h==5){R(x,y-2,8,1.5,'#e8e0c8');R(x-1,y-3,2,3,'#e8e0c8')}}
else if(h<4){R(x+1,y-5,.8,5,'#2a7a30');R(x,y-7,3,3,['#fff','#ff7ab8','#ffd23a','#6ad8ff'][h]);R(x+1,y-6,1,1,'#e8a020')}else if(h==6){R(x,y-3,7,3,'#8a8a98');R(x+1,y-4,4,1,'#b8b8c8')}}};
/* экран и текст */
const st=document.createElement('style');st.textContent=`#dlg,#toast,#quest,#tp,#pause,#set,#ach,#end,#lm{position:fixed}
#dlg{left:4vw;right:4vw;bottom:calc(8px + env(safe-area-inset-bottom,0px));z-index:6;font-size:clamp(14px,3.8vmin,19px);line-height:1.35;max-height:45vh;overflow:auto}
#toast{z-index:6;font-size:clamp(13px,3.4vmin,17px);width:max-content;max-width:80vw}
#quest{font-size:clamp(11px,3vmin,15px);max-width:60vw;left:8px;top:calc(8px + env(safe-area-inset-top,0px))}
#pause,#set,#ach,#end,#lm{z-index:7;font-size:clamp(13px,3.8vmin,18px)}.pn{max-height:92vh}
#tp{z-index:5}#joy{width:min(30vmin,150px)}#tp button{font-size:clamp(14px,4vmin,20px)}#bi{top:8px!important}
.sl img{width:80%}#fs{position:fixed;right:8px;bottom:calc(50% - 20px);z-index:8;opacity:.75;font-size:13px}
#rot{position:fixed;left:0;right:0;bottom:30%;text-align:center;font-size:15px;pointer-events:none;display:none}
@media(orientation:portrait){#rot{display:block}}#pv{image-rendering:pixelated!important}`;document.head.appendChild(st);
const r=document.createElement('div');r.id='rot';r.textContent='📱↻ Поверни телефон горизонтально';document.body.appendChild(r);
const f=document.createElement('button');f.id='fs';f.textContent='⛶';document.body.appendChild(f);f.onclick=async()=>{try{if(document.fullscreenElement)return await document.exitFullscreen();await document.documentElement.requestFullscreen();await screen.orientation.lock('landscape')}catch(e){toast('Поверни телефон горизонтально')}};
const d0=window.draw;window.draw=()=>{d0();r.style.visibility=G.state=='play'&&!G.dlg&&!G.invOpen?'visible':'hidden'};
})();
