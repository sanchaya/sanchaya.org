from pathlib import Path
from html.parser import HTMLParser
from urllib.parse import urlsplit, unquote
root=Path('dist')
errors=set()
class Check(HTMLParser):
    def __init__(self, path):
        super().__init__()
        self.path=path
    def handle_starttag(self,tag,attrs):
        meta=dict(attrs)
        if meta.get('property')=='og:image': attrs=[('src',urlsplit(meta['content']).path)]
        for k,v in attrs:
            if not v or k not in ('src','href','action'): continue
            u=urlsplit(v)
            if u.scheme or u.netloc or not u.path.startswith('/'): continue
            p=root/unquote(u.path).lstrip('/')
            if not p.exists() and not (p/'index.html').exists(): errors.add((str(self.path.relative_to(root)),v))
pages=list(root.rglob('*.html'))
for p in pages:
    parser=Check(p);parser.feed(p.read_text())
for err in sorted(errors)[:35]: print(*err)
print(f'{len(pages)} pages checked; {len(errors)} missing internal paths')
if errors: raise SystemExit(1)
