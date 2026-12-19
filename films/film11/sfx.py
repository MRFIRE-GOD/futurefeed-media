# ---- film11 sound design (exec'd inside build.py) ----
def click(t0, vol=0.4): add(t0, hp(noise[:700], 2500) * np.exp(-np.arange(700) / 70), vol)
def thud(t0, vol=0.5, L=5000, fc=400): add(t0, lp(noise[:L], fc) * np.exp(-np.arange(L) / (L / 6)), vol)
def tone(fq, amp): return np.sin(2 * np.pi * fq * tt) * amp
def ding(t0, f=1568, vol=0.06, d=0.6):
    x = np.arange(int(d * SR)) / SR; add(t0, (np.sin(2 * np.pi * f * x) + 0.4 * np.sin(2 * np.pi * f * 2.01 * x)) * np.exp(-x * 7), vol)
def keys(a, b, vol=0.12):
    x = a + 0.03
    while x < b: click(x, vol * (0.6 + rng.random() * 0.5)); x += 0.07 + rng.random() * 0.09
def riser(a, b, f0=200, f1=1600, vol=0.05):
    L = int((b - a) * SR); x = np.arange(L) / L; f = f0 * (f1 / f0) ** x; add(a, np.sin(2 * np.pi * np.cumsum(f) / SR) * x * x, vol); add(a, hp(noise[:L], 1500) * x ** 3, vol * 0.8)
def pop(t0, vol=0.12, f=600): L = int(0.12 * SR); xx = np.arange(L) / SR; add(t0, np.sin(2 * np.pi * (f + 900 * np.exp(-xx * 40)) * xx) * np.exp(-xx * 30), vol)
def tick(t0, vol=0.08): add(t0, hp(noise[:400], 3000) * np.exp(-np.arange(400) / 40), vol)
def shutter(t0, vol=0.12): click(t0, vol); click(t0 + 0.06, vol * 0.7)
def errbeep(t0, vol=0.06): beep(t0, 440, 0.16, vol, True); beep(t0 + 0.17, 330, 0.22, vol, True)
def chime(t0, vol=0.06):  # "you've got mail"-style generic two-note chime
    ding(t0, 1319, vol, 0.5); ding(t0 + 0.14, 1760, vol, 0.7)
def paper(t0, d=0.3, vol=0.05): L = int(d * SR); add(t0, hp(lp(noise[:L], 6000), 1200) * np.sin(np.linspace(0, np.pi, L)), vol)
def laugh(a, b, vol=0.05):  # cartoon evil chuckle: pitched blips
    x = a
    while x < b: L = int(0.09 * SR); xx = np.arange(L) / SR; add(x, np.sign(np.sin(2 * np.pi * (220 + 60 * rng.random()) * xx)) * np.exp(-xx * 25), vol); x += 0.12
def zap(t0, vol=0.12, d=0.35): L = int(d * SR); xx = np.arange(L) / SR; add(t0, np.sign(np.sin(2 * np.pi * np.cumsum(1200 * np.exp(-xx * 8) + 80) / SR)) * np.exp(-xx * 6), vol)
def modem(a, b, vol=0.035):  # dial-up screech (generic tones + noise)
    L = int((b - a) * SR); xx = np.arange(L) / SR; y = np.sin(2 * np.pi * (1200 + 900 * np.sign(np.sin(2 * np.pi * 7 * xx))) * xx) * 0.6 + hp(noise[:L], 2500) * (np.sin(2 * np.pi * 3 * xx) > 0) * 0.8
    add(a, y * np.minimum(1, (L - np.arange(L)) / 2000), vol)
# hook: alarm + glitch + laugh
a, b = seg('hookCrash')[0]
for x in np.arange(a + 0.05, b, 0.5): errbeep(x, 0.05)
zap(a + 0.05, 0.12); laugh(a + 0.6, b, 0.04)
a, b = seg('hookBug')[0]; laugh(a, b - 0.3, 0.045); boom(a + 0.05, 0.3, 50, 1.4)
# morning room: birds outside (chirps), typing
dm = mask([n for n, v in setof.items() if v == 'desk'], 0.25); sfx += lp(noise, 500) * 0.012 * dm
for n in ['povDesk']:
    a, b = seg(n)[0]; keys(a + 0.1, b, 0.12)
    for x in np.arange(a + 0.3, b, 0.9): ding(x, 3200 + rng.random() * 600, 0.015, 0.12)
a, b = seg('povInbox')[0]; chime(a + (b - a) * 0.25, 0.07)
a, b = seg('povSubject')[0]; ding(a + 0.1, 1047, 0.04, 1.2)
a, b = seg('attachClose')[0]; click(a + (b - a) * 0.8, 0.3)
a, b = seg('clickPress')[0]; tp = a + (b - a) * 0.4; click(tp, 0.5); click(tp + 0.12, 0.5); zap(a + (b - a) * 0.46, 0.14); boom(a + (b - a) * 0.47, 0.35, 48, 1.2)
# bug hatch: rip + pop + laugh
a, b = seg('bugHatch')[0]; paper(a + 0.1, 0.4, 0.07); pop(a + (b - a) * 0.4, 0.2, 300); laugh(a + (b - a) * 0.5, b, 0.05)
a, b = seg('photosEaten')[0]
for k_ in range(6): tp = a + (b - a) * (k_ + 1) / 7.5; pop(tp, 0.09, 500 + k_ * 60); add(tp, lp(noise[:3000], 900) * np.exp(-np.arange(3000) / 500), 0.08)
a, b = seg('contactsList')[0]
for k_ in range(8): ding(a + (b - a) * (k_ + 1) / 9.5, 1568 + k_ * 40, 0.035, 0.25)
a, b = seg('envelopesOut')[0]; x = a
while x < b: whoosh(x + 0.3, 0.3, 0.06); x += 0.22
laugh(a + 0.2, a + 1.0, 0.04)
# globe: riser + pings as arcs land
a, b = seg('globeSpread')[0]; riser(a, b, 150, 900, 0.04)
for k_ in range(10): ding(a + (b - a) * (0.25 + k_ * 0.07), 988 + k_ * 50, 0.03, 0.4)
a, b = seg('officeFloor')[0]
for k_ in range(9): errbeep(a + (b - a) * (0.08 + k_ * 0.09), 0.035)
alarm(a + (b - a) * 0.3, b, 880, 660, 0.03)
a, b = seg('govBuilding')[0]; alarm(a + 0.3, b, 760, 570, 0.035)
for x in np.arange(a, b, 0.25): whoosh(x + 0.2, 0.25, 0.04)
a, b = seg('emailDown')[0]; tp = a + (b - a) * 0.45; thud(tp, 0.5, 4000, 600); zap(tp, 0.12, 0.5); add(tp + 0.05, hp(noise[:9000], 2500) * np.exp(-np.arange(9000) / 1500), 0.08)
L_ = int(1.2 * SR); xx = np.arange(L_) / SR; add(tp + 0.1, np.sin(2 * np.pi * np.cumsum(120 * np.exp(-xx * 2) + 30) / SR) * np.exp(-xx * 2), 0.12)   # power-down
a, b = seg('counter')[0]; x = a
while x < a + (b - a) * 0.82: click(x, 0.12); x += 0.05
ding(a + (b - a) * 0.83, 2093, 0.08, 1.0); laugh(a + (b - a) * 0.85, b, 0.04)
a, b = seg('moneyBurn')[0]; x = a
while x < a + (b - a) * 0.7: click(x, 0.1); x += 0.06
sfx += lp(noise, 900) * 0.05 * mask(['moneyBurn'], 0.2)  # fire crackle bed
for x in np.arange(a, b, 0.11): click(x + rng.random() * 0.05, 0.05)
boom(a + (b - a) * 0.72, 0.35, 44, 1.6)
# manila night: traffic hum, distant horn
mm = mask([n for n, v in setof.items() if v == 'manila'], 0.3); sfx += (lp(noise, 400) * 0.035 + tone(70, 0.004)) * mm
a, b = seg('manilaNight')[0]; beep(a + 0.4, 392, 0.25, 0.03); beep(a + 0.7, 349, 0.35, 0.03)
rm = mask([n for n, v in setof.items() if v == 'room'], 0.25); sfx += (lp(noise, 250) * 0.025 + tone(90, 0.003)) * rm  # fan hum
a, b = seg('studentRoom')[0]; keys(a + 0.1, b, 0.13)
a, b = seg('thesisDesk')[0]; paper(a + 0.2, 0.4, 0.06); paper(a + (b - a) * 0.6, 0.3, 0.05)
a, b = seg('rejectStamp')[0]; tp = a + (b - a) * 0.42; thud(tp, 0.7, 5000, 700); click(tp, 0.4); boom(tp, 0.2, 60, 0.8)
a, b = seg('dialup')[0]; modem(a + 0.05, b - 0.1, 0.04)
a, b = seg('noMoney')[0]; paper(a + 0.1, 0.3, 0.04)
for x in np.arange(a + (b - a) * 0.4, b, 0.06): add(x, hp(noise[:300], 3000) * np.exp(-np.arange(300) / 60), 0.012)  # moth flutter
ding(a + (b - a) * 0.5, 392, 0.04, 1.0)
a, b = seg('traced')[0]; x = a
while x < a + (b - a) * 0.75: tick(x, 0.07); x += 0.15
ding(a + (b - a) * 0.78, 1568, 0.07, 0.8); thud(a + (b - a) * 0.78, 0.3, 3000, 200)
a, b = seg('noLaw')[0]; paper(a + 0.1, 0.4, 0.06); beep(a + (b - a) * 0.4, 196, 0.5, 0.04)
a, b = seg('lawRush')[0]; x = a + 0.1
while x < a + (b - a) * 0.7: add(x, hp(noise[:1500], 2000) * np.exp(-np.arange(1500) / 400), 0.03); x += 0.09   # pen scratch
tp = a + (b - a) * 0.8; thud(tp, 0.6, 4000, 1500); click(tp, 0.5)
a, b = seg('walkFree')[0]; x = a + 0.05
while x < b: shutter(x, 0.1); x += 0.18 + rng.random() * 0.12
for x in np.arange(a + 0.2, b, 0.33): thud(x, 0.08, 1500, 300)
ml = mask([n for n, v in setof.items() if v == 'mall'], 0.3); sfx += lp(hp(noise, 200), 1200) * 0.022 * ml   # mall murmur
a, b = seg('phoneStall')[0]
for x in np.arange(a + 0.2, b, 0.4): click(x, 0.05)
a, b = seg('question')[0]; ding(a + 0.15, 988, 0.06); ding(a + (b - a) * 0.3, 1319, 0.06)
for a, b in seg('endLoop'): errbeep(b - 0.8, 0.04); laugh(b - 0.6, b - 0.1, 0.035)
