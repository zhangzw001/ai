const assert=require('assert'),{make}=require('./helpers/player-harness');
const g=make(74);
g.run('G.auto=false;G.cash=100000;syncStoneWallet14();G.batch=[birth()];hire(0);clearFronts();G.queue=[];G.open=2;G.link14=true;land(1);G.cash=100000;syncStoneWallet14();G.grade=0;G.year=300;G.rankSince14=1;G.fame=10000;G.rankWins14=[3,1,0];G.towns[0].wins=3;G.towns[0].bossWins14=1;G.people.forEach(h=>{h.fallen=false;h.lv=4;h.sub=0;h.world=0;h.hp=hpmax(h);h.rolling=null;});G.people[0].lv=5;G.people[0].world=1;G.people[1].lv=5;G.people[1].world=2;G.people[2].world=0;G.people[3].lv=3;G.people[3].sub=2;G.people[3].bio.grade=4;G.people[4].fallen=true;G.people[4].departed=true;G.people[5].fallen=true;G.people[6].world=0;')
let summary=()=>JSON.parse(g.run('JSON.stringify(rankRequirements14().list.map(x=>[x.name,x.have,x.need]))'))
let data=summary();assert.equal(data[0][1],1,'exactly one prime chosen');assert.equal(data[1][1],3,'other qualifying 化神/炼虚 across worlds including another prime counted as supports');assert.equal(data[2][1],5,'fallen excluded but cross-world people count');assert.equal(data[3][1],1,'cross-world new disciple counted');
assert.equal(g.run('rankRequirements14().people.prime.i'),0,'same-realm tie selects local prime');
assert(g.run('rankRequirements14().people.supports.some(h=>h.i===1)'),'another qualified prime remains support');
assert(!g.run('rankRequirements14().people.supports.some(h=>h.i===3)'),'actual 元婴天骄 cannot fake 化神');
assert(g.run('rankRequirements14().ready'));
if(g.run('modal'))g.click('closePanel()');g.click('hub()');g.click('sect()');assert(!g.options().some(x=>x.cmd==='rankPeople14()'));
let html=g.nodes.get('content').innerHTML;assert.match(html,/人数已自动核实/);assert.match(html,/辅佐修士 · 化神初期及以上（不计主修） 3 \/ 2/);assert.match(html,/提交晋升 · 扣除 120 初品灵石/);assert(!html.includes('实名名单'));
// All prime candidates physically in other worlds still qualify, selecting only one.
g.run('G.people[0].world=0;G.people[1].world=0;sect()');assert(g.run('rankRequirements14().ready'));assert.equal(g.run('rankRequirements14().people.supports.length'),3);
// Changing realm/roster realtime recalculates; rank achievements remain local.
g.run('G.people[1].lv=3;G.people[1].sub=2;G.people[2].fallen=true;sect()');
assert.equal(g.run('rankRequirements14().people.supports.length'),1);assert(!g.run('rankRequirements14().ready'));
g.run('G.people[1].lv=5;G.people[2].fallen=false;sect()');assert(g.run('rankRequirements14().ready'));
g.run('G.rankWins14=[0,0,0];G.pages[0].rankWins14=[100,100,0];sect()');assert(!g.run('rankRequirements14().ready'),'other world battle count never substituted');
// A stale displayed final button must never debit or promote after the current
// eligibility changes; no up-front payment or hidden spending of higher grades.
g.run('G.rankWins14=[3,1,0];sect()');
let before=JSON.parse(g.run('JSON.stringify(G.stoneWallet14)'));
g.run('G.people[1].fallen=true;G.people[2].fallen=true');g.click('rankUp()');assert.equal(g.run('G.grade'),0);assert.deepEqual(JSON.parse(g.run('JSON.stringify(G.stoneWallet14)')),before);
g.run('G.people[1].fallen=false;G.people[2].fallen=false;G.stoneWallet14=[119,0,0,5];G.cash=5119;sect()');
assert(!g.options().some(x=>x.cmd==='rankUp()'));assert.match(g.nodes.get('content').innerHTML,/尚缺 1 枚/);
g.run('rankUp()');assert.deepEqual(JSON.parse(g.run('JSON.stringify(G.stoneWallet14)')),[119,0,0,5]);
g.run('G.stoneWallet14=[120,0,0,5];G.cash=5120;sect()');assert.equal(g.run('G.stoneWallet14[0]'),120,'preview does not debit');g.click('rankUp()');assert.deepEqual(JSON.parse(g.run('JSON.stringify(G.stoneWallet14)')),[0,0,0,5]);assert.equal(g.run('G.grade'),1);assert.equal(g.run('G.pages[0].grade'),0);g.run('rankUp();save(true)');assert.deepEqual(JSON.parse(g.run('JSON.stringify(G.stoneWallet14)')),[0,0,0,5]);
let re=make(74,Object.fromEntries(g.store));assert.equal(re.run('G.grade'),1);assert.equal(re.run('plane()'),1);assert.deepEqual(JSON.parse(re.run('JSON.stringify(G.stoneWallet14)')),[0,0,0,5]);
console.log('PASS actual UI: five living disciples across all three worlds, three qualified supports including second prime, exact realm gate, automatic checks without roster button, stale submission refusal, exact one-time treasury debit and reload');
