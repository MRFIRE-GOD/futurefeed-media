import json, subprocess, sys, os, re, http.server, threading, functools
import numpy as np
from scipy.signal import lfilter
os.chdir('/home/claude/film6')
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
# ---- film6 sound design ----
def click(t0, vol=0.4): add(t0, hp(noise[:700], 2500) * np.exp(-np.arange(700) / 70), vol)
def thud(t0, vol=0.5, L=5000, fc=400): add(t0, lp(noise[:L], fc) * np.exp(-np.arange(L) / (L / 6)), vol)
def squish(t0, vol=0.08, f=300):
    L = int(0.12 * SR); x = np.arange(L) / SR; add(t0, np.sin(2 * np.pi * np.cumsum(f + 600 * np.sin(np.pi * x / 0.12)) / SR) * np.sin(np.pi * x / 0.12), vol)
def tone(fq, amp): return np.sin(2 * np.pi * fq * tt) * amp
def keys(a, b, vol=0.12):
    x = a + 0.03
    while x < b: click(x, vol * (0.6 + rng.random() * 0.5)); x += 0.07 + rng.random() * 0.09
# cold open: hit + error beeps over the red wall, worms squirm
boom(0.0, 0.55, 48, 1.6)
for a, b in seg('hookMap') + seg('hookFreeze'):
    x = a + 0.2
    while x < b: beep(x, 1200 if int(x * 5) % 2 else 900, 0.07, 0.03, True); x += 0.35
    x = a
    while x < b: squish(x, 0.05, 250 + rng.random() * 300); x += 0.15 + rng.random() * 0.1
# network hum
netM = mask([n for n, v in setof.items() if v == 'net'], 0.2)
sfx += (lp(noise, 300) * 0.05 + np.sin(2 * np.pi * 55 * tt) * 0.02) * netM
# campus wind / snow; day birds
campM = mask(['campus'], 0.3); sfx += hp(lp(noise, 900), 150) * 0.07 * campM
for a, b in seg('campus'):
    x = a
    while x < b: add(x, lp(noise[int(x * 1000) % 30000:][:1800], 600) * np.exp(-np.arange(1800) / 500), 0.12); x += 0.42
dayM = mask(['service', 'mitToday'], 0.3); sfx += hp(lp(noise, 2500), 200) * 0.04 * dayM
for a, b in seg('mitToday') + seg('service'):
    for i in range(3): beep(a + 0.3 + i * 0.7 + rng.random() * 0.2, 2600 + rng.random() * 600, 0.05, 0.02); beep(a + 0.36 + i * 0.7, 3100, 0.04, 0.015)
for a, b in seg('service'):
    x = a
    while x < b: add(x, hp(lp(noise[int(x * 777) % 20000:][:int(0.25 * SR)], 4000), 800) * np.sin(np.linspace(0, np.pi, int(0.25 * SR))), 0.15); x += 0.63
# dorm: keyboard, hum of the CRT
dormM = mask([n for n, v in setof.items() if v == 'dorm'], 0.2); sfx += np.sin(2 * np.pi * 15700 / 4 * tt) * 0.002 * dormM + lp(noise, 200) * 0.03 * dormM
for n in ['dorm', 'typing', 'sendFix']:
    for a, b in seg(n): keys(a, b if n != 'sendFix' else a + (b - a) * 0.55)
a, b = seg('typing')[0]; beep(a + (b - a) * 0.7, 1046, 0.1, 0.04)
a, b = seg('sendFix')[0]; whoosh(a + (b - a) * 0.6, 0.5, 0.25)
for a, b in seg('morrisPanic'): beep(a + 0.1, 220, 0.4, 0.05, True); add(a + 0.15, hp(noise[:int(0.5 * SR)], 3000) * np.exp(-np.arange(int(0.5 * SR)) / 4000), 0.1)
# machine room: fans, tape reels, alarm
macM = mask([n for n, v in setof.items() if v == 'machine'], 0.2)
sfx += (lp(noise, 500) * 0.1 + np.sin(2 * np.pi * 60 * tt) * 0.02) * macM
for a, b in seg('mitRoom'):
    x = a
    while x < b: click(x, 0.05); x += 0.12
a, b = seg('launch')[0]
for i in range(6): squish(a + (b - a) * (0.2 + i * 0.1), 0.09, 200 + i * 60)
beep(a + 0.1, 880, 0.15, 0.04)
a, b = seg('labSlow')[0]
x = a
while x < b: click(x, 0.12); x += 0.2 + (x - a) * 0.4
a, b = seg('frozen')[0]; beep(a + 0.1, 330, 0.9, 0.06, True)
for i in range(3): thud(a + (b - a) * (0.2 + i * 0.25), 0.4, 4000, 300)
def alarm(a, b, f1=880, f2=660, vol=0.05):
    x = a
    while x < b: beep(x, f1, 0.18, vol, True); beep(x + 0.25, f2, 0.18, vol, True); x += 0.6
for n in ['labPanic', 'cable', 'unplug']:
    for a, b in seg(n): alarm(a, b, 988, 740, 0.04)
for a, b in seg('labPanic'):
    x = a
    while x < b: add(x, lp(noise[:2500], 900) * np.exp(-np.arange(2500) / 300), 0.22); x += 0.17
a, b = seg('unplug')[0]; c0 = a + (b - a) * 0.3; thud(c0, 0.7, 6000, 700); click(c0, 0.6)
for i in range(14): click(c0 + rng.random() * 0.6, 0.25)
L = int(1.0 * SR); xx = np.arange(L) / SR; add(c0 + 0.05, np.sin(2 * np.pi * np.cumsum(220 * np.exp(-xx * 2) + 20) / SR) * np.exp(-xx * 1.5), 0.1)
# worm close-ups: hatch, knock, dice, pile
a, b = seg('wormBorn')[0]
for i in range(6): click(a + (b - a) * (0.15 + i * 0.045), 0.2)
thud(a + (b - a) * 0.42, 0.3, 3000, 1200); squish(a + (b - a) * 0.5, 0.12, 300)
a, b = seg('knock')[0]; x = a + (b - a) * 0.2
while x < a + (b - a) * 0.55: thud(x, 0.55, 2500, 500); x += 2 * np.pi / 14
beep(a + (b - a) * 0.52, 523, 0.12, 0.05); beep(a + (b - a) * 0.56, 659, 0.12, 0.05)
for n in ['rule', 'coin']:
    a, b = seg(n)[0]; x = a; step = 1 / 9
    while x < (b if n == 'rule' else a + (b - a) * 0.42): click(x, 0.25); x += step; step *= (1.0 if n == 'rule' else 1.12)
a, b = seg('coin')[0]; boom(a + (b - a) * 0.42, 0.45, 55, 1.0); beep(a + (b - a) * 0.43, 988, 0.3, 0.05, True)
for n in ['copies', 'mapSpread', 'jam', 'stuck', 'mapFull', 'endLoop']:
    for a, b in seg(n):
        x = a
        while x < b: squish(x, 0.05, 220 + rng.random() * 400); x += 0.11 + rng.random() * 0.08
a, b = seg('stuck')[0]; beep(a + (b - a) * 0.4, 196, 0.5, 0.05, True)
for a, b in seg('counter'):
    x = a
    while x < b: click(x, 0.1); x += 0.06
# court: gavel bang, murmur
courtM = mask([n for n, v in setof.items() if v == 'court'], 0.3); sfx += lp(hp(noise, 200), 900) * 0.04 * courtM
a, b = seg('gavel')[0]; g0 = a + (b - a) * 0.42; thud(g0, 0.9, 3500, 1500); click(g0, 0.7); boom(g0, 0.25, 60, 0.8)
a, b = seg('sentence')[0]; beep(a + (b - a) * 0.25, 784, 0.2, 0.04); beep(a + (b - a) * 0.3, 1046, 0.3, 0.04)
a, b = seg('probation')[0]; thud(a + 0.05, 0.3, 2500, 800); thud(a + (b - a) * 0.36, 0.3, 2500, 800)
# lecture: chalk taps, then the question
for a, b in seg('professor'):
    x = a + 0.2
    while x < b: click(x, 0.15); x += 0.33
a, b = seg('question')[0]; thud(a + 0.05, 0.4, 4000, 300)
# music: tense pulse; light/nostalgic during the setup; heavy after the freeze; sparse during the court; twist sting for MIT
ph = (tt / 0.45) % 1
bass = np.sin(2 * np.pi * 55 * tt) * np.exp(-ph * 8) * 0.16
hat = hp(lp(noise, 6000), 3000) * np.exp(-((ph * 2) % 1) * 40) * 0.03
arp_f = np.array([220, 261.63, 329.63, 261.63])[(np.floor(tt / 0.225) % 4).astype(int)]
arp = np.sin(2 * np.pi * np.cumsum(arp_f) / SR) * np.exp(-((tt / 0.225) % 1) * 5) * 0.025
calm = mask(['campus', 'dorm', 'typing', 'wormBorn', 'mitRoom'], 0.6)
courtq = mask(['court', 'gavel', 'sentence', 'probation', 'service'], 0.6)
twist = mask(['mitToday', 'professor'], 0.4)
drone = (tone(55, 0.05) + tone(82.4, 0.026)) * (0.6 + 0.4 * np.sin(2 * np.pi * 0.1 * tt))
music_box = sum(np.sin(2 * np.pi * f * tt) * np.exp(-((tt / 0.45 + i * 0.25) % 1) * 6) for i, f in enumerate([659.3, 523.3, 440, 523.3])) * 0.012
mus = drone + (bass + hat + arp) * (1 - 0.7 * calm) * (1 - 0.6 * courtq) * (1 - twist) + music_box * calm + (tone(110, 0.03) + tone(164.8, 0.02) + tone(220, 0.015)) * twist
fade = np.minimum(1, np.minimum(tt / 0.02, (TOTAL - tt) / 1.5)).astype(np.float32)
env = lp(np.abs(voice), 8); env = env / (env.max() + 1e-9)
duck = 1 - 0.6 * np.clip(env * 3, 0, 1)
mix = voice * 1.25 + (sfx * 0.85 + mus * 1.1) * duck
mix *= fade; mix = mix / (np.abs(mix).max() + 1e-9) * 0.9
import wave
with wave.open('mix.wav', 'wb') as w:
    w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((mix * 32767).astype(np.int16).tobytes())
# two-pass loudnorm so the result really lands on -14 LUFS
meas = subprocess.run(['ffmpeg', '-hide_banner', '-i', 'mix.wav', '-af', 'loudnorm=I=-12.8:TP=-1.5:LRA=11:print_format=json', '-f', 'null', '-'], capture_output=True, text=True).stderr
J = json.loads(meas[meas.rindex('{'):meas.rindex('}') + 1])
af = f"loudnorm=I=-12.8:TP=-1.5:LRA=11:measured_I={J['input_i']}:measured_TP={J['input_tp']}:measured_LRA={J['input_lra']}:measured_thresh={J['input_thresh']}:offset={J['target_offset']}:linear=true,aresample=44100"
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
    pg.goto('http://127.0.0.1:8768/film6/film.html'); pg.wait_for_function('window.FILM_READY===true', timeout=120000); pg.evaluate('document.fonts.ready')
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
        pg.evaluate('frame(0.0)'); pg.screenshot(path='futurefeed-film6-cover.jpg', type='jpeg', quality=92)
    else:
        ff = subprocess.Popen(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', '30', '-c:v', 'mjpeg', '-i', '-', '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '18', '-pix_fmt', 'yuv420p', '-r', '30', 'v.mp4'], stdin=subprocess.PIPE)
        Nf = round(TOTAL * 30)
        for k in range(Nf):
            pg.evaluate(f'frame({k / 30})'); ff.stdin.write(pg.screenshot(type='jpeg', quality=90))
            if k % 300 == 0: print('frame', k, '/', Nf, flush=True)
        ff.stdin.close(); assert ff.wait() == 0
        subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', 'v.mp4', '-i', 'mix.m4a', '-map', '0:v', '-map', '1:a', '-c:v', 'copy', '-c:a', 'copy', '-shortest', '-movflags', '+faststart', 'film.tmp.mp4'], check=True)
        os.replace('film.tmp.mp4', 'futurefeed-film6.mp4')
    b.close()
srv.shutdown(); print('ok', TOTAL)
