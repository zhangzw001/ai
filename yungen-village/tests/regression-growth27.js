const assert=require('assert'),{make,prepareRiftParty}=require('./helpers/player-harness');
const json=(g,x)=>JSON.parse(g.run('JSON.stringify('+x+')'));
const html=g=>g.nodes.get('content').innerHTML;
// Fixed character states: every major realm gets the advertised post-cap gain, not merely a few flat raw points.
let g=make(42);
g.run('G.auto=false;clearFronts();G.queue=[];var h=G.people[0];h.gear=[];h.ancient=null;h.world=0;G.tech=[0,0,0];G.relic=[0,0,0];G.maxGrade12=0;');
for(let lv=0;lv<12;lv++){
 g.run('h.lv='+lv+';h.sub=2;G.grade=0;h.n=0;h.hp=hpmax(h);h.mp=maxi15(h);h.sp=mind15(h)');
 let base=json(g,'[hitPower13(h),hpmax(h),maxi15(h),mind15(h)]'),cost=json(g,'itemCosts15(stats15(h),11)');
 let prev=base;
 for(let n=1;n<=5;n++){
  g.run('G.grade='+n);let v=json(g,'[hitPower13(h),hpmax(h),maxi15(h),mind15(h)]');
  assert(v.every((x,j)=>x>prev[j]),'every rank increases all four actual stats at lv '+lv);prev=v;
 }
 prev.forEach((x,j)=>assert(Math.abs(x/base[j]-[1.3,1.45,1.3,1.3][j])<.02,'real 30/45/30/30% at realm '+lv));
 assert.deepEqual(json(g,'itemCosts15(stats15(h),11)'),cost,'capacity increase must not raise cast cost');
}
g.run('G.grade=0;h.lv=10;h.sub=0;var before=hitPower13(h);G.tech=[8,8,8];G.relic=[99,99,99]');
assert(g.run('rankHeroPerk27(h,0)===.24 && Math.abs(rankHeroPerk27(h,1)-.34)<1e-9 && Math.abs(rankHeroPerk27(h,4)-.35)<1e-9'));
assert(g.run('hitPower13(h)>before*1.23'));
g.run('G.grade=5;G.open=2;G.pages[1].grade=1;G.pages[2].grade=3;G.pages[1].tech=[0,0,0];G.pages[1].relic=[0,0,0];h.world=1;h.lv=6;h.sub=1;var realmStat=[hitPower13(h),hpmax(h),maxi15(h),mind15(h)]');
assert(g.run('rankHeroPerk27(h,0)===.05'));assert(g.run('rankMining27()===.30&&limitPeople()===48'));
g.run('land(1)');assert.deepEqual(json(g,'[hitPower13(h),hpmax(h),maxi15(h),mind15(h)]'),json(g,'realmStat'),'view switch must not alter same disciple stats');
g.run('land(2)');assert.deepEqual(json(g,'[hitPower13(h),hpmax(h),maxi15(h),mind15(h)]'),json(g,'realmStat'));
assert(g.run('rankHeroPerk27(structuredClone(h),0)===0'),'not applied to outsiders');
// Actual successful submissions in all realms, with exact grade fee and the displayed, real one-time package.
for(let p=0;p<3;p++){
 g=make(43+p);g.run('G.auto=false;G.cash=100000;syncStoneWallet14();for(let j=0;j<8;j++){G.batch=[birth()];hire(0)}clearFronts();G.open=2;G.link14=true;land('+p+');G.grade=4;G.rankRewards27['+p+']=4;G.year=1000;G.rankSince14=1;G.rankWins14=[25,5,0];G.fame=5000;G.zone=2;var q=rankPlan14(5);G.people.forEach((h,i)=>{h.fallen=false;h.world='+p+';h.lv=Math.floor(q.prime/3);h.sub=q.prime%3;h.rolling=null;h.restUntil=0;h.line=null;h.hp=hpmax(h);h.mp=maxi15(h);h.sp=mind15(h)});G.people[1].restUntil=G.time+600;G.people[1].hp=1;G.stoneWallet14=[3000,10,20,9];G.cash=14100;G.cash=G.stoneWallet14.reduce((a,n,j)=>a+n*stoneValues14[j],0);');
 assert(g.run('rankRequirements14().ready'));let before=json(g,'rankGiftKeys27.map(k=>G[k])'),expected=json(g,'rankGift27('+p+',5)');
 let wallet=json(g,'G.stoneWallet14');
 g.run('sect()');assert.match(html(g),/气血上限 \+45%/);assert.match(html(g),/晋升礼/);assert(g.options().some(b=>b.cmd==='rankUp()'));
 g.click('rankUp()');assert.equal(g.run('G.grade'),5);assert.equal(g.run('G.people[1].hp'),1,'1HP recovery not bypassed');assert(g.run('G.people[0].hp===hpmax(G.people[0])'));
 let after=json(g,'rankGiftKeys27.map(k=>G[k])');after.forEach((x,j)=>assert(j===1?x>=before[j]+expected[j]:x===before[j]+expected[j]));
 assert.deepEqual(json(g,'G.stoneWallet14'),[0,...wallet.slice(1)]);assert.equal(g.run('G.rankRewards27['+p+']'),5);
 g.run('rankUp();save(true)');let re=make(43+p,Object.fromEntries(g.store));
 assert.deepEqual(json(re,'rankGiftKeys27.map(k=>G[k])'),after,'repeated submit and load grant once');assert.deepEqual(json(re,'G.stoneWallet14'),[0,...wallet.slice(1)]);
 assert(g.run('rankHeroPerk27(G.people[0],0)===.30'));
}
// Older attained grade receives the package once, including non-viewed local inventories.
g=make(42);g.run('G.grade=2;G.open=1;G.pages[1].grade=3;delete G.rankRewards27;save(true)');
let prev=json(g,'[G.scroll,G.insight,G.herb,G.pages[1].herb,G.cash]');let cum=json(g,'[rankGift27(0,1)[0]+rankGift27(0,2)[0]+rankGift27(1,1)[0]+rankGift27(1,2)[0]+rankGift27(1,3)[0],rankGift27(0,1)[1]+rankGift27(0,2)[1]+rankGift27(1,1)[1]+rankGift27(1,2)[1]+rankGift27(1,3)[1],rankGift27(0,1)[2]+rankGift27(0,2)[2],rankGift27(1,1)[2]+rankGift27(1,2)[2]+rankGift27(1,3)[2],0]');
g=make(42,Object.fromEntries(g.store));assert.deepEqual(json(g,'[G.scroll,G.insight,G.herb,G.pages[1].herb,G.cash]'),prev.map((x,i)=>x+cum[i]));assert.deepEqual(json(g,'G.rankRewards27'),[2,3,0]);
let migrated=json(g,'[G.scroll,G.insight,G.herb,G.pages[1].herb,G.cash]');g=make(42,Object.fromEntries(g.store));assert.deepEqual(json(g,'[G.scroll,G.insight,G.herb,G.pages[1].herb,G.cash]'),migrated);
// Real mining and production, exact grade reserve for the next promotion and highest realm sub-stage.
g=make(77);g.run('G.auto=false;G.grade=4;G.link14=true;G.people[0].lv=11;G.people[0].sub=1;G.people[0].world=0;var h=G.people[0];G.vein14.last[0]=-999;Math.random=()=>0;var oldWallet=G.stoneWallet14[0],oldTotal=G.vein14.total[0];veinMenu14()');
assert(g.run('veinReserve14(0)>=3000+240&&veinReserve14(3)>=2*subCost14(h).qty'),'auto mining can satisfy a single late high realm cultivator and next rank cost');
let qty=g.run('veinMiningTerms14(0,veinBonus14(0,0)).lo');
g.click('mineVein14(0)');assert.equal(g.run('G.stoneWallet14[0]-oldWallet'),qty);assert.equal(g.run('G.vein14.total[0]-oldTotal'),qty);
g.run('G.grade=5;h.rankCraft27=0;var supply=0;for(let i=0;i<10;i++)supply+=rankCraftYield27(h,2)');
assert.equal(g.run('supply'),26,'small crafts retain fractional bonuses');
g.run('G.grade=0;G.tech=[0,0,0];G.relic=[0,0,0];h.lv=0;h.sub=0;h.xp=0;h.partial=0;h.bio.grade=4;h.restUntil=0;h.rolling=null;var low=gain(h,10);h.xp=h.partial=0;G.grade=5;var high=gain(h,10)');
assert(g.run('high>low'),'gain applies rank multiplier to actual cultivation');
g.run('G.grade=5;G.tech=[0,0,0];G.relic=[6,6,0];G.choice=[0];sect(3)');assert.match(html(g),/转为参悟/);let insight=g.run('G.insight');g.click('loot(0)');assert.equal(g.run('G.relic[0]'),6);assert.equal(g.run('G.insight'),insight+12);
g.run('G.towns[0].wins=99;G.towns[0].bossWins14=0;G.towns[0].boss=false;sect(3)');assert(!g.options().some(b=>b.cmd==='claim(7)'));g.run('G.towns[0].bossWins14=1;sect(3)');let fame=g.run('G.fame');g.click('claim(7)');assert.equal(g.run('G.fame'),fame+30);g.run('claim(7)');assert.equal(g.run('G.fame'),fame+30);
assert(g.run('rankFieldMats27({enemyRank:35,type:2}).ore===60&&rankFieldMats27({enemyRank:0,type:2}).ore===5'));
// Even stacked same-realm perks do not let a top human realm strike the next major realm.
g.run('h.lv=3;h.sub=2;h.world=0;G.grade=5;G.tech=[8,8,8];G.relic=[6,6,6];F=G.fronts[0];F.enemyRank=12;F.enemyLv=4;F.team=[0];h.hp=hpmax(h)');
assert(g.run('!strikeOK(h,F)&&outgoing13(h,10000000,F)===0&&riftAttackPower14(h,riftZones14[4])===0'));
console.log('PASS 12境×5阶四属性真实倍率、施法成本不随增益上涨、三界实际晋升礼包及原费、旧档补发幂等、矿储备、工坊、修为、秘宝封顶、真实宗门令及境界压制');
// Holy-land perks alone do not turn the three-person boss challenge into easy farming.
let narrowThreeWins=0;
for(let lv of [0,4,8,11])for(let n of [3,6]){
 let r=make(42);prepareRiftParty(r,lv);r.run('G.grade=5;G.pages.forEach(d=>{if(d)d.grade=5});G.people.forEach(h=>{h.hp=hpmax(h);h.mp=maxi15(h);h.sp=mind15(h)})');
 r.click('hub()');r.click('node14()');r.click('openRiftMap14()');r.click('riftSetZone14('+lv+')');r.click('riftBestTeam14()');
 json(r,'riftState14().team').slice(n).forEach(i=>r.click('riftToggleHero14('+i+')'));r.click('riftChallenge14()');r.wait(24);
 let won=r.run('riftState14().wins['+lv+']')===1;
 if(n===6)assert(won,'six recommended even without a highly optimized build');
 else if(won){narrowThreeWins++;assert(r.run('riftState14().lastLoot14.round>=14&&riftState14().lastLoot14.wounded>=1'),'a seeded holy-land three-person late victory must remain an arduous wounded fight');}
 assert(r.run('G.people.filter(h=>h.riftRecovery14).every(h=>h.hp===1)'));
}
assert(narrowThreeWins<=1,'holy-land perks must not make three-person farming easy');
console.log('PASS 圣地单独加成下四个代表大境界真实秘境，三人险胜 '+narrowThreeWins+'/4、六人4/4，重伤仍锁定1血');
