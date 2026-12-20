# ---- film12 sound design (exec'd inside build.py) ----
def click(t0, vol=0.4): add(t0, hp(noise[:700], 2500) * np.exp(-np.arange(700) / 70), vol)
def thud(t0, vol=0.5, L=5000, fc=400): add(t0, lp(noise[:L], fc) * np.exp(-np.arange(L) / (L / 6)), vol)
def tone(fq, amp): return np.sin(2 * np.pi * fq * tt) * amp
def ding(t0, f=1568, vol=0.06, d=0.6):
    x = np.arange(int(d * SR)) / SR; add(t0, (np.sin(2 * np.pi * f * x) + 0.4 * np.sin(2 * np.pi * f * 2.01 * x)) * np.exp(-x * 7), vol)
def tick(t0, vol=0.08): add(t0, hp(noise[:400], 3000) * np.exp(-np.arange(400) / 40), vol)
def shutter(t0, vol=0.12): click(t0, vol); click(t0 + 0.06, vol * 0.7)
def clack(t0, vol=0.5):  # stone on wooden board: sharp click + short wood body
    click(t0, vol); L = int(0.12 * SR); xx = np.arange(L) / SR; add(t0, (np.sin(2 * np.pi * 820 * xx) * 0.6 + np.sin(2 * np.pi * 1340 * xx) * 0.3) * np.exp(-xx * 45), vol * 0.7); thud(t0, vol * 0.5, 2500, 900)
def murmur(a, b, vol=0.03): L = int((b - a) * SR); x = lp(hp(noise[int(a * SR):int(a * SR) + L], 250), 900); add(a, x * (0.7 + 0.3 * np.sin(np.arange(L) / SR * 3.1)) * np.minimum(1, np.minimum(np.arange(L), L - np.arange(L)) / 4000), vol)
def swell(a, b, vol=0.05, fc=700):  # crowd gasp / groan
    L = int((b - a) * SR); env = np.sin(np.linspace(0, np.pi, L)) ** 1.5; add(a, lp(hp(noise[int(a * SR):int(a * SR) + L], 200), fc) * env, vol)
def cheer(a, b, vol=0.06):
    swell(a, b, vol, 2500); x = a
    while x < b: click(x, vol * (1.2 + rng.random())); x += 0.03 + rng.random() * 0.05
def heartbeat(a, b, vol=0.25, bpm=78):
    x = a
    while x < b: thud(x, vol, 3000, 120); thud(x + 0.18, vol * 0.7, 3000, 120); x += 60 / bpm
def steps(a, b, vol=0.12, rate=0.43):
    x = a
    while x < b: thud(x, vol, 2200, 600); x += rate
def zap(t0, vol=0.12, d=0.35): L = int(d * SR); xx = np.arange(L) / SR; add(t0, np.sign(np.sin(2 * np.pi * np.cumsum(1200 * np.exp(-xx * 8) + 80) / SR)) * np.exp(-xx * 6), vol)
def glitch(a, b, vol=0.05):
    x = a
    while x < b: L = int((0.03 + rng.random() * 0.06) * SR); xx = np.arange(L) / SR; add(x, np.sign(np.sin(2 * np.pi * (200 + rng.random() * 1800) * xx)), vol); x += 0.05 + rng.random() * 0.12
def riser(a, b, f0=200, f1=1600, vol=0.05):
    L = int((b - a) * SR); x = np.arange(L) / L; f = f0 * (f1 / f0) ** x; add(a, np.sin(2 * np.pi * np.cumsum(f) / SR) * x * x, vol); add(a, hp(noise[:L], 1500) * x ** 3, vol * 0.8)
def shimmer(t0, vol=0.05, base=1046.5):
    for j, f in enumerate([1, 1.25, 1.5, 2.0]): ding(t0 + j * 0.05, base * f, vol, 1.2)
# hook: shock sting + clack + gasp
a, b = seg('hookStand')[0]; boom(a + 0.02, 0.35, 45, 1.6); swell(a + 0.1, b, 0.06); steps(a + (b - a) * 0.55, b, 0.1)
a, b = seg('hookStone')[0]; clack(a + (b - a) * 0.5, 0.6); shimmer(a + (b - a) * 0.52, 0.05)
a, b = seg('seoulStreet')[0]; murmur(a, b, 0.04)
a, b = seg('hallWide')[0]; murmur(a, b, 0.025); [shutter(a + 0.3 + j * 0.45, 0.1) for j in range(int((b - a) / 0.45))]
a, b = seg('cosmos')[0]; riser(a, b, 120, 900, 0.03); shimmer(a + (b - a) * 0.3, 0.03, 784)
a, b = seg('predict')[0]; [shutter(a + 0.2 + j * 0.37, 0.09) for j in range(int((b - a) / 0.37))]; pop_t = a + (b - a) * 0.2; ding(pop_t, 1568, 0.05)
a, b = seg('game1')[0]; boom(a + 0.05, 0.18, 40, 1.2)
a, b = seg('move37')[0]; clack(a + (b - a) * 0.45, 0.65); boom(a + (b - a) * 0.46, 0.3, 50, 1.5); shimmer(a + (b - a) * 0.47, 0.05)
a, b = seg('commentary')[0]; swell(a + 0.1, b, 0.04); ding(a + (b - a) * 0.3, 660, 0.04, 0.4)
a, b = seg('walkout')[0]; steps(a, b, 0.14, 0.36)
a, b = seg('emptyChair')[0]; [tick(x, 0.1) for x in np.arange(a, b, 0.12)]
a, b = seg('oddsMind')[0]; [ding(a + j * 0.16, 1800 + 300 * (j % 3), 0.025, 0.2) for j in range(int((b - a) / 0.16))]
a, b = seg('oddsBoard')[0]; riser(a, a + (b - a) * 0.65, 300, 1500, 0.03); shimmer(a + (b - a) * 0.66, 0.06)
a, b = seg('loss2')[0]; swell(a, b, 0.035, 500)
a, b = seg('loss3')[0]; swell(a, b, 0.07, 600)
a, b = seg('score03')[0]; boom(a + 0.05, 0.2, 38, 1.3)
a, b = seg('think')[0]; heartbeat(a, b, 0.22); [tick(x, 0.06) for x in np.arange(a, b, 1.0)]
a, b = seg('move78')[0]; clack(a + (b - a) * 0.48, 0.8); boom(a + (b - a) * 0.49, 0.45, 55, 1.8); shimmer(a + (b - a) * 0.5, 0.07, 1318.5)
a, b = seg('meter')[0]; riser(a, a + (b - a) * 0.65, 300, 1500, 0.03); shimmer(a + (b - a) * 0.66, 0.06, 1318.5)
a, b = seg('aiGlitch')[0]; glitch(a, b, 0.045); zap(a + 0.05, 0.12); zap(a + (b - a) * 0.5, 0.1)
a, b = seg('winStand')[0]; cheer(a + 0.2, b, 0.07)
a, b = seg('pressWin')[0]; cheer(a, b - 0.2, 0.05); [shutter(a + 0.1 + j * 0.23, 0.1) for j in range(int((b - a) / 0.23))]
a, b = seg('final41')[0]; murmur(a, b, 0.03); boom(a + 0.05, 0.15, 40, 1.2)
a, b = seg('retire')[0]; [shutter(a + 0.5 + j * 0.9, 0.05) for j in range(int((b - a) / 0.9))]
