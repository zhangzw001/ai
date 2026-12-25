// 目标导向培养、真实真传与祖师心得。旧档默认不启用，不改变原 auto19 行为。
const planNames34={realm:'突破',book:'指定功法',sense:'锤炼神识',equip:'按战力整理法器',etch:'指定法宝淬炼'};
function disciplePlan34(h){let p=h?.plan34;return p&&p.round===(h.rounds||0)&&Object.prototype.hasOwnProperty.call(planNames34,p.kind)&&!h.fallen?p:null}
function planRoundRef34(h){return {i:h.i,round:h.rounds||0}}
function heroRef34(r){let h=G.people[r?.i];return h&&!h.fallen&&(h.rounds||0)===r.round?h:null}
function planEtchItem34(h,k){return k===10?h.sigil?.gem13:h.gear?.[k]}
function planTitle34(h,p=disciplePlan34(h)){
 if(!p)return '原自主策略';
 return p.kind==='realm'?level11(p.target)+'期':p.kind==='book'?books[p.target]+' · '+p.depth+'重':p.kind==='sense'?'神识 '+p.target+'/60':p.kind==='etch'?(p.name||'法器')+' · 剩余 '+Math.max(0,p.attempts||0)+' 批':planNames34[p.kind];
}
function planDone34(h,p){
 if(!p)return true;
 if(p.done)return true;
 if(p.kind==='realm')return step11(h)>=p.target;
 if(p.kind==='book')return (h.skills?.[p.target]||0)>=p.depth&&slot14(h,codex13[p.target]?.slot)===p.target;
 if(p.kind==='sense')return (h.sense19||0)>=p.target;
 if(p.kind==='etch')return !p.attempts&&!h.deep19;
 return false;
}
function planStatus34(h,p=disciplePlan34(h)){
 if(!p)return '未设置专项目标';
 if(p.paused)return '已暂停后续安排';
 if(h.deep19)return label19(h.deep19)+' · 余 '+Math.max(0,h.deep19.end-G.year)+' 年';
 if(planDone34(h,p))return p.doneReason||'目标已完成';
 if(h.bindPending13)return '已有本命预约 · 归峰后结契';
 if(injured(h))return '闭关疗伤 · 余 '+leftYears(h)+' 年';
 if(h.rolling)return '正在渡劫';
 if(h.line!=null||remotePatrolBusy23(h)||h.mode==='返村')return '等待出征归峰';
 if(puppetBusy14(h)||veinGuardBusy14(h)||h.pillJob22||h.mode==='做工'||h.mode==='赴工')return '等待现有事务完成';
 if(G.focus.includes(h.i))return '固定队员优先，解除固定队后执行';
 if(p.kind==='realm'){
  if(h.xp>=limit(h)&&h.sub<2){let req=subCost14(h);if((G.stoneWallet14?.[req.grade]||0)<req.qty||(req.grade===0&&!autoStoneAllowed29(req.qty)))return '待备 '+subCostText14(h)+'（不动晋升储备）'}
  if(block14(h))return block14(h);
  if(trialReady(h)&&(!G.opts.storm||G.safeStorm&&h.lv>=2))return '待掌门确认渡劫';
 }
 return p.reason||'等待合适时间安排';
}
function planReady34(h){return !!h&&canTakeTask14(h)&&free19(h)&&h.hp>1&&!h.path?.length&&h.mode!=='赴工'&&!G.focus.includes(h.i)&&!riftActive14&&!G.pendingRift17?.ids?.includes(h.i)&&G.pendingRift17?.i!==h.i}
function planCapacity34(h){
 let all=G.people.filter(v=>!v.fallen);
 if(all.filter(v=>v.deep19).length>=Math.max(1,Math.floor(all.length/3)))return false;
 // 后台各界也保留战斗人数：已有四人以上的同界合适修士至少留三人，不依赖当前视角。
 let here=all.filter(v=>(v.world||0)===(h.world||0)&&v.life?.policy!==1);
 if(here.length<4)return !here.some(v=>v!==h&&v.deep19?.plan34);
 let free=here.filter(v=>v!==h&&!v.deep19&&!injured(v)&&!v.rolling&&!v.bindPending13&&!veinGuardBusy14(v)&&!puppetBusy14(v)&&v.hp>1);
 return free.length>=3;
}
function planReserve34(){return Math.max(0,Math.min(3,G.reserve||0))}
function planBookDelta34(h,j,depth){
 let p={...h,skills:{...(h.skills||{}),[j]:depth}};
 set14(p,codex13[j].slot,j);
 return combatRating33(h,p)-combatRating33(h);
}
function planSenseDelta34(h,n){return combatRating33(h,{...h,sense19:n})-combatRating33(h)}
function planBestGear34(h){
 let list=(G.bag||[]).filter(e=>canWear(h,e)&&!e.lock&&!pending(e)&&!h.keep15?.[e.k]&&!h.off15?.[e.k]&&!h.gear?.[e.k]?.lock&&!h.gear?.[e.k]?.etch&&!pending(h.gear?.[e.k]));
 return list.map(e=>({e,d:gearRatingDelta33(h,e)})).filter(v=>v.d>0).sort((a,b)=>b.d-a.d||a.e.id-b.e.id)[0];
}
function planBestRelic34(h){
 if(h.sigil?.bound||h.bindPending13)return null;
 let options=catalog.filter(a=>a.k===school(h)&&(G.hoard[a.id]||privateAncientCount24(h,a.id)||h.ancient===a.id)&&!bindEligibility13(h,a.id,-1)).map(a=>({a,d:relicRatingDelta33(h,a.id)}));
 return options.filter(v=>v.d!=null&&v.d>0).sort((a,b)=>b.d-a.d||a.a.id-b.a.id)[0];
}
function planControlsGear34(h){return disciplePlan34(h)?.kind==='equip'}
function planKeepsGear34(h,k){let p=disciplePlan34(h);return !!p&&p.kind==='etch'&&!p.done&&p.target===k&&p.id===planEtchItem34(h,k)?.id}
function planFinish34(h,p,why='目标已完成'){
 if(p.done)return;
 p.done=true;p.doneReason=why;p.reason='';p.finish=G.year;
 chapter(h,'培养计划 · '+why+'（'+planTitle34(h,p)+'）');save();
}
function setDisciplePlan34(i,kind,target=0,depth=0,extra=null){
 let h=G.people[i];if(!h||h.fallen||h.deep19?.kind==='etch34')return note('请等当前淬炼结束，再安排后续计划');
 if(!Object.prototype.hasOwnProperty.call(planNames34,kind))return;
 let p={kind,target,round:h.rounds||0,start:G.year};
 if(kind==='realm'){if(!Number.isSafeInteger(target)||target<=step11(h)||target>35)return note('请选择更高且存在的境界')}
 if(kind==='sense'){if(![10,20,30,40,50,60].includes(target)||target<=(h.sense19||0))return note('神识已达到此目标')}
 if(kind==='book'){
  if(!available13(h,target)||![1,2,3,4,5].includes(depth)||depth<(h.skills?.[target]||0))return note('须选择本境已收录功法和有效重数');
  p.depth=depth;
  if(extra?.mentor){let m=heroRef34(extra.mentor);if(!trueMasterCan34(h,m)||trueMasterOf34(h)!==m||!masterBook34(h,m,target,depth))return note('师承或所授功法不符合条件');p.mentor=extra.mentor}
  if(extra?.ancestor){let a=ancestorEntry34(extra.ancestor);if(!a||!ancestorCan34(h,a,target))return note('未找到可研习的遗赠心得');p.ancestor=a.key}
 }
 if(kind==='etch'){
  if(!Number.isInteger(target)||target<0||target>10||![1,5,10].includes(depth))return;
  let e=planEtchItem34(h,target);if(!etchEligible34(h,e,target))return note('仅完好可用的灵宝及以上法器；请先处理锁定及待选词条');
  p.id=e.id;p.name=e.name;p.attempts=depth;
 }
 h.plan34=p;save(true);cultivationPlan34(i);note('培养目标已设置，恢复时间后安排');
}
function planPause34(i){
 let h=G.people[i],p=disciplePlan34(h);if(!p)return; p.paused=!p.paused;save(true);cultivationPlan34(i)
}
function planClear34(i){
 let h=G.people[i];if(!h||h.fallen)return;if(h.deep19?.kind==='etch34')return note('本次已开工淬炼不可撤回，暂停后续即可');
 delete h.plan34;save(true);cultivationPlan34(i);
}
function planStudy34(h,p){
 let j=p.target,a=codex13[j];
 if(!available13(h,j)){p.reason='境界或收录条件不足';return}
 if((h.skills?.[j]||0)>=p.depth){set14(h,a.slot,j);h.pins14??={};h.pins14[a.slot]=1;planFinish34(h,p);return}
 let m=p.mentor?heroRef34(p.mentor):null,anc=p.ancestor?ancestorEntry34(p.ancestor):null;
 if(p.mentor&&(!m||trueMasterOf34(h)!==m||!trueMasterCan34(h,m)||!masterBook34(h,m,j,(h.skills?.[j]||0)+1))){p.reason='师父已不符合传法条件 · 可修改计划';return}
 if(p.mentor&&(!planReady34(m)||!masterCapacity34(h,m)||remaining(m)<=2)){p.reason='师父正忙，等待其归峰';return}
 let useAncestor=!!anc&&!p.guidanceUsed&&ancestorCan34(h,anc,j);
 if(p.ancestor&&!p.guidanceUsed&&!useAncestor){p.reason='遗赠心得已不符合研习条件';return}
 // 2年指导优惠沿用已有 guide19；只在实际开工时付费，绝不即时提高功法重数。
 let guide=!!m||useAncestor,shadow=guide?{...h,guide19:j}:h;
 let n=studyYears19(shadow,j),cost=bookStudyCost14(h,j),fee=useAncestor?5:0,ins=useAncestor?2:0;
 if(remaining(h)<=n+4){p.reason='余寿不足以安全完成；请先延寿';return}
 if(G.scroll<cost+fee+10*planReserve34()||G.insight<ins){p.reason='待备典籍 '+(cost+fee)+' / 参悟 '+ins+'（保留经营储备）';return}
 if(guide)h.guide19=j;
 G.scroll-=cost+fee;G.insight-=ins;
 if(m){start19(m,'teach34',2,j,false,true);m.deep19.plan34=true; m.deep19.student34=planRoundRef34(h);chapter(m,'亲授《'+books[j]+'》予'+names(h.i)+' · 两年教习')}
 start19(h,'book',n,j,true,true);h.deep19.plan34=true;
 if(m){h.deep19.mentor34=planRoundRef34(m);h.deep19.mentorName34=names(m.i)}
 if(useAncestor){h.deep19.ancestor34=anc.key;p.guidanceUsed=true;h.ancestorUse34??={};h.ancestorUse34[anc.key+':'+j]=h.rounds||0}
 p.reason='';save(true);
}
function etchEligible34(h,e,k){
 return !!e&&Number.isInteger(e.id)&&e.q>=4&&!e.lock&&!pending(e)&&!(e.pins?.length===5&&e.pins.every(Boolean))&&(k===10?!!h.sigil?.bound&&h.sigil.dur>0&&isUnique22(h.ancient):canWear(h,e)&&!h.off15?.[k]);
}
function planEtchReady34(h,p){
 let e=planEtchItem34(h,p.target);
 if(!e||e.id!==p.id){planFinish34(h,p,'目标法宝已更换 · 停止');return}
 if(!etchEligible34(h,e,p.target)){p.reason='法宝被锁、停用、待选或破损';return}
 let grade=rankRegion27(h.world||0)?.grade??0;
 if(grade<1){p.reason='本界晋升山门后可淬炼';return}
 let n=grade>=4?10:5,fee=etchCost(e)*n,res=planReserve34();
 if(G.quench<fee+2*res||G.core<n+res||G.jade<1+res){p.reason='待备淬砂 '+fee+'、妖核 '+n+'、灵髓 1（保留经营储备）';return}
 if(remaining(h)<=6){p.reason='余寿不足，请先延寿';return}
 G.quench-=fee;G.core-=n;
 // RNG 与手动淬炼一致，锁定词条原样保存。候选在开工确定并存档，重载不能重抽。
 let choices=Array.from({length:n},()=>Array.from({length:5},(_,j)=>e.pins?.[j]?{...e.etch[j]}:roll11(e)));
 start19(h,'etch34',2,p.target,false,true);h.deep19.plan34=true;h.deep19.target34={id:e.id,candidates:choices};
 p.attempts--;p.reason='';save(true);
}
function planEtchComplete34(h,d){
 let e=planEtchItem34(h,d.j),target=d.target34;
 if(!target||e?.id!==target.id||!etchEligible34(h,e,d.j)){chapter(h,'淬炼已结束，法宝状态改变，原词条保留');return}
 let a=target.candidates||[],soul=d.j===10,best=null,delta=0;
 for(let v of a){let n=etchRating33(h,e,v,soul);if(n>delta){best=v;delta=n}}
 if(best&&G.jade>=1+planReserve34()){
  G.jade--;e.etch=best;h.hp=Math.min(hpmax(h),h.hp);
  chapter(h,'目标淬炼 · '+e.name+' '+ratingDeltaText33(delta)+'，消耗灵髓1');
 }else chapter(h,'目标淬炼 · 未保存（无正战力提升或灵髓储备不足），原词条保留');
 let p=disciplePlan34(h);if(p?.kind==='etch'&&p.id===target.id&&!p.attempts)planFinish34(h,p,'指定批次已全部完成');
}
function runPlan34(h){
 let p=disciplePlan34(h);if(!p)return false;
 if(p.paused)return true;
 if(planDone34(h,p)){if(!h.deep19)planFinish34(h,p);return true}
 if(!planReady34(h)||G.year<(h.after19||0)){return true}
 if(p.kind==='equip'){
  let x=planBestGear34(h);if(!x){p.reason='暂无法器能够提升战力 · 继续留意';return true}
  let before=combatRating33(h);swap(h,G.bag.indexOf(x.e));chapter(h,'培养计划 · 装入'+x.e.name+' '+ratingDeltaText33(combatRating33(h)-before));p.reason='';h.after19=G.year+1;save(true);return true
 }
 if(p.kind==='realm'){
  if(h.xp>=limit(h)){
   if(h.sub<2&&!block14(h)){gain(h,0);p.reason='修为已圆满，待实际灵石支付';return true}
   if(trialReady(h)&&G.opts.storm&&(!G.safeStorm||h.lv<2))rollTrial(h);
   p.reason=block14(h)||'圆满后等待渡劫或飞升';return true
  }
 }
 if(!planCapacity34(h)){p.reason='保留同界战斗队员或闭关名额';return true}
 if(p.kind==='realm'){if(remaining(h)<=14){p.reason='余寿不足，请先延寿';return true}start19(h,'qi',10,0,false,true);h.deep19.plan34=true;p.reason='';save(true)}
 if(p.kind==='book')planStudy34(h,p);
 if(p.kind==='sense'){
  if(remaining(h)<=9){p.reason='余寿不足，请先延寿';return true}
  start19(h,'sense',5,0,false,true);h.deep19.plan34=true;p.reason='';save(true);
 }
 if(p.kind==='etch')planEtchReady34(h,p);
 return true
}
function planProfile34(h){let p=disciplePlan34(h);return card('<b>培养目标 · '+planTitle34(h,p)+'</b>'+para(planStatus34(h,p))+group(btn('培养计划','cultivationPlan34('+h.i+')',true)+btn('真传师承','masterHall34('+h.i+')')))}
function cultivationPlan34(i=-1){
 let living=G.people.filter(h=>!h.fallen),h=G.people[i];
 if(!h||h.fallen){
  return panel('弟子培养总览',card(para('未设置目标的弟子沿用原自主闭关、分宝；已确认的计划在空闲时消耗真实材料、按实际年份开工。永久本命不自动决定。')+group(btn('总览培养建议','planAdvice34()',true)+btn('祖师堂','ancestralHall34()')))+living.map(v=>card('<b>'+names(v.i)+' · '+stage(v)+'</b>'+para('战力 '+ratingNum33(combatRating33(v))+' · '+planTitle34(v)) +para(planStatus34(v))+btn('安排','cultivationPlan34('+v.i+')',true))).join('')+btn('宗门事务','hub()'));
 }
 let p=disciplePlan34(h),r=step11(h),sense=h.sense19||0,relic=planBestRelic34(h),gear=planBestGear34(h);
 let targets=[r+1,Math.min(35,h.lv*3+2),Math.min(35,(h.lv+1)*3+2),14,26,35].filter((x,j,a)=>x>r&&x<=35&&a.indexOf(x)===j);
 return panel(names(i)+' · 培养计划',card(ratingLine33(h)+para(planTitle34(h,p)+' · '+planStatus34(h,p))+group(p?btn(p.paused?'继续计划':'暂停计划','planPause34('+i+')')+btn('恢复原自主策略','planClear34('+i+')'):'')+group(btn('返回总览','cultivationPlan34()')+btn('个人详情','profile('+i+',1)')))+
 card('<b>指定突破目标</b>'+para('当前 '+stage(h)+' · '+h.xp+'/'+limit(h)+'，'+(h.sub<2?'下一小境须 '+subCostText14(h):trialInfo(h)))+para('每次潜修10年；保留晋升所需灵石，渡劫按原安全设置确认，飞升及太初露仍由掌门亲自处理。')+group(targets.map(n=>btn('目标 '+level11(n)+'期','setDisciplePlan34('+i+',\'realm\','+n+')')).join(''))+
 (block14(h)||trialReady(h)?group(btn('前往处理突破','destiny('+i+')',true)):''))+
 card('<b>指定功法与神识</b>'+para('按实际学习时间、典籍成本精研；不即时发放熟练度。')+group(btn('选择功法和目标重数','planBookSelect34('+i+')',true)+btn('师徒授法','masterHall34('+i+')'))+para('当前神识 '+sense+'/60，锤炼每5年+10。')+group([20,40,60].filter(n=>n>sense).map(n=>btn('目标 '+n+' · '+ratingDeltaText33(planSenseDelta34(h,n)),'setDisciplePlan34('+i+',\'sense\','+n+')')).join('')))+
 card('<b>法宝培养</b>'+(gear?para(gear.e.name+' 为目前最优替换：'+ratingDeltaTag33(gear.d)):para('当前未发现合阶且能提升战力的储物法器'))+btn('按战力自动整理 · 一年一件','setDisciplePlan34('+i+',\'equip\')',true)+para('指定已装法器 · 每批实际闭关2年，本界山门5连、仙宗10连；仅保留战力正增长的组，材料开工时扣除。')+group(btn('选择淬炼目标','planEtchSelect34('+i+')')))+
 card('<b>本命候选 · 由掌门永久确认</b>'+(relic?para(relic.a.name+' · '+ratingDeltaTag33(relic.d))+btn('查看并确认契约','bindAsk13('+i+','+relic.a.id+')',true):para(h.sigil?.bound?'已有永久本命':h.bindPending13?'已有预约':'暂无符合条件的本命推荐'))+btn('本命详情 / 自铸','shrine('+i+')'))+
 group(btn('培养建议总览','planAdvice34()')+btn('祖师堂','ancestralHall34('+i+')')))
}
function planAdvice34(p=0){
 let rows=G.people.filter(h=>!h.fallen);p=Math.min(Math.max(0,Number.isInteger(p)?p:0),Math.max(0,Math.ceil(rows.length/8)-1));
 return panel('掌门 · 批量培养建议',para('所有估值使用当前真实战力、实际已持有的候选；同一件宝物可能适合多名弟子，确认时实时核验库存，不会重复绑定。')+group(btn('培养计划总览','cultivationPlan34()',true)+btn('祖师堂','ancestralHall34()'))+rows.slice(p*8,p*8+8).map(h=>{
  let a=planBestRelic34(h),e=planBestGear34(h),s=h.sense19||0;
  return card('<b>'+names(h.i)+' · '+stage(h)+'</b>'+para('战力 '+ratingNum33(combatRating33(h))+' · '+planStatus34(h))+
   (a?para('本命建议 '+a.a.name+' · '+ratingDeltaTag33(a.d))+btn('核验本命契约','bindAsk13('+h.i+','+a.a.id+')',true):'')+
   (e?para('法器建议 '+e.e.name+' · '+ratingDeltaTag33(e.d))+btn('预约按战力整理','setDisciplePlan34('+h.i+',\'equip\')',true):'')+
   (s<60?para('下一次神识锤炼5年 · '+ratingDeltaTag33(planSenseDelta34(h,Math.min(60,s+10)))):'')+btn('设置其他目标','cultivationPlan34('+h.i+')'))
 }).join('')+group(p>0?btn('上一页','planAdvice34('+(p-1)+')'):'')+group((p+1)*8<rows.length?btn('下一页','planAdvice34('+(p+1)+')'):'')+para('第 '+(p+1)+' / '+Math.max(1,Math.ceil(rows.length/8))+' 页'))
}
function planBookSelect34(i,p=0,slot=-1){
 let h=G.people[i];if(!h||h.fallen)return cultivationPlan34();
 let list=codex13.filter(a=>available13(h,a.id)&&(slot<0||a.slot===slot)).sort((a,b)=>b.rank-a.rank||a.id-b.id);p=Math.min(Math.max(0,p),Math.max(0,Math.ceil(list.length/12)-1));
 panel('指定功法 · '+names(i),group(btn('全部','planBookSelect34('+i+',0,-1)',slot<0)+roles14.map((s,k)=>btn(s,'planBookSelect34('+i+',0,'+k+')',slot===k)).join(''))+
 list.slice(p*12,p*12+12).map(a=>{
  let l=h.skills?.[a.id]||0;
  return card('<b>'+a.title+' · '+level11(a.rank)+'期</b>'+para('已学 '+l+'重 · '+roles14[a.slot])+
   (l<5?para('下一重 '+bookStudyCost14(h,a.id)+'典籍 / '+studyYears19(h,a.id)+'年 · '+ratingDeltaTag33(planBookDelta34(h,a.id,l+1))):para('已圆满；可直接指定使用此卷'))+
   group([...new Set([Math.max(1,Math.min(5,l+1)),5])].map(n=>btn('目标 '+n+'重 · '+ratingDeltaText33(planBookDelta34(h,a.id,n)),'setDisciplePlan34('+i+',\'book\','+a.id+','+n+')')).join('')))
 }).join('')+group(btn('上一页','planBookSelect34('+i+','+Math.max(0,p-1)+','+slot+')')+btn('下一页','planBookSelect34('+i+','+Math.min(Math.max(0,Math.ceil(list.length/12)-1),p+1)+','+slot+')'))+para('第 '+(p+1)+' / '+Math.max(1,Math.ceil(list.length/12))+' 页')+btn('返回','cultivationPlan34('+i+')'))
}
function planEtchSelect34(i){
 let h=G.people[i];if(!h||h.fallen)return cultivationPlan34();
 // 本命器胚须由原本命淬炼页初始化，不在建议预览中产生物品。
 let rows=[...Array(11).keys()].map(k=>({k,e:planEtchItem34(h,k)})).filter(v=>etchEligible34(h,v.e,v.k));
 return panel('指定法宝淬炼 · '+names(i),para('实际候选战力决定是否保存，淬炼前不能预知随机收益。每批2年，5/10次同手动概率、费用；失败不退材料。仅完好合阶且未锁定的法宝。')+
 rows.map(({k,e})=>card('<b>'+e.name+'</b>'+para('当前淬炼 '+ratingDeltaTag33(currentEtchRating33(h,e,k===10)))+group([1,5,10].map(n=>btn('预约 '+n+' 批','setDisciplePlan34('+i+',\'etch\','+k+','+n+')')).join('')))).join('')+
 (h.sigil?.bound&&isUnique22(h.ancient)&&!h.sigil.gem13?btn('先开启本命淬炼','polishSoul13('+i+')'):'')+btn('返回','cultivationPlan34('+i+')'))
}

// 真传师承独立于日常百业师傅；双方均绑定当前世代。
function trueMasterOf34(h){let r=h?.master34;return h&&r?.studentRound===(h.rounds||0)?heroRef34(r):null}
function trueMasterCount34(m,h){return G.people.filter(v=>v!==h&&!v.fallen&&trueMasterOf34(v)===m).length}
function trueMasterCan34(h,m){return !!h&&!!m&&h!==m&&!h.fallen&&!m.fallen&&(h.world||0)===(m.world||0)&&step11(m)>step11(h)&&remaining(m)>2&&trueMasterCount34(m,h)<3}
function masterBook34(h,m,id,depth){return available13(h,id)&&available13(m,id)&&(m.skills?.[id]||0)>=depth&&depth>(h.skills?.[id]||0)}
function trueMasterSet34(i,j){
 let h=G.people[i],m=G.people[j];if(!h||h.fallen)return;
 if(j===-1){delete h.master34;save(true);masterHall34(i);return}
 if(!trueMasterCan34(h,m))return note('真传师父须同界、境界更高且未收满三徒');
 h.master34={...planRoundRef34(m),studentRound:h.rounds||0,year:G.year};
 chapter(h,'拜'+names(m.i)+'为真传师父');chapter(m,'收'+names(h.i)+'为真传弟子');save(true);masterHall34(i);
}
function masterPlan34(i,id,n){
 let h=G.people[i],m=trueMasterOf34(h);
 if(!trueMasterCan34(h,m)||!masterBook34(h,m,id,n))return note('师承或所修功法已变化');
 setDisciplePlan34(i,'book',id,n,{mentor:planRoundRef34(m)});
}
function masterCapacity34(h,m){
 let all=G.people.filter(v=>!v.fallen),here=all.filter(v=>(v.world||0)===(h.world||0)&&v.life?.policy!==1);
 if(all.filter(v=>v.deep19).length+2>Math.max(2,Math.floor(all.length/3)))return false;
 if(here.length>=4&&here.filter(v=>v!==h&&v!==m&&!v.deep19&&!injured(v)&&!v.rolling&&!v.bindPending13&&!veinGuardBusy14(v)&&!puppetBusy14(v)&&v.hp>1).length<3)return false;
 return true
}
function masterHall34(i=-1){
 let h=G.people[i];if(!h||h.fallen)return cultivationPlan34();let m=trueMasterOf34(h),valid=trueMasterCan34(h,m);
 let list=G.people.filter(v=>trueMasterCan34(h,v));
 let students=G.people.filter(v=>trueMasterOf34(v)===h&&!v.fallen);
 let rows=valid?codex13.filter(a=>available13(h,a.id)&&available13(m,a.id)&&((m.skills?.[a.id]||0)>(h.skills?.[a.id]||0))).sort((a,b)=>b.rank-a.rank||a.id-b.id):[];
 panel('真传师承 · '+names(i),
 card('<b>同界真传 · '+(m?names(m.i)+' · '+stage(m):'未拜师')+'</b>'+para('此师承与百业日常指导独立。每位师父最多3名在世真传；师父必须真正高于弟子境界并掌握所授功法。两人均空闲时开工、师父实际闭关2年指导，弟子仍需真实学习、支付典籍；世代变化后不能冒用旧师承。')+para(m?(valid?'师承有效':'师承暂不符合资格（飞升界域、境界等改变）'):'尚无真传师父')+(m?btn('解除真传师承','trueMasterSet34('+i+',-1)'):'')+para('亲传弟子 '+students.length+'/3 · '+(students.map(v=>names(v.i)).join('、')||'暂无')))+
 card('<b>选择真传师父</b>'+list.map(v=>btn(names(v.i)+' · '+stage(v)+' · 真传 '+trueMasterCount34(v,h)+'/3','trueMasterSet34('+i+','+v.i+')',v===m)).join('')+(list.length?'':para('没有合适同界修士'))) +
 (valid?card('<b>师父实际修成的合阶功法</b>'+rows.slice(0,30).map(a=>{let n=(h.skills?.[a.id]||0)+1;return para(a.title+' · 师父 '+m.skills[a.id]+'重 · 弟子 '+(n-1)+'重')+btn('传至 '+n+'重 · '+ratingDeltaText33(planBookDelta34(h,a.id,n)),'masterPlan34('+i+','+a.id+','+n+')',true)}).join('')+(rows.length?'':para('暂无高于徒弟掌握程度的合阶功法'))):'')+
 group(btn('培养计划','cultivationPlan34('+i+')',true)+btn('祖师堂','ancestralHall34('+i+')')))
}
// 死亡时只归档已真正学成的合阶功法心得、名号和遗物信息。
// 不复制装备、本命、货币、熟练度、血脉或修为。
function legacyRecord34(h,cause){
 if(h?.i==null||h.ancestorRound34===(h.rounds||0))return;
 h.ancestorRound34=h.rounds||0;
 let keys=Object.entries(h.skills||{}).map(([j,l])=>({j:Number(j),l:Number(l)})).filter(v=>codex13[v.j]&&v.l>=3&&codex13[v.j].rank<=step11(h)).sort((a,b)=>b.l-a.l||codex13[b.j].rank-codex13[a.j].rank);
 let a={key:h.i+':'+(h.rounds||0),name:names(h.i),rank:step11(h),world:h.world||0,age:h.bio.age,year:G.year,cause,books:keys,bond:h.sigil?.bound?h.sigil.name:null,items:(h.gear||[]).filter(Boolean).map(e=>e.name),students:G.people.filter(v=>!v.fallen&&v.master34?.studentRound===(v.rounds||0)&&v.master34?.i===h.i&&v.master34?.round===(h.rounds||0)).map(v=>names(v.i))};
 G.ancestral34??=[];G.ancestral34.unshift(a);G.ancestral34=G.ancestral34.slice(0,160);
}
function ancestorEntry34(key){return (G.ancestral34||[]).find(a=>a.key===key)}
function ancestorCan34(h,a,j){return !!a&&available13(h,j)&&(h.skills?.[j]||0)<5&&a.books?.some(v=>v.j===j&&v.l>(h.skills?.[j]||0))&&h.ancestorUse34?.[a.key+':'+j]!== (h.rounds||0)}
function ancestorPlan34(i,key,j){
 let h=G.people[i],a=ancestorEntry34(key);if(!h||h.fallen||!ancestorCan34(h,a,j))return note('遗赠心得或修士条件不符合');
 setDisciplePlan34(i,'book',j,(h.skills?.[j]||0)+1,{ancestor:key});
}
function ancestralHall34(i=-1,p=0){
 let h=G.people[i];if(!h||h.fallen)h=G.people[focusId]&&!G.people[focusId].fallen?G.people[focusId]:G.people.find(v=>!v.fallen);
 let rows=G.ancestral34||[];p=Math.max(0,Math.min(Math.ceil(rows.length/8)-1,p));
 return panel('祖师堂 · 历代传承',card(para('从本版起实际坐化或陨落时留下真实生平、名号、所学合阶功法与遗物信息。只存信息，不复制任何法宝和灵石。每世弟子可研习同一祖师同一卷心得一次；实际开工另付5典籍2参悟，加原学习费用，缩短2年，仍须出关才增长重数。')+
 (h?para('研习人 '+names(h.i)+' · '+stage(h))+group(G.people.filter(v=>!v.fallen).map(v=>btn(names(v.i),'ancestralHall34('+v.i+','+p+')',v===h)).join('')):'')+
 group(btn('培养计划总览','cultivationPlan34()',true)+btn('实际遗物 / 江湖恩怨','ledger16()')))+
 rows.slice(p*8,p*8+8).map(a=>card('<b>'+a.name+' · '+level11(a.rank)+'期</b>'+para('第 '+a.year+' 年 · '+a.age+' 岁 · '+a.cause+' · '+planes[a.world])+
 (a.bond?para('生前本命 '+a.bond+'（仅记载）'):'')+(a.students?.length?para('曾收真传 '+a.students.join('、')):'')+(a.items?.length?para('生前储物袋 '+a.items.join('、')):'')+
 (a.books?.length?a.books.map(v=>para(books[v.j]+' · '+v.l+'重')+(h&&ancestorCan34(h,a,v.j)?btn('研习此心得 · '+ratingDeltaText33(planBookDelta34(h,v.j,(h.skills?.[v.j]||0)+1)),'ancestorPlan34('+h.i+',\''+a.key+'\','+v.j+')',true):'')).join(''):para('生前无三重及以上的合阶功法心得')))).join('')+
 (!rows.length?card('尚无本版新增的祖师记录，修士自然寿终或陨落后方入册。'):'')+ ((G.teachings34||[]).length?card('<b>历代真传纪事</b>'+(G.teachings34||[]).slice(0,12).map(v=>para('第 '+v.year+' 年 · '+(v.mentorName||'师父')+' → '+(v.studentName||'弟子')+' · 《'+books[v.book]+'》'+v.level+'重')).join('')):'')+
 group(btn('上一页','ancestralHall34('+(h?.i??-1)+','+Math.max(0,p-1)+')')+btn('下一页','ancestralHall34('+(h?.i??-1)+','+Math.min(Math.max(0,Math.ceil(rows.length/8)-1),p+1)+')')))
}
function recordPlanLesson34(h,d){
 if(d.mentor34){let m=heroRef34(d.mentor34);chapter(h,'真传出关 · '+(m?names(m.i):d.mentorName34||'昔日师父')+'所授《'+books[d.j]+'》已实际学成 '+h.skills[d.j]+'重');G.teachings34??=[];G.teachings34.unshift({year:G.year,student:planRoundRef34(h),studentName:names(h.i),mentor:d.mentor34,mentorName:d.mentorName34||'昔日师父',book:d.j,level:h.skills[d.j]});G.teachings34.length=Math.min(120,G.teachings34.length)}
 if(d.ancestor34){let a=ancestorEntry34(d.ancestor34);chapter(h,'祖师心得 · '+(a?.name||'昔日祖师')+'《'+books[d.j]+'》已实际学成 '+h.skills[d.j]+'重')}
}
