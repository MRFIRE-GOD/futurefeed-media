# ---- film24 sound design (exec'd inside build.py; effects live in engine/sound.py, the film24 ones: crashbuzz, chime, errbeep, fanspin, pencil, buzzphone) ----
def WTp(w, n=0):
    a = [x for x in words if re.sub(r'[^a-z0-9:]', '', x[2].lower()) == w]; return a[min(n, len(a) - 1)][0] if a else 0
def SETSEG(name): return [seg(n)[0] for n in setof if setof[n] == name]
for a, b in SETSEG('airport'): crowd(a, b, 0.016)
for a, b in SETSEG('wall'): hum(a, b, 0.01, 50)
for a, b in SETSEG('hq'): hum(a, b, 0.008, 60)
for a, b in SETSEG('core'): serverfans(a, b, 0.012)
for a, b in SETSEG('office'): serverfans(a, b, 0.006); crowd(a, b, 0.006)
for a, b in SETSEG('hosp'): hum(a, b, 0.008, 120)
for a, b in SETSEG('room'): wind(a, b, 0.006)
# hook: the last rows of the board flip, the crowd groans, the chime; the world's screens crash together
chime(0.0, 0.03); flapclack(0.08, 10, 0.05); flapclack(0.25, 10, 0.05); crowd(0.1, 1.6, 0.03); riser(0.0, 0.3, 500, 1500, 0.015)
cr = WTp('crash'); crashbuzz(cr - 0.02, 0.5, 0.05); boom(cr, 0.12, 40, 1.8); errbeep(cr + 0.5, 0.03); [tick(cr + 0.03 * i, 0.03) for i in range(12)]
pop(WTp('airports') - 0.05, 0.1, 700); errbeep(P('airCheck', 0.3), 0.04); pop(WTp('banks') - 0.05, 0.1, 900)
pop(WTp('hospitals') - 0.05, 0.1, 600); errbeep(WTp('hospitals') - 0.2, 0.03)
ts = WTp('tv'); crashbuzz(ts - 0.1, 0.25, 0.04); beep(ts + 0.15, 1000, 1.0, 0.025); pop(ts + 0.1, 0.1, 500)
# not a hacker -> a safety update
glitch(P('hackerNo', 0.02), 0.4, 0.05); thud(WTp('wasnt') - 0.05, 0.2, 3000, 400); whoosh(WTp('safety') - 0.3, 0.4, 0.08); ding(P('updateBox', 0.1), 1568, 0.04); pop(WTp('safety') - 0.05, 0.1, 800)
hs = P('hqSend', 0.2) + 0.45 * 0.4; click(hs, 0.35); thud(hs, 0.3, 3000, 300); mailsend(hs + 0.05, 0.06); whoosh(hs + 0.3, 0.5, 0.1)
riser(P('fileFly'), P('fileFly', 1), 300, 2400, 0.03); [whoosh(P('fileFly', 0.1 + 0.15 * i), 0.25, 0.04) for i in range(6)]
# inside Windows
whoosh(P('coreDive', 0.1), 1.0, 0.1); swell(P('coreDive'), P('coreDown'), 0.03, 900); powerdown(WTp('crashes'), 0.2, 1.2); crashbuzz(WTp('crashes') + 0.1, 0.3, 0.03)
[tick(P('slots', 0.1) + 0.045 * i, 0.04) for i in range(21)]; pop(WTp('twentyone') - 0.03, 0.12, 500)
ex0 = P('expects', 0.0) + 0.15; [beep(ex0 + i * SD('expects') * 0.8 / 20, 1320, 0.04, 0.02) for i in range(20)]
whine(P('reach', 0.05), P('reach', 0.45), 300, 700, 0.025); gb = WTp('grabs'); whine(gb - 0.1, gb + 0.4, 700, 180, 0.03)
c0_ = S0('crashRed'); boom(c0_, 0.3, 36, 2.4); shatter(c0_ + 0.02, 0.14); alarm(c0_ + 0.2, P('crashRed', 1), 880, 620, 0.012); crashbuzz(c0_ + 0.05, 0.4, 0.04)
# restart, blue screen (x2)
for n in (0, 1): fanspin(WTp('restart', n) - 0.1, 0.9, 0.035); crashbuzz(WTp('blue', n) - 0.1, 0.35, 0.04); thud(WTp('blue', n) - 0.1, 0.12, 3000, 500)
# around the world
riser(P('globeAus'), P('globeAus', 0.9), 200, 900, 0.02); ding(WTp('australia') - 0.1, 1175, 0.04); ding(WTp('europe') - 0.1, 1397, 0.04); pop(WTp('australia') - 0.1, 0.1, 700); pop(WTp('europe') - 0.1, 0.1, 800)
# airports, hospitals, 911
chime(P('departures', 0.02), 0.03); [flapclack(P('departures') + 0.25 + 0.2 * i, 10, 0.04) for i in range(6)]; crowd(P('departures'), P('handPass', 1), 0.025)
pencil(P('handPass', 0.05), P('handPass', 0.9), 0.06)
rustle(P('hospOR'), P('hospOR', 1), 0.02); steps(P('hospOR'), P('hospOR', 1), 0.06, 0.42); errbeep(WTp('surgeries') - 0.1, 0.04); thud(WTp('surgeries') - 0.1, 0.1, 2000, 300)
ring(P('dispatch', 0.05), 2, 0.03); crashbuzz(WTp('911') - 0.05, 0.3, 0.04); errbeep(WTp('911') + 0.3, 0.035)
# 78 minutes later: the undo slam, too late
[tick(P('undo') + 0.12 * i, 0.03) for i in range(int(SD('undo') / 0.12))]; click(P('undo', 0.45), 0.35); thud(P('undo', 0.45), 0.25, 3000, 350); errbeep(P('undo', 0.5), 0.03)
whoosh(P('tooLate', 0.2), 0.4, 0.08); bonk(P('tooLate') + 0.1 + 0.7 * 0.7, 0.14); errbeep(WTp('late'), 0.03)
[tick(P('cantFix', 0.1) + 0.071 * i, 0.04) for i in range(12)]
# the fix by hand
steps(P('itWalk'), P('itWalk', 1), 0.1, 0.33); keys(P('deleteFile', 0.05), P('deleteFile', 0.4), 0.06); key(P('deleteFile') + 0.2 + 0.8 * SD('deleteFile') * 0.35, 0.2); ding(P('deleteFile') + 0.2 + 0.8 * SD('deleteFile') * 0.7 - 0.03, 1760, 0.05)
steps(P('manyDesks'), P('manyDesks', 1), 0.05, 0.3); [ding(P('manyDesks') + SD('manyDesks') * 0.95 * (i + 0.45) / 11, 1568 + 60 * i, 0.025) for i in range(10)]
[tick(P('days') + 0.18 * i, 0.03) for i in range(int(SD('days') / 0.18))]; breath(P('days', 0.2), 0.05, 1.2)
# the money
rustle(P('damage'), P('damage2', 1), 0.015); [coin(P('damage') + 0.2 + 0.11 * i, 0.03) for i in range(16)]; boom(WTp('billion'), 0.1, 45, 1.6)
# the twist: the phone buzzes, the voucher, blocked
buzzphone(P('twist', 0.02), 2, 0.07); pop(WTp('twist') - 0.05, 0.12, 900); ding(WTp('ten') - 0.05, 2093, 0.05); [pop(WTp('ten') + 0.05 * i, 0.03, 900 + 90 * i) for i in range(5)]
errbeep(WTp('blocked'), 0.05); thud(WTp('fraud') - 0.05, 0.3, 3000, 400); bonk(WTp('fraud') + 0.2, 0.1)
[tick(P('youQ') + 0.25 * i, 0.03) for i in range(6)]; pop(WTp('yes') - 0.03, 0.12, 900); pop(WTp('no') - 0.03, 0.12, 600)
flapclack(P('endLoop', 0.3), 10, 0.04)
