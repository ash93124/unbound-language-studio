from pathlib import Path
from html.parser import HTMLParser
from urllib.parse import urlsplit,unquote
import re,json,subprocess
root=Path(__file__).resolve().parents[1];errors=[];links=0;syntax=0
class Parser(HTMLParser):
 def __init__(self):super().__init__();self.links=[];self.ids=[]
 def handle_starttag(self,tag,attrs):
  a=dict(attrs)
  if 'id' in a:self.ids.append(a['id'])
  for k in ['href','src']:
   if a.get(k):self.links.append(a[k])
for f in root.rglob('*.html'):
 parser=Parser();source=f.read_text();parser.feed(source)
 if len(parser.ids)!=len(set(parser.ids)):errors.append((str(f.relative_to(root)),'duplicate ids'))
 for ref in parser.links:
  u=urlsplit(ref)
  if u.scheme or u.netloc or not u.path:continue
  dest=(f.parent/unquote(u.path)).resolve();links+=1
  if not dest.is_file() and not (dest/'index.html').is_file():errors.append((str(f.relative_to(root)),ref))
 for script in re.findall(r'<script(?:\s[^>]*)?>([\s\S]*?)</script>',source):
  if not script.strip():continue
  result=subprocess.run(['node','--check'],input=script,text=True,capture_output=True);syntax+=1
  if result.returncode:errors.append((str(f),result.stderr))
for f in root.rglob('*.css'):
 for ref in re.findall(r'url\([\s\'"]*([^\)\'"\s]+)',f.read_text()):
  if ref.startswith(('http','data:')):continue
  links+=1
  if not (f.parent/ref).is_file():errors.append((str(f.relative_to(root)),ref))
for f in root.rglob('*.js'):
 result=subprocess.run(['node','--check',str(f)],text=True,capture_output=True);syntax+=1
 if result.returncode:errors.append((str(f),result.stderr))
for f in root.rglob('*.json'):json.loads(f.read_text())
assert not errors,errors
print(f'PASS {len(list(root.rglob("*.html")))} HTML pages; {links} local links/assets; {syntax} script syntax checks; JSON parse checks; no duplicate HTML IDs')
