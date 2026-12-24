(()=>{const s0=window.start;window.start=function(c){s0.apply(this,arguments);if(G.state=='play'&&S.ch==6){S.ch=7;go(S.lv,G.p.x);G.lock=0;G.dlg=null;showD();sv();ui()}}})();
