(()=>{const d=window.doll2;if(!d)return;const a=document.createElement('canvas'),b=document.createElement('canvas');a.width=b.width=60;a.height=b.height=80;
window.doll2=(c,l)=>{d(c,l);const x=c.getContext('2d'),y=a.getContext('2d'),z=b.getContext('2d');y.clearRect(0,0,60,80);y.drawImage(c,0,0,60,80);
const m=y.getImageData(0,0,60,80),p=m.data;for(let i=0;i<p.length;i+=4){if(p[i+3]<120)p[i+3]=0;else{p[i+3]=255;for(let k=0;k<3;k++)p[i+k]=Math.min(255,Math.round(p[i+k]/32)*32)}}
const o=new Uint8ClampedArray(p);for(let j=0;j<80;j++)for(let i=0;i<60;i++){const n=(j*60+i)*4;if(!o[n+3]&&[[1,0],[-1,0],[0,1],[0,-1]].some(([u,v])=>i+u>=0&&i+u<60&&j+v>=0&&j+v<80&&o[((j+v)*60+i+u)*4+3]))p.set([26,16,20,255],n)}
z.putImageData(m,0,0);x.setTransform(1,0,0,1,0,0);x.clearRect(0,0,c.width,c.height);x.imageSmoothingEnabled=false;x.drawImage(b,0,0,c.width,c.height)}})();
