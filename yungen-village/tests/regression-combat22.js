const assert=require('assert'),{make,prepareRiftParty}=require('./helpers/player-harness');
let g=make(42);prepareRiftParty(g,3)
assert.equal(g.run('catalog.length'),234);assert.equal(g.run('catalog.filter(a=>a.t===0).length'),124);assert.equal(g.run('catalog.filter(a=>a.t===1).length'),100);assert.equal(g.run('catalog.filter(a=>a.t===2).length'),10);
assert.equal(g.run('new Set(Array.from({length:180},(_,v)=>titleItem(v%10,Math.floor(v/10)%6,Math.floor(v/60)))).size'),180)
g.run('G.hoard=Array(210).fill(0);G.hoard[205]=1;prepareWorld()');assert.equal(g.run('G.hoard.length'),234);assert.equal(g.run('G.hoard[205]'),1);assert(g.run('G.hoard.slice(210).every(n=>n===0)'));
assert(g.run('catalog.slice(210).every(a=>!isUnique22(a.id)&&!isSupreme22(a.id)&&a.gift.desc.includes("，"))'))
g.run('G.grade=5;G.maxGrade12=5;F=G.fronts[0];F.enemyLv=3;F.enemyRank=11;F.team=[0,1,2];F.mob=[{hp:900,max:2000,type:2}];var test22=structuredClone(G.people[0]);test22.i=null;test22.world=1;test22.sigil.dur=100;test22.strike=3;');
for(let id=210;id<234;id++){
 g.run('test22.ancient='+id+';test22.k=catalog['+id+'].k;test22.proc12=0;test22.mandate21=0;test22.strike=catalog['+id+'].gift.j===0?1:3');assert.equal(g.run('mandate(test22,F.mob[0],100,true,[test22])'),100);
 let old=g.run('G.echo12?.['+id+']||0');g.run('{let a=catalog['+id+'];if(a.gift.war)war12(test22,F.mob[0],100,true,[test22]);else civil12(test22,a.gift.j,0)}');
 assert.equal(g.run('G.echo12['+id+']'),old+1,'new ancient actually triggers '+id)
}
g.run('var h22=G.people[0];h22.hp=0;patchHP13(h22,99999)');assert.equal(g.run('h22.hp'),0)
g.run('h22.hp=hpmax(h22);h22.lv=0;h22.gear=[];h22.gear[6]=createItem(6,6);h22.mp=maxi15(h22);h22.sp=mind15(h22);var u22=stats15(h22)')
assert(!g.run('canWear(h22,h22.gear[6])'));assert.equal(g.run('choose15(u22,1,1,6).k'),-1);
g.run('h22.lv=9;h22.off15={6:true};h22.mp=maxi15(h22);h22.sp=mind15(h22);u22=stats15(h22)');assert.equal(g.run('choose15(u22,1,1,6).k'),-1);
assert(g.run('Array.from({length:1000},(_,i)=>rollGear22(0,2,i/1000)).every(q=>q<=3)'))
assert(g.run('Array.from({length:1000},(_,i)=>rollGear22(9,2,i/1000)).includes(6)'))
assert(g.run('itemTraits15({...h22.gear[6],variant22:1}).strength>itemTraits15({...h22.gear[6],variant22:2}).strength'))
console.log('PASS append-only 234 relics, new ancient actual effects, no supreme exploit, 180 ordinary variants, downed no resurrection, realm/disabled tool gates, tiered drops');
