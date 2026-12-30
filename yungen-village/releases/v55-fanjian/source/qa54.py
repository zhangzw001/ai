"""Two-player projection, archive, UI and legacy behavior. Uses an isolated browser profile."""
from qa import E,b,p,pw,errs,srv,load,printv,shot,plat
def click(q):
 p.locator(q).first.tap(timeout=4500)
def check_width():
 gap=E("Math.max(...[...document.querySelectorAll('#content, #content button, #content .pair54')].filter(e=>e.clientWidth>0).map(e=>e.scrollWidth-e.clientWidth))")
 if gap>4:
  printv("width",E("[...document.querySelectorAll('#content, #content button')].filter(e=>e.clientWidth&&e.scrollWidth-e.clientWidth>4).map(e=>[e.className,e.innerText.slice(0,40),e.scrollWidth-e.clientWidth]).slice(0,4)"))
 assert gap<9
 assert 'undefined' not in E("document.body.innerText")
try:
 load()
 E("home();Jade52.step(.1,1300);draw()")
 shot('home')
 click('#nav button')
 assert E("document.querySelectorAll('.entry54').length===6")
 check_width();shot('clan')
 E("soul54(0);cultivationPlan34(0);stepBack()");assert E("$('title').textContent==='弟子小传'")
 E("stepBack()")
 assert E("document.querySelectorAll('.entry54').length===6")
 p.locator('#query54').fill("石敢")
 assert E("document.querySelectorAll('.entry54').length===1")
 click('.entry54');check_width();shot('soul')
 click('#previous')
 assert E("document.querySelectorAll('.entry54').length===1")
 E("pairs54()");check_width();shot('pairs')
 E('seals54(0)');check_width();shot('seals')
 E('Jade52.changePair(2);closePanel();court52();Jade52.pin()');shot('pin')
 assert E("G.twins54.pinned&&!modal&&document.querySelector('.pinned54')!==null")
 click('#book52');assert "掌门" in E("document.querySelector('#title').innerText")
 E("Jade52.pin();closePanel();Jade52.go()");shot('intro54')
 E("Jade52.ready();draw()")
 for w,h in [(320,568),(390,844),(412,915),(844,390),(1366,768),(360,760)]:
  p.set_viewport_size({'width':w,'height':h})
  t=E("""()=>{let a=$('duet54').getBoundingClientRect(),r=$('scene').getBoundingClientRect(),g=$('hand52').getBoundingClientRect(),head=$('goal54').getBoundingClientRect();return [a.height,a.bottom,a.width,Math.abs(g.height-r.height),Math.abs(g.left-r.left),head.right<=$('back52').getBoundingClientRect().left+1]}""")
  printv('touch',w,h,t)
  assert t[0]>=40 and t[1]<=h+1 and t[2]>175 and t[3]+t[4]<1 and t[5]
  if w in [320,844]:shot('fit'+str(w))
 E("()=>{let d=lensQA();d.hp=60;d.charge=100;draw()}")
 click('#duet54')
 assert E("lensQA().calls===1&&lensQA().hp===85")
 E('Jade52.call();draw()');shot('assist')
 assert E("lensQA().calls===1")
 E("""()=>{let d=lensQA();d.charge=100;Jade52.call();if(d.calls!==1)throw Error('cooldown');Jade52.hold();d.callCD=0;Jade52.call();if(d.calls!==1)throw Error('pause');Jade52.hold();}""")
 p.keyboard.press("l")
 assert E("lensQA().calls===2")
 E("Jade52.leave();Jade52.go();Jade52.ready()")
 preds=E("""()=>{
 let d=lensQA(),btn=$('spell521'),cue=()=>{qaHud();return btn.classList.contains('ready52')};
 let m={x:d.pl.x,y:d.pl.y-48,vx:0,vy:100,ttl:4,r:7};d.missiles=[m];let s=[cue()];
 m.vy=-100;s.push(cue());m.vy=100;m.x+=19;s.push(cue());m.x-=19;
 d.inv=.7;s.push(cue());d.inv=0;d.guardCD=1;s.push(cue());d.guardCD=0;
 m.ttl=.1;s.push(cue());m.ttl=4;
 s.push(Array.from({length:120},cue).every(Boolean));Jade52.cast(1);
 for(let j=0;j<25;j++)qaTick();
 s.push(d.hits,d.parry,cue());return s}""")
 printv("flying shot guard",preds)
 assert preds==[True,False,False,False,False,False,True,0,1,False]
 E("Jade52.leave();Jade52.changePair(1);closePanel();Jade52.go();Jade52.ready()")
 # Put 1 verified counter and one pair skill on the same normal first win.
 E("""()=>{let d=lensQA();while(d.t<1.80)qaTick();Jade52.cast(1);
 while(d.t<2.3)qaTick();if(d.parry!==1)throw Error('parry');
 while(d.t<4.5&&d.charge<100){if(d.orbs.length)qaAim(d.orbs[0].x,d.orbs[0].y);qaTick()}draw()}""")
 printv("charged",E('[lensQA().parry,lensQA().charge,lensQA().motes]'))
 shot('charged');click('#duet54')
 E("draw()");shot('used')
 result=E('pilot(2)')
 printv("first",result,E('G.twins54'))
 assert result[1]=='summary' and E("G.twins54.seals[0]&&G.twins54.seal===0&&lensQA().closer&&G.stoneWallet14[0]===45")
 shot('won54')
 backpack=E("[G.stoneWallet14[0],G.scroll,G.herb,G.twins54.seals,G.twins54.bonds,G.jade52.draft.picks]")
 load()
 assert backpack==E("[G.stoneWallet14[0],G.scroll,G.herb,G.twins54.seals,G.twins54.bonds,G.jade52.draft.picks]")
 E("Jade52.go();Jade52.take(G.jade52.draft.picks[0]);Jade52.leave();Jade52.huntSeal(0)")
 assert E('lensQA().charge===33&&lensQA().rune===0')
 E("()=>{let d=lensQA();d.hp=60;d.charge=100;Jade52.call();for(let k=0;k<16;k++)qaTick();draw()}")
 shot("summon54")
 assert E('lensQA().hp===68&&lensQA().coat>0')
 E("()=>{let d=lensQA();while(d.t<1.8)qaTick();Jade52.cast(1)}")
 out=E('pilot(2)')
 printv('repeat',out)
 assert out[1]=='summary' and E('!lensQA().newSeal&&lensQA().parry>0&&!G.jade52.draft')
 if out[-1]<=result[-1]:assert backpack[:3]==E("[G.stoneWallet14[0],G.scroll,G.herb]")
 E('Jade52.leave();seek52();Jade52.hire(0)');check_width();shot("new54")
 assert E("G.people.length===7&&$('title').innerText==='弟子小传'&&G.stoneWallet14[0]===0")
 E("Jade52.changePair(6,2);Jade52.select(6,true)")
 assert E("lensQA().h.i===6&&lensQA().ally.i===0")
 E("Jade52.leave();Jade52.select(0);Jade52.changePair(6);closePanel()")
 forms=E("""()=>{
 let a=G.people[6],old=a.model,results=[];
 for(let k=0;k<8;k++){
  a.model=[1,4,2,10,3,6,0,9][k];Jade52.go();
  const d=lensQA();d.charge=100;d.hp=40;d.shots=[];
  d.missiles=[{x:40,y:40,vx:0,vy:1,r:5,ttl:2}];d.orbs=[{x:70,y:142,ttl:3}];
  Jade52.call();draw();
  if(d.style54!==k||d.calls!==1)throw Error('class '+k);
  const ok=[d.shots.length===6,d.coat===2.6,d.missiles.length===0,d.flame===8,d.stun===2,d.orbs[0].x===d.pl.x,d.hp===40+Math.round(d.max*.25)+Math.round(d.max*.08),d.shots[0].damage===114];
  results.push(ok[k]);Jade52.leave()
 }
 a.model=old;return results}""")
 printv('8 classes',forms);assert all(forms)
 safe=E("""()=>{let v=G.people[6],ok=[];
 v.world=1;Jade52.go();ok.push(lensQA().ally.i!==6);Jade52.leave();
 v.world=0;Jade52.changePair(6);closePanel();v.fallen=true;Jade52.go();ok.push(lensQA().ally.i!==6);Jade52.leave();
 v.fallen=false;Jade52.changePair(6);closePanel();v.rounds=(v.rounds||0)+1;Jade52.go();
 ok.push(G.twins54.mate===-1&&lensQA().ally.i!==6);Jade52.leave();v.rounds--;
 // Auto mode picks the original body cultivator. A new life must not inherit that bond.
 let partner=G.people[1];Jade52.go();const earned=lensQA().bond;Jade52.leave();
 partner.rounds=(partner.rounds||0)+1;Jade52.go();ok.push(earned===2&&lensQA().ally===partner&&lensQA().bond===0);Jade52.leave();partner.rounds--;
 Jade52.changePair(-2);closePanel();Jade52.go();Jade52.call();draw();ok.push(lensQA().ally===null&&lensQA().calls===0);Jade52.leave();return ok}""")
 printv('cross-world, deceased, reborn, reset bond, solo',safe);assert all(safe)
 E("Jade52.changePair(1);closePanel();Jade52.huntSeal(0);lensQA().charge=100;Jade52.call()")
 assert E("()=>{let d=lensQA();while(d.t<2.3)qaTick();return d.coat===0&&d.hp===d.max&&d.hits===0&&!d.shields}")
 E("Jade52.leave();Jade52.huntSeal(0);lensQA().charge=100;Jade52.call();qaAim(29,155)")
 assert E("()=>{let d=lensQA();while(d.t<2.8)qaTick();return d.coat===0&&!d.hits&&!d.shields}")
 printv("shield intercept + timeout OK")
 E("Jade52.leave();clan54()");check_width()
 assert not errs
 printv('PASS 54',plat)
finally:
 printv('errors',errs[:2]);b.close();pw.stop();srv.shutdown()
