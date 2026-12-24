/* управление при любой раскладке: русская буква заменяется на латинскую с той же клавиши */
['keydown','keyup'].forEach(n=>addEventListener(n,e=>{
if(e.target&&/^(INPUT|TEXTAREA)$/.test(e.target.tagName))return;
if(/^Key[A-Z]$/.test(e.code)&&e.key.length==1&&!/[a-z]/i.test(e.key))Object.defineProperty(e,'key',{value:e.code[3].toLowerCase()});
},true));

(()=>{
const mk=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'));return c};
const E=(x,c,a,b,r,q)=>{x.fillStyle=c;x.beginPath();x.ellipse(a,b,r,q,0,0,7);x.fill()};
function tree(x,bx,by,h,seed,P){let s=seed*7919+13;const r=()=>(s=s*16807%2147483647)/2147483647,tips=[];
const br=(a,b,ang,len,w,d)=>{const c=a+Math.cos(ang)*len,e=b+Math.sin(ang)*len;x.lineCap='round';x.strokeStyle=P[0];x.lineWidth=w;x.beginPath();x.moveTo(a,b);x.quadraticCurveTo((a+c)/2+(r()-.5)*len*.3,(b+e)/2,c,e);x.stroke();x.strokeStyle=P[1];x.lineWidth=w*.3;x.beginPath();x.moveTo(a-w*.2,b);x.lineTo(c-w*.2,e);x.stroke();if(d<1){tips.push([c,e]);return}br(c,e,ang-.4-r()*.4,len*.72,w*.62,d-1);br(c,e,ang+.4+r()*.4,len*.72,w*.62,d-1);if(d>1)br(c,e,ang+(r()-.5)*.3,len*.6,w*.5,d-2)};
br(bx,by,-1.57,h*.36,h*.09,3);
for(let k=0;k<3;k++)tips.forEach(t=>{for(let i=0;i<9;i++){const dx=(r()-.5)*h*.24,dy=(r()-.5)*h*.17+(1-k)*h*.03;E(x,P[2+k],t[0]+dx-k,t[1]+dy,h*(.04-k*.008),h*(.025-k*.005))}})}
let T;window.TREE=()=>T||(T=mk(100,140,x=>tree(x,50,139,112,5,['#4a2f1c','#7a5434','#173f20','#2c7030','#62ad3e'])));
const BGs={};window.BG=(k,seed,n,h0,h1,cl)=>BGs[k]||(BGs[k]=mk(1280,360,x=>{for(let i=0;i<n;i++){const tx=(i+.5)*1280/n+(i*53%31-15),h=h0+(i*71%97)/97*(h1-h0);[-1280,0,1280].forEach(o=>{if(tx+o>-120&&tx+o<1400)tree(x,tx+o,320,h,seed+i,[cl[0],cl[1],cl[0],cl[1],cl[2]])})}x.fillStyle=cl[0];x.fillRect(0,312,1280,48)}));
})();
