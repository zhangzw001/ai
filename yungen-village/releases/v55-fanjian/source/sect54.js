// Mobile-first shortcuts. The former roster, profiles and operations stay reachable.
const root54=h=>['','天骄','极品天骄'][geniusTier14(h.bio)]||'';
const who54=h=>esc(names(h.i));
const growth54=h=>Math.floor(clamp((h.xp||0)/Math.max(1,limit(h)),0,1)*100);
const whoTier54=h=>schoolName[actorClass(h)]+' · '+stage(h);
const pace54=h=>h.path41?.gen===lifeGen14(h)?Math.round(h.path41.rate||0):0;
function state54(h){
 const r=dutyLabel22(h),life=remaining(h);
 if(injured(h))return '疗伤 '+leftYears(h)+' 年';
 if(life<=10)return '余寿 '+Math.max(0,life)+' 年';
 if(r==='空闲')return growth54(h)>=100?'修为圆满':trades[h.bio.trade]||'修炼';
 return r
}
function sealTag54(i){
 if(i<0)return '十王印';
 return runes54[i][0]+'印'
}
function personTile54(h,role){
 let k=actorClass(h);
 return '<button class="slot54" onclick="soul54('+h.i+')">'+avatar52(h)+'<span><small>'+role+' · '+schoolName[k]+'</small><b>'+who54(h)+'</b></span></button>'
}
function lineup54(l,cta=true){
 if(!l)return '<div class="flex52">'+button('寻访弟子','seek52()','sun52')+'</div>';
 const a=ledger54(),h=companion54(l);
 return '<div class="pair54"><div>'+personTile54(l,'执剑')+icon('blade')+(h?personTile54(h,'助阵'):button('选择同门','pairs54()','slot54'))+'</div>'+
 '<p>'+(h?'合招 <b>'+joins54[actorClass(h)][0]+'</b> · '+joins54[actorClass(h)][1]+'　默契 '+bond54(l,h)+'/5':'独行 · 同界弟子可用剑影助阵')+'</p></div>'+
 (cta?'<div class="flex52">'+button('切换阵容','heart52()')+button(sealTag54(a.seal)+' ›','seals54()')+button(progress().draft?'选心法':'迎战','Jade52.go()','sun52')+'</div>':'')
}
function pairs54View(){
 const l=lead();if(!l)return seek52();
 const a=ledger54(),m=companion54(l);
 let pool=G.people.filter(h=>canJoin54(h,l));
 pool.sort((x,y)=>Number(y===m)-Number(x===m)||bond54(l,y)-bond54(l,x)||step11(y)-step11(x));
 panel('同门助阵','<div class="folio52">'+lineup54(l,false)+
 '<div class="flex52">'+button('自动','Jade52.changePair(-1)',a.mate===-1?'on52':'')+button('独行','Jade52.changePair(-2)',a.mate===-2?'on52':'')+button('迎战','Jade52.go()','sun52')+'</div>'+
 '<p class="blurb52">点选一名同界弟子。拾灵光、完美格挡可加快合招。每次施展合招并获胜，两人默契 +1，每级开战多 3 点合招蓄力。轮回后重新培养。</p>'+
 heading(planes[l.world||0]+' · '+pool.length+' 名可助阵')+
 pool.map(h=>{const k=actorClass(h),j=joins54[k];
 return '<button class="path52 '+(h===m?'on52':'')+'" onclick="Jade52.changePair('+h.i+')">'+avatar52(h)+
 '<span><b>'+who54(h)+'</b>　'+schoolName[k]+' · '+j[1]+'<small style="color:'+arts[k][3]+'">'+j[0]+' · '+j[2]+'</small></span><span class="sig52">'+(m===h?'随行':bond54(l,h)+'/5')+'</span></button>'}).join('')+
 (!pool.length?'当前无同界弟子可助阵。':'')+'</div>')
}
function targetText54(n){
 const r=runes54[n];
 return n===3?'达成 18 连击':n===7?'合招且全程无伤':n===8?'反击、合招、万剑各一次':r[1]+' '+r[2]+' 次'
}
function lineInfo54(n){
 const r=runes54[n],a=ledger54();
 return '<div class="receipt52 sigil54"><span><b>'+r[0]+'印</b>　'+(a.seals[n]?'已收录':targetText54(n)+' 并获胜')+'<small>合招时'+r[4]+'</small></span>'+button('十王印 '+count54()+'/10','seals54('+n+')')+'</div>'
}
function seals54View(i){
 const a=ledger54(),p=progress();
 if(!Number.isInteger(i)||!runes54[i])i=a.seal>=0?a.seal:p.selected%10;
 const r=runes54[i],owned=a.seals[i],active=a.seal===i;
 const icons=runes54.map((v,k)=>'<button onclick="seals54('+k+')" class="'+(i===k?'at54 ':'')+(a.seals[k]?'found54':'')+'" style="--tone:'+tint39[k]+'">'+kingIcon(k)+'<small>'+(k===a.seal?'随行':v[0])+'</small></button>').join('');
 panel('十王印 · '+count54()+'/10','<div class="folio52"><div class="theatre52 crest54" style="--tone:'+tint39[i]+'">'+kingIcon(i)+'<div><small>'+names39[i]+' · '+(active?'随行中':owned?'已收录':'未收录')+'</small><h3>'+r[0]+'印</h3>合招时'+r[4]+'</div></div>'+
 '<div class="sealgrid54">'+icons+'</div>'+
 heading(owned?'王印已得 · 可随时换用':stageTitle(i)+' · '+targetText54(i)+' 并获胜')+
 (i>p.next?'先击破'+names39[i-1]+'。':'')+archive54(i)+
 '<div class="flex52">'+button('同门助阵','pairs54()')+
 (owned?button(active?'卸下王印':'携带此印','Jade52.equipSeal('+i+')',active?'':'sun52'):'')+
 (p.draft?button('选心法','Jade52.go()','sun52'):i<=p.next?button(owned?'再战':'去取印','Jade52.huntSeal('+i+')','sun52'):button('去剑谱','book52()'))+'</div>'+
 '<div class="chorus54">'+(full54()?'十印归山 · 三峰已同时传道':'再集 '+(10-count54())+' 印，三峰可同时传道')+'<i><u style="width:'+count54()*10+'%"></u></i></div><p class="blurb52">在对应的普通帖达成目标并获胜，可得王印、灵草 5 和典籍 3。首枚自动随行，一次仅可带一枚。合招时召出妖王剑影，不改变本体灵契。天劫不结印。</p></div>')
}
function equipSeal54(i){
 const a=ledger54();if(live||!Number.isInteger(i)||!a.seals[i]||checkSaveConflict14())return;
 a.seal=a.seal===i?-1:i;save52();seals54(i)
}
function huntSeal54(i){
 const p=progress();
 if(!Number.isInteger(i)||!bosses[i]||i>p.next||live||p.draft||checkSaveConflict14())return;
 p.selected=i;save52();go()
}
let lastSearch54='';
function clan54View(filter=0){
 const rows=G.people.filter(h=>!h.fallen),l=lead();
 const tags=['全门','天骄','将满','紧急','新入'];
 if(!tags[filter])filter=0;
 panel('门下弟子 · '+rows.length,'<div class="folio52">'+lineup54(l)+
 '<div class="tabs54">'+tags.map((s,i)=>button(s,'clan54('+i+')',i===filter?'on52':'')).join('')+'</div>'+
 '<div class="query54"><input id="query54" maxlength="36" type="search" placeholder="姓名、灵根、职业、境界" aria-label="搜索弟子"><button onclick="seek52()">收徒</button></div>'+
 '<div id="pool54"></div><div class="flex52">'+button('完整名册','peopleMenu()')+button('轮回殿','family()')+button('道侣','ties()')+'</div></div>');
 const crit=h=>injured(h)||remaining(h)<=10||h.rolling;
 const pool=rows.filter(h=>filter===1?!!root54(h):filter===2?growth54(h)>=80:filter===3?crit(h):true);
 pool.sort((a,b)=>filter===4?b.i-a.i:filter===2?growth54(b)-growth54(a):filter===3?remaining(a)-remaining(b):Number(crit(b))-Number(crit(a))||Number(G.star===b.i)-Number(G.star===a.i)||step11(b)-step11(a));
 const input=el('query54'),box=el('pool54');
 input.value=restoring?lastSearch54:'';
 function list(){
  lastSearch54=input.value;
  const term=input.value.trim(),subset=pool.filter(h=>!term||[names(h.i),whoTier54(h),rootLine(h.bio),trades[h.bio.trade],state54(h),root54(h),planes[h.world]].join(' ').includes(term));
  box.innerHTML=(filter===2||filter===3?'<p class="blurb52">'+(filter===2?'修为八成以上 · 按进度排列':'疗伤、渡劫中或余寿十年以内')+'</p>':'')+
   (subset.length?subset.map(h=>{
    const g=growth54(h);
    return '<button class="entry54" onclick="soul54('+h.i+')">'+avatar52(h)+'<span><b>'+(G.star===h.i?'★ ':'')+who54(h)+'</b> <em>'+root54(h)+'</em><small>'+whoTier54(h)+' · '+esc(rootLine(h.bio).split(' · ')[0])+'</small><i><u style="width:'+g+'%"></u></i></span>'+
    '<span class="'+(crit(h)?'scar54':'')+'">'+esc(state54(h))+'<small>修为 '+g+'%</small></span></button>'
   }).join(''):'<p class="blurb52">暂无符合条件的弟子</p>')
 }
 input.oninput=list;list()
}
function soul54View(i){
 const h=G.people[i];if(!h||h.fallen)return h?memorial(i):clan54();
 const l=lead(),m=companion54(l),k=actorClass(h),r=h.bio,g=growth54(h),a=arts[k],u=joins54[k],x=pace54(h);
 const age=remaining(h),gap=limit(h)-h.xp,pet=partner40(h);
 const status=emergency41(h)||(gap<=0?'修为圆满':x>0?'按近年进度，约 '+Math.ceil(gap/x)+' 年修为圆满':'再积累 '+pretty13(gap)+' 修为可圆满');
 const pct=(n,total)=>Math.floor(100*clamp((n||0)/Math.max(1,total),0,1));
 const facts=[['气血',h.hp,hpmax(h),'#78edb4'],['法力',h.mp,maxi15(h),'#8fd3ed'],['神识',h.sp,mind15(h),'#c1acf7']];
 const cta=l===h?button('换助阵','pairs54()'):!canJoin54(h,l)?'':m===h?button('已助阵 · 迎战','Jade52.go()'):button('设为助阵','Jade52.changePair('+i+',2)');
 const next=progress().draft?button('选心法','Jade52.go()','sun52'):l===h?button('迎战','Jade52.go()','sun52'):button('执剑出战','Jade52.select('+i+',true)','sun52');
 panel('弟子小传','<div class="folio52"><div class="theatre52">'+avatar52(h)+'<div><small>'+planes[h.world||0]+' · '+whoTier54(h)+'</small><h3>'+who54(h)+' <small>'+(G.star===i?'★ ':'')+root54(h)+'</small></h3>'+esc(rootLine(r))+'<br>道龄 '+r.age+' 岁 · 余寿 '+Math.max(0,age)+' 年</div></div>'+
 '<div class="flex52">'+button('跟随','trackHero42('+i+')')+cta+next+'</div>'+
 '<div class="summary54" style="--tone:'+a[3]+'"><b>执剑 · '+a[0]+'</b>　'+a[1]+'<br><b>助阵 · '+u[0]+'</b>　'+u[2]+'</div>'+
 origin55(h)+remember55(h)+heading('修为 '+g+'%　'+pretty13(h.xp)+' / '+pretty13(limit(h)))+
 '<div class="cycle54"><i><u style="width:'+g+'%"></u></i>'+esc(status)+'</div>'+
 '<div class="facts54">'+facts.map(([name,n,max,col])=>'<span>'+name+'<i><u style="background:'+col+';width:'+pct(n,max)+'%"></u></i>'+pretty13(Math.round(n||0))+' / '+pretty13(max)+'</span>').join('')+'</div>'+
 '<div class="flex52">'+button('储物袋','profile('+i+')')+button('功法修炼','profile('+i+',1)')+button(injured(h)?'疗伤':'破境','destiny('+i+')')+'</div>'+
 heading('此世 · '+esc(state54(h)))+
 '根骨 '+r.bone+'　悟性 '+r.mind+'　'+esc(trades[r.trade])+'<br>契灵 '+(pet>=0?esc(list40[pet]):'未结契')+'　问剑 '+(h.jadeGen52===lifeGen14(h)?cleanInt(h.jadeWins52,500):0)+' 胜'+
 '<div class="blurb52">'+esc(h.chapters?.[0]||'')+'</div>'+
 '<div class="flex52">'+button('天命','profile('+i+',2)')+button('生平','profile('+i+',3)')+button('灵契','profileSpirit40('+i+')')+button('培养计划','cultivationPlan34('+i+')')+'</div></div>')
}
// One deliberate home preference. Keep quest scans off the per-frame path.
let memo54=null;
function homeQuest54(){
 const stamp=G.year+'|'+G.claims.length+'|'+G.people.length+'|'+G.wins+'|'+G.choice.length;
 if(!dirty&&memo54?.g===G&&memo54.stamp===stamp)return memo54;
 const {ready,step}=questState54();
 const title=ready.length?ready[0].title:G.choice.length?'镇宗秘宝待选':step?.title||'宗门令已完成';
 return memo54={g:G,stamp,title,cta:ready.length?'领赏':G.choice.length?'选宝':step?'前往':'查看',fn:ready.length?collect:G.choice.length?()=>sect(3):()=>questRoute54(step?.id),ready:ready.length}
}
function pin54(){
 if(live||checkSaveConflict14())return;
 const a=ledger54();a.pinned=!a.pinned;save52();closePanel();homeUI()
}
function pinned54(){return ledger54().pinned&&!progress().draft}
function dock54(detail=false){
 if(live)return;
 if(!pinned54())return detail?book52():go();
 if(detail)return court52();
 dirty=true;homeQuest54().fn()
}
function pinnedUI54(){
 const q=homeQuest54();
 const t=q.title.split(' · ');
 set('caption52','宗门令 · '+G.claims.length+' / '+tasksCount54);
 set('title52',t.at(-1));set('line52',q.ready?'共 '+q.ready+' 项可领取':t.length>1?t[0]+' · 查看安排':'掌门案头');
 set('enter52',q.cta)
}
const tasksCount54=tasks().length;


function questRoute54(id){
 const routes=[()=>summits17(),()=>summits17(),seek52,()=>store42(2),warRoom,()=>manual(0),()=>sect(0),warRoom,warRoom,warRoom,roster,()=>sect(0),warRoom,menu40,clan54,warRoom,ruinMenu,siegeMenu,tourney,()=>manual(0),clan54];
 const fn=routes[id]||(()=>sect(3));fn()
}

const writings54=[
 '鹿王低头饮水，两支角间，映出一座初成的山门。',
 '火雨熄时，崖壁的「避」字旁，又多了一行小字。留得青山。',
 '冻土开裂。第一枝青芽长在麒麟踏过的地方。',
 '狐灯一盏盏暗下去。来时的路上，多了两行并肩的脚印。',
 '你捞起那柄旧剑。剑柄上，刻着一位早已坐化的师兄的名字。',
 '碧鳞落在弟子掌心。次日，药园久旱的溪水又满了。',
 '守山兽伏在门前。你忽然听懂了它问的那句话。',
 '金乌带走最后一轮烈日。那朵花，一直开到了深秋。',
 '最后一条锁链碎了。天门之外，故人仍在等一场重逢。',
 '剑光收尽，影子朝你行了一礼。千年后的山门，灯火未熄。'
];
function archive54(i){
 const a=ledger54(),x=a.ink[i];
 if(!a.seals[i])return '<p class="blurb52">'+runes54[i][5]+'</p>';
 return '<div class="lore54">'+(x?'<b>第 '+x.year+' 年　'+esc(x.names)+'</b>　'+x.t.toFixed(1)+' 秒<br>':'')+writings54[i]+'</div>'
}
function full54(){return count54()===10}
function atlas54(n,p){
 return '<div class="sealgrid54 tabsKings54">'+bosses.map((b,i)=>{
 const open=i<=p.next;
 return '<button '+(open?'onclick="Jade52.pick('+i+')"':'disabled')+' class="'+(i===n?'at54 ':'')+(p.stars[i]?'found54':'')+'" aria-label="'+names39[i]+'，'+p.stars[i]+' 星" style="--tone:'+tint39[i]+'">'+kingIcon(i)+'<small>'+(p.stars[i]?starText(p.stars[i]):open?'挑战':badge(i))+'</small></button>'
 }).join('')+'</div>'
}
function pairShort54(l){
 const h=companion54(l);
 if(!h)return '<div class="flex52">'+button('独行 · 更换助阵','pairs54()')+button('十王印','seals54()')+'</div>';
 const k=actorClass(h);
 return '<button class="path52" onclick="pairs54()">'+avatar52(h)+'<span><b>助阵 · '+who54(h)+'</b>　默契 '+bond54(l,h)+'/5<small>'+joins54[k][0]+' · '+joins54[k][1]+'　'+sealTag54(ledger54().seal)+'</small></span><span class="sig52">换人 ›</span></button>'
}
