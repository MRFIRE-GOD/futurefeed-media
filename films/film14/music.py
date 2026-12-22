# music: soft retro electric-piano pulse (Dm) -> eerie for the reveal -> drops for horror -> warm for today -> sparse for the question
bpm = 96; beat = 60 / bpm; ph = (tt / beat) % 1; bar = np.floor(tt / (beat * 4)).astype(int) % 4
kick = np.sin(2 * np.pi * (46 + 80 * np.exp(-ph * 22)) * tt) * np.exp(-ph * 8) * 0.12
eerie = mask(['secret', 'curtain', 'keyword', 'flip', 'quote', 'normal'], 0.25)
drop = mask(['horror', 'youType', 'endLoop'], 0.3); hard = mask(['hookAsk', 'hookDoor', 'curtain', 'hundreds', 'billion', 'today', 'warn', 'years'], 0.2)
roots = np.array([146.83, 116.54, 130.81, 110.0])[bar]                     # Dm Bb C A
step = np.floor(tt / (beat / 2)).astype(int) % 8; sp_ = (tt / (beat / 2)) % 1
arpA = np.array([1, 3, 2, 3, 1, 4, 2, 3.0])[step]; f = roots * 2 * np.where(arpA == 1, 1, np.where(arpA == 2, 1.5, np.where(arpA == 3, 2, 2.4)))
phs = 2 * np.pi * np.cumsum(f) / SR; arp = (np.sin(phs) + 0.3 * np.sin(2 * phs)) * np.exp(-sp_ * 3) * 0.03
bp = 2 * np.pi * np.cumsum(roots / 2) / SR; saw = sum(np.sin(bp * k) / k for k in range(1, 6)); bass = lp(saw.astype(np.float32), 380) * (0.35 + 0.65 * np.exp(-((tt / (beat)) % 1) * 3)) * 0.12
hatp = (tt / (beat / 2) + 0.5) % 1; hat = hp(noise, 7000) * np.exp(-hatp * 18) * 0.022
padp = 2 * np.pi * np.cumsum(roots * 2) / SR; pad = (np.sin(padp) + 0.6 * np.sin(padp * 1.498) + 0.4 * np.sin(padp * 2.003)) * 0.016 * (0.75 + 0.25 * np.sin(2 * np.pi * 0.3 * tt))
wob = np.sin(2 * np.pi * np.cumsum(roots * 3 * (1 + 0.01 * np.sin(2 * np.pi * 5 * tt))) / SR) * 0.012
on = 1 - 0.9 * drop
mus = kick * on * (0.35 + 0.65 * hard) + bass * on * (0.6 + 0.4 * hard) + arp * on * (1 - 0.5 * eerie) + hat * hard * on + pad * np.clip(0.4 + eerie + drop, 0, 1.3) + wob * eerie
