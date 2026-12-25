const assert=require('node:assert/strict'),{make}=require('./helpers/player-harness');
const html=g=>g.nodes.get('content').innerHTML;
const J=(g,expr)=>JSON.parse(g.run('JSON.stringify('+expr+')'));
function fixture(){
 const g=make(42);
 // Controlled existing 灵界山门: historical victories differ from this stage's qualifying wins.
 // Do not inject a victory during the test; actual combat below resolves with normal game ticks.
 g.run('G.auto=false;G.open=1;G.link14=true;clearFronts();G.veinAuto14=false;G.veinGuardTarget14=0;G.veinGuards14=[];G.veinGuardManual14=[];G.opts.storm=false;G.opts.dan=false;G.opts.dress=false;G.autoField16=false;G.people.forEach((h,i)=>{h.world=1;h.lv=i<3?6:4;h.sub=2;h.bio.age=20;h.life.policy=i<3?0:1;h.life.locked=i>=3;h.line=null;h.path=[];h.deep19=null;h.rolling=null;h.restUntil=0;h.pillJob22=null;h.hp=hpmax(h);h.mp=maxi15(h);h.sp=mind15(h);h.auto19=false;h.mode="闲逛"});land(1);G.grade=1;G.rankWins14=[2,1,0];G.towns[0].wins=40;G.towns[0].bossWins14=8;G.towns[0].boss=true;G.alarm=null;G.alarmAt=1e8;G.nextCare=1e8;G.queue=[];G.auto=false;resetWild();G.people.slice(0,3).forEach(h=>ready(h));');
 return g;
}
function assertView(g,wins,bosses,total,totalBosses){
 if(g.run('modal'))g.click('closePanel()');
 g.click('hub()');g.click('sect()');assert.match(html(g),new RegExp('悬星谷 · 巡猎胜场 '+wins+' / 8'));
 assert.match(html(g),new RegExp('悬星谷 · 击败首领 '+bosses+' / 2'));
 g.click('regions(0)');
 assert.match(html(g),new RegExp('本阶合格巡猎 '+wins+' / 8 胜 · 首领 '+bosses+' / 2 胜'));
 assert.match(html(g),new RegExp('历史累计巡猎 '+total+' 胜 · 首领 '+totalBosses+' 胜'));
 assert.match(html(g),/炼虚初期/);
 assert.equal(g.options().find(b=>b.cmd==='sect()')?.label,'返回宗门晋升');g.click('sect()');
 assert.match(html(g),new RegExp('悬星谷 · 巡猎胜场 '+wins+' / 8'));
 g.click('closePanel()');
}
let g=fixture();
assertView(g,2,1,40,8);
// The user picks a real low-level monster. Historical wins advance but current-stage qualifying wins do not.
g.run('G.herds.find(v=>v.type===0).rank=12;bestiary15()');
const id=g.run('G.herds.find(v=>v.type===0).id');g.click('G.mark='+id+';G.auto=true;closePanel()');
g.wait(.5);assert(g.run('G.fronts.some(f=>f.team.length&&f.enemyRank===12)'));
g.run('G.auto=false');g.wait(35);assertView(g,2,1,41,8);
// A real eligible rank-priority hunt (boss or ordinary) advances exactly the same common counter.
g.run('G.auto=true;G.people.slice(0,3).forEach(h=>{h.lastPatrol22=-999;if(h.line==null)ready(h)})');g.wait(45);
g.run('G.auto=false');g.wait(20);
let cur=J(g,'rankHuntProgress35()');
assert(cur.wins>2);assert(cur.bosses>=2);assert.equal(cur.totalWins-41,cur.wins-2);
assertView(g,cur.wins,cur.bosses,cur.totalWins,cur.totalBosses);
// Switch to 人界 via real UI; remote overview reports the same ledger with no view dependence.
g.run('sky()');g.click('shiftTo(0)');assert.equal(g.run('plane()'),0);
g.run('patrolOverview23()');assert.match(html(g),new RegExp('悬星谷 · 本阶合格巡猎 '+cur.wins+' / 8 胜 · 首领 '+cur.bosses+' / 2'));
g.run('closePanel();G.auto=true;G.people.slice(0,3).forEach(h=>{h.lastPatrol22=-999;h.line=null;h.path=[];h.mode="闲逛"})');
g.wait(55);g.run('G.auto=false');g.wait(15);assert.equal(g.run('plane()'),0);
let remote=J(g,'rankHuntProgress35(G.pages[1],1)');
assert(remote.wins>cur.wins);assert.equal(remote.totalWins-cur.totalWins,remote.wins-cur.wins);
g.run('save(true)');const replay=make(42,Object.fromEntries(g.store));assert.equal(replay.run('plane()'),0);
assert.deepEqual(J(replay,'rankHuntProgress35(G.pages[1],1)'),remote);
replay.run('patrolOverview23()');assert.match(html(replay),new RegExp('悬星谷 · 本阶合格巡猎 '+remote.wins+' / 8 胜 · 首领 '+remote.bosses+' / 2'));
replay.click('shiftTo(1)');assert.equal(replay.run('plane()'),1);assertView(replay,remote.wins,remote.bosses,remote.totalWins,remote.totalBosses);
// Legacy save with historical victories but no current-stage qualified ledger never manufactures achievements.
g=fixture();g.run('delete G.rankWins14;save(true)');g=make(42,Object.fromEntries(g.store));
assertView(g,0,0,40,8);assert.equal(g.run('G.grade'),1);assert.equal(g.run('unlocked(1)'),true);
// A background realm's operating clock begins on opening even before the player enters its view.
g=make(42);g.run('G.auto=false;G.open=1;G.year=50;G.pages[1].rankSince14=null;tickRemotePatrol23(.025)');
assert.equal(g.run('G.pages[1].rankSince14'),50);g.run('G.year=65;tickRemotePatrol23(.025);land(1)');assert.equal(g.run('G.rankSince14'),50);
console.log('PASS 悬星谷晋升/驻地/三界战绩同一口径，低阶真实战斗仅计累计，合阶真实战斗与后台跨界重载准确，旧档不虚增、后台计时正确');
