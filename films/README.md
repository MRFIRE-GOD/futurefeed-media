# Story films (weekly)

Narrated true stories about AI and tech in a cel-shaded 3D world (Three.js), ~55–75 s, 1080×1920.
Reference style: narrated history short in a full 3D world, cinematic camera, big word-by-word captions.

## Start a film (engine v2, since 2026-12-22)
The shared engine is `engine/`: do NOT copy an old film's common.js. Reference film: `films/film14v2/` (same story as film14, new engine).
1. `cp -r films/film14v2 /home/claude/filmN`, replace `film14x` with `filmN` in build.py and film.html, then write your own script.json, sets.js, shots.js, sfx.py, music.py, TITLES. build.py joins engine/common.js + sets.js + shots.js.
2. script.json: [[shot, fraction]..., narration line, {rate}]. Every fact web-checked. Hook in the first line. `python3 tts.py` -> voice + word timings.
3. sets.js: `mkSet(name)`, `mkFloor(parent,w,d,color,'board'|'tile')`, `mkWall` (both painted), `shaft(parent,w,h,color,opacity)` light beams, `inked(geo, toon(color), 1.04, parent)`. Use `toon()` for everything painted and `flat()` or MeshBasicMaterial only for things that give light or for text: ONLY those can glow. Lamps: basic material, toneMapped false, colour x2. Additive cones: opacity 0.05-0.2.
4. Characters (v3: small cartoon humans with neck, legs, knees, hands and painted clothes): `b = bean(color, {...})`, color = the clothes. Options: skin, hair, hairStyle (short swoop curly spiky bob long bun afro bald), outfit (tee sweater stripes hoodie shirt suit coat dress), pants, shoe, accent (tie/collar/print), glasses, beard, cap, hoodUp, headphones, lash, iris, build, tall, id. Anything left out is varied by id, so crowds differ by themselves. Main characters: set everything, so they look the same in every shot; give each one a clear silhouette and one signature colour.
   `pose(b, {t, expr, talk, walk, sit, kneel, armL, armR, elL, elR, look, nod, turn, tilt, lean, twist, sway, bob, squash, sweat, grip, pointR})`. expr: calm happy focus worry sad angry shock smirk. talk moves the mouth with the real voice and gestures by itself when no arms are given. Feet stay planted (leg IK); walk = phase in radians (t * 8). sit needs a 0.45 m seat: `mkChair(parent, x, z, ry, color)`; never hide a body by sinking it into the floor. Props go in `b.hands[side]` at about (0, -0.07, 0.05); `phoneIn(b, side)`. Doorways: `mkWall(..., [x0, x1, height])` makes a real hole.
   People are ~0.5 m wide and 1.85 m tall: medium shot = camera 2.6-3.2 m away at fov 42, full body = 5-6 m. SHOW FULL BODIES WITH LEGS several times per film (walking, running, sitting, falling): Thomas asked for this.
5. Motion (`engine/anim.js`): `E('expo.out', p)` any GSAP ease, `spring(seconds)`, `antic(p)` (wind-up + overshoot), `hit(t, t0)` kicks, `timeline(key, (tl,o)=>{...})(local)` for several moves in one shot, `popIn(mesh, p)`. Do not use plain smoothstep for things that act; keep it for slow camera moves.
6. `render(t)` ends with `SHOOT(t, S, L, { ...GRADE[set] })`: air dust, focus on L, whip-pan blur between places, contact + cast shadows, glow, grade, grain. GRADE per set: warm, sat, bloom, contrast, vignette, exposure, aperture, air:0. Close-ups of paper/hands: `insert: 1`.
6b. Screens, snow, close people (film16): `mkCRT(parent, w, h, W, H)` is a curved glowing screen with scanlines/vignette/glare added by itself (`.draw(key, fn)`, `.upd(t)`, `.flick`), `mkTerminal(parent, col, sw, sh)` a whole 1980s terminal with keyboard (`.scr`), `mkSnow(parent, n, box)` pure-function snowfall (`.upd(t)`). SHOOT now hides any person whose chest is closer than `look.near` (default 1.15 m) to the lens for that frame, so foreground extras never become blobs.
7. Sound (`engine/sound.py`): sfx.py uses boom whoosh thud click key keys tty bell door steps crowd wind heartbeat riser swell pop ding tick gear rustle shutter coin ... with (time, vol, pan); music.py is one `score([(shot, mood), ...], bpm=, key=)` call. Moods: hook calm wonder eerie dread big warm question space festive. Effects added in film16: jingle (sleigh bells), mailsend (80s mainframe send), hum (machine room), powerdown. Change key/bpm/seed for every film so they do not sound alike. Put the drop (dread/question) on the twist.
8. `python3 build.py stills [shot@0.05,shot@0.95,...]` -> stills.jpg. Fix until every shot reads.
9. Review before the full render: give the stills to the agents animation-director and art-director, and mix.m4a to sound-designer (`.claude/agents/`; if they are not offered as agent types, start a general agent with that file's text as its task). Fix what they mark FIX, one round.
10. Render in two parts at once (~1 s per frame each, so a 65 s film takes about 20 min): `python3 build.py part 0 A` and, 40 s later, `python3 build.py part A+1 LAST`, then `python3 join.py`. Run in the background and wait. Look at frames of the finished video.
Skills to read when useful: `.claude/skills/` (motion-design, gsap-*, choreograph, threejs-animation, shader-glsl, particle-system, caption-animation, short-form-video, title-sequence-3d, motion-effects, impeccable).
The engine is meant to grow: improve engine/ itself (new effect, prop, expression, mood) in every film instead of patching one film, and note it in LESSONS.md.

## Pacing rules (most important)
- A new shot every 1.5–3 seconds. Split each narration line into 2–3 shots (`shot` entries can share one voice line: give them fractions of its duration).
- Switch places often: at least 4 different locations/sets per film, plus quick inserts (close-ups of hands, screens, objects).
- The camera is always moving (push, orbit, track, crane) and something is always happening in frame (characters act, objects move, lights change).
- Check: count the cuts in the shot list before rendering; under ~25 cuts for a 60 s film is too slow.

## Rules
- Real people: generic cartoon characters only (no likeness), name only in narration/labels. No company logos.
- Facts must come from sources you checked in this run; keep a sources list in films/filmN/SOURCES.md.
- Each film must be better than the last: read LESSONS.md first and fix at least two items from it.
