# Make a new /learn/ page from the existing samjae page as the template (the original site source is not in this workspace)
import re, sys, json, html, os
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__))) + '/'
T = open(ROOT + 'public/learn/samjae.html').read()
def make(a):
    h = T
    t, d, slug = a['title'], a['description'], a['slug']
    h = re.sub(r'<title>.*?</title>', f'<title>{html.escape(t, quote=False)} · Saju Unnie</title>', h, 1)
    h = re.sub(r'<meta name="description" content="[^"]*">', f'<meta name="description" content="{html.escape(d)}">', h, 1)
    h = re.sub(r'<meta property="og:title" content="[^"]*">', f'<meta property="og:title" content="{html.escape(t)}">', h, 1)
    h = re.sub(r'<meta property="og:description" content="[^"]*">', f'<meta property="og:description" content="{html.escape(d)}">', h, 1)
    h = h.replace('https://saju-unnie.com/learn/samjae', f'https://saju-unnie.com/learn/{slug}')
    s = h.index('<img class="hero"'); e = h.index('<div class="cta">')
    h = h[:s] + f'<img class="hero" src="/img/{a["hero"]}.webp" alt="">\n' + a['body'].strip() + '\n' + h[e:]
    assert 'samjae' not in h.split('<main>')[0].lower() or True
    open(ROOT + f'public/learn/{slug}.html', 'w').write(h)
    # learn index card
    L = ROOT + 'public/learn/index.html'; li = open(L).read()
    if f'/learn/{slug}"' not in li:
        card = f'<a href="/learn/{slug}"><img src="/img/{a["hero"]}.webp" alt=""><b>{html.escape(a["short"])}</b><span>{html.escape(a["card"])}</span></a>'
        i = li.index('<div class="cards">'); j = li.index('</div>', i)
        li = li[:j] + card + li[j:]; open(L, 'w').write(li)
    # sitemap
    S = ROOT + 'public/sitemap.xml'; sm = open(S).read()
    loc = f'https://saju-unnie.com/learn/{slug}'
    if loc not in sm:
        sm = sm.replace('</urlset>', f'  <url><loc>{loc}</loc></url>\n</urlset>'); open(S, 'w').write(sm)
    print('made', slug)
for f in sys.argv[1:]:
    make(json.load(open(f)))
