// Long-term teams are explicit, generation-bound preferences. They never replace
// a manually set local focus or interrupt a running task.
function squadPlans34(){G.squadPlans34??={patrol:{},rift:{}};G.squadPlans34.patrol??={};G.squadPlans34.rift??={};return G.squadPlans34}
function squadRefs34(k,p){let a=squadPlans34()[k];return Array.isArray(a[p])?a[p]:[]}
function squadMember34(ref){let h=G.people[ref?.i];return h&&!h.fallen&&lifeGen14(h)===ref.gen?h:null}
function patrolElite34(p,pool){let list=squadRefs34('patrol',p).map(squadMember34);if(list.length<1||list.length>3||list.some(h=>!h||(h.world||0)!==p||!pool.includes(h)||h.lv!==list[0]?.lv))return [];return list}
function squadPlanMenu34(k='patrol',p=plane()){
 if(!['patrol','rift'].includes(k))return;
 p=k==='patrol'?Math.max(0,Math.min(2,p|0)):Math.max(0,Math.min(riftZones14.length-1,p|0));
 let a=squadRefs34(k,p),max=k==='patrol'?3:6,z=k==='rift'?riftZones14[p]:null,title=z?realm[z.baseLv]+' · '+z.name:planes[p]+' · 常驻精英队';
 panel('精英小队培养 · '+title,group(btn('常驻1–3人巡猎','squadPlanMenu34(&quot;patrol&quot;,'+plane()+')',k==='patrol')+btn('六人秘境预设','squadPlanMenu34(&quot;rift&quot;,'+riftState14().zone+')',k==='rift'))+
 group((z?riftZones14.map((v,i)=>({name:realm[v.baseLv],i})).sort((a,b)=>riftZones14[a.i].baseLv-riftZones14[b.i].baseLv):planes.map((name,i)=>({name,i}))).map(v=>btn(v.name,'squadPlanMenu34(&quot;'+k+'&quot;,'+v.i+')',p===v.i)).join(''))+
 card('<b>'+title+' '+a.filter(squadMember34).length+'/'+max+'</b>'+para(z?'预设可纳入尚未达到目标境界的弟子，待其修成、健康空闲后方可在秘境地图一键编入。高境回低阶可碾压；队伍预设不跳过百年限次。':'选1–3人皆可组成常驻队，本界合法且集齐时优先。忙碌、失联或境界不符时其他修士照常出征。')+
 (z?'':patrolSizeUI36(p))+a.map(r=>{let h=squadMember34(r);return para(h?names(h.i)+' · '+stage(h)+' · '+h.mode:'已离世或换代 · 请重新选择')}).join('')+btn('清空此预设','squadClear34(&quot;'+k+'&quot;,'+p+')'))+
 G.people.filter(h=>!h.fallen&&(z||(h.world||0)===p)).map(h=>{let selected=a.some(r=>r.i===h.i&&r.gen===lifeGen14(h));return card('<b>'+names(h.i)+' · '+stage(h)+'</b>'+para(planes[h.world||0]+' · '+schoolName[school(h)]+'／'+role31(h).name+' · '+(z?riftZoneEligible14(h,p)?'满足出战条件':riftCanStrike14(h,z)?'等待空闲/次数':'目标尚未达成':h.mode))+btn(selected?'移出':'列入培养','squadToggle34(&quot;'+k+'&quot;,'+p+','+h.i+','+lifeGen14(h)+')',selected))}).join('')+group(btn('返回编队','formationMenu()')+btn('三界历练','patrolOverview23()')));
}
function squadClear34(k,p){if(!['patrol','rift'].includes(k))return;squadPlans34()[k][p]=[];save(true);squadPlanMenu34(k,p)}
function squadToggle34(k,p,i,gen){
 let h=G.people[i];if(!h||h.fallen||lifeGen14(h)!==gen||!['patrol','rift'].includes(k)||!Number.isInteger(p)||p<0||p>=(k==='rift'?12:3)||k==='patrol'&&(h.world||0)!==p)return note('成员或目标已变');
 let a=squadRefs34(k,p).filter(squadMember34),at=a.findIndex(r=>r.i===i&&r.gen===gen);
 if(at>=0)a.splice(at,1);else if(a.length<(k==='patrol'?3:6))a.push({i,gen});else return note('编制已满，请先移出一人');
 squadPlans34()[k][p]=a;save(true);squadPlanMenu34(k,p)
}
function elitePlanSummary34(p){let a=squadRefs34('patrol',p).map(squadMember34).filter(Boolean);return a.length?para('常驻精英：'+a.map(h=>names(h.i)+' '+stage(h)).join('、')):''}
function riftSavePreset34(){if(riftBusy14())return;let r=riftState14();squadPlans34().rift[r.zone]=r.team.map(i=>G.people[i]).filter(Boolean).map(h=>({i:h.i,gen:lifeGen14(h)}));save(true);renderRiftMap14();note('已保存本区六人目标预设')}
function riftApplyPreset34(){if(riftBusy14())return;let r=riftState14(),a=squadRefs34('rift',r.zone).map(squadMember34).filter(h=>riftZoneEligible14(h,r.zone));if(!a.length)return note('预设尚无可出战成员');r.team=a.map(h=>h.i).slice(0,6);riftTrimGuests34(r);riftResult14=null;save(true);renderRiftMap14();note('已编入 '+a.length+' 名合格预设成员，未达标者继续培养')}
function riftPresetControls34(r,busy){let a=squadRefs34('rift',r.zone).map(squadMember34).filter(Boolean),ready=a.filter(h=>riftZoneEligible14(h,r.zone)).length;return '<div style="grid-column:1/-1">'+para('六人目标预设 '+a.length+'/6 · 当前可出战 '+ready)+(a.length?para(a.map(h=>names(h.i)+' '+stage(h)).join('、')):'')+group('<button '+(busy?'disabled ':'')+'onclick="riftApplyPreset34()">编入预设</button><button '+(busy?'disabled ':'')+'onclick="riftSavePreset34()">保存当前本宗队</button>')+para('欲提前选择未达境的候补弟子，可回宗至「编队 · 精英小队培养」编辑。')+'</div>'}

// Named three-stage boss signatures. Only modest bounded encounter effects;
// the fixed enemy HP / attack / round cap and realm gates are unchanged.
const riftPatterns34=[
 ['泉眼护甲','泉潮反噬','破甲',[0,3,4],.045,.025],['寒霜镜壁','冻魄风暴','破阵',[2,3,4],.05,.035],
 ['幻魇分身','晶影袭心','识破幻术',[2,4,5],.04,.035],['玄麟重甲','镇境暴怒','破甲',[0,3,4],.055,.03],
 ['天雷蓄势','万雷坠落','护阵',[1,4,6],.03,.055],['苍木再生','灵枝绞杀','断生',[0,2,3],.04,.04],
 ['烛火焚灵','燎原炎潮','护阵',[1,4,6],.045,.045],['冰阶封脉','雪寂寒息','御寒',[1,5,6],.035,.05],
 ['劫烬余焰','天阙崩落','破阵',[0,3,4],.06,.03],['碧龙灵幕','九霄龙威','控场',[2,3,4],.045,.045],
 ['星轨回环','紫辰陨星','破星',[0,2,5],.055,.035],['终墟法域','玄祖灭界','守御',[1,4,6],.05,.055]
];
const riftRoutes34=[
 {name:'直入主殿',desc:'稳妥路线 · 不消耗额外材料，不改变难度。'},
 {name:'阵眼岔路',desc:'进场支付灵草、玄铁破阵 · 二/三阶段减轻首领技。'},
 {name:'宝箱险径',desc:'二/三阶段反击增强 · 胜利额外取淬砂和玄铁，败退无奖励。'}
];
function riftRouteCost34(z){return {herb:4+z.baseLv,ore:1+Math.floor(z.baseLv/3)}}
function riftRoute34(r){r.route34??={};let n=r.route34[r.zone]||0;return Number.isInteger(n)&&n>=0&&n<riftRoutes34.length?n:0}
function riftRoutePick34(n){if(!riftActive14||riftBusy14()||!Number.isInteger(n)||!riftRoutes34[n])return;let r=riftState14();riftRoute34(r);r.route34[r.zone]=n;save(true);renderRiftMap14()}
function riftPhase34(b){return b.mob/b.enemyMax>2/3?1:b.mob/b.enemyMax>1/3?2:3}
function riftPhaseTitle34(z,phase){let a=riftPatterns34[z.baseLv];return phase===1?'试锋':phase===2?a[0]:a[1]}
function riftRouteReady34(r,z){let c=riftRouteCost34(z);return riftRoute34(r)!==1||G.herb>=c.herb&&G.ore>=c.ore}
function riftRouteCharge34(r,z){let k=riftRoute34(r);if(k===1){let c=riftRouteCost34(z);if(!riftRouteReady34(r,z))return null;G.herb-=c.herb;G.ore-=c.ore}return k}
function riftPhaseEffects34(b,z,phase,activeSchools){
 let a=riftPatterns34[z.baseLv],counter=activeSchools.some(k=>a[3].includes(k)),route=b.route34||0;
 let guard=phase===2?a[4]:phase===3?a[4]*.30:0,ret=phase===3?a[5]:phase===2?a[5]*.40:0;
 if(counter){guard*=.3;ret*=.45}
 if(route===1){guard*=.35;ret*=.35}if(route===2&&phase>1)ret+=.065;
 // Damage modifiers affect only members in the boss's major realm.
 return {damage:1-guard,retaliation:1+ret,counter,phase,name:riftPhaseTitle34(z,phase),hint:a[2]}
}
function riftRouteControls34(r,z,busy){let b=r.battle,route=b?b.route34||0:riftRoute34(r),a=riftPatterns34[z.baseLv],co=riftRouteCost34(z);return '<div style="grid-column:1/-1">'+para('三阶段 · 试锋 → '+a[0]+' → '+a[1])+para('克制：'+a[2]+'（'+a[3].map(i=>schoolName[i]).join('、')+'触发神通）')+group(riftRoutes34.map((v,i)=>'<button '+(busy?'disabled ':'')+'class="'+(route===i?'on':'')+'" onclick="riftRoutePick34('+i+')">'+v.name+'</button>').join(''))+para(riftRoutes34[route].desc+(route===1?' 需灵草 '+co.herb+'、玄铁 '+co.ore+'。':''))+(b?.last?.phase34?para(b.last.phase34.name+(b.last.phase34.counter?' · 神通克制成功':' · 首领技发动')):'')+'</div>'}
function riftRouteReward34(b,z,reward){if((b.route34||0)!==2)return;let q=4+z.baseLv,o=2+z.baseLv;G.quench+=q;G.ore+=o;for(let [name,qty] of [['宝箱淬砂',q],['宝箱玄铁',o]])reward.push({name,qty,kind:'mat',q:3,text:name+' ×'+qty})}

// Guests are real generation-bound NPCs, not copied local disciples. Negative
// battle IDs occupy one normal party slot and participate in the same ledger.
function riftGuestKey34(n){return -1-n.id}
function riftMember34(i){return i>=0?G.people[i]:G.npcs15[-1-i]}
function riftMemberKey34(h){return h.i==null?riftGuestKey34(h):h.i}
function riftMemberName34(h){return h.i==null?h.name+'（援）':names(h.i)}
function riftMemberMax34(h){return h.i==null?view15(h).hp:hpmax(h)}
function riftMemberHP34(h){return h.i==null?riftMemberMax34(h):Math.max(1,h.hp)}
function riftMemberTool34(h){return {...stats15(h),gear:h.gear,last15:null}}
function riftGuestHost34(r,n){
 let z=riftZones14[r.zone];if(!n||n.fallen||n.rest>0||n.study19!=null||remaining(n)<=0||n.lv!==z.baseLv||!riftCanStrike14(n,z)||n.mp<maxi15(n)*.35||n.sp<mind15(n)*.30||G.hunt16?.id===n.id||riftHeroEntry14(r,r.zone,riftGuestKey34(n)))return null;
 return r.team.map(i=>G.people[i]).filter(h=>riftZoneEligible14(h,r.zone)&&h.lv===z.baseLv&&(h.world||0)===(n.world||0)&&realmAffinity23(h,n)>=70&&(n.world||0)<=G.open).sort((a,b)=>realmAffinity23(b,n)-realmAffinity23(a,n))[0]||null
}
function riftGuestRefs34(r){return Array.isArray(r.guests34)?r.guests34:[]}
function riftGuestParty34(r){
 let out=[];for(let a of riftGuestRefs34(r)){let n=G.npcs15[a.id];if(out.length>=2||r.team.length+out.length>=6)break;if(n&&n.gen===a.gen&&riftGuestHost34(r,n)&&!out.includes(n))out.push(n)}return out
}
function riftTrimGuests34(r){r.guests34=riftGuestParty34(r).map(n=>({id:n.id,gen:n.gen}));return r.guests34}
function riftGuestToggle34(id,gen){
 let r=riftState14(),n=G.npcs15[id];if(!riftActive14||riftBusy14()||!n||n.gen!==gen)return;
 let a=riftTrimGuests34(r),at=a.findIndex(v=>v.id===id&&v.gen===gen);
 if(at>=0)a.splice(at,1);else if(!riftGuestHost34(r,n))return note('同境同界、健康空闲且好感70以上的道友方可助战');else if(a.length>=2||a.length+r.team.length>=6)return note('六人队已满，最多两位外宗援手');else a.push({id,gen});
 save(true);renderRiftMap14()
}
function riftGuestControls34(r,busy){
 let chosen=busy&&r.battle?r.battle.ids.filter(i=>i<0).map(riftMember34).filter(Boolean):riftGuestParty34(r);
 if(busy)return chosen.length?'<div style="grid-column:1/-1">'+para('外宗援手 '+chosen.map(riftMemberName34).join('、'))+'</div>':'';
 let list=G.npcs15.map(n=>({n,h:riftGuestHost34(r,n)})).filter(v=>v.h).sort((a,b)=>realmAffinity23(b.h,b.n)-realmAffinity23(a.h,a.n)||step11(b.n)-step11(a.n)).slice(0,12);
 return '<div style="grid-column:1/-1">'+para('外宗道友助战 · '+chosen.length+'/2（占六人编制）')+para('须已选本宗同界同境好友、道友好感≥70且健康空闲；百年每位仅一次，实际扣法力神识，受创闭关。每位援手胜利分得本场基础玄铁、妖核、典籍约5%；稀有宝物仍归本宗。')+
 (list.length?group(list.map(({h,n})=>'<button class="'+(chosen.includes(n)?'on':'')+'" onclick="riftGuestToggle34('+n.id+','+n.gen+')">'+(chosen.includes(n)?'取消 ':'邀请 ')+n.name+' · '+n.sect+'<small>好友 '+names(h.i)+' · 好感 '+realmAffinity23(h,n)+' · '+stage(n)+'</small></button>').join('')):para('暂无合格援手。可先与外宗同境修士结交，再来邀约。'))+'</div>'
}
function riftGuestDraw34(q,h,x,y,act,t,dead=false){
 q.save();q.translate(x,y);q.globalAlpha=dead?.28:1;q.scale(3.1,3.1);let color=colors[root(h)],move=act===2?Math.sin(t*Math.PI)*3:0;
 // Distinct silver travelling robes identify a borrowed NPC, not a fake disciple sprite.
 q.fillStyle='#152635';q.fillRect(-6,-5,12,4);q.fillStyle='#243b50';q.fillRect(-8,-19,16,15);q.fillStyle='#96c3d4';q.fillRect(-6,-17,12,11);q.fillStyle=color;q.fillRect(-5,-12,10,2);
 q.fillStyle='#312839';q.fillRect(-5,-28,10,10);q.fillStyle='#ffd2a1';q.fillRect(-4,-25,8,6);q.fillStyle='#2b2835';q.fillRect(-5,-29,10,4);q.fillStyle='#ffd98d';q.fillRect(-2,-31,4,3);
 q.fillStyle='#638da0';q.fillRect(-10,-16,4,9);q.fillRect(6+move,-16,4,9);q.fillStyle='#dff8ff';q.fillRect(9+move,-20,2,17);q.restore()
}
function riftGuestSettle34(n,b,j,z,won){
 let u=b.tools15?.[j];if(u){n.mp=Math.min(maxi15(n),Math.max(0,u.mp));n.sp=Math.min(mind15(n),Math.max(0,u.sp));n.charm15=Math.max(0,u.paper||0)}
 n.raids=(n.raids||0)+1;let hp=b.hp[j];if(hp<=1){n.rest=Math.max(n.rest||0,3+z.baseLv*2);n.riftRecovery34=true;n.mode='秘境重伤 · 闭关养伤';chron15(n,'星坠峡助战重伤，闭关 '+n.rest+' 年')}
 else if(hp<b.max[j]*.50){n.rest=Math.max(n.rest||0,1);n.mode='秘境休养'}
 if(!n.rest)delete n.riftRecovery34;if(won&&hp>1)n.xp=Math.min(limit(n),(n.xp||0)+riftLootTable14(z.baseLv).xp);
 chron15(n,'星坠峡 · 外宗助战'+(won?'胜利':'败退/撤离'))
}
function riftShareGuestLoot34(team,z,reward){
 for(let n of team.filter(h=>h.i==null)){
  let world=n.world||0,seat=world?worldSeat28(world,worldFaction28(n,world)):n.id>>3,m=marketNpc22(seat),loot=riftLootTable14(z.baseLv);
  for(let [k,name] of [['ore','玄铁'],['core','妖核'],['scroll','典籍']]){
   let qty=Math.max(1,Math.floor(loot[k]*.05)),entry=reward.find(v=>v.kind==='mat'&&v.name===name);
   if(entry&&entry.qty>=qty&&G[k]>=qty){G[k]-=qty;m.goods[k]=(m.goods[k]||0)+qty;entry.qty-=qty;entry.text=name+' ×'+entry.qty;reward.push({name:n.name+' 分得'+name+' ×'+qty,qty:0,kind:'event',q:0,text:'援手 '+n.name+' · '+name+' ×'+qty})}
  }
 }
}
