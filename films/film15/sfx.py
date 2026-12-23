# ---- film15 sound design (exec'd inside build.py; effects live in engine/sound.py) ----
# hook: re-entry roar from the first frame
rumble(0.0, P('hookBurn', 1), 0.32, 220); boom(0.02, 0.45, 40, 2.0); [thud(P('hookBurn', x), 0.18, 3000, 900) for x in (0.4, 0.62, 0.8)]
whoosh(P('hookCraft'), 0.5, 0.12); swell(P('hookCraft'), P('hookCraft', 1), 0.03, 900); beep(P('hookCraft', 0.4), 1320, 0.08, 0.03); beep(P('hookCraft', 0.8), 1320, 0.08, 0.03)
pop(P('hookTiny', 0.1), 0.12, 900); ding(P('hookTiny', 0.15), 1760, 0.05); boom(P('hookTiny', 0.5), 0.2, 45, 1.2)
# launch
wind(P('launch'), P('launch', 1), 0.03); [beep(P('launch', x), 880, 0.1, 0.035) for x in (0.1, 0.3, 0.5)]; rumble(P('launch', 0.6), P('liftoff', 1), 0.42, 160); boom(P('launch', 0.62), 0.55, 36, 2.6)
crowd(P('liftoff'), P('liftoff', 1), 0.04); boom(P('liftoff', 0.02), 0.3, 42, 1.8)
swell(P('cruise'), P('cruise', 1), 0.04, 800); [click(P('cruise', x), 0.2) for x in (0.2, 0.4)]; gear(P('cruise', 0.05), P('cruise', 0.55), 0.04)
# two teams
keys(P('denver'), P('denver', 1), 0.1); [beep(P('denver', x), 1046, 0.05, 0.02, True) for x in (0.3, 0.5, 0.7)]
radio(P('pasadena'), P('pasadena', 1), 0.025); keys(P('pasadena', 0.2), P('pasadena', 1), 0.08); [beep(P('pasadena', x), 1568, 0.06, 0.025) for x in (0.1, 0.6)]
# thrusters + printer + stamp
[whoosh(P('thrust', x), 0.25, 0.14) for x in (0.08, 0.32, 0.56, 0.78)]; [thud(P('thrust', x), 0.22, 2500, 300) for x in (0.08, 0.32, 0.56, 0.78)]
tty(P('printLb'), P('printLb', 0.6), 0.12); gear(P('printLb'), P('printLb', 0.6), 0.04)
whoosh(P('lbStamp', 0.05), 0.3, 0.12); thud(P('lbStamp', 0.32), 0.7, 4000, 250); boom(P('lbStamp', 0.32), 0.25, 50, 1.0)
# but California
whoosh(P('butCal', 0.05), 0.7, 0.16); pop(P('butCal', 0.8), 0.14, 700); riser(P('butCal'), P('newton', 0.4), 300, 1400, 0.03)
beep(P('newton', 0.1), 660, 0.1, 0.05); ding(P('newton', 0.36), 1318, 0.06); buzz(P('newton', 0.6), 0.4, 0.04)
# the scale
[tick(x, 0.04) for x in np.arange(P('scale'), P('scale', 1), 0.33)]; gear(P('scale'), P('scale', 1), 0.03)
thud(P('scaleTip', 0.02), 0.8, 3000, 220); boom(P('scaleTip', 0.02), 0.45, 38, 1.8); pop(P('scaleTip', 0.31), 0.16, 900); ding(P('scaleTip', 0.33), 1568, 0.06)
# drift
swell(P('drift'), P('drift', 1), 0.05, 600); [tick(P('drift', i / 9.4), 0.07) for i in range(1, 9)]
radio(P('nobody'), P('nobody', 1), 0.02); crowd(P('nobody'), P('nobody', 1), 0.025); keys(P('nobody'), P('nobody', 1), 0.05)
heartbeat(P('uneasy', 0.1), P('uneasy', 1), 0.18, 80); pop(P('uneasy', 0.26), 0.12, 500)
crowd(P('meeting'), P('meeting', 0.6), 0.035); thud(P('meeting', 0.6), 0.65, 4000, 250); boom(P('meeting', 0.6), 0.3, 45, 1.4)
# arrival
swell(P('arrive'), P('arrive', 1), 0.05, 700); rumble(P('fire', 0.12), P('fire', 1), 0.3, 260); boom(P('fire', 0.13), 0.4, 40, 1.8)
pop(P('plan226', 0.13), 0.14, 800); ding(P('plan226', 0.15), 1318, 0.05)
alarm(P('real57', 0.15), P('real57', 1), 880, 660, 0.03); pop(P('real57', 0.21), 0.16, 450); boom(P('real57', 0.21), 0.3, 44, 1.4)
[beep(P('behind', x), 1175, 0.1, 0.05) for x in (0.0, 0.16, 0.32, 0.48)]; radio(P('behind', 0.5), P('behind', 0.6), 0.06)
radio(P('silent'), P('silent', 0.3), 0.03); beep(P('silent', 0.05), 1175, 1.8, 0.03)
# burn + skip
rumble(P('burnUp'), P('burnUp', 1), 0.4, 240); boom(P('burnUp', 0.02), 0.45, 36, 2.2); [thud(P('burnUp', x), 0.2, 3000, 700) for x in (0.35, 0.55, 0.75)]
whoosh(P('skip', 0.1), 0.9, 0.16); pop(P('skip', 0.55), 0.12, 600)
# press + checklist
crowd(P('nasaSays'), P('nasaSays', 1), 0.03); [shutter(P('nasaSays', x), 0.1) for x in (0.1, 0.35, 0.6, 0.85)]
[click(P('checks', 0.1 + i * 0.12), 0.35) for i in range(3)]; thud(P('checks', 0.58), 0.7, 4000, 250); boom(P('checks', 0.58), 0.25, 45, 1.2)
# you
steps(P('youScale'), P('youScale', 0.55), 0.12); click(P('youScale', 0.5), 0.3); [beep(P('youScale') + 0.4 * i, 1568, 0.05, 0.03) for i in range(1, 5)]
pop(P('youPick', 0.1), 0.14, 800); pop(P('youPick', 0.32), 0.14, 420)
rumble(P('endLoop'), P('endLoop', 1), 0.25, 220); boom(P('endLoop', 0.02), 0.3, 40, 1.8)
