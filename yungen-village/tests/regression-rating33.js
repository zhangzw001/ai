const assert=require('node:assert/strict');
const {make,parseButtons,prepareRiftParty}=require('./helpers/player-harness');
const g=make(2026);
const js=g.run;
const html=()=>g.nodes.get('content').innerHTML;
const dialog=()=>g.nodes.get('rinse').innerHTML;
const clickDialog=cmd=>{assert(parseButtons(dialog()).some(b=>!b.disabled&&b.cmd===cmd),'按钮应存在: '+cmd);return js(cmd)};
prepareRiftParty(g,5);
js(`G.grade=5;G.maxGrade12=5;G.quench=500;G.core=500;G.jade=100;G.ore=500;G.over.shard=50;G.goods[2]=100;
  G.people.forEach(h=>{h.mode='闲逛';h.path=[];h.gear=[];h.off15={};h.restUntil=0;delete h.bindPending13;birthGem(h);h.sigil.bound=false;delete h.ancient});focusId=0;`);
// Chinese units switch exactly at each power of 10,000 and never round
// a nonzero delta to zero; compact UI does not affect integer combat rating.
for(const [v,expected] of [[0,'0点'],[1,'1点'],[9999,'9,999点'],[10000,'1万'],[12500,'1.25万'],[99999999,'9999.99万'],[100000000,'1亿'],[234000000,'2.34亿'],[999999999999,'9999.99亿'],[1000000000000,'1兆'],[2340000000000,'2.34兆'],[-12500,'−1.25万']]){
 assert.equal(js('ratingNum33('+v+')'),expected);
}
assert.equal(js('ratingDeltaText33(-234000000)'),'战力 −2.34亿');
assert.equal(js('ratingExactSigned33(2345678901234)'),'+2,345,678,901,234点');
const score=()=>js('combatRating33(G.people[0])');
const expected=(d)=>js('ratingDeltaText33('+d+')');
const assertDelta=(before,d)=>assert.equal(score()-before,d,'预览须与实际保存一致');
// Real visible roster sort and profile card use the same rating. No view action changes value.
js('peopleMenu()');assert(html().includes('战力 '+js('ratingNum33(combatRating33(G.people[0]))')));
js('rosterSort14("power")');assert(js('discipleRows14().every((h,i,a)=>!i||combatRating33(a[i-1])>=combatRating33(h))'));
js('profile(0)');assert(html().includes('精确战力 / 战力说明'));assert(html().includes(js('ratingExact33(combatRating33(G.people[0]))')+'点'));assert(html().includes(js('ratingNum33(combatRating33(G.people[0]))')));
let before=score();
js('G.people[0].hp=1;G.people[0].mp=0;G.people[0].sp=0');
assert.equal(score(),before,'固定战力不随临时血蓝变化');
js('G.people[0].hp=hpmax(G.people[0]);G.people[0].mp=maxi15(G.people[0]);G.people[0].sp=mind15(G.people[0])');
js('G.bag=[createItem(0,4)];vault()');
assert(html().includes('参考'));
const delta=js('gearRatingDelta33(G.people[0],G.bag[0])');assert(delta>0);
g.click('inspectItem(0)');assert(html().includes(expected(delta)));
before=score();g.click('putOn(0,0)');assertDelta(before,delta);
js('profile(0)');
assert(html().includes(expected(delta)));
g.click('slotView(0,0)');assert(dialog().includes('当前贡献'));
before=score();clickDialog('prefer15(0,0,0)');assertDelta(before,-delta);assert(dialog().includes('战力 +0'));clickDialog('prefer15(0,0,0)');assertDelta(before,0);
// Quench chooses max rank increase, but preview doesn't change save or score.
before=score();clickDialog('fire11(5)');
assert.equal(score(),before);
assert(js('currentItem().try11.every(v=>etchRating33(G.people[0],currentItem(),v)<=etchRating33(G.people[0],currentItem(),currentItem().try11[currentItem().pos11]))'));
let d=js('etchRating33(G.people[0],currentItem(),currentItem().try11[currentItem().pos11])');
assert(dialog().includes(expected(d)));assert(dialog().includes('精确战力变化'));assert(dialog().includes(js('ratingExactSigned33('+d+')')));clickDialog('use11()');assertDelta(before,d);
assert(g.nodes.get('advice').textContent.includes(expected(d)));
// Negative candidate/zero is truthfully shown. Saving a weak batch may reduce score.
js('currentItem().try11=[Array.from({length:5},()=>({k:0,v:0,tier:0,pct:1}))];currentItem().pos11=0;slotView(0,0)');
before=score();d=js('etchRating33(G.people[0],currentItem(),currentItem().try11[0])');assert(d<0);assert(dialog().includes(expected(d)));clickDialog('use11()');assertDelta(before,d);
// Base rune wash preview and actual save.
clickDialog('batchRoll(5)');before=score();d=js('washRating33(G.people[0],currentItem(),chosenMod,currentItem().rolls[chosenMod][0])');assert(dialog().includes(expected(d)));clickDialog('adopt(0)');assertDelta(before,d);
const snapshot=js('JSON.stringify(G)');js('for(let h of G.people){combatRating33(h);for(let e of h.gear.filter(Boolean))gearRatingDelta33(h,e);for(let a of catalog)relicRatingDelta33(h,a.id)}');assert.equal(js('JSON.stringify(G)'),snapshot,'preview must not write save, item, rolls or resources');
// Named relic projected on actual recipient; binds with same live stats and no rank loss from cloning.
js('hideItem();G.people[0].lv=5;G.people[0].world=1;G.people[0].line=null;G.people[0].mode="闲逛";G.people[0].path=[];G.people[0].hp=hpmax(G.people[0]);var chosen33=catalog.find(a=>a.t===2&&a.k===school(G.people[0])).id;G.hoard[chosen33]=1;review(chosen33,0)');
before=score();d=js('relicRatingDelta33(G.people[0],chosen33)');assert(d>0);assert(html().includes(expected(d)));
js('bindAsk13(0,chosen33)');assert(html().includes(expected(d)));
js('bindFinal13(0,chosen33,-1)');assert(js('G.people[0].sigil.bound'));assertDelta(before,d);
assert(html().includes('本命当前贡献'));
js('polishSoul13(0)');before=score();clickDialog('fire11(5)');d=js('etchRating33(G.people[0],currentItem(),currentItem().try11[currentItem().pos11],true)');assert(d>0);assert(dialog().includes(expected(d)));clickDialog('use11()');assertDelta(before,d);
js('closeSlot()');assert(html().includes('补养 · 战力'));
before=score();d=js('soulChange33(G.people[0],{heat:Math.min(100,G.people[0].sigil.heat+20)})');js('warm(0)');assertDelta(before,d);
js('G.people[0].sigil.dur=0;G.people[0].sigil.loss=30;shrine(0)');assert(js('relicContribution33(G.people[0])')===0);before=score();d=js('soulChange33(G.people[0],{dur:100})');assert(d>0);assert(html().includes(expected(d)));js('mend13(0)');assertDelta(before,d);
before=score();d=js('soulChange33(G.people[0],{loss:0})');assert(d>0);js('mend13(0)');assertDelta(before,d);
// Gates and disabled slot are zero; named shop and treasure view are stable across tiers.
js('G.people[1].lv=0;var lockedGear33=createItem(1,6)');assert.equal(js('gearRatingDelta33(G.people[1],lockedGear33)'),0);
js('shopAncient14(-1,0,0)');assert(html().includes('战力'));js('shopAncient14(-1,0,1)');assert(html().includes('战力'));js('shopAncient14(-1,0,2)');assert(html().includes('战力'));
js('auction()');assert(html().includes('拍卖'));
js('collection(2,-1,0)');assert(html().includes('战力')||html().includes('本命不可换'));
js('G.bag=[createItem(0,4)];showRiftLoot14({zone:0,year:G.year,round:3,ids:[0],wounded:0,reward:[{kind:"gear",name:G.bag[0].name,id:G.bag[0].id,k:0,q:4,qty:1,text:G.bag[0].name}]})');assert(g.nodes.get('riftLootBody14').innerHTML.includes('战力'));
// Exercise every quality and slot in each of the 12 realms for finite
// rating. No exact integer arithmetic exceeds Number safe bounds at Dao Ancestor.
assert(js(`(()=>{let h=G.people[0],old=h.lv;for(let lv=0;lv<12;lv++){h.lv=lv;for(let k=0;k<10;k++)for(let q=0;q<7;q++){let e=createItem(k,q),d=gearRatingDelta33(h,e);if(!Number.isSafeInteger(d))return false}if(!Number.isSafeInteger(combatRating33(h)))return false}h.lv=old;return true})()`));
console.log('PASS 实际弟子页、法宝换装/停用、淬炼候选/保存、洗练、绑定/本命淬炼/温养/修复精确差值；不改变临时状态/存档；阶位门槛与12境界数值安全');
