const assert=require('assert'),{make,prepareRiftParty}=require('./helpers/player-harness');
function open(g){g.click('hub()');assert(!g.options().some(b=>b.cmd==='openRiftMap14()'),'hub 无直达入口');g.click('node14()');g.click('openRiftMap14()')}
function runFight(seed,lv,n){
 let g=make(seed);prepareRiftParty(g,lv);open(g);
 let z=g.run('riftZones14.findIndex(z=>z.baseLv==='+lv+')');g.click('riftSetZone14('+z+')');g.click('riftBestTeam14()');
 let ids=JSON.parse(g.run('JSON.stringify(riftState14().team)'));assert.equal(ids.length,6);
 for(let id of ids.slice(n))g.click('riftToggleHero14('+id+')');
 let initial=JSON.parse(g.run('JSON.stringify({cash:G.cash,herb:G.herb,ore:G.ore,core:G.core,scroll:G.scroll,insight:G.insight,pieces:G.pieces})')),hp=g.run('riftEnemyStats14([], '+z+').enemyHp');
 assert.equal(g.run('riftEnemyStats14(riftState14().team.map(i=>G.people[i]),'+z+').enemyHp'),hp);
 g.click('riftChallenge14()');g.wait(24);assert(!g.run('riftState14().battle'));let win=g.run('riftState14().wins['+z+']')===1;
 let injured=g.run('G.people.filter(h=>h.riftRecovery14).length'),msg=g.run('riftState14().log.at(-1)'),round=Number(msg.match(/(\d+) 回合/)[1]);
 if(win){assert(g.run('G.herb')>initial.herb&&g.run('G.ore')>initial.ore&&g.run('G.core')>initial.core);assert(g.run('G.pieces.reduce((a,b)=>a+b,0)')>initial.pieces.reduce((a,b)=>a+b,0));assert.equal(g.run('G.cash'),initial.cash,'不绕过灵脉产石')}
 else assert.equal(g.run('JSON.stringify(G.pieces)'),JSON.stringify(initial.pieces),'败阵不能刷出材料');
 for(let h of JSON.parse(g.run('JSON.stringify(G.people.filter(h=>h.riftRecovery14).map(h=>({hp:h.hp,mode:h.mode,restUntil:h.restUntil})))'))){assert.equal(h.hp,1);assert.equal(h.mode,'闭关疗伤');assert(h.restUntil>g.run('G.time'))}
 return {seed,lv,n,win,injured,round}
}
let results=[];for(let seed of [42,73,2026])for(let lv=0;lv<12;lv++)for(let n of [3,5,6])results.push(runFight(seed,lv,n));
let won=n=>results.filter(r=>r.n===n&&r.win).length;
assert.equal(won(3),0,'三人同境后期不能通过极限首领');assert(won(6)>=34,'约六人同境后期胜利');assert(won(5)<won(6),'五人通关率低于六人');
console.log('三种随机资质/装备样本，十二境：3人 '+won(3)+'/36，5人 '+won(5)+'/36，6人 '+won(6)+'/36');
console.log('六人胜局重伤人数范围',Math.min(...results.filter(r=>r.n===6&&r.win).map(r=>r.injured)),Math.max(...results.filter(r=>r.n===6&&r.win).map(r=>r.injured)));
if(process.env.SIM_OUTPUT)require('fs').writeFileSync(process.env.SIM_OUTPUT,JSON.stringify(results,null,2));
// Existing save migration retains old first-clear and cooldown indices and adds nine tiers.
let g=make(42);g.run("G.riftMap14={zone:2,team:[],pity:[1,2,3],wins:[5,6,7],readyAt:[10,20,30],log:[]};save(true)");
let re=make(42,Object.fromEntries(g.store));assert.equal(re.run('riftState14().wins.length'),12);assert.equal(re.run('riftState14().wins.slice(0,3).join()'),'5,6,7');assert.equal(re.run('riftState14().readyAt.slice(0,3).join()'),'10,20,30');
// Above-cap repeated resource, rare equipment, named unique relics and bugs use existing inventory APIs.
g=make(73);g.run("G.pieces=[120,120,120];G.riftMap14=undefined;let r=riftState14();r.zone=11;var z=riftZones14[r.zone],loot={...riftLootTable14(z.baseLv),gear6:100,unique:100,supreme:100,bugs:100,event:0};var startCash=G.cash;for(let i=0;i<13;i++){r.pity[r.zone]=z.pity-1;riftRewards14(r,z,loot,false)}");
assert.equal(g.run('G.pieces[2]'),120+13*8);
assert(g.run('G.bag.filter(e=>e.q===6).length>=13'));assert(g.run('G.hoard.some((n,i)=>i>=100&&i<200&&n===1)'));assert(g.run('G.hoard.some((n,i)=>i>=200&&i<210&&n===1)'));assert(g.run('G.hoard.slice(100,210).every(n=>n<=1)'));assert(g.run('Object.keys(G.bugs17).some(k=>+k>=20&&+k<30)'));assert.equal(g.run('G.cash'),g.run('startCash'));
// Healing only after world time elapsed, no medicine/heal exploit.
g=make(2026);prepareRiftParty(g);open(g);g.click('riftChallenge14()');g.wait(24);let id=g.run('G.people.find(h=>h.riftRecovery14).i');assert.equal(g.run('G.people['+id+'].hp'),1);g.click('riftLeave14()');g.run('G.pills[1]=5;patchHP13(G.people['+id+'],9999);');assert.equal(g.run('G.people['+id+'].hp'),1);let rest=g.run('G.people['+id+'].restUntil');g.run('medicate('+id+')');assert.equal(g.run('G.people['+id+'].restUntil'),rest);assert.equal(g.run('G.pills[1]'),5);
g.wait(5);assert.equal(g.run('G.people['+id+'].hp'),1);g.wait(15);assert(!g.run('G.people['+id+'].riftRecovery14'));assert(g.run('G.people['+id+'].hp>1'));
// Realm supremacy is kept: next-major hero cannot take damage from lower boss.
g=make(42);prepareRiftParty(g,1);open(g);g.click('riftSetZone14(0)');g.click('riftBestTeam14()');let a=JSON.parse(g.run('JSON.stringify(riftState14().team)'));a.slice(1).forEach(i=>g.click('riftToggleHero14('+i+')'));let h=g.run('G.people['+a[0]+'].hp');g.click('riftChallenge14()');g.wait(24);assert.equal(g.run('riftState14().wins[0]'),1);assert.equal(g.run('G.people['+a[0]+'].hp'),h);
console.log('PASS 唯一入口、12境首领、6人难度、旧档迁移、累计材料无上限、神器/通天灵宝/玄天至宝/异虫落库、闭关疗伤和大境界压制');
