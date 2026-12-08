import json, subprocess, sys, os, http.server, threading, functools
import numpy as np
os.chdir('/home/claude/film1')
tm = json.load(open('timing.json'))
GAP, LEAD = 0.45, 0.4
shots, words, starts, t = [], [], [], LEAD
for i, s in enumerate(tm):
    starts.append(t)
    dur = s['dur'] + GAP
    shots.append({'shot': s['shot'], 'start': round(t, 3), 'dur': round(dur, 3)})
    # word: [abs time, dur, text, index-in-sentence, sentence id]
    for k, (off, d, w) in enumerate(s['words']):
        words.append([round(t + off, 3), round(d, 3), w, k, i])
    t += dur
TOTAL = round(t + 0.6, 2)
shots[-1]['dur'] = round(TOTAL - shots[-1]['start'], 3)

# narration mix + low ambient pad
ins, fl = [], []
for i in range(len(tm)):
    ins += ['-i', f'n{i}.mp3']; ms = int(starts[i] * 1000); fl.append(f'[{i}]adelay={ms}|{ms}[a{i}]')
n = len(tm)
pad = (f"aevalsrc='0.05*sin(2*PI*55*t)*(0.6+0.4*sin(2*PI*0.08*t))+0.035*sin(2*PI*82.41*t)*(0.6+0.4*sin(2*PI*0.11*t+1))"
       f"+0.025*sin(2*PI*110*t)+0.012*sin(2*PI*164.81*t)*(0.5+0.5*sin(2*PI*0.2*t)):s=44100:d={TOTAL}',afade=t=in:d=2,afade=t=out:st={TOTAL-2}:d=2[pad]")
filt = ';'.join(fl) + ';' + pad + ';' + ''.join(f'[a{i}]' for i in range(n)) + f'amix=inputs={n}:normalize=0,apad,atrim=0:{TOTAL}[vo];[vo][pad]amix=inputs=2:normalize=0,loudnorm=I=-14:TP=-1.5,aresample=44100'
subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', *ins, '-filter_complex', filt, '-t', str(TOTAL), '-c:a', 'aac', '-b:a', '160k', 'mix.m4a'], check=True)

inject = f"window.SHOTS={json.dumps(shots)};window.WORDS={json.dumps(words)};window.TOTAL={TOTAL};window.AMP=[];"
h = functools.partial(http.server.SimpleHTTPRequestHandler, directory='/home/claude'); h.log_message = lambda *a: None
srv = http.server.ThreadingHTTPServer(('127.0.0.1', 8766), h); threading.Thread(target=srv.serve_forever, daemon=True).start()
from playwright.sync_api import sync_playwright
mode = sys.argv[1]
with sync_playwright() as p:
    b = p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'])
    pg = b.new_page(viewport={'width': 1080, 'height': 1920})
    pg.on('console', lambda m: print('console:', m.text) if m.type in ('error', 'warning') else None)
    pg.on('pageerror', lambda e: print('pageerror:', e))
    pg.add_init_script(inject)
    pg.goto('http://127.0.0.1:8766/film1/film.html'); pg.wait_for_function('window.FILM_READY===true', timeout=60000); pg.evaluate('document.fonts.ready')
    if mode == 'stills':
        ts = [float(x) for x in sys.argv[2].split(',')] if len(sys.argv) > 2 else [s['start'] + s['dur'] * 0.6 for s in shots]
        for j, tt in enumerate(ts):
            pg.evaluate(f'frame({tt})'); pg.screenshot(path=f'st_{j}.jpg', type='jpeg', quality=80)
        from PIL import Image
        ims = [Image.open(f'st_{j}.jpg').resize((270, 480)) for j in range(len(ts))]
        cols = 5; rows = (len(ims) + cols - 1) // cols
        c = Image.new('RGB', (275 * cols, 485 * rows), 'white')
        for j, im in enumerate(ims): c.paste(im, ((j % cols) * 275, (j // cols) * 485))
        c.save('stills.jpg'); print('times', [round(x, 2) for x in ts])
    else:
        ff = subprocess.Popen(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', '30', '-c:v', 'mjpeg', '-i', '-', '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '18', '-pix_fmt', 'yuv420p', '-r', '30', 'v.mp4'], stdin=subprocess.PIPE)
        N = round(TOTAL * 30)
        for k in range(N):
            pg.evaluate(f'frame({k / 30 + 0.0001})'); ff.stdin.write(pg.screenshot(type='jpeg', quality=90))
            if k % 300 == 0: print('frame', k, '/', N, flush=True)
        ff.stdin.close(); assert ff.wait() == 0
        subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', 'v.mp4', '-i', 'mix.m4a', '-map', '0:v', '-map', '1:a', '-c:v', 'copy', '-c:a', 'copy', '-shortest', '-movflags', '+faststart', 'film.tmp.mp4'], check=True)
        os.replace('film.tmp.mp4', 'futurefeed-film1.mp4')
    b.close()
srv.shutdown(); print('ok', TOTAL)
