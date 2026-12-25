// Opt-in faction expedition. This is a separate alliance encounter, not a
// player's 星坠峡 reset and not a promotion or local-patrol victory.
let allianceDraftState34=null;
function allianceState34(){G.alliance34??={entries:{},wins:{},history:[],honors:{}};return G.alliance34}
function allianceKey34(p,lv){return p+':'+lv}
function allianceRecord34(p,lv){return (allianceState34().entries[allianceKey34(p,lv)]||[]).filter(e=>G.year-e.year<100&&e.year<=G.year)}
function allianceAllowed34(p,lv){return Number.isInteger(p)&&p>=0&&p<=Math.min(2,G.open||0)&&Number.isInteger(lv)&&lv>=[0,4,8][p]&&lv<=[G.link14?4:3,8,11][p]}
function allianceRank34(lv){return lv*3+2}
function allianceHeroKey34(h){return 'h:'+h.i+':'+lifeGen14(h)}
function allianceNpcKey34(n){return 'n:'+n.id+':'+lifeGen14(n)}
function allianceHomeReady34(h,p,lv){
 return !!h&&!h.fallen&&(h.world||0)===p&&h.lv===lv&&cap11(h)>=allianceRank34(lv)&&canTakeTask14(h)&&h.hp>=hpmax(h)*.65&&h.mp>=maxi15(h)*.35&&h.sp>=mind15(h)*.25&&remaining(h)>1;
}
function allianceNpcReady34(n,p,lv,home){
 if(!n)return false;let f=worldFaction28(n,p);
 return !!n&&!n.fallen&&n.world===p&&n.lv===lv&&cap11(n)>=allianceRank34(lv)&&!n.rest&&n.study19==null&&remaining(n)>1&&n.mp>=maxi15(n)*.35&&n.sp>=mind15(n)*.25&&f>0&&G.over.state[f]===1&&home.some(h=>realmAffinity23(h,n)>=40);
}
function alliancePool34(p,lv,homeOnly=false){
 let recent=allianceRecord34(p,lv),used=new Set(recent.flatMap(e=>e.ids||[])),home=G.people.filter(h=>allianceHomeReady34(h,p,lv)&&!used.has(allianceHeroKey34(h))).sort((a,b)=>combatRating33(b)-combatRating33(a));
 let npc=homeOnly?[]:G.npcs15.filter(n=>allianceNpcReady34(n,p,lv,home)&&!used.has(allianceNpcKey34(n))).sort((a,b)=>value15(view15(b))-value15(view15(a)));
 return {home,npc,recent};
}
function allianceBoss34(p,lv){
 let rank=allianceRank34(lv),base=beast15(rank,2,0,0,p),hp=Math.round(base.hp*(lv===11?.90:.34)),atk=Math.round(base.atk*(lv===11?.58:.38));
 return {name:lv===11?'寂渊天命道尊':['苍岳古魔','万劫玄蛟','九天逆命妖帝'][p],rank,cap:rank,lv,hp,atk,beast17:true,gear:[],off:{},policy:0,paper:0,pref:-1,mp:160,sp:80,maxMp:160,maxSp:80,baseMp27:160,baseSp19:80,strain19:1,soul:0};
}
function allianceDraft34(lv,homeOnly=false){
 let p=plane();if(!allianceAllowed34(p,lv)||spar15||riftActive14)return note('此界尚未开放或有战斗正在进行');
 let pool=alliancePool34(p,lv,homeOnly);if(pool.recent.length>=3)return note('百年内已讨伐三次');
 let home=[],npc=[];
 if(homeOnly)home=balancedTeam31(pool.home,Math.min(6,pool.home.length),true);
 else{
  // Select a real host for each chosen ally before filling the remaining home
  // slots. A host may enable more than one ally. Re-evaluate after every addition.
  let targetNpc=Math.min(3,pool.npc.length),targetHome=Math.min(pool.home.length,6-targetNpc);
  for(let n of pool.npc){
   if(npc.length>=targetNpc||home.length+npc.length>=6)break;
   let host=home.find(h=>allianceNpcReady34(n,p,lv,[h]))||pool.home.find(h=>allianceNpcReady34(n,p,lv,[h]));
   if(!host)continue;
   if(!home.includes(host)){if(home.length>=targetHome||home.length+npc.length>=5)continue;home.push(host)}
   if(home.length+npc.length<6)npc.push(n)
  }
  for(let h of pool.home)if(home.length+npc.length<6&&!home.includes(h))home.push(h);
  for(let n of pool.npc)if(npc.length<3&&home.length+npc.length<6&&!npc.includes(n)&&allianceNpcReady34(n,p,lv,home))npc.push(n);
 }
 if(!home.length||home.length+npc.length>6)return note('至少一名合格健康本宗修士方可讨伐');
 allianceDraftState34={p,lv,home:home.map(h=>({id:h.i,gen:lifeGen14(h)})),npc:npc.map(n=>({id:n.id,gen:lifeGen14(n)})),year:G.year};
 let boss=allianceBoss34(p,lv);
 panel('确认 · '+boss.name,card('<b>'+planes[p]+' · '+level11(boss.rank)+'期</b>'+para('固定气血 '+pretty13(boss.hp)+' · 攻击 '+pretty13(boss.atk))+para('实际出征 '+(home.length+npc.length)+' / 6 人；推荐六人，人数不足仍可挑战，首领实力不变。轮番使用真实功法、法宝、法力及神识挑战妖王，共享敌方剩余气血，不复活。凡本宗跌至1血须闭关，外宗落败同样休养。百年最多3场，每名修士同任务百年1次。奖励按本宗与盟宗实际参战人数分账，不计宗门晋升巡猎。'))+home.map(h=>card(names(h.i)+' · '+stage(h)+para(schoolName[school(h)]+' · '+ratingLine33(h)))).join('')+npc.map(n=>card(n.name+' · '+n.sect+' · '+stage(n)+para('盟友 · 真实好感 '+Math.max(...home.map(h=>realmAffinity23(h,n)))+'/100'))).join('')+group(btn('重新编队','allianceMenu34('+lv+')')+btn('确认出战','allianceFight34()',true)))
}
function allianceFight34(){
 let d=allianceDraftState34;allianceDraftState34=null;if(!d||d.p!==plane()||d.year!==G.year||!allianceAllowed34(d.p,d.lv)||spar15||riftActive14)return note('名册已变化，请重新编队');
 let p=d.p,lv=d.lv,pool=alliancePool34(p,lv),home=d.home.map(r=>G.people[r.id]),npc=d.npc.map(r=>G.npcs15[r.id]);
 if(!home.length||home.length+npc.length>6||npc.length>3||new Set(home).size!==home.length||new Set(npc).size!==npc.length||pool.recent.length>=3||
 !home.every((h,i)=>h&&lifeGen14(h)===d.home[i].gen&&pool.home.includes(h))||!npc.every((n,i)=>n&&lifeGen14(n)===d.npc[i].gen&&pool.npc.includes(n)&&allianceNpcReady34(n,p,lv,home)))return note('资格、好感、盟约或百年次数已变化，请重新编队');
 let s=allianceState34(),key=allianceKey34(p,lv),ids=home.map(allianceHeroKey34).concat(npc.map(allianceNpcKey34)),boss=allianceBoss34(p,lv),left=boss.hp,report=[],actualHome=0,actualNpc=[],foughtHome=[];
 s.entries[key]=[...pool.recent,{year:G.year,ids}];
 let team=[];for(let i=0;i<Math.max(home.length,npc.length);i++){if(home[i])team.push({h:home[i],home:true});if(npc[i])team.push({h:npc[i],home:false})}
 // Real named actors (and their actual resources) face the same fixed boss;
 // boss hp is carried across bouts. A higher realm actor can never enter.
 for(let {h,home:own} of team){
  if(left<=0){report.push((own?names(h.i):h.name)+' · 戒备至胜利，未扣战斗资源');continue}
  let u=own?local14(h.i):view15(h),battle=duelState15(u,{...boss}),before=left;
  battle.hp[0]=own?Math.min(u.hp,h.hp):u.hp;battle.hp[1]=left;
  for(let k=0;k<48&&!battle.done;k++)strike15(battle);
  left=Math.max(0,battle.hp[1]);h.mp=Math.max(0,Math.min(maxi15(h),battle.pair[0].mp));h.sp=Math.max(0,Math.min(mind15(h),battle.pair[0].sp));h.charm15=battle.pair[0].paper;
  let msg='造成 '+pretty13(Math.max(0,before-left))+' 伤害 · 妖王余 '+pretty13(left);
  if(own){actualHome++;foughtHome.push(h);h.hp=Math.max(1,Math.min(hpmax(h),battle.hp[0]));h.battles=(h.battles||0)+1;
   if(h.hp<=1){G.queue=G.queue.filter(i=>i!==h.i);G.focus=G.focus.filter(i=>i!==h.i);h.path=[];h.pending=null;h.delay=h.anim=0;h.restUntil=G.time+6*(3+lv*2);h.riftRecovery14=true;h.mode='闭关疗伤';msg+=' · 1血闭关 '+(3+lv*2)+' 年'}
   chapter(h,'仙盟讨伐 · '+msg)
  }else{h.raids=(h.raids||0)+1;actualNpc.push(h);if(battle.hp[0]<=1){h.rest=Math.max(h.rest||0,3+lv*2);msg+=' · 回宗疗伤'}chron15(h,'仙盟讨伐 · '+msg)}
  report.push((own?names(h.i):h.name)+' · '+msg)
 }
 let won=left<=0,loot='无胜利奖励';
 if(won){
  s.wins[key]=(s.wins[key]||0)+1;
  let total={ore:18+lv*6,core:10+lv*4,scroll:35+lv*10,jade:6+lv*2,quench:12+lv*4},homeShare={},participants=actualHome+actualNpc.length;
  // Split each material among those who actually fought; no phantom NPC wallets or extra stones.
  for(let [k,n] of Object.entries(total)){let own=Math.ceil(n*actualHome/Math.max(1,participants)),other=n-own;G[k]=(G[k]||0)+own;homeShare[k]=own;
   let factions=actualNpc.map(n=>worldFaction28(n,p));for(let j=0;j<other&&factions.length;j++){let m=marketNpc22(worldSeat28(p,factions[j%factions.length]));m.goods[k]=(m.goods[k]||0)+1}}
  for(let h of foughtHome)if(h.hp>1)gain(h,Math.max(8,Math.round(limit(h)*.0015)));
  let book=pick14(0,allianceRank34(lv),lv*3);if(book!=null)receive14(book,{source:'仙盟讨伐',rank:allianceRank34(lv)});
  loot='本宗入库 · 玄铁 '+homeShare.ore+'、妖核 '+homeShare.core+'、典籍 '+homeShare.scroll+'、灵髓 '+homeShare.jade+'、淬砂 '+homeShare.quench+(book!=null?' · 《'+books[book]+'》':'');
  if(lv===11&&p===2)s.honors.dao??={year:G.year,names:home.map(h=>names(h.i))};
  if([0,1,2].every(w=>Object.keys(s.wins).some(k=>k.startsWith(w+':')&&s.wins[k]>0)))s.honors.three??={year:G.year};
  worldNews28(p,G.sect+' 联合仙盟击退 '+boss.name,'仙盟讨伐');wonder(null,boss.name,lv>=8?6:5,9,'仙盟大捷',loot)
 }else worldNews28(p,G.sect+' 讨伐 '+boss.name+' 败退 · 妖王余 '+pretty13(left),'仙盟讨伐');
 let record={year:G.year,p,lv,won,report,loot};s.history.unshift(record);s.history.length=Math.min(60,s.history.length);save(true);allianceResult34()
}
function allianceResult34(){let r=allianceState34().history[0];if(!r)return allianceMenu34();panel(r.won?'仙盟大捷':'仙盟败退',card('<b>'+planes[r.p]+' · '+realm[r.lv]+' · 第 '+r.year+' 年</b>'+para(r.loot)+r.report.map(para).join(''))+group(btn('返回仙盟','allianceMenu34('+r.lv+')',true)+btn('返回宗门','closePanel()')))}
function allianceMenu34(lv=-1){
 let p=plane(),s=allianceState34(),eligible=realm.map((_,i)=>i).filter(i=>allianceAllowed34(p,i));
 if(!eligible.includes(lv))lv=eligible.filter(i=>G.people.some(h=>allianceHomeReady34(h,p,i))).at(-1)??eligible[0];
 let a=alliancePool34(p,lv),b=allianceBoss34(p,lv);panel('仙盟讨伐 · '+planes[p],card('<b>三界战盟 · 自愿参战</b>'+para('和已结盟、好感40以上的同境真实外宗修士联手；不自动宣战，不夺取玩家领地。1–6名同境修士皆可讨伐，至少一名本宗，最多三名合格盟友。六人只是难度建议，Boss固定实力不变。此为独立联合战役，不占用星坠峡次数，也不计晋升巡猎。')+group(btn('宗门外交','diplomacy()')+btn('九域攻占','atlasMenu()')+btn('三界争霸','worldFactionPanel28()',true))+group(eligible.map(i=>btn(realm[i],'allianceMenu34('+i+')',i===lv)).join('')))+
 card('<b>'+b.name+' · '+level11(b.rank)+'期</b>'+para('百年 '+a.recent.length+'/3 次 · 合格本宗 '+a.home.length+' 位 · 合格盟友 '+a.npc.length+' 位')+para('固定气血 '+pretty13(b.hp)+' · 攻击 '+pretty13(b.atk))+group(btn('本宗与盟友编队','allianceDraft34('+lv+',false)',a.home.length>0&&a.recent.length<3)+btn('本宗1–6人编队','allianceDraft34('+lv+',true)',a.home.length>0&&a.recent.length<3)))+
 card('<b>终局天命 · 荣誉</b>'+para(s.honors.three?'三界同心 · 第 '+s.honors.three.year+' 年达成':'三界同心 · 人、灵、仙界各赢一场真实盟战')+para(s.honors.dao?'问鼎道祖 · 第 '+s.honors.dao.year+' 年达成 · '+s.honors.dao.names.join('、'):'问鼎道祖 · 仙界道祖后期讨伐寂渊天命道尊（推荐六人）')+para('荣誉只记录真实胜利，不额外复制灵宝、货币或突破境界。'))+
 card('<b>战役记录</b>'+(s.history.length?s.history.slice(0,12).map(x=>para('第 '+x.year+' 年 · '+planes[x.p]+' '+realm[x.lv]+' · '+(x.won?'胜':'负')+' · '+x.loot)).join(''):para('尚无战役记录'))+(s.history.length?btn('上次战况','allianceResult34()'):''))+group(btn('掌门决策中心','decisionCenter34()')+btn('返回宗门','closePanel()')))
}
