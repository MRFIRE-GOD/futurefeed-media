# Story films (weekly)

Narrated true stories about AI and tech in a cel-shaded 3D world (Three.js), ~55–75 s, 1080×1920.
Reference style: narrated history short in a full 3D world, cinematic camera, big word-by-word captions.

## How film1 was built (copy it to start the next one)
1. `cp -r films/film1 /home/claude/filmN` and replace `/film1/` with `/filmN/` in film.html and build.py (`os.chdir`, the page URL) .
2. script.json: [shot, narration line] pairs. Every fact web-checked. Hook in the first line.
3. `python3 tts.py` -> n{i}.mp3 + timing.json (word timings, en-US-AndrewNeural).
4. film.js: sets, characters (bean people), shots S{name: c0,c1,l0,l1}, per-shot animation in render(t).
5. `python3 -I build.py stills [t1,t2,...]` -> stills.jpg; fix framing until every shot reads well.
6. Render in the background (it takes ~10 min): `python3 -I build.py video` -> futurefeed-filmN.mp4.
Needs /home/claude/render with three + fontsource (see PLAYBOOK setup). Served over http from /home/claude.

## Rules
- Real people: generic cartoon characters only (no likeness), name only in narration/labels. No company logos.
- Facts must come from sources you checked in this run; keep a sources list in films/filmN/SOURCES.md.
- Each film must be better than the last: read LESSONS.md first and fix at least two items from it.
