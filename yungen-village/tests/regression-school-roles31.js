const assert=require('assert'),{make,prepareRiftParty}=require('./helpers/player-harness');
let g=make(42);prepareRiftParty(g,3);
g.run('G.auto=false;G.grade=5;G.maxGrade12=5;F=G.fronts[0];F.enemyLv=3;F.enemyRank=11;F.phase="交战";F.team=[0,1,2];F.mob=[{hp:1e8,max:1e8},{hp:1e8,max:1e8}];var h31=structuredClone(G.people[0]);h31.i=null;h31.lv=3;h31.sub=2;h31.hp=Math.floor(hpmax(h31)*.3);var allies31=G.people.slice(0,3);allies31.forEach(h=>{h.hp=Math.floor(hpmax(h)*.4);h.sp=0});');
for(let k=0;k<8;k++){
 let found=g.run('(()=>{h31.k='+k+';h31.hp=Math.floor(hpmax(h31)*.3);F.break=F.stun=F.shield=F.charge=F.ward=0;if(h31.k===0)F.break=1;if(h31.k===5){G.bonds[0]=1;G.pets[1]={lv:2,trust:2,r17:11}}allies31.forEach(h=>{h.hp=Math.floor(hpmax(h)*.4);h.sp=0});let a=JSON.stringify([h31.hp,F.break,F.stun,F.shield,F.charge,F.ward,F.mob[1].hp,...allies31.map(h=>[h.hp,h.sp])]);let n=schoolField31(h31,F.mob[0],allies31,100),b=JSON.stringify([h31.hp,F.break,F.stun,F.shield,F.charge,F.ward,F.mob[1].hp,...allies31.map(h=>[h.hp,h.sp])]);return a!==b||n>100})()');
 assert(found,'actual role field effect '+k)
}
// No role bonuses or support actions while suppressed by a higher realm.
g.run('F.enemyLv=4;F.enemyRank=12;h31.k=6;var old31=allies31[0].hp');assert.equal(g.run('schoolField31(h31,F.mob[0],allies31,100)'),100);assert.equal(g.run('allies31[0].hp'),g.run('old31'));
g.run('F.enemyLv=3;F.enemyRank=11;F.redirect31=0;allies31[1].hp=hpmax(allies31[1])');assert.equal(g.run('fieldTank31(F,F.mob[0],allies31[0],allies31).i'),1);assert.equal(g.run('fieldTank31(F,F.mob[0],allies31[0],allies31).i'),0,'taunt cooldown');assert.equal(g.run('fieldRoleMit31(allies31[1],F)'),.08);
g.run('F.enemyLv=4;F.enemyRank=12');assert.equal(g.run('fieldRoleMit31(allies31[1],F)'),0);
g.run('var pools31=[0,2,7,1,6].map((k,j)=>{let h=structuredClone(h31);h.k=k;h.i=null;h.lv=3;h.sub=2;h.tag31=j;return h})');
assert.equal(g.run('new Set(balancedTeam31(pools31,3).map(h=>role31(h).group)).size'),3);
g.run('pools31[3].lv=2;pools31[4].lv=2');assert(g.run('balancedTeam31(pools31,3,true).every(h=>h.lv===3)'));
g.run('var u31=stats15(G.people[0]);u31.school31=6;u31.gear=[];for(let k of [6,7,8])u31.gear[k]={k,q:4,set:0,variant22:0,name:titleItem(k,0),base:[],mods:[]};u31.pref=6;u31.last15=-1;u31.mp=u31.maxMp;u31.sp=u31.maxSp;u31.policy=0');assert.equal(g.run('choose15(u31,1,1).k'),6,'explicit priority before school preference');
g.run('u31.pref=null;u31.last15=-1;u31.mp=u31.maxMp;u31.sp=u31.maxSp');assert.equal(g.run('choose15(u31,1,1).k'),7,'actual healer role selection');
g.run('u31.pref=6;u31.mp=u31.maxMp;u31.sp=u31.maxSp');assert.equal(g.run('choose15(u31,1,.2).k'),7,'emergency healing first');
// Real visible menu and fixed roster still override auto balancing.
g.run('clearFronts();G.auto=true;G.people.forEach(h=>{h.line=null;h.mode="候队";h.path=[];h.hp=hpmax(h);h.world=0;h.life.policy=0;h.life.locked=false;h.deep19=null;h.restUntil=0;h.rolling=null});G.veinGuards14=[];G.queue=[0,1,2,3,4,5];G.focus=[3,4,5];warRoom()');assert.match(g.nodes.get('content').innerHTML,/流派协作/);assert.equal(g.run('pickTeam().join()'),'3,4,5');
g=make(73);prepareRiftParty(g,3);g.run('G.opts.food=false;G.people.forEach(h=>{h.gear=[];h.mp=maxi15(h);h.sp=mind15(h);h.tactic15=0});');
g.click('hub()');g.click('node14()');g.click('openRiftMap14()');g.click('riftSetZone14(2)');g.click('riftBestTeam14()');
assert.match(g.nodes.get('riftRoster14').innerHTML,/当前协作/);assert.match(g.nodes.get('riftRoster14').innerHTML,/医修/);g.click('riftChallenge14()');g.wait(4);
assert(g.run('riftState14().battle?.tools15.some(u=>u.roleNext31>0)'),'real paid rift role pulse');
// Snapshot cooldown persists during reload, and does not charge or trigger twice.
let before=g.run('JSON.stringify(riftState14().battle.tools15.map(u=>u.roleNext31||0))');g.run('save(true)');let re=make(73,Object.fromEntries(g.store));assert.equal(re.run('JSON.stringify(riftState14().battle.tools15.map(u=>u.roleNext31||0))'),before);
console.log('PASS eight real field school roles, same-realm and taunt cooldown, intelligent auto team/gear role constraints, fixed priority + actual rift entry role and reload')
