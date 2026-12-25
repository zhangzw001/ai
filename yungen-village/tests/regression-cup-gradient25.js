const assert=require('assert'),{make}=require('./helpers/player-harness');
const json=(g,s)=>JSON.parse(g.run('JSON.stringify('+s+')'));
function fixture(n,seed=41){
 const g=make(seed);
 g.run('G.auto=false;G.opts.storm=false;G.year=50;clearFronts();G.stoneWallet14=[1000,100,100,100];G.cash=G.stoneWallet14.reduce((s,q,i)=>s+q*stoneValues14[i],0);while(G.people.length<8){let b=birth(),p={id:b.id,bio:b.bio,gift:b.id%3,teacher:b.id%6,job:0,xp:0,rank:0};G.novices.push(p);addFighter(p);let h=G.people.at(-1);person(h,b.bio);birthGem(h);initBag15(h);h.hp=hpmax(h)};G.people.forEach(h=>{h.world=0;h.lv=h.i===0?3:0;h.sub=0;h.line=null;h.path=[];h.rolling=null;h.restUntil=0;delete h.deep19;h.mode="闲逛";h.hp=hpmax(h)});G.hoard[0]=2;G.hoard[2]=2;G.hoard[9]=1;cupDraft14=Array.from({length:'+n+'},(_,i)=>i);tourney()');
 return g
}
for(let n=2;n<=8;n++){
 let g=fixture(n,41+n);
 const before=json(g,'G.stoneWallet14');
 g.nodes.get('cupPrizeQty240').value='100';g.click('cupStoneInput24(0)');g.click('cupStonePrize24(1,10)');g.click('cupStonePrize24(3,1)');g.click('cupAncientPick24(0)');g.click('cupAncientPick24(2)');
 if(n>=3)g.click('cupAncientPick24(0)');
 assert.match(g.nodes.get('content').innerHTML,/预计分配/);
 g.click('startCup()');assert.equal(g.run('G.hoard[0]'),n>=3?0:1);assert.equal(g.run('G.hoard[2]'),1);
 g.run('for(let k=0;k<100&&!G.cup.done;k++)cupStep(.14);save(true)');
 g=make(41+n,Object.fromEntries(g.store));g.run('tourney()');if(!g.run('G.cup.done'))g.click('quickCup()');assert(g.run('G.cup.done'));
 const ranks=json(g,'cupRankings25(G.cup)'),rows=json(g,'cupSplit25(G.cup.prize24,cupRankings25(G.cup))');
 assert.equal(ranks.length,n);assert.equal(new Set(ranks.map(r=>r.i)).size,n);assert.deepEqual(ranks.map(r=>r.tier),json(g,'cupPreviewRanks25('+n+').map(r=>r.tier)'));
 assert.equal(ranks[0].i,0);assert.equal(ranks[1].tier,1);assert(rows[0].stones[0]>rows[1].stones[0]);assert(rows.every(r=>r.stones[0]>0));
 if(n===8)assert.deepEqual(rows.map(r=>r.stones[0]),[40,25,10,10,4,4,4,3]);
 assert.match(g.nodes.get('content').innerHTML,/名次与应得奖励/);
 const runner=ranks[1].i,oldKey=g.run('personalKey24(G.people['+runner+'])');
 g.run('G.people['+runner+'].rounds++;save(true)');g.click('prize()');
 assert.deepEqual(json(g,'G.cupResult25.rows'),rows);
 assert.equal(g.run('personalWallet24("'+oldKey+'")[0]'),rows[1].stones[0]);assert.equal(g.run('personalWallet24(G.people['+runner+'])[0]'),0);
 assert.equal(g.run('privateAncientCount24("'+oldKey+'",2)'),1);
 assert.deepEqual(json(g,'G.stoneWallet14'),before.map((v,i)=>v-[100,10,0,1][i]));
 for(let grade=0;grade<4;grade++)assert.equal(g.run('Object.values(personalState24().accounts).reduce((s,a)=>s+a.wallet['+grade+'],0)'),[100,10,0,1][grade]);
 assert.match(g.nodes.get('content').innerHTML,/奖励发放名册/);
 const balances=g.run('JSON.stringify(personalState24().accounts)');g.run('prize()');assert.equal(g.run('JSON.stringify(personalState24().accounts)'),balances);
}
const g=fixture(8);
for(let n=2;n<=8;n++)for(let qty=0;qty<101;qty++){
 let a=json(g,'cupSplit25({stones:['+qty+',1,0,0],ancients:[]},cupPreviewRanks25('+n+'))');
 assert.equal(a.reduce((s,r)=>s+r.stones[0],0),qty);assert.equal(a.reduce((s,r)=>s+r.stones[1],0),1);
 if(qty>0)assert(a.filter(r=>r.stones.some(Boolean)).length>=2);
}
g.click('cupAncientPick24(0)');g.click('cupAncientPick24(0)');g.run('cupAncientPick24(0)');assert.equal(g.run('cupPrizeDraft24.ancients.length'),2);g.click('cupAncientRemove25(0)');assert.equal(g.run('cupPrizeDraft24.ancients.length'),1);
g.nodes.get('cupPrizeQty240').value='100';g.click('cupStoneInput24(0)');g.click('startCup()');g.click('quickCup()');
// Verify upgrade of completed v14 saves uses actual old match history and old single-copy escrow.
g.run('delete G.cup.losses25;G.cup.prize24.ancient=G.cup.prize24.ancients[0];delete G.cup.prize24.ancients;save(true)');
const legacy=make(41,Object.fromEntries(g.store));legacy.run('tourney()');assert.deepEqual(json(legacy,'cupRankings25(G.cup).map(r=>r.tier)'),[0,1,2,2,3,3,3,3]);legacy.click('prize()');assert.equal(legacy.run('G.cupResult25.rows[0].stones[0]'),40);assert.equal(legacy.run('privateAncientCount24(G.people[0],0)'),1);
console.log('PASS 2–8名真实淘汰赛梯度、预览、同轮并列、八人40/25/10/10/4/4/4/3、各级整枚与小奖池、古宝多份库存、资格验证、旧档迁移、前世账户、重载和幂等');
