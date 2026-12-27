# 入手が限られる項目に印(lm)を付ける。ほかの build_*.py の後に実行する。使い方: python3 build_limit.py <rise_dlc.json>
#   d = DLC(ダウンロードコンテンツ)や購入・予約・セーブデータ連動の特典
#   v = イベントクエスト、季節の催し、コラボで配られた素材が要る
# 素材の印は「入手先がイベントクエストだけ」の公開データ、素材の説明文、Capcom公式のイベントクエストの案内、ニュース記事、mhwg.org、ゲームペディアで確かめて決めた(出典は LICENSE.md)。装備は、どの作り方でも印の付いた素材(か派生元)が要る時だけ印を付ける
import json,sys
from common import dump,load,HERE
R=json.load(open(sys.argv[1]))
def names(D,t):
    o=set();I={}
    for d in D:I.setdefault(d['n'],[]).append(d['id'])
    J=set(t.split())
    for n in J:
        if n not in I:print('  見つからない名前:',n)
        o|=set(I.get(n,[]))
    return o
W_V='''古のレーシェン討伐の証 屍套龍チケット 幻獣チケット 炎王龍チケット 炎妃龍チケット 鋼龍チケット 滅尽龍チケット 熔山龍チケット 冥灯龍チケット 溟龍チケット 冰龍チケット 雷狼竜チケット 黒轟竜チケット 氷牙竜チケット 黒い包帯 黒い水晶チケット １期団チケット ビートルチケット ロックマンチケット 蒼星のかけら 蒼星の宝玉 レッドオーブ 名匠の設計図 ミラージュプリズム セヌの風切り羽 フワフワチケット ゴワゴワチケット 掻鳥チケット ユラユラチケット フェイクチケット フェイクチケットⅡ フェイクチケットⅢ レイトウチケット ギンセンチケット 黒鷲の図面 ユラユラの壷 S.T.A.R.S.バッジ ペンギンチケット 封印の龍骸布 マッスルチケット ピッケルチケット 竜人族チケット 祭典チケット 親友の証 食事場チケット【肉】 蒼世の証 蒼世の大宝玉 キレアジチケット フワフワチケットⅡ ヨリミチチケット 食事場チケット【酒】 キンセンチケット 草食獣チケット 草食獣チケットⅡ 三眼チケット 黒色のバンダナ エリマキチケット マッスルチケットＧ チョコレート アルテミスの手帳 開花チケット 納涼チケット 豊穣チケット 煌めきチケット 感謝チケット 万福チケット 万福チケットＳＰ 大感謝チケット 大感謝チケットＳＰ 満開チケット 満開チケットＳＰ 情熱チケット 情熱チケットＳＰ ホラーナイトチケット ホラーナイトチケットＳＰ 機械獣のレンズ ノラ族義勇兵の証 SFVチケット SFVチケットⅡ’ SFVチケットⅡ'''
L_V='''煌雷竜の狩猟証γ 波衣竜の狩猟証γ 獄焔蛸の狩猟証γ 凍峰竜の狩猟証γ 鎖刃竜の狩猟証γ 祭事チケット【花舞】 祭事チケット【踊火】 祭事チケット【夢灯】 祭事チケット【祝謡】 花舞のカタログ 踊火のカタログ 夢灯のカタログ 祝謡のカタログ 花舞のお食事券 踊火のお食事券 夢灯のお食事券 祝謡のお食事券 ブロッサムチケット ダイバーチケット ハーベストチケット オリオンチケット フルドレスチケット 調査隊耳飾りチケット アワウタチケット 封印の龍骸布 アイルーチケット 使い古されたピッケル 首飾りチケット ドシャグマのスケッチ にくきゅうチケット スカルチケット こんがり肉のレシピ本 モリバーのオキニイリ イタズラネコの人相書 蒼星の宝玉 名匠の設計図 ププロポルのスケッチ'''
R_V='''秘密の変装ツール 天道絵巻物 知識の結晶 ワイルドな黒革 漆黒の水晶 殺意の波動 狩友チケット 愛犬のネジパーツ 壊れた騎士の鎧 潜水チケット 煌めきチケット 感謝チケット 開花チケット オトモリング ハンターリング 蒼世の宝玉 紅晶チケット 軽装の異国製図 マーレチケット スチームチケット グラスチケット 怪盗の予告状 黒翼耳チケット 裂水の異国製図 代償の異国製図 ガル面具チケット 太古の破片 バンダナチケット もこふわチケット 水辺の異国製図 宝石の異国製図 小花咲く植木鉢 王道の異国製図 魅惑の異国製図 マッスルの証明 うさみみチケット 大禍封滅の糸 闇転の黒布 結晶の異国製図 ブラッドチケット マッスルの証明Ｇ'''
for g,V in(('',W_V),('wilds',L_V),('rise',R_V)):
    p=f'{HERE}/data/{g}/items.json';D=json.load(open(p));print('■',g or 'world')
    for d in D:d.pop('lm',None);d.pop('dn',None)
    DN={} # 項目 → 収録されているDLCや特典の名前 [日本語, 英語]
    S={i:'v' for i in names(D,V)}
    if g=='':S['c234']='d';DN['c234']=[['予約特典「追い風の護石」','Pre-order bonus: "Fair Wind Charm"']]
    if g=='wilds':
        for i in names(D,'希望の護石'):S[i]='d';DN[i]=[['早期購入特典「希望の護石」','Early purchase bonus: "Hope Charm"']]
    if g=='rise':
        Q=set(R['dlc'])
        for d in D:
            if not d.get('R') and ({d['id'],*d.get('al',[])}&Q or d.get('at')==0):S[d['id']]='d'
        for d in D:
            for i in [d['id'],*d.get('al',[])]:
                for n in R['names'].get(i,[]):
                    if n not in DN.setdefault(d['id'],[]):DN[d['id']].append(n)
            if d.get('at')==0:DN[d['id']]=[R['weapon'][d['n']]]
    e=load(f'{HERE}/data/{g}/en.json')
    for d in D:
        if DN.get(d['id']):
            d['dn']=[n[0] for n in DN[d['id']]];e['w'].update({a:b for a,b in DN[d['id']]})
    dump(g,'en',e);print('  収録DLCの分かる項目',sum('dn' in d for d in D),'DLC',len({n for d in D for n in d.get('dn',[])}))
    I={d['id']:d for d in D}
    for d in list(D):
        for a in d.get('al',[]):I[a]=d
    ch=True
    while ch:
        ch=False
        for d in D:
            if d['id'] in S or not d.get('R'):continue
            t=[]
            for r in d['R']:
                x={S.get(m[0]) for m in r['m']}|{S.get(r.get('p'))};x.discard(None);t.append(x)
            if all(t):S[d['id']]='v' if any('v' in x for x in t) else 'd';ch=True
    for d in D:
        if d['id'] in S:d['lm']=S[d['id']]
    dump(g,'items',D)
    for c in'dv':
        X=[d for d in D if d.get('lm')==c];print(' ',c,len(X),'装備',sum(d['g']=='e' for d in X));print('   ','、'.join(dict.fromkeys(d['n'] for d in X if d['g']=='e'))[:1500])
    if g=='rise':print('  印なしの重ね着',[d['n'] for d in D if d.get('ly') and not d.get('lm')])
