# film24 music: A minor, 122 bpm, a new mood from engine/sound.py: 'outage' (glitchy club-techno: four-on-the-floor, rolling 16th bass, a square lead that stutters on beat 4 like a frozen PC).
# hook pulse on the cancelled board, the outage groove from the crash, eerie for 'not a hacker', calm for the 'safety update', outage again as the file flies, wonder inside Windows, dread on 'if it crashes',
# stealth while the slots are counted, near-silence as the arm reaches, a big hit on the crash, the groove for the restarts and the world, eerie in the hospital, the question on 78 minutes, dread, grid for the fix montage,
# big on the money, festive for the silly twist, dread on 'fraud', the question, and the groove again into the loop.
score([('hookAirport', 'hook'), ('hookWall', 'outage'), ('hackerNo', 'eerie'), ('updateBox', 'calm'), ('fileFly', 'outage'), ('coreDive', 'wonder'), ('coreDown', 'dread'), ('slots', 'stealth'), ('reach', 'dread'), ('crashRed', 'big'),
       ('boot1', 'outage'), ('hospOR', 'eerie'), ('undo', 'question'), ('cantFix', 'dread'), ('itWalk', 'grid'), ('damage', 'big'), ('twist', 'festive'), ('fraud', 'dread'), ('youQ', 'question'), ('endLoop', 'outage')], bpm=122, key='Am', seed=24)
g = np.ones(N, np.float32)
g[int(P('reach', 0.35) * SR):int(P('crashRed') * SR)] = 0.15    # a held breath as the arm reaches into nothing
g[int(P('coreDive') * SR):int(P('slots') * SR)] = 0.7
g[int(P('slots') * SR):int(P('reach') * SR)] = 0.6
g[int(P('globeAus') * SR):int(P('departures') * SR)] = 0.75
g[int(P('departures') * SR):int(P('undo') * SR)] = 0.7
g[int(P('itWalk') * SR):int(P('damage') * SR)] = 0.55
g[int(P('twist') * SR):int(P('youQ') * SR)] = 0.6
g[int(P('youQ') * SR):int(P('endLoop') * SR)] = 1.8
g[int(P('hookWall') * SR):int(P('hackerNo') * SR)] = 0.8
mus *= lp(g, 6)[:, None]
