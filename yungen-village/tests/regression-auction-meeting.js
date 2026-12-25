const assert=require('assert'),{make}=require('./helpers/player-harness');
const g=make(61),json=s=>JSON.parse(g.run('JSON.stringify('+s+')'));
const total=()=>g.run("G.cash+personalTotal24()+Object.values(market22().npcs).reduce((sum,n)=>sum+n.wallet.reduce((s,q,i)=>s+q*stoneValues14[i],0),0)+market22().lots.filter(a=>a.status==='open'&&a.bidder!=null).reduce((s,a)=>s+a.price*stoneValues14[a.grade],0)");
g.run("G.people.forEach(h=>{h.mode='闲逛';h.path=[];h.line=null;h.world=0;h.marketAuto24=false;h.lv=1});G.veinGuards14=[];G.veinGuardTarget14=0;G.stoneWallet14=[5000,0,0,0];G.cash=5000;G.year=10;personalGrant24(G.people[0],0,300);personalGrant24(G.people[1],0,300);marketTick22()");
g.click('hub()');g.click('auction()');g.click('marketAttendees24()');
assert.match(g.nodes.get('content').innerHTML,/代表/);assert(g.run("marketLocalAttends24(G.people[0])&&marketLocalAttends24(G.people[1])"));
let seat=json("marketSession24().npcs.find(r=>Math.abs(G.npcs15[r.id].lv-G.people[0].lv)<=2)");
assert(seat);let args=[0,0,seat.seat,seat.id,seat.gen].join(',');
g.run("var pieceMeeting=createItem(0,1);marketNpc22("+seat.seat+").gear.push(pieceMeeting)");
g.click("marketPrivateChoose24("+[seat.seat,seat.id,seat.gen].join(',')+")");g.click("marketPrivate24("+args+")");
let id=g.run('pieceMeeting.id'),before=total(),cash=g.run('G.cash');let buy="marketPrivateDeal24("+args+","+id+",1)";
g.click(buy);assert.equal(total(),before);assert.equal(g.run('G.cash'),cash);assert(g.run('personalItems24(G.people[0]).some(e=>e.id==='+id+')'));
g.run(buy);assert.equal(total(),before);assert.equal(g.run('personalItems24(G.people[0]).filter(e=>e.id==='+id+').length'),1);
g.click('marketAttendees24()');g.click('marketLocalPrivateChoose24(0,0)');g.click('marketLocalPrivate24(1,0,0,0)');g.click('marketLocalDeal24(1,0,0,0,'+id+')');
assert.equal(total(),before);assert(!g.run('personalItems24(G.people[0]).some(e=>e.id==='+id+')'));assert(g.run('personalItems24(G.people[1]).some(e=>e.id==='+id+')'));
g.click('marketAttendees24()');g.click('marketPersonalMenu24(1,0)');g.click('marketPersonalSell24(1,0,'+id+')');
let a=json("market22().lots.find(a=>a.seller===personalKey24(G.people[1])&&a.status==='open')");assert(a);assert.equal(total(),before);
g.click('marketPersonalMenu24()');g.click('marketPersonalMenu24(0,0)');let cmd='marketPersonalBid24(0,0,'+a.id+')';g.click(cmd);
assert.equal(total(),before);g.run(cmd);assert.equal(total(),before);
g.run('save(true)');let re=make(61,Object.fromEntries(g.store));assert(re.run("market22().lots.find(a=>a.id==="+a.id+").bidder==='disciple:0:0'"));
g.run("G.people[0].fallen=true;G.people[0].rounds=1;marketSettle22(market22().lots.find(a=>a.id==="+a.id+"));");
assert.equal(total(),before);assert(g.run("personalItems24('disciple:0:0').some(e=>e.id==="+id+")"));assert(!g.run("personalItems24('disciple:0:1').some(e=>e.id==="+id+")"));
console.log('PASS 实际参会名册→外宗私下买入→同门买卖→个人寄售与竞价、重复点击/实名重载/旧世交割，宗门个人外宗总灵石守恒');
// Long-running personal market with actual wallet API and no free money. Only NPC mining
// may increase the sum of all wallets and escrow. Real materials fund NPC artifact supply.
const h=make(72);
h.run("G.people.forEach(h=>{h.mode='闲逛';h.path=[];h.line=null;h.world=0;h.marketAuto24=true;h.lv=1});G.veinGuards14=[];G.veinGuardTarget14=0;G.stoneWallet14=[9000,0,0,0];G.cash=9000;G.people.forEach(h=>personalGrant24(h,0,500));G.year=1;marketTick22()");
let net=()=>h.run("G.cash+personalTotal24()+Object.values(market22().npcs).reduce((sum,n)=>sum+n.wallet.reduce((s,q,i)=>s+q*stoneValues14[i],0),0)+market22().lots.filter(a=>a.status==='open'&&a.bidder!=null).reduce((s,a)=>s+a.price*stoneValues14[a.grade],0)-market22().mined.reduce((s,q,i)=>s+q*stoneValues14[i],0)");
let expected=net(),personalSeen=false;
for(let year=2;year<=1001;year++){h.run('G.year='+year+';marketTick22()');assert.equal(net(),expected,'资金守恒第'+year+'年');if(h.run("market22().lots.some(a=>marketPersonal24(a.seller)||marketPersonal24(a.bidder))"))personalSeen=true;}
assert(personalSeen,'发生真实自动个人交易');assert(h.run('market22().stats.rounds>=100'));
console.log('PASS 1000年100+场宗门、个人、NPC与托管逐年守恒，自动弟子真实参与');
// Busy disciples are able to participate through a proxy without changing their tasks.
// Natural game ticks (not artificial year increments) create a real session and list
// extra personal inventory while they perform ordinary game tasks.
const natural=make(88);
natural.run("G.people[0].marketAuto24=true;personalItems24(G.people[0]).push(createItem(0,1),createItem(0,1),createItem(1,1))");
natural.wait(65,.05);
natural.click('hub()');natural.click('auction()');natural.click('marketAttendees24()');
assert(natural.run("marketSession24().local.length>0"),'ordinary simulation has real attendee slots');
assert(natural.run("market22().lots.some(a=>marketPersonal24(a.seller))||market22().history.some(a=>marketPersonal24(a.seller))"),'ordinary simulation has a real personal consignment');
const busy=make(91);
busy.run("G.people[0].mode='做工';G.people[0].path=[{x:65,y:80}];G.people[0].marketAuto24=false;G.veinGuards14=[];G.veinGuardTarget14=0;G.stoneWallet14=[5000,0,0,0];G.cash=5000;personalGrant24(G.people[0],0,500);G.year=20;marketTick22()");
assert(busy.run("marketLocalAttends24(G.people[0])"));assert.match(busy.run("marketLocalMode24(G.people[0])"),/传讯委托/);
// A real NPC consignment is acquired through the visible personal bidding button.
busy.run("var gearRefund=createItem(0,0);var seatRefund=marketSession24().npcs[0].seat;marketNpc22(seatRefund).gear.push(gearRefund);marketNpc22(seatRefund).gear.pop();var lotRefund=marketAdd22(seatRefund,'gear',{item:gearRefund},0,20)");
let refundId=busy.run("lotRefund.id");
busy.click('hub()');busy.click('auction()');busy.click('marketPersonalMenu24()');busy.click('marketPersonalMenu24(0,0)');busy.click('marketPersonalBid24(0,0,'+refundId+')');
let paid=busy.run("personalWallet24('disciple:0:0')[0]"),escrow=busy.run('lotRefund.price');
assert.equal(busy.run("G.people[0].mode"),'做工');assert.equal(busy.run("G.people[0].path.length"),1);
busy.run("G.people[0].fallen=true;G.people[0].rounds=1;var otherSeat=marketSession24().npcs.find(r=>r.seat!==seatRefund&&marketNpc22(r.seat).wallet[0]>=marketNext22(lotRefund)).seat;marketOffer22(lotRefund,otherSeat,marketNext22(lotRefund))");
assert.equal(busy.run("personalWallet24('disciple:0:0')[0]"),paid+escrow);assert.equal(busy.run("personalWallet24('disciple:0:1')[0]"),0);
assert(!busy.run("marketOffer22(lotRefund,'disciple:0:0',marketNext22(lotRefund))"),'old incarnation may receive refunds, never bid again');
console.log('PASS 自然游戏推进真实出席与寄售、忙碌传讯不打断生产、转世旧账户超价退款且不能继续发起');
// Actual market social entry, no stub attendance: both sides must be current seats.
const meet=make(82);
meet.run("G.people.forEach(h=>{h.world=0;h.lv=1;h.hp=hpmax(h);h.marketAuto24=false;h.restUntil=0;h.rolling=null;delete h.deep19});G.year=10;G.area14=0;marketTick22();Math.random=()=>.01");
meet.click('hub()');meet.click('auction()');meet.click('marketAttendees24()');
let npc=JSON.parse(meet.run("JSON.stringify(marketSession24().npcs.find(r=>Math.abs(G.npcs15[r.id].lv-G.people[0].lv)<=2))"));
meet.click('auctionAffinityMenu24('+[npc.id,npc.gen]+')');
let ac=meet.options().find(b=>b.cmd.startsWith('realmAffinityVisit23(0,'));assert(ac,'real meeting visitor button');
let old=meet.run('realmAffinity23(G.people[0],G.npcs15['+npc.id+'])');
meet.click(ac.cmd);assert(meet.run('realmAffinity23(G.people[0],G.npcs15['+npc.id+'])')>old);
meet.run('G.year+=10;marketSession24().local=[];var n=G.npcs15['+npc.id+'];assertMissing24=realmAffinityBlock23(G.people[0],n,"auction")');
assert(meet.run('typeof assertMissing24==="string"&&assertMissing24.length>0'));
console.log('PASS 真实参会名册→外宗结交增加原好感记录，未出席限制');
