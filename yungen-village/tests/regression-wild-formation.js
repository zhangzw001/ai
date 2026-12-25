const assert=require('assert'),{make,prepareRiftParty}=require('./helpers/player-harness');
const g=make(42);
prepareRiftParty(g,3);g.run('G.people[3].lv=0;G.people[4].lv=1;G.people[5].lv=2;resetWild()');
let snapshot=JSON.parse(g.run('JSON.stringify(G.herds.map(p=>({type:p.type,rank:p.rank})))'));
assert.equal(snapshot.length,7);
assert.equal(snapshot.filter(p=>p.type===2).length,2,'两只妖王驻地共存');
assert(snapshot.some(p=>p.rank<=3)&&snapshot.some(p=>p.rank>=6),'野外同时包括低阶和高阶');
for(let type of [0,1,2]){
 let ranks=JSON.parse(g.run('JSON.stringify(Array.from({length:24},()=>beastRank('+type+')))'));
 assert(ranks.some(r=>r<=3)&&ranks.some(r=>r>=6),'各类型刷新分布混合 '+type);
}
g.run('F=G.fronts[0];F.team=[3,4,5];F.type=0;F.kind=0;F.forceBoss=false;G.mark=G.herds.find(p=>p.rank>cap11(G.people[5]))?.id??null;takeHerd(F)');
assert(g.run('canHunt20(F,F.enemyRank)'),'自动派队不会追到完全破不了防的妖兽');
assert(g.run('F.enemyRank<=cap11(G.people[5])'));
g.run('clearFronts();G.herds=[];G.wildId=0;G.refill=G.time;roam(.025)');
assert.equal(g.run('G.herds.length'),1,'世界按缺额刷新');
g.run('G.plane=1;resetWild()');
assert(g.run('G.herds.every(p=>p.rank>=12&&p.rank<=26)'),'灵界合法上下界');
g.run('G.plane=2;resetWild()');
assert(g.run('G.herds.every(p=>p.rank>=25&&p.rank<=35)'),'仙界合法上下界');
g.run('G.plane=0;resetWild();prepareWorld()');
// Navigate the actual formation panel via expedition menu.
let h=make(73);prepareRiftParty(h,1);h.run('G.scroll=1000;G.insight=500;G.auto=false;G.people.forEach(h=>h.auto19=false);home()');
if(h.options().some(b=>b.cmd==='warRoom()'))h.click('warRoom()');else h.run('warRoom()');
h.click('formationMenu()');assert.equal(h.run('forms20.length'),13);
h.click('formStudyMenu20(3)');assert(h.options().some(b=>b.cmd==='learnForm20(3,0)'));
let b=h.run('G.scroll'),i=h.run('G.insight');h.click('learnForm20(3,0)');
assert.equal(h.run('G.scroll'),b-12);assert.equal(h.run('G.insight'),i-4);assert(h.run("G.people[0].deep19.kind==='formation'&&!knownForm20(3)"));
h.run('learnForm20(3,1)');assert.equal(h.run('G.scroll'),b-12,'学习不能重复扣费');
h.click('closePanel()');h.wait(19);assert(h.run('knownForm20(3)'),'真实时钟三年后学会阵法');
h.run('formationMenu()');h.click('formPick20(3,0)');assert.equal(h.run('G.teamForms20[0]'),3);
h.click('closePanel()');
h.run("G.herb=100;G.ore=20;G.fronts[0].team=[0,1,2];F=G.fronts[0];F.wantForm20=formWanted20(F);F.phase='交战';F.enemyRank=3;F.enemyLv=1;F.formPrepared20=false;F.mob=[{hp:100,max:100,type:0}];G.people.slice(0,3).forEach(x=>{delete x.deep19;x.line=0;x.hp=Math.floor(hpmax(x)*.2)})");
h.run('deployFormation20(F)');assert.equal(h.run('G.herb'),98);assert.equal(h.run('F.form20'),3);h.run('deployFormation20(F)');assert.equal(h.run('G.herb'),98,'每次部署支付一次');
let hp=h.run('G.people[0].hp');h.run('G.time+=5;tickFormation20(F)');assert(h.run('G.people[0].hp')>hp,'真实周期回复生效');hp=h.run('G.people[0].hp');h.run('tickFormation20(F)');assert.equal(h.run('G.people[0].hp'),hp,'周期不可刷');
h.run('G.people[2].hp=0;G.time+=10;tickFormation20(F)');assert.equal(h.run('G.people[0].hp'),hp,'三才缺一不再生效');
h.run('G.people[2].hp=hpmax(G.people[2]);G.herb=0;F.formPrepared20=false;deployFormation20(F)');assert.equal(h.run('F.form20'),0,'阵材不足回退自由阵');
h.run("G.herb=100;G.ore=100;F.wantForm20=11;F.formPrepared20=false;deployFormation20(F)");assert.equal(h.run('F.form20'),0,'未传承高级阵不能部署');
console.log('PASS 低中高野怪及双妖王，三界合法刷新/适配巡猎，13阵图与闭关学习，三人布阵、材料费用、真实生效、冷却、防重复及倒下一人散阵');
