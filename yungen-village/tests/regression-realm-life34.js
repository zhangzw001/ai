const assert=require('node:assert/strict'),{make}=require('./helpers/player-harness');
let g=make(731);
g.run(`G.auto=false;G.open=2;G.link14=true;G.veinAuto14=false;G.veinGuardTarget14=0;G.veinGuards14=[];G.veinGuardManual14=[];G.opts.dan=false;G.opts.make=false;G.opts.storm=false;G.opts.dress=false;G.queue=[];G.focus=[];clearFronts();G.alarmAt=1e8;G.nextCare=1e8;G.people.forEach((h,i)=>{h.world=i<2?0:i<4?1:2;h.lv=i<2?2:i<4?5:9;h.sub=1;h.bio.age=35;h.life.policy=1;h.life.locked=true;h.bio.trade=1;h.auto19=false;h.deep19=null;h.rolling=null;h.restUntil=0;h.pillJob22=null;h.line=null;h.mode='闲逛';h.path=[];h.hp=hpmax(h);h.remoteIdleAt23=0});`);
g.run('realmLifeMenu34(1)');assert.match(g.nodes.get('content').innerHTML,/独立后台经营/);g.click('realmLifeFocus34(1,1)');
assert.equal(g.run('realmLifeState34().realms[1].focus'),1);assert.equal(g.run('realmLifeState34().realms[0].focus'),0);
let chief=g.run('realmChief34(1,2)');assert.equal(g.run('G.people['+chief+'].world'),1);
g.click('realmLifeChiefMenu34(1,2)');assert(g.options().some(b=>b.cmd.startsWith('realmLifeChiefPick34(1,2,')));
g.click(g.options().find(b=>b.cmd.startsWith('realmLifeChiefPick34(1,2,')).cmd);assert.equal(g.run('realmChief34(1,2)'),chief);g.click('closePanel()');
g.run('G.people[2].remoteIdleAt23=0;G.pages[1].stock[0]=8;G.pages[1].stock[1]=0;G.people[2].bio.trade=1;G.people[2].mode="闲逛";G.people[2].life.energy=100');
let input=g.run('G.pages[1].stock[0]'),started=g.run('startRealmWork34(G.people[2])');assert(started);assert.equal(g.run('G.pages[1].stock[0]'),input-1);assert(!g.run('canTakeTask14(G.people[2])'));assert(!g.run('canGuard14(G.people[2])'));
let gen=g.run('G.people[2].realmWork34.g');g.run('save(true)');let re=make(731,Object.fromEntries(g.store));
assert.equal(re.run('G.people[2].realmWork34.g'),gen);re.run('G.auto=false;land(1)');assert(re.run('G.people[2].realmWork34!=null'));let old=re.run('G.made[1]');re.wait(6);assert(re.run('G.made[1]')>old);assert(re.run('realmLifeState34().realms[1].made')>=1);
re.run('G.people[2].realmWork34&&realmWorkTick34();G.people[2].mode="闲逛";G.people[2].task=1;G.people[2].life.energy=100;G.stock[0]=8;startWork(G.people[2]);');assert.equal(re.run('G.people[2].mode'),'做工');re.run('land(2)');assert(re.run('G.people[2].realmWork34.p===1'));let m=re.run('G.pages[1].made[1]');re.wait(6);assert(re.run('G.pages[1].made[1]')>m);
// Old inactive realm event expires while visible realm remains unchanged.
re.run('G.worldEvents14[0]={active:{kind:1,world:0,zone:0,rank:0,until:G.year-1,peer:-1},next:G.year-100};realmOrdinaryTick34()');assert(re.run('!G.worldEvents14[0].active&&G.worldEvents14[0].next>G.year'));assert.equal(re.run('plane()'),2);
// Genuine two-stage major event: set the schedule due in a controlled save, then use
// actual UI buttons + real simulation time; no outcome injection.
re.run(`G.people[2].auto19=false;G.people[2].mode="本界休整";delete G.people[2].realmWork34;G.people[2].hp=hpmax(G.people[2]);G.people[2].line=null;G.people[2].path=[];G.people[2].xp=0;G.people[2].rolling=null;G.people[2].restUntil=0;G.people[2].deep19=null;G.people[2].pillJob22=null;G.pages[1].herb=999;let s=realmLifeState34().realms[1];s.majorNext=G.year;s.major=null;realmEventsMenu34(1)`);
let send=re.options().find(b=>b.cmd.startsWith('realmMajorSend34(1,2,'));
assert(send,'real scout button');let herbs=re.run('G.pages[1].herb');re.click(send.cmd);assert(re.run('G.people[2].realmJourney34!=null&&!canTakeTask14(G.people[2])&&!canGuard14(G.people[2])'));assert(re.run('G.pages[1].herb')<herbs);re.click('closePanel()');
let end=re.run('realmLifeState34().realms[1].major.end'),yr=re.run('G.year');re.wait((end-yr+1)*6);re.run('realmEventsMenu34(1)');
assert(re.run('realmLifeState34().realms[1].major.phase==="choice"'));let path=re.options().find(b=>b.cmd.startsWith('realmMajorSend34(1,2,')&&b.cmd.endsWith(',0)'));assert(path,'actual route button');
re.click(path.cmd);re.click('closePanel()');end=re.run('realmLifeState34().realms[1].major.end');yr=re.run('G.year');re.run('save(true)');let after=make(731,Object.fromEntries(re.store));let before=after.run('realmLifeState34().realms[1].majorDone');after.wait((end-yr+1)*6);
assert.equal(after.run('realmLifeState34().realms[1].majorDone'),before+1);assert(!after.run('G.people[2].realmJourney34'));assert(!after.run('realmLifeState34().realms[1].major'));assert.equal(after.run('plane()'),2);after.run('realmMajorTick34()');assert.equal(after.run('realmLifeState34().realms[1].majorDone'),before+1);
console.log('PASS 三界独立峰主/配置、真实后台工坊原料和工期、同一工序切界/重载不重结算、旧后台奇遇过期、实际百年机缘派遣/勘察/路线/重载唯一奖励');
