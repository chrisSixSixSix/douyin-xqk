<div align="center">

# 🎴 抖音兴趣卡 · douyin-xqk

**把一个小互动，做成一张能玩、能发的抖音兴趣卡。**

高保真交互原型 · 两级分类卡片库 · 从本地原型到提审上线的完整指南

🃏 挑一张卡 → 🧩 在浏览器里玩原型 → 📦 生成官方工程 → 🚀 提审上线

[卡片画廊](#cards) · [快速开始](#quick-start) · [卡片详情](#cards-detail) · [发布到抖音](#publish) · [分类体系](#categories) · [新建卡片](#new-card) · [路线图](#roadmap)

![License](https://img.shields.io/badge/License-MIT-16a34a?style=flat-square)
![Node](https://img.shields.io/badge/Node.js-%E2%89%A5%2022-339933?style=flat-square)
![Cards](https://img.shields.io/badge/Cards-4-f59e0b?style=flat-square)
![Categories](https://img.shields.io/badge/Categories-8%20%C3%97%2039-7c3aed?style=flat-square)
![Dependencies](https://img.shields.io/badge/Dependencies-0-0ea5e9?style=flat-square)

⭐ *如果它帮你发出了第一张兴趣卡，点个 Star 支持一下。*

</div>

<a id="cards"></a>

## 🃏 卡片画廊

<table width="100%">
<tr>
<td width="50%" align="center">
<b>01-</b> <strong>今日运势签</strong><br>
<sub>娱乐 · 抽签 · 纯娱乐向</sub><br><br>
<a href="#today-fortune-stick"><img src="assets/readme/today-fortune-stick.gif" alt="今日运势签：点击签筒摇出今日签，落地页同步展示完整解签" width="100%"></a><br>
<b>点签筒摇签 · 12 支签 / 三档签等 · 落地页解签</b>
</td>
<td width="50%" align="center">
<b>02-</b> <strong>一词一会</strong><br>
<sub>学习 · 语言学习 · 高频词四选一</sub><br><br>
<a href="#word-quiz"><img src="assets/readme/word-quiz.gif" alt="一词一会：看英文单词选中文释义，答错标红并带出例句，答对亮起青绿" width="100%"></a><br>
<b>看词选义 · 即时对错反馈 · 落地页今日词表</b>
</td>
</tr>
<tr>
<td width="50%" align="center">
<b>03-</b> <strong>每日一句日语</strong><br>
<sub>学习 · 语言学习 · 听音选义</sub><br><br>
<a href="#jp-daily-phrase"><img src="assets/readme/jp-daily-phrase.gif" alt="每日一句日语：听日语日常用语发音，从四个中文选项里选出正确意思" width="100%"></a><br>
<b>听音选义 · 即时对错反馈 · 落地页今日句表</b>
</td>
<td width="50%" align="center">
<b>04-</b> <strong>软糖花园</strong><br>
<sub>游戏 · 休闲 · 可爱三消</sub><br><br>
<a href="#gummy-garden"><img src="assets/readme/gummy-garden.gif" alt="软糖花园：点两颗相邻软糖交换，三颗同款消除得分，12 步挑战 600 分并评定六档软糖段位" width="100%"></a><br>
<b>点选交换 · 连消得分 · 六档软糖段位</b>
</td>
</tr>
</table>

全部卡片可在本地画廊查看：用浏览器打开 `site/index.html`，支持按一级分类筛选。

<a id="stages"></a>

## 🧭 一张卡片，两个阶段

抖音兴趣卡是展示在抖音推荐流、搜索和侧边栏中的互动卡片，由**卡面（Feed 卡片）**和**落地页**组成。仓库内容分两部分：**卡片库**按两级分类收录原型、预览、素材、元数据与说明；**发布支持**提供把原型做成官方工程并提审上线的教程、开发约束和检查脚本。

**同一个玩法，两份交付物**：原型在浏览器里验证玩法、展示作品；官方工程负责校验、截图验收和提审上线。两套形态遵守同一套交互红线，区别在于运行环境和素材方式。

<table>
<thead>
<tr>
<th align="center" valign="middle"></th>
<th align="center" valign="middle"><div align="center">🧩 原型 · Prototype</div></th>
<th align="center" valign="middle"><div align="center">📦 官方工程 · Official</div></th>
</tr>
</thead>
<tbody>
<tr>
<td align="center" valign="middle"><strong>定位</strong></td>
<td align="left" valign="middle">浏览器直接打开的高保真交互原型：验证玩法、展示作品、收集反馈。</td>
<td align="left" valign="middle">创建在抖音创作者中心的正式工程：校验、三图验收、做封面、提审上线。</td>
</tr>
<tr>
<td align="center" valign="middle"><strong>位置</strong></td>
<td align="left" valign="middle"><code>cards/&lt;slug&gt;/prototype/index.html</code> + <code>assets/</code></td>
<td align="left" valign="middle"><code>cards/&lt;slug&gt;/official/</code>，由 <code>interest-card-cli pull</code> 拉取</td>
</tr>
<tr>
<td align="center" valign="middle"><strong>组成</strong></td>
<td align="left" valign="middle">左侧 343×436 卡面 + 右侧 375×812 落地页，两屏并排演示。</td>
<td align="left" valign="middle"><code>opencard/src/</code> 卡面 + <code>src/</code> 落地页 + <code>feed/feed-card.json</code> + <code>config/card-routing.json</code></td>
</tr>
<tr>
<td align="center" valign="middle"><strong>交互</strong></td>
<td align="left" valign="middle">只用点击；卡面只有一个落地页入口。</td>
<td align="left" valign="middle">同一套红线：只允许 <code>onClick</code> / <code>onTap</code>，禁止长按、滑动、滚动、拖拽。</td>
</tr>
<tr>
<td align="center" valign="middle"><strong>素材</strong></td>
<td align="left" valign="middle">放在 <code>prototype/assets/</code>，本地相对路径引用，不请求外网资源。</td>
<td align="left" valign="middle">先用 <code>interest-card-cli transfer-file</code> 转存为官方地址，单文件 ≤ 10 MiB。</td>
</tr>
<tr>
<td align="center" valign="middle"><strong>产出</strong></td>
<td align="left" valign="middle">可交互原型、<code>preview/</code> 效果截图、README 演示动图、<code>card.json</code> 元数据。</td>
<td align="left" valign="middle">通过 <code>verify --full</code> 的工程、1080×1920 封面、上线后的抖音作品链接。</td>
</tr>
</tbody>
</table>

**原型 HTML 不能直接上传。** 抖音不支持上传 HTML 或 H5 链接，官方工程内也不能使用 iframe 或 web-view。两个阶段之间用 [`docs/发布教程.md`](docs/发布教程.md) 衔接：建官方工程 → 搬入卡面与落地页 → 校验 → 截图验收 → 封面 → 填资料 → 提审。`node tools/publish-doctor.mjs <slug>` 会把每一步的现成命令打印出来。

当前四张卡都停留在 **原型** 阶段，`official/` 待账号完成实名认证后创建。

<a id="quick-start"></a>

## 🚀 快速开始

需要 **Node.js ≥ 22**。仓库脚本零依赖，不需要 `npm install`。

### Step 1：克隆并生成画廊

```bash
git clone https://github.com/chrisSixSixSix/douyin-xqk.git
cd douyin-xqk

# 生成卡片索引 cards/catalog.json 与画廊 site/index.html
node tools/build-gallery.mjs

# 检查发布环境（Node、interest-card-cli、登录态、卡片数量）
node tools/publish-doctor.mjs

# 查看某张卡的发布清单与命令
node tools/publish-doctor.mjs today-fortune-stick
```

画廊不需要构建服务器，直接用浏览器打开 `site/index.html` 即可。

### Step 2：在浏览器里玩原型

- 单卡原型：[今日运势签](cards/today-fortune-stick/prototype/index.html)、[一词一会](cards/word-quiz/prototype/index.html)、[每日一句日语](cards/jp-daily-phrase/prototype/index.html)、[软糖花园](cards/gummy-garden/prototype/index.html)。
- 演示参数：「一词一会」「每日一句日语」支持 `?demo=1` 固定顺序，`?demo=feedback`、`?demo=wrong`、`?demo=summary` 直达对应状态；「软糖花园」支持 `?seed=20261228` 用可复现随机数开局。方便截图和验收。
- 原型约定：左侧卡面 343×436（含宿主标题栏与底部按钮），右侧落地页 375×812；只做点击交互，不请求外网资源。

### Step 3：挑一条路线发布

网页版 AI 工坊、CLI 自己做卡，或者把仓库里现成的卡发到自己的账号——三种方式的对比和完整命令见 [发布到抖音](#publish)。

`package.json` 提供等价命令：

| 命令 | 等价于 |
| --- | --- |
| `npm run new -- <slug> "<中文名>" --category fun/lucky` | `node tools/new-card.mjs ...` |
| `npm run gallery` | `node tools/build-gallery.mjs` |
| `npm run doctor -- [slug]` | `node tools/publish-doctor.mjs [slug]` |

<a id="cards-detail"></a>

## 🎨 已收录卡片

| 卡片 | 分类 | 状态 | 一句话玩法 |
| --- | --- | --- | --- |
| [今日运势签](#today-fortune-stick) | 娱乐 `fun` / 抽签 `draw` | `prototype` | 点签筒摇出今日签，落地页看签诗、宜忌、幸运色和幸运数字 |
| [一词一会](#word-quiz) | 学习 `study` / 语言学习 `language` | `prototype` | 看英文选中文释义，即时判定对错，10 题一组结算 |
| [每日一句日语](#jp-daily-phrase) | 学习 `study` / 语言学习 `language` | `prototype` | 听日语日常用语发音选中文意思，四选一即时判定，10 句一组结算 |
| [软糖花园](#gummy-garden) | 游戏 `game` / 休闲 `casual` | `prototype` | 点两颗相邻软糖交换三连消除，12 步挑战 600 分，结算评定青铜到王者六档段位 |

每张卡的目录结构一致：

- `prototype/index.html`：高保真可交互原型，浏览器直接打开
- `preview/`：效果截图，画廊取文件名排序第一张作为封面
- `assets-src/`：素材原图
- `card.json`：元数据
- `README.md`：玩法、设计要点、待办
- `official/`：待建，`interest-card-cli pull` 下来的官方工程

---

<a id="today-fortune-stick"></a>

### 01 · 今日运势签

> 轻点签筒，摇出今天的小确幸 · 纯娱乐，图个好心情

12 支签、三档签等（上上签 / 上签 / 中上签）。卡面点一下签筒就能摇签，落地页展开完整解签，纯娱乐向。

- **玩法**：卡面点击签筒 → 签筒晃动、签条跳动 → 摇出今日签，展示签等、四字签题、两句签诗和宜忌速览；点「展开解签 →」进入落地页，看完整四句竖排签诗、解签、今日宜忌、幸运色与幸运数字，还能「再抽一支」。
- **设计**：墨黑 `#1A100D` × 朱砂 `#C8482F` × 鎏金 `#D8B15A` × 宣纸 `#F6EDDB`；标题马善政毛笔楷书，正文思源宋体；卡面 343×436，落地页参考 375×812。
- **合规**：纯娱乐口径，不宣称预测 / 占卜 / 改运；落地页带「本签文仅供娱乐参考」声明。
- **信息**：slug `today-fortune-stick` · 版本 `0.1.0` · 标签：抽签、运势、每日一签、国风、娱乐

| 初始态 | 抽签结果 |
|:---:|:---:|
| <a href="cards/today-fortune-stick/preview/01-初始态.png"><img src="cards/today-fortune-stick/preview/01-初始态.png" alt="今日运势签初始态：卡面签筒待摇，落地页展示第 01 签喜从天降" width="360"></a> | <a href="cards/today-fortune-stick/preview/02-抽签结果.png"><img src="cards/today-fortune-stick/preview/02-抽签结果.png" alt="今日运势签抽签结果：卡面与落地页同步展示上签顺风顺水" width="360"></a> |
| 签筒待摇 · 落地页展示第 01 签 | 摇出上签「顺风顺水」· 两屏同步 |

**文件**：[可交互原型](cards/today-fortune-stick/prototype/index.html) · [卡片说明](cards/today-fortune-stick/README.md) · [元数据](cards/today-fortune-stick/card.json) · [预览截图](cards/today-fortune-stick/preview/)

---

<a id="word-quiz"></a>

### 02 · 一词一会

> 看英文，选中文释义 · 十个高频词，点一点就能记

10 个高频词，看英文选中文释义（A / B / C / D 四选一），即时反馈对错与例句，10 题一组结算；落地页可看完整词表、音标、例句和记忆提示。

- **玩法**：卡面给出英文单词、音标和词性，A / B / C / D 四个中文释义点一下立即判定：答对亮青绿并更新连对，答错标红并高亮正确答案、同时带出例句；点「下一题 →」继续，10 题一组自动结算（得分 / 正确率 / 最高连对 / 答错词数），可「再来一组」。
- **落地页**：今日词表收齐本组 10 个单词，显示本组进度、正确数与连对数；点任意词条看音标、释义、例句和记忆提示，答过的词标记「已掌握 / 需复习」。
- **设计**：墨蓝 `#0B1420` × 暖金 `#F2C879` × 青绿 `#72D6C2`（答对）× 珊瑚红 `#F07A63`（答错）× 米纸 `#F3E9D7`；英文 Playfair Display、中文思源宋体、音标 JetBrains Mono；四个选项（高 47px）贴在下部拇指区。
- **合规**：兴趣学习 / 语言学习口径，不涉及 K12 学科培训、提分或招生；落地页带「词义为常见词典释义，仅供学习参考」声明。
- **信息**：slug `word-quiz` · 版本 `0.1.0` · 标签：英语、单词、四选一、语言学习、每日打卡

| 初始态 | 答对反馈 |
|:---:|:---:|
| <a href="cards/word-quiz/preview/01-初始态.png"><img src="cards/word-quiz/preview/01-初始态.png" alt="一词一会初始态：看英文单词 cautious 选中文释义，落地页展示今日词表" width="360"></a> | <a href="cards/word-quiz/preview/02-答对反馈.png"><img src="cards/word-quiz/preview/02-答对反馈.png" alt="一词一会答对反馈：选项亮起青绿，连对 1，带出例句" width="360"></a> |
| 第 1 题 · 看英文选中文释义 | 选项亮青绿 · 连对 1 · 带出例句 |

| 答错提示 | 本组完成 |
|:---:|:---:|
| <a href="cards/word-quiz/preview/03-答错提示.png"><img src="cards/word-quiz/preview/03-答错提示.png" alt="一词一会答错提示：错选标红，高亮正确答案 D，并带出例句" width="360"></a> | <a href="cards/word-quiz/preview/04-本组完成.png"><img src="cards/word-quiz/preview/04-本组完成.png" alt="一词一会本组完成：得分 8 / 10，正确率 80%，最高连对 ×3，答错 2 词" width="360"></a> |
| 标红错选 · 高亮正确答案 D | 本组得分 8 / 10 · 正确率 80% |

**文件**：[可交互原型](cards/word-quiz/prototype/index.html) · [卡片说明](cards/word-quiz/README.md) · [元数据](cards/word-quiz/card.json) · [预览截图](cards/word-quiz/preview/)

---

<a id="jp-daily-phrase"></a>

### 03 · 每日一句日语

> 听发音，选中文意思 · 十句日常用语，听一听就会用

10 句常见日语日常用语，听发音后从 A / B / C / D 四个中文意思里选出正确答案，即时反馈对错与用法场景，10 题一组结算；落地页可回听每句发音、看假名读音和罗马音。

- **玩法**：卡面给出日语短句和「听发音」按钮（本地 mp3，播放时音浪条跳动），A / B / C / D 四个中文意思点一下立即判定：答对亮青绿并更新连对，答错标红并高亮正确答案、同时说明使用场景；点「下一题 →」继续（切题自动播放新一句），10 题一组自动结算（得分 / 正确率 / 最高连对 / 答错句数），可「再来一组」。
- **落地页**：今日句表收齐本组 10 句，显示本组进度、正确数与连对数；点任意句子切到详情卡，看假名读音、罗马音、中文释义和用法提示，点红色喇叭反复听发音；答过的句子标记「已掌握 / 需复习」。
- **设计**：靛蓝 `#07101C` × 朱红 `#D6533A` × 淡金 `#E9C98F` × 米纸 `#F3EBDC`，答对青绿 `#72D6C2`、答错珊瑚红 `#F07A63`；日文 Noto Serif JP、中文思源宋体、罗马音 JetBrains Mono；日文句子按字数分三档字号，四个选项（高 45px）贴在下部拇指区。
- **语音**：10 段 mp3（`prototype/assets/audio/01–10.mp3`），edge-tts 微软神经网络语音 `ja-JP-NanamiNeural` 合成，每段约 1.7–2.2 秒。
- **合规**：兴趣学习 / 语言学习口径，不涉及 K12 学科培训、提分或招生；落地页带「读音与释义为常见生活用语整理，仅供学习参考」声明。
- **信息**：slug `jp-daily-phrase` · 版本 `0.1.0` · 标签：日语、日常口语、听音选义、四选一、语言学习

| 初始态 | 答对反馈 |
|:---:|:---:|
| <a href="cards/jp-daily-phrase/preview/01-初始态.png"><img src="cards/jp-daily-phrase/preview/01-初始态.png" alt="每日一句日语初始态：听发音选中文意思，四个中文选项，落地页展示今日句表" width="360"></a> | <a href="cards/jp-daily-phrase/preview/02-答对反馈.png"><img src="cards/jp-daily-phrase/preview/02-答对反馈.png" alt="每日一句日语答对反馈：选项亮起青绿，连对 1，附用法提示" width="360"></a> |
| 第 1 题 · 听发音选中文意思 | 选项亮青绿 · 连对 1 · 附用法提示 |

| 答错提示 | 本组完成 |
|:---:|:---:|
| <a href="cards/jp-daily-phrase/preview/03-答错提示.png"><img src="cards/jp-daily-phrase/preview/03-答错提示.png" alt="每日一句日语答错提示：错选标红，高亮正确答案 D，并说明使用场景" width="360"></a> | <a href="cards/jp-daily-phrase/preview/04-本组完成.png"><img src="cards/jp-daily-phrase/preview/04-本组完成.png" alt="每日一句日语本组完成：得分 8 / 10，正确率 80%，最高连对 ×3，答错 2 句" width="360"></a> |
| 标红错选 · 高亮正确答案 D | 本组得分 8 / 10 · 正确率 80% |

**文件**：[可交互原型](cards/jp-daily-phrase/prototype/index.html) · [卡片说明](cards/jp-daily-phrase/README.md) · [元数据](cards/jp-daily-phrase/card.json) · [预览截图](cards/jp-daily-phrase/preview/)

---

<a id="gummy-garden"></a>

### 04 · 软糖花园

> 点两颗相邻软糖交换，三个同款就消掉 · 12 步挑战 600 分 · 六档软糖段位

可爱风三消小游戏。卡面是 6×6 软糖棋盘，点两颗相邻软糖交换，凑成三连消除；12 步内挑战 600 分，结算按得分评定青铜到王者的六档软糖段位并记录最佳成绩；落地页是 7×7 不限步数的悠闲花园和五位软糖伙伴。

- **玩法**：卡面点一颗软糖、再点相邻一颗交换，横向或纵向凑成 3 个同款才消除；换不成不扣步数，软糖会晃一晃弹回去。每次有效交换扣 1 步，共 12 步，三连 60 分、四连 120 分、五连及以上 220 分，连锁消除按第 n 次 ×n 累加，600 / 1000 / 1400 分点亮 1 / 2 / 3 颗星；步数用完后结算，可「再玩一局」。
- **段位与纪录**：青铜 0 / 白银 300 / 黄金 600 / 铂金 900 / 钻石 1200 / 王者 1500 分，每 300 分一档；结算展示段位徽章、六档段位阶梯、当前段进度条与距下一段差值，本地保存最佳成绩，刷新纪录提示「新纪录！」，跨段刷新提示「升段啦！」。
- **落地页**：7×7 不限步数的悠闲花园，显示得分、最高连消、已消软糖；点五位花园伙伴（草莓糖糖、柠檬噗噗、薄荷凉凉、蓝莓啵啵、蜜桃软软）查看悄悄话，底部「重新开始」重置棋盘。
- **设计**：奶油白 `#FFFBF4` × 糖霜粉 `#FF9DB9` / `#E2557F` × 薄荷绿 `#DFF3E8` × 莓果紫 `#6A3B52` × 星星黄 `#FFCE5C`；标题与品牌用站酷快乐体，数字用 Baloo 2，正文用 Noto Sans SC；5 颗软糖与园丁小兔为透明底 3D 黏土软糖风贴纸；卡面棋子 47×47、落地页棋子 45×45，棋盘位于 Widget 中下部。
- **合规**：纯休闲计分玩法，没有押注、筹码、交易、兑换；落地页带「内容仅供娱乐参考」声明。
- **信息**：slug `gummy-garden` · 版本 `0.1.0` · 标签：三消、休闲、可爱、软糖、小游戏

| 初始态 | 选中软糖 |
|:---:|:---:|
| <a href="cards/gummy-garden/preview/01-初始态.png"><img src="cards/gummy-garden/preview/01-初始态.png" alt="软糖花园初始态：卡面 6×6 软糖棋盘，剩余 12 步，目标 600 分，落地页 7×7 悠闲花园" width="360"></a> | <a href="cards/gummy-garden/preview/02-选中态.png"><img src="cards/gummy-garden/preview/02-选中态.png" alt="软糖花园选中态：卡面一颗蓝莓软糖被粉色圆环选中高亮" width="360"></a> |
| 6×6 棋盘 · 12 步挑战 600 分 | 选中高亮 · 再点相邻软糖交换 |

| 消除得分 | 过关结算 |
|:---:|:---:|
| <a href="cards/gummy-garden/preview/03-消除得分.png"><img src="cards/gummy-garden/preview/03-消除得分.png" alt="软糖花园消除得分：三颗草莓软糖消除，飘出 +60，剩余 11 步，得分 60" width="360"></a> | <a href="cards/gummy-garden/preview/04-过关结算.png"><img src="cards/gummy-garden/preview/04-过关结算.png" alt="软糖花园过关结算：王者段位徽章、六档段位阶梯、三颗星、1620 分、最高连消 ×3 与新纪录提示，可再玩一局或去花园逛逛" width="360"></a> |
| 三连消除 · 飘分 +60 · 剩 11 步 | 过关结算 · 王者段位 · 三星 · 1620 分 |

**文件**：[可交互原型](cards/gummy-garden/prototype/index.html) · [卡片说明](cards/gummy-garden/README.md) · [元数据](cards/gummy-garden/card.json) · [预览截图](cards/gummy-garden/preview/)

<a id="structure"></a>

## 📁 目录结构

```text
douyin-xqk/
├─ categories.json              两级分类定义（id、中文名、说明、受限类目）
├─ cards/                       卡片库，一张卡一个目录
│  ├─ catalog.json              自动生成：分类统计、状态统计、卡片列表
│  ├─ today-fortune-stick/      今日运势签
│  │  ├─ card.json              元数据
│  │  ├─ README.md              玩法、设计要点、待办
│  │  ├─ prototype/             原型（index.html + assets/）
│  │  ├─ preview/               效果截图
│  │  ├─ assets-src/            素材原图
│  │  └─ official/              官方工程（待建）
│  ├─ word-quiz/                一词一会（结构同上）
│  ├─ jp-daily-phrase/          每日一句日语（结构同上，另含 assets/audio/ 发音 mp3）
│  ├─ gummy-garden/             软糖花园（结构同上，6×6 / 7×7 三消小游戏原型）
├─ assets/readme/               README 演示动图（卡片交互 GIF）
├─ templates/card-template/     新卡模板
├─ tools/
│  ├─ new-card.mjs              新建卡片
│  ├─ build-gallery.mjs         生成 catalog.json 和画廊
│  └─ publish-doctor.mjs        环境检查、单卡发布清单
├─ docs/
│  ├─ 发布教程.md               从实名到上线的完整流程
│  ├─ 开发规范.md               卡面、落地页、素材规则
│  ├─ 分类说明.md               分类选取与维护规则
│  └─ 常见问题.md               实名、登录、报错、审核
├─ site/index.html              作品集画廊（自动生成）
├─ package.json                 npm scripts：new / gallery / doctor
├─ .gitignore
├─ LICENSE                      MIT
└─ README.md
```

<a id="publish"></a>

## 📤 发布到抖音

原型 HTML 不能直接上传。抖音不支持上传 HTML 或 H5 链接，官方工程内也不能使用 iframe 或 web-view。发布必须通过创作者中心网页版或官方 `interest-card-cli` 完成。

### 三条路线

| 方式 | 适用场景 | 说明 |
| --- | --- | --- |
| 网页版 AI 工坊 | 不想写代码，先试水 | 在创作者中心描述玩法，平台生成并提交审核 |
| CLI 自己做卡 | 批量制作、需要版本管理 | 在 `cards/<slug>/official/` 创建官方工程并发布 |
| 拿来就发（路线 C） | 不是作者，想把仓库里现成的卡发到自己账号 | 用自己的账号创建工程，把卡片内容搬入后提审 |

### 发布流程

```mermaid
flowchart LR
    A[创建官方工程] --> B[写入卡面与落地页]
    B --> C[push 与 verify]
    C --> D[三图截图验收]
    D --> E[封面与基础资料]
    E --> F[precheck 与 publish submit]
    F --> G[审核上线]
```

### CLI 方式步骤

1. 抖音账号年满 18 岁并完成实名认证。未实名时 `create --blank` 会返回 `CARD_CREATE_NOT_ALLOWED`。
2. 安装 `interest-card-cli`（≥ 0.1.24），执行 `interest-card-cli login --platform creator --json`，在浏览器中打开授权链接并确认。
3. `interest-card-cli create --blank --json`，记录返回的 `projectId`。
4. `interest-card-cli pull <projectId> ./cards/<slug>/official --json`，进入目录后执行 `interest-card-cli rename --name "<中文名>" --json`。
5. 按 [`docs/开发规范.md`](docs/开发规范.md) 编写 `opencard/src/`（卡面）和 `src/`（落地页），配置 `feed/feed-card.json`，并在 `config/card-routing.json` 顶层补 `"cardType": "post"`。
6. 执行 `push`、`verify --full`，再用 `browser` 拍摄整卡、卡面、落地页三张截图，人工检查并完成 7 项审美评分。
7. 使用 `cover` 生成 1080×1920 封面。首次发布后封面锁定。
8. 使用 `publish config` 填写名称、简介、图标、搜索别名和搜索标签，并回读确认非空。
9. 依次执行 `precheck`、`publish check`、`publish submit`。首次提交会返回确认链接，需要在浏览器点一次「确认发布」；之后用 `review status` 查看审核，用 `data metrics` 查看数据。

完整流程、报错对照和官方资料见 [`docs/发布教程.md`](docs/发布教程.md)。每一步的具体命令可以用 `node tools/publish-doctor.mjs <slug>` 打印。

<a id="categories"></a>

## 🗂 分类体系

每张卡片必须声明一个一级分类和一个二级分类，值使用根目录 [`categories.json`](categories.json) 中的 id。选类和加类规则见 [`docs/分类说明.md`](docs/分类说明.md)。

| 一级分类 | id | 二级分类 |
| --- | --- | --- |
| 娱乐 | `fun` | `draw` 抽签、`tarot` 塔罗星座、`answer` 答案之书、`fun-quiz` 趣味测试、`lucky` 好运锦鲤 |
| 游戏 | `game` | `casual` 休闲、`puzzle` 解谜、`reaction` 反应挑战、`strategy` 策略经营、`card-battle` 卡牌对战、`simulation` 模拟养成 |
| 学习 | `study` | `language` 语言学习、`knowledge` 百科知识、`memory` 记忆训练、`logic` 思维逻辑、`skill` 技能入门 |
| 测评 | `test` | `personality` 性格测评、`aesthetic` 审美眼力、`ability` 能力自测、`mood` 状态心情 |
| 工具 | `tool` | `decision` 决策小工具、`generator` 随机生成、`convert` 计算换算、`checklist` 清单规划 |
| 生活 | `life` | `food` 美食、`outfit` 穿搭、`home` 家居、`travel` 旅行、`habit` 习惯打卡 |
| 文化 | `culture` | `poetry` 诗词、`history` 历史、`folk` 民俗节气、`art` 书画艺术、`music-film` 音乐影视、`craft` 非遗手艺 |
| 互动 | `interactive` | `story` 剧情选择、`roleplay` 角色互动、`scene` 场景模拟、`riddle` 脑洞问答 |

`card.json` 中的写法：

```json
"category": "fun",
"subcategory": "draw"
```

建卡命令中可写 `--category fun/draw`，也可写中文 `--category "娱乐/抽签"`。未知分类会报错并列出可选分类。

<a id="new-card"></a>

## 🆕 新建卡片

```bash
# 创建目录、写入分类并刷新画廊
node tools/new-card.mjs lucky-color "今日幸运色" --category fun/lucky

# 编写原型后刷新画廊与索引
node tools/build-gallery.mjs

# 查看该卡的发布清单
node tools/publish-doctor.mjs lucky-color
```

原型约定：

- 两屏对照：左侧卡面 343×436（包含宿主标题栏和底部按钮），右侧落地页 375×812。
- 只使用点击交互，不使用滑动、长按、拖拽或滚动。卡面只有一个落地页入口。
- 素材放在 `prototype/assets/`，使用相对路径引用，不请求外网资源。
- 页面底部保留参考声明：娱乐类写「仅供娱乐参考」，学习类写「仅供学习参考」。抽签、测评类内容不出现「预测」「改运」等表述。

<a id="card-json"></a>

## 📇 card.json 字段

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `slug` | string | 与目录名一致的小写英文 id |
| `name` | string | 卡片中文名，1–20 字，同时用作抖音列表名 |
| `category` | string | 一级分类 id |
| `subcategory` | string | 二级分类 id |
| `tags` | string[] | 标签，画廊展示用 |
| `description` | string | 一句话玩法简介 |
| `status` | string | `prototype` / `building` / `verifying` / `in_review` / `published` / `archived` |
| `version` | string | 卡片版本号 |
| `createdAt` / `updatedAt` | string | `YYYY-MM-DD` |
| `prototype` | string | 原型相对路径，默认 `prototype/index.html` |
| `officialProject` | string \| null | 官方工程信息，`pull` 后填写 |
| `douyin.projectId` | string \| null | `create --blank` 返回的工程 id |
| `douyin.workId` | string \| null | 上线后的抖音作品 id |
| `douyin.url` | string \| null | 抖音作品链接 |
| `douyin.publishedAt` | string \| null | 上线日期 |
| `disclaimer` | string | 娱乐 / 学习声明 |
| `license` | string | 默认 `MIT` |

状态含义：

| 状态 | 含义 |
| --- | --- |
| `prototype` | 只有本地原型 |
| `building` | 已建官方工程，正在迁移代码和素材 |
| `verifying` | 已通过 `verify` 和截图验收，正在制作封面和资料 |
| `in_review` | 已提交审核 |
| `published` | 已上线，`douyin` 字段已填写 |
| `archived` | 归档或下架 |

<a id="constraints"></a>

## 🧱 开发约束

完整说明见 [`docs/开发规范.md`](docs/开发规范.md)。以下是官方工程侧的硬性要求：

- 新建卡片按个人页作品制作：`config/card-routing.json` 顶层为 `"cardType": "post"`；卡面槽位为小 343×300、中 370×442、大 398×481，根节点 100% 宽高、12px 圆角，只使用一个底板加 9:16 背景图。
- 只允许点击事件（`onClick` / `onTap`），禁止长按、滑动、滚动、`Swiper`、`Slider`、`touch`、`drag`。内容需在一屏内展示。
- 卡面有且仅有一个落地页入口（`navigateToMiniProgram`），禁止 `openSchema`、`ChannelVideo`、`navigateToVideoView`。落地页不能有底部 `tabBar`。
- 宿主已提供标题和底部按钮，卡面内不要重复。
- 不使用 WebView、iframe，不请求外站接口，不在代码中写第三方 URL。
- 图片、音频、视频、字体先用 `interest-card-cli transfer-file <file> --json` 转存，单文件不超过 10 MiB。同账号每 60 秒最多 48 次，相邻请求至少间隔 1.25 秒。
- 背景图先准备 16:9 横图，再用 `interest-card-cli asset card-background <inputImage>` 生成 9:16 并获取 `PrimaryColor`。
- `BgMusicUrl` 必填，必须是可访问的 https 地址，并配置 `BgmConfig`（`auto_play`、`landing_behavior`、`bgm_ducking_volume`）。
- `feed/feed-card.json` 使用 `TemplateType=5`、`TemplateStyleType=6`、`DataFetchMode="dynamic"`。`RecommendReasonPrefix` 与 `RecommendReasonSuffix` 拼接后 4–10 字，`Button` 4–6 字，`PageURL` 用 `capability share-link` 生成。不允许出现 Schema 之外的字段。
- 不修改 `scripts/` 下的打包、启动、校验脚本，不修改 `.dycard/`，不运行 `pnpm install` 或 `pnpm verify`。
- `rename` 只改创作者中心列表名。卡片顶部标题在 `feed/feed-card.json`，`PlanName` 需同步修改。
- 截图验收命令：`browser open --shot card`、`browser shot --area face --name face`、`browser open --page landing --shot landing`，并执行 `browser read console --level error` 确认无报错。审美评审 7 项：主视觉、主题氛围、背景利用、层次与质感、文字处理、交互反馈、记忆点。

<a id="content-limits"></a>

## 🚫 内容限制

抖音兴趣卡禁止以下受限类目：金融、公益、医疗、号卡、K12 教育、社交、东方玄学、军事、新闻时政、法律、棋牌赌博、负面内容、广告营销、三方引流。同义、变体和包装后的形式同样拦截。

- 东方玄学：算命、占卜、看相、风水、改运禁止；塔罗牌、星座、抽签可以准入，但必须为纯娱乐口径，不宣称预测、占卜或改运。
- 答案之书类只作娱乐或灵感参考、不宣称预测时可以准入。
- 学习类只做兴趣学习和知识科普，不做 K12 学科培训、提分、招生。
- 游戏类只做纯策略或休闲玩法，不做押注、筹码、交易、兑换。
- 落地页需包含「仅供娱乐参考」声明，不提供站外导流，不留联系方式。

<a id="tools"></a>

## 🛠 工具脚本

| 脚本 | 用法 | 说明 |
| --- | --- | --- |
| `tools/new-card.mjs` | `node tools/new-card.mjs <slug> "<中文名>" --category fun/lucky` | 校验 slug 和两级分类，复制模板，替换占位符，刷新画廊 |
| `tools/build-gallery.mjs` | `node tools/build-gallery.mjs` | 读取 `categories.json` 和所有 `card.json`，生成 `cards/catalog.json` 与 `site/index.html` |
| `tools/publish-doctor.mjs` | `node tools/publish-doctor.mjs [--json \| <slug>]` | 不带参数时检查 Node、CLI 版本、登录态和卡片数量；带 slug 时输出该卡的发布清单 |

补充说明：

- `new-card.mjs` 的 `--category` 支持 id 和中文名；分类不存在时报错并列出可选项。
- `build-gallery.mjs` 遇到未知分类会输出 warning 并按「未分类」展示，不中断生成。
- `publish-doctor.mjs` 只读，不创建工程，也不修改账号状态。

<a id="roadmap"></a>

## ⭐ 路线图

**让每一张卡都能从原型一路走到上线。** 点个 Star 跟进下一次更新。

- [x] 两级分类体系（8 大类 / 39 小类）和分类筛选画廊
- [x] 发布教程、开发规范、分类说明、常见问题
- [x] 发布环境检查和单卡发布清单脚本
- [x] 第一张卡片「今日运势签」原型、预览图与演示动图
- [x] 第二张卡片「一词一会」原型、预览图与演示动图（学习 / 语言学习）
- [x] 第三张卡片「每日一句日语」原型、预览图与演示动图（学习 / 语言学习）
- [x] 第四张卡片「软糖花园」原型、预览图与演示动图（游戏 / 休闲）
- [ ] 🔥 完成实名后创建官方工程，补齐各卡片 `official/` 源码与封面
- [ ] 首张卡片上线抖音并回填作品链接
- [ ] 扩充卡片类型：测评、工具、生活、文化、互动
- [ ] 增强工具链：素材压缩检查、批量校验、发布前检查自动化
- [ ] 仓库公开

<a id="faq"></a>

## ❓ 常见问题

### Q1. 我有本地 HTML 原型，直接上传就能发吗？

不能。兴趣卡不是 H5 托管，官方工程里也不能用 iframe / web-view。必须把原型改写成官方 Taro 工程（卡面 + 落地页），走 CLI 或网页版 AI 工坊的校验和提审流程。

### Q2. 抽签、运势、塔罗能做吗？

可以。算命、占卜、看相、风水、改运禁止，但塔罗牌、星座、抽签可以准入，前提是纯娱乐口径：不宣称预测 / 占卜 / 改运，并带「仅供娱乐」声明。

### Q3. 没实名可以用 CLI 建卡吗？

不能。`interest-card-cli create --blank` 会返回 `CARD_CREATE_NOT_ALLOWED`。先在抖音 App 完成实名认证再试，不要换参数反复试。

### Q4. CLI 登录授权过期 / 提示先访问 AI 工坊？

重跑 `interest-card-cli login --platform creator --json`，在已登录创作者中心的浏览器里打开返回的链接点「确认授权」。首次登录前，先访问一次创作者中心的 AI 工坊页面。

### Q5. 新做一张卡怎么开始？

```bash
node tools/new-card.mjs <slug> "卡片中文名" --category fun/lucky
```

`--category` 填 `一级id/二级id`（也支持中文，如 `"娱乐/好运锦鲤"`），命令会从 `templates/card-template/` 复制骨架到 `cards/<slug>/` 并刷新画廊。

### Q6. `.dycard/` 是什么？能提交吗？

是 CLI `pull` 下来的工程与本地沙盒 / 账号的绑定信息，不要提交（`.gitignore` 已忽略），也不要手动修改。

更多问题见 [`docs/常见问题.md`](docs/常见问题.md)。

<a id="contributing"></a>

## 🤝 参与贡献

欢迎提交 Issue 和 PR。提交前请确认：

1. 新增卡片先按 [`docs/分类说明.md`](docs/分类说明.md) 选好分类，再用 `node tools/new-card.mjs` 创建。
2. slug 使用小写英文加连字符，中文名 1–20 字，一张卡一个目录。
3. `node tools/build-gallery.mjs` 输出无 warning；原型只用本地资源，无外链，无控制台报错，只使用点击交互；文案按卡片类型使用参考声明（娱乐类「仅供娱乐参考」，学习类「仅供学习参考」）。
4. 在 `preview/` 放好效果截图，在 `assets/readme/<slug>.gif` 补上演示动图，并在本 README 的卡片画廊与「已收录卡片」段落登记。
5. 不要提交 `.dycard/`、`.tmp/`、`node_modules/`、token、cookie 或本地配置文件，这些已写入 `.gitignore`。
6. 修改分类时先改 `categories.json`，同步更新 `docs/分类说明.md` 总览表，再运行 `build-gallery`。已有 id 不要修改。

<a id="license"></a>

## 📄 许可与声明

- 代码、文档和卡片原型使用 [MIT License](LICENSE)。
- 卡片图片素材为原创或 AI 生成，字体使用公开 CDN 上的马善政毛笔楷书、思源宋体、Playfair Display、JetBrains Mono、站酷快乐体与 Baloo 2，仅用于对应卡片。
- 兴趣卡为学习与娱乐内容，签文、测评、抽签结果等仅供参考，不构成预测、医疗、心理或任何专业建议。
- 「抖音」「兴趣卡」等名称归其权利人所有，本项目为个人开源作品集，与抖音官方无关。