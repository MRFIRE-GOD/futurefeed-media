cd /home/claude/film23
N=$(python3 -c "import json;import re;print(len(re.findall(r\"^\s*(\w+): \{ set:\",open('shots.js').read(),re.M)))")
L=$(python3 -c "
import json;T=json.load(open('timing.json'));print(' '.join(n for s in T for n,f in s['shots']))")
for f in 0.05 0.3 0.6 0.95; do
  ARG=$(for n in $L; do printf "%s@%s," $n $f; done); ARG=${ARG%,}
  NOAUDIO=1 python3 build.py stills $ARG >> sheet.log 2>&1
  cp stills.jpg sheet_$f.jpg
done
echo SHEETS_DONE >> sheet.log
