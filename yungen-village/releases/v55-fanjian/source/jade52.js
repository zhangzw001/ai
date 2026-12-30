// 凡间有仙门 · 山河问剑
// A martial projection lives on the existing map. No replacement of any disciple,
// world clock, normal battle, portrait, ad ledger, economy or saved roster.
(()=>{
'use strict';
const el=id=>document.getElementById(id),set=(id,val)=>{const n=el(id);if(n.textContent!==String(val))n.textContent=val},
 html=(id,val)=>{const n=el(id);if(n._jade!==val){n.innerHTML=val;n._jade=val}},
 clamp=(v,a,b)=>Math.min(b,Math.max(a,v)),U=Math.PI*2,len=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y),esc=x=>escape41(String(x)),
 cleanInt=(x,cap)=>Number.isSafeInteger(x)?clamp(x,0,cap):0,deep=()=>!!(G.lowPower22||G.y42?.p0||G.y42?.p1||matchMedia('(prefers-reduced-motion: reduce)').matches),
 gold='#ffdb8c',jade='#83ffe1',red='#ff8865',white='#fff8d5';
const strokes={
 blade:'M4 20l4-4m-3-3 6 6m-4-4L17 4l4-1-1 4L9 17M3 19l2 2',
 brace:'M12 2 4 5v6q1 7 8 11 7-4 8-11V5zM12 7l-3 5 3 4 3-4z',
 rush:'M2 7h8M1 12h6M3 17h5m3-13 9 8-9 8 3-8z',
 gate:'M2 10Q10 10 12 3q2 7 10 7l-4 3H6zM7 13v7m10-7v7m-7-4h4v4M4 21h16',
 tool:'M4 10V4h6m4 0h6v6m0 4v6h-6m-4 0H4v-6m5-2h6m-3-3v6',
 flower:'M12 19C3 19 2 13 2 10q9 0 10 9 1-9 10-9 0 9-10 9zM8 11q0-4 4-8 4 4 4 8M7 21h10',
 group:'M11 11a4 4 0 1 0 0-8 4 4 0 1 0 0 8M3 21a8 8 0 0 1 16 0m-2-17q6 4 1 7m0 3q4 2 4 6',
 log:'M6 4v17h14V4zM4 5h3M4 10h3M4 15h3m4-6h5m-5 4h4',
 box:'M3 8l9-5 9 5-9 5zM3 8v9l9 5 9-5V8m-9 5v9',
 tune:'M4 6h8m5 0h3M4 12h2m5 0h9M4 18h7m6 0h3M12 4h5v4h-5zM6 10h5v4H6zM11 16h6v4h-6z',
 star:'M12 2l3 7 7 3-7 3-3 7-3-7-7-3 7-3z',
 thunder:'M14 2 4 14h7l-1 8 10-13h-7z',
 globe:'M12 2 22 12 12 22 2 12zM8 12l4-4 4 4-4 4z',
 eye:'M2 12q10-15 20 0-10 15-20 0zM12 9a3 3 0 1 0 .01 6A3 3 0 0 0 12 9',
 pause:'M7 4h3v16H7zM14 4h3v16h-3z',
 back:'M18 12H4l7-7M4 12l7 7'
};
const icon=(k)=>'<svg aria-hidden="true" class="ico52" viewBox="0 0 24 24"><path d="'+(strokes[k]||strokes.star)+'"></path></svg>';
const bosses=[
 ['鹿鸣渡','赤角踏浪','蹄印落下前走出红圈。金环合拢时格挡，能震退鹿王。',['mark','rush','mark','cross'],'溪边的水忽然倒流。第一道封印，藏在鹿角之间。'],
 ['落日窟','焚天火雨','龙息扫过时留在两侧，流火会追着你的脚步落下。',['rush','rain','fan','rush'],'岩壁上，师祖只刻了一个字。避。'],
 ['白露关','冰河裂隙','霜线交错成十字，斜着走。冰轮的缺口随风挪动。',['cross','ring','fan','rain'],'三峰的最后一缕春风，被困在了麟角里。'],
 ['狐灯夜','九尾迷阵','数道狐火封路，贴近灯阵的空隙，再向外突围。',['fan','trap','rush','bloom'],'夜色里有九条路，只有月亮没有倒影。'],
 ['悬水渊','蚀月潮汐','交替收放的潮汐会截断退路。闪身可穿过弹幕。',['ring','wave','bloom','mark'],'水底沉着上百柄旧剑。有一柄随你的呼吸颤动。'],
 ['碧鳞滩','万鳞回旋','连续的螺旋弹间有空档。别在同一处停太久。',['spiral','trap','rain','fan'],'一尾碧鳞拜过山门，飞上了九霄。'],
 ['云顶台','麒麟镇岳','封山阵只留一条生路。看清地面空隙再出手。',['wall','ring','cross','wave'],'守山的神兽问，这座山上，你最想护住谁？'],
 ['昼烬峰','金乌巡天','交叠的日轮会形成火墙。格挡后借无敌穿过。',['rain','bloom','spiral','wall'],'八日同升。草木尽枯，唯有一朵花还在等雨。'],
 ['天门隘','混沌龙息','龙息连续变向，横向闪身后留一次格挡。',['rush','wall','spiral','cross'],'天门将开。最后一条锁链，系在云根之下。'],
 ['无尽天','裂穹吞霞','裂穹会叠加先前的阵势，留好剑意打断最密的攻击。',['trap','spiral','wall','rain','ring','bloom'],'千年后的山门从云里浮起。最后那一剑，斩向自己的影子。']
];
const arts=[
 ['惊鸿','每五剑追击两道剑气','blade','#a1fbeb'],['不动','伤害减免 22%，格挡反击更强','brace','#ffce83'],
 ['落星','每第四击威力翻倍，剑意充能更快','star','#abcfff'],['流火','攻击附加一层灼烧，最多五层','thunder','#ffaf83'],
 ['奇门','完美格挡窗口延长，闪身冷却更短','globe','#d9c5ff'],['双生','灵兽额外协攻，剑意充满时连续追击','group','#efc7ff'],
 ['青莲','每五剑恢复 4% 气血，治疗增强','flower','#8ff1af'],['铸锋','每隔三剑蓄力，下一剑附带重击','rush','#efc991']
];
const boons=[
 ['斩风','飞剑间隔缩短 12%','blade',0],['千锋','每四剑追加一次追击','rush',0],['碎星','反击和绝技伤害提高 28%','thunder',0],
 ['返春','每拾取一枚灵光回复 5% 气血','flower',1],['金钟','开战获得一次免伤护盾','brace',1],['凝露','每次完美格挡回复 9% 气血','star',1],
 ['归海','开局多 20 剑意，获取量提高 12%','globe',2],['照影','闪身穿行，留下两把追踪飞剑','rush',2],['同心','契灵额外追击，缩短协攻间隔','group',2]
];
const colors=['#ffcb8e','#96e7ae','#8bddea'],schools=['剑','生','灵'],rarity=['剑鸣 · 每六剑掀起剑潮','长生 · 濒危时回春一次','灵渊 · 绝技后剑意保留 35'];
const face=h=>h.i<6?h.i:6+((h.model??h.i)%12);
const avatar52=h=>'<span class="por52" style="background-position:'+((face(h)%6)*20)+'% '+(Math.floor(face(h)/6)*100/23)+'%"></span>';
const starText=n=>'★'.repeat(n)+'☆'.repeat(3-n);
const posKing=i=>(i%5*25)+'% '+Math.floor(i/5)*100/29+'%', kingIcon=i=>'<span class="beast52" style="background-position:'+posKing(i)+'"></span>';
const button=(text,fn,cls='')=>'<button class="'+cls+'" onclick="'+fn+'">'+text+'</button>';
const heading=t=>'<div class="hd52">'+t+'</div>';
const badge=i=>['壹','贰','叁','肆','伍','陆','柒','捌','玖','拾'][i];
const actorClass=h=>clamp(school(h)||0,0,7),stageTitle=n=>n>=10?'天劫 '+(n-9)+' 重':'第'+badge(n)+'帖';
let live=null,dirty=true,tickAt=-100,shown=null,rendered=null,lastUI=-1,lastPaint=0;
// @include oath54.js
// @include sect54.js
// @include brush54.js
// @include night55.js
// @include lamps55.js
const cache=new WeakMap();
function progress(){
 let m=cache.get(G);if(m&&G.jade52===m)return m;
 const v=G.jade52||{};
 const a=Array.from({length:10},(_,i)=>cleanInt(v.stars?.[i],3));
 let n=a.indexOf(0);if(n<0)n=10;
 for(let j=n;j<10;j++)a[j]=0;
 const earned=Array.from({length:9},(_,i)=>cleanInt(v.cards?.[i],3));
 let remain=n;for(let j=0;j<9;j++){earned[j]=Math.min(remain,earned[j]);remain-=earned[j]}
 let d=v.draft;
 if(!d||!Number.isInteger(d.n)||d.n!==n-1||!Array.isArray(d.picks)||d.picks.length!==3||new Set(d.picks).size!==3||!d.picks.every(i=>Number.isInteger(i)&&i>=0&&i<9&&earned[i]<3)||remain<1)d=null;
 else d={n:d.n,picks:d.picks.slice(),first:!!d.first};
 const cleared=n===10?cleanInt(v.hard,999):0;
 m={stars:a,next:n,hard:cleared,selected:clamp(Number.isInteger(v.selected)?v.selected:n+cleared,0,n+cleared),lead:cleanInt(v.lead,G.people.length-1),gen:cleanInt(v.gen,999999),cards:earned,draft:d,
 best:a.map((_,i)=>Math.min(999,Math.max(0,Number(v.best?.[i])||0))),runs:cleanInt(v.runs,1e7),sfx:v.sfx!==false,
 focus:cleanInt(v.focus,2),guide:!!v.guide,lastYear:cleanInt(v.lastYear,G.year),nextThunder:clamp(+v.nextThunder||0,0,G.time+26),winnings:cleanInt(v.winnings,1e8)};
 G.jade52=m;cache.set(G,m);return m
}
function lead(){
 let p=progress(),h=G.people[p.lead];
 if(!h||h.fallen||lifeGen14(h)!==p.gen){h=G.people.find(v=>!v.fallen&&(v.world||0)===plane())||G.people.find(v=>!v.fallen);if(h){p.lead=h.i;p.gen=lifeGen14(h)}}
 return h
}
const total=()=>progress().stars.reduce((v,k)=>v+k,0),leadStars=h=>h.jadeGen52===lifeGen14(h)?Math.min(5,cleanInt(h?.jadeWins52,500)):0;
function save52(){dirty=true;save(true)}
function powerCounts(p=progress()){return [0,1,2].map(k=>p.cards.slice(k*3,k*3+3).reduce((n,a)=>n+a,0))}
function book(){
 let p=progress(),i=p.selected%10,m=bosses[i],l=lead(),stars=total();
 const rows=bosses.map((x,j)=>{
 let gate=j>p.next;
 return '<button class="path52 '+(j===p.selected?'on52':'')+'" '+(gate?'disabled':'onclick="Jade52.pick('+j+')"')+'>'+kingIcon(j)+'<span>'+badge(j)+'　'+esc(names39[j])+'<small>'+(gate?'先击破'+names39[j-1]:x[0]+(p.best[j]?' · 最快 '+p.best[j].toFixed(1)+' 秒':' · '+x[1]))+'</small></span><span class="sig52">'+(gate?'未解锁':p.stars[j]?starText(p.stars[j]):'可挑战')+'</span></button>'
 }).join('');
 const levels=powerCounts(),next=p.next+p.hard;
 panel('山河问剑','<div class="folio52"><div class="theatre52">'+kingIcon(i)+'<div><small>'+stageTitle(p.selected)+' · '+m[0]+'　'+stars+' / 30 星</small><h3>'+names39[i]+'</h3>'+m[4]+'</div></div>'+
 '<span class="blurb52">'+m[2]+'</span><div class="flex52">'+button(l?esc(names(l.i))+' · 换人':'弟子名册','heart52()')+button(p.draft?'选取传承':p.selected<next?'再战':'迎战','Jade52.go()','sun52')+'</div>'+
 '<details class="fold41"><summary>问剑玩法与星级</summary><div class="blurb52">拖动走位，飞剑自动追敌。红圈命中前拍下「格挡」，剑意满后施放「万剑」。首胜、无伤、速胜各一星，取单场最佳。打过第三帖可免费调换心法。阵中对手是同境投影，胜负不伤本体，山外时光暂歇。</div></details>'+
 (p.selected<10?brief55(i)+lineInfo54(i):'')+atlas54(p.selected,p)+
 (p.next===10?'<div class="flex52">'+button('挑战天劫 '+(p.hard+1)+' 重','Jade52.pick('+next+')','sun52')+'</div>':'')+
 heading('剑谱传承　'+p.cards.reduce((n,k)=>n+k,0)+' / 10')+
 '<div class="build52">'+levels.map((v,j)=>'<span style="color:'+colors[j]+'">'+schools[j]+'道 '+v+' 层 · '+(v>=3?'已悟 ':'还差 '+(3-v)+' 层悟 ')+rarity[j]+'</span>').join('')+'</div>'+
 (p.cards.some(Boolean)?'<details class="fold41"><summary>已修心法 · 查看效果</summary>'+p.cards.map((v,k)=>v?'<p><b>'+boons[k][0]+' ×'+v+'</b>　'+boons[k][1]+'</p>':'').join('')+'</details>':'')+
 (p.next>=3&&!p.draft?'<div class="flex52">'+button('重演剑谱 · 免费换心法','swap52()')+'</div>':'')+
 blessing()+'<details class="fold41"><summary>十王战绩 · '+p.next+' / 10</summary>'+rows+'</details>'+
 '<div class="blurb52">十王首通可选心法，单项最多三层。同道集齐三层可悟道。首通或刷新星级可获得宗门物资，重复挑战可刷新用时。天劫在第十帖后开启。</div></div>')
}
function pick(n){const p=progress();if(p.draft)return go();if(!Number.isInteger(n)||n<0||n>p.next+p.hard||live)return;p.selected=n;dirty=true;save();book52();document.querySelector('#cover section').scrollTop=0}
function heart(){
 const l=lead(),p=progress();if(!l)return peopleMenu();
 const k=actorClass(l),ability=arts[k],j=partner40(l),max=limit(l);
 const rows=G.people.filter(h=>!h.fallen).sort((a,b)=>Number(b===l)-Number(a===l)||step11(b)-step11(a)).map(h=>{
 const n=actorClass(h);
 return '<button class="path52 '+(h===l?'on52':'')+'" onclick="Jade52.select('+h.i+')">'+avatar52(h)+'<span><b>'+esc(names(h.i))+'</b>　'+esc(schoolName[n])+'<small>'+stage(h)+' · '+arts[n][0]+'　'+esc(state54(h))+'</small></span><span class="sig52">'+(h===l?'执剑中':'选用')+'</span></button>'
 }).join('');
 panel('执剑弟子','<div class="folio52"><div class="theatre52">'+avatar52(l)+'<div><small>'+esc(schoolName[k])+' · '+esc(stage(l))+' · '+(['','天骄','极品天骄'][geniusTier14(l.bio)]||gradesR[l.bio.grade])+'</small><h3>'+esc(names(l.i))+'</h3><b style="color:'+ability[3]+'">'+ability[0]+'</b> · '+ability[1]+'</div></div>'+
 '<div class="flex52">'+button('弟子小传','soul54('+l.i+')')+button('地图跟随','trackHero42('+l.i+')')+button(p.draft?'选心法':'出战','Jade52.go()','sun52')+'</div>'+
 pairShort54(l)+
 heading('本世修行')+'修为　'+pretty13(l.xp)+' / '+pretty13(max)+'　'+Math.floor(100*clamp(l.xp/max,0,1))+'%'+track(l.xp,max)+
 '<div class="blurb52">'+(j>=0?'契灵 '+esc(list40[j])+' · 随行协攻':'无契灵 · 以剑灵随行')+'　问剑 '+(l.jadeGen52===lifeGen14(l)?cleanInt(l.jadeWins52,500):0)+' 胜<br>问剑每胜一次，执剑弟子在阵中伤害提升 2%，最多 10%。弟子本体继续按原有安排修行。</div>'+
 heading('点选弟子改变战法')+rows+'</div>')
}
function select(n,launch=false){
 let h=G.people[n];if(live||!h||h.fallen)return;
 if(checkSaveConflict14())return;
 const old=lead(),m=companion54(old),a=ledger54(),p=progress();
 p.lead=n;p.gen=lifeGen14(h);
 if(m===h&&old){a.mate=old.i;a.gen=lifeGen14(old)}
 companion54(h);save52();if(launch)return go();heart52();document.querySelector('#cover section').scrollTop=0
}
// One active blessing. Completing the ten seals unites all three.
// All rewards run on the existing calendar and combat checks.
const tier52=()=>Math.min(6,1+Math.floor(total()/6));
const peaks52=['丹峰 · 丰收','剑峰 · 护阵','栖灵峰 · 著书'];
function peaktxt(){
 const p=progress(),k=tier52();
 return ['每年多收 '+k+' 株灵草','本界遇妖王蓄力时，队伍蓄雷已满且境界足够，自动引雷破招。全宗共用 '+(26-2*k)+' 秒冷却。','每逢五年多得 '+k+' 卷典籍'][p.focus]
}
function blessing(){
 let p=progress(),stars=total();
 if(full54())return '<div class="peak52">'+heading('十印归山 · 三峰齐鸣　'+tier52()+' 阶')+
 '<b>三峰同时传道</b><br>每年灵草 +'+tier52()+'，每逢五年典籍 +'+tier52()+'。本界队伍蓄雷已满且境界足够时，自动引雷打断妖王，全宗冷却 '+(26-2*tier52())+' 秒。</div>';
 if(!p.next)return '<div class="blurb52">首胜解锁三峰传道，可选丰收、护阵或著书。</div>';
 return '<div class="peak52">'+heading('三峰传道　'+tier52()+' 阶　·　'+stars+' 星')+
 '<div class="flex52">'+peaks52.map((s,j)=>button(s,'Jade52.peak('+j+')',j===p.focus?'on52':'')).join('')+
 '<div><b>'+peaktxt()+'</b><br><small>集齐十王印可同时启用三峰。'+(stars<30?'再得 '+(6-stars%6)+' 星可升阶。':'已满阶。')+'</small></div></div>'
}
function peak(j){
 const p=progress();if(!p.next||live||!Number.isInteger(j)||!peaks52[j]||checkSaveConflict14())return;
 p.focus=j;save52();let dom=document.querySelector('#content .peak52');if(dom)dom.outerHTML=blessing()
}
function year(){
 if(!G.jade52||live||patrolContext23!==null)return;
 const p=progress();if(!p.next||p.lastYear>=G.year)return;
 seasons55();
 p.lastYear=G.year;
 if(p.focus===0||full54())G.herb+=tier52();
 if((p.focus===2||full54())&&G.year%5===0)G.scroll+=tier52()
}
function guard(f){
 if(f!==F||!G.jade52||live||patrolContext23!==null||f.phase!=='交战'||!f.mob[0]?.hp||f.mob[0].type!==2||f.warn<=0||f.warn>1||f.charge<100)return;
 const p=progress();if(!p.next||(p.focus!==1&&!full54())||G.time<p.nextThunder||!groupOK(f))return;
 p.nextThunder=G.time+26-2*tier52();thunder()
}
function purse(){
 const fmt=n=>n>=1e8?(n/1e8).toFixed(1)+'亿':n>=1e4?(n/1e4).toFixed(1)+'万':Math.floor(n);
 return '<b title="初品灵石">'+icon('globe')+fmt(G.stoneWallet14?.[0]||0)+'</b><span title="灵草">'+icon('flower')+fmt(G.herb)+'</span>'
}
function seek(){
 const bal=G.stoneWallet14?.[0]||0,slots=limitPeople()-occupiedNovices14();
 if(slots<=0)return panel('山门寻访','<div class="folio52">'+heading('山门名额已满')+'可轮回的弟子也会占用名额。提升宗门等级可再招新。<div class="flex52">'+button('弟子名册','roster()')+button('宗门','sect(0)','sun52')+'</div></div>');
 if(!G.batch?.length){G.batch=[birth(),birth(),birth()];save52()}
 const rows=G.batch.map(({id,bio:b},j)=>{
  let k=actorClass({i:6,model:id}),a=arts[k];
  return '<div class="invite52"><div>'+avatar({id,hue:b.color},'mini')+'<span>'+badge11(b)+'<b>'+esc(b.name)+'</b>　'+schoolName[k]+'<br>'+esc(rootLine(b))+'</span>'+
   button(bal>=45?'纳徒 45':'缺 '+(45-bal),bal>=45?'Jade52.hire('+j+')':'veinMenu14()',bal>=45?'sun52':'')+'</div>'+
   '<div>潜力 '+(b.bone+b.mind)+'　根骨 '+b.bone+'　悟性 '+b.mind+'　'+esc(trades[b.trade])+'</div><small style="color:'+a[3]+'">'+a[0]+' · '+a[1]+'</small><details><summary>天命与身世</summary>'+esc(b.age+' 岁 · '+b.origin+' · '+ways[b.type])+chips(b)+'<p>'+b.luck.map(v=>esc(benefits[v])).join(' · ')+'</p></details></div>'
 }).join('');
 panel('山门寻访','<div class="folio52"><div class="hd52">初品灵石 '+bal+'　·　余 '+slots+' 席</div>'+
 (bal<45?'<div class="blurb52">'+(!progress().next?'首胜鹿王可得 45 初品灵石。':'可从灵脉获取初品灵石。')+'</div>':'')+
 rows+'<div class="flex52">'+button('换一批 · 10 灵石','Jade52.refresh()')+button('天骄寻访与自动纳徒','recruit()')+'</div><small>每次选一人入门，其他两位将离开。新弟子从人界起步，可立即执剑。</small></div>')
}
function invite(j){
 if(live||!G.batch?.[j]||occupiedNovices14()>=limitPeople()||saveConflict14||checkSaveConflict14())return;
 const count=G.people.length;hire(j,true,true);
 if(count!==G.people.length){save52();soul54(count)}
}
function refresh(){
 if(live||checkSaveConflict14()||!pay(10,0))return;G.batch=null;seek52()
}

// Three victories unlock a reversible exchange. The same total number
// of learned layers and original per-card limits are maintained on save.
function exchange(from=-1){
 const p=progress();
 if(live||p.next<3||p.draft)return;
 if(!Number.isInteger(from)||!p.cards[from])from=-1;
 const counts=powerCounts(),first=from===-1;
 let grid=boons.map(([name,desc,iconName,path],j)=>{
  if(first&&!p.cards[j]||!first&&(from===j||p.cards[j]===3))return '';
  const before=counts[path],after=before+1-Number(!first&&path===boons[from][3]);
  const tip=first?'已修 '+p.cards[j]+' 层':p.cards[j]+' → '+(p.cards[j]+1)+' 层'+(after===3&&before<3?' · 悟道':'');
  return button(icon(iconName)+'<span><b style="color:'+colors[path]+'">'+name+'　'+tip+'</b><small>'+desc+'</small></span>',first?'swap52('+j+')':'Jade52.swap('+from+','+j+')','path52')
 }).join('');
 let lose=!first&&counts[boons[from][3]]===3;
 panel('重演剑谱','<div class="folio52">'+heading(first?'挑一式，移出一层':'移出「'+boons[from][0]+'」一层')+
 '<div class="blurb52">'+(first?'一层换一层，随时免费换回。每条道至少三层才能保留悟道效果。':'点选下方心法即刻换入，最多三层。'+(lose?'若换入其他道，将失去「'+rarity[boons[from][3]].split(' · ')[0]+'」。':''))+'</div>'+
 '<div class="flex52">'+button('回到剑谱','book52()')+(first?'':button('换一式移出','swap52()'))+'</div>'+grid+'</div>')
}
function swap(i,j){
 const p=progress();if(live||p.next<3||p.draft||i===j||![i,j].every(k=>Number.isInteger(k)&&k>=0&&k<9)||!(p.cards[i]>0&&p.cards[j]<3)||checkSaveConflict14())return;
 p.cards[i]--;p.cards[j]++;save52();book52();note(boons[i][0]+' → '+boons[j][0]+' · '+p.cards[j]+' 层')
}
function pending(){
 return tasks().map(([title,done],id)=>({title,done:!!done,id})).filter(x=>!G.claims.includes(x.id))
}
function collect(){
 if(live||checkSaveConflict14())return;
 const rewards={fame:0,scroll:0,insight:0,herb:0};
 let count=0;
 for(const x of pending().filter(x=>x.done)){
  const r=questReward27(x.id);G.claims.push(x.id);chronicleQuest45(x.id);
  for(const k of Object.keys(rewards)){rewards[k]+=r[k];G[k]+=r[k]}
  count++
 }
 if(!count)return;
 const msg=count+' 道宗门令 · 声望 +'+rewards.fame+'　典籍 +'+rewards.scroll+'　参悟 +'+rewards.insight+'　灵草 +'+rewards.herb;
 record41('宗门令',msg);save52();court52();
 const n=el('report52');if(n){n.innerHTML='<div class="receipt52" role="status">'+icon('star')+'<span>已入库　'+msg+'</span></div>'+n.innerHTML}
}
function questState54(){
 const todo=pending(),ready=todo.filter(x=>x.done);
 const step=[2,4,0,1,3,5,12,6,7,13,14,15,16,8,9,10,17,18,19,20,11].map(id=>todo.find(q=>!q.done&&q.id===id)).find(Boolean);
 return {ready,step}
}
function agenda(){
 const {ready,step}=questState54();
 const urgent=urgent42().filter(x=>x.priority>=80).length;
 let label=ready.length?'领取 '+ready.length+' 项':G.choice.length?'选镇宗秘宝':step?'去完成':'查看';
 let hint=ready.length?ready[0].title+(ready.length>1?' 等':''):G.choice.length?'待选秘宝 '+G.choice.length+' 件':step?.title||'宗门令已全部完成';
 return '<div id="report52"><div class="receipt52"><span><small>宗门令 · '+G.claims.length+' / '+tasks().length+'</small><br>'+esc(hint)+'</span>'+
   button(label,ready.length?'Jade52.collect()':G.choice.length?'sect(3)':'Jade52.quest()','sun52')+'</div></div>'+
   '<div class="flex52">'+button('掌门决策'+(urgent?' '+urgent:''),'inbox42()')+button('执剑弟子','heart52()')+button('全部目标','sect(3)')+'</div>'
}

function court(){
 const p=progress(), liveCount=G.people.filter(v=>!v.fallen).length,bal=G.stoneWallet14?.[0]||0;
 let t=lead();
 let list=[['blade','山河问剑','十王 · '+total()+' 颗星','book52()'],['group','山门寻访','收徒需 45 灵石','seek52()'],['eye','出征与编队','组队 · 守山','warRoom()'],['log','战报回顾','胜 '+G.wins+' 场','replay41()'],['gate','三峰议事','峰主与产业','summits17()'],['globe','江湖风云','切磋 · 机缘','wild16()'],['flower','万灵榜','契灵与异虫','menu40()'],['star','天鉴','十大妖王与至宝','gallery39()'],['gate','山门地图','定位与游历','atlasMenu()'],['log','宗门纪事','成长与收获',"openPanel('log')"],['box','存档管理','保存与迁移','saveManager14()'],['tune','偏好设置','画质与提示','options42()']];
 
 panel('掌门案头','<div class="folio52"><div class="theatre52">'+(t?avatar52(t):'')+'<div><small>'+liveCount+' 名修士　'+bal+' 初品灵石</small><h3>'+esc(G.sect)+'</h3>'+(p.next===0?'击退鹿王可得 45 初品灵石':G.auto?'弟子正在自主修炼与出征':'新出征已暂停')+'</div></div>'+
 agenda()+brief55(next55())+'<div class="flex52">'+button(ledger54().pinned?'首页切回问剑':'将宗门令放到首页','Jade52.pin()')+button('十王印 '+count54()+'/10','seals54()')+'</div>'+
 (p.next?blessing():'')+'<div class="grid52">'+list.map(a=>button(icon(a[0])+'<span>'+a[1]+'<small>'+a[2]+'</small></span>',a[3],'tile52')).join('')+'</div></div>')
}

// Outside a trial: one compact objective plus one live patrol shortcut.
function focused(){return follow>=0&&G.fronts[follow]?.phase==='交战'&&!edit&&!spar15?G.fronts[follow]:null}
function front(){
 const candidates=G.fronts.filter(f=>f.team.length&&f.phase==='交战');
 return focused()||candidates.find(f=>f.warn>0)||candidates.find(f=>f.type===2)||candidates[0]||G.fronts.find(f=>f.team.length&&f.phase==='出村')
}
function followPatrol(){
 if(live)return;const f=front();tools(false);
 if(!f)return warRoom();watch(f.id);dirty=true;homeUI()
}
function tools(on=!el('map').classList.contains('expanded52')){
 el('map').classList.toggle('expanded52',on);
 el('tools52').setAttribute('aria-expanded',String(on));html('tools52',on?'收':icon('tool'))
}
function normalOrders(f){
 const id=f.id;
 if(rendered!==id){
  rendered=id;
  el('orders52').innerHTML=
   button('施符','runeMenu('+id+')')+button('求援','assist('+id+')')+
   '<button id="bolt52" onclick="zap('+id+')"></button>'+button('撤回','retreat('+id+');home()');
 }
 let n=f.warn>0,ok=f.charge>=100;
 el('bolt52').classList.toggle('sun52',ok);el('bolt52').classList.toggle('urgent52',ok&&n);
 set('bolt52',n&&ok?'破招 '+Math.max(0,f.warn).toFixed(1)+'s':ok?'引天雷':'蓄雷 '+Math.floor(f.charge)+'%');
}
function aside(rank,art,title,caption,footer){
 html('aside52',art+'<small>'+esc(rank)+'</small><h3>'+esc(title)+'</h3><div class="rumor52">'+esc(caption)+'</div><div class="hintrow52">'+esc(footer)+'</div>')
}
function homeUI(){
 if(live||!G||!G.people?.length)return;
 let h=lead(),p=progress(),f=front(),fo=focused(),x=p.selected,i=x%10;
 const dock=el('dock52');
 el('map').classList.toggle('inbattle52',!!fo);
 dock.classList.toggle('play52',!!fo);el('orders52').hidden=!fo;
 if(fo)normalOrders(fo);else rendered=null;
 if(h)html('focus52',avatar52(h)+'<span><strong>'+esc(names(h.i))+' ›</strong><small>'+esc(level11(step11(h)))+' · '+esc(arts[actorClass(h)][0])+'</small></span>');
 else html('focus52',icon('group')+' 寻访弟子');
 let party=el('party52');party.hidden=!!fo;
 party.classList.toggle('danger52',!!f?.warn&&f.warn>0);
 html('party52',icon(f?.warn>0?'thunder':f?'eye':'blade')+(f?titles[f.id]+(f.warn>0?' · 破招':f.phase==='交战'?' · 观战':' · 追踪'):'出征')+' ›');
 dockLamp55();const isPinned=pinned54();
 if(dock.classList.contains('pinned54')!==isPinned){
   dock.classList.toggle('pinned54',isPinned);
   el('book52').setAttribute('aria-label',isPinned?'打开掌门案头':'打开十王剑谱，选择关卡')
 }
 let n=p.draft?p.draft.n:i;
 if(shown!==n){el('foe52').style.backgroundPosition=posKing(n);shown=n}
 if(isPinned)pinnedUI54();else{
 set('caption52',p.draft?'十王剑谱 · 待选传承':'山河问剑 · '+stageTitle(x));
 set('title52',p.draft?'心法三选一':names39[n]);
 set('line52',p.draft?'已存档，可随时再选':x===0&&p.next===0?'救艄公 · 首胜得45灵石':x<10&&!village55().muted&&!village55().lights[x]?'护送'+homes55[x][1]+'回家':x<p.next?'最佳 '+starText(p.stars[i])+' · 重温':bosses[i][0]+' · '+bosses[i][1]);
 set('enter52',p.draft?'选心法':!h?'寻访':x<p.next?'再战':'迎战');
 }
 if(fo){
  const a=G.people[fo.team[0]];
  aside(titles[fo.id]+'队 · '+level11(fo.enemyRank),a?avatar52(a):'',fo.warn>0?'妖王蓄力':'山野巡战','队伍会自行战斗。蓄雷已满时，在妖王出招前引雷可打断蓄力。','点击全图可返回三峰，队伍继续历练。')
 }else{
  if(isPinned){
   const q=homeQuest54();aside('掌门案头',h?avatar52(h):'',G.sect,q.title,'点宗门令查看详情，或在掌门案头切回问剑。')
  }else aside('山河问剑　·　'+stageTitle(p.draft?p.draft.n:x),kingIcon(n),bosses[n][0],bosses[n][4],p.draft?'传承已存下，挑一式心法带入下一战。':bosses[n][2])
 }
 const tab=el('nav').querySelector('button[onclick="atlasMenu()"]');
 if(tab){tab.setAttribute('onclick','court52()');tab.innerHTML=icon('gate')+'掌门'}
 dirty=false
}
function sfx(kind){
 if(!toneCtx||!G.opts?.sound||G.y42?.p6===false||!progress().sfx||adPending42||document.hidden)return;
 try{
 const cfg={sword:[900,310,.12,.023],dash:[230,820,.16,.036],block:[1080,530,.28,.055],hit:[110,38,.25,.06],big:[166,44,.49,.073],orb:[670,1280,.15,.033]}[kind];if(!cfg)return;
 let [start,end,dur,amount]=cfg,a=toneCtx,t=a.currentTime,o=a.createOscillator(),g=a.createGain();
 o.type=kind==='hit'||kind==='big'?'triangle':'sine';o.frequency.setValueAtTime(start,t);o.frequency.exponentialRampToValueAtTime(end,t+dur);
 o.connect(g);g.connect(a.destination);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(amount,t+.008);g.gain.exponentialRampToValueAtTime(.0001,t+dur);
 o.start(t);o.stop(t+dur+.01);o.onended=()=>{o.disconnect();g.disconnect()}
 }catch{}
}
const hand=el('hand52'),veil=el('veil52'),keys=new Set();
let down=null;
function setPlay(yes){
 document.body.classList.toggle('sword52',yes);
 ['hand52','bar52','self52'].forEach(k=>el(k).hidden=!yes);
 el('dock52').classList.toggle('play52',yes);el('orders52').hidden=!yes;
 keys.clear();down=null;el('words52').hidden=true;
 if(yes){
  tools(false);if(!el('lens51').hidden)el('exit51').click();
  el('orders52').innerHTML=['rush','brace','blade'].map((k,j)=>'<button id="spell52'+j+'" data-skill="'+j+'">'+icon(k)+'<span>'+['闪身','格挡','万剑'][j]+'<small id="state52'+j+'"></small></span></button>').join('');
  for(let btn of el('orders52').querySelectorAll('button')){
   btn.onpointerdown=e=>{e.preventDefault();cast(+btn.dataset.skill)};
   btn.onclick=e=>{if(e.detail===0)cast(+btn.dataset.skill)}
  }
  el('mode52').textContent='';el('app').scrollTop=0;
  el('nav').hidden=true;
 }else{el('nav').hidden=false;rendered=null}
}
function message(s,duration=1.25,style=''){
 if(!live)return;
 live.msgEnd=live.t+duration;el('words52').hidden=false;el('words52').className=style;set('words52',s)
}
function setOverlay(markup=''){
 down=null;keys.clear();
 document.body.classList.toggle('sheet52',!!markup);veil.hidden=!markup;veil.innerHTML=markup;veil.scrollTop=0;
 if(markup)el('words52').hidden=true
}
function go(){
 if(live||adPending42||riftActive14||spar15||edit)return;
 if(saveConflict14||checkSaveConflict14())return note('存档已变化，请先重新载入');
 const p=progress(),h=lead();if(!h&&!p.draft)return seek52();
 if(modal)closePanel();if(!h&&p.draft)return draftPanel();
 // Keep the normal simulation safe. Time, camera, active formations and the
 // previous paused state are all restored when the projection ends.
 const n=p.draft?p.draft.n:p.selected,i=n%10,k=actorClass(h),hard=Math.max(0,n-9),pet=partner40(h);
 const origin={zoom,cam,left,follow,followed42};
 const strength=.94+Math.min(.1,Math.max(0,((h.bio?.bone||50)+(h.bio?.mind||50)-100)*.001));
 const atk=strength*(1+leadStars(h)*.02)*(1+Math.min(.085,.0024*step11(h)));
 const a=powerCounts(),v=p.cards.slice(),life=Math.round(100*(1+.06*(k===1)+.02*leadStars(h)));
 const bossHP=Math.round(hard?(8750+130*i)*(1+Math.min(.9,hard*.055)):(i===0?1430:1820+235*i+61*i*i));
 live={n,i,k,h,hard,origin,pet,atk,rank:step11(h),cards:v,awake:a.map(x=>x>=3),max:life,hp:life,
  pl:{x:180,y:391},aim:{x:180,y:391},boss:{x:180,y:169},bossHP,bossMax:bossHP,bossHurt:0,
  t:0,seq:0,pause:false,prelude:1.05,mode:'fight',acc:0,fx:[],shots:[],orbs:[],threats:[],missiles:[],rage:Math.min(100,20+20*v[6]),
  knock:0,guard:0,guardCD:0,dashCD:0,dash:0,dashes:0,dashCap:0,ult:0,ultCD:0,combo:0,maxCombo:0,streak:0,
  hits:0,num:0,shields:v[4],healUsed:false,rot:0,inv:0,flash:0,hitStop:0,lastAttack:0,lastStun:0,stun:0,
  burn:0,fireTime:0,parry:0,nextAuto:.1,nextPet:1.55,nextBoss:.32,pass:0,hurt:0,healClock:0,
  stars:0,tip:0,particles:[],cleared:false,motes:0,phase:1,nextCombo:0,special:0,shiver:0,
  maxTime:hard?75:60,target:hard?32:i===0?14:Math.ceil(16+1.55*i),intro:!p.guide&&!p.draft,seed:1+(p.runs*733+n*607)%10000,
  trail:[],pauseAt:0,castTime:0,force:true,unspent:0,quiet:deep()};
 let d=live;
 zoom=1.05;left=180-180/zoom;cam=mapEnd-540/zoom;follow=-1;followed42=null;bound();
 setPlay(true);oathStart54(d);start55(d);setOverlay();drawHeader(d);
 if(p.draft){d.mode='draft';draftPanel()}
 else if(d.intro)intro();else message('第'+(i+1)+'帖 · '+bosses[i][1],1.12);
 clearSimClock45(true);draw()
}
function drawHeader(d){
 aside(names(d.h.i)+' · '+arts[d.k][0],avatar52(d.h),bosses[d.i][1],bosses[d.i][2],'方向键走位　空格闪身　J 格挡　K 万剑　L 合招');
 set('name52',names39[d.i]);set('mode52',level11(d.rank)+' · 影');
 html('face52',avatar52(d.h));set('hero52',names(d.h.i)+' · '+arts[d.k][0]);set('star52','速胜 '+d.target+'s');
}
function intro(){
 const d=live;if(!d.i)return first55(d);d.pause=true;
 setOverlay('<div class="glass52 intro52"><div class="kicker52">山 河 问 剑　·　初 入 阵</div><h2>鹿鸣惊山门</h2><p>由 '+esc(names(d.h.i))+' 出阵，受伤不损真身。完美格挡一次并获胜，可得鹿鸣印。</p><div class="teach52">'+
 [['rush','拖动走位','避开红色落点，飞剑自动出手'],['brace','金环合拢时格挡','完美格挡可反击，并积攒剑意'],['blade','剑意满时释放万剑','击碎弹幕，打断妖王蓄力'],...(d.ally?[['group',esc(names(d.ally.i))+' · '+joins54[d.style54][0],'点底部合招 · '+joins54[d.style54][2]]]:[])].map(r=>'<div>'+icon(r[0])+'<span><b>'+r[1]+'</b><small>'+r[2]+'</small></span></div>').join('')+'</div><div class="actions52">'+button('返回','Jade52.leave()')+button('拔剑迎战','Jade52.ready()','sun52')+'</div></div>')
}
function ready(){let d=live;if(!d||d.mode!=='fight')return;progress().guide=true;d.pause=false;d.intro=false;keys.clear();d.acc=0;setOverlay();clearSimClock45(true);message(d.lesson?'等金环合拢，亮起反击时按格挡':'拖动走位 · 躲开红圈',2.1)}
function hold(only=false){
 let d=live;if(!d||d.mode!=='fight'||d.intro)return;
 if(d.pause&&!only){d.pause=false;setOverlay();d.acc=0;clearSimClock45(true);return}
 d.pause=true;keys.clear();down=null;
 setOverlay('<div class="glass52"><div class="kicker52">暂 歇　·　'+stageTitle(d.n)+'</div><h2>'+names39[d.i]+'</h2><p>'+bosses[d.i][2]+'</p><p>拖动移动，飞剑自动攻击。闪身穿过险区，格挡反击。剑意满时施放万剑。<br>键盘可用方向键、空格闪身、J 格挡、K 万剑。</p><p>'+assistNote54(d)+'</p>'+roadLink55(d)+(d.trial?'<p><b>'+runes54[d.i][0]+'印</b> · '+objective54(d)+'<br>'+runes54[d.i][5]+'</p>':'')+'<small>退出本场不消耗资源，已获心法保留。</small><div class="actions52">'+button('退出','Jade52.leave()')+button(progress().sfx?'音效开':'音效关','Jade52.sound()')+button('继续','Jade52.hold()','sun52')+'</div></div>')
}
function sound(){progress().sfx=!progress().sfx;hold(true)}
function leave(){
 let d=live;if(!d)return;
 live=null;zoom=d.origin.zoom;cam=d.origin.cam;left=d.origin.left;follow=d.origin.follow;followed42=d.origin.followed42;
 setOverlay();setPlay(false);clearSimClock45(true);dirty=true;lastMapUI43=-1;hudClock22=-100;
 if(!saveConflict14)save();homeUI();draw()
}
function retry(){if(live&&['summary','failed'].includes(live.mode)){leave();go()}}
function restartVisit(n){leave();if(n===1)heart52();else if(n===2)book52();else if(n===3)seek52();else if(n>=4)seals54(n-4)}
function setAim(x,y){let d=live;d.aim.x=clamp(x,22,338);d.aim.y=clamp(y,101,450)}
hand.onpointerdown=e=>{
 if(!live||live.pause||live.mode!=='fight'||down!==null)return;
 e.preventDefault();hand.setPointerCapture(e.pointerId);let r=hand.getBoundingClientRect();
 let x=(e.clientX-r.left)*360/r.width,y=(e.clientY-r.top)*540/r.height;
 down={id:e.pointerId,r,x,y,from:{...live.pl}};
 setAim(x,y);
};
hand.onpointermove=e=>{
 if(!down||e.pointerId!==down.id||!live||live.pause)return;
 let r=down.r,x=(e.clientX-r.left)*360/r.width,y=(e.clientY-r.top)*540/r.height;
 setAim(x,y)
};
hand.onpointerup=hand.onpointercancel=e=>{if(down?.id===e.pointerId)down=null};
window.addEventListener('keydown',e=>{
 if(!live||e.altKey||e.ctrlKey||e.metaKey)return;
 const k=e.key.toLowerCase();
 if(k==='escape'){e.preventDefault();if(!e.repeat){if(live.intro)leave();else if(live.mode==='fight')hold();else leave()}return}
 if(live.intro&&k==='enter'){e.preventDefault();if(!e.repeat)ready();return}
 if(live.mode!=='fight'||live.pause)return;
 if(['arrowleft','arrowright','arrowup','arrowdown','w','a','s','d',' ','j','k','l'].includes(k)){
  e.preventDefault();if(!e.repeat){if(k===' ')cast(0);else if(k==='j')cast(1);else if(k==='k')cast(2);else if(k==='l')call54();else keys.add(k)}
 }
},true);
window.addEventListener('keyup',e=>keys.delete(e.key.toLowerCase()),true);
document.addEventListener('visibilitychange',()=>{if(document.hidden&&live)hold(true)});
window.addEventListener('blur',()=>{keys.clear();if(live)hold(true)});
function rand(d){d.seed=(d.seed*1664525+1013904223)>>>0;return d.seed/4294967296}
function fx(d,kind,x,y,color,t=.45,n=0,text=''){
 if(d.fx.length>85)d.fx.shift();d.fx.push({kind,x,y,color,life:t,max:t,n,text})
}
function sparks(d,x,y,col,num=12){
 for(let i=0;i<(d.quiet?Math.min(num,4):num)&&d.particles.length<140;i++){
 let a=Math.random()*U,v=36+Math.random()*130,t=.2+Math.random()*.38;
 d.particles.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,life:t,max:t,color:i%3?col:white})
 }
}
function gainRage(d,v){d.rage=Math.min(100,d.rage+v*(1+d.cards[6]*.12+(d.k===2?.15:0)))}
function heal(d,num){
 let inc=Math.min(d.max-d.hp,Math.round(d.max*num/100*(d.k===6?1.18:1)));
 if(inc<=0)return;d.hp+=inc;fx(d,'word',d.pl.x,d.pl.y-34,jade,.69,13,'+'+inc)
}
function shot(d,x,y,damage,color=jade,lag=0,offset=0){
 d.shots.push({x,y,sx:x,sy:y,damage,color,lag,offset,t:0,duration:.31+Math.min(.12,len({x,y},d.boss)/1700)})
}

// A single timing rule for input, the ground cue and the HUD.
const counterWindow=d=>d.k===4?.55:.4;
const guardAvailable=d=>d.guardCD<=0&&d.dash<=0;
const tenths52=t=>(Math.max(1,Math.ceil(t*10-1e-8))/10).toFixed(1);
function cast(k){
 let d=live;if(!d||d.mode!=='fight'||d.pause)return;
 if(d.prelude>.12)d.prelude=.12;
 let h=d.pl,b=d.boss,skill=arts[d.k][3];
 if(k===0){
  if(d.dashCD>0||d.dash>0)return;
  let dx=d.aim.x-h.x,dy=d.aim.y-h.y;
  const vx=axis(1),vy=axis(0);
  if(vx||vy){dx=vx;dy=vy}
  else if(Math.hypot(dx,dy)<15){dx=h.x>=180?-90:90;dy=h.y>340?-32:12}
  let a=Math.atan2(dy,dx);let tx=clamp(h.x+Math.cos(a)*109,20,340),ty=clamp(h.y+Math.sin(a)*109,102,449);
  if(Math.hypot(tx-h.x,ty-h.y)<37){tx=clamp(h.x-Math.cos(a)*97,20,340);ty=clamp(h.y-Math.sin(a)*97,102,449)}
  d.dashTo={x:tx,y:ty};d.dashFrom={...h};d.dash=.19;d.dashCD=d.k===4?1.24:1.84;d.inv=Math.max(d.inv,.38);d.dashes++;
  d.guard=0;setAim(tx,ty);sfx('dash');sparks(d,h.x,h.y,skill);
  for(let j=0;j<d.cards[7]*2;j++)shot(d,h.x,h.y,17,skill,.1+j*.06,(-1)**j*75)
 }else if(k===1){
  if(!guardAvailable(d))return;
  d.guardCD=2.6;d.guard=d.k===4?.86:.65;d.parryWindow=counterWindow(d);
  fx(d,'ring',h.x,h.y,gold,.32,37);sfx('orb')
 }else if(k===2){
  if(d.rage<99.999||d.ultCD>0){if(d.ult<=0)message(d.ultCD>0?'万剑还需 '+tenths52(d.ultCD)+' 秒':'剑意 '+Math.floor(d.rage)+' / 100 · 攻击或格挡蓄力',1.1);return}
  d.ults++;d.rage=d.awake[2]?35:0;gift55(d,'ult');d.ult=1.28;d.ultCD=5.6;
  d.inv=Math.max(1.3,d.inv);d.guard=0;d.shiver=.32;d.stun=.7;d.nextBoss=Math.max(.8,d.nextBoss);
  for(let e of d.missiles)sparks(d,e.x,e.y,gold,3);
  d.missiles=[];d.threats=[];sfx('big');fx(d,'ring',h.x,h.y,jade,.57,230);
  for(let n=0;n<12;n++){
   let a=n*U/12;shot(d,b.x+Math.cos(a)*222,b.y+Math.sin(a)*222,20*(1+.28*d.cards[2]),n%2?gold:skill,.034*n,Math.sin(n*2)*54)
  }
  message('万剑归宗 · 破阵',1.03,'burst52')
 }
}
function strike(d,dmg,kind='sword',tint=jade){
 if(d.bossHP<=0||d.mode!=='fight')return;
 let b=d.boss;
 let amount=Math.round(dmg*d.atk*(d.boost>0?1.18:1)*(1+Math.min(20,d.combo)*.008)*(d.stun>0?1.15:1));
 d.bossHP=Math.max(0,d.bossHP-amount);d.bossHurt=.17;
 if(kind!=='burn'){
  d.combo++;d.maxCombo=Math.max(d.maxCombo,d.combo);gift55(d,'combo');d.streak=2.3;
  gainRage(d,d.ult>0?.2:3.75);gain54(d,d.ult>0?.4:2.6);
  if(d.combo%6===0)dropOrb(d);
  if(d.k===3&&kind==='sword')d.burn=clamp(d.burn+1,0,5);
 }
 if(kind==='return'||amount>85||d.ult<=0||d.combo%3===0){
  fx(d,'word',b.x+Math.sin(d.combo*2.41)*34,b.y-30+Math.cos(d.combo)*10,amount>85?gold:tint,.54,amount>85?21:14,(kind==='return'?'破 ':'')+amount);
 }
 if(kind!=='burn'){
  fx(d,'cut',b.x,b.y,tint,.22,d.combo*2.41);sparks(d,b.x,b.y,tint,kind==='return'?19:6)
 }
}
function dropOrb(d){
 let a=rand(d)*U,r=67+rand(d)*52;
 let pos={x:clamp(d.pl.x+Math.cos(a)*r,32,328),y:clamp(d.pl.y+Math.sin(a)*r,116,432),ttl:5.5};
 d.orbs.push(pos);if(d.orbs.length>5)d.orbs.shift();
 if(!d.motes&&d.i===0&&d.msgEnd<d.t)message('拾青色灵光 · 补充剑意',1.45);
 return pos
}
function hurt(d,dmg,x,y,cause='飞弹'){
 if(d.inv>0||d.hp<=0||d.bossHP<=0)return;
 let h=d.pl;
 if(d.guard>0){
  let perfect=d.parryWindow>0;
  d.parry+=perfect?1:0;d.inv=perfect?1.05:.63;d.guard=0;d.guardCD=perfect?.53:d.guardCD;
  fx(d,'ring',h.x,h.y,gold,.43,89);sparks(d,h.x,h.y,white,21);
  if(perfect){
   d.stun=.83;d.hitStop=.078;d.shiver=.18;d.nextBoss=Math.max(.76,d.nextBoss);
   d.missiles=d.missiles.filter(m=>len(m,h)>95);
   strike(d,(d.k===1?151:110)*(1+.28*d.cards[2]),'return',gold);
   gift55(d,'parry');gain54(d,45);gainRage(d,29);heal(d,d.cards[5]*9);message('完美格挡 · 反击',.88,'burst52')
  }else{gainRage(d,15);message('格挡 · 免伤',.7)}
  sfx('block');return
 }
 if(d.coat>0){d.coat=0;d.inv=.83;fx(d,'ring',h.x,h.y,gold,.55,84);message('磐山护道 · 挡下一击',.88);sfx('block');return}
 if(d.shields>0){d.shields--;d.inv=1.05;fx(d,'ring',h.x,h.y,jade,.55,92);message('金钟护体',.7);sfx('block');return}
 const v=Math.round(dmg*(d.k===1?.78:1));
 d.lastHitTime=d.t;d.lastCause=cause;d.hits++;d.hp=Math.max(0,d.hp-v);d.combo=0;d.inv=.95;d.flash=.24;d.hurt=.22;d.shiver=.19;gift55(d,'hurt');
 gainRage(d,10);fx(d,'word',h.x,h.y-35,'#ffb59c',.82,17,'−'+v);sparks(d,h.x,h.y,red,14);
 sfx('hit');if(!d.taught&&d.i===0){d.taught=true;message('看准金环格挡，或闪身离开红圈',1.8)}
 if(d.hp<d.max*.32&&d.awake[1]&&!d.healUsed){d.healUsed=true;heal(d,38);message('长生 · 回春',1.24)}
}
function threat(d,kind,x,y,r,time,delay=0,angle=0,amount=1){
 d.threats.push({kind,x,y,r,life:time,max:time,delay,angle,amount,cue:false})
}
function schedule(d){
 let m=bosses[d.i],b=d.boss,p=d.pl,j=d.seq++,arr=m[3],kind=arr[j%arr.length],a=Math.atan2(p.y-b.y,p.x-b.x);
 let step=Math.max(.73,1.56-.056*(d.hard?9:d.i)-.042*Math.min(5,d.hard)-(d.phase===2?.13:0));
 let pace=Math.max(1.25,(d.i===0?3.59:3.23-.095*d.i)-(d.phase===2?.37:0)-.054*Math.min(6,d.hard));
 d.nextBoss=d.hard?Math.max(1.45,2.15-.055*d.hard-(d.phase===2?.26:0)):pace;
 if(kind==='mark')threat(d,kind,p.x,p.y,d.i?65:61,step+.21);
 if(kind==='rush'||kind==='cross'){
  threat(d,'line',p.x,p.y,kind==='rush'?36:26,step,0,a);
  if(kind==='cross')threat(d,'line',p.x,p.y,26,step,0,a+Math.PI/2)
 }
 if(kind==='rain'||kind==='trap'){
  for(let o=0;o<(kind==='rain'?4:6);o++){
   let z=o*2.38+j;
   let center=kind==='rain'||o===0;
   threat(d,center&&o>0?'trail':'mark',center?p.x:clamp(p.x+Math.cos(z)*105,17,343),center?p.y:clamp(p.y+Math.sin(z)*105,95,450),
    kind==='trap'?50:44,step*.86,kind==='rain'?o*.34:o*.07)
  }
 }
 if(kind==='wall'){
  let dy=82,gap=clamp(Math.floor(p.x/90)+(p.x>180?-1:1),0,3);
  for(let n=0;n<4;n++)if(n!==gap)threat(d,'line',45+n*90,265,41,step+.46,0,U/4);
 }
 if(['fan','ring','bloom','spiral','wave'].includes(kind)){
  let waves=kind==='spiral'?6:kind==='wave'?3:kind==='bloom'?2:1;
  for(let o=0;o<waves;o++)threat(d,kind,b.x,b.y,38,step*.79,o*(kind==='spiral'?.17:.37),a+(kind==='spiral'?o*.42:o*.26),o)
 }
 if(d.hard)threat(d,j%2?'mark':'fan',j%2?p.x:b.x,j%2?p.y:b.y,j%2?56:28,step,.59,a);
 if(d.phase===2&&d.i===9&&j%2===0)threat(d,'fan',b.x,b.y,28,.8,.63,a);
 d.castTime=step+.3;d.lastAttack=d.t;
}
function danger(e,x,y){
 return e.kind==='line'?Math.abs((x-e.x)*Math.sin(e.angle)-(y-e.y)*Math.cos(e.angle))<e.r+3:
 e.kind==='mark'||e.kind==='trail'?Math.hypot(x-e.x,y-e.y)<e.r+3:false
}
function detonate(d,e){
 const tint=tint39[d.i],p=d.pl;
 if(e.kind==='line'||e.kind==='mark'||e.kind==='trail'){
  if(danger(e,p.x,p.y))hurt(d,22+Math.min(d.i,6),e.x,e.y,e.kind==='line'?'冲阵':'落印');
  if(e.kind==='line')fx(d,'line',e.x,e.y,tint,.33,e.angle,e.r);
  else{fx(d,'bomb',e.x,e.y,tint,.44,e.r);sparks(d,e.x,e.y,tint,18)}
  sfx('big');return
 }
 const count={spiral:4,fan:7,ring:13,bloom:11,wave:5}[e.kind];
 for(let n=0;n<count;n++){
  const a=e.angle+(e.kind==='fan'||e.kind==='wave'?(n-(count-1)/2)*.21:n*U/count),v=(e.kind==='wave'?138:100)+d.i*5+Math.min(6,d.hard)*4;
  d.missiles.push({x:e.x,y:e.y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,ttl:4,r:e.kind==='wave'?10:7})
 }
 fx(d,'ring',e.x,e.y,red,.36,62);sfx('dash')
}
function axis(x){
 const a=x?['a','arrowleft','d','arrowright']:['w','arrowup','s','arrowdown'];
 return Number(keys.has(a[2])||keys.has(a[3]))-Number(keys.has(a[0])||keys.has(a[1]))
}
function tickBattle(d,dt){
 d.t+=dt;tickOath54(d,dt);
 let p=d.pl,b=d.boss,v=d.cards;
 for(let k of ['stun','ult','ultCD','dashCD','inv','guardCD','guard','parryWindow','shiver','hurt','bossHurt','flash','castTime','streak'])d[k]=Math.max(0,(d[k]||0)-dt);
 if(d.t>d.msgEnd&&!el('words52').hidden)el('words52').hidden=true;
 if(d.streak<=0)d.combo=0;
 if(keys.size){let x=axis(1),y=axis(0);setAim(p.x+x*6,p.y+y*6)}
 if(d.dash>0){
  d.dash=Math.max(0,d.dash-dt);
  let t=1-(d.dash/.19)**2;if(!d.dash)gift55(d,'dash');
  p.x=d.dashFrom.x+(d.dashTo.x-d.dashFrom.x)*t;p.y=d.dashFrom.y+(d.dashTo.y-d.dashFrom.y)*t;
 }else{
  let r=len(d.aim,p),ds=Math.min(1,dt*216/Math.max(.001,r));p.x+=(d.aim.x-p.x)*ds;p.y+=(d.aim.y-p.y)*ds
 }
 path55(d,dt);d.trail.unshift({x:p.x,y:p.y});if(d.trail.length>12)d.trail.length=12;
 if(!d.stun){
  let speed=1+.06*d.i;b.x=180+Math.sin(d.t*.62*speed)*(53+d.i*3);
  b.y=169+Math.sin(d.t*.89)*16+Math.sin(d.t*.36)*19;
 }
 if(d.bossHP<d.bossMax*.52&&d.phase===1){
  d.phase=2;gift55(d,'phase');d.nextBoss=Math.min(1.05,d.nextBoss);fx(d,'ring',b.x,b.y,red,.64,115);message('妖王狂暴 · 谨防连招',1.1)
 }
 if((d.nextAuto-=dt)<=0){
  d.num++;let n=d.num,mult=1+(d.k===2&&n%4===0?1:0)+(d.k===7&&n%4===0?1.65:0);
  d.nextAuto=.735*Math.pow(.88,v[0]);d.castAt=d.t;
  let col=arts[d.k][3];
  shot(d,p.x,p.y-7,38*mult,col,0,(n%2?-1:1)*38);
  if(d.k===6&&n%5===0)heal(d,4);
  if(n%4===0||n%5===0||d.awake[0]&&n%6===0){
   let extra=(n%4===0?v[1]:0)+(d.k===0&&n%5===0?2:0)+(d.awake[0]&&n%6===0?4:0);
   for(let j=0;j<extra;j++)shot(d,p.x,p.y-10,23,j%2?gold:col,.07*(j+1),(j%2?-1:1)*(58+j*8))
  }
  if(n%2!==0)sfx('sword')
 }
 if((d.nextPet-=dt)<=0){
  let assist=d.k===5?2:1;
  if(d.rage>=100&&d.k===5)assist++;
  d.nextPet=(d.k===5?2.03:3.18)*Math.pow(.87,v[8]);
  for(let i=0;i<assist+v[8];i++)shot(d,p.x+(p.x>306?-31:31),p.y-34,(d.pet>=0?30:19),gold,i*.09,-54-i*8);
  fx(d,'ring',p.x+(p.x>306?-31:31),p.y-30,gold,.26,21)
 }
 if(d.burn&&(d.fireTime-=dt)<=0){d.fireTime=.69;strike(d,d.burn*3,'burn','#ffa462')}
 for(const s of d.shots){
  if((s.lag-=dt)>0)continue;
  s.t+=dt;let r=clamp(s.t/s.duration,0,1);
  s.x=s.sx+(b.x-s.sx)*r+Math.sin(r*Math.PI)*s.offset;
  s.y=s.sy+(b.y-s.sy)*r-Math.sin(r*Math.PI)*22;
  if(r>=1)strike(d,s.damage,'sword',s.color)
 }
 d.shots=d.shots.filter(s=>s.t<s.duration);
 if(d.bossHP<=0)return end(d,true);
 if(!d.stun&&(d.nextBoss-=dt)<=0)schedule(d);
 for(let e of d.threats){
  if(e.delay>0){e.delay-=dt;if(e.delay<=0&&e.kind==='trail'){e.x=p.x;e.y=p.y}continue}
  e.life-=dt;if(e.life<=0)detonate(d,e)
 }
 d.threats=d.threats.filter(e=>e.life>0);
 for(let m of d.missiles){
  m.x+=dt*m.vx;m.y+=dt*m.vy;m.ttl-=dt;
  if(len(p,m)<m.r+8){m.ttl=0;hurt(d,16+Math.min(d.i,7),m.x,m.y)}
 }
 d.missiles=d.missiles.filter(m=>m.ttl>0&&m.x>-15&&m.x<375&&m.y<492&&m.y>50);
 for(let o of d.orbs){
  o.ttl-=dt;if(o.ttl<=0)continue;
  if(len(p,o)<(d.gift55===3?64:34)){d.motes++;gift55(d,'orb');gain54(d,24);gainRage(d,16);heal(d,5*v[3]);o.ttl=0;sparks(d,o.x,o.y,jade,13);sfx('orb');fx(d,'word',p.x,p.y-19,jade,.7,13,'剑意 +16')}
 }
 d.orbs=d.orbs.filter(o=>o.ttl>0);
 if(d.bossHP<=0)return end(d,true);
 if(d.hp<=0||d.t>=d.maxTime)return end(d,false);
}

// Resolve and save before any presentation. A saved draft can only deliver
// a single card. A reload never rolls the offer again or credits another reward.
function end(d,win){
 if(d.mode!=='fight')return;
 d.mode=win?'won':'failed';d.pass=0;d.threats=[];d.missiles=[];d.shots=[];d.guard=0;d.ult=0;
 down=null;keys.clear();el('words52').hidden=true;
 const p=progress(),i=d.i; p.runs++;
 if(!win){sfx('hit');save52();failure(d);return}
 let add=0,herbs=0,scrolls=0,old=p.stars[i],first=!d.hard&&!old&&i===p.next;
 let stars=1+Number(!d.hits)+Number(d.t<=d.target);
 d.stars=stars;d.first=first;d.record=!d.hard&&(!p.best[i]||p.best[i]>d.t);
 if(!d.hard){
  if(d.record)p.best[i]=Math.max(.01,Math.round(d.t*100)/100);
  p.stars[i]=Math.max(stars,old);d.improved=stars>old;
  if(first){
   add=i===0?45:14+4*i;herbs=i===0?6:5+i;scrolls=i===0?0:2+Math.floor(i*.5);
   p.next++;p.selected=p.next;
   const picks=[];
   for(let j=0;j<3;j++){
    const pool=boons.map((b,k)=>k).filter(k=>boons[k][3]===j&&p.cards[k]<3);
    if(pool.length)picks.push(pool[Math.floor(Math.random()*pool.length)])
   }
   while(picks.length<3){let pool=boons.map((b,k)=>k).filter(k=>p.cards[k]<3&&!picks.includes(k));if(!pool.length)break;picks.push(pool[Math.floor(Math.random()*pool.length)])}
   p.draft={n:i,picks,first:true}
  }
  if(d.improved){const extra=stars-Math.max(1,old);herbs+=4*extra;scrolls+=2*extra}
 }else if(d.n===10+p.hard&&p.hard<999){
  p.hard++;p.selected=p.hard+10;herbs=6;scrolls=3;d.newHard=true
 }
 accept55(d);if(award54(d)){herbs+=5;scrolls+=3}
 if(first||d.improved||d.newHard||d.newSeal){
  syncStoneWallet14();if(add)personalSectCredit24(0,add);
  G.herb+=herbs;G.scroll+=scrolls;
  chapter(d.h,'问剑 · '+stageTitle(d.n)+'击破'+names39[i]+'之影，'+stars+' 星');
  record41('问剑',names(d.h.i)+' · '+bosses[i][0]+'共 '+d.maxCombo+' 连击，'+d.parry+' 次完美格挡',d.h)
 }
 d.h.jadeWins52=Math.min(500,(d.h.jadeGen52===lifeGen14(d.h)?cleanInt(d.h.jadeWins52,500):0)+1);d.h.jadeGen52=lifeGen14(d.h);
 d.reward=[add?'初品灵石 +'+add:'',herbs?'灵草 +'+herbs:'',scrolls?'典籍 +'+scrolls:''].filter(Boolean).join('　');
 p.winnings+=add;d.cleared=true;d.shiver=.25;
 save52();sfx('big');if(p.sfx)chime(5);
 fx(d,'ring',d.boss.x,d.boss.y,gold,.85,212);sparks(d,d.boss.x,d.boss.y,gold,68)
}
function statline(d){return '<div class="results52">'+[[d.t.toFixed(1)+'s','历时'],[d.maxCombo,'最高连击'],[d.parry,'完美格挡'],[d.hits,'受击']].map(a=>'<span><b>'+a[0]+'</b><small>'+a[1]+'</small></span>').join('')+'</div>'}
function summary(d){
 d.mode='summary';
 let p=progress(),sig=d.hard?'天劫第 '+d.hard+' 重':(d.first?'首次斩破':d.record?'刷新纪录':'问剑得胜');
 setOverlay('<div class="glass52 win52"><div class="kicker52">'+sig+'　·　'+esc(names(d.h.i))+'</div>'+
 '<h2>'+names39[d.i]+'已破</h2><div class="stars52">'+[true,d.hits===0,d.t<=d.target].map((v,j)=>'<span class="'+(v?'lit52':'')+'" style="animation-delay:'+j*.17+'s">'+icon('star')+'<small>'+['击败','无伤',d.target+'s 内'][j]+'</small></span>').join('')+'</div>'+statline(d)+
 '<div class="gift52">'+(d.reward?'已入库　'+d.reward:'已记录本次成绩 · 重复通关不发物资')+'</div>'+
 news55(d)+(d.resonance?'<div class="epic54">十印归山 · 三峰齐鸣<small>丰收、护阵、著书从此同时生效</small></div>':'')+
 (d.newSeal?'<div class="won54">'+kingIcon(d.i)+'<span><b>'+runes54[d.i][0]+'印 · '+(d.equipped?'已随行':'新收录')+'</b><small>合招时'+runes54[d.i][4]+'</small></span></div>':d.trial?'<p>取印还需 '+objective54(d)+' · '+runes54[d.i][5]+'</p>':'')+
 (d.ally&&d.closer?'<small>'+esc(names(d.ally.i))+' · 默契升至 '+(d.bond+1)+'/5　开场蓄力 +'+(d.bond+1)*3+'</small>':'')+
 '<p>'+(d.first&&d.i===0?'可招一位新弟子。已开启三峰传道，丹峰每年增收灵草，可在掌门案头改选。':d.hard?'天劫已至 '+(progress().hard+1)+' 重。':d.first&&d.i===9?'十王已破，天劫已开。':d.hits?bosses[d.i][2]:'剑至，身未沾尘。')+'</p>'+
 '<div class="actions52">'+button('回山','Jade52.leave()')+
 (p.draft?button('心法三选一','Jade52.draft()','sun52'):d.route55?.done?button('看家书','Jade52.after('+d.i+')')+button('再战','Jade52.retry()','sun52'):button(d.newHard?'下一重':'再战一次','Jade52.retry()')+button(d.newSeal?'查看王印':'剑谱','Jade52.visit('+(d.newSeal?d.i+4:2)+')','sun52'))+'</div></div>')
}
function draftPanel(){
 let p=progress(),g=p.draft;if(!g)return;
 if(live)live.mode='draft';
 let levels=powerCounts();
 let deck='<div class="kicker52">十 王 传 承　·　'+badge(g.n)+'</div><h2>留下一式心法</h2><p>永久用于问剑。集齐同道三层，额外悟道。</p><div class="choices52">'+g.picks.map(i=>{
 let a=boons[i],j=a[3],v=levels[j];
 return '<button class="choice52" style="--cc:'+colors[j]+'" onclick="Jade52.take('+i+')">'+icon(a[2])+'<span><b>'+a[0]+'<small>'+schools[j]+'道 '+(v+1)+' 层'+(v<3?'':' · 已悟')+'</small></b><span>'+a[1]+'</span>'+(v===2?'<em>即刻领悟 '+rarity[j]+'</em>':'')+'</span><strong>›</strong></button>'
 }).join('')+'</div>'+button('稍后选择',live?'Jade52.leave()':'closePanel()','later52');
 if(live)setOverlay('<div class="glass52 cardpick52">'+deck+'</div>');else panel('十王传承',deck)
}
function take(i){
 const p=progress(),a=p.draft;if(!a||!a.picks.includes(i)||p.cards[i]>=3||saveConflict14||checkSaveConflict14())return;
 let j=boons[i][3];p.cards[i]++;p.draft=null;
 save52();sfx('block');
 if(!live){closePanel();return}
 const d=live;d.mode='summary';const tier=powerCounts()[j];
 setOverlay('<div class="glass52"><div class="kicker52">心 法 入 谱　·　'+schools[j]+' 道</div><div class="seal52" style="color:'+colors[j]+'">'+icon(boons[i][2])+'</div><h2>'+boons[i][0]+' · '+p.cards[i]+' 层</h2><p>'+boons[i][1]+'</p><div class="gift52">'+(tier===3?'悟道 · '+rarity[j]:tier<3?'再选 '+(3-tier)+' 层'+schools[j]+'道可悟「'+rarity[j].split(' · ')[0]+'」':'已悟 · '+rarity[j])+'</div>'+(d.rescue55?'<button class="note55" onclick="Jade52.after('+d.i+')">'+lampIcon55+'<span>'+homes55[d.i][0]+'亮灯了 · 收到家书<small>去听听'+homes55[d.i][1]+'想说什么</small></span>›</button>':'')+(ledger54().seals[a.n]?button('查看'+runes54[a.n][0]+'印 ›','Jade52.visit('+(a.n+4)+')','later52'):'')+'<p>下一帖　'+names39[p.selected%10]+' · '+bosses[p.selected%10][0]+'</p>'+
 '<div class="actions52">'+button('回山','Jade52.leave()')+
 (a.n===0?button('去收徒','Jade52.visit(3)'):button('换弟子','Jade52.visit(1)'))+button('乘胜追击','Jade52.retry()','sun52')+'</div></div>')
}
function failure(d){
 setOverlay('<div class="glass52"><div class="kicker52">'+bosses[d.i][0]+'　·　'+(d.hp<=0?'剑影消散':'时限已至')+'</div><h2>还差 '+Math.max(1,Math.ceil(d.bossHP/d.bossMax*100))+'% 气血</h2>'+statline(d)+'<p>'+(d.route55?.done?'灯已经送到了，打赢才能把人接回家。':'')+hindsight54(d)+'</p><small>本体无伤，心法和灵石均保留。</small><div class="actions52">'+button('回山','Jade52.leave()')+button('换弟子','Jade52.visit(1)')+button('再战','Jade52.retry()','sun52')+'</div></div>')
}
function battleUI(d){
 const fill=fill54;oathHud54(d);set('mission55',stage55(d));
 fill('life52',d.bossHP/d.bossMax);fill('vital52',d.hp/d.max);fill('rage52',d.rage/100);
 set('blood52',d.hp+' / '+d.max);set('timer52',Math.max(0,Math.ceil(d.maxTime-d.t))+'s');
 set('combo52',d.combo>1?d.combo+' 连击':Math.ceil(d.bossHP/d.bossMax*100)+'%');
 // Avoid an undefined argument to DOMTokenList.toggle. When no attack
 // is aimed at the player, undefined would invert the class on every draw.
 let e=projectile54(d),warning=false;
 for(const x of d.threats){
  if(x.delay>0||x.life<=0)continue;
  warning=true;
  if((!e||x.life<e.life)&&danger(x,d.pl.x,d.pl.y))e=x
 }
 const immediate=e!==null&&e.life<=counterWindow(d);
 const canGuard=guardAvailable(d);
 const protectedNow=immediate&&d.inv>=e.life;
 const counter=d.mode==='fight'&&immediate&&canGuard&&!protectedNow&&d.guard<=0;
 const info=d.ult>0?'万剑破阵':protectedNow?'已避开':counter?'按下格挡反击！':immediate?(d.guard>=e.life?'架势已成':d.dashCD>0?'走位避开！':'闪身避开！'):e?'危险 · '+tenths52(e.life)+' 秒':d.stun>0?'破防 · 伤害提高 15%':warning?'躲开红色预警':d.phase===2?'狂暴 · '+bosses[d.i][1]:bosses[d.i][1];
 if(counter&&d.i===0&&!d.parry){set('words52','金环已合 · 点下方格挡');d.msgEnd=d.t+.08;el('words52').hidden=false}
 set('hint52',info);el('hint52').classList.toggle('hot52',!!e&&!protectedNow);
 for(let i=0;i<3;i++){
  const cd=[d.dashCD,d.guardCD,d.ultCD][i];
  const on=d.mode==='fight'&&(i===1?canGuard:cd<=0&&(i!==2||d.rage>=99.999));
  const btn=el('spell52'+i);
  btn.classList.toggle('enabled52',on);
  btn.classList.toggle('ready52',i===1?counter:i===2&&on);
  if(d.mode!=='fight')continue;
  let caption=i===1&&d.guard>0?'格挡中':cd>0?tenths52(cd)+' 秒':i===2?on?'释放':'剑意 '+Math.floor(d.rage):i===1?counter?'点我反击':canGuard?'化解伤害':'闪身中':'向前突进';
  set('state52'+i,caption)
 }
}

// All battle VFX are in 360 × 540 map coordinates, independent of device scale.
function circle52(x,y,r,color,w=1,a=0,b=U){
 c.beginPath();c.arc(x,y,Math.max(.01,r),a,b);c.lineWidth=w;c.strokeStyle=color;c.stroke()
}
function poly52(x,y,r,n,a,col,w=1){
 c.beginPath();for(let j=0;j<n;j++){
  let px=x+r*Math.cos(a+j*U/n),py=y+r*Math.sin(a+j*U/n);
  if(!j)c.moveTo(px,py);else c.lineTo(px,py)
 }
 c.closePath();c.lineWidth=w;c.strokeStyle=col;c.stroke()
}
function swordPath54(x,y,a,k,col){
 c.save();c.translate(x,y);c.rotate(a);c.scale(k,k);
 ray39([[-12,0],[-6,-3],[9,-2],[21,0],[10,2],[-6,3]],col,1,true);
 ray39([[-7,0],[13,-1],[21,0],[-7,1]],'#fffde6',1,true);
 ray39([[-7,0],[-4,5],[-10,3],[-8,0],[-10,-3],[-4,-5]],gold,1.3,true);
 ray39([[-7,0],[-15,0]],'#ffe19b',2.5);
 glint39(-8,0,1.6,col);
 c.restore()
}
function rim54(r,col,light){
 circle52(0,0,r,col+'99',1.1);circle52(0,0,r*.95,col+'66',.7);
 for(let i=0;i<8;i++){
  let z=U*i/8;c.save();c.rotate(z);
  circle52(0,0,r*.84,col+'cc',1,.085,.6);
  poly52(r*.937,0,r*.079,4,Math.PI*.5,col,1);
  if(!light)for(let k=0;k<4;k++)ray39([[r*(.8+k*.031),r*.104],[r*(.8+k*.031),r*.14]],col,.8);
  c.restore()
 }
 poly52(0,0,r*.826,4,.36,col+'8c');poly52(0,0,r*.826,4,1.145,col+'8c');
}
function warn52(d,e){
 if(e.delay>0)return;
 let u=clamp(1-e.life/e.max,0,1),r=e.r,t=d.t,now=e.life<=counterWindow(d),hot=now?'#fff18f':'#ff8465',inZone=danger(e,d.pl.x,d.pl.y);
 c.save();c.translate(e.x,e.y);
 if(e.kind==='line'){
  c.rotate(e.angle);
  let g=c.createLinearGradient(0,-r,0,r);
  g.addColorStop(0,'#ff663499');g.addColorStop(.25,'#941b3477');g.addColorStop(.75,'#a5193377');g.addColorStop(1,'#ff693899');
  box(-550,-r,1100,2*r,g);
  for(let s of [-1,1]){
   box(-550,s*r-1,1100,1.7,hot);
   box(-550,s*r*(1-u)-.9,1100,1.8,'#ffe897');
  }
  c.beginPath();
  for(let j=-8;j<8;j++){
   let z=40*j+(t*37)%40;
   c.moveTo(z,.35*r);c.lineTo(z+10,0);c.lineTo(z,-.35*r)
  }
  c.strokeStyle='#ffddaec7';c.lineWidth=1.35;c.stroke();
 }else if(e.kind==='mark'||e.kind==='trail'){
  orb(0,0,r,'#b5163057');orb(0,0,r*u,'#ff612444');
  circle52(0,0,r,'#441319a8',4);circle52(0,0,r,hot,2);
  circle52(0,0,Math.max(.5,r*(1-u)),gold,2.5);
  for(let j=0;j<8;j++){
   c.rotate(U/8);let x=r*.88;
   ray39([[x,-4],[x-5,0],[x,4]],hot,1.6)
  }
  glint39(0,0,8,hot)
 }else{
  glyph52(0,0,r,-t*3,hot,true);circle52(0,0,r*(1-u),gold,2);
  for(let a=0;a<4;a++){let y=e.angle+U/4*a;ray39([[Math.cos(y)*27,Math.sin(y)*27],[Math.cos(y)*49,Math.sin(y)*49]],'#ffcea295',1.7)}
 }
 c.restore();
 if(inZone){
  let h=d.pl;circle52(h.x,h.y,27,'#4a212a',5);circle52(h.x,h.y,27,hot,3,-U*.25,-U*.25+U*u);
  if(now)circle52(h.x,h.y,31+Math.sin(t*24)*1.5,gold,1.6)
 }
}
function paintFx(e){
 let t=1-e.life/e.max,v=1-(1-t)**3;
 c.save();c.translate(e.x,e.y);c.globalAlpha=Math.min(1,(1-t)*2.1);
 let col=e.color;
 if(e.kind==='ring'){
  circle52(0,0,e.n*v,col,2.7*(1-t)+.3);circle52(0,0,e.n*v*.9,white,1)
 }else if(e.kind==='line'){
  c.rotate(e.n);let r=e.text*(1-.5*t);
  let g=c.createLinearGradient(0,-r,0,r);g.addColorStop(0,col+'11');g.addColorStop(.5,'#ffffdd');g.addColorStop(1,col+'16');
  box(-540,-r,1080,r*2,g);
  for(let i=0;i<5;i++)box(-540,Math.cos(i*4+t)*r,1080,1.5,white)
 }else if(e.kind==='bomb'){
  mist39(0,0,e.n*1.42,col);circle52(0,0,e.n*(.55+.45*v),white,2.6*(1-t));glint39(0,0,37*(1-t),white)
 }else if(e.kind==='cut'){
  c.rotate(e.n);
  let z=v*41+6;
  ray39([[-z,8],[-4,-3],[z,-13],[4,2]],col,1,true);ray39([[-z,8],[z,-13]],white,1.7);
  glint39(0,0,9*(1-t),white)
 }else if(e.kind==='word'){
  c.translate(0,-v*31);c.scale(1+Math.sin(t*Math.PI)*.17,1+Math.sin(t*Math.PI)*.17);
  c.font='bold '+e.n+'px system-ui,sans-serif';c.textAlign='center';c.lineJoin='round';c.lineWidth=3;c.strokeStyle='#17212b';c.strokeText(e.text,0,0);c.fillStyle=col;c.fillText(e.text,0,0)
 }
 c.restore()
}
function paintFight(d){
 const k=G.lowPower22?1.5:2;
 if(scene.width!==360*k||scene.height!==540*k){scene.width=360*k;scene.height=540*k;ground43.key=''}
 c=ctx;c.setTransform(k,0,0,k,0,0);c.clearRect(0,0,360,540);
 const t=d.t+d.pass,pl=d.pl,b=d.boss,tint=arts[d.k][3],tone=tint39[d.i];
 if(!d.readyMap||d.wasActive!==Pavilion51.active){
  c.save();c.scale(zoom,zoom);c.translate(-left,-cam);d.wasActive=panorama51();d.readyMap=!!(fieldImage.naturalWidth&&skies39.naturalWidth);c.restore()
 }
 if(!d.wasActive){
  box(0,0,360,540,'#284a48');
  if(fieldImage.naturalWidth){let im=fieldImage,a=im.height/3,zone=(G.zone+plane()+(plane()?0:G.area14||0))%3;
  c.drawImage(im,im.width*.25,a*zone+2,im.width*.5,a-4,0,0,360,540)}
 }
 c.save();c.globalAlpha=.98;dusk55(d,t);c.restore();
 const wash=c.createRadialGradient(180,258,42,180,270,296);
 wash.addColorStop(0,'#06192430');wash.addColorStop(.63,'#051d2c36');wash.addColorStop(1,'#0716298b');box(0,0,360,540,wash);
 c.save();c.lineJoin='round';c.lineCap='round';
 if(!d.quiet&&d.shiver>0)c.translate(Math.sin(t*161)*d.shiver*8,Math.cos(t*121)*d.shiver*8);
 if(!d.quiet){
  fireflies54(t);
  c.globalAlpha=1;
 }
 c.save();c.globalAlpha=.38;glyph52(180,289,158,t*.24,tint,d.quiet);c.restore();
 if(d.ult>0){
  box(0,0,360,540,'#07152c79');glyph52(b.x,b.y,126+Math.sin(d.ult*8)*14,t*3,gold);
  for(let j=0;j<9;j++){
   let a=U*j/9+t*2;
   blade52(b.x+Math.cos(a)*139,b.y+Math.sin(a)*139,a+Math.PI,1.55,j%3?jade:gold)
  }
 }
 spirit54(d);paintRoute55(d,t);
 for(let e of d.threats)warn52(d,e);
 for(let o of d.orbs){
  let r=10+Math.sin(t*8)*1.4;mist39(o.x,o.y,27,'#10ffd697');orb(o.x,o.y,6,'#125651');
  circle52(o.x,o.y,r,'#96ffe1',1.2);glint39(o.x,o.y,6,white)
 }
 if(!d.cleared){
  let q=d.phase===2?'#ff763c':tone;
  c.save();c.translate(b.x,b.y+30);c.scale(1,.4);glyph52(0,0,72,t*2,q,true);c.restore();
  mist39(b.x,b.y,78,q+'38');
  let hit=d.castTime>.18&&d.castTime<.77?1-(d.castTime-.18)/.59:-1;
  king39(d.i,b.x,b.y+47,1.61+Math.sin(t*3)*.035,t,hit,d.bossHurt);
  if(d.stun>0)for(let j=0;j<3;j++)glint39(b.x+Math.cos(t*6+j*2.09)*31,b.y-48+Math.sin(t*6+j*2.09)*5,3,gold)
 }
 if(len(pl,d.aim)>12&&!d.pause){circle52(d.aim.x,d.aim.y,13+Math.cos(t*6)*2,jade+'b2',1);glint39(d.aim.x,d.aim.y,4,white)}
 if(d.trail.length>5){
  c.save();c.globalCompositeOperation='lighter';
  for(let j=d.trail.length-1;j>=1;j--){let v=d.trail[j];c.globalAlpha=(1-j/13)*.35;
   if(len(pl,v)>4)ray39([[v.x,v.y-6],[pl.x,pl.y-4]],tint,d.dash>0?9:3)
  }c.restore()
 }
 const ps=pl.y+9+Math.sin(t*4);
 if(d.guard>0||d.shields>0){
  mist39(pl.x,pl.y-9,44,'#fff2a874');
  circle52(pl.x,pl.y-10,36,d.guard?gold:jade,d.guard?3:1.2);glyph52(pl.x,pl.y-10,34,t*4,d.guard?gold:jade,true)
 }
 glow54(d);halo39(pl.x,pl.y+7,27,t*2,tint);
 if(d.pet>=0)drawPet41(d.pet,pl.x+(pl.x>306?-28:28),pl.y-14,1.24,t);
 else{let x=pl.x+(pl.x>306?-32:32),y=pl.y-29+Math.cos(t*5)*3;mist39(x,y,13,'#fede78a1');glint39(x,y,5,gold);glint39(x,y,3,white)}
 c.save();
 if(!d.quiet&&d.inv>0&&d.ult<=0&&d.guard<=0)c.globalAlpha=.84;
 let u=Math.max(0,1-(d.t-(d.castAt||-1))/.26);
 c.translate(pl.x,ps);c.rotate((b.x-pl.x)*u*.00065);
 if(heroes40.naturalWidth)portrait40(d.h,0,0,58+3*u,t);
 else doll(d.h.i,0,0,0,0,t%1,2);
 c.restore();
 for(let j=0;j<3;j++){
  let a=t*3.6+U*j/3;
  blade52(pl.x+Math.cos(a)*32,pl.y-11+Math.sin(a)*14,a+Math.PI*.5,.61,j===0?gold:tint)
 }
 // The small white jade dot, not the outer aura, is the player's hurtbox.
 orb(pl.x,pl.y,5.2,'#083136');orb(pl.x,pl.y,3.5,white);
 c.save();c.globalCompositeOperation='lighter';
 for(let s of d.shots){
  if(s.lag>0)continue;
  let r=s.t/s.duration,trail=[];
  for(let n=0;n<7;n++){
   let z=Math.max(0,r-(6-n)*.041);
   trail.push([s.sx+(b.x-s.sx)*z+Math.sin(z*Math.PI)*s.offset,s.sy+(b.y-s.sy)*z-Math.sin(z*Math.PI)*22])
  }
  ray39(trail,s.color+'40',6);ray39(trail,s.color+'ae',1.65);
  blade52(s.x,s.y,Math.atan2(s.y-trail[4][1],s.x-trail[4][0]),d.ult?1.26:.86,s.color)
 }
 for(let v of d.particles){c.globalAlpha=clamp(v.life/v.max,0,1);ray39([[v.x,v.y],[v.x+v.vx*.039,v.y+v.vy*.039]],v.color,1.55)}
 c.restore();
 for(let m of d.missiles){
  let x=m.x,y=m.y;
  ray39([[x-m.vx*.125,y-m.vy*.125],[x,y]],'#e9523480',m.r*.98);
  orb(x,y,m.r+1.9,'#852629');orb(x,y,m.r,'#fe7032');orb(x,y,m.r*.54,'#fff5b7');
 }
 for(let e of d.fx)paintFx(e);
 if(d.flash>0&&!d.quiet){c.globalAlpha=d.flash*.56;box(0,0,360,540,'#ff5625')}
 c.restore();battleUI(d)
}
function frameFx(d,dt){
 for(let p of d.particles){p.life-=dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=dt*240}
 d.particles=d.particles.filter(v=>v.life>0);
 for(let e of d.fx)e.life-=dt;d.fx=d.fx.filter(e=>e.life>0)
}
function step(raw,now){
 let d=live;if(!d){
  if(!modal&&!riftActive14&&(dirty||now-tickAt>135||now<tickAt)){tickAt=now;homeUI()}
  return false
 }
 if(saveConflict14){leave();return false}
 if(d.pause||!['fight','won'].includes(d.mode))return true;
 if(raw>.85){hold(true);return true}
 let dt=Math.min(.12,raw);
 // Dilate only the first targeted counter window in the tutorial.
 // Input and enemies still use the same fixed 1/60 simulation step.
 if(d.lesson&&d.mode==='fight'&&d.t<2.4&&guardAvailable(d)&&d.inv<=0&&d.threats.some(e=>e.life<=counterWindow(d)&&danger(e,d.pl.x,d.pl.y))){d.lessonTime55+=dt;dt*=d.lessonTime55<1?.17:.55}
 if(d.mode==='won'){
  d.pass+=dt;frameFx(d,dt);if(d.pass>=.76)summary(d);
 }else if(d.prelude>0)d.prelude-=dt;
 else if(d.hitStop>0)d.hitStop-=dt;
 else{
  d.acc+=dt;let q=1/60;
  while(d.acc>=q-.000001&&d.mode==='fight'){d.acc-=q;frameFx(d,q);tickBattle(d,q)}
 }
 if(now-lastPaint>=(G.lowPower22?31:14)||d.mode!=='fight'){paintFight(d);lastPaint=now}
 return true
}
function paint(){if(!live)return false;paintFight(live);return true}
window.Jade52={release:release55,admit:admit55,street:street55,wear:wear55,toggleRoad:toggle55,travel:travel55,after:after55,quest:()=>questRoute54(questState54().step?.id),pairs:pairs54View,clan:clan54View,soul:soul54View,seals:seals54View,dock:dock54,pin:pin54,equipSeal:equipSeal54,huntSeal:huntSeal54,changePair:changePair54,call:call54,exchange,swap,collect,peak,year,guard,purse,seek,hire:invite,refresh,paint,step,go,active:()=>!!live,book,court,heart,select,pick,track:followPatrol,tools,cast,hold,sound,ready,leave,retry,draft:draftPanel,take,visit:restartVisit};
el('app').querySelector('header').insertAdjacentHTML('beforeend','<div id="head54"><div id="goal54"></div><small id="mission55">山河问剑 · 同境剑影</small></div><button id="back52"  onclick="Jade52.hold()" aria-label="暂停问剑">'+icon('pause')+' 暂歇</button>');
el('nav').insertAdjacentHTML('afterend','<div id="help52"><span>拖动走位　·　飞剑自动攻击</span><button onclick="Jade52.hold()">招式说明</button></div>');
el('map').addEventListener('pointerdown',ev=>{if(!ev.target.closest('#zoomer,#tools52'))tools(false)},{passive:true});
document.body.style.setProperty('--mount52','url("'+skies39.src+'")');
el('money').setAttribute('title','初品灵石与灵草 · 灵脉采集');el('money').setAttribute('role','button');el('money').tabIndex=0;
el('money').onclick=()=>{if(!live)veinMenu14()};el('money').onkeydown=e=>{if(!live&&['Enter',' '].includes(e.key)){e.preventDefault();veinMenu14()}};
el('spd').setAttribute('aria-label','调整宗门时间速度');
el('pause').setAttribute('aria-label',paused?'继续':'暂停');
el('goal54').after(el('words52'));
el('pinBadge54').innerHTML=icon('gate');
tools(false);homeUI()
})();

