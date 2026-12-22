# NBA 趣味卡牌篮球

[打开比赛套件 · GitHub Pages](https://csonezp.github.io/nba-card-basketball/)

给线下半场篮球赛用的道具卡。V3.3 支持 4v4 和 3v3：4 队蛇形选秀，每队预算 1000 万，普通进球记 1 分，抢 5。30 张正式卡总身价为 6850 万。

| 比赛材料 | 在线浏览 | 打印文件 |
| --- | --- | --- |
| 比赛道具卡：30 张正式卡、6 张 DIY 卡、统一卡背 | [浏览卡牌](https://csonezp.github.io/nba-card-basketball/cards_printable.html) | [双面 PDF（8 页 / 4 张纸）](cards_printable.pdf) |
| 球员资料表：24 名球员，另附 6 位场外人物；纯文字选秀参考 | [查看球员列表](https://csonezp.github.io/nba-card-basketball/player_list.html) | [2 页 A4 横向 PDF](player_list.pdf) |
| 选秀海报：规则速览、全卡池身价 | [查看海报](https://csonezp.github.io/nba-card-basketball/rules_quick.html) | [1 页 PDF](rules_quick.pdf) |
| 裁判手册：赛制、赛点与冲突判例、逐卡说明 | [阅读手册](https://csonezp.github.io/nba-card-basketball/rules_detailed.html) | [4 页 PDF](rules_detailed.pdf) |

四队开赛建议打印卡牌 1 套、海报 4 份、手册 1 份。卡牌 PDF 已按卡面、卡背交替排好：选全部 8 页、A4 纵向、每面 1 页、双面长边翻转、实际大小 100%。共用 4 张纸，沿正面裁切，每张卡为 62 × 86 mm。

## 目录与维护

- `index.html` 是展示首页。四份材料均有独立 HTML 和 PDF：`cards_printable`、`player_list`、`rules_quick`、`rules_detailed`。
- `cards-data.js` 是卡面和球员资料表共用的正式卡池；人物位置、代表队与效果速记在 `player_list.html` 中维护。
- `mobile.css` 负责窄屏阅读：卡牌按球员跳转，海报和手册可直达身价表与判例；打印仍使用各页面的 A4 排版。
- `portraits/` 存放正式卡面引用的球员与人物肖像，离线打开也能显示。
- `export_pdf.sh` 在 macOS 上调用 Google Chrome 重新导出四份正式 PDF。

本地直接打开 `index.html` 即可预览。改动规则或卡面后，运行 `bash export_pdf.sh`，把更新后的 HTML 与 PDF 一起提交。

GitHub Pages 从 `main` 分支根目录发布；`.nojekyll` 让 GitHub 直接提供静态文件，无需安装依赖或构建应用。
