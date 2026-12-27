# film19 music: G minor, 132 bpm, new 'descent' mood for the fall to the Moon; eerie on the practice-run flashback, near-silence on "Thirty.", a warm lift on "The Eagle has landed."
score([('hookCock', 'hook'), ('dsky', 'eerie'), ('hWide', 'descent'), ('bales', 'eerie'), ('sim', 'dread'), ('gWrite', 'calm'), ('balesGo', 'big'), ('dive', 'heist'), ('weave', 'wonder'), ('hamilton', 'calm'), ('alarm2', 'descent'), ('fuelH', 'dread'), ('touch', 'warm'), ('cheer', 'big'), ('youQ', 'question'), ('endLoop', 'hook')], bpm=132, key='Gm', seed=19)
g = np.ones(N, np.float32)
g[int(P('fuel30') * SR):int(P('touch') * SR)] = 0.05            # "Thirty." — almost nothing but the engine
g[int(P('fuelH') * SR):int(P('fuel30') * SR)] = 1.0
g[int(P('dsky') * SR):int(P('sim') * SR)] = 1.25; g[int(P('alarm2') * SR):int(P('fuelH') * SR)] = 1.3
g[int(P('sim') * SR):int(P('gWrite') * SR)] = 0.8
g[int(P('touch') * SR):int(P('landed') * SR)] = 0.7
g[int(P('landed') * SR):int(P('cheer') * SR)] = 1.4
g[int(P('cheer') * SR):int(P('youQ') * SR)] = 0.8
g[int(P('youQ') * SR):int(P('endLoop') * SR)] = 4.0; g[int(P('youQ') * SR):int(P('youQ', 0.3) * SR)] = 0.6; g[int(P('endLoop') * SR):] = 0.9
mus *= lp(g, 6)[:, None]
