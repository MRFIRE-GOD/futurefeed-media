score([('hookCity', 'hook'), ('ohio', 'calm'), ('clock214', 'eerie'), ('dive', 'eerie'), ('normal', 'calm'), ('sag', 'grid'), ('clock342', 'dread'), ('tooLate', 'big'), ('subway', 'dread'), ('bridge', 'warm'), ('lookUp', 'wonder'), ('cause', 'eerie'), ('youQ', 'question'), ('endLoop', 'hook')], bpm=126, key='C#m', seed=18)
g = np.ones(N, np.float32)
g[int(P('silence') * SR):int(P('dive') * SR)] = 0.04          # "Just silence." — the music really stops
g[int(P('clock214', 0.45) * SR):int(P('silence') * SR)] = 0.5
g[int(P('call') * SR):int(P('clock342') * SR)] = 0.7
g[int(P('sag') * SR):int(P('call') * SR)] = 0.55
g[int(P('lookUp') * SR):int(P('youQ') * SR)] = 1.8
g[int(P('cities') * SR):int(P('plants') * SR)] = 0.8
g[int(P('race') * SR):int(P('normal') * SR)] = 1.4; g[int(P('subway') * SR):int(P('lookUp') * SR)] = 1.3
g[int(P('youQ') * SR):int(P('endLoop') * SR)] = 6.0; g[int(P('endLoop') * SR):] = 1.4
mus *= lp(g, 6)[:, None]
