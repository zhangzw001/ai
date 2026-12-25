const assert=require('assert'),{make,prepareRiftParty}=require('./helpers/player-harness');
const read=(g,e)=>JSON.parse(g.run('JSON.stringify('+e+')'));
function open(g){g.click('hub()');g.click('node14()');g.click('openRiftMap14()')}
function quiet(g){g.run('G.auto=false;G.veinAuto14=false;G.veinGuards14=[];G.focus=[];G.queue=[];G.people.forEach(h=>{h.life.policy=0;h.life.locked=false;h.pillJob22=null;delete h.bindPending13;h.mode="闲逛";h.path=[];h.mp=maxi15(h);h.sp=mind15(h)});')}
let g=make(42);prepareRiftParty(g,0);quiet(g);g.run('formationMenu()');g.click('squadPlanMenu34()');
for(let i of [3,4,5])g.click('squadToggle34("patrol",0,'+i+',0)');
assert.deepEqual(read(g,'squadRefs34("patrol",0).map(r=>r.i)'),[3,4,5]);
g.run('G.people.forEach(h=>h.mode="候队");G.queue=[0,1,2,3,4,5]');
assert.deepEqual(read(g,'pickTeam()'),[3,4,5]);
g.run('G.queue=[0,1,2,3,4,5];G.focus=[0,1,2]');assert.deepEqual(read(g,'pickTeam()'),[0,1,2],'manual focus overrides elite');
g.run('G.focus=[];G.queue=[0,1,2,3,4,5];G.people[5].deep19={kind:"qi",end:999}');let chosen=read(g,'pickTeam()');assert(chosen.length===3&&!chosen.includes(5),'busy team does not block other disciples');
g.run('delete G.people[5].deep19;G.people[5].rounds++;G.queue=[0,1,2,3,4,5]');assert.equal(g.run('patrolElite34(0,G.people).length'),0,'generation-bound selection');
// Same actual realm-local preference also controls a background patrol.
g=make(42);prepareRiftParty(g,6);quiet(g);g.run('G.open=1;G.link14=true;G.opts.storm=false;G.people.forEach(h=>{h.auto19=false;h.lastPatrol22=-999});squadPlans34().patrol[1]=[3,4,5].map(i=>({i,gen:lifeGen14(G.people[i])}));rankPatrolState25(1).enabled=false;G.auto=true;G.alarmAt=1e8');g.wait(.4);assert.deepEqual(read(g,'patrolStates23()[1].front.team'),[3,4,5]);
g=make(73);prepareRiftParty(g,2);quiet(g);g.run('formationMenu()');g.click('squadPlanMenu34()');g.click('squadPlanMenu34("rift",0)');g.click('squadPlanMenu34("rift",1)');
for(let i of [0,1,2,3,4,5])g.click('squadToggle34("rift",1,'+i+',0)');
g.click('closePanel()');open(g);g.click('riftSetZone14(1)');g.click('riftToggleHero14(3)');g.click('riftApplyPreset34()');assert.equal(g.run('riftState14().team.length'),6);
g.run('G.people[5].deep19={kind:"qi",end:999};renderRiftMap14()');g.click('riftApplyPreset34()');assert.equal(g.run('riftState14().team.length'),5);
g.click('riftSavePreset34()');assert.equal(g.run('squadRefs34("rift",1).length'),5);g.run('save(true)');
let loaded=make(73,Object.fromEntries(g.store));assert.equal(loaded.run('squadRefs34("rift",1).length'),5);
// Arena route costs once, at battle commit; no consumption before arrival or on reload.
g=make(2026);prepareRiftParty(g,0);quiet(g);open(g);let initial=read(g,'[G.herb,G.ore,G.cash]');
g.click('riftRoutePick34(1)');assert.deepEqual(read(g,'[G.herb,G.ore,G.cash]'),initial);
g.click('riftChallenge14()');g.wait(1.5);assert(g.run('riftState14().battle'));assert.deepEqual(read(g,'[G.herb,G.ore,G.cash]'),[initial[0]-4,initial[1]-1,initial[2]]);
let re=make(2026,Object.fromEntries(g.store));assert.deepEqual(read(re,'[G.herb,G.ore,G.cash]'),[initial[0]-4,initial[1]-1,initial[2]]);assert.equal(re.run('riftState14().battle.route34'),1);
re.wait(24);assert.equal(re.run('riftState14().wins[0]'),1);assert.equal(re.run('riftUses14(riftState14(),0)'),1);
for(let lv=0;lv<12;lv++){
 let x=read(re,`(()=>{let z=riftZones14.find(z=>z.baseLv===${lv}),b={route34:0,mob:60,enemyMax:100},p=riftPatterns34[z.baseLv],miss=riftPhaseEffects34(b,z,2,[]),hit=riftPhaseEffects34(b,z,2,[p[3][0]]);return [riftPhase34(b),miss.damage,hit.damage,riftPhaseEffects34(b,z,3,[]).retaliation,riftPhaseTitle34(z,2),riftPhaseTitle34(z,3)]})()`);
 assert.equal(x[0],2);assert(x[1]<x[2]);assert(x[3]>1);assert.notEqual(x[4],x[5]);
}
assert.equal(re.run('new Set(riftPatterns34.map(a=>a[0])).size'),12);
// Real external helper, same realm and generation/affinity: fills one of six slots, no spouse or item clone.
g=make(42);prepareRiftParty(g,0);quiet(g);g.run('var n34=G.npcs15.find(n=>n.lv===0&&n.rest===0);n34.sub=2;n34.bio.age=20;n34.mp=maxi15(n34);n34.sp=mind15(n34);realmAffinityRecord23(G.people[0],n34,true).score=69;');
open(g);g.click('riftToggleHero14(5)');assert(!g.options().some(b=>b.cmd.startsWith('riftGuestToggle34')),'affinity below threshold');
g.run('realmAffinityRecord23(G.people[0],n34,true).score=80;n34.rest=1;renderRiftMap14()');assert(!g.options().some(b=>b.cmd.startsWith('riftGuestToggle34')),'injury blocks guest');
g.run('n34.rest=0;n34.lv=1;renderRiftMap14()');assert(!g.options().some(b=>b.cmd.startsWith('riftGuestToggle34')),'wrong major realm blocks guest');
g.run('n34.lv=0;n34.mp=maxi15(n34);n34.sp=mind15(n34);renderRiftMap14()');let id=g.run('n34.id'),seat=id>>3;
let before=read(g,'[G.ore,G.core,G.scroll,marketNpc22('+seat+').goods.ore,marketNpc22('+seat+').goods.core,marketNpc22('+seat+').goods.scroll,G.cash,n34.mp,n34.sp,n34.xp]');
g.click('riftGuestToggle34('+id+',0)');g.click('riftToggleHero14(5)');assert.equal(g.run('riftState14().team.length'),5,'cannot overfill guest slot');
g.click('riftRoutePick34(2)');g.click('riftChallenge14()');g.wait(5);assert.equal(g.run('riftState14().battle.ids.length'),6);assert(g.run('riftState14().battle.ids.includes('+(-1-id)+')'));assert(g.run('riftState14().battle.phase34>=2'));
re=make(42,Object.fromEntries(g.store));assert.equal(re.run('riftState14().battle.ids.length'),6);re.wait(24);assert.equal(re.run('riftState14().wins[0]'),1);
let after=read(re,'[G.ore,G.core,G.scroll,marketNpc22('+seat+').goods.ore,marketNpc22('+seat+').goods.core,marketNpc22('+seat+').goods.scroll,G.cash,G.npcs15['+id+'].mp,G.npcs15['+id+'].sp,G.npcs15['+id+'].xp]');
assert.equal(after[3]-before[3],1);assert.equal(after[4]-before[4],1);assert.equal(after[5]-before[5],1);assert.equal(after[6],before[6]);assert(after[7]!==before[7]||after[8]!==before[8],'real helper resource change');
assert(re.run('riftState14().lastLoot14.reward.some(v=>v.name==="宝箱淬砂")'),'risk route reward once');
assert(re.run('riftHeroEntry14(riftState14(),0,'+(-1-id)+')!=null'),'guest consumes same-person window');
assert.equal(re.run('riftUses14(riftState14(),0)'),1);
let wounded=read(re,'G.npcs15['+id+'].rest');if(wounded)assert(wounded>=1);
re=make(42,Object.fromEntries(re.store));assert.equal(re.run('riftState14().wins[0]'),1);assert.equal(re.run('marketNpc22('+seat+').goods.ore'),after[3]);assert(re.run('riftHeroEntry14(riftState14(),0,'+(-1-id)+')!=null'));
// A legitimate helper's severe injury actually blocks subsequent activity, and
// withdrawing via the real button cannot earn treasure route materials.
g=make(73);prepareRiftParty(g,0);quiet(g);g.run('var n34=G.npcs15.find(n=>n.lv===0&&n.rest===0);n34.sub=2;n34.bio.age=20;n34.mp=maxi15(n34);n34.sp=mind15(n34);realmAffinityRecord23(G.people[0],n34,true).score=80;');open(g);g.click('riftToggleHero14(5)');id=g.run('n34.id');
g.click('riftGuestToggle34('+id+',0)');g.click('riftRoutePick34(2)');g.click('riftChallenge14()');g.wait(1.5);
g.run('var b34=riftState14().battle;b34.hp[b34.ids.length-1]=0;');let mats=read(g,'[G.quench,G.ore,G.core,G.scroll,G.cash]');g.click('riftLeave14()');
assert(g.run('G.npcs15['+id+'].rest>=3&&G.npcs15['+id+'].riftRecovery34'));assert.equal(g.run('riftUses14(riftState14(),0)'),1);assert.deepEqual(read(g,'[G.quench,G.ore,G.core,G.scroll,G.cash]'),mats);
g.run('G.npcs15['+id+'].rest=1;yearPeer15(G.npcs15['+id+'])');assert.equal(g.run('G.npcs15['+id+'].riftRecovery34'),undefined);
console.log('PASS real elite plan buttons / same-realm selection/manual priority/next generation, six-target preset / busy and reload, twelve boss signatures and route cost once, real NPC invitation/realm/affinity/rest/slot/entry/loot share/reload');
