# futur.efeed engine v2 — sound. exec'd by films/filmN/build.py after shots/words/TOTAL exist (needs: SR, N, TOTAL, tt, voice, shots, starts, setof, seg, S0, SD, mask).
# Real instruments (FluidR3_GM soundfont through fluidsynth), stereo foley with a room, voice chain, ducking. Same effect names as before, all take vol; new: pan (-1..1), wet.
import mido, tempfile, zlib
from scipy.signal import lfilter, fftconvolve, butter, sosfilt
SF2 = '/usr/share/sounds/sf2/FluidR3_GM.sf2'
rng = np.random.default_rng(11); noise = rng.standard_normal(N + SR * 4).astype(np.float32); noise2 = rng.standard_normal(N + SR * 4).astype(np.float32)
sfx = np.zeros((N, 2), np.float32); wetb = np.zeros((N, 2), np.float32); mus = np.zeros((N, 2), np.float32)
def lp(x, fc): a = np.exp(-2 * np.pi * fc / SR); return lfilter([1 - a], [1, -a], x, axis=0).astype(np.float32)
def hp(x, fc): return x - lp(x, fc)
def bp(x, lo, hi): return sosfilt(butter(2, [lo, min(hi, SR * 0.45)], 'band', fs=SR, output='sos'), x, axis=0).astype(np.float32)
_n = [0]
def add(t0, x, vol=1.0, pan=None, wet=0.18):
    """mono or stereo sound at t0. pan None = a small natural offset that changes every hit."""
    x = np.asarray(x, np.float32); _n[0] += 1
    if x.ndim == 1:
        p = pan if pan is not None else 0.35 * np.sin(_n[0] * 2.4); g = (p + 1) * np.pi / 4; x = np.stack([x * np.cos(g), x * np.sin(g)], 1) * 1.414
    a = int(t0 * SR)
    if a < 0: x = x[-a:]; a = 0
    e = min(N, a + len(x))
    if e <= a: return
    sfx[a:e] += x[:e - a] * vol; wetb[a:e] += x[:e - a] * vol * wet
def _x(d): return np.arange(int(round(d * SR))) / SR
def _ns(L, st=False): k = int(rng.integers(0, len(noise) - L)); return np.stack([noise[k:k + L], noise2[k:k + L]], 1) if st else noise[k:k + L]
def modes(fs, amps, decs, d): x = _x(d); return sum(a * np.sin(2 * np.pi * f * x) * np.exp(-x * k) for f, a, k in zip(fs, amps, decs)).astype(np.float32)
def boom(t0, vol=0.6, f0=42, L=2.2):
    x = _x(L); st = _ns(len(x), True); sub = np.sin(2 * np.pi * (f0 * x + 60 / 9 * (1 - np.exp(-x * 9)))) * np.exp(-x * 2.4) * np.minimum(1, x / 0.004); body = lp(lp(st, 260), 260) * np.exp(-x * 2.2)[:, None] * 6; crack = hp(st, 1800) * np.exp(-x * 22)[:, None] * 0.35
    add(t0, np.tanh((sub[:, None] * 1.1 + body + crack) * 1.3) * 0.8, vol, wet=0.5)
def whoosh(t0, dur=0.45, vol=0.2, lr=None):
    d = dur * 1.5; x = _x(d) / d; st = _ns(len(x), True); e = np.sin(np.pi * x ** 0.75) ** 2.4; out = 0
    for lo, hi, c in ((180, 500, 0.2), (450, 1200, 0.38), (1000, 2800, 0.5), (2400, 7000, 0.62)): out = out + bp(st, lo, hi) * (np.exp(-((x - c) / 0.2) ** 2) * (700 / lo) ** 0.3)[:, None]
    p = (1 if (lr if lr is not None else (1 if rng.random() > 0.5 else -1)) > 0 else -1) * (2 * x - 1) * 0.85; g = (p + 1) * np.pi / 4; add(max(0, t0 - d * 0.5), out * np.stack([np.cos(g), np.sin(g)], 1) * e[:, None] * 2.2, vol, wet=0.3)
def beep(t0, f=880, d=0.12, vol=0.08, sq=False):
    x = _x(d); y = np.sin(2 * np.pi * f * x); y = lp(np.sign(y), 5000) * 0.7 if sq else y + 0.2 * np.sin(4 * np.pi * f * x); add(t0, y * np.minimum(1, (d - x) / 0.012) * np.minimum(1, x / 0.003), vol)
def buzz(t0, d=0.5, vol=0.08): x = _x(d); add(t0, lp(np.sign(np.sin(2 * np.pi * 110 * x)), 3000) * (np.sin(2 * np.pi * 8 * x) > 0) * np.exp(-x * 1.5), vol)
def alarm(a, b, f1=880, f2=660, vol=0.05):
    x = a
    while x < b: beep(x, f1, 0.18, vol, True); beep(x + 0.25, f2, 0.18, vol, True); x += 0.6
def click(t0, vol=0.4, pan=None): f = 2600 + rng.random() * 900; add(t0, hp(_ns(900), 2500) * np.exp(-np.arange(900) / 60) + modes([f, f * 1.7], [0.5, 0.25], [160, 220], 900 / SR), vol * 0.8, pan)
def thud(t0, vol=0.5, L=5000, fc=400, pan=None): x = _x(L / SR); f = min(170, 55 + fc * 0.12); add(t0, lp(_ns(L), fc) * np.exp(-np.arange(L) / (L / 7)) * 1.3 + 0.7 * np.sin(2 * np.pi * f * (x + 0.012 * (1 - np.exp(-x * 60)))) * np.exp(-np.arange(L) / (L / 6)), vol, pan, 0.25)
def tone(fq, amp): return np.sin(2 * np.pi * fq * tt) * amp
def ding(t0, f=1568, vol=0.06, d=0.9): add(t0, modes([f, f * 2.0, f * 2.76, f * 5.4], [1, 0.35, 0.3, 0.12], [5, 7, 10, 18], max(d, 0.7)), vol, wet=0.45)
def key(t0, vol=0.14, pan=None): # one mechanical key: strike + body + release
    f = 210 + rng.random() * 90; b = modes([f, f * 2.3, 1900 + rng.random() * 700, 4200], [0.9, 0.5, 0.35, 0.18], [70, 95, 190, 260], 0.09); n = _ns(len(b)); add(t0, b + hp(n, 1800) * np.exp(-np.arange(len(b)) / 90) * 0.8, vol, pan); add(t0 + 0.055, hp(n[:900], 3000) * np.exp(-np.arange(900) / 70), vol * 0.25, pan)
def keys(a, b, vol=0.12):
    x = a + 0.03
    while x < b: key(x, vol * (0.55 + rng.random() * 0.6), (rng.random() - 0.5) * 0.7); x += 0.075 + rng.random() * 0.09 + (0.12 if rng.random() < 0.12 else 0)
def riser(a, b, f0=200, f1=1600, vol=0.05):
    x = _x(b - a); u = x / (b - a); f = f0 * (f1 / f0) ** u; ph = 2 * np.pi * np.cumsum(f) / SR; st = _ns(len(x), True); t_ = sum(np.sin(ph * k * (1 + 0.003 * k)) / k for k in (1, 2, 3)); add(a, (np.stack([t_, np.roll(t_, 300)], 1) * 0.5 + hp(st, 1200) * (u ** 1.5)[:, None] * 0.9) * (u ** 2.2)[:, None], vol, wet=0.4)
def pop(t0, vol=0.12, f=600): x = _x(0.13); add(t0, np.sin(2 * np.pi * (f * x + f * 0.9 / 32 * np.exp(-x * 32) * -1)) * np.exp(-x * 32) * np.minimum(1, x / 0.002) + 0.25 * hp(_ns(len(x)), 3000) * np.exp(-x * 220), vol * 1.1)
def flap(t0, vol=0.08): L = int(0.09 * SR); add(t0, bp(_ns(L), 500, 3000) * np.sin(np.linspace(0, np.pi, L)) * 2, vol)
def bonk(t0, vol=0.15): add(t0, modes([230, 620, 1130], [1, 0.6, 0.3], [16, 28, 45], 0.3), vol); thud(t0, vol * 0.6, 2500, 900)
def fall(t0, d=0.6, vol=0.05): x = _x(d); f = 900 * np.exp(-x * 3) + 150; add(t0, np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-x * 2), vol)
def shutter(t0, vol=0.12): click(t0, vol, 0); click(t0 + 0.06, vol * 0.7, 0); add(t0 + 0.02, hp(_ns(3000), 3000) * np.exp(-np.arange(3000) / 400), vol * 0.3, 0)
def tick(t0, vol=0.08, pan=None): add(t0, modes([3100, 5200], [0.8, 0.4], [180, 260], 0.03), vol, pan)
def coin(t0, vol=0.05):
    for j, f in enumerate([1976, 2637]): ding(t0 + j * 0.06, f, vol, 0.7)
def rustle(a, b, vol=0.03): L = int((b - a) * SR); g = lp(np.repeat(rng.random(L // 900 + 1), 900)[:L].astype(np.float32), 60) ** 2 * 3; add(a, bp(_ns(L, True), 1500, 7000) * g[:, None] * 2, vol)
def gavel(t0, vol=0.4): thud(t0, vol, 4000, 1500); click(t0, vol * 0.8)
def P(n, f=0): a, b = seg(n)[0]; return a + (b - a) * f
def swell(a, b, vol=0.05, fc=700): L = int((b - a) * SR); add(a, lp(hp(_ns(L, True), 200), fc) * (np.sin(np.linspace(0, np.pi, L)) ** 1.5)[:, None], vol)
def heartbeat(a, b, vol=0.25, bpm=90):
    x = a
    while x < b: thud(x, vol, 5000, 120, 0); thud(x + 0.18, vol * 0.7, 5000, 110, 0); x += 60 / bpm
def tty(a, b, vol=0.14):
    x = a
    while x < b: key(x, vol * (0.6 + rng.random() * 0.5), (rng.random() - 0.5) * 0.5); x += 0.062 + rng.random() * 0.04
def bell(t0, vol=0.05): ding(t0, 2093, vol * 1.2, 1.4); click(t0, vol * 0.6)
def door(t0, vol=0.5): thud(t0, vol, 9000, 260); add(t0, modes([92, 187, 411, 760], [1, 0.7, 0.4, 0.2], [14, 18, 28, 40], 0.4), vol * 0.5, wet=0.5); click(t0 + 0.05, vol * 0.4)
def gear(a, b, vol=0.05):
    x = a; k = 0
    while x < b: tick(x, vol * (1 if k % 2 else 0.7), 0.4 if k % 2 else -0.4); x += 0.09; k += 1
def crowd(a, b, vol=0.03): # a room full of people: many short vowel-like murmurs
    L = int((b - a) * SR); out = np.zeros((L, 2), np.float32)
    for v in range(14):
        f0 = 95 + rng.random() * 130; g = lp(np.repeat((rng.random(L // 4200 + 1) > 0.4) * rng.random(L // 4200 + 1), 4200)[:L].astype(np.float32), 30); ph = 2 * np.pi * np.cumsum(f0 * (1 + 0.12 * lp(np.repeat(rng.standard_normal(L // 6000 + 1), 6000)[:L].astype(np.float32), 12))) / SR
        s = sum(np.sin(ph * k) / k for k in range(1, 9)); F = 350 + rng.random() * 500; s = bp(s, F, F * 2.6) * g; p = rng.random() * np.pi / 2; out += np.stack([s * np.cos(p), s * np.sin(p)], 1)
    add(a, out * np.minimum(1, np.minimum(np.arange(L), L - np.arange(L)) / 6000)[:, None] * 1.6, vol, wet=0.6)
def steps(a, b, vol=0.12, d=0.38):
    x = a; k = 0
    while x < b: thud(x, vol, 3500, 420, 0.25 * (-1) ** k); click(x + 0.012, vol * 0.25, 0.25 * (-1) ** k); x += d; k += 1
def radio(a, b, vol=0.04): L = int((b - a) * SR); n = bp(_ns(L), 900, 3200) * (0.5 + 0.5 * (np.sin(np.arange(L) / SR * 23) > -0.3)); add(a, n * np.minimum(1, np.minimum(np.arange(L), L - np.arange(L)) / 2000), vol)   # film15: radio static between beeps
def rumble(a, b, vol=0.2, fc=180): L = int((b - a) * SR); x = np.arange(L) / SR; add(a, lp(_ns(L, True), fc) * np.minimum(1, x / 0.4)[:, None] * np.minimum(1, (b - a - x) / 0.5)[:, None] * (1 + 0.3 * np.sin(x * 9))[:, None], vol)  # film15: rocket / re-entry roar
def wind(a, b, vol=0.03): L = int((b - a) * SR); add(a, bp(_ns(L, True), 200, 900) * (0.6 + 0.4 * np.sin(np.arange(L) / SR * 1.7))[:, None] * np.minimum(1, np.minimum(np.arange(L), L - np.arange(L)) / 8000)[:, None], vol)
for i in range(1, len(shots)):
    if setof.get(shots[i]['shot']) != setof.get(shots[i - 1]['shot']) and shots[i]['shot'] not in globals().get('NO_WHOOSH', ()): whoosh(shots[i]['start'], vol=0.16)  # NO_WHOOSH: cuts that already carry a hit

# ---------------- music: score([(shot, mood), ...]) ----------------
# moods: outage (film24: glitchy club-techno — four-on-the-floor, rolling 16th bass, stuttering square lead, a frozen-PC stutter on beat 4) · stealth (film22: cyber-thriller pulse — sidechained 16th synth bass, kick on 1+3, ghost claps, glass-pluck minor-2nd motif, breathing pad) · descent (film19: driving low-string ostinato + timpani + sonar ping, thickening snare — falling toward something) · grid (film18: 16th synth arpeggio, pulsing saw bass, clock-tick hats, four-on-the-floor; tension that keeps climbing) · heist (film17: muted guitar off-beats, walking synth bass, rim + shaker, brass stabs, muted-trumpet theme) · festive (film16: swing celesta + pizzicato bass + jingle bells + brushed snare, a music-box feel) · space (choir pad, glockenspiel fifths, sub; film15) · hook (pulse, tension) · calm (piano + pizzicato) · wonder (celesta, harp, strings) · eerie (tremolo strings, choir, vibraphone) · dread (low strings, taiko, near-silence)
#        big (full band) · warm (strings + horn theme) · question (solo piano, hanging) . A mood lasts until the next entry. Changes get a cymbal swell / hit by themselves.
KEYS = {'Dm': 62, 'Am': 57, 'Em': 64, 'Cm': 60, 'Gm': 55, 'Bm': 59, 'F#m': 54, 'C#m': 61, 'Fm': 53, 'G#m': 56, 'Ebm': 63, 'Bbm': 58}
PROG = {'min': [(0, 'm'), (8, 'M'), (3, 'M'), (10, 'M')], 'eerie': [(0, 'm'), (1, 'M'), (0, 'm'), (7, 'M')], 'hope': [(3, 'M'), (10, 'M'), (0, 'm'), (8, 'M')]}
THEME = [(0, 7, 1.5), (1.5, 8, .5), (2, 7, 1), (3, 3, 1), (4, 5, 1.5), (5.5, 3, .5), (6, 2, 2), (8, 3, 1.5), (9.5, 5, .5), (10, 7, 1), (11, 10, 1), (12, 8, 1), (13, 7, 1), (14, 5, 2)]
def score(sections, bpm=96, key='Dm', seed=3, vol=1.0):
    r = np.random.default_rng(seed); beat = 60 / bpm; root = KEYS[key]; ev = []; ch = {}
    def note(prog, p, t0, d, v, pan=64):
        c = ch.setdefault((prog, pan), len(ch)); t0 += r.normal(0, 0.006); ev.append((max(0, t0), 'on', c, int(p), int(np.clip(v + r.normal(0, 4), 8, 120)))); ev.append((max(0.02, t0 + d), 'off', c, int(p), 0))
    def drum(p, t0, v): ev.append((max(0, t0 + r.normal(0, 0.004)), 'on', -1, p, int(np.clip(v + r.normal(0, 5), 5, 125)))); ev.append((t0 + 0.2, 'off', -1, p, 0))
    marks = [(0.0 if i == 0 else P(s), m) for i, (s, m) in enumerate(sections)] + [(TOTAL, 'end')]
    for (a, m), (b, m2) in zip(marks[:-1], marks[1:]):
        nb = int(np.ceil((b - a) / beat)); prog = PROG['eerie' if m in ('eerie', 'dread') else 'hope' if m in ('warm', 'wonder') else 'min']; k0 = int(round(a / beat)) // 4
        if a > 0: drum(49 if m in ('big', 'hook') else 51, a, 70 if m in ('big', 'hook') else 40)
        for q in range(nb):                                    # sections start on their own cut, so harmony changes land on the picture
            t0 = a + q * beat; left = b - t0; bar = q // 4; deg, qual = prog[(bar + (k0 if m not in ('eerie', 'dread', 'question') else 0)) % 4]; tri = [0, 3 if qual == 'm' else 4, 7]; R = root + deg - (12 if deg > 5 else 0); L4 = min(4 * beat, left + 0.15); first = q % 4 == 0
            d1 = min(beat, left)
            if m in ('hook', 'big'):
                for h in range(2):
                    if h * beat / 2 < left: note(33, R - 24 + (12 if (q * 2 + h) % 4 == 3 else 0), t0 + h * beat / 2, beat * 0.42, 92)
                for h in range(4):
                    if h * beat / 4 < left: note(45, R + (tri + [12])[(q * 4 + h) * 3 % 4] + (12 if h % 2 else 0), t0 + h * beat / 4, 0.14, 62 + 16 * (h == 0), 84)
                if first:
                    for p in tri: note(48, R + p, t0, L4, 58, 50)
                drum(36, t0, 96 if q % 2 == 0 else 60); drum(42, t0 + beat / 2, 46)
                if q % 2: drum(38 if m == 'big' else 37, t0, 82 if m == 'big' else 60)
                for h in (1, 3): drum(42, t0 + h * beat / 4, 26)
            if m == 'big' and first:
                for p in tri: note(61, R + p, t0, min(beat * 1.2, L4), 66, 74)
            if m == 'calm':
                arp = [0, 7, 12, 12 + tri[1]]
                for h in range(2):
                    if h * beat / 2 < left: note(4, R - 12 + arp[(q * 2 + h) % 4] + (12 if (q // 2) % 2 and h else 0), t0 + h * beat / 2, beat * 0.9, 60 + 12 * (h == 0), 52)
                note(45, R + tri[(q + 1) % 3] + 12, t0 + beat / 2, 0.15, 54, 88)
                if q % 2 == 0: note(32, R - 24, t0, beat * 1.5, 84)
                if first: [note(49, R + p, t0, L4, 38, 50) for p in tri]
                drum(42, t0 + beat / 2, 24)
                if q % 4 == 2: drum(37, t0, 34)
            if m in ('wonder', 'warm'):
                if first: [note(48, R + p + (12 if p == 0 else 0), t0, L4, 56 if m == 'warm' else 48, 50) for p in tri]; note(32, R - 24, t0, L4 * 0.8, 72)
                for h in range(4):
                    if h * beat / 4 < left: note(46, R + [0, 7, 12, 12 + tri[1], 19, 24, 19, 12][(q * 4 + h) % 8], t0 + h * beat / 4, beat, 46, 40)
                if m == 'wonder' and q % 2 == 0: note(8, R + 24 + tri[(q // 2) % 3], t0, beat * 2, 62, 90)
                if m == 'warm' and q % 2 == 0: drum(36, t0, 58)
            if m == 'eerie':
                if first: [note(44, R + p, t0, L4, 50, 46) for p in (0, tri[1], 7)]; note(53, R + 12, t0, L4, 44, 80); note(43, R - 24, t0, L4, 70)
                if q % 2: note(11, R + 12 + [7, 6, 3, 1][(q // 2) % 4], t0 + beat / 2, beat * 2, 52, 92)
                if q % 4 == 3: drum(41, t0 + beat / 2, 38)
            if m == 'dread' and first:
                note(43, R - 24, t0, L4, 88); note(44, R - 11, t0, L4, 42, 40); note(116, 40, t0, 1, 96)
            if m == 'space':                                     # film15: cold, wide, floating (choir pad, glock pulse in fifths, sub drone)
                if first: [note(52, R + p, t0, L4, 44, 40) for p in (0, 7, 12 + tri[1])]; note(89, R - 12, t0, L4, 50, 88); note(38, R - 24, t0, L4, 64)
                for h in range(2):
                    if h * beat / 2 < left: note(9, R + 24 + [0, 7, 14, 7, 12, 19, 14, 7][(q * 2 + h) % 8], t0 + h * beat / 2, beat * 1.2, 40 + 8 * (h == 0), 30 if (q + h) % 2 else 98)
                if q % 4 == 0: drum(45, t0, 44)
                drum(42, t0 + beat / 2, 14)
            if m == 'festive':                                   # film16: a swung, twinkly holiday groove (celesta melody fragments, pizzicato walking bass, jingle bells on the off-beats)
                sw = beat * 0.62                                 # swing: the 2nd eighth comes late
                note(45, R - 12 + [0, 7, 12, 7][q % 4], t0, beat * 0.5, 74, 54)
                if left > sw: note(45, R - 12 + [4 if qual == 'M' else 3, 9, 10, 5][q % 4], t0 + sw, beat * 0.3, 58, 54)
                note(8, R + 12 + (tri + [12])[(q * 2) % 4], t0, beat * 0.45, 58, 92); 
                if left > sw: note(8, R + 12 + (tri + [12])[(q * 2 + 1) % 4] + 12 * (q % 4 == 3), t0 + sw, beat * 0.3, 46, 92)
                if first: [note(48, R + p, t0, L4, 40, 40) for p in tri]; note(10, R + 24 + tri[2], t0, beat * 2, 44, 100)
                drum(83, t0 + sw, 40 + 14 * (q % 2)); drum(83, t0, 26)
                if q % 2: drum(38, t0, 30)
                if q % 4 == 0: drum(36, t0, 52)
            if m == 'heist':                                     # film17: a spy/heist groove (muted staccato guitar on the off-beats, walking synth-bass ostinato in octaves, tight rim + shaker, brass stabs on bar starts)
                bl = [0, 0, 12, 0, 10, 0, 7, 6][(q * 2) % 8]; bl2 = [0, 12, 0, 10, 0, 7, 6, 3][(q * 2) % 8]
                note(38, R - 24 + bl, t0, beat * 0.38, 92, 60)
                if left > beat / 2: note(38, R - 24 + bl2, t0 + beat / 2, beat * 0.3, 74, 60)
                if left > beat / 2: note(28, R + tri[(q + 1) % 3], t0 + beat / 2, 0.09, 66, 36); note(28, R + 12 + tri[q % 3], t0 + beat / 2, 0.09, 52, 36)
                if first: note(61, R + 12, t0, beat * 0.35, 76, 92); note(61, R + 12 + tri[1], t0, beat * 0.35, 68, 92); note(49, R + 7, t0, L4, 34, 70)
                if q % 4 == 3 and left > beat * 0.75: note(61, R + 11, t0 + beat * 0.75, 0.12, 70, 92)
                drum(37, t0 + beat / 2 * (q % 2), 44); drum(70, t0, 30); drum(70, t0 + beat / 2, 22)
                if q % 2 == 0: drum(36, t0, 70)
                if q % 4 == 3: drum(36, t0 + beat * 0.75, 50)
            if m == 'grid':                                      # film18: the power grid humming toward overload (16th-note synth arpeggio, pulsing saw bass, clock-tick hats, kick on every beat, a rising string pad)
                arp = [0, 7, 12, 7, 3 if qual == 'm' else 4, 7, 12, 15 if qual == 'm' else 16]
                for h in range(4):
                    if h * beat / 4 < left: note(81, R + 12 + arp[(q * 4 + h) % 8], t0 + h * beat / 4, beat * 0.2, 54 + 14 * (h == 0), 30 + 68 * ((q * 4 + h) % 2))
                for h in range(2):
                    if h * beat / 2 < left: note(39, R - 24 + (7 if (q * 2 + h) % 8 == 7 else 0), t0 + h * beat / 2, beat * 0.4, 88, 64)
                if first: [note(49, R + p, t0, L4, 46, 54) for p in tri]; note(50, R + 24, t0, L4, 40, 74)
                drum(36, t0, 84); [drum(42, t0 + h * beat / 4, 18 + 16 * (h == 2)) for h in range(4) if h * beat / 4 < left]
                if q % 2: drum(39, t0, 54)
            if m == 'descent':                                   # film19: a lander falling toward the ground (driving 8th-note low string ostinato on two notes, timpani on bar starts, a sonar-like celesta ping every 2 beats, brushed snare 16ths that thicken through the section)
                pr = (t0 - a) / max(1e-3, b - a)
                for h in range(2):
                    if h * beat / 2 < left: note(48, R - 12 + [0, 0, 1 if qual == 'm' else 2, 0][(q * 2 + h) % 4], t0 + h * beat / 2, beat * 0.36, 70 + 12 * (h == 0), 44); note(43, R - 24, t0 + h * beat / 2, beat * 0.36, 66, 58)
                if first: drum(41, t0, 92); note(47, R - 24, t0, beat, 96, 64); [note(49, R + p, t0, L4, 42, 80) for p in (0, 7, 12 + tri[1])]
                if q % 2 == 0: note(8, R + 24 + [7, 12, 3 if qual == 'm' else 4, 10][(q // 2) % 4], t0, beat * 1.4, 50, 100)
                for h in range(4):
                    if h * beat / 4 < left and (h % 2 == 0 or pr > 0.4): drum(38, t0 + h * beat / 4, 14 + int(26 * pr) + 10 * (h == 0))
                if q % 2: drum(42, t0 + beat / 2, 30)
            if m == 'trap':                                      # film20: dark trap / money beat (half-time: kick on 1 and the 'and' of 3, clap on 3, 16th hats with triplet rolls every 2nd bar, long 808-style sub notes, a music-box bell motif, a cold pad)
                bq = q % 4
                if bq == 0: note(38, R - 24, t0, min(beat * 2.6, left), 104, 64); note(87, R - 12, t0, min(beat * 0.5, left), 40, 64)
                if bq == 2 and left > beat * 0.5: note(38, R - 24 + (7 if (q // 4) % 2 else -2), t0 + beat * 0.5, min(beat * 1.4, left - beat * 0.5), 96, 64)
                if bq == 0: drum(36, t0, 104)
                if bq == 2: drum(36, t0 + beat * 0.5, 84); drum(39, t0, 92); drum(38, t0, 54)
                roll = (q // 4) % 2 == 1 and bq == 3
                for h in range(6 if roll else 4):
                    dt = h * beat / (6 if roll else 4)
                    if dt < left: drum(42, t0 + dt, 30 + 18 * (h % 2 == 0) + (10 * h if roll else 0))
                if bq == 1: drum(46, t0 + beat / 2, 36)
                if first: [note(89, R + p, t0, L4, 44, 40) for p in tri]
                mel = [12, 15, 19, 17, 15, 12, 10, 7][(q // 2) % 8] if qual == 'm' else [12, 16, 19, 17, 16, 12, 11, 7][(q // 2) % 8]
                if q % 2 == 0: note(10, R + 12 + mel, t0, beat * 0.9, 64, 92); note(10, R + mel, t0 + beat * 0.5, beat * 0.4, 40, 30)
            if m == 'bigbeat':                                   # film21: late-90s big beat (a syncopated breakbeat with ghost snares, an acid-style synth bass that jumps octaves, off-beat brass/saw stabs, a scratchy vinyl hiss feel from shaker 16ths)
                bq = q % 4; brk = [(0, 36, 104), (0.75, 36, 70), (1.0, 38, 98), (1.75, 38, 34), (2.5, 36, 92), (3.0, 38, 100), (3.5, 38, 40), (3.75, 36, 60)]
                for off, dr, v in brk:
                    if int(off) == bq and (off - bq) * beat < left: drum(dr, t0 + (off - bq) * beat, v)
                for h in range(4):
                    if h * beat / 4 < left: drum(42 if h % 2 == 0 else 69, t0 + h * beat / 4, 34 + 14 * (h == 2)); 
                    if h * beat / 4 < left: note(87, R - 24 + [0, 12, 0, 7, 0, 12, 10, 12][(q * 4 + h) % 8] + (3 if qual == 'm' and (q * 4 + h) % 16 == 13 else 0), t0 + h * beat / 4, beat * 0.2, 70 + 20 * (h == 0), 64)
                if left > beat / 2 and bq in (1, 3): note(62, R + 12 + tri[1], t0 + beat / 2, beat * 0.22, 76, 80); note(62, R + 12 + 7, t0 + beat / 2, beat * 0.22, 70, 80)
                if first: [note(81, R + p, t0, beat * 0.3, 56, 40) for p in tri]; note(50, R + 12, t0, L4, 34, 70)
                if bq == 3 and (q // 4) % 2 == 1: drum(49, t0 + beat * 0.5, 50)
            if m == 'stealth':                                   # film22: cyber-thriller pulse (sidechained 16th synth bass on the root, tight kick on 1+3, ghost claps, off-beat hats, a cold glass pluck playing a creeping minor-2nd motif, a dark pad that breathes)
                bq = q % 4
                for h in range(4):
                    dt = h * beat / 4
                    if dt < left: note(38, R - 24 + (12 if (q * 4 + h) % 8 == 6 else 0) + (1 if (q * 4 + h) % 16 == 15 else 0), t0 + dt, beat * 0.2, 54 + 30 * (h == 2) + 14 * (h == 3), 64)
                if bq in (0, 2): drum(36, t0, 100 if bq == 0 else 86)
                if bq in (1, 3): drum(39, t0, 46); drum(37, t0 + beat * 0.75, 22)
                if left > beat / 2: drum(42, t0 + beat / 2, 40)
                if bq == 3 and (q // 4) % 2: drum(46, t0 + beat * 0.5, 34)
                if first: [note(95, R + p - 12, t0, L4, 40, 64) for p in tri]; note(89, R + 7, t0, L4, 30, 54)
                mot = [0, 1, 0, 7, 3, 1, 0, -2][(q + (q // 8)) % 8]
                if q % 2 == 0 or (q // 4) % 2: note(98, R + 12 + mot, t0 + (beat * 0.5 if q % 2 else 0), beat * 0.4, 58 + 10 * (q % 4 == 0), 78)
            if m == 'noir':                                      # film23: a late-night detective/noir groove for a hacker on the run (walking upright bass in quarters with chromatic approach notes, swung brushed ride + rim on 2 and 4, vibraphone comping on the swung off-beat, a muted-trumpet answer every 2nd bar)
                sw = beat * 0.64; bq = q % 4; nxt = prog[(bar + 1 + k0) % 4][0]; Rn = root + nxt - (12 if nxt > 5 else 0)
                walk = [0, tri[1], 7, (Rn - R) + (-1 if (Rn - R) % 12 else 1)][bq]
                note(32, R - 24 + walk, t0, beat * 0.85, 88 + 8 * (bq == 0), 60)
                drum(51, t0, 40 + 10 * (bq % 2)); 
                if left > sw: drum(51, t0 + sw, 26)
                if bq % 2: drum(37, t0, 46); drum(38, t0 + sw, 14)
                if bq == 0: drum(36, t0, 48)
                if left > sw and bq in (1, 3): [note(11, R + p + (12 if p < 5 else 0), t0 + sw, beat * 0.5, 44, 40) for p in (tri[1], 7, 10)]
                if first: note(0, R - 12, t0, L4, 40, 70); note(0, R - 12 + 7, t0, L4, 36, 70)
                if bq == 2 and (q // 4) % 2 and left > beat: [note(59, R + 12 + d_, t0 + j * beat / 2 + (sw - beat / 2) * (j % 2), beat * 0.42, 62 - 4 * j, 88) for j, d_ in enumerate([7, 10, 7, 3])]
            if m == 'chase':                                     # film23: the manhunt closing in (16th staccato strings on root/fifth, tom pattern, four-on-the-floor kick, brass hits on bar starts, a high string tremolo that climbs through the section)
                pr = (t0 - a) / max(1e-3, b - a)
                for h in range(4):
                    if h * beat / 4 < left: note(48, R - 12 + [0, 0, 7, 0, 12, 0, 7, 3 if qual == 'm' else 4][(q * 4 + h) % 8], t0 + h * beat / 4, beat * 0.16, 70 + 16 * (h == 0), 34 + 60 * (h % 2))
                note(33, R - 24, t0, beat * 0.4, 96); drum(36, t0, 92); drum(42, t0 + beat / 2, 36)
                if bq_ := q % 2: drum(38, t0, 70)
                if q % 4 == 3: [drum(47 - 2 * j, t0 + j * beat / 4, 60 + 8 * j) for j in range(4) if j * beat / 4 < left]
                if first or q % 4 == 0: note(61, R + 12, t0, beat * 0.3, 74, 80); note(61, R + 12 + tri[1], t0, beat * 0.3, 70, 80)
                if q % 2 == 0: note(44, R + 24 + int(round(pr * 5)) * (2 if pr < 0.6 else 1), t0, beat * 2, 34 + int(30 * pr), 96)
            if m == 'outage':                                    # film24: a glitchy club-techno pulse for a world of crashing screens (four-on-the-floor kick, off-beat open hats, rolling 16th synth bass that jumps octaves, clap on 2 and 4, a square-lead motif that stutters on the 4th beat like a frozen PC, a cold pad; a sub drop every 4th bar)
                bq = q % 4
                for h in range(4):
                    dt = h * beat / 4
                    if dt < left: note(39, R - 24 + (12 if h in (2,) else 0) + (7 if (q * 4 + h) % 16 == 14 else 0), t0 + dt, beat * 0.18, 60 + 26 * (h == 0) + 12 * (h == 2), 64)
                drum(36, t0, 104 if bq == 0 else 92)
                if left > beat / 2: drum(46, t0 + beat / 2, 44)
                if bq in (1, 3): drum(39, t0, 70)
                drum(42, t0 + beat * 0.25, 22); drum(42, t0 + beat * 0.75, 26)
                if first: [note(89, R + p - 12, t0, L4, 38, 64) for p in tri]
                if first and bar % 4 == 3: note(38, R - 36, t0, L4, 100, 64)
                mot = [0, 3, 7, 10, 7, 3, 12, 10][(q * 2) % 8]
                if bq < 3: note(80, R + 12 + mot, t0, beat * 0.3, 50, 80); note(80, R + 12 + [0, 3, 7, 10, 7, 3, 12, 10][(q * 2 + 1) % 8], t0 + beat / 2, beat * 0.3, 44, 48)
                elif left > beat: [note(80, R + 12 + mot, t0 + j * beat / 8, beat / 10, 46, 64 + 40 * (j % 2 * 2 - 1) // 2) for j in range(6)]
            if m == 'question':
                if first: [note(0, R - 12 + p, t0, L4, 46, 58) for p in (0, 7)]; note(48, R + 7, t0, L4, 30, 50)
                note(0, R + 12 + [7, 3, 2, 0][q % 4], t0, beat * 1.6, 52, 66)
        if m in ('big', 'warm', 'hook', 'wonder', 'calm', 'festive', 'heist', 'grid', 'descent', 'trap', 'bigbeat', 'stealth', 'noir', 'chase', 'outage'):      # the film's own theme, on a different lead in each mood
            lead, oc, v = {'big': (60, 0, 78), 'warm': (60, 0, 66), 'hook': (11, 12, 58), 'wonder': (73, 12, 52), 'calm': (71, 0, 44), 'festive': (9, 12, 54), 'heist': (57, 0, 56), 'grid': (82, 12, 50), 'descent': (56, 0, 50), 'trap': (81, 12, 42), 'bigbeat': (80, 12, 44), 'stealth': (81, 0, 36), 'noir': (59, 0, 50), 'chase': (61, 0, 48), 'outage': (81, 0, 40)}[m]
            for off, p, d in THEME:
                if m in ('calm', 'hook', 'festive', 'heist', 'grid', 'descent', 'trap', 'bigbeat', 'stealth', 'noir', 'chase', 'outage') and off < 4: continue
                if off * beat < b - a - 0.1: note(lead, root + p + oc, a + off * beat, d * beat * 0.95, v, 70)
        if m2 in ('big', 'hook', 'warm') and b - a > 1.6: [drum(41 + 2 * (i % 3), b - (4 - i) * beat / 4, 40 + i * 14) for i in range(4)]
    td = tempfile.mkdtemp(); y = np.zeros((N, 2), np.float32)                      # MIDI has 15 melodic channels, so instruments are rendered in groups (drums go with the first)
    for g in range(len(ch) // 15 + 1):
        mf = mido.MidiFile(ticks_per_beat=960); tr = mido.MidiTrack(); mf.tracks.append(tr); tr.append(mido.MetaMessage('set_tempo', tempo=500000)); cc = lambda c: 9 if c < 0 else c % 15 + (c % 15 >= 9)
        for (pg, pan), c in ch.items():
            if c // 15 == g: tr.append(mido.Message('program_change', channel=cc(c), program=pg)); tr.append(mido.Message('control_change', channel=cc(c), control=10, value=pan)); tr.append(mido.Message('control_change', channel=cc(c), control=93, value=20))
        last = 0
        for t0, kind, c, p, v in sorted(ev, key=lambda e: (e[0], e[1] == 'on')):
            if (0 if c < 0 else c // 15) == g: tk = int(t0 * 1920); tr.append(mido.Message('note_' + kind, channel=cc(c), note=p, velocity=v, time=tk - last)); last = tk
        mf.save(td + '/m.mid'); subprocess.run(['fluidsynth', '-ni', '-q', '-R', '0', '-g', '0.35', '-r', str(SR), '-F', td + '/m.wav', SF2, td + '/m.mid'], check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
        raw = np.frombuffer(subprocess.check_output(['ffmpeg', '-loglevel', 'error', '-i', td + '/m.wav', '-f', 'f32le', '-ac', '2', '-ar', str(SR), '-']), np.float32).reshape(-1, 2); n_ = min(N, len(raw)); y[:n_] += raw[:n_]
    mus[:] += y / (np.sqrt(np.mean(y ** 2)) + 1e-9) * 0.075 * vol
    print('music:', len(ev) // 2, 'notes,', len(ch), 'instruments')

# ---------------- master ----------------
def _ir(T, bright, pre): x = _x(T * 1.3); n = np.stack([rng.standard_normal(len(x)), rng.standard_normal(len(x))], 1).astype(np.float32); h_ = lp(hp(n, 180), bright) * np.exp(-x * 6.9 / T)[:, None] * np.minimum(1, x / pre)[:, None]; return h_ / np.sqrt((h_ ** 2).sum(0))
def _rev(x, ir): return np.stack([fftconvolve(x[:, c], ir[:, c])[:N] for c in (0, 1)], 1).astype(np.float32)
def voice_chain(v):
    af = 'highpass=f=85,equalizer=f=240:t=q:w=1.1:g=-2,equalizer=f=3400:t=q:w=0.9:g=2.5,equalizer=f=9500:t=q:w=0.8:g=1.5,acompressor=threshold=-21dB:ratio=3:attack=5:release=110:makeup=1.8,deesser=i=0.35'
    y = np.frombuffer(subprocess.run(['ffmpeg', '-loglevel', 'error', '-f', 'f32le', '-ac', '1', '-ar', str(SR), '-i', '-', '-af', af, '-f', 'f32le', '-ar', str(SR), '-ac', '1', '-'], input=v.astype(np.float32).tobytes(), capture_output=True, check=True).stdout, np.float32); o = np.zeros(N, np.float32); o[:min(N, len(y))] = y[:N]; return o
def master(mus_db=-18, sfx_db=-20):
    """balance is set by level under the voice: music mus_db and effects sfx_db relative to the voice RMS, before ducking"""
    v = voice_chain(voice); sp = np.abs(voice) > 0.02; rms = lambda x: np.sqrt(np.mean(x ** 2)) + 1e-9
    v *= 0.14 / rms(v[sp]); V = np.stack([v, v], 1) + _rev(np.stack([v, v], 1), _ir(0.35, 5000, 0.004)) * 0.05
    M = mus + _rev(mus, _ir(1.9, 4200, 0.012)) * 0.28; F = sfx + _rev(wetb, _ir(1.3, 5000, 0.006))
    M *= 0.14 * 10 ** (mus_db / 20) / rms(M) * 1.9; F *= 1.0
    e = lp(np.abs(v), 6); e = np.roll(e, -int(0.06 * SR)); e = np.clip(e / (np.percentile(e, 90) + 1e-9), 0, 1); dM = (1 - 0.55 * e)[:, None]; dF = (1 - 0.35 * e)[:, None]
    k_ = 0.14 * 10 ** (sfx_db / 20) / rms((F * dF)[sp]); F *= np.clip(k_, 0.3, 3)
    db = lambda x: round(20 * np.log10(rms(x)), 1); print('dB under speech: voice', db(V[sp]), 'music', db((M * dM)[sp]), 'sfx', db((F * dF)[sp]))
    mx = V + M * dM + F * dF; fd = np.minimum(1, np.minimum(tt / 0.02, (TOTAL - tt) / 1.2)); mx = np.tanh(mx * fd[:, None] * 1.4) / 1.4
    k = SR // 30; a = np.sqrt(np.convolve(voice ** 2, np.ones(k) / k, 'same'))[::k]; a = np.clip(a / (np.percentile(a[a > 0.01], 85) + 1e-9), 0, 1); amp = [round(float(q), 2) for q in a]   # lip sync, one value per film frame
    return mx / (np.abs(mx).max() + 1e-9) * 0.9, amp

def jingle(t0, d=0.6, vol=0.05):   # film16: a shake of sleigh bells (many tiny bright bells, slightly random)
    for k in range(int(d * 22)): f = 5200 + rng.random() * 2600; add(t0 + k / 22 + rng.random() * 0.015, modes([f, f * 1.37, f * 2.1], [0.6, 0.35, 0.2], [60, 80, 110], 0.12), vol * (0.5 + 0.5 * np.sin(np.pi * k / max(1, d * 22))), rng.random() * 1.2 - 0.6, 0.3)
def mailsend(t0, vol=0.1):         # film16: a 1980s mainframe 'send': two quick relay clicks + a short data chirp
    click(t0, vol); click(t0 + 0.05, vol * 0.7); x = _x(0.14); add(t0 + 0.06, np.sign(np.sin(2 * np.pi * (1200 + 900 * (np.sin(2 * np.pi * 37 * x) > 0)) * x)) * np.exp(-x * 14) * 0.5, vol * 0.4, None, 0.1)
def hum(a, b, vol=0.03, f=60):     # film16: mains hum of a room full of machines
    L = int((b - a) * SR); x = np.arange(L) / SR; add(a, (np.sin(2 * np.pi * f * x) + 0.5 * np.sin(2 * np.pi * f * 2 * x) + 0.25 * np.sin(2 * np.pi * f * 3 * x)) * np.minimum(1, np.minimum(x, (b - a) - x) / 0.2), vol)
def powerdown(t0, vol=0.3, d=1.6): # film16: machines winding down (falling whine + thump)
    x = _x(d); f = 900 * np.exp(-x * 2.2) + 40; add(t0, (np.sin(2 * np.pi * np.cumsum(f) / SR) * 0.6 + lp(_ns(len(x)), 300) * 0.5) * np.exp(-x * 1.2), vol); thud(t0, vol * 1.2, 6000, 200)
def whine(a, b, f0=300, f1=900, vol=0.04, wob=0.0):   # film17: a machine spinning up or down (gliding tone + harmonics + air), wob = wobble depth for a failing rotor
    L = int((b - a) * SR); x = np.arange(L) / SR; k = x / max(1e-3, b - a); f = f0 + (f1 - f0) * (k * k * (3 - 2 * k)); ph = 2 * np.pi * np.cumsum(f * (1 + wob * np.sin(2 * np.pi * 7 * x))) / SR
    add(a, (np.sin(ph) + 0.35 * np.sin(2 * ph + 1) + 0.15 * np.sin(3.01 * ph) + 0.25 * bp(_ns(L), 900, 4000)) * np.minimum(1, np.minimum(x / 0.15, (b - a - x) / 0.2)), vol)
def shatter(t0, vol=0.3):          # film17: metal tube bursting: crack + ringing metal + debris
    thud(t0, vol, 4000, 900); x = _x(1.2); add(t0, modes([1180, 1730, 2650, 3900, 5210], [0.6, 0.5, 0.35, 0.3, 0.2], [6, 8, 11, 15, 20], 1.2) + hp(_ns(len(x)), 3500) * np.exp(-x * 9) * 0.8, vol * 0.5, None, 0.35)
    for k in range(9): click(t0 + 0.12 + k * 0.07 + rng.random() * 0.05, vol * 0.25 * (1 - k / 10))
def tape(a, b, vol=0.03):          # film17: tape recorder: hiss + reel motor + wow
    L = int((b - a) * SR); x = np.arange(L) / SR; add(a, (hp(_ns(L), 4000) * 0.6 + 0.4 * np.sin(2 * np.pi * 95 * x * (1 + 0.01 * np.sin(2 * np.pi * 0.8 * x)))) * np.minimum(1, np.minimum(x, (b - a) - x) / 0.1), vol)
def ring(t0, n=2, vol=0.06):       # film17: office desk phone ring (two-tone bell bursts)
    for i in range(n):
        x = _x(0.9); add(t0 + i * 1.4, (np.sin(2 * np.pi * 1300 * x) + np.sin(2 * np.pi * 1650 * x)) * (np.sin(2 * np.pi * 20 * x) > 0) * np.minimum(1, (0.9 - x) / 0.05), vol, 0.2, 0.25)

def zap(t0, vol=0.3, d=0.7):        # film18: high-voltage arc / flashover: a hard crack, then crackling bursts over a 60 Hz buzz
    thud(t0, vol, 3000, 1400); x = _x(d); env = np.exp(-x * 4.5); bz = np.sign(np.sin(2 * np.pi * 120 * x)) * 0.25 + np.sin(2 * np.pi * 60 * x) * 0.3
    cr = hp(_ns(len(x)), 1800) * (rng.random(len(x)) < 0.004 + 0.02 * env).astype(np.float32) * 6; add(t0, (bz + cr + hp(_ns(len(x)), 900) * 0.4) * env, vol * 0.6, None, 0.3)
def cicadas(a, b, vol=0.02):         # film18: hot summer afternoon (pulsing high buzz of cicadas, slowly breathing)
    L = int((b - a) * SR); x = np.arange(L) / SR; am = (0.5 + 0.5 * np.sin(2 * np.pi * 38 * x)) * (0.6 + 0.4 * np.sin(2 * np.pi * 0.35 * x)); add(a, bp(_ns(L), 4200, 6200) * am * np.minimum(1, np.minimum(x, (b - a) - x) / 0.4), vol, 0.3)
def phonebeep(t0, n=3, vol=0.05):    # film18: early-2000s desk phone (electronic warble)
    for i in range(n):
        x = _x(0.5); add(t0 + i * 0.9, np.sign(np.sin(2 * np.pi * (1000 + 300 * (np.sin(2 * np.pi * 16 * x) > 0)) * x)) * 0.4 * np.minimum(1, (0.5 - x) / 0.04), vol, -0.2, 0.2)

def quindar(t0, vol=0.05, out=False):   # film19: the short radio 'beep' that opens (2525 Hz) or closes (2475 Hz) each Mission Control transmission
    x = _x(0.25); f = 2475 if out else 2525; add(t0, np.sin(2 * np.pi * f * x) * np.minimum(1, np.minimum(x, 0.25 - x) / 0.006), vol, 0.1, 0.08)
def masteralarm(a, b, vol=0.05):        # film19: cockpit master alarm: a harsh two-tone warble (~750/2500 Hz) pulsing ~2.5x a second, band-limited like a headset
    L = int((b - a) * SR); x = np.arange(L) / SR; w = np.where(np.sin(2 * np.pi * 10 * x) > 0, 750, 2500); y = np.sign(np.sin(2 * np.pi * np.cumsum(w) / SR)) * (np.sin(2 * np.pi * 2.5 * (x + a)) > -0.2)
    add(a, bp(y.astype(np.float32), 400, 3500) * np.minimum(1, np.minimum(x, (b - a) - x) / 0.02), vol, 0.0, 0.1)
def thruster(a, b, vol=0.1, rough=0.3):  # film19: a rocket engine heard through the hull: low roar + hiss + slow throttle wobble (rough = crackle)
    L = int((b - a) * SR); x = np.arange(L) / SR; st = _ns(L, True); env = np.minimum(1, np.minimum(x / 0.3, (b - a - x) / 0.4)) * (1 + 0.15 * np.sin(2 * np.pi * 0.7 * x))
    y = lp(lp(st, 220), 220) * 5 + bp(st, 800, 3000) * 0.25 + hp(st, 2500) * rough * (rng.random((L, 1)) < 0.02) * 2; add(a, y * env[:, None], vol, None, 0.15)
def breath(t0, vol=0.08, d=1.1):        # film19: a long relieved exhale (shaped breathy noise)
    x = _x(d); e = np.sin(np.pi * np.minimum(1, x / d)) ** 0.7 * np.exp(-x * 1.2); add(t0, bp(_ns(len(x)), 300, 2400) * e * 1.5, vol, None, 0.3)

def coins(a, b, vol=0.05, rate=14):      # film20: a stream of coins clinking and sliding (many small bright metal ticks, random pitch, plus a soft hiss of sliding)
    n = max(1, int((b - a) * rate))
    for i in range(n):
        t0 = a + (b - a) * (i + rng.random() * 0.8) / n; f = 2600 + rng.random() * 3200; add(t0, modes([f, f * 1.48, f * 2.31], [1, 0.5, 0.3], [40, 55, 80], 0.18), vol * (0.5 + 0.5 * rng.random()), pan=rng.random() * 2 - 1, wet=0.3)
    L = int((b - a) * SR); add(a, bp(_ns(L, True), 3000, 9000) * np.minimum(1, np.minimum(np.arange(L), L - np.arange(L)) / (0.1 * SR))[:, None] * 0.6, vol * 0.25)
def coindrop(t0, vol=0.08):              # film20: one coin landing and ringing out (spin-down rattle)
    for k in range(7): add(t0 + 0.5 * (1 - 0.72 ** k) / 0.28 * 0.12, modes([3100, 4570, 7100], [1, 0.5, 0.25], [25, 35, 50], 0.25), vol * 0.8 ** k)
def flash(t0, vol=0.08):                 # film20: a press camera flash (capacitor whine up + shutter click + pop)
    x = _x(0.35); add(t0 - 0.35, np.sin(2 * np.pi * np.cumsum(3000 + 6000 * x / 0.35) / SR) * (x / 0.35) ** 2 * 0.15, vol * 0.4); shutter(t0, vol); pop(t0 + 0.01, vol * 0.5, 1800)
def cabin(a, b, vol=0.04):               # film20: inside a jet at night (low engine roar + air hiss)
    rumble(a, b, vol, 160); L = int((b - a) * SR); add(a, bp(_ns(L, True), 400, 2400) * np.minimum(1, np.minimum(np.arange(L), L - np.arange(L)) / (0.3 * SR))[:, None] * 0.5, vol * 0.5)

# ---- film21: fireworks (same plan as fwPlan in common.js), split-flap clatter, dial-up modem, VHS tape, dot-matrix printer ----
def _rnd(i): x = np.sin(i * 127.1 + 3.7) * 43758.5453; return x - np.floor(x)
def fwplan(a, b, rate, seed=1):
    out = []; i = 0
    while a + i / rate < b:
        t = a + (i + 0.6 * _rnd(i * 3.1 + seed)) / rate; R = lambda k: _rnd(i * 7.7 + seed * 3.3 + k); out.append((t, t + 0.7 + 0.2 * R(1), R(2) * 2 - 1)); i += 1
    return out
def firework(t0, tb, vol=0.08, pan=0.0, far=1.0):   # launch whistle (rising, thin) + burst crack + crackling glitter tail; far > 1 = more distant (darker, later reverb)
    d = max(0.2, tb - t0); x = _x(d); f = 900 + 1700 * (x / d) ** 1.4; add(t0, (np.sin(2 * np.pi * np.cumsum(f) / SR) * 0.25 + hp(_ns(len(x)), 3000) * 0.3) * np.minimum(1, x / 0.05) * 0.5, vol * 0.35 / far, pan, wet=0.3)
    L = int(0.5 * SR); add(tb, lp(_ns(L), 2400 / far) * np.exp(-np.arange(L) / (SR * 0.06)) * 2.2, vol / far, pan, wet=0.55); boom(tb, vol * 0.5 / far, 55, 1.2)
    for k in range(18): add(tb + 0.25 + _rnd(k + t0) * 1.6, hp(_ns(500), 2500) * np.exp(-np.arange(500) / 80), vol * 0.25 / far * (1 - k / 22), pan + (_rnd(k * 3 + t0) - 0.5) * 0.6, wet=0.4)
def flapclack(t0, n=8, vol=0.06, d=0.35):   # a split-flap board changing: a burst of small plastic flaps
    for k in range(n): click(t0 + d * _rnd(k + t0 * 3) * (k / n) ** 0.7, vol * (0.6 + 0.4 * _rnd(k * 5 + t0)), (_rnd(k * 2 + t0) - 0.5) * 0.8)
def modem(t0, d=2.0, vol=0.04):   # 1990s dial-up handshake: dial tones, answer tone, then the hissing warble
    x = _x(d); y = np.zeros(len(x), np.float32); q = len(x)
    a1 = int(0.18 * q); y[:a1] = np.sin(2 * np.pi * 1209 * x[:a1]) + np.sin(2 * np.pi * 697 * x[:a1]); a2 = int(0.4 * q); y[a1:a2] = np.sin(2 * np.pi * 2100 * x[a1:a2]) * (np.sin(2 * np.pi * 7 * x[a1:a2]) > -0.5)
    y[a2:] = bp(_ns(q - a2), 900, 3200) * 2 * (1 + np.sin(2 * np.pi * 37 * x[a2:])) + np.sin(2 * np.pi * (1650 + 400 * np.sign(np.sin(2 * np.pi * 9 * x[a2:]))) * x[a2:]) * 0.4
    add(t0, y * 0.35, vol, wet=0.12)
def vhs(t0, vol=0.08):   # a VHS tape pushed into a slot: plastic clunk, a motor whirr spinning up
    thud(t0, vol * 1.4, 3000, 1200); click(t0 + 0.05, vol); x = _x(0.9); f = 70 + 90 * np.minimum(1, x / 0.4); add(t0 + 0.12, lp(np.sign(np.sin(2 * np.pi * np.cumsum(f) / SR)), 900) * np.minimum(1, x / 0.1) * np.exp(-x * 1.5) * 0.4, vol * 0.6)
def printer(a, b, vol=0.05):   # dot-matrix receipt printer: buzzing lines with short pauses
    L = int((b - a) * SR); x = np.arange(L) / SR; g = (np.sin(2 * np.pi * 3.2 * x) > -0.35).astype(np.float32); add(a, bp(_ns(L), 1200, 5000) * (0.6 + 0.4 * np.sign(np.sin(2 * np.pi * 220 * x))) * g, vol)

def glitch(t0, d=0.35, vol=0.06):        # film22: a digital glitch: chopped sample-and-hold square bursts + bit-crushed noise, stuttering
    x = _x(d); n = len(x); hold = np.repeat(rng.random(n // 400 + 1) * 2 - 1, 400)[:n]; sq = np.sign(np.sin(2 * np.pi * (300 + 900 * (hold > 0)) * x)); gate = (np.sin(2 * np.pi * 23 * x) > -0.2) * (rng.random(n // 1200 + 1).repeat(1200)[:n] > 0.35)
    add(t0, (0.6 * sq + 0.5 * np.round(_ns(n) * 4) / 4) * gate * np.exp(-x * 3) * 0.6, vol, wet=0.1)
def unlock(t0, vol=0.12):                # film22: a key turning in a heavy lock: scrape, three ratchet ticks, a deep clunk
    rustle(t0, t0 + 0.18, vol * 0.25); [tick(t0 + 0.12 + 0.07 * i, vol * 0.8) for i in range(3)]; thud(t0 + 0.36, vol * 1.2, 4000, 900); add(t0 + 0.36, modes([180, 410, 820], [1, 0.5, 0.25], [10, 16, 24], 0.6), vol * 0.5, wet=0.4)
def serverfans(a, b, vol=0.03):          # film22: a data-centre hall: fan wash + 120/240 Hz hum + faint relay chatter
    L = int((b - a) * SR); x = np.arange(L) / SR; env = np.minimum(1, np.minimum(x / 0.3, (b - a - x) / 0.3)); add(a, (bp(_ns(L, True), 300, 2500) * 0.8 + (0.25 * np.sin(2 * np.pi * 120 * x) + 0.12 * np.sin(2 * np.pi * 240 * x))[:, None]) * env[:, None], vol)
def creak(t0, d=0.6, vol=0.08):          # film22: a small door creaking open (gliding resonant squeak + wood knock)
    x = _x(d); f = 420 + 260 * np.sin(x / d * np.pi * 0.8) + 30 * np.sin(x * 40); add(t0, np.sin(2 * np.pi * np.cumsum(f) / SR) * (0.5 + 0.5 * np.sign(np.sin(2 * np.pi * 31 * x))) * np.sin(np.pi * x / d) * 0.5, vol, wet=0.3); click(t0, vol * 0.6)

# ---- film23 (Kevin Mitnick) effects ----
def whistle(t0, d=1.0, vol=0.06, f=2600, glide=0.0):   # film23: a clean whistled tone (the phreakers' 2600 Hz) with breath, a little vibrato and a soft attack; glide = pitch slide up at the start
    x = _x(d); fq = f * (1 + 0.006 * np.sin(2 * np.pi * 5.5 * x)) * (1 - glide * np.exp(-x * 9)); ph = 2 * np.pi * np.cumsum(fq) / SR; env = np.minimum(1, x / 0.06) * np.minimum(1, (d - x) / 0.12)
    add(t0, (np.sin(ph) + 0.08 * np.sin(2 * ph)) * env * 0.8 + bp(_ns(len(x)), f * 0.8, f * 1.25) * env * 0.12, vol, wet=0.3)
DTMF = {'1': (697, 1209), '2': (697, 1336), '3': (697, 1477), '4': (770, 1209), '5': (770, 1336), '6': (770, 1477), '7': (852, 1209), '8': (852, 1336), '9': (852, 1477), '*': (941, 1209), '0': (941, 1336), '#': (941, 1477)}
def dtmf(t0, digits='5551234', vol=0.05, gap=0.11):   # film23: touch-tone key presses (dual tones, each with a button click)
    for i, dg in enumerate(digits):
        a_, b_ = DTMF.get(dg, (941, 1336)); x = _x(0.08); add(t0 + i * gap, (np.sin(2 * np.pi * a_ * x) + np.sin(2 * np.pi * b_ * x)) * np.minimum(1, (0.08 - x) / 0.01) * 0.5, vol); click(t0 + i * gap, vol * 0.6)
def dialtone(a, b, vol=0.03):   # film23: North American dial tone 350 + 440 Hz, band-limited like a phone line
    x = _x(b - a); add(a, bp(np.sin(2 * np.pi * 350 * x) + np.sin(2 * np.pi * 440 * x), 300, 3400) * np.minimum(1, np.minimum(x, b - a - x) / 0.03) * 0.5, vol, wet=0.05)
def clang(t0, vol=0.4):   # film23: a heavy steel cell door slamming shut (impact + low metal ring + lock bolt + room)
    thud(t0, vol, 9000, 500); add(t0, modes([118, 247, 389, 612, 931, 1410], [1, 0.8, 0.6, 0.45, 0.3, 0.2], [3.5, 4.5, 6, 8, 11, 15], 2.2), vol * 0.55, wet=0.6); click(t0 + 0.09, vol * 0.7); thud(t0 + 0.1, vol * 0.4, 2500, 1500)
def busengine(a, b, vol=0.05, rev=0.0):   # film23: a 1970s diesel bus idling / pulling away (low pulsing rumble + rattle; rev 0..1 raises the revs over the span)
    L = int((b - a) * SR); x = np.arange(L) / SR; f = 28 * (1 + rev * x / max(1e-3, b - a)); pul = 0.6 + 0.4 * np.sign(np.sin(2 * np.pi * np.cumsum(f) / SR)); y = lp(_ns(L), 320) * pul * 1.6 + 0.3 * bp(_ns(L), 1500, 4000) * (pul > 0.9)
    add(a, y * np.minimum(1, np.minimum(x, (b - a) - x) / 0.2), vol, wet=0.1)
def airbrake(t0, vol=0.08):   # film23: a bus air brake / door hiss (short burst + long hiss decay)
    L = int(0.9 * SR); add(t0, hp(_ns(L), 2500) * np.exp(-np.arange(L) / (0.25 * SR)) * 1.5, vol)
def scanner(a, b, vol=0.03, seed=0):   # film23: a radio frequency scanner hunting: static that sweeps, squelch clicks and short carrier tones
    L = int((b - a) * SR); x = np.arange(L) / SR; g = (np.sin(2 * np.pi * (3 + seed) * x) > -0.2).astype(np.float32); add(a, bp(_ns(L), 700, 3600) * (0.4 + 0.6 * g) * np.minimum(1, np.minimum(x, (b - a) - x) / 0.05) * 0.7, vol, wet=0.05)
    for i in range(int((b - a) * 3)): t_ = a + (i + 0.3 * _rnd(i + seed)) / 3; click(t_, vol * 2); beep(t_ + 0.02, 1100 + 400 * _rnd(i * 3 + seed), 0.06, vol * 0.6)
def knock(t0, n=3, vol=0.35, gap=0.22):   # film23: knocks on a wooden apartment door
    for i in range(n): thud(t0 + i * gap, vol * (1 - 0.1 * i), 3500, 700); click(t0 + i * gap, vol * 0.3)
def punch(t0, vol=0.15):   # film23: a hand-held ticket punch clacking through paper
    click(t0, vol); thud(t0, vol * 0.5, 1500, 2500); add(t0 + 0.01, hp(_ns(800), 4000) * np.exp(-np.arange(800) / 120), vol * 0.4)

# ---- film24 (the CrowdStrike outage) effects ----
def crashbuzz(t0, d=0.6, vol=0.06):      # film24: the sound a PC makes when it freezes mid-audio: a 40 ms chunk of tone looped hard (buzzing stutter) that cuts to silence
    x = _x(0.04); ch = (np.sin(2 * np.pi * 220 * x) + 0.6 * np.sign(np.sin(2 * np.pi * 330 * x)) + 0.3 * _ns(len(x))) * 0.5; n = int(d / 0.04); add(t0, np.tile(ch, n) * np.minimum(1, (d - _x(0.04 * n)) / 0.02), vol, wet=0.05)
def chime(t0, vol=0.06):                  # film24: an airport announcement chime (three soft bell tones going up)
    for i, f in enumerate((523.25, 659.25, 783.99)): add(t0 + i * 0.32, modes([f, f * 2, f * 3.01], [1, 0.3, 0.12], [2.2, 4, 6], 1.6), vol, wet=0.6)
def errbeep(t0, vol=0.06):                # film24: a system error sound (two quick descending tones)
    beep(t0, 988, 0.09, vol); beep(t0 + 0.11, 740, 0.16, vol)
def fanspin(t0, d=1.2, vol=0.04):         # film24: a PC rebooting (fan whirring up + disk clicks)
    x = _x(d); f = 90 + 260 * (1 - np.exp(-x * 3)); add(t0, bp(_ns(len(x)), 200, 2400) * 0.6 * np.minimum(1, x / 0.2)[:] * np.minimum(1, (d - x) / 0.15) + 0.2 * np.sin(2 * np.pi * np.cumsum(f) / SR) * np.minimum(1, (d - x) / 0.15), vol, wet=0.1); [click(t0 + 0.2 + 0.13 * i, vol * 1.5) for i in range(4)]
def pencil(a, b, vol=0.05):               # film24: a pen scratching on paper
    L = int((b - a) * SR); x = np.arange(L) / SR; g = 0.5 + 0.5 * np.sin(2 * np.pi * 7 * x) ** 2; add(a, bp(_ns(L), 2500, 7000) * g * np.minimum(1, np.minimum(x, (b - a) - x) / 0.04), vol, wet=0.05)
def buzzphone(t0, n=2, vol=0.06):         # film24: a phone vibrating on a table (two buzzes)
    for i in range(n): x = _x(0.35); add(t0 + i * 0.5, lp(np.sign(np.sin(2 * np.pi * 150 * x)), 600) * np.minimum(1, (0.35 - x) / 0.03) * 0.6, vol, wet=0.05)
