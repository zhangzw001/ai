"""Recreate the TapTap dist archive and offline HTML from the same runtime source."""
from base64 import b64encode
from hashlib import sha256
from pathlib import Path
import re
import zipfile

ROOT = Path(__file__).resolve().parent
SRC = ROOT / 'dist'
OUT = ROOT / 'build'
ZIP = OUT / '果冻抱抱岛-鲸鱼派对-TapTap-H5.zip'
HTML = OUT / '果冻抱抱岛-鲸鱼派对-H5.html'


def main():
    OUT.mkdir(exist_ok=True)
    files = {'index.html', 'game.css'}
    page = (SRC / 'index.html').read_text(encoding='utf-8')
    sheet = (SRC / 'game.css').read_text(encoding='utf-8')
    page = page.replace('<link rel="stylesheet" href="game.css">', '<style>\n' + sheet + '\n</style>')

    def script(match):
        file = match[1]
        files.add(file)
        return '<script>\n' + (SRC / file).read_text(encoding='utf-8') + '\n</script>'

    def media(match):
        file = match[0]
        files.add(file)
        kind = 'audio/mpeg' if file.endswith('.mp3') else 'image/webp'
        return 'data:' + kind + ';base64,' + b64encode((SRC / file).read_bytes()).decode('ascii')

    page = re.sub(r'<script src="([\w-]+\.js)"></script>', script, page)
    page = re.sub(r'art/[a-z]+\.(webp|mp3)', media, page)
    if len(files) != 22 or re.search(r'<script src=|<link rel="stylesheet"|https?://', page):
        raise ValueError('Check JS, CSS and media references before distributing this release')
    HTML.write_bytes(page.encode('utf-8'))
    with zipfile.ZipFile(ZIP, 'w') as archive:
        for path in sorted(files):
            info = zipfile.ZipInfo('dist/' + path, (2026, 12, 28, 10, 12, 0))
            info.create_system = 3
            info.external_attr = 0o100644 << 16
            info.compress_type = zipfile.ZIP_STORED if path.startswith('art/') else zipfile.ZIP_DEFLATED
            archive.writestr(info, (SRC / path).read_bytes())
    with zipfile.ZipFile(ZIP) as archive:
        if archive.testzip() or 'dist/index.html' not in archive.namelist():
            raise ValueError('Archive integrity check failed')
        for file in files:
            if archive.read('dist/' + file) != (SRC / file).read_bytes():
                raise ValueError('Mismatch in ' + file)
    for path in (ZIP, HTML):
        print(sha256(path.read_bytes()).hexdigest(), path.name)


if __name__ == '__main__':
    main()
