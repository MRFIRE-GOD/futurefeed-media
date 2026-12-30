# film22 music: G# minor, 128 bpm, new 'stealth' mood (cyber-thriller pulse) for the faceless hacker: hook, the dig, the fake accounts, hiding the backdoor and the loop.
# calm night at Andres's desk, eerie as the timer turns red, wonder for the tower of the internet, dread on the backdoor, warm and lonely for the volunteer in 2021,
# grid tension climbing as it spreads toward millions of servers, a hanging question (near-silence) on "that half second", full band when he warns the world and they rip it out,
# warm on "unreasonably lucky", eerie for the vanished identity, the question, then the stealth pulse again into the loop.
score([('hookKey', 'stealth'), ('march', 'calm'), ('login', 'eerie'), ('dig', 'stealth'), ('tower', 'wonder'), ('backdoor', 'dread'), ('rewind', 'warm'), ('accounts', 'stealth'), ('quote', 'dread'),
       ('handover', 'eerie'), ('hide', 'stealth'), ('lock', 'dread'), ('spread', 'grid'), ('halfsec', 'question'), ('warn', 'hook'), ('ripout', 'big'), ('lucky', 'warm'), ('vanish', 'eerie'), ('youQ', 'question'), ('endLoop', 'stealth')], bpm=128, key='G#m', seed=22)
g = np.ones(N, np.float32)
g[int(P('halfsec') * SR):int(P('warn') * SR)] = 0.15                     # a held breath on "Then, that half second."
g[int(P('backdoor') * SR):int(P('rewind') * SR)] = 0.8
g[int(P('lucky') * SR):int(P('vanish') * SR)] = 0.8
g[int(P('youQ') * SR):int(P('endLoop') * SR)] = 2.5
g[int(P('spread') * SR):int(P('halfsec') * SR)] = 0.75
g[int(P('handover') * SR):int(P('hide') * SR)] = 1.5
mus *= lp(g, 6)[:, None]
w = 1 - 0.6 * mask(['hookKey', 'dig', 'accounts', 'push', 'hide', 'shelf', 'endLoop'], 0.3)[:, None]; mid = mus.mean(1, keepdims=True); mus[:] = mid + (mus - mid) * w
