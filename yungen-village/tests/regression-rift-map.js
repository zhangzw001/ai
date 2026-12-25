const assert=require('assert'),{make,prepareRiftParty}=require('./helpers/player-harness');
function open(g){prepareRiftParty(g);g.click('hub()');g.click('node14()');g.click('openRiftMap14()')}
function clickCanvas(g,x,y,scale){g.nodes.get('riftMapArt').getBoundingClientRect=()=>({left:14,top:90,width:900*scale,height:650*scale});g.run('riftCanvasTap14({clientX:'+ (14+x*scale)+',clientY:'+(90+y*scale)+'})')}
for(let scale of [1,.5,.36]){
 let g=make(42);open(g);assert(g.run('riftActive14'));
 let ids=g.run('riftState14().team.join()');let t=g.run('G.time'),cash=g.run('G.cash'),pieces=g.run('JSON.stringify(G.pieces)');
 clickCanvas(g,285,480,scale);g.wait(1);assert(Math.abs(g.run('riftPos14.x')-285)<.01 &&Math.abs(g.run('riftPos14.y')-480)<.01,'touch coordinates at '+scale);
 assert.equal(g.run('JSON.stringify(G.pieces)'),pieces);assert.equal(g.run('G.time'),t);
 clickCanvas(g,698,300,scale);assert(g.run('riftWalk14.attack'));g.wait(1.6);
 assert(g.run('riftState14().battle&&riftState14().battle.round>=1'),'movement then battle');
 let first=g.run('riftState14().battle.ids.join()');assert.equal(first,ids);
 let b=g.run('JSON.stringify(riftState14().battle)');assert(g.run('riftState14().battle.mob<riftState14().battle.enemyMax'),'real monster HP lost before settlement');
 assert.equal(g.run('JSON.stringify(G.pieces)'),pieces,'no premature reward');assert.equal(g.run('G.time'),t);
 // mid-round reload persists, no change of party, no cooldown reset or double credit
 g.run('save(true)');let reload=make(42,Object.fromEntries(g.store));assert(reload.run('riftActive14'));assert.equal(reload.run('JSON.stringify(riftState14().battle)'),b);
 reload.run('riftSetZone14(1);riftBestTeam14();riftHealTeam14()');assert.equal(reload.run('JSON.stringify(riftState14().battle)'),b);
 reload.click('riftToggleSpeed14()');reload.wait(12);assert(!reload.run('riftState14().battle'));assert.equal(reload.run('riftState14().wins[0]'),1);assert(reload.run('G.pieces[1]')>=2);assert.equal(reload.run('G.cash'),cash);
 reload.click('closeRiftLoot14()');reload.click('riftChallenge14()');assert.match(reload.nodes.get('note').textContent,/尚未刷新/);
 reload.click('riftLeave14()');assert(!reload.run('riftActive14||modal'));assert(reload.wait(7)>6);
 g=make(42);open(g);g.click('riftChallenge14()');g.wait(1.9);assert(g.run('riftState14().battle?.round>=1'));let hurt=g.run('riftState14().battle.hp.slice()');let target=g.run('riftState14().battle.last.target');
 g.click('riftLeave14()');assert(!g.run('riftState14().battle||riftActive14||modal'));assert.equal(g.run('G.pieces[1]'),0);assert.equal(g.run('riftState14().wins[0]'),0);
 if(target>=0)assert.equal(g.run('G.people[riftState14().team['+target+']].hp'),Math.max(1,hurt[target]));assert(g.run('riftState14().readyAt[0]>G.time'));
}
console.log('PASS 3种画布缩放触点坐标、选中实名队伍、真实逐回合扣血、动画中无提前奖励、断点续战、禁止换队/回血、2倍速、撤退伤势和刷新防重复');
