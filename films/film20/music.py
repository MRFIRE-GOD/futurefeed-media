# film20 music: F minor, 140 bpm, new 'trap' mood (dark money beat: half-time kick/clap, 16th hats with triplet rolls, long 808-style sub notes, music-box bell) for the hook, the boom years and the loop;
# calm/wonder for the 2007 bedroom and bitcoin's birth, heist for the break-in, eerie on the hidden leak, cold 'space' over the night flight and the snow, near-silence on the sign, wonder on the twist, warm/big on the payback.
score([('hookSign', 'trap'), ('cards', 'calm'), ('swap', 'wonder'), ('tokyo', 'trap'), ('vaultCalm', 'eerie'), ('server', 'heist'), ('drain', 'trap'), ('empty', 'eerie'), ('stop', 'dread'), ('flight', 'space'), ('signClose', 'question'), ('blank', 'dread'), ('twist', 'wonder'), ('payback', 'warm'), ('worth', 'big'), ('youQ', 'question'), ('endLoop', 'trap')], bpm=140, key='Fm', seed=20)
g = np.ones(N, np.float32)
g[int(P('signClose') * SR):int(P('blank') * SR)] = 0.22         # "His sign: Where is our money?" — almost nothing but wind
g[int(P('vaultCalm') * SR):int(P('server') * SR)] = 0.8
g[int(P('stop') * SR):int(P('flight') * SR)] = 1.2
g[int(P('lossBoard') * SR):int(P('twist') * SR)] = 0.55
g[int(P('twist') * SR):int(P('payback') * SR)] = 1.1
g[int((WTp('gone', 1) + 0.3) * SR):int(P('twist') * SR)] = 0.12   # near-silence before 'Then, a twist.'
g[int(P('worth') * SR):int(P('youQ') * SR)] = 0.65
g[int(P('youQ') * SR):int(P('endLoop') * SR)] = 2.8; g[int(P('youQ') * SR):int(P('youQ', 0.3) * SR)] = 0.6; g[int(P('endLoop') * SR):] = 0.9
mus *= lp(g, 6)[:, None]
