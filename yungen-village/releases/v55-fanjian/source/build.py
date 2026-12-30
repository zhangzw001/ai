from pathlib import Path
import base64,sys,re,zipfile,shutil,subprocess,hashlib
R=Path(__file__).resolve().parent
out=Path(sys.argv[1] if len(sys.argv)>1 else 'dist').resolve()
out.mkdir(exist_ok=True,parents=True)
prefix='凡间有仙门-V55-'
jsdest=R/'preview.js'
subprocess.run([str(R/'node_modules/.bin/esbuild'),'realm51.js','--bundle','--format=iife','--target=es2019','--minify','--outfile='+str(jsdest)],check=True,cwd=R)
lib='/*!\n'+(R/'node_modules/three/LICENSE').read_text()+'\n*/\n'+jsdest.read_text()
modules=['oath54.js','sect54.js','brush54.js','night55.js','lamps55.js']
source=(R/'jade52.js').read_text()
for f in modules:
 token='// @include '+f
 assert source.count(token)==1
 source=source.replace(token,(R/f).read_text())
jade=subprocess.check_output([str(R/'node_modules/.bin/esbuild'),'--target=es2019','--charset=utf8'],input=source.encode(),cwd=R).decode()
def change(s,old,new):
 assert s.count(old)==1,(old[:80],s.count(old))
 return s.replace(old,new)
def safe(s):
 return re.sub(r'</script',lambda m:r'<\/script',s,flags=re.I)
def build(platform):
 tap=platform=='TapTap'
 root=R/('baseTap/game' if tap else 'base233')
 stage=R/'work'/platform
 dest=stage/'game' if tap else stage
 dest.mkdir(parents=True,exist_ok=True)
 html=(root/'index.html').read_text()
 game=(root/'game.js').read_text()
 html=change(html,'<div id=zoomer>','<div id=zoomer><button id="view51" aria-controls="lens51" aria-expanded="false" aria-label="观山镜 · 三维视角设置">3D</button>')
 html=change(html,'<div id=hint>',(R/'map51.html').read_text()+'<div id=hint>')
 html=change(html,'<div id=app>','<style>\n'+(R/'style51.css').read_text()+'</style>\n<div id=app>')
 html=change(html,'<script src="./game.js"></script>','<script src="./realm51.js"></script>\n<script src="./game.js"></script>')
 html=change(html,'<title>凡间有仙门 · 三界问道</title>','<title>凡间有仙门 · 万家灯火 V55</title>')
 i=game.index('function draw()')
 j=game.index('box(-180,',i)
 end=game.index('groundLayer43(px43)',j)+len('groundLayer43(px43)')
 assert end-j<110
 game=game[:j]+'if(!panorama51()){'+game[j:end]+';}'+game[end:]
 j=game.index('fighter(h)',i)
 game=game[:j]+'disciple51(h)'+game[j+10:]
 i=game.index('function wildArt()')
 j=game.index('for',game.index('if(far42()' if tap else 'if (far42()',i))
 end=game.index('continue',j)
 assert end-j<165
 game=game[:j]+'smallHerd51(p);'+game[end:]
 # The tracked combat view replaces floating stat blocks with one live readout.
 game=change(game,'label(level11(f.enemyRank)', 'if(aim51(f,m))return;label(level11(f.enemyRank)')
 game=change(game,'label((marked?', 'if(!duelFront51())wildTag55(p,marked,(marked?') if tap else change(game,'label((marked ?', 'if(!duelFront51())wildTag55(p,marked,(marked ?')
 game=change(game,'if(marked||zoom>1.1)' if tap else 'if (marked || zoom > 1.1)','if(!duelFront51()&&(marked||zoom>1.1))')
 game=change(game,'label(sects14[t.d]+(zoom' if tap else 'label(sects14[t.d] + (zoom','if(!duelFront51())label(sects14[t.d]+(zoom')
 game=change(game,'label(siteNames16[p.id],','if(!duelFront51())label(siteNames16[p.id],')
 i=game.index('function draw()')
 j=game.index('draw16()',i)
 game=game[:j]+'others51()'+game[j+8:]
 j=game.index('wildArt()',i)
 game=game[:j]+'readout51();clearTags55();wildArt()'+game[j+9:]
 game=change(game,'function draw()', (R/'bridge51.js').read_text()+'\nfunction draw()')
 # Boot after V51 data migration. The encounter is a render pass of the same map.
 html=change(html,'<div id=app>', '<style>\n'+(R/'jade52.css').read_text()+'\n'+(R/'twins54.css').read_text()+'\n'+(R/'river55.css').read_text()+'</style>\n<div id=app>')
 html=change(html,'onclick="peopleMenu()"','onclick="clan54()"')
 html=change(html,'<div id=paths>',(R/'dock52.html').read_text()+'<div id=paths>')
 html=change(html,'<div id=hint>',(R/'hud52.html').read_text()+'<div id=hint>')
 html=html.replace('id="build51">V51','id="build51">V55')
 # At overview scale a passing disciple used to intercept the peak's central tap.
 # Restrict priority to the keep itself. Zoomed views still target individual people.
 tapstart='function mapTap(x,y,n){' if tap else 'function mapTap(x, y, n) {'
 game=change(game,tapstart,tapstart+'''
 if(window.Jade52&&window.Jade52.active())return;
 if(!edit&&y<340&&zoom<=.8){
  const summit=peaks17.findIndex(([px,py])=>Math.hypot(px-x,py-y)*compact*zoom<=18);
  if(summit>=0)return summits17(summit)
 }
 ''')
 game=change(game,'kin42 feud42 options42','villagePage55 book52 heart52 court52 seek52 swap52 pairs54 seals54 clan54 soul54 cultivationPlan34 kin42 feud42 options42')
 game=change(game,'function draw(){' if tap else 'function draw() {','function draw(){if(window.Jade52&&window.Jade52.paint())return;')
 game=change(game,'frame42(raw*1000);' if tap else 'frame42(raw * 1e3);','if(window.Jade52&&window.Jade52.step(raw,now)){clearSimClock45();requestAnimationFrame(loop);return}frame42(raw*1000);')
 game=change(game,'G.year++;','G.year++;if(window.Jade52)window.Jade52.year();')
 game=change(game,'function bossTick(dt){' if tap else 'function bossTick(dt) {','function bossTick(dt){if(window.Jade52)window.Jade52.guard(F);')
 game=change(game,'let money43=', 'let money43=window.Jade52?window.Jade52.purse():') if tap else change(game,'let money43 =','let money43=window.Jade52?window.Jade52.purse():')
 game=change(game,'if(!ok)return false;\n c.save();','if(!ok)return false;\n if(window.Jade52&&window.Jade52.active())return true;\n c.save();')
 game=change(game,'function screens()','function villagePage55(j){window.Jade52.street(j)} function clan54(f){window.Jade52.clan(f)} function soul54(i){window.Jade52.soul(i)} function pairs54(){window.Jade52.pairs()} function seals54(i){window.Jade52.seals(i)} function swap52(j){window.Jade52.exchange(j)} function seek52(){window.Jade52.seek()} function book52(){window.Jade52.book()} function court52(){window.Jade52.court()} function heart52(){window.Jade52.heart()} function screens()')
 game=game+'\n;'+jade
 files={'index.html':html.encode(),'game.js':game.encode(),'realm51.js':lib.encode()}
 for f in sorted(root.glob('*')):
  if f.name not in files:files[f.name]=f.read_bytes()
 for n,v in files.items():(dest/n).write_bytes(v)
 with zipfile.ZipFile(out/(prefix+platform+'.zip'),'w',zipfile.ZIP_DEFLATED,compresslevel=9) as z:
  # Deterministic asset order and release date, independent of extraction or host time.
  for n,v in files.items():
   zi=zipfile.ZipInfo(('game/' if tap else '')+n,date_time=(2026,12,27,0,0,0))
   zi.external_attr=0o100644 << 16
   z.writestr(zi,v,compress_type=zipfile.ZIP_DEFLATED,compresslevel=9)
 if tap:
  gameandhtml=html.replace('<script src="./realm51.js"></script>','<script>\n'+safe(lib)+'\n</script>').replace('<script src="./game.js"></script>','<script>\n'+safe(game)+'\n</script>')
  for n in sorted(files):
   if n.endswith('.webp'):
    assert './'+n in gameandhtml,n
    gameandhtml=gameandhtml.replace('./'+n,'data:image/webp;base64,'+base64.b64encode(files[n]).decode())
  assert './asset-' not in gameandhtml
  (out/(prefix+'万家灯火.html')).write_text(gameandhtml)
build('TapTap')
build('233')
