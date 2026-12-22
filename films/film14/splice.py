import subprocess, numpy as np, os
from PIL import Image
W, H = 1080, 1920; N = W * H * 3
dec = subprocess.Popen(['ffmpeg', '-loglevel', 'error', '-i', 'v.mp4', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-'], stdout=subprocess.PIPE)
enc = subprocess.Popen(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', '1080x1920', '-r', '30', '-i', '-', '-i', 'mix.m4a', '-map', '0:v', '-map', '1:a', '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '21', '-pix_fmt', 'yuv420p', '-c:a', 'copy', '-shortest', '-movflags', '+faststart', 'spliced.mp4'], stdin=subprocess.PIPE)
k = 0; rep = 0
while True:
    b = dec.stdout.read(N)
    if len(b) < N: break
    f = f'part/{k:05d}.jpg'
    if os.path.exists(f): b = np.asarray(Image.open(f).convert('RGB')).tobytes(); rep += 1
    enc.stdin.write(b); k += 1
enc.stdin.close(); enc.wait(); print('frames', k, 'replaced', rep)
