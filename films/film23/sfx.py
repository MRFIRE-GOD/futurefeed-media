# ---- film23 sound design (exec'd inside build.py; effects live in engine/sound.py, the film23 ones: whistle, dtmf, dialtone, clang, busengine, airbrake, scanner, knock, punch) ----
def WTp(w, n=0):
    a = [x for x in words if re.sub(r'[^a-z0-9:]', '', x[2].lower()) == w]; return a[min(n, len(a) - 1)][0] if a else 0
def SETSEG(name): return [seg(n)[0] for n in setof if setof[n] == name]
for a, b in SETSEG('cell'): hum(a, b, 0.012, 50)
for a, b in SETSEG('night'): rustle(a, b, 0.02); wind(a, b, 0.01)
for a, b in SETSEG('street'): busengine(a, b, 0.012); crowd(a, b, 0.012)
for a, b in SETSEG('net'): serverfans(a, b, 0.015)
for a, b in SETSEG('raleigh'): cicadas(a, b, 0.006); wind(a, b, 0.012)
for a, b in SETSEG('stage'): crowd(a, b, 0.014)
for a, b in SETSEG('corp'): crowd(a, b, 0.008)
# hook: the cell door slams on frame 0, the bulb hums; then the whistle and the nuclear hit
clang(P('hookCell') + 0.21, 0.2); boom(0.21, 0.06, 40, 1.8); riser(0.0, 0.25, 600, 1800, 0.02)
wh = WTp('whistling'); whistle(wh - 0.1, 1.3, 0.05, 2600, 0.04); nu = WTp('nuclear'); boom(nu, 0.16, 38, 2.2); thud(nu, 0.3, 7000, 260); alarm(nu + 0.1, nu + 0.9, 660, 440, 0.012)
dialtone(P('hookPhone'), P('hookPhone', 0.22), 0.02)
pop(WTp('kevin') - 0.05, 0.12, 700); ding(WTp('kevin'), 1318, 0.03)
# 1970s LA: the bus pulls in, air brakes, the punch
busengine(P('busArrive'), P('busArrive', 0.85), 0.06, -0.4); airbrake(P('busArrive', 0.82), 0.1); airbrake(P('busArrive', 0.95), 0.05)
[steps(P('askDriver', 0.0), P('askDriver', 0.3), 0.06, 0.3)]; pop(P('askDriver', 0.47), 0.08, 900)
[punch(P('punchBuy', 0.6) + 0.11 * i, 0.06) for i in range(4)]
thud(P('dumpster', 0.1), 0.2, 3000, 600); rustle(P('dumpster', 0.15), P('dumpster', 0.5), 0.05); whoosh(P('dumpster', 0.42), 0.4, 0.06); pop(P('dumpster', 0.55), 0.1, 800)
punch(P('punchClick', 0.47), 0.25); ding(P('punchClick', 0.5), 1568, 0.04)
busengine(P('rideFree'), P('rideFree', 1), 0.07, 0.8); airbrake(P('rideFree', 0.02), 0.05)
# the phone tricks
dtmf(P('superpower', 0.3), '5550139', 0.035, 0.1); dialtone(P('superpower', 0.22), P('superpower', 0.3), 0.015); pop(WTp('superpower'), 0.12, 600)
ring(P('callOffice', 0.02), 2, 0.05); click(P('callOffice', 0.42), 0.2); pop(WTp('pretends'), 0.1, 800)
pop(P('handOver', 0.12), 0.1, 900); [tick(P('pwInsert') + 0.1 + 0.12 * i, 0.06) for i in range(8)]; ding(P('pwInsert', 0.64), 1760, 0.05)
# 1992: the FBI, he vanishes
alarm(P('warrant'), P('warrant', 1), 960, 720, 0.012); thud(WTp('fbi'), 0.25, 5000, 400); whoosh(WTp('vanishes'), 0.6, 0.12); [tick(P('vanish', 0.2) + 0.14 * i, 0.03) for i in range(6)]
# on the run
steps(P('onRun'), P('onRun', 1), 0.1, 0.36); [pop(P('fakeIds') + 0.1 + 0.28 * i * SD('fakeIds') / SD('fakeIds'), 0.1, 600 + 100 * i) for i in range(3)]; beep(WTp('cloned'), 1600, 0.05, 0.04); glitch(P('clones', 0.4), 0.3, 0.05); glitch(P('clones', 0.62), 0.25, 0.04)
# inside the networks
whoosh(P('netDive', 0.2), 1.0, 0.12); riser(P('netDive'), P('netDive', 0.9), 200, 1600, 0.03); [pop(WTp(w) - 0.03, 0.1, 500 + 200 * i) for i, w in enumerate(['motorola', 'nokia', 'sun'])]; keys(P('corpCode'), P('corpCode', 1), 0.06)
# Christmas Day: the wrong computer
jingle(P('xmasHouse', 0.05), 0.8, 0.04); beep(P('xmasHouse', 0.56), 880, 0.15, 0.05, sq=True); beep(P('xmasHouse', 0.62), 660, 0.25, 0.05, sq=True)
[beep(P('wrongPC') + 0.18 * i, 1320 if i % 2 else 990, 0.08, 0.04, sq=True) for i in range(8)]; thud(P('wrongPC', 0.1), 0.2, 4000, 500)
boom(P('expertTurn', 0.45), 0.08, 50, 1.2); thud(P('expertTurn', 0.706), 0.3, 3000, 900); shatter(P('expertTurn', 0.706) + 0.02, 0.06)
keys(P('hunt'), P('hunt', 1), 0.14)
# the trace: cell signal, scanners
scanner(P('traceMap'), P('traceMap', 1), 0.012); riser(P('traceMap'), P('traceMap', 0.85), 300, 1400, 0.025); ding(P('traceMap', 0.84), 1976, 0.05)
scanner(P('scannerVan'), P('closeIn', 1), 0.02, 2); [beep(P('closeIn') + 0.2 + i * (0.42 - 0.035 * i), 1400, 0.05, 0.03) for i in range(8)]
# the knock (silence first), the door
knock(S0('nightKnock') + 0.30, 4, 0.4, 0.224); creak(P('doorOpen', 0.12), 0.6, 0.08); boom(S0('doorOpen') + 0.39, 0.06, 45, 1.6); flash(S0('doorOpen') + 0.40, 0.05)
# court
gavel(P('court', 0.08), 0.25); pop(WTp('hello') - 0.1, 0.08, 700); crowd(P('court'), P('respect', 1), 0.01)
# locked up: steps, a door slam on 'solitary'
steps(P('years'), P('years', 1), 0.05, 0.5); [tick(P('years', 0.1) + 0.3 * i, 0.04) for i in range(6)]; clang(P('solitary', 0.05), 0.1); boom(WTp('trial'), 0.08, 45, 1.4)
# the twist: live hack on stage, access granted, applause
keys(P('twist', 0.1), P('twist', 0.6), 0.06); ding(P('twist', 0.62), 2093, 0.06); crowd(P('twist', 0.62), P('stage', 1), 0.035); [pop(P('stage', 0.05) + 0.07 * i, 0.04, 900 + 90 * i) for i in range(10)]
pop(WTp('chief') - 0.05, 0.14, 700); ding(WTp('chief'), 1568, 0.05)
[tick(P('youQ') + 0.25 * i, 0.04) for i in range(6)]; pop(WTp('yes') - 0.03, 0.12, 900); pop(WTp('no') - 0.03, 0.12, 600); [pop(WTp('yes') + 0.05 * i, 0.03, 700 + 60 * i) for i in range(6)]
clang(P('endLoop', 0.6), 0.2)
