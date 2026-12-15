import json, subprocess, sys, os, re, http.server, threading, functools
import numpy as np
from scipy.signal import lfilter
os.chdir('/home/claude/film7')
open('film.js', 'w').write(open('common.js').read().replace('#3 — "One number blew up this rocket" (Ariane 5 flight 501, 4 June 1996).', '#7 — "Two pizzas. Over one billion dollars." (Bitcoin Pizza Day, 22 May 2010).') + open('sets.js').read() + open('shots.js').read())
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
# ---- film7 sound design ----
def click(t0, vol=0.4): add(t0, hp(noise[:700], 2500) * np.exp(-np.arange(700) / 70), vol)
def thud(t0, vol=0.5, L=5000, fc=400): add(t0, lp(noise[:L], fc) * np.exp(-np.arange(L) / (L / 6)), vol)
def tone(fq, amp): return np.sin(2 * np.pi * fq * tt) * amp
def ding(t0, f=1568, vol=0.06, d=0.6):
    x = np.arange(int(d * SR)) / SR; add(t0, (np.sin(2 * np.pi * f * x) + 0.4 * np.sin(2 * np.pi * f * 2.01 * x)) * np.exp(-x * 7), vol)
def coinclink(t0, vol=0.08):
    for j, f in enumerate([2093, 2637, 3136]): ding(t0 + j * 0.015, f * (0.97 + rng.random() * 0.06), vol * (1 - j * 0.25), 0.35)
def keys(a, b, vol=0.12):
    x = a + 0.03
    while x < b: click(x, vol * (0.6 + rng.random() * 0.5)); x += 0.07 + rng.random() * 0.09
def riser(a, b, f0=200, f1=1600, vol=0.05):
    L = int((b - a) * SR); x = np.arange(L) / L; f = f0 * (f1 / f0) ** x; add(a, np.sin(2 * np.pi * np.cumsum(f) / SR) * x * x, vol); add(a, hp(noise[:L], 1500) * x ** 3, vol * 0.8)
# cold open: impact + coin cascade over the pizzas
boom(0.0, 0.5, 50, 1.4)
for a, b in seg('hookBoxes') + seg('hookCoins') + seg('vaultReveal') + seg('endLoop'):
    x = a + 0.05
    while x < b: coinclink(x, 0.05 + rng.random() * 0.04); x += 0.09 + rng.random() * 0.12
vaultM = mask([n for n, v in setof.items() if v == 'vault'], 0.3); sfx += lp(noise, 180) * 0.03 * vaultM
# street: evening crickets + birds, car engine, footsteps, door, doorbell
stM = mask([n for n, v in setof.items() if v == 'street'], 0.3)
sfx += hp(noise, 4000) * (np.sin(2 * np.pi * 14 * tt) > 0.3) * 0.012 * stM
for a, b in seg('florida') + seg('house'):
    for i in range(3): ding(a + 0.3 + i * 0.6 + rng.random() * 0.2, 2800 + rng.random() * 500, 0.02, 0.12)
a, b = seg('drive')[0]; L = int((b - a) * SR); xx = np.arange(L) / SR
eng = np.sign(np.sin(2 * np.pi * np.cumsum(45 + 25 * np.minimum(1, xx / (b - a) * 1.3)) / SR)) * 0.5 + lp(noise[:L], 300) * 2
add(a, lp(eng, 700) * np.minimum(1, xx * 3) * np.minimum(1, (b - a - xx) * 4 + 0.3), 0.09)
add(a + (b - a) * 0.8, lp(noise[:int(0.4 * SR)], 900) * np.exp(-np.arange(int(0.4 * SR)) / 4000), 0.1)
a, b = seg('door')[0]
x = a
while x < a + (b - a) * 0.45: thud(x, 0.25, 1800, 700); x += 0.33
ding(a + (b - a) * 0.22, 1319, 0.08, 0.5); ding(a + (b - a) * 0.22 + 0.32, 1047, 0.08, 0.7)
thud(a + (b - a) * 0.3, 0.3, 4000, 500); click(a + (b - a) * 0.3, 0.2)
# office: keys, PC fans, calendar page flips, sad sigh tone
offM = mask([n for n, v in setof.items() if v == 'office'], 0.2); sfx += lp(noise, 600) * 0.035 * offM
for n in ['office', 'typing', 'sad', 'day1']:
    for a, b in seg(n): keys(a, b, 0.1 if n != 'day1' else 0.05)
for a, b in seg('gpu'):
    sfx[int(a * SR):int(b * SR)] += (lp(noise, 1200)[int(a * SR):int(b * SR)] * 0.12)
    x = a + 0.2
    while x < b: coinclink(x, 0.06); x += 0.32
for n in ['day1', 'day2', 'day3']:
    a, b = seg(n)[0]; add(a + 0.05, hp(lp(noise[:int(0.25 * SR)], 5000), 800) * np.sin(np.linspace(0, np.pi, int(0.25 * SR))), 0.25)
    x = a + 0.5
    while x < b: click(x, 0.12); x += 0.5
a, b = seg('sad')[0]; L = int(0.9 * SR); xx = np.arange(L) / SR; add(a + 0.1, np.sin(2 * np.pi * np.cumsum(330 - 120 * xx) / SR) * np.exp(-xx * 2), 0.05)
a, b = seg('eat')[0]
for i in range(4): thud(a + 0.3 + i * 0.6, 0.18, 1500, 1500)
# shop: buzzer "no"
a, b = seg('shopNo')[0]; beep(a + (b - a) * 0.38, 140, 0.45, 0.07, True); coinclink(a + (b - a) * 0.3, 0.06)
# forum: typing on post panels, swoosh of the reply
for n in ['post', 'tooLow']:
    a, b = seg(n)[0]; keys(a, a + (b - a) * 0.8, 0.09)
a, b = seg('tooLow')[0]; beep(a + 0.05, 660, 0.12, 0.04); beep(a + 0.18, 520, 0.16, 0.04)
a, b = seg('coinTiny')[0]; ding(a + 0.1, 1568, 0.05); beep(a + (b - a) * 0.45, 196, 0.35, 0.05, True)
a, b = seg('swap')[0]
for i in range(10): coinclink(a + 0.15 + i * 0.05, 0.05)
thud(a + (b - a) * 0.12, 0.35, 3000, 600); ding(a + (b - a) * 0.45, 2093, 0.07, 0.9)
# teen: phone taps + order chime
a, b = seg('teen')[0]
for i in range(5): click(a + 0.4 + i * 0.18, 0.15)
a, b = seg('order')[0]; click(a + (b - a) * 0.52, 0.4); ding(a + (b - a) * 0.6, 1568, 0.07); ding(a + (b - a) * 0.6 + 0.12, 2093, 0.07)
# chart: rocket roar + riser, fireworks
chM = mask([n for n, v in setof.items() if v == 'chart'], 0.2); sfx += lp(noise, 500) * 0.12 * chM
a0 = seg('chartLow')[0][0]; b0 = seg('chartPeak')[0][0]; riser(a0, b0, 120, 1400, 0.05)
for n in ['chart1', 'chart1000']: a, b = seg(n)[0]; ding(a + (b - a) * 0.75, 1760, 0.07)
a, b = seg('chartPeak')[0]; boom(a, 0.5, 60, 1.5)
for i in range(4):
    t0 = a + 0.25 + i * 0.55; boom(t0 + 0.05, 0.18, 90, 0.6)
    for j in range(8): click(t0 + 0.1 + rng.random() * 0.6, 0.1)
# road: wind + engine hum, a happy honk
rdM = mask(['road1', 'road2'], 0.2); sfx += (hp(lp(noise, 1500), 200) * 0.08 + lp(noise, 150) * 0.1) * rdM
a, b = seg('road2')[0]; beep(a + 0.4, 440, 0.18, 0.05, True); beep(a + 0.62, 440, 0.25, 0.05, True)
# question: two-tone pop for KEEP / EAT
a, b = seg('question')[0]; ding(a + 0.1, 1319, 0.06); ding(a + 0.4, 988, 0.06)
# music: playful pluck groove in C major; tension under "nobody takes it"; big lift under the price rocket; warm pad at the end
bpm = 112; beat = 60 / bpm; ph = (tt / beat) % 1
kick = np.sin(2 * np.pi * (50 + 80 * np.exp(-ph * 20)) * tt) * np.exp(-ph * 9) * 0.16
hat = hp(lp(noise, 7000), 4000) * np.exp(-((tt / (beat / 2)) % 1) * 35) * 0.025
prog = np.array([[261.63, 329.63, 392.0], [220.0, 261.63, 329.63], [174.61, 220.0, 261.63], [196.0, 246.94, 293.66]])
bar = (np.floor(tt / (beat * 4)) % 4).astype(int); step = (np.floor(tt / (beat / 2)) % 3).astype(int)
pf = prog[bar, step]; pluck = np.sin(2 * np.pi * np.cumsum(pf * 2) / SR) * np.exp(-((tt / (beat / 2)) % 1) * 7) * 0.035
bassf = prog[bar, 0] / 4; bass = np.sin(2 * np.pi * np.cumsum(bassf) / SR) * (0.6 + 0.4 * np.exp(-ph * 4)) * 0.07
waitM = mask(['day1', 'day2', 'day3', 'tooLow', 'sad', 'shopNo'], 0.4)
liftM = mask(['chartLow', 'chart1', 'chart1000', 'chartRise', 'chartPeak', 'vaultReveal'], 0.3)
endM = mask(['road1', 'road2', 'laszloNow', 'shrug', 'question', 'endLoop'], 0.5)
clock = np.zeros(N, np.float32)
for a, b in seg('day1') + seg('day2') + seg('day3'):
    x = a
    while x < b: i0 = int(x * SR); L = 900; clock[i0:i0 + L] += hp(noise[i0:i0 + L], 3000) * np.exp(-np.arange(L) / 120); x += 0.5
pad = (tone(261.63, 0.02) + tone(329.63, 0.016) + tone(392.0, 0.014)) * (0.7 + 0.3 * np.sin(2 * np.pi * 0.25 * tt))
lift = (tone(523.25, 0.012) + tone(659.25, 0.01)) * np.sin(2 * np.pi * 8 * tt) ** 2
mus = (kick + hat + pluck + bass) * (1 - 0.75 * waitM) + clock * 0.25 + (kick * 0.6 + lift) * liftM + pad * endM + tone(110, 0.03) * waitM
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
    pg.goto('http://127.0.0.1:8768/film7/film.html'); pg.wait_for_function('window.FILM_READY===true', timeout=120000); pg.evaluate('document.fonts.ready')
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
        pg.evaluate('frame(0.0)'); pg.screenshot(path='futurefeed-film7-cover.jpg', type='jpeg', quality=92)
    else:
        ff = subprocess.Popen(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', '30', '-c:v', 'mjpeg', '-i', '-', '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '18', '-pix_fmt', 'yuv420p', '-r', '30', 'v.mp4'], stdin=subprocess.PIPE)
        Nf = round(TOTAL * 30)
        for k in range(Nf):
            pg.evaluate(f'frame({k / 30})'); ff.stdin.write(pg.screenshot(type='jpeg', quality=90))
            if k % 300 == 0: print('frame', k, '/', Nf, flush=True)
        ff.stdin.close(); assert ff.wait() == 0
        subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', 'v.mp4', '-i', 'mix.m4a', '-map', '0:v', '-map', '1:a', '-c:v', 'copy', '-c:a', 'copy', '-shortest', '-movflags', '+faststart', 'film.tmp.mp4'], check=True)
        os.replace('film.tmp.mp4', 'futurefeed-film7.mp4')
    b.close()
srv.shutdown(); print('ok', TOTAL)
