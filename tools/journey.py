"""Run python3 tools/journey.py after editing _journey. Rebuild only About."""
import json
import re
from html import escape
from pathlib import Path

root = Path(__file__).resolve().parents[1]
content = root / '_journey'
front, *chapters = (content / 'manuscript.md').read_text().strip().split('\n\n## ')
title, subtitle, description, edition = front.split('\n\n')
title = title.removeprefix('# ')
groups = json.loads((content / 'photographs.json').read_text())
focal = [
    "My first dream was to become an astronaut.",
    "It was always a chore I excelled at.",
    "I didn't know what I would find.", "And that's exactly why I knew I had to do it.",
    "But deep down, I am an artist.",
    "I realize that I burn bright. I burn so brightly.",
    "And much of what I consider my education happened outside the university itself.",
    "Like technology, money is an instrument of agency.",
    "Who knows what would have happened if I'd taken a different train?",
    "And that is what I am most excited about.",
]


def prose(line):
    text = escape(line, quote=False).replace('*excellent sheep*', '<em>excellent sheep</em>')
    for phrase in focal:
        text = text.replace(phrase, f'<span class="accent">{phrase}</span>')
    return f'<p>{text}</p>'


def photograph(group):
    images = []
    cover = group['chapter'] == 0
    for frame in group['frames']:
        key = frame['image']
        variants = sorted((root / 'assets').glob(key + '-*.webp'),
                          key=lambda p: int(p.stem.split('-')[-1]))
        if not variants:
            print('Skipping unavailable image', key)
            continue
        srcset = ', '.join(f'{p.relative_to(root)} {p.stem.split("-")[-1]}w' for p in variants)
        sizes = '100vw' if cover else '(max-width: 1099px) 94vw, 55vw'
        load = 'fetchpriority="high"' if cover else 'loading="lazy"'
        images.append(f'<img {load} src="{variants[-1].relative_to(root)}" srcset="{srcset}" '
                      f'sizes="{sizes}" width="{frame["width"]}" height="{frame["height"]}" '
                      f'alt="{escape(frame["alt"])}">')
    if not images or cover:
        return ''.join(images)
    kind = 'sequence' if len(images) > 1 else 'single'
    caption = group['caption']
    label = f'<figcaption>{escape(caption, quote=False)}</figcaption>' if caption else ''
    size = f' style="--ratio:{frame["width"] / frame["height"]:.6f};--cap:{frame["width"]}px"' if kind == 'single' else ''
    return f'<figure class="{kind}"{size}><div>{"".join(images)}</div>{label}</figure>'


blurbs = (content / 'blurbs.md').read_text().strip().split('\n\n')
assert len(blurbs) == len(chapters)
highlights = [
    focal[0], 'School was always a chore I excelled at,', 'Two days after graduating, I left for Taiwan to backpack alone.',
    'deep down, I am an artist.', focal[5], 'Much of what I consider my education happened outside the university itself.',
    'Like technology, money is an instrument of agency', focal[8],
    "There is no guide to how to live my life, because it's my own."
]


# ponytail: static HTML stays readable without script or a runtime content request.
book = [f"""<main id="content" tabindex="-1">
<div id="reader" role="region" aria-label="Journey">
<div class="entrance">
<section id="opening" aria-labelledby="book-title" tabindex="-1">
{''.join(photograph(g) for g in groups if g['chapter'] == 0)}
<div class="jacket"><small>{escape(edition)} · Leo Fan</small>
<h1 id="book-title">{escape(title)}</h1>
<p>{escape(subtitle.strip('*'))}</p>
<small>{escape(description)}</small></div>
<a class="begin" href="#chapter-01">Begin →</a></section></div>"""]
links = ['<a href="#opening">00 Opening</a>']
for number, chapter in enumerate(chapters, 1):
    heading, *paragraphs = chapter.split('\n\n')
    index, name = heading.split(' — ')
    anchor = f'chapter-{index}'
    links.append(f'<a href="#{anchor}">{index} {escape(name)}</a>')
    book.append(f'<article id="{anchor}" tabindex="-1" aria-labelledby="title-{index}">')
    alias = {4: 'approach', 8: 'beyond-camera'}.get(number)
    tag = f' id="{alias}"' if alias else ''
    book.append(f'<div class="chapter-title"{tag}><div data-journey-text>'
                f'<small>Chapter {index}</small><h2 id="title-{index}">{escape(name)}</h2></div></div>')
    phrase = escape(highlights[number - 1], quote=False)
    blurb = escape(blurbs[number - 1], quote=False).replace(phrase, f'<span class="lead">{phrase}</span>')
    book.append(f'<div class="story"><details><summary aria-describedby="title-{index}">'
                '<span>Read full chapter</span><span>Close chapter</span></summary><div class="copy">')
    book.extend(prose(line) for line in paragraphs)
    book.append(f'</div></details><p class="blurb">{blurb}</p></div>')
    frames = [photograph(group) for group in groups if group['chapter'] == number]
    book.extend(['<div class="plates">', *frames, '</div></article>'])
book.append('</div>')
page = root / 'about.html'
old = page.read_text()
footer = re.search(r'<footer id="contact">.*?</footer>', old, re.S)[0]
book.append(f"""<div class="controls">
<div class="progress"></div>
<details id="chapters">
<summary>Chapters</summary>
<div class="contents"><nav aria-label="Chapters">{''.join(links)}</nav>
{footer}</div>
</details>
<span id="position"></span>
<button id="expand">Expand all chapters</button>
</div>
</main>
</body></html>""")
head = old.split('<main')[0]
head = re.sub(r'<title>.*?</title>', f'<title>{escape(title)} — Leo Fan</title>', head)
head = re.sub(r'(property="og:title" content=")[^"]*', rf'\g<1>{escape(title)} — Leo Fan', head)
head = re.sub(r'(description" content=")[^"]*', rf'\g<1>{escape(description)}', head)
page.write_text(head + '\n'.join(book) + '\n')
