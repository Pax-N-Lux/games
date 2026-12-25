from pathlib import Path
import base64,mimetypes,zipfile
g=Path('output/golf')
s=(g/'index.html').read_text().replace('<script src="golf.js?v=19"></script>','<script>'+(g/'golf.js').read_text()+'</script>')
assert 'function build' in s
for f in g.iterdir():
 if f.suffix in ['.png','.jpg']:
  s=s.replace(f.name,'data:'+mimetypes.guess_type(f.name)[0]+';base64,'+base64.b64encode(f.read_bytes()).decode())
Path('work/Ridgewater.html').write_text(s)
with zipfile.ZipFile('output/Ridgewater-19.zip','w',8) as z:
 z.write('work/Ridgewater.html','Ridgewater.html')
 z.writestr('README.txt','Extract and open Ridgewater.html in Chrome. Choose your golfer, start the round and select Drone for the course tour.')
assert zipfile.ZipFile('output/Ridgewater-19.zip').testzip() is None
