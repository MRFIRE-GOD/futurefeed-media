import json, subprocess, sys, os, re, http.server, threading, functools
import numpy as np
from scipy.signal import lfilter
os.chdir('/home/claude/film10')
open('film.js', 'w').write(open('common.js').read().replace('#3 — "One number blew up this rocket" (Ariane 5 flight 501, 4 June 1996).', '#10 — "He made $50,000 a day. Then he deleted it." (Flappy Bird, February 2014).') + open('sets.js').read() + open('shots.js').read())
json.dump(dict(re.findall(r"^\s*(\w+):\s*\{ set: '(\w+)'", open('shots.js').read(), re.M)), open('sets.json', 'w'))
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
# ---- film10 sound design ----
def click(t0, vol=0.4): add(t0, hp(noise[:700], 2500) * np.exp(-np.arange(700) / 70), vol)
def thud(t0, vol=0.5, L=5000, fc=400): add(t0, lp(noise[:L], fc) * np.exp(-np.arange(L) / (L / 6)), vol)
def tone(fq, amp): return np.sin(2 * np.pi * fq * tt) * amp
def ding(t0, f=1568, vol=0.06, d=0.6):
    x = np.arange(int(d * SR)) / SR; add(t0, (np.sin(2 * np.pi * f * x) + 0.4 * np.sin(2 * np.pi * f * 2.01 * x)) * np.exp(-x * 7), vol)
def keys(a, b, vol=0.12):
    x = a + 0.03
    while x < b: click(x, vol * (0.6 + rng.random() * 0.5)); x += 0.07 + rng.random() * 0.09
def riser(a, b, f0=200, f1=1600, vol=0.05):
    L = int((b - a) * SR); x = np.arange(L) / L; f = f0 * (f1 / f0) ** x; add(a, np.sin(2 * np.pi * np.cumsum(f) / SR) * x * x, vol); add(a, hp(noise[:L], 1500) * x ** 3, vol * 0.8)
def pop(t0, vol=0.12, f=600): L = int(0.12 * SR); xx = np.arange(L) / SR; add(t0, np.sin(2 * np.pi * (f + 900 * np.exp(-xx * 40)) * xx) * np.exp(-xx * 30), vol)
def flap(t0, vol=0.08): L = int(0.09 * SR); add(t0, lp(hp(noise[:L], 600), 3000) * np.sin(np.linspace(0, np.pi, L)), vol)
def bonk(t0, vol=0.15): L = int(0.25 * SR); xx = np.arange(L) / SR; add(t0, np.sin(2 * np.pi * (180 + 300 * np.exp(-xx * 30)) * xx) * np.exp(-xx * 14), vol); thud(t0, vol * 0.6, 2500, 900)
def fall(t0, d=0.6, vol=0.05): L = int(d * SR); xx = np.arange(L) / SR; f = 900 * np.exp(-xx * 3) + 150; add(t0, np.sign(np.sin(2 * np.pi * np.cumsum(f) / SR)) * np.exp(-xx * 2), vol)
def shutter(t0, vol=0.12): click(t0, vol); click(t0 + 0.06, vol * 0.7); add(t0 + 0.02, hp(noise[:3000], 3000) * np.exp(-np.arange(3000) / 400), vol * 0.3)
def tick(t0, vol=0.08): add(t0, hp(noise[:400], 3000) * np.exp(-np.arange(400) / 40), vol)
def coin(t0, vol=0.05):
    for j, f in enumerate([1976, 2637]): ding(t0 + j * 0.06, f, vol, 0.3)
def rustle(a, b, vol=0.03): L = int((b - a) * SR); add(a, hp(lp(noise[:L], 5000), 1500) * (0.6 + 0.4 * np.sin(np.arange(L) / SR * 13)), vol)
def gavel(t0, vol=0.4): thud(t0, vol, 4000, 1500); click(t0, vol * 0.8)
# hook: tense drone + heartbeat, the press = boom + poof
a, b = seg('hookDelete')[0]
for x in np.arange(a + 0.1, b, 0.75): thud(x, 0.35, 3000, 120); thud(x + 0.18, 0.25, 3000, 120)
rustle(a, b, 0.025)
a, b = seg('hookPress')[0]; tp = a + (b - a) * 0.4; click(tp, 0.5); boom(tp, 0.45, 45, 1.6); pop(a + (b - a) * 0.52, 0.15, 400)
for i in range(8): pop(a + (b - a) * 0.52 + i * 0.03, 0.05, 900 + i * 80)
# room: night city ambience (scooters far away = filtered noise), fan hum
rmM = mask([n for n, v in setof.items() if v == 'room'], 0.25); sfx += (lp(noise, 300) * 0.03 + tone(95, 0.004)) * rmM
for n in ['hanoiWide', 'devTyping']:
    a, b = seg(n)[0]; keys(a + 0.1, b, 0.13)
a, b = seg('birdBorn')[0]; tp = a + (b - a) * 0.2; riser(a, tp + 0.3, 300, 1500, 0.04)
for i, f in enumerate([1047, 1319, 1568, 2093]): ding(tp + 0.3 + i * 0.07, f, 0.07, 0.7)
# game: flaps, score blips, bonks
for n in ['tapFly', 'pipeCrash', 'crashLoop']:
    a, b = seg(n)[0]; x = a + 0.05
    while x < b: flap(x, 0.07); x += 0.75
a, b = seg('tapFly')[0]
for x in np.arange(a + 0.6, b, 1.4): ding(x, 1760, 0.05, 0.25)
a, b = seg('pipeCrash')[0]; tp = a + (b - a) * 0.45; bonk(tp, 0.2); fall(tp + 0.1, 0.8, 0.04); buzz(a + (b - a) * 0.62, 0.4, 0.05)
a, b = seg('crashLoop')[0]
for k in range(4):
    tp = a + k * 0.7 + 0.7 * 0.45
    if tp < b: bonk(tp, 0.16); fall(tp + 0.05, 0.35, 0.03)
# rage: shout-ish growl + phone shake buzz
a, b = seg('rageFace')[0]; x = a + 0.1
while x < b: buzz(x, 0.25, 0.05); x += 0.3
# empty chart: lonely tick
a, b = seg('emptyChart')[0]
for x in np.arange(a + 0.2, b, 0.5): tick(x, 0.06)
a, b = seg('devWait')[0]
for x in np.arange(a + 0.1, b, 0.5): tick(x, 0.05)
# explosion of popularity: riser into the chart climb, dings for #1
a, b = seg('chartRise')[0]; riser(a, a + (b - a) * 0.6, 200, 1800, 0.05); x = a
while x < a + (b - a) * 0.6: click(x, 0.12); x += 0.06
ding(a + (b - a) * 0.62, 2093, 0.09, 1.0); ding(a + (b - a) * 0.8, 2349, 0.09, 1.0)
stM = mask([n for n, v in setof.items() if v == 'street'], 0.3); sfx += (lp(noise, 700) * 0.035 + hp(noise, 3000) * 0.004) * stM
for n in ['streetPlayers', 'busPlayers']:
    a, b = seg(n)[0]; x = a + 0.1
    while x < b: flap(x, 0.04); ding(x + 0.1, 1568, 0.02, 0.2); x += 0.35
# downloads counter + money
a, b = seg('downloadCount')[0]; x = a
while x < a + (b - a) * 0.8: click(x, 0.15); x += 0.05
ding(a + (b - a) * 0.8, 2093, 0.08, 1.0)
a, b = seg('moneyRain')[0]; x = a + 0.1
while x < b: coin(x, 0.04); x += 0.18
rustle(a, b, 0.04)
# pressure: camera shutters, angry pings
a, b = seg('pressDoor')[0]; x = a + 0.05
while x < b: shutter(x, 0.12); x += 0.17 + rng.random() * 0.12
for n in ['inboxFlood', 'devHide']:
    a, b = seg(n)[0]; x = a + 0.05
    while x < b: pop(x, 0.06, rng.choice([500, 700])); buzz(x + 0.05, 0.15, 0.03); x += 0.2 + rng.random() * 0.1
a, b = seg('tweetBoard')[0]; keys(a, a + 0.8, 0.12); ding(a + 0.9, 1175, 0.05)
a, b = seg('countdownTweet')[0]; boom(a + 0.05, 0.35, 50, 1.2)
# countdown: clock ticks speed up
for n in ['countdownClock', 'worldWatch']:
    a, b = seg(n)[0]; x = a
    while x < b: tick(x, 0.09); x += 0.12
a, b = seg('clockZero')[0]; tz = a + (b - a) * 0.35
for x in np.arange(a, tz, 0.25): tick(x, 0.12)
boom(tz, 0.5, 42, 1.8); pop(a + (b - a) * 0.4, 0.15, 400)
for i in range(10): pop(a + (b - a) * 0.4 + i * 0.03, 0.05, 900 + i * 60)
# auction: murmur, paddles, gavel
auM = mask([n for n, v in setof.items() if v == 'auction'], 0.3); sfx += lp(hp(noise, 200), 1100) * 0.03 * auM
a, b = seg('auction')[0]
for i in range(5): click(a + (b - a) * (0.1 + i * 0.15), 0.2)
a, b = seg('bidBoard')[0]; x = a
while x < a + (b - a) * 0.75: click(x, 0.1); x += 0.07
gavel(a + (b - a) * 0.87, 0.5)
a, b = seg('question')[0]; ding(a + 0.15, 988, 0.06); ding(a + (b - a) * 0.3, 1319, 0.06)
for a, b in seg('endLoop'): thud(b - 0.7, 0.3, 3000, 120); thud(b - 0.5, 0.25, 3000, 120)
# music: bright chiptune-ish pluck in C for the rise; minor & sparse from the pressure; pad at the end
bpm = 112; beat = 60 / bpm; ph = (tt / beat) % 1
kick = np.sin(2 * np.pi * (50 + 80 * np.exp(-ph * 20)) * tt) * np.exp(-ph * 9) * 0.15
hat = hp(lp(noise, 7000), 4000) * np.exp(-((tt / (beat / 2)) % 1) * 35) * 0.02
bar = (np.floor(tt / (beat * 4)) % 4).astype(int); step = (np.floor(tt / (beat / 4)) % 3).astype(int)
progB = np.array([[261.63, 329.63, 392.0], [196.0, 246.94, 293.66], [220.0, 261.63, 329.63], [174.61, 220.0, 261.63]])
progD = np.array([[220.0, 261.63, 329.63], [174.61, 220.0, 261.63], [164.81, 207.65, 246.94], [220.0, 261.63, 329.63]])
dark = np.clip((tt - S0('pressDoor')) / 0.2, 0, 1).astype(np.float32)
d = dark
pfB = progB[bar, step]; pfD = progD[bar, step]
arpB = np.sign(np.sin(2 * np.pi * np.cumsum(pfB * 2) / SR)) * np.exp(-((tt / (beat / 4)) % 1) * 8) * 0.013
arpD = np.sin(2 * np.pi * np.cumsum(pfD * 2) / SR) * np.exp(-((tt / (beat / 4)) % 1) * 6) * 0.018
bass = np.sin(2 * np.pi * np.cumsum(np.where(d > 0.5, progD[bar, 0], progB[bar, 0]) / 4) / SR) * (0.5 + 0.5 * np.exp(-((tt / (beat / 2)) % 1) * 4)) * 0.08
quietM = mask(['hookDelete', 'emptyChart', 'devWait', 'devSad', 'whyClose', 'addictive'], 0.3)
endM = mask(['question', 'endLoop'], 0.5)
pad = (tone(220.0, 0.02) + tone(261.63, 0.016) + tone(329.63, 0.014)) * (0.7 + 0.3 * np.sin(2 * np.pi * 0.25 * tt))
mus = (kick + hat + bass + arpB * (1 - d) + arpD * d) * (1 - 0.85 * quietM) * (1 - 0.45 * endM) + pad * np.clip(quietM + endM, 0, 1)
fade = np.minimum(1, np.minimum(tt / 0.02, (TOTAL - tt) / 1.5)).astype(np.float32)
env = lp(np.abs(voice), 8); env = env / (env.max() + 1e-9)
duck = 1 - 0.6 * np.clip(env * 3, 0, 1)
mix = voice * 1.25 + (sfx * 0.85 + mus * 1.1) * duck
mix *= fade; mix = mix / (np.abs(mix).max() + 1e-9) * 0.9
import wave
with wave.open('mix.wav', 'wb') as w:
    w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((mix * 32767).astype(np.int16).tobytes())
# two-pass loudnorm so the result really lands on -14 LUFS
meas = subprocess.run(['ffmpeg', '-hide_banner', '-i', 'mix.wav', '-af', 'loudnorm=I=-12.1:TP=-1.5:LRA=11:print_format=json', '-f', 'null', '-'], capture_output=True, text=True).stderr
J = json.loads(meas[meas.rindex('{'):meas.rindex('}') + 1])
af = f"loudnorm=I=-12.1:TP=-1.5:LRA=11:measured_I={J['input_i']}:measured_TP={J['input_tp']}:measured_LRA={J['input_lra']}:measured_thresh={J['input_thresh']}:offset={J['target_offset']}:linear=true,aresample=44100"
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
    pg.goto('http://127.0.0.1:8768/film10/film.html'); pg.wait_for_function('window.FILM_READY===true', timeout=120000); pg.evaluate('document.fonts.ready')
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
        pg.evaluate('frame(0.0)'); pg.screenshot(path='futurefeed-film10-cover.jpg', type='jpeg', quality=92)
    elif mode == 'part':
        a_, b_ = int(sys.argv[2]), int(sys.argv[3]); os.makedirs('part', exist_ok=True)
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
        os.replace('film.tmp.mp4', 'futurefeed-film10.mp4')
    b.close()
srv.shutdown(); print('ok', TOTAL)
