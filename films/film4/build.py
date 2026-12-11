import json, subprocess, sys, os, re, http.server, threading, functools
import numpy as np
from scipy.signal import lfilter
os.chdir('/home/claude/film4')
open('film.js', 'w').write(open('common.js').read().replace('#3 — "One number blew up this rocket" (Ariane 5 flight 501, 4 June 1996).', '#4 — "He stopped it for $10" (WannaCry kill switch, 12 May 2017).') + open('sets.js').read() + open('shots.js').read())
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
# cold open: hit + alarm
boom(0.0, 0.5, 50, 1.4); alarm(0.05, SD('ransom') + S0('ransom'))
# globe: low swell
sfx += lp(noise, 120) * mask(['globe', 'globeStop'], 0.4) * 0.35
# ward: hospital ambience (murmur + monitor beeps), alarms once screens are red
amb_m = mask(['ward', 'nurse', 'note', 'timer', 'staff', 'ransom', 'endNote'], 0.2)
sfx += lp(hp(noise, 300), 1400) * 0.05 * amb_m
for n in ['ward', 'nurse', 'staff']:
    for a, b in seg(n):
        x = a + 0.1
        while x < b: beep(x, 1046, 0.07, 0.03); x += 0.8
a, b = seg('ward')[0]
for i in range(5): add(a + (b - a) * (0.15 + i * 0.16), hp(noise[:6000], 900) * np.exp(-np.arange(6000) / 900), 0.18); beep(a + (b - a) * (0.15 + i * 0.16), 220, 0.2, 0.06, True)
ns = S0('nurse') + SD('nurse') * 0.36; boom(ns, 0.45, 60, 1.0); buzz(ns, 0.7, 0.09)
alarm(S0('note'), S0('note') + SD('note') + SD('timer'), 988, 740, 0.04); alarm(S0('endNote'), S0('endNote') + SD('endNote'), 988, 740, 0.035)
for a, b in seg('timer'):
    x = a
    while x < b: add(x, hp(noise[:1500], 2500) * np.exp(-np.arange(1500) / 200), 0.25); x += 0.5
# staff: commotion
sfx += hp(lp(noise, 3000), 500) * (0.6 + 0.4 * np.abs(np.sin(2 * np.pi * 5 * tt))) * mask(['staff'], 0.2) * 0.1
# hospital exterior: wind + distant traffic; ambulance siren (two-tone)
sfx += hp(lp(noise, 700), 120) * 0.05 * mask(['hospital', 'ambulance'], 0.3)
a, b = seg('ambulance')[0]; L = int((b - a + 0.3) * SR); x = np.arange(L) / SR
siren = np.sin(2 * np.pi * np.cumsum(np.where((x % 1.0) < 0.5, 700, 930)) / SR) * np.minimum(1, x / 0.2) * np.minimum(1, (x[-1] - x) / 0.3 + 0.01)
add(a, siren, 0.06)
# net void: digital hum + blips; virus squelches; packets ticks
sfx += (np.sin(2 * np.pi * 50 * tt) * 0.03 + np.sin(2 * np.pi * 100 * tt) * 0.015) * mask(['virus', 'netWide', 'jump', 'patch', 'unpatched', 'trusts', 'addrHook', 'addr', 'check', 'answer', 'shutdown', 'lever', 'switchHook', 'wardCalm'], 0.2)
for n in ['netWide', 'unpatched']:
    for a, b in seg(n):
        x = a + 0.05
        while x < b - 0.05: beep(x, 1500 + 900 * rng.random(), 0.04, 0.035); x += 0.1 + rng.random() * 0.1
def boing(t0, vol=0.08):
    L = int(0.25 * SR); x = np.arange(L) / SR; add(t0, np.sin(2 * np.pi * np.cumsum(180 + 500 * x) / SR) * np.exp(-x * 14), vol)
for a, b in seg('virus'):
    x = a
    while x < b: boing(x + 0.05); x += 0.63
a, b = seg('jump')[0]; L = int(0.5 * SR); x = np.arange(L) / SR; add(a + (b - a) * 0.45, np.sin(2 * np.pi * np.cumsum(500 - 600 * x) / SR) * np.exp(-x * 4), 0.08)
pa = S0('patch'); add(pa + SD('patch') * 0.5, lp(noise[:5000], 500) * np.exp(-np.arange(5000) / 700), 0.5); beep(pa + SD('patch') * 0.5, 330, 0.25, 0.06, True)
for i in range(3): beep(S0('trusts') + SD('trusts') * (0.2 + i * 0.15), 300, 0.2, 0.07, True)
# room: keyboard typing, door, chair, mouse click
for n in ['heroHook', 'screens', 'sitDown']:
    for a, b in seg(n):
        x = a + (SD('sitDown') * 0.6 if n == 'sitDown' else 0.1)
        while x < b: add(x, hp(noise[int(x * 1000) % 10000:][:900], 1800) * np.exp(-np.arange(900) / 120), 0.14); x += 0.07 + rng.random() * 0.1
add(S0('doorIn') + 0.05, lp(noise[:9000], 400) * np.exp(-np.arange(9000) / 2500), 0.5)
for n, fr in [('click', 0.55), ('buy', 0.95)]:
    c0 = S0(n) + SD(n) * fr; add(c0, hp(noise[:600], 2500) * np.exp(-np.arange(600) / 60), 0.6)
c1 = S0('click') + SD('click') * 0.75; beep(c1, 1318, 0.12, 0.06); beep(c1 + 0.12, 1760, 0.2, 0.06)
# street: gulls + footsteps
for a, b in seg('street'):
    x = a
    while x < b: add(x, lp(noise[:2500], 900) * np.exp(-np.arange(2500) / 300), 0.25); x += 0.3
    for gtime in [a + 0.3, a + 1.2]:
        L = int(0.35 * SR); xx = np.arange(L) / SR; add(gtime, np.sin(2 * np.pi * np.cumsum(1400 - 700 * xx / 0.35) / SR) * np.sin(np.pi * xx / 0.35), 0.03)
sfx += hp(lp(noise, 900), 200) * 0.04 * mask(['street'], 0.2)
# check / answer / shutdown / lever
c = S0('check') + SD('check') * 0.15; L = int(0.6 * SR); xx = np.arange(L) / SR; add(c, np.sin(2 * np.pi * np.cumsum(600 + 800 * xx) / SR) * np.exp(-xx * 3), 0.06)
an = S0('answer') + 0.05; beep(an, 1046, 0.12, 0.08); beep(an + 0.12, 1318, 0.12, 0.08); beep(an + 0.24, 1568, 0.3, 0.08)
sd_ = S0('shutdown') + SD('shutdown') * 0.1; L = int(1.2 * SR); xx = np.arange(L) / SR; add(sd_, np.sin(2 * np.pi * np.cumsum(420 * np.exp(-xx * 1.8) + 40) / SR) * np.exp(-xx * 1.2), 0.1)
for n, fr in [('switchHook', 0.42), ('lever', 0.45)]:
    c0 = S0(n) + SD(n) * fr; boom(c0, 0.55, 48, 1.4); add(c0 - 0.05, hp(noise[:4000], 1200) * np.exp(-np.arange(4000) / 500), 0.4)
for n in ['globeStop', 'wardCalm', 'leanBack']: pass
# music: pulse bed (tension) from the cold open to the shutdown, then a warm resolve
def tone(fq, amp): return np.sin(2 * np.pi * fq * tt) * amp
t_res = S0('shutdown') + SD('shutdown') * 0.3
drone = (tone(55, 0.05) + tone(82.41, 0.028)) * (0.6 + 0.4 * np.sin(2 * np.pi * 0.1 * tt)) * np.clip((t_res - tt) / 1.0, 0, 1)
ph = (tt / 0.42) % 1
bass = np.sin(2 * np.pi * 55 * tt) * np.exp(-ph * 8) * 0.16
hat = hp(lp(noise, 6000), 3000) * np.exp(-((ph * 2) % 1) * 40) * 0.03
m_ten = np.clip((tt - 0.0) / 0.3, 0, 1) * np.clip((t_res - tt) / 0.6, 0, 1) * (1 - 0.55 * mask(['street', 'doorIn', 'sitDown'], 0.5))
arp_f = np.array([220, 261.63, 329.63, 261.63])[(np.floor(tt / 0.21) % 4).astype(int)]
arp = np.sin(2 * np.pi * np.cumsum(arp_f) / SR) * np.exp(-((tt / 0.21) % 1) * 5) * 0.025
m_res = np.clip((tt - t_res) / 1.2, 0, 1)
warm = (tone(130.81, 0.03) + tone(164.81, 0.026) + tone(196, 0.024) + tone(261.63, 0.016)) * (0.75 + 0.25 * np.sin(2 * np.pi * 0.25 * tt))
pr = (tt / 0.84) % 1; resolve_bass = np.sin(2 * np.pi * 65.41 * tt) * np.exp(-pr * 5) * 0.08
# the end loops back into the cold open: bring tension back on the final shot
m_end = mask(['endNote'], 0.5)
mus = drone + (bass + hat + arp) * m_ten + (warm + resolve_bass) * m_res * (1 - m_end) + (bass + arp) * m_end * 0.8
fade = np.minimum(1, np.minimum(tt / 0.02, (TOTAL - tt) / 1.5)).astype(np.float32)
env = lp(np.abs(voice), 8); env = env / (env.max() + 1e-9)
duck = 1 - 0.6 * np.clip(env * 3, 0, 1)
mix = voice * 1.25 + (sfx * 0.85 + mus * 1.1) * duck
mix *= fade; mix = mix / (np.abs(mix).max() + 1e-9) * 0.9
import wave
with wave.open('mix.wav', 'wb') as w:
    w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((mix * 32767).astype(np.int16).tobytes())
# two-pass loudnorm so the result really lands on -14 LUFS
meas = subprocess.run(['ffmpeg', '-hide_banner', '-i', 'mix.wav', '-af', 'loudnorm=I=-14:TP=-1.5:LRA=11:print_format=json', '-f', 'null', '-'], capture_output=True, text=True).stderr
J = json.loads(meas[meas.rindex('{'):meas.rindex('}') + 1])
af = f"loudnorm=I=-14:TP=-1.5:LRA=11:measured_I={J['input_i']}:measured_TP={J['input_tp']}:measured_LRA={J['input_lra']}:measured_thresh={J['input_thresh']}:offset={J['target_offset']}:linear=true,aresample=44100"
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
    pg.goto('http://127.0.0.1:8768/film4/film.html'); pg.wait_for_function('window.FILM_READY===true', timeout=120000); pg.evaluate('document.fonts.ready')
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
        pg.evaluate('frame(0.0)'); pg.screenshot(path='futurefeed-film4-cover.jpg', type='jpeg', quality=92)
    else:
        ff = subprocess.Popen(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', '30', '-c:v', 'mjpeg', '-i', '-', '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '18', '-pix_fmt', 'yuv420p', '-r', '30', 'v.mp4'], stdin=subprocess.PIPE)
        Nf = round(TOTAL * 30)
        for k in range(Nf):
            pg.evaluate(f'frame({k / 30})'); ff.stdin.write(pg.screenshot(type='jpeg', quality=90))
            if k % 300 == 0: print('frame', k, '/', Nf, flush=True)
        ff.stdin.close(); assert ff.wait() == 0
        subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', 'v.mp4', '-i', 'mix.m4a', '-map', '0:v', '-map', '1:a', '-c:v', 'copy', '-c:a', 'copy', '-shortest', '-movflags', '+faststart', 'film.tmp.mp4'], check=True)
        os.replace('film.tmp.mp4', 'futurefeed-film4.mp4')
    b.close()
srv.shutdown(); print('ok', TOTAL)
