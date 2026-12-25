const assert=require('node:assert/strict'),{make,prepareRiftParty}=require('./helpers/player-harness');
function local(n,seed=42){
 const g=make(seed);prepareRiftParty(g,2);
 g.run(`clearFronts();G.auto=false;G.focus=[];G.queue=[];G.alarmAt=1e8;G.nextCare=1e8;G.autoField16=false;G.veinAuto14=false;G.veinGuards14=[];G.veinGuardManual14=[];G.veinGuardTarget14=0;G.opts.dress=false;G.opts.dan=false;G.opts.storm=false;G.people.forEach((h,i)=>{h.world=0;h.lv=2;h.sub=2;h.mode='闲逛';h.path=[];h.line=null;h.life.policy=i<${n}?0:1;h.life.locked=i>=${n};h.auto19=false;h.hp=hpmax(h);h.mp=maxi15(h);h.sp=mind15(h);h.lastPatrol22=-999;h.gear=Array.from({length:10},(_,k)=>createItem(k,3))});initForms20();G.formsKnown20[4]=1;G.form=4;resetWild();G.herds.find(x=>x.type===0).rank=3;G.mark=G.herds.find(x=>x.type===0).id;G.people.slice(0,${n}).forEach(h=>ready(h));formationMenu()`);
 return g;
}
for(let n of [1,2]){
 let g=local(n);
 // The user can choose size from the actual panel or leave default auto.
 if(n===1)g.click('patrolSize36(0,1)');
 g.click('closePanel()');g.run('G.auto=true');
 g.wait(5.0);assert(g.run('G.fronts.some(f=>f.team.length==='+n+')'),'partial squad dispatches');
 g.wait(5);let f=g.run('G.fronts.find(f=>f.team.length&&f.phase==="交战")?.id??-1');
 assert(f>=0||g.run('G.wins>0'),'actual fight started/resolved');
 if(f>=0)assert(g.run('G.fronts['+f+'].form20===0&&G.fronts['+f+'].formPrepared20'),'incomplete array never charged or activates');
 g.run('G.auto=false');g.wait(45);assert(g.run('G.wins>0'),'actual same/lower-realm win for '+n);
 assert(g.run('G.people.slice('+n+').every(h=>!h.battles)'),'no unselected producer joins');
}
let g=local(2);g.click('teamToggle(0)');g.click('teamToggle(1)');g.click('closePanel()');g.run('G.auto=true');g.wait(.2);assert(g.run('G.fronts.some(f=>f.team.join()==="0,1")'));
g=local(1);g.run('G.focus=[];G.queue=[0];G.people[0].since=G.time; squadPlans34().patrol[0]=[{i:0,gen:lifeGen14(G.people[0])}];G.auto=true;closePanel()');g.wait(.2);assert(g.run('G.fronts.some(f=>f.team.join()==="0")'),'one-person elite roster immediate');
g=local(3);g.click('closePanel()');g.run('G.auto=true');g.wait(.2);assert(g.run('G.fronts.some(f=>f.team.length===3)'),'default prefers full squad when ready');
// Both backgrounds use real partial team, retain it across reload, settle once and never mix worlds.
g=make(73);prepareRiftParty(g,5);g.run(`G.open=2;G.link14=true;G.auto=true;G.alarmAt=1e8;G.nextCare=1e8;G.veinAuto14=false;G.veinGuards14=[];G.opts.dan=false;G.opts.storm=false;G.people.forEach((h,i)=>{h.world=i===0?1:i<3?2:0;h.lv=i===0?6:i<3?10:2;h.sub=2;h.mode='闲逛';h.line=null;h.path=[];h.life.policy=i<3?0:1;h.life.locked=i>=3;h.auto19=false;h.lastPatrol22=-999;h.hp=hpmax(h);h.mp=maxi15(h);h.sp=mind15(h)});G.queue=[];clearFronts();rankPatrolState25(1).enabled=false;rankPatrolState25(2).enabled=false;patrolSize36(1,1);closePanel()`);
g.wait(.4);assert(g.run('patrolStates23()[1].front.team.length===1&&patrolStates23()[2].front.team.length===2'));assert(g.run('[1,2].every(p=>patrolStates23()[p].front.team.every(i=>G.people[i].world===p))'));
g.run('save(true)');let re=make(73,Object.fromEntries(g.store));assert(re.run('patrolStates23()[1].front.team.length===1&&patrolStates23()[2].front.team.length===2'));assert.equal(re.run('patrolLimit36(1)'),1);
re.run('G.auto=false;for(let p of [1,2])patrolStates23()[p].front.mob.forEach(m=>m.hp=1)');re.wait(8);
assert(re.run('patrolStates23()[1].wins===1&&patrolStates23()[2].wins===1'));assert(re.run('G.people.every(h=>h.remotePatrol23==null)'));assert(re.run('G.pages[1].towns[0].wins>0&&G.pages[2].towns[0].wins>0'));
// Alliance re-checks host affinity; four home + three possible allies whose
// only qualified friend was outside the top roster must not falsely reject.
g=make(85);prepareRiftParty(g,1);g.run(`G.link14=true;G.over.state[1]=1;G.people.forEach((h,i)=>{h.mode=i<4?'闲逛':'做工';h.hp=hpmax(h);h.mp=maxi15(h);h.sp=mind15(h)});var hosts36=alliancePool34(0,1,true).home;var host36=hosts36.at(-1);var ns36=G.npcs15.filter(n=>worldFaction28(n,0)===1).slice(0,3);for(let n of ns36){n.lv=1;n.sub=2;n.rest=0;n.study19=null;n.mp=maxi15(n);n.sp=mind15(n);realmAffinityRecord23(host36,n,true).score=70}allianceMenu34(1)`);
assert.equal(g.run('alliancePool34(0,1).home.length'),4);assert.equal(g.run('alliancePool34(0,1).npc.length'),3);
g.click('allianceDraft34(1,false)');assert(g.run('allianceDraftState34.home.some(x=>x.id===host36.i)'));assert(g.run('allianceDraftState34.home.length+allianceDraftState34.npc.length===6'));assert.equal(g.run('allianceDraftState34.npc.length'),3);g.click('allianceFight34()');assert(g.run('allianceRecord34(0,1).length===1'));
// One real home disciple may choose the fixed-strength alliance encounter.
g=make(42);prepareRiftParty(g,0);g.run(`G.people.forEach((h,i)=>{h.mode=i===0?'闲逛':'做工';h.hp=hpmax(h);h.mp=maxi15(h);h.sp=mind15(h)});allianceMenu34(0)`);
g.click('allianceDraft34(0,true)');assert.equal(g.run('allianceDraftState34.home.length'),1);g.click('allianceFight34()');assert.equal(g.run('allianceRecord34(0,0)[0].ids.length'),1);assert.equal(g.run('allianceState34().history.length'),1);
console.log('PASS 单人、双人、三人真实巡猎；固定/精英计划，三人阵法门槛、远程战斗重载与真实分界奖励；仙盟好友编队修复');
