"""V55 gameplay checks, isolated temporary profile, in-page test hooks from qa.py only.
The traversal operates on the actual fresh save with normal movement and skill input.
Post-run edge cases use separate state fixtures, never included in release files.
"""
from qa import load, E, b,p,pw,errs,srv,plat,shot,printv
def route(n):
 return E("""id=>{
   Jade52.travel(id);Jade52.ready();const d=lensQA();
   if(d?.i!==id||!d.route55)throw Error('no road '+id)
   for(let k=0;k<4750&&d.mode==='fight';k++){
    if(k%5===0){
     qaHud();
     if($('spell521').classList.contains('ready52'))Jade52.cast(1);
     const q=d.route55.target,orb=d.orbs[0];
     if(q&&!q.sealed)qaAim(q.x,q.y);
     else if(d.route55.done||q?.sealed){
      if(orb)qaAim(orb.x,orb.y);
      else qaAim(180+109*Math.cos(d.t*1.74),322+83*Math.sin(d.t*2.06))
     }
     if(d.charge>=100&&!d.callCD)Jade52.call();
     if(d.rage>=100&&!d.ultCD&&(d.route55.done||q?.sealed))Jade52.cast(2)
    }
    qaTick()
   }
   if(d.mode==='won')for(let j=0;j<9;j++)Jade52.step(.1,12);
   const z=[id,d.mode,Math.round(d.t*100)/100,d.hits,+d.route55.done.toFixed(2),d.route55.pure,!!d.rescue55];
   if(G.jade52.draft){Jade52.draft();let v=G.jade52.draft.picks;Jade52.take(v.find(a=>a===4||a===0||a===2)??v[0])}
   Jade52.leave();return z
 }""",n)
try:
 load()
 # Abandon a run after delivery, verify no settlement before victory.
 assert E("""()=>{Jade52.go();Jade52.ready();
 for(let k=0;k<270;k++){let q=lensQA().route55.target;if(q&&!q.sealed)qaAim(q.x,q.y);qaTick()}
 let x=lensQA().route55.done;Jade52.leave();return x>0&&!G.village55.lights[0]&&!G.jade52.next}""")
 results=[]
 for j in range(10):
  r=route(j)
  for tries in range(3):
   if r[-1]:break
   r=route(j)
  printv('route',r);results.append(r)
  assert r[-1] and r[1]=='summary' and r[4]>0
 assert E("G.jade52.next===10 && G.village55.lights.every(Boolean)&&G.village55.gift===0")
 if 'shots' in __import__('sys').argv:
  E('villagePage55(9)');shot('festival');E('closePanel()')
 state=E("JSON.stringify(G.village55)")
 load()
 assert E('JSON.stringify(G.village55)')==state
 assert E('G.village55.lights.every(x=>x.child.elements.length>0)')
 old=E('G.village55.lights[0].by')
 repeat=route(0);assert not repeat[-1] and E('G.village55.lights[0].by')==old
 E('villagePage55(0);Jade52.admit(0)')
 assert E('G.village55.lights[0].pupil===-1')
 # Advance the calendar to check five-year settlement and letters separately.
 delta=E("""()=>{
 closePanel();const before=[G.herb,G.scroll,G.insight,G.ore];
 const n=1+Math.floor(G.jade52.stars.reduce((a,b)=>a+b)/6);
 G.year=5;Jade52.year();Jade52.year();
 return [G.herb-before[0]-n,G.scroll-before[1]-(G.twins54.seals.every(Boolean)?n:0),G.insight-before[2],G.ore-before[3]]
 }""")
 assert delta==[10,1,2,4],delta
 E('G.year=6;Jade52.year();Jade52.step(.01,9876);seek52();villagePage55(0)')
 assert E("!!document.querySelector('.offer55')&&G.village55.lights[0].read")
 shot('pupil')
 normal=E('JSON.stringify(G.batch)')
 stone=E("G.stoneWallet14[0]")
 E('Jade52.admit(0);Jade52.admit(0)')
 assert E('JSON.stringify(G.batch)')==normal
 assert E("G.stoneWallet14[0]")==stone-45
 result=E("[G.people.length,G.people[6]?.from55,G.people[6]?.bio.trade,G.village55.lights[0].pupil, G.twins54.bonds['0.0~6.0'],document.getElementById('title').innerText]")
 assert result==[7,0,10,6,1,'弟子小传'],result
 shot('initiated')
 E('stepBack()');assert E("$('title').textContent==='万家灯火'")
 E('Jade52.wear(3);closePanel();save(true)');load()
 assert E('G.village55.gift===3&&G.people[6].from55===0&&G.village55.lights[0].pupil===6')
 E('villagePage55(0);Jade52.toggleRoad(0);closePanel();Jade52.go()')
 assert E('lensQA().route55==null && lensQA().gift55===3')
 E('Jade52.leave();villagePage55(1);Jade52.travel(1)')
 assert E('!!lensQA().route55 && lensQA().i===1')
 E('Jade52.leave()')
 printv(plat,'pure',sum(r[5] for r in results),'return',delta,'admit',result,'errors',errs[:2])
 assert not errs
finally:
 b.close();pw.stop();srv.shutdown()
