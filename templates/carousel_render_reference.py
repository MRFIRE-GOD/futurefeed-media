import re, sys, pathlib
from playwright.sync_api import sync_playwright
src = pathlib.Path('/home/claude/fe/project'); out = pathlib.Path('/home/claude/render/out'); out.mkdir(exist_ok=True)
fm = pathlib.Path('/home/claude/render/node_modules/@fontsource')
faces = ''
for fam, d, w in [('Space Grotesk','space-grotesk',500),('Space Grotesk','space-grotesk',700),('Inter','inter',400),('Inter','inter',600),('JetBrains Mono','jetbrains-mono',500)]:
    faces += f"@font-face{{font-family:'{fam}';font-weight:{w};src:url('file://{fm}/{d}/files/{d}-latin-{w}-normal.woff2')}}\n"
with sync_playwright() as p:
    b = p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox'])
    pg = b.new_page(viewport={'width':1080,'height':1350})
    for i in range(1,6):
        t = (src/f'Post1-{i}.dc.html').read_text()
        body = re.search(r'<x-dc>(.*)</x-dc>', t, re.S).group(1)
        body = re.sub(r'<helmet>.*?</helmet>', '', body, flags=re.S)
        html = f"<!doctype html><html><head><meta charset='utf-8'><style>{faces}body{{margin:0}}</style></head><body>{body}</body></html>"
        f = out/f's{i}.html'; f.write_text(html)
        pg.goto('file://'+str(f)); pg.wait_for_timeout(400)
        pg.evaluate('document.fonts.ready')
        pg.screenshot(path=str(out/f'futurefeed-post1-{i}.jpg'), type='jpeg', quality=92, clip={'x':0,'y':0,'width':1080,'height':1350})
    b.close()
print('done')
