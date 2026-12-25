const assert=require('assert'),{make}=require('./helpers/player-harness');
const g=make(772),json=s=>JSON.parse(g.run('JSON.stringify('+s+')'));
g.run("G.grade=1;G.people[0].lv=4;G.stoneWallet14=[2000,100,20,5];G.cash=10000;G.cash=G.stoneWallet14.reduce((n,q,i)=>n+q*stoneValues14[i],0);G.open=2;G.year=1;marketTick22()");
const total=()=>g.run("G.cash+Object.values(market22().npcs).reduce((sum,n)=>sum+n.wallet.reduce((s,q,i)=>s+q*stoneValues14[i],0),0)+market22().lots.filter(a=>a.status==='open'&&a.bidder!=null).reduce((s,a)=>s+a.price*stoneValues14[a.grade],0)");
const mined=()=>g.run("market22().mined.reduce((s,q,i)=>s+q*stoneValues14[i],0)");
const original=total()-mined();
for(let year=2;year<=1001;year++){
 g.run('G.year='+year+';marketTick22();');
 if(year%10===0)g.run("var lotLong=market22().lots.find(a=>a.status==='open'&&a.type==='mat'&&a.grade===0&&a.bidder!=='player');if(lotLong)marketOffer22(lotLong,'player',marketNext22(lotLong));");
 assert.equal(total()-mined(),original,'currency conservation year '+year);
 assert(g.run("Object.values(market22().npcs).every(n=>n.wallet.every(q=>Number.isSafeInteger(q)&&q>=0))"));
}
let stats=json('market22().stats');assert(stats.rounds>=100);assert(stats.sold>0);assert(stats.refunds>0);
g.run("G.salesL=5000;G.herb=0;contributionMenu22()");let money=g.run('G.cash');for(let i=0;i<4;i++)g.run('redeemContribution22(0)');assert.equal(g.run('G.herb'),75);assert.equal(g.run('G.cash'),money);assert.equal(g.run('G.contributionSpent22'),360);
g.run("redeemContribution22(4);useBookCoupon22()");assert.equal(g.run('G.bookCoupons22'),0);assert.equal(g.run('G.cash'),money);
console.log('PASS 100+场、1000年逐年市场矿产及结算守恒，贡献限量，功法券不兑换灵石；'+JSON.stringify(stats));
// Each real mining worker is committed to at most one vein during its shift; manual mining unaffected.
const h=make(93);
h.run("G.people[0].lv=4;G.veinAuto14=true;G.veinGuardTarget14=1;G.puppets14=[];G.veinGuards14=[0];G.veinGuardManual14=[];G.people[0].line=null;G.people[0].mode='灵脉驻守';G.stoneWallet14=[0,0,0,0];G.cash=0;G.vein14.last=[-999,-999,-999,-999];G.vein14.tries=[0,0,0,0];G.vein14.jobs22={};autoMineTick14();autoMineTick14()");
assert.equal(h.run('G.vein14.tries.reduce((s,n)=>s+n,0)'),1);
h.run("G.people.slice(3).forEach(v=>v.fallen=true);reconcileGuards14()");
assert.equal(h.run('guardAutoQuota14()'),0);assert.equal(h.run('G.veinGuards14.length'),0);
console.log('PASS 矿工单班单层，三名在世释放自动驻守')
const low=make(94);
low.run("G.people[0].lv=4;G.veinAuto14=true;G.veinGuardTarget14=0;G.veinGuards14=[];G.puppets14=[{uid14:999,tier:3,job:'vein',dur14:100}];G.stoneWallet14=[0,0,0,0];G.cash=0;G.vein14.last=[-999,-999,-999,-999];G.vein14.tries=[0,0,0,0];G.vein14.jobs22={};autoMineTick14()");
assert.equal(low.run('G.vein14.tries[3]'),0,'低阶机关不能采极品层');assert.equal(low.run('G.vein14.tries[2]'),0);
