/* глава 1–2 целиком в зале: старая отдельная комната больше не используется */
{const g=window.go;window.go=(lv,x)=>lv=='home'&&S.ch<=2?g('h_zal',540):g(lv,x)}
{const b=window.build;window.build=lv=>{const L=b(lv);if(lv=='h_zal')window.putClues(L,lv);return L}}
