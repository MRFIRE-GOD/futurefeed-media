import asyncio, json, os, edge_tts, subprocess, sys
lines=json.load(open('script.json')); out=[]
async def one(i,text,o,dr=0):
    r0=int(o.get('rate','+6%').strip('%'))+dr
    c=edge_tts.Communicate(text,'en-US-AndrewNeural',rate=f'{r0:+d}%',pitch=o.get('pitch','+0Hz'),proxy=os.environ.get('HTTPS_PROXY'),boundary='WordBoundary')
    words=[]
    with open(f'n{i}.mp3','wb') as f:
        async for ch in c.stream():
            if ch['type']=='audio': f.write(ch['data'])
            elif ch['type']=='WordBoundary': words.append([ch['offset']/1e7, ch['duration']/1e7, ch['text']])
    return words
async def main():
    for i,(shots,text,o) in enumerate(lines):
        cf=f'w{i}.json'
        if os.path.exists(cf) and json.load(open(cf))['text']==text+str(o): w=json.load(open(cf))['w']
        else:
          for attempt in range(8):
            try: w=await one(i,text,o,[0,0,1,-1,2,-2,3,-3][attempt]); json.dump({'text':text+str(o),'w':w},open(cf,'w')); break
            except Exception as e: print('retry',i,e.__class__.__name__); await asyncio.sleep(3+attempt*3)
          else: sys.exit('tts failed')
        d=float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f'n{i}.mp3']))
        out.append({'shots':shots,'text':text,'words':w,'dur':d})
        print(i, round(d,2), len(w), len(text.split()))
    json.dump(out,open('timing.json','w'))
asyncio.run(main())
