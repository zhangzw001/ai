const assert=require('assert'),{make,prepareRiftParty}=require('./helpers/player-harness');
function menu(g,cmd){if(g.run('modal'))g.click('closePanel()');g.click('hub()');g.click(cmd)}
for(const exit of ['closeRiftMap14()','riftLeave14()','resumeRift14()']){
 let g=make(42);prepareRiftParty(g);menu(g,'node14()');g.click('openRiftMap14()');g.click('riftChallenge14()');g.wait(24);
 let before=g.run('JSON.stringify(G.pieces)'),at=g.run('riftState14().readyAt[0]');
 g.click(exit);assert(!g.run('modal||riftActive14'),exit+' 返回实时宗门');
 assert(g.wait(7)>6,'游戏时间继续');assert(g.run('G.time')>=at,'冷却实际结束');assert.equal(g.run('JSON.stringify(G.pieces)'),before,'材料保留');
}
let g=make(42);
g.run("G.people[0].lv=2;G.people[0].sub=2;G.people[0].hp=hpmax(G.people[0]);G.people[0].line=null;G.people[0].mode='闲逛';G.people[0].path=[]");
menu(g,'node14()');g.click('openRiftMap14()');g.click('riftSetZone14(1)');
assert.equal(g.run('riftState14().team.join()'),'0');assert(!g.options().some(b=>b.cmd==='riftToggleHero14(1)'),'低境界不能混入高阶秘境承伤');
g.click('closeRiftMap14()');
// Ordinary travel cannot restore free HP or overwrite a puppet/guard job.
g.run("G.people[0].hp=7;G.towns[0].wins=3;G.towns[0].boss=true;G.puppetJob14={hero:1,tier:0,total:18,done:0,lastYear:G.year};G.people[1].mode='铸造傀儡';G.people[1].path=[];G.people[1].line=null;travel(1)");
assert.equal(g.run('G.people[0].hp'),7);assert.equal(g.run('G.people[1].mode'),'铸造傀儡');assert.equal(g.run('G.people[G.veinGuards14[0]].mode'),'灵脉驻守');
g.run("G.queue=[0,0,1,2,3];G.people[0].mode='候队';G.people[3].fallen=true;pickTeam()");
assert.equal(g.run('G.queue.join()'),'0','候队去重/剔除死亡与忙碌者');
g.run("G.people[1].lv=4;G.people[1].sub=2;G.people[1].xp=limit(G.people[1]);G.link14=true;cross(1,false)");
assert.equal(g.run('G.people[1].world'),0,'铸造中不能飞升');
// Reserve stops auto-only generation; spending or manual mining still possible.
g=make(73);g.wait(2);g.run("G.stoneWallet14=[veinReserve14(0),0,0,0];G.cash=G.stoneWallet14[0];G.vein14.last[0]=-999;G.vein14.tries[0]=0;autoMineTick14()");
assert.equal(g.run('G.vein14.tries[0]'),0);g.run("G.cash-=100;G.time=Math.max(G.time,...Object.values(G.vein14.jobs22||{}).map(j=>j.until));autoMineTick14()");assert.equal(g.run('G.vein14.tries[0]'),1);
g.run("syncStoneWallet14();G.stoneWallet14[0]=veinReserve14(0);G.cash=G.stoneWallet14[0];G.vein14.last[0]=-999;var __oldRandom=Math.random;Math.random=()=>0");
menu(g,'veinMenu14()');g.click('mineVein14(0)');assert(g.run('G.stoneWallet14[0]>veinReserve14(0)'),'手动仍可超储备继续采矿');g.run("Math.random=__oldRandom");g.click('closePanel()');
// A permanently deceased novice frees a slot, but a normally departed one retains its reincarnation slot.
g.run("G.cash=2000;syncStoneWallet14();G.batch=[birth()];hire(0);G.people[6].fallen=true;G.people[6].departed=false");
assert.equal(g.run('occupiedNovices14()'),0);g.run('G.people[6].departed=true');assert.equal(g.run('occupiedNovices14()'),1);
// Deadly crossing: exact paid action and in-progress state survive reload, both precommitted failure/success outcomes settle once.
function crossing(seed,outcome){let g=make(seed);g.run("G.cash=2000;syncStoneWallet14();G.scroll=100;G.node14=true;G.people[0].lv=4;G.people[0].sub=0;G.people[0].xp=0;G.people[0].hp=hpmax(G.people[0]);G.people[0].line=null;G.people[0].mode='闲逛';G.people[0].path=[];G.people[0].mp=maxi15(G.people[0]);G.people[0].sp=mind15(G.people[0])");
menu(g,'node14()');g.click('risk(0)');g.click('enter17(0)');assert(g.run('spar15.rift17&&G.pendingRift17===spar15'));assert.equal(g.run('G.cash'),1700);assert.equal(g.run('G.scroll'),70);g.wait(1);
let state=g.run('JSON.stringify({seq:spar15.seq,hp:spar15.hp,roll:spar15.chanceRoll17,death:spar15.deathRoll17})');g.run('save(true)');
g=make(seed,Object.fromEntries(g.store));assert.equal(g.run('JSON.stringify({seq:spar15.seq,hp:spar15.hp,roll:spar15.chanceRoll17,death:spar15.deathRoll17})'),state);
assert.equal(g.run('G.cash'),1700);assert.equal(g.run('G.scroll'),70);
// Deterministic controlled terminal fixture, not simulated natural victory.
if(outcome==='success')g.run('spar15.hp[1]=0;spar15.done=true;spar15.chanceRoll17=1;spar15.lootRoll17=99;spar15.timer=0;save(true)');
else g.run('spar15.hp[0]=0;spar15.done=true;spar15.deathRoll17=0;spar15.timer=0;save(true)');
g=make(seed,Object.fromEntries(g.store));g.wait(1);assert(!g.run('spar15||G.pendingRift17'));
if(outcome==='success'){assert(g.run('G.link14&&G.people[0].world===1'))}else{assert(g.run('G.people[0].fallen&&!G.people[0].departed'))}
let loaded=make(seed,Object.fromEntries(g.store));assert(!loaded.run('spar15||G.pendingRift17'));assert.equal(loaded.run('G.cash'),1700);
}
crossing(42,'success');crossing(73,'death');
console.log('PASS 三种秘境退出/刷新、低境界隔离、换区不回血/保留工作、队列防重复、自动储备/手采、招募名额、偷渡付费/续战/成功及陨落落盘');
