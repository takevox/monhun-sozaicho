# ライセンスと出典

「狩猟素材帳」は、個人が作った非公式の資料です。株式会社カプコン、および下記の各サイト・各作者との提携や、公認を受けたものではありません。

このリポジトリには、ライセンスの異なるものが含まれます。リポジトリ全体に1つのライセンスが付いているわけではありません。

## 1. データ

`data/` のJSONは、公開されているデータを選別・変換し、独自の分類や要約を加えたものです。元のデータのライセンスに従います。

| 場所 | 作品 | 元のデータ | ライセンス | 全文 |
|---|---|---|---|---|
| `data/*.json` | ワールド:アイスボーン | [MHWorldData](https://github.com/gatheringhallstudios/MHWorldData) (Copyright (c) 2018 Carlos Fernandez) | MIT | [data/LICENSE.txt](data/LICENSE.txt) |
| `data/wilds/*.json` | ワイルズ | [MHDB Wilds API](https://docs.wilds.mhdb.io/) / [mhdb-wilds-data](https://github.com/LartTyler/mhdb-wilds-data) (LartTyler) | GPL-3.0(変換後のJSONもGPL-3.0) | [data/wilds/LICENSE.txt](data/wilds/LICENSE.txt) |
| `data/rise/*.json` | ライズ:サンブレイク | [mhrice](https://github.com/wwylele/mhrice) / [MHRice](https://mhrise.mhrice.info/) (Copyright (c) 2021 Weiyi Wang) | MIT(元はMIT または Apache-2.0) | [data/rise/LICENSE.txt](data/rise/LICENSE.txt) |

各フォルダーの `reviews.json` は、下の「評価」の記事へのリンクの一覧で、上の元データには含まれません。

変換に使ったスクリプトは `build.py`(ワールド)、`build_wilds.py`(ワイルズ)、`build_rise.py`(ライズ)、`build_limit.py`(DLC・イベント限定の判別)です。データの調査日は2026年12月27日です。

## 2. 参考にした情報

確認や補足のために参考にしたページです。文章や画像の転載はしていません。各ページの権利は、それぞれの運営者にあります。

| 出典元 | 利用規約など | 使い道 | 参照したページ |
|---|---|---|---|
| [カプコン公式](https://www.monsterhunter.com/) | [サイトのご利用について](https://www.capcom-games.com/ja-jp/site/)、[二次創作ガイドライン](https://www.capcom-games.com/en/fan-content-guidelines/) | クエストの受注条件、イベント限定の判別 | [ワールド イベントクエスト(マスターランク)](https://game.capcom.com/world/ja/schedule-master.html)、[ワールド イベントクエスト(下位・上位)](https://game.capcom.com/world/ja/schedule.html)、[ワイルズ イベントクエスト](https://info.monsterhunter.com/wilds/event-quest/ja/schedule)、[ワイルズ USJコラボ](https://www.monsterhunter.com/wilds/en-us/topics/collabo-usj/) |
| [ゲームペディア](https://gamepedia.jp/) | [利用規約](https://gamepedia.jp/rule)、[引用について](https://gamepedia.jp/about) | DLC・特典・イベント限定の判別、評価の記事へのリンク | [ワイルズ DLCと特典](https://gamepedia.jp/mh-wilds/archives/1438)、[ワイルズ 素材](https://gamepedia.jp/mh-wilds/items)、[サンブレイク イベントクエスト](https://gamepedia.jp/mh-rise/archives/23026)、[ライズ 最強武器ランキング(評価)](https://gamepedia.jp/mh-rise/archives/12997) |
| [モンハンワールド攻略レシピ](http://mhwg.org/) | 規約のページなし(無断転載禁止、リンク自由) | ワールドの日本語名、イベント限定の判別 | [イベントのアイテム](http://mhwg.org/data/3420.html) |
| [GameWith](https://gamewith.net/) | [利用規約(英語)](https://gamewith.net/terms) | ワールドのマップの階層 | [古代樹の森](https://gamewith.net/monsterhunterworld-iceborne/article/show/10954)、[大蟻塚の荒地](https://gamewith.net/monsterhunterworld-iceborne/article/show/10956)、[龍結晶の地](https://gamewith.net/monsterhunterworld-iceborne/article/show/11085)、[渡りの凍て地](https://gamewith.net/monsterhunterworld-iceborne/article/show/10949) |
| [GamesTunnel](https://www.gamestunnel.com/) | [利用規約(英語)](https://www.gamestunnel.com/terms-of-service/) | ワールドのマップの階層 | [フィールドの階層数](https://www.gamestunnel.com/377/monster-hunter-world-map/) |
| [ファミ通.com](https://www.famitsu.com/) | [利用規約](https://www.famitsu.com/terms) | ワイルズのイベント限定の判別 | [ワイルズ イベントクエスト](https://www.famitsu.com/article/202511/58869) |
| [4Gamer.net](https://www.4gamer.net/) | 規約のページなし(無断転載禁止、リンク可) | ワイルズのイベント限定の判別 | [ワイルズ イベントクエスト](https://www.4gamer.net/games/759/G075952/20260114007/) |
| [VOLX](https://volx.jp/) | [著作権とリンクについて](https://volx.jp/privacy-policy) | ワールドの予約特典の判別 | [ワールド 予約特典](https://volx.jp/mhw-yoyakutokuten-uketori) |
| [ゲームエイト](https://game8.jp/) | [利用規約](https://game8.jp/terms) | 評価の記事へのリンクだけ | [ワイルズ](https://game8.jp/mhwilds)、[ライズ・サンブレイク](https://game8.jp/mhrise)、[ワールド・アイスボーン](https://game8.jp/mhw) |

ゲームエイトは、記事へのリンクだけを載せ、内容の転載や要約はしていません。

## 3. フォント

画面の文字は Google Fonts から読み込みます。フォントのファイルは、このリポジトリに含みません。

- [Kaisei Tokumin](https://fonts.google.com/specimen/Kaisei+Tokumin) (SIL Open Font License 1.1)
- [Zen Kaku Gothic New](https://fonts.google.com/specimen/Zen+Kaku+Gothic+New) (SIL Open Font License 1.1)

## 4. 独自に作った部分(MIT License)

次のものは、下のMIT Licenseで提供します。自由に利用、改変、再配布できます。その際は、著作権表示とこの許諾文を残してください。

- 画面とコード: `index.html`、`app.css`、`app.js`(アイコンと模式マップを含む)
- 変換スクリプト: `*.py`
- 文書とリンクの一覧: 各フォルダーの `reviews.json`、`DESIGN.md`

次のものは、このMIT Licenseの対象外です。

- `data/` にあるそのほかのファイル: 「1. データ」のライセンスに従います。`data/wilds/` は、加えた分類や要約も含めてGPL-3.0です。
- `names_ja.json`、`quest_conditions.json`: ゲーム内の名称と、カプコン公式ページで確認した受注条件です。制作者の著作物ではありません。
- 参考にしたページ、フォント、ゲームの名称と内容: それぞれの権利者に権利があります。

```
MIT License

Copyright (c) 2026 takevox

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

## 5. ゲームの権利

「モンスターハンター」シリーズの名称、ゲーム内の名称、その他の内容に関する権利は、株式会社カプコンにあります。上のライセンスは、これらの権利を許諾するものではありません。ゲーム内の画像やロゴは使っていません。

## 6. 正確さについて

データに間違いがある可能性があり、内容の正確さは保証しません。お気づきの点は、[Issue](https://github.com/takevox/monhun-sozaicho/issues)や[プルリクエスト](https://github.com/takevox/monhun-sozaicho/pulls)で指摘していただけたら嬉しいです。
