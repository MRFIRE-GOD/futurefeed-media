# film21 music: E minor, 124 bpm, new 'bigbeat' mood (late-90s big beat: breakbeat with ghost snares, acid synth bass jumping octaves, brass stabs) for the countdown, the panic and the loop;
# calm for the 1960s machine room, dread on 1900, grid under 'everything runs on dates', a hanging question for the ignored warning, space for midnight travelling round the world,
# near-silence on 'And the lights stay on', then the full band with the fireworks; festive swing for the video store joke, warm for 'fixed in time', dread + grid for 2038.
score([('hookClock', 'bigbeat'), ('sixties', 'calm'), ('smart', 'wonder'), ('flip', 'dread'), ('banks', 'grid'), ('warn', 'question'), ('ignored', 'eerie'), ('panic', 'bigbeat'), ('money', 'big'),
       ('mid1', 'space'), ('lightsOn', 'big'), ('spy', 'eerie'), ('video', 'festive'), ('hoax', 'question'), ('fixed', 'warm'), ('twist', 'dread'), ('count', 'grid'), ('wrap', 'dread'), ('youQ', 'question'), ('endLoop', 'bigbeat')], bpm=124, key='Em', seed=21)
g = np.ones(N, np.float32)
g[int(P('mid1') * SR):int(P('lightsOn') * SR)] = 2.0
g[int((P('lightsOn') - 0.15) * SR):int(P('lightsOn', 0.58) * SR)] = 0.08      # the breath before the fireworks
g[int(P('lightsOn', 0.58) * SR):int(P('spy') * SR)] = 1.25
g[int(P('spy') * SR):int(P('twist') * SR)] = 1.8
g[int(P('flip', 0.55) * SR):int(P('banks') * SR)] = 1.2
g[int(P('twist') * SR):int(P('twist', 0.5) * SR)] = 0.35
g[int(P('youQ') * SR):int(P('endLoop') * SR)] = 5.0; g[int(P('endLoop') * SR):] = 0.9
g[:int(P('sixties') * SR)] *= 0.7; g[int(P('banks') * SR):int(P('warn') * SR)] *= 0.75; g[int(P('panic') * SR):int(P('money') * SR)] *= 0.7
g[int(P('warn') * SR):int(P('panic') * SR)] *= 1.8
mus *= lp(g, 6)[:, None]
