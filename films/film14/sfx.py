# ---- film14 sound design (exec'd inside build.py) ----
def P(n, f=0): a, b = seg(n)[0]; return a + (b - a) * f
def swell(a, b, vol=0.05, fc=700):
    L = int((b - a) * SR); env = np.sin(np.linspace(0, np.pi, L)) ** 1.5; add(a, lp(hp(noise[int(a * SR):int(a * SR) + L], 200), fc) * env, vol)
def heartbeat(a, b, vol=0.25, bpm=90):
    x = a
    while x < b: thud(x, vol, 3000, 120); thud(x + 0.18, vol * 0.7, 3000, 120); x += 60 / bpm
def tty(a, b, vol=0.14):  # teletype clatter
    x = a
    while x < b: click(x, vol * (0.6 + rng.random() * 0.5)); thud(x, vol * 0.25, 600, 900); x += 0.06 + rng.random() * 0.04
def bell(t0, vol=0.05): ding(t0, 2093, vol, 0.9); ding(t0, 2637, vol * 0.5, 0.7)
def door(t0, vol=0.5): thud(t0, vol, 6000, 300); click(t0, vol * 0.5)
def gear(a, b, vol=0.05):
    x = a
    while x < b: tick(x, vol); x += 0.09
def crowd(a, b, vol=0.03): L = int((b - a) * SR); add(a, lp(hp(noise[int(a*SR):int(a*SR)+L], 300), 1200) * (0.7 + 0.3 * np.sin(np.arange(L) / SR * 3)) * np.minimum(1, np.minimum(np.arange(L), L - np.arange(L)) / 4000), vol)
def steps(a, b, vol=0.12, d=0.38):
    x = a
    while x < b: thud(x, vol, 2500, 500); x += d
boom(P('hookAsk') + 0.02, 0.35, 45, 1.6); tty(P('hookAsk'), P('hookAsk', 0.55), 0.1); pop(P('hookAsk', 0.62), 0.14, 500)
steps(P('hookDoor'), P('hookDoor', 0.6), 0.14); door(P('hookDoor', 0.92), 0.7); boom(P('hookDoor', 0.92), 0.25, 50, 1.2)
swell(P('campus'), P('campus', 1), 0.05, 600); steps(P('campus'), P('campus', 1), 0.06, 0.45); ding(P('campus', 0.05), 784, 0.04)
[tick(x, 0.03) for x in np.arange(P('lab'), P('lab', 1), 0.25)]; tty(P('lab'), P('lab', 0.4), 0.08); pop(P('labTty', 0.27), 0.15, 600); ding(P('labTty', 0.29), 1568, 0.05)
tty(P('typeIn'), P('typeIn', 0.8), 0.16); tty(P('typeOut', 0.08), P('typeOut', 0.9), 0.14); bell(P('typeOut', 0.92))
tty(P('menAlike'), P('menAlike', 0.8), 0.14); tty(P('whatWay', 0.1), P('whatWay', 0.72), 0.14); bell(P('whatWay', 0.74))
boom(P('secret', 0.02), 0.3, 42, 1.6); riser(P('secret'), P('secret', 1), 200, 1200, 0.035)
whoosh(P('curtain', 0.3), 0.9, 0.25); gear(P('curtain', 0.35), P('curtain', 1), 0.06); boom(P('curtain', 0.6), 0.4, 38, 1.8); zap = None
gear(P('keyword'), P('keyword', 1), 0.04); thud(P('keyword', 0.6), 0.4, 3000, 900); click(P('keyword', 0.6), 0.3)
[pop(P('flip', 0.05 + i * 0.07 + 0.2), 0.11, 500 + i * 70) for i in range(7)]
tty(P('iamSad'), P('iamSad', 0.7), 0.16); tty(P('howLong', 0.08), P('howLong', 0.9), 0.14); bell(P('howLong', 0.93))
[tick(x, 0.06) for x in np.arange(P('watched'), P('watched', 1), 0.16)]; tty(P('watched'), P('watched', 1), 0.05)
pop(P('knew', 0.22), 0.14, 700); ding(P('knew', 0.25), 1318, 0.04)
tty(P('fewLines'), P('fewLines', 1), 0.1)
boom(P('leave', 0.05), 0.25, 50, 1.2); pop(P('leave', 0.06), 0.14, 450); steps(P('leave', 0.6), P('leave', 1), 0.12)
crowd(P('doctors'), P('hundreds', 1), 0.03); [ding(P('doctors', x), 1568, 0.04) for x in (0.2, 0.5)]; steps(P('hundreds'), P('hundreds', 1), 0.07, 0.2); [tick(x, 0.05) for x in np.arange(P('hundreds'), P('hundreds', 1), 0.07)]
boom(P('horror', 0.02), 0.5, 36, 2.2); heartbeat(P('horror', 0.1), P('horror', 1), 0.3, 110)
swell(P('quote'), P('quote', 1), 0.04, 500); rustle(P('quote'), P('quote', 0.5), 0.03); boom(P('quote', 0.6), 0.2, 42, 1.2)
[pop(P('normal', x), 0.07, 900) for x in np.arange(0.05, 0.95, 0.12)]; tty(P('normal'), P('normal', 1), 0.05)
crowd(P('warn'), P('years', 1), 0.02); thud(P('warn', 0.15), 0.4, 3000, 400)
[thud(P('years', x), 0.35, 2500, 700) for x in (0.0, 0.24, 0.48, 0.72)]; [click(P('years', x), 0.3) for x in (0.0, 0.24, 0.48, 0.72)]
crowd(P('today'), P('billion', 1), 0.035); [pop(P('today', (i * 0.06 + 0.06) / 1.3), 0.06, 600 + (i % 4) * 120) for i in range(16)]
riser(P('billion'), P('billion', 0.7), 200, 1500, 0.04); [tick(x, 0.04) for x in np.arange(P('billion'), P('billion', 0.7), 0.05)]; boom(P('billion', 0.71), 0.35, 48, 1.6)
thud(P('archive', 0.1), 0.3, 3000, 600); rustle(P('archive', 0.35), P('archive', 0.8), 0.04); ding(P('archive', 0.62), 1318, 0.05)
keys(P('runs'), P('runs', 0.55), 0.1); bell(P('runs', 0.6), 0.06); ding(P('runs', 0.62), 1760, 0.05)
pop(P('youType', 0.1), 0.12, 800); heartbeat(P('youType', 0.6), P('youType', 1), 0.22, 95); pop(P('youType', 0.67), 0.13, 700); pop(P('youType', 0.77), 0.13, 420)
boom(P('endLoop', 0.02), 0.3, 42, 1.8)
