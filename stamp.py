"""index.html の app.css と app.js のURLに、中身から作った版の印を付ける: python3 stamp.py
古いCSSやデータがブラウザに残ると、画面が崩れるため。app.css、app.js、data を変えたら、公開の前に実行する。"""
import hashlib,pathlib,re
R=pathlib.Path(__file__).parent
h=hashlib.sha256()
for f in [R/'app.css',R/'app.js',*sorted((R/'data').rglob('*.json'))]:h.update(f.read_bytes())
v=h.hexdigest()[:8]
p=R/'index.html';s=p.read_text(encoding='utf-8')
s,n=re.subn(r'((?:href|src)="app\.(?:css|js))(?:\?v=\w+)?"',rf'\1?v={v}"',s)
assert n==2,n
p.write_text(s,encoding='utf-8');print(v)
