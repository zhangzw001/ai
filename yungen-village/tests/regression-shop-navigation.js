const assert=require('assert'),{make}=require('./helpers/player-harness');
const json=(g,s)=>JSON.parse(g.run('JSON.stringify('+s+')'));
function click(g,cmd){return g.click(cmd)}
function hub(g){if(g.run('modal'))click(g,'closePanel()');click(g,'hub()')}
function has(g,cmd){return g.options().some(x=>x.cmd===cmd&&!x.disabled)}
let g=make(83);
assert.equal(g.run('G.grade'),0);
hub(g);assert(has(g,'shopAncient14()'),'开局宗务直接可进古宝商店');assert(has(g,'sectShop14()'));
click(g,'sectShop14()');assert.equal(g.options()[0].cmd,'sectShop14()');assert.equal(g.options()[1].cmd,'shopAncient14()');click(g,'shopAncient14()');
let html=()=>g.nodes.get('content').innerHTML;
assert.match(g.nodes.get('title').textContent,/古宝商店/);assert.match(html(),/全部流派/);assert.match(html(),/指定品阶不足/);
assert.match(html(),/持有 0 枚高品灵石/);assert(g.options().filter(b=>b.cmd.startsWith('review(')).length>=12);
assert(!g.options().some(b=>b.cmd.startsWith('buyShopAncient14(')));
click(g,'shopAncient14(-1,1,0,0,0)');assert.match(html(),/须实际进驻灵界/);assert(!g.options().some(b=>b.cmd.startsWith('buyShopAncient14(')));
click(g,'shopAncient14(-1,1,1,0,0)');assert.match(html(),/本存档唯一 · 非卖品/);assert(!g.options().some(b=>b.cmd.startsWith('buyShopAncient14(')));
click(g,'shopAncient14(-1,1,2,0,0)');assert.match(html(),/玄天至宝/);assert(!g.options().some(b=>b.cmd.startsWith('buyShopAncient14(')));
g.run('G.stoneWallet14=[2000,50,100,20];G.cash=32500;G.cash=G.stoneWallet14.reduce((s,q,i)=>s+q*stoneValues14[i],0)');
click(g,'shopAncient14(-1,0,2,0,0)');click(g,'shopAncient14(-1,0,0,0,0)');
click(g,'shopAncient14(-1,0,0,0,1)');assert.match(html(),/第 2 \/ 5 页/);
let buy=g.options().find(x=>x.cmd.startsWith('buyShopAncient14('));assert(buy);
let id=Number(buy.cmd.match(/\((\d+)/)[1]),n=g.run('G.hoard['+id+']||0'),cash=g.run('G.cash'),price=json(g,'shopAncientPrice14(catalog['+id+'])');
click(g,buy.cmd);assert.match(html(),/第 2 \/ 5 页/);assert.match(g.nodes.get('title').textContent,/古宝商店/);assert.equal(g.run('G.hoard['+id+']'),n+1);assert.equal(g.run('G.cash'),cash-price.qty*[1,10,100,1000][price.grade]);
click(g,buy.cmd);assert.match(html(),/本期已售罄/);assert(!has(g,buy.cmd));
let spent=g.run('G.cash');g.run(buy.cmd);assert.equal(g.run('G.cash'),spent);assert.equal(g.run('G.hoard['+id+']'),n+2);
g.run('save(true)');g=make(83,Object.fromEntries(g.store));hub(g);click(g,'shopAncient14()');click(g,'shopAncient14(-1,0,0,0,1)');assert.match(html(),/本期已售罄/);assert.equal(g.run('G.hoard['+id+']'),n+2);
click(g,'shopAncient14(-1,0,0,2,0)');assert(has(g,'review('+id+')'));assert.match(html(),/已拥有/);
click(g,'sectShop14()');assert.match(g.nodes.get('title').textContent,/珍材商店/);let count=g.run('G.herb');click(g,'buySectMat14(0)');assert.match(g.nodes.get('title').textContent,/珍材商店/);assert.equal(g.run('G.herb'),count+25);assert(has(g,'shopAncient14()'));
g.run('G.open=1;land(1)');hub(g);click(g,'shopAncient14()');assert.match(html(),/灵界 · 古宝/);let p=g.options().find(x=>x.cmd.startsWith('buyShopAncient14('));assert(p,'本界古宝可正常购入');let upper=Number(p.cmd.match(/\((\d+)/)[1]);let before=g.run('G.hoard['+upper+']||0');click(g,p.cmd);assert.equal(g.run('G.hoard['+upper+']'),before+1);
console.log('PASS 开局宗务直达、双商店顶部切换、三界/稀有度/库存/分页、锁定原因、原页购买、售罄及重载、跨界实际购买');
