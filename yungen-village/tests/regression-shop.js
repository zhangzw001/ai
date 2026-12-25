const assert=require('assert'),{make}=require('./helpers/player-harness');
const json=(g,code)=>JSON.parse(g.run('JSON.stringify('+code+')'));
function menu(g,cmd){if(g.run('modal'))g.click('closePanel()');g.click('hub()');g.click(cmd)}
let g=make(42);
g.run('G.cash=50000;G.stoneWallet14=[50000,0,0,0];syncStoneWallet14()');
menu(g,'sectShop14()');assert(!g.options().some(b=>b.cmd==='buyTaichu14()'));
let before=g.run('G.cash'),seeds=g.run('G.seeds||0');g.run('buyTaichu14()');assert.equal(g.run('G.cash'),before);assert.equal(g.run('G.seeds||0'),seeds);
assert(!g.run('veinUnlocked14(3)'),'开局不能采极品');
g.run("G.people[0].lv=3;G.people[0].sub=2;G.people[0].xp=limit(G.people[0])-1;G.people[0].line=null;G.people[0].mode='闲逛';delete G.people[0].deep19");
assert(!g.run('veinUnlocked14(3)'),'元婴后期未圆满仍不可采极品');
g.run('G.people[0].xp=limit(G.people[0]);G.cash=500;G.stoneWallet14=[500,0,0,0]');
assert(g.run('veinUnlocked14(3)&&pioneerCore14()'),'元婴圆满开放核心裂隙');
menu(g,'dewGuide14(0)');assert(g.options().some(b=>b.cmd==='veinMenu14()'));assert(!g.options().some(b=>b.cmd==='buyAndGrantDew14(0)'));
g.click('veinMenu14()');g.run('Math.random=()=>.999');
for(let i=0;i<8;i++){
  g.run('G.time+=40;veinMenu14()');assert(g.options().some(x=>x.cmd==='mineVein14(3)'));g.click('mineVein14(3)');
  assert.equal(g.run('G.stoneWallet14[3]'),i===7?1:0);
}
assert.equal(g.run('G.cash'),1500,'预化神只采出一枚极品，无额外灵石奖励');assert.equal(g.run('G.vein14.coreDry14'),0);
menu(g,'dewGuide14(0)');g.click('buyAndGrantDew14(0)');assert.equal(g.run('G.cash'),500);assert.deepEqual(json(g,'G.stoneWallet14'),[500,0,0,0]);assert.equal(g.run('G.seeds||0'),0);assert(g.run('G.people[0].seed14&&trialReady(G.people[0])'));
g.run('save(true)');let re=make(42,Object.fromEntries(g.store));assert(re.run('G.people[0].seed14'));assert.deepEqual(json(re,'G.stoneWallet14'),[500,0,0,0]);
// Automated and manual mining share actual pioneer pity and a one-stone reserve.
re.run("G.people[0].seed14=false;G.veinAuto14=true;G.puppets14=[{job:'vein',dur14:100}];G.vein14.coreDry14=7;G.time+=40;Math.random=()=>.999;autoMineTick14()");
assert.equal(re.run('G.stoneWallet14[3]'),1);assert.equal(re.run('veinReserve14(3)'),1);let tries=re.run('G.vein14.tries[3]');re.run('G.time+=40;autoMineTick14()');assert.equal(re.run('G.vein14.tries[3]'),tries);
// Actual shop page, one purchase each exact grade; all items add to canonical game inventories.
g=make(73);g.run('G.people[0].lv=4;G.people[0].sub=0;G.stoneWallet14=[1000,200,100,30];G.cash=43000;G.cash=G.stoneWallet14.reduce((n,q,i)=>n+q*stoneValues14[i],0)');
menu(g,'sectShop14()');let items=json(g,'sectShopItems14');
for(let i=0;i<items.length;i++){
  let a=items[i],wallet=json(g,'G.stoneWallet14'),qty=g.run('shopItemQty14(sectShopItems14['+i+'])'),cash=g.run('G.cash');
  assert(g.options().some(x=>x.cmd==='buySectMat14('+i+')'));
  g.click('buySectMat14('+i+')');wallet[a.grade]-=a.qty;
  assert.deepEqual(json(g,'G.stoneWallet14'),wallet);assert.equal(g.run('G.cash'),cash-a.qty*[1,10,100,1000][a.grade]);
  assert.equal(g.run('shopItemQty14(sectShopItems14['+i+'])'),qty+a.amount);
}
g.click('shopAncient14()');let btn=g.options().find(b=>b.cmd.startsWith('buyShopAncient14('));assert(btn,'古宝商店有可直接购买的具名古宝');
let id=Number(btn.cmd.match(/\((\d+)/)[1]),n=g.run('G.hoard['+id+']'),cash=g.run('G.cash'),price=json(g,'shopAncientPrice14(catalog['+id+'])');
g.click(btn.cmd);g.click(btn.cmd);assert.equal(g.run('G.hoard['+id+']'),n+2);assert.equal(g.run('G.cash'),cash-2*price.qty*[1,10,100,1000][price.grade]);
cash=g.run('G.cash');let unique=g.run('G.hoard[100]');g.run('buyShopAncient14(100);buyShopAncient14(200);buyShopAncient14(-1);buyShopAncient14(50)');
assert.equal(g.run('G.cash'),cash);assert.equal(g.run('G.hoard[100]'),unique);
g.run('save(true)');re=make(73,Object.fromEntries(g.store));assert.equal(re.run('G.hoard['+id+']'),n+2);assert.equal(re.run('G.cash'),cash);
console.log('PASS 太初露严格极品支付、元婴圆满核心裂隙8次保底、手动自动共用储备、11种珍材实际购买与多次具名古宝且禁止出售唯一灵宝、存档不重复');
