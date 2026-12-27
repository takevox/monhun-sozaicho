# スキルとアイテムの効果。自分の言葉で書いた要約(数値は最大Lv時の事実データ)
def P(s):
    d={}
    for l in s.strip().splitlines():
        a,b=l.split('|',1); d[a.strip()]=b.strip()
    return d
SKILL=P('''
Poison Resistance|毒で受けるダメージ回数が減る。Lv3で毒を完全に防ぐ
Paralysis Resistance|麻痺している時間が短くなる。Lv3で完全に防ぐ
Sleep Resistance|睡眠状態の時間が短くなる。Lv3で完全に防ぐ
Stun Resistance|気絶時間が短くなる。Lv3で完全に防ぐ
Muck Resistance|泥などに足を取られにくくなり、移動や回避がしやすい
Blast Resistance|爆破やられの起爆が遅れ、被害も減る。Lv3で完全に防ぐ
Bleeding Resistance|裂傷のダメージが減る。Lv3で完全に防ぐ
Iron Skin|防御力低下の時間が半減。Lv3で完全に防ぐ
Earplugs|咆哮によるすくみを軽減。Lv5で大小とも無効
Windproof|風圧による体勢崩れを軽減。Lv5で大小とも無効
Tremor Resistance|足元の振動への耐性。Lv1で小、Lv3で大まで無効
Dungmaster|こやし弾でモンスターを追い払いやすくなる
Effluvial Expert|瘴気の霧を受け付けず、酸の被害も軽くなる
Heat Guard|高温環境による継続ダメージを受けない
Attack Boost|基礎攻撃力が上がる。Lv7で+21、会心率+5%
Defense Boost|防御力が上がる。Lv7で1.1倍かつ+35、全属性耐性+5
Health Boost|体力の上限が増える。+15から最大+50
Recovery Up|回復アイテムなどの回復量が増える。最大1.3倍
Recovery Speed|赤ゲージの自然回復が速くなる。最大4倍
Blight Resistance|属性やられの時間が縮む。Lv3ですべて無効
Normal Shots|通常弾と通常矢のダメージが上がる
Piercing Shots|貫通弾と竜の一矢のダメージが上がる
Spread/Power Shots|散弾、剛射、竜の千々矢のダメージが上がる
Free Elem/Ammo Up|隠れた属性値を引き出す(Lv3で全開放)。ボウガンでは装填数が増える
Critical Eye|会心率が上がる。+5%から最大+40%
Critical Boost|会心時のダメージ倍率が1.25倍から最大1.4倍になる
Weakness Exploit|弱点部位への会心率が上がる。Lv3で+30%、傷ついた部位ならさらに+20%
Focus|武器ゲージがたまりやすく、溜め攻撃も速い。Lv3で上昇率+20%、溜め時間-15%
Power Prolonger|練気や剣強化など、武器固有の強化状態が長持ちする
Handicraft|斬れ味ゲージを延長する。Lvごとに+10、最大+50
Critical Draw|抜刀直後の攻撃の会心率が上がる。Lv3で+100%
Partbreaker|部位破壊に必要な蓄積が進みやすい。最大1.3倍
Slugger|気絶値を多く与える。最大1.6倍
Stamina Thief|モンスターのスタミナを多く奪う。最大1.6倍
Master Mounter|乗り状態を狙いやすく、乗り攻防も有利になる
Airborne|ジャンプ攻撃のダメージが1.3倍
Latent Power|戦闘が続くか被弾が重なると一定時間、会心率上昇とスタミナ消費軽減。Lv7で+60%/-50%
Agitator|大型モンスターの怒り中に強化される。Lv7で攻撃+28、会心率+20%
Peak Performance|体力が満タンの間、攻撃力が上がる。最大+20
Heroics|体力が大きく減ると強化される。Lv7で攻撃1.4倍、防御+150
Fortify|力尽きるたびに攻撃1.1倍、防御1.15倍になる
Resentment|赤ゲージが残っている間、攻撃力が上がる。最大+25
Resuscitate|状態異常中、回避の無敵が伸びスタミナ消費も減る
Horn Maestro|狩猟笛の旋律が長く続き、回復旋律の効果も上がる
Capacity Boost|ガンランスの砲弾とチャージアックスのビンが1つ増える
Special Ammo Boost|ボウガンの特殊弾、竜の一矢、竜の千々矢が強くなる。最大1.2倍
Artillery|砲撃や榴弾ビンなどの威力が上がる。Lv5で1.5倍、竜撃砲の冷却も短縮
Heavy Artillery|設置された大砲やバリスタの威力が上がる。最大2倍
Marathon Runner|ダッシュなど持続的なスタミナ消費を抑える。最大-50%
Constitution|回避やガードなど一回ごとのスタミナ消費を抑える。最大-50%
Leap of Faith|モンスターに向かって走る時も飛び込み回避ができる
Stamina Surge|スタミナの戻りが速い。最大1.3倍
Hunger Resistance|時間経過によるスタミナ上限の低下を遅らせる。Lv3で防ぐ
Evade Window|回避中の無敵時間が延びる
Evade Extender|回避で動ける距離が延びる
Guard|ガード時の後ずさりと消費を軽減。Lv5でスタミナ消費-50%
Quick Sheath|武器をしまう動作が速くなる
Wide-Range|自分に使った一部アイテムの効果を仲間にも分ける。Lvで割合と範囲が拡大
Item Prolonger|効果時間のあるアイテムが長持ちする。最大1.5倍
Free Meal|飲食アイテムを消費せず使えることがある。最大75%
Speed Eating|肉を食べる動作や回復薬を飲む動作が速くなる
Speed Sharpening|砥石で研ぐ回数が減る。Lvごとに1回短縮
Bombardier|爆弾類のダメージが上がる。最大1.5倍
Mushroomancer|普段は使えないキノコを食べて効果を得られる。Lvで種類が増える
Master Fisher|釣り上げの猶予が延び、大物もかかりやすい
Pro Transporter|荷物を運ぶ速度が上がり、着地の隙も減る
Master Gatherer|採集が速くなり、採集中にのけぞらない
Honey Hunter|ハチミツを1つ多く採れる
Carving Pro|剥ぎ取り中に攻撃を受けてものけぞらない
Divine Blessing|被ダメージを確率で軽減する。Lv5で60%軽減
Palico Rally|オトモの攻撃力と防御力が上がる。最大1.25倍
Botanist|草、実、虫、キノコの採取数が増える。Lvで対象が拡大
Geologist|骨塚や鉱脈などから採れる回数が増える。Lvで対象が拡大
Maximum Might|スタミナ満タンを保つと会心率が上がる。最大+40%
Slinger Capacity|スリンガー弾を多く持てる。Lvで対象が拡大
Stealth|モンスターが自分を見失いやすくなる
Flinch Free|味方の攻撃などによる体勢崩れを防ぐ。Lv3で尻もちも無効
Scoutfly Range Up|導蟲が遠くの対象にも反応する
Speed Crawler|しゃがみ移動が速くなる
Jump Master|ジャンプ中に攻撃されてものけぞらない
Survival Expert|回復ミツムシなど環境生物の回復量が増える。最大+100
Aquatic/Polar Mobility|水場や深雪で動きが鈍らない。Lv3で回避性能も上昇
Cliffhanger|壁登り中のスタミナ消費が半分になる
Blindsider|閃光弾が届く範囲が広がる
Scholar|モンスターの研究レベルが上がりやすい
Entomologist|小型の虫モンスターを素材が採れる形で倒しやすい。Lv3で確実
Effluvia Resistance|瘴気の侵蝕がたまりにくい。Lv3で無効
Scenthound|痕跡から得る調査ゲージが1.5倍
Forager's Luck|珍しい採取ポイントが現れやすい
Detector|珍しい採取ポイントがマップに表示される
Tool Specialist|特殊装具の再使用が早まる。最大-50%
Affinity Sliding|坂を滑ると一定時間、会心率が上がる
Intimidator|小型モンスターに見つかっても襲われにくい
Hasten Recovery|攻撃を当て続けると体力が回復する
Super Recovery|自然回復が赤ゲージを越えて最大まで続く
Poison Duration Up|モンスターにかけた毒が長く続く
Adrenaline|体力40%以下になると一定時間スタミナ消費が減る
Stamina Cap Up|スタミナ上限が通常より高くなる
Critical Element|会心時に火・水・雷・氷・龍の属性ダメージも上がる
Mind's Eye/Ballistics|硬い部位でも弾かれない。遠距離武器は最適距離に早く達する
Bludgeoner|斬れ味が低いほど攻撃力が増す。遠距離武器は殴り攻撃が強化
Non-elemental Boost|属性を持たない武器の攻撃力が上がる
Capture Master|捕獲報酬が増えやすい。途中参加では無効
Guard Up|通常は防げない攻撃もガードできる
Guts|体力が十分あれば、致命的な一撃を一度だけ耐える
Master's Touch|会心が出た攻撃では斬れ味が減らない
Nullify Wind Pressure|すべての風圧を受け付けない
Razor Sharp/Spare Shot|斬れ味の減りが半分になる。弾やビンを消費しないことがある
Critical Status|会心時に毒・麻痺・睡眠・爆破の蓄積も増える
Great Luck|クエスト報酬が高確率で増える。途中参加では無効
Carving Master|剥ぎ取りが1回増える。途中参加では無効
Good Luck|クエスト報酬が増えることがある。途中参加では無効
Bow Charge Plus|弓の溜め段階が1つ増える
Punishing Draw|抜刀攻撃に気絶値が付き、威力も少し上がる
Protective Polish|研いだ直後の一定時間、斬れ味が減らない
BBQ Master|こんがり肉を焼きやすい
Blast Functionality|弓に爆破ビンを付けられる
Elderseal Boost|武器の龍封力が1段階上がる
Para Functionality|弓に麻痺ビンを付けられる
Poison Functionality|弓に毒ビンを付けられる
Sleep Functionality|弓に睡眠ビンを付けられる
Elemental Airborne|ジャンプ攻撃の属性ダメージが上がる
True Razor Sharp/Spare Shot|「業物/弾丸節約」の上位。斬れ味や弾をさらに節約できる
Offensive Guard|直前ガードに成功すると一定時間、攻撃力が上がる。最大1.15倍
Coalescence|状態異常や属性やられから回復すると一定時間強化。Lv3で攻撃+18、属性+90
Frostcraft|納刀中に力がたまり攻撃が強化され、攻撃するたびに減っていく
Element Acceleration|攻撃を当て続けると属性解放Lv2相当と属性値上昇が一定時間発動
True Element Acceleration|攻撃を当て続けると属性解放Lv3相当と属性値上昇が一定時間発動
Gaia's Veil|装衣の着用中、耐震Lv3・風圧耐性Lv3・耳栓Lv3とひるみ無効を得る
True Gaia's Veil|装衣の着用中、耐震Lv3・耳栓Lv5・風圧完全無効とひるみ無効を得る
Dragonvein Awakening|抜刀中に属性・状態異常・会心率が上がる。攻撃で体力を削るが、当て続けると回復する
True Dragonvein Awakening|「龍脈覚醒」の上位。抜刀中の強化量がさらに大きい
True Critical Status|「会心撃【特殊】」の上位。会心時の状態異常蓄積が大きく増える
True Critical Element|「会心撃【属性】」の上位。会心時の属性ダメージが大きく増える
Element Conversion|自分の属性耐性が高いほど、武器の属性値が上がる
All Elemental Resistance|すべての属性耐性が1.2倍になる
Clutch Claw Boost|クラッチクローの武器攻撃で傷をつけやすくなる
Inheritance|「極意」系スキルの上限をまとめて解放する
Transcendance|真・業物/弾丸節約を得て、開始時などに体力とスタミナが+100
Coldproof|寒冷環境の影響を受けない
Provoker|攻撃した時にモンスターの注意を引きやすい
Safe Landing|抜刀中に吹き飛ばされても素早く立て直せる
''')
for en,ja in dict(Fire='火',Water='水',Ice='氷',Thunder='雷',Dragon='龍').items():
    SKILL[en+' Resistance']=f'{ja}耐性が上がる。Lv3で耐性+20、防御力+10'
    SKILL[en+' Attack']=f'武器の{ja}属性値が上がる。Lv6で1.2倍かつ+100'
for en,ja in dict(Poison='毒',Paralysis='麻痺',Sleep='睡眠',Blast='爆破').items():
    SKILL[en+' Attack']=f'{ja}の蓄積値が増える。Lv4で1.3倍かつ+10'
SKILL_JA=P('''
Clutch Claw Boost|傷つけ強化(英名 Clutch Claw Boost)
''') if False else {}
ITEM=P('''
Potion|体力を少し回復する
Mega Potion|体力を大きく回復する
Max Potion|体力を全快し、体力上限も最大にする
Ancient Potion|体力とスタミナを、上限も含めて最大まで回復する
Antidote|毒を治す
Herbal Medicine|毒を治し、体力も少し回復する
Nulberry|属性やられなどを治す
Energy Drink|スタミナを回復し、眠気も覚ます
Ration|スタミナ上限を少し回復する
Rare Steak|スタミナ上限を少し回復する。焼き足りない肉
Well-done Steak|スタミナ上限を大きく回復する
Burnt Meat|スタミナ上限を少し回復する。焼きすぎた肉
Cool Drink|一定時間、暑さによる体力減少を防ぐ
Hot Drink|一定時間、寒さによるスタミナへの影響を防ぐ
Nutrients|体力の上限を少し増やす
Mega Nutrients|体力の上限を大きく増やす
Immunizer|一定時間、自然回復力を高める
Astera Jerky|赤ゲージを素早く回復し、裂傷も治す
Dash Juice|一定時間、スタミナの消費を抑える
Might Seed|短時間、攻撃力が上がる
Demondrug|力尽きるまで攻撃力が上がる
Mega Demondrug|力尽きるまで攻撃力が上がる。鬼人薬の上位
Might Pill|短時間、攻撃力が大きく上がる
Adamant Seed|短時間、防御力が上がる
Armorskin|力尽きるまで防御力が上がる
Mega Armorskin|力尽きるまで防御力が上がる。硬化薬の上位
Adamant Pill|短時間、防御力が大きく上がる
Lifepowder|自分と近くの仲間の体力を回復する
Dust of Life|自分と近くの仲間の体力を大きく回復する
Herbal Powder|自分と近くの仲間の毒を治す
Demon Powder|自分と近くの仲間の攻撃力を一定時間上げる
Hardshell Powder|自分と近くの仲間の防御力を一定時間上げる
Herb|体力をわずかに回復する。回復薬の材料
Antidote Herb|毒を治すことがある。解毒薬の材料
Tranq Bomb|罠にかかった弱った大型モンスターを捕獲する
Flash Pod|強い光で目をくらませ、飛行中のモンスターを落とせる
Screamer Pod|高い音で、音に弱いモンスターをひるませる
Dung Pod|臭いでモンスターを別のエリアへ追い払う
Smoke Bomb|煙で身を隠し、見つかりにくくする
Poison Smoke Bomb|毒の煙を広げる。小型の虫に有効
Farcaster|ベースキャンプへ戻る
Raw Meat|肉焼きに使う。置くとモンスターを誘える
Poisoned Meat|食べたモンスターを毒にする
Tinged Meat|食べたモンスターを麻痺させる
Drugged Meat|食べたモンスターを眠らせる
Barrel Bomb|時間がたつと爆発する小型の爆弾
Bounce Bomb|上に飛び出して爆発する
Mega Bounce Bomb|上に飛び出して爆発する。打上げタル爆弾の上位
Large Barrel Bomb|衝撃を与えると大きく爆発する
Mega Barrel Bomb|衝撃を与えると爆発する、最も強力な設置爆弾
Pitfall Trap|踏んだ大型モンスターを穴に落として足止めする
Shock Trap|踏んだ大型モンスターをしびれさせて足止めする
Boomerang|投げて攻撃する。手元に戻ることがある
Binoculars|遠くを拡大して見る
Powercharm|持っているだけで攻撃力が上がる
Powertalon|持っているだけで攻撃力が上がる。護符と重複可
Armorcharm|持っているだけで防御力が上がる
Armortalon|持っているだけで防御力が上がる。護符と重複可
Whetfish Fin|斬れ味を素早く回復する
Whetfish Fin+|斬れ味を素早く大きく回復する
Sushifish Scale|体力を素早く回復する
Great Sushifish Scale|体力を素早く大きく回復する
Arowana Bait|アロワナ系の魚が食いつきやすい釣りエサ
Gunpowderfish Bait|火薬を持つ魚が食いつきやすい釣りエサ
Goldenfish Bait|黄金系の魚が食いつきやすい釣りエサ
First-aid Med|体力を回復する支給品
First-aid Med+|体力を大きく回復する支給品
Throwing Knife|投げて小さなダメージを与える
Poison Knife|投げて当てると毒を蓄積させる
Sleep Knife|投げて当てると睡眠を蓄積させる
Paralysis Knife|投げて当てると麻痺を蓄積させる
Tranq Knife|投げて使う捕獲用の麻酔。罠と組み合わせる
Normal Ammo 2|扱いやすい単発の弾
Normal Ammo 3|威力の高い単発の弾
Sticky Ammo 1|刺さったあと爆発する。頭部なら気絶も狙える
Cluster Bomb 1|着弾後に小型爆弾をばらまく
Flaming Ammo|火属性の弾
Water Ammo|水属性の弾
Thunder Ammo|雷属性の弾
Freeze Ammo|氷属性の弾
Dragon Ammo|龍属性の弾。貫通する
Wyvern Ammo|至近距離で大きな爆発を起こす
Slicing Ammo|着弾後に斬撃が発生し、尻尾も切れる
Tranq Ammo|罠にかけたモンスターの捕獲に使う
Demon Ammo|当てた仲間の攻撃力を上げる
Armor Ammo|当てた仲間の防御力を上げる
Close-range Coating|近距離での矢の威力を上げる
Power Coating|矢の威力を上げる
Poison Coating|矢に毒を付ける
Paralysis Coating|矢に麻痺を付ける
Sleep Coating|矢に睡眠を付ける
Blast Coating|矢に爆破を付ける
''')
for n in (1,2,3):
    ITEM[f'Pierce Ammo {n}']='体を貫いて連続で当たる弾'
    ITEM[f'Spread Ammo {n}']='近距離で広がり、複数の弾が当たる'
    ITEM[f'Sticky Ammo {n}']=ITEM['Sticky Ammo 1']; ITEM[f'Cluster Bomb {n}']=ITEM['Cluster Bomb 1']
for n in (1,2):
    for a,b in dict(Poison='毒を蓄積させる弾',Paralysis='麻痺を蓄積させる弾',Sleep='睡眠を蓄積させる弾',Exhaust='スタミナを奪い、気絶も狙える弾',Recover='当てた仲間の体力を回復する弾').items(): ITEM[f'{a} Ammo {n}']=b
for a,b in {'EZ Ration':'Ration','EZ Lifepowder':'Lifepowder','EZ Dust of Life':'Dust of Life','EZ Max Potion':'Max Potion','EZ Large Barrel Bomb':'Large Barrel Bomb','EZ Shock Trap':'Shock Trap','EZ Pitfall Trap':'Pitfall Trap','EZ Herbal Powder':'Herbal Powder','EZ Demon Powder':'Demon Powder','EZ Hardshell Powder':'Hardshell Powder','EZ Flash Pod':'Flash Pod','EZ Screamer Pod':'Screamer Pod','EZ Dung Pod':'Dung Pod','EZ Farcaster':'Farcaster','EZ Tranq Bomb':'Tranq Bomb'}.items(): ITEM[a]=ITEM[b]+'(支給品)'
TOOL=P('''
Ghillie|モンスターから見つからなくなる。攻撃や被弾で解ける
Temporal|攻撃を自動でかわす。かわすたびに効果時間が減る
Health|周囲を回復する煙を出す設置型の装具
Rocksteady|攻撃されてものけぞらず、受けるダメージも減る
Challenger|モンスターの注意を引きつける
Vitality|一定量のダメージを肩代わりする
Fireproof|火耐性が上がり、火の被害を抑える
Waterproof|水耐性が上がり、水場でも動きやすい
Iceproof|氷耐性が上がり、氷の被害を抑える
Thunderproof|雷耐性が上がり、雷の被害を抑える
Dragonproof|龍耐性が上がり、龍の被害を抑える
Cleanser|周囲の状態異常を治す煙を出す設置型の装具
Glider|滞空時間が延び、ジャンプ攻撃と乗りが強化される
Evasion|回避の無敵が伸び、攻撃をかわすと攻撃力が上がる
Impact|攻撃に気絶とスタミナ奪取の効果が加わる
Apothecary|毒・麻痺・睡眠・爆破の蓄積が増える
Immunity|状態異常や属性やられを防ぐ
Affinity|周囲の会心率を上げる煙を出す設置型の装具
Bandit|攻撃でモンスターが素材を落とすことがある
Assassin's|移動が速くなり、不意打ちの威力が上がる
''')
