from playwright.sync_api import sync_playwright
from pathlib import Path
from http.server import ThreadingHTTPServer,SimpleHTTPRequestHandler
import sys,zipfile,threading,json,base64,os
class Quiet(SimpleHTTPRequestHandler):
 def log_message(self,*a):pass
srv=ThreadingHTTPServer(('127.0.0.1',0),Quiet)
threading.Thread(target=srv.serve_forever,daemon=True).start()
pw=sync_playwright().start()
opts=['--no-sandbox','--single-process','--no-zygote','--disable-dev-shm-usage','--enable-unsafe-swiftshader','--use-gl=angle','--use-angle=swiftshader','--ignore-gpu-blocklist']
errors=[]
def require(v,msg):
 if not v:errors.append(msg);print('FAIL',msg)
def report(*v):print(*v,flush=True)
role=sys.argv[1]
gl=role!='compat'
custom=os.environ.get("CHROMIUM")
if not custom:
 opts=[v for v in opts if v not in ('--no-sandbox','--no-zygote','--single-process')]
b=pw.chromium.launch(headless=True,executable_path=custom or None,args=opts+([] if gl else ['--disable-webgl']))
p=b.new_page(viewport={'width':360 if role=='233' else 390,'height':760 if role=='233' else 844},is_mobile=True,has_touch=True)
p.set_default_timeout(60000)
p.on('pageerror',lambda e:errors.append('pageerror: '+str(e)[:310]))
p.on('console',lambda m:errors.append(m.text[:220]) if m.type in ['error','warning'] and all(s not in m.text for s in ['ReadPixels','software WebGL','GPU stall','Canvas2D']) else None)
# No live ad impressions, account calls or third-party code in local checks.
p.route('https://**/*',lambda r:r.fulfill(status=200,content_type='application/javascript',body=''))
E=p.evaluate
go=lambda file:p.goto('http://127.0.0.1:'+str(srv.server_port)+'/'+file,wait_until='load',timeout=60000)
try:
 if role=='legacy':
  p.add_init_script("if(location.pathname.includes('TapTap')&&!localStorage.getItem('yun_deep19'))localStorage.setItem('yun_deep19',"+json.dumps(Path(sys.argv[2]).read_text(encoding='utf8'))+")")
 if role=='233':
  p.add_init_script("window.MetaH5Ad={isAdSupport:(adType,cb)=>cb({adType,code:0,data:1}),showAd:(a,cb)=>{window.calls=(window.calls||0)+1;window.reply=(status)=>cb({adType:a,code:0,data:{type:a,status}})}}")
  go('work/233/index.html')
 elif role=='compat':
  seed=sys.argv[2] if len(sys.argv)>2 else 'baseTap/game/index.html'
  go(seed)
  v=E('''()=>{G.sect='风泉仙门';G.herb=320;save(true);return [key,G.sect,G.people.length,G.time]}''');report(seed,v)
  hasBook=E('typeof window.Jade52!=="undefined"')
  if hasBook:
   E('''()=>{if(!paused)pauseGame();G.jade52.stars[0]=3;G.jade52.next=1;G.jade52.selected=1;G.jade52.draft={n:0,picks:[0,3,6],first:true};save(true)}''')
  go('work/TapTap/game/index.html')
  if hasBook:
   require(E('G.jade52.next===1 && G.jade52.stars[0]===3 && G.jade52.draft.picks.join()==="0,3,6"'),'V52 saved sword and draft')
   report('prior sword and draft',E('G.jade52.draft.picks'))
  r=E('[key,G.sect,G.people.length,G.time]');require(v[:3]==r[:3],'prior save -> V55');report("V55 load",r)
 elif role=='single':
  p.goto(next(Path('dist').glob('*V55-万家灯火.html')).resolve().as_uri(),wait_until='load',timeout=60000)
 else:
  go('work/TapTap/game/index.html')
 p.wait_for_function('''()=>!!window.Pavilion51 && (Pavilion51.active||Pavilion51.state.broken)''')
 report(role,E('[Pavilion51.state,G.sect,G.year,G.plane,G.open,G.people.length,G.time,zoom]'))
 require(E('Pavilion51.active')==gl,'renderer active or fallback')
 E('''()=>{if(!paused)pauseGame();if(modal)closePanel();draw()}''')
 before=E('G.time')
 if role=="legacy":
  report("Sky",E("[skies39.src.slice(0,80),skies39.naturalWidth,skies39.complete,fieldImage.complete]"))
  report("scene detail",E("""()=>{let b=document.getElementById('far51'),ctx=b.getContext('2d'),p=ctx.getImageData(440,1400,160,40).data;return new Set(new Uint32Array(p.buffer)).size}"""))
  require(E('G.year>=10000&&G.open===2&&G.people.length>=69'),"late save")
  E("visit51(3)");p.screenshot(path='late.png')
 if role=='233':
  require(E("typeof window.checkAdSupport233==='function'&&typeof window.validateText233==='function'"),'233 integration')
  E("checkAdSupport233(true);recruit()")
  for status in (2,-1,4):
   response=E('''s=>{adRetry42=0;let before=G.fortune19||0;requestAd42("recruit",-1);if(!adPending42)return "pending failed";
    window.reply(0);window.reply(s);window.reply(4);return [!!adPending42,G.fortune19-before,adLedger42().counts.recruit]}''',status)
   report('233 local callback',status,response)
   require(response==[False,500 if status==4 else 0,1 if status==4 else 0],'ad callback '+str(status))
  E("closePanel()")
  E('visit51(2)');p.screenshot(path='s233.png')
 if role in ['single','compat','233']:
  p.locator('#view51').click()
  require(p.locator('#lens51').is_visible(),'lens visible')
  p.locator('[data-look="0"]').click()
  require(E('zoom===1.39'),'peak')
  if gl:
   E("""()=>{let a=document.querySelector('#yaw51');a.value='69';a.dispatchEvent(new Event('input'))}""")
   require(E('Math.abs(Pavilion51.state.angle-69*Math.PI/180)<.001'),'yaw')
   p.locator('#change51').click()
   require(E("!Pavilion51.active&&Pavilion51.state.mode==='classic'"),'switch off')
   p.locator('#change51').click()
   require(E('Pavilion51.active'),'switch back')
  else:
   require(E("document.getElementById('change51').disabled"),'fallback switch')
  p.locator('[data-look="-1"]').click()
  require(E('zoom===.5&&Math.abs(cam-mapTop)<.0001&&left===-180'),'home')
  def click_on_peak(i,expect_peak=True):
   hit=E('''i=>{let [x,y]=peaks17[i],r=scene.getBoundingClientRect();return [r.x+(180+(x-180)*compact-left)*zoom*r.width/360,r.y+(340+(y-340)*compact-cam)*zoom*r.height/540]}''',i)
   p.touchscreen.tap(*hit);p.wait_for_timeout(180)
   report('peak touch',i,E("[modal,$('title').textContent]"))
   if expect_peak:
    require(E("!!modal&&$('title').textContent.includes('峰')"),'map hit')
   else:
    require(E("modal==='actor'&&$('title').textContent.includes('弟子')"),'zoomed disciple')
   E('closePanel()')
  click_on_peak(1)
  # Preserve the naturally occurring test above. Now force the exact overlap
  # which caused the occasional old overview to open the disciple instead.
  old=E("()=>{let h=G.people[0];return [h.x,h.y]}")
  for j in range(3):
   E("i=>{const [x,y]=peaks17[i];let h=G.people[0];h.x=x;h.y=y+16;draw()}",j)
   click_on_peak(j)
  E("visit51(2)")
  click_on_peak(2,False)
  E("v=>{[G.people[0].x,G.people[0].y]=v;home()}",old)
  require(E('G.time')==before,'paused lens changed simulation')
  E("home();save(true)")
 if role=='single':
  p.locator('#enter52').tap()
  p.locator('#veil52 .sun52').tap()
  p.locator('#hand52').tap(position={'x':80,'y':330})
  p.locator('#spell520').tap()
  p.wait_for_function("document.getElementById('state520').textContent.includes('秒')")
  E('window.dispatchEvent(new Event("blur"))')
  require('继续' in p.locator('#veil52').inner_text(),'focus pause')
  p.locator('#veil52 .actions52 button').first.tap()
  require(E('!Jade52.active()&&paused') and E('G.time')==before,'time + pause restored')
 if role in ['single','legacy','battle','233']:
  result=E('''()=>{if(modal)closePanel();let ticks=0,found=false;
   while(ticks<2000){let f=G.fronts.find(v=>v.phase==='交战'&&v.team.some(i=>G.people[i].anim>0));
   if(f){found=true;visit51(3);draw();break} tick(simStep45);ticks++}
   return [found,ticks,follow,zoom,G.time,G.fronts.map(x=>x.phase).slice(0,4),Pavilion51.state]}''')
  report('battle',result);require(result[0],'battle observed');require(E("!document.getElementById('duel51').hidden"),'live status');p.screenshot(path=role+'-battle.png')
 if role=='battle':
  E('''()=>{let gl=document.getElementById('landscape51').getContext('webgl2');window.lose=gl.getExtension('WEBGL_lose_context');lose.loseContext()}''')
  p.wait_for_function('Pavilion51.state.loss')
  require(E('!Pavilion51.active&&document.getElementById("far51").hidden'),'loss')
  p.wait_for_timeout(500);E('lose.restoreContext()');p.wait_for_function('Pavilion51.active');report('context restored',E('Pavilion51.state'))
 if role=='single':
  E("save(true)")
  original=E("[G.sect,G.people.length,G.time]")
  p.reload(wait_until='load')
  report("reload",original,E("[G.sect,G.people.length,G.time]"));require(E('G.time')>=original[2],'reload')
 report("DONE",role,errors[:4])
 assert not errors
finally:
 if errors:report(errors[:5])
 b.close();pw.stop();srv.shutdown()
