const assert=require('node:assert/strict');
const {make,prepareRiftParty}=require('./helpers/player-harness');
// Test real UI actions and the Web Audio scheduling lifecycle with a stub
// audio context; this does not claim listening on an Android handset.
let g=make(42);let r=g.run;
r('hub()');g.click('musicMenu34()');assert(g.nodes.get('content').innerHTML.includes('云岚入山'));g.click('musicVolume34(20)');assert.equal(r('musicSettings34().volume'),20);
r(`var eventsMusic34=[];var fakeParam34=()=>({value:0,setValueAtTime(v,t){eventsMusic34.push(['set',v,t])},exponentialRampToValueAtTime(v,t){eventsMusic34.push(['ramp',v,t])},setTargetAtTime(v,t){eventsMusic34.push(['target',v,t])},cancelScheduledValues(){}});toneCtx={state:'running',currentTime:1,destination:{},createGain(){return {gain:fakeParam34(),connect(){},disconnect(){}}},createOscillator(){return {frequency:fakeParam34(),connect(){},disconnect(){},start(t){eventsMusic34.push(['start',t])},stop(t){eventsMusic34.push(['stop',t])}}}};musicStart34()`);
assert(r('eventsMusic34.some(x=>x[0]==="start")'));assert(r('eventsMusic34.some(x=>x[0]==="stop")'));let timer=r('musicTimer34');r('musicStart34()');assert.equal(r('musicTimer34'),timer,'single music timer');g.click('musicMode34(2)');assert.equal(r('musicTrack34()'),2);g.click('musicToggle34()');assert.equal(r('musicTimer34'),null);assert.equal(r('musicEngine34'),null);assert.equal(r('G.opts.sound'),true);
g.click('musicEffects34()');assert.equal(r('G.opts.sound'),false);assert.equal(r('musicSettings34().enabled'),false);g.click('musicToggle34()');assert.equal(r('musicSettings34().enabled'),true);assert.equal(r('G.opts.sound'),false);
r('musicStop34();toneCtx=null;save(true)');let re=make(42,Object.fromEntries(g.store));assert.equal(re.run('musicSettings34().mode'),2);assert.equal(re.run('musicSettings34().volume'),20);assert.equal(re.run('G.opts.sound'),false);
// decision center is an aggregate of real state not a reward trigger
g=make(42);r=g.run;r('profile(0)');let wallet=r('G.cash'),heroes=r('G.people.length');r('decisionCenter34()');assert(g.nodes.get('title').textContent.includes('掌门决策中心'));g.click('decisionCenter34(1)');assert(g.nodes.get('content').innerHTML.includes('紧急'));assert.equal(r('G.cash'),wallet);assert.equal(r('G.people.length'),heroes);
// Six real at same realm. One low-stage or injured actor cannot enter. Actual victory,
// hp/mp, once per century and no promotion or stone mint.
g=make(42);r=g.run;prepareRiftParty(g,0);r(`G.people.forEach(h=>{h.mode='闲逛';h.gear=Array.from({length:10},(_,k)=>createItem(k,3));h.hp=hpmax(h);h.mp=maxi15(h);h.sp=mind15(h)});G.people[5].sub=0;allianceMenu34(0)`);
assert.equal(r('alliancePool34(0,0,true).home.length'),5);r('allianceDraft34(0,true)');assert.equal(r('allianceDraftState34.home.length'),5,'人数不足可挑战，但未达境界弟子仍排除');
r('G.people[5].sub=2;allianceMenu34(0)');g.click('allianceDraft34(0,true)');assert.equal(r('allianceDraftState34.home.length'),6);let wins=r('G.wins'),cash=r('G.cash'),oldOre=r('G.ore'),oldMP=r('G.people.reduce((a,h)=>a+h.mp,0)');
g.click('allianceFight34()');assert(r('allianceState34().history[0].won'));assert.equal(r('G.wins'),wins);assert.equal(r('G.cash'),cash);assert(r('G.ore')>oldOre);assert(r('G.people.reduce((a,h)=>a+h.mp,0)')<oldMP||r('G.people.some(h=>h.riftRecovery14)'));assert.equal(r('allianceRecord34(0,0).length'),1);assert.equal(r('alliancePool34(0,0,true).home.length'),0);
let after=r('G.ore');r('allianceFight34()');assert.equal(r('G.ore'),after);r('save(true)');re=make(42,Object.fromEntries(g.store));assert.equal(re.run('allianceRecord34(0,0).length'),1);
// Actual same-world allied NPC membership requires both treaty and affection,
// with realistic actor generations and source material division.
g=make(73);r=g.run;prepareRiftParty(g,1);
r(`G.link14=true;G.over.state[1]=1;G.people.forEach(h=>{h.mode='闲逛';h.gear=Array.from({length:10},(_,k)=>createItem(k,3));h.hp=hpmax(h);h.mp=maxi15(h);h.sp=mind15(h)});G.people.slice(3).forEach(h=>h.mode='做工');var ns34=G.npcs15.filter(n=>worldFaction28(n,0)===1).slice(0,3);for(let n of ns34){n.lv=1;n.sub=2;n.rest=0;n.study19=null;n.mp=maxi15(n);n.sp=mind15(n);realmAffinityRecord23(G.people[0],n,true).score=70}allianceMenu34(1)`);
assert.equal(r('alliancePool34(0,1).npc.length'),3);g.click('allianceDraft34(1,false)');assert.equal(r('allianceDraftState34.npc.length'),3);
let oldNPC=r('ns34.reduce((a,n)=>a+n.raids,0)'),oldCash=r('G.cash');g.click('allianceFight34()');assert.equal(r('G.cash'),oldCash);assert.equal(r('allianceRecord34(0,1)[0].ids.length'),6);assert(r('allianceState34().history[0].report.some(x=>x.includes(ns34[0].name)||x.includes(ns34[1].name)||x.includes(ns34[2].name))'));
// Ally actually fought only if first home disciple didn't kill the boss.
if(r('allianceState34().history[0].report[1].includes("造成")'))assert(r('ns34.reduce((a,n)=>a+n.raids,0)')>oldNPC);
// Mature same-realm Dao ancestors with real high relics can earn the final honor.
// The result is only awarded from a defeated fixed boss, not from a button click.
g=make(42);r=g.run;prepareRiftParty(g,11);r('G.open=2;G.link14=true;land(2);G.grade=5;G.maxGrade12=5;G.tech=[8,8,8];G.relic=[6,6,6];G.people.forEach(h=>{h.lv=11;h.sub=2;h.world=2;h.mode="闲逛";h.gear=Array.from({length:10},(_,k)=>createItem(k,6));h.ancient=catalog.find(a=>a.k===school(h)&&a.t===2)?.id;G.hoard[h.ancient]=1;h.sigil={bound:true,craft:-1,dur:100,days:10000,heat:100,loss:0};h.hp=hpmax(h);h.mp=maxi15(h);h.sp=mind15(h)});allianceMenu34(11)');
g.click('allianceDraft34(11,true)');g.click('allianceFight34()');assert(r('allianceState34().history[0].won'));assert(r('allianceState34().honors.dao.year===G.year'));assert(r('allianceState34().history[0].report.filter(x=>x.includes("造成")).length>=2'));
console.log('PASS 掌门中心汇总，原创曲目/音量/独立音效与重载，实际同境六人/实名盟友讨伐、伤势/法力、百年次数、防重复、灵石及晋升计数不变');
