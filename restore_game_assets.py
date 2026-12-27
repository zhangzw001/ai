"""Restore verified original archives and large assets; never overwrite edits."""
from pathlib import Path, PurePosixPath
import gzip, hashlib, io, json, stat, zipfile
root=Path(__file__).resolve().parent
def checked_bytes(e,compressed=False):
    b=b''.join((root/q).read_bytes() for q in e['parts'])
    if compressed:b=gzip.decompress(b)
    if len(b)!=e['bytes'] or hashlib.sha256(b).hexdigest()!=e['sha256']:
        raise SystemExit("Checksum mismatch: "+ e.get("path",e.get("original_filename","")))
    return b
def install(p,b):
    p.parent.mkdir(parents=True,exist_ok=True)
    if p.exists():
        if p.read_bytes()!=b:raise SystemExit(f"Refusing to overwrite changed file: {p.relative_to(root)}")
    else:p.write_bytes(b)
for e in json.loads((root/'GAME_LARGE_ASSETS.json').read_text()):
    install(root/e['path'],checked_bytes(e,True))
    print("verified",e['path'])
for e in json.loads((root/'GAME_ARCHIVES.json').read_text()):
    b=checked_bytes(e)
    d=root/e['target']
    with zipfile.ZipFile(io.BytesIO(b)) as z:
        if z.testzip() is not None:raise SystemExit("Corrupt zip")
        for f in z.infolist():
            p=PurePosixPath(f.filename)
            if p.is_absolute() or '..' in p.parts or stat.S_ISLNK(f.external_attr>>16):raise SystemExit("Unsafe archive member")
            if not f.is_dir():install(d.joinpath(*p.parts),z.read(f))
    print("verified & restored",e['original_filename'])
