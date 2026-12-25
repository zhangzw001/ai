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
 if((h.remoteIdleAt23||0)<=G.time){h.remoteIdleAt23=G.time+4;h.hp=Math.min(hpmax(h),h.hp+Math.ceil(hpmax(h)*.3));gain(h,4);}
 return true
}
function prepareRemote23(p,state){
 let d=G.pages[p],team=G.people.filter(h=>patrolEligible23(h,p)&&G.time-(h.lastPatrol22??-999)>=20).sort((a,b)=>(a.lastPatrol22??-999)-(b.lastPatrol22??-999)||step11(a)-step11(b)).slice(0,3);
 if(team.length!==3)return;
 // Prefer three combatants that can actually attack; never raise prey to a
 // realm which only the strongest team member can hit.
 let min=[0,12,25][p],max=[G.link14?14:12,26,35][p],ranks=team.map(step11).sort((a,b)=>a-b),goal=Math.min(max,Math.max(min,ranks[1]));
 let legal=team.map(cap11).sort((a,b)=>a-b);goal=Math.min(goal,legal[0]);if(goal<min)return;
 let type=(state.turn||0)%3;state.turn=(state.turn||0)+1;goal=Math.max(min,goal-(type===2?1:type===1?2:3));let f=patrolFront23(p);f.team=team.map(h=>h.i);f.type=type;f.enemyRank=goal;f.enemyLv=Math.floor(goal/3);f.wantForm20=knownForm20(G.form)?G.form:0;f.phase='出村';f.started=G.time;state.front=f;
 for(let h of team){h.remotePatrol23=p;h.line=-1;h.mode=planes[p]+'巡猎';h.path=[];h.pending=null;h.slot=f.team.indexOf(h.i);h.strike=0;h.burn15=0;h.rescue=false;G.queue=G.queue.filter(i=>i!==h.i)}
 scopedPatrol23(p,()=>{try{for(let h of team)h.line=0;spawn()}finally{for(let h of team){h.line=-1;h.mode=planes[p]+'巡猎'}}});
 state.last='第 '+G.year+' 年 · '+team.map(h=>names(h.i)).join('、')+' 遭遇 '+charts[p][3][(d.zone||0)*3+type]+' · '+level11(goal);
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
  if(p===plane())continue;let s=states[p];if(s.front?.team?.length){s.acc=(s.acc||0)+dt;if(s.acc>=.18){let delta=s.acc;s.acc=0;runRemote23(p,s,delta)}}else if(G.auto&&G.time>=(s.next||0)){s.next=G.time+2;prepareRemote23(p,s)}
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
function patrolOverview23(){let states=patrolStates23();panel('三界独立历练',para('弟子只在自身飞升所属界域三人结队。其他界域继续真实交战，按当地境界、材料、妖王和功法掉落结算。切换视角不重置战斗；全宗暂停出征只暂停派新队。')+group(btn(G.auto?'暂停新出征':'恢复出征','G.auto=!G.auto;save();patrolOverview23()',G.auto)+btn('刷新战况','patrolOverview23()'))+planes.map((name,p)=>{let here=p===plane(),s=states[p],d=here?G:G.pages[p],fronts=here?G.fronts.filter(f=>f.team.length):s.front?[s.front]:[],people=G.people.filter(h=>!h.fallen&&patrolWorld23(h)===p);return card('<b>'+name+' · '+(here?'当前地图':p>G.open?'未开放':'独立历练')+'</b>'+para('在世弟子 '+people.length+' · '+(d?.towns||[]).map((t,j)=>charts[p][0][j]+' '+(t.wins||0)+'胜').join(' / '))+(fronts.length?fronts.map(f=>para(f.team.map(names).join('、')+' · '+level11(f.enemyRank||0)+' · '+(f.type===2?'妖王':f.type===1?'精英':'野怪')+' · '+f.phase)+para('队伍气血 '+Math.round(squadHP(f)*100)+'%')).join(''):para('等待三名合阶、健康且未被安排其他事务的弟子'))+para(s.last||'暂无独立战报')+(!here&&p<=G.open?btn('查看此界地图','shiftTo('+p+')',true):''))}).join('')+btn('返回出征调度','warRoom()'))}

function restorePatrol23(){
 let states=patrolStates23(),activeIds=new Set();
 for(let p=0;p<3;p++){let f=states[p].front;if(!f)continue;
  if(!Array.isArray(f.team)||f.team.length!==3||!Array.isArray(f.mob)||f.team.some(i=>!G.people[i]||G.people[i].fallen||patrolWorld23(G.people[i])!==p||activeIds.has(i)||G.fronts.some(v=>v.team.includes(i)))){states[p].front=null;continue}
  for(let i of f.team){let h=G.people[i];activeIds.add(i);h.remotePatrol23=p;h.line=-1;h.path=[];h.mode=planes[p]+'巡猎'}
 }
 for(let h of G.people)if(remotePatrolBusy23(h)&&!activeIds.has(h.i)){delete h.remotePatrol23;if(h.line===-1){h.line=null;h.path=[];h.mode=h.fallen?h.mode:'本界休整'}}
 if(states[plane()].front)promoteRemote23(plane());
}
