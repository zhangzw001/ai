const assert=require('assert'),{make}=require('./helpers/player-harness');
const g=make(42);
function menu(g,cmd){if(g.run('modal'))g.click('closePanel()');g.click('hub()');g.click(cmd)}
// User route is an actual reachable location, not a floating label.
menu(g,'sect()');assert(g.options().some(x=>x.cmd==='regions(0)'));g.click('regions(0)');assert.match(g.nodes.get('content').innerHTML,/青竹渡/);assert.match(g.nodes.get('content').innerHTML,/赤炉岭/);assert.match(g.nodes.get('content').innerHTML,/雪照关/);
g.run('G.towns[0].wins=5;G.towns[0].boss=true;clearFronts();G.queue=[];regions(1)');
assert(g.options().some(x=>x.cmd==='go(1)'&&x.label==='前往赤炉岭'));g.click('go(1)');assert.equal(g.run('G.zone'),1);assert.equal(g.run('lands[G.zone]'),'赤炉岭');
g.run('F=G.fronts[0];F.type=0;victory()');assert.equal(g.run('rankBossWins14(G.towns[1])'),0);
g.run('F.type=2;victory()');assert.equal(g.run('rankBossWins14(G.towns[1])'),1);
g.run('F.type=2;victory()');assert.equal(g.run('rankBossWins14(G.towns[1])'),2);
g.run('G.towns[0].bossWins14=undefined');assert.equal(g.run('rankBossWins14(G.towns[0])'),1,'旧版首领标识保留');
// Controlled late-stage fixture: money, years, fame, recruits, battles cannot substitute actual realm.
g.run("G.cash=100000;syncStoneWallet14();for(let i=0;i<8;i++){G.batch=[birth()];hire(0)};G.grade=3;G.rankWins14=[100,100,0];G.year=1000;G.rankSince14=100;G.fame=100000;G.towns.forEach(t=>{t.wins=100;t.boss=true;t.bossWins14=100});G.people.forEach(h=>{h.lv=3;h.sub=2;h.fallen=false;h.hp=hpmax(h)})");
assert(!g.run('rankRequirements14().ready'),'元婴后期且资源全满也不能升仙宗');
menu(g,'sect()');assert(!g.options().some(x=>x.cmd==='rankUp()'));assert.match(g.nodes.get('content').innerHTML,/化神初期/);
g.run('G.people[0].lv=4;G.people[0].sub=0;G.people[0].hp=hpmax(G.people[0])');assert(g.run('rankRequirements14().ready'));menu(g,'sect()');g.click('rankUp()');assert.equal(g.run('G.grade'),4);assert.equal(g.run('G.rankSince14'),1000);
assert(!g.run('rankRequirements14().ready'));assert.equal(g.run('rankRequirements14().plan.zoneName'),'雪照关');
g.run('G.link14=true;G.people.slice(0,3).forEach(h=>{h.lv=4;h.sub=2;h.hp=hpmax(h)})');assert(!g.run('rankRequirements14().ready'),'刚升阶且境界达标仍必须经营本阶');
g.run('G.year+=149');assert(!g.run('rankRequirements14().ready'));g.run('G.year++');assert(!g.run('rankRequirements14().ready'),'本阶需重新积累合格战绩');g.run('G.zone=2;F=G.fronts[0];F.kind=0;F.enemyRank=0;F.type=2;victory();');assert.equal(g.run('G.rankWins14[0]'),0,'低阶妖兽不可冲圣地');g.run('F.enemyRank=12;for(let i=0;i<25;i++){F.type=i<5?2:0;victory()}');assert(g.run('rankRequirements14().ready'));
g.run('G.people[6].fallen=true;G.people[7].fallen=true');assert(!g.run('rankRequirements14().ready'),'已故新增弟子不算在世门槛');g.run('G.people[6].fallen=false;G.people[7].fallen=false');assert(g.run('rankRequirements14().ready'));
menu(g,'sect()');g.click('rankUp()');assert.equal(g.run('G.grade'),5);assert(!g.run('rankRequirements14().ready'));
g.run('G.open=1;clearFronts();land(1)');assert.equal(g.run('rankRequirements14(5).plan.zoneName'),'幽月台');assert.equal(g.run('G.grade'),0);assert.equal(g.run('G.rankSince14'),g.run('G.year'));g.run('land(0)');assert.equal(g.run('G.grade'),5);assert.equal(g.run('G.rankSince14'),1150);
g.run('delete G.rankSince14;save(true)');let old=make(42,Object.fromEntries(g.store));assert.equal(old.run('G.grade'),5,'旧存档不回退已获等级');assert(old.run('Number.isFinite(G.rankSince14)'));
console.log('PASS 晋升阶段境界/在世人数/持阶年限/真实驻地胜场/首领战绩、赤炉岭实际导航、圣地贯通要求、各界独立迁移及旧档等级不回退');
