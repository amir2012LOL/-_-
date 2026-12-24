(()=>{
ACH.push(
['craft','Мастер на все руки','Создать первый предмет'],
['miner','Добытчик','Добыть 10 камней и деревьев'],
['cook','Шеф-повар','Пожарить мясо на костре'],
['farm','Фермер','Собрать урожай пшеницы'],
['tri','Укротитель рогатых','Победить трицератопса'],
['chest','Кладоискатель','Открыть сундук'],
['armor','Первая броня','Надеть часть брони'],
['shield','За щитом','Надеть щит'],
['armorfull','В полном облачении','Надеть шлем, нагрудник, поножи и ботинки'],
['armor2','Каменная кожа','Надеть полный каменный комплект'],
['night','Пережить ночь','Дожить до утра'],
['deep','Подземный мир','Спуститься в шахту'],
['sky','Выше облаков','Подняться на небесный остров'],
['all','Легенда','Получить все остальные достижения']);
const t0=window.toast;
window.toast=function(t,ms){try{const x=String(t);
if(x.includes('Урожай собран'))unlock('farm');
if(x.includes('Мясо пожарено'))unlock('cook');
if(x.includes('Мясо +3'))unlock('tri');
if(x.includes('Камень добыт')||x.includes('Дерево срублено')){S.fl.mine=(S.fl.mine||0)+1;if(S.fl.mine>=10)unlock('miner')}}catch(e){}
return t0.apply(this,arguments)};
const a0=window.add,RAW=['wood','stone','fiber','seed','wheat','meat','berry','crystal','feather'];
window.add=function(id,n){try{if(G.invOpen&&!RAW.includes(id))unlock('craft')}catch(e){}return a0.apply(this,arguments)};
let pc=-1;
setInterval(()=>{if(G.state!='play'||!S.started||!G.L)return;
try{const A=(S.world&&S.world.ar)||[],f4=[0,1,2,3];
if(A.some(Boolean))unlock('armor');if(A[4])unlock('shield');
if(f4.every(i=>A[i]))unlock('armorfull');
if(f4.every(i=>A[i]&&armTier(A[i])>=2))unlock('armor2');
const lv=G.L.lv;if(lv=='deep')unlock('deep');if(lv=='sky'||lv=='hut')unlock('sky');
const bx=document.getElementById('box');if(bx&&bx.style.display=='flex')unlock('chest');
const c=S.world&&S.world.clk;if(c!=null){if(pc>590&&c<10)unlock('night');pc=c}
if(ACH.filter(a=>a[0]!='all'&&S.ach[a[0]]).length>=ACH.length-1)unlock('all')}catch(e){}},500);
})();
