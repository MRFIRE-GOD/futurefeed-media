# futur.efeed — content playbook

Instagram: @futur.efeed (faceless AI-tips account). YouTube: channel "Future Feed", handle @futur-efeed (futur.efeed and future.feed were taken). In YouTube titles/descriptions use @futur-efeed, never @futur.efeed. Bio: "AI tools that actually save you time ⚡ New tricks every day."
Audience: everyday people and students who want practical AI tricks. Language: English.

## Audience
Read AUDIENCE.md first: target 16–30, topic pillars, title/hook rules and the story bank.

## Brand
- Background #0B0B10, text #F5F5F7, muted text #B8B8C4 / #9A9AA6, accent lime #C6FF3D, cards #16161E with #2A2A36 borders.
- Fonts: Space Grotesk 700 (headings), Inter 400/600 (body), JetBrains Mono 500 (prompts).
- Logo mark: white lowercase "f" + lime dot. Handle "futur.efeed" top-left on every frame.
- No emoji inside images. Emoji OK in captions.

## Presenter: Finn
Every Reel is presented by Finn in his 3D cel-shaded studio (tools/finn3d.js: room with night-city window, neon "f." sign, desk with laptop; camera shots close/medium/wide/desk with a slow push-in; tools/character.js is the older plain-background version), the account's original cartoon mascot (, Three.js, cel-shaded): a young guy in a lime hoodie with headphones round his neck. He sits in the bottom of the frame, lip-syncs to the voiceover, waves at the start and points at the handle on the final cta scene. tools/make_reel.py adds him automatically. Keep text scenes short: they sit in the top ~800 px above him. Voiceover speaks as Finn (first person is fine: "I'll show you...").

## Formats
- Carousel: 5–7 slides, 1080×1350 JPEG. Slide 1 = hook, last = follow CTA. See templates/carousel-example-slide*.html.
- Reel: 1080×1920, 30 fps, 18–30 s, H.264 + AAC, with voiceover. See templates/reel-example.html (render(t) drives every frame).
- Voiceover: edge-tts, voice en-US-AndrewNeural, --rate=+8%, one mp3 per scene; scene length = voice length + ~0.5 s. Say the handle as "Future Feed". Loudnorm to -14 LUFS.
- Caption: hook line, short value recap, "📌 Save this", "➡️ Follow @futur.efeed for one new AI trick every day", 6–8 hashtags.
- Always set is_ai_generated: true when posting.

## Setup in a fresh workspace
```
mkdir -p /home/claude/render && cd /home/claude/render && npm init -y && npm i three gsap topojson-client world-atlas @fontsource/space-grotesk @fontsource/inter @fontsource/jetbrains-mono
pip install --break-system-packages edge-tts numpy scipy mido opencv-python-headless pillow
apt-get install -y fluidsynth fluid-soundfont-gm   # real instruments for engine/sound.py; run apt-get update first if it fails
# films also need the engine to find three/gsap over http: page root is /home/claude, so /render/node_modules must exist
# Chrome: /usr/bin/google-chrome via Python playwright (executable_path)
# edge-tts needs: --proxy "$HTTPS_PROXY"
```
Templates load fonts from file:///home/claude/render/node_modules/@fontsource/...

## Fast path for Reels
Since 2026-12-22 Finn is a full 3D person in a new studio (tools/finn_studio.js on engine/): he jumps in on the hook, sits with his phone on `prompt`, points at the text on `list`/`chat`, waves full-body on `cta`; the camera changes angle inside every scene; music and sound effects are added by themselves (optional in the spec: "music": {"bpm": 104, "key": "Am"}). Check quickly with `--stills` (writes work/quick.jpg, 3 frames per scene), then run without it; a 20 s Reel takes about 10 min, so run it in the background. Keep text short: Finn's head starts at y 1050 px, text must end above that. Setup needs gsap, fluidsynth and the soundfont too. The old flat Finn (finn3d.js) is only a fallback.
Write a spec like specs/reel3.json, then run `python3 -I tools/make_reel.py specs/reelN.json /home/claude/out/reelN`. It makes the voiceover, timing, video, cover and a stills.jpg to check. Look at stills.jpg before publishing.

## Publishing
1. Put finished files in a new folder (postN/ or reelN/), commit, push to main.
2. Public URL: https://raw.githubusercontent.com/MRFIRE-GOD/futurefeed-media/main/<folder>/<file>
3. Post with the Windsor.ai Instagram connector (account 17841436475177586): create_carousel_post or create_video_post (with cover_url, share_to_feed true).
4. Append a line to posted.md.

## Other platforms (Windsor)
- YouTube: Claude always uploads to YouTube itself (Thomas, 2026-12-09). Windsor's current plan allows only 1 YouTube upload per day (resets at midnight Pacific): if today's upload is already used, schedule the upload for just after the reset and tell Thomas. Connector youtube, account 171564, upload_video (public, made_for_kids false, category 27, title < 100 chars ending in #Shorts, description with @futur-efeed and a note that it was made with AI tools). Never put the characters < or > in a YouTube title or description: YouTube rejects them ("invalid video description"); use → instead.
- TikTok: Thomas uploads to TikTok himself. Publishing permission works, but TikTok refuses our GitHub video URLs (only domains verified for Windsor's app are allowed). So do NOT post to TikTok via Windsor: send Thomas the finished mp4 with SendUserFile plus a short TikTok caption (hook + question + 5–7 hashtags incl. #fyp), and he uploads it in the TikTok app.

## Content rules
- Every tip must be true and current: web-search any tool name, price, free tier or feature before using it.
- Never repeat a topic already in posted.md.
- No real people's names or private info in examples (use "Alex", "Erik").
- Hooks: short, concrete, a little bold — never false claims.
