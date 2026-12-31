# film23 music: C minor, 106 bpm, two new moods from engine/sound.py: 'noir' (walking upright bass, brushed swing ride, vibraphone, muted trumpet — a hacker on the run) and 'chase' (16th staccato strings, toms, brass hits — the manhunt closing in).
# eerie in the cell, a dread hit on "nuclear war", noir for his name, playful calm for the 1970s bus, noir again for the phone tricks and the run, stealth inside the networks, festive on Christmas Day that turns eerie on the wrong computer,
# chase from "the expert hunts him" to the apartment, near-silence before the knock, a big hit on the door, warm-but-dry for the court quote, eerie for the years locked up, hook/big for the twist and the job title, the question, eerie into the loop.
score([('hookCell', 'eerie'), ('hookPhone', 'dread'), ('nameCard', 'noir'), ('busArrive', 'calm'), ('superpower', 'noir'), ('warrant', 'dread'), ('onRun', 'noir'), ('netDive', 'stealth'), ('xmasHouse', 'festive'), ('wrongPC', 'eerie'),
       ('hunt', 'chase'), ('nightKnock', 'question'), ('doorOpen', 'big'), ('court', 'warm'), ('years', 'eerie'), ('twist', 'hook'), ('title', 'big'), ('youQ', 'question'), ('endLoop', 'eerie')], bpm=106, key='Cm', seed=23)
g = np.ones(N, np.float32)
g[int(P('nightKnock') * SR):int(P('doorOpen') * SR)] = 0.12      # a held breath before the door opens
g[int(P('hookPhone') * SR):int(P('nameCard') * SR)] = 0.8
g[int(P('respect') * SR):int(P('years') * SR)] = 0.75
g[int(P('youQ') * SR):int(P('endLoop') * SR)] = 2.2
g[int(P('hunt') * SR):int(P('nightKnock') * SR)] = 0.85
g[int(P('netDive') * SR):int(P('xmasHouse') * SR)] = 0.42
g[int(P('busArrive') * SR):int(P('superpower') * SR)] = 0.75
g[int(P('vanish') * SR):int(P('onRun') * SR)] = 0.8
g[int(P('doorOpen') * SR):int(P('court') * SR)] = 0.6
g[int(P('twist') * SR):int(P('youQ') * SR)] = 0.65
mus *= lp(g, 6)[:, None]
