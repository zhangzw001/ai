const assert=require('assert'),{make}=require('./helpers/player-harness');
const g=make(59);
g.run('G.auto=false;G.veinAuto14=false;G.opts.storm=false;G.opts.dan=false;clearFronts();G.people.forEach(h=>{h.line=null;h.restUntil=0;h.rolling=null;delete h.deep19;h.hp=hpmax(h);h.world=0;h.sigil={bound:false,heat:0};delete h.ancient;h.bio.age=20;h.lv=0;h.sub=0});G.people[0].lv=3;G.people[0].hp=hpmax(G.people[0]);G.stoneWallet14=[100,10,5,2];G.cash=100+100+500+2000;G.hoard[0]=2;G.hoard[200]=1;G.people[1].ancient=0;G.people[1].sigil={bound:true,dur:100,name:catalog[0].name,craft:-1,heat:65,loss:0};G.year=49;G.seasons=5.99');
function menu(x){if(x.run('modal'))x.click('closePanel()');x.click('hub()');x.click('sect()');x.click('tourney()')}
menu(g);assert(!g.options().some(x=>x.cmd==='startCup()'));g.click('closePanel()');
g.run('ageTick(.02)');assert.equal(g.run('G.year'),50);assert(g.run('cupDue24()&&cupSchedule24().reminded===50'));assert.match(g.run('attention()[0]'),/大比/);g.run('cupReminder24()');assert.equal(g.run('G.log.filter(x=>x[1].includes("五十年一届，已开放报名")).length'),1);
g.run('G.people.forEach(h=>{delete h.deep19;delete h.pillJob22;h.rolling=null;h.restUntil=0;h.line=null;h.mode="闲逛";h.hp=hpmax(h)});G.people[0].lv=3;G.people[0].hp=hpmax(G.people[0])');menu(g);assert(g.options().some(b=>b.cmd==='startCup()'));
let b=JSON.parse(g.run('JSON.stringify(G.stoneWallet14)'));
g.click('cupStonePrize24(0,10)');g.click('cupStonePrize24(3,1)');g.click('cupAncientPick24(0)');
g.run('cupAncientPick24(200)');assert.equal(g.run('cupPrizeDraft24.ancients[0]'),0);assert.equal(g.run('cupAncientFree24(0)'),1,'bound copy not eligible');
g.click('startCup()');assert.equal(g.run('G.stoneWallet14[0]'),b[0]-10);assert.equal(g.run('G.stoneWallet14[3]'),b[3]-1);assert.equal(g.run('G.hoard[0]'),1);assert.equal(g.run('cupAncientFree24(0)'),0);assert.equal(g.run('G.hoard[200]'),1);
g.run('save(true)');let re=make(59,Object.fromEntries(g.store));assert.equal(re.run('G.hoard[0]'),1);assert.equal(re.run('G.cup.prize24.stones[3]'),1);assert.equal(re.run('G.stoneWallet14[3]'),b[3]-1);
menu(re);re.click('quickCup()');assert(re.run('G.cup.done&&G.cup.ids[0]===0'));
let prev=JSON.parse(re.run('JSON.stringify(personalWallet24(G.people[0]))')),planned=re.run('cupSplit25(G.cup.prize24,cupRankings25(G.cup))[0].stones[0]');re.click('prize()');assert.equal(re.run('personalWallet24(G.people[0])[0]'),prev[0]+planned);assert(planned<10);assert.equal(re.run('personalWallet24(G.people[0])[3]'),prev[3]+1);assert.equal(re.run('privateAncientCount24(G.people[0],0)'),1);assert.equal(re.run('G.hoard[0]'),1);
assert.equal(re.run('cupSchedule24().next'),100);assert(!re.run('cupDue24()'));re.run('startCup();prize()');assert(!re.run('G.cup'));assert.equal(re.run('privateAncientCount24(G.people[0],0)'),1);
re.run('personalMenu24(0)');assert.match(re.nodes.get('content').innerHTML,/私人古宝/);assert(re.options().some(b=>b.cmd==='bindAsk13(0,0)'));
re.click('bindAsk13(0,0)');re.click('bindFinal13(0,0,-1)');assert(re.run('G.people[0].sigil.bound'));assert.equal(re.run('privateAncientCount24(G.people[0],0)'),0);assert.equal(re.run('G.hoard[0]'),2);assert.equal(re.run('owner11(0).length'),2);
// A delayed award belongs to the actual entrant's old generation, not a reborn character.
re.run('G.year=100;cupReminder24();G.people.forEach(h=>{h.line=null;h.path=[];h.mode="闲逛";h.restUntil=0;h.rolling=null;delete h.deep19;h.hp=hpmax(h)});G.people[0].lv=3;G.hoard[2]=1;cupDraft14=null;tourney()');re.run('cupStonePrize24(0,1);cupAncientPick24(2);startCup();quickCup()');assert.equal(re.run('G.cup.ids[0]'),0);
let key=re.run('personalKey24(G.people[0])');re.run('G.people[0].rounds++;G.year=161;prize()');assert.equal(re.run('privateAncientCount24("'+key+'",2)'),1);assert.equal(re.run('privateAncientCount24(G.people[0],2)'),0);assert.equal(re.run('cupSchedule24().next'),200,'no missed-year backlog');
re.run('personalEstates24()');assert.match(re.nodes.get('content').innerHTML,/私人古宝/);
console.log('PASS 50-year reminder/no fee, selectable actual grade stones and idle ancient escrow, ownership, binding without duplication, one award, reload, old-generation estate, no missed-event stacking')
