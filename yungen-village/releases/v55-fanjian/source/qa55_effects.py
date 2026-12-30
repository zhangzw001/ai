"""Focused edge checks with isolated, synthetic combat state. No production hooks."""
from qa import E,p,b,pw,srv,load,errs,printv,shot,plat
from pathlib import Path
import sys
try:
 if len(sys.argv)>2 and sys.argv[2].endswith('.html'):
  p.goto('http://127.0.0.1:'+str(srv.server_port)+'/'+sys.argv[2])
  p.wait_for_function("window.Jade52&&G.jade52")
  assert 'V54' in p.title()
  E("""()=>{if(!paused)pauseGame();G.sect='听雨宗';const a=G.jade52;a.next=1;a.stars[0]=2;a.selected=1;a.draft={n:0,picks:[1,4,8],first:true};save(true)}""")
  load()
  assert E("G.sect==='听雨宗'&&G.jade52.draft.picks.join()==='1,4,8'&&G.village55.lights.every(x=>!x)")
  E("Jade52.go();Jade52.take(4);Jade52.leave()")
  printv('V54 pending choice preserved',E('[G.sect,G.jade52.cards[4],G.jade52.next]'))
 else:load()
 E('Jade52.go();Jade52.ready()')
 checks=E("""()=>{
 const d=lensQA(),z=[],tick=n=>{for(let j=0;j<n;j++)qaTick()};
 d.nextBoss=500;d.nextAuto=500;d.nextPet=500;d.shields=0;
 function select(i){d.gift55=i;d.procs55=0}
 select(0);Jade52.cast(0);tick(13);const once=!d.dashCD;Jade52.cast(0);tick(14);z.push(once&&d.dashCD>1);
 select(1);d.inv=0;d.guardCD=0;
 const hit=()=>{d.inv=0;d.missiles.push({x:d.pl.x,y:d.pl.y,vx:0,vy:0,ttl:2,r:6});tick(1)};
 Jade52.cast(1);hit();z.push(d.parry===1&&d.shots.length===3);
 select(2);d.hp=55;hit();z.push(d.hp===39-Math.min(d.i,7)+Math.round(d.max*.2));
 select(3);const orb=(dx=0)=>{d.orbs.push({x:d.pl.x+dx,y:d.pl.y,ttl:4});tick(1)};
 orb(55);z.push(d.motes===1);
 select(4);d.rage=0;orb();orb();orb();z.push(d.rage===80);
 select(5);d.charge=100;Jade52.call();z.push(d.orbs.length===2);
 select(6);d.bossHP=Math.ceil(d.bossMax*.5);d.missiles.push({x:15,y:150,vx:1,vy:0,ttl:1,r:5});tick(1);
 z.push(d.stun>1&&!d.missiles.length);
 select(7);d.rage=100;d.awake[2]=false;Jade52.cast(2);z.push(d.rage===35);
 select(8);d.combo=11;d.streak=2;d.charge=0;d.shots[0].t=d.shots[0].duration;d.shots[0].lag=0;tick(1);z.push(d.charge>=20);
 select(9);d.hp=1;d.coat=0;d.shields=0;d.guard=0;d.healUsed=true;hit();z.push(d.hp===1&&d.inv>1);
 return z
 }""")
 printv('gift triggers',checks)
 assert len(checks)==10 and all(checks)
 E('Jade52.leave()')
 # A single real ceremony plus malformed-save checks, independent of earned progression.
 E("""()=>{let a=G.jade52;a.next=10;a.stars.fill(3);G.village55={gift:42,lights:Array.from({length:10},(_,i)=>({best:i+2,year:1,id:0,life:0,by:'沈照川、石敢',pure:true}))};villagePage55(8)}""")
 assert E("G.village55.gift===-1&&document.querySelectorAll('.stone55 button').length===10")
 p.locator('.launch55').tap()
 assert E("document.querySelector('#spark55').textContent.includes('沈照川')")
 shot('wish55')
 E("closePanel();G.village55={lights:[{best:1,by:'<img onerror=bad()>',id:0,year:1}]};villagePage55(0)")
 assert E("!document.querySelector('.letter55 img') && document.querySelector('.letter55').innerText.includes('onerror')")
 assert not errs,errs
 printv(plat,'ceremony / names OK')
finally:
 b.close();pw.stop();srv.shutdown()
