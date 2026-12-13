import json, subprocess, sys, os, re, http.server, threading, functools
import numpy as np
from scipy.signal import lfilter
os.chdir('/home/claude/film5')
open('film.js', 'w').write(open('common.js').read().replace('#3 — "One number blew up this rocket" (Ariane 5 flight 501, 4 June 1996).', '#5 — "One server. $460 million. 45 minutes." (Knight Capital, 1 Aug 2012).') + open('sets.js').read() + open('shots.js').read())
tm = json.load(open('timing.json'))
GAP, LEAD = 0.32, 0.25
alnum = lambda s: re.sub(r'[^0-9a-z]', '', s.lower())
shots, words, starts, t = [], [], [], LEAD
for i, s in enumerate(tm):
    starts.append(t)
    w_end = s['words'][-1][0] + s['words'][-1][1]
    dur = w_end + GAP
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
TOTAL = round(t + 0.6, 2)
shots[-1]['dur'] = round(TOTAL - shots[-1]['start'], 3)
cid, n_in = 0, 0
for w in words:
    if n_in == 3: cid += 1; n_in = 0
    w.append(cid); n_in += 1
    if w[2][-1] in '.?!:': cid += 1; n_in = 0
    elif w[2][-1] == ',' and n_in >= 2: cid += 1; n_in = 0
print('shots', len(shots), 'total', TOTAL, 'avg shot', round(TOTAL / len(shots), 2), 'longest', max((s['dur'], s['shot']) for s in shots), 'shortest', min((s['dur'], s['shot']) for s in shots))

# ---------------- audio ----------------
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
rng = np.random.default_rng(11); noise = rng.standard_normal(N).astype(np.float32)
def lp(x, fc): a = np.exp(-2 * np.pi * fc / SR); return lfilter([1 - a], [1, -a], x).astype(np.float32)
def hp(x, fc): return x - lp(x, fc)
sfx = np.zeros(N, np.float32); mus = np.zeros(N, np.float32)
def add(t0, x, vol=1.0):
    a = int(t0 * SR)
    if a < 0: x = x[-a:]; a = 0
    e = min(N, a + len(x)); sfx[a:e] += x[:e - a] * vol
def boom(t0, vol=0.6, f0=42, L=2.2):
    x = np.arange(int(L * SR)) / SR; n = noise[:len(x)]
    y = np.sin(2 * np.pi * (f0 + 40 * np.exp(-x * 6)) * x) * np.exp(-x * 2.2) + lp(n, 300) * np.exp(-x * 1.6) * 2.2 + hp(n, 2000) * np.exp(-x * 9) * 0.4
    add(t0, y, vol)
def whoosh(t0, dur=0.45, vol=0.2):
    L = int(dur * SR); env = np.sin(np.linspace(0, np.pi, L)) ** 2; a = int(max(0, t0 - dur * 0.7) * SR)
    add(a / SR, hp(lp(noise[a:a + L], 2500), 300) * env, vol)
def beep(t0, f=880, d=0.12, vol=0.08, sq=False):
    x = np.arange(int(d * SR)) / SR; y = np.sin(2 * np.pi * f * x); y = np.sign(y) if sq else y
    add(t0, y * np.minimum(1, (len(x) - np.arange(len(x))) / 300) * np.minimum(1, np.arange(len(x)) / 60), vol)
def buzz(t0, d=0.5, vol=0.08): x = np.arange(int(d * SR)) / SR; add(t0, np.sign(np.sin(2 * np.pi * 110 * x)) * (np.sin(2 * np.pi * 8 * x) > 0) * np.exp(-x * 1.5), vol)
# whooshes on set changes
setof = json.load(open('sets.json'))
for i in range(1, len(shots)):
    if setof.get(shots[i]['shot']) != setof.get(shots[i - 1]['shot']): whoosh(shots[i]['start'], vol=0.16)
def alarm(a, b, f1=880, f2=660, vol=0.05):
    x = a
    while x < b: beep(x, f1, 0.18, vol, True); beep(x + 0.25, f2, 0.18, vol, True); x += 0.6
# ---- film5 sound design ----
def alarm(a, b, f1=880, f2=660, vol=0.05):
    x = a
    while x < b: beep(x, f1, 0.18, vol, True); beep(x + 0.25, f2, 0.18, vol, True); x += 0.6
def groan(t0, d=0.9, vol=0.12, f0=110):
    L = int(d * SR); x = np.arange(L) / SR; f = f0 * (1 + 0.15 * np.sin(2 * np.pi * 5 * x)) * np.exp(-x * 0.5)
    y = np.sign(np.sin(2 * np.pi * np.cumsum(f) / SR)) * 0.5 + np.sin(2 * np.pi * np.cumsum(f * 2) / SR) * 0.5
    add(t0, lp(y.astype(np.float32), 900) * np.sin(np.pi * x / d), vol)
def click(t0, vol=0.4): add(t0, hp(noise[:700], 2500) * np.exp(-np.arange(700) / 70), vol)
def bell(t0, vol=0.12):
    L = int(2.5 * SR); x = np.arange(L) / SR; y = sum(np.sin(2 * np.pi * f * x) * a * np.exp(-x * d) for f, a, d in [(523, 1, 1.2), (1046, 0.5, 2), (1567, 0.3, 3), (659, 0.4, 1.5)])
    add(t0, y.astype(np.float32), vol)
def pop(t0, vol=0.06, f=600): L = int(0.08 * SR); x = np.arange(L) / SR; add(t0, np.sin(2 * np.pi * np.cumsum(f + 900 * x / 0.08) / SR) * np.exp(-x * 40), vol)
# cold open: hit + alarm on the red floor
boom(0.0, 0.5, 50, 1.4); alarm(0.05, S0('counterHook') + SD('counterHook'), 988, 740, 0.04)
for a, b in seg('counterHook'):
    x = a
    while x < b: click(x, 0.15); x += 0.05
# trading floor ambience: phones, murmur, typing
floorM = mask([n for n, v in setof.items() if v == 'floor'], 0.2)
sfx += lp(hp(noise, 250), 1500) * 0.06 * floorM
crashM = mask(['floorRed', 'counterHook', 'tickers', 'money', 'counter', 'endLoop'], 0.2)
sfx += hp(lp(noise, 3000), 500) * (0.6 + 0.4 * np.abs(np.sin(2 * np.pi * 4 * tt))) * crashM * 0.08
for n in ['floorWide', 'ignore']:
    for a, b in seg(n):
        x = a + 0.05
        while x < b: click(x, 0.08); x += 0.06 + rng.random() * 0.1
for a, b in seg('floorWide'):
    for k in range(2): beep(a + 0.4 + k * 1.1, 1200, 0.06, 0.03); beep(a + 0.47 + k * 1.1, 1500, 0.06, 0.03)
alarm(S0('tickers') + SD('tickers') * 0.3, S0('tickers') + SD('tickers'), 988, 740, 0.04); alarm(S0('endLoop'), S0('endLoop') + SD('endLoop'), 988, 740, 0.035)
# server room hum + fan noise
srvM = mask([n for n, v in setof.items() if v == 'servers'], 0.2)
sfx += (lp(noise, 400) * 0.12 + np.sin(2 * np.pi * 60 * tt) * 0.02 + np.sin(2 * np.pi * 120 * tt) * 0.012) * srvM
for a, b in seg('rackHook'): alarm(a + 0.1, b, 880, 660, 0.035)
for a, b in seg('techWalk') + seg('skipped') + seg('engineers'):
    x = a; st_ = 0.22 if (a, b) in seg('engineers') else 0.36
    while x < b: add(x, lp(noise[:2500], 900) * np.exp(-np.arange(2500) / 300), 0.22); x += st_
a, b = seg('install')[0]
for i in range(7): beep(a + (b - a) * (0.1 + i * 0.12), 1046 + i * 60, 0.08, 0.05)
a, b = seg('skipped')[0]; beep(a + (b - a) * 0.3, 330, 0.25, 0.05, True)
a, b = seg('pull')[0]
for i in range(7): add(a + (b - a) * (0.15 + i * 0.1), lp(noise[:5000], 300) * np.exp(-np.arange(5000) / 600), 0.4); beep(a + (b - a) * (0.15 + i * 0.1), 220, 0.12, 0.04)
a, b = seg('worse')[0]; alarm(a + (b - a) * 0.2, b, 988, 740, 0.06); boom(a + (b - a) * 0.2, 0.35, 45, 1.2)
# code void: low drone, snoring, switch clunk, wake-up blast, cube pops
voidM = mask([n for n, v in setof.items() if v == 'void'], 0.2)
sfx += (np.sin(2 * np.pi * 45 * tt) * 0.04 + lp(noise, 200) * 0.08) * voidM
for n in ['crate', 'sleep']:
    for a, b in seg(n):
        x = a + 0.1
        while x < b - 0.3: add(x, lp(noise[:int(0.6 * SR)], 250) * np.sin(np.linspace(0, np.pi, int(0.6 * SR))), 0.35); x += 1.1
a, b = seg('switch')[0]; c0 = a + (b - a) * 0.45; add(c0, lp(noise[:6000], 600) * np.exp(-np.arange(6000) / 900), 0.6); click(c0, 0.5); beep(c0 + 0.1, 440, 0.3, 0.05, True)
L = int(0.7 * SR); xx = np.arange(L) / SR; add(a + (b - a) * 0.55, np.sin(2 * np.pi * np.cumsum(300 + 900 * xx) / SR) * np.exp(-xx * 3), 0.05)
a, b = seg('twitch')[0]; groan(a + (b - a) * 0.45, 0.4, 0.07, 90); groan(a + (b - a) * 0.8, 0.3, 0.06, 95)
a, b = seg('wake')[0]; boom(a + (b - a) * 0.28, 0.6, 46, 1.8); groan(a + (b - a) * 0.35, 1.0, 0.14, 100)
for a, b in seg('zombieHook'): groan(a + 0.1, 0.8, 0.1, 105)
for n in ['spray', 'giant']:
    for a, b in seg(n):
        x = a
        while x < b: pop(x, 0.05, 500 + rng.random() * 700); x += 0.09 + rng.random() * 0.06
a, b = seg('giant')[0]; groan(a + 0.2, 1.2, 0.15, 70)
a, b = seg('stops')[0]; L = int(1.4 * SR); xx = np.arange(L) / SR; add(a + 0.05, np.sin(2 * np.pi * np.cumsum(300 * np.exp(-xx * 2) + 30) / SR) * np.exp(-xx * 1.2), 0.12)
for i in range(10): add(a + (b - a) * (0.3 + rng.random() * 0.6), lp(noise[:3000], 700) * np.exp(-np.arange(3000) / 400), 0.25)
# inbox pings, clock + opening bell, cash, counter ticks
a, b = seg('inbox')[0]
for i in range(14): beep(a + (b - a) * i / 14, 1568, 0.05, 0.04); beep(a + (b - a) * i / 14 + 0.05, 2093, 0.05, 0.03)
a, b = seg('ignore')[0]; [beep(a + 0.3 + i * 0.5, 1568, 0.05, 0.025) for i in range(int((b - a) / 0.5))]
a, b = seg('clock')[0]
for i in range(int((b - a) * 2)): click(a + i * 0.5, 0.2)
bell(a + (b - a) * 0.35, 0.16); bell(a + (b - a) * 0.35 + 0.6, 0.12)
sfx += hp(lp(noise, 2500), 150) * 0.06 * mask(['exterior', 'clock', 'investors', 'sold'], 0.3)
for a, b in seg('money'):
    x = a
    while x < b: add(x, hp(noise[int(x * 997) % 20000:][:1800], 1500) * np.exp(-np.arange(1800) / 400), 0.15); x += 0.06
for a, b in seg('counter'):
    x = a
    while x < b: click(x, 0.12); x += 0.08
a, b = seg('pile')[0]
for i in range(16): add(a + (b - a) * (0.05 + i * 0.04), lp(noise[:4000], 400) * np.exp(-np.arange(4000) / 500), 0.25)
a, b = seg('sell')[0]
for i in range(8): whoosh(a + (b - a) * (0.2 + i * 0.09), 0.3, 0.08)
a, b = seg('chart')[0]; L = int((b - a) * SR); xx = np.arange(L) / SR; add(a, np.sin(2 * np.pi * np.cumsum(700 - 450 * xx / xx[-1]) / SR) * 0.6 * np.minimum(1, xx * 4), 0.05)
a, b = seg('sold')[0]; boom(a + (b - a) * 0.45, 0.5, 55, 1.0)
a, b = seg('blame')[0]; add(a + 0.05, lp(noise[:9000], 500) * np.exp(-np.arange(9000) / 1500), 0.4); add(a + (b - a) * 0.5, lp(noise[:9000], 500) * np.exp(-np.arange(9000) / 1500), 0.4)
# music: tense pulse; drops to drone after the zombie stops; sad pad for the lone server; tension returns on the loop shot
def tone(fq, amp): return np.sin(2 * np.pi * fq * tt) * amp
t_stop = S0('stops') + SD('stops') * 0.3; t_sad = S0('lone')
ph = (tt / 0.4) % 1
bass = np.sin(2 * np.pi * 49 * tt) * np.exp(-ph * 8) * 0.16
hat = hp(lp(noise, 6000), 3000) * np.exp(-((ph * 2) % 1) * 40) * 0.03
arp_f = np.array([196, 233.08, 293.66, 233.08])[(np.floor(tt / 0.2) % 4).astype(int)]
arp = np.sin(2 * np.pi * np.cumsum(arp_f) / SR) * np.exp(-((tt / 0.2) % 1) * 5) * 0.025
calm = mask(['exterior', 'floorWide', 'techWalk', 'install', 'skipped', 'crate', 'sleep'], 0.6)
m_ten = np.clip((t_stop - tt) / 0.5, 0, 1) * (1 - 0.6 * calm)
drone = (tone(49, 0.05) + tone(73.4, 0.026)) * (0.6 + 0.4 * np.sin(2 * np.pi * 0.1 * tt))
sad = (tone(116.5, 0.03) + tone(146.8, 0.024) + tone(174.6, 0.022) + tone(233.1, 0.014)) * (0.75 + 0.25 * np.sin(2 * np.pi * 0.25 * tt)) * np.clip((tt - t_sad) / 1.0, 0, 1)
m_end = mask(['endLoop'], 0.4)
mus = drone + (bass + hat + arp) * m_ten + sad * (1 - m_end) + (bass + arp + hat) * m_end
fade = np.minimum(1, np.minimum(tt / 0.02, (TOTAL - tt) / 1.5)).astype(np.float32)
env = lp(np.abs(voice), 8); env = env / (env.max() + 1e-9)
duck = 1 - 0.6 * np.clip(env * 3, 0, 1)
mix = voice * 1.25 + (sfx * 0.85 + mus * 1.1) * duck
mix *= fade; mix = mix / (np.abs(mix).max() + 1e-9) * 0.9
import wave
with wave.open('mix.wav', 'wb') as w:
    w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((mix * 32767).astype(np.int16).tobytes())
# two-pass loudnorm so the result really lands on -14 LUFS
meas = subprocess.run(['ffmpeg', '-hide_banner', '-i', 'mix.wav', '-af', 'loudnorm=I=-13.4:TP=-1.5:LRA=11:print_format=json', '-f', 'null', '-'], capture_output=True, text=True).stderr
J = json.loads(meas[meas.rindex('{'):meas.rindex('}') + 1])
af = f"loudnorm=I=-13.4:TP=-1.5:LRA=11:measured_I={J['input_i']}:measured_TP={J['input_tp']}:measured_LRA={J['input_lra']}:measured_thresh={J['input_thresh']}:offset={J['target_offset']}:linear=true,aresample=44100"
subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', 'mix.wav', '-af', af, '-ac', '2', '-c:a', 'aac', '-b:a', '192k', 'mix.m4a'], check=True)
if len(sys.argv) > 1 and sys.argv[1] == 'audio': print('audio ok'); sys.exit()

inject = f"window.SHOTS={json.dumps(shots)};window.WORDS={json.dumps(words)};window.TOTAL={TOTAL};"
h = functools.partial(http.server.SimpleHTTPRequestHandler, directory='/home/claude'); h.log_message = lambda *a: None
srv = http.server.ThreadingHTTPServer(('127.0.0.1', 8768), h); threading.Thread(target=srv.serve_forever, daemon=True).start()
from playwright.sync_api import sync_playwright
mode = sys.argv[1]
with sync_playwright() as p:
    b = p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'])
    pg = b.new_page(viewport={'width': 1080, 'height': 1920})
    pg.on('console', lambda m: print('console:', m.text) if m.type in ('error', 'warning') else None)
    pg.on('pageerror', lambda e: print('pageerror:', e))
    pg.add_init_script(inject)
    pg.goto('http://127.0.0.1:8768/film5/film.html'); pg.wait_for_function('window.FILM_READY===true', timeout=120000); pg.evaluate('document.fonts.ready')
    if mode == 'stills':
        if len(sys.argv) > 2 and sys.argv[2][0].isalpha(): ts = [s['start'] + s['dur'] * 0.6 for s in shots if s['shot'] in sys.argv[2].split(',')]
        else: ts = [float(x) for x in sys.argv[2].split(',')] if len(sys.argv) > 2 else [s['start'] + s['dur'] * 0.6 for s in shots]
        for j, tt_ in enumerate(ts):
            pg.evaluate(f'frame({tt_})'); pg.screenshot(path=f'st_{j}.jpg', type='jpeg', quality=80)
        from PIL import Image
        ims = [Image.open(f'st_{j}.jpg').resize((270, 480)) for j in range(len(ts))]
        cols = 6; rows = (len(ims) + cols - 1) // cols
        c = Image.new('RGB', (275 * cols, 485 * rows), 'white')
        for j, im in enumerate(ims): c.paste(im, ((j % cols) * 275, (j // cols) * 485))
        c.save('stills.jpg'); print('times', [round(x, 2) for x in ts])
    elif mode == 'cover':
        pg.evaluate('frame(0.0)'); pg.screenshot(path='futurefeed-film5-cover.jpg', type='jpeg', quality=92)
    else:
        ff = subprocess.Popen(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', '30', '-c:v', 'mjpeg', '-i', '-', '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '18', '-pix_fmt', 'yuv420p', '-r', '30', 'v.mp4'], stdin=subprocess.PIPE)
        Nf = round(TOTAL * 30)
        for k in range(Nf):
            pg.evaluate(f'frame({k / 30})'); ff.stdin.write(pg.screenshot(type='jpeg', quality=90))
            if k % 300 == 0: print('frame', k, '/', Nf, flush=True)
        ff.stdin.close(); assert ff.wait() == 0
        subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', 'v.mp4', '-i', 'mix.m4a', '-map', '0:v', '-map', '1:a', '-c:v', 'copy', '-c:a', 'copy', '-shortest', '-movflags', '+faststart', 'film.tmp.mp4'], check=True)
        os.replace('film.tmp.mp4', 'futurefeed-film5.mp4')
    b.close()
srv.shutdown(); print('ok', TOTAL)
