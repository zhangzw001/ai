const assert=require('assert'),{make}=require('./helpers/player-harness');
const g=make(42);
g.click('hub()');assert(g.options().some(b=>b.cmd==='worldFactionPanel28()'));
g.click('worldFactionPanel28()');assert.match(g.nodes.get('content').innerHTML,/宗门|领地/);
g.click('worldFactionPanel28(2)');assert.match(g.nodes.get('title').textContent,/仙界/);
g.click('closePanel()');
let player=JSON.parse(g.run('JSON.stringify([0,1,2].map(p=>worldPage28(p).owners.map((v,i)=>v===0?i:-1).filter(i=>i>=0)))'));
let diplomacy=g.run('JSON.stringify([0,1,2].map(p=>worldPage28(p).state))');
let initial=g.run('JSON.stringify([0,1,2].map(p=>worldPage28(p).owners))');
// Natural yearly ticks, including offscreen realms, not forced territory writes.
for(let i=0;i<18;i++)g.wait(60);
assert(g.run('worldState28().history.length>0&&worldState28().realms.every(r=>r.turn>0)'));
assert.equal(g.run('JSON.stringify([0,1,2].map(p=>worldPage28(p).state))'),diplomacy);
assert.deepEqual(JSON.parse(g.run('JSON.stringify([0,1,2].map(p=>worldPage28(p).owners.map((v,i)=>v===0?i:-1).filter(i=>i>=0)))')),player);
assert(g.run('worldState28().realms.some(r=>r.factions.some(f=>f.wars>0&&f.wins>0))'),'actual successful foreign conquest');
assert.notEqual(g.run('JSON.stringify([0,1,2].map(p=>worldPage28(p).owners))'),initial,'territories actually change');
assert(g.run('worldState28().realms.some(r=>r.factions.some(f=>f.clears>0))'),'real NPC boss victory');
assert(g.run('worldState28().history.every(x=>x.p>=0&&x.p<3)'));
g.run('save(true)');let reload=make(42,Object.fromEntries(g.store));assert.equal(reload.run('JSON.stringify(worldState28())'),g.run('JSON.stringify(worldState28())'));
// Controlled rare-drop fixture, without forging a player hoard entry. Actual NPC
// relic claim changes the shared registry, boosts the holder, and excludes player drop.
let r=make(73);r.run('var n=G.npcs15.find(n=>n.world===0&&n.lv>=2);var p=n.world,i=worldFaction28(n),old=view15(n).atk;var ok=worldRelicClaim28(p,i,n,1);var id=n.ancient');assert(r.run('ok&&worldUniqueOwned28(id)&&!G.hoard[id]&&view15(n).atk>old'));
assert(r.run('worldRelicHolder28(worldRelicOwner28(id))===n'));
r.run('var own=G.hoard.slice();catalog.filter(a=>a.t===1&&source12(a,0)&&a.id!==id).forEach(a=>G.hoard[a.id]=1)');
assert(!r.run('drop11(1,0)'),'external unique cannot duplicate on player drop');
r.run('G.hoard=own;worldFactionPanel28(0)');assert(r.options().some(b=>b.cmd==='worldRelicMenu28('+r.run('id')+')'));
r.click('worldRelicMenu28('+r.run('id')+')');assert.match(r.nodes.get('content').innerHTML,/境界压制|双方须|确认争宝/);
r.run('var h=G.people[0];h.lv=n.lv;h.sub=Math.max(h.sub,n.sub);h.hp=hpmax(h);h.mp=maxi15(h);h.sp=mind15(h);h.line=null;h.mode="闲逛";h.path=[];h.restUntil=0;delete h.deep19;n.rest=0;delete n.study19;n.mp=0;n.sp=0;h.bio.mind=100;h.bio.bone=100;h.gear[6]=createItem(6,6);h.pref15=6;h.hp=hpmax(h);n.gear=[];Math.random=()=>.99;worldRelicMenu28(id)');
let action=r.options().find(b=>b.cmd.startsWith('worldRelicChallenge28('));assert(action);r.click(action.cmd);
assert(r.run('worldState28().challenge[id]===G.year+10'));
assert(r.run('(G.hoard[id]||0)+(worldRelicOwner28(id)?1:0)===1'),'challenge transfer conserves unique');
assert(r.run('G.hoard[id]===1&&!worldRelicOwner28(id)&&n.ancient!==id'),'actual win transfers original unique');
r.run('G.over.state[i]=1;G.scroll=100;G.insight=100;var book=codex13.find(a=>a.rank<=step11(h)&&!known14(a.id)).id;n.scrolls.push(book);worldTeachMenu28(i)');let teach=r.options().find(b=>b.cmd.startsWith('worldTeach28('));assert(teach);r.click(teach.cmd);assert(r.run('G.scroll===80&&G.insight===95'));assert.match(r.nodes.get('content').innerHTML,/下次可交换/);
console.log('PASS 世界自然推进、实际同界战争/秘境、玩家领地和外交不自动改变、跨界状态、重载、全局唯一宝/佩戴/玩家争宝守恒');
