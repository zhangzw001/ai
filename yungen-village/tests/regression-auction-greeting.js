const assert=require('assert'),{make}=require('./helpers/player-harness');
for(const seed of [42,17,713]){
 let g=make(seed);g.click('hub()');g.click('auction()');g.click('marketAttendees24()');
 assert(g.run('marketSession24().npcs.some(r=>G.npcs15[r.id].lv===0)'), 'natural opening includes compatible beginner representative');
 assert(g.run('marketSession24().npcs.some(r=>G.npcs15[r.id].lv>=1)'), 'high rank representative preserved');
 const ext=g.options().find(b=>b.cmd.startsWith('auctionAffinityMenu24(')),id=Number(ext.cmd.match(/\((\d+),/)[1]);g.click(ext.cmd);
 const visit=g.options().find(b=>b.cmd.startsWith('realmAffinityVisit23(0,'));assert(visit);
 g.run('var h=G.people[0],n=G.npcs15['+id+'];Math.random=()=>.999;h.affinityNext23=G.year+100;realmAffinityRecord23(h,n,true).next=G.year+100;var oldMp=h.mp,oldXp=h.xp,oldMode=h.mode,oldCash=G.cash');
 g.click(visit.cmd);assert(g.run('realmAffinity23(h,n)>0'));assert.match(g.nodes.get('content').innerHTML,/结交成功/);assert.match(g.nodes.get('note').textContent,/好感 \+/);
 let score=g.run('realmAffinity23(h,n)');assert(g.run('h.mp===oldMp&&h.xp===oldXp&&h.mode===oldMode&&G.cash===oldCash&&h.affinityNext23===G.year+100'));
 g.run(visit.cmd);assert.equal(g.run('realmAffinity23(h,n)'),score);assert.match(g.nodes.get('note').textContent,/冷却/);
 assert(!g.options().some(b=>b.cmd===visit.cmd));
 g.click('marketAttendees24()');
 let local=g.options().find(b=>b.cmd==='marketLocalGreetMenu24(1,0)');assert(local);g.click(local.cmd);
 let cmd=g.options().find(b=>b.cmd==='marketLocalGreet24(0,0,1,0)');assert(cmd);g.click(cmd.cmd);
 assert(g.run('G.people[0].life.friends[1]>0&&G.people[1].life.friends[0]>0&&marketGreetLeft24(G.people[0])===0'));
 assert.match(g.nodes.get('content').innerHTML,/同门结交成功/);
 let friends=g.run('G.people[0].life.friends[1]');g.run(cmd.cmd);assert.equal(g.run('G.people[0].life.friends[1]'),friends);
 g.run('save(true)');let loaded=make(seed,Object.fromEntries(g.store));assert.equal(loaded.run('realmAffinity23(G.people[0],G.npcs15['+id+'])'),score);assert.equal(loaded.run('G.people[0].life.friends[1]'),friends);assert.equal(loaded.run('marketGreetLeft24(G.people[0])'),0);
 loaded.run('G.people[0].world=1;'+visit.cmd);assert.match(loaded.nodes.get('note').textContent,/同一界域/);
 loaded.run('G.people[0].world=0;G.people[0].rounds++;'+visit.cmd);assert.match(loaded.nodes.get('note').textContent,/缘分已变/);
}
let g=make(42);g.click('hub()');g.click('auction()');g.click('marketAttendees24()');
g.run('var s=marketSession24(),h=G.people[0],r=s.npcs[0],n=G.npcs15[r.id];n.lv=4;h.lv=0;realmAffinityRecord23(h,n,true).score=14;auctionAffinityMenu24(n.id,n.gen)');
let visit=g.options().find(b=>b.cmd.startsWith('realmAffinityVisit23(0,'));assert(visit);g.click(visit.cmd);
assert.equal(g.run('realmAffinity23(h,n)'),15);g.run('G.year+=10;h.marketGreet24=null;realmAffinityRecord23(h,n).auctionNext24=0;realmAffinityBlock23(h,n,"auction")'); // stage cap enforced independent of greeting budget
g.run('G.year=s.start;realmAffinityRecord23(h,n).auctionNext24=0;h.marketGreet24=null');
assert.match(g.run('realmAffinityBlock23(h,n,"auction")'),/悬殊/);
console.log('PASS 三种自然开局真实名册、代表境界多样、必中、旧冷却独立、反馈、双向好感、限次、防重复/重载/旧世/跨界、高低境仅初识');

let old=make(42);old.click('hub()');old.click('auction()');old.click('marketAttendees24()');
old.run('var s=marketSession24();s.npcs.forEach(r=>G.npcs15[r.id].lv=4);var refs=JSON.stringify(s.npcs),lots=JSON.stringify(market22().lots);marketEnsureSession24()');
assert(old.run('s.guests24?.some(r=>G.npcs15[r.id].lv<=2)'));
assert(old.run('JSON.stringify(s.npcs)===refs&&JSON.stringify(market22().lots)===lots'),'legacy meeting adds social-only guest, original bids and escrow untouched');
old.run('marketAttendees24()');assert.match(old.nodes.get('content').innerHTML,/交流宾客/);
console.log('PASS 旧场次补充真实合阶宾客，原拍品、竞价席位不变');
