<div align="center">

# 抖音兴趣卡 · 开源作品集

**douyin-xqk** —— 收录各类抖音兴趣卡，并帮任何人把看中的卡发到自己的抖音号

![License](https://img.shields.io/badge/License-MIT-c9a45e.svg)
![Node](https://img.shields.io/badge/Node.js-%E2%89%A5%2022-3c873a.svg?logo=node.js&logoColor=white)
![Cards](https://img.shields.io/badge/cards-growing-c8482f.svg)
![Categories](https://img.shields.io/badge/categories-8%20%C3%97%2039-d8b15a.svg)
![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)

[项目简介](#项目简介) · [卡片库](#卡片库) · [两级分类](#两级分类体系) · [目录结构](#目录结构) · [快速开始](#快速开始) · [发布到抖音](#发布到抖音) · [新建卡片](#新建一张卡) · [贡献指南](#参与贡献)

</div>

<p align="center">
  <img src="cards/today-fortune-stick/preview/01-初始态.png" alt="今日运势签：左侧为卡面，右侧为落地页" width="820" />
</p>

---

## 项目简介

**抖音兴趣卡**是植入抖音推荐流、搜索与侧边栏的 AI 生成互动卡片，由「**卡面**（Feed 卡片）」与「**落地页**」两部分组成，用户点一下就能玩。

本仓库围绕它做两件事：

| 定位 | 内容 |
| --- | --- |
| **① 兴趣卡库** | 按「一级 + 二级」两级分类收录各类兴趣卡：高保真可交互原型、预览图、素材原图、元数据与制作说明，像一座持续更新的卡片库 |
| **② 拿来就发** | 给出一条把看中的卡发到**你自己**抖音号的完整路线：发布教程、开发规范、逐条命令清单与环境体检脚本 |

> **当前状态**：`v0.1` 早期版本 · 已收录 **1** 张卡 · **8** 个一级分类 / **39** 个二级分类 · 发布链路文档与工具就绪，`official/` 官方工程源码待账号实名后补齐。

### 为什么做这个仓库

- **让兴趣卡能被复用**：一张卡做出来不该只停在本地原型，别人看了也能发；仓库把「卡本身」和「怎么发」放在一起。
- **让几十上百张卡有秩序**：统一的两级分类、统一的目录结构、统一的元数据，让卡片库可以长期扩展。
- **不自造发布工具**：发布链路严格对齐抖音官方 `interest-card-cli` 规范，仓库只负责整理卡片、教程与检查清单。

### 技术选型

| 层次 | 技术 |
| --- | --- |
| 卡片原型 | 原生 HTML + CSS + 原生 JavaScript（单文件、零依赖，浏览器直接打开） |
| 分类 / 索引 / 画廊 | `categories.json` + Node.js ESM 脚本（无第三方依赖） |
| 官方工程（发布） | 抖音兴趣卡官方模板 + `interest-card-cli`（≥ `0.1.24`） |
| 发布与验收 | `interest-card-cli`：`verify` / `browser` 截图 / `cover` 封面 / `precheck` / `publish submit` / `review` / `data metrics` |

---

## 目录

- [卡片库](#卡片库)
- [两级分类体系](#两级分类体系)
- [目录结构](#目录结构)
- [快速开始](#快速开始)
- [发布到抖音](#发布到抖音)
- [新建一张卡](#新建一张卡)
- [卡片元数据 card.json](#卡片元数据-cardjson)
- [卡片状态](#卡片状态)
- [开发规范速览](#开发规范速览)
- [内容合规红线](#内容合规红线)
- [工具脚本](#工具脚本)
- [Roadmap](#roadmap)
- [参与贡献](#参与贡献)
- [开源协议与免责声明](#开源协议与免责声明)

---

## 卡片库

> 在线画廊：`site/index.html`（浏览器打开，支持按一级分类筛选）。

| 预览 | 卡片 | 两级分类 | 状态 | 一句话玩法 |
| --- | --- | --- | --- | --- |
| <img src="cards/today-fortune-stick/preview/01-初始态.png" width="120" alt="今日运势签预览" /> | [今日运势签](cards/today-fortune-stick/) | 娱乐 `fun` / 抽签 `draw` | `prototype` | 轻点签筒摇出今日签：12 支签、三档签等；卡面快抽 + 落地页完整解签（签诗 / 宜忌 / 幸运色 / 幸运数字），纯娱乐向 |

**每张卡的目录都包含：**

- `prototype/index.html` — 高保真可交互原型，直接浏览器打开就能玩
- `preview/` — 效果截图（画廊封面取这里第一张）
- `assets-src/` — 素材原图
- `card.json` — 元数据（名称 / 两级分类 / 状态 / 标签 / 抖音发布信息）
- `README.md` — 玩法、设计要点与待办
- `official/` — （待建）`interest-card-cli pull` 下来的官方工程源码

---

## 两级分类体系

每张卡在 `card.json` 中必须且只能声明 **1 个一级分类 + 1 个二级分类**（写分类 `id`）。分类的权威定义在根目录 [`categories.json`](categories.json)，完整规则见 [`docs/分类说明.md`](docs/分类说明.md)。

| 一级分类 | 二级分类 | 大类定位 |
| --- | --- | --- |
| **娱乐** `fun` | `draw` 抽签 · `tarot` 塔罗星座 · `answer` 答案之书 · `fun-quiz` 趣味测试 · `lucky` 好运锦鲤 | 图个乐、随手玩一下 |
| **游戏** `game` | `casual` 休闲 · `puzzle` 解谜 · `reaction` 反应挑战 · `strategy` 策略经营 · `card-battle` 卡牌对战 · `simulation` 模拟养成 | 卡面点一点就能玩的小游戏 |
| **学习** `study` | `language` 语言学习 · `knowledge` 百科知识 · `memory` 记忆训练 · `logic` 思维逻辑 · `skill` 技能入门 | 轻量知识、兴趣学习 |
| **测评** `test` | `personality` 性格测评 · `aesthetic` 审美眼力 · `ability` 能力自测 · `mood` 状态心情 | 轻量自测、审美眼力 |
| **工具** `tool` | `decision` 决策小工具 · `generator` 随机生成 · `convert` 计算换算 · `checklist` 清单规划 | 好玩又实用的小工具 |
| **生活** `life` | `food` 美食 · `outfit` 穿搭 · `home` 家居 · `travel` 旅行 · `habit` 习惯打卡 | 吃穿住行的小灵感 |
| **文化** `culture` | `poetry` 诗词 · `history` 历史 · `folk` 民俗节气 · `art` 书画艺术 · `music-film` 音乐影视 · `craft` 非遗手艺 | 传统文化、艺术与文史 |
| **互动** `interactive` | `story` 剧情选择 · `roleplay` 角色互动 · `scene` 场景模拟 · `riddle` 脑洞问答 | 带剧情、角色、脑洞的体验 |

- 每个分类在 `categories.json` 里都带一句 `description`（边界、典型玩法、合规提示）。
- 卡片元数据写法：`"category": "fun"` + `"subcategory": "draw"`。
- 建卡命令写法：`--category fun/draw`（同样支持中文 `--category "娱乐/抽签"`，写错会报错并列出可选分类）。
- 画廊按一级分类筛选；`cards/catalog.json` 自动汇总 `byCategory` / `byStatus` 统计。

---

## 目录结构

```text
douyin-xqk/
├─ categories.json              # 两级分类总表（权威定义：id / 中文名 / 描述 / 受限类目）
├─ cards/                       # 卡库：一张卡一个文件夹
│  ├─ catalog.json              #   卡片索引（自动生成：分类统计、状态统计、全部卡片）
│  └─ today-fortune-stick/      #   第一张卡：今日运势签
│     ├─ card.json              #     元数据（名称 / 两级分类 / 状态 / 标签 / 抖音发布信息）
│     ├─ README.md              #     玩法、目录、设计要点、待办
│     ├─ prototype/             #     高保真可交互原型（index.html + assets/）
│     ├─ preview/               #     效果截图
│     ├─ assets-src/            #     素材原图
│     └─ official/              #     （待建）interest-card-cli pull 下来的官方工程
├─ templates/card-template/     # 新卡脚手架（card.json + README + 原型占位页）
├─ tools/
│  ├─ new-card.mjs              #   新建一张卡（校验两级分类 + 复制模板 + 刷新画廊）
│  ├─ build-gallery.mjs         #   扫描 cards/ → catalog.json + site/index.html
│  └─ publish-doctor.mjs        #   发布环境体检 / 单卡发布清单
├─ docs/
│  ├─ 发布教程.md               #   从实名到上线的全流程（三条路线）
│  ├─ 开发规范.md               #   卡面 / 落地页 / 素材 / 视觉 / 合规红线
│  ├─ 分类说明.md               #   两级分类怎么选、怎么加、合规边界
│  └─ 常见问题.md               #   实名、登录、报错、审核
├─ site/index.html              # 作品集画廊（自动生成，按一级分类筛选）
├─ package.json                 # npm scripts：new / gallery / doctor
├─ .gitignore                   # 忽略 .dycard/、.tmp/、node_modules、密钥等
├─ LICENSE                      # MIT
└─ README.md
```

---

## 快速开始

**环境要求**：Node.js ≥ 22，现代浏览器；无需安装任何 npm 依赖。

```bash
# 1. 获取仓库
git clone https://github.com/chrisSixSixSix/douyin-xqk.git
cd douyin-xqk

# 2. 浏览画廊：直接用浏览器打开 site/index.html
#    或运行命令重新生成
node tools/build-gallery.mjs

# 3. 环境体检（检查 Node / 兴趣卡 CLI / 登录态 / 卡库）
node tools/publish-doctor.mjs

# 4. 看某张卡的发布清单
node tools/publish-doctor.mjs today-fortune-stick
```

`package.json` 里的等价脚本：

| npm 命令 | 等价于 |
| --- | --- |
| `npm run new -- <slug> "<中文名>" --category fun/lucky` | `node tools/new-card.mjs ...` |
| `npm run gallery` | `node tools/build-gallery.mjs` |
| `npm run doctor -- [slug]` | `node tools/publish-doctor.mjs [slug]` |

---

## 发布到抖音

> **先记住**：原型 HTML 不是兴趣卡。抖音不支持直接上传 HTML / H5 链接，兴趣卡工程里也不能用 iframe / web-view；正式发布必须走抖音官方链路。

### 三条路线

| 路线 | 适合谁 | 怎么走 |
| --- | --- | --- |
| **A. 网页版 AI 工坊** | 试水、不写代码 | 创作者中心 → AI 工坊，用自然语言生成并提审 |
| **B. CLI + 本仓库（自己做卡）** | 想批量做卡、要版本管理与开源 | 在 `cards/<slug>/official/` 建官方工程并发布 |
| **C. 拿来就发（用仓库现成的卡）** | 不是作者，只想把看中的卡发到自己号 | 用自己的账号建工程，把卡搬进去后提审 |

### 发布流程

```mermaid
flowchart LR
    A[挑选卡片<br/>cards/slug] --> B[建官方工程<br/>创建 · 拉取]
    B --> C[搬入卡面与落地页<br/>opencard/src · src · feed]
    C --> D[校验与验收<br/>verify · 三图截图]
    D --> E[封面与资料<br/>cover · publish config]
    E --> F[提审上线<br/>precheck · submit · review]
```

### 路线 B 的 9 步

1. 抖音号 18+ 且完成**实名认证**（未实名 `create --blank` 会报 `CARD_CREATE_NOT_ALLOWED`）。
2. 安装 `interest-card-cli`（≥ `0.1.24`）并 `login --platform creator --json`，在已登录创作者中心的浏览器里点「确认授权」。
3. `interest-card-cli create --blank --json` → 记下 `projectId`。
4. `pull <projectId> ./cards/<slug>/official --json` → 进入目录 `rename --name "<中文名>" --json`。
5. 按 [`docs/开发规范.md`](docs/开发规范.md) 改写 `opencard/src/`（卡面）+ `src/`（落地页），配好 `feed/feed-card.json`（标题、按钮、9:16 背景、`PrimaryColor`、`BgMusicUrl`、`BgmConfig`）；`config/card-routing.json` 顶层补 `"cardType": "post"`。
6. `push` → `verify --full` → `browser` 拍三张图（整卡 / 卡面 / 落地页）人工看图 + 7 项审美评分（每项 ≥ 4 分）。
7. `cover` 制作 1080×1920 封面（首次发布前做好，发布后锁定）。
8. `publish config` 补名称 / 简介 / 图标 / 搜索别名 / 搜索标签 → 回读确认非空。
9. `precheck` → `publish check` → `publish submit`（首次返回 `confirmUrl`，在浏览器点一次「确认发布」）→ `review status --watch` → 上线后 `data metrics` 看数据。

> 每一步的实时命令都可以用 `node tools/publish-doctor.mjs <slug>` 打印出来。完整流程、报错对照、合规红线与官方资料见 **[`docs/发布教程.md`](docs/发布教程.md)**。

---

## 新建一张卡

```bash
# 1) 建卡：校验分类 → 复制模板 → 写入 card.json → 刷新画廊
node tools/new-card.mjs lucky-color "今日幸运色" --category fun/lucky

# 2) 写高保真原型：cards/lucky-color/prototype/index.html
#    素材放到 prototype/assets/，截图放到 preview/（01-xxx.png 会作为画廊封面）

# 3) 完善元数据：cards/lucky-color/card.json
#    tags / description / status / disclaimer / version ...

# 4) 刷新画廊与索引
node tools/build-gallery.mjs

# 5) 要发布时，打印这张卡的发布清单
node tools/publish-doctor.mjs lucky-color
```

**原型约定**（对齐抖音兴趣卡规范，避免以后大改）：

- 两屏对照：左侧 **卡面 343×436**（含宿主标题栏 + 底部按钮壳），右侧 **落地页 375×812**。
- **只做点击交互**：不做滑动 / 长按 / 拖拽 / 滚动；卡面内有且只有一个落地页入口。
- 素材全部本地化：相对路径引用 `prototype/assets/`，不请求外网资源。
- 底部保留「仅供娱乐」声明；抽签 / 测评类不写「预测」「改运」等词。

---

## 卡片元数据 card.json

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `slug` | string | 与目录名一致的小写英文 id，如 `today-fortune-stick` |
| `name` | string | 卡片中文名（也用于抖音列表名，1–20 字） |
| `category` | string | 一级分类 id，对应 `categories.json`，如 `fun` |
| `subcategory` | string | 二级分类 id，如 `draw` |
| `tags` | string[] | 自由标签（画廊展示用，建议 ≤ 5 个） |
| `description` | string | 一句话玩法简介（画廊卡片摘要） |
| `status` | enum | `prototype` / `building` / `verifying` / `in_review` / `published` / `archived` |
| `version` | string | 卡片版本号，如 `0.1.0` |
| `createdAt` / `updatedAt` | string | `YYYY-MM-DD` |
| `prototype` | string | 原型相对路径，默认 `prototype/index.html` |
| `officialProject` | string \| null | 官方工程信息（`pull` 后填写） |
| `douyin.projectId` | string \| null | `interest-card-cli create --blank` 返回的工程 id |
| `douyin.workId` | string \| null | 上线后的抖音作品 id |
| `douyin.url` | string \| null | 抖音作品链接（上线后填） |
| `douyin.publishedAt` | string \| null | 上线日期 |
| `disclaimer` | string | 娱乐声明文案（提审前核对） |
| `license` | string | 默认 `MIT` |

---

## 卡片状态

| 状态 | 含义 | 用什么命令推进 |
| --- | --- | --- |
| `prototype` | 只有本地高保真原型 | `node tools/new-card.mjs` 建卡后默认状态 |
| `building` | 官方工程已建，正在搬代码 / 素材 | `create --blank` → `pull` → 改写 |
| `verifying` | `verify` 与截图验收通过，在做封面 / 资料 | `verify --full` + 三图验收 + `cover` |
| `in_review` | 已 `publish submit`，等平台审核 | `publish submit` → `review status` |
| `published` | 已上线 | 审核通过后回填 `douyin` 字段 |
| `archived` | 归档 / 下架 | 手动标记 |

改完状态后执行 `node tools/build-gallery.mjs` 刷新画廊。

---

## 开发规范速览

完整规则见 [`docs/开发规范.md`](docs/开发规范.md)，以下是最容易踩的几条：

- **形态**：新建卡默认按「个人页作品」制作——`config/card-routing.json` 顶层 `"cardType": "post"`；卡面槽位小 343×300 / 中 370×442 / 大 398×481，根 100% 宽高 + 12px 圆角 + 唯一底板 + 9:16 背景图。
- **交互**：只允许点击（`onClick / onTap`），禁长按 / 滑动 / 滚动 / Swiper / Slider / touch / drag；内容一屏放下。
- **唯一入口**：整个卡面只能有 1 个跳落地页入口（`navigateToMiniProgram`）；禁 `openSchema` / `ChannelVideo` / `navigateToVideoView`；落地页不能有底部 `tabBar`。
- **宿主已提供标题与底部按钮**：卡面内不要重复做一套。
- **不是 H5**：禁用 WebView / iframe；不请求外站接口；不在代码里写第三方 URL。
- **素材**：图片 / 音频 / 视频 / 字体统一 `interest-card-cli transfer-file <file> --json` 转存（≤ 10 MiB；同账号每 60 秒 ≤ 48 次、相邻 ≥ 1.25 秒）；背景图先出 16:9 再用 `asset card-background` 转 9:16 并取 `PrimaryColor`。
- **BGM 必填**：`BgMusicUrl` 为真实可访问 https（自己生成或官方 `bgm-catalog.json` 曲库）+ `BgmConfig`（`auto_play` / `landing_behavior` / `bgm_ducking_volume`）。
- **Feed Schema**：`TemplateType=5`、`TemplateStyleType=6`、`DataFetchMode="dynamic"`、`RecommendReasonPrefix` + `Suffix` 拼成 4–10 字、`Button` 4–6 字、`PageURL` 用 `capability share-link` 生成；不允许多余字段。
- **不碰**：`scripts/` 下的打包 / 启动 / 校验脚本、`.dycard/`、`pnpm install` / `pnpm verify`。
- **改名与标题**：`rename` 只改列表名；卡片顶部标题在 `feed/feed-card.json`（`PlanName` 一并改）。
- **截图验收**：`browser open --shot card` / `browser shot --area face --name face` / `browser open --page landing --shot landing`，并用 `browser read console --level error` 确认无报错；7 项审美评分（主视觉 / 主题氛围 / 背景利用 / 层次与质感 / 文字处理 / 交互反馈 / 记忆点）。

---

## 内容合规红线

抖音兴趣卡的**受限类目**（不可做，同义 / 变体 / 包装同样拦截）：**金融、公益、医疗、号卡、K12 教育、社交、东方玄学、军事、新闻时政、法律、棋牌赌博、负面内容、广告营销、三方引流**。

- 「东方玄学」细则：算命、占卜、看相、风水、改运等禁止；**塔罗牌、星座、抽签可准入**，但必须纯娱乐口径，不宣称预测 / 占卜 / 改运。
- 「答案之书」类只作娱乐 / 灵感参考、不宣称预测也可准入。
- 学习类：只做兴趣学习 / 知识科普，不做 K12 学科培训、提分、招生。
- 游戏类：只做纯策略 / 休闲，不做押注、筹码、交易、兑换。
- 所有卡片落地页带「仅供娱乐参考」声明；不提供站外导流、不留联系方式。

---

## 工具脚本

| 脚本 | 命令 | 作用 |
| --- | --- | --- |
| `new-card.mjs` | `node tools/new-card.mjs <slug> "<中文名>" --category fun/lucky` | 校验 `slug` 与两级分类 → 复制 `templates/card-template/` → 替换占位符 → 自动刷新画廊 |
| `build-gallery.mjs` | `node tools/build-gallery.mjs` | 读取 `categories.json` + 扫描 `cards/*/card.json` → 输出 `cards/catalog.json` 与 `site/index.html`（含分类筛选） |
| `publish-doctor.mjs` | `node tools/publish-doctor.mjs [--json \| <slug>]` | 无参数：环境体检（Node / CLI 版本 / 登录态 / 卡库）；`<slug>`：该卡的发布清单与逐条可复制命令 |

说明：

- `new-card.mjs` 的 `--category` 支持 id（`fun/lucky`）与中文（`"娱乐/好运锦鲤"`），写错会报错并列出可选分类。
- `build-gallery.mjs` 遇到未知分类会给 warning 并按「未分类」展示，不中断构建；画廊封面取 `preview/` 下按文件名排序的第一张图。
- `publish-doctor.mjs` 全程只读，不会创建工程或改动任何账号状态。

---

## Roadmap

- [x] 两级分类体系（8 大类 / 39 小类）与分类筛选画廊
- [x] 发布教程、开发规范、分类说明、常见问题文档
- [x] 发布环境体检 / 单卡发布清单脚本
- [x] 第一张卡片「今日运势签」高保真原型与预览图
- [ ] 完成实名后创建官方工程，补齐 `today-fortune-stick/official/` 源码与封面
- [ ] 首张卡片上线抖音并回填作品链接
- [ ] 扩充卡片类型：游戏、学习、测评、工具、文化、互动……
- [ ] 增强工具链（素材压缩检查、批量校验、发布前清单自动化）
- [ ] 仓库公开（评审完成后）

---

## 参与贡献

欢迎 fork、提 Issue 与 PR。提交前请确认：

1. **加卡**：先按 [`docs/分类说明.md`](docs/分类说明.md) 选好两级分类 → `node tools/new-card.mjs ...` → 写原型 + 截图 → `node tools/build-gallery.mjs`。
2. **命名**：slug 用小写英文 + 连字符；中文名 1–20 字；一张卡一个目录。
3. **提交前自查**：
   - `node tools/build-gallery.mjs` 无 warning；
   - 原型纯本地资源、无外链、无控制台报错；只做点击交互；
   - 卡片文案为纯娱乐口径，带「仅供娱乐」声明；
   - 不提交 `.dycard/`、`.tmp/`、`node_modules/`、任何 token / cookie / 本地配置文件（已在 `.gitignore` 忽略）。
4. **改分类**：先改 `categories.json`，同步 `docs/分类说明.md` 总览表，再运行 `build-gallery`；已有 id 不要改。
5. **PR 描述**：说清楚是新增卡片、修原型还是调整分类，附一张预览截图更好。

---

## 开源协议与免责声明

- 代码、文档与卡片原型采用 [MIT License](LICENSE)。
- 每张卡的图片素材为原创 / AI 生成，字体走公开 CDN（马善政毛笔楷书、思源宋体），仅用于对应卡片。
- 兴趣卡是娱乐内容：签文、测评、抽签类玩法等均为**娱乐参考**，不构成预测、占卜、医疗、心理或任何专业建议。
- 「抖音」「兴趣卡」等名称归其权利人所有；本仓库为个人开源作品集，与抖音官方无隶属关系。