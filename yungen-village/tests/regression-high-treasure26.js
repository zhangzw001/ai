const assert=require('assert'),{make,prepareRiftParty}=require('./helpers/player-harness');
const g=make(93),json=s=>JSON.parse(g.run('JSON.stringify('+s+')')),html=()=>g.nodes.get('content').innerHTML;
g.click('hub()');g.click('shopAncient14()');g.click('shopAncient14(-1,0,1,0,0)');
assert.match(html(),/认主战斗属性.*攻击 \+.*气血上限 \+.*法力上限 \+.*神识上限 \+.*同境承伤/);
assert.match(html(),/神通共击/);
g.click('shopAncient14(-1,0,2,0,0)');assert.match(html(),/人界未解封/);assert.match(html(),/飞升解封/);assert.equal(g.options().filter(x=>x.cmd.startsWith('review(')).length,8);
g.click('review(200)');assert.match(html(),/认主战斗属性/);assert.match(html(),/神通共击/);g.click('stepBack()');assert.match(g.nodes.get('title').textContent,/古宝商店/);
// Each piece has a real passive and defined primary in field AND all round-mode adapters.
g.run('G.grade=5;G.maxGrade12=5;G.auto=false;F=G.fronts[0];F.enemyLv=5;F.enemyRank=17;F.type=2;F.team=[0,1,2];F.mob=[{type:2,hp:100,max:1000}];var h=structuredClone(G.people[0]);h.i=null;h.lv=5;h.sub=2;h.world=1;h.gear=[];h.sigil={bound:true,dur:100,heat:0,days:0,loss:0};var base=[0,0,0,0]');
let high=json('catalog.filter(a=>a.t).map(a=>[a.id,a.gift])');assert.equal(high.length,110);
for(const [id,gift] of high){
 assert(gift.war&&gift.type==='战斗');
 let j=gift.j,turn=j===0?1:3,spell=j!==3;
 g.run('h.ancient=null;h.k=catalog['+id+'].k;base=[hitPower13(h),hpmax(h),maxi15(h),mind15(h)];h.ancient='+id+';h.hp=Math.round(hpmax(h)*.25);h.mp=1;h.sp=1;h.cd=1;h.proc12=0;h.mandate21=0;h.strike='+turn+';F.stun=F.shield=F.break=F.charge=0');
 assert(g.run('hitPower13(h)>base[0]&&hpmax(h)>base[1]&&maxi15(h)>base[2]&&mind15(h)>base[3]'));
 let old=g.run('G.echo12?.['+id+']||0');
 g.run('war12(h,F.mob[0],100,'+spell+',[h])');assert.equal(g.run('G.echo12['+id+']'),old+1,'field '+id);
 g.run('war12(h,F.mob[0],100,'+spell+',[h])');assert.equal(g.run('G.echo12['+id+']'),old+1);
 g.run('var u=stats15(h);u.awaken22=false;var c26={turn:'+turn+',life:.2,enemyLife:.1,boss:true,allies:3,enemies:1};var a26={k:'+(spell?11:-1)+'};var effect26=localRoundBook22(u,a26,c26)');
 assert(g.run('effect26.relic===catalog['+id+'].name&&u.relicNext22>c26.turn'),'round '+id);
 assert(g.run('effect26.mult>1||effect26.heal>0||effect26.teamHeal>0||effect26.guard>0||effect26.stun>0||effect26.expose>0||effect26.mp>0||effect26.sp>0||effect26.extra>0'));
 g.run('var economy26=[G.herb,G.ore,G.core,G.jade,G.scroll,G.insight,G.quench,G.runes.join(),G.pills.join(),G.over.shard].join();for(let j=0;j<12;j++)civil12(h,j,0)');
 assert(g.run('economy26===[G.herb,G.ore,G.core,G.jade,G.scroll,G.insight,G.quench,G.runes.join(),G.pills.join(),G.over.shard].join()'));
 if(id>=200){g.run('h.world=0;var locked26=hitPower13(h);h.world=1');assert(g.run('hitPower13(h)>locked26'));g.run('u=stats15(h);u.awaken22=true;c26.turn=3;a26.k=h.ancient===208?-1:11;localRoundBook22(u,a26,c26)');assert(g.run('u.mandateNext26===8'),'independent second cooldown '+id)}
 g.run('h.sigil.dur=0');assert(g.run('JSON.stringify([hitPower13(h),hpmax(h),maxi15(h),mind15(h)])===JSON.stringify(base)'));g.run('h.sigil.dur=100');
}
// Check actual same-realm mitigation and hard gates across all 11 major boundaries.
g.run('h.ancient=200;h.k=0;h.world=1;h.hp=1000;hit12(h,100)');
assert.equal(g.run('h.hp'),1000-g.run('Math.round(100*(1-relicLiveStats26(h).mit))'));
for(let lv=0;lv<11;lv++){
 g.run('h.lv='+lv+';h.sub=2;h.hp=hpmax(h);F.enemyLv=h.lv+1;F.enemyRank=3*F.enemyLv;var old26=G.echo12?.[200]||0;h.proc12=h.mandate21=0');
 assert.equal(g.run('war12(h,F.mob[0],100,true,[h])'),100);
 assert.equal(g.run('mandate(h,F.mob[0],100,true,[h])'),100);
 assert.equal(g.run('outgoing13(h,1e9,F)'),0);
 assert.equal(g.run('riftAttackPower14(h,{baseLv:h.lv+1})'),0);
}
g.run('G.people[0].lv=3;G.people[0].sub=2;G.people[0].world=1;G.people[0].ancient=200;G.people[0].sigil={bound:true,craft:-1,dur:100,heat:0,days:0,loss:0};G.people[1].lv=4;G.people[1].sub=0;var d=duelState15(local14(0),local14(1));d.turn=0;strike15(d)');
assert.equal(g.run('d.last.n'),0);g.run('d.turn=1;strike15(d)');assert.equal(g.run('d.hp[0]'),0);
g.run('G.cup={ids:[0,1],next:[],log:[],index:0};match();G.cup.turn=0;cupStep(.3)');assert(g.run('G.cup.duo[1].hp===G.cup.duo[1].max'));
console.log('PASS 商店人界至宝、详细属性、110件真实面板/野战/回合特性与独立解封、无旧百业效果、破损暂停、11大境界硬门槛及切磋/大比');
