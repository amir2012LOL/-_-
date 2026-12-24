(function(){
const m=$('menu'),nav=document.createElement('div');nav.id='nav';
[$('bp'),$('bc'),$('bs'),$('ba'),$('bq')].forEach(b=>{b.removeAttribute('style');nav.appendChild(b)});m.appendChild(nav);
const st=document.createElement('style');st.textContent=`
#menu.on{position:fixed!important;inset:0;z-index:6;display:flex!important;flex-direction:column;justify-content:center;align-items:flex-start;gap:2vh;padding:2vh 5vw;box-sizing:border-box;overflow:auto;background:linear-gradient(90deg,rgba(10,6,30,.92),rgba(10,6,30,.55) 50%,transparent 75%)}
#menu #ttl{position:static!important;width:auto;text-align:left;margin:0}#menu h1{font-size:clamp(22px,8vmin,56px)!important;line-height:1;margin:0;color:#ffc93a;text-shadow:0 4px 0 #7a3a10,0 0 24px #ff9a2a88}#menu h2{font-size:clamp(12px,3.6vmin,22px)!important;margin:.3em 0 0;color:#cfe8ff}
#nav{display:grid;grid-template-columns:1fr 1fr;gap:1.6vh 10px;width:min(440px,90vw)}
#nav button{position:static!important;width:100%!important;height:auto!important;min-height:clamp(32px,10vmin,52px);margin:0;font-size:clamp(13px,3.6vmin,18px)!important;font-weight:700;color:#fff;border:2px solid #8a78ff;border-radius:12px;background:linear-gradient(#3b2f8f,#211a58);box-shadow:0 4px 0 #0d0930;transform:none}
#nav button:active{translate:0 3px;box-shadow:0 1px 0 #0d0930}#nav button:disabled{opacity:.4}
#nav #bp{grid-column:1/-1;font-size:clamp(17px,5vmin,24px)!important;background:linear-gradient(#4fd84a,#1f8a2a);border-color:#c8ffb0}
#nav #bc{grid-column:1/-1;background:linear-gradient(#ffb42a,#c86a10);border-color:#ffe6a0}
@media(orientation:portrait){#menu.on{align-items:center;background:#0a061ecc}#menu #ttl{text-align:center}}
#nav #bq{grid-column:1/-1}
body.inmenu #hot,body.inmenu #fs,body.inmenu #bi,body.inmenu #rot{display:none!important}`;document.head.appendChild(st);
const tick=()=>document.body.classList.toggle('inmenu',G.state=='menu');setInterval(tick,100);tick();
})();
