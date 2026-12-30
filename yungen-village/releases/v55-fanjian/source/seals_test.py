"""Collect the ten seals in ordinary play using synthetic inputs in a local browser.
The route never sets hero or boss stats, inventory, unlocks or other progress.
Afterwards use separate combat fixtures to check each of the 10 effects.
"""
from qa import E,p,b,pw,srv,errs,plat,load,printv,shot
try:
 load()
 E("""()=>{
 window.climb54=(id,attempt=0)=>{
  Jade52.huntSeal(id);Jade52.ready();
  const d=lensQA();
  if(!d||d.i!==id)throw Error('unreachable '+id);
  for(let n=0;n<5200&&d.mode==='fight';n++){
   let t=d.t;
   if(n%4===0){
    qaHud();
    let danger=$('spell521').classList.contains('ready52');
    if(danger)Jade52.cast(1);
    let bait=(id===0&&d.parry<1)||(id===5&&d.parry<2)||(id===8&&d.parry<1);
    if(!bait&&n%8===0){
     let orb=d.orbs[0];
     if(orb)qaAim(orb.x,orb.y);
     else qaAim(180+116*Math.sin(t*1.8+attempt),327+85*Math.cos(t*1.56+attempt))
    }
    if(d.charge>=100&&d.callCD<=0)Jade52.call();
    if(!bait&&d.rage>=100&&d.ultCD<=0&&t>1)Jade52.cast(2)
   }
   qaTick()
  }
  if(d.mode==='won')for(let j=0;j<9;j++)Jade52.step(.1,10);
  const out=[d.i,d.mode,Math.round(d.t*10)/10,d.hits,d.parry,d.motes,d.maxCombo,d.ults,d.calls,!!d.newSeal];
  if(G.jade52.draft){Jade52.draft();let a=G.jade52.draft.picks;Jade52.take(a.find(x=>x===4||x===6)??a[0])}
  Jade52.leave();return out
 }
 }""")
 for n in range(10):
  for i in range(4):
   result=E('climb54('+str(n)+','+str(i)+')')
   printv('walk',result)
   if result[-1]:break
  assert result[-1],n
 assert E("G.twins54.seals.every(Boolean)&&G.jade52.next===10")
 earned=E("[G.twins54.seal,G.twins54.seals,G.jade52.stars,G.jade52.cards,G.twins54.bonds]")
 printv("earned",earned);load()
 assert earned==E("[G.twins54.seal,G.twins54.seals,G.jade52.stars,G.jade52.cards,G.twins54.bonds]")
 assert E("Object.values(G.twins54.bonds)[0]===5")
 assert E("G.twins54.ink.every(a=>a?.names&&a.t>0)")
 E("seals54(9)");shot("legend")
 E("book52()");shot("booklast")
 E("closePanel()")
 bonuses=E("""()=>{
 const before=[G.herb,G.scroll],n=1+Math.floor(G.jade52.stars.reduce((x,v)=>x+v,0)/6);
 G.year=G.year+5-G.year%5;
 Jade52.year();Jade52.year();return [G.herb-before[0],G.scroll-before[1],n]
 }""")
 assert bonuses[0]==bonuses[1]==bonuses[2] and bonuses[-1]>0
 printv("combined harvest once",bonuses)
 effects=E("""()=>{
 const a=[];
 for(let i=0;i<10;i++){
  if(G.twins54.seal!==i)Jade52.equipSeal(i);
  Jade52.huntSeal(0);
  let d=lensQA();
  if(d.rune!==i)throw Error('equip '+i);
  d.charge=100;d.hp=30;d.rage=0;d.dashCD=d.guardCD=d.ultCD=3;
  d.missiles.push({x:20,y:150,vx:18,vy:20,ttl:2,r:7});
  Jade52.call();
  let ok=[d.hp===30+Math.round(d.max*.08),d.shots.length===4,d.inv===1.2,d.orbs.length===2,d.rage>=28,d.missiles.length===0,d.boost===3,d.dashCD+d.guardCD===0,d.stun>0&&d.shots.length===2,d.ultCD===0&&d.rage>=35];
  a.push(ok[i]);for(let k=0;k<14;k++)qaTick();draw();Jade52.leave()
 }
 Jade52.equipSeal(9);a.push(G.twins54.seal===-1);return a}""")
 printv("effects + unequip",effects)
 assert all(effects)
 assert not errs;printv("PASS seals",plat)
finally:
 printv('errors',errs[:2]);b.close();pw.stop();srv.shutdown()
