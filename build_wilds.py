# MHDB Wilds API(wilds.mhdb.io)のJSONを画面用に変換する。使い方: python3 build_wilds.py <取得したJSONのフォルダ>
import sys,collections
from common import *
S=sys.argv[1].rstrip('/')+'/w_'
L=lambda n:load(S+n+'.json')
J={n:L(n) for n in 'items weapons armor charms decorations skills monsters missions locations'.split()}
EN={n:{x['id']:x for x in L(n+'_en')} for n in 'items weapons armor charms decorations monsters skills missions locations'.split()}
WE={}
CL=lambda s:re.sub(r'\s+','',s or '')
WK={'great-sword':'大剣','long-sword':'太刀','sword-shield':'片手剣','dual-blades':'双剣','hammer':'ハンマー','hunting-horn':'狩猟笛','lance':'ランス','gunlance':'ガンランス','switch-axe':'スラッシュアックス','charge-blade':'チャージアックス','insect-glaive':'操虫棍','light-bowgun':'ライトボウガン','heavy-bowgun':'ヘビィボウガン','bow':'弓'}
EL={'fire':'火','water':'水','thunder':'雷','ice':'氷','dragon':'龍','poison':'毒','paralysis':'麻痺','sleep':'睡眠','blastblight':'爆破','blast':'爆破'}
AK={'head':'頭防具','chest':'胴防具','arms':'腕防具','waist':'腰防具','legs':'脚防具'}
IK={}
for k,v in {'道具・調合素材':'curative potion pill drug meat powder bomb slinger-ammo capture-net trap whetstone binoculars camping-kit grill trap-tool smoke knife barrel poop fishing-rod nut question unknown mystery-material',
 '植物・虫':'seed plant honey bug mushroom sprout web cooking-mushroom cooking-garlic','弾・ビン':'ammo-basic ammo-special ammo-slug ammo-utility ammo-heavy phial','鉱石':'ore crystal','骨':'bone skull','鱗・皮':'hide scale','甲殻':'shell','牙・爪・角':'claw medulla','翼・尾':'tail wing','袋・体液':'extract','宝玉・逆鱗':'gem plate','特殊装具':'mantle',
 'チケット・コイン':'certificate coin voucher','強化の珠':'armor-sphere','鑑定品':'mystery-decoration mystery-artian','食材':'cooking-cheese cooking-shellfish cooking-egg fish egg'}.items():
    for x in v.split():IK[x]=k
USEK=set('potion pill drug curative meat powder bomb slinger-ammo capture-net trap whetstone binoculars camping-kit grill smoke knife fishing-rod ammo-basic ammo-special ammo-slug ammo-utility ammo-heavy phial mantle'.split())
CO=dict(white='White',gray='Gray',red='Red',rose='Pink',pink='Pink',orange='Orange',vermilion='Orange',yellow='Yellow',lemon='Yellow',brown='DarkBeige',ivory='LightBeige',green='Green',emerald='Green',sky='Cyan',blue='Blue',ultramarine='DarkBlue',purple='Violet')
CO.update({'blue-purple':'DarkPurple','dark-purple':'DarkPurple','moss-green':'DarkGreen','sage-green':'Lime'})
D=[]
# スキル。シリーズ/グループスキルは必要な装備数を持つ
SI={s['id']:i for i,s in enumerate(J['skills'])};NEED=collections.defaultdict(list)
for s in J['skills']:
    for r in s['ranks']:
        if r.get('setPiecesRequired'):NEED[s['id']].append(r['setPiecesRequired'])
miss=[s['name'] for s in J['skills'] if not skilltext(s['name'],'wilds')];print('要約なし',miss)
dump('wilds','skills',[{'n':s['name'],'l':len(s['ranks']),'t':skilltext(s['name'],'wilds') or 'まだ要約がありません'} for s in J['skills']])
def sks(l):
    a=[[SI[x['skill']['id']],x['level']] for x in l if x['skill'].get('kind') not in('set','group')]
    b=[[SI[x['skill']['id']],n] for x in l if x['skill'].get('kind') in('set','group') for n in sorted(set(NEED[x['skill']['id']]))]
    return a,b
def mats(l):
    o=collections.OrderedDict()
    for x in l:o['wilds-i%d'%x['item']['id']]=o.get('wilds-i%d'%x['item']['id'],0)+x['quantity']
    return [[k,v] for k,v in o.items()]
def rec(t,l,p=None):
    r={'t':t,'m':mats(l)}
    if p:r['p']=p
    return r
for x in J['items']:
    k=x['icon']['kind'];n=x['name'];kind='支給品' if n.startswith(('支給用','応急薬')) else IK[k]
    d={'id':'wilds-i%d'%x['id'],'n':n,'e':EN['items'].get(x['id'],{}).get('name') or n,'g':'i' if k in USEK else 'm','k':kind,'r':x['rarity'],'c':CO.get(x['icon']['color'],'Gray')}
    if x.get('value'):d['sell']=x['value']
    if x.get('carryLimit'):d['carry']=x['carryLimit']
    if n in IT:d['fx']=IT[n]
    R=[{'t':'調合','m':[['wilds-i%d'%i['id'],1] for i in r['inputs']],**({'y':r['amount']} if r['amount']>1 else {})} for r in x['recipes'] if r['inputs']]
    if R:d['R']=R
    D.append(d)
AM=dict(normal='通常弾',pierce='貫通弾',spread='散弾',tranq='捕獲用麻酔弾',flaming='火炎弾',sticky='徹甲榴弾',poison='毒弾',thunder='電撃弾',demon='鬼人弾',exhaust='減気弾',recover='回復弾',water='水冷弾',freeze='氷結弾',armor='硬化弾',paralysis='麻痺弾',dragon='滅龍弾',cluster='拡散弾',slicing='斬裂弾',sleep='睡眠弾',wyvern='竜撃弾')
CT={'power':'強撃ビン','close-range':'接撃ビン','pierce':'貫通ビン','paralysis':'麻痺ビン','exhaust':'減気ビン','blast':'爆破ビン','poison':'毒ビン','sleep':'睡眠ビン'}
PH={'impact':'榴弾ビン','element':'強属性ビン','power':'強撃ビン','dragon':'滅龍ビン','exhaust':'減気ビン','poison':'毒ビン','paralyze':'麻痺ビン'}
SH={'normal':'通常型','wide':'拡散型','long':'放射型'};order=list(WK)
for x in sorted(J['weapons'],key=lambda w:(order.index(w['kind']),w['id'])):
    c=x['crafting'];p=c['previous'] and 'wilds-w%d'%c['previous']['id'];R=[]
    if c['craftable'] and c['craftingMaterials']:R.append(rec('生産',c['craftingMaterials']))
    if p and c['upgradeMaterials']:R.append(rec('強化',c['upgradeMaterials'],p))
    d={'id':'wilds-w%d'%x['id'],'n':x['name'],'e':EN['weapons'].get(x['id'],{}).get('name') or x['name'],'g':'e','k':WK[x['kind']],'r':x['rarity'],'at':x['damage']['display'],'rw':x['damage']['raw'],'af':x['affinity']}
    if R:d['R']=R
    if p:d['p']=p
    if x.get('defenseBonus'):d['df']=x['defenseBonus']
    sp=x['specials']
    if sp:
        d['el']=[[EL[s.get('element') or s.get('status')],s['damage']['display']] for s in sp]
        if any(s.get('hidden') for s in sp):d['eh']=1
    if x.get('elderseal'):d['es']={'low':'小','average':'中','high':'大'}.get(x['elderseal'],x['elderseal'])
    if x['slots']:d['sl']=x['slots']
    a,b=sks(x['skills'])
    if a:d['sk']=a
    if b:d['bo']={'n':'武器のシリーズスキル','s':b}
    if x.get('sharpness'):d['sh']=sharp([x['sharpness'][q] for q in 'red orange yellow green blue white purple'.split()],[h*10 for h in x.get('handicraft') or []])
    ex={}
    if x.get('phial'):
        ph=x['phial'];ex['ビン']=PH[ph if isinstance(ph,str) else ph['kind']]+(f" {ph['damage']['display']}" if isinstance(ph,dict) and ph.get('damage') else '')
    if x.get('shell'):ex['砲撃']=SH[x['shell']]+f" Lv{x['shellLevel']}"
    if x.get('kinsectLevel'):ex['猟虫Lv']=x['kinsectLevel']
    if x.get('specialAmmo'):ex['特殊弾']={'adhesive':'吸着榴弾','wyvernblast':'起爆竜弾'}[x['specialAmmo']]
    if x.get('echoBubble'):ex['響玉']=x['echoBubble']['name']
    if x.get('echoWave'):ex['響周波']=re.sub('^響周波|[【】]','',x['echoWave']['name'])
    if x.get('series'):ex['派生']=x['series']['name']
    if ex:d['ex']=ex
    if x.get('coatings'):d['co']=[CT[q] for q in x['coatings']]
    if x.get('melody'):d['ml']=[[s['name'],''] for s in x['melody']['songs']]
    if x.get('ammo'):d['am']=[[f"{AM[a['kind']]} LV{a['level']}",a['capacity'],'速射' if a.get('rapid') else ''] for a in x['ammo']]
    D.append(d)
SETS=collections.defaultdict(list)
for x in J['armor']:SETS[x['armorSet']['id']].append('wilds-a%d'%x['id'])
for x in sorted(J['armor'],key=lambda a:(a['armorSet']['id'],list(AK).index(a['kind']))):
    a,b=sks(x['skills']);d={'id':'wilds-a%d'%x['id'],'n':x['name'],'e':EN['armor'].get(x['id'],{}).get('name') or x['name'],'g':'e','k':AK[x['kind']],'r':x['rarity'],'d':[x['defense']['base'],x['defense']['max']],'rs':[x['resistances'][q] for q in 'fire water thunder ice dragon'.split()],'st':[x['armorSet']['name'],{'low':'LR','high':'HR'}[x['rank']]]}
    if x['crafting'] and x['crafting']['materials']:d['R']=[rec('生産',x['crafting']['materials'])]
    if a:d['sk']=a
    if b:d['bo']={'n':x['armorSet']['name'],'s':b}
    if x['slots']:d['sl']=x['slots']
    if len(SETS[x['armorSet']['id']])>1:d['sp']=SETS[x['armorSet']['id']]
    D.append(d)
for x in J['charms']:
    en=EN['charms'].get(x['id'],{}).get('ranks',[]);prev=None
    for i,r in enumerate(x['ranks']):
        id='wilds-c%d-%d'%(x['id'],r['level']);d={'id':id,'n':r['name'],'e':en[i]['name'] if i<len(en) else r['name'],'g':'e','k':'護石','r':r['rarity'],'sk':sks(r['skills'])[0]}
        c=r['crafting']
        if c and c['materials']:d['R']=[rec('強化' if prev else '生産',c['materials'],prev)]
        if prev:d['p']=prev
        prev=id;D.append(d)
for x in J['decorations']:
    D.append({'id':'wilds-d%d'%x['id'],'n':x['name'],'e':EN['decorations'].get(x['id'],{}).get('name') or x['name'],'g':'e','k':'装飾品','r':x['rarity'],'c':CO.get(x['icon']['color'],'Gray'),'js':x['slot'],'jk':'武器用' if x['kind']=='weapon' else '防具用','sk':sks(x['skills'])[0],'sell':x.get('value')})
D=merge(D);dump('wilds','items',D);IDS={d['id'] for d in D}
# モンスター
CK={'target-reward':'クエスト報酬','carve':'剥ぎ取り','broken-part':'部位破壊','carve-rotten':'剥ぎ取り(腐敗)','wound-destroyed':'傷口破壊','tempered-wound-destroyed':'歴戦の傷口破壊','carve-severed':'剥ぎ取り(切断部位)','carve-rotten-severed':'剥ぎ取り(腐敗した切断部位)','carve-crystallized':'剥ぎ取り(結晶化)','broken-fragment':'部位の破片'}
PT={'head':'頭部','right-front-leg':'右前脚','left-front-leg':'左前脚','tail':'尻尾','hide':'毛皮','back':'背中','left-wing':'左翼','right-wing':'右翼','left-nail':'左爪','right-nail':'右爪','right-hind-leg':'右後脚','left-hind-leg':'左後脚','tail-hair':'尾の毛','left-leg':'左脚','right-leg':'右脚','frozen-bigcore-after':'氷の大きな核','tail-tip':'尻尾の先','head-hide':'頭部の毛皮','left-wing-arm-hide':'左翼脚の皮','right-wing-arm-hide':'右翼脚の皮','petal':'花弁','left-wing-blade':'左翼の刃','right-wing-blade':'右翼の刃','left-front-arm':'左前腕','right-front-arm':'右前腕','mouth':'口','frozen-core-waist':'腰の氷の核','antennae':'触角','stomach':'腹部','dorsal-fin':'背ビレ','front-legs':'前脚','periscope':'潜望器官','chest':'胸部','left-wing-legs':'左翼脚','right-wing-legs':'右翼脚'}
RK={'low':'LR','high':'HR'};MI={m['id']:i for i,m in enumerate(J['monsters'])};SRC=collections.defaultdict(lambda:{'m':[],'q':[]});MO=[]
E5=['fire','water','thunder','ice','dragon']
for i,m in enumerate(J['monsters']):
    w=[0]*5
    for z in m['weaknesses']:
        if z['kind']=='element' and not z.get('condition'):w[E5.index(z['element'])]=max(w[E5.index(z['element'])],z['level'])
    MO.append({'n':m['name'],'w':w if any(w) else None,'h':[{'l':l['name'],'s':[],'m':[],'r':[]} for l in m['locations']]})
    for r in m['rewards']:
        for c in r['conditions']:
            t=[i,RK[c['rank']],CK[c['kind']]+(f"({PT[c['part']]})" if c.get('part') else ''),c['quantity'],c['chance']];a=SRC['wilds-i%d'%r['item']['id']]['m']
            if t not in a:a.append(t)
dump('wilds','monsters',MO)
QC={'optional':'フリー','assignment':'任務','main':'メイン','side':'サイド','extra':'追加'};QT={'hunt':'狩猟','kill':'討伐','capture':'捕獲','repel':'撃退','boss-rush':'連続狩猟','arena':'闘技'}
def ro(o):
    # 達成条件のモンスター。target は1体のことも複数のこともある
    t=o.get('target') or o.get('targets') or [];t=t if isinstance(t,list) else [t];c=collections.Counter()
    for x in t:
        if x.get('monster'):c[MI.get(x['monster']['id'])]+=x.get('count') or 1
        for y in x.get('monsters') or []:c[MI.get(y['id'])]+=1
    return [[a,1 if o['kind']=='repel' else b] for a,b in c.items() if a is not None]
Q=[];QE=[]
for q in sorted(J['missions'],key=lambda q:(q.get('level') or 99,q['id'])):
    o=q['objective']
    if not o:continue
    lv=q.get('level');ch=(q.get('chapter') or {}).get('major') or 0
    rank='HR' if (lv or 0)>=4 or ch>=4 else 'LR'
    Q.append({'n':CL(q['title']),'c':QC[q['kind']],'r':rank,'s':lv or 0,'l':(o.get('location') or {}).get('name') or '不明','t':QT[o['kind']],'m':ro(o)})
    if ch and not lv:Q[-1]['ch']=ch
    QE.append((EN['missions'].get(q['id']) or {}).get('title') or CL(q['title']))
    agg=collections.OrderedDict()
    for r in (q.get('rewards') or {}).get('items') or []:
        agg.setdefault((r['item']['id'],r['amount'],r['chance']),1)
    for (i,a,p) in agg:SRC['wilds-i%d'%i]['q'].append([len(Q)-1,a,p])
dump('wilds','quests',Q)
dump('wilds','sources',[{'id':k,**{a:b for a,b in v.items() if b}} for k,v in SRC.items() if k in IDS])
F=[]
for l in J['locations']:
    c=collections.defaultdict(list);f=collections.defaultdict(set)
    for x in l['camps']:c[str(x['zone'])].append(re.sub(r'^エリア\S+\s*','',x['name']));f[str(x['zone'])].add(x['floor'])
    F.append({'n':l['name'],'k':'wilds%d'%l['id'],'a':list(range(1,l['zoneCount']+1)) if l['zoneCount']>4 else [],'c':{k:'、'.join(v) for k,v in c.items()},'fl':{},'nf':0})
dump('wilds','fields',F)
for l in J['locations']:WE[l['name']]=(EN['locations'].get(l['id']) or {}).get('name')
for x in J['armor']:WE[x['armorSet']['name']]=((EN['armor'].get(x['id']) or {}).get('armorSet') or {}).get('name')
en=lambda k:[(EN[k].get(x['id']) or x)['name'] for x in J[k]]
dumpen('wilds',en('monsters'),en('skills'),QE,WE)
print(len(D),len(MO),len(Q),'モンスターのないクエスト',sum(not q['m'] for q in Q),collections.Counter(q['l'] for q in Q),'鑑定外の材料',{m[0] for d in D for r in d.get('R',[]) for m in r['m']}-IDS)
