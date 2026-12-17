import json, subprocess, sys, os, re, http.server, threading, functools
import numpy as np
from scipy.signal import lfilter
os.chdir('/home/claude/film9')
open('film.js', 'w').write(open('common.js').read().replace('#3 — "One number blew up this rocket" (Ariane 5 flight 501, 4 June 1996).', '#9 — "The internet broke this AI in 16 hours" (Microsoft Tay, 23–24 March 2016).') + open('sets.js').read() + open('shots.js').read())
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
# ---- film9 sound design ----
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
def glitch(t0, d=0.5, vol=0.06):
    x = t0
    while x < t0 + d: beep(x, rng.choice([220, 330, 880, 1760]), 0.03 + rng.random() * 0.04, vol, True); x += 0.05 + rng.random() * 0.05
def ring(a, b, vol=0.05):
    x = a
    while x < b:
        L = int(min(0.9, b - x) * SR); xx = np.arange(L) / SR; add(x, (np.sin(2 * np.pi * 440 * xx) + np.sin(2 * np.pi * 480 * xx)) * (np.sin(2 * np.pi * 20 * xx) > 0) * 0.5, vol); x += 1.6
def siren(a, b, vol=0.05):
    L = int((b - a) * SR); xx = np.arange(L) / SR; f = 750 + 350 * np.sin(2 * np.pi * 1.2 * xx); add(a, np.sin(2 * np.pi * np.cumsum(f) / SR) * np.minimum(1, xx * 2), vol)
# cold open: glitch + boom on the broken bot
boom(0.0, 0.55, 48, 1.6); glitch(0.05, 0.7, 0.05)
for a, b in seg('endLoop'): glitch(b - 0.6, 0.5, 0.04); boom(b - 0.2, 0.3, 50, 0.6)
def zap(t0, vol=0.08): L = int(0.35 * SR); xx = np.arange(L) / SR; add(t0, np.sign(np.sin(2 * np.pi * np.cumsum(1200 * np.exp(-xx * 8) + 60) / SR)) * np.exp(-xx * 9), vol)
def powerdown(t0, vol=0.08, L=1.2): n = int(L * SR); xx = np.arange(n) / SR; f = 220 * np.exp(-xx * 2.2) + 30; add(t0, np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-xx * 1.5), vol)
def pop(t0, vol=0.12, f=600): L = int(0.12 * SR); xx = np.arange(L) / SR; add(t0, np.sin(2 * np.pi * (f + 900 * np.exp(-xx * 40)) * xx) * np.exp(-xx * 30), vol)
# hook plug + main plug: grab, yank, sparks, power-down
for n, frac in [('hookPlug', 0.4), ('plugPull', 0.5)]:
    a, b = seg(n)[0]; tp = a + (b - a) * frac; thud(tp - 0.08, 0.5, 3000, 900); zap(tp, 0.1); powerdown(tp + 0.05, 0.12)
    for i in range(6): click(tp + 0.03 + i * 0.05, 0.15)
a, b = seg('hookPlug')[0]; alarm(a, a + (b - a) * 0.4, 880, 660, 0.04)
# lab: launch beep countdown, button press, sparkle pop, cheers (noise swell)
a, b = seg('labWide')[0]
for i in range(4): beep(a + 0.3 + i * 0.45, 660 if i < 3 else 1320, 0.1, 0.04)
a, b = seg('launchBtn')[0]; tp = a + (b - a) * 0.45; thud(tp, 0.5, 2500, 700); click(tp, 0.5); riser(a, tp, 300, 1400, 0.04)
a, b = seg('tayBorn')[0]; tp = a + (b - a) * 0.2
for i, f in enumerate([1047, 1319, 1568, 2093]): ding(tp + i * 0.07, f, 0.07, 0.8)
L = int((b - tp - 0.2) * SR); add(tp + 0.2, lp(hp(noise[:L], 400), 2500) * np.minimum(1, np.arange(L) / (0.3 * SR)) * np.minimum(1, (L - np.arange(L)) / (0.4 * SR)), 0.07)
# void: bubble pops on the chat stream
for n in ['chatStream', 'tayGrow', 'learnFunnel']:
    a, b = seg(n)[0]; x = a + 0.1
    while x < b: pop(x, 0.05, rng.choice([500, 700, 900])); x += 0.22 + rng.random() * 0.15
a, b = seg('tayGrow')[0]; riser(a, b - 0.1, 300, 1200, 0.035); ding(b - 0.15, 2093, 0.07)
a, b = seg('weakSpot')[0]; alarm(a + 0.3, b, 988, 740, 0.035)
# plaza: city tone, phone pings / buzzes
plM = mask([n for n, v in setof.items() if v == 'plaza'], 0.3); sfx += (lp(noise, 700) * 0.04 + hp(noise, 3000) * 0.005) * plM
for n in ['sweetTweet', 'plazaHappy']:
    a, b = seg(n)[0]; x = a + 0.15
    while x < b: ding(x, rng.choice([1319, 1568, 1760]), 0.035, 0.3); x += 0.3 + rng.random() * 0.2
for n in ['plazaShock', 'billboardRed']:
    a, b = seg(n)[0]; boom(a + 0.05, 0.3, 50, 1.0); glitch(a + 0.1, b - a - 0.2, 0.03)
a, b = seg('spamPlaza')[0]; x = a + 0.05
while x < b: buzz(x, 0.25, 0.05); x += 0.32
# cave: hum, keyboards, snickers (short noise bursts)
cvM = mask([n for n, v in setof.items() if v == 'cave'], 0.2); sfx += (lp(noise, 250) * 0.03 + tone(50, 0.008)) * cvM
for n in ['trollCave', 'forumPost']:
    a, b = seg(n)[0]; keys(a, b, 0.12)
a, b = seg('forumPost')[0]; thud(a + (b - a) * 0.3, 0.3, 2000, 1200); ding(a + (b - a) * 0.3, 1760, 0.05)
# repeat-after-me: typing, then glitchy echo
a, b = seg('repeatA')[0]; keys(a + 0.1, a + (b - a) * 0.6, 0.15); pop(a + 0.1, 0.1, 500)
a, b = seg('repeatB')[0]; pop(a + (b - a) * 0.25, 0.12, 400); glitch(a + (b - a) * 0.3, 0.5, 0.05)
# turn red: boom + glitch; counter ticking; flood whoosh
a, b = seg('turnRed')[0]; boom(a + (b - a) * 0.38, 0.5, 45, 1.6); glitch(a + (b - a) * 0.38, 0.8, 0.05)
a, b = seg('counter')[0]; x = a + 0.1
while x < a + (b - a) * 0.75: click(x, 0.2); x += 0.05
boom(a + (b - a) * 0.76, 0.4, 55, 1.0)
a, b = seg('flood')[0]; riser(a, b, 200, 900, 0.04)
x = a
while x < b: pop(x, 0.04, rng.choice([300, 400, 500])); x += 0.09
# hq: alarm in the panic room, sad pad after
a, b = seg('panicRoom')[0]; alarm(a, b, 880, 660, 0.05)
a, b = seg('lastWords')[0]; pop(a + (b - a) * 0.25, 0.08, 800)
# china: warm crowd murmur, chat pops, counter
chM = mask([n for n, v in setof.items() if v == 'china'], 0.3); sfx += lp(hp(noise, 200), 1200) * 0.03 * chM
for n in ['chinaStreet', 'chinaCount']:
    a, b = seg(n)[0]; x = a + 0.1
    while x < b: pop(x, 0.03, rng.choice([700, 900, 1100])); x += 0.25 + rng.random() * 0.2
a, b = seg('chinaCount')[0]; x = a
while x < a + (b - a) * 0.7: click(x, 0.12); x += 0.05
ding(a + (b - a) * 0.72, 2093, 0.08, 1.0)
# wake-up: power-on flicker + spam buzzes
a, b = seg('wakeUp')[0]; tp = a + (b - a) * 0.45; riser(tp - 0.6, tp, 100, 800, 0.05); glitch(tp, 0.4, 0.05)
a, b = seg('spam')[0]; x = a + 0.05
while x < b: buzz(x, 0.2, 0.05); pop(x + 0.05, 0.05, 900); x += 0.28
a, b = seg('question')[0]; ding(a + 0.15, 988, 0.06); ding(a + (b - a) * 0.3, 1319, 0.06)
# music: bright synth-pop in C for the launch; darker A-minor pulse after the turn; pad at the end
bpm = 108; beat = 60 / bpm; ph = (tt / beat) % 1
kick = np.sin(2 * np.pi * (50 + 80 * np.exp(-ph * 20)) * tt) * np.exp(-ph * 9) * 0.15
hat = hp(lp(noise, 7000), 4000) * np.exp(-((tt / (beat / 2)) % 1) * 35) * 0.02
bar = (np.floor(tt / (beat * 4)) % 4).astype(int); step = (np.floor(tt / (beat / 4)) % 3).astype(int)
progB = np.array([[261.63, 329.63, 392.0], [220.0, 261.63, 329.63], [174.61, 220.0, 261.63], [196.0, 246.94, 293.66]])
progD = np.array([[220.0, 261.63, 329.63], [174.61, 220.0, 261.63], [164.81, 207.65, 246.94], [220.0, 261.63, 329.63]])
dark = np.clip((tt - (S0('turnRed') + SD('turnRed') * 0.38)) / 0.2, 0, 1).astype(np.float32)
brightAgain = mask(['twist', 'chinaStreet', 'chinaCount'], 0.4)
d = dark * (1 - brightAgain)
pfB = progB[bar, step]; pfD = progD[bar, step]
arpB = np.sin(2 * np.pi * np.cumsum(pfB * 2) / SR) * np.exp(-((tt / (beat / 4)) % 1) * 7) * 0.02
arpD = np.sign(np.sin(2 * np.pi * np.cumsum(pfD * 2) / SR)) * np.exp(-((tt / (beat / 4)) % 1) * 9) * 0.014
bass = np.sin(2 * np.pi * np.cumsum(np.where(d > 0.5, progD[bar, 0], progB[bar, 0]) / 4) / SR) * (0.5 + 0.5 * np.exp(-((tt / (beat / 2)) % 1) * 4)) * 0.08
quietM = mask(['lastWords', 'sorryBoard', 'engineersSad'], 0.3)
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
    pg.goto('http://127.0.0.1:8768/film9/film.html'); pg.wait_for_function('window.FILM_READY===true', timeout=120000); pg.evaluate('document.fonts.ready')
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
        pg.evaluate('frame(0.0)'); pg.screenshot(path='futurefeed-film9-cover.jpg', type='jpeg', quality=92)
    else:
        ff = subprocess.Popen(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', '30', '-c:v', 'mjpeg', '-i', '-', '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '18', '-pix_fmt', 'yuv420p', '-r', '30', 'v.mp4'], stdin=subprocess.PIPE)
        Nf = round(TOTAL * 30)
        for k in range(Nf):
            pg.evaluate(f'frame({k / 30})'); ff.stdin.write(pg.screenshot(type='jpeg', quality=90))
            if k % 300 == 0: print('frame', k, '/', Nf, flush=True)
        ff.stdin.close(); assert ff.wait() == 0
        subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', 'v.mp4', '-i', 'mix.m4a', '-map', '0:v', '-map', '1:a', '-c:v', 'copy', '-c:a', 'copy', '-shortest', '-movflags', '+faststart', 'film.tmp.mp4'], check=True)
        os.replace('film.tmp.mp4', 'futurefeed-film9.mp4')
    b.close()
srv.shutdown(); print('ok', TOTAL)
