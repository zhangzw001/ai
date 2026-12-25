const assert=require('assert'),{make,prepareRiftParty}=require('./helpers/player-harness');
let g=make(42);prepareRiftParty(g,1);
g.run('G.pills[4]=8;G.pills[5]=8;G.people.forEach(h=>{h.mp=0;h.sp=0})');g.click('hub()');g.click('node14()');g.click('openRiftMap14()');g.click('riftSetZone14(3)');g.click('riftChallenge14()');g.wait(2);
assert.equal(g.run('G.pills[4]'),2);assert.equal(g.run('Object.keys(riftState14().battle.pillUsed21).length'),6);assert(g.run('riftState14().battle.tools15.every(u=>u.mp>0)'));
g.run('save(true)');g=make(42,Object.fromEntries(g.store));g.wait(3);assert.equal(g.run('G.pills[4]'),2);assert.equal(g.run('G.pills[5]'),8,'同一修士一场只服一次资源丹');
g.click('riftLeave14()');assert.equal(g.run('G.pills[4]'),2);
// All boundaries obey hard major realm rules, including a successful higher-realm hit from 0-damage lower enemy.
g=make(73);for(let lv=0;lv<11;lv++){
 g.run('G.people[0].lv='+lv+';G.people[0].sub=2;G.people[1].lv='+(lv+1)+';G.people[1].sub=0;G.people[0].hp=hpmax(G.people[0]);G.people[1].hp=hpmax(G.people[1])');
 assert.equal(g.run('duel13(G.people[0],G.people[1],99999999)'),0);
 assert.equal(g.run('outgoing13(G.people[0],99999999,{enemyLv:G.people[1].lv,enemyRank:step11(G.people[1])})'),0);
 assert.equal(g.run('riftAttackPower14(G.people[0],{baseLv:G.people[1].lv})'),0);
 let hp=g.run('G.people[1].hp');g.run('hit12(G.people[1],enemyHit13(G.people[1],100000000,{enemyLv:G.people[0].lv}))');assert.equal(g.run('G.people[1].hp'),hp);
}
console.log('PASS 秘境真实自动回法与次数落盘，撤离不退丹；十二大境界逐级验证下位攻击为零、高位免伤');
let c=make(42);prepareRiftParty(c,1);c.run('G.opts.dan=true;G.herb=200;G.core=30;G.pills=Array(8).fill(0);G.nextPeakPill21=0;G.focus=[];G.people.forEach(h=>{h.path=[];h.mode="闲逛";h.timer=100})');
let herb=c.run('G.herb');assert(c.run('autoPeakPills21()'));assert(c.run('G.herb')<herb);assert(c.run('G.people.some(h=>!!h.pillJob22)'));assert(c.run('G.people.some(h=>h.mode==="炼丹备药")'));let stocks=c.run('JSON.stringify(G.pills)');assert(!c.run('autoPeakPills21()'));assert.equal(c.run('JSON.stringify(G.pills)'),stocks);c.run('G.opts.food=false;G.opts.storm=false;G.auto=false;closePanel()');c.wait(6.2);assert(c.run('G.pills.some(n=>n>0)'));
console.log('PASS 丹峰按需备药真实消费，间隔及库存防无限加丹');
