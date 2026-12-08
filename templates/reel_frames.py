import sys
from playwright.sync_api import sync_playwright
mode = sys.argv[1]
with sync_playwright() as p:
    b = p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox'])
    pg = b.new_page(viewport={'width':1080,'height':1920})
    pg.goto('file:///home/claude/reel1/reel.html'); pg.evaluate('document.fonts.ready'); pg.wait_for_timeout(300)
    if mode == 'stills':
        for t in [1.8, 6.5, 11.5, 16.0, 18.5]:
            pg.evaluate(f'render({t})'); pg.screenshot(path=f'still_{t}.jpg', type='jpeg', quality=85)
    else:
        a, bnd, out = float(sys.argv[2]), float(sys.argv[3]), sys.argv[4]
        import subprocess
        ff = subprocess.Popen(['ffmpeg','-y','-loglevel','error','-f','image2pipe','-framerate','30','-c:v','mjpeg','-i','-','-c:v','libx264','-preset','veryfast','-crf','18','-pix_fmt','yuv420p','-r','30',out], stdin=subprocess.PIPE)
        n = round((bnd-a)*30)
        for i in range(n):
            pg.evaluate(f'render({a + i/30 + 0.0001})')
            ff.stdin.write(pg.screenshot(type='jpeg', quality=92))
        ff.stdin.close(); sys.exit(ff.wait())
    b.close()
