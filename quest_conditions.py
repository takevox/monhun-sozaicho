"""Capcom公式イベントクエスト表のHTMLから、クエスト名と受注条件(HR/MR)だけを取り出す: python3 -I quest_conditions.py a.html b.html > quest_conditions.json"""
import re,html,sys,json,collections as C
o=C.defaultdict(C.Counter)
for f in sys.argv[1:]:
    t=open(f,encoding='utf-8',errors='ignore').read();t=re.sub(r'(?s)<!--.*?-->|<(script|style).*?</\1>','',t);t=html.unescape(re.sub(r'<[^>]+>','\n',t));L=[x.strip() for x in t.split('\n') if x.strip()]
    n=None
    for i,x in enumerate(L):
        if re.fullmatch(r'[MＭ]?★\s*\d+',x) and i+1<len(L):n=L[i+1]
        m=re.fullmatch(r'(HR|MR)\s*(\d+)\s*以上',x)
        if m and n and L[i-1].startswith('受注'):o[n][m[1]+m[2]]+=1
print(json.dumps({k:v.most_common(1)[0][0] for k,v in o.items()},ensure_ascii=False,indent=0))
print({k:dict(v) for k,v in o.items() if len(v)>1},file=sys.stderr)
