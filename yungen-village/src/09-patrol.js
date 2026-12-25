// Every disciple patrols their own actual world. Background patrols use the same
// combat, gear and reward functions as the displayed front, with regional state
// temporarily selected. A save is never allowed during that scoped switch.
let patrolContext23=null,patrolSave23=false;
function patrolWorld23(h){return h?.world||0}
function remotePatrolBusy23(h){return !!h&&Number.isInteger(h.remotePatrol23)}
function patrolStates23(){
 G.patrolWorlds23??=Array(3).fill(null);
 for(let p=0;p<3;p++)G.patrolWorlds23[p]??={front:null,next:0,turn:0,wins:0,losses:0,last:''};
 return G.patrolWorlds23
}
function patrolFront23(p){return {id:0,team:[],mob:[],phase:'待命',wait:0,kind:0,type:0,charge:0,finished:-60,remoteWorld23:p,angle:0,cx:225,cy:450}}
function scopedPatrol23(p,fn){
 let d=G.pages?.[p];if(!d||p===plane()||patrolContext23!==null)return;
 let view=plane(),saved=snapshot(),fronts=G.fronts,oldF=F,queue=G.queue,bonds=G.bonds,oldBugs=G.bugTeams22,oldBug=G.active17,oldParticles=particles,oldActive=G.pet,oldLv=G.lv,oldArea=G.area14;
 patrolContext23=p;patrolSave23=false;
 try{
  for(let k of regional)G[k]=d[k];for(let k of politics)G.over[k]=d[k];
  G.plane=p;G.fronts=[patrolStates23()[p].front];F=G.fronts[0];G.queue=[];G.bonds=[-1];G.bugTeams22=[-1];G.active17=-1;G.pet=-1;G.lv=Array(30).fill(1);particles=[];G.area14=oldArea;
  G.tracks=Array.from({length:30},(_,j)=>G.tracks?.[j]||0);applyNames();
  return fn();
 }finally{
  for(let k of regional)d[k]=G[k]??null;for(let k of politics)d[k]=G.over[k]??null;
  for(let k of regional)G[k]=saved[k];for(let k of politics)G.over[k]=saved[k];
  G.plane=view;G.fronts=fronts;F=oldF;G.queue=queue;G.bonds=bonds;G.bugTeams22=oldBugs;G.active17=oldBug;G.pet=oldActive;G.lv=oldLv;G.area14=oldArea;particles=oldParticles;applyNames();
  let flush=patrolSave23;patrolContext23=null;patrolSave23=false;if(flush)save(true);
 }
}
function patrolEligible23(h,p){return patrolWorld23(h)===p&&canTakeTask14(h)&&!h.life?.locked&&h.life?.policy!==1&&!h.bindPending13&&remaining(h)>0&&h.hp>=hpmax(h)*.65&&cap11(h)>=[0,12,25][p]}
function remoteIdle23(h,dt){
 if(remotePatrolBusy23(h)||h.line!=null||h.bindPending13||h.pillJob22||h.mode==='做工'||h.mode==='赴工')return false;
 h.path=[];h.pending=null;h.delay=0;h.mode='本界休整';
 if((h.remoteIdleAt23||0)<=G.time){if(startRealmWork34(h))return true;h.remoteIdleAt23=G.time+4;h.hp=Math.min(hpmax(h),h.hp+Math.ceil(hpmax(h)*.3));gain(h,4);}
 return true
}
function prepareRemote23(p,state){
 let d=G.pages[p],q=rankPatrolPlan25(p,d),pool=G.people.filter(h=>patrolEligible23(h,p)&&G.time-(h.lastPatrol22??-999)>=20),priority=q?pool.filter(h=>rankPatrolHealthy25(h,q)):[],limit=patrolLimit36(p);
 if(!pool.length)return;
 if(q&&priority.length>0&&d.zone!==q.z&&G.time>=(rankPatrolState25(p).holdUntil||0)){d.zone=q.z;log(planes[p]+' · 晋升优先迁往'+q.name)}
 let manual=patrolFixed36(p).filter(h=>pool.includes(h)),rankTarget=q&&d.zone===q.z&&priority.length>0&&!manual.length?q:null;
 let team=manual.length?manual:balancedTeam31((rankTarget?priority:pool).sort((a,b)=>(a.lastPatrol22??-999)-(b.lastPatrol22??-999)||step11(a)-step11(b)),limit,!!rankTarget);
 if(!rankTarget&&!manual.length){let elite=patrolElite34(p,pool);if(elite.length)team=elite}
 if(!team.length)return;
 // Prefer actual legal ranks; the median for 1/2-person teams is valid too.
 let min=[0,12,25][p],max=[G.link14?14:12,26,35][p],ranks=team.map(step11).sort((a,b)=>a-b),goal=Math.min(max,Math.max(min,ranks[Math.floor(ranks.length/2)]));
 let legal=team.map(cap11).sort((a,b)=>a-b);goal=Math.min(goal,legal[0]);if(goal<min)return;
 let type=rankTarget?rankTarget.type:(state.turn||0)%3;if(!rankTarget)state.turn=(state.turn||0)+1;goal=rankTarget?rankTarget.floor:Math.max(min,goal-(type===2?1:type===1?2:3));let f=patrolFront23(p);f.team=team.map(h=>h.i);f.type=type;f.rankHunt25=rankTarget;f.formWild=rankTarget?.boss?0:undefined;f.enemyRank=goal;f.enemyLv=Math.floor(goal/3);f.wantForm20=knownForm20(G.form)?G.form:0;f.phase='出村';f.started=G.time;state.front=f;
 for(let h of team){h.remotePatrol23=p;h.line=-1;h.mode=planes[p]+'巡猎';h.path=[];h.pending=null;h.slot=f.team.indexOf(h.i);h.strike=0;h.burn15=0;h.rescue=false;G.queue=G.queue.filter(i=>i!==h.i)}
 scopedPatrol23(p,()=>{try{for(let h of team)h.line=0;spawn()}finally{for(let h of team){h.line=-1;h.mode=planes[p]+'巡猎'}}});
 state.last='第 '+G.year+' 年 · '+team.map(h=>names(h.i)).join('、')+' 遭遇 '+charts[p][3][(d.zone||0)*3+type]+' · '+level11(goal)+(rankTarget?' · 晋升优先':'');
 save(true)
}
function runRemote23(p,state,dt){
 let f=state.front;if(!f?.team?.length)return;
 let ids=[...f.team];
 scopedPatrol23(p,()=>{
  for(let id of ids){let h=G.people[id];if(h&&!h.fallen)h.line=0}
  try{
   if(ids.some(id=>!G.people[id]||G.people[id].fallen||patrolWorld23(G.people[id])!==p)){endFight(false);return}
   let before=G.wins;F.charge=Math.min(100,F.charge+dt*15);tickFormation20(F);bossTick(dt);
   if(G.time>=(f.care23||0)){f.care23=G.time+3;for(let h of alive())autoPillCare21(h)}
   if(G.autopull&&squadHP(F)>0&&squadHP(F)<.22){F.escaped=true;endFight(false);F.escaped=false}else fight(dt);
   if(!f.team.length){let won=G.wins>before;state[won?'wins':'losses']++;state.last='第 '+G.year+' 年 · '+ids.map(names).join('、')+(won?' 胜利 · 战利品已入'+planes[p]+'驻地':' 败退 · 伤势已结算');}
  }finally{
   for(let id of ids){let h=G.people[id];if(!h)continue;if(f.team.includes(id)){h.line=-1;h.mode=planes[p]+'巡猎'}else{delete h.remotePatrol23;h.line=null;h.path=[];h.pending=null;if(!h.fallen&&!injured(h))h.mode='本界休整';}}
  }
 });
 if(!f.team.length){state.front=null;state.next=G.time+12;save(true)}
}
function tickRemotePatrol23(dt){
 if(!G.pages)return;let states=patrolStates23();for(let p=0;p<=Math.min(2,G.open||0);p++){
  if(p===plane())continue;let d=G.pages[p];if(!d)continue;initRankClock14(d);let s=states[p];if(s.front?.team?.length){s.acc=(s.acc||0)+dt;if(s.acc>=.18){let delta=s.acc;s.acc=0;runRemote23(p,s,delta)}}else if(G.auto&&G.time>=(s.next||0)){s.next=G.time+2;prepareRemote23(p,s)}
 }
}
function promoteRemote23(p){
 let states=patrolStates23(),s=states[p],f=s.front;if(!f?.team?.length)return;
 // The visible front has finished before changing worlds, so transfer the
 // persisted battle rather than starting a second encounter.
 let target=G.fronts.find(v=>!v.team.length);if(!target)return;
 let id=target.id;Object.assign(target,f,{id,remoteWorld23:p});for(let [j,i] of target.team.entries()){
  let h=G.people[i];delete h.remotePatrol23;h.line=id;h.mode='讨妖';h.path=[];h.x=150+j*50;h.y=410+j*35;
 }
 for(let [j,m] of target.mob.entries()){m.homeX??=m.x;m.homeY??=m.y;m.x??=225;m.y??=450}
 s.front=null;s.next=G.time+12;F=G.fronts[0]
}
function patrolOverview23(){let states=patrolStates23();panel('三界独立历练',group(btn('精英小队培养','squadPlanMenu34()',true))+para('弟子只在自身飞升所属界域1–3人结队。其他界域继续真实交战，按当地境界、材料、妖王和功法掉落结算。切换视角不重置战斗；全宗暂停出征只暂停派新队。')+group(btn(G.auto?'暂停新出征':'恢复出征','G.auto=!G.auto;save();patrolOverview23()',G.auto)+btn('刷新战况','patrolOverview23()'))+planes.map((name,p)=>{let here=p===plane(),s=states[p],d=here?G:G.pages[p],fronts=here?G.fronts.filter(f=>f.team.length):s.front?[s.front]:[],people=G.people.filter(h=>!h.fallen&&patrolWorld23(h)===p);return card('<b>'+name+' · '+(here?'当前地图':p>G.open?'未开放':'独立历练')+'</b>'+para('在世弟子 '+people.length+' · 历史累计 '+(d?.towns||[]).map((t,j)=>charts[p][0][j]+' '+(t.wins||0)+'胜').join(' / '))+(p<=G.open?para(rankHuntText35(d,p))+para(rankPatrolText25(p)):'')+(fronts.length?fronts.map(f=>para(f.team.map(names).join('、')+' · '+level11(f.enemyRank||0)+' · '+(f.type===2?'妖王':f.type===1?'精英':'野怪')+' · '+f.phase)+para('队伍气血 '+Math.round(squadHP(f)*100)+'%')).join(''):para('等待合阶、健康且未被安排其他事务的弟子（1人即可出战）'))+para(s.last||'暂无独立战报')+(!here&&p<=G.open?btn('查看此界地图','shiftTo('+p+')',true):''))}).join('')+btn('返回出征调度','warRoom()'))}

function restorePatrol23(){
 let states=patrolStates23(),activeIds=new Set();
 for(let p=0;p<3;p++){let f=states[p].front;if(!f)continue;
  if(!Array.isArray(f.team)||(f.team.length<1||f.team.length>3||new Set(f.team).size!==f.team.length)||!Array.isArray(f.mob)||f.team.some(i=>!G.people[i]||G.people[i].fallen||patrolWorld23(G.people[i])!==p||activeIds.has(i)||G.fronts.some(v=>v.team.includes(i)))){states[p].front=null;continue}
  for(let i of f.team){let h=G.people[i];activeIds.add(i);h.remotePatrol23=p;h.line=-1;h.path=[];h.mode=planes[p]+'巡猎'}
 }
 for(let h of G.people)if(remotePatrolBusy23(h)&&!activeIds.has(h.i)){delete h.remotePatrol23;if(h.line===-1){h.line=null;h.path=[];h.mode=h.fallen?h.mode:'本界休整'}}
 if(states[plane()].front)promoteRemote23(plane());
}

// Promotion patrol scheduler. Town wins still come only from the normal
// victory/loot path; the planner merely selects a real reachable encounter.
function rankPatrolState25(p=plane()){
 G.rankPatrol25??={};return G.rankPatrol25[p]??={enabled:true,holdUntil:0,retryAt:0,key:''}
}
function rankPatrolEnabled25(p=plane()){return rankPatrolState25(p).enabled!==false}
function rankPatrolToggle25(){let s=rankPatrolState25();s.enabled=!rankPatrolEnabled25();fundingCache29.key='';if(s.enabled)s.holdUntil=0;save(true);regions()}
function rankPatrolPlan25(p=plane(),d=p===plane()?G:G.pages?.[p]){
 if(!d||!rankPatrolEnabled25(p)||!G.auto)return null;
 let q=rankPlan14((d.grade||0)+1,p),towns=d.towns;if(!q||!towns?.[q.zone])return null;
 let {needWins,needBoss}=rankHuntProgress35(d,p);
 if(!needWins&&!needBoss)return null;
 let z=q.zone,prereq=false;
 // A later region needs real wins and one resident boss at each previous region.
 for(let j=0;j<q.zone;j++)if((towns[j]?.wins||0)<3||!rankBossWins14(towns[j])){z=j;prereq=true;needWins=Math.max(0,3-(towns[j]?.wins||0));needBoss=Math.max(0,1-rankBossWins14(towns[j]));break}
 let state=rankPatrolState25(p),key=[d.grade,z,prereq?1:0].join(':');
 if(state.key!==key){state.key=key;state.retryAt=0}
 let floor=prereq?[0,12,25][p]:rankHuntFloor35(q),ceiling=[G.link14?14:12,26,35][p];
 if(floor>ceiling)return null;
 let inflight=p===plane()?G.fronts.some(f=>f.team.length&&f.rankHunt25?.key===key&&f.type===2):false;
 let boss=needBoss>0&&!inflight&&G.time>=(state.retryAt||0);
 return {p,z,floor,needBoss,needWins,prereq,key,boss,type:boss?2:0,name:charts[p][0][z],bossName:charts[p][3][z*3+2]}
}
function rankPatrolQualified25(h,q){
 return !!q&&!!h&&!h.fallen&&patrolWorld23(h)===q.p&&!h.life?.locked&&h.life?.policy!==1&&!h.bindPending13&&!puppetBusy14(h)&&!veinGuardBusy14(h)&&step11(h)>=q.floor&&remaining(h)>0
}
function rankPatrolHealthy25(h,q){return rankPatrolQualified25(h,q)&&canTakeTask14(h)&&h.hp>=hpmax(h)*.72}
function rankManual25(){return !!G.mark||G.huntPair>0||!!G.alarm&&!G.alarm.engaged||G.over.target!=null||G.order16!=null||G.orders?.length>0}
function rankPatrolLocal25(){let q=rankPatrolPlan25();return q&&G.zone===q.z&&!rankManual25()?q:null}
function rankPatrolDestination25(){
 if(patrolContext23!==null||G.travel!=null||G.next14!=null||G.newPlane!=null)return null;
 let q=rankPatrolPlan25();if(!q||G.zone===q.z||rankManual25()||G.time<(rankPatrolState25().holdUntil||0)||!G.people.some(h=>rankPatrolQualified25(h,q)))return null;
 // Never interrupt a specifically assigned production task.
 if(G.people.some(h=>patrolWorld23(h)===plane()&&!h.fallen&&(h.life?.locked||h.life?.policy===1)&&['赴工','做工'].includes(h.mode)))return null;
 return unlocked(q.z)?q:null
}
function rankPatrolTravel25(){
 let q=rankPatrolDestination25();if(!q)return false;
 // Stop adding new expeditions and new workshop orders; let paid production and
 // active fights finish before moving, so materials are never silently consumed.
 if(active()||G.people.some(h=>patrolWorld23(h)===plane()&&!h.fallen&&h.mode==='做工'))return true;
 log('宗门晋升 · 优先前往'+q.name+'完成'+(q.prereq?'驻地解锁':'晋升考核'));travel(q.z);return true
}
function rankPatrolOutcome25(f,win){let q=f.rankHunt25;if(!q||f.type!==2)return;let s=rankPatrolState25(q.p);if(!win)s.retryAt=Math.max(s.retryAt||0,G.time+36);else s.retryAt=0}
function rankPatrolText25(p=plane()){
 let s=rankPatrolState25(p),q=rankPatrolPlan25(p);if(!rankPatrolEnabled25(p))return '晋升优先已关闭，正常巡猎';
 if(!q)return G.auto?'当前晋升战绩无缺口，正常巡猎':'已暂停出征';
 let n=G.people.filter(h=>rankPatrolQualified25(h,q)).length,ready=G.people.filter(h=>rankPatrolHealthy25(h,q)).length;
 return q.name+' · '+(q.prereq?'解锁前置':'晋升考核')+' · 缺'+q.needWins+'场巡猎 / '+q.needBoss+'场首领 · '+rankStage14(q.floor)+'以上 · 合阶弟子 '+n+' 人，当前健康空闲 '+ready+' 人'+(n<1?'；等待本界合阶弟子，仍进行平时历练':ready<3?'；人数不足三人亦可出战，首领风险较高':q.needBoss&&G.time<(s.retryAt||0)?'；首领败退冷却，先巡猎':'')+(p===plane()&&G.zone!==q.z&&G.time<(s.holdUntil||0)?'；掌门手动留驻，暂不迁移':'')
}
