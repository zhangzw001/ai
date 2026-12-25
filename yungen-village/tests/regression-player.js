const assert=require('assert'),{make,prepareRiftParty}=require('./helpers/player-harness');
function hub(g,cmd){if(g.run('modal'))g.click('closePanel()');g.click('hub()');g.click(cmd)}
function close(g){if(g.run('riftActive14'))g.click('resumeRift14()');if(g.run('modal'))g.click('closePanel()')}
for(const seed of [42,73,2026]){
 let g=make(seed);assert.equal(g.status().guards.length,1);let old=g.status().guards[0];
 assert.equal(g.status().people[old].mode,'灵脉驻守');
 g.wait(12);assert(g.status().cash>0,'无操作也开采');
 assert(g.status().people[old].line==null,'驻守不参与战斗');
 // Disposable fixture simulates the slot owner's death, then normal tick must fill it.
 g.run('depart(G.people['+old+'])');g.wait(2);
 assert(g.status().guards.length===1&&!g.status().guards.includes(old),'坐化自动补位');
 assert(g.status().people[g.status().guards[0]].mode==='灵脉驻守');
 g.wait(40);
 hub(g,'recruit()');let fortune=g.run('G.fortune19'),before=g.status().people.length;
 g.click('autoRecruit14(10,3)');
 for(let b of JSON.parse(g.run('JSON.stringify(G.people.slice('+before+').map(h=>({tier:geniusTier14(h.bio),sum:h.bio.bone+h.bio.mind})))')))assert(b.tier>=1&&b.sum>=165,'自动寻访真天骄');
 assert((fortune-g.run('G.fortune19'))%50===0,'定向寻访耗50气运');
 close(g);
}
// A temporarily assigned star is released when a lower-aptitude idle candidate exists.
let temp=make(42);temp.run("let old=G.veinGuards14[0];G.veinGuards14=[0];G.veinGuardManual14=[];lifeStart(G.people[old]);placeGuard14(G.people[0]);reconcileGuards14()");
assert(temp.status().guards[0]!==0,'自动顶岗天骄得到低资质接替');
assert.equal(temp.run("geniusTier14({grade:4,bone:70,mind:70,elements:[0]})"),0,'旧档低潜力不误标天骄');
// Opening rift now requires multiple rounds. Lower realms stay blocked; stronger teams can clear lower maps.
let g=make(42);prepareRiftParty(g);hub(g,'node14()');g.click('openRiftMap14()');
let st=JSON.parse(g.run('JSON.stringify(riftEnemyStats14(riftState14().team.map(i=>G.people[i]),0))'));
assert.equal(g.run('riftEnemyStats14([],0).enemyHp'),st.enemyHp,'妖兽血量不随队伍战力增长');
assert(st.rounds>=5&&st.rounds<=16,'开局战斗不是一击秒杀');
g.click('riftChallenge14()');g.wait(24);let prev=g.status().rift.log.at(-1);assert(/(?:鏖战 | · )(?:[5-9]|1[0-6]) 回合/.test(prev),prev);
if(g.run('riftState14().lootPending14'))g.click('closeRiftLoot14()');g.click('riftChallenge14()');assert.match(g.nodes.get('note').textContent,/尚未刷新/);
g.click('riftSetZone14(1)');g.click('riftChallenge14()');assert.match(g.nodes.get('note').textContent,/同境界/);close(g);
hub(g,'sect()');assert(!g.options().some(x=>x.cmd==='rankUp()'),'不达晋升条件不显示可点击按钮');close(g);
// Controlled late-game fixture: click the actual ready-for-dew action, not a new simulated economic rule.
g=make(42);g.run("G.people[0].lv=3;G.people[0].sub=2;G.people[0].xp=limit(G.people[0]);G.cash=1600;G.stoneWallet14=[600,0,0,1];syncStoneWallet14();G.people[0].line=null;G.people[0].mode='闲逛';delete G.people[0].deep19");
assert.match(g.run('attention()[0]'),/太初露/);
hub(g,'dewGuide14(0)');g.click('buyAndGrantDew14(0)');
assert(g.run('G.people[0].seed14&&trialReady(G.people[0])'));
assert.equal(g.run('G.cash'),600);assert.equal(g.run('G.seeds'),0);
g.run('save(true)');const loaded=make(42,Object.fromEntries(g.store));assert.equal(loaded.run('G.cash'),600);assert(loaded.run('G.people[0].seed14'));
console.log('PASS 3种开局、自动换岗/不参战、真天骄气运、星坠峡多回合/限级/冷却、晋升引导、太初露直达、存档重载');
