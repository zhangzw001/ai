const assert=require('assert');
const {make}=require('./helpers/player-harness');
let g=make(42);
const ids=()=>g.options().filter(x=>/^profile\(\d+\)$/.test(x.cmd)).map(x=>Number(x.cmd.match(/\d+/)[0]));
// Real yearly ticks—not seeded partnership assignments—produce both types of couples.
g.wait(90);
assert(g.status().year>=16);
let links=JSON.parse(g.run('JSON.stringify(G.people.filter(h=>spouse14(h)).map(h=>[h.i,spouse14(h).i??null,spouse14(h).id??null]))'));
assert(links.some(x=>x[1]!=null),'local social matchmaking');
assert(links.some(x=>x[2]!=null),'cross-sect social matchmaking');
assert(g.run('G.npcs15.some(n=>spouse14(n)?.id!=null)'),'external NPCs also marry autonomously');
assert(g.run('[...G.people,...G.npcs15].every(h=>!h.partner14||spouse14(spouse14(h))===h)'),'reciprocal identities only');
g.click('peopleMenu()');
assert(!g.options().some(x=>x.label.includes('御行')));
g.click("rosterSort14('age',false)");
assert.deepEqual(ids(),JSON.parse(g.run("JSON.stringify(G.people.filter(h=>!h.fallen).sort((a,b)=>a.bio.age-b.bio.age||a.i-b.i).map(h=>h.i))")));
g.click("rosterSort14('realm',false)");
assert.deepEqual(ids(),JSON.parse(g.run("JSON.stringify(discipleRows14().map(h=>h.i))")));
g.click("rosterSort14('power',false)");
assert.deepEqual(ids(),JSON.parse(g.run("JSON.stringify(discipleRows14().map(h=>h.i))")));
g.click('family()');
assert(g.options().some(x=>x.cmd==='fateBook(0)'));
g.click('closePanel()');
const h=links.find(x=>x[2]!=null),i=h[0],pid=h[2];
g.run('save(true)');
g=make(42,Object.fromEntries(g.store));
assert.equal(g.run('spouse14(G.people['+i+']).id'),pid,'save/load external generation identity');
g.run('ties()');assert(g.options().some(x=>x.cmd==='outsider15('+pid+','+i+')'),'cross-sect spouse profile entry');
g.click('outsider15('+pid+','+i+')');
assert(g.nodes.get('content').innerHTML.includes('道侣'),'external profile shows spouse');
// External spouses can participate in bloodline inheritance safely (NPCs lack local lineage array).
g.run('G.cash=1000;syncStoneWallet14();profile('+i+',2)');
g.run('descend('+i+')');
if(g.run('G.npcs15['+pid+'].rest>0')){
 const count=g.status().people.length;g.click('heir('+i+')');assert.equal(g.status().people.length,count,'配偶闭关时不可迎入后人');
 // Advance the actual external study / recovery routine before retesting the same UI.
 g.run('for(let k=0;k<100&&G.npcs15['+pid+'].rest>0;k++){yearPeer15(G.npcs15['+pid+'])}descend('+i+')');
}
g.click('heir('+i+')');
let child=g.status().people.at(-1).i;
assert(child>=6&&g.run('G.people['+child+'].lineage[0].includes(spouseName14(G.npcs15['+pid+']))'),'cross-sect heir records both parents');
g.run('sect(1)');
assert(g.options().some(x=>x.cmd==='hero('+child+')'),'live novice in sect disciple tab');
g.click("rosterSort14('life',true)");
assert(g.options().some(x=>x.cmd==='hero('+child+')'),'sorting sect novice rows');
g.run('depart(G.people['+child+']);sect(1)');
assert(!g.options().some(x=>x.cmd==='hero('+child+')'),'dead novice hidden in sect disciple tab');
// NPC natural death triggers actual replacement at same index and newer generation, not inherited marriage.
const gen=g.run('G.npcs15['+pid+'].gen');
g.run('G.npcs15['+pid+'].bio.age=spanYears(G.npcs15['+pid+'])-1;yearPeer15(G.npcs15['+pid+'])');
assert.equal(g.run('G.npcs15['+pid+'].gen'),gen+1);
assert(g.run('!spouse14(G.people['+i+'])&&!spouse14(G.npcs15['+pid+'])'),'NPC death cleans reciprocal links');
const home=links.find(x=>x[1]!=null),a=home[0],b=home[1];
g.run('G.people['+a+'].line=null;depart(G.people['+a+'])');
assert(g.run('!spouse14(G.people['+b+'])'),'local death unlinks spouse');
g.run('peopleMenu()');assert(!ids().includes(a),'dead disciple hidden');
g.click('family()');assert(g.options().some(x=>x.cmd==='fateBook('+a+')'),'reincarnation archive retained');
g.run('reborn('+a+',0)');
assert(g.run('!G.people['+a+'].fallen&&!spouse14(G.people['+a+'])'),'reincarnation returns to roster unpaired');
// Controlled old-save fixture: numeric local mates migrate intact; stale generation links are rejected.
let old=make(43);
old.run('G.people[0].mate=1;G.people[1].mate=0;G.people[0].bond=5;G.people[1].bond=5;save(true)');
old=make(43,Object.fromEntries(old.store));
assert.equal(old.run('spouse14(G.people[0]).i'),1);
assert.equal(old.run('G.people[0].bond'),5);
old.run('G.people[1].rounds++;reconcileMates14()');assert(old.run('!spouse14(G.people[0])&&!spouse14(G.people[1])'),'old generation not incorrectly re-paired');
old.run('G.people[0].lv=1;awaken(G.people[0]);');assert.equal(old.run('G.people[0].mount'),-1);
old.run('G.people[0].lv=3;awaken(G.people[0]);');assert.equal(old.run('G.people[0].mount'),-3);
old.run('sky()');assert(!old.options().some(x=>x.label.includes('御行')));
console.log('PASS 自动本宗/外宗结缘、外宗互结、存档互认/继任者清理、死者档案、七种排序入口、境界自动御行保留');
