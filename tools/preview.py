"""Build a local, static review copy from referenced V2 media only."""
from pathlib import Path
import re
import shutil
import tempfile

ROOT = Path(__file__).resolve().parents[1]
PAGES = ('index.html','portfolio.html','about.html','services.html','gallery.html','journal.html','v2.html',
         *(page.name for pattern in ('journal-*.html', 'share-*.html') for page in sorted(ROOT.glob(pattern))))
FILES = (*PAGES,'analytics.js','v2.js','v2-nav.js','v2-selection.js','v2.css','journey.css','journey.js','journal.css','journal.js','sitemap.xml','favicon.svg','CNAME')


def files():
    paths = set(FILES)
    text = '\n'.join((ROOT / file).read_text() for file in FILES)
    # ponytail: only static paths and the two image naming conventions used by photo().
    for media in re.findall(r"""assets/[\w./-]+\.(?:jpg|webp|mp4)""", text):
        paths.add(media)
        if media.endswith('-1440.webp') and not media.startswith('assets/journey/'):
            for size in ('480','960'):
                paths.add(media.replace('-1440.webp',f'-{size}.webp'))
    for stem in set(re.findall(r'(assets/[\w./-]+-frame-\d+)-\d+\.webp', text)):
        paths.update(f'{stem}-{width}.webp' for width in (480, 960, 1440))
    for key in set(re.findall(r'\bp[a-f0-9]{16}\b',text)):
        images = list((ROOT / 'assets/photos').glob(key+'-*.webp'))
        if not images:
            raise FileNotFoundError(key)
        paths.update(str(p.relative_to(ROOT)) for p in images)
    return paths


if __name__ == '__main__':
    folder = ROOT / 'outputs/v2'
    folder.mkdir(parents=True,exist_ok=True)
    dest = Path(tempfile.mkdtemp(prefix='preview-',dir=folder))
    paths = files()
    for path in sorted(paths):
        target = dest / path
        target.parent.mkdir(exist_ok=True,parents=True)
        shutil.copyfile(ROOT / path,target)
    print(len(paths),'files in',dest)
