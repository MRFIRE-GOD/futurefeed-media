# ---- film13 sound design (exec'd inside build.py) ----
def swell(a, b, vol=0.05, fc=700):
    L = int((b - a) * SR); env = np.sin(np.linspace(0, np.pi, L)) ** 1.5; add(a, lp(hp(noise[int(a * SR):int(a * SR) + L], 200), fc) * env, vol)
def heartbeat(a, b, vol=0.25, bpm=90):
    x = a
    while x < b: thud(x, vol, 3000, 120); thud(x + 0.18, vol * 0.7, 3000, 120); x += 60 / bpm
def zap(t0, vol=0.12, d=0.35): L = int(d * SR); xx = np.arange(L) / SR; add(t0, np.sign(np.sin(2 * np.pi * np.cumsum(1200 * np.exp(-xx * 8) + 80) / SR)) * np.exp(-xx * 6), vol)
def glitch(a, b, vol=0.05):
    x = a
    while x < b: L = int((0.02 + rng.random() * 0.05) * SR); xx = np.arange(L) / SR; add(x, np.sign(np.sin(2 * np.pi * (200 + rng.random() * 1800) * xx)), vol); x += 0.04 + rng.random() * 0.12
def scan(a, b, vol=0.05): L = int((b - a) * SR); xx = np.arange(L) / L; f = 2400 * (0.12 ** xx); ph_ = 2 * np.pi * np.cumsum(f) / SR; add(a, (np.sin(ph_) + 0.5 * np.sin(ph_ * 1.007)) * np.sin(np.pi * xx) ** 0.5, vol); add(a, hp(noise[:L], 3000) * np.sin(np.pi * xx), vol * 0.7)
def ring(a, n=2, vol=0.05):  # generic call chime
    for j in range(n):
        for i_, f in enumerate([659, 880, 1109]): ding(a + j * 0.55 + i_ * 0.1, f, vol, 0.4)
def P(n, f=0): a, b = seg(n)[0]; return a + (b - a) * f
def rain(a, b, vol=0.02): L = int((b - a) * SR); add(a, hp(noise[int(a * SR):int(a * SR) + L], 2500) * np.minimum(1, np.minimum(np.arange(L), L - np.arange(L)) / 3000), vol)
boom(P('hookWall') + 0.02, 0.4, 45, 1.8); glitch(P('hookWall'), P('hookWall', 1), 0.03); zap(P('hookWall') + 0.05, 0.1)
ding(P('hookHim', 0.02), 1318, 0.06); heartbeat(P('hookHim', 0.4), P('hookHim', 1), 0.2)
riser(P('hookMoney'), P('hookMoney', 1), 180, 1400, 0.045); [coin(P('hookMoney') + 0.1 + j * 0.17, 0.03) for j in range(int(SD('hookMoney') / 0.17) - 1)]
boom(P('skyline') + 0.02, 0.25, 42, 1.6); swell(P('skyline'), P('skyline', 1), 0.035, 500)
swell(P('shells'), P('shells', 1), 0.05, 1400); ding(P('shells', 0.1), 1046, 0.04)
keys(P('message'), P('message', 0.25), 0.1); ring(P('message', 0.25), 1, 0.07)
click(P('secret', 0.02), 0.2); thud(P('secret', 0.26), 0.6); boom(P('secret', 0.26), 0.2, 40, 1.0)
pop(P('doubt', 0.2), 0.14); [tick(x, 0.07) for x in np.arange(P('doubt'), P('doubt', 1), 0.4)]
ding(P('right', 0.15), 1568, 0.07); ding(P('right', 0.2), 2093, 0.05)
ring(P('joinCall'), 1, 0.06); [pop(P('joinCall', 0.14 + j * 0.11), 0.13, 500 + j * 90) for j in range(5)]
pop(P('bossTile', 0.05), 0.1); [pop(P('teamTile', x), 0.08, 700) for x in (0.05, 0.4, 0.75)]
swell(P('sameFace'), P('sameFace', 1), 0.03, 500); ding(P('relief', 0.2), 1318, 0.06); ding(P('relief', 0.26), 1760, 0.05)
pop(P('intro', 0.1), 0.13); pop(P('orders', 0.1), 0.15, 300); boom(P('orders', 0.1), 0.2, 45, 1.0); keys(P('orders', 0.2), P('orders', 1), 0.1)
thud(P('pay1', 0.4), 0.7, 5000, 700); click(P('pay1', 0.4), 0.5); ding(P('pay1', 0.46), 1760, 0.06)
[coin(P('pay2') + j * 0.13, 0.04) for j in range(max(1, int(SD('pay2') / 0.13)))]
riser(P('payCount'), P('payCount', 0.72), 200, 1500, 0.04); [coin(P('payCount') + j * 0.12, 0.035) for j in range(int(SD('payCount') * 0.72 / 0.12))]; boom(P('payCount', 0.73), 0.4, 48, 1.6)
rain(P('headOffice'), P('headOffice', 1), 0.03); click(P('headOffice', 0.02), 0.2); pop(P('headOffice', 0.3), 0.13, 350)
heartbeat(P('realise'), P('realise', 1), 0.35, 120); boom(P('realise', 0.02), 0.45, 38, 2.0); riser(P('realise', 0.2), P('realise', 1), 150, 900, 0.04)
scan(P('reveal', 0.05), P('reveal', 0.75), 0.05); [zap(P('reveal', x), 0.08, 0.2) for x in (0.28, 0.45, 0.66)]; boom(P('reveal', 0.02), 0.3, 45, 1.4)
scan(P('bossPeel', 0.12), P('bossPeel', 0.74), 0.06); glitch(P('bossPeel', 0.3), P('bossPeel', 1), 0.035); boom(P('bossPeel', 0.5), 0.35, 40, 1.6)
whoosh(P('behind', 0.45), 1.1, 0.3); [tick(x, 0.06) for x in np.arange(P('behind', 0.5), P('playBtn', 0.35), 0.11)]
thud(P('playBtn', 0.36), 0.7, 5000, 600); click(P('playBtn', 0.36), 0.6); fall(P('playBtn', 0.42), 0.5, 0.03); boom(P('playBtn', 0.37), 0.35, 45, 1.5)
[flap(P('clips') + j * 0.11, 0.12) for j in range(int(SD('clips') / 0.11))]
[thud(x, 0.25, 2500, 300) for x in np.arange(P('machine'), P('machine', 1), 0.3)]; glitch(P('machine'), P('machine', 0.8), 0.02)
[tick(x, 0.08) for x in np.arange(P('clone'), P('clock45', 0.42), 0.09)]; scan(P('clone', 0.05), P('clone', 0.95), 0.025); ding(P('clock45', 0.42), 1568, 0.09); ding(P('clock45', 0.46), 2093, 0.07)
ring(P('momCall'), 2, 0.05)
pop(P('momGlitch', 0.06), 0.13); scan(P('momGlitch', 0.25), P('momGlitch', 0.8), 0.05); glitch(P('momGlitch', 0.4), P('momGlitch', 1), 0.03)
heartbeat(P('youClose'), P('youClose', 1), 0.3, 100); pop(P('youClose', 0.3), 0.13, 700); pop(P('youClose', 0.45), 0.13, 420)
boom(P('endLoop', 0.02), 0.35, 42, 1.8); glitch(P('endLoop', 0.1), P('endLoop', 0.6), 0.02)
