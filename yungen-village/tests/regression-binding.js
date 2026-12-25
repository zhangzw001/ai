const assert=require('assert'),{make}=require('./helpers/player-harness');
const g=make(42);let id=g.run('catalog.find(a=>a.t===0&&a.k===school(G.people[0])).id');
g.run('G.hoard['+id+']=1;G.cash=500;syncStoneWallet14();G.batch=[{...birth(),id:1}];hire(0);G.people[6].line=null;G.people[6].mode="闲逛";G.people[6].path=[];G.people[6].timer=100');
g.click('closePanel()');g.run('G.people[0].line=0;G.people[0].mode="交战";bindAsk13(0,'+id+')');
assert.match(g.nodes.get('content').innerHTML,/出征归峰后/);g.click('bindFinal13(0,'+id+',-1)');
assert(g.run('G.people[0].bindPending13.id==='+id+'&&!G.people[0].sigil.bound'));assert.equal(g.run('owner11('+id+').length'),1);
g.run('bindAsk13(6,'+id+')');assert.match(g.nodes.get('content').innerHTML,/无空闲该宝物/);assert(!g.options().some(b=>b.cmd.startsWith('bindFinal13')));
g.run('save(true)');let r=make(42,Object.fromEntries(g.store));
assert(r.run('G.people[0].bindPending13.id==='+id));assert.equal(r.run('owner11('+id+').length'),1);
r.run('G.people[0].line=null;G.people[0].mode="闲逛";G.people[0].path=[];G.people[0].timer=100');r.wait(2);
assert(r.run('G.people[0].sigil.bound&&G.people[0].ancient==='+id+'&&!G.people[0].bindPending13'));assert.equal(r.run('G.hoard['+id+']'),1);assert.equal(r.run('owner11('+id+').length'),1);
r.run('bindFinal13(6,'+id+',-1)');assert(!r.run('G.people[6].sigil.bound'));r.run('save(true)');let again=make(42,Object.fromEntries(r.store));assert(again.run('G.people[0].sigil.bound'));assert.equal(again.run('owner11('+id+').length'),1);
// Rank and actual inventory validation not bypassed by queuing.
let h=make(73),unique=h.run('catalog.find(a=>a.t===1&&a.k===school(G.people[0])).id');
h.run('G.hoard['+unique+']=1;G.grade=0;G.maxGrade12=0;bindAsk13(0,'+unique+')');assert.match(h.nodes.get('content').innerHTML,/宗门须达到/);assert(!h.options().some(b=>b.cmd.startsWith('bindFinal13')));
h.run('G.hoard['+id+']=1;G.people[0].line=0;G.people[0].mode="交战";bindFinal13(0,'+id+',-1)');assert.equal(h.run('owner11('+id+').length'),1);h.click('cancelBind13(0)');assert.equal(h.run('owner11('+id+').length'),0);
// Self-forge queued during work charges only when actual start, and exact in-game years finish.
h=make(2026);h.run('G.ore=999;G.core=999;G.jade=999;G.people[0].mode="做工";bindAsk13(0,-1,0)');h.click('bindFinal13(0,-1,0)');assert.equal(h.run('G.ore'),999);assert(h.run('G.people[0].bindPending13.id===-1'));h.click('closePanel()');h.run('G.people[0].mode="闲逛";G.people[0].path=[];G.people[0].timer=100');h.wait(2);
assert(h.run('G.people[0].deep19.kind==="forge"&&!G.people[0].bindPending13'));assert.equal(h.run('G.ore'),993);assert.equal(h.run('G.core'),997);assert.equal(h.run('G.jade'),998);
let end=h.run('G.people[0].deep19.end');h.run('G.year='+end+';year19(G.people[0])');assert(h.run('G.people[0].sigil.bound&&G.people[0].sigil.craft===0'));assert(!h.run('G.people[0].deep19'));
let legacy=make(42),a=legacy.run('catalog.find(a=>a.t===0&&a.k===school(G.people[0])).id');legacy.run('G.hoard['+a+']=1;G.people[0].ancient='+a+';G.people[0].mode="闲逛";G.people[0].line=null;G.people[0].path=[];bindAsk13(0,'+a+')');legacy.click('bindFinal13(0,'+a+',-1)');assert(legacy.run('G.people[0].sigil.bound'));assert.equal(legacy.run('G.hoard['+a+']'),1);assert.equal(legacy.run('owner11('+a+').length'),1,'旧临时认主转换永久绑定不需第二份');
console.log('PASS 本命契约明确资格、战斗排队/归峰绑定、唯一复制防重复、旧档重载、取消预约归还、生产中预约及实际多年铸造');
