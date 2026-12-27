# mhrice が公開しているゲームデータのJSONを画面用に変換する。使い方: python3 build_rise.py <軽量化した r.pkl> <rise_dlc.json(DLCの配布先と重ね着の生産素材)>
import sys,pickle,collections,math
from common import *
d=pickle.load(open(sys.argv[1],'rb'))
CL=lambda s:re.sub(r'<[^>]+>|\r|\n','',s or '').replace('\u3000',' ').strip()
def msgs(*ks):
    o={}
    for k in ks:
        for e in d[k]['e']:
            if e[2] and 'Rejected' not in e[2]:o[e[0]]=(CL(e[2]),CL(e[3]) if e[3] and 'Rejected' not in e[3] else '')
    return o
GU={e[1]:CL(e[2]) for k in d if isinstance(d[k],dict) and 'e' in d[k] for e in d[k]['e'] if e[2]}
val=lambda x:next(iter(x.values())) if isinstance(x,dict) else None
P=lambda k:d[k]['param']
RKN={'Low':'LR','High':'HR','Master':'MR','Village':'LR'}
CO={1:'Gray',2:'White',3:'Pink',4:'Green',5:'Yellow',6:'Violet',7:'Blue',8:'Green',9:'Red',10:'Cyan',11:'Orange',12:'Gold',13:'DarkBeige',51:'Gold',0:'Gray'}
D=[]
# ── アイテム
IN=msgs('items_name_msg','items_name_msg_mr')
ICO={}
for k,v in {'植物・虫':(1,3,4,8,28,39,47,48),'鉱石':(45,35),'骨':(30,62),'鱗・皮':(31,32),'甲殻':(55,203),'牙・爪・角':(33,),'翼・尾':(40,61,29),'宝玉・逆鱗':(9,63,204,201),'袋・体液':(44,56),'チケット・コイン':(49,50,51,116,205,0,2,72,75),'強化の珠':(52,53),'道具・調合素材':(11,13,19,43,46)}.items():
    for i in v:ICO[i]=k
def kindof(n,c):
    if c in(40,61,29):
        if re.search('(翼|尾|膜|ヒレ|羽|羽根|鰭)$',n):return '翼・尾'
        if re.search('(棘|刃|牙|爪|角|針)$',n):return '牙・爪・角'
        if re.search('(殻|甲)$',n):return '甲殻'
        if re.search('(鱗|皮|毛)$',n):return '鱗・皮'
        if re.search('(髄|骨)$',n):return '骨'
        return 'その他の素材'
    return ICO.get(c,'その他の素材')
# 素材カテゴリのポイント(「◯◯素材 Nポイント」)
CN=msgs('material_category_msg');CM=msgs('material_category_msg_mr')
def catname(c):
    if not isinstance(c,dict):return None
    k,n=next(iter(c.items()));t=(CM.get('ICT_Name_%d'%(n+200)) if k=='Mr' else CN.get('ICT_Name_%02d'%n)) or CN.get('ICT_Name_%d'%n);return t[0] if t else None
catitems=collections.defaultdict(list)
SEEN=set()
for x in sorted(P('items'),key=lambda x:x['sort_id']):
    i=x['id'].get('Normal') if isinstance(x['id'],dict) else None;nm=IN.get('I_%04d_Name'%i) if i is not None else None
    if not nm or i in SEEN:continue
    n,en=nm;t=x['type_']
    # バリスタ弾などの狩猟設備用や内部用は、所持できないので載せない
    if t=='Bullet' and i>800 or x['pl_max_count']==0 and t in('Bullet',):continue
    SEEN.add(i)
    k='支給品' if n.startswith(('支給用','応急薬')) else '端材' if t=='OffcutsMaterial' else '部屋の飾り' if t=='Antique' else '精算アイテム' if t in('PayOff','CarryPayOff') else '弾・ビン' if t in('Bullet','Bottle') else '道具・調合素材' if t in('Consume','Tool') else kindof(n,x['icon_chara'])
    o={'id':f'rise-i{i}','n':n,'e':en or n,'g':'i' if t in('Consume','Tool','Bullet','Bottle') else 'm','k':k,'r':x['rare'],'c':CO.get(x['icon_color'],'Gray')}
    if x['rare']>=8:o['mr']=1
    if x['sell_price']:o['sell']=x['sell_price']
    if x['buy_price']:o['buy']=x['buy_price']
    if x['pl_max_count'] and t!='Antique':o['carry']=x['pl_max_count']
    if n in IT:o['fx']=IT[n]
    cs=[catname(c) for c in x['material_category'] if isinstance(c,dict)];cs=[c for c in cs if c]
    if cs:
        o['cw']=[cs,x['category_worth']]
        for c in cs:catitems[c].append([o['id'],x['category_worth']])
    D.append(o)
IDS={o['id']:o for o in D};iid=lambda x:'rise-i%d'%x['Normal'] if isinstance(x,dict) and 'Normal' in x else None
for x in P('item_mix'):
    g=iid(x['generated_item_id']);m=[iid(y) for y in x['item_id_list']];m=[y for y in m if y]
    if g in IDS and m and all(y in IDS for y in m):
        r={'t':'調合','m':[[a,b] for a,b in collections.Counter(m).items()]}
        if x['generated_item_num']>1:r['y']=x['generated_item_num']
        if r not in IDS[g].setdefault('R',[]):IDS[g]['R'].append(r)
def rec(t,b,prev=None,items='item',nums='item_num'):
    r={'t':t,'m':[[iid(a),n] for a,n in zip(b[items],b[nums]) if iid(a) in IDS and n]}
    c=catname(b.get('material_category'))
    if c and b.get('material_category_num'):r['c']=[c,b['material_category_num']]
    if prev:r['p']=prev
    return r if r['m'] or r.get('c') else None
# ── スキル
SN=msgs('player_skill_name_msg','player_skill_name_msg_mr');SI={};SKL=[];miss=[];SKE=[];WE={}
BAD=re.compile('テスト|カスタムT|ダミー')
# MR で加わったスキルと装飾品は別の番号体系で、名前の番号は 200 を足した位置にある
def psk(x):
    return val(x)+(200 if 'Mr' in next(iter(x)) else 0) if isinstance(x,dict) else None
EQ={psk(x['id']):x for x in P('equip_skill') if psk(x['id']) is not None}
for i,x in sorted(EQ.items()):
    nm=SN.get('PlayerSkill_%03d_Name'%i)
    if not nm:continue
    t=skilltext(nm[0],'rise')
    if not t:miss.append(nm[0])
    SKE.append(nm[1] or nm[0]);SI[i]=len(SKL);SKL.append({'n':nm[0],'l':x['max_level']+1,'t':t or 'まだ要約がありません'})
print('スキル',len(SKL),'要約なし',miss)
dump('rise','skills',SKL)
sks=lambda a,b:[[SI[psk(x)],l] for x,l in zip(a,b) if psk(x) in SI and l]
# ── 武器
WT=[('great_sword','大剣'),('long_sword','太刀'),('short_sword','片手剣'),('dual_blades','双剣'),('hammer','ハンマー'),('horn','狩猟笛'),('lance','ランス'),('gun_lance','ガンランス'),('slash_axe','スラッシュアックス'),('charge_axe','チャージアックス'),('insect_glaive','操虫棍'),('light_bowgun','ライトボウガン'),('heavy_bowgun','ヘビィボウガン'),('bow','弓')]
ELN={'Fire':'火','Water':'水','Thunder':'雷','Ice':'氷','Dragon':'龍','Poison':'毒','Paralyze':'麻痺','Sleep':'睡眠','Bomb':'爆破'}
BL=[29,30,31,32,33,34,35,36,37,138,139,140,38,39,152,40,41,153,42,43,44,45,46,47,48,49,50,154,155,156,51,157,52,158,54,159,53,160,161,162,55,56,57]
BK='Normal1 Normal2 Normal3 Kantsu1 Kantsu2 Kantsu3 SanW1 SanW2 SanW3 SanO1 SanO2 SanO3 Tekko1 Tekko2 Tekko3 Kakusan1 Kakusan2 Kakusan3 Poison1 Poison2 Paralyze1 Paralyze2 Sleep1 Sleep2 Genki1 Genki2 Heal1 Heal2 Kijin Kouka Fire FireKantsu Water WaterKantsu Ice IceKantsu Thunder ThunderKantsu Dragon DragonKantsu Zanretsu Ryugeki Capture'.split()
bn=lambda i:IN['I_%04d_Name'%BL[i]][0]
HM=msgs('horn_melody','horn_melody_mr')
def flat(p):
    o={}
    def f(x):
        for k,v in x.items():
            if k=='base' and isinstance(v,dict):f(v)
            else:o[k]=v
    f(p);return o
slots=lambda a:[lv for lv in range(len(a),0,-1) for _ in range(a[lv-1])]
for key,kn in WT:
    W=d[key];nm=msgs(*[None or k for k in []]) if False else {}
    for part in('name','name_mr'):
        for e in W[part]['e'] if 'e' in W[part] else []:
            if e[2] and 'Rejected' not in e[2]:nm[e[0]]=(CL(e[2]),CL(e[3]))
    tree=W['tree'] if isinstance(W['tree'],list) else W['tree']['param'];node={(val(t['tree_type']),t['index']):t['weapon_id'] for t in tree if isinstance(t['tree_type'],dict)};pre={}
    for t in tree:
        if isinstance(t['weapon_id'],dict) and isinstance(t['prev_weapon_type'],dict):
            q=node.get((val(t['prev_weapon_type']),t['prev_weapon_index']))
            if isinstance(q,dict):pre[val(t['weapon_id'])]=val(q)
    get=lambda s:{val(x['base']['id']):x['base'] for x in (W[s]['param'] if W.get(s) else [])}
    PR,PC,CH=get('product'),get('process'),collections.defaultdict(list)
    for x in (W['change']['param'] if W.get('change') else []):CH[val(x['base']['id'])].append(x['base'])
    rows=[]
    for raw in W['base_data']['param']:
        x=flat(raw)
        if not isinstance(x['id'],dict):continue
        i=val(x['id']);n=[v for k,v in nm.items() if k.endswith('_%03d_Name'%i)]
        if n and not BAD.search(n[0][0]):rows.append((x['sort_id'],i,n[0],x))
    have={r[1] for r in rows}
    for _,i,(n,en),x in sorted(rows,key=lambda r:r[0]):
        o={'id':f'rise-{key}{i}','n':n,'e':en or n,'g':'e','k':kn,'r':x['rare_type'],'at':x['atk'],'rw':x['atk'],'af':x['critical_rate']}
        p=pre.get(i);p=f'rise-{key}{p}' if p in have else None;R=[]
        for t,b in [('生産',PR.get(i)),('強化',PC.get(i))]+[('別素材で作成',c) for c in CH.get(i,[])]:
            r=b and rec(t,b,p if t=='強化' else None)
            if r:R.append(r)
        if R:o['R']=R
        if p:o['p']=p
        if x['rare_type']>=8:o['mr']=1
        if x['def_bonus']:o['df']=x['def_bonus']
        el=[[ELN[x[a]],x[b]] for a,b in(('main_element_type','main_element_val'),('sub_element_type','sub_element_val')) if x.get(a) in ELN and x.get(b)]
        if el:o['el']=el
        s=slots(x['slot_num_list'])
        if s:o['sl']=s
        if x.get('sharpness_val_list'):o['sh']=sharp(x['sharpness_val_list'],x.get('takumi_val_list') or [])
        ex={};h=slots(x['hyakuryu_slot_num_list'])
        if h:ex['百竜スロット']=''.join(f'【{q}】' for q in h)
        if x.get('slash_axe_bottle_type'):ex['ビン']={'Power':'強撃ビン','StrongElement':'強属性ビン','DownStamina':'減気ビン','Paralyze':'麻痺ビン','Dragon':'滅龍ビン','Poison':'毒ビン'}[x['slash_axe_bottle_type']]+(f" {x['slash_axe_bottle_element_val']}" if x.get('slash_axe_bottle_element_val') else '')
        if x.get('charge_axe_bottle_type'):ex['ビン']={'Power':'榴弾ビン','StrongElement':'強属性ビン'}[x['charge_axe_bottle_type']]
        if x.get('gun_lance_fire_type'):ex['砲撃']={'Normal':'通常型','Radial':'放射型','Diffusion':'拡散型'}[x['gun_lance_fire_type']]+f" Lv{val(x['gun_lance_fire_lv']) if isinstance(x['gun_lance_fire_lv'],dict) else re.sub('[^0-9]','',str(x['gun_lance_fire_lv']))}"
        if 'insect_glaive_insect_lv' in x:ex['猟虫Lv']=re.sub('[^0-9]','',str(val(x['insect_glaive_insect_lv']) or x['insect_glaive_insect_lv']))
        if key.endswith('bowgun'):
            ex['ブレ']={'None':'なし','RightLittle':'右(小)','RightMuch':'右(大)','LeftLittle':'左(小)','LeftMuch':'左(大)','RightAndLeftLittle':'左右(小)','RightAndLeftMuch':'左右(大)'}.get(x['fluctuation'],x['fluctuation'])
            rs=set(x.get('rapid_shot_list') or [])
            o['am']=[[bn(j),x['bullet_num_list'][j],'速射' if BK[j] in rs else ''] for j in range(43) if x['bullet_equip_flag_list'][j]]
            st=lambda j:x['bullet_type_list'][j]
            for a,j in zip(o['am'],[j for j in range(43) if x['bullet_equip_flag_list'][j]]):
                a+=['可' if 'MovingShot' in st(j) else '','可' if 'Reload' in st(j) else '']
        if key=='bow':
            o['co']=[t for t,f in zip(['接撃ビン','強撃ビン','毒ビン','麻痺ビン','睡眠ビン','爆破ビン','減気ビン'],x['bow_bottle_equip_flag_list']) if f]
            ty={'Burst':'連射','Rapid':'連射','Diffusion':'拡散','Penetrate':'貫通','Transfix':'貫通'}
            ct=[re.match(r'([A-Za-z]+?)Lv(\d)',c) for c in x['bow_charge_type_list']];ex['溜め段階']=' → '.join(ty.get(c[1],c[1])+c[2] for c in ct[:x['bow_default_charge_lv_limit']] if c)
        if x.get('horn_melody_type_list'):
            m=[HM.get('Horn_UniqueParam_%03d_Name'%j) for j in x['horn_melody_type_list']];o['ml']=[[q[0],''] for q in m if q]
        if ex:o['ex']=ex
        D.append(o)
# ── 防具
AK=[('Head','head','頭防具'),('Chest','chest','胴防具'),('Arm','arm','腕防具'),('Waist','waist','腰防具'),('Leg','leg','脚防具')]
AN={}
for K,k,_ in AK:
    for a,b in msgs(f'armor_{k}_name_msg',f'armor_{k}_name_msg_mr').items():AN[K,int(re.search(r'_(\d+)_',a)[1])]=b
OWP={(a,b):p for a,b,p in json.load(open(sys.argv[2]))['ow']} # 重ね着の生産素材
AP={tuple(x['id'].items())[0]:x for x in P('armor_product') if isinstance(x['id'],dict)}
SE={x['armor_series'] if not isinstance(x['armor_series'],dict) else val(x['armor_series']):x for x in P('armor_series')} if 'armor_series' in P('armor_series')[0] else {}
SEN=msgs('armor_series_name_msg','armor_series_name_msg_mr');ST=collections.defaultdict(list);rows=[]
for x in P('armor'):
    if not x['is_valid'] or not isinstance(x['pl_armor_id'],dict):continue
    K,i=next(iter(x['pl_armor_id'].items()))
    # 154〜192番は、名前の番号が2つ小さい(材料とDLCの配布リストで確認)。154と155は性能のない重複なので出さない
    if i in(154,155):continue
    n=AN.get((K,i-2 if 154<=i<=192 else i))
    if n and not BAD.search(n[0]):rows.append((x['series'],[a[0] for a in AK].index(K),K,i,n,x))
rows.sort(key=lambda r:(r[0],r[1]))
PCS=collections.defaultdict(list)
for s,_,K,i,n,x in rows:ST[s].append(f'rise-{K}{i}');PCS[s].append(n[0])
def sername(s):
    # 一部の範囲でシリーズ名の番号がずれているので、部位の名前と先頭がよく合うものを近くから選ぶ
    best=(1,None)
    for k in (0,1,-1,2,-2,3,-3):
        t=SEN.get('ArmorSeries_Hunter_%03d'%(s+k))
        if t:
            v=sum(len(os.path.commonprefix([t[0],n])) for n in PCS[s])/len(PCS[s])+(.5 if len(t[0])<=min(map(len,PCS[s])) and all(n.startswith(t[0]) for n in PCS[s]) else 0)
            if v>best[0]:best=(v,t[0]);WE[t[0]]=t[1]
    return best[1] or os.path.commonprefix(PCS[s]) or PCS[s][0]
for s,ki,K,i,(n,en),x in rows:
    rk='LR' if x['rare']<=3 else 'HR' if x['rare']<=7 else 'MR';sn=sername(s)
    o={'id':f'rise-{K}{i}','n':n,'e':en or n,'g':'e','k':AK[ki][2],'r':x['rare'],'d':[x['def_val']],'rs':[x['fire_reg_val'],x['water_reg_val'],x['thunder_reg_val'],x['ice_reg_val'],x['dragon_reg_val']],'st':[sn,rk]}
    if rk=='MR':o['mr']=1
    r=AP.get((K,i));r=r and rec('生産',r)
    if not x['def_val']:
        o['ly']=1;r=OWP.get((K,i));r=r and rec('重ね着',r)
    if r:o['R']=[r]
    a=sks(x['skill_list'],x['skill_lv_list'])
    if a:o['sk']=a
    q=slots(x['decorations_num_list'])
    if q:o['sl']=q
    if len(ST[s])>1:o['sp']=ST[s]
    D.append(o)
# ── 装飾品(百竜装飾品を含む)と猟虫
DN=msgs('decorations_name_msg','decorations_name_msg_mr');DP={psk(x['id']):x for x in P('decorations_product') if isinstance(x['id'],dict)}
for x in P('decorations'):
    i=psk(x['id']);n=(DN.get('Decorations_%03d_Name'%i) or DN.get('Decorations_%04d_Name'%i)) if i is not None else None
    if not n:continue
    o={'id':f'rise-d{i}','n':n[0],'e':n[1] or n[0],'g':'e','k':'装飾品','r':x['rare'],'c':CO.get(x['icon_color'],'Gray'),'js':x['decoration_lv'],'sk':sks(x['skill_id_list'],x['skill_lv_list'])}
    if x['rare']>=8:o['mr']=1
    r=DP.get(i) and rec('生産',DP[i],None,'item_id_list','item_num_list')
    if r:o['R']=[r]
    D.append(o)
HN=msgs('hyakuryu_decos_name_msg');HS=msgs('hyakuryu_skill_name_msg','hyakuryu_skill_name_msg_mr');HP={val(x['id']):x for x in P('hyakuryu_decos_product') if isinstance(x['id'],dict)};hk=list(HN)[:2]
for x in P('hyakuryu_decos'):
    i=val(x['id']);n=next((v for k,v in HN.items() if i is not None and k.endswith('_%03d_Name'%i)),None)
    if not n:continue
    o={'id':f'rise-h{i}','n':n[0],'e':n[1] or n[0],'g':'e','k':'装飾品','r':x['rare'],'mr':1,'c':CO.get(x['icon_color'],'Gray'),'js':x['decoration_lv'],'jk':'百竜スロット用'}
    r=HP.get(i) and rec('生産',HP[i],None,*(('item_id_list','item_num_list') if 'item_id_list' in HP[i] else ('item','item_num')))
    if r:o['R']=[r]
    D.append(o)
GN=msgs('insect_name','insect_name_mr');GS=msgs('insect_skill','insect_skill_mr');GP={val(x['base']['id']):x['base'] for x in P('insect_product') if isinstance(x['base']['id'],dict)}
SKID={n:i for i,n in enumerate('Heal DualExtractiveDef ReduseUseStamina TripleUp DualExtractiveAtk DualExtractiveSpd AutoAttackSpdUp StaminaRecoverUp MultiChargeAttack QuickCharge OnTheSpotCharge ExtractPowderDrop Absorb'.split())}
for x in P('insect'):
    i=val(x['base']['id']) if isinstance(x['base']['id'],dict) else None;n=GN.get('IG_Insect_%03d_Name'%i) if i is not None else None
    if not n:continue
    g=GS.get('IG_InsectSkill_%03d_Name'%SKID.get(x['insect_skill_id'],-1))
    o={'id':f'rise-k{i}','n':n[0],'e':n[1] or n[0],'g':'e','k':'猟虫','r':x['base']['rare_type'],'ex':{'攻撃の種類':{'Slash':'切断','Blow':'打撃'}.get(x['insect_atk_type'],x['insect_atk_type']),'戦い方':{'Dust':'粉塵型','Assist':'共闘型','Speed':'速攻型','Charge':'溜め型'}.get(x['insect_buttle_type'],x['insect_buttle_type']),'粉塵の効果':{'Poison':'毒','Paralyze':'麻痺','Heal':'回復','Bomb':'爆破','None':'なし'}.get(x['dust_type'],x['dust_type'])}}
    if g:o['ex']['猟虫ボーナス']=g[0]
    if x['base']['rare_type']>=8:o['mr']=1
    r=GP.get(i) and rec('生産',GP[i])
    if r:o['R']=[r]
    D.append(o)
# ── モンスター
EN=msgs('monster_names','monster_names_mr') if 'monster_names_mr' in d else msgs('monster_names');em=lambda x:next(iter(x.items())) if isinstance(x,dict) else None
MSN=msgs('map_name_msg','map_name_msg_mr') if 'map_name_msg' in d else None
FN={1:'大社跡',2:'砂原',3:'水没林',4:'寒冷群島',5:'溶岩洞',7:'翡葉の砦',9:'獄泉郷',10:'闘技場',11:'龍宮砦跡',12:'密林',13:'城塞高地',14:'塔の秘境',15:'淵劫の奈落'}
MO=[];MI={};ME=[]
Qs=[(x,k.endswith('_mr')) for k in('normal_quest_data','normal_quest_data_mr','dl_quest_data','dl_quest_data_mr') for x in P(k)]
qm=collections.defaultdict(set)
for x,_ in Qs:
    for a in x['boss_em_type']:
        if em(a) and val(a):qm[em(a)].add(x['map_no'])
fl={}
for x in P('discover_em_set_data'):
    fl[em(x['em_type'])]={[1,2,3,4,5,12,13][i] for i,f in enumerate(x['map_flag']) if f}
used={em(t) for k in('monster_lot','monster_lot_mr') for x in P(k) for t in [x['em_types']] if em(t)}
SRC=collections.defaultdict(lambda:{'l':[],'m':[],'q':[],'pt':{}})
for grp in('monsters','small_monsters'):
    for m in d[grp]:
        k=em(m['em_type']);n=EN.get('EnemyIndex%03d'%m['enemy_type']) or EN.get('EnemyIndex%03d_MR'%m['enemy_type'])
        if not n or k not in used|set(qm):continue
        o={'n':n[0],'w':None,'h':[]}
        if grp!='monsters':o['s']=1
        # 属性の効きやすさ: 部位ごとの肉質のうち、最もよく通る部位の値を5属性で比べ、0〜3に直す
        c=[c['meat_group_info'][0] for c in (m.get('meat_data') or {}).get('meat_container',[]) if c['meat_group_info']]
        if c:
            v=[max(q[a] for q in c) for a in('fire','water','elect','ice','dragon')]
            if max(v)>0:o['w']=v
        slp=collections.defaultdict(set);bm=m.get('block_move') or {}
        for s in bm.get('stage_info_list',[]):
            for q in s['sleep_point_list']:slp[s['map_type']].add(q['block_no'])
        for s in (m.get('boss_init_set_data') or {}).get('stage_info_list',[]):
            mp=s['map_type']
            if mp not in FN or mp not in fl.get(k,set())|qm[k]:continue
            a=set();b=set()
            for z in s['set_info_list']:
                if 'テスト' in z['set_name'] or '検証' in z['set_name']:continue
                t={i['block'] for i in z['info'] if i['lot']>0 and i['block']>0};(a if z['set_name'].startswith('メイン') else b).update(t)
            if a or b or slp[mp]:o['h'].append({'l':FN[mp],'s':sorted(a),'m':sorted(b-a),'r':sorted(slp[mp])})
        MI[k]=len(MO);MO.append(o);ME.append(n[1] or n[0])
PN={}
for p in d['parts_type']['params']:
    for t in p['text_infos']:
        for e in t['enemy_type_list']:
            q=GU.get(t['text']) or GU.get(t['text_for_monster_list'])
            if q and 'Rejected' not in q:PN[json.dumps(p['broken_parts_types'],sort_keys=True),em(e)]=q
def grp(L,N,Pb):return [(iid(a),n,p) for a,n,p in zip(L,N,Pb) if iid(a) in IDS and p]
def putm(i,t):
    a=SRC[i]['m']
    if t not in a:a.append(t)
nop=collections.Counter()
for tb in('monster_lot','monster_lot_mr'):
    for x in P(tb):
        k=em(x['em_types'])
        if k not in MI:continue
        mi=MI[k];r=RKN[x['quest_rank']]
        def add(pre,cond,a=0,b=None):
            for i,n,p in grp(x[pre+'_item_id_list'][a:b],x[pre+'_num_list'][a:b],x[pre+'_probability_list'][a:b]):putm(i,[mi,r,cond,n,p])
        add('target_reward','クエスト報酬');add('capture_reward','捕獲報酬')
        for j,t in enumerate(x['enemy_reward_type_list']):
            if t!='None':add('hagitory_reward','剥ぎ取り('+{'MainBody':'本体','PartsLoss1':'切った部位','PartsLoss2':'切った部位2','Unique1':'特殊'}.get(t,t)+')' if k[0]=='Em' else '剥ぎ取り',j*10,j*10+10)
        for j,t in enumerate(x['parts_break_list']):
            if t=='None':continue
            pn=PN.get((json.dumps(t,sort_keys=True),k))
            if not pn:nop[MO[mi]['n']]+=1
            lv=x['parts_break_lv_list'][j];add('parts_break_reward','部位破壊('+(pn or '部位%d'%(j+1))+('・2段階目' if lv=='Lv2' else '')+')',j*10,j*10+10)
        nd=len(x['drop_reward_item_id_list'])//max(1,len(x['drop_reward_type_list']))
        for j,t in enumerate(x['drop_reward_type_list']):
            if t!='None':add('drop_reward','落とし物'+('' if j==0 else str(j+1)),j*nd,j*nd+nd)
        if 'otomo_reward_item_id_list' in x:add('otomo_reward','オトモの入手')
print('部位名なし',nop)
for x in P('mystery_reward_item'):
    k=em(x['em_type']);i=iid(x['reward_item'])
    if k in MI and i in IDS and x['quest_no']==-1:
        lo,hi=x['lv_lower_limit'],x['lv_upper_limit'];putm(i,[MI[k],'MR','傀異化した個体'+(f'(傀異調査 Lv{lo}〜{hi})' if hi else '(傀異クエスト)'),x['item_num'],None])
dump('rise','monsters',MO)
# ── クエスト
QN=msgs('quest_village_msg','quest_village_msg_mr','quest_hall_msg','quest_hall_msg_mr','quest_hall_msg_mr2','quest_tutorial_msg','quest_arena_msg','quest_dlc_msg')
RT={x['id']:x for k in('reward_id_lot_table','reward_id_lot_table_mr') for x in P(k)};QR={x['quest_numer']:x for k in('quest_data_for_reward','quest_data_for_reward_mr') for x in P(k)};Q=[];QE=[]
def cat(no,t):
    if no<1000:return '里'
    h=no//10000
    if 'ARENA' in t or no//100 in(201,202,203,206,207):return '闘技大会'
    return {1:'集会所',3:'訓練',31:'集会所',33:'訓練',6:'イベント',36:'イベント',7:'チャレンジ',38:'傀異調査',40:'緊急',45:'王国調査',46:'盟勇'}.get(h,'その他')
for x,_ in Qs:
    no=x['quest_no'];n=QN.get('QN%06d_01'%no)
    if not n or x['map_no'] not in FN:continue
    c=cat(no,x['quest_type'])
    if c=='訓練':continue
    tt=[t for t in x['target_type'] if t!='None'];ms=collections.OrderedDict()
    if 'AllMainEnemy' in tt:
        b=[em(a) for a,s in zip(x['boss_em_type'],x['boss_set_condition']) if s not in('InitRandom','SwapRandom','None')][:x['tgt_num'][0]]
        for a in b:ms[a]=ms.get(a,0)+1
    else:
        for t,a,q in zip(x['target_type'],x['tgt_em_type'],x['tgt_num']):
            if t in('Hunting','Kill','Capture') and em(a) and val(a):ms[em(a)]=ms.get(em(a),0)+q
    y=x['quest_type'];ty='探索' if 'TOUR' in y or 'ツアー' in n[0] else '納品' if 'ItemGet' in tt else '捕獲' if 'Capture' in tt else '討伐' if tt[:1]==['Kill'] else '連続狩猟' if 'AllMainEnemy' in tt else '狩猟'
    o={'n':n[0],'c':c,'r':RKN[x['enemy_level']],'s':int(x['quest_level'][2]),'l':FN[x['map_no']],'t':ty,'m':[[MI[a],b] for a,b in ms.items() if a in MI]}
    u=next((z for z in x['order_type'] if re.match(r'[HM]\d',z)),None)
    if u:o['u']=('HR' if u[0]=='H' else 'MR')+u[1:]
    if x['quest_level']=='QL7Ex':o['s']=7
    QE.append(n[1] or n[0]);qi=len(Q);Q.append(o);rw=QR.get(no)
    if rw:
        seen=collections.OrderedDict()
        for tid in [rw['common_material_reward_table_index'],rw['additional_target_reward_table_index'],*rw['additional_quest_reward_table_index']]:
            t=RT.get(tid)
            if t:
                for i,k,p in grp(t['item_id_list'],t['num_list'],t['probability_list']):seen[i,k,p]=1
        for i,k,p in seen:SRC[i]['q'].append([qi,k,p])
dump('rise','quests',Q)
# ── マップ: 採集場所とエリア番号の位置。位置だけを使い、地形の画像は使わない
LOT={}
for x in P('item_pop_lot'):LOT[x['pop_id'],x['field_type']]=x
FI=[]
for ks,m in sorted(d['maps'].items(),key=lambda z:int(z[0])):
    mp=int(ks);sc=lambda p:((p[0]+m['x_offset'])/m['map_scale'],(p[1]+m['y_offset'])/m['map_scale'])
    blk=collections.defaultdict(list);pts=[];camp=[]
    for p in m['pops']:
        q=p['kind'];t=next(iter(q));xy=sc(p['position'])
        if t in('InsideMove','InitSet') and q[t]['pos']['block_no'] in range(1,100):blk[q[t]['pos']['block_no']].append((*xy,p['position'][2]))
        elif t=='Item' and q[t]['behavior']['enabled'] and not q[t].get('relic'):pts.append((*xy,q[t]['behavior']))
        elif t=='Camp':camp.append((xy,q[t]['behavior']['camp_type']))
    med=lambda a:sorted(a)[len(a)//2]
    B={b:(sum(v[0] for v in a)/len(a),sum(v[1] for v in a)/len(a)) for b,a in blk.items()}
    near=lambda x,y:min((math.dist((x,y),(v[0],v[1])),b) for b,a in blk.items() for v in a)[1] if blk else 0
    xs=[x for x,*_ in pts]+[v[0] for v in B.values()]+[c[0][0] for c in camp];ys=[p[1] for p in pts]+[v[1] for v in B.values()]+[c[0][1] for c in camp]
    f={'n':FN[mp],'k':f'rise{mp}','a':sorted(B),'c':{},'fl':{},'nf':0}
    if len(B)>4:
        x0,x1,y0,y1=min(xs),max(xs),min(ys),max(ys);s=max(x1-x0,y1-y0);nx=lambda x:round((x-x0+(s-(x1-x0))/2)/s*84+8,1);ny=lambda y:round((y-y0+(s-(y1-y0))/2)/s*84+8,1)
        f['b']={str(b):[nx(v[0]),ny(v[1])] for b,v in B.items()}
        f['kp']=[[nx(c[0][0]),ny(c[0][1]),1 if c[1]=='BaseCamp' else 0] for c in camp];f['p']=[]
        agg=collections.Counter();seenp=set()
        for x,y,b in pts:
            t=LOT.get((b['pop_id'],mp)) or LOT.get((b['pop_id'],-1))
            if not t:continue
            j=len(f['p']);ar=near(x,y);f['p'].append([nx(x),ny(y),1 if b['map_floor_type']=='MapIndoor' else 0,ar])
            for pre,rk in(('lower','LR'),('upper','HR'),('master','MR')):
                z=collections.Counter();num={}
                for i,n,pr in grp(t[pre+'_id'],t[pre+'_num'],t[pre+'_probability']):z[i,n]+=pr
                for (i,n),pr in z.items():
                    agg[i,ar,rk,n,pr]+=1;l=SRC[i]['pt'].setdefault(f['n'],[])
                    if j not in l:l.append(j)
        for (i,ar,rk,n,pr),c in agg.items():SRC[i]['l'].append([f['n'],ar,rk,n,min(pr,100),c])
    FI.append(f)
dump('rise','fields',FI)
dump('rise','sources',[{'id':k,**{a:b for a,b in v.items() if b}} for k,v in SRC.items() if k in IDS])
# 素材カテゴリのポイントに使えるもの
D=merge(D);dump('rise','items',D)
WE.update({'大社跡':'Shrine Ruins','砂原':'Sandy Plains','水没林':'Flooded Forest','寒冷群島':'Frost Islands','溶岩洞':'Lava Caverns','翡葉の砦':'Red Stronghold','獄泉郷':'Infernal Springs','闘技場':'Arena','龍宮砦跡':'Coral Palace','密林':'Jungle','城塞高地':'Citadel','塔の秘境':'Forlorn Arena','淵劫の奈落':'Yawning Abyss'})
dumpen('rise',ME,SKE,QE,WE)
print(len(D),len(MO),len(Q),collections.Counter(q['c'] for q in Q),collections.Counter(o['k'] for o in D),'カテゴリ',len(catitems),[ (f['n'],len(f['a']),len(f.get('p',[]))) for f in FI])
print('レシピなし装備',collections.Counter(o['k'] for o in D if o['g']=='e' and 'R' not in o))
