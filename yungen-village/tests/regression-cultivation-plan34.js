const assert=require('node:assert/strict'),{make,prepareRiftParty}=require('./helpers/player-harness');
function scene(seed=34){
 let g=make(seed);prepareRiftParty(g,5);
 g.run(`G.year=100;G.grade=5;G.maxGrade12=5;G.pages[1].grade=5;G.reserve=1;G.scroll=10000;G.insight=1000;G.quench=1000;G.jade=200;G.core=1000;G.ore=1000;G.auto=false;G.opts.storm=false;G.opts.dress=false;G.safeStorm=true;G.people.forEach(h=>{h.mode='闲逛';h.sense19=0;h.after19=0;h.auto19=false;h.life.policy=0;h.gear=[];h.off15={};h.path=[];birthGem(h);h.sigil.bound=false;delete h.ancient})`);
 return g;
}
const show=(g,i)=>{g.run('peopleMenu()');g.click('cultivationPlan34()');g.click('cultivationPlan34('+i+')')};
const yr=(g,n=1)=>{g.run('for(let y=0;y<'+n+';y++)ageTick(6)')};
let g=scene(),r=g.run;
// Old save default: no implicit plan.
r('G.people[0].auto19=false');yr(g);assert.equal(r('G.people[0].deep19??null'),null);assert.equal(r('disciplePlan34(G.people[0])'),null);
show(g,0);
g.click("setDisciplePlan34(0,'sense',20)");
assert.equal(r('G.people[0].sense19'),0);
g.click('closePanel()');yr(g);
assert.equal(r('G.people[0].deep19.kind'),'sense');assert.equal(r('G.people[0].deep19.n'),5);
assert.equal(r('G.people[0].sense19'),0);
yr(g,4);assert.equal(r('G.people[0].sense19'),0);
yr(g);assert.equal(r('G.people[0].sense19'),10);
yr(g,8);assert.equal(r('G.people[0].deep19.kind'),'sense');
yr(g,5);assert.equal(r('G.people[0].sense19'),20);yr(g);
assert.equal(r('G.people[0].plan34.done'),true);
show(g,0);g.click('planClear34(0)');assert.equal(r('disciplePlan34(G.people[0])'),null);
// Busy/guard and exact breakthrough costs.
g=scene();r=g.run;r('G.people[0].world=0;G.people[0].lv=1;G.people[0].sub=0;G.people[0].xp=limit(G.people[0]);G.stoneWallet14=[0,0,0,0];G.cash=0');
show(g,0);g.click("setDisciplePlan34(0,'realm',4)");g.click('closePanel()');yr(g);assert.equal(r('G.people[0].sub'),0);
r('G.stoneWallet14=[75,0,0,0];G.cash=75;G.people[0].mode="闲逛";G.people[0].path=[];runPlan34(G.people[0])');assert.equal(r('G.people[0].sub'),1);assert.equal(r('G.stoneWallet14[0]'),15);
// Real mana/gear delta positive and consume exact material, preserve pins.
// Opt-in quench task opens from UI; already-busy hero cannot begin.
g=scene();r=g.run;r('G.people[0].gear[0]=createItem(0,4);G.people[0].gear[0].etch=[{k:0,v:1,tier:0,pct:1}];G.people[0].gear[0].pins=[true,false,false,false,false]');
show(g,0);g.click('planEtchSelect34(0)');g.click("setDisciplePlan34(0,'etch',0,1)");
let beforeQ=r('G.quench'),beforeC=r('G.core'),beforeJ=r('G.jade');
r('G.people[0].line=0;runPlan34(G.people[0])');assert.equal(r('G.quench'),beforeQ);
r('G.people[0].line=null;runPlan34(G.people[0])');
assert.equal(r('G.people[0].deep19.kind'),'etch34');assert.equal(r('G.quench'),beforeQ-30);assert.equal(r('G.core'),beforeC-10);
assert.equal(r('G.people[0].gear[0].etch.length'),1);
assert.equal(r('G.people[0].deep19.target34.candidates.length'),10);
assert(r('G.people[0].deep19.target34.candidates.every(v=>v[0].v===1&&v[0].pct===1)'));
let candidate=r('JSON.stringify(G.people[0].deep19.target34)');r('save(true)');
let saved=Object.fromEntries(g.store),reload=make(99,saved);
assert.equal(reload.run('JSON.stringify(G.people[0].deep19.target34)'),candidate);
assert.equal(reload.run('G.quench'),beforeQ-30);
g.click('closePanel()');yr(g,1);assert.equal(r('G.people[0].gear[0].etch.length'),1);
let delta=r('Math.max(0,...G.people[0].deep19.target34.candidates.map(v=>etchRating33(G.people[0],G.people[0].gear[0],v)))');
yr(g,1);assert.equal(r('G.people[0].deep19??null'),null);assert.equal(r('G.people[0].plan34.done'),true);
assert.equal(r('G.jade'),beforeJ-(delta>0?1:0));assert.equal(r('G.people[0].gear[0].etch[0].pct'),1);
// Book goal starts only after reserve, charges exact existing cost and cannot accelerate on reload.
g=scene();r=g.run;
let j=r('codex13.find(a=>available13(G.people[0],a.id)&&(G.people[0].skills[a.id]||0)>0).id');
r('G.people[0].skills['+j+']=1;G.scroll=0');
show(g,0);g.click('planBookSelect34(0)');
let b=g.options().find(x=>x.cmd===("setDisciplePlan34(0,'book',"+j+",2)"));
if(!b){ // Book picker sorted by rank; use real pager to reach target.
 for(let k=0;k<20&&!b;k++){let n=g.options().find(x=>x.label==='下一页');if(!n)break;g.click(n.cmd);b=g.options().find(x=>x.cmd===("setDisciplePlan34(0,'book',"+j+",2)"))}
}
assert(b);g.click(b.cmd);g.click('closePanel()');r('runPlan34(G.people[0])');assert.equal(r('G.people[0].deep19??null'),null);
r('G.scroll=1000;runPlan34(G.people[0])');let n=r('G.people[0].deep19.n'),cost=r('bookStudyCost14(G.people[0],'+j+')');assert.equal(r('G.scroll'),1000-cost);assert.equal(r('G.people[0].skills['+j+']'),1);
yr(g,n);assert.equal(r('G.people[0].skills['+j+']'),2);assert.equal(r('slot14(G.people[0],codex13['+j+'].slot)'),j);
// Actual same-world higher master, real paired closure, generation isolation.
g=scene();r=g.run;r('G.people[1].lv=6;G.people[1].sub=2');
j=r('codex13.find(a=>available13(G.people[0],a.id)&&(G.people[0].skills[a.id]||0)>0).id');
r('G.people[0].skills['+j+']=1;G.people[1].skills['+j+']=4;');
show(g,0);g.click('masterHall34(0)');g.click('trueMasterSet34(0,1)');
assert.equal(r('trueMasterOf34(G.people[0]).i'),1);
g.click('masterPlan34(0,'+j+',2)');g.click('closePanel()');
let normal=r('studyYears19(G.people[0],'+j+')');
r('runPlan34(G.people[0])');
assert.equal(r('G.people[0].deep19.kind'),'book');assert.equal(r('G.people[1].deep19.kind'),'teach34');assert.equal(r('G.people[0].deep19.n'),Math.max(2,normal-2));
n=r('G.people[0].deep19.n');yr(g,n);assert.equal(r('G.people[0].skills['+j+']'),2);assert.equal(r('G.teachings34.length'),1);
r('G.people[1].rounds++');assert(r('trueMasterOf34(G.people[0])===null'));
// Actual death archives original skill, gear identities and no duplicates on recording again.
// A living pupil can get a reduced training duration, never instant mastery.
r('G.people[1].rounds--;G.people[1].mode="闲逛";G.people[1].line=null;G.people[1].gear[0]=createItem(0,4);depart(G.people[1]);legacyRecord34(G.people[1],"重复")');assert.equal(r('G.ancestral34.length'),1);assert(r('G.ancestral34[0].books.some(v=>v.j==='+j+'&&v.l===4)'));assert.equal(r('G.people[1].fallen'),true);
r('G.people[0].after19=0;G.people[0].mode="闲逛";G.people[0].path=[];ancestralHall34(0)');
g.click("ancestorPlan34(0,'1:0',"+j+")");g.click('closePanel()');
let prev=r('G.people[0].skills['+j+']'),sc=r('G.scroll'),ins=r('G.insight'),fee=r('bookStudyCost14(G.people[0],'+j+')');
r('runPlan34(G.people[0])');assert.equal(r('G.scroll'),sc-fee-5);assert.equal(r('G.insight'),ins-2);assert.equal(r('G.people[0].skills['+j+']'),prev);assert(r('G.people[0].deep19.ancestor34==="1:0"'));
n=r('G.people[0].deep19.n');yr(g,n);assert.equal(r('G.people[0].skills['+j+']'),prev+1);assert.equal(r('ancestorCan34(G.people[0],G.ancestral34[0],'+j+')'),false);
console.log('PASS 真实弟子UI计划、旧档默认策略、年度闭关、战力预览、突破原灵石、储备和忙碌、淬炼候选重载、真传双人闭关、祖师心得不复制及世代隔离');
