# music: dark synth pulse (Am) -> warm major while he trusts the call -> drops out for the realisation -> hard pulse for the reveal -> sparse for the question
bpm = 104; beat = 60 / bpm; ph = (tt / beat) % 1; bar = np.floor(tt / (beat * 4)).astype(int) % 4
kick = np.sin(2 * np.pi * (46 + 80 * np.exp(-ph * 22)) * tt) * np.exp(-ph * 8) * 0.13
warm = mask(['shells', 'joinCall', 'bossTile', 'teamTile', 'sameFace', 'relief', 'intro', 'momCall'], 0.25)
drop = mask(['realise', 'youClose', 'endLoop', 'headOffice'], 0.3); hard = mask(['hookWall', 'hookHim', 'hookMoney', 'orders', 'pay1', 'pay2', 'payCount', 'reveal', 'bossPeel', 'behind', 'playBtn', 'clips', 'machine'], 0.15)
roots = np.array([110.0, 87.31, 130.81, 98.0])[bar]                       # Am F C G
step = np.floor(tt / (beat / 4)).astype(int) % 8; sp_ = (tt / (beat / 4)) % 1
arpA = np.array([1, 2, 3, 4, 3, 2, 4, 3.0])[step]; f = roots * 2 * np.where(arpA == 1, 1, np.where(arpA == 2, 1.5, np.where(arpA == 3, 2, 3)))
phs = 2 * np.pi * np.cumsum(f) / SR; arp = (np.sin(phs) + 0.45 * np.sin(2 * phs) + 0.2 * np.sin(3 * phs)) * np.exp(-sp_ * 4) * 0.026
bp = 2 * np.pi * np.cumsum(roots / 2) / SR; saw = sum(np.sin(bp * k) / k for k in range(1, 7)); bass = lp(saw.astype(np.float32), 420) * (0.35 + 0.65 * np.exp(-((tt / (beat / 2)) % 1) * 3)) * 0.13
hatp = (tt / (beat / 2) + 0.5) % 1; hat = hp(noise, 7000) * np.exp(-hatp * 18) * 0.03
clapp = ((tt / beat) % 2 - 1); clap = np.where(clapp >= 0, hp(lp(noise, 5000), 900) * np.exp(-np.clip(clapp, 0, 2) * 14), 0) * 0.05
padp = 2 * np.pi * np.cumsum(roots * 2) / SR; pad = (np.sin(padp) + 0.7 * np.sin(padp * 1.5) + 0.5 * np.sin(padp * 2.003)) * 0.014 * (0.75 + 0.25 * np.sin(2 * np.pi * 0.3 * tt))
on = 1 - 0.92 * drop
mus = kick * on * (0.45 + 0.55 * hard) + bass * on * (0.55 + 0.45 * hard) + arp * on * (0.7 + 0.3 * hard) + (hat + clap) * hard * on + pad * np.clip(0.35 + warm + drop, 0, 1.3)
