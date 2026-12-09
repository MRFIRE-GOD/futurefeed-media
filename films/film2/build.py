import json, subprocess, sys, os, http.server, threading, functools
import numpy as np
from scipy.signal import lfilter
os.chdir('/home/claude/film2')
tm = json.load(open('timing.json'))
GAP, LEAD = 0.35, 0.25
shots, words, starts, t = [], [], [], LEAD
for i, s in enumerate(tm):
    starts.append(t)
    dur = s['dur'] + GAP
    acc = 0.0
    for j, (name, frac) in enumerate(s['shots']):
        d = dur * frac if j < len(s['shots']) - 1 else dur - acc
        shots.append({'shot': name, 'start': round(t + acc, 3), 'dur': round(d, 3), 'line': i}); acc += d
    # captions: chunks of <=3 words, never across a sentence end (. ? ! :)
    toks = s['text'].split()
    assert len(toks) == len(s['words']), (i, len(toks), len(s['words']))
    for k, (off, d, w) in enumerate(s['words']):
        words.append([round(t + off, 3), round(d, 3), w, toks[k]])
    t += dur
TOTAL = round(t + 0.5, 2)
shots[-1]['dur'] = round(TOTAL - shots[-1]['start'], 3)
chunk, n_in, cid = [], 0, 0
for k, w in enumerate(words):
    if n_in == 3: cid += 1; n_in = 0
    w.append(cid); n_in += 1
    if w[3][-1] in '.?!:': cid += 1; n_in = 0
    elif w[3][-1] == ',' and n_in >= 2: cid += 1; n_in = 0
words = [[w[0], w[1], w[2], w[4]] for w in words]  # [time, dur, text, chunk]
print('shots', len(shots), 'total', TOTAL, 'avg shot', round(TOTAL / len(shots), 2), 'longest', max((s['dur'], s['shot']) for s in shots))

# ---------------- audio: voice + synthesized music bed + sound effects ----------------
SR = 44100; N = int(TOTAL * SR); tt = np.arange(N) / SR
def load(fn):
    raw = subprocess.check_output(['ffmpeg', '-loglevel', 'error', '-i', fn, '-f', 's16le', '-ac', '1', '-ar', str(SR), '-'])
    return np.frombuffer(raw, np.int16).astype(np.float32) / 32768
voice = np.zeros(N, np.float32)
for i in range(len(tm)):
    a = load(f'n{i}.mp3'); s0 = int(starts[i] * SR); e = min(N, s0 + len(a)); voice[s0:e] += a[:e - s0]
def seg(name):
    return [(s['start'], s['start'] + s['dur']) for s in shots if s['shot'] == name]
def mask(names, fade=0.15):
    m = np.zeros(N, np.float32)
    for n in names:
        for a, b in seg(n): m[int(a * SR):int(b * SR)] = 1
    k = int(fade * SR); ker = np.ones(k) / k
    return np.convolve(m, ker, 'same').astype(np.float32)
rng = np.random.default_rng(7)
noise = rng.standard_normal(N).astype(np.float32)
def lp(x, fc): a = np.exp(-2 * np.pi * fc / SR); return lfilter([1 - a], [1, -a], x).astype(np.float32)
def hp(x, fc): return x - lp(x, fc)
sfx = np.zeros(N, np.float32); mus = np.zeros(N, np.float32)
ALARM = ['launch', 'siren', 'face', 'orbitP', 'craneRoom', 'mapArcs', 'crew']
TENSE = ALARM + ['phoneRing', 'warRoom', 'warClose', 'think', 'hundreds', 'radar', 'grabPhone', 'speak', 'clock', 'sweat', 'crewWait', 'flash']
CALM = ['globe', 'forest', 'bunkerDoor', 'satellite', 'walkIn']
fl = seg('flash')[0]; tLaunch = fl[0] + (fl[1] - fl[0]) * 0.18
nothing = seg('nothing')[0]; tRelief = nothing[0] + (nothing[1] - nothing[0]) * 0.3
# siren wail (cold open + after the in-story launch until the phone call)
m_siren = mask(ALARM); m_siren[:int(0.02 * SR)] = 1
m_siren[int(fl[0] * SR):int(tLaunch * SR)] = 0; m_siren[int(tLaunch * SR):int(fl[1] * SR)] = 1
f = 650 + 300 * np.sin(2 * np.pi * 0.45 * tt); ph = 2 * np.pi * np.cumsum(f) / SR
sir = (np.sin(ph) + 0.35 * np.sin(2 * ph) + 0.15 * np.sin(3 * ph)) * 0.075
sfx += sir * m_siren
# alarm beeps at t=0 and at the in-story launch
def beeps(t0, n=4, f0=1050, gap=0.22, vol=0.09):
    for k in range(n):
        a = int((t0 + k * gap) * SR); L = int(0.12 * SR); x = np.arange(L) / SR
        if a + L < N: sfx[a:a + L] += np.sign(np.sin(2 * np.pi * f0 * x)) * vol * np.minimum(1, (L - np.arange(L)) / 400)
beeps(0.0); beeps(tLaunch)
# whooshes on set changes and on the fast push
def whoosh(t0, dur=0.45, vol=0.22):
    a = int((t0 - dur * 0.7) * SR); L = int(dur * SR)
    if a < 0: return
    env = np.sin(np.linspace(0, np.pi, L)) ** 2; x = hp(lp(noise[a:a + L], 2500), 300)
    sfx[a:a + L] += x * env * vol
setof = json.load(open('sets.json'))
for i in range(1, len(shots)):
    if setof.get(shots[i]['shot']) != setof.get(shots[i - 1]['shot']): whoosh(shots[i]['start'])
whoosh(tLaunch + 0.3, 0.6, 0.18)
# low boom hits on key reveals
def boom(t0, vol=0.5, f0=48):
    a = int(t0 * SR); L = int(1.4 * SR); x = np.arange(L) / SR
    if a + L < N: sfx[a:a + L] += np.sin(2 * np.pi * (f0 + 30 * np.exp(-x * 8)) * x) * np.exp(-x * 3.2) * vol
boom(0.0); boom(tLaunch); boom(seg('hundreds')[0][0] + 0.1, 0.35); boom(seg('satSun')[0][0], 0.35); boom(seg('paper')[0][0], 0.3)
# phone ring
a, b = seg('phoneRing')[0]
ring = (np.sin(2 * np.pi * 440 * tt) + np.sin(2 * np.pi * 480 * tt)) * (np.sin(2 * np.pi * 20 * tt) > 0) * ((tt - a) % 1.2 < 0.8) * 0.05
sfx += ring * mask(['phoneRing'], 0.03)
# handset pickup click
gp = seg('grabPhone')[0]; c0 = int((gp[0] + (gp[1] - gp[0]) * 0.42) * SR); sfx[c0:c0 + 900] += hp(noise[c0:c0 + 900], 1500) * np.exp(-np.arange(900) / 150) * 0.5
# clock ticks
for name, step in [('clock', 0.25), ('crewWait', 0.5), ('sweat', 0.5)]:
    for a, b in seg(name):
        x = a
        while x < b - 0.05:
            i0 = int(x * SR); sfx[i0:i0 + 500] += hp(noise[i0:i0 + 500], 2500) * np.exp(-np.arange(500) / 80) * 0.35; x += step
# heartbeat
for name in ['think', 'sweat', 'crewWait', 'clock', 'radar']:
    for a, b in seg(name):
        x = a + 0.05
        while x < b - 0.3:
            for off, v in [(0, 0.5), (0.22, 0.35)]:
                i0 = int((x + off) * SR); L = int(0.18 * SR); y = np.arange(L) / SR
                if i0 + L < N: sfx[i0:i0 + L] += np.sin(2 * np.pi * 52 * y) * np.exp(-y * 22) * v
            x += 0.8
# space hum / wind / shimmer
sfx += lp(noise, 180) * 0.25 * mask(['globe', 'satellite', 'satSun'], 0.3)
sfx += hp(lp(noise, 900), 200) * 0.05 * (0.6 + 0.4 * np.sin(2 * np.pi * 0.3 * tt)) * mask(['forest', 'bunkerDoor', 'dawn', 'outro'], 0.3)
sh = sum(np.sin(2 * np.pi * fq * tt) * (0.5 + 0.5 * np.sin(2 * np.pi * (3 + k) * tt)) for k, fq in enumerate([2093, 2637, 3136, 3951])) * 0.012
sfx += sh * mask(['glint', 'satSun'], 0.2)
# footsteps
for name, rate in [('walkIn', 9), ('corridor', 8)]:
    for a, b in seg(name):
        x = a + 0.1
        while x < b - 0.1:
            i0 = int(x * SR); sfx[i0:i0 + 1500] += lp(noise[i0:i0 + 1500], 500) * np.exp(-np.arange(1500) / 300) * 0.5; x += np.pi / rate
# music bed: drone + tension pulse + relief chord
def tone(fq, amp): return np.sin(2 * np.pi * fq * tt) * amp
drone = tone(55, 0.05) + tone(82.41, 0.03) + tone(110, 0.02) * (0.6 + 0.4 * np.sin(2 * np.pi * 0.1 * tt))
m_rel = np.clip((tt - tRelief) / 1.5, 0, 1).astype(np.float32)
m_t = mask(TENSE, 0.3) * (1 - m_rel)
pulse_env = np.exp(-((tt % 0.5) * 9))
pulse = np.sin(2 * np.pi * 55 * tt) * pulse_env * 0.16 + hp(lp(noise, 4000), 2000) * (np.exp(-((tt % 0.25) * 40))) * 0.03
riseF = 220 * 2 ** (np.clip((tt - tLaunch) / 30, 0, 1) * 0.5)
strings = np.sin(2 * np.pi * np.cumsum(riseF) / SR) * 0.018 + np.sin(2 * np.pi * np.cumsum(riseF * 1.189) / SR) * 0.012
relief = (tone(110, 0.035) + tone(138.59, 0.03) + tone(164.81, 0.028) + tone(220, 0.02) + tone(277.18, 0.012)) * (0.7 + 0.3 * np.sin(2 * np.pi * 0.25 * tt))
calm = (tone(146.83, 0.014) + tone(174.61, 0.012) + tone(220, 0.01)) * (0.5 + 0.5 * np.sin(2 * np.pi * 0.2 * tt)) * mask(CALM, 0.4)
mus = drone * (1 - 0.4 * m_rel) + (pulse + strings) * m_t + relief * m_rel + calm
fade = np.minimum(1, np.minimum(tt / 0.05 + 0.0, (TOTAL - tt) / 1.5)).astype(np.float32)
env = lp(np.abs(voice), 8); env = env / (env.max() + 1e-9)
duck = 1 - 0.55 * np.clip(env * 3, 0, 1)
mix = voice * 1.0 + (sfx * 0.9 + mus * 1.1) * duck
mix *= fade
mix = mix / (np.abs(mix).max() + 1e-9) * 0.9
import wave
with wave.open('mix.wav', 'wb') as w:
    w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((mix * 32767).astype(np.int16).tobytes())
subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', 'mix.wav', '-af', 'loudnorm=I=-14:TP=-1.5,aresample=44100', '-ac', '2', '-c:a', 'aac', '-b:a', '192k', 'mix.m4a'], check=True)
if len(sys.argv) > 1 and sys.argv[1] == 'audio': print('audio ok'); sys.exit()

inject = f"window.SHOTS={json.dumps(shots)};window.WORDS={json.dumps(words)};window.TOTAL={TOTAL};"
h = functools.partial(http.server.SimpleHTTPRequestHandler, directory='/home/claude'); h.log_message = lambda *a: None
srv = http.server.ThreadingHTTPServer(('127.0.0.1', 8767), h); threading.Thread(target=srv.serve_forever, daemon=True).start()
from playwright.sync_api import sync_playwright
mode = sys.argv[1]
with sync_playwright() as p:
    b = p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'])
    pg = b.new_page(viewport={'width': 1080, 'height': 1920})
    pg.on('console', lambda m: print('console:', m.text) if m.type in ('error', 'warning') else None)
    pg.on('pageerror', lambda e: print('pageerror:', e))
    pg.add_init_script(inject)
    pg.goto('http://127.0.0.1:8767/film2/film.html'); pg.wait_for_function('window.FILM_READY===true', timeout=90000); pg.evaluate('document.fonts.ready')
    if mode == 'stills':
        ts = [float(x) for x in sys.argv[2].split(',')] if len(sys.argv) > 2 else [s['start'] + s['dur'] * 0.6 for s in shots]
        for j, tt_ in enumerate(ts):
            pg.evaluate(f'frame({tt_})'); pg.screenshot(path=f'st_{j}.jpg', type='jpeg', quality=80)
        from PIL import Image
        ims = [Image.open(f'st_{j}.jpg').resize((270, 480)) for j in range(len(ts))]
        cols = 6; rows = (len(ims) + cols - 1) // cols
        c = Image.new('RGB', (275 * cols, 485 * rows), 'white')
        for j, im in enumerate(ims): c.paste(im, ((j % cols) * 275, (j // cols) * 485))
        c.save('stills.jpg'); print('times', [round(x, 2) for x in ts])
    elif mode == 'dbg':
        pg.evaluate(f'frame({sys.argv[2]})'); import base64
        d=pg.evaluate("FILM.MAP.c.toDataURL('image/png')"); open('map.png','wb').write(base64.b64decode(d.split(',')[1]))
    elif mode == 'cover':
        pg.evaluate('frame(0.0)'); pg.screenshot(path='futurefeed-film2-cover.jpg', type='jpeg', quality=92)
    else:
        ff = subprocess.Popen(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', '30', '-c:v', 'mjpeg', '-i', '-', '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '18', '-pix_fmt', 'yuv420p', '-r', '30', 'v.mp4'], stdin=subprocess.PIPE)
        Nf = round(TOTAL * 30)
        for k in range(Nf):
            pg.evaluate(f'frame({k / 30})'); ff.stdin.write(pg.screenshot(type='jpeg', quality=90))
            if k % 300 == 0: print('frame', k, '/', Nf, flush=True)
        ff.stdin.close(); assert ff.wait() == 0
        subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', 'v.mp4', '-i', 'mix.m4a', '-map', '0:v', '-map', '1:a', '-c:v', 'copy', '-c:a', 'copy', '-shortest', '-movflags', '+faststart', 'film.tmp.mp4'], check=True)
        os.replace('film.tmp.mp4', 'futurefeed-film2.mp4')
    b.close()
srv.shutdown(); print('ok', TOTAL)
