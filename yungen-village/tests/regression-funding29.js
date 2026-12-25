const assert=require('assert'),{make}=require('./helpers/player-harness');
const g=make(2026);g.run('G.auto=false;G.cash=100000;syncStoneWallet14();G.batch=[birth()];hire(0);clearFronts();G.queue=[];G.grade=0;G.year=50;G.rankSince14=1;G.fame=200;G.rankWins14=[3,1,0];G.towns[0].wins=3;G.towns[0].bossWins14=1;G.people.forEach((h,i)=>{h.fallen=false;h.lv=i===0?1:0;h.sub=0;h.hp=hpmax(h);h.line=null;h.path=[];h.rolling=null;h.restUntil=0});G.stoneWallet14=[123,10,5,1];G.cash=G.stoneWallet14.reduce((a,n,j)=>a+n*stoneValues14[j],0);G.time=10;');
assert(g.run('rankRequirements14().ready&&fundingGoal29()===120'));
let before=g.run('G.stoneWallet14[0]');assert.equal(g.run('spendLifeStone14(5)'),false);assert.equal(g.run('G.stoneWallet14[0]'),before);
g.run('G.blank18=2;G.ore=100;G.core=100;G.reserve=0');assert.equal(g.run('smith(G.people[0],0,true)'),false);assert.equal(g.run('G.blank18'),2);assert.equal(g.run('G.stoneWallet14[0]'),before);
g.run('G.people[1].xp=limit(G.people[1]);gain(G.people[1],10)');assert.equal(g.run('G.people[1].sub'),0,'low-tier auto substage cannot drain ready promotion savings');assert.equal(g.run('G.stoneWallet14[0]'),before);
g.run('sect()');assert.match(g.nodes.get('content').innerHTML,/自动经营正优先留存 120/);g.click('rankUp()');assert.equal(g.run('G.grade'),1);assert.equal(g.run('G.stoneWallet14[0]'),3);assert.equal(g.run('fundingGoal29()'),0);
g.run('G.stoneWallet14[0]=100;G.cash=G.stoneWallet14.reduce((a,n,j)=>a+n*stoneValues14[j],0);G.people[1].xp=limit(G.people[1]);gain(G.people[1],10)');assert.equal(g.run('G.people[1].sub'),1);
g.run('G.grade=0;G.rankWins14=[3,1,0];G.rankSince14=1;G.year=100;G.people[0].lv=1;G.time=12;G.stoneWallet14[0]=120;G.cash=G.stoneWallet14.reduce((a,n,j)=>a+n*stoneValues14[j],0);');assert.equal(g.run('fundingGoal29()'),120);
assert(g.run('marketCost22(30)'),'manual spending is not silently rejected');assert.equal(g.run('G.stoneWallet14[0]'),90);assert(!g.run('rankRequirements14().ready'));
g.run('G.node14=true;G.link14=false;G.people[0].lv=4;G.time=13;');assert.equal(g.run('fundingGoal29()'),300);
g.run('G.link14=true;G.rankWins14=[0,0,0];G.time=14;');assert.equal(g.run('fundingGoal29()'),0);
console.log('PASS real rank-ready funding reserves protect automatic consumption/forging/substage only, paid once by actual submit, manual spending unchanged and unlocks reserve first crossing');
// First crossing still uses the scarce human core/pioneer. Actual upper-world disciples
// improve only the existing grade-specific extraction terms; no realm view can fake the bonus.
let m=make(42);m.run('G.people[0].lv=4;G.people[0].sub=0;G.people[0].world=0;G.open=2;G.link14=true;var terms=veinMiningTerms14(3,veinBonus14(0,0));');
assert.equal(m.run('terms.domain'),0);assert.equal(m.run('terms.lo'),1);assert.equal(m.run('terms.hi'),2);
m.run('G.people[0].world=1;var spiritTerms=veinMiningTerms14(3,veinBonus14(0,0))');assert(m.run('spiritTerms.domain===1&&spiritTerms.hi>terms.hi&&spiritTerms.ch>terms.ch&&spiritTerms.cd<terms.cd'));
m.run('G.people[0].lv=8;G.people[0].world=2;var immortalTerms=veinMiningTerms14(3,veinBonus14(0,0));G.vein14.last[3]=-999;Math.random=()=>0;var beforeMined=G.vein14.total[3],beforeWallet=G.stoneWallet14[3];veinMenu14()');
assert(m.run('immortalTerms.domain===2&&immortalTerms.hi>spiritTerms.hi&&immortalTerms.ch>spiritTerms.ch&&immortalTerms.cd<spiritTerms.cd'));
m.click('mineVein14(3)');assert.equal(m.run('G.stoneWallet14[3]-beforeWallet'),m.run('immortalTerms.lo'));assert.equal(m.run('G.vein14.total[3]-beforeMined'),m.run('immortalTerms.lo'));
m.run('G.people[0].fallen=true');assert.equal(m.run('veinBonus14(0,0).domain'),0);
console.log('PASS actual upper realm residents improve existing grade-specific mining and logged extraction, not GUI view or direct currency grant');
// A non-displayed realm can have fully qualified promotion. The same shared purse
// is protected, and the player receives a direct route to the actual relevant realm.
let q=make(19);q.run('G.auto=false;G.cash=10000;syncStoneWallet14();for(let j=0;j<2;j++){G.batch=[birth()];hire(0)}clearFronts();G.queue=[];G.grade=1;G.rankSince14=1;G.year=31;G.fame=200;G.rankWins14=[8,2,0];G.towns[0].wins=8;G.towns[0].bossWins14=2;G.people.forEach(h=>{h.lv=2;h.sub=0;h.fallen=false;h.line=null;h.rolling=null;h.restUntil=0;h.hp=hpmax(h)});G.open=1;G.veinAuto14=false;G.veinGuardTarget14=0;G.veinGuards14=[];G.hunt16=null;G.bags16=[];G.stoneWallet14=[310,0,0,0];G.cash=310;land(1);G.time=1;');
assert(q.run('fundingTarget29().p===0&&fundingTarget29().fee===300'));
assert.match(q.run('fundingHint29()'),/人界/);assert.equal(q.run('attention()[1]'),'shiftTo(0)');
q.run('hub()');if(q.options().some(b=>b.cmd==='shiftTo(0)'))q.click('shiftTo(0)');else{q.run('sky()');q.click('shiftTo(0)')}
assert.equal(q.run('plane()'),0);q.run('sect()');q.click('rankUp()');assert.equal(q.run('G.grade'),2);assert.equal(q.run('G.stoneWallet14[0]'),10);
console.log('PASS shared reserve points to an eligible remote realm, actual travel and final payment');
