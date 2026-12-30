"""Test actual fixed ticks with a local input driver. No modified script in release output."""
import sys,os,threading,io
from pathlib import Path
from playwright.sync_api import sync_playwright
from http.server import ThreadingHTTPServer,SimpleHTTPRequestHandler
class Local(SimpleHTTPRequestHandler):
 def log_message(self,*args):pass
 def send_head(self):
  if self.path.endswith('/game.js'):
   m=Path(self.translate_path(self.path)).read_text()
   tag="window.Jade52 = {"
   assert m.count(tag)==1
   m=m.replace(tag,'window.lensQA=()=>live;window.qaHud=()=>battleUI(live);window.qaAim=setAim;window.qaTick=()=>{if(live.mode==="fight"&&!live.pause){live.prelude=0;frameFx(live,1/60); tickBattle(live,1/60)}}; '+tag).replace("requestAnimationFrame(loop)","void 0")
   raw=m.encode();self.send_response(200);self.send_header('Content-type','text/javascript; charset=utf-8');self.send_header('Content-Length',str(len(raw)));self.end_headers();return io.BytesIO(raw)
  return super().send_head()
srv=ThreadingHTTPServer(('127.0.0.1',0),Local)
threading.Thread(target=srv.serve_forever,daemon=True).start()
plat=sys.argv[1] if len(sys.argv)>1 else 'TapTap'
url='http://127.0.0.1:'+str(srv.server_port)+('/work/233/index.html' if plat=='233' else '/work/V53/game/index.html' if plat=='V53' else '/work/TapTap/game/index.html')
pw=sync_playwright().start()
custom=os.environ.get('CHROMIUM')
args=['--disable-dev-shm-usage','--disable-webgl']
if custom:args+=['--single-process','--no-zygote','--no-sandbox']
b=pw.chromium.launch(headless=True,executable_path=custom or None,args=args)
p=b.new_page(viewport={'width':360,'height':760},is_mobile=True,has_touch=True)
p.route('https://**/*',lambda r:r.fulfill(status=200,content_type='application/javascript',body=''))
errs=[]
p.on('pageerror',lambda e:errs.append(e.stack[:490]))
p.set_default_timeout(40000);E=p.evaluate
def printv(*v): print(*v,flush=True)
def shot(name):
 if 'shots' in sys.argv:
  p.wait_for_timeout(260);p.screenshot(path='qa'+name+'.png',timeout=30000)
def load():
 p.goto(url,timeout=60000)
 p.wait_for_function("window.Jade52&&heroes40.naturalWidth&&kings39.naturalWidth")
 E('''()=>{if(!paused)pauseGame(); draw(); Jade52.step(.03,800);window.pilot=(skill=1,until=6000)=>{
 const d=lensQA(),delta=(x,y)=>Math.hypot(x.x-y.x,x.y-y.y);
 for(let n=0;n<until&&d.mode==="fight";n++){
  const t=d.t;
  if(skill){
   if(skill===1&&n%75===0)qaAim(180+125*Math.cos(t*1.33),333+83*Math.sin(t*1.7));
   if(skill>=2&&n%10===0){
    const loot=d.orbs[0];
    if(loot)qaAim(loot.x,loot.y);else qaAim(180+119*Math.cos(t*1.46),328+93*Math.sin(t*1.53));
    let hit=d.threats.some(z=>z.life<.28&&z.delay<=0&&
      (z.kind==="line"?Math.abs((d.pl.x-z.x)*Math.sin(z.angle)-(d.pl.y-z.y)*Math.cos(z.angle))<z.r+16:delta(d.pl,z)<z.r+15)) ||
      d.missiles.some(m=>delta(m,d.pl)<45&&(d.pl.x-m.x)*m.vx+(d.pl.y-m.y)*m.vy>0);
    if(hit&&!d.guard&&!d.inv)Jade52.cast(d.guardCD?0:1)
   }
   if(d.rage>=100 && d.t>1)Jade52.cast(2)
  }
  qaTick()
 }
 if(d.mode==='won')for(let j=0;j<9;j++)Jade52.step(.1,10);
 return [d.i,d.mode,Math.round(d.t*10)/10,d.hits,d.parry,d.hp,d.bossHP,d.stars]
 }}''')
if __name__=="__main__":
 try:
  load();printv('start',plat,E('[G.people.length,G.stoneWallet14,G.year,paused]'))
  E("court52()");shot('court');E("heart52()");shot('heart');E("book52()");shot('book');E("closePanel();home()")
  assert 'undefined' not in E('document.body.innerText')
  # Observe the real button class at 60 ticks/s, including frames without a targeting area.
  E("Jade52.go();Jade52.ready()")
  for width,height in [(320,568),(390,844),(412,915),(844,390),(1366,768),(360,760)]:
   p.set_viewport_size({'width':width,'height':height})
   regions=E("""()=>{const rect=id=>document.getElementById(id).getBoundingClientRect(),a=rect('scene'),t=rect('hand52'),u=rect('spell521'),edge=(key)=>Math.abs(a[key]-t[key]);return [Math.max(...['left','right','top','bottom'].map(edge)),Math.abs(a.height-1.5*a.width),u.bottom,u.width,u.height]}""")
   printv('screen',width,height,regions)
   assert regions[0]<1 and regions[1]<1 and regions[2]<=height and min(regions[3:])>=40
  cues=E("""()=>{let d=lensQA(),ui=()=>document.getElementById('spell521');
  window.checkCue=()=>{qaHud();return [ui().classList.contains('ready52'),document.getElementById('state521').innerText,getComputedStyle(ui()).animationName]};
  const idle=Array.from({length:120},checkCue);
  if(idle.some(x=>x[0]||x[2]!=='none'||x[1]!=='化解伤害'))throw Error('idle flicker');
  let run=[],r=0;while(d.t<1.8){qaTick();const state=checkCue();
  if(state[2]!=='none')throw Error('looping guard pulse');
  if(run.at(-1)!==state[0])run.push(state[0]);if(state[0])r++;}
  const x=d.pl.x;d.pl.x=30;let away=checkCue();d.pl.x=x;
  d.inv=.6;let inv=checkCue();d.inv=0;
  d.dash=.12;let dash=checkCue();d.dash=0;
  d.guardCD=.001;let cd=checkCue();d.guardCD=0;
  draw();return [run,r,away[0],inv[0],dash[0],cd,checkCue()]}""")
  printv('guard cue states',cues)
  assert cues[0]==[False,True] and cues[1]>0 and not any(cues[2:5]) and cues[5]==[False,'0.1 秒','none'] and cues[6]==[True,'反击','none']
  shot('cue')
  p.locator('#spell521').tap()
  assert E("checkCue()")==[False,'格挡中','none']
  E("window.dispatchEvent(new Event('blur'))")
  assert E('lensQA().pause')
  E("Jade52.hold()")
  hit=E("""()=>{let d=lensQA();for(let j=0;j<26;j++)qaTick();
  const blocked=[d.parry,d.hits,d.hp===d.max,checkCue()[0],d.guardCD>0];
  for(let j=0;j<75;j++){qaTick();if(checkCue()[0])throw Error('false cue after block')}
  return [blocked,checkCue()]}""")
  printv('touch parry and cooldown',hit)
  assert hit==[[1,0,True,False,True],[False,'化解伤害','none']]
  E('Jade52.leave()')
 
  stamp=E("[G.time,G.stoneWallet14[0],G.herb,zoom,left,cam]")
  E("Jade52.go();Jade52.ready();");printv('standing still',E('pilot(0)'))
  assert E("lensQA().mode==='failed'");E("Jade52.leave()")
  assert E("[G.time,G.stoneWallet14[0],G.herb,zoom,left,cam]")==stamp
  E("Jade52.go();Jade52.ready();window.dispatchEvent(new Event('blur'));pilot(1,90);");assert E('lensQA().t')==0
  E("Jade52.hold();pilot(1,99);draw()");shot("first")
  printv('win',E('pilot(2)'))
  assert E("!!G.jade52.draft&&G.stoneWallet14[0]==="+str(stamp[1]+45))
  E('Jade52.draft()');shot('draft');prior=E("G.jade52.draft.picks")
  load();assert E("G.jade52.draft.picks")==prior
  E("Jade52.go();Jade52.take("+str(prior[0])+");Jade52.take("+str(prior[0])+");")
  assert E("G.jade52.cards.reduce((n,x)=>n+x)===1&&G.stoneWallet14[0]==="+str(stamp[1]+45))
  shot("taken")
  E('Jade52.visit(3)');shot('recruit')
  E('Jade52.hire(0);closePanel();save(true)')
  assert E('G.people.length')==7
  E('Jade52.select(6);closePanel();Jade52.go();draw()');shot('newbie')
  printv('recruit',E('[lensQA().h.i,schoolName[lensQA().k],G.stoneWallet14]'))
  E("Jade52.leave();Jade52.select(0);closePanel();Jade52.pick(0);Jade52.go();")
  printv('replay',E("pilot(2)"));assert E("!G.jade52.draft&&G.stoneWallet14[0]==="+str(stamp[1]))
  E("Jade52.leave();Jade52.pick(1);closePanel()")
  for n in range(1,11):
   E("Jade52.go()")
   if n in [2,4,5,7,9] and 'shots' in sys.argv:
    E("pilot(2,110);draw()");shot(str(n))
   result=E('pilot(2)');printv('king',n,result)
   if result[1]=='failed':
    E('Jade52.retry()');result=E('pilot(2)');printv('retry',result)
   if result[1]=='failed':break
   if n<10:E('Jade52.draft();Jade52.take(G.jade52.draft.picks[0])')
   E('Jade52.leave()')
  assert E("G.jade52.next===10&&G.jade52.hard>=1")
  printv("end",E("[G.jade52.next,G.jade52.hard,G.jade52.cards,G.jade52.stars,G.stoneWallet14[0],G.time,paused]"))
  load();printv("save ok",E("[G.jade52.next,G.jade52.cards.reduce((a,n)=>n+a,0),G.people.length]"))
  # All rewards and respec are voluntary. Exercise them once and then attempt duplicate collection.
  E("court52()");shot("boon")
  stack=E('''()=>{const p=G.jade52;Jade52.collect();let f=[G.herb,G.scroll,G.insight,G.fame,G.claims.length];Jade52.collect();
  return [f,[G.herb,G.scroll,G.insight,G.fame,G.claims.length],new Set(G.claims).size]}''')
  assert stack[0]==stack[1] and stack[0][-1]==stack[-1] and stack[-1]>=1
  E("closePanel();book52();swap52();swap52(0)"); shot("trade")
  assert E("""()=>{let p=G.jade52,initial=p.cards.slice();Jade52.swap(0,3);
  const moved=p.cards[0]===initial[0]-1&&p.cards[3]===initial[3]+1&&p.cards.reduce((a,c)=>a+c,0)===10;
  Jade52.swap(3,0);closePanel();return moved&&p.cards.join()===initial.join()}""")
  assert E("""()=>{let p=G.jade52,n=1+Math.floor(p.stars.reduce((a,c)=>a+c,0)/6);
  const now=G.year,baseHerb=G.herb,scroll=G.scroll;Jade52.peak(0);
  G.year++;Jade52.year();Jade52.year();Jade52.peak(2);Jade52.year();
  G.year=G.year+5-G.year%5;Jade52.year();Jade52.year();
  const ok=G.herb===baseHerb+n&&G.scroll===scroll+n;
  G.year=now;p.lastYear=now;Jade52.peak(1);return ok}""")
  printv('quests, free swap, blessings passed',stack)
 
  E("()=>{let j=0;while(!G.fronts.some(f=>f.phase==='交战')&&j++<1800)tick(.025);Jade52.track();Jade52.step(.01,2500);draw()}")
  shot('patrol');save=E("[follow,zoom,G.time,paused,G.fronts[follow]?.mob[0]?.hp]");printv('patrol',save)
  E("Jade52.go();Jade52.leave()");assert E("[follow,zoom,G.time,paused,G.fronts[follow]?.mob[0]?.hp]")==save
  guardCheck=E("""()=>{
  let f=G.fronts[follow];F=f;let p=G.jade52;let b=f.mob[0],oldType=b.type;
  b.type=2;let before=G.scroll;f.charge=99;f.warn=.6;Jade52.guard(f);
  const premature=f.charge!==99;f.charge=100;
  const can=groupOK(f);Jade52.guard(f);
  const success=f.charge===0&&f.warn===0&&G.scroll===before+3;
  f.charge=100;f.warn=.9;Jade52.guard(f);
  b.type=oldType;F=G.fronts[0];return [premature,can,success,f.charge===100,G.jade52.nextThunder>G.time]
  }""")
  printv("guard",guardCheck)
  assert guardCheck==[False,True,True,True,True]
 
  E("home();Jade52.pick(0);closePanel()")
  for n in range(6):
   E(f"Jade52.select({n});closePanel();Jade52.go();")
   info=E('pilot(2)')
   assert info[1]=='summary' and not E("!!G.jade52.draft")
   printv('starter',n,info[2:5])
   E('Jade52.leave()')
  assert not errs;printv("PASS",plat)
 finally:
  printv("errors",errs[:2]);b.close();pw.stop();srv.shutdown()
 
