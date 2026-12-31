import json, subprocess, sys, os, re, http.server, threading, functools
import numpy as np
from scipy.signal import lfilter
os.chdir('/home/claude/film23'); PORT = 8000 + os.getpid() % 20000   # own port, so two parts can render at once
open('film.js', 'w').write(open('/home/claude/futurefeed-media/engine/common.js').read() + open('sets.js').read() + open('shots.js').read())
json.dump(dict(re.findall(r"^\s*(\w+):\s*\{ set: '(\w+)'", open('shots.js').read(), re.M)), open('sets.json', 'w'))
tm = json.load(open('timing.json'))
GAP, LEAD = 0.2, 0.2
PAD = {0: 0.2, 6: 0.25, 13: 0.3, 14: 0.25, 17: 0.3}   # LESSONS film19: hold the beats (the claim, he vanishes, the knock, the quote, the job title) instead of cutting faster
alnum = lambda s: re.sub(r'[^0-9a-z]', '', s.lower())
shots, words, starts, t = [], [], [], LEAD
for i, s in enumerate(tm):
    starts.append(t)
    w_end = s['words'][-1][0] + s['words'][-1][1]
    dur = w_end + GAP + PAD.get(i, 0)
    acc = 0.0
    for j, (name, frac) in enumerate(s['shots']):
        d = dur * frac if j < len(s['shots']) - 1 else dur - acc
        shots.append({'shot': name, 'start': round(t + acc, 3), 'dur': round(d, 3), 'line': i}); acc += d
    # captions: map each spoken word boundary to the script tokens it covers (handles "June 1996" as one boundary)
    toks = s['text'].split(); ti = 0
    for (off, d, w) in s['words']:
        target, got = alnum(w), []
        while ti < len(toks) and alnum(''.join(got)) != target:
            got.append(toks[ti]); ti += 1
        words.append([round(t + off, 3), round(d, 3), ' '.join(got)])
    assert ti == len(toks), (i, ti, len(toks))
    t += dur
TOTAL = round(t + 1.0, 2)
shots[0]['dur'] = round(shots[0]['dur'] + shots[0]['start'], 3); shots[0]['start'] = 0.0   # the hook moves from frame 0
shots[-1]['dur'] = round(TOTAL - shots[-1]['start'], 3)
cid, n_in = 0, 0
for w in words:
    if n_in == 3: cid += 1; n_in = 0
    w.append(cid); n_in += 1
    if w[2][-1] in '.?!:': cid += 1; n_in = 0
    elif w[2][-1] == ',' and n_in >= 2: cid += 1; n_in = 0
print('shots', len(shots), 'total', TOTAL, 'avg shot', round(TOTAL / len(shots), 2), 'longest', max((s['dur'], s['shot']) for s in shots), 'shortest', min((s['dur'], s['shot']) for s in shots))

# ---------------- audio ----------------
if os.environ.get('NOAUDIO') and os.path.exists('amp.json'):
    AMP = json.load(open('amp.json'))
else:
    SR = 44100; N = int(TOTAL * SR); tt = np.arange(N) / SR
    def load(fn):
        raw = subprocess.check_output(['ffmpeg', '-loglevel', 'error', '-i', fn, '-f', 's16le', '-ac', '1', '-ar', str(SR), '-'])
        return np.frombuffer(raw, np.int16).astype(np.float32) / 32768
    voice = np.zeros(N, np.float32)
    for i in range(len(tm)):
        a = load(f'n{i}.mp3'); s0 = int(starts[i] * SR); e = min(N, s0 + len(a)); voice[s0:e] += a[:e - s0]
    def seg(name): return [(s['start'], s['start'] + s['dur']) for s in shots if s['shot'] == name]
    def S0(name): return seg(name)[0][0]
    def SD(name): a, b = seg(name)[0]; return b - a
    def mask(names, fade=0.15):
        m = np.zeros(N, np.float32)
        for n in names:
            for a, b in seg(n): m[int(a * SR):int(b * SR)] = 1
        k = max(1, int(fade * SR)); return np.convolve(m, np.ones(k) / k, 'same').astype(np.float32)
    setof = json.load(open('sets.json'))
    NO_WHOOSH = ('hookCell', 'hookPhone', 'punchClick', 'wrongPC', 'doorOpen', 'endLoop', 'nightKnock')
    exec(open('/home/claude/futurefeed-media/engine/sound.py').read())   # instruments, stereo effects, score(), master()
    exec(open('sfx.py').read())
    exec(open('music.py').read())
    mix, AMP = master()
    import wave
    with wave.open('mix.wav', 'wb') as w:
        w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((mix * 32767).astype(np.int16).tobytes())
    # two-pass loudnorm so the result really lands on -14 LUFS
    meas = subprocess.run(['ffmpeg', '-hide_banner', '-i', 'mix.wav', '-af', 'loudnorm=I=-12.1:TP=-1.5:LRA=11:print_format=json', '-f', 'null', '-'], capture_output=True, text=True).stderr
    J = json.loads(meas[meas.rindex('{'):meas.rindex('}') + 1])
    af = f"loudnorm=I=-12.1:TP=-1.5:LRA=11:measured_I={J['input_i']}:measured_TP={J['input_tp']}:measured_LRA={J['input_lra']}:measured_thresh={J['input_thresh']}:offset={J['target_offset']}:linear=true,aresample=44100"
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', 'mix.wav', '-af', af, '-ac', '2', 'mix1.wav'], check=True)
    m2 = subprocess.run(['ffmpeg', '-hide_banner', '-i', 'mix1.wav', '-af', 'loudnorm=print_format=json', '-f', 'null', '-'], capture_output=True, text=True).stderr
    I1 = float(json.loads(m2[m2.rindex('{'):m2.rindex('}') + 1])['input_i']); gain = -14.0 - I1
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', 'mix1.wav', '-af', f'volume={gain:.2f}dB', '-ac', '2', '-c:a', 'aac', '-b:a', '192k', 'mix.m4a'], check=True)
    m3 = subprocess.run(['ffmpeg', '-hide_banner', '-i', 'mix.m4a', '-af', 'loudnorm=print_format=json', '-f', 'null', '-'], capture_output=True, text=True).stderr
    J3 = json.loads(m3[m3.rindex('{'):m3.rindex('}') + 1]); print('loudness', I1, '-> gain', round(gain, 2), '->', J3['input_i'], 'LUFS', J3['input_tp'], 'dBTP')
    if len(sys.argv) > 1 and sys.argv[1] == 'audio': print('audio ok'); sys.exit()


    json.dump(AMP, open('amp.json', 'w'))
inject = f"window.SHOTS={json.dumps(shots)};window.WORDS={json.dumps(words)};window.TOTAL={TOTAL};window.AMP={json.dumps(AMP)};"
h = functools.partial(http.server.SimpleHTTPRequestHandler, directory='/home/claude'); setattr(http.server.SimpleHTTPRequestHandler, 'log_message', lambda *a: None)
srv = http.server.ThreadingHTTPServer(('127.0.0.1', PORT), h); threading.Thread(target=srv.serve_forever, daemon=True).start()
from playwright.sync_api import sync_playwright
mode = sys.argv[1]
with sync_playwright() as p:
    b = p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'])
    pg = b.new_page(viewport={'width': 1080, 'height': 1920})
    pg.on('console', lambda m: print('console:', m.text) if m.type in ('error', 'warning') else None)
    pg.on('pageerror', lambda e: print('pageerror:', e))
    pg.add_init_script(inject)
    if mode == 'stills': pg.add_init_script('window.CAMCHECK=1')   # film23 engine: warn when a lens sits in/behind a wall
    pg.goto(f'http://127.0.0.1:{PORT}/film23/film.html'); pg.wait_for_function('window.FILM_READY===true', timeout=120000); pg.evaluate('document.fonts.ready')
    if mode == 'stills':
        def tok(x):
            if x[0].isdigit(): return float(x)
            n, f = (x.split('@') + ['0.6'])[:2]; s_ = next(s for s in shots if s['shot'] == n); return s_['start'] + s_['dur'] * float(f)
        ts = [tok(x) for x in sys.argv[2].split(',')] if len(sys.argv) > 2 else [s['start'] + s['dur'] * 0.6 for s in shots]
        for j, tt_ in enumerate(ts):
            pg.evaluate(f'frame({tt_})'); pg.screenshot(path=f'st_{j}.jpg', type='jpeg', quality=80)
        from PIL import Image
        ims = [Image.open(f'st_{j}.jpg').resize((270, 480)) for j in range(len(ts))]
        cols = 6; rows = (len(ims) + cols - 1) // cols
        c = Image.new('RGB', (275 * cols, 485 * rows), 'white')
        for j, im in enumerate(ims): c.paste(im, ((j % cols) * 275, (j // cols) * 485))
        c.save('stills.jpg'); print('times', [round(x, 2) for x in ts])
    elif mode == 'cover':
        pg.evaluate('frame(0.0)'); pg.screenshot(path='futurefeed-film23-cover.jpg', type='jpeg', quality=92)
    elif mode == 'part':
        a_, b_ = int(sys.argv[2]), int(sys.argv[3]); import time; T0 = time.time(); os.makedirs('part', exist_ok=True)
        for k in range(a_, b_ + 1):
            pg.evaluate(f'frame({k / 30})'); pg.screenshot(path=f'part/{k:05d}.jpg', type='jpeg', quality=92)
    else:
        ff = subprocess.Popen(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', '30', '-c:v', 'mjpeg', '-i', '-', '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '18', '-pix_fmt', 'yuv420p', '-r', '30', 'v.mp4'], stdin=subprocess.PIPE)
        Nf = round(TOTAL * 30)
        for k in range(Nf):
            pg.evaluate(f'frame({k / 30})'); ff.stdin.write(pg.screenshot(type='jpeg', quality=90))
            if k % 300 == 0: print('frame', k, '/', Nf, flush=True)
        ff.stdin.close(); assert ff.wait() == 0
        subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', 'v.mp4', '-i', 'mix.m4a', '-map', '0:v', '-map', '1:a', '-c:v', 'copy', '-c:a', 'copy', '-shortest', '-movflags', '+faststart', 'film.tmp.mp4'], check=True)
        os.replace('film.tmp.mp4', 'futurefeed-film23.mp4')
    b.close()
srv.shutdown(); print('ok', TOTAL)
