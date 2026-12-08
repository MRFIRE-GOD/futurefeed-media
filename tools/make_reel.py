#!/usr/bin/env python3
"""Build a futur.efeed Reel from a JSON spec.

Usage: python3 -I tools/make_reel.py spec.json OUT_DIR
Writes OUT_DIR/<slug>.mp4 and OUT_DIR/<slug>-cover.jpg (+ stills.jpg for checking).

Spec: {"slug": "futurefeed-reel3", "scenes": [ {type, say, ...}, ... ]}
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
    subprocess.run(['edge-tts', '--proxy', os.environ.get('HTTPS_PROXY', ''), '--voice', VOICE, '--rate=+8%',
                    '--text', sc['say'], '--write-media', mp3], check=True, capture_output=True)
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
    return f'<div class="scene" id="s{i}" data-start="{starts[i]}" data-dur="{durs[i]}"{center}>{body}</div>'

page = f'''<!doctype html><html><head><meta charset="utf-8"><style>
@font-face{{font-family:SG;font-weight:700;src:url('file://{FONTS}/space-grotesk/files/space-grotesk-latin-700-normal.woff2')}}
@font-face{{font-family:IN;font-weight:400;src:url('file://{FONTS}/inter/files/inter-latin-400-normal.woff2')}}
@font-face{{font-family:IN;font-weight:600;src:url('file://{FONTS}/inter/files/inter-latin-600-normal.woff2')}}
@font-face{{font-family:JB;font-weight:500;src:url('file://{FONTS}/jetbrains-mono/files/jetbrains-mono-latin-500-normal.woff2')}}
html,body{{margin:0;background:#0B0B10}}
#stage{{width:1080px;height:1920px;position:relative;overflow:hidden;background:#0B0B10;color:#F5F5F7;font-family:IN,sans-serif}}
.scene{{position:absolute;inset:0;padding:200px 96px 140px;box-sizing:border-box;display:none;flex-direction:column;justify-content:center;gap:52px}}
.brand{{position:absolute;top:96px;left:96px;font-family:SG;font-weight:700;font-size:40px}}
.brand i{{display:inline-block;width:14px;height:14px;border-radius:50%;background:#C6FF3D;margin-left:4px}}
.bar{{position:absolute;bottom:0;left:0;height:10px;background:#C6FF3D}}
h1,h2{{font-family:SG;font-weight:700;margin:0;letter-spacing:-0.03em}}
.lime{{color:#C6FF3D}}
.chip{{align-self:flex-start;background:#C6FF3D;color:#0B0B10;font-weight:600;font-size:40px;padding:14px 30px;border-radius:999px}}
.item{{display:flex;gap:32px;align-items:center;font-size:58px;font-weight:600;line-height:1.2}}
.num{{width:104px;height:104px;border-radius:50%;background:#C6FF3D;color:#0B0B10;font-family:SG;font-size:56px;display:flex;align-items:center;justify-content:center;flex:none}}
.card{{background:#16161E;border:4px solid #C6FF3D;border-radius:40px;padding:56px;font-family:JB;font-size:50px;line-height:1.45;min-height:560px;box-sizing:border-box}}
.cursor{{display:inline-block;width:26px;height:56px;background:#C6FF3D;vertical-align:-8px;margin-left:6px}}
.msg{{max-width:820px;padding:34px 44px;font-size:44px;line-height:1.4}}
.msg.ai{{align-self:flex-start;background:#16161E;border:2px solid #2A2A36;border-radius:40px 40px 40px 10px}}
.msg.me{{align-self:flex-end;background:#2A2A36;border-radius:40px 40px 10px 40px}}
</style></head><body><div id="stage"><div class="brand">futur.efeed<i></i></div>
{''.join(scene(i, s) for i, s in enumerate(spec['scenes']))}
<div class="bar" id="bar"></div></div>
<script>
const TOTAL={total};
const ease=x=>1-Math.pow(1-Math.min(Math.max(x,0),1),3);
window.render=function(T){{
  document.querySelectorAll('.scene').forEach(sc=>{{
    const a=+sc.dataset.start, d=+sc.dataset.dur, on=T>=a&&T<a+d; sc.style.display=on?'flex':'none'; if(!on) return;
    const t=T-a, els=[...sc.querySelectorAll('.a')], gap=Math.min(0.9,(d*0.6)/Math.max(1,els.length-1));
    els.forEach((el,i)=>{{const p=ease((t-i*gap)/0.35); el.style.opacity=p; el.style.transform=`translateY(${{(1-p)*60}}px)`;}});
    const card=sc.querySelector('.card');
    if(card){{const txt=card.dataset.type, n=Math.floor(txt.length*Math.min(Math.max((t-0.4)/(d*0.75),0),1));
      card.querySelector('.typed').textContent=txt.slice(0,n);
      card.querySelector('.cursor').style.opacity=(n<txt.length||Math.floor(t*2.5)%2===0)?1:0;}}
  }});
  document.getElementById('bar').style.width=(1080*T/TOTAL)+'px';
}};
</script></body></html>'''
open(f'{work}/reel.html', 'w').write(page)

# 3. frames -> video
from playwright.sync_api import sync_playwright
slug = spec['slug']; vid = f'{work}/video.mp4'
with sync_playwright() as p:
    b = p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox'])
    pg = b.new_page(viewport={'width': 1080, 'height': 1920})
    pg.goto(f'file://{work}/reel.html'); pg.evaluate('document.fonts.ready'); pg.wait_for_timeout(300)
    stills = []
    for i in range(len(durs)):
        pg.evaluate(f'render({starts[i] + durs[i] - 0.2})'); f = f'{work}/still{i}.jpg'; pg.screenshot(path=f, type='jpeg', quality=80); stills.append(f)
    ff = subprocess.Popen(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', '30', '-c:v', 'mjpeg', '-i', '-',
                           '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '18', '-pix_fmt', 'yuv420p', '-r', '30', vid], stdin=subprocess.PIPE)
    for k in range(round(total * 30)):
        pg.evaluate(f'render({k / 30 + 0.0001})'); ff.stdin.write(pg.screenshot(type='jpeg', quality=92))
    ff.stdin.close(); assert ff.wait() == 0
    b.close()

# 4. audio mix + mux
ins, fl = [], []
for i in range(len(durs)):
    ins += ['-i', f'{work}/vo{i}.mp3']; ms = int(starts[i] * 1000) + 100; fl.append(f'[{i}]adelay={ms}|{ms}[a{i}]')
filt = ';'.join(fl) + ';' + ''.join(f'[a{i}]' for i in range(len(durs))) + f'amix=inputs={len(durs)}:normalize=0,apad,atrim=0:{total},loudnorm=I=-14:TP=-1.5,aresample=44100'
subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', *ins, '-filter_complex', filt, '-c:a', 'aac', '-b:a', '160k', f'{work}/vo.m4a'], check=True)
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
