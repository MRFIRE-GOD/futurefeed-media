# ---- film17 sound design (exec'd inside build.py; effects live in engine/sound.py) ----
NO_WHOOSH = ('hookBurst', 'attack', 'gate', 'certs', 'unconfirmed', 'usb')
# hook: alarm, machines whining and rattling, one bursts, then the calm control room
alarm(0.0, P('hookBurst', 1), 700, 520, 0.03); hum(0.0, P('hookBurst', 1), 0.03, 100); whine(0.0, P('hookBurst', 0.3), 900, 1300, 0.03, 0.02); rustle(0.0, P('hookBurst', 1), 0.03)
shatter(P('hookBurst', 0.3), 0.3); boom(P('hookBurst', 0.3), 0.2, 40, 2.0); shatter(P('hookHall', 0.52), 0.22); boom(P('hookHall', 0.52), 0.15, 42, 1.6)
hum(P('hookScreen'), P('hookScreen', 1), 0.012, 50); beep(P('hookScreen', 0.15), 1318, 0.08, 0.03); beep(P('hookScreen', 0.22), 1568, 0.08, 0.03); alarm(P('hookScreen', 0.3), P('hookScreen', 1), 700, 520, 0.008)
# Natanz: desert wind, then the hall hum and the rotor tone
wind(P('natanz'), P('natanz', 1), 0.05); steps(P('natanz', 0.2), P('natanz', 1), 0.05, 0.45)
hum(P('hall'), P('spin', 1), 0.025, 100); whine(P('hall'), P('spin', 1), 1050, 1050, 0.018); steps(P('hall'), P('hall', 1), 0.05, 0.4); beep(P('spin', 0.2), 1760, 0.06, 0.03)
# air gap + gate
pop(P('airgap', 0.32), 0.14, 300); buzz(P('airgap', 0.34), 0.35, 0.04); wind(P('gate'), P('gate', 1), 0.03); thud(P('gate', 0.5), 0.7, 6000, 500); click(P('gate', 0.5), 0.4); [click(P('gate', 0.15 + i * 0.05), 0.1) for i in range(6)]
# contractor: office, typing; USB in; the ride
keys(P('contractor'), P('contractor', 1), 0.08); [tick(P('contractor', x), 0.04) for x in (0.3, 0.6, 0.9)]
[tick(P('usb', 0.15 + i * 0.07), 0.05) for i in range(8)]; click(P('usb', 0.16), 0.35); beep(P('usb', 0.84), 2093, 0.08, 0.04); pop(P('usb', 0.84), 0.12, 900)
swell(P('travel'), P('travel', 1), 0.06, 900); whoosh(P('travel', 0.1), 0.6, 0.12); whoosh(P('travel', 0.5), 0.6, 0.12); thud(P('travel', 0.62), 0.4, 5000, 300); gear(P('travel', 0.62), P('travel', 0.95), 0.04)
# the wait: heartbeat, clock ticks (one per day), then the eye opens red
heartbeat(P('wait'), P('watch', 1), 0.14, 70); [tick(P('wait', i / 13 * 0.85), 0.06) for i in range(13)]; hum(P('wait'), P('attack', 1), 0.02, 100); [beep(P('watch', x), 2637, 0.03, 0.015) for x in (0.2, 0.45, 0.7)]
boom(P('attack', 0.25), 0.25, 45, 1.4); buzz(P('attack', 0.27), 0.4, 0.04); whine(P('attack', 0.3), P('attack', 1), 1050, 1600, 0.04); riser(P('attack', 0.3), P('slow'), 300, 1800, 0.03)
whine(P('slow'), P('slow', 0.85), 1600, 60, 0.045); powerdown(P('slow', 0.6), 0.15, 1.0)
whine(P('shake'), P('shake', 1), 900, 1400, 0.04, 0.06); rustle(P('shake'), P('shake', 1), 0.06); alarm(P('shake'), P('shake', 1), 700, 520, 0.025); [thud(P('shake', x), 0.2, 2500, 900) for x in (0.2, 0.45, 0.7, 0.9)]
# record + loop + heist
tape(P('record', 0.25), P('loop', 1), 0.03); click(P('record', 0.22), 0.4); beep(P('record', 0.25), 1046, 0.1, 0.04); [tick(P('record', 0.3 + i * 0.06), 0.03) for i in range(11)]
hum(P('heist'), P('heist', 1), 0.012, 50); alarm(P('heist'), P('heist', 1), 700, 520, 0.006); rustle(P('heist', 0.3), P('heist', 0.6), 0.015)
# normal / broken / thousand
beep(P('allNormal', 0.1), 1318, 0.12, 0.03); hum(P('allNormal'), P('allNormal', 1), 0.012, 50)
gear(P('broken'), P('broken', 1), 0.04); steps(P('broken'), P('broken', 1), 0.07, 0.42); shatter(P('broken', 0.2), 0.2); [thud(P('thousand', 0.1 + i * 0.08), 0.12, 2500, 800) for i in range(8)]; wind(P('thousand'), P('thousand', 1), 0.03)
# Belarus: birds-free summer outside, phone, crashes
wind(P('minsk'), P('minsk', 1), 0.02); ring(P('call', 0.05), 1, 0.05); click(P('call', 0.45), 0.3)
[buzz(P('crash') + k * 0.9375, 0.25, 0.03) for k in (0, 1)]; [beep(P('crash') + x, 600, 0.15, 0.03) for x in (0.625, 1.5625)]
[tick(P('code', x), 0.03) for x in np.arange(0.02, 1, 0.05)]; pop(P('code', 0.35), 0.12, 400)
[whoosh(P('holes', x - 0.05), 0.3, 0.08) for x in (0.083, 0.321, 0.56, 0.798)]; [beep(P('holes', x), 880 * 2 ** (i / 4), 0.06, 0.03) for i, x in enumerate((0.083, 0.321, 0.56, 0.798))]
thud(P('certs', 0.42), 0.8, 4500, 300); click(P('certs', 0.42), 0.4)
# escape + spread + globe
steps(P('escape'), P('escape', 1), 0.05, 0.2); swell(P('escape', 0.2), P('spread', 0.2), 0.05, 1200); [pop(P('spread', 0.1 + i * 0.07), 0.06, 700 + 60 * i) for i in range(9)]
swell(P('globe'), P('globe', 1), 0.05, 700); [pop(P('globe', x), 0.04, 1000) for x in np.arange(0.08, 0.8, 0.06)]
# weapon / who / never confirmed
boom(P('weapon', 0.05), 0.2, 38, 2.0); hum(P('weapon'), P('weapon', 1), 0.015, 50); swell(P('who'), P('who', 1), 0.04, 500); pop(P('who', 0.15), 0.1, 500); pop(P('who', 0.25), 0.1, 620); thud(P('who', 0.4), 0.3, 3000, 600)
thud(P('unconfirmed', 0.34), 0.85, 4500, 280); click(P('unconfirmed', 0.34), 0.4)
# you
hum(P('youQ'), P('youPick', 1), 0.008, 50); click(P('youQ', 0.39), 0.2); pop(P('youPick', 0.08), 0.14, 800); pop(P('youPick', 0.28), 0.14, 420)
alarm(P('endLoop'), P('endLoop', 1), 700, 520, 0.02); whine(P('endLoop'), P('endLoop', 1), 1050, 1300, 0.02, 0.02)
