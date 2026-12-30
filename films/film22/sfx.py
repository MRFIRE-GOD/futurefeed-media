# ---- film22 sound design (exec'd inside build.py; effects live in engine/sound.py) ----
S0 = lambda n: P(n)
def WTp(w, n=0):
    a = [x for x in words if re.sub(r'[^a-z0-9:]', '', x[2].lower()) == w]; return a[min(n, len(a) - 1)][0] if a else 0
STK = [n for n in setof if setof[n] == 'stack']; HOME = [n for n in setof if setof[n] == 'home']
for n in STK:
    for a, b in seg(n): serverfans(a, b, 0.02)
for n in HOME:
    for a, b in seg(n): wind(a, b, 0.012)   # rain at the window
# hook: a sub hit on frame 0, the timer ticking up, a glitch + boom on "stopped"
boom(0.02, 0.16, 40, 1.8); thud(0.02, 0.3, 6000, 300); riser(0.0, 1.0, 300, 1800, 0.025); [tick(0.85 + 0.05 * i, 0.06) for i in range(5)]
st = WTp('stopped'); glitch(st - 0.05, 0.4, 0.08); boom(st, 0.12, 45, 1.6); shatter(st, 0.06)
beep(P('hookTimer', 0.15), 1318, 0.1, 0.05); beep(P('hookTimer', 0.25), 988, 0.25, 0.05); keys(P('hookTimer', 0.5), P('hookTimer', 1), 0.06)
# March 2024: typing, the benchmark bars, the login turning red
keys(P('march'), P('march', 1), 0.1); [click(P('bench', 0.08 + 0.1 * i), 0.05) for i in range(8)]
keys(P('login'), P('login', 0.3), 0.08); beep(P('login', 0.35), 880, 0.08, 0.04); beep(P('login', 0.75), 440, 0.3, 0.05, sq=True)
heartbeat(P('lean'), P('shrug', 0.4), 0.1, 70)
# he almost ignores it — then digs (falling through code)
ding(P('shrug', 0.2), 784, 0.03); whoosh(P('dig') + 0.45, 0.9, 0.1); riser(P('dig'), P('dig', 0.9), 200, 2400, 0.03); [glitch(P('dig', 0.2 + 0.2 * i), 0.15, 0.03) for i in range(4)]; boom(P('dig', 0.97), 0.14, 40, 1.6)
# the tower of the internet, the tiny brick, the server sea
swell(P('tower'), P('tower', 1), 0.03, 900); pop(WTp('tiny'), 0.12, 900); ding(WTp('tiny') + 0.05, 1568, 0.04)
# the backdoor: a creak and red light
heartbeat(P('backdoor'), P('doorOpen', 1), 0.14, 80); creak(P('doorOpen', 0.1), 0.6, 0.08); boom(S0('doorOpen') + 0.2, 0.1, 50, 1.4); glitch(S0('doorOpen') + 0.45, 0.3, 0.04)
# 2021: the attic (rewind, the cat, letters through the window)
vhs(P('rewind', 0.0), 0.06); tape(P('rewind'), P('rewind', 0.35), 0.05); keys(P('rewind', 0.3), P('alone', 0.4), 0.06); breath(P('alone', 0.3), 0.05)
whoosh(P('knock', 0.05), 0.5, 0.08); pop(P('knock', 0.75), 0.1, 700); ding(P('knock', 0.8), 1568, 0.03)
[pop(P('fixes', f), 0.07, 600 + 80 * i) for i, f in enumerate([0.31, 0.45, 0.59, 0.625, 0.73, 0.77, 0.875, 0.905])]
# the faceless stranger + the fake accounts
glitch(P('stranger', 0.35), 0.25, 0.05); pop(WTp('jia') + 0.05, 0.12, 500)
[pop(P('accounts', 0.15) + 0.22 * i * SD('accounts') / SD('accounts'), 0.1, 400 + 90 * i) for i in range(5)]; keys(P('accounts'), P('accounts', 1), 0.07)
[beep(P('push') + 0.32 * i, 1200 - 120 * i, 0.06, 0.04) for i in range(5)]; boom(WTp('progress'), 0.08, 55, 1.2)
# the keys change hands
steps(P('handover'), P('handover', 0.35), 0.1, 0.4); [coin(P('handover', 0.62 + 0.03 * i), 0.035) for i in range(4)]; boom(P('handover', 0.77), 0.06, 45, 1.4); glitch(P('grin', 0.2), 0.3, 0.05)
# hiding the backdoor in the test files, the secret door, the only key
steps(P('hide'), P('hide', 0.35), 0.08, 0.4); thud(P('hide', 0.8), 0.25, 3000, 600); rustle(P('hide', 0.4), P('hide', 0.8), 0.03)
hum(P('lock'), P('onlyKey', 1), 0.012, 50); unlock(WTp('key', 1) - 0.36, 0.07); ding(WTp('key', 1), 2093, 0.04)
# it spreads toward millions of servers
riser(P('spread'), P('nextStop', 1), 200, 1600, 0.035); [glitch(P('spread', 0.2) + 0.5 * i, 0.12, 0.025) for i in range(6)]; alarm(WTp('millions', 1), P('nextStop', 1), 880, 660, 0.012)
# 'Then, that half second.' — silence, a single tick, then send
tick(P('halfsec', 0.1), 0.12); heartbeat(P('halfsec', 0.1), P('halfsec', 1), 0.18, 64)
click(WTp('warns') - 0.12, 0.12); whoosh(WTp('warns'), 0.7, 0.16); ding(WTp('warns') + 0.1, 1760, 0.05)
# rip it out
gear(P('ripout', 0.1), P('ripout', 0.6), 0.05); thud(P('ripout', 0.3), 0.25, 3000, 700); boom(P('ripout', 0.62), 0.12, 45, 1.4); thud(P('ripout', 0.62), 0.18, 4000, 500); ding(P('ripout', 0.76), 1976, 0.05)
swell(P('safe'), P('safe', 1), 0.04, 1200); ding(S0('safe') + 0.25, 2349, 0.04)
breath(P('lucky', 0.2), 0.08, 1.3)
# vanished
glitch(P('vanish', 0.2), 0.6, 0.07); fall(P('vanish', 0.35), 0.8, 0.05); [thud(P('vanish', 0.5) + 0.08 * i, 0.12, 2000, 1200) for i in range(3)]; boom(P('vanish', 0.5), 0.1, 40, 1.6)
pop(WTp('nobody', 1) + 0.02, 0.1, 400)
# today: the question
[tick(P('youQ') + 0.25 * i, 0.04) for i in range(8)]; pop(WTp('yes') - 0.04, 0.12, 700); pop(WTp('no') - 0.04, 0.12, 1000)
boom(P('endLoop') + 0.02, 0.1, 40, 1.4)
