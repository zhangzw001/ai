const assert=require('assert'),{make}=require('./helpers/player-harness');
function click(g,cmd){return g.click(cmd)}
function openMarket(g){if(g.run('modal'))click(g,'closePanel()');click(g,'hub()');click(g,'auction()');assert.match(g.nodes.get('title').textContent,/万宝拍卖行/)}
const json=(g,s)=>JSON.parse(g.run('JSON.stringify('+s+')'));
const total=g=>g.run("G.cash+Object.values(market22().npcs).reduce((sum,n)=>sum+n.wallet.reduce((s,q,i)=>s+q*stoneValues14[i],0),0)+market22().lots.filter(a=>a.status==='open'&&a.bidder!=null).reduce((s,a)=>s+a.price*stoneValues14[a.grade],0)");
let g=make(19);
assert.equal(g.run('G.grade'),0);
openMarket(g);
assert(g.run("market22().lots.some(a=>a.status==='open'&&a.type==='mat')"),'开局真实小批库存即有拍品');
assert.match(g.nodes.get('content').innerHTML,/面板打开时游戏时间暂停/);
assert.match(g.nodes.get('content').innerHTML,/需要 .*初品灵石/);
let list=json(g,'market22().lots');
openMarket(g);assert.deepEqual(json(g,'market22().lots'),list);
click(g,'closePanel()');click(g,'hub()');click(g,'veinMenu14()');
g.run('var originalRandom=Math.random;Math.random=()=>0');click(g,'mineVein14(0)');g.run('Math.random=originalRandom');openMarket(g);
let material=json(g,"market22().lots.find(a=>a.status==='open'&&a.type==='mat'&&a.grade===0&&marketNext22(a)<=G.stoneWallet14[0])");
let before=total(g),q=g.run('G.'+material.data.key);
click(g,'marketBid22('+material.id+')');assert.equal(total(g),before);
g.run('save(true)');g=make(19,Object.fromEntries(g.store));openMarket(g);
assert(g.run("market22().lots.find(a=>a.id==="+material.id+").bidder==='player'"));
assert.match(g.nodes.get('content').innerHTML,/已托管/);
g.run('G.year=6;marketTick22()');assert.equal(g.run('G.'+material.data.key),q+material.data.qty);
openMarket(g);assert.match(g.nodes.get('content').innerHTML,/本界本场已结束/);
// Real NPC stock creates an actual gear listing, bought from the actual UI with a full bag.
g.run("G.year=10;G.stoneWallet14=[10000,0,0,0];G.cash=10000;G.bag=Array.from({length:72},()=>createItem(0,1));var wanted=createItem(1,1);marketNpc22((G.area14||0)*6).gear.push(wanted);marketTick22();");
openMarket(g);let gear=json(g,"market22().lots.find(a=>a.status==='open'&&a.type==='gear'&&a.data.item.id===wanted.id)");
assert(gear);let original=json(g,'G.bag.map(e=>e.id)'),ore=g.run('G.ore'),expected=json(g,'wanted'),price=g.run("marketNext22(market22().lots.find(a=>a.id==="+gear.id+"))");
before=total(g);click(g,'marketBid22('+gear.id+')');assert.equal(total(g),before);let cash=g.run('G.cash');
g.run("G.year=15;marketTick22()");
assert.equal(g.run('G.cash'),cash);assert.deepEqual(json(g,'G.bag.map(e=>e.id)'),original);assert.equal(g.run('G.ore'),ore);
assert.deepEqual(json(g,"market22().claims.find(c=>c.lot==="+gear.id+").item"),expected);
openMarket(g);click(g,'marketClaimsMenu22()');assert.match(g.nodes.get('content').innerHTML,/宝库已满/);
g.run('save(true)');g=make(19,Object.fromEntries(g.store));openMarket(g);click(g,'marketClaimsMenu22()');
assert.deepEqual(json(g,'market22().claims[0].item'),expected);
click(g,'vault()');click(g,'auction()');click(g,'marketSell22()');click(g,'sellMarketItem22('+original[0]+')');
click(g,'marketClaimsMenu22()');click(g,'marketClaim22('+gear.id+')');assert.equal(g.run('G.cash'),cash);
assert.equal(g.run('G.bag.length'),72);assert(g.run('G.bag.some(e=>e.id==='+expected.id+'&&e.marketProtected22)'));
g.run('marketClaim22('+gear.id+')');assert.equal(g.run('G.bag.filter(e=>e.id==='+expected.id+').length'),1);
// Full-bag unsold consignment must go to exact same claim locker, even after realm change.
let cons=json(g,"market22().lots.find(a=>a.status==='open'&&a.seller==='player')");
assert(cons);g.run("G.open=1;land(1);G.year="+cons.end+";marketTick22()");
assert(g.run("market22().claims.some(c=>c.lot==="+cons.id+"&&c.item.id==="+original[0]+")"));
g.run('save(true)');g=make(19,Object.fromEntries(g.store));openMarket(g);click(g,'marketClaimsMenu22()');
assert.equal(g.run("market22().claims.filter(c=>c.lot==="+cons.id+").length"),1);
assert.equal(g.run('G.bag.length'),72);
console.log('PASS 实际宗门/宝库拍卖入口、开局0阶首场、灵脉买入与托管重载、闭市提示、满仓买入/领取、流拍跨界不毁原件、不重复结算');
