# ---- film19 sound design (exec'd inside build.py; effects live in engine/sound.py) ----
def WTp(w, n=0):
    a = [x for x in words if re.sub(r'[^a-z0-9:]', '', x[2].lower()) == w]; return a[min(n, len(a) - 1)][0] if a else 0
COCK = [n for n in setof if setof[n] == 'cock']; MOON = [n for n in setof if setof[n] == 'moon']
for n in COCK:
    a, b = seg(n)[0]; thruster(a, b, 0.05 if n not in ('fuel30',) else 0.08, 0.15); hum(a, b, 0.006, 400)
for n in MOON:
    a, b = seg(n)[0]
    if n != 'landed': thruster(a, b if n != 'touch' else a + (b - a) * 0.5, 0.09 if n in ('hookLM', 'skim', 'dustLow') else 0.07, 0.4)
# hook: the master alarm on frame 0, the lander roaring past
masteralarm(0.0, P('dsky', 1), 0.035); whoosh(P('hookLM', 0.1), 0.6, 0.18); rumble(P('hookLM'), P('hookLM', 1), 0.1, 140)
[beep(P('dsky', x), 1568, 0.08, 0.03) for x in (0.15, 0.55)]
masteralarm(P('faces'), P('abortBtn', 1), 0.012)
# radio: quindar tones bracket every Houston line
quindar(P('radio', 0.05), 0.04); radio(P('radio'), P('radio', 1), 0.015); quindar(P('radio', 0.98), 0.04, True)
hum(P('hWide'), P('hWide', 1), 0.01, 60); crowd(P('hWide'), P('balesClose', 1), 0.02); keys(P('hWide', 0.2), P('hWide', 1), 0.04)
click(P('abortBtn', 0.55), 0.2); heartbeat(P('earthFar'), P('earthFar', 1), 0.12, 70); wind(P('earthFar'), P('earthFar', 1), 0.015)
heartbeat(P('balesClose'), P('balesClose', 1), 0.14, 96)
# practice run: alarm beeps, the abort slam, the stamp
alarm(P('sim', 0.2), P('sim', 1), 990, 740, 0.02); thud(P('simAbort', 0.35), 0.4, 5000, 500); buzz(P('simAbort', 0.37), 0.7, 0.05); boom(P('wrong', 0.35), 0.11, 60, 1.2); thud(P('wrong', 0.35), 0.3, 4000, 900)
# the list: pencil, paper
[rustle(P('gWrite', x), P('gWrite', x + 0.1), 0.05) for x in (0.1, 0.4, 0.7)]; rustle(P('list', 0.05), P('list', 0.3), 0.04); rustle(P('gCheck', 0.25), P('gCheck', 0.7), 0.05)
quindar(P('gSay', 0.02), 0.03); quindar(P('balesGo', 0.0), 0.04); pop(P('balesGo', 0.2), 0.08, 700); quindar(P('cockGo', 0.05), 0.035, True); breath(P('cockGo', 0.2), 0.05)
# inside the computer
whoosh(P('dive'), 0.9, 0.16); riser(P('dive'), P('dive', 1), 300, 1400, 0.025)
for i in range(4): thud(P('junk', 0.08 + i * 0.12 + 0.06), 0.25, 3000, 700); pop(P('junk', 0.08 + i * 0.12 + 0.14), 0.06, 400)
[bonk(P('junk', 0.62 + i * 0.07), 0.1) for i in range(4)]; buzz(P('junk', 0.56), 0.8, 0.05); alarm(P('junk', 0.58), P('junk', 1), 880, 660, 0.02)
[tick(P('photo', x), 0.04) for x in (0.05, 0.3)]; whoosh(P('photo', 0.45), 0.8, 0.12); swell(P('photo', 0.4), P('photo', 1), 0.03, 900)
# weaving floor + MIT
[click(P('weave', x), 0.06) for x in (0.1, 0.3, 0.5, 0.7, 0.9)]; hum(P('weave'), P('weaveClose', 1), 0.006, 120); [tick(P('weaveClose', x), 0.05) for x in (0.2, 0.45, 0.7)]
[tick(P('hamilton', x), 0.05) for x in (0.05, 0.2, 0.35, 0.5)]
boom(P('restart', 0.18), 0.14, 50, 1.4); swell(P('restart', 0.1), P('restart', 0.4), 0.05, 2000); [pop(P('keep', 0.13 + i * 0.12), 0.1, 600 + 200 * i) for i in range(3)]; [ding(P('keep', 0.15 + i * 0.12), 1568 + 392 * i, 0.03) for i in range(3)]
# five alarms
masteralarm(P('alarm2'), P('alarm2', 1), 0.035); quindar(P('same', 0.02), 0.03); masteralarm(P('alarm3'), P('alarm3', 1), 0.03); beep(P('alarm3', 0.3), 1568, 0.1, 0.03)
# the crater, the manual flight, the fuel
wind(P('window'), P('crater', 1), 0.012); heartbeat(P('crater'), P('fuel30', 1), 0.13, 110); click(P('manual', 0.1), 0.15); [click(P('manual', x), 0.05) for x in (0.4, 0.6, 0.8)]
quindar(P('fuelH', 0.02), 0.03); quindar(WTp('thirty') - 0.25, 0.03); [beep(P('fuel30', x), 1046, 0.1, 0.025) for x in (0.1, 0.35, 0.6, 0.85)]
# touchdown, landed, cheer
thud(P('touch', 0.45), 0.5, 6000, 300); boom(P('touch', 0.46), 0.15, 45, 1.6); powerdown(P('touch', 0.5), 0.08, 1.2); quindar(P('touch', 0.02), 0.03)
crowd(P('cheer'), P('breathe', 0.6), 0.07); [pop(P('cheer', 0.05 + i * 0.03), 0.05, 300 + 60 * (i % 5)) for i in range(18)]; quindar(P('cheer', 0.02), 0.035)
breath(P('breathe', 0.12), 0.1, 1.3)
[tick(P('youQ', x), 0.04) for x in (0.1, 0.4)]; pop(WTp('yes') + 0.02, 0.12, 900); pop(WTp('no', 1) + 0.02, 0.12, 600); masteralarm(P('endLoop'), P('endLoop', 1), 0.02)
