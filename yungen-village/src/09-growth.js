// 第十七轮：宗门百分比成长。所有攻击/气血加成在旧基础软上限之后结算；
// 真正所属界域决定属性，切换地图视角或后台巡猎均不改变加成。
// 顺序：攻击、气血、法力、神识、修为、工坊产出、灵脉产量（后者为共享灵库最高阶，不叠加三界）。
const rankGrowth27=[
 [0,0,0,0,0,0,0],
 [.05,.08,.05,.05,.06,.05,.05],
 [.10,.16,.10,.10,.12,.10,.10],
 [.16,.25,.16,.16,.20,.16,.16],
 [.23,.35,.23,.23,.30,.23,.23],
 [.30,.45,.30,.30,.40,.30,.30]
];
const rankLabels27=['攻击','气血上限','法力上限','神识上限','修为获取','工坊产量','灵脉产量'];
const techRates27=[.015,.02,.025],relicRates27=[.02,.03,.025],relicLimit27=[6,6,6];
const rankGiftRows27=[
 [0,0,0,0,0,0,0],
 [30,10,30,10,4,0,0],
 [70,20,65,20,8,1,2],
 [140,40,120,35,14,3,5],
 [260,75,200,55,22,6,10],
 [450,130,320,85,35,10,18]
];
const rankGiftKeys27=['scroll','insight','herb','ore','core','jade','quench'],rankGiftNames27=['典籍','参悟','灵草','玄铁','妖核','灵髓','淬砂'];
function rankRegion27(p){return (G?.plane||0)===p?G:G?.pages?.[p]}
function rankTier27(n){return Math.max(0,Math.min(5,Math.floor(Number(n)||0)))}
function rankHighest27(){return Math.max(rankTier27(G?.grade),...(G?.pages||[]).map(d=>rankTier27(d?.grade)))}
function rankPct27(n){return (Math.round(n*1000)/10)+'%'}
function techText27(j,n){return ['攻击','气血','修为'][j]+' +'+rankPct27(techRates27[j]*Math.max(0,Math.min(8,n||0)))}
function relicText27(j,n){return ['攻击','气血','修为'][j]+' +'+rankPct27(relicRates27[j]*Math.max(0,Math.min(relicLimit27[j],n||0)))+'（上限 '+rankPct27(relicRates27[j]*relicLimit27[j])+'）'}
function rankHeroPerk27(h,k){
 if(!h||h.i==null||G?.people?.[h.i]!==h)return 0;
 let d=rankRegion27(h.world||0),v=rankGrowth27[rankTier27(d?.grade)][k]||0;
 let j=k===0?0:k===1?1:k===4?2:-1;
 if(j>=0)v+=techRates27[j]*Math.max(0,Math.min(8,d?.tech?.[j]||0))+relicRates27[j]*Math.max(0,Math.min(relicLimit27[j],d?.relic?.[j]||0));
 return v;
}
function rankHeroText27(h){return planes[h.world||0]+' · '+rankLabels27.slice(0,5).map((s,i)=>s+' +'+rankPct27(rankHeroPerk27(h,i))).join('　')}
function rankMining27(){return rankGrowth27[rankHighest27()][6]}
function rankReserve27(){
 let fees=[];for(let p=0;p<=Math.min(2,G.open||0);p++){let d=rankRegion27(p),q=rankPlan14(rankTier27(d?.grade)+1,p);if(q)fees.push(q.cash)}
 return Math.max(0,...fees);
}
function rankCraftYield27(h,n){
 let bp=rankHeroPerk27(h,5),total=Math.round(n*bp*100)+(h.rankCraft27||0),extra=Math.floor(total/100);
 h.rankCraft27=total-extra*100;return n+extra;
}
function rankGift27(p,n){return rankGiftRows27[rankTier27(n)].map(x=>Math.round(x*[1,1.6,2.4][p]))}
function rankRewardText27(p,n){return rankGift27(p,n).map((v,k)=>v?rankGiftNames27[k]+' ×'+v:'').filter(Boolean).join(' · ')}
function grantRankReward27(p,n){
 let d=rankRegion27(p);if(!d||!n||n>5||n<1)return false;
 G.rankRewards27??=[0,0,0];if((G.rankRewards27[p]||0)>=n)return false;
 let gifts=rankGift27(p,n);rankGiftKeys27.forEach((k,i)=>{let dest=['herb','ore','core'].includes(k)?d:G;dest[k]=(dest[k]||0)+gifts[i]});
 G.rankRewards27[p]=n;return true;
}
// 旧版已经付过晋升费用的存档一次性补给，不补灵石、不补特殊突破材料或唯一物品。
function migrateRankRewards27(){
 if(Array.isArray(G.rankRewards27))return;
 G.rankRewards27=[0,0,0];let history=[];
 for(let p=0;p<3;p++){let d=rankRegion27(p),n=rankTier27(d?.grade);for(let k=1;k<=n;k++)grantRankReward27(p,k);if(n)history.push(planes[p]+' '+grades[n])}
 if(history.length)log('旧档晋升礼一次性补发 · '+history.join('、')+'（不发灵石）');
}
function rankBenefitsCard27(n){
 let r=rankGrowth27[rankTier27(n)];return card('<b>宗门永久增益 · '+planes[plane()]+'</b>'+para(rankLabels27.slice(0,6).map((s,i)=>s+' +'+rankPct27(r[i])).join('　'))+para('共享灵脉产量 +'+rankPct27(rankMining27())+' · 招募名额 '+limitPeople()+'（取三界最高宗门阶位，不重复叠加）')+para('战斗与培养仅按弟子所属界域结算；秘典、镇宗秘宝另加。不改变境界压制和寿元。'))
}
function rankPreview27(n){
 let x=rankGrowth27[rankTier27(n)],y=rankGrowth27[rankTier27(n-1)];
 return card('<b>'+grades[n]+' · 晋升收益</b>'+para(rankLabels27.map((s,i)=>s+' +'+rankPct27(x[i])+'（本阶 +'+rankPct27(x[i]-y[i])+'）').join('　'))+para('一次性晋升礼：'+rankRewardText27(plane(),n))+para('灵脉产量与全宗招募名额按三界最高阶，不重复叠加。新晋阶同时解锁对应特权。晋升礼不包含灵石；旧档已达成的阶位只补发一次。'))
}
function rankHuntReward27(f){
 let rank=Math.max(0,Math.min(35,Number(f?.enemyRank)||0)),lv=Math.floor(rank/3),boss=f?.type===2,scale=1+lv*.28;
 return {fame:Math.round((5+G.zone*3+(boss?12:0))*scale),scroll:Math.round((5+G.zone*3)*(1+lv*.22)+(boss?3+lv:0))};
}
const questTier27=[0,0,0,0,0,0,1,1,2,3,2,4,1,1,2,2,3,2,2,3,1];
function questReward27(i){let t=questTier27[i]||0;return {fame:[12,30,64,135,300][t],scroll:[12,30,60,110,240][t],insight:[3,8,16,35,75][t],herb:[8,20,40,80,160][t]}}
function questRewardText27(i){let r=questReward27(i);return '声望 +'+r.fame+' · 典籍 +'+r.scroll+' · 参悟 +'+r.insight+' · 灵草 +'+r.herb}
// 普通战利品也随被实际击败的妖兽境界走，而不是受玩家当前最高战力或地图选择影响。
function rankFieldMats27(f){
 let lv=Math.floor(Math.max(0,Math.min(35,Number(f?.enemyRank)||0))/3),scale=[1,1,1.5,2,2.5,3,4,5,6,8,10,12][lv],boss=f?.type===2;
 return {herb:Math.round(3*scale),ore:Math.round((boss?5:2)*scale),core:Math.max(1,Math.round((boss?3:1)*scale))};
}

// Visible funding priority, not a second payment or escrow. Only ordinary automatic
// expenditure is restrained; the player may still spend the money deliberately.
// A ready promotion is checked from REAL personnel, stage years and qualifying victories.
let fundingCache29={g:null,key:'',value:0,target:null};
function fundingGoal29(){
 let key=[Math.floor(G.time),G.year,plane(),G.grade,G.open,G.link14?1:0,G.node14?1:0,G.people.length].join(':');
 if(fundingCache29.g===G&&fundingCache29.key===key)return fundingCache29.value;
 let amount=0,target=null;
 for(let p=0;p<=Math.min(2,G.open||0);p++){
  if(!rankPatrolEnabled25(p))continue;
  let d=rankRegion27(p),q=rankPlan14((d?.grade||0)+1,p);if(!q||!d?.towns?.[q.zone])continue;
  let people=rankPersonnel14(q),t=d.towns[q.zone];
  if(people.prime&&people.supports.length>=q.supportCount&&people.living.length>=q.live&&people.living.filter(h=>h.i>=6).length>=q.novices&&G.year-(d.rankSince14??G.year)>=q.dwell&&(d.rankWins14?.[0]??t.wins??0)>=q.wins&&(d.rankWins14?.[1]??rankBossWins14(t))>=q.bosses&&(d.fame||0)>=q.fame&&(p!==0||(d.grade||0)!==4||G.link14)&&q.cash>amount){amount=q.cash;target={p,n:(d.grade||0)+1,fee:q.cash,kind:'rank'}}
 }
 // The FIRST crossing is already unlocked, so optional upkeep must not drain the 300-stone challenge fare.
 if(G.node14&&!G.link14&&G.people.filter(h=>!h.fallen).length>=2&&G.people.some(qual17)&&amount<300){amount=300;target={p:0,fee:300,kind:'cross'}}
 fundingCache29={g:G,key,value:amount,target};return amount;
}
function fundingTarget29(){fundingGoal29();return fundingCache29.target}
function lifeReserve29(){let living=G.people.filter(h=>!h.fallen).length;return Math.max(20,Math.min(260,20+Math.max(0,living-6)*15))}
function autoStoneAllowed29(qty,reserve=0){return G.stoneWallet14[0]>=qty+Math.max(reserve,fundingGoal29())}
function fundingHint29(){let t=fundingTarget29();return t?'自动经营正优先留存 '+t.fee+' 枚初品灵石 · '+planes[t.p]+' '+(t.kind==='rank'?grades[t.n]+'晋升':'首次破界')+'。提交时才实际扣除，手动消费仍由掌门决定。':'宗门晋升达到其他条件后，自动经营会优先留足所需初品灵石。'}

// Older saves could recruit a low-realm novice directly into the current immortal map,
// where no same-level legal wild creature exists. Return ONLY illegally low-bound
// disciples to the corresponding affiliated lower-world training grounds after paid
// tasks and recovery finish; preserve real stage, life, possessions and spouse.
function reconcileTraining32(){
 for(let h of G.people){
  let p=h.world||0,target=h.lv>=8?2:h.lv>=4?1:0;
  if(p<=target||!canTakeTask14(h)||remotePatrolBusy23(h)||G.pendingRift17?.i===h.i||G.riftMap14?.battle?.ids?.includes(h.i))continue;
  h.world=target;h.path=[];h.pending=null;h.delay=0;h.timer=.2;h.mode=target===plane()?'闲逛':'本界休整';
  G.queue=G.queue.filter(i=>i!==h.i);G.focus=G.focus.filter(i=>i!==h.i);
  h.hp=Math.min(h.hp,hpmax(h));h.mp=Math.min(h.mp??maxi15(h),maxi15(h));h.sp=Math.min(h.sp??mind15(h),mind15(h));
  chapter(h,'境界未达上界历练门槛，调至'+planes[target]+'外峰修习，修为及血脉不变');log(names(h.i)+' · 归'+planes[target]+'合阶历练');save();
 }
}
