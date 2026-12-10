import json, subprocess, sys, os, re, http.server, threading, functools
import numpy as np
from scipy.signal import lfilter
os.chdir('/home/claude/film3')
# film.js is assembled from its parts while developing (the repo keeps the assembled file)
if os.path.exists('new.js'):  # dev only: film.js was assembled from parts
    open('film.js', 'w').write(open('part_common.js').read().replace('#2 — "The night a computer said: nuclear attack" (Stanislav Petrov, 26 Sep 1983).', '#3 — "One number blew up this rocket" (Ariane 5 flight 501, 4 June 1996).')
                                + open('part_sky.js').read() + open('new.js').read() + open('shots.js').read())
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
    if setof.get(shots[i]['shot']) != setof.get(shots[i - 1]['shot']): whoosh(shots[i]['start'])
# explosions
boom(0.0, 0.85); boom(0.35, 0.4, 60)
crack = hp(noise, 1500) * (rng.random(N) > 0.9985) * 6
sfx += lp(crack, 6000) * mask(['blast', 'debrisFall', 'boom2', 'breakup', 'swamp'], 0.2) * 0.25
sfx += lp(noise, 160) * mask(['blast', 'debrisFall'], 0.4) * 0.5
boom(S0('boom2'), 0.9); boom(S0('breakup') + SD('breakup') * 0.55, 0.5, 70)
# rocket roar
roar = lp(noise, 220) * 1.4 + lp(hp(noise, 200), 1200) * 0.35
ig = S0('ignite'); m_roar = mask(['ignite', 'liftoff', 'climb', 'diveIn', 'nozzle', 'veer', 'breakup'], 0.25)
m_roar *= np.clip((tt - ig - SD('ignite') * 0.1) / 0.6, 0, 1) * (tt > ig) + (tt < ig) * 1
sfx += roar * m_roar * 0.42
# countdown beeps on "Three, two, one"
L5 = starts[5]
for w in tm[5]['words'][:3]: beep(L5 + w[0], 1000, 0.16, 0.09)
# jungle ambience: soft wind + bird chirps
sfx += hp(lp(noise, 900), 200) * 0.05 * mask(['jungle', 'pad', 'padCrane', 'padEmpty', 'outro'], 0.3)
for a, b in seg('jungle') + seg('pad') + seg('padCrane'):
    x = a + 0.2
    while x < b - 0.3:
        d = 0.09; xs = np.arange(int(d * SR)) / SR; f = 3200 + 1500 * rng.random()
        add(x, np.sin(2 * np.pi * (f + 2500 * xs / d) * xs) * np.sin(np.pi * xs / d), 0.04); x += 0.35 + rng.random() * 0.5
# control room murmur + cheer
sfx += lp(hp(noise, 300), 1500) * 0.06 * mask(['control', 'engineer', 'stunned', 'lostScreen', 'worried'], 0.2)
sfx += hp(lp(noise, 5000), 600) * (0.6 + 0.4 * np.abs(np.sin(2 * np.pi * 7 * tt))) * mask(['cheer'], 0.2) * 0.16
for a, b in seg('lostScreen') + seg('stunned'):
    x = a
    while x < b: beep(x, 620, 0.25, 0.06, True); x += 0.5
# computer bay hum + data blips
sfx += (np.sin(2 * np.pi * 60 * tt) * 0.04 + np.sin(2 * np.pi * 120 * tt) * 0.02) * mask(['bay', 'screen', 'speedo', 'crash', 'backup', 'same', 'garbage', 'sats'], 0.2)
for n in ['bay', 'screen', 'speedo', 'bits', 'number', 'limit', 'race']:
    for a, b in seg(n):
        x = a + 0.05
        while x < b - 0.1: beep(x, 1400 + 900 * rng.random(), 0.04, 0.035); x += 0.12 + rng.random() * 0.12
for a, b in seg('box'):
    for k in range(5): add(a + b * 0 + (b - a) * (0.35 + k * 0.1), lp(noise[:4000], 400) * np.exp(-np.arange(4000) / 600), 0.5)
# grow: rising alarm tone; overflow: glitch + hit
a, b = seg('grow')[0]; L = int((b - a) * SR); x = np.arange(L) / SR; f = 300 + 900 * (x / (b - a)) ** 2
add(a, np.sin(2 * np.pi * np.cumsum(f) / SR) * np.linspace(0.3, 1, L) * 0.09)
ov = S0('overflow') + SD('overflow') * 0.12; boom(ov, 0.55, 55)
add(ov, hp(noise[:int(0.6 * SR)], 800) * (rng.random(int(0.6 * SR)) > 0.6) * 0.15)
cr = S0('crash') + SD('crash') * 0.35; buzz(cr, 0.8, 0.1); buzz(S0('backup') + 0.3, 0.6, 0.07); buzz(S0('same') + 0.2, 0.6, 0.07)
sfx += hp(noise, 2000) * (np.sin(2 * np.pi * 13 * tt) > 0.3) * mask(['garbage'], 0.1) * 0.05
# nozzle / veer strain: rising metallic tone
for n in ['nozzle', 'veer']:
    a, b = seg(n)[0]; L = int((b - a) * SR); x = np.arange(L) / SR
    add(a, np.sin(2 * np.pi * np.cumsum(180 + 120 * x) / SR) * 0.05 * np.linspace(0.4, 1, L))
# chip sparkle, sad tone
a, b = seg('chip')[0]; sfx += sum(np.sin(2 * np.pi * fq * tt) * (0.5 + 0.5 * np.sin(2 * np.pi * (3 + k) * tt)) for k, fq in enumerate([2093, 2637, 3136])) * 0.01 * mask(['chip'], 0.2)
# swamp: fire crackle + wind
sfx += hp(lp(noise, 700), 150) * 0.06 * mask(['swamp', 'padEmpty'], 0.3)
# music: drone + tension pulse (from liftoff to boom) + somber end chord
def tone(fq, amp): return np.sin(2 * np.pi * fq * tt) * amp
drone = tone(55, 0.05) + tone(82.41, 0.03) + tone(110, 0.018) * (0.6 + 0.4 * np.sin(2 * np.pi * 0.1 * tt))
t_ten0, t_ten1 = S0('climb'), S0('boom2') + 0.3
m_t = np.clip((tt - t_ten0) / 1.0, 0, 1) * np.clip((t_ten1 - tt) / 0.3, 0, 1)
bpm_ramp = 0.5 - 0.22 * np.clip((tt - t_ten0) / (t_ten1 - t_ten0), 0, 1)
ph = np.cumsum(1 / bpm_ramp) / SR % 1
pulse = np.sin(2 * np.pi * 55 * tt) * np.exp(-ph * 9) * 0.17 + hp(lp(noise, 4000), 2000) * np.exp(-((ph * 2) % 1) * 30) * 0.03
riseF = 220 * 2 ** (np.clip((tt - t_ten0) / (t_ten1 - t_ten0), 0, 1) * 0.6)
strings = np.sin(2 * np.pi * np.cumsum(riseF) / SR) * 0.02 + np.sin(2 * np.pi * np.cumsum(riseF * 1.189) / SR) * 0.013
t_end = S0('hangar'); m_end = np.clip((tt - t_end) / 1.5, 0, 1)
sad = (tone(110, 0.03) + tone(130.81, 0.026) + tone(164.81, 0.024) + tone(220, 0.016)) * (0.7 + 0.3 * np.sin(2 * np.pi * 0.25 * tt))
intro = (tone(146.83, 0.016) + tone(185, 0.013) + tone(220, 0.012)) * (0.5 + 0.5 * np.sin(2 * np.pi * 0.3 * tt)) * mask(['jungle', 'pad', 'padCrane', 'sats', 'control', 'engineer'], 0.4)
mus = drone * (1 - 0.3 * m_end) + (pulse + strings) * m_t + sad * m_end + intro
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
    pg.goto('http://127.0.0.1:8768/film3/film.html'); pg.wait_for_function('window.FILM_READY===true', timeout=120000); pg.evaluate('document.fonts.ready')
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
        pg.evaluate('frame(0.0)'); pg.screenshot(path='futurefeed-film3-cover.jpg', type='jpeg', quality=92)
    else:
        ff = subprocess.Popen(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', '30', '-c:v', 'mjpeg', '-i', '-', '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '18', '-pix_fmt', 'yuv420p', '-r', '30', 'v.mp4'], stdin=subprocess.PIPE)
        Nf = round(TOTAL * 30)
        for k in range(Nf):
            pg.evaluate(f'frame({k / 30})'); ff.stdin.write(pg.screenshot(type='jpeg', quality=90))
            if k % 300 == 0: print('frame', k, '/', Nf, flush=True)
        ff.stdin.close(); assert ff.wait() == 0
        subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', 'v.mp4', '-i', 'mix.m4a', '-map', '0:v', '-map', '1:a', '-c:v', 'copy', '-c:a', 'copy', '-shortest', '-movflags', '+faststart', 'film.tmp.mp4'], check=True)
        os.replace('film.tmp.mp4', 'futurefeed-film3.mp4')
    b.close()
srv.shutdown(); print('ok', TOTAL)
