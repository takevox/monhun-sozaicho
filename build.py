"""MHWorldData (MIT) の source_data から画面用の JSON を作る: python3 build.py <source_data> """
import csv,json,re,sys,unicodedata,collections as C
from pathlib import Path
from effects import SKILL,ITEM,TOOL
S=Path(sys.argv[1]); O=Path(__file__).parent/'data'; miss=C.Counter()
R=lambda p:list(csv.DictReader(open(S/(p+'.csv'),encoding='utf-8-sig')))
def I(x):
    try:return int(x)
    except:return 0
clean=lambda s:re.sub(r'\s+',' ',s).strip()
FIX={'Fatalis Shard':'黒龍の厚鱗','Fatalis Pectus':'黒龍の重胸殻','Fatalis Hardhorn':'黒龍の剛角','Fatalis Evil Eye':'黒龍の邪眼','Fatalis Blade':'ミラブレイド','Black Fatalis Blade':'ブラックミラブレイド','Fatalis':'ミラボレアス','Anteka':'ガウシカ',
'Caverns of El Dorado':'地脈の黄金郷','Special Arena':'特殊闘技場','Hoarfrost Reach':'渡りの凍て地','Origin Isle':'淵源の孤島','Guiding Lands':'導きの地','Secluded Valley':'幽境の谷','Castle Schrade':'シュレイド城'}
for a,b in {'Attack':'攻撃','Windproof':'防風',"Master's":'達人','Evasion':'回避','Handicraft':'匠','Earplugs':'耳栓','Grit':'底力'}.items(): FIX[a+' Charm V']=b+'の護石Ⅴ'
for a,b in {'Exploiter':'痛撃','Unscathed':'無傷','Critical':'超心'}.items(): FIX[a+' Charm III']=b+'の護石Ⅲ'
_J=json.loads((Path(__file__).parent/'names_ja.json').read_text(encoding='utf-8'));FIX.update(_J['names']);QFIX=_J['quests'];EN=dict(m=[],s=[],q=[],w={}) # 元データにない日本語名と、英語表記
def names(p,key=lambda r:r['name_en']): return {key(r):clean(r['name_ja']) for r in R(p) if r.get('name_ja')}
def put(f,rows):
    (O/f).write_text('[\n'+',\n'.join(json.dumps(r,ensure_ascii=False,separators=(',',':')) for r in rows)+'\n]\n',encoding='utf-8')
out=[];byname={};
def add(id,en,ja,g,k,r,**kw):
    ja=ja or FIX.get(en) or FIX.get(clean(en)); d=dict(id=id,n=ja or clean(en),e=clean(en),g=g,k=k,r=I(r))
    if not ja:d['x']=1
    d.update({a:b for a,b in kw.items() if b not in(None,'',[],{})}); out.append(d); return d
RC={}
def mats(r):
    m=[]
    for i in range(1,5):
        n=r.get(f'item{i}_name')
        if n:
            if n in item: m.append([item[n],I(r[f'item{i}_qty'])])
            else: miss['item '+n]+=1
    return m
# skills
st=names('skills/skill_base_translations'); mx=C.Counter()
for r in R('skills/skill_levels'): mx[r['base_name_en']]=max(mx[r['base_name_en']],I(r['level']))
sid={};skills=[]
for i,r in enumerate(R('skills/skill_base')):
    en=r['name_en'];sid[en]=i;ja=st.get(en) or FIX.get(en);t=SKILL.get(en);EN['s'].append(en)
    if not t and en.endswith(' Secret'): t=f'「{(ja or en).split("・")[0]}」のスキルLv上限を引き上げる'
    if not t: t='開催中の季節イベントで、特別報酬が出やすくなる'
    skills.append(dict(n=ja or en,l=mx[en],t=t))
def sk(r,n=2):
    o=[]
    for i in range(1,n+1):
        s=r.get(f'skill{i}_name')
        if s:
            if s in sid:o.append([sid[s],I(r[f'skill{i}_level'])])
            else:miss['skill '+s]+=1
    return o
slots=lambda r:[x for x in(I(r.get(f'slot_{i}')) for i in(1,2,3)) if x]
# items
T=names('items/item_base_translations'); item={}
G={}
for k,v in {'鉱石':'Ore CharmOre','龍脈石':'Streamstone','骨':'Bone','鱗・皮':'Scale Hide Webbing Husk','甲殻':'Carapace Body','牙・爪・角':'Fang Jaw','翼・尾':'Wing Tail','袋・体液':'Sac Liquid','宝玉・逆鱗':'Gem Plate Mantle','チケット・コイン':'Voucher Vocuher Coin','植物・虫':'Herb Seed Mushroom Bug','強化の珠':'Sphere'}.items():
    for x in v.split():G[x]=k
for r in R('items/item_base'):
    c,s=r['category'],r['subcategory']
    if c=='hidden':continue
    if c=='item': g,k='i','道具・調合素材'
    elif c=='ammo': g,k='i','弾・ビン'
    elif s=='supply': g,k='i','支給品'
    else:
        g='m';k={'trade':'換金・交易品','appraisal':'鑑定品'}.get(s) or G.get(r['icon_name'],'その他の素材')
    item[r['name_en']]='i'+r['id']
    add('i'+r['id'],r['name_en'],T.get(r['name_en']),g,k,r['rarity'],buy=I(r['buy_price']),sell=I(r['sell_price']),carry=I(r['carry_limit']),pt=I(r['points']),c=r['icon_color'],fx=ITEM.get(r['name_en']))
idx={d['id']:d for d in out}
for r in R('items/item_combination_list'):
    if r['result'] not in item: miss['comb '+r['result']]+=1;continue
    d=idx[item[r['result']]]; m=C.Counter()
    for a in('first','second'):
        if r[a]:
            if r[a] in item:m[item[r[a]]]+=1
            else:miss['comb '+r[a]]+=1
    d.setdefault('R',[]).append(dict(t='調合',m=[[a,b] for a,b in m.items()],y=I(r['quantity'])))
# weapons
T={(r['name_en'],r['weapon_type']):clean(r['name_ja']) for r in R('weapons/weapon_base_translations')}
W={'great-sword':('大剣',4.8),'long-sword':('太刀',3.3),'sword-and-shield':('片手剣',1.4),'dual-blades':('双剣',1.4),'hammer':('ハンマー',5.2),'hunting-horn':('狩猟笛',4.2),'lance':('ランス',2.3),'gunlance':('ガンランス',2.3),'switch-axe':('スラッシュアックス',3.5),'charge-blade':('チャージアックス',3.6),'insect-glaive':('操虫棍',3.1),'light-bowgun':('ライトボウガン',1.3),'heavy-bowgun':('ヘビィボウガン',1.5),'bow':('弓',1.2)}
EL=dict(Fire='火',Water='水',Thunder='雷',Ice='氷',Dragon='龍',Poison='毒',Paralysis='麻痺',Sleep='睡眠',Blast='爆破')
craft=C.defaultdict(list)
for r in R('weapons/weapon_craft'):craft[r['base_name_en'],r['weapon_type']].append(r)
sharp={(r['base_name_en'],r['weapon_type']):r for r in R('weapons/weapon_sharpness')}
ammo={r['key']:r for r in R('weapons/weapon_ammo')}; bow={r['base_name_en']:r for r in R('weapons/weapon_bow_ext')}
mt={r['name_en']:clean(r['name_ja'] or r['name_en']) for r in R('weapons/weapon_melody_base_translations')}
mel=C.defaultdict(list)
for r in R('weapons/weapon_melody_notes'):mel[r['base_name_en']].append(r['notes'])
AM=dict(normal='通常弾',pierce='貫通弾',spread='散弾',sticky='徹甲榴弾',cluster='拡散弾',recover='回復弾',poison='毒弾',paralysis='麻痺弾',sleep='睡眠弾',exhaust='減気弾',flaming='火炎弾',water='水冷弾',freeze='氷結弾',thunder='電撃弾',dragon='滅龍弾',slicing='斬裂弾',wyvern='竜撃弾',demon='鬼人弾',armor='硬化弾',tranq='捕獲用麻酔弾')
RL=dict(slow='遅い',normal='普通',fast='速い')
B=dict(sever='切断強化',blunt='打撃強化',element='属性強化',speed='スピード強化',spirit_strength='気力・力強化',health='回復強化【体力】',stamina='回復強化【スタミナ】',stamina_health='回復強化【体力・スタミナ】')
PH={'power':'強撃','impact':'榴弾','power element':'強属性','exhaust':'減気','poison':'毒','paralysis':'麻痺','dragon':'滅龍'}
wb=R('weapons/weapon_base'); wid={(r['name_en'],r['weapon_type']):'w'+r['id'] for r in wb}
for r in wb:
    key=(r['name_en'],r['weapon_type']);w,mul=W[r['weapon_type']];rec=[]
    par=wid.get((r['previous_en'],r['weapon_type'])) if r['previous_en'] else None
    if r['previous_en'] and not par:miss['parent '+r['previous_en']]+=1
    for c in craft.get(key,[]):
        o=dict(t='生産' if c['type']=='Create' else '強化',m=mats(c))
        if c['type']!='Create' and par:o['p']=par
        rec.append(o)
    s=sharp.get(key);sh=None
    if s:sh=[I(s[k]) for k in 'red orange yellow green blue white purple'.split()]+[1 if s['maxed'].upper()=='TRUE' else 0]
    el=[[EL[r[f'element{i}']],I(r[f'element{i}_attack'])] for i in(1,2) if r[f'element{i}']]
    ex={}
    if r['phial']:ex['ビン']=PH[r['phial']]+'ビン'+(f" {r['phial_power']}" if I(r['phial_power']) else '')
    if r['shelling']:ex['砲撃']=dict(normal='通常型',wide='拡散型',long='放射型')[r['shelling']]+' Lv'+r['shelling_level']
    if r['kinsect_bonus']:ex['猟虫ボーナス']=B[r['kinsect_bonus']]
    am=None
    if r['ammo_config'] in ammo:
        a=ammo[r['ammo_config']];am=[]
        ex['ブレ']=['なし','左右・小','左右・大','右・小','右・大'][0] if a['deviation']=='0' else 'レベル '+a['deviation']
        for k in a:
            if k.endswith('_clip') and I(a[k]):
                b=k[:-5];z=re.match(r'([a-z]+)(\d?)',b)
                rec_=a.get(b+'_recoil') or ''
                am.append([(f'LV{z[2]} ' if z[2] else '')+AM[z[1]],I(a[k]),'速射' if a.get(b+'_rapid')=='TRUE' else ('オート' if rec_=='-1' else ''),'' if rec_=='-1' else rec_,RL.get(a.get(b+'_reload'),'')])
    co=None
    if r['weapon_type']=='bow' and r['name_en'] in bow:
        co=[j for k,j in dict(close='接撃',power='強撃',paralysis='麻痺',poison='毒',sleep='睡眠',blast='爆破').items() if bow[r['name_en']][k]=='TRUE']
    ml=None
    if r['notes']:ml=[[mt.get(k,k),n[0]] for k,v in mel.items() if (n:=[x for x in v if set(x)<=set(r['notes'])])]
    wsk=[[sid[r['skill']],1]] if r['skill'] in sid else None
    cat={'Kulve':'マム・タロト鑑定武器','Safi':'覚醒武器'}.get(r['category'])
    add(wid[key],r['name_en'],T.get(key),'e',w,r['rarity'],p=par,R=rec,at=I(r['attack']),rw=round(I(r['attack'])/mul),af=I(r['affinity']),df=I(r['defense']),el=el,eh=1 if r['element_hidden']=='TRUE' else None,es=dict(low='小',average='中',high='大').get(r['elderseal']),sl=slots(r),sh=sh,ex=ex,am=am,co=co,ml=ml,sk=wsk,cat=cat)
# armor
T=names('armors/armor_base_translations');acr={r['base_name_en']:r for r in R('armors/armor_craft_ext')};ask={r['base_name_en']:r for r in R('armors/armor_skills_ext')}
SN=names('armors/armorset_base_translations');BN=names('armors/armorset_bonus_base_translations');bon={}
for r in R('armors/armorset_bonus_base'):
    bon[r['name_en']]=dict(n=BN.get(r['name_en']) or FIX.get(r['name_en'],r['name_en']),s=[[sid[r[f'skill{i}_name']],I(r[f'skill{i}_required'])] for i in(1,2) if r.get(f'skill{i}_name') in sid])
ids={r['name_en']:'a'+r['id'] for r in R('armors/armor_base')};pc={}
for r in R('armors/armorset_base'):
    ps=[r[k] for k in('head','chest','arms','waist','legs') if r[k]]
    for p in ps:
        if p not in ids:miss['set piece '+p]+=1
        pc[p]=(SN.get(r['name_en']) or FIX.get(r['name_en'],r['name_en']),r['rank'],bon.get(r['bonus']),[ids[q] for q in ps if q in ids])
        if r['bonus'] and r['bonus'] not in bon:miss['bonus '+r['bonus']]+=1
for r in R('armors/armor_base'):
    n=r['name_en'];s=pc.get(n);c=acr.get(n)
    m=mats(c) if c else []
    add('a'+r['id'],n,T.get(n),'e',dict(head='頭防具',chest='胴防具',arms='腕防具',waist='腰防具',legs='脚防具')[r['type']],r['rarity'],R=[dict(t='生産',m=m)] if m else None,d=[I(r['defense_base']),I(r['defense_max']),I(r['defense_augment_max'])],rs=[I(r['defense_'+e]) for e in('fire','water','thunder','ice','dragon')],sl=slots(r),sk=sk(ask.get(n,{})),st=[s[0],s[1]] if s else None,bo=s[2] if s else None,sp=s[3] if s and len(s[3])>1 else None,gd={'male':'男性専用','female':'女性専用'}.get(r['gender']))
# charms
T=names('charms/charm_base_translations');cc=C.defaultdict(list);b=R('charms/charm_base');ids={r['name_en']:'c'+r['id'] for r in b}
for r in R('charms/charm_craft'):cc[r['base_name_en']].append(r)
for r in b:
    p=ids.get(r['previous_en']);rec=[]
    for c in cc[r['name_en']]:
        o=dict(t='生産' if c['type']=='Create' else '強化',m=mats(c))
        if c['type']!='Create' and p:o['p']=p
        rec.append(o)
    add(ids[r['name_en']],r['name_en'],T.get(r['name_en']),'e','護石',r['rarity'],p=p,R=rec,sk=sk(r))
T=names('decorations/decoration_base_translations')
for r in R('decorations/decoration_base'):
    add('d'+r['id'],r['name_en'],T.get(r['name_en']),'e','装飾品',r['rarity'],js=I(r['slot']),sk=sk(r),c=r['icon_color'])
T=names('weapons/kinsect_base_translations');b=R('weapons/kinsect_base');ids={r['name_en']:'k'+r['id'] for r in b};kc={r['base_name_en']:r for r in R('weapons/kinsect_craft_ext')}
for r in b:
    p=ids.get(r['previous_en']);c=kc.get(r['name_en']);rec=None
    if c:
        rec=dict(t='強化' if p else '生産',m=mats(c))
        if p:rec['p']=p
    add(ids[r['name_en']],r['name_en'],T.get(r['name_en']),'e','猟虫',r['rarity'],p=p,R=[rec] if rec else None,ks=[dict(Sever='切断',Blunt='打撃').get(r['attack_type'],r['attack_type']),EL.get(r['dust_effect'],'回復' if r['dust_effect']=='Heal' else r['dust_effect']),I(r['power']),I(r['speed']),I(r['heal'])])
T=names('tools/tool_base_translations')
for r in R('tools/tool_base'):
    add('t'+r['id'],r['name_en'],T.get(r['name_en']),'e','特殊装具',0,tl=[I(r['duration']),I(r['recharge'])],sl=slots(r),fx=TOOL[r['name_en'].split()[0]])
put('skills.json',skills)
# monsters
T=names('monsters/monster_base_translations');mw={r['name_en']:r for r in R('monsters/monster_weaknesses') if r['form']=='normal'};hab=C.defaultdict(list)
L=names('locations/location_base');loc=lambda n:L.get(n) or FIX.get(n,n)

def areas(x):
    o=[];x=(x or '').replace('～','~')
    for p in x.split(','):
        n=[int(a) for a in re.findall(r'\d+',p)]
        if len(n)==2:o+=range(min(n),max(n)+1)
        else:o+=n
    return sorted(set(o)),bool(re.search(r'\d~(,|$)',x))
for r in R('monsters/monster_habitats'):
    a=[areas(r[k]) for k in('start_area','move_area','rest_area')]
    hab[r['base_name_en']].append(dict(l=loc(r['map_en']),s=a[0][0],m=a[1][0],r=a[2][0],**({'u':1} if a[1][1] else {})))
mid={};ms=[]
for i,r in enumerate(R('monsters/monster_base')):
    n=r['name_en'];mid[n]=i;w=mw.get(n);EN['m'].append(n)
    ms.append(dict(n=T.get(n) or FIX.get(n,n),s=1 if r['size']=='small' else 0,w=[I(w[e]) for e in('fire','water','thunder','ice','dragon')] if w else None,h=hab[n]))
put('monsters.json',ms)
CN={'Track':'痕跡採取','Body Carve':'本体剥ぎ取り','Carve / Capture':'剥ぎ取り・捕獲','Tail Carve':'尻尾剥ぎ取り','Shiny Drop':'落とし物','Palico Bonus':'オトモの落っことし','Plunderblade':'オトモのぶんどり','Bandit Mantle':'追い剥ぎの装衣','Hunt (Bronze)':'狩猟報酬','Investigation (Silver)':'調査報酬・銀枠','Investigation (Gold)':'調査報酬・金枠','Investigation (Purple)':'調査報酬・紫枠','Guiding Lands (Low)':'導きの地・低レベル','Guiding Lands (Mid)':'導きの地・中レベル','Guiding Lands (High)':'導きの地・高レベル','Guiding Lands (Tempered)':'導きの地・歴戦','Siege Progress':'調査進行報酬','Siege Reward (Fury)':'激昂時の報酬','Back Mining':'背中の採掘','Head Shell Carve':'頭殻の剥ぎ取り','Horn Carve':'角の剥ぎ取り','Gold Plating Carved':'金箔部位の剥ぎ取り','Red Crystal Mining / Shiny':'赤い結晶の採掘・落とし物','Appraisal (Bronze)':'鑑定・銅','Appraisal (Silver)':'鑑定・銀','Appraisal (Gold)':'鑑定・金','Appraisal (Blue)':'鑑定・青'}
PT={'Head':'頭','Horn':'角','Horns':'角','Beak':'くちばし','Antennae':'触角','Neck Pouch':'喉袋','1 Horn':'片角','Jaw':'顎','Body':'胴','Wings':'翼','Left Wing':'左翼','Right Wing':'右翼','Left Wing Mantle':'左翼の外殻','Right Wing Mantle':'右翼の外殻','Back':'背中','Fin':'ヒレ','Claws':'爪','Forearms':'腕','Forelegs':'前脚','Left Foreleg':'左前脚','Right Foreleg':'右前脚','Belly':'腹','Chest':'胸','Chest Shell':'胸殻','Hindlegs':'後脚','Left Hindleg':'左後脚','Right Hindleg':'右後脚','Left Leg Mantle':'左脚の外殻','Right Leg Mantle':'右脚の外殻','Legs':'脚','Tail':'尻尾'}
def cond(c):
    if c in CN:return CN[c]
    return '部位破壊・'+PT[c.split(' ',1)[1]]
src=C.defaultdict(lambda:dict(l=[],m=[],q=[]))
def ref(n):
    if n in item:return src[item[n]]
    miss['src '+n]+=1;return dict(l=[],m=[],q=[])
for r in R('locations/location_items'):ref(r['item'])['l'].append([loc(r['base_name_en']),r['area'],r['rank'],I(r['stack']),I(r['percentage']),I(r['nodes'])])
for r in R('monsters/monster_rewards'):ref(r['item_en'])['m'].append([mid[r['base_name_en']],r['rank'],cond(r['condition_en']),I(r['stack']),I(r['percentage'])])
qt={r['id']:clean(r['name_ja']) for r in R('quests/quest_base_translations')};tg=C.defaultdict(list)
for r in R('quests/quest_monsters'):
    if r['is_objective'].upper()=='TRUE':
        if r['monster_en'] in mid:tg[r['base_id']].append([mid[r['monster_en']],I(r['quantity'])])
        else:miss['qm '+r['monster_en']]+=1
NK=lambda x:re.sub(r'[\s・、。!?~〜「」]','',unicodedata.normalize('NFKC',x))
QC={NK(k):v for k,v in json.loads((Path(__file__).parent/'quest_conditions.json').read_text(encoding='utf-8')).items()};qhit=set()
qid={};qs=[]
for i,r in enumerate(R('quests/quest_base')):
    qid[r['id']]=i;ja=qt.get(r['id']) or QFIX.get(r['name_en']);EN['q'].append(r['name_en'])
    qs.append(dict(n=ja or r['name_en'],c=dict(assigned='任務',optional='フリー',event='イベント',special='特別任務',arena='闘技場',challenge='チャレンジ').get(r['category'],r['category']),r=r['rank'],s=I(r['stars']),l=loc(r['location_en']),**({'u':QC[NK(ja)]} if ja and NK(ja) in QC else {}),t=dict(hunt='狩猟',capture='捕獲',deliver='納品',assignment='特殊')[r['quest_type']],m=tg[r['id']]))
put('quests.json',qs)
for r in R('quests/quest_rewards'):ref(r['item_en'])['q'].append([qid[r['base_id']],I(r['stack']),I(r['percentage'])])
# フィールド。どの番号がどの階層にあるか(事実のみ)。1が最下層。複数階にまたがるエリアは両方に入れる。確認元: gamewith.net の各フィールドの記事
RG=lambda *a:[x for p in a for x in (range(p[0],p[1]+1) if isinstance(p,tuple) else [p])]
LV={'Ancient Forest':{1:RG((1,12)),2:[13,14,15],3:[16,17]},'Wildspire Waste':{1:[11,13,14,15],2:RG((1,12)),3:[5,7]},"Elder's Recess":{1:RG((5,16)),2:[1,2,3,4]},'Hoarfrost Reach':{1:RG((8,12)),2:RG((1,7),13,14,15)}}
FL={f:{a:[n for n in v if a in v[n]] for a in sorted({x for l in v.values() for x in l})} for f,v in LV.items()}
NF={'Ancient Forest':3,'Wildspire Waste':3,'Coral Highlands':3,'Rotten Vale':3,"Elder's Recess":2,'Hoarfrost Reach':2}
CP={'Southwest':'南西','Northwest':'北西','Northeast':'北東','Central':'中央','Eastern':'東','Southern':'南','Southeast':'南東','Ancient Forest':'古代樹'}
AR=C.defaultdict(set);cp=C.defaultdict(dict)
for r in R('locations/location_items'):
    if r['area'].isdigit():AR[r['base_name_en']].add(int(r['area']))
for r in R('monsters/monster_habitats'):
    for k in('start_area','move_area','rest_area'):AR[r['map_en']]|=set(areas(r[k])[0])
for r in R('locations/location_camps'):
    AR[r['base_name_en']].add(int(r['area']));cp[r['base_name_en']][r['area']]=CP[r['name_en'][:-5]]+'キャンプ'
AR['Hoarfrost Reach']=set(range(1,17))
put('fields.json',[dict(n=loc(r['name_en']),k=r['id'],a=sorted(AR[r['name_en']]),c=cp[r['name_en']],fl=FL.get(r['name_en'],{}),nf=NF.get(r['name_en'],0)) for r in R('locations/location_base')])
# 解放条件: 条件付きクエストでしか手に入らない素材は、その中で最も低い条件。装備は必要素材と派生元のうち最も高い条件(導出値)
UK=lambda u:(u[0]=='M',int(u[2:])) if u else (False,0)
memo={}
def unlock(id):
    if id in memo:return memo[id]
    memo[id]=None;d=idx[id];u=None
    if id[0]=='i':
        s=src.get(id)
        # 通常の狩猟でも手に入るのに、元データに入手先が欠けている素材は除く
        if d['n'] in('大龍光石','シャムオスの厚鱗','傷痕の紫甲殻','キレアジのヒレ','キレアジの上ヒレ','大サシミウロコ','真鎧玉','大きな龍脈炭','特大龍脈炭','銀の錬金チケット','金の錬金チケット','天の錬金チケット'):s=None
        if s and s['q'] and not s['l'] and not s['m'] and not d.get('R'):
            q=[qs[x[0]].get('u') for x in s['q']]
            if all(q):u=min(q,key=UK)
    elif d.get('R'):
        u=min((max([unlock(m[0]) for m in r['m']]+[unlock(r['p']) if 'p' in r else None],key=UK) for r in d['R']),key=UK)
    memo[id]=u;return u
idx={d['id']:d for d in out}
for d in out:
    if u:=unlock(d['id']):d['u']=u
    st=(d.get('st') or [0,None])[1]
    # G級(マスターランク): 防具はシリーズのランク、ほかはレア度9以上
    if st=='MR' or (st is None and d['r']>=9):d['mr']=1
# 「煙復の護石」は環境の護石の古い名前。同じ護石が Survival Charm として二重に入っているので1件にする
for i,a in enumerate(('c306','c307','c308')):
    d=idx[f'c{97+i}'];d['n']='環境の護石'+'ⅠⅡⅢ'[i];d['e']='Survival Charm '+'I'*(i+1);d['al']=[a]
out=[d for d in out if d['id'] not in('c306','c307','c308')]
put('items.json',out)
for r in R('locations/location_base'):EN['w'][loc(r['name_en'])]=r['name_en']
for r in R('armors/armorset_base'):EN['w'][SN.get(r['name_en']) or FIX.get(r['name_en'],r['name_en'])]=r['name_en']
for n,b in bon.items():EN['w'][b['n']]=n
(O/'en.json').write_text(json.dumps({**EN,'w':{a:b for a,b in EN['w'].items() if a!=b}},ensure_ascii=False,separators=(',',':')),encoding='utf-8')
hit={NK(q['n']) for q in qs if 'u' in q};print('quest cond',len(hit),'/',len(QC),'unmatched',[k for k in QC if k not in hit]);print('unlock',C.Counter(d.get('u') for d in out))
put('sources.json',[dict(id=k,**{a:b for a,b in v.items() if b}) for k,v in src.items()])
print(C.Counter((d['g'],d['k']) for d in out));print('no-ja',sum('x' in d for d in out),'miss',dict(miss))
print('skill text fallback',[s['n'] for s in skills if '季節' in s['t']])
