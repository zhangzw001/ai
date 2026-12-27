from pathlib import Path
import hashlib, json, gzip
root=Path(__file__).resolve().parent/'releases/2026-12-28-h5'
m=json.loads((root/'manifest.json').read_text())
def digest(b): return hashlib.sha256(b).hexdigest()
for a in m['originals']:
    blobs=[]
    for p in a['parts']:
        b=(root/p['file']).read_bytes()
        assert len(b)==p['size'] and digest(b)==p['sha256'], p['file']
        blobs.append(b)
    raw=gzip.decompress(b''.join(blobs))
    assert len(raw)==a['size'] and digest(raw)==a['sha256'],a['restore_as']
    dest=root/a['restore_as']
    if dest.exists() and dest.read_bytes()!=raw:
        raise SystemExit(f'Refusing to overwrite modified file {dest}')
    dest.write_bytes(raw)
    print(f'Verified {dest.name} ({len(raw)} bytes)')
for p in m['source_files']:
    b=(root/p['file']).read_bytes()
    assert len(b)==p['size'] and digest(b)==p['sha256'],p['file']
print('All source hashes verified')
