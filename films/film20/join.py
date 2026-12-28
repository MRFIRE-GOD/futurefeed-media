# part/*.jpg + mix.m4a -> final mp4. usage: python3 join.py [name]
import subprocess, sys, glob, os
os.chdir(os.path.dirname(os.path.abspath(__file__))); n = sys.argv[1] if len(sys.argv) > 1 else 'film'
f = sorted(glob.glob('part/*.jpg')); assert [int(x[5:10]) for x in f] == list(range(len(f))), 'frames are missing'
subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-framerate', '30', '-i', 'part/%05d.jpg', '-i', 'mix.m4a', '-map', '0:v', '-map', '1:a', '-c:v', 'libx264', '-preset', 'medium', '-crf', '24', '-maxrate', '4800k', '-bufsize', '9600k', '-vf', 'scale=in_range=full:out_range=tv:in_color_matrix=bt601:out_color_matrix=bt709,format=yuv420p', '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-c:a', 'copy', '-shortest', '-movflags', '+faststart', n + '.tmp.mp4'], check=True)
os.replace(n + '.tmp.mp4', n + '.mp4'); print(n + '.mp4', len(f), 'frames', os.path.getsize(n + '.mp4') // 10**6, 'MB')
