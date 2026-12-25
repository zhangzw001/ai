const assert=require('assert'),{make}=require('./helpers/player-harness');
let g=make(42)
g.run("G.auto=false;G.open=2;G.link14=true;G.veinAuto14=false;G.veinGuardTarget14=0;G.veinGuards14=[];G.veinGuardManual14=[];G.opts.dan=false;G.opts.storm=false;G.opts.dress=false;G.queue=[];G.autoField16=false;clearFronts();G.people.forEach(h=>{h.life.policy=0;h.life.locked=false;h.deep19=null;h.rolling=null;h.restUntil=0;h.pillJob22=null;h.line=null;h.mode='闲逛';h.path=[];h.hp=hpmax(h);h.bio.age=18});")
g.run("for(let j=0;j<3;j++){let {id,bio}=birth(),p={id,bio,gift:0,teacher:0,job:0,xp:0,rank:0};G.novices.push(p);addFighter(p);let h=G.people.at(-1);person(h,bio);birthGem(h);initBag15(h);auto14(h,true);syncHeroes()} G.people.forEach((h,i)=>{h.lv=[2,6,10][Math.floor(i/3)];h.sub=2;h.world=Math.floor(i/3);h.bio.age=18;h.hp=hpmax(h);h.mp=maxi15(h);h.sp=mind15(h);h.path=[];h.mode='闲逛';h.line=null;h.life.policy=0;h.life.locked=false;h.rolling=null;h.deep19=null;});G.auto=true;G.alarmAt=1e8;G.nextCare=1e8;G.people.forEach(h=>{h.lastPatrol22=-999;h.remoteIdleAt23=0});")
g.run('save(true)');let natural=make(42,Object.fromEntries(g.store));natural.run('G.auto=false;shiftTo(2);G.auto=true;G.people.forEach(h=>{h.auto19=false;h.lastPatrol22=-999})');
natural.wait(.4);assert.equal(natural.run('plane()'),2);assert(natural.run('patrolStates23()[0].front.team.every(i=>G.people[i].world===0)&&patrolStates23()[1].front.team.every(i=>G.people[i].world===1)'));
let ranks=JSON.parse(natural.run('JSON.stringify([0,1].map(p=>patrolStates23()[p].front.enemyRank))'));assert(ranks[0]<=8&&ranks[1]<=20);
let n0=JSON.parse(natural.run('JSON.stringify([0,1].map(p=>({ore:G.pages[p].ore,core:G.pages[p].core,wins:G.pages[p].towns[G.pages[p].zone].wins})))'));
natural.wait(94.6);let n1=JSON.parse(natural.run('JSON.stringify([0,1].map(p=>({ore:G.pages[p].ore,core:G.pages[p].core,wins:G.pages[p].towns[G.pages[p].zone].wins})))'));
console.log('仙界视角95秒自然结果',n0,n1,'当前仙界胜场',natural.run('town().wins'));
assert(n1[0].wins>n0[0].wins&&n1[0].ore>n0[0].ore&&n1[0].core>n0[0].core);
assert(n1[1].wins>n0[1].wins&&n1[1].ore>n0[1].ore&&n1[1].core>n0[1].core);
g.run('warRoom()');g.click('patrolOverview23()');assert(g.nodes.get('content').innerHTML.includes('三界独立历练')||g.nodes.get('title').textContent.includes('三界独立历练'));g.click('closePanel()');
g.wait(.4);
assert(g.run('patrolStates23()[1].front.team.every(i=>G.people[i].world===1)'))
assert(g.run('patrolStates23()[2].front.team.every(i=>G.people[i].world===2)'))
assert(g.run('patrolStates23()[1].front.enemyRank<=Math.min(...patrolStates23()[1].front.team.map(i=>cap11(G.people[i])))'))
assert(g.run('G.fronts.flatMap(f=>f.team).every(i=>G.people[i].world===0)'))
let world=g.run('plane()'), cash=g.run('G.cash'),time=g.run('G.time'),r1=g.run('patrolStates23()[1].front.mob.reduce((s,m)=>s+m.hp,0)');
g.run('save(true)');let re=make(42,Object.fromEntries(g.store));assert.equal(re.run('plane()'),world);assert.equal(re.run('G.cash'),cash);assert.equal(re.run('G.time'),time);assert.equal(re.run('patrolStates23()[1].front.mob.reduce((s,m)=>s+m.hp,0)'),r1);
// Actual remote reward settlement with no visible-world loot; keep the original snapshot separately.
let settle=make(42,Object.fromEntries(g.store));settle.run('G.auto=false;G.opts.food=false;G.veinAuto14=false;G.fronts.forEach(f=>{if(f.team.length){F=f;endFight(false)}});F=G.fronts[0];G.alarmAt=1e8;for(let p of [1,2])patrolStates23()[p].front.mob.forEach(m=>m.hp=1)');
let before=JSON.parse(settle.run('JSON.stringify({local:G.ore,remote:G.pages.slice(1).map(d=>({ore:d.ore,core:d.core,wins:d.towns[d.zone].wins})),cash:G.cash,wins:G.wins})'));
settle.wait(5);
assert.equal(settle.run('plane()'),0);
assert(settle.run('G.pages[1].towns[G.pages[1].zone].wins')>before.remote[0].wins);
assert(settle.run('G.pages[2].towns[G.pages[2].zone].wins')>before.remote[1].wins);
assert(settle.run('G.pages[1].ore')>before.remote[0].ore&&settle.run('G.pages[2].ore')>before.remote[1].ore);
assert.equal(settle.run('G.ore'),before.local);assert(settle.run('G.cash')<=before.cash,'remote battle does not create stones');
let wins=settle.run('G.wins');settle.run('save(true)');let again=make(42,Object.fromEntries(settle.store));again.wait(4);assert.equal(again.run('G.wins'),wins,'settled remote battle not repeated after reload');
re.wait(3);assert(re.run('patrolStates23()[1].front==null||patrolStates23()[1].front.mob.reduce((s,m)=>s+m.hp,0)<'+r1));
re.run('G.auto=false;G.fronts.forEach(f=>{if(f.team.length){F=f;endFight(false)}});F=G.fronts[0];shiftTo(1)');
assert.equal(re.run('plane()'),1);assert(re.run('G.fronts.flatMap(f=>f.team).every(i=>G.people[i].world===1)'));
assert(re.run('patrolStates23()[1].front===null'));assert(re.run('G.pages[0]!==null&&G.pages[1]===null&&G.pages[2]!==null'));
re.wait(30);
assert(re.run('Array.isArray(G.pages[2].tracks)&&G.pages[2].tracks.length===30'));
assert(re.run('G.people.every(h=>h.remotePatrol23==null||h.line===-1)'));
console.log('PASS independent realm dispatch, real damage progression, save reload and promotion to visible realm; no cross-world participant')
