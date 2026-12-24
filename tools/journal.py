"""Build static Journal pages with python3 tools/journal.py."""
import json
import re
from html import escape
from pathlib import Path

root = Path(__file__).resolve().parents[1]
source = root / '_journal'
origin = 'https://www.storyofleo.com/'
home = (root / 'index.html').read_text()
chrome = home.split('</head>', 1)[1].split('<main', 1)[0]
chrome = chrome.replace('<h1 class="identity">', '<div class="identity">').replace('</h1>', '</div>')
chrome = chrome.replace(' aria-current="page"', '').replace(
    'href="journal.html">Journal', 'href="journal.html" aria-current="page">Journal')


def page(filename, title, description, image, alt, main, entry=False):
    url = origin + filename
    tags = {
        'og:type': 'article' if entry else 'website',
        'og:title': title, 'og:description': description, 'og:url': url,
        'og:image': origin + image, 'og:image:width': '1200',
        'og:image:height': '630', 'og:image:alt': alt,
        'twitter:card': 'summary_large_image', 'twitter:image': origin + image,
        'twitter:image:alt': alt,
    }
    metadata = '\n'.join(
        f'<meta {"property" if key.startswith("og:") else "name"}="{key}" content="{escape(value)}">'
        for key, value in tags.items()
    )
    (root / filename).write_text(f'''<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>{escape(title)}</title>
<meta name="description" content="{escape(description)}">
<link rel="canonical" href="{url}">
<link rel="icon" href="favicon.svg">
{metadata}
<link rel="stylesheet" href="v2.css">
<link rel="stylesheet" href="journal.css">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500&amp;display=swap">
<script src="v2-nav.js" defer></script>
<script src="journal.js" defer></script>
</head>{chrome}{main}
</body></html>
''')


def photo(frame, eager=False):
    key = escape(frame['image'])
    width, height = frame['width'], frame['height']
    priority = 'fetchpriority="high"' if eager else 'loading="lazy"'
    caption = frame.get('caption')
    label = f'<figcaption>{escape(caption)}</figcaption>' if caption else ''
    return (f'<figure style="--ratio:{width / height:.6f}"><img src="{key}-1600.webp" '
            f'srcset="{key}-720.webp {round(width * min(1, 720/max(width,height)))}w, '
            f'{key}-1600.webp {round(width * min(1, 1600/max(width,height)))}w" '
            f'sizes="(max-width:720px) 94vw, 74vw" width="{width}" height="{height}" '
            f'alt="{escape(frame["alt"])}" {priority} decoding="async">{label}</figure>')


def byline(entry):
    date = escape(entry['date'])
    location = entry.get('location')
    return f'<time datetime="{date}">{date}</time>' + (f' · {escape(location)}' if location else '')


# ponytail: one JSON record and one prose file per essay, compiled to plain HTML.
cards, routes = [], []
entries = [(p, json.loads(p.read_text())) for p in source.glob('*.json')]
for record, entry in sorted(entries, key=lambda pair: pair[1]['date'], reverse=True):
    slug = record.stem
    filename = f'journal-{slug}.html'
    routes.append(filename)
    title = escape(entry['title'])
    description = entry.get('description', '')
    cover, *extra = entry['photos']
    heading = f'<p class="journal-meta">{byline(entry)}</p>'
    cards.append(f'<section class="journal-listing"><a href="{filename}">{photo(cover, not cards)}'
                 f'{heading}<h2>{title}</h2></a>'
                 f'<p class="journal-description">{escape(description)}</p></section>')
    event = entry.get('experience_date')
    when = f'<p class="journal-meta">Experience <time datetime="{escape(event)}">{escape(event)}</time></p>' if event else ''
    body = [f'<main id="content" tabindex="-1" class="journal essay"><a class="journal-back" href="journal.html">← Journal</a>'
            f'{heading}{when}<h1>{title}</h1>{photo(cover, True)}']
    prose = record.with_suffix('.md').read_text().strip().split('\n\n')
    focal = escape(entry.get('focal', ''))
    for pos, para in enumerate(prose, 1):
        paragraph = escape(para)
        if focal:
            paragraph = paragraph.replace(focal, f'<em class="journal-focal">{focal}</em>', 1)
        body.append(f'<p class="essay-copy">{paragraph}</p>')
        frames = [photo(f) for f in extra if f['after'] == pos]
        if frames:
            body.append(f'<div class="essay-plates {"pair" if len(frames) > 1 else "solo"}">{"".join(frames)}</div>')
    page(filename, entry['title']+' — Leo Fan', description, entry.get('preview', cover['image'].rsplit('-',1)[0]+'-preview-v1.jpg'),
         cover['alt'], '\n'.join(body)+'</main>', entry=True)

page('journal.html', 'Journal. — Leo Fan', 'Collected experiences, observations and thoughts.',
     'assets/story-of-leo-preview-v2.jpg', 'A person stands on a rocky summit beneath a purple sky at dusk.',
     '<main id="content" tabindex="-1" class="journal"><h1>Journal.</h1>'
     '<p class="journal-description">Collected experiences, observations and thoughts.</p>'
     + '\n'.join(cards) + '</main>')
sitemap = root / 'sitemap.xml'
xml = re.sub(r'  <url><loc>[^<]*/journal(?:-[^<]*)?\.html</loc></url>\n', '', sitemap.read_text())
sitemap.write_text(xml.replace('</urlset>', ''.join(f'  <url><loc>{origin}{r}</loc></url>\n' for r in ['journal.html', *routes])+'</urlset>'))
