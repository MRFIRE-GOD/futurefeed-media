#!/usr/bin/env python3
"""Build a futur.efeed Reel from a JSON spec.

Usage: python3 -I tools/make_reel.py spec.json OUT_DIR
Writes OUT_DIR/<slug>.mp4 and OUT_DIR/<slug>-cover.jpg (+ stills.jpg for checking).

Spec: {"slug": "futurefeed-reel3", "scenes": [ {type, say, ...}, ... ]}
Optional per scene: "shot": close | medium | wide | desk (camera angle in Finn's 3D studio).
Scene types (each has "say" = voiceover line, spoken by en-US-AndrewNeural):
  hook:   {"title": "Stop rereading your <lime>notes.</lime>", "sub": "..."}
  list:   {"chip": "THE TRICK", "title": "...", "items": ["...", "..."]}
  prompt: {"chip": "COPY THIS PROMPT", "text": "..."}      (typed out live)
  chat:   {"chip": "...", "msgs": [["ai"|"me", "text"], ...], "footer": "... <lime>..</lime>"}
  cta:    {"title": "One new AI trick<br>every day."}
Scene length = voice length + 0.5 s (min 3 s). Requires: fontsource fonts in
/home/claude/render/node_modules, edge-tts (with --proxy $HTTPS_PROXY), Chrome, ffmpeg.
"""
import json, os, subprocess, sys, html as H

FONTS = '/home/claude/render/node_modules/@fontsource'
VOICE = 'en-US-AndrewNeural'
spec = json.load(open(sys.argv[1])); out = os.path.abspath(sys.argv[2]); os.makedirs(out, exist_ok=True)
work = os.path.join(out, 'work'); os.makedirs(work, exist_ok=True)

def lime(s): return s.replace('<lime>', '<span class="lime">').replace('</lime>', '</span>')

# 1. voiceover per scene
durs = []
for i, sc in enumerate(spec['scenes']):
    mp3 = f'{work}/vo{i}.mp3'
    for attempt in range(6):  # edge-tts drops connections now and then: retry
        r = subprocess.run(['edge-tts', '--proxy', os.environ.get('HTTPS_PROXY', ''), '--voice', VOICE, '--rate=+8%',
                            '--text', sc['say'], '--write-media', mp3], capture_output=True)
        if r.returncode == 0 and os.path.getsize(mp3) > 1000: break
        import time; time.sleep(3 + 3 * attempt)
    else: sys.exit(f'edge-tts failed for scene {i}: {r.stderr.decode()[-300:]}')
    d = float(subprocess.check_output(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', mp3]))
    if d < 0.5: sys.exit(f'voiceover {i} is empty')
    durs.append(max(3.0, round(d + 0.5, 2)))
starts = [round(sum(durs[:i]), 2) for i in range(len(durs))]; total = round(sum(durs), 2)

# 2. scene markup
def scene(i, sc):
    t = sc['type']; body = ''
    if t == 'hook':
        body = f'<h1 class="a" style="font-size:140px;line-height:1.02">{lime(sc["title"])}</h1>'
        if sc.get('sub'): body += f'<p class="a" style="margin:0;font-size:56px;color:#B8B8C4">{lime(sc["sub"])}</p>'
    elif t == 'list':
        body = f'<div class="chip a">{sc["chip"]}</div><h2 class="a" style="font-size:104px;line-height:1.05">{lime(sc["title"])}</h2>'
        for n, it in enumerate(sc['items'], 1):
            body += f'<div class="item a"><div class="num">{n}</div><span>{lime(it)}</span></div>'
    elif t == 'prompt':
        body = (f'<div class="chip a">{sc.get("chip","COPY THIS PROMPT")}</div><div class="card a" data-type="{H.escape(sc["text"])}">'
                f'<span class="typed"></span><span class="cursor"></span></div>')
    elif t == 'chat':
        body = f'<div class="chip a">{sc["chip"]}</div>'
        for who, txt in sc['msgs']:
            cls = 'me' if who == 'me' else 'ai'
            body += f'<div class="msg {cls} a">{lime(txt)}</div>'
        if sc.get('footer'): body += f'<p class="a" style="margin:16px 0 0;font-size:58px;font-weight:600;line-height:1.25">{lime(sc["footer"])}</p>'
    elif t == 'cta':
        body = ('<div class="a" style="display:flex;align-items:flex-end;gap:16px"><span style="font-family:SG;font-weight:700;font-size:300px;line-height:0.8">f</span>'
                '<span style="width:56px;height:56px;border-radius:50%;background:#C6FF3D;margin-bottom:6px"></span></div>'
                f'<h2 class="a" style="font-size:104px;line-height:1.08">{lime(sc.get("title","One new AI trick<br>every day."))}</h2>'
                '<p class="a" style="margin:0;font-size:56px;color:#B8B8C4">Follow <span class="lime" style="font-weight:600">@futur.efeed</span></p>')
    center = ' style="align-items:center;text-align:center"' if t == 'cta' else ''
    shot = sc.get('shot') or {'hook': 'close', 'list': 'medium', 'prompt': 'desk', 'chat': 'medium', 'cta': 'wide'}.get(t, 'medium')
    return f'<div class="scene" id="s{i}" data-start="{starts[i]}" data-dur="{durs[i]}" data-shot="{shot}" data-type="{t}"{center}>{body}</div>'

page = f'''<!doctype html><html><head><meta charset="utf-8"><style>
@font-face{{font-family:SG;font-weight:700;src:url('/render/node_modules/@fontsource/space-grotesk/files/space-grotesk-latin-700-normal.woff2')}}
@font-face{{font-family:IN;font-weight:400;src:url('/render/node_modules/@fontsource/inter/files/inter-latin-400-normal.woff2')}}
@font-face{{font-family:IN;font-weight:600;src:url('/render/node_modules/@fontsource/inter/files/inter-latin-600-normal.woff2')}}
@font-face{{font-family:JB;font-weight:500;src:url('/render/node_modules/@fontsource/jetbrains-mono/files/jetbrains-mono-latin-500-normal.woff2')}}
html,body{{margin:0;background:#0B0B10}}
#stage{{width:1080px;height:1920px;position:relative;overflow:hidden;background:radial-gradient(circle at 50% 80%, #1c2412 0%, #0B0B10 50%);color:#F5F5F7;font-family:IN,sans-serif}}
.scene{{position:absolute;inset:0;padding:230px 96px 900px;box-sizing:border-box;display:none;flex-direction:column;justify-content:center;gap:44px}}
#gl{{position:absolute;inset:0;width:1080px;height:1920px}}
.brand{{position:absolute;top:96px;left:96px;font-family:SG;font-weight:700;font-size:40px}}
.brand i{{display:inline-block;width:14px;height:14px;border-radius:50%;background:#C6FF3D;margin-left:4px}}
.bar{{position:absolute;bottom:0;left:0;height:10px;background:#C6FF3D}}
h1,h2{{font-family:SG;font-weight:700;margin:0;letter-spacing:-0.03em}}
.lime{{color:#C6FF3D}}
.scene p{{text-shadow:0 0 24px #0B0B10,0 0 12px #0B0B10,0 0 4px #0B0B10}}
.chip{{align-self:flex-start;background:#C6FF3D;color:#0B0B10;font-weight:600;font-size:40px;padding:14px 30px;border-radius:999px}}
.item{{display:flex;gap:32px;align-items:center;font-size:58px;font-weight:600;line-height:1.2}}
.num{{width:104px;height:104px;border-radius:50%;background:#C6FF3D;color:#0B0B10;font-family:SG;font-size:56px;display:flex;align-items:center;justify-content:center;flex:none}}
.card{{background:#16161E;border:4px solid #C6FF3D;border-radius:40px;padding:56px;font-family:JB;font-size:50px;line-height:1.45;min-height:560px;box-sizing:border-box}}
.cursor{{display:inline-block;width:26px;height:56px;background:#C6FF3D;vertical-align:-8px;margin-left:6px}}
.msg{{max-width:820px;padding:34px 44px;font-size:44px;line-height:1.4}}
.msg.ai{{align-self:flex-start;background:#16161E;border:2px solid #2A2A36;border-radius:40px 40px 40px 10px}}
.msg.me{{align-self:flex-end;background:#2A2A36;border-radius:40px 40px 10px 40px}}
</style></head><body><div id="stage"><canvas id="gl" width="1080" height="1920"></canvas><div style="position:absolute;inset:0 0 auto 0;height:1150px;background:linear-gradient(#0B0B10 0%, rgba(11,11,16,0.85) 55%, rgba(11,11,16,0) 100%)"></div><div class="brand">futur.efeed<i></i></div>
{''.join(scene(i, s) for i, s in enumerate(spec['scenes']))}
<div class="bar" id="bar"></div></div>
<script type="module" src="finn.js"></script>
<script>
const TOTAL={total}; window.AMP=__AMP__; const LASTSTART=__LAST__;
const ease=x=>1-Math.pow(1-Math.min(Math.max(x,0),1),3);
window.render=function(T){{
  document.querySelectorAll('.scene').forEach(sc=>{{
    const a=+sc.dataset.start, d=+sc.dataset.dur, on=T>=a&&T<a+d; sc.style.display=on?'flex':'none'; if(!on) return;
    const t=T-a, els=[...sc.querySelectorAll('.a')], gap=Math.min(0.9,(d*0.6)/Math.max(1,els.length-1));
    els.forEach((el,i)=>{{const p=(a===0&&i===0)?1:ease((t-i*gap)/0.35); el.style.opacity=p; el.style.transform=`translateY(${{(1-p)*60}}px)`;}});
    const card=sc.querySelector('.card');
    if(card){{const txt=card.dataset.type, n=Math.floor(txt.length*Math.min(Math.max((t-0.4)/(d*0.75),0),1));
      card.querySelector('.typed').textContent=txt.slice(0,n);
      card.querySelector('.cursor').style.opacity=(n<txt.length||Math.floor(t*2.5)%2===0)?1:0;}}
  }});
  const amp=window.AMP[Math.min(window.AMP.length-1,Math.floor(T*30))]||0;
  const wave=T<1.8?Math.sin(Math.min(T/1.8,1)*Math.PI):0, point=T>LASTSTART?ease((T-LASTSTART)/0.4):0;
  let shot='medium', shotP=0, X={{}}; document.querySelectorAll('.scene').forEach(sc=>{{const a=+sc.dataset.start,d=+sc.dataset.dur; if(T>=a&&T<a+d){{shot=sc.dataset.shot; shotP=(T-a)/d; X={{type:sc.dataset.type,local:T-a,dur:d,i:+sc.id.slice(1)}};}}}});
  if(T>=TOTAL-0.01) shot=document.querySelector('.scene:last-of-type')?.dataset.shot||shot;
  Feedy.render(T,{{amp,wave,point,shot,shotP,...X}});
  document.getElementById('bar').style.width=(1080*T/TOTAL)+'px';
}};
</script></body></html>'''


# 3. audio mix + mouth levels for Finn
ins, fl = [], []
for i in range(len(durs)):
    ins += ['-i', f'{work}/vo{i}.mp3']; ms = int(starts[i] * 1000) + 100; fl.append(f'[{i}]adelay={ms}|{ms}[a{i}]')
filt = ';'.join(fl) + ';' + ''.join(f'[a{i}]' for i in range(len(durs))) + f'amix=inputs={len(durs)}:normalize=0,apad,atrim=0:{total}'
subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', *ins, '-filter_complex', filt, '-ar', '44100', '-ac', '1', f'{work}/vo.wav'], check=True)
import numpy as np, re
SR = 44100; TOTAL = total; N = int(TOTAL * SR); tt = np.arange(N) / SR
_v = np.frombuffer(subprocess.check_output(['ffmpeg', '-loglevel', 'error', '-i', f'{work}/vo.wav', '-f', 'f32le', '-ac', '1', '-ar', str(SR), '-']), np.float32); voice = np.zeros(N, np.float32); voice[:min(N, len(_v))] = _v[:N]
shots = [{'shot': f's{i}', 'start': starts[i], 'dur': durs[i]} for i in range(len(durs))]; setof = {s['shot']: s['shot'] for s in shots}
def seg(name): return [(s['start'], s['start'] + s['dur']) for s in shots if s['shot'] == name]
exec(open(os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), 'engine', 'sound.py')).read())
seed = sum(map(ord, spec['slug'])); music = spec.get('music', {})   # optional in the spec: "music": {"bpm": 104, "key": "Am"}
score([(f's{i}', {'hook': 'hook', 'cta': 'warm'}.get(sc['type'], 'calm' if i % 2 else 'wonder')) for i, sc in enumerate(spec['scenes'])], bpm=music.get('bpm', 100 + seed % 4 * 4), key=music.get('key', ['Am', 'Dm', 'Em', 'Gm', 'Cm'][seed % 5]), seed=seed)
boom(0.42, 0.3, 48, 1.2); whoosh(0.12, 0.4, 0.2)
for i, sc in enumerate(spec['scenes']):
    n = {'hook': 2, 'list': 2 + len(sc.get('items', [])), 'prompt': 2, 'chat': 1 + len(sc.get('msgs', [])) + bool(sc.get('footer')), 'cta': 3}.get(sc['type'], 1); gap = min(0.9, durs[i] * 0.6 / max(1, n - 1))
    for k in range(n): pop(starts[i] + k * gap + 0.05, 0.1, 520 + 90 * k)
    if sc['type'] == 'prompt': keys(starts[i] + 0.4, starts[i] + 0.4 + durs[i] * 0.72, 0.07)
    if sc['type'] == 'cta': ding(starts[i] + 0.3, 1568, 0.06)
mix, _ = master(mus_db=-19)
import wave
with wave.open(f'{work}/mix.wav', 'wb') as w: w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((mix * 32767).astype(np.int16).tobytes())
def lufs(f): r = subprocess.run(['ffmpeg', '-hide_banner', '-i', f, '-af', 'loudnorm=print_format=json', '-f', 'null', '-'], capture_output=True, text=True).stderr; return float(json.loads(r[r.rindex('{'):r.rindex('}') + 1])['input_i'])
subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', f'{work}/mix.wav', '-af', f'volume={-14 - lufs(work + "/mix.wav"):.2f}dB,alimiter=limit=0.84:level=disabled:latency=1', '-c:a', 'aac', '-b:a', '192k', f'{work}/vo.m4a'], check=True)
print('loudness', lufs(f'{work}/vo.m4a'))
pcm = subprocess.check_output(['ffmpeg', '-loglevel', 'error', '-i', f'{work}/vo.wav', '-ac', '1', '-ar', '48000', '-f', 's16le', '-'])
a = np.frombuffer(pcm, np.int16).astype(np.float32) / 32768; nfr = round(total * 30); hop = 1600
rms = np.array([np.sqrt(np.mean(a[i*hop:(i+1)*hop]**2)) if i*hop < len(a) else 0 for i in range(nfr)])
ref = np.percentile(rms[rms > 0.005], 90) if (rms > 0.005).any() else 1
amp = np.clip(rms / ref, 0, 1)
for i in range(1, nfr): amp[i] = max(amp[i], amp[i-1] * 0.6)
AMP = json.dumps([round(float(x), 3) for x in amp])

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
open(f'{work}/finn.js', 'w').write(open(f'{ROOT}/engine/common.js').read() + open(f'{ROOT}/tools/finn_studio.js').read())
open(f'{work}/reel.html', 'w').write(page.replace('__AMP__', AMP).replace('__LAST__', str(starts[-1] if spec['scenes'][-1]['type']=='cta' else 1e9)))

# 4. frames -> video (OUT_DIR must be under /home/claude)
if '--audio' in sys.argv: sys.exit()
import http.server, threading, functools
handler = functools.partial(http.server.SimpleHTTPRequestHandler, directory='/home/claude')
http.server.SimpleHTTPRequestHandler.log_message = lambda *a: None
srv = http.server.ThreadingHTTPServer(('127.0.0.1', 0), handler); threading.Thread(target=srv.serve_forever, daemon=True).start()
rel = os.path.relpath(work, '/home/claude')
from playwright.sync_api import sync_playwright
slug = spec['slug']; vid = f'{work}/video.mp4'
with sync_playwright() as p:
    b = p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'])
    pg = b.new_page(viewport={'width': 1080, 'height': 1920})
    pg.on('pageerror', lambda e: print('PAGE ERROR', e)); pg.goto(f'http://127.0.0.1:{srv.server_address[1]}/{rel}/reel.html'); pg.wait_for_function('window.FEEDY_READY===true'); pg.evaluate('document.fonts.ready'); pg.wait_for_timeout(300)
    stills = []
    for i in range(len(durs)):
        pg.evaluate(f'render({starts[i] + durs[i] - 0.2})'); f = f'{work}/still{i}.jpg'; pg.screenshot(path=f, type='jpeg', quality=80); stills.append(f)
    if '--stills' in sys.argv:   # quick look: 3 frames per scene, no video
        from PIL import Image
        T_ = [starts[i] + durs[i] * f for i in range(len(durs)) for f in (0.12, 0.45, 0.85)]; ims = []
        for t_ in T_: pg.evaluate(f'render({t_})'); pg.screenshot(path=f'{work}/q.jpg', type='jpeg', quality=85); ims.append(Image.open(f'{work}/q.jpg').convert('RGB').resize((405, 720)))
        c = Image.new('RGB', (410 * 6, 725 * ((len(ims) + 5) // 6)), 'white'); [c.paste(m, (k % 6 * 410, k // 6 * 725)) for k, m in enumerate(ims)]; c.save(f'{work}/quick.jpg'); print(f'{work}/quick.jpg'); os._exit(0)
    ff = subprocess.Popen(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', '30', '-c:v', 'mjpeg', '-i', '-',
                           '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '20', '-maxrate', '8M', '-bufsize', '16M', '-pix_fmt', 'yuv420p', '-r', '30', vid], stdin=subprocess.PIPE)
    for k in range(round(total * 30)):
        pg.evaluate(f'render({k / 30 + 0.0001})'); ff.stdin.write(pg.screenshot(type='jpeg', quality=92))
    ff.stdin.close(); assert ff.wait() == 0
    b.close()
srv.shutdown()

tmp = f'{out}/{slug}.tmp.mp4'
subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', vid, '-i', f'{work}/vo.m4a', '-map', '0:v', '-map', '1:a', '-c:v', 'copy', '-c:a', 'copy',
                '-shortest', '-movflags', '+faststart', tmp], check=True)
os.replace(tmp, f'{out}/{slug}.mp4')
subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-ss', str(min(2.0, durs[0] - 0.3)), '-i', f'{out}/{slug}.mp4', '-frames:v', '1', '-q:v', '3', f'{out}/{slug}-cover.jpg'], check=True)
from PIL import Image
ims = [Image.open(s).resize((300, 533)) for s in stills]
c = Image.new('RGB', (310 * len(ims), 533), 'white')
for i, im in enumerate(ims): c.paste(im, (i * 310, 0))
c.save(f'{work}/stills.jpg')
print(json.dumps({'mp4': f'{out}/{slug}.mp4', 'cover': f'{out}/{slug}-cover.jpg', 'stills': f'{work}/stills.jpg', 'seconds': total}))
