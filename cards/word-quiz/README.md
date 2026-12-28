# 一词一会

> 看英文，选中文释义 · 十个高频词，点一点就能记

- **slug**：`word-quiz`
- **分类**：学习（`study`） · 语言学习（`language`）
- **状态**：prototype（只有本地高保真原型，还没搬进官方工程）

## 玩法

1. **卡面（Feed 信息流）**：展示一个英文单词、音标和词性，给出 A / B / C / D 四个中文释义。点击选项立即判定：答对亮青绿并更新连对，答错标红并高亮正确答案，同时给出例句；点「下一题」继续，10 题一组自动结算。
2. **结算态**：展示本组得分、正确率、最高连对和答错词数，可「再来一组」重新抽题。
3. **落地页（今日词表）**：收齐本组 10 个单词，显示本组进度、正确数、连对数；点任意词条查看音标、词性、释义、例句和记忆提示，答过的词标记「已掌握 / 需复习」；底部「再练一组」重置整组。

- 词库：`abandon`、`benefit`、`cautious`、`efficient`、`fragile`、`genuine`、`hesitate`、`inevitable`、`modest`、`persuade`，共 10 个高频词。
- 全部按抖音个人页作品的交互限制设计：**只做点击**（没有滑动 / 长按），卡面内**只有一个落地页入口**「查看词表 →」。
- 练习口径：兴趣学习 / 语言学习，不涉及 K12 学科培训、提分或招生；落地页带「词义为常见词典释义，仅供学习参考」声明。

## 目录

| 路径 | 说明 |
| --- | --- |
| `prototype/index.html` | 高保真可交互原型（单文件 + 本地素材，浏览器直接打开） |
| `prototype/assets/` | 原型用图：`bg-desk.jpg`（夜色书桌底图）、`bg-paper.jpg`（词典纸张底图） |
| `preview/` | 效果截图：`01-初始态.png`、`02-答对反馈.png`、`03-答错提示.png`、`04-本组完成.png` |
| `assets-src/` | 素材原图（1152×2047 PNG），之后 `transfer-file` 转存时可用 |
| `official/` | 待创建：`interest-card-cli pull` 下来的官方工程 |

## 设计要点

- 配色：墨蓝 `#0B1420` / `#0F1A2A` + 暖金 `#F2C879` + 青绿 `#72D6C2`（答对）+ 珊瑚红 `#F07A63`（答错）+ 米纸 `#F3E9D7` + 朱砂 `#B43B2C`。
- 字体：英文单词用「Playfair Display」，中文用「思源宋体（Noto Serif SC）」，音标用「JetBrains Mono」，加载失败回退系统字体。
- 卡面槽位：按 343×436 原型制作；官方工程需兼容小档 343×300、中档 370×442、大档 398×481。
- 卡面布局：题干区占据余高并垂直居中，四个选项（高 47px）贴在 Widget 下部，对应手机屏幕中下方拇指区，方便单手点击。
- 落地页参考尺寸：375×812。
- 原型演示参数：在 `prototype/index.html` 后加 `?demo=1` 可固定顺序，`?demo=feedback`、`?demo=wrong`、`?demo=summary` 分别直达对应状态，用于截图和验收。
- 素材来源：底图由 AI 生成，仅用于本卡；字体来自公开 CDN。

## 待办（搬进官方工程）

- [ ] 实名抖音号就绪后 `interest-card-cli create --blank` 建官方工程并 `pull` 到 `official/`
- [ ] 按 `douyin-interest-card-generate` 规范改写 `opencard/src/` 卡面 + `src/` 落地页
- [ ] 素材 `transfer-file` 转存；配置 `feed/feed-card.json`（标题「一词一会」、Button「查看词表」、背景图 `CardBackgroundUrl` + `PrimaryColor`、`BgMusicUrl`）
- [ ] `push` → `verify --full` → 浏览器三图截图验收 → 审美评分
- [ ] `cover` 生成 1080×1920 封面
- [ ] `publish config` 补名称 / 简介 / 图标 / 搜索别名 / 搜索标签
- [ ] `precheck` → `publish submit` → 浏览器确认发布 → 审核通过