const assert=require('assert'),{make,prepareRiftParty}=require('./helpers/player-harness');
function menu(g,cmd){if(g.run('modal'))g.click('closePanel()');g.click('hub()');g.click(cmd)}
function open(g){menu(g,'node14()');g.click('openRiftMap14()')}
function selectOnly(g,id){g.run('riftState14().team=['+id+'];renderRiftMap14()')}
function advanceFixture(g,y,t){g.run('G.year='+y+';G.time='+t+';renderRiftMap14()')}
let g=make(42);prepareRiftParty(g,1);open(g);let year=g.run('G.year');
selectOnly(g,0);g.click('riftChallenge14()');g.wait(24);assert(g.run('riftState14().lootPending14'));assert.equal(g.run('riftUses14(riftState14(),0)'),1);
let assets=g.run('JSON.stringify({pieces:G.pieces,bag:G.bag,hoard:G.hoard,bugs:G.bugs17,herb:G.herb})');let loot=g.run('JSON.stringify(riftState14().lastLoot14)');assert(g.nodes.get('riftLootBody14').innerHTML.includes('战利品已入库'));
g.run('save(true)');let r=make(42,Object.fromEntries(g.store));assert(r.run('riftActive14&&riftState14().lootPending14'));assert.equal(r.run('JSON.stringify(riftState14().lastLoot14)'),loot);assert.equal(r.run('JSON.stringify({pieces:G.pieces,bag:G.bag,hoard:G.hoard,bugs:G.bugs17,herb:G.herb})'),assets,'结果页重载不得重奖');
g=r;g.click('closeRiftLoot14()');advanceFixture(g,year+10,70);selectOnly(g,0);g.click('riftChallenge14()');assert(!g.run('riftWalk14?.attack'),'同一修士不可再进入');
selectOnly(g,1);g.click('riftChallenge14()');g.wait(2);assert(g.run('riftState14().battle'));g.click('riftLeave14()');assert.equal(g.run('riftUses14(riftState14(),0)'),2,'撤退消耗一次');open(g);advanceFixture(g,year+20,140);selectOnly(g,2);g.click('riftChallenge14()');g.wait(24);assert.equal(g.run('riftUses14(riftState14(),0)'),3);g.click('closeRiftLoot14()');advanceFixture(g,year+99,600);selectOnly(g,3);g.click('riftChallenge14()');assert(!g.run('riftWalk14?.attack'));assert.equal(g.run('riftEntryWait14(riftState14(),0)'),1);
advanceFixture(g,year+100,606);assert.equal(g.run('riftUses14(riftState14(),0)'),2);assert(!g.run('riftHeroEntry14(riftState14(),0,0)'));assert(g.run('!!riftHeroEntry14(riftState14(),0,1)'));
selectOnly(g,0);g.click('riftChallenge14()');g.wait(24);assert.equal(g.run('riftUses14(riftState14(),0)'),3);g.click('closeRiftLoot14()');g.click('riftSetZone14(3)');assert.equal(g.run('riftUses14(riftState14(),3)'),0,'不同副本独立次数');
// Verify the twelve real manufacturing paths, not merely data declarations.
let built=[];
for(let lv=0;lv<12;lv++){
 let x=make(73);prepareRiftParty(x,lv);x.run('G.ore=G.core=G.jade=G.quench=99999;G.people.forEach(h=>h.life.xp[21]=0)');
 let idx=x.run('puppetTiers14.findIndex(t=>t.lv==='+lv+')');menu(x,'puppetMenu14()');x.click('startPuppet14('+idx+')');assert(x.run('G.puppetJob14&&G.puppetJob14.tier==='+idx));
 let job=JSON.parse(x.run('JSON.stringify(G.puppetJob14)')),age=x.run('G.people['+job.hero+'].bio.age');assert(job.total>0&&job.extra>0);
 x.run('advancePuppet14();advancePuppet14()');assert.equal(x.run('G.puppetJob14.done'),0);
 x.run('for(let y=0;y<'+job.total+';y++){G.year++;G.people['+job.hero+'].bio.age++;advancePuppet14()}');
 assert(!x.run('G.puppetJob14'));assert.equal(x.run('puppetRealm14(G.puppets14[0])'),lv);assert.equal(x.run('G.puppets14[0].dur14'),100);assert.equal(x.run('G.people['+job.hero+'].bio.age'),age+job.total+job.extra);
 built.push({lv,total:job.total,extra:job.extra})
}
console.log('十二境制造 '+JSON.stringify(built));
// Skill means actual past professional practice; same plan at Yuan Ying (legacy 3x) is halved.
g=make(42);prepareRiftParty(g,3);assert.equal(g.run('puppetCraftPlan14(G.people[0],puppetTiers14[2]).total'),360);g.run('G.people[0].life.xp[21]=1');assert.equal(g.run('puppetCraftPlan14(G.people[0],puppetTiers14[2]).total'),60);
// Puppet contributes actual damage and absorbs retaliation; durability applies once after reload.
g=make(42);prepareRiftParty(g,0);g.run("G.puppets14=[{name:'炼气木灵偶',tier:3,job:'guard',power:45},{name:'炼气木灵偶',tier:3,job:'guard',power:45},{name:'驻矿机关偶',tier:0,job:'vein',power:120}];ensurePuppets14()");
open(g);g.click('riftTogglePuppet14(1)');g.click('riftTogglePuppet14(2)');assert(!g.options().some(b=>b.cmd==='riftTogglePuppet14(3)'),'采矿傀儡不能出战');
g.click('riftChallenge14()');g.wait(1.9);assert(g.run('riftState14().battle.puppets.length===2'));assert(g.run('riftState14().battle.last.puppetHits.some(v=>v>0)'));assert(g.run('riftState14().battle.puppets.some(p=>p.hp<p.max)'),'承伤在真实回合发生');
g.run('save(true)');g=make(42,Object.fromEntries(g.store));assert.equal(g.run('riftUses14(riftState14(),0)'),1);g.wait(24);assert(g.run('G.puppets14.some(p=>p.dur14<100)'));assert.equal(g.run('G.puppets14[2].dur14'),100);let durability=g.run('G.puppets14[0].dur14');assert(durability<100);
if(g.run('riftState14().lootPending14'))g.click('exitRiftLoot14()');else g.click('riftLeave14()');
g.run('G.ore=G.core=100');menu(g,'puppetMenu14()');g.click('repairPuppet14(0)');assert.equal(g.run('G.puppets14[0].dur14'),100);assert(g.run('G.ore<100&&G.core<100'));
// Guaranteed loot + rare colors + RNG event branch actually grants inventory. Force percentages, not the reward mint function itself.
g=make(42);g.run("let r=riftState14();r.zone=0;var z=riftZones14[0];var loot={...riftLootTable14(0),gear6:100,unique:100,supreme:100,bugs:100,event:100};var before=G.pieces[1];var items=riftRewards14(r,z,loot,true)");
assert(g.run('items.some(v=>v.q===6&&v.kind==="gear")'));assert(g.run('items.some(v=>v.kind==="event")'));assert(g.run('G.pieces[1]>=before+2'));g.run("showRiftLoot14({zone:0,year:G.year,ids:[0,1],wounded:0,round:8,reward:items})");assert(g.nodes.get('riftLootPage14').classList.contains('rare'));assert.match(g.nodes.get('riftLootBody14').innerHTML,/lootRare/);
console.log('PASS 百年滚动、每人一次、独立次数、撤退计次、结果重载防重复、12阶真实制造、技能工期、傀儡助战/承伤/修理、奇遇和品质演出');
