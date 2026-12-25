# 首長一代記

全国1,740の市区町村から舞台を選び、首長から知事、国会議員、総理を目指す政治シミュレーションゲーム。無料、登録なし。

`public/` を Cloudflare Workers の静的配信で公開する。サーバー機能はなく、記録は遊ぶ人のブラウザ（localStorage）にだけ残る。

実在の自治体名と公的統計を使ったフィクション。人物、団体、政党、事件は架空で、実際の自治体の政策や関係者とは関係ない。

## データの出典（いずれも加工して使用）

- 総務省統計局「統計でみる市区町村のすがた」 https://www.stat.go.jp/data/s-sugata/index.html
- 農林水産省「農業地域類型」 https://www.maff.go.jp/j/tokei/chiiki_ruikei/setsumei.html
- 総務省の財政状況資料集・決算カード（2024年度）。Melnus「japan-municipal-settlement-harvest」（CC BY 4.0）経由 https://github.com/Melnus/japan-municipal-settlement-harvest
- 国土交通省「国土数値情報（行政区域データ）」。スマートニュース メディア研究所が加工 https://github.com/smartnews-smri/japan-topography
- 集計データの取得元: motohasystem/jp-city-profile-api（MIT）、hamady-cloud/financial-strength-comparison（MIT）
