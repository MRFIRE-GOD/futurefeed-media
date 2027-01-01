cd /home/claude/film24 && cat /home/claude/futurefeed-media/engine/common.js sets.js shots.js > film.js && python3 -c "
import json,re;json.dump(dict(re.findall(r\"^\s*(\w+):\s*\{ set: '(\w+)'\", open('shots.js').read(), re.M)), open('sets.json', 'w'))"
