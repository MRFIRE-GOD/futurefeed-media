# Lessons — make every film better than the last

## From film1 (Deep Blue, 2026-12-08)
Worked: night-city opener with a lit floor, server-aisle dolly, scoreboard as a story beat, lights-out ending, word captions with lime current word.
Improve next time:
- STATS (2026-12-12, first 5 days): films hold viewers 19–27 s on average vs 3–5 s for tip Reels — stories are what works. WannaCry (348 reach, 27 s avg watch) is the best film so far: a young underdog + 'by accident' twist + a clear stake. Zero comments on everything: END THE VOICEOVER WITH A SPOKEN QUESTION that can be answered in one word (e.g. 'Would you have trusted the computer? Yes or no?') and show it as the last caption.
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

## From film4 (WannaCry kill switch, 2026-12-11)
Fixed from film3's list: no smoke at all (clean frames), dark teal/navy walls + weak red point lights so alarm red stays on the screens instead of tinting the room pink (first stills had a pink floor from a light floor colour — darkened it), every ending shot has one clear subject (hero celebrating, then the ransom screen), face shots kept at fov 62–64 from ~2.2 m or 3+ m at fov 44–52, render started early (2,107 frames took ~9 min, much faster than film3), loudness verified at -14.0 LUFS / -3.2 dBTP (raised 0.75 dB after measuring -14.7).
New this time: 37 cuts in 70 s (avg 1.9 s), 6 sets (hospital ward, hospital exterior + ER, holo globe, cyber void, bedroom, seaside street) + an infographic corner; a villain character (spiky red virus with eyes) that the audience can follow, makes an abstract worm/kill switch readable; story told hero vs villain; loop ending (no voice CTA — follow line in caption; last shot returns to the cover's ransom screen); cover text repeats the hook for muted viewers; on-screen text props (ransom note, $10.69 checkout, "NOBODY OWNS IT" sign) carry facts visually.
Improve next time:
- Over-the-shoulder shots of a seated bean are dominated by the back of the head; put the camera higher/further (3 m+) or show the screen from the side.
- Frame 0 showed the ransom timer at "3d 00:00:00": check what texture state the cover frame draws (draw with t+1 s).
- The street/walk shots are good but short; a few more "life" details (people, cars) would sell the place.
- Keep the YouTube queue in mind: films now wait ~3 days for a Windsor slot; Thomas could upgrade Windsor or upload the film to YouTube himself if he wants same-day Shorts.

## From film5 (Knight Capital, 1 Aug 2012, 2026-12-13)
Fixed from film4's list: no over-the-shoulder shots (traders face the camera behind side-mounted monitors, the inbox is a straight-on insert, engineers in profile); frame 0 checked and fixed (counter hidden behind the cover text, a red screen flash that washed out frame 0 moved to 0.1–0.5 s, cover panel with a dark backing so the title reads over the ticker); street has life (4 moving cars, 5 walking pedestrians, investors walking to camera); loudness target raised (-13.4 target -> measured -14.5 LUFS, -4.1 dBTP).
New this time: 35 cuts in 69 s (avg 2.0 s), 4 sets (trading floor, server aisle, code void, exchange street) + 4 inserts (office corner, pile of trades, share-price board, blame podiums); a villain character again (green "zombie code" from 2003 sleeping in a crate, woken by a "new code" bot flipping the old switch) — makes a dormant-code bug readable; on-screen state carries facts (racks lighting green 1–7, rack 8 "NOT UPDATED", inbox counter to 97, loss counter, clock to 9:30); debate ending ("Who's to blame? The technician, or the company? One word.") instead of yes/no; loop back to the cover image.
Learned / improve next time:
- Portrait again: wide boards (ticker, loss counter) were cropped at first — design every board/screen portrait or near-square (ticker became one column; counter 2-line).
- THREE.Sprite labels with depthTest:false float over everything (crate label covered the zombie). Use depth-tested planes (labelPlane) for text attached to objects; sprites only for free-floating titles.
- Check where extras walk: pedestrians/engineers/flying planks passed right in front of the camera in 3 shots (frames turned into one giant blob). Keep moving props out of the camera's first 2 m.
- Flying cubes in front of a face hide the character; launch particles from the sides/behind.
- The engineers' "pull the code" shot is still the weakest (small figures, action unclear); next time show one clear close action (a hand pulling a cable, a screen going dark).
- Render: 2,072 frames ~17 min; stills of every shot took 3 rounds of fixes — budget for it.
- YouTube queue: films now wait ~2 days for a Windsor slot (film4 -> 14 Dec, film5 -> 15 Dec).

## From film6 (Morris worm, 2 Nov 1988, 2026-12-14)
Fixed from film5's list: all on-object text is depth-tested labelPlane meshes (verdict boards, "ALREADY INFECTED!" bubble, INTERNET panel label) — no floating sprites; the "pull the code" weakness answered with one clear close action (hand closing on the internet plug, then the plug yanked out with sparks and the panel LEDs going dark); moving props kept out of the camera's first 2 m (worm launch stops 1 m from the lens, running admins stop 3.5 m away); boards designed portrait (counter 640x760, "1 in 7" card 600x760); loudness verified -14.0 LUFS / -2.4 dBTP (rendered at -14.5, then +0.55 dB on the audio only).
New this time: 33 cuts in 69 s (avg 2.1 s, longest 3.2 s), 6 sets (network wall, worm close-up corner, snowy campus night/day, dorm room, 1980s machine room, courtroom, lecture hall); a cute-but-villainous worm character that hatches, knocks, rolls the 1-in-7 card and piles onto machines — the bug ("copy anyway, one time in seven") is shown as a dice card that lands on 7; cover = red network wall + caption-first "HE KNOCKED OUT 10% OF THE INTERNET" with a darker panel (0.88) so the title reads over a busy image; irony twist (hid at MIT -> teaches at MIT); yes/no prison question; loop to the cover wall.
Learned / improve next time:
- BUG: `parent.add(mesh).rotation.x = ...` rotates the PARENT (add() returns the parent) — it laid the whole network wall flat. Always create the mesh, set its rotation, then add it.
- Seated characters at a side-wall desk show the back of the head; turn them ~30° toward the camera (rotation -1.05 instead of -π/2) and keep the camera on the screen side.
- Judge behind a tall bench: raise the character so the arms/gavel clear the bench top.
- Render ran ~22 min for 2,072 frames (machine room + network wall with many worms are the slow sections).
- YouTube queue still ~2 days behind (film6 -> 16 Dec). Upgrading Windsor (Basic plan) would allow same-day Shorts.

## From film7 (Bitcoin Pizza Day, 22 May 2010, 2026-12-15)
Fixed from film6's list: seated characters face the camera (desk turned toward the lens, monitor angled to his side so the face is never hidden; no back-of-head shots); every "text on an object" is a depth-tested labelPlane; widened shots that were too close (shrug, door, typing); handoff shot staged in profile with 1.5 m between the two characters so they don't overlap; fonts awaited with top-level `await document.fonts.load(...)` before any canvas label is drawn (labels no longer risk the fallback font).
New this time: a new pillar (money & tech) after six hack/disaster films, and a brighter, warmer palette (sunset Florida street, sunny California room, desert road) instead of red alarm rooms; 35 cuts in 72 s (avg 2.06 s, longest 2.7 s), 7 places (coin vault, Florida street, office + shop, forum void, teen room, price tower, desert road); facts carried by props (real forum posts typed out with dates, calendar flipping 19→20→21, order screen "$25 → FLORIDA", balance scale "= $41", price tower $0.004 → $1 → $1,000 → $126,000, counter to $1,262,100,000); upbeat pluck music in a major key with a riser under the price rocket; keep-or-eat debate ending (no right answer → comments/DM sends); loop to the cover pizzas. Loudness -14.1 LUFS / -1.6 dBTP (+0.3 dB after measuring -14.3).
Learned / improve next time:
- Props inside a box are hidden by the box's own front face (GPU behind an opaque PC side): put the visible part in front of the face or build the case from panels.
- Objects added to an offset group (SHOP at x=20) take LOCAL coordinates — adding the offset again put the cashier 20 m away. Check every "insert corner" in stills.
- Coin rain in front of a text board covers the numbers: keep falling props behind boards (or off) in reveal shots.
- Portrait width again: any pair of side-by-side labels must fit in ±1.2 m at ~5 m (fov 54). Laid-out boards above the subject work better than boards to the left/right.
- Cover with opened pizza boxes: the lid backs are plain kraft — next time print something on the inside of lids or show the pizzas from higher so the cover is less "two beige walls".
- Render took ~32 min for 2,164 frames (instanced coin mounds + street are slow); still start it early.
- YouTube queue still 2 days behind (film7 -> 17 Dec). Upgrading Windsor (Basic plan) would allow same-day Shorts.

## From film8 (2020 Twitter hack, 15 Jul 2020, 2026-12-16)
Fixed from film7's list: no prop hidden inside a box (every board/screen plane sits in front of its frame; caught two z-fighting boards in stills — the board face must be in front of the backing box's front face, not level with it); the insert corner (empty security-chief office inside the HQ group) uses LOCAL coordinates only; falling coins drop BEHIND the wallet counter board and only show where they enter the jar, so the numbers stay clean; every text pair is stacked vertically (TOO MUCH? over TOO LITTLE?, verdict boards above the defendant), and the login page insert is cropped to a portrait-friendly box via UVs; cover is a high-contrast printed image (wall of white account cards with red HACKED stamps) instead of plain surfaces.
New this time: tighter 68 s (was 72) per this week's research (stories do best ~30–60 s); 32 cuts (avg 2.1 s, longest 3.0 s), 8 places (account-card wall, teen's room at night, worker's home office, city plaza, scam-wallet jar, "inside" admin-tool void with a STAFF ONLY gate, HQ panic room + empty security-chief office, court); famous-names hook (Obama. Elon Musk. Apple.) + age twist; a "how? — with a phone call" re-hook at ~12 s; facts carried by props (scam tweet text on every card, FAKE stamp on the login page, counters 130 → 45, wallet $0 → $117,000, EMPTY FOR 7 MONTHS sign, tumbleweed + chair spin for the comic beat); speech bubbles for the phone call; fairness debate ending; loop back to the cover. Loudness -14.1 LUFS / -1.4 dBTP (+0.5 dB after measuring -14.5).
Learned / improve next time:
- A plane at z = half the backing box's depth z-fights (counter showed black in stills): put face planes at least 0.03 in front of the box face.
- A hood made of a sphere cap covers the face; cut a front opening (phiStart/phiLength) and use DoubleSide.
- A strong cyan monitor light turns faces blue; keep it ~1.2 and add a warm fill on the face.
- Phone-to-ear poses read badly on bean arms (arm hides behind the head); show the phone held in front instead.
- Characters entering from a door must end inside the frame width (~±1.5 m at 5 m, fov 58) — first police stills had both cops off-frame.
- Render: 2,033 frames ~32 min.
- YouTube queue still 2 days behind (film8 -> 18 Dec). Upgrading Windsor (Basic plan) would allow same-day Shorts.

## From film9 (Microsoft Tay, 23–24 Mar 2016, 2026-12-17)
Fixed from film8's list: phones held in front of the chest in every crowd shot (no phone-to-ear poses); monitor light kept at ~1.1 with a warm bulb fill in the troll basement (faces read, no blue/green wash); every face/screen plane sits in front of its backing box (no z-fighting on the wall screens, boards or the forum board); hoods cut open at the front; extras that come within 2 m of the lens are hidden automatically (people/China crowd), so no giant blobs; added a "name@fraction" option to `build.py stills` to check any moment of a shot, not just 60%.
New this time: back to the AI pillar (first since film1); an original AI character with a curved SCREEN FACE (canvas texture on a cylinder segment) whose moods carry the story — happy → curious → glitchy red → sleeping → dizzy spiral; one character, many emotions, and it makes a perfect cover (red glitch face + toxic bubbles + "THE INTERNET BROKE THIS AI IN 16 HOURS"); hateful content shown only as censored red bubbles (#@%!) — safe for the platforms but still readable; 33 cuts in 65 s (avg 1.98 s, longest 2.5 s), 6 places (chat void, launch lab + console corner, city plaza with billboard, troll basement, night control room + plug corner, Chinese night street with lanterns); a re-hook at ~14 s ("But Tay has one weak spot"); music switches from bright major synth-pop to a dark minor pulse exactly when her face turns red, back to warm for the China twist; two twists at the end (40 million users in China, then the comic accidental comeback). Loudness -14.0 LUFS / -2.5 dBTP (+0.45 dB on the audio after measuring -14.4).
Improve next time:
- Close-ups at a console: the button between camera and face hid the mouth — keep the camera at face height and the character raised; put props under the hand that uses them (button moved to his right hand).
- The plug-pull insert is clear but small; a tighter, slower 2-shot (grab → yank) would sell the "pull the plug" beat more.
- Text on a big wall screen + a speech bubble with the same text in one frame is redundant; blank the screen when a bubble carries the line.
- Lanterns/bubbles crossing in front of a counter board hid its header; hide foreground decor rows in board reveal shots.
- Render took ~20 min for 1,957 frames.
- YouTube queue still 2 days behind (film9 -> 19 Dec). Upgrading Windsor (Basic plan) would allow same-day Shorts.

## From film10 (Flappy Bird, Feb 2014, 2026-12-18)
Fixed from film9's list: the key action is a tight, slow 2-shot (finger hovers over DELETE on the cover/hook, then presses it in a closer, slower second shot with a white flash and the icon bursting into feathers) instead of a small insert; one text carrier per frame (no screen + bubble duplicates: the tweets are a single big card, the countdown lives only on the board/billboard); decor kept off boards in reveal shots (money falls behind the $50,000 board and only at the sides in front, feathers burst behind the takedown clock, angry bubbles fly behind the developer's head); camera at face height for the desk close-ups with nothing between lens and face.
New this time: new pillar (internet culture / money & tech: a viral app) and a contradiction hook ("$50,000 a day. And he deleted it.") with the cover showing the moment of the decision; 31 cuts in 60 s (avg 1.94 s, longest 2.9 s), 6 places (dark phone void, side-scroller game sky, Hanoi night room, city street + bus stop + big screen, press outside his door, auction room); an original bird character + our own purple metal pipes (no copy of the real game's art); a countdown device (tweet → clock board 22:00:00 → street billboard → 00:00:00 → feathers) as the tension engine of the last third; time-boxed tighter cut (60 s, research says stories do best 40–60 s); "Money, or peace?" values debate ending; loop back to the cover. Loudness -14.0 LUFS / -1.8 dBTP (+0.8 dB with a limiter after measuring -14.7).
Improve next time:
- Big labels near the camera: GAME OVER at 2.6 m wide was cropped at ~3 m — any label must fit ±0.9 m at 3 m (fov 54). Check the END of a moving shot (p 0.9), not only 60%.
- loudnorm with TP -1.5 lands ~0.7 LU low; plan a final gain + alimiter (limit=0.8, level=disabled) pass — alimiter with default level gave a bogus +6.9 dBTP.
- Added `build.py part A B` (renders frames A..B to part/) so one bad shot can be fixed and spliced without a full 18-min re-render.
- Reporters at night stayed a bit dark: with the current three.js, point lights need much higher intensity (or raise ambient) — test lighting in stills first.
- Render took ~18 min for 1,802 frames.
- YouTube queue still 2 days behind (film10 -> 20 Dec). Upgrading Windsor (Basic plan) would allow same-day Shorts.

## From film11 (ILOVEYOU / Love Bug, 4 May 2000, 2026-12-19)
Fixed from film10's list: every board/label checked at the START and END of moving shots (stills at @0.1/@0.9, not only 60%) — the counter/damage boards were too far at first and got moved closer; audio now gets a measured final gain + alimiter (limit=0.8, level=disabled) pass built into build.py → -14.05 LUFS / -2.0 dBTP on the first try, no manual fix; night scenes (Manila street, student room) tested in stills first with much stronger point lights (warm window light 12, desk light 8) + ambient 1.0–1.1 — faces read in every night shot.
New this time: POV second-person story ("You open your email... Of course you click it.") — the viewer becomes the victim; a "screen insert" CRT set (big CRT off to the side of the room) so inbox / subject / attachment / photos-eaten / contacts-sent screens fill the portrait frame and carry the facts as a text thread; an original villain (red heart "Love Bug" with spider legs) for the abstract virus; a real dot-matrix world map from world-atlas + topojson-client (npm) for the globe and the "traced to Manila" board — much better than hand-made continents; 31 cuts in 63 s (avg 2.0 s, longest 2.7 s), 8 places (red cyber void + CRT pile, morning bedroom + screen inserts, space globe, office floor + server corner, government building, Manila night street, student room + college office, investigators' room + law book, mall phone stall); two-part ending: twist (no law → charges dropped) + epilogue (20 years later fixing phones, regrets) before the "Genius or villain?" question; loop to the cover.
Improve next time:
- Lamps/props placed near a seated bean poke into its head (lamp shade over the student): keep desk props ≥0.6 m from the character's centre.
- A book on a lectern: rotation.x positive tilts the page toward the camera; the lectern top hid the bottom of the page at first — raise the book above the lectern edge.
- The hand-on-mouse insert reads but is plain; a nicer hand model (fingers) would sell close-up actions.
- The counter/damage shots lost the bug when the camera moved in — keep a character in frame for reveal boards (beside the board top, not on the floor).
- Render: 1,899 frames ~25 min.
- YouTube queue still 2 days behind (film11 -> 21 Dec). Upgrading Windsor (Basic plan) would allow same-day Shorts.

## From film12 (AlphaGo vs Lee Sedol, March 2016, 2026-12-20)
Fixed from film11's list: a real hand model with fingers (palm, index + middle finger pinching the stone, curled ring/pinky, thumb, sleeve + cuff) for the close-up actions — the stone is placed by fingers in 3 inserts (hook, move 37, move 78); desk props kept ≥0.6 m from seated characters (game clock moved to the table corner, nothing pokes into heads); reveal boards always have a character in frame (score stand beside Lee, the AI orb under the 1-in-10,000 / win-chance boards, crowd heads under the final billboard).
New this time: AI pillar again with an "AI vs human" duel; an original AI character (dark orb with a screen eye — calm / thinking spinner / wide / red glitch — and an orbit ring) instead of showing a computer; colour language AI = cyan, human = gold (glowing stone + light beam for move 37 vs move 78, same 1-in-10,000 dot-grid board in both colours = a visual rhyme); reaction hook (champion walking out) with cover = his shocked face + the cyan beam; 28 shots in 58.6 s (avg 2.1 s, longest 3.0 s), 7 places (match hall, Seoul street with giant screen, cosmos board, commentary studio, hotel corridor, inside-the-AI network, press room 2016/2019) + a duel shot; game clock prop carries "nearly 15 minutes" / "half an hour"; pentatonic pluck music that turns major exactly when move 78 lands. Loudness -14.0 LUFS / -3.6 dBTP on the first try.
Learned / improve next time:
- PORTRAIT WIDTH AGAIN: a bean is ~1 m wide, so a medium shot needs the camera ~3.5 m away (fov 54); first stills had heads filling the frame in 8 hall shots.
- A bean seen from >60° to the side shows the face cap as a white strip and the shirt V + tie look like fangs — turn seated characters ~50° toward the camera (rotation π/2-0.85) and check the angle between their front and the camera.
- Point lights placed just above a prop (glowing stone) blow out anything near them in close-ups (hand turned into a white glove, board went yellow): drop the prop light to ~0.5 and the spot to ~3 for inserts.
- Captions (y 1430–1650 px) hide anything in the lower 25% of the frame: stack boards high and characters mid-frame (orb at 1.45 m, board above).
- Seated foreground extras still blocked the press shots until they were moved off the camera line (x ±0.75/±1.5) and hidden within 2.3 m.
- The game-clock digits were half-hidden by the clock's own top edge; tilt the face less or raise it.
- Render: 1,759 frames ~10 min.
- YouTube queue still 2 days behind (film12 -> 22 Dec). Upgrading Windsor (Basic plan) would allow same-day Shorts.

## From film13 (deepfake video call, Hong Kong, January 2024, 2026-12-21)
Fixed from film12's list: portrait width (video tiles and the giant screen are built for 9:16; speech labels scaled to fit after the first stills); captions no longer cover the action (screens and boards sit in the upper 70%, characters' faces above y 1430); no foreground extras blocking the lens; prop lights kept low so hands and faces don't blow out; characters face the camera (±0.45 rad) even when "looking" at a screen.
New this time: real-time cast shadows + a coloured rim light in every set (big step up in depth, only a little slower); a peel effect (`mkFake` in sets.js: a normal bean + a red scan mesh, cut by a moving clip plane) that shows "deepfake" without words, and gives the cover its half-real/half-scan faces; FAKE/REAL stamps readable at thumbnail size; 33 shots in 61 s (avg 1.85 s, longest 3.4 s), 9 sets; brighter palette (sunset office, Sydney harbour, orange workshop) against the dark call wall; three stacked reveals in the last 25 s; per-line voice speed in script.json (slow for the twist lines, faster for the facts); a "what if it was your mom" ending. Loudness -14.05 LUFS / -2.7 dBTP.
Learned / improve next time:
- Collar shapes: white triangles looked like fangs and a white arc looked like a second smile. A thin V + two buttons works.
- A counter that is still running must not show the final conversion under it ("HK$137M = 25.6 million US dollars" was wrong mid-count): show the total only when the count is done.
- Check the START of build-up shots: the plywood back of the call wall showed before the tiles popped in.
- Hard hats/caps cover the eyes; the brim must sit above y 0.37 on the head.
- Splicing re-rendered frames: ffmpeg overlay with setpts silently kept the old frames. Piping raw frames through Python (read v.mp4, swap in part/*.jpg) works. Always look at the spliced frames.
- alimiter=limit=0.8:level=disabled gave +3.9 dBTP this time; removed from build.py (loudnorm + gain alone lands at -2.7 dBTP).
- 'behind' (camera swings round the wall) is dark and empty in its first third; start closer to the plywood side. The 'shells' shot is the longest (3.4 s): split it.
- Render ~14 min for 1,830 frames; encode the final at crf 21 to stay under GitHub's 50 MB warning.
- YouTube queue still 2 days behind (film13 -> 23 Dec). Upgrading Windsor (Basic plan) would allow same-day Shorts.

## From film14 (ELIZA, MIT, 1960s, 2026-12-22)
Fixed from film13's list: the longest shot is now 3.05 s (the 3.35 s 'lab' line was split into lab + labTty); START and END of moving shots checked (stills at @0.05/@0.95 on the hook, curtain orbit and end loop; the end-of-shot "RUNNING AGAIN" label was caught cropped in the final video and fixed by a part re-render); collars are the thin V + buttons, no fang shapes; the 1-billion counter only shows "NEARLY 1 BILLION" once the count is done (no total under a running count); splice done by piping raw frames through Python (splice.py), checked frame by frame.
New this time: a TEXT DEVICE inside the world — a 1960s teletype whose paper sheet prints the conversation line by line (user lines in black, ELIZA in blue caps); paper inserts fill the portrait frame and work for muted viewers; her private lines are blacked-out bars (shows privacy without words); a "Wizard of Oz" reveal for "understands nothing": the friendly face is a mask on a stick, the camera orbits behind it to a small crank-and-gears machine with the rule card; word tiles + claw show the keyword trick (I AM SAD → HOW LONG HAVE YOU BEEN SAD?); 32 shots in 67 s (avg 2.09 s), 9 places (60s office, snowy domed campus, machine room, void, clinic, study, lecture stage, modern city, archive) + a modern bedroom for the ending; then-vs-now bridge (1966 → a billion users a week) and a twist epilogue (code found, runs again); cover = the human moment (her at the teletype, the professor shocked in the doorway) under a 4-line title. Loudness -14.0 LUFS / -3.1 dBTP. Final at crf 21 = 28.7 MB.
Learned / improve next time:
- A teletype paper sheet seen from behind shows mirrored text: give paper a single-sided textured front + a plain back plane.
- Office staging for portrait: put the camera nearly in front (bearing spread ≤ ~25° between all subjects); a 3/4 side camera put the paper between the camera and her face.
- Hand inserts: a sleeve pointing at the camera turns into a grey blob — film the hand from the side so the sleeve leaves the frame.
- Labels in push-in shots must fit at the END distance (RAGAIN at 1.5 m wide was cropped at 1.6 m): scale to ≤0.75 m.
- Captions over paper text (fewLines) cover the bottom lines: keep printed text above y≈1350 px or tilt the paper insert up.
- Render ~22 min for 2,010 frames.
- YouTube queue still 2 days behind (film14 -> 24 Dec). Upgrading Windsor (Basic plan) would allow same-day Shorts.

## Engine v2 (2026-12-22, film14 remade as films/film14v2)
New: one shared engine (engine/) with contact + cast shadows, glow, focus blur, motion blur, whip pans, grading, grain and dust; characters with real faces, eyelids, eye darts, elbows and hands, mouths that follow the voice; painted walls and floors; music from real instruments; stereo effects with a room.
Learned / remember:
- Only light sources may glow. Painted things must use toon(); a raw MeshToonMaterial or a white flat() card glows and washes out its text.
- Old additive light cones are about 3x too strong in the new linear light.
- three's lookAt works in world space: aim a part BEFORE adding it to a head or hand.
- Still weak: the upper half of dark sets (lab), signs cropped at the frame edge (ELIZA sign), captions over faces in 'quote', crowd bodies all share one shape.

## People v3 (2026-12-22, asked for by Thomas: "they look like bubbles without legs")
- The capsule "beans" are gone. bean() now builds small cartoon humans; Finn is built from the same code, so films and tip Reels share one style.
- When pointing up, only the INDEX finger may be out (finger 0, next to the thumb). Always look at hands in close-up before publishing.
- Slimmer bodies leave more empty frame: move the camera closer, but check that signs still fit.
- Characters behind furniture now need the right height: stand beside a lectern, sit on a chair, do not sink them.

## From film15 (Mars Climate Orbiter, 1999, 2026-12-23)
Fixed from earlier lists: upper half of dark sets no longer dead (space shots have Mars, sun, stars and HUD boards up top; press room got a warm light shaft + lamp; Colorado window with mountains); labels checked at START and END of every moving shot (three full stills sheets at 5/50/95 % before the render — caught cropped scale labels, a planet hiding the REAL 57 KM board, a too-close checklist); captions no longer cover the key text (boards in the upper 70 %, NOBODY CAUGHT IT stamp moved above the caption band); hook moves from frame 0 (first shot now starts at t=0 instead of after the 0.25 s lead).
New this time: space pillar with a "dramatic irony" structure (viewer sees the unit mix-up 30 s before the crash); 32 shots in 66.9 s (avg 2.09 s, longest 2.62 s), 7 places (space, launch pad, Colorado office, California mission control, balance-scale void, press room, teen bedroom); a diagram-style orbit map (planned lime dashed vs real red, 226 vs 57 km); balance scale as the picture for "4.45 times"; a packet "1.3 POUNDS" flying into the navigator's screen that reads "READ AS NEWTONS"; per-shot camera easing (antic: wind-up, overshoot, settle) instead of one smoothstep for every shot; music in Bm 112 bpm with a new 'space' mood and a real drop (music ducked to 12 % on "never calls home").
Engine: mkPlanet (painted planet + fresnel atmosphere), mkFlames (pure-function additive flames: rocket, thrusters, re-entry plasma), sound.py 'space' mood, radio() and rumble() effects, NO_WHOOSH list so a cut that already has a hit gets no automatic whoosh.
Review round (animation-director, art-director, sound-designer, all FIX) → fixed: hookCraft got a real swing, thrusters visible, arrive no longer frozen, skip shows the craft, meeting faces worry on "never fixed", real57 is a drop-down instead of a 2nd push-in, navigator skin no longer blue-white, launch title on a plate, scale display/poster fixes, music drop + level fixes, beeps on the display switches.
Improve next time:
- Mars ice caps drawn as a texture band pinch into a white "flower" at the pole: keep poles away from camera (rotate planet) or paint caps as a spherical cap mesh.
- Close cameras + bodies: a bean between camera and the subject turns into a big blurred head (meeting start). Hide any bean within ~2 m of the camera.
- The orbiter is a simple box; a nicer craft model (struts, more panels, antenna detail) would help close-ups.
- Render ~16 min for 2,008 frames in two parts; final 48 MB at crf 21 — near GitHub's 50 MB warning, try crf 22 next time.
- YouTube queue still 2 days behind (film15 -> 25 Dec). Upgrading Windsor (Basic plan) would allow same-day Shorts.

## From film16 (CHRISTMA EXEC, the Christmas card that crashed IBM's network, December 1987, 2026-12-24)
Fixed from earlier lists: foreground people no longer become giant blurred heads — fixed in the ENGINE this time (SHOOT hides any person whose chest is within `look.near`, default 1.15 m, of the lens, per frame; raised to 2.3 m for the researcher shots after the review caught two blob openings); labels checked at START and END of every shot (three full sheets at 5/50/95 % before the review, then targeted re-checks — caught a cropped "→ AMERICA" board, a cropped DEC 9 board, a cropped quote board, a phone card that slid out of a push-in, the typed word "christmas" cut off at the left); final encode at crf 22 (film15 was 48 MB at crf 21); captions kept off key text (screen text and boards in the upper 70 %).
New this time: seasonal story on Christmas Eve with a "two unexpected things" hook (cosy card + giant crash) from today's research; POV middle ("So you type it… But while you look at the tree, it opens your address book"); a callback to film11 (ILOVEYOU used the same trick 13 years later) shown as a 1987 vs 2000 split card with a SAME TRICK stamp; 31 shots in 62 s (avg 2.0 s, longest 2.93 s), 10 places (IBM office floor, mainframe hall with a glass MAIL QUEUE tube that fills and bursts, student's dorm, giant terminal, snowy German town, dollhouse of 9 friends' rooms, dot-matrix Europe→America map with arc trails, IBM tower at night, computer-centre office, modern teen bedroom); the text tree itself is the hero prop (blinking coloured asterisks, the real message "A VERY HAPPY CHRISTMAS AND MY BEST WISHES FOR THE NEXT YEAR"); the secret shown without words (envelopes running down the terminal cable into the wall under a red light); modern echo at the end (a friend's phone message "just type CHRISTMAS"); music in F#m at 118 bpm with a new swung 'festive' mood that drops to eerie on the twist and to near-silence on the plug pull.
Engine: mkCRT (curved glowing CRT with scanlines, vignette, glare and flicker), mkTerminal (1980s terminal + keyboard), mkSnow (pure-function snowfall), auto-hiding of people too close to the lens, sound.py 'festive' mood + jingle / mailsend / hum / powerdown effects, more keys (F#m, C#m, Fm, G#m).
Review round (animation-director, art-director, sound-designer, all FIX) → fixed: hook crash now shatters on camera, MAIL SYSTEM DOWN in front of the tube, typed word fully in frame and finished before Enter, 'but' keeps the student in frame with a head-turn beat and a red pulse, drift moves now use antic (wind-up/overshoot) and reveals use back.out, the dark-office worker throws up his arms, the researcher whips round, friends' faces lit warm instead of lime, chain/lock below the USERID BLOCKED text, effects re-timed to the picture (tree beeps, sends, highlights, crash hit, lock slam), crash/hook effects lowered under the voice, music lowered under IBM + same-trick lines, end fade moved after the last word (TOTAL + 1.3 s).
Improve next time:
- A 3/4 or profile camera at a desk almost always hits the terminal box: plan desk shots from the side AWAY from the monitor (front-left here), and keep the monitor at the character's side.
- Push-in shots with a floating UI card (phone screen) lose the card at the end; place cards for the END camera, or attach them to the camera.
- Text-only screen inserts in a row (note → typeIt → tree) read as one static shot; alternate with a reaction shot between them.
- Render was slow (~0.7 frames/s for two parts together, ~45 min): 21 terminal canvases redrawn at 3 Hz + shadows on the office floor. Redraw blinking trees at 2 Hz or share one tree texture between terminals.
- YouTube queue still 2 days behind (film16 -> 26 Dec). Upgrading Windsor (Basic plan) would allow same-day Shorts.

## From film17 (Stuxnet, Natanz 2009–2010, 2026-12-25)
Fixed from earlier lists: floating UI cards no longer slide out of push-ins — fixed in the ENGINE (`camCard` pins a board to the camera; used for the RPM gauge and the worm's-eye HUD); desk shots planned from the side away from the monitor (PC on the character's left, screen turned to him and to a front-left camera — contractor, analyst, operator all face the camera); text inserts alternate with reaction shots (screen → operator, crash screen → analyst); START/END stills of every shot (two full sheets at 5/95 %, a 6-frame strip per shot for the review) caught a camera inside the desk (usb), a hidden USB stick (wrong parent offset), and cropped NORMAL / SYSTEM ERROR screens; final encode at crf 24 (crf 22 gave 52 MB → 34 MB).
New this time: heist-movie structure (vault → way in → wait → job → cover-up → mystery → discovery → fallout → who did it) with an original villain (black beetle-bot with one camera eye: amber watching, red attacking, green smug), a worm's-eye HUD shot, a visual rhyme (the green ALL SYSTEMS NORMAL screen in the hook, the heist shot and the reveal), the dramatic-irony window (operator sipping coffee with the red, shaking hall behind the glass), a 3D dot globe with infection points, per-act colour for the "inside the computer" void (cyan → violet → red → amber); 37 shots in 72.3 s (avg 1.95 s, longest 2.47 s), 7 places (centrifuge hall, control booth, desert gate, office ×2 + Belarus exterior, cyber void with 6 stations, globe, teen room).
Engine: mkShards (cel debris bursts with bounce), camCard (camera-locked cards), landDots + dotMapTex (dot world map for any region/sphere), sound.py 'heist' mood + whine / shatter / tape / ring, keys Ebm/Bbm; build.py NOAUDIO=1 reuses amp.json so still checks don't rebuild the audio.
Review round (animation-director, art-director, sound-designer, all FIX) → fixed: hook now has a machine burst on "destroyed" and an instant camera kick (frame 0 moves), scientists moved out from behind pillars, shake has one subject with a real recoil, 'broken' shows a machine actually breaking, attack got a low side angle, slow is a different composition, heist is a new angle with a back.out sip, youPick head springs to YES then NO with an arcing camera, cropped screens pulled back, void colours per act, controller plate kept above the captions; sound: holes/crash/youQ/usb effects re-synced to the picture, quieter hook shatter so "secret" stays clear, near-silence before "Here's the genius part".
Improve next time:
- The 'usb' insert reads but the tower PC is a plain cream box; give big props in close-ups some detail (vents, buttons, a label).
- The 'holes' shot (worm through four shield walls) is still the least readable — translucent overlapping planes; next time use solid walls with a cut-out and a side camera.
- The analyst's glasses float a little off the face in 3/4 close-ups; check glasses in profile.
- A whip-pan frame on the globe→weapon cut blurs the counter board; fine in motion, but don't pick spot-check frames on cuts.
- Render: 2,170 frames in two parts ~21 min.
- YouTube queue still 2 days behind (film17 -> 27 Dec). Upgrading Windsor (Basic plan) would allow same-day Shorts.

## From film18 (2003 Northeast blackout, the silent alarm, 2026-12-26)
Fixed from earlier lists: the 'holes'-style translucent mess avoided — the race condition is two solid robots grabbing one solid data cube that splits in red (clear without words); big props in close-ups got detail (alarm panel with dome, speaker grille, log screen; racks with live LED grids; clock with a 1024 px face); desk shots planned with the monitor at each operator's side, screen turned to him (no backs of heads); labels and bubbles checked at START and END (three full sheets at 5/50/95 % + targeted re-checks caught cropped YES/NO cards, a stale CLEVELAND label in the next shot, cropped bubbles, a too-tight log insert).
New this time: a ticking-clock structure with on-screen times (wall clock inserts 2:14 → 3:42, the 4:10 red room) so the viewer always knows how close the disaster is; real silence as a story beat (music gain 0.04 on "Just silence."); a real quote as a speech bubble ("We have no clue."); the blackout as a WAVE across a 170-building skyline that is also the cover (half lit, half dark) and the loop ending (lights come back to the cover frame); a dot map with the Great Lakes and the cascade lighting up red from Ohio, cities going dark exactly on their spoken names (WT(word) timing helper); wonder payoff (stars + milky way over the dark street) before the cause; 40 shots in 71.6 s (avg 1.79 s, longest 2.53 s), 7 places (city street/skyline/bridge, control room, Ohio field + power plant, inside the software, map, subway car, bedroom).
Engine: mkSkyline (blackout waves), mkPylon + mkWire/wireAt (sagging lines that really sag), mkTree, mkArc (electric arc with contact flash, thickness for far shots), dotMapTex lakes option; sound.py 'grid' mood + zap / cicadas / phonebeep.
Review round (all three FIX) → fixed: hook moves from frame 0 (fast wave + camera kick), alarm dome tries to light and dies, tooLate arms with anticipation and stagger, sag/zap re-staged (low angle against the sky, wire sag 1.2 → 2.0 that whips after the zap), 'normal' got a carefree stretch, 'silence' an overhead push with typing that stops, lookUp heads rise in a wave, subway/bridge focus, map labels per shot, wall signs moved inside the frame, clock z-fighting fixed; sound: grid music −5 dB under the voice, music lifts on the question, zap split so "a tree." stays clear + a second burst on "Zap.", city power-downs on the word, NO_WHOOSH moved to build.py (it was silently ignored in sfx.py).
Improve next time:
- A tree directly under a wire fills the frame in any close shot; plan the "contact" shot as a silhouette against the sky from the start (low angle, long lens) instead of finding it in stills.
- An arc only 0.5 m long is invisible at 15 m: sell contact with a flash sprite, light and shake, or use a longer gap.
- Words that appear twice in the script (e.g. "No" in "No beep" and "Yes or no") break WT(word): pick the occurrence by index.
- The last question shot must end after the final word; cards that pop on the last word land in the loop shot. Pop both answers on "Yes".
- Render was slow at the start (~0.6 f/s for both parts, ~45 min total for 2,146 frames); the 170-building skyline (3 window planes each) is the heavy part — merge window planes per building next time.
- YouTube queue now 2 days behind (film18 → 28 Dec). Upgrading Windsor (Basic plan) would allow same-day Shorts.
