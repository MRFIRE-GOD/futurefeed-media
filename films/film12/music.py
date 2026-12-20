# music: pentatonic koto-like plucks (calm/curious) -> minor pulse for the losses -> bright for game 4 -> sparse pad at the end
bpm = 96; beat = 60 / bpm; ph = (tt / beat) % 1
kick = np.sin(2 * np.pi * (48 + 70 * np.exp(-ph * 20)) * tt) * np.exp(-ph * 8) * 0.12
step = (np.floor(tt / (beat / 2)) % 8).astype(int)
penta = np.array([293.66, 349.23, 392.0, 440.0, 523.25, 587.33, 523.25, 392.0])        # D minor pentatonic
patM = np.array([293.66, 369.99, 440.0, 493.88, 587.33, 739.99, 587.33, 440.0])         # D major-ish for the win
win = np.clip((tt - S0('move78') - SD('move78') * 0.48) / 0.3, 0, 1) * (1 - np.clip((tt - S0('final41')) / 0.4, 0, 1))
pf = np.where(win > 0.5, patM[step], penta[step])
pl = ((tt / (beat / 2)) % 1)
pluck = (np.sin(2 * np.pi * np.cumsum(pf) / SR) + 0.35 * np.sin(4 * np.pi * np.cumsum(pf) / SR)) * np.exp(-pl * 7) * 0.03
bassf = np.where(win > 0.5, 146.83, np.where((tt > S0('loss2')) & (tt < S0('move78')), 116.54, 146.83))
bass = np.sin(2 * np.pi * np.cumsum(bassf / 2) / SR) * (0.5 + 0.5 * np.exp(-ph * 3)) * 0.09
tense = mask(['emptyChair', 'loss2', 'loss3', 'score03', 'think'], 0.3)
quiet = mask(['hookStone', 'commentary', 'think', 'oddsMind'], 0.2)
endM = mask(['retire', 'quote', 'emptyBoard', 'question', 'endLoop'], 0.6)
pad = (tone(146.83, 0.022) + tone(220.0, 0.017) + tone(293.66, 0.012) + tone(349.23, 0.01)) * (0.7 + 0.3 * np.sin(2 * np.pi * 0.2 * tt))
mus = (kick * (1 - 0.6 * quiet) + bass + pluck * (1 - 0.5 * tense)) * (1 - 0.8 * endM) + pad * np.clip(endM + 0.5 * tense, 0, 1)
