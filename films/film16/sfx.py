# ---- film16 sound design (exec'd inside build.py; effects live in engine/sound.py) ----
# hook: office alarm + every terminal beeping, the mail system bursting, then the innocent ENTER
alarm(0.0, P('hookTree', 1), 880, 660, 0.035); [beep(P('hookTree', x), 1568, 0.05, 0.03, True) for x in (0.05, 0.2, 0.35, 0.5, 0.65, 0.8)]; jingle(0.0, 0.8, 0.05); crowd(0.0, P('hookTree', 1), 0.035)
boom(P('hookCrash', 0.12), 0.3, 40, 2.0); thud(P('hookCrash', 0.12), 0.45, 5000, 300); rustle(P('hookCrash', 0.14), P('hookCrash', 0.9), 0.022); hum(P('hookCrash'), P('hookCrash', 1), 0.03)
key(P('hookStudent', 0.55), 0.35); beep(P('hookStudent', 0.6), 1318, 0.08, 0.04); jingle(P('hookStudent', 0.62), 0.5, 0.05)
# town
wind(P('town'), P('town', 1), 0.04); steps(P('town', 0.1), P('town', 1), 0.07, 0.42); jingle(P('town', 0.05), 1.2, 0.035); bell(P('town', 0.5), 0.04)
keys(P('student'), P('student', 1), 0.1); hum(P('student'), P('student', 1), 0.015, 50)
# the note + typing CHRISTMAS
[tick(P('note', x), 0.06) for x in np.arange(0.02, 0.95, 0.06)]; hum(P('note'), P('typeIt', 1), 0.012, 50)
[key(P('typeIt', 0.04 + i * 0.055), 0.22) for i in range(9)]; key(P('typeIt', 0.78), 0.45); thud(P('typeIt', 0.78), 0.25, 2000, 600)
# tree appears + lights
[beep(P('tree', (i + 1) * 0.0611), 880 * 2 ** (i / 12 * 2), 0.06, 0.03) for i in range(9)]; ding(P('tree', 0.56), 1568, 0.06); jingle(P('tree', 0.56), 0.9, 0.05)
[ding(P('lights', x), 1760 if i % 2 else 2093, 0.025, 0.7) for i, x in enumerate((0.1, 0.33, 0.56, 0.8))]
# the secret
whoosh(P('but', 0.05), 0.6, 0.14); heartbeat(P('but'), P('names', 1), 0.16, 96); [pop(P('names', k / 9), 0.07, 900) for k in range(9)]
# sending
[mailsend(P('sendAll', (i + 1) * 0.0638), 0.12) for i in range(9)]; [whoosh(P('sendAll', 0.1 + i * 0.1), 0.25, 0.06) for i in range(6)]
[ding(P('friends', 0.05 + i * 0.085), 1568 + 200 * (i % 3), 0.025, 0.7) for i in range(9)]; keys(P('friends'), P('friends', 1), 0.05)
[whoosh(P('fanOut', x), 0.2, 0.06) for x in (0.05, 0.25, 0.45, 0.65)]; [pop(P('fanOut', x), 0.06, 1200) for x in np.arange(0.1, 0.95, 0.07)]
# Dec 9 + Atlantic
beep(P('dec9', 0.15), 1046, 0.15, 0.05); thud(P('dec9', 0.12), 0.4, 3000, 500); radio(P('dec9', 0.2), P('dec9', 0.9), 0.02); [tick(P('dec9', x), 0.05) for x in np.arange(0.3, 1, 0.12)]
swell(P('atlantic'), P('atlantic', 1), 0.05, 900); [whoosh(P('atlantic', x), 0.4, 0.06) for x in (0.1, 0.35, 0.6)]; pop(P('atlantic', 0.56), 0.12, 700)
# IBM
wind(P('ibm'), P('ibm', 1), 0.035); [mailsend(P('ibm', x), 0.06) for x in np.arange(0.1, 1, 0.1)]
keys(P('ibmFloor'), P('ibmFloor', 1), 0.06); crowd(P('ibmFloor'), P('ibmFloor', 1), 0.03); [beep(P('ibmFloor', x), 1568, 0.05, 0.025, True) for x in np.arange(0.1, 1, 0.12)]
# clog + crash
hum(P('clog'), P('crash', 1), 0.03); [rustle(P('clog'), P('clog', 1), 0.05)]; riser(P('clog'), P('crash', 0.02), 200, 1800, 0.04); alarm(P('clog', 0.5), P('clog', 1), 990, 740, 0.02)
boom(P('crash'), 0.35, 38, 2.2); thud(P('crash'), 0.5, 6000, 260); [click(P('crash', 0.02 + i * 0.03), 0.1) for i in range(8)]; alarm(P('crash', 0.3), P('crash', 1), 880, 660, 0.035); buzz(P('crash', 0.4), 0.6, 0.05)
# pull the plug
steps(P('plug'), P('plug', 0.15), 0.08); thud(P('plug', 0.36), 0.7, 4000, 300); click(P('plug', 0.36), 0.5); powerdown(P('plug', 0.4), 0.35, 1.8)
wind(P('dark'), P('dark', 1), 0.02); rustle(P('dark', 0.1), P('dark', 0.9), 0.04)
# the world just changed
swell(P('changed'), P('quote', 1), 0.04, 600); wind(P('changed'), P('quote', 1), 0.02); pop(P('quote', 0.06), 0.1, 520)
# caught + locked
[tick(P('caught', x), 0.05) for x in np.arange(0.05, 0.5, 0.06)]; thud(P('caught', 0.58), 0.4, 2500, 700); thud(P('caught', 0.7), 0.7, 4000, 250)
[click(P('locked', 0.1 + i * 0.02), 0.25) for i in range(6)]; thud(P('locked', 0.30), 0.8, 4500, 260); boom(P('locked', 0.30), 0.25, 45, 1.2); buzz(P('locked', 0.32), 0.5, 0.05)
# 2000 + same trick
beep(P('love', 0.05), 1046, 0.1, 0.04); ding(P('love', 0.1), 1318, 0.04); pop(P('same'), 0.1, 600); pop(P('same', 0.08), 0.1, 750); [mailsend(P('same', 0.15 + i * 0.08), 0.06) for i in range(5)]; thud(P('same', 0.47), 0.7, 4000, 260)
# you
jingle(P('youQ'), 0.8, 0.03); beep(P('youQ', 0.1), 1568, 0.06, 0.03); pop(P('youPick', 0.08), 0.14, 800); pop(P('youPick', 0.28), 0.14, 420)
alarm(P('endLoop'), P('endLoop', 1), 880, 660, 0.025); jingle(P('endLoop', 0.1), 0.6, 0.04)
