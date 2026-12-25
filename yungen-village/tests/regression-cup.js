const assert=require('assert'),{make}=require('./helpers/player-harness');
let g=make(42);
function enter(g){if(g.run('modal'))g.click('closePanel()');g.click('hub()');g.click('sect()');g.click('tourney()')}
enter(g);
assert.match(g.nodes.get('title').textContent,/宗门大比/);
assert.match(g.nodes.get('content').innerHTML,/第 50 年开放/);
assert(!g.options().some(b=>b.cmd==='startCup()'),'before due year no enrollment');
g.click('closePanel()');
g.wait(24); // natural production/patrol with auto enabled
g.run('G.stoneWallet14[0]=200;G.cash=200;syncStoneWallet14();G.year=50;cupReminder24()');
enter(g);
assert(g.options().some(b=>b.cmd==='startCup()'),'opening at grade zero, no rank gate');
assert(g.run('G.auto'));
let busyCount=g.run('G.people.filter(h=>h.line!=null||h.mode==="做工").length');
let live=g.run('JSON.stringify(G.people.map(h=>[h.hp,h.mp,h.sp,h.charm15,h.line,h.mode]))'),front=g.run('JSON.stringify(G.fronts)'),time=g.run('G.time');
g.click('startCup()');
assert(g.run('G.cup.entrants&&Object.keys(G.cup.entrants).length>=2'));
assert.equal(g.run('G.stoneWallet14[0]'),200);
assert(g.run('Object.values(G.cup.entrants).every(u=>u.mp===u.maxMp&&u.sp===u.maxSp)'));
g.run('showCup(.3);save(true)');
let state=g.run('JSON.stringify(G.cup)'),stored=Object.fromEntries(g.store);
assert.equal(g.run('JSON.stringify(G.people.map(h=>[h.hp,h.mp,h.sp,h.charm15,h.line,h.mode]))'),live);
assert.equal(g.run('JSON.stringify(G.fronts)'),front);assert.equal(g.run('G.time'),time);
g=make(42,stored);assert.equal(g.run('JSON.stringify(G.cup)'),state);enter(g);
g.click('quickCup()');assert(g.run('G.cup.done'));assert(g.options().some(b=>b.cmd==='prize()'));
let pre=g.run('JSON.stringify([G.cups,G.jade,G.fame])');g.run('save(true)');g=make(42,Object.fromEntries(g.store));enter(g);
g.click('prize()');let post=g.run('JSON.stringify([G.cups,G.jade,G.fame])');
assert.notEqual(pre,post);assert(g.run('!G.cup'));g.run('prize()');assert.equal(g.run('JSON.stringify([G.cups,G.jade,G.fame])'),post);
g=make(42,Object.fromEntries(g.store));assert.equal(g.run('JSON.stringify([G.cups,G.jade,G.fame])'),post);
g.run('G.year=100;cupReminder24();G.open=1;G.people[0].world=1;G.people[0].lv=4;G.people[0].hp=hpmax(G.people[0]);G.people[0].restUntil=0;delete G.people[0].riftRecovery14;delete G.people[0].deep19;G.people[0].rolling=null;G.people[1].world=1;G.people[1].lv=1;cupSetWorld14(1)');
assert(g.run('cupAvailable14(1).length===1'));assert(!g.options().some(b=>b.cmd==='startCup()'));
g.run('G.people[1].lv=5;G.people[1].hp=hpmax(G.people[1]);G.people[1].restUntil=0;G.people[1].rolling=null;delete G.people[1].deep19;G.people[0].restUntil=0;G.people[0].rolling=null;delete G.people[0].deep19;cupDraft14=null;tourney()');assert(g.options().some(b=>b.cmd==='startCup()'));
g.click('startCup()');assert(g.run('G.cup.world===1&&G.cup.ids.every(i=>G.people[i].world===1)'));
g.run('for(let k=0;k<1000&&!G.cup.done;k++)showCup(.1)');assert(g.run('G.cup.done'));assert(g.options().some(b=>b.cmd==='prize()'));assert.equal(g.run('G.cup.ids[0]'),1,'larger realm always wins');let humanFame=g.run('G.fame'),spiritFame=g.run('G.pages[1].fame');g.click('prize()');assert.equal(g.run('G.fame'),humanFame);assert.equal(g.run('G.pages[1].fame'),spiritFame+20);
console.log('PASS grade0 real entry, free scheduled enrollment, healthy busy mirror enrollment '+busyCount+', isolated patrols/resources, reload and prize idempotency, realm eligibility and suppression');
// Pausing a mirror tournament must not stop aging or permit indefinite lifespan.
const p=make(211);p.run('G.year=50;G.stoneWallet14[0]=100;G.cash=100;G.people.forEach(h=>{h.line=null;h.restUntil=0;h.rolling=null;delete h.deep19;h.hp=hpmax(h)});tourney()');p.click('startCup()');p.click('save(true);closePanel()');p.run('G.people[0].bio.age=spanYears(G.people[0]);G.people[0].line=null;ageTick(0)');assert(p.run('G.people[0].fallen&&G.cup&&!G.cup.done'));p.run('tourney()');p.click('quickCup()');p.click('prize()');assert(p.run('G.people[0].fallen&&!G.cup'));
console.log('PASS 暂停镜像赛不会冻结真实寿元或复活死者');
