const assert=require('assert'),{make,prepareRiftParty}=require('./helpers/player-harness');
let g=make(42);prepareRiftParty(g,9);g.run('G.grade=5;G.maxGrade12=5;G.herb=500;G.ore=500;initForms20();G.formsKnown20[3]=1;G.formsKnown20[5]=1');
g.click('hub()');g.click('node14()');g.click('openRiftMap14()');g.click('riftSetZone14(9)');
assert(g.nodes.get('riftRoster14').innerHTML.includes('秘境双阵'));
g.run('riftFormPick22(0,3);riftFormPick22(1,5)');
let herb=g.run('G.herb'),ore=g.run('G.ore');g.click('riftChallenge14()');g.wait(1.3);
assert.equal(g.run('G.herb'),herb-5);assert.equal(g.run('G.ore'),ore-2);assert.equal(g.run('riftState14().battle.forms22.map(x=>x.id).join()'),'3,5');g.run('var r22=riftState14(),b22=r22.battle;deployRiftForms22(r22,b22.ids.map(i=>G.people[i]))');assert.equal(g.run('G.herb'),herb-5);
g.run('b22.hp[0]=0');assert.equal(g.run('liveRiftForm22(b22,0).name'),'自由阵');assert.equal(g.run('liveRiftForm22(b22,1).name'),'赤焰破甲阵');
g.run('save(true)');let re=make(42,Object.fromEntries(g.store));assert.equal(re.run('riftState14().battle.forms22.map(x=>x.id).join()'),'3,5');assert.equal(re.run('G.herb'),herb-5);
g=make(73);prepareRiftParty(g,9);
for(let spell=0;spell<10;spell++){
 let e=JSON.parse(g.run('JSON.stringify(roundBook22({book22:codex13.find(a=>a.slot===2&&a.spell==='+spell+').id,build22:[]},{k:11},{turn:2,life:1,boss:false,allies:1,enemies:1}))'));
 assert(e.mult>1||e.heal||e.teamHeal||e.guard||e.expose||e.stun||e.mp||e.extra,'every book spell has concrete effect '+spell)
}
g.run('var u22={relic22:7,book22:null,build22:[]};var ctx22={turn:1,life:1,enemyLife:.8,boss:false,allies:1,enemies:1}');
assert(g.run('localRoundBook22(u22,{k:-1},ctx22).mult>1'));
assert.equal(g.run('localRoundBook22(u22,{k:-1},ctx22).mult'),1,'named effect not repeatable within cooldown');
// 500 evenly-spaced quantiles for each rank and encounter type, exact cumulative table coverage.
let report=[];for(let lv=0;lv<12;lv++)for(let t=0;t<3;t++){
 let a=JSON.parse(g.run('JSON.stringify(Array.from({length:500},(_,i)=>rollGear22('+lv+','+t+',(i+.5)/500)))')),c=Array(7).fill(0);a.forEach(q=>c[q]++);
 assert.equal(c.reduce((s,x)=>s+x,0),500);if(lv<5)assert(!c[5]&&!c[6]);if(lv<9)assert(!c[6]);report.push({lv,t,c});
}
let tables=JSON.parse(g.run('JSON.stringify(Array.from({length:12},(_,lv)=>riftLootTable14(lv)))'));for(let [lv,r] of tables.entries()){let a=r.gear4+r.gear5+r.gear6;assert(a<=100);if(lv<4)assert(!r.gear6);assert(r.unique<=40&&r.supreme<=6&&r.event===35)}
g.run('G.kings12=0;Math.random=()=>.99;humanLoot12()');assert.equal(g.run('G.hoard.slice(100,108).reduce((a,b)=>a+b,0)'),1);g.run('G.kings12=9;humanLoot12()');assert.equal(g.run('G.hoard.slice(200,208).reduce((a,b)=>a+b,0)'),1);g.run('G.kings12=39;humanLoot12()');assert.equal(g.run('G.hoard.slice(200,208).reduce((a,b)=>a+b,0)'),2)
console.log('PASS shared 10 book effects + relic cooldown, real-entry dual arrays and no repay after reload, 12×3×500 quantile drops, rift tables + 1/10/40 boss pity')
