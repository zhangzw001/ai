const assert=require('assert');
const {make}=require('./helpers/player-harness');
const g=make(314);g.run('flushSave14()');
const key='yun_deep19',raw=g.store.get(key),name=g.run('G.people[0].bio.name');
assert(raw&&JSON.parse(raw).people.length>=6);
for(const saved of [
 {[key]:'{bad','yun_seek18':'{bad','yun_peak17':raw},
 {[key]:JSON.stringify({people:[{}]}),'yun_seek18':raw},
 {[key]:JSON.stringify({people:[]}),[key+'_backup1']:raw},
]){const x=make(123,saved);assert.equal(x.run('G.people[0].bio.name'),name);assert.equal(x.store.get(key+'_rejected'),saved[key]);assert(JSON.parse(x.store.get(key)).people.length>=6)}
const no=make(123,{[key]:'{bad'});assert.equal(no.run('G.people.length'),6);assert.equal(no.store.get(key+'_rejected'),'{bad');
g.run("G.year=21;save(true)");assert.equal(JSON.parse(g.store.get(key)).year,21);
assert(g.store.get(key+'_backup1'));
g.run('G.year=22;backupSave14(saveBaseline14,true);save(true)');assert.equal(JSON.parse(g.store.get(key)).year,22);
assert(g.store.get(key+'_backup2'));
const newer=JSON.parse(g.store.get(key));newer.year=999;g.store.set(key,JSON.stringify(newer));
g.run('G.year=23;save(true)');assert.equal(JSON.parse(g.store.get(key)).year,999);assert(g.run('saveConflict14&&paused'));
const t=make(5);t.run("let h=G.people[0];h.line=null;h.deep19=null;h.restUntil=0;h.rolling=null;h.hp=100;h.mode='闲逛';G.veinGuards14=[];h.bindPending13={id:-1,k:0,rounds:h.rounds||0,year:G.year};G.queue=[0];lifeStart(h)");
assert.equal(t.run('G.people[0].mode'),'等待结契');
assert.equal(t.run('G.queue.includes(0)'),false);
assert.equal(t.run('canTakeTask14(G.people[0])'),false);
assert.equal(t.run('canTakeTask14(G.people[0],"bind")'),true);
assert.equal(t.run('riftEligible14(G.people[0])'),false);
t.run('delete G.people[0].bindPending13;G.people[0].mode="做工"');
assert.equal(t.run('riftEligible14(G.people[0])'),false);
t.run('G.people[0].mode="闲逛"');
assert.equal(t.run('riftEligible14(G.people[0])'),true);
t.run('saveManager14()');assert.match(t.nodes.get('content').innerHTML,/恢复备份|导出本页/);
t.run('importSaveMenu14()');assert.match(t.nodes.get('content').innerHTML,/导入|检查存档/);
console.log('PASS 旧档逐键恢复、损坏档封存、滚动备份、多标签冲突保护、本命互斥、入口显示');
