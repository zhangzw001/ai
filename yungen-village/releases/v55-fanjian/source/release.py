"""Build, check and package allowlisted V55 sources. No private saves or profiles."""
import hashlib, subprocess, sys, tempfile, zipfile
from pathlib import Path
root=Path(__file__).resolve().parent
out=root/'dist'
stem='凡间有仙门-V55-'
offline=stem+'万家灯火.html'
source=stem+'源码.zip'
files="""README.md THREE-LICENSE.txt package.json package-lock.json build.py
bridge51.js realm51.js map51.html style51.css jade52.js jade52.css hud52.html dock52.html
night55.js lamps55.js river55.css qa55.py qa55_effects.py oath54.js brush54.js sect54.js twins54.css verify.py qa.py qa54.py seals_test.py paint_cost.py release.py""".split()
assets=['asset-%02d.webp'%i for i in range(1,19)]
for prefix in ['baseTap/game/','base233/']:
 files.extend(prefix+name for name in ['game.js','index.html',*assets])
files.append('base233/compat233.js')
def check(target):
 html=(target/offline).read_text()
 assert 'V55' in html and './asset-' not in html and '<script src=' not in html
 assert html.count('data:image/webp;base64,')>=18
 assert 'lensQA' not in html and 'qaTick' not in html
 for p in ['TapTap','233']:
  path='game/' if p=='TapTap' else ''
  with zipfile.ZipFile(target/(stem+p+'.zip')) as z:
   assert z.testzip() is None
   expect={'game.js','index.html','realm51.js',*assets}
   if p=='233':expect.add('compat233.js')
   assert sorted(z.namelist())==sorted([path+n for n in expect])
   page=z.read(path+'index.html').decode()
   script=z.read(path+'game.js').decode()
   assert all('./'+a in page+script for a in assets)
   assert 'V55' in page and 'lensQA' not in script and 'qaTick' not in script and '王印' in script
   assert 'yun_deep19' in script and 'Jade52' in script
   if p=='233':assert 'compat233.js' in page and 'checkAdSupport233' in script
   for a in assets:assert z.read(path+a)==(root/('baseTap/game' if p=='TapTap' else 'base233')/a).read_bytes()
   for a in [n for n in expect if n.endswith('.js')]:
    subprocess.run(['node','--check'],input=z.read(path+a),check=True)
   print(p,len(expect),'files, checked')
def pack():
 check(out)
 with zipfile.ZipFile(out/source,'w',zipfile.ZIP_DEFLATED,compresslevel=9) as z:
  for name in sorted(files):
   assert not (root/name).is_symlink()
   z.write(root/name,name)
 with zipfile.ZipFile(out/source) as z,tempfile.TemporaryDirectory() as temp:
  assert z.testzip() is None and len(z.namelist())==len(files)
  z.extractall(temp)
  t=Path(temp)
  (t/'node_modules').symlink_to(root/'node_modules',target_is_directory=True)
  subprocess.run([sys.executable,'build.py'],cwd=t,check=True)
  other=t/'dist'
  assert (other/offline).read_bytes()==(out/offline).read_bytes()
  for p in ['TapTap','233']:
   f=stem+p+'.zip'
   assert (out/f).read_bytes()==(other/f).read_bytes()
   with zipfile.ZipFile(out/f) as a,zipfile.ZipFile(other/f) as b:
    assert a.namelist()==b.namelist()
    assert all(a.read(n)==b.read(n) for n in a.namelist())
  print('All release payloads reproduced from',len(files),'source files')
 for f in sorted(out.glob(stem+'*')):
  print(hashlib.sha256(f.read_bytes()).hexdigest(),f.name,f.stat().st_size)
if __name__=='__main__':
 if '--built' not in sys.argv:subprocess.run([sys.executable,'build.py'],cwd=root,check=True)
 pack()
