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

各フォルダーの `reviews.json` は、下の「評価」の記事をもとにした独自の要約で、上の元データには含まれません。

変換に使ったスクリプトは `build.py`(ワールド)、`build_wilds.py`(ワイルズ)、`build_rise.py`(ライズ)、`build_limit.py`(DLC・イベント限定の判別)、`build_reviews.py`(評価)です。データの調査日は2026年12月27日です。

## 2. 参考にした情報

確認や補足のために参考にしたページです。文章や画像の転載はしていません。各ページの権利は、それぞれの運営者にあります。

- クエストの受注条件: Capcom公式 イベントクエスト [マスターランク](https://game.capcom.com/world/ja/schedule-master.html)、[下位・上位](https://game.capcom.com/world/ja/schedule.html)
- マップの階層(ワールド): GameWith [古代樹の森](https://gamewith.net/monsterhunterworld-iceborne/article/show/10954)、[大蟻塚の荒地](https://gamewith.net/monsterhunterworld-iceborne/article/show/10956)、[龍結晶の地](https://gamewith.net/monsterhunterworld-iceborne/article/show/11085)、[渡りの凍て地](https://gamewith.net/monsterhunterworld-iceborne/article/show/10949)、[GamesTunnel](https://www.gamestunnel.com/377/monster-hunter-world-map/)
- 日本語名の確認(ワールド): [モンハンワールド攻略レシピ](http://mhwg.org/)、ゲームエイト [ミラボレアス武器一覧](https://game8.jp/mhw/353132)、[全アイテム一覧](https://game8.jp/mhw/172989)、アルテマ [ミラボレアス武器一覧](https://altema.jp/mhw/monsterbuki/99)、[マップ一覧](https://altema.jp/mhw/mapitiran)
- DLC・イベント限定の判別: ゲームエイト [ワイルズのイベントクエスト](https://game8.jp/mhwilds/674407)、[ワイルズの早期購入特典](https://game8.jp/mhwilds/672122)、[ワールドのイベントクエスト](https://game8.jp/mhw/199907)、ゲームペディア [ワイルズのDLC](https://gamepedia.jp/mh-wilds/archives/1438)、[サンブレイクのイベントクエスト](https://gamepedia.jp/mh-rise/archives/23026)、VOLX [ワールドの予約特典](https://volx.jp/mhw-yoyakutokuten-uketori)
- 評価: ゲームエイト [ワイルズ](https://game8.jp/mhwilds)、[ライズ・サンブレイク](https://game8.jp/mhrise)、[ワールド・アイスボーン](https://game8.jp/mhw)、ゲームペディア [ライズ最強武器ランキング](https://gamepedia.jp/mh-rise/archives/12997)。独自の要約で、記事ごとのリンクと更新日は画面の「評価」に載せています。

## 3. フォント

画面の文字は Google Fonts から読み込みます。フォントのファイルは、このリポジトリに含みません。

- [Kaisei Tokumin](https://fonts.google.com/specimen/Kaisei+Tokumin) (SIL Open Font License 1.1)
- [Zen Kaku Gothic New](https://fonts.google.com/specimen/Zen+Kaku+Gothic+New) (SIL Open Font License 1.1)

## 4. 画面のコード、アイコン、模式マップ、独自の要約

`index.html`、`app.css`、`app.js`、変換スクリプトなど、制作者が独自に作った部分には、利用を許諾するライセンスをまだ定めていません。

## 5. ゲームの権利

「モンスターハンター」シリーズの名称、ゲーム内の名称、その他の内容に関する権利は、株式会社カプコンにあります。上のライセンスは、これらの権利を許諾するものではありません。ゲーム内の画像やロゴは使っていません。

## 6. 正確さについて

制作者はモンスターハンター初心者です。データに間違いがある可能性があり、内容の正確さは保証しません。
