# ---- film18 sound design (exec'd inside build.py; effects live in engine/sound.py) ----
NO_WHOOSH = ('zap', 'race', 'clock214', 'realize', 'tooLate', 'silence', 'freeze', 'hookAlarm')
def WTp(w, n=0):
    a = [x for x in words if re.sub(r'[^a-z0-9:]', '', x[2].lower()) == w]; return a[min(n, len(a) - 1)][0] if a else 0
# hook: city hum, a rolling power-down as the dark sweeps across, crowd murmur on the street
hum(0.0, P('hookStreet', 1), 0.02, 60); rumble(0.0, P('hookCity', 1), 0.12, 160); powerdown(P('hookCity', 0.35), 0.22, 1.8)
crowd(P('hookStreet'), P('hookStreet', 1), 0.05); steps(P('hookStreet'), P('hookStreet', 0.5), 0.06, 0.36); whoosh(P('hookStreet', 0.2), 0.7, 0.1, 0.5)
powerdown(P('hookStreet', 0.42), 0.28, 1.2); [thud(P('hookStreet', 0.3 + i * 0.06), 0.18, 4000, 300) for i in range(4)]
# the silent alarm panel: only the room hum and a clock tick (no beep — that is the point)
hum(P('hookAlarm'), P('hookOp', 1), 0.012, 120); [tick(P('hookAlarm', x), 0.05) for x in (0.2, 0.7)]; keys(P('hookOp'), P('hookOp', 1), 0.04)
# Ohio: cicadas, wind, the hum of the lines; the plant
cicadas(P('ohio'), P('plantExt', 1), 0.03); wind(P('ohio'), P('plantExt', 1), 0.03); hum(P('ohio', 0.3), P('ohio', 1), 0.01, 120); rumble(P('plantExt'), P('plantExt', 1), 0.06, 120)
# control room
hum(P('ctrlWide'), P('ctrlScreens', 1), 0.015, 60); keys(P('ctrlWide'), P('ctrlScreens', 1), 0.07); steps(P('ctrlWide', 0.05), P('ctrlWide', 0.85), 0.07, 0.4); [beep(P('ctrlScreens', x), 1760, 0.05, 0.02) for x in (0.2, 0.5, 0.8)]
# 2:14 — the click of the clock, the software chirps once and dies; then real silence
[tick(P('clock214', x), 0.07) for x in (0.05, 0.25)]; click(P('clock214', 0.45), 0.45); beep(P('freeze', 0.1), 1318, 0.06, 0.03); beep(P('freeze', 0.2), 988, 0.16, 0.03); hum(P('freeze'), P('silence', 1), 0.008, 60)
# inside the software
whoosh(P('dive'), 0.9, 0.16); riser(P('dive'), P('race', 0.55), 300, 1700, 0.03); [click(P('race', 0.1 + i * 0.05), 0.08) for i in range(7)]
shatter(P('race', 0.55), 0.18); zap(P('race', 0.55), 0.12, 0.4); buzz(P('race', 0.6), 0.5, 0.04)
whine(P('loop'), P('loop', 1), 500, 520, 0.03, 0.08); [tick(P('loop', x / 6), 0.05) for x in range(6)]
hum(P('backup'), P('backup', 1), 0.015, 120); zap(P('backup', 0.5), 0.15, 0.5); powerdown(P('backup', 0.52), 0.2, 1.2)
# "nobody knows": calm office, a laugh
keys(P('normal'), P('normal', 1), 0.05); hum(P('normal'), P('nobody', 1), 0.012, 60); crowd(P('nobody'), P('nobody', 1), 0.025)
# 3:05 — the line sags, the hot buzz rises, ZAP
cicadas(P('sag'), P('zap', 1), 0.025); whine(P('sag'), P('sag', 1), 120, 240, 0.02); hum(P('sag'), P('zap', 0.1), 0.02, 120)
zap(P('zap', 0.1), 0.42, 0.3); zap(WTp('zap') + 0.42, 0.3, 0.45); boom(P('zap', 0.1), 0.18, 50, 1.4); click(P('lineOff', 0.35), 0.12)
zap(P('second', 0.42), 0.18, 0.6); boom(P('second', 0.42), 0.08, 45, 1.0); zap(P('third', 0.42), 0.3, 0.8); boom(P('third', 0.42), 0.12, 45, 1.2)
# the call
phonebeep(P('call', 0.02), 2, 0.05); click(P('call', 0.35), 0.3); radio(P('call', 0.4), P('call', 1), 0.02); pop(P('call', 0.42), 0.08, 700); pop(P('noClue', 0.22), 0.08, 600)
# 3:42 — the lights flicker, the realization
[tick(P('clock342', x), 0.07) for x in (0.05, 0.25)]; buzz(P('clock342', 0.5), 0.6, 0.05); click(P('clock342', 0.5), 0.4); heartbeat(P('realize'), P('realize', 1), 0.16, 96); boom(P('realize', 0.12), 0.22, 40, 1.8)
# 4:10 — overload, the cascade over the map, the cities going dark one by one
alarm(P('tooLate'), P('tooLate', 1), 880, 660, 0.03); riser(P('tooLate'), P('overload', 0.2), 200, 1400, 0.04); boom(P('overload', 0.15), 0.3, 38, 2.2); rumble(P('overload'), P('cities', 1), 0.1, 140)
for w in ('detroit', 'cleveland', 'toronto', 'york'): powerdown(WTp(w), 0.16, 0.9); thud(WTp(w) - 0.02, 0.25, 3000, 200)
powerdown(P('plants', 0.2), 0.32, 2.0); hum(P('plants'), P('plants', 0.3), 0.03, 60)
# New York: the subway dies, the walk home, the stars
rumble(P('subway'), P('subway', 0.6), 0.14, 220); whine(P('subway', 0.3), P('subway', 0.85), 900, 120, 0.02); powerdown(P('subway', 0.3), 0.22, 1.4); buzz(P('subway', 0.22), 0.4, 0.03)
crowd(P('bridge'), P('bridge', 1), 0.07); steps(P('bridge'), P('bridge', 1), 0.1, 0.3); alarm(P('bridge'), P('bridge', 1), 620, 560, 0.006)
crowd(P('lookUp'), P('lookUp', 0.6), 0.03); wind(P('lookUp'), P('stars', 1), 0.03); [ding(P('stars', x), 2093 + 300 * i, 0.02, 1.4) for i, x in enumerate((0.15, 0.4, 0.65))]
# the cause, the bug hunt, the question
pop(P('cause', 0.1), 0.1, 500); pop(P('cause', 0.4), 0.1, 800); keys(P('weeks'), P('weeks', 1), 0.05); [rustle(P('weeks', x), P('weeks', x + 0.06), 0.05) for x in (0.12, 0.34, 0.56, 0.78)]
[tick(P('youQ', x), 0.04) for x in (0.1, 0.4, 0.7)]; pop(WTp('yes') + 0.02, 0.12, 900); pop(WTp('yes') + 0.3, 0.12, 600); swell(P('endLoop'), P('endLoop', 1), 0.05, 900); rumble(P('endLoop'), P('endLoop', 1), 0.06, 160)
