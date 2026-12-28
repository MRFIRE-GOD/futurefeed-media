# ---- film20 sound design (exec'd inside build.py; effects live in engine/sound.py) ----
def WTp(w, n=0):
    a = [x for x in words if re.sub(r'[^a-z0-9:]', '', x[2].lower()) == w]; return a[min(n, len(a) - 1)][0] if a else 0
TOK = [n for n in setof if setof[n] == 'tokyo']
for n in TOK:
    for a, b in seg(n): wind(a, b, 0.02 if n != 'signClose' else 0.03); rumble(a, b, 0.03, 120)
# hook: an impact on frame 0, coins pouring away, the vault alarm
boom(0.02, 0.16, 40, 1.8); thud(0.02, 0.35, 6000, 300); steps(P('hookSign', 0.1), P('hookSign', 1), 0.05, 0.6)
coins(P('hookVault'), P('hookVault', 0.85), 0.05, 26); alarm(P('hookVault', 0.05), P('hookVault', 1), 784, 622, 0.018); coindrop(P('hookVault', 0.82), 0.1)
crowd(P('hookFloor'), P('hookFloor', 1), 0.05); keys(P('hookFloor', 0.2), P('hookFloor', 1), 0.05); whoosh(P('hookFloor', 0.02), 0.6, 0.12)
# 2007 bedroom: cards fly out of the screen, prices tick, typing
[flap(P('cards', 0.05 + i * 0.055), 0.07) for i in range(16)]; whoosh(P('cards', 0.1), 0.9, 0.1)
[pop(P('cardsClose', 0.08 + i * 0.1), 0.08, 700 + 120 * i) for i in range(4)]; [tick(P('cardsClose', x), 0.05) for x in (0.5, 0.65, 0.8)]
keys(P('dorm', 0.1), P('dorm', 1), 0.08); click(P('dormScreen', 0.3), 0.15); keys(P('dormScreen', 0.4), P('dormScreen', 1), 0.05); hum(P('dorm'), P('sell', 1), 0.004, 120)
[pop(P('nameCard', (0.2 + 0.1 * i) / 1.1), 0.1, 600 + 150 * i) for i in range(5)]; whoosh(P('nameGox', 0.0), 0.4, 0.1); ding(P('nameGox', 0.05), 1397, 0.05)
whoosh(P('swap', 0.05), 0.5, 0.1); ding(P('swap', 0.3), 1568, 0.05); click(P('swap', 0.55), 0.1)
swell(P('coinBorn'), P('coinBorn', 0.6), 0.05, 1800); ding(P('coinBorn', 0.35), 2093, 0.05); coindrop(P('coinBorn', 0.02), 0.06)
whoosh(P('sell', 0.62), 0.7, 0.14); thud(P('sell', 0.76), 0.35, 4000, 900); boom(P('sell', 0.76), 0.06, 70, 0.8)
# Tokyo 2011, the trading floor, the globe
steps(P('tokyo', 0.05), P('tokyo', 1), 0.1, 0.36)
crowd(P('floor'), P('floor', 1), 0.05); keys(P('floor'), P('floor', 1), 0.06); phonebeep(P('floor', 0.5), 2, 0.025)
whoosh(P('globe'), 0.8, 0.12); [coin(P('globe', 0.2 + i * 0.07), 0.03) for i in range(10)]; riser(P('globe', 0.2), P('globe', 1), 300, 1200, 0.02)
# the hidden leak: hum, one coin slipping away
hum(P('vaultCalm'), P('vaultCalm', 1), 0.012, 55); coindrop(P('vaultCalm', 0.62), 0.07); coindrop(P('vaultCalm', 0.85), 0.05)
# the break-in: server hum, a purple pulse along the cable, the hacker typing, coins popping out
hum(P('server'), P('server', 1), 0.02, 60); riser(P('server', 0.1), P('server', 0.8), 200, 900, 0.02); buzz(P('server', 0.78), 0.6, 0.05); beep(P('server', 0.82), 1046, 0.12, 0.04); beep(P('server', 0.9), 1046, 0.12, 0.04)
keys(P('thief'), P('thief', 1), 0.12); [coindrop(P('thief') + i / 6 + 0.12, 0.03) for i in range(int(SD('thief') * 6))]
# the drain
coins(P('drain'), P('drain', 1), 0.055, 30); hum(P('drain'), P('books', 1), 0.01, 55)
[coindrop(P('drainClose', 0.1 + i * 0.22), 0.07) for i in range(4)]
[beep(P('books', x), 1318, 0.08, 0.025) for x in (0.15, 0.5, 0.85)]; ding(P('books', 0.2), 1760, 0.03)
swell(P('empty'), P('empty', 1), 0.03, 500); coindrop(P('empty', 0.5), 0.06)
crowd(P('floorBusy'), P('floorBusy', 1), 0.035); keys(P('floorBusy'), P('floorBusy', 1), 0.04)
# withdrawals stop
boom(P('stop', 0.02), 0.12, 50, 1.4); alarm(P('stop', 0.1), P('stop', 1), 660, 494, 0.02); ring(P('stop', 0.4), 2, 0.04); phonebeep(P('stop', 0.7), 2, 0.03)
[buzz(P('phones', x), 0.25, 0.05) for x in (0.12, 0.42, 0.72)]
# the flight, the snow, the sign
cabin(P('flight'), P('flight', 1), 0.05); ding(P('flight', 0.08), 880, 0.02)
steps(P('snow', 0.2), P('snow', 1), 0.05, 0.6); heartbeat(P('signClose'), P('signClose', 1), 0.12, 60)
# the website goes blank, the bow, the flashes
click(P('blank', 0.28), 0.2); powerdown(P('blank', 0.3), 0.12, 1.2)
crowd(P('bow'), P('flashes', 1), 0.03); 
# flashes synced to the picture: the same pure function as mkFlashes.upd in common.js, sampled per frame (rates as in shots.js)
rnd_ = lambda i: (lambda x: x - np.floor(x))(np.sin(i * 127.1 + 3.7) * 43758.5453)
def flash_on(pv=0):
    on = []
    for k in range(int(np.ceil(P('bow') * 30)), int(P('lossBoard') * 30)):
        t_ = k / 30; n_ = 'bow' if t_ < P('flashes') else 'flashes'; p_ = (t_ - P(n_)) / SD(n_); r_ = 3.2 if n_ == 'flashes' else (2.4 if p_ > 0.35 else 0.6); v = 0
        for i in range(12):
            per = 1 / r_ * (0.7 + rnd_(i + 7) * 0.9); q = t_ + rnd_(i * 7 + 7) * 5; ph = (q % per) / per
            if ph < 0.09 and rnd_(np.floor(q / per) + i) > 0.35: v = max(v, np.exp(-ph / 0.09 * 3))
        if v > 0.6 >= pv: on.append(t_)
        pv = v
    return on
[flash(x, 0.06 + 0.02 * (j % 2)) for j, x in enumerate(flash_on())]
coins(P('lossBoard', 0.05), P('lossBoard', 0.5), 0.03, 20); thud(WTp('gone', 1), 0.5, 6000, 300); boom(WTp('gone', 1), 0.1, 45, 1.4)
# the twist: an old safe creaks open, golden light
riser(P('twist', 0.1), P('twist', 1), 200, 1400, 0.025); door(P('oldWallet', 0.14), 0.25); swell(P('oldWallet', 0.15), P('oldCoins', 0.5), 0.05, 2400); [ding(P('oldWallet', 0.25 + i * 0.12), [1397, 1760, 2093][i % 3], 0.035) for i in range(4)]; coins(P('oldWallet', 0.2), P('oldWallet', 0.7), 0.03, 20); thud(P('oldCoins', 0.06), 0.3, 4000, 900)
# ten years, payback, nine billion
wind(P('wait'), P('wait', 1), 0.03); [tick(P('wait', 0.08 * i), 0.05) for i in range(11)]
coins(P('payback', 0.1), P('payback', 1), 0.06, 34); crowd(P('payback', 0.3), P('payback', 1), 0.04); ding(P('payback', 0.32), 1568, 0.04)
riser(P('worth'), WTp('worth'), 300, 1600, 0.03); boom(WTp('worth'), 0.1, 50, 1.4); ding(WTp('worth') + 0.05, 2093, 0.05); coins(WTp('worth'), P('worth', 1), 0.03, 18)
[tick(P('youQ', x), 0.04) for x in (0.1, 0.4)]; pop(WTp('yes') + 0.02, 0.12, 900); pop(WTp('no') + 0.02, 0.12, 600)
