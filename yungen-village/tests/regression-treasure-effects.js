const assert=require('assert'),{make,prepareRiftParty}=require('./helpers/player-harness');
const g=make(74);prepareRiftParty(g,5);
g.run('G.grade=5;G.maxGrade12=5;F=G.fronts[0];F.phase="交战";F.enemyLv=5;F.enemyRank=17;F.team=[0,1,2];F.mob=[{type:2,hp:250,max:1000,x:230,y:350}];G.people.forEach(h=>{h.hp=Math.max(1,Math.floor(hpmax(h)*.25));h.cd=1});G.core=50;G.herb=50;G.jade=30;G.pets[0]={lv:1,trust:0};G.over.shard=0');
assert.equal(g.run('catalog.length'),234);
assert.equal(g.run('new Set(catalog.map(a=>a.gift.title)).size'),234,'all titles uniquely identify individual trigger/effect combinations');
assert.equal(g.run('new Set(catalog.slice(0,210).map(a=>a.gift.desc)).size'),210,'all descriptions describe distinct behavior or values');
g.run('vault()');assert(g.options().some(b=>b.label==='万宝录'));g.click('collection()');assert(!g.nodes.get('title').textContent.includes('/210'));
assert(g.options().some(b=>b.label==='通天灵宝')&&g.options().some(b=>b.label==='玄天至宝'));
g.run('review(10)');assert(g.nodes.get('content').innerHTML.includes(catalogTitle(10)));
function catalogTitle(id){return g.run('catalog['+id+'].gift.title')}
g.run('var temp21=structuredClone(G.people[0]);temp21.i=null;temp21.sigil.dur=100;temp21.world=1;temp21.lv=5;temp21.sub=2;temp21.strike=3;temp21.mp=1;temp21.sp=1;temp21.hp=100;var run21=(id)=>{let a=catalog[id];temp21.k=a.k;temp21.ancient=id;temp21.proc12=0;temp21.mandate21=0;return a}');
for(let id=0;id<200;id++){
 
 g.run('run21('+id+')');let war=g.run('catalog['+id+'].gift.war'),j=g.run('catalog['+id+'].gift.j'),old=g.run('G.echo12?.['+id+']||0');
 if(war){
  g.run('temp21.strike='+ (j===0?1:3)+';war12(temp21,F.mob[0],100,'+(j!==3)+',[temp21,...alive()])');
  assert.equal(g.run('G.echo12['+id+']'),old+1,'battle trigger '+id);
  g.run('war12(temp21,F.mob[0],100,'+(j!==3)+',[temp21,...alive()])');assert.equal(g.run('G.echo12['+id+']'),old+1,'cooldown blocks repeated '+id);
 }else{
  g.run('civil12(temp21,'+j+',0)');assert.equal(g.run('G.echo12['+id+']'),old+1,'civil trigger '+id);
 }
}
g.run('run21(0);F.enemyLv=6;F.enemyRank=18');assert.equal(g.run('war12(temp21,F.mob[0],100,true,[temp21])'),100);
assert.equal(g.run('outgoing13(temp21,1e6,F)'),0,'no higher realm hit');
assert.equal(g.run('riftRelic21(temp21,{baseLv:6}).attack'),1);
g.run('F.enemyLv=5;F.enemyRank=17;run21(7);temp21.strike=1');
let ancient=g.run('war12(temp21,F.mob[0],100,true,[temp21])');
g.run('run21(107);temp21.strike=1');let spirit=g.run('war12(temp21,F.mob[0],100,true,[temp21])');
assert(spirit>ancient&&ancient>100,'spirit effect enhanced');
for(let id=200;id<210;id++){
 g.run('run21('+id+');temp21.strike=3;temp21.world=1;F.mob[0].hp=250;F.stun=F.shield=F.break=F.charge=0;temp21.hp=100');
 g.run('mandate(temp21,F.mob[0],100,'+(id!==208)+',[temp21,...alive()])');
 assert(g.run('temp21.mandate21>G.time'),'supreme secondary activates '+id);
 g.run('temp21.mandate21=0;temp21.world=0');assert.equal(g.run('mandate(temp21,F.mob[0],100,true,[temp21])'),100,'awakening required');
}
g.run('run21(201);temp21.hp=1000;hit12(temp21,100)');assert.equal(g.run('temp21.hp'),1000-g.run('Math.round(100*(1-relicLiveStats26(temp21).mit))'));
g.run('run21(105);temp21.hp=1;temp21.saved12=false;hit12(temp21,100)');assert.equal(g.run('temp21.hp'),0);
g.run('run21(202);var prevInsight21=G.insight;civil12(temp21,10)');assert.equal(g.run('G.insight-prevInsight21'),0);
g.run('run21(100);temp21.sigil.dur=0');assert(!g.run('wearing(temp21,100)'));
console.log('PASS 210 names and effect descriptions, 192 generic active triggers and combat cooldowns, tier difference, hard realm limits, 10 awakened mandates, damage mitigation, no legacy economic effects and catalog count removal');
