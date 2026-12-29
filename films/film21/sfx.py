# ---- film21 sound design (exec'd inside build.py; effects live in engine/sound.py) ----
def WTp(w, n=0):
    a = [x for x in words if re.sub(r'[^a-z0-9:]', '', x[2].lower()) == w]; return a[min(n, len(a) - 1)][0] if a else 0
SQ = [n for n in setof if setof[n] == 'square']
for n in SQ:
    for a, b in seg(n): crowd(a, b, 0.05 if n != 'lightsOn' else 0.04); wind(a, b, 0.012)
# hook: a hit on frame 0, the countdown ticks every second, the crowd counting, red sting on 'zeros'
boom(0.02, 0.16, 40, 1.8); thud(0.02, 0.35, 6000, 300); whoosh(0.05, 0.6, 0.1)
[tick(float(k), 0.12) for k in range(0, int(P('hookCrowd', 1)) + 1)]; [beep(float(k) + 0.01, 1318 if k < 10 else 988, 0.08, 0.025) for k in range(0, int(P('hookCrowd', 1)) + 1)]
flapclack(WTp('zeros') + 0.05, 6, 0.05, 0.25); boom(WTp('zeros'), 0.08, 50, 1.2); riser(P('hookCrowd', 0.4), P('hookCrowd', 1), 300, 1400, 0.02)
# 1960s machine room: tape reels, relays, the keypunch
hum(P('sixties'), P('cardClose', 1), 0.012, 60); gear(P('sixties'), P('tape', 1), 0.03); [click(P('sixties', 0.1 + 0.11 * i), 0.06) for i in range(8)]
whine(P('tape'), P('tape', 1), 400, 700, 0.012); ding(P('tape', 0.45), 1568, 0.03)
[click(P('cards', 0.1 + 0.075 * i), 0.14) for i in range(12)]; thud(P('cards', 0.95), 0.2, 2000, 1500)
[click(P('cardClose', 0.1 + 0.08 * i), 0.1) for i in range(10)]; rustle(P('cardClose', 0.05), P('cardClose', 0.4), 0.04)
# inside the computer
flapclack(P('smart', 0.08), 5, 0.06, 0.25); ding(P('smart', 0.4), 1976, 0.05); pop(P('smart') + 0.47, 0.1, 900)
flapclack(WTp('zero'), 6, 0.07, 0.25); flapclack(WTp('1900') - 0.1, 6, 0.07, 0.25); boom(WTp('1900'), 0.14, 45, 1.6); buzz(WTp('1900') + 0.05, 0.6, 0.05); alarm(WTp('1900') + 0.1, P('flip', 1), 740, 554, 0.015)
[pop(WTp(w) + 0.02, 0.1, 500 + 120 * i) for i, w in enumerate(['banks', 'power', 'planes'])]; zap(WTp('power'), 0.06, 0.4); hum(P('banks'), P('grid', 1), 0.01, 50)
# 1971: the warning nobody hears
[steps(P('ignored', 0.15 + 0.1 * i), P('ignored', 0.9), 0.06, 0.4) for i in range(2)]; ding(P('warn', 0.1), 880, 0.015)
# 1999: panic in the office
modem(P('panic', 0.0), 1.4, 0.03); steps(P('panic', 0.05), P('panic', 0.95), 0.12, 0.22); [thud(P('panic', 0.3 + 0.06 * i), 0.12, 2500, 800) for i in range(4)]; ring(P('panic', 0.5), 1, 0.03)
keys(P('coders'), P('coders', 1), 0.1); flapclack(P('coders', 0.25), 3, 0.05, 0.2); phonebeep(P('coders', 0.7), 2, 0.02)
riser(P('money'), P('money', 0.6), 300, 1600, 0.03); boom(P('money', 0.62), 0.1, 50, 1.4); rustle(P('money'), P('money', 1), 0.025); ding(P('money', 0.65), 2093, 0.04)
# midnight round the world
[ding(P(n, f), fq, 0.05) for n, f, fq in [('mid1', 0.41, 1568), ('mid2', 0.106, 1760), ('mid2', 0.89, 1976), ('mid3', 0.176, 2093), ('mid3', 0.94, 2349)]]; swell(P('mid1'), P('mid3', 1), 0.03, 900)
[firework(a, b, 0.07, pan, 2.2) for a, b, pan in fwplan(P('mid1', 0.5), P('mid3', 1), 0.9, 31)]
# 'And the lights stay on.' — a breath of silence, the lights flicker, then the fireworks (same plan as the picture)
powerdown(P('lightsOn', 0.0), 0.06, 0.5); [firework(a, b, 0.11, pan, 1.0) for a, b, pan in fwplan(P('lightsOn') + 0.45, P('lightsOn') + 9, 2.6, 21) if b < P('spy') + 0.3]
[firework(a, b, 0.07, pan, 1.8) for a, b, pan in fwplan(P('lightsOn') + 0.5, P('lightsOn') + 9, 1.4, 22) if b < P('spy') + 0.3]; crowd(P('lightsOn', 0.6), P('lightsOn', 1), 0.05); flapclack(P('lightsOn') + 0.1, 8, 0.04, 0.5)
# the spy satellite station
radio(P('spy'), P('spy', 1), 0.02); beep(P('spy', 0.1), 1046, 0.1, 0.03); powerdown(WTp('blind'), 0.1, 0.8); buzz(WTp('blind') + 0.05, 0.5, 0.05)
alarm(WTp('crashed'), P('spyFix', 1), 880, 660, 0.02); thud(WTp('crashed'), 0.2, 3000, 900)
# the video store
vhs(P('video', 0.2), 0.08); beep(P('video', 0.55), 2093, 0.06, 0.04); printer(P('receipt', 0.05), P('receipt', 0.65), 0.04); boom(P('receipt') + 0.6, 0.06, 70, 0.8); pop(P('receipt') + 0.6, 0.12, 400)
# the morning after
rustle(P('hoax', 0.05), P('hoax', 0.4), 0.04); keys(P('fixed', 0.0), P('fixed', 0.3), 0.06); ding(P('fixed') + 0.62, 1568, 0.05); pop(P('fixed') + 0.6, 0.08, 800); breath(P('fixed', 0.35), 0.06)
# 2038
riser(P('twist', 0.2), P('date2038'), 200, 1400, 0.025); flapclack(P('date2038') + 0.3, 8, 0.07, 0.35); flapclack(P('date2038') + 0.8, 8, 0.06, 0.35); heartbeat(P('date2038', 0.3), P('count', 0.3), 0.12, 80)
[tick(P('count', 0.1 + 0.15 * i), 0.05) for i in range(6)]; [tick(P('tick', 0.05 + 0.1 * i), 0.07) for i in range(10)]; riser(P('tick'), P('wrap', 0.3), 400, 2400, 0.03)
shatter(WTp('1901') - 0.3, 0.16); boom(WTp('1901') - 0.3, 0.14, 40, 1.8); flapclack(WTp('1901') - 0.25, 5, 0.06, 0.3)
pop(WTp('hoax', 1) - 0.04, 0.12, 600); pop(WTp('save', 1) - 0.04, 0.12, 900)
tick(P('endLoop'), 0.1); boom(P('endLoop') + 0.02, 0.1, 40, 1.4)
