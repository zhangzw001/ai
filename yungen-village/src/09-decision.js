// Single read-only decision inbox; no fabricated actions and no spending on open.
function decisionTargets34(){
 let live=G.people.filter(h=>!h.fallen),items=[];
 let add=(priority,title,detail,go,label='前往处理')=>items.push({priority,title,detail,go,label});
 for(let p=0;p<=G.open;p++){
  let d=rankRegion27(p); if(!d)continue;
  let people=live.filter(h=>(h.world||0)===p),healthy=people.filter(h=>canTakeTask14(h)&&h.hp>=hpmax(h)*.65);
  if(people.length&&healthy.length<1)add(26,planes[p]+' · 暂无健康可出征修士','在世 '+people.length+'；可出征 '+healthy.length+'，待时机或调整培养','patrolOverview23()','调度');
 }
 for(let h of live){
  if(remaining(h)<=10)add(100,names(h.i)+' · 寿元将尽','仅余 '+remaining(h)+' 年；延寿/命簿由掌门决定','fateBook('+h.i+')');
  if(normal(h))add(94,names(h.i)+' · 可以飞升',stage(h)+' · '+planes[h.world||0]+'，本人须空闲后执行','sky()');
  if(needsDew14(h))add(91,names(h.i)+' · 化神机缘',G.seeds?'库存已有太初露':'需 1 枚极品灵石购买太初露','dewGuide14('+h.i+')');
  if(trialReady(h))add(85,names(h.i)+' · 渡劫圆满',stage(h)+' · 成功率 '+odds(h)+'%（进入渡劫页核对）','destiny('+h.i+')');
  if(h.riftRecovery14&&injured(h))add(45,names(h.i)+' · 秘境重伤','闭关期满 '+leftYears(h)+' 年自动恢复，期间不可出征','deepMenu19('+h.i+')','查看');
  if(h.bindPending13)add(38,names(h.i)+' · 本命结契预约',bindPendingText13(h),'shrine('+h.i+')','查看');
  if(!h.sigil?.bound&&!h.bindPending13&&!h.fallen){
   let free=catalog.filter(a=>a.k===school(h)&&((h.ancient===a.id)||privateAncientCount24(h,a.id)>0||(G.hoard[a.id]||0)>owner11(a.id).length)),
    best=free.map(a=>({a,d:relicRatingDelta33(h,a.id)})).filter(v=>v.d!=null&&v.d>0).sort((a,b)=>b.d-a.d)[0];
   if(best)add(64+Math.min(12,Math.round(best.d*30/Math.max(1,combatRating33(h)))),names(h.i)+' · '+best.a.name,'完成结契预计 '+ratingDeltaText33(best.d)+'；永久绑定仍需确认','bindAsk13('+h.i+','+best.a.id+')','预览');
  }
  // Full comparison is on the equipment page; recommend the single largest legal replacement.
  if(canChangeGear22(h)){
   let best=G.bag.filter(e=>canWear(h,e)&&!e.lock&&!pending(e)&&!h.gear?.[e.k]?.lock&&!pending(h.gear?.[e.k])).map(e=>({e,d:gearRatingDelta33(h,e)})).filter(v=>v.d>0).sort((a,b)=>b.d-a.d)[0];
   if(best&&best.d/combatRating33(h)>=.015)add(54,names(h.i)+' · 可换法器',best.e.name+' · '+ratingDeltaText33(best.d),'profile('+h.i+')','查看储物袋');
  }
 }
 for(let h of G.people.filter(h=>h.departed))add(41,names(h.i)+' · 已坐化','命簿可选择转世或夺舍，不自动替换身份','fateBook('+h.i+')');
 if(G.cup||cupDue24())add(88,cupBadge24(),'领池从真实宗门资源支付，待掌门决定','tourney()');
 if(rankRequirements14().ready)add(90,planes[plane()]+' · 可晋升','已满足当前驻地考核，最终提交时实时复核','sect()');
 let funding=fundingTarget29();if(funding)add(83,planes[funding.p??plane()]+' · '+(funding.kind==='rank'?'晋升':'破界')+'资金目标','初品 '+G.stoneWallet14[0]+' / '+funding.fee+'；不自动拆分高品','veinMenu14()');
 if(!G.cash)add(97,'灵石告罄','只能通过实际采矿补充','veinMenu14()');
 if(!G.link14&&enough14()&&live.some(qual17))add(86,'空间节点 · 裂界碎片已满足','化神以上可探查，实际破界仍需符合条件','node14()');
 if(G.node14||G.link14){
  let r=riftState14(),zones=riftZones14.map((z,i)=>({z,i,party:riftZoneParty14({zone:i})})).filter(o=>!riftEntryWait14(r,o.i)&&o.party.length>=6).sort((a,b)=>b.z.baseLv-a.z.baseLv);
  if(zones.length){let o=zones[0];add(60,o.z.name+' · 秘境可挑战',o.party.length+' 名合阶可用修士，建议核对阵法与血量','openRiftMap14()','前往星坠峡')}
 }
 // Auction panel itself validates current session and price; don't advance it by opening this overview.
 add(18,'万宝拍卖会','每10年开场；本年 '+G.year+'，按真实拍品与个人账户交易','auction()','查看拍品');
 if(G.alarm)add(99,'宗门遇袭','等待迎敌或查看当前军情','siegeMenu()');
 return items.sort((a,b)=>b.priority-a.priority||a.title.localeCompare(b.title,'zh-CN'));
}
function decisionCenter34(filter=0){
 let all=decisionTargets34(),items=all.filter(x=>!filter||filter===1&&x.priority>=80||filter===2&&x.priority>=50&&x.priority<80||filter===3&&x.priority<50);
 let tabs=['全部','紧急','成长','其他'];
 panel('掌门决策中心',card('<b>开山 '+G.year+' 年 · '+all.length+' 项可处理事项</b>'+para('三界真实状态统一查看。红色优先处理寿元、渡劫、飞升与晋升；本命预览不自动结契，显示战力变化而非器纹分。')+group(tabs.map((s,i)=>btn(s,'decisionCenter34('+i+')',i===filter)).join('')))+
 group(btn('三界宗门经营','realmLifeMenu34()',true)+btn('弟子培养计划','cultivationPlan34()',true)+btn('培养建议','planAdvice34()')+btn('祖师堂','ancestralHall34()')+btn('百年千年机缘','realmEventsMenu34()')+btn('仙盟讨伐','allianceMenu34()')+btn('音乐设置','musicMenu34()'))+group(btn('精英小队','squadPlanMenu34()',true)+btn('天工阁定向炼器','workshopMenu35()')+btn('材料求购','procureMenu35()'))+
 (items.length?items.map(x=>card('<b style="color:'+(x.priority>=80?'#ffb08e':x.priority>=50?'#9fe8af':'#d9d5b6')+'">'+x.title+'</b>'+para(x.detail)+btn(x.label,x.go,x.priority>=80))).join(''):card('暂无该类事项'))+group(btn('宗门事务','hub()')+btn('返回宗门继续时间','closePanel()',true)));
}
