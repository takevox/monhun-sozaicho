{
const VER=document.currentScript?.src.match(/\?v=\w+/)?.[0]||''; // stamp.py が付ける版の印
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
let RK={LR:'下位',HR:'上位',MR:'マスター'};
const EL=['火','水','雷','氷','龍'];
const SHC=['#d3302f','#e8822b','#e5cf3a','#62b544','#3b7fd6','#f2f2f2','#a05fd0'],SHN=['赤','橙','黄','緑','青','白','紫'];
const RC=['#6b7672','#6b7672','#6f7f78','#7d8a3a','#3f8a4c','#2f8886','#5267b5','#7d57ad','#b0653a','#a8447c','#2d7fae','#b98a1c','#3b4c8f'];
const CC={Gray:'#707b78',White:'#8c9895',Blue:'#3a72b8',Gold:'#ad8415',Red:'#c03c34',Beige:'#a08758',Violet:'#8255ac',Cyan:'#2b8c9e',Green:'#3f8a4c',DarkRed:'#8a2c2c',DarkBeige:'#7d6842',Pink:'#c0588c',LightBeige:'#a99467',DarkGreen:'#2d6240',Orange:'#c46a24',Lime:'#73902b',Yellow:'#a8901c',DarkBlue:'#2f4a8f',DarkPurple:'#573a7c'};
// 独自に描いた簡易アイコン(24×24)
const IC={'大剣':'M5 19l3-3M7 14l3 3M8 15L17 3l4 0 0 4L10 17','太刀':'M3 21l4-4M6 15l3 3M7 16C13 12 18 8 21 3','片手剣':'M3 21l3-3M5 16l3 3M7 17L15 6l2 0 0 2L8 18M14 14h7v4l-3.500 3-3.500-3z','双剣':'M4 21L17 4M20 21L7 4M3 17l4 3M21 17l-4 3','ハンマー':'M4 21L13 10M10 5l8 7 3-4-8-6z','狩猟笛':'M4 21l8-9M11 5c4-3 9 0 9 5s-6 6-9 3-3-6 0-8M14 8l3 3','ランス':'M3 21l5-5M6 13l5 5M8 14L21 3 11 17','ガンランス':'M3 21l5-5M6 13l5 5M8 14l9-9 3 3-9 9M17 5l3-2 1 2-1 3','スラッシュアックス':'M4 21L15 7M12 4c4-2 8 0 8 5l-5 1-4-4z','チャージアックス':'M4 21L12 11M9 10l5 5M12 11l7-8 2 2-7 8M4 4h6v5L7 12 4 9z','操虫棍':'M3 21L18 6M18 6l3-3M16 4l4 4M6 5c2-2 5 0 4 2S6 10 5 8M5 8L3 10','ライトボウガン':'M3 12h15l3-2M6 12l-2 6h3l2-6M15 7v9','ヘビィボウガン':'M2 9h17v5H2zM19 10h3v3h-3M7 14l-2 6h4l1-6','弓':'M6 3c12 2 14 12 15 15M6 3l15 15M4 20L16 8M4 20v-4M4 20h4','頭防具':'M5 19v-8a7 7 0 0114 0v8h-4v-6H9v6z','胴防具':'M7 4l5 3 5-3 4 4-3 3v9H6v-9L3 8z','腕防具':'M8 3h8l1 9-2 8H9l-2-8zM7 12h10','腰防具':'M4 6h16v4H4zM5 10l-2 9h6l3-7 3 7h6l-2-9','脚防具':'M7 3h9v11l5 4v3H7z','護石':'M12 2v4M12 6l6 6-6 9-6-9zM6 12h12','装飾品':'M7 4h10l4 6-9 11L3 10zM3 10h18','猟虫':'M12 8v11M12 8c-3-6-9-5-9-1s6 5 9 4c3 1 9 0 9-4s-6-5-9 1M9 4L7 2M15 4l2-2','特殊装具':'M9 3h6l5 17c-5 2-11 2-16 0zM9 3l3 5 3-5','鉱石':'M4 16l4-10 8-2 5 9-6 7zM8 6l4 7 9 0M12 13l3 7','骨':'M6 9a2.500 2.500 0 113-3l9 9a2.500 2.500 0 11-3 3z','鱗・皮':'M4 5c6 0 6 4 8 4s2-4 8-4c0 8-3 13-8 15C7 18 4 13 4 5zM12 9v11','甲殻':'M3 17C3 9 7 5 12 5s9 4 9 12zM8 17c0-6 2-9 4-12M16 17c0-6-2-9-4-12','牙・爪・角':'M6 4c8 1 13 7 13 16C11 19 6 13 6 4z','翼・尾':'M3 19C4 9 11 4 21 4c-2 3-2 5-2 7-3 0-4 1-5 4-3-1-6 0-11 4z','袋・体液':'M9 3h6l-1 4c4 2 6 5 6 8 0 4-4 6-8 6s-8-2-8-6c0-3 2-6 6-8z','宝玉・逆鱗':'M12 3a9 9 0 100 18 9 9 0 000-18M8 9c1-2 3-3 5-3','チケット・コイン':'M3 7h18v4a2 2 0 000 3v4H3v-4a2 2 0 000-3zM14 7v11','植物・虫':'M12 21V10M12 13C6 13 4 9 4 5c5 0 8 3 8 8M12 11c0-4 3-7 8-7 0 5-3 8-8 8','龍脈石':'M12 2l6 7-3 12H9L6 9zM6 9h12','強化の珠':'M12 4a8 8 0 100 16 8 8 0 000-16M8 12h8M12 8v8','道具・調合素材':'M9 3h6M10 3v5l-5 9c-1 2 0 4 2 4h10c2 0 3-2 2-4l-5-9V3M7 15h10','弾・ビン':'M8 21V10c0-4 2-6 4-8 2 2 4 4 4 8v11zM8 17h8','支給品':'M4 8h16v12H4zM4 8l3-4h10l3 4M12 8v12'};
const icon=d=>`<span class="ic" style="--c:${d.g=='e'&&!d.c?RC[d.r]||RC[0]:CC[d.c]||RC[d.r]||RC[0]}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${IC[d.k]||'M12 3l9 9-9 9-9-9z'}"/></svg></span>`;
let D,I={},SRC={},SK,MO,QU,FI,USE={},KID={},shown=[],cur=null,rec=0,useK='',useN=40,tab='perf',rank='';
let mp={f:0,ctx:null,area:0,fl:''};
const F={q:'',qn:true,qm:false,g:'',kind:'',rare:'',lim:'',dlc:'',mats:[],skill:'',elem:'',js:'',sort:'id',desc:false};
let myFl={};try{myFl=JSON.parse(localStorage.getItem('mhw-floors')||'{}')}catch{}
/* 追跡リスト: 作品ごとに別々に保存する。GAME を切り替えると別のリストになり、混ざらない */
// cfg: mr=最上位ランクの短い呼び名, rk=ランク表示, first=最初に開く項目
const GAMES={
  // 新しい作品を上に並べる(ワイルズ2025年、ライズ2021年、ワールド2018年)
  wilds:{n:'ワイルズ',full:'モンスターハンターワイルズ',sub:'本編と無料アップデート',dir:'data/wilds/',key:'wilds-state',ranks:['LR','HR'],mr:'',rk:d=>d.st?RK[d.st[1]]:d.g=='e'?d.r>=5?'上位':'下位':'—',first:'煌雷竜の逆鱗',eye:'エリアを番号順に並べた独自の模式図です。使用したデータには、エリアごとの採集場所と生息モンスターがまだ入っていません。'},
  rise:{n:'ライズ',full:'モンスターハンターライズ',sub:'サンブレイク対応',dir:'data/rise/',key:'rise-state',ranks:['LR','HR','MR'],mr:'MR',rk:d=>d.mr?'マスター':d.st?RK[d.st[1]]:d.g=='e'?d.r>=4?'上位':'下位':'—',first:'夜刀【月影】',eye:'点の位置は採集場所の座標から描いた独自の図です。地形そのものは描いていません。どのエリアの採集場所かは、近さから推定しています。'},
  mhw:{n:'ワールド',full:'モンスターハンターワールド',sub:'アイスボーン対応',dir:'data/',key:'mhw-state',ranks:['LR','HR','MR'],mr:'G級',rk:d=>d.mr?'G級(マスター)':d.st?RK[d.st[1]]+'(G級以外)':d.r?'G級以外':'—',first:'飛竜刀【紅葉】',eye:'エリアを番号順に並べた独自の模式図です。実際の地形や位置関係は表していません。階層は公開記事で確認できた分だけです。'}};
let GAME='mhw',G=GAMES.mhw,CAT={};
/* 名前の表記。項目・モンスター・スキル・クエスト・場所の名前だけを切り替え、画面の説明は日本語のまま */
let LANG='ja',E={m:[],s:[],q:[],w:{}};try{if(localStorage.getItem('hunt-lang')=='en')LANG='en'}catch{}
const pl=x=>LANG=='en'?E.w[x]||x:x; // 場所とシリーズ名。元の日本語は照合に使うので、表示の時だけ置き換える
function names(){const en=LANG=='en';D.forEach(d=>d.n=en?d.e:d.j);[[MO,E.m],[SK,E.s],[QU,E.q]].forEach(([a,b])=>a.forEach((x,i)=>{x.j??=x.n;x.n=en&&b[i]||x.j}))}
function setLang(l,keep=true){
  LANG=l;if(keep)try{localStorage.setItem('hunt-lang',l)}catch{}langUI();if(!cur)return;names();skillOpts();dlcOpts();
  const y=$('#rows').scrollTop,z=$('#recipe').scrollTop,c=mp.ctx;controls();filter();$('#rows').scrollTop=y;rows();
  if(c)mp.ctx=c.kind=='mon'?ctxMon(c.ref):c.kind=='gather'?ctxGather(c.ref):ctxTrack();
  recipe();info();$('#recipe').scrollTop=z;mode($('#mode [aria-pressed=true]').dataset.m);
}
const langUI=()=>$$('[data-lang]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.lang==LANG));
const skillOpts=()=>{const u=new Set(D.flatMap(d=>[...(d.sk||[]),...(d.bo?.s||[])].map(x=>x[0]))),v=F.skill;$('#skill').innerHTML='<option value="">すべて</option>'+SK.map((x,i)=>[x.n,i]).filter(x=>u.has(x[1])).sort((a,b)=>a[0].localeCompare(b[0],LANG)).map(x=>`<option value="${x[1]}">${esc(x[0])}</option>`).join('');$('#skill').value=v};
/* 同じ名前で性能だけ違う項目は、一覧では1件にまとめる。gk はまとまりの代表の番号 */
let VG={};
const cn=id=>I[id]?.gk||id,vers=d=>VG[d.gk]||[d];
const verName=(d,v)=>new Set(v.map(x=>!!x.mr)).size>1?d.mr?'マスター版':'通常版':d.at?`攻撃${d.rw}・会心${d.af}%`:`スキル${d.sk?.length||0}種`;
const rowOf=d=>shown.findIndex(x=>x.gk==d?.gk);
const gameOf=id=>id.startsWith('wilds-')?'wilds':id.startsWith('rise-')?'rise':'mhw';
let TR={};try{TR=JSON.parse(localStorage.getItem('hunt-track')||'{}')||{}}catch{}
const tl=()=>Array.isArray(TR[GAME])?TR[GAME]:(TR[GAME]=[]),isT=id=>tl().includes(cn(id));
// 追跡中の装備が使う素材は自動で追跡する。装備を外せば一緒に外れるよう、保存せずに毎回求める
let AT=new Map;
const useRec=d=>d.R?.find(x=>x.p)||d.R?.[0];
function autoT(){AT=new Map;tl().forEach(t=>{const d=I[t];if(d?.g=='e')useRec(d)?.m.forEach(([m,n])=>AT.set(m,[...(AT.get(m)||[]),[t,n]]))})}
const seen=id=>isT(id)||AT.has(id);
const why=id=>AT.has(id)?AT.get(id).map(([t,n])=>`${I[t].n}に×${n}`).join('、'):'';
function toggleT(id){id=cn(id);TR[GAME]=isT(id)?tl().filter(x=>x!=id):[...tl(),id];try{localStorage.setItem('hunt-track',JSON.stringify(TR))}catch{}
  autoT();tcount();if(F.g=='t'){const y=$('#rows').scrollTop;filter();$('#rows').scrollTop=y}rows();if(!$('#track').hidden)track();const b=$('#tbtn');if(b)b.outerHTML=tbtn(cur);const w=$('#why');if(w)w.outerHTML=whyRow(cur)}
/* お気に入り。追跡とは別の、すぐ開くためのしおり。作品ごとに分けてブラウザに保存する */
let FV={};try{FV=JSON.parse(localStorage.getItem('hunt-fav')||'{}')||{}}catch{}
const fl=()=>Array.isArray(FV[GAME])?FV[GAME]:(FV[GAME]=[]),isF=id=>fl().includes(cn(id));
const STAR='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3l2.7 5.9 6.3.7-4.7 4.3 1.3 6.3L12 17l-5.6 3.2 1.3-6.3L3 9.600l6.300-.700z"/></svg>';
const fbtn=d=>`<button id="fbtn" class="star" data-fv="${d.id}" aria-pressed="${isF(d.id)}" aria-label="${isF(d.id)?'お気に入りから外す':'お気に入りに入れる'}" title="${isF(d.id)?'お気に入りから外す':'お気に入りに入れる'}">${STAR}</button>`;
const fcount=()=>{const n=fl().filter(x=>I[x]).length,b=$('#favbtn');b.innerHTML=STAR+(n?`<span>${n}</span>`:'');b.setAttribute('aria-label',`お気に入りだけ表示(${n}件)`)};
function toggleF(id){id=cn(id);const had=document.activeElement?.id=='fbtn';FV[GAME]=isF(id)?fl().filter(x=>x!=id):[...fl(),id];try{localStorage.setItem('hunt-fav',JSON.stringify(FV))}catch{}
  fcount();if(F.g=='s'){const y=$('#rows').scrollTop;controls();filter();$('#rows').scrollTop=y}rows();const b=$('#fbtn');if(b&&cur){b.outerHTML=fbtn(cur);if(had)$('#fbtn').focus()}}
// 他の条件を外して、お気に入りを全部出す。もう一度押すと全部の一覧に戻る
function favs(){const open=$('main').dataset.view=='list'||!matchMedia('(max-width:640px)').matches,on=F.g=='s'&&open;noCond();F.g=on?'':'s';refresh();if(!on)view('list')}
const EYE='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 12c3-5 6-7 10-7s7 2 10 7c-3 5-6 7-10 7s-7-2-10-7z"/><circle cx="12" cy="12" r="3.2"/></svg>';
const tbtn=d=>{const l=isT(d.id)?'追跡中。押すと追跡をやめる':AT.has(d.id)?'自動で追跡中。押すと手動でも追跡する':'追跡する';return`<button id="tbtn" data-tr="${d.id}" aria-pressed="${isT(d.id)}"${AT.has(d.id)?' data-auto':''} aria-label="${l}" title="${l}">${EYE}</button>`};
const whyRow=d=>`<p class="unl" id="why"${AT.has(d.id)?'':' hidden'}><span>追跡中の装備の素材</span>${AT.has(d.id)?AT.get(d.id).map(([t,n])=>link(t)+' ×'+n).join('、'):''}</p>`;
const tcount=()=>{const n=new Set([...tl().filter(x=>I[x]),...AT.keys()]).size;['#grp [data-g=t]','#mode [data-m=track]'].forEach(s=>$(s).textContent='追跡'+(n?' '+n:''))};
const norm=s=>s.normalize('NFKC').toLowerCase().replace(/[ぁ-ゖ]/g,c=>String.fromCharCode(c.charCodeAt(0)+96)).replace(/\s+/g,'');
const RKC=d=>G.rk(d);
const star=q=>q.s?`${RK[q.r]}★${q.s}`:RK[q.r]+(q.ch?` 第${q.ch}章`:'');
const cond=u=>u?`${u.slice(0,2)}${u.slice(2)}以上`:'';
const gb=d=>(d.mr?`<i class="g">${G.mr}</i>`:'')+(d.lm?`<i class="g ${d.lm=='d'?'dl':'ev'}">${d.lm=='d'?'DLC':'イベント'}</i>`:'');
// 入手が限られる理由。lm は d=DLCや特典、v=イベント(build_limit.py が付ける)。mr は有料の拡張コンテンツが要る
const EXP={mhw:'アイスボーン',rise:'サンブレイク'},LIM={E:()=>`拡張コンテンツ(${EXP[GAME]})が必要`,d:()=>'DLC・購入特典だけ',v:()=>'イベント・コラボ限定',N:()=>'DLC等の条件なし'};
const inL=(d,l)=>l=='E'?!!d.mr:l=='N'?!d.mr&&!d.lm:d.lm==l;
// 収録DLC。値は 'E'(拡張コンテンツ) か、DLCの正式な日本語名
const inD=(d,v)=>v=='E'?!!d.mr:!!d.dn?.includes(v);
function dlcOpts(){
  const n=v=>new Set(D.filter(d=>inD(d,v)).map(d=>d.gk)).size,o=(v,t)=>`<option value="${esc(v)}">${esc(t)} (${n(v).toLocaleString()})</option>`;
  const L=[...new Set(D.flatMap(d=>d.dn||[]))],K=[['重ね着装備',/重ね着装備/],['重ね着武器',/重ね着武器/],['装備・武器',/追加(装備|武器)/],['特典',/./]],s=new Set,g=K.map(([t,r])=>[t,L.filter(x=>!s.has(x)&&r.test(x)&&s.add(x))]);
  const E=D.some(d=>d.mr);$('#dlc').closest('.fr').hidden=!E&&!L.length;
  $('#dlc').innerHTML='<option value="">すべて</option>'+(E?`<optgroup label="拡張コンテンツ">${o('E',EXP[GAME])}</optgroup>`:'')+g.filter(x=>x[1].length).map(([t,a])=>`<optgroup label="${t}">${a.map(v=>o(v,dn1(v))).join('')}</optgroup>`).join('');$('#dlc').value=F.dlc;
}
const dn1=v=>{const x=pl(v);return LANG=='en'?x:x.replace(/^(.*?)「(.*)」$/,(_,a,b)=>b+(/^【(.*)】/.test(a)?`(${a.match(/^【(.*?)】/)[1]})`:''))};
function limRow(d){
  const L=[],dl=d.dn?.length?`<p class="unl lim"><span>収録DLC</span>${d.dn.map(n=>`<b>${esc(pl(n))}</b>`).join('')}${d.lm?'':'DLCがなくても、ゲーム内で作れます。'}</p>`:'';
  if(d.lm=='d')L.push('<b>DLC・購入特典だけ</b>有料のダウンロードコンテンツ、予約や購入の特典、ほかのゲームとの連動などで配られたものです。ゲーム内では作れません。');
  if(d.lm=='v'){const m=[...new Set((R=>R?[...R.m.map(x=>x[0]),R.p]:[])((d.R||[])[rec]))].filter(i=>i&&I[i].lm);L.push(`<b>イベント・コラボ限定</b>${m.length?`${m.map(i=>`「${esc(I[i].n)}」`).join('')}が必要です。`:''}イベントクエスト、季節の催し、コラボの報酬です。配信や開催の時期によっては入手できません。`)}
  if(d.mr)L.push(`<b>${EXP[GAME]}が必要</b>有料の拡張コンテンツを持っていないと入手できません。`);
  return L.map(x=>`<p class="unl lim"><span>入手条件</span>${x}</p>`).join('')+dl+(d.ly||d.at===0?'<p class="unl"><span>補足</span>見た目だけを変える「重ね着」です。攻撃力や防御力はありません。</p>':'');
}
const link=id=>`<button class="lk" data-go="${id}">${esc(I[id].n)}</button>`;
const stat=(d)=>({at:d.rw,def:d.d?.[1]??d.d?.[0],rare:d.r,af:d.at?d.af:undefined,el:d.el?.[0]?.[1],nm:d.R?.[0]?.m.length,sell:d.sell})[F.sort];
const SORT=[['id','図鑑の並び'],['name','名前'],['rare','レア度'],['at','基礎攻撃力'],['af','会心率'],['el','属性値'],['def','防御力(最大)'],['nm','必要素材の種類数'],['sell','売値']];

// 種類の選択肢のまとまり。ここにない種類は「その他」に出る
const KG=[['w','武器','大剣 太刀 片手剣 双剣 ハンマー 狩猟笛 ランス ガンランス スラッシュアックス チャージアックス 操虫棍 ライトボウガン ヘビィボウガン 弓'],['a','防具','頭防具 胴防具 腕防具 腰防具 脚防具'],['o','その他の装備','護石 装飾品 猟虫 特殊装具'],['m','モンスターの素材','鱗・皮 甲殻 牙・爪・角 翼・尾 骨 袋・体液 宝玉・逆鱗 端材'],['g','採集の素材','鉱石 植物・虫 食材 龍脈石'],['r','報酬・その他の素材','チケット・コイン 強化の珠 鑑定品 換金・交易品 精算アイテム 部屋の飾り その他の素材'],['i','道具','道具・調合素材 弾・ビン 支給品']].map(([k,n,l])=>[k,n,l.split(' ')]);
const inK=d=>!F.kind||(F.kind[0]=='*'?(F.kind=='*z'?!KG.some(g=>g[2].includes(d.k)):KG.find(g=>g[0]==F.kind[1])?.[2].includes(d.k)):d.k==F.kind);
const kindName=v=>v[0]=='*'?KG.find(g=>g[0]==v[1])?.[1]||'その他':v;
let KO=new Set; // 開いているカテゴリ
// 種類のツリー。カテゴリを選ぶとその中の種類すべて、下の段を選ぶとその種類だけになる
function kindTree(){
  const c={},g=new Set;D.forEach(d=>{if((!F.g||inG(d))&&!g.has(d.gk)){g.add(d.gk);c[d.k]=(c[d.k]||0)+1}});
  const known=new Set(KG.flatMap(g=>g[2])),rest=Object.keys(c).filter(k=>!known.has(k)),n=x=>x.toLocaleString();
  const T=[...KG,...(rest.length?[['z','その他',rest]]:[])].map(([k,t,l])=>[k,t,l.filter(x=>c[x])]).filter(g=>g[2].length);
  if(F.kind&&!T.some(([k,,l])=>F.kind=='*'+k||l.includes(F.kind)))F.kind='';
  $('#kindb').innerHTML=`<span>${F.kind?esc(kindName(F.kind)):'すべて'}</span><svg class="ar" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>`;
  const it=(v,t,q,cl)=>`<button class="${cl}" data-kind="${esc(v)}" aria-pressed="${F.kind==v}"><span>${esc(t)}</span><small>${n(q)}</small></button>`;
  const at=document.activeElement?.closest?.('#kindp')&&document.activeElement.dataset,y=$('#kindp').scrollTop;
  $('#kindp').innerHTML=`<div class="kr">${it('','すべて',Object.values(c).reduce((a,b)=>a+b,0),'ka')}</div>`+T.map(([k,t,l])=>{const o=KO.has(k);
    return`<div class="kr"><button class="kx" data-kx="${k}" aria-expanded="${o}" aria-label="${t}の種類を${o?'閉じる':'開く'}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg></button>${it('*'+k,t,l.reduce((s,x)=>s+c[x],0),'kc')}</div>${o?`<div class="kl" role="group" aria-label="${t}">${l.map(x=>it(x,x,c[x],'kk')).join('')}</div>`:''}`}).join('');
  $('#kindp').scrollTop=y;
  if(at)(at.kx!=null?$(`#kindp [data-kx="${at.kx}"]`):[...$$('#kindp [data-kind]')].find(b=>b.dataset.kind==at.kind))?.focus({preventScroll:true});
}
function kindOpen(o,back){
  if(o==!$('#kindp').hidden)return;
  if(o){const g=KG.find(g=>g[2].includes(F.kind));if(g)KO.add(g[0]);if(F.kind[0]=='*')KO.add(F.kind[1]);kindTree()}
  $('#kindp').hidden=!o;$('#kindb').setAttribute('aria-expanded',o);
  if(o){const b=$('#kindp [data-kind][aria-pressed=true]');b?.focus({preventScroll:true});b?.scrollIntoView({block:'nearest'})}else if(back)$('#kindb').focus();
}
/* 一覧 */
const inG=d=>F.g=='t'?seen(d.id):F.g=='s'?isF(d.id):d.g==F.g;
let MQ=new Map; // 必要素材の名前で見つかった項目 → 当てはまった素材
function filter(){
  const q=norm(F.q);MQ=new Map;if(q&&F.qm)for(const i in USE)if(I[i].z.includes(q))USE[i].forEach(u=>MQ.has(u)||MQ.set(u,i));
  shown=D.filter(d=>(!F.g||inG(d))&&inK(d)&&(!F.rare||(F.rare=='G'?d.mr:F.rare=='U'?d.u:d.r==F.rare))&&(!F.lim||inL(d,F.lim))&&(!F.dlc||inD(d,F.dlc))&&(!q||F.qn&&d.z.includes(q)||MQ.has(d.id))
    &&F.mats.every(m=>d.R?.some(r=>r.m.some(x=>x[0]==m)))&&(F.skill===''||d.sk?.some(s=>s[0]==F.skill)||d.bo?.s.some(s=>s[0]==F.skill))&&(!F.elem||(F.elem=='無'?d.at&&!d.el:d.el?.some(e=>e[0]==F.elem)))&&(!F.js||fits(d,...F.js.split('|'))));
  const s=F.desc?-1:1;
  if(F.sort=='name')shown.sort((a,b)=>s*a.n.localeCompare(b.n,LANG));
  else if(F.sort!='id'){const v=new Map(shown.map(d=>[d,stat(d)]));shown.sort((a,b)=>{const x=v.get(a),y=v.get(b);return(x==null)-(y==null)||(x==null?0:s*(x-y))||a.i-b.i})} // 値のない項目は消さず、いつも末尾に置く
  else if(F.desc)shown.reverse();
  {const g=new Set;shown=shown.filter(d=>!g.has(d.gk)&&g.add(d.gk))} // 並べ替えた後に、まとまりの先頭だけを残す
  $('#hits').innerHTML='<small>結果</small> '+shown.length.toLocaleString()+'件';chips();
  $('#pad').style.height=shown.length*52+'px';$('#rows').scrollTop=0;rows();
}
const side=d=>!['id','name','rare'].includes(F.sort)&&stat(d)==null?'—':F.sort=='sell'?`${d.sell} z`:F.sort=='nm'?`${stat(d)} 種`:F.sort=='af'?`${d.af}%`:F.sort=='el'?`${d.el[0].join(' ')}`:d.at?`攻 ${d.rw}`:d.d?`防 ${d.d[1]??d.d[0]}`:'';
// 効いている条件を1つずつ外せる札にする。並び替えは条件ではないので含めない
function chips(){
  const t=(i,l)=>F[i]!==''&&F[i]!=null?[[i,l,i=='lim'?LIM[F.lim]():i=='dlc'?F.dlc=='E'?EXP[GAME]:pl(F.dlc):$('#'+i).selectedOptions[0]?.text||F[i]]]:[];
  const L=[...(F.g=='s'?[['g','','お気に入りだけ']]:F.g?[['g','分類',{m:'素材',i:'アイテム',e:'装備',t:'追跡中'}[F.g]]]:[]),...(F.q?[['q',[F.qn&&'名前',F.qm&&'必要素材'].filter(Boolean).join('・'),F.q]]:[]),...(F.kind?[['kind','種類',kindName(F.kind)+(F.kind[0]=='*'?'すべて':'')]]:[]),...t('rare','レア度'),...t('lim','入手条件'),...t('dlc','収録DLC'),...F.mats.map(m=>['m:'+m,'必要素材',I[m].n]),...t('skill','スキル'),...t('elem','属性'),...(F.js?[['js','装飾品',`${F.js.split('|')[1].replace('スロット用','スロットの')}【${F.js[0]}】以下`]]:[])];
  $('#chips').innerHTML='<h2>現在の条件</h2>'+(L.length?'':'<span class="no-c">なし(すべて表示)</span>')+L.map(([k,l,v])=>`<button data-rm="${esc(k)}" aria-label="${esc((l?l+': ':'')+v)}の条件を外す">${l?`<span>${l}:</span>`:''}${esc(v)} <b aria-hidden="true">×</b></button>`).join('')+(L.length>1?'<button id="clear">すべて解除</button>':'');
}
const noCond=()=>{Object.assign(F,{q:'',kind:'',rare:'',lim:'',dlc:'',mats:[],skill:'',elem:'',js:'',g:''})};
const DIR={id:['図鑑順','逆順'],get name(){return LANG=='en'?['A→Z','Z→A']:['あ→ん','ん→あ']}};
function rows(){
  const b=$('#rows'),a=Math.max(0,(b.scrollTop/52|0)-4),n=(b.clientHeight/52|0)+10;
  $('#pad').innerHTML=shown.slice(a,a+n).map((d,i)=>`<div class="row" style="top:${(a+i)*52}px" aria-current="${d.gk==cur?.gk}"><button class="rowb" data-go="${d.id}">${icon(d)}<span><b>${isF(d.id)?'<i class="fm" title="お気に入り">★</i>':''}${esc(d.n)}</b><small>${gb(d)}${esc(d.k)}${d.r?'・レア'+d.r:''}${d.u?'・'+cond(d.u):''}${vers(d).length>1?'・性能違い'+vers(d).length+'種':''}${MQ.has(d.id)&&!(F.qn&&d.z.includes(norm(F.q)))?'・素材: '+esc(I[MQ.get(d.id)].n):''}${F.g=='t'&&AT.has(d.id)?'・'+esc(why(d.id)):''}</small></span><em>${esc(side(d))}</em></button>${F.g=='s'?`<button class="eye star" data-fv="${d.id}" aria-pressed="true" aria-label="${esc(d.n)}をお気に入りから外す">${STAR}</button>`:`<button class="eye" data-tr="${d.id}" aria-pressed="${isT(d.id)}"${AT.has(d.id)?' data-auto':''} title="${esc(!isT(d.id)&&AT.has(d.id)?'追跡中の装備の素材: '+why(d.id):'')}" aria-label="${esc(d.n)}を${isT(d.id)?'追跡リストから外す':AT.has(d.id)?'単独でも追跡する(装備の素材として追跡中)':'追跡リストに入れる'}">${EYE}</button>`}</div>`).join('')||(`<p>${F.g=='s'&&!fl().length?'お気に入りはまだありません。項目を開いて、名前の横の星を押すと、ここに並びます。':F.g=='t'&&!tl().length?'追跡リストは空です。項目を開いて「追跡する」を押すと、ここに並びます。':'条件に合う項目がありません。'}</p>`+(F.g=='t'&&!tl().length||F.g=='s'&&!fl().length||!$('#chips button')?'':'<button id="clear2">条件をすべて解除</button>'));if(!shown.length)$('#pad').innerHTML=`<div class="none">${$('#pad').innerHTML}</div>`;
}
function controls(){
  $$('#grp button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.g==F.g));$('#favbtn').setAttribute('aria-pressed',F.g=='s');
  kindTree();
  $('#rare').value=F.rare;$('#lim').value=F.lim;$('#dlc').value=F.dlc;$('#qn').setAttribute('aria-pressed',F.qn);$('#qm').setAttribute('aria-pressed',F.qm);$('#q').placeholder=[F.qn&&'名前',F.qm&&'必要素材'].filter(Boolean).join('・')+'で検索';$('#skill').value=F.skill;$('#elem').value=F.elem;$('#sort').value=F.sort;$('#q').value=F.q;
  $$('[data-eq]').forEach(x=>x.hidden=F.g=='m'||F.g=='i');{const l=DIR[F.sort]||['小さい順','大きい順'];$('#dir').textContent=l[+F.desc];$('#dir').setAttribute('aria-label',`並び順: ${l[+F.desc]}。押すと${l[+!F.desc]}`)}
}
const refresh=()=>{controls();filter();save()};

/* レシピ */
const node=(id,x='',c='')=>`<button class="node ${c}" data-go="${id}">${icon(I[id])}<span>${esc(I[id].n)}${x}${gb(I[id])}</span></button>`;
const haveSrc=id=>['l','m','q'].find(k=>SRC[id]?.[k]?.length);
// カードの最下行のアクション。★と追跡は、カードの右肩に置く。「詳細」は、詳細パネルが隠れている幅だけに出す
const side3=d=>{const t=haveSrc(d.id),m=subjects().length,u=(USE[d.id]||[]).length,b=(a,on,l,no,p,x)=>`<button ${a}${on?'':' disabled'} aria-label="${on?l:no}" title="${on?l:no}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${p}"/></svg>${x}</button>`;
  return`<div class="sd${t||m||u?'':' sdx'}" role="group" aria-label="この項目の操作">${b('data-tab="perf" class="ph"',1,'詳細を見る','','M4 4h16v16H4zM14 4v16','詳細')}${b(`data-tab="${t}"`,t,'入手先を見る','入手先の情報はありません','M12 3v11M7.500 9.500L12 14l4.500-4.500M4 14v6h16v-6','入手先')}${b('data-m="map"',m,'マップで見る','マップに出せる場所はありません','M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2zM9 4v14M15 6v14','マップ')}${b(`data-mat="${d.id}"`,u,'一覧をこの素材で絞り込む','これを素材にするものはありません','M4 6h16M7 12h10M10 18h4','絞り込み')}</div>`};
function recipe(){
  const d=cur,R=d.R||[],r=R[rec]||null,kids=KID[d.id]||[],use=USE[d.id]||[];
  const par=r?.p||(!r&&d.p)||null;let chain=[],p=d.p,g=0;while(p&&g++<30){chain.unshift(p);p=I[p].p}
  const ks=[...new Set(use.map(u=>I[u].k))],ul=use.filter(u=>!useK||I[u].k==useK);
  $('#recipe').innerHTML=`<svg id="wire" aria-hidden="true"></svg>
  ${par?`<div class="top"><h3>派生元</h3><div class="nodes" id="up">${node(par,'','par')}</div></div>`:''}
  <article class="card" id="card"><header>${icon(d)}<h2>${esc(d.n)}</h2>${fbtn(d)}${tbtn(d)}</header>
  <dl class="spec"><div><dt>種類</dt><dd>${esc(d.k)}</dd></div><div><dt>レア度</dt><dd>${d.r||'—'}</dd></div><div><dt>ランク</dt><dd${d.mr?' class="gr"':''}>${RKC(d)}</dd></div></dl>
  ${d.u?`<p class="unl"><span>解放条件</span><b>${cond(d.u)}</b></p>`:''}${limRow(d)}${whyRow(d)}${d.cat||d.x?`<p class="unl"><span>補足</span>${[d.cat,d.x&&'日本語名未収録'].filter(Boolean).map(esc).join('・')}</p>`:''}
  ${vers(d).length>1?`<div class="ver"><span id="verl">性能の違い</span><div class="seg" role="group" aria-labelledby="verl">${vers(d).map(x=>`<button data-go="${x.id}" aria-pressed="${x==d}">${verName(x,vers(d))}</button>`).join('')}</div></div>`:''}
  ${R.length>1?`<div class="seg" role="group" aria-label="レシピの切り替え">${R.map((x,i)=>`<button data-rec="${i}" aria-pressed="${i==rec}">${x.t}${R.filter(y=>y.t==x.t).length>1?' '+(i+1):''}</button>`).join('')}</div>`:''}
  ${r?`<section class="need"><h4>${r.t}に必要な素材一覧<span>${r.m.length}種${r.y>1?`・${r.y}個できる`:''}</span></h4>${r.m.map(m=>need(...m)).join('')}${r.c?pts(r.c):''}</section>`
    :nt(esc(noRecipe(d)))}
  ${side3(d)}</article>
  ${kids.length?`<div class="below"><h3>派生先</h3><div class="nodes" id="down">${kids.map(k=>node(k)).join('')}</div></div>`:''}
  ${use.length?`<div class="below"><h3>これを素材にするもの ${use.length}件</h3><div class="filt" ${ks.length<2?'hidden':''}><button data-uk="" aria-pressed="${!useK}">すべて</button>${ks.map(k=>`<button data-uk="${esc(k)}" aria-pressed="${k==useK}">${esc(k)} ${use.filter(u=>I[u].k==k).length}</button>`).join('')}</div><div class="nodes" ${kids.length?'':'id="down"'}>${ul.slice(0,useN).map(u=>{const n=I[u].R.flatMap(x=>x.m).find(m=>m[0]==d.id);return node(u,` <b>×${n[1]}</b>`)}).join('')}</div>${ul.length>useN?`<button class="more" data-more>さらに表示(残り ${ul.length-useN}件)</button>`:''}</div>`:''}
  ${!kids.length&&!use.length?'<div class="below"><h3>派生先と、これを使うレシピはデータにありません</h3></div>':''}`;
  const cr=$('#crumb');cr.dataset.on=chain.length?1:'';delete cr.dataset.all;cr.innerHTML=chain.length?`<ol>${chain.map((x,i)=>`<li>${link(x)}</li>`+(i||chain.length<2?'':'<li class="gap" hidden><button data-cx="1">…</button></li>')).join('')}<li aria-current="page"><span>${esc(d.n)}</span></li></ol>`:'';crumb();
  wire();
}
// 派生の道筋。長い時は今の項目が見える位置まで送る
// 道筋が幅に収まらない時は、起点と、今の項目からさかのぼって入る分だけを出し、間を…で省く。…を押すとすべて出す(横にスクロール)
function crumb(){
  const c=$('#crumb');c.hidden=!c.dataset.on||$('#recipe').hidden;if(c.hidden)return;
  const o=c.firstElementChild,g=$('#crumb .gap'),L=[...o.children].filter(x=>x!=g),over=()=>o.offsetWidth>c.clientWidth;
  o.classList.remove('tight');L.forEach(x=>x.hidden=false);if(g)g.hidden=true;
  if(over()&&!c.dataset.all){
    if(g){g.hidden=false;let n=0;for(const x of L.slice(1,-1)){if(!over())break;x.hidden=true;n++}g.firstChild.setAttribute('aria-label',`省略した${n}件を表示`);g.firstChild.title=`省略した${n}件を表示`}
    if(over())o.classList.add('tight');
  }
  c.scrollLeft=c.scrollWidth}
const need=(id,n)=>`<button data-go="${id}">${icon(I[id])}<span><b>${esc(I[id].n)}</b><small>${gb(I[id])}${esc(I[id].k)}・レア${I[id].r}${I[id].u?'・'+cond(I[id].u):''}</small></span><em>×${n}</em></button>`;
// ライズの「◯◯素材 Nポイント」。どの素材を組み合わせてもよい
const pts=([n,p])=>{const l=(CAT[n]||[]).slice().sort((a,b)=>b[1]-a[1]);return`<details class="pts"><summary><span><b>${esc(n)}</b><small>どれを組み合わせてもよい${l.length?`・候補 ${l.length}種`:''}</small></span><em>${p}pt</em></summary><p>${l.map(([i,w])=>`${link(i)} ${w}pt`).join('、')||'候補の素材はデータにありません。'}</p></details>`};
function noRecipe(d){return d.lm=='d'?'DLCや特典で配られたもので、レシピはありません。':d.lm&&d.g!='e'?'イベントの報酬で、調合では作れません。':GAME!='mhw'?d.g=='e'?'このデータには生産レシピがありません。':'調合では作れません。':d.k=='装飾品'?'装飾品は生産できません。鑑定や錬金で手に入ります。':d.cat=='マム・タロト鑑定武器'?'鑑定で手に入る武器です。生産レシピはありません。':d.cat?'モンスターの武器を手に入れ、覚醒で強化する装備です。':d.k=='特殊装具'?'任務などの達成で手に入ります。解放条件はデータに未収録です。':d.g=='e'?'このデータには生産レシピがありません。':'調合では作れません。'}
function wire(){
  const w=$('#wire'),c=$('#card');if(!w||!c||$('#recipe').hidden)return;const o=$('#recipe'),b=o.getBoundingClientRect(),X=e=>{const r=e.getBoundingClientRect();return{x:r.left-b.left+o.scrollLeft+r.width/2,t:r.top-b.top+o.scrollTop,b:r.bottom-b.top+o.scrollTop,w:r.width}};
  const k=X(c);let p='';const L=(x1,y1,x2,y2)=>p+=`<path d="M${x1} ${y1}C${x1} ${(y1+y2)/2} ${x2} ${(y1+y2)/2} ${x2} ${y2}"/>`;
  const u=[...($('#up')?.children||[])].map(X),mb=Math.max(...u.map(e=>e.b));u.filter(e=>e.b>mb-8).forEach((e,i,a)=>L(e.x,e.b,k.x+(i-(a.length-1)/2)*Math.min(70,k.w/8),k.t));
  const dn=[...($('#down')?.children||[])].map(X);if(dn.length){const h=$('#down').closest('.below').querySelector('h3'),y=X(h).t;L(k.x,k.b+10,k.x,y-3)}
  w.innerHTML=p;
}

/* 情報 */
const kv=a=>(a=a.filter(x=>x[1]!=null&&x[1]!=='')).length?`<table><tbody>${a.map(x=>`<tr><th>${x[0]}</th><td>${x[1]}</td></tr>`).join('')}</tbody></table>`:'';
// 注釈: データではない説明や「データなし」の知らせ。カードと見分けられるように、枠を付けず黄色系の背景で出す(エルデンリング版と同じ形)
const nt=b=>`<div class="nt"><p>${b}</p></div>`;
// 言葉の説明。詳細の見出しや表の項目名がこの言葉と同じなら、押すと説明を出す。すべて独自に書いた文
const GL={"攻撃力": "ゲームの画面に出る攻撃力。武器の種類ごとに決まった倍率が掛かっているため、違う種類の武器とは比べられない。", "基礎": "武器の種類ごとの倍率を含まない攻撃力。違う種類の武器どうしを比べる時は、こちらを見る。", "会心率": "攻撃が会心になり、ダメージが増える確率。マイナスの時は、その確率でダメージが減る。", "防御力": "受けるダメージを減らす値。高いほど、ダメージが小さくなる。強化すると上がる。", "属性": "火・水・雷・氷・龍は、当てるたびに追加のダメージを与える。毒・麻痺・睡眠・爆破は、当てるたびに蓄積し、たまりきると効果が出る。", "龍封力": "古龍がまとう力を抑える効果。大きいほど起こりやすい。", "防御ボーナス": "この武器を装備している間、防御力に加わる値。", "斬れ味": "近接武器の刃の状態。よい色ほど与えるダメージが増え、攻撃がはじかれにくい。", "砲撃": "ガンランスの砲撃の型と強さ。型によって、得意な攻撃が変わる。", "ビン": "スラッシュアックスやチャージアックスが使うビンの種類。攻撃に加わる効果が変わる。", "装着できるビン": "弓に付けて、矢の威力や状態異常の効果を足す道具。", "ブレ": "撃った弾が、ねらった所からそれる度合い。", "猟虫ボーナス": "この操虫棍を使う時に、猟虫に加わる効果。", "猟虫Lv": "この操虫棍で使う猟虫のレベル。", "粉塵の効果": "猟虫が残す粉塵がはじけた時の効果。", "装填": "一度にこめられる弾の数。", "反動": "撃った後のすきの大きさ。小さいほど、次の行動に早く移れる。", "リロード": "弾をこめ直す速さ。", "移動撃ち": "歩きながら撃てるかどうか。", "移動装填": "歩きながら弾をこめられるかどうか。", "属性耐性": "火・水・雷・氷・龍の攻撃の受けにくさ。プラスなら受けるダメージが減り、マイナスなら増える。", "シリーズスキル": "同じシリーズの装備を、決まった数だけ身に着けると発動するスキル。", "スキル": "装備を身に着けている間に働く効果。同じスキルのレベルは、ほかの装備の分と合計される。", "付けられるスロット": "スロットは装備に空いた穴。穴の数字が、装飾品の数字以上なら付けられる。", "素材ポイント": "「○○素材」を何ポイント分と求められた時に、この素材1個が何ポイントになるか。", "ランク": "装備やクエストの段階。下位、上位の順に上がる。作品によっては、その上にマスターランク(G級)がある。", "レア度": "珍しさの目安。数字が大きいほど、先に進んでから手に入るものが多い。", "効きやすい属性": "データの弱点の値が、いちばん高い属性。", "確率": "1回の採集や報酬の枠で、これが出る確率。"};
function terms(){
  const seen=new Set;
  for(const el of $$('#body :is(th,dt,h3)')){
    const t=[...el.childNodes].find(n=>n.nodeType==3&&n.data.trim());if(!t)continue;
    const w=t.data.trim(),k=w.replace(/[「(].*$/,'');if(!Object.hasOwn(GL,k)||seen.has(k))continue;seen.add(k);
    const b=document.createElement('button');b.className='tm';b.dataset.term=k;b.setAttribute('aria-haspopup','dialog');b.textContent=k;t.replaceWith(b,w.slice(k.length));
  }
}
function term(b){
  const p=$('#gl'),k=b.dataset.term;$('#glt').textContent=k=='基礎'?'基礎攻撃力':k;$('#glb').textContent=GL[k];if(!p.matches(':popover-open'))p.showPopover();
  const r=b.getBoundingClientRect(),w=p.offsetWidth,h=p.offsetHeight;
  p.style.left=Math.max(8,Math.min(r.left,innerWidth-w-8))+'px';p.style.top=(r.bottom+8+h>innerHeight&&r.top-h-8>=8?r.top-h-8:Math.max(8,Math.min(r.bottom+8,innerHeight-h-8)))+'px';
}
// 性能と効果のカード(エルデンリング版と同じ形)。tiles=見出しと大きな数値の組、pc=見出しと中身、sec=見出しの線、fc=名前・中身・下の操作
const tiles=a=>`<dl class="tiles">${a.filter(x=>x).map(([t,v])=>`<div><dt>${t}</dt><dd>${v}</dd></div>`).join('')}</dl>`;
const pc=(t,b)=>b?`<section class="pc"><h3>${t}</h3><div>${b}</div></section>`:'';
const sec=(t,b)=>`<section class="fsec"><h3 class="fh">${t}</h3>${b}</section>`;
const fc=(t,x,b,act='')=>`<article class="pc">${t?`<h4>${t}${x?`<span>${x}</span>`:''}</h4>`:''}<div>${b}</div>${act?`<div class="pa">${act}</div>`:''}</article>`;
// スロット=装飾品を付けられる穴。【】の数字は穴の大きさで、同じ数字以下の装飾品が入る。jは装飾品側の用途(武器用など)
const fits=(d,n,j)=>d.js<=n&&(d.jk||'')==j;
const slotCard=(t,a,j)=>{if(!a?.length)return pc(t,'<p>なし。装飾品は付けられません。</p>');const m=new Map;a.forEach(x=>m.set(x,(m.get(x)||0)+1));const x=Math.max(...a),n=D.some(d=>fits(d,x,j));
  return fc(t,`${a.length}個`,`<ul class="slt">${[...m].map(([v,c])=>`<li><b>【${v}】</b><span>${v>1?`【${v}】以下`:'【1】'}の装飾品を付けられます</span>${c>1?`<em>×${c}</em>`:''}</li>`).join('')}</ul><p class="mut">装飾品を付けて、スキル${j=='百竜スロット用'?'や効果':''}を足すための穴です。1つの穴に1個付けられます。</p>`,n?`<button data-js="${x}|${j}">付けられる装飾品を探す</button>`:'')};
const slots=d=>slotCard('装飾品スロット',d.sl,GAME=='wilds'?d.at?'武器用':'防具用':'')+(d.ex?.['百竜スロット']?slotCard('百竜スロット',d.ex['百竜スロット'].match(/\d/g).map(Number),'百竜スロット用'):'');
function sharp(s){
  const v=s.slice(0,7),full=v.reduce((a,b)=>a+b,0);const cut=n=>{const o=[...v];for(let i=6;i>=0&&n>0;i--){const t=Math.min(o[i],n);o[i]-=t;n-=t}return o};
  const bar=o=>`<div class="sharp" aria-hidden="true">${o.map((x,i)=>x?`<i style="width:${x/4}%;background:${SHC[i]}"></i>`:'').join('')}</div>`;
  const R=s[7]?[['通常',v]]:[['通常',cut(50)],['匠Lv5',v]],C=SHN.map((_,i)=>i).filter(i=>v[i]),last=o=>{const i=o.findLastIndex(x=>x);return i<0?'なし':`${SHN[i]} ${o[i]}`};
  const top=Math.max(...D.map(d=>d.sh?d.sh.slice(0,7).findLastIndex(x=>x):0));
  return R.map(([t,o])=>`<p class="shl"><span>${t}</span><span>一番よい色 <b>${last(o)}</b></span></p>${bar(o)}`).join('')
  +`<table class="gt sht"><thead><tr><th>色の長さ</th>${C.map(i=>`<th><i style="background:${SHC[i]}"></i>${SHN[i]}</th>`).join('')}</tr></thead><tbody>${R.map(([t,o])=>`<tr><th>${t}</th>${C.map(i=>`<td>${o[i]||'<span class="mut">–</span>'}</td>`).join('')}</tr>`).join('')}</tbody></table>`
  +`<p class="mut">${SHN.slice(0,top+1).join('→')}の順に、よく斬れます。攻撃を当てるとよい色から減り、砥石で研ぐと戻ります。${s[7]?'この武器には、スキル「匠」の効果がありません。':'「匠Lv5」は、スキル「匠」で伸ばした時の長さです。'}</p>`;
}
const sgn=n=>(n>0?'+':'')+n;
function perf(d){
  let h='';const ex=Object.entries(d.ex||{}).filter(x=>x[0]!='百竜スロット').map(([a,b])=>[esc(a),esc(b)]),z=n=>n?n.toLocaleString()+' z':null;
  if(d.at){
    h=tiles([d.at!=d.rw&&['攻撃力<br>(表示値)',d.at],['基礎<br>攻撃力',d.rw],['会心率',sgn(d.af)+'%']])
    +pc('属性など',kv([['属性',d.el?d.el.map(e=>esc(e.join(' '))).join('、')+(d.eh?'(要・属性解放)':''):'なし'],['龍封力',d.es],['防御ボーナス',d.df?'+'+d.df:null]]))
    +slots(d)
    +(d.sh?pc('斬れ味',sharp(d.sh)):'')
    +pc(d.k+'の特徴',kv([...ex,['装着できるビン',d.co?.join('、')]]));
    if(d.ml)h+=pc('吹ける旋律',`<ul class="ml">${d.ml.map(m=>`<li>${esc(m[0])}</li>`).join('')}</ul>`);
    if(d.am)h+=pc('使える弾',`<table class="gt"><thead><tr><th>弾</th><th class="num">装填</th>${(G.ammo=GAME=='mhw'?['反動','リロード']:GAME=='rise'?['移動撃ち','移動装填']:[]).map(x=>`<th class="c">${x}</th>`).join('')}</tr></thead><tbody>${d.am.map(a=>`<tr><td>${esc(a[0])}${a[2]?` <span class="tag">${a[2]}</span>`:''}</td><td class="num">${a[1]}</td>${G.ammo.map((_,i)=>`<td class="c">${esc(a[i+3]||'-')}</td>`).join('')}</tr>`).join('')}</tbody></table>`)}
  else if(d.d){
    h=tiles([['防御力<br>(初期)',d.d[0]],d.d[1]&&['防御力<br>(最大)',d.d[1]],d.d[2]&&['防御力<br>(限界突破後)',d.d[2]]])
    +pc('属性耐性',`<table class="gt rs"><thead><tr>${EL.map(e=>`<th>${e}</th>`).join('')}</tr></thead><tbody><tr>${d.rs.map(n=>`<td>${sgn(n)}</td>`).join('')}</tr></tbody></table>`)
    +slots(d)+pc('シリーズ',kv([['シリーズ',d.st?esc(pl(d.st[0])):null],['ランク',d.st?RK[d.st[1]]:null],['制限',d.gd]]));
    const se=[...new Set((d.sp||[]).map(cn))].filter(x=>x!=d.gk);if(se.length)h+=pc('同じシリーズの防具','<p>'+se.map(link).join('、')+'</p>')}
  else if(d.ks)h=tiles([['パワー',d.ks[2]],['スピード',d.ks[3]],['回復',d.ks[4]]])+pc('猟虫の特徴',kv([['攻撃の種類',esc(d.ks[0])],['粉塵の効果',esc(d.ks[1])]]));
  else if(d.tl)h=tiles([['効果時間',d.tl[0]+'秒'],['再使用まで',d.tl[1]+'秒']])+slots(d);
  else if(d.g=='e')h=pc('基本の情報',kv([['レア度',d.r],['付けられるスロット',d.js?`【${d.js}】${d.js<(GAME=='wilds'||d.jk?3:4)?'以上':''}`:null],['付けられる場所',d.jk],...ex,['スキル',d.sk?.map(s=>`${esc(SK[s[0]].n)} Lv${s[1]}`).join('、')]]));
  else h=pc('基本の情報',kv([['種類',esc(d.k)],['レア度',d.r],['所持できる数',d.carry]]))+pc('お金とポイント',kv([['買値',z(d.buy)],['売値',z(d.sell)],['調査ポイント',d.pt],['素材ポイント',d.cw?d.cw[0].map(esc).join('、')+' '+d.cw[1]+'pt':null]]));
  if(d.u)h+=pc('解放条件 '+cond(d.u),`<p>${d.g=='e'?'必要素材か派生元に、このランクで受注できるイベントなどのクエストでしか手に入らない素材があります。':'この条件で受注できるイベントなどのクエストの報酬です。'}</p>`)+nt('素材の入手先とCapcom公式のクエスト条件から求めた目安です。');
  return h+`<p class="mut">${LANG=='en'?'日本語名: '+esc(d.j):'英語名: '+esc(d.e)}</p>`;
}
function effect(d){
  let h='';
  if(d.fx)h+=sec('使った時の効果',fc('','',`<p>${esc(d.fx)}</p>`));
  if(d.sk?.length)h+=sec('スキル',d.sk.map(s=>skill(d,s,`Lv${s[1]} / 最大${SK[s[0]].l}`)).join(''));
  if(d.bo)h+=sec(`シリーズスキル「${esc(pl(d.bo.n))}」`,d.bo.s.map(s=>skill(d,s,s[1]+'か所の装備で発動')).join(''));
  if(d.el)h+=sec('武器の属性',d.el.map(e=>fc(esc(e[0]),e[1]??'',`<p>${EL.includes(e[0])?`当てるたびに${e[0]}属性の追加ダメージを与えます。`:e[0]=='爆破'?'蓄積すると爆発して、追加ダメージを与えます。':`蓄積すると、モンスターを${e[0]}状態にします。`}${d.eh?'属性解放のスキルが必要です。':''}</p>`,D.some(x=>x.gk!=d.gk&&x.el?.some(y=>y[0]==e[0]))?`<button data-el="${esc(e[0])}">この属性の武器を探す</button>`:'')).join(''));
  if(d.es)h+=sec('龍封力',fc('龍封力',d.es,'<p>古龍がまとう力を抑える効果です。大きいほど起こりやすくなります。</p>'));
  if(!h)return nt(d.sk?'付くスキルは、このデータに記載がありません。':d.g=='e'?'追加のスキルや効果はありません。':`使用効果はありません。${USE[d.id]?`${USE[d.id].length}件のレシピで素材になります。`:'換金や交換などに使います。'}`);
  return h+nt('効果の説明は要約です。詳しい内容は、<button class="lk" data-src="1">出典</button>のリンク先を確認してください。');
}
const hasSk=(d,k)=>d.sk?.some(s=>s[0]==k)||d.bo?.s.some(s=>s[0]==k);
const skill=(d,s,x)=>fc(esc(SK[s[0]].n),x,`<p>${esc(SK[s[0]].t)}</p>`,D.some(y=>y.gk!=d.gk&&hasSk(y,s[0]))?`<button data-sk="${s[0]}">このスキルが付く装備を探す</button>`:'');
const pct=p=>p?p+'%':'率不明',pbar=p=>`<div class="bar"><i style="width:${p||0}%"></i></div>`;
const targets=()=>cur.g!='e'?[cur.id]:[...new Set((cur.R?.[rec]?.m||[]).map(m=>m[0]))];
const rf=x=>!rank||!x||x==rank;
// 場所・クエスト・モンスターのタブ。装備は必要素材ごとに分け、素材とアイテムは srcN 件ずつ出す
let srcN=20,srcK='';
function srcTab(key,fn,none){
  const t=targets(),eq=cur.g=='e',K=[cur.id,rec,key,rank].join();if(srcK!=K){srcK=K;srcN=20}const lim=eq?6:key=='q'?srcN:9999;
  let h=`<div class="filt" role="group" aria-label="ランク"><button data-rk="" aria-pressed="${!rank}">全ランク</button>${Object.entries(RK).map(([k,v])=>`<button data-rk="${k}" aria-pressed="${rank==k}">${v}</button>`).join('')}</div>`;
  const no=[];let any=0;if(eq&&t.length)h+=nt('必要素材ごとの入手先です。');
  for(const id of t){const l=(SRC[id]?.[key]||[]).filter(x=>rf(key=='q'?QU[x[0]].r:key=='m'?x[1]:x[2]));if(!l.length){no.push(id);continue}any+=l.length;
    h+=`<div data-mat="${id}">${eq?`<h3 class="ot">${link(id)}の入手先</h3>`:''}${fn(l,lim)}${l.length>lim?eq?nt(`ほか ${l.length-lim}件は、素材を開くと見られます。`):`<button class="more" data-srcn>さらに表示(残り ${l.length-lim}件)</button>`:''}</div>`}
  return h+(!any?nt(none):no.length?nt(`${no.map(link).join('、')}は、${none}`):'');
}
const same=l=>{const m=new Map;l.forEach(x=>{const k=[x[0],x[1],x[3],x[4],x[5]].join();m.has(k)?m.get(k)[6].push(x[2]):m.set(k,[...x.slice(0,5),x[5],[x[2]]])});return[...m.values()]};
const by=(l,f)=>{const g=new Map;l.forEach(x=>{const k=f(x);(g.get(k)||g.set(k,[]).get(k)).push(x)});return[...g]};
// 場所: フィールドごとに1枚のカードにまとめ、エリアを行にする
const locs=(l,n)=>by(same(l).slice(0,n),x=>x[0]).map(([p,a])=>fc(esc(pl(p)),'',`<table class="gt"><thead><tr><th>エリア</th><th class="num">個数</th><th class="num">確率</th></tr></thead><tbody>${a.map(x=>`<tr><td><button class="lk" data-place="${esc(p)}" data-area="${esc(x[1])}">エリア${esc(x[1])}</button>${x[6].filter(Boolean).length?` <span class="tag">${x[6].length>=G.ranks.length?'全ランク':x[6].map(k=>RK[k]).join('・')}</span>`:''}</td><td class="num">${x[3]}${x[5]>1?`<br><span class="mut">${x[5]}か所</span>`:''}</td><td class="num">${pct(x[4])}</td></tr>`).join('')}</tbody></table>`,`<button data-place="${esc(p)}" data-gather>マップで見る</button>`)).join('');
// モンスター: 1体を1枚のカードにし、手に入れ方を行にする
const mons=(l,n)=>by([...l].sort((a,b)=>b[4]-a[4]).slice(0,n),x=>x[0]).map(([m,a])=>{const M=MO[m],w=M.w&&Math.max(...M.w);return fc(esc(M.n),'',(w?kv([['効きやすい属性',EL.filter((_,i)=>M.w[i]==w).join('・')]]):'')+`<table class="gt"><thead><tr><th>手に入れ方</th><th class="num">個数</th><th class="num">確率</th></tr></thead><tbody>${a.map(x=>`<tr><td>${esc(x[2])} <span class="tag">${RK[x[1]]}</span>${pbar(x[4])}</td><td class="num">×${x[3]}</td><td class="num">${pct(x[4])}</td></tr>`).join('')}</tbody></table>`,`<button class="mon" data-mon="${m}">生息地をマップで見る</button>`)}).join('');
// クエスト: 1件を1枚のカードにし、個数と確率は見出しの端に出す
const quests=(l,n)=>[...l].sort((a,b)=>b[2]-a[2]).slice(0,n).map(x=>{const q=QU[x[0]];return fc(esc(q.n),`×${x[1]}　${pct(x[2])}`,`${pbar(x[2])}<p>${star(q)}・${esc(q.c)}・${q.t}${q.u?'・受注 '+cond(q.u):''}</p>`,`<button data-place="${esc(q.l)}">${esc(pl(q.l))}</button>`+[...new Set(q.m.map(m=>m[0]))].map(m=>`<button data-mon="${m}">${esc(MO[m].n)}</button>`).join(''))}).join('');
const TABS=[['perf','性能'],['fx','効果'],['l','場所'],['q','クエスト'],['m','モンスター']];
/* 評価: 攻略サイトの記事へのリンクだけを、武器種ごとに出す。記事の内容は、要約や言い換えも含めて載せない */
let RV={},rvOn=false; // rvOn=タブの代わりに評価の記事を見せている
const rev=d=>d.g=='e'&&RV[d.k]||[];
const rvN=nt('攻略サイトの記事へのリンクです。評価の内容は、リンク先で確認してください。'),rvL=l=>`<ul class="rvl">${l.map(([s,t,u])=>`<li><a href="${esc(u)}" target="_blank" rel="noopener"><b>${esc(t)}</b><small>${esc(s)}</small></a></li>`).join('')}</ul>`;
const reviews=d=>rvN+`<h3>${esc(d.k)}の記事</h3>`+rvL(rev(d));
/* 評価の一覧: 選んでいる作品の記事を、武器種ごとに並べる。今の項目の武器種を先頭にする */
function revOpen(){
  const K=KG[0][2].filter(k=>RV[k]);if(RV[cur?.k])K.sort((a,b)=>(b==cur.k)-(a==cur.k));
  $('#rlt').textContent=`評価の記事(${G.n})`;$('#rlb').innerHTML=rvN+K.map(k=>`<section><h3>${k}</h3>${rvL(RV[k])}</section>`).join('');$('#rl').showModal();$('#rlb').scrollTop=0;
}
function info(){
  const v=rev(cur).length;if(!v)rvOn=false;const n=k=>targets().reduce((a,t)=>a+(SRC[t]?.[k]?.length||0),0);
  $('#ihead').innerHTML=`${icon(cur)}<div><b>${esc(cur.n)}</b><small>${esc(cur.k)}${cur.r?'・レア'+cur.r:''}の詳細</small></div><button id="rvb" ${v?`aria-pressed="${rvOn}" aria-label="評価の記事を見る(${v}件)" title="評価の記事 ${v}件"`:'disabled aria-label="評価の記事はありません" title="評価の記事はありません"'}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 3.5h14a2.5 2.5 0 0 1 2.5 2.5v8.5A2.5 2.5 0 0 1 19 17h-6.5L7 21.5V17H5a2.5 2.5 0 0 1-2.5-2.5V6A2.5 2.5 0 0 1 5 3.5z"/><path class="ln" d="M7 8.5h10M7 12h6.5"/></svg></button>`;
  $('#tabs').innerHTML=TABS.map(([k,t])=>`<button role="tab" data-tab="${k}" aria-selected="${!rvOn&&tab==k}" tabindex="${tab==k?0:-1}" id="t-${k}" aria-controls="body"${k.length==1&&!n(k)?' class="no0"':''}>${t}${k.length==1&&n(k)?`<small>${n(k)}</small>`:''}</button>`).join('');
  $('#body').innerHTML=rvOn?reviews(cur):tab=='perf'?perf(cur):tab=='fx'?effect(cur):tab=='l'?srcTab('l',locs,'採集できる場所はデータにありません。'):tab=='q'?srcTab('q',quests,'報酬になるクエストはデータにありません。'):srcTab('m',mons,'落とすモンスターはデータにありません。');
  terms();$('#gl').hidePopover();
  $('#body').scrollTop=0;$('#body').setAttribute('aria-labelledby',rvOn?'rvb':'t-'+tab);
}

/* ツリー: 派生ツリー(派生元→派生先)と、生産チェーン(材料→今の項目→作れるもの) */
let tk='',tz=false; // tk=表示する種類, tz=名前を並べる大きさで見る
function deriv(){
  let t=cur,g=0;while(t.p&&I[t.p]&&g++<40)t=I[t.p];
  const mk=(id,n)=>({id,k:n<40?(KID[id]||[]).map(k=>mk(k,n+1)):[]}),o=mk(t.id,0);return o.k.length?o:null;
}
function chainT(){
  const src=(d,R,seen)=>seen.size>6||!R?[]:R.m.filter(m=>!seen.has(m[0])).map(([id,n])=>({id,q:'×'+n,k:src(I[id],I[id].g!='e'&&I[id].R?.[0],new Set([...seen,id]))}));
  const out=(id,seen)=>{
    const u=(USE[id]||[]).filter(x=>!seen.has(x)),it=u.filter(x=>I[x].g!='e'),eq=u.filter(x=>I[x].g=='e'),by={};eq.forEach(x=>(by[I[x].k]??=[]).push(x));
    // 装備は多いので、7件以上なら種類ごとにまとめる
    return[...it.map(x=>({id:x,k:seen.size<4?out(x,new Set([...seen,x])):[]})),...(eq.length>6?KG.flatMap(g=>g[2]).filter(k=>by[k]).map(k=>({grp:k,of:id,t:`${k} ${by[k].length}件`,k:[]})):eq.map(x=>({id:x,k:[]})))]};
  const s=new Set([cur.id]),a=src(cur,cur.R?.[rec],s),b=cur.g=='e'?[]:out(cur.id,s);return a.length||b.length?{a,b}:null;
}
const hasTree=()=>!!(cur&&(deriv()||chainT()));
// 段(x)と行(y)を決める。派生は先頭の子と同じ行に置いて、本筋をまっすぐに見せる
function lay(t,first){let row=0;const N=[],w=(n,x,p)=>{const o={...n,x,p};N.push(o);const k=n.k.map(c=>w(c,x+1,o));o.y=k.length?first?k[0].y:(k[0].y+k.at(-1).y)/2:row++;return o};w(t,0,null);return N}
function tree(){
  const el=$('#tree'),dv=deriv(),ch=chainT();if(!dv&&!ch){el.innerHTML='<p>この項目には、派生もレシピのつながりもありません。</p>';return}
  const kind=tk=='c'&&ch||!dv?'c':'d';let N;
  if(kind=='d')N=lay(dv,true);
  else{const A=lay({id:cur.id,k:ch.a}),B=lay({id:cur.id,k:ch.b}),d=A[0].y-B[0].y;A.forEach(o=>o.x=-o.x);B.forEach(o=>{o.y+=d;if(o.p==B[0])o.p=A[0]});N=[...A,...B.slice(1)]}
  const x0=Math.min(...N.map(o=>o.x)),y0=Math.min(...N.map(o=>o.y));N.forEach(o=>{o.x-=x0;o.y-=y0});
  const C=Math.max(...N.map(o=>o.x))+1,R=Math.max(...N.map(o=>o.y))+1,me=N.find(o=>o.id==cur.id),route=new Set;for(let o=me;o;o=o.p)route.add(o);
  const w=matchMedia('(max-width:640px),(pointer:coarse)').matches?152:176,h=52;
  el.innerHTML=`<div class="th">${dv&&ch?`<div class="seg" role="group" aria-label="ツリーの種類"><button data-tk="d" aria-pressed="${kind=='d'}">派生ツリー</button><button data-tk="c" aria-pressed="${kind=='c'}">生産チェーン</button></div>`:`<h2>${kind=='d'?'派生ツリー':'生産チェーン'}</h2>`}<div class="seg" id="tz" role="group" aria-label="表示の大きさ"><button data-tz="" aria-pressed="${!tz}">全体</button><button data-tz="1" aria-pressed="${tz}">名前を表示</button></div></div><div id="tbox" tabindex="-1"></div><p class="note" id="tn">丸の数字はレア度です。丸を押すと、その項目に切り替わります。</p>`;
  const box=$('#tbox'),W=box.clientWidth-2,H=box.clientHeight-2,pd=8,fits=C*Math.min(w,118)<=W&&R*h<=H;$('#tz').hidden=fits;
  const full=fits||tz,cw=full?fits?Math.min(W/C,240):w:(W-pd*2)/C,rh=full?fits?Math.min(H/R,72):h:Math.min((H-pd*2)/R,64),X=o=>(o.x+.5)*cw+(full&&!fits?0:(W-C*cw)/2),Y=o=>(o.y+.5)*rh+(full&&!fits?0:(H-R*rh)/2);
  const r=Math.max(9,Math.min(14,cw/2-2,rh/2-2)),lb=o=>o.grp?o.t:I[o.id].n;
  $('#tn').textContent=full?kind=='d'?'太い線は、今の項目までの道筋です。':'左が材料、右が作れるものです。':'丸の数字はレア度です。丸を押すと、その項目に切り替わります。';
  const line=o=>{const p=o.p,a=X(p),b=Y(p),c=X(o),d=Y(o),m=(a+c)/2;return`<path class="${route.has(o)&&kind=='d'?'rt':''}" d="M${a} ${b}H${m}V${d}H${c}"/>`};
  box.innerHTML=`<div class="tc" style="width:${full&&!fits?C*cw:W}px;height:${full&&!fits?R*rh:H}px"><svg aria-hidden="true">${N.filter(o=>o.p).sort((a,b)=>route.has(a)-route.has(b)).map(line).join('')}</svg>${N.map(o=>{const on=o==me,a=o.grp?`data-tg="${esc(o.grp)}" data-of="${o.of}"`:`data-go="${o.id}"`,n=lb(o);
    return full?`<button class="tn${on?' me':route.has(o)&&kind=='d'?' an':''}" ${a} ${on?'aria-current="true"':''} style="left:${X(o)}px;top:${Y(o)}px;width:${cw-20}px" title="${esc(n)}"><span>${esc(n)}</span><small>${o.grp?'一覧で見る':`${o.q?o.q+'・':''}${gb(I[o.id])}${I[o.id].r?'レア'+I[o.id].r:esc(I[o.id].k)}`}</small></button>`
      :`<button class="td${on?' me':route.has(o)&&kind=='d'?' an':''}" ${a} ${on?'aria-current="true"':''} style="left:${X(o)}px;top:${Y(o)}px;--r:${r*2}px;--c:${o.grp?'#66716f':RC[I[o.id].r]||RC[0]}" aria-label="${esc(n)}" title="${esc(n)}">${o.grp?'…':I[o.id].r||'・'}</button>`}).join('')}${full?'':`<b class="tl1" aria-hidden="true">${esc(cur.n)}</b>`}</div>`;
  if(!full){ // 名札は、丸をいちばん隠さず、今の項目に近い場所に置く
    const l=$('.tl1'),lw=l.offsetWidth,lh=l.offsetHeight,mx=X(me),my=Y(me),g=r+10;let best;
    for(const dy of[-g-lh,g,-lh/2,-g-lh-rh,g+rh])for(let k=-6;k<=6;k++){
      const x=dy==-lh/2?(k<0?mx-g-lw+(k+1)*8:mx+g+k*8):mx-lw/2+k*lw/12,y=my+dy;if(x<0||y<0||x+lw>W||y+lh>H)continue;
      const hit=N.filter(o=>o!=me&&X(o)+r>x&&X(o)-r<x+lw&&Y(o)+r>y&&Y(o)-r<y+lh).length,s=hit*60+Math.hypot(Math.max(x-mx,mx-x-lw,0),Math.max(y-my,my-y-lh,0))+Math.abs(k);
      if(!best||s<best[0])best=[s,x,y]}
    l.style.left=(best?best[1]:0)+'px';l.style.top=(best?best[2]:0)+'px'}
  else if(!fits){box.scrollLeft=X(me)-W/2;box.scrollTop=Y(me)-H/2}
}

/* マップ: 値 0〜1 を濃淡にする */
function ctxMon(m){
  const M=MO[m],f={};
  M.h.forEach(h=>{const o=f[h.l]={a:{},raw:h.u};h.m.forEach(a=>o.a[a]=[.45,'移動']);h.s.forEach(a=>o.a[a]=[.7,'初期']);h.r.forEach(a=>o.a[a]=[1,o.a[a]?.[1]=='初期'?'初期・休眠':'休眠'])});
  const c={};QU.forEach(q=>{if(q.m.some(x=>x[0]==m))c[q.l]=(c[q.l]||0)+1});
  Object.entries(c).forEach(([l,n])=>{(f[l]??={a:{}}).q=n});
  return{t:M.n,kind:'mon',ref:m,f};
}
function ctxGather(id){
  const f={};const all=SRC[id]?.l||[],inRank=all.filter(x=>rf(x[2]));const sum={};(inRank.length?inRank:all).forEach(x=>{const k=x[0]+'|'+x[1],o=sum[k]??={x,r:{}};o.r[x[2]]=(o.r[x[2]]||0)+x[3]*(x[4]||0)/100*(x[5]||1)});
  // 全ランク表示の時は、足し合わせずに最も多いランクの見込み数を使う
  Object.values(sum).forEach(({x,r})=>{(f[x[0]]??={a:{}}).a[x[1]]=[Math.max((r['']||0)+(r.null||0),...Object.values(r)),'']});
  const mx=Math.max(...Object.values(f).flatMap(o=>Object.values(o.a).map(a=>a[0])),.01);
  Object.values(f).forEach(o=>Object.values(o.a).forEach(a=>{a[1]=a[0].toFixed(1)+'個';a[0]=.25+.75*a[0]/mx}));
  return{t:I[id].n,kind:'gather',ref:id,f,pt:SRC[id]?.pt||{}};
}
// 今の項目そのものをマップに出せる対象: 採集場所と、落とすモンスター(確率の高い順)。装備は対象外
function subjects(){
  if(!cur||cur.g=='e')return[];const s=SRC[cur.id]||{},best=new Map;
  (s.m||[]).forEach(x=>best.set(x[0],Math.max(best.get(x[0])||0,x[4])));
  return[...(s.l?[{t:'採集場所',a:`data-gather="${cur.id}"`,k:'gather'+cur.id,f:()=>ctxGather(cur.id)}]:[]),
    ...[...best].sort((a,b)=>b[1]-a[1]).map(([m])=>({t:MO[m].n,a:`data-mon="${m}"`,k:'mon'+m,f:()=>ctxMon(m)})).filter(x=>Object.keys(x.f().f).length)];
}
function openMap(ctx,place,area){
  mp.ctx=ctx;mp.fl='';mp.area=+area||0;const ks=ctx?Object.keys(ctx.f):[];
  const best=place||ks.sort((a,b)=>Object.keys(ctx.f[b].a).length-Object.keys(ctx.f[a].a).length||(ctx.f[b].q||0)-(ctx.f[a].q||0))[0];
  const i=FI.findIndex(f=>f.n==best);if(i>=0)mp.f=i;mode('map');view('mid');
}
const floor=(f,a)=>f.fl[a]||[myFl[f.k]?.[a]||0];
const fln=(f,n)=>f.nf==2?['','下層','上層'][n]:n+'階';
// エリアを押した時の内訳
const area=(f,mm,items,fls)=>`${mp.area?`<div class="pick"><b>エリア${mp.area}</b>${f.c[mp.area]?`(${esc(f.c[mp.area])})`:''}${f.nf?f.fl[mp.area]?' '+f.fl[mp.area].map(n=>fln(f,n)).join('と'):`<label>階層を自分で設定<select id="setfl"><option value="0">未確認</option>${fls.map(n=>`<option value="${n}" ${floor(f,mp.area).includes(n)?'selected':''}>${fln(f,n)}</option>`).join('')}</select></label>`:''}
   <p>生息: ${mm.map(([m,i])=>`<button class="lk" data-mon="${i}">${esc(m.n)}</button>`).join('、')||'データなし'}</p><p>採集: ${items.map(link).join('、')||'データなし'}</p></div>`:'<p class="note">エリアを押すと、そこで採れる素材と生息モンスターが出ます。</p>'}`;
// ライズ: 採集場所の座標から描く地図。点の集まりを地形の代わりにし、色の濃さと明るい点で目的の場所を示す
function plot(f,c,here){
  const on=new Set(c?.pt?.[f.n]||[]),ok=p=>!mp.fl||(mp.fl=='i')==!!p[2],hz=a=>here?.a[a]?.[0]||0;
  return`<div class="filt" role="group" aria-label="屋外と屋内">${[['','すべて'],['o','屋外'],['i','屋内・洞窟']].map(([v,t])=>`<button data-fl="${v}" aria-pressed="${mp.fl==v}">${t}</button>`).join('')}</div>
  <div class="plot"><svg viewBox="0 0 100 100" aria-hidden="true"><g class="land">${f.p.map(p=>`<circle cx="${p[0]}" cy="${p[1]}" r="4.6"/>`).join('')}${Object.values(f.b).map(b=>`<circle cx="${b[0]}" cy="${b[1]}" r="5.5"/>`).join('')}</g>
  ${f.a.filter(hz).map(a=>`<circle class="heat" cx="${f.b[a][0]}" cy="${f.b[a][1]}" r="8.5" style="--h:${hz(a)}"/>`).join('')}
  ${f.p.map((p,i)=>ok(p)?`<circle class="${on.has(i)?'hit':'pt'}" cx="${p[0]}" cy="${p[1]}" r="${on.has(i)?1.25:.55}"/>`:'').join('')}
  ${f.kp.map(k=>`<path class="camp" d="M${k[0]} ${k[1]-2.2}l2.4 4h-4.800z"/>`).join('')}</svg>
  ${f.a.map(a=>{const v=here?.a[a];return`<button class="no ${hz(a)>=.6?'hot':''} ${a==mp.area?'sel':''}" style="left:${f.b[a][0]}%;top:${f.b[a][1]}%" data-hex="${a}" aria-label="エリア${a}${v?' '+esc(v[1]):''}">${a}${v?.[1]?`<small>${esc(v[1])}</small>`:''}</button>`}).join('')}</div>
  <div class="leg"><span><i class="d pt"></i>採集場所</span>${on.size?'<span><i class="d hit"></i>'+esc(c.t)+'が採れる場所</span>':''}<span>▲ キャンプ</span></div>`;
}
function map(){
  const sb=subjects(),f=FI[mp.f],c=mp.ctx,here=c?.f[f.n],hq=Math.max(1,...Object.values(c?.f||{}).map(x=>x.q||0));
  const fh=x=>{const o=c?.f[x.n];if(!o)return 0;const v=Object.values(o.a).map(a=>a[0]);return v.length?Math.max(...v):.25+.6*(o.q||0)/hq};
  const fls=[...Array(f.nf||0)].map((_,i)=>f.nf-i),groups=[...fls,0].map(n=>[n,f.a.filter(a=>floor(f,a).includes(n))]).filter(g=>mp.fl?mp.fl==String(g[0]):g[1].length);
  const hex=a=>{const v=here?.a[a];return`<button class="hex ${v?.[0]>=.6?'hot':''} ${a==mp.area?'sel':''}" style="--h:${v?v[0]:0}" data-hex="${a}" aria-label="エリア${a}${v?' '+esc(v[1]):''}">${a}${v?.[1]?`<small>${esc(v[1])}</small>`:f.c[a]?'<small>拠点</small>':''}</button>`};
  const items=mp.area?[...new Set(Object.keys(SRC).filter(id=>SRC[id].l?.some(x=>x[0]==f.n&&x[1]==mp.area)))]:[];
  const mm=mp.area?MO.map((m,i)=>[m,i]).filter(([m])=>m.h.some(h=>h.l==f.n&&[...h.s,...h.m,...h.r].includes(mp.area))):[];
  $('#map').innerHTML=`<h2>${c?esc(c.t)+(c.kind=='mon'?'の生息地':c.kind=='track'?'':'の採集場所'):'フィールド'}</h2>
  <p class="note">${c?c.kind=='mon'?'色が濃いほど、出会いやすい休眠・初期エリアです。':c.kind=='track'?'色が濃いほど、追跡中の素材が多く見つかるエリアです。数字は、採集か生息モンスターから狙える素材の種類数です。':'色が濃いほど、1周で採れる見込み数が多いエリアです。':'モンスターや採集場所を選ぶと、該当するエリアに色が付きます。'}</p>
  ${c?.kind=='track'?'<div class="filt"><button data-m="track">おすすめの一覧に戻る</button></div>':sb.length>1?`<h3>${esc(cur.n)}の入手先</h3><div class="filt" role="group" aria-label="地図に出す入手先">${sb.map(x=>`<button ${x.a} aria-pressed="${!!c&&x.k==c.kind+c.ref}">${esc(x.t)}</button>`).join('')}</div>`:''}
  <h3>広域マップ(フィールドを選ぶ)</h3><div class="wide">${FI.map((x,i)=>{const h=fh(x),o=c?.f[x.n];return`<button data-field="${i}" aria-pressed="${i==mp.f}" class="${h>=.6?'hot':''}" style="--h:${h}">${esc(pl(x.n))}${o?`<small>${Object.keys(o.a).length?Object.keys(o.a).length+'エリア':o.q?'クエスト'+o.q+'件':'生息'}</small>`:''}</button>`}).join('')}</div>
  <h2>${esc(pl(f.n))}</h2>
  ${f.b?plot(f,c,here):f.a.length?`<div class="filt" ${f.nf?'':'hidden'} role="group" aria-label="階層"><button data-fl="" aria-pressed="${!mp.fl}">全階層</button>${fls.map(n=>`<button data-fl="${n}" aria-pressed="${mp.fl==n}">${fln(f,n)}</button>`).join('')}${f.a.some(a=>floor(f,a).includes(0))?`<button data-fl="0" aria-pressed="${mp.fl==='0'}">階層未確認</button>`:''}</div>
  ${groups.map(([n,a])=>`<div class="plate"><b>${n?fln(f,n):f.nf?'階層未確認':'エリア'}<small>${a.length}エリア</small></b><div class="hexes">${a.map(hex).join('')||'<span class="note">確認できたエリアはまだありません</span>'}</div></div>`).join('')}
  ${c?.kind=='mon'?'<div class="leg"><span><i style="--h:1"></i>休眠</span><span><i style="--h:.7"></i>初期</span><span><i style="--h:.45"></i>移動</span></div>':''}
  ${here?.raw?'<p class="note">元データの範囲指定が途中で切れているため、移動エリアの一部が抜けている可能性があります。</p>':''}
  ${c&&here&&!Object.keys(here.a).length?`<p class="note">エリア番号は未収録です。${here.q?`このフィールドが舞台の対象クエストは${here.q}件あります。`:'このフィールドに生息します。'}</p>`:''}
  ${area(f,mm,items,fls)}
  <p class="note">${G.eye}</p>`:`<p class="note">このフィールドのエリア番号は、使用したデータに収録されていません。</p>${c&&here?.q?`<p>${esc(c.t)}が対象のクエストは、ここで${here.q}件あります。</p>`:''}`}`;
}
/* 追跡リストのおすすめ */
let noEv=false,tq=10;
const hasSrc=id=>['l','m','q'].some(k=>SRC[id]?.[k]?.length);
// 追跡中の項目を、集める素材に直す。装備は今の段階のレシピ、入手先のない調合品は材料まで分ける
function needs(){
  const o=new Map,add=(id,n,by,g)=>{const d=I[id];if(!hasSrc(id)&&d.R&&g<5)return d.R[0].m.forEach(m=>add(m[0],n&&n*m[1],by,g+1));const x=o.get(id)||{n:0,by:new Set};x.n+=n;x.by.add(by);o.set(id,x)};
  tl().filter(x=>I[x]).forEach(t=>{const d=I[t],r=useRec(d);if(d.g!='e')add(t,0,t,0);else if(r)r.m.forEach(m=>add(m[0],m[1],t,0));else add(t,0,t,9)});
  return o;
}
const any=a=>1-a.reduce((x,p)=>x*(1-p/100),1);
// 普通の狩猟で狙える報酬だけ(調査クエスト、導きの地、オトモ、装衣、痕跡は除く)
const NOQ=/^(調査|導き|追い剥ぎ|オトモ|鑑定|痕跡|傀異)/;
const drop=(id,m,r)=>any((SRC[id]?.m||[]).filter(x=>x[0]==m&&x[1]==r&&!NOQ.test(x[2])).map(x=>x[4]));
function recQuests(N){
  const res=[];QU.forEach((q,i)=>{if(!rf(q.r)||(noEv&&q.c=='イベント'))return;const hit=[];
    for(const id of N.keys()){const a=(SRC[id]?.q||[]).filter(x=>x[0]==i).map(x=>x[2]);
      let miss=1-any(a);if(!/^(闘技|チャレンジ)/.test(q.c))q.m.forEach(m=>miss*=(1-drop(id,m[0],q.r))**Math.max(1,m[1]));
      if(1-miss>=.005)hit.push([id,1-miss])}
    if(hit.length)res.push({q,hit:hit.sort((a,b)=>b[1]-a[1]),s:hit.reduce((a,h)=>a+h[1],0)-.15*Math.max(0,q.m.reduce((a,m)=>a+m[1],0)-1)})});
  return res.sort((a,b)=>b.s-a.s||a.q.s-b.q.s);
}
// フィールドごと・エリアごとに、狙える素材を集める
function recFields(N){
  const o={};const put=(l,a,id,v,m)=>{const f=o[l]??={s:{},a:{},m:new Set};f.s[id]=(f.s[id]||0)+v;if(m!=null)f.m.add(m);if(a!=null)(f.a[a]??=new Map).set(id,(f.a[a].get(id)||0)+v)};
  for(const id of N.keys()){
    const s=SRC[id]||{},L=(s.l||[]).filter(x=>rf(x[2]));
    if(L.length)L.forEach(x=>put(x[0],x[1],id,x[3]*x[4]/100*(x[5]||1)));
    else[...new Set((s.m||[]).filter(x=>rf(x[1])).map(x=>x[0]))].forEach(m=>{const p=Math.max(...['LR','HR','MR'].filter(rf).map(r=>drop(id,m,r)));if(p>0)MO[m].h.forEach(h=>{const A=[...new Set([...h.s,...h.m,...h.r])];(A.length?A:[null]).forEach(a=>put(h.l,a,id,p,m))})});
  }
  const mx={};Object.values(o).forEach(f=>Object.entries(f.s).forEach(([i,v])=>mx[i]=Math.max(mx[i]||0,v)));
  return Object.entries(o).map(([l,f])=>({l,...f,n:Object.keys(f.s).length,v:Object.entries(f.s).reduce((a,[i,v])=>a+.5+.5*v/mx[i],0)})).sort((a,b)=>b.v-a.v);
}
function ctxTrack(){
  const r=recFields(needs()),mx=Math.max(1,...r.flatMap(f=>Object.values(f.a).map(m=>m.size))),f={};
  r.forEach(x=>{f[x.l]={a:Object.fromEntries(Object.entries(x.a).map(([a,m])=>[a,[.25+.75*m.size/mx,m.size+'種']]))}});
  return{t:'追跡中の素材の探索マップ',kind:'track',ref:'',f};
}
function track(){
  const T=tl().filter(x=>I[x]),el=$('#track');
  if(!T.length){el.innerHTML='<h2>追跡リスト</h2><p>まだ何も入っていません。素材、アイテム、装備を開いて「追跡する」を押すと、集めるのに向いたフィールドとクエストをここに出します。</p>';return}
  const N=needs(),fs=recFields(N),qs=recQuests(N),none=[...N.keys()].filter(i=>!hasSrc(i));
  el.innerHTML=`<h2>追跡リスト</h2><p class="note">${G.full}専用のリストです。このブラウザに保存されます。</p>
  <div class="tl">${T.map(i=>`<div>${node(i)}<button class="eye" data-tr="${i}" aria-pressed="true" aria-label="${esc(I[i].n)}を追跡リストから外す">${EYE}</button></div>`).join('')}</div>
  <h3>集める素材 ${N.size}種</h3><p class="mats">${[...N].map(([i,x])=>link(i)+(x.n?` ×${x.n}`:'')).join('、')}</p>
  ${T.some(i=>I[i].g=='e')?'<p class="note">装備の素材は自動で追跡され、一覧にも目のマークが付きます。数は、その装備を作る1回分です。派生元の装備の素材は、派生元も追跡すると加わります。'+(GAME=='rise'?'ポイントで払う素材は含みません。':'')+'</p>':''}
  <div class="filt" role="group" aria-label="ランク"><button data-rk="" aria-pressed="${!rank}">全ランク</button>${Object.entries(RK).map(([k,v])=>`<button data-rk="${k}" aria-pressed="${rank==k}">${v}</button>`).join('')}<button data-ev aria-pressed="${noEv}">イベントを除く</button></div>
  <h2 class="sec">おすすめの探索マップ</h2>
  ${fs.length?fs.slice(0,5).map(f=>{const as=Object.entries(f.a).sort((a,b)=>b[1].size-a[1].size||[...b[1].values()].reduce((x,y)=>x+y,0)-[...a[1].values()].reduce((x,y)=>x+y,0)).slice(0,4);
    return`<section class="rec"><header><b>${esc(pl(f.l))}</b><span>${f.n}/${N.size}種を狙える</span><button data-tmap="${esc(f.l)}">マップで見る</button></header><ul>${as.map(([a,m])=>`<li><b>エリア${esc(a)}</b> ${[...m.keys()].map(link).join('、')}</li>`).join('')}</ul>${f.m.size?`<p class="note">狙うモンスター: ${[...f.m].map(m=>`<button class="lk" data-mon="${m}">${esc(MO[m].n)}</button>`).join('、')}</p>`:''}</section>`}).join(''):'<p class="note">この条件で、エリア番号まで分かる入手先はありません。</p>'}
  <h2 class="sec">おすすめのクエスト</h2><p class="note">1回で手に入る見込みの合計が高い順です。倒す数が多いクエストは少し順位を下げています。</p>
  ${qs.length?qs.slice(0,tq).map(({q,hit})=>`<section class="rec"><header><b>${esc(q.n)}</b><span>${star(q)}・${esc(q.c)}${q.u?'・受注 '+cond(q.u):''}</span></header><p class="note">${esc(pl(q.l))}${q.m.length?': '+q.m.map(m=>`<button class="lk" data-mon="${m[0]}">${esc(MO[m[0]].n)}</button>${m[1]>1?' ×'+m[1]:''}`).join('、'):''}</p><ul>${hit.slice(0,5).map(([i,p])=>`<li class="pb"><span>${link(i)}</span><span class="bar"><i style="width:${Math.max(1,p*100)}%"></i></span><span>約${p<.01?1:Math.min(99,Math.round(p*100))}%</span></li>`).join('')}</ul>${hit.length>5?`<p class="note">ほか ${hit.length-5}種</p>`:''}</section>`).join('')+(qs.length>tq?`<button class="more" data-tq>さらに表示(残り ${qs.length-tq}件)</button>`:''):'<p class="note">この条件で狙えるクエストはデータにありません。</p>'}
  <p class="note">割合は、報酬・剥ぎ取り・部位破壊などの確率をまとめた目安です。すべての部位を破壊し、尻尾も剥ぎ取った場合の値です。</p>
  ${none.length?`<p class="note">入手先のデータがないもの: ${none.map(link).join('、')}</p>`:''}`;
}
function mode(m){
  $('#mode [data-m=map]').hidden=m!='map'&&!subjects().length;$('#track').hidden=m!='track';$('#tree').hidden=m!='tree';$('#mode [data-m=tree]').hidden=m!='tree'&&!hasTree();$('#recipe').hidden=m!='recipe';$('#map').hidden=m!='map';$$('#mode button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.m==m));crumb();m=='tree'?tree():m=='map'?map():m=='track'?track():wire()}
// スマホ幅では中央を常に前面に置き、一覧と詳細は左右から重ねて開く。広い画面では3つとも見えているので効かない
if(!$('#gl'))$('#rl').insertAdjacentHTML('beforebegin','<div id="gl" popover role="dialog" aria-labelledby="glt"><header><h2 id="glt"></h2><button id="glx">閉じる</button></header><p id="glb"></p></div>');
const phone=matchMedia('(max-width:640px)');
$('#body').addEventListener('scroll',()=>$('#gl').hidePopover(),{passive:true});addEventListener('resize',()=>$('#gl').hidePopover());
function view(v){
  const m=$('main'),old=m.dataset.view;m.dataset.view=v;$('#mid').inert=phone.matches&&v!='mid';
  $$('.pane').forEach(b=>b.setAttribute('aria-expanded',b.dataset.v==v));
  if(v=='list'){rows();const i=rowOf(cur),b=$('#rows');if(phone.matches&&old!='list'&&i>=0&&(i*52<b.scrollTop||(i+1)*52>b.scrollTop+b.clientHeight))b.scrollTop=i*52-104}
  if(v=='mid'){if(phone.matches&&old!='mid')$(`.pane[data-v=${old}]`).focus({preventScroll:true});if(document.activeElement==document.body)$(old=='list'?'#ml':'#mr').focus({preventScroll:true});crumb();wire()}
}
phone.addEventListener('change',()=>view('mid'));

function show(id){const onMap=!$('#map').hidden,onTree=!$('#tree').hidden,place=FI[mp.f].n;cur=I[id];mp.ctx=null;mp.area=0;rec=0;useK='';useN=40;$('#recipe').scrollTop=0;recipe();info();
  // マップを見ている間は、選んだ項目のマップに切り替える(同じフィールドにあればフィールドも保つ)。出せない項目だけレシピに戻す
  const sb=onMap?subjects():[];
  if(sb.length){const c=sb[0].f();openMap(c,c.f[place]?place:'')}else mode(onTree&&hasTree()?'tree':'recipe');
  rows();save()}
function go(id){if(!I[id])return;id=I[id].id;show(id);if(unlink(location.hash.slice(1)).id!=id)location.hash=id}
/* 画面を固定したリンク。#項目--目印-目印… の形で、英数字とハイフンだけを使う(ページの外の住所欄に渡せる文字がこれだけのため)
   v中央の表示(r,t,m,k) n製法 t ツリーの種類 f フィールド a エリア s 階層 c 色分けの元 d 詳細のタブ(vは評価) k ランク l 表記 o スマホで詳細を開く
   リンクから来た設定は、開いた人の保存内容(表記)を書き換えない */
const PAGE=/\.github\.io$/.test(location.hostname)?location.origin+location.pathname:'https://claude.ai/artifact/NCXPbrPw8sncNw6XasRGm1', // GitHub Pagesに置いた時は、そこのアドレスを使う
  MV={r:'recipe',t:'tree',m:'map',k:'track'};
function unlink(h){const[a,b='']=h.split('--'),o={};b.split('-').forEach(x=>{if(x)o[x[0]]=x.slice(1)});return{id:I[a]?.id||a,o:b?o:null}}
const modeNow=()=>$('#mode [aria-pressed=true]').dataset.m;
function linkNow(){
  const m=modeNow(),c=mp.ctx,t=['v'+Object.keys(MV).find(k=>MV[k]==m)];
  if(rec)t.push('n'+rec);if(m=='tree'&&tk)t.push('t'+tk);
  if(m=='map'){t.push('f'+FI[mp.f].k.replace(/\D/g,''));if(mp.area)t.push('a'+mp.area);if(mp.fl)t.push('s'+mp.fl);if(c?.kind=='mon')t.push('cm'+c.ref);else if(c?.kind=='gather')t.push('cg'+c.ref.split('-').pop())}
  t.push('d'+(rvOn?'v':tab[0]=='f'?'e':tab[0]));if(rank)t.push('k'+rank);t.push('l'+LANG[0]);if($('#lko').checked)t.push('o');
  return PAGE+'#'+cur.id.replaceAll('_','-')+'--'+t.join('-');
}
function linkOpen(){
  const m=modeNow(),c=mp.ctx,f=FI[mp.f];$('#lko').checked=false;$('#lkm').textContent='';$('#lkcp').textContent='コピー';
  $('#lkl').innerHTML=[['作品',G.n],['項目',cur.n],['中央',$(`#mode [data-m=${m}]`).textContent+(m=='map'?`(${pl(f.n)}${mp.area?' エリア'+mp.area:''}${mp.fl?' '+(fln(f,+mp.fl)||'階層未確認'):''}${c&&c.kind!='track'?'、'+c.t:''})`:'')],['詳細',rvOn?'評価':TABS.find(t=>t[0]==tab)[1]],['名前の表記',LANG=='en'?'English':'日本語']].map(([a,b])=>`<div><dt>${a}</dt><dd>${esc(b)}</dd></div>`).join('');
  $('#lkn').textContent=(m=='track'||m=='map'&&c?.kind=='track'?'追跡リストの中身はリンクに入りません。開いた人のリストが表示されます。':'')+'一覧の検索や絞り込みは、リンクに入りません。';
  $('#lku').value=linkNow();$('#lk').showModal();$('#lkcp').focus();
}
async function linkCopy(){
  const i=$('#lku');try{await navigator.clipboard.writeText(i.value);$('#lkm').textContent='コピーしました。'}catch{i.focus();i.select();i.setSelectionRange(0,i.value.length);$('#lkm').textContent='自動でコピーできませんでした。選択されているリンクをコピーしてください。'}
}
function applyLink(o){
  if(o.l&&{j:'ja',e:'en'}[o.l]&&{j:'ja',e:'en'}[o.l]!=LANG)setLang({j:'ja',e:'en'}[o.l],false);
  if(cur.R?.[+o.n])rec=+o.n;
  if(G.ranks.includes(o.k))rank=o.k;
  const T={p:'perf',e:'fx',l:'l',q:'q',m:'m'};rvOn=o.d=='v';if(T[o.d])tab=T[o.d];recipe();info();
  tk=o.t=='c'||o.t=='d'?o.t:'';const m=MV[o.v]||'recipe';
  if(m=='map'){
    const f=FI.find(x=>x.k.replace(/\D/g,'')==o.f),r=o.c?.slice(1),g=I[(GAME=='mhw'?'':GAME+'-')+r]?.id;
    const c=o.c?.[0]=='m'&&MO[r]?ctxMon(+r):o.c?.[0]=='g'&&SRC[g]?.l?ctxGather(g):null;
    if(f||c){openMap(c,f?.n,f?.a.includes(+o.a)?o.a:0);if(/^\d$/.test(o.s||'')){mp.fl=o.s;map()}}else mode('recipe');
  }else mode(m=='tree'&&!hasTree()?'recipe':m);
  view('o'in o&&phone.matches?'info':'mid');save();
}
const save=()=>{try{localStorage.setItem(G.key,JSON.stringify({F,id:cur?.id,tab}))}catch{}};

document.addEventListener('click',e=>{
  const b=e.target.closest('button');if(!b)return;const s=b.dataset;
  if(b.id=='kindb')kindOpen($('#kindp').hidden);
  else if(s.kx!=null){KO.has(s.kx)?KO.delete(s.kx):KO.add(s.kx);kindTree()}
  else if(s.kind!=null){F.kind=s.kind;if(s.kind[0]=='*')KO.add(s.kind[1]);refresh();if(s.kind[0]!='*')kindOpen(false,true)}
  else if(s.lang)setLang(s.lang);
  else if(s.tr)toggleT(s.tr);
  else if(s.fv)toggleF(s.fv);
  else if(s.px){b.closest('[popover]').hidePopover();$(s.px).click()}
  else if(b.id=='favbtn')favs();
  else if('tmap'in s)openMap(ctxTrack(),s.tmap);
  else if('ev'in s){noEv=!noEv;track()}
  else if('tq'in s){tq+=10;track()}
  else if(s.go){go(s.go);view('mid')}
  else if('g'in s){F.g=s.g;F.kind='';if(s.g=='m'||s.g=='i'){F.skill='';F.elem='';F.js=''}refresh()}
  else if(s.rm){const k=s.rm;if(k.startsWith('m:'))F.mats=F.mats.filter(m=>m!=k.slice(2));else F[k]='';refresh();($('#chips button')||$('#flt summary')).focus()}
  else if(s.mat){if(!F.mats.includes(s.mat))F.mats.push(s.mat);F.g='';F.kind='';F.q='';refresh();view('list')}
  else if(b.id=='qn'||b.id=='qm'){const o=b.id=='qn'?'qm':'qn';F[b.id]=!F[b.id];if(!F[b.id])F[o]=true;refresh()} // 両方OFFだと何も探せないので、もう一方をONにする
  else if(s.sk){Object.assign(F,{q:'',g:'e',kind:'',rare:'',lim:'',dlc:'',mats:[],skill:s.sk,elem:'',js:''});refresh();view('list')}
  else if(s.el){Object.assign(F,{q:'',g:'e',kind:'',rare:'',lim:'',dlc:'',mats:[],skill:'',elem:s.el,js:''});refresh();view('list')}
  else if(s.js){Object.assign(F,{q:'',g:'e',kind:'装飾品',rare:'',lim:'',dlc:'',mats:[],skill:'',elem:'',js:s.js});refresh();view('list')}
  else if(s.rec){rec=+s.rec;recipe();info()}
  else if('uk'in s){useK=s.uk;useN=40;recipe()}
  else if('more'in s){useN+=80;recipe()}
  else if(b.id=='rvb'){rvOn=!rvOn;info();$('#rvb').focus()}
  else if(s.tab){const o=!b.closest('#tabs'),f=document.activeElement?.closest?.('#tabs');tab=s.tab;rvOn=false;info();save();if(o)view('info');else if(f)$('#tabs [aria-selected=true]').focus()}
  else if('rk'in s){rank=s.rk;info();if(!$('#track').hidden)track()}
  else if('srcn'in s){const y=$('#body').scrollTop;srcN+=40;info();$('#body').scrollTop=y}
  else if(s.term)term(b);else if(b.id=='glx')$('#gl').hidePopover();
  else if(s.mon)openMap(ctxMon(+s.mon));
  else if(s.gather)openMap(ctxGather(s.gather));
  else if(s.place){const h=b.closest('[data-mat]')?.dataset.mat||cur.id;openMap(SRC[h]?.l&&(s.area||'gather'in s)?ctxGather(h):null,s.place,s.area)}
  else if(s.field){mp.f=+s.field;mp.area=0;mp.fl='';map()}
  else if('fl'in s){mp.fl=s.fl;map()}
  else if(s.hex){mp.area=+s.hex;map()}
  else if(s.m){const x=s.m=='map'&&(!mp.ctx||mp.ctx.kind=='track')&&subjects()[0];x?openMap(x.f()):mode(s.m)}
  else if(s.tk){tk=s.tk;tree();$(`[data-tk=${s.tk}]`)?.focus()}
  else if('tz'in s){tz=!!s.tz;tree();$(`[data-tz="${s.tz}"]`)?.focus()}
  else if(s.tg){Object.assign(F,{q:'',g:'',kind:s.tg,rare:'',lim:'',dlc:'',mats:[s.of],skill:'',elem:'',js:''});refresh();view('list')}
  else if(s.game){$('#games').hidePopover();if(s.game!=GAME)load(s.game)}
  else if(s.v)view($('main').dataset.view==s.v?'mid':s.v);
  else if(s.cx){const c=$('#crumb');c.dataset.all=1;crumb();$('#crumb li:nth-child(3) button')?.focus({preventScroll:true})}
  else if(b.id=='lkbtn'){if(cur)linkOpen()}else if(b.id=='lkx')$('#lk').close();else if(b.id=='lkcp')linkCopy();
  else if(b.id=='rlbtn'){if(cur)revOpen()}else if(b.id=='rlx')$('#rl').close()
  else if(b.id=='srcbtn'||s.src)$('#src').showModal();else if(b.id=='srcx')$('#src').close();
  else if(b.id=='dir'){F.desc=!F.desc;refresh()}
  else if(b.id=='clear'||b.id=='clear2'){noCond();refresh();$('#flt summary').focus()}
});
document.addEventListener('change',e=>{const i=e.target.id;
  if(['rare','lim','dlc','skill','elem','sort'].includes(i)){F[i]=e.target.value;if(i=='sort')F.desc=!['id','name','nm'].includes(F.sort);refresh()}
  if(i=='setfl'){const k=FI[mp.f].k;(myFl[k]??={})[mp.area]=+e.target.value;try{localStorage.setItem('mhw-floors',JSON.stringify(myFl))}catch{}map()}});
$('#scrim').addEventListener('click',()=>view('mid'));
$('#lk').addEventListener('click',e=>{if(e.target.id=='lk')e.target.close()});$('#lko').addEventListener('change',()=>{$('#lku').value=linkNow();$('#lkm').textContent=''});$('#lku').addEventListener('focus',e=>e.target.select());
$('#rl').addEventListener('click',e=>{if(e.target.id=='rl')e.target.close()});
$('#src').addEventListener('click',e=>{if(e.target.id=='src')e.target.close()});
$('#q').addEventListener('input',e=>{F.q=e.target.value;filter();save()});
document.addEventListener('pointerdown',e=>{if(!e.target.closest('.kd'))kindOpen(false)});
document.addEventListener('focusin',e=>{if(!e.target.closest('.kd'))kindOpen(false)});
document.addEventListener('keydown',e=>{
  if(!$('#kindp').hidden&&e.target.closest?.('.kd')){
    if(e.key=='Escape'){e.stopPropagation();return kindOpen(false,true)}
    const L=[...$$('#kindp [data-kind]')],a=document.activeElement,i=L.indexOf(a);
    if(e.key=='ArrowDown'||e.key=='ArrowUp'){e.preventDefault();return L[Math.max(0,Math.min(L.length-1,i+(e.key=='ArrowDown'?1:-1)))].focus()}
    if((e.key=='ArrowRight'||e.key=='ArrowLeft')&&a.matches('.kc')){e.preventDefault();const k=a.dataset.kind[1];e.key=='ArrowRight'?KO.add(k):KO.delete(k);return kindTree()}
  }
  if(e.target.closest?.('#tabs')&&['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();const i=TABS.findIndex(t=>t[0]==tab);rvOn=false;tab=TABS[(i+(e.key=='ArrowRight'?1:4))%5][0];info();save();$('#tabs [aria-selected=true]').focus()}
  if(e.key=='Escape'){if(phone.matches&&!$('#gl').matches(':popover-open')&&!$('#src').open&&!$('#rl').open&&!$('#lk').open&&$('main').dataset.view!='mid')view('mid')}if(e.target.closest?.('#rows')&&(e.key=='ArrowDown'||e.key=='ArrowUp')){e.preventDefault();const i=rowOf(cur)+(e.key=='ArrowDown'?1:-1),d=shown[i];if(d){go(d.id);const b=$('#rows');if(i*52<b.scrollTop)b.scrollTop=i*52;if((i+1)*52>b.scrollTop+b.clientHeight)b.scrollTop=(i+1)*52-b.clientHeight;$('#rows').focus()}}});
$('#rows').addEventListener('scroll',rows,{passive:true});
addEventListener('hashchange',()=>{const h=location.hash.slice(1),{id,o}=unlink(h);if(h&&gameOf(h)!=GAME)load(gameOf(h),h);else if(I[id]){if(id!=cur?.id)go(id);if(o)applyLink(o)}});
const sizeWatch=new ResizeObserver(()=>{if(cur){crumb();wire();rows();if(!$('#tree').hidden)tree()}});sizeWatch.observe($('#mid'));sizeWatch.observe($('#rows'));

/* 作品の読み込みと切り替え。一度読んだデータは残しておく */
const BOX={},F0=JSON.stringify(F);let want='';
const fetchGame=g=>BOX[g]??=Promise.all(['items','sources','skills','monsters','quests','fields','en','reviews'].map(async f=>{const r=await fetch(GAMES[g].dir+f+'.json'+VER);if(!r.ok)throw Error(f+' '+r.status);return r.json()})).catch(e=>{delete BOX[g];throw e});
const REPO='<a class="rp" href="https://github.com/takevox/monhun-sozaicho" target="_blank" rel="noopener">GitHubのリポジトリを開く</a>';
const LSEG='<div class="seg" role="group" aria-label="名前の表記"><button data-lang="ja">日本語</button><button data-lang="en">English</button></div>';
/* 幅360px未満では、左右のボタンをそれぞれ1つのメニューにまとめる。中身は、隠れている元のボタンをそのまま押す */
const MENU={mlp:()=>[['.pane[data-v=list]',$('main').dataset.view=='list'?'一覧を閉じる':'一覧を開く'],['#favbtn',F.g=='s'?'お気に入りだけの表示をやめる':`お気に入りだけ表示(${fl().filter(x=>I[x]).length}件)`]],
  mrp:()=>[['.pane[data-v=info]',$('main').dataset.view=='info'?'詳細を閉じる':'詳細を開く'],['#rlbtn','評価の記事'],['#srcbtn','出典と謝辞']]};
Object.keys(MENU).forEach(k=>$('#'+k).addEventListener('beforetoggle',e=>{if(e.newState=='open'){$('#'+k).innerHTML=MENU[k]().map(([q,t])=>`<button data-px="${esc(q)}">${t}</button>`).join('')+(k=='mrp'?`${REPO}<div class="lg"><span>名前の表記</span>${LSEG}</div>`:'');langUI()}}));
function gameUI(){
  $('#game').innerHTML=`<b>${G.n}</b><svg class="ar" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>`;$('#game').setAttribute('aria-label','作品を選ぶ(今は'+G.n+')');
  $('#games').innerHTML=Object.entries(GAMES).map(([k,x])=>`<button data-game="${k}" aria-current="${k==GAME}"><b>${x.n}</b><small>${x.sub}</small></button>`).join('')+'<div class="lg"><span>名前の表記</span>'+LSEG+'</div>'+REPO;langUI();
}
async function load(g,h){
  want=g;$('#count').textContent=GAMES[g].n+'のデータを読み込んでいます';$('#game').setAttribute('aria-busy','true');
  try{
    const x=await fetchGame(g);if(want!=g)return;
    GAME=g;G=GAMES[g];RK=Object.fromEntries(G.ranks.map(k=>[k,{LR:'下位',HR:'上位',MR:'マスター'}[k]]));
    let s;[D,s,SK,MO,QU,FI,E,RV]=x;I={};VG={};SRC={};USE={};KID={};CAT={};cur=null;rec=0;rank='';noEv=false;tq=10;tab='perf';mp={f:0,ctx:null,area:0,fl:''};Object.assign(F,JSON.parse(F0));
    s.forEach(x=>SRC[x.id]=x);
    D.forEach((d,i)=>{I[d.id]=I[d.id.replaceAll('_','-')]=d;d.al?.forEach(a=>I[a]=d);d.i=i;d.j??=d.n;d.z??=norm(d.j+'|'+d.e);(VG[d.j+'|'+d.k]??=[]).push(d);d.cw?.[0].forEach(c=>(CAT[c]??=[]).push([d.id,d.cw[1]]))});
    VG=Object.fromEntries(Object.values(VG).map(v=>{const k=(v.find(d=>d.R)||v[0]).id;v.forEach(d=>{d.gk=k;if(v.length>1)d.e=d.e.replace(/ \(MR\)$/,'')});return[k,v]}));
    D.forEach(d=>{if(I[d.p]?.gk==d.gk)delete d.p}); // 同じ名前の上位版は、派生ではなく性能の違いとして見せる
    TR[g]=[...new Set(tl().map(cn))];FV[g]=[...new Set(fl().map(cn))];names();
    D.forEach(d=>{if(d.p)(KID[d.p]??=[]).push(d.id);new Set((d.R||[]).flatMap(r=>r.m.map(m=>m[0]))).forEach(m=>(USE[m]??=[]).push(d.id))});
    // 選択肢は、この作品のデータに実際に該当する項目があるものだけにする
    const uR=new Set(D.map(d=>d.r)),uE=new Set(D.flatMap(d=>d.at?d.el?d.el.map(e=>e[0]):['無']:[]));
    $('#rare').innerHTML='<option value="">すべて</option>'+(D.some(d=>d.mr)?`<option value="G">${g=='mhw'?'G級(マスターランク)':'マスターランク'}のみ</option>`:'')+(D.some(d=>d.u)?'<option value="U">解放条件あり</option>':'')+[...uR].filter(Boolean).sort((a,b)=>a-b).map(x=>`<option value="${x}">レア${x}</option>`).join('');
    $('#lim').innerHTML='<option value="">すべて</option>'+['E','d','v','N'].map(l=>[l,new Set(D.filter(d=>inL(d,l)).map(d=>d.gk)).size]).filter(x=>x[1]).map(([l,n])=>`<option value="${l}">${LIM[l]()} (${n.toLocaleString()})</option>`).join('');
    skillOpts();dlcOpts();
    $('#elem').innerHTML='<option value="">すべて</option>'+[...new Set([...EL,'毒','麻痺','睡眠','爆破',...uE])].filter(x=>x!='無'&&uE.has(x)).concat(uE.has('無')?['無']:[]).map(x=>`<option value="${x}">${x=='無'?'属性なし':x}</option>`).join('');
    $('#sort').innerHTML=SORT.filter(x=>['id','name'].includes(x[0])||(F.sort=x[0],D.some(d=>stat(d)!=null))).map(x=>`<option value="${x[0]}">${g!='mhw'&&x[0]=='def'?'防御力':x[1]}</option>`).join('');
    $('#count').textContent=`非公式データ ${Object.keys(VG).length.toLocaleString()}件`;Object.assign(F,JSON.parse(F0));KO.clear();kindOpen(false);
    let o={};try{o=JSON.parse(localStorage.getItem(G.key)||'{}');localStorage.setItem('hunt-game',g)}catch{}
    if(o.F){Object.assign(F,o.F);F.mats=(F.mats||[]).filter(m=>I[m]);if(!F.qn&&!F.qm)F.qn=true;['rare','lim','dlc','skill','elem','sort'].forEach(i=>{if(![...$('#'+i).options].some(x=>x.value==F[i]))F[i]=i=='sort'?'id':''})}if(TABS.some(t=>t[0]==o.tab))tab=o.tab;
    gameUI();autoT();tcount();fcount();controls();filter();const{id,o:lo}=unlink(h||'');go(I[id]?id:I[o.id]?o.id:(D.find(d=>d.j==G.first)||D[0]).id);view('mid');if(lo&&I[id])applyLink(lo);
  }catch(e){if(want==g){if(D)gameUI();$('#count').textContent='データを読み込めませんでした。ページを再読み込みしてください。('+e.message+')'}}
  finally{if(want==g)$('#game').removeAttribute('aria-busy')}
}
try{$('#flt').open=localStorage.getItem('hunt-flt')=='1'}catch{}
$('#flt').addEventListener('toggle',()=>{try{localStorage.setItem('hunt-flt',$('#flt').open?'1':'')}catch{}rows()});
$('#lang').innerHTML=LSEG;gameUI();document.fonts?.ready.then(()=>{if(cur)crumb()});
{const h=location.hash.slice(1);let g='';try{g=localStorage.getItem('hunt-game')}catch{}load(h?gameOf(h):GAMES[g]?g:'mhw',h)}
}