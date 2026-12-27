'use strict';
// A signature skill is armed once on the aiming screen. Only the launch
// snapshot reaches the solver, never live input or a multiplier on score.
const specials=[
 ['追风起步','wind','让纸飞机离手更快，适合冲刺。',[['throw',4,2],['error',-12,-6]]],
 ['轻羽滑翔','leaf','抚平纸面的褶皱，让长翼滑得更久。',[['profile',-7,-3]]],
 ['全力挥臂','flash','集中力量加速出手，试试小仰角远投。',[['throw',7,2]]],
 ['双翼校准','target','压稳两侧翼尖，减轻阵风带来的翻滚。',[['gust',-23,-8],['profile',-4,-2]]],
 ['长空巡航','plane','调整翼尖，减少滑翔过程中的能量损失。',[['induced',-12,-4],['profile',-4,-1]]],
 ['御风破空','mount','加快出手并压低阻力，冲击远距离纪录。',[['throw',4,1.5],['profile',-5,-2]]]
].map(([name,icon,tip,mods])=>({name,icon,tip,mods}));
const trainingCosts=[0,24,45,75,120];
const stampCoins=[12,14,16,18,20,24,36];
const trainingLabels={throw:'初速',error:'出手误差',profile:'基础阻力',induced:'诱导阻力',gust:'阵风滚转力矩'};
function activeModifiers(i,lv){
 if(!specials[i]||!Number.isInteger(lv)||lv<1||lv>5)return [];
 return specials[i].mods.map(([k,a,b])=>[k,a+b*(lv-1)])
}
function activeText(i,lv){
 return activeModifiers(i,lv).map(([k,v])=>trainingLabels[k]+' '+(v>0?'+':'')+v+'%').join(' · ')
}
function initProgress(){
 save.pilotLevels=pilots.map((_,i)=>{
   const n=save.pilotLevels?.[i];
   return Number.isInteger(n)?clamp(n,1,5):1
 });
 if(!Number.isInteger(save.tier)||!Tour.tiers[save.tier])save.tier=1;
 // Preserve the legacy record. A 1000 point round is a different scale.
 if(!save.tourByTier)save.tourByTier=Tour.tiers.map(()=>0);
 if(!Number.isInteger(save.stampDay)||!Number.isInteger(save.stamps)||save.stamps<0){
   save.stampDay=-1;save.stamps=0
 }
}
function launchLevel(i=videoRewards.selected()){
 if(!save.owned.includes(i))return 1;
 return (session?.mode===2&&session.turn>0?session.levels[i]:save.pilotLevels[i])||1
}
function train(i,fromLevel){
 if(!save.owned.includes(i)||!specials[i]||session?.mode===2&&session.turn>0)return false;
 const lv=save.pilotLevels[i],cost=trainingCosts[lv];
 if(lv!==fromLevel||!cost||save.coins<cost)return false;
 save.coins-=cost;save.pilotLevels[i]++;
 if(!persist()){save.coins+=cost;save.pilotLevels[i]=lv;return false}
 if(session?.mode===2)session.levels[i]=lv+1;
 return true
}
function stampDue(day=localDay()){return day>save.stampDay}
function collectStamp(day=localDay()){
 if(!stampDue(day))return 0;
 const amount=stampCoins[save.stamps%7],oldDay=save.stampDay;
 save.coins+=amount;save.stampDay=day;save.stamps++;
 if(!persist()){save.coins-=amount;save.stamps--;save.stampDay=oldDay;return 0}
 return amount
}


const calendarArt=()=>`<svg class="art" viewBox="0 0 64 64" fill="none" stroke="#704323" stroke-width="2.5" stroke-linejoin="round" aria-hidden="true">
 <rect x="8" y="12" width="47" height="44" rx="7" fill="#e79942"/><rect x="8" y="9" width="47" height="43" rx="7" fill="#fffae9"/>
 <path d="M8 22v-6a7 7 0 0 1 7-7h33a7 7 0 0 1 7 7v6Z" fill="#ee6046"/>
 <path d="M20 6v9m23-9v9" stroke-linecap="round" stroke-width="5"/><path d="m17 35 6 6 11-12" stroke-linecap="round" stroke-width="4.6" stroke="#159b85"/>
 <circle cx="46" cy="44" r="13" fill="#ffd54a"/><path d="m46 34 3 6 7 1-5 5 1 7-6-4-6 4 1-7-5-5 7-1Z" fill="#fff8be" stroke="#d08920" stroke-width="1.5"/>
</svg>`;
let stampReturn='home',stampShownDay;
function openStamps(from,got=0){
 stampReturn=from;stampShownDay=localDay();
 const due=stampDue(),count=save.stamps,place=due?count%7:(count+6)%7,earned=place+Number(!due);
 const cells=stampCoins.map((coins,i)=>`<div class="stampBox ${i<earned?'stamped':place===i?'due':''} ${i===6?'grand':''}">
 <span>${place===i?'今天':'第 '+(i+1)+' 天'}</span><b>${coin}+${coins}</b>
 <i>${i<earned?icon('check',14)+'已领':i===place?'可领取':i===6?'满签奖':'待签'}</i></div>`).join('');
 const next=stampCoins[(place+1)%7];
 show('stamps','每日签到',`<div class="passport" style="--cover:url('art/s${Math.floor(count/7)%4}.webp')">
 <div><span>四季飞行手册　/　累计 ${count} 天</span><h2>${due?'今天，去追风吧':got?'飞行币 +'+got:'今日已签到'}</h2><p>${due?'签满七天，共领 140 枚':'明天再来领 '+next+' 枚飞行币'}</p></div>
 <div class="stampSeal ${got?'markIn':''}">${icon(due?'plane':'check',30)}<b>${earned} / 7</b></div></div>
 <div class="stampList">${cells}</div><p class="clubText">每天可领一次。漏签保留进度，集齐七天开启下一轮。</p>
 <div class="actions">${due?btn('签到领 '+stampCoins[place]+' 枚','stampGet','gold','check'):btn('完成','stampBack','blue','check')}</div>`,true,-1,'stampBack',true)
}
function claimToday(){
 if(dialog!=='stamps')return;
 const amount=collectStamp();
 if(amount){
   if(stampReturn==='home')home();
   openStamps(stampReturn,amount);chime([659,784,988,1319]);
 }else if(!stampDue())openStamps(stampReturn)
}
function showStampBanner(){
 const due=stampDue();
 return `<button class="stampPromo" data-do="stamps">${calendarArt()}<b>每日签到</b><span>${due?'领取 '+stampCoins[save.stamps%7]+' 枚飞行币':'已签到 · 累计 '+save.stamps+' 天'}</span>${icon('right',16)}</button>`
}
// Redraw only the day-dependent controls when a session spans midnight.
function refreshForDay(){
 const today=localDay();
 if(dialog==='stamps'&&stampShownDay!==today)openStamps(stampReturn);
 if(save.daily?.day===today)return;
 if(state==='home'&&!dialog&&!session)home();
 else if(dialog==='club')missionScreen(overlay.querySelector('[data-do="skills"].chosen')?'skills':'jobs')
}
let trainingFrom='pilots';
function pilotRoster(){
 const cards=pilots.map((v,i)=>{
   const owned=save.owned.includes(i),s=specials[i];
   return `<article class="pilotCard flyerCard ${i===videoRewards.selected()?'active':''}"><button data-do="pilot:${i}" class="chooseFlyer"><img src="art/p${i}.webp" alt="">
   <div><strong>${v.name}</strong><small>${v.job}</small>${meter('力量',v.power)}${meter('技巧',v.skill)}
   <small class="talent">${traits[i][0]}<span>${traits[i][1]}</span></small>
   <span class="price">${videoRewards.trial()&&videoRewards.selected()===i?'试飞中 · '+coin+v.price+' 永久':save.pilot===i&&!videoRewards.trial()?icon('check',16)+'出场中':owned?'选择':coin+v.price+' 解锁'}</span></div></button>
   ${videoRewards.pilot(i)}
   <button class="practiceLink" data-do="trainPanel:${i}"><span>${s.name} ${owned?'Lv.'+save.pilotLevels[i]:''}</span><b>${!owned?'预览':save.pilotLevels[i]===5?'满级':session?.mode===2&&session.turn?'查看':'升级'}${icon('right',12)}</b></button></article>`
 }).join('');
 show('pilots','飞行员',`<p class="rosterNote">点头像选人，点技能升级。哈气后可主动释放，每次起飞免费用一次。${videoRewards.ticket()>=0?'持有'+pilots[videoRewards.ticket()].name+'试飞机会 ×1，仅自由飞行投出时使用。':videoRewards.enabled?'高级选手可在自由飞行中试用一次。':''}</p><div class="grid flyers">${cards}</div>`,false,-1,'close',true)
}
function showTraining(i,leveled=false){
 const s=specials[i],p=pilots[i],lv=save.pilotLevels[i],owned=save.owned.includes(i),cost=trainingCosts[lv],next=lv+1;
 const locked=session?.mode===2&&session.turn>0,ready=save.coins>=cost;
 let action=!owned?btn('返回选手解锁','trainBack','gold','lock'):locked?'<b>本场对赛等级已锁定</b>':
  !cost?btn('已满级 · 返回','trainBack','blue','check'):
  btn(ready?'花 '+cost+' 币升级':'还差 '+(cost-save.coins)+' 币','trainUp:'+i+','+lv,'gold','up',ready?'':'disabled');
 const tiers=Array.from({length:5},(_,n)=>`<i class="${n<lv?'on':''}">${n+1}</i>`).join('');
 show('practice','主动技能',`<div class="abilityHero ${leveled?'markIn':''}"><img src="art/p${i}.webp" alt=""><div><span>${p.name} · ${p.job}</span><h2>${s.name} <em>Lv.${lv}</em></h2><div class="levels">${tiers}</div></div></div>
 <p class="skillHow">${s.tip}哈气后，点投掷键旁的技能，再蓄力出手。</p>
 <div class="skillValue"><b>${owned?'当前':'初始'} Lv.${lv}</b><span>${activeText(i,lv)}</span></div>
 ${cost?`<div class="skillValue plus"><b>升级 Lv.${next}</b><span>${activeText(i,next)}</span></div>`:''}
 <p class="trainCost">${!owned?'解锁选手后自带 1 级技能':!cost?'训练完成！每次投掷均可免费使用。':'本次升级需 '+cost+' 枚飞行币 · 仅此选手生效'}</p>
 <div class="actions">${action}</div>`,true,-1,'trainBack',true);
 if(leveled&&ready&&cost){
   const up=overlay.querySelector?.('[data-do^="trainUp:"]');
   if(up){up.disabled=true;setTimeout(()=>{up.disabled=false},650)}
 }
}
function prepSkill(){
 const i=videoRewards.selected(),s=specials[i],lv=launchLevel();
 return `<button class="prepSkill" data-do="trainPanel:${i}">${icon(s.icon,19)}<b>${s.name} Lv.${lv}</b><span>${videoRewards.trial()?'试飞':session?.mode===2&&session.turn?'等级锁定':lv===5?'已满级':'升级'}</span>${icon('right',15)}</button>`
}
let armedLevel=0;
function armBadge(){
 const s=specials[videoRewards.selected()],on=armedLevel>0;
 return `${icon(on?'check':s.icon,21)}<span>${s.name}<small>Lv.${armedLevel||launchLevel()} · ${on?'已就绪':'点击启用'}</small></span>`
}
function toggleSpecial(){
 if(state!=='aim'||session?.pair||hold||paused||dialog)return;
 armedLevel=armedLevel?0:launchLevel();
 const button=$('special');
 button.innerHTML=armBadge();button.classList.toggle('armed',!!armedLevel);
 button.setAttribute?.('aria-pressed',String(!!armedLevel));
 $('aimHint').textContent=armedLevel?activeText(videoRewards.selected(),armedLevel):'拖动瞄准 · 长按蓄力，松手投掷';
 if(armedLevel){chime([622,830,1047]);flash=.09}
}
function tierControls(tier,inPrep=false){
 const names=Tour.tiers.map((name,k)=>`<button class="${tier===k?'selected':''}" aria-pressed="${tier===k}" data-do="${inPrep?'tierPrep':'tier'}:${k}">${name}</button>`).join('');
 const hints=['对手力度较轻，出手有偏差','凌云只投一次，也会错过好风','凌云换上改装长翼，瞄准更准','凌云试投多次，保留最高分'];
 return `<div class="tiers">${names}</div>${!inPrep?`<p class="tierInfo">${hints[tier]} · ${save.tourByTier[tier]?'最佳 '+save.tourByTier[tier]+' 分':'四站累计'}</p>`:''}`
}
function scoreSummary(f,pts){
 const parts=flightPoints(f);
 return `<button class="performance" data-do="points" aria-label="查看积分明细，综合得分 ${pts}">
 <span class="sumLabel"><b>${pts} 分</b>${recap.newHigh?'最高分':'积分明细'} ${icon('right',14)}</span>
 <span class="pointRow">${parts.map((v,i)=>`<span><strong>+${v}</strong><small>${scoring[i][0]}</small><i><em style="width:${v/scoring[i][2]*100}%"></em></i></span>`).join('')}</span></button>`
}
function detailScore(){
 const f=flight,vals=[f.dist.toFixed(2)+' m',f.t.toFixed(2)+' s',climb(f).toFixed(2)+' m',f.level.toFixed(1)+' 秒平飞 · '+f.rolls+' 圈'];
 const parts=flightPoints(f);
 const compare=session.mode===1?session.grid.team[3].parts:null;
 const lines=scoring.map(([name,ico,cap],i)=>`<div class="pointLine">${icon(ico,21)}<span><b>${name}</b> ${vals[i]}</span><strong>${parts[i]} / ${cap}</strong>${compare?`<em>${compare[i]}</em>`:''}</div>`).join('');
 show('points','积分明细',`<div class="pointIntro">本次 ${recap.pts} 分${compare?`<span>凌云 ${session.grid.team[3].pts} 分</span>`:''}</div>${lines}
 <div class="scoreRules"><b>怎样多拿分？</b><p>飞到 70 米、留空 12 秒、比出手点升高 4 米，分别拿到该项一半分数。超过这些值仍加分，增幅逐渐减小。</p>
 <p>技巧取最长连续平飞，每秒 10 分。每滚转一圈再加 25 分，两项合计上限 100 分。</p></div>
 ${f.opt.active?`<p class="activeProof">已发动 · ${specials[f.opt.a].name} Lv.${f.opt.active}<span>${activeText(f.opt.a,f.opt.active)}</span></p>`:''}
 <div class="actions">${btn('返回结算','backScore','gold','check')}</div>`,true,-1,'backScore')
}
function recordPanel(){
 return `<div class="albumPB"><b>单次最高 ${save.bestPoints||0} 分</b>${save.bestTour?`<small>旧版巡回纪录 ${save.bestTour} 分</small>`:''}
 <div>${Tour.tiers.map((t,i)=>`<span>${t}巡回<strong>${save.tourByTier[i]||'—'}</strong></span>`).join('')}</div></div>`
}

