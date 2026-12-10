# Lessons — make every film better than the last

## From film1 (Deep Blue, 2026-12-08)
Worked: night-city opener with a lit floor, server-aisle dolly, scoreboard as a story beat, lights-out ending, word captions with lime current word.
Improve next time:
- PACING (Thomas, top priority): shots stayed on one place too long. Cut every 1.5–3 s, give each narration line 2–3 different angles/places, and never hold a static frame. Show actions on screen (walking, typing, moving pieces, crowds reacting), not people standing still.
- Faces are flat decals: they look odd from the side. Curve them (sphere cap) or keep cameras in front.
- Characters barely move. Add a real walk cycle, more gestures, reactions from side characters.
- Hook can be harder: open on the most dramatic moment (e.g. the champion walking away), then rewind.
- Add sound effects (piece clicks, crowd murmur, camera flashes, power-down hum) and a stronger music bed.
- Camera: add one big move per film (crane up, fast push, orbit) and fewer static frames; check every shot with stills before rendering.
- Captions sometimes join words across a sentence break; reset chunks at sentence ends.
- Scenes are dark and blue: add a warm key light or color contrast so the subject pops.

## From film2 (Petrov 1983 false alarm, 2026-12-09)
Fixed from film1's list: pacing (33 cuts in 68 s, avg 2.1 s, longest 3.2 s), 7 sets (bunker, forest entrance, space, cloud tops, war room, corridor, newspaper), cold open on the siren + "LAUNCH", curved sphere-cap faces, feet + walk cycle, sound design (siren, beeps, whooshes on set changes, booms, phone ring, click, clock ticks, heartbeat, wind, footsteps) + tension/relief music bed with voice ducking, warm desk lamp vs red alarm light, captions reset at sentence ends, orbit/crane/fast-push moves, cover title on frame 0.
Worked: cover = big title over the red LAUNCH banner + map; map as a story device (1 -> 5 arcs, "hundreds vs only 5"); time-lapse clock + heartbeat; space -> cloud glint with "MISSILE?" target to explain the cause.
Learned / improve next time:
- Portrait frames are narrow (~27° horizontal at fov 46): wide things (maps, rows of people) must be laid out for portrait or panned; put characters within ~1 m of the look-at line.
- Bug fixed: shotAt(t) before the first shot fell back to the LAST shot — frame 0 showed the outro. Always check frame 0 / cover.
- Face close-ups: 2–2.5 m from the face at fov 36–38, not closer. Petrov close-ups repeat the same front angle; vary (profile, low angle, over-shoulder).
- Crew-turn shot and walk-in shot are weak (backs to camera). Stage reactions toward the camera.
- Continents as polygons look crude; use a better stylized map.
- Loudness came out -15.1 LUFS (target -14): raise voice gain a bit before loudnorm.
- Windsor free plan allows ONE YouTube upload per day. A reel posted earlier the same day blocks the film's YouTube upload — check posted.md for a YouTube upload today before rendering, and tell Thomas.

## From film3 (Ariane 5 flight 501, 2026-12-10)
Fixed from film2's list: reactions staged toward the camera (reverse shots from the wall screen, monitors lowered so faces read), varied face angles (profile, low angle on the director, reverse wide, hands-on-head close-up), portrait-first layouts (64 bits as an 8x8 grid, 16-bit box as 4x4, speed race as vertical bars, the rocket itself is vertical), loudness now verified at -13.7 LUFS / -1.3 dBTP (two-pass loudnorm + light limiter), 39 cuts in 71 s (avg 1.8 s), 8 sets (jungle pad, sky, mission control, guidance-computer bay, fairing, data void, hangar, swamp).
Worked: cel-shaded explosion from inked toon spheres (soft sprites alone looked like blurry fog) — great cover; cover = explosion + "ONE NUMBER BLEW UP THIS ROCKET"; abstract "data void" makes a technical idea (overflow) readable; caption mapper now handles TTS boundaries that merge words ("June 1996"); TTS retries + per-line cache (edge-tts drops connections often).
Improve next time:
- Faces: in portrait at fov ~42 a bean head needs ~3.5 m camera distance to fit; closer only for extreme close-ups.
- Big billowing smoke from many large sprites washes the frame white; cap sprite sizes and keep the subject visible.
- Colored point lights on light-gray walls turn everything pink; use darker walls or weaker lights for alarm tints.
- padEmpty / swamp end shots are a bit murky; give ending shots one clear subject.
- Render takes ~25 min at 71 s; start it early.
- Windsor YouTube limit (1/day) is now the bottleneck: films and reels compete for one slot. Check the YouTube queue in posted.md first.
