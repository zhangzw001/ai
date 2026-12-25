// 丹药：统一配方、冷却、实际消耗和策略。保留旧档 0~3 号丹药。
const pillRecipes21=[
 {herb:7,core:0,lv:0,cd:36,desc:'增进当前境界修为，随境界按修为需求适度提升（基础35起），不会跳过小境界灵石、渡劫、灵根或太初露要求。每6年最多一枚。'},
 {herb:10,core:1,lv:0,cd:18,desc:'立即恢复35%气血；前5枚有效服用者各增12点基础气血（永久，仍受境界上限）。普通渡劫伤势缩短1~4年。秘境重伤闭关不可加速。每3年最多一枚。'},
 {herb:14,core:2,lv:0,cd:0,desc:'实际引动渡劫时自动消耗一枚，雷劫成功率+12个百分点（最高97%）。不能用于提前突破或跳过结婴、机缘判定。'},
 {herb:5,core:0,lv:0,cd:0,desc:'捕捉灵兽：普通消耗1枚，妖王消耗2枚，须有对应足迹。'},
 {herb:9,core:1,lv:0,cd:15,desc:'恢复48%法力、8%气血；法力不足时优先在同境战斗中使用；秘境同境战每人最多一次回元/凝神。每2.5年最多一枚。'},
 {herb:11,core:1,lv:1,cd:15,desc:'恢复52%神识、12%法力；神识不足时优先在同境战斗中使用；秘境同境战每人最多一次回元/凝神。每2.5年最多一枚。'},
 {herb:15,core:2,lv:1,cd:36,desc:'恢复12%气血，12秒内同大境界巡山/妖王战防御+8基础值，不叠加、跨大境无效。每6年最多一枚。'},
 {herb:16,core:2,lv:2,cd:36,desc:'12秒内，巡山/妖王战同大境界且满足小境界命中资格时，实际伤害+8%，不叠加、跨大境无效。每6年最多一枚。'}
];
function ensurePills21(){
 G.pills??=[];for(let i=0;i<pillRecipes21.length;i++)if(!Number.isFinite(G.pills[i])||G.pills[i]<0)G.pills[i]=0;
 G.pillGrade22??=[];for(let j=0;j<pillRecipes21.length;j++){let row=G.pillGrade22[j]||[0,0];let hi=Math.min(G.pills[j],Math.max(0,Math.floor(Number(row[1])||0))),mid=Math.min(G.pills[j]-hi,Math.max(0,Math.floor(Number(row[0])||0)));G.pillGrade22[j]=[mid,hi]}
 G.pillStats21??=[];for(let i=0;i<pillRecipes21.length;i++)G.pillStats21[i]??=0;
}
// Total stock stays compatible with old saves and rewards; grade counters are a subset of totals.
function pillPotency22(j){ensurePills21();let row=G.pillGrade22[j];return row[1]>0?1.25:row[0]>0?1.12:1}
function addPill22(j,n,q=0){ensurePills21();G.pills[j]+=n;if(j!==2&&j!==3&&q>=3)G.pillGrade22[j][q>=4?1:0]+=n}
function consumePill22(j,n=1){ensurePills21();if(G.pills[j]<n)return 0;let scale=pillPotency22(j),row=G.pillGrade22[j];for(let i=1;i>=0&&n>0;i--){let k=Math.min(n,row[i]);row[i]-=k;n-=k;G.pills[j]-=k}G.pills[j]-=n;return scale}
function pillStockText22(j){ensurePills21();let [mid,hi]=G.pillGrade22[j];return '普通 '+(G.pills[j]-mid-hi)+' · 上品 '+mid+' · 极品 '+hi}
function pillName21(j){return pills[j]||'丹药'}
function pillDesc21(j){return pillRecipes21[j]?.desc||''}
function pillRecipeOpen21(j){let r=pillRecipes21[j];return !!r&&G.people.some(h=>!h.fallen&&h.lv>=r.lv)}
function pillCost21(j){let r=pillRecipes21[j];return r?Math.max(2,r.herb-(G.peaks17?.[1]||1)):Infinity}
function pillCooldownLeft21(h,j){return Math.max(0,(h.pillCD21?.[j]||0)-G.time,(j===0?(h.drink||0)-G.time:0))}
function pillBuffOn21(h,j){let b=h.pillBuff21?.[j];return !!b&&b.lv===h.lv&&b.rounds===(h.rounds||0)&&b.until>G.time&&!h.fallen&&h.hp>0&&!injured(h)}
function pillAttack21(h,f){return h.lv===f.enemyLv&&strikeOK(h,f)&&pillBuffOn21(h,7)?1+.08*(h.pillBuff21[7].scale||1):1}
function pillGuard21(h,f){return h.lv===f.enemyLv&&pillBuffOn21(h,6)?8*(h.pillBuff21[6].scale||1):0}
function pillStatus21(h){let t=[];for(let j of [6,7])if(pillBuffOn21(h,j))t.push(pills[j]+' '+Math.ceil(h.pillBuff21[j].until-G.time)+'秒');return t.join(' · ')}
function pillTrialBonus21(){return (G.pills?.[2]||0)>0?12:0}
function countPill21(j,n=1){ensurePills21();G.pillStats21[j]=(G.pillStats21[j]||0)+n}
function pillRestore21(h,key,max,frac){h[key]=Math.min(max,Math.max(0,Number(h[key])||0)+Math.ceil(max*frac))}
function pillReason21(h,j,woundOnly=false){
 if(!h||h.fallen||h.hp<=0)return '此人不能服丹';
 let r=pillRecipes21[j];if(!r||j===2||j===3)return '此丹用于渡劫或捕兽，不可直接服用';
 if(h.lv<r.lv)return '此丹须'+realm[r.lv]+'境以上';
 if(!(G.pills[j]>0))return '暂无此丹，请先炼制';
 // 秘境重伤必须完整闭关，不允许任何丹药或复活效果缩短。
 if(h.riftRecovery14)return '秘境重伤必须闭关至期满，不能以丹药立即恢复';
 if(pillCooldownLeft21(h,j)>0)return '药力尚未化尽 · '+Math.ceil(pillCooldownLeft21(h,j))+'秒后可再服';
 if(h.rolling||h.deep19||puppetBusy14(h)||h.pillJob22)return '渡劫、闭关或主持炼制中不可服用';
 if(woundOnly&&!injured(h))return '当前没有需要疗养的伤势';
 if(injured(h))return j===1?'':'养伤时只能用血菩丹';
 if(j===0&&(h.line!=null||h.xp>=limit(h)))return '战斗中或修为圆满，无需服用此丹';
 if(j===1&&h.hp>=hpmax(h)&&(h.tonic||0)>=5)return '气血已满且淬体上限已满';
 if(j===4&&h.mp>=maxi15(h)&&h.hp>=hpmax(h))return '法力气血已满';
 if(j===5&&h.sp>=mind15(h)&&h.mp>=maxi15(h))return '神识法力已满';
 if((j===6||j===7)&&pillBuffOn21(h,j))return '相同丹药效果尚在持续';
 return '';
}
function usePill21(i,j,auto=false,woundOnly=false){
 let h=G.people[i];ensurePills21();let reason=pillReason21(h,j,woundOnly);if(reason){if(!auto)note(reason);return false}
 let oldHp=h.hp,oldMp=h.mp||0,oldSp=h.sp||0;
 let potency=consumePill22(j);countPill21(j);(h.pillCD21??={})[j]=G.time+pillRecipes21[j].cd;
 let info='';
 if(j===0){let n=Math.min(50+24*h.lv,Math.max(35,Math.round(limit(h)*.06)));info='修为 +'+gain(h,Math.round(n*potency));h.drink=G.time+pillRecipes21[j].cd}
 if(j===1){
  if(injured(h)){let years=Math.min(4,1+Math.floor(h.lv/3));let old=h.restUntil;h.restUntil=Math.max(G.time,h.restUntil-6*years);info='疗养减少 '+Math.ceil((old-h.restUntil)/6)+' 年';if(!injured(h))healStorm(h)}
  else{let old=h.tonic||0;if(old<5)h.tonic=old+1;pillRestore21(h,'hp',hpmax(h),.35*potency);info=(old<5?'淬体+12基础气血 · ':'')+'恢复气血 '+pretty13(h.hp-oldHp)}
 }
 if(j===4){pillRestore21(h,'mp',maxi15(h),.48*potency);pillRestore21(h,'hp',hpmax(h),.08*potency);info='法力 +'+Math.round(h.mp-oldMp)+' · 气血 +'+pretty13(h.hp-oldHp)}
 if(j===5){pillRestore21(h,'sp',mind15(h),.52*potency);pillRestore21(h,'mp',maxi15(h),.12*potency);info='神识 +'+Math.round(h.sp-oldSp)+' · 法力 +'+Math.round(h.mp-oldMp)}
 if(j===6||j===7){(h.pillBuff21??={})[j]={until:G.time+12,lv:h.lv,rounds:h.rounds||0,scale:potency};if(j===6)pillRestore21(h,'hp',hpmax(h),.12*potency);info=j===6?'同境防御 +'+(8*potency).toFixed(1)+' · 持续12秒':'同境伤害 +'+(8*potency).toFixed(1)+'% · 持续12秒'}
 h.pillNext21=G.time+3.1;
 log(names(i)+(auto?' 自主服用 ':' 服用 ')+pills[j]+' · '+info);
 if(h.line!=null&&!injured(h))effect(h,pills[j],j===1?'#8bffb6':j===4?'#9bd9ff':j===5?'#d7b1ff':'#ffd88c');
 save();if(!auto)note(names(i)+' · '+pills[j]+' · '+info);return true;
}
function autoPillCare21(h){if(remotePatrolBusy23(h)&&patrolContext23===null)return false;
 if(!G.opts.food||h.fallen||h.hp<=0||h.riftRecovery14||h.rolling||h.deep19||puppetBusy14(h)||h.mode==='炼丹备药'||G.time<(h.pillNext21||0))return false;
 // 普通渡劫伤势可按冷却自动疗养；秘境伤势不进入此分支。
 if(injured(h))return usePill21(h.i,1,true,true);
 let f=h.line!=null?G.fronts?.[h.line]:null;
 if(f){
  // 只为同大境界有效参战者使用战斗丹药，避免把丹药浪费在必败的越境战斗。
  if(f.phase!=='交战'||h.lv!==f.enemyLv||!strikeOK(h,f))return false;
  if(h.hp<hpmax(h)*.44&&usePill21(h.i,1,true))return true;
  if(h.mp<maxi15(h)*.24&&usePill21(h.i,4,true))return true;
  if(h.sp<mind15(h)*.32&&usePill21(h.i,5,true))return true;
  if(f.type===2&&(h.strike||0)<=4){if(h.hp<hpmax(h)*.8&&usePill21(h.i,6,true))return true;if(usePill21(h.i,7,true))return true}
  return false;
 }
 if(h.mode==='做工')return false;
 if(h.hp<hpmax(h)*.50&&usePill21(h.i,1,true))return true;
 // 未圆满才用，优先留给至少有明显修为缺口的修士。
 if(h.mode!=='返村'&&h.xp<limit(h)*.80&&usePill21(h.i,0,true))return true;
 return false;
}
function pillGoals21(){
 let alive=G.people.filter(h=>!h.fallen),n=alive.length,ready=alive.filter(h=>!h.rolling&&!injured(h)&&h.sub===2&&h.xp>=limit(h)*.8&&!sealed(h)).length;
 return [Math.max(4,Math.ceil(n*.75)),Math.max(3,Math.ceil(n*.5)),Math.max(2,Math.min(n+1,ready+2)),Math.max(2,Math.min(10,(G.tracks||[]).filter(v=>v>0).length+2)),Math.max(3,Math.ceil(n*.5)),Math.max(2,Math.ceil(n*.4)),Math.max(2,Math.ceil(n*.25)),Math.max(2,Math.ceil(n*.25))];
}
function autoCraftPill21(h){
 ensurePills21();let goals=pillGoals21(),cursor=G.pillCraftCursor21||0,list=pillRecipes21.map((r,j)=>j).filter(j=>pillRecipeOpen21(j)&&G.pills[j]<goals[j]).sort((a,b)=>(G.pills[2]===0&&G.people.some(h=>trialReady(h))?(a===2?-1:0)-(b===2?-1:0):0)||G.pills[a]/goals[a]-G.pills[b]/goals[b]||((a-cursor+8)%8)-((b-cursor+8)%8));
 for(let j of list)if(mix(h,j,true)){G.pillCraftCursor21=(j+1)%8;return true}
 return false;
}
// Rarely chosen 炼丹职业 must not starve the shop/medicine system. Ask an idle peak disciple
// to make one paid batch, with a sect-wide period, bounded stock targets, and material reserves.
function pillWorkers22(j){return G.people.filter(h=>free19(h)&&!h.bindPending13&&!h.path.length&&h.mode!=='做工'&&h.mode!=='炼丹备药'&&h.mode!=='候队'&&!trialReady(h)&&!G.focus.includes(h.i)&&h.lv>=pillRecipes21[j].lv&&remaining(h)>1).sort((a,b)=>Number(b.i===G.staff[1])-Number(a.i===G.staff[1])||Number(b.bio.trade===1)-Number(a.bio.trade===1)||(b.life.xp[1]||0)-(a.life.xp[1]||0))}
function pillJobText22(j){let jobs=G.people.filter(h=>!h.fallen&&h.pillJob22?.j===j);return jobs.length?'炼制中 · '+jobs.map(h=>names(h.i)+' '+Math.max(0,Math.ceil((h.pillJob22.end-G.time)/6))+' 年').join('、'):'工期1年 · 消耗配方材料'}
function startPillJob22(j,auto=false){
 ensurePills21();if(!pillRecipeOpen21(j)){if(!auto)note('尚未解锁丹方');return false}
 if(G.people.some(h=>!h.fallen&&h.pillJob22?.j===j)){if(!auto)note('已有丹炉炼制该丹');return false}
 let h=pillWorkers22(j)[0];if(!h){if(!auto)note('暂无空闲且符合阶位的丹师，请等弟子归峰');return false}
 let herb=herbs(j),core=pillRecipes21[j].core,res=auto?G.reserve:0;if(G.herb<herb+res*5||G.core<core+res){if(!auto)note('材料不足');return false}
 let cap=auto?Math.max(1,pillGoals21()[j]-G.pills[j]):null;
 G.herb-=herb;G.core-=core;h.pillJob22={j,end:G.time+6,cap,herb,core};h.mode='炼丹备药';h.path=[];h.pending=null;h.timer=6;animate(h,3,6);G.queue=G.queue.filter(i=>i!==h.i);
 log('丹峰 · '+names(h.i)+' 开炉炼制 '+pills[j]+'，预计1年');save(true);return true
}
function finishPillJob22(h){let job=h.pillJob22;if(!job)return false;if(h.fallen||h.rolling||injured(h)){delete h.pillJob22;log('丹炉中断 · 材料已消耗');return false}
 // Timer and game clock can differ by a fraction of the simulation step.
 if(G.time+0.05<job.end){h.timer=Math.max(.05,job.end-G.time);return false}
 delete h.pillJob22;finishMix22(h,job.j,job.cap??Infinity);save(true);return true
}
function autoPeakPills21(){
 if(!G.opts.dan||G.time<(G.nextPeakPill21||0)||G.herb<26)return false;
 let goals=pillGoals21(),cursor=G.pillCraftCursor21||0;
 let list=pillRecipes21.map((r,j)=>j).filter(j=>pillRecipeOpen21(j)&&G.pills[j]<goals[j]).sort((a,b)=>G.pills[a]/goals[a]-G.pills[b]/goals[b]||((a-cursor+8)%8)-((b-cursor+8)%8));
 G.nextPeakPill21=G.time+6;for(let j of list)if(startPillJob22(j,true)){G.nextPeakPill21=G.time+12;G.pillCraftCursor21=(j+1)%8;return true}return false;
}
