# 抖音兴趣卡 · 开源作品集（douyin-xqk）

> 一个仓库，干两件事：**① 收录各种类型的抖音兴趣卡**（可交互原型 + 两级分类，像一座持续更新的卡片库）；**② 让你把看中的卡快速发到自己的抖音号**（完整发布教程 + 发布清单 + 体检脚本，跟着做就能上线）。

抖音**兴趣卡**是植入抖音推荐流 / 搜索 / 侧边栏的 AI 生成互动卡片，由「**卡面**（Feed 卡片）+ **落地页**」两部分组成，用户点一下就能玩。本仓库负责**想法 → 原型 → 归档 → 发布**的全流程，目标是可以持续做到几十上百张卡并整体开源。

---

## 目录

- [两大用途](#两大用途)
- [当前收录](#当前收录)
- [两级分类体系](#两级分类体系)
- [目录结构](#目录结构)
- [快速开始](#快速开始)
- [新建一张兴趣卡](#新建一张兴趣卡)
- [卡片元数据 card.json](#卡片元数据-cardjson)
- [卡片状态](#卡片状态)
- [从原型到抖音上线](#从原型到抖音上线)
- [兴趣卡开发硬规则速览](#兴趣卡开发硬规则速览)
- [内容合规红线](#内容合规红线)
- [工具脚本](#工具脚本)
- [参与贡献](#参与贡献)
- [开源协议与免责声明](#开源协议与免责声明)

---

## 当前收录

| 卡片 | 一级 / 二级分类 | 状态 | 说明 |
| --- | --- | --- | --- |
| [今日运势签](cards/today-fortune-stick/) | 娱乐 `fun` / 抽签 `draw` | `prototype`（原型） | 12 支签、三档签等；卡面轻点签筒摇签，落地页完整解签（签诗 / 宜忌 / 幸运色 / 幸运数字），纯娱乐向 |

> 画廊入口：浏览器打开 `site/index.html`（自动生成，按一级分类可筛选）。

---

## 两大用途

### 一、兴趣卡库：各种类型，一站收录

- **两级分类**：8 个一级分类 + 39 个二级分类（娱乐 / 游戏 / 学习 / 测评 / 工具 / 生活 / 文化 / 互动），权威定义在 [`categories.json`](categories.json)。
- **每卡一套**：可交互原型（`prototype/`）+ 效果截图（`preview/`）+ 素材原图（`assets-src/`）+ 元数据（`card.json`）+ 制作说明（`README.md`）。
- **好逛好找**：画廊 `site/index.html` 按一级分类筛选，卡片显示「一级 · 二级」；以后几十上百张卡都按 `cards/<slug>/` 一个目录一张卡收纳。
- **好扩展**：`node tools/new-card.mjs` 一条命令建新卡，自动校验分类、套模板、刷新画廊。

### 二、拿来就发：把看中的卡发到自己的抖音

- **给使用者**：克隆仓库 → 挑一张卡 → 按 [`docs/发布教程.md`](docs/发布教程.md) 的「路线 C」走一遍：用自己的实名抖音号 + `interest-card-cli` 建自己的官方工程 → 把卡搬进工程 → `verify` → 三图验收 → 封面 → 提审上线。
- **给每个步骤**：`node tools/publish-doctor.mjs <slug>` 会打印这张卡对应的清单和一条条可复制命令（环境体检 → 建工程 → 校验 → 截图 → 封面 → 发布 → 看数据）。
- **说实话的地方**：抖音**不支持直接上传 HTML**，所以「拿来就发」不是传一个文件，而是把卡装进**你自己的**官方兴趣卡工程再提审；第一次发布需要你在浏览器里点一次「确认发布」。
- **官方工程源码（待补）**：每张卡的 `official/` 目录会在实名后放上已跑通校验的官方工程，别人可以直接对照、搬进自己的工程。

> 全部只需要 **Node.js ≥ 22**，无第三方依赖，Windows / macOS / Linux 通用。

---

## 两级分类体系

每张卡在 `card.json` 里必须且只能声明 **1 个一级分类 + 1 个二级分类**（写分类 id）。分类的权威定义在根目录 [`categories.json`](categories.json)，详细规则见 [`docs/分类说明.md`](docs/分类说明.md)。

| 一级分类 | 二级分类 |
| --- | --- |
| **娱乐** `fun` <br>图个乐、随手玩一下 | `draw` 抽签 · `tarot` 塔罗星座 · `answer` 答案之书 · `fun-quiz` 趣味测试 · `lucky` 好运锦鲤 |
| **游戏** `game` <br>卡面就能玩起来的小游戏 | `casual` 休闲 · `puzzle` 解谜 · `reaction` 反应挑战 · `strategy` 策略经营 · `card-battle` 卡牌对战 · `simulation` 模拟养成 |
| **学习** `study` <br>轻量知识、兴趣学习 | `language` 语言学习 · `knowledge` 百科知识 · `memory` 记忆训练 · `logic` 思维逻辑 · `skill` 技能入门 |
| **测评** `test` <br>轻量自测、审美眼力 | `personality` 性格测评 · `aesthetic` 审美眼力 · `ability` 能力自测 · `mood` 状态心情 |
| **工具** `tool` <br>好玩又实用的小工具 | `decision` 决策小工具 · `generator` 随机生成 · `convert` 计算换算 · `checklist` 清单规划 |
| **生活** `life` <br>吃穿住行小灵感 | `food` 美食 · `outfit` 穿搭 · `home` 家居 · `travel` 旅行 · `habit` 习惯打卡 |
| **文化** `culture` <br>传统文化、艺术文史 | `poetry` 诗词 · `history` 历史 · `folk` 民俗节气 · `art` 书画艺术 · `music-film` 音乐影视 · `craft` 非遗手艺 |
| **互动** `interactive` <br>带剧情、角色、脑洞的体验 | `story` 剧情选择 · `roleplay` 角色互动 · `scene` 场景模拟 · `riddle` 脑洞问答 |

- 每个分类在 `categories.json` 里都带一句 `description`（边界 / 典型玩法 / 合规提示），选类前先看一眼。
- 分类代码怎么用：`card.json` 写 `"category": "fun"` + `"subcategory": "draw"`；建卡命令写 `--category fun/draw`（也支持中文 `--category "娱乐/抽签"`）。
- 画廊顶部按一级分类筛选，卡片上显示「一级 · 二级」。
- 新增 / 改名分类的规则（只改中文名不改 id、废弃保留、二级最多 6–8 个等）见 [`docs/分类说明.md`](docs/分类说明.md)。

---

## 目录结构

```
douyin-xqk/
├─ categories.json              # 两级分类总表（权威定义：id / 中文名 / 说明 / 受限类目）
├─ cards/                       # 卡库：一张卡一个文件夹
│  ├─ catalog.json              #   卡片索引（自动生成：分类统计、状态统计、全部卡片）
│  └─ today-fortune-stick/      #   第一张卡：今日运势签
│     ├─ card.json              #     元数据（名称 / 两级分类 / 状态 / 标签 / 抖音发布信息）
│     ├─ README.md              #     玩法、目录、设计要点、待办
│     ├─ prototype/             #     高保真可交互原型（index.html + assets/）
│     ├─ preview/               #     效果截图（画廊封面取这里第一张）
│     ├─ assets-src/            #     素材原图
│     └─ official/              #     （待建）interest-card-cli pull 下来的官方工程
├─ templates/card-template/     # 新卡脚手架（card.json + README + 原型占位页）
├─ tools/
│  ├─ new-card.mjs              #   新建一张卡（校验两级分类 + 复制模板 + 刷新画廊）
│  ├─ build-gallery.mjs         #   扫描 cards/ → catalog.json + site/index.html（含分类筛选）
│  └─ publish-doctor.mjs        #   发布环境体检 / 单卡发布清单
├─ docs/
│  ├─ 发布教程.md               #   从实名到上线的全流程（网页 + CLI 两条路线）
│  ├─ 开发规范.md               #   卡面 / 落地页 / 素材 / 视觉 / 合规红线
│  ├─ 分类说明.md               #   两级分类怎么选、怎么加、合规边界
│  └─ 常见问题.md               #   实名、登录、报错、审核
├─ site/index.html              # 作品集画廊（自动生成，可直接打开，支持一级分类筛选）
├─ package.json                 # npm scripts（new / gallery / doctor）
├─ .gitignore                   # 忽略 .dycard/、.tmp/、node_modules、密钥等
├─ LICENSE                      # MIT
└─ README.md
```

---

## 快速开始

```powershell
# 进入仓库
cd E:\haori\douyin-xqk

# 1) 看画廊（直接双击/浏览器打开）
#    E:\haori\douyin-xqk\site\index.html

# 2) 看当前卡库 + 分类统计（自动生成的文件）
Get-Content cards\catalog.json

# 3) 发布环境体检（Node / CLI / 登录态 / 卡库）
node tools/publish-doctor.mjs

# 4) 看某张卡的发布清单（只读，不会动账号）
node tools/publish-doctor.mjs today-fortune-stick
```

`package.json` 里也带了等价的简短脚本：

| 命令 | 等价于 |
| --- | --- |
| `npm run new -- <slug> "<中文名>" --category fun/lucky` | `node tools/new-card.mjs ...` |
| `npm run gallery` | `node tools/build-gallery.mjs` |
| `npm run doctor -- [slug]` | `node tools/publish-doctor.mjs [slug]` |

---

## 新建一张兴趣卡

```powershell
# 1) 建卡：自动校验分类、复制模板、写入 card.json、刷新画廊
node tools/new-card.mjs lucky-color "今日幸运色" --category fun/lucky

# 2) 写高保真原型
#    cards/lucky-color/prototype/index.html（素材放 prototype/assets/）
#    截图放到 cards/lucky-color/preview/（01-xxx.png 会被画廊当作封面）

# 3) 完善元数据：cards/lucky-color/card.json
#    tags / description / status / disclaimer / version ...

# 4) 刷新画廊 + 索引
node tools/build-gallery.mjs

# 5) 要发布时
node tools/publish-doctor.mjs lucky-color
```

**写原型时的约定**（和抖音兴趣卡规范对齐，避免以后大改）：

- 页面做两屏对照：左侧 **卡面 343×436**（含宿主标题栏 + 底部按钮壳），右侧 **落地页 375×812**。
- **只做点击交互**，不做滑动 / 长按 / 拖拽 / 滚动；卡面里有且只有一个落地页入口。
- 全部素材本地化：相对路径引用 `prototype/assets/`，不请求外网图片。
- 底部保留「仅供娱乐」声明；抽签 / 测评类不写「预测」「改运」等词。

---

## 卡片元数据 card.json

每张卡 `cards/<slug>/card.json` 的字段：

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
| `officialProject` | string \| null | 官方工程信息（pull 后填写） |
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
| `building` | 官方工程已建，正在搬代码 / 素材 | `interest-card-cli create --blank` → `pull` → 改写 |
| `verifying` | `verify` 与截图验收通过，在做封面 / 资料 | `verify --full` + 三图验收 + `cover` |
| `in_review` | 已 `publish submit`，等平台审核 | `publish submit` → `review status` |
| `published` | 已上线 | `review status` 通过后回填 `douyin` 字段 |
| `archived` | 归档 / 下架 | 手动标记 |

改完状态后跑 `node tools/build-gallery.mjs` 刷新画廊。

---

## 从原型到抖音上线

> 先记住：**原型 HTML 不是兴趣卡**——抖音不支持直接上传 HTML / H5 链接，兴趣卡工程里也不能用 iframe / web-view。正式发布要走抖音官方链路。

**三条路线**（详见 [`docs/发布教程.md`](docs/发布教程.md)）：

| 路线 | 适合 | 入口 |
| --- | --- | --- |
| A. 网页版 AI 工坊 | 试水、不写代码 | 创作者中心 → AI 工坊 `https://creator.douyin.com/creator-micro/ai-application/creator?_withType=true&space=%22ai_ext_personal%22` |
| B. CLI + 本仓库（自己做卡，推荐） | 批量做、可版本管理、开源 | `interest-card-cli` + 本仓库的 `cards/<slug>/official/` |
| C. 拿来就发（用仓库里现成的卡） | 不是作者，只想把看中的卡发到自己抖音 | [`docs/发布教程.md`](docs/发布教程.md) 路线 C + `node tools/publish-doctor.mjs <slug>` |

**路线 B 的 9 步**：

1. 抖音号 18+ 且完成**实名认证**（未实名 `create --blank` 会报 `CARD_CREATE_NOT_ALLOWED`）。
2. 安装 `interest-card-cli`（≥ 0.1.24）并 `login --platform creator --json`，在已登录创作者中心的浏览器里点「确认授权」。
3. `interest-card-cli create --blank --json` → 记下 projectId。
4. `pull <projectId> ./cards/<slug>/official --json` → 进目录 `rename --name "<中文名>" --json`。
5. 按 [`docs/开发规范.md`](docs/开发规范.md) 改写 `opencard/src/`（卡面）+ `src/`（落地页），配好 `feed/feed-card.json`（标题、按钮、9:16 背景、`PrimaryColor`、`BgMusicUrl`、`BgmConfig`）；`config/card-routing.json` 顶层补 `"cardType": "post"`。
6. `push` → `verify --full` → `browser` 拍三张图（整卡 / 卡面 / 落地页）人工看图 + 7 项审美评分（每项 ≥ 4 分，均分 ≥ 4）。
7. `cover` 做 1080×1920 封面（首次发布前做好，发布后锁定）。
8. `publish config` 补名称 / 简介 / 图标 / 搜索别名 / 搜索标签 → 回读确认非空。
9. `precheck` → `publish check` → `publish submit`（首次返回 `confirmUrl`，浏览器点一次「确认发布」）→ `review status --watch` → 上线后 `data metrics` 看数据。

> 当前仓库绑定账号状态：CLI 已登录（`interest-card-cli 0.1.24`），待抖音号完成实名后即可走 `create --blank`。每一步的实时代码块可以用 `node tools/publish-doctor.mjs <slug>` 打印出来。

---

## 兴趣卡开发硬规则速览

完整规则见 [`docs/开发规范.md`](docs/开发规范.md)，以下是写官方工程时最容易踩的几条：

- **形态**：新建卡默认是「个人页作品」——`config/card-routing.json` 顶层 `"cardType": "post"`；卡面槽位小 343×300 / 中 370×442 / 大 398×481，根 100% 宽高 + 12px 圆角 + 唯一底板 + 9:16 背景图。
- **交互**：**只允许点击**（`onClick / onTap`），禁长按 / 滑动 / 滚动 / Swiper / Slider / touch / drag；内容一屏放下。
- **唯一入口**：整个卡面只能有 **1 个**跳落地页入口（`navigateToMiniProgram`）；禁 `openSchema` / `ChannelVideo` / `navigateToVideoView`；落地页不能有底部 `tabBar`。
- **宿主已提供标题与底部按钮**：卡面内不要重复做一套。
- **不是 H5**：禁用 WebView / iframe；不请求外站接口；不在代码里写第三方 URL。
- **素材**：图片 / 音频 / 视频 / 字体统一 `interest-card-cli transfer-file <file> --json` 转存（≤ 10 MiB，同账号每 60 秒 ≤ 48 次、相邻 ≥ 1.25 秒）；背景图先出 16:9 再用 `asset card-background` 转 9:16 并取 `PrimaryColor`。
- **BGM 必填**：`BgMusicUrl` 为真实可访问 https（自生成或官方 `bgm-catalog.json` 曲库）+ `BgmConfig`（`auto_play` / `landing_behavior` / `bgm_ducking_volume`）。
- **Feed Schema**：`TemplateType=5`、`TemplateStyleType=6`、`DataFetchMode="dynamic"`、`RecommendReasonPrefix`+`Suffix` 拼成 4–10 字、`Button` 4–6 字、`PageURL` 用 `capability share-link` 生成；**不允许多余字段**。
- **不碰**：`scripts/` 下的打包 / 启动 / 校验脚本、`.dycard/`、`pnpm install` / `pnpm verify`。
- **改名与标题**：`rename` 只改列表名；卡片顶部标题在 `feed/feed-card.json`（`PlanName` 一并改）。
- **截图验收**：`browser open --shot card` / `browser shot --area face --name face` / `browser open --page landing --shot landing`，并用 `browser read console --level error` 确认无报错；7 项审美评分（主视觉 / 主题氛围 / 背景利用 / 层次与质感 / 文字处理 / 交互反馈 / 记忆点）。

---

## 内容合规红线

抖音兴趣卡的**受限类目**（判断不可做，同义 / 变体 / 包装同样拦截）：**金融、公益、医疗、号卡、K12 教育、社交、东方玄学、军事、新闻时政、法律、棋牌赌博、负面内容、广告营销、三方引流**。

- 「东方玄学」细则：算命、占卜、看相、风水、改运等禁止；**塔罗牌、星座、抽签可准入**，但必须纯娱乐口径、不宣称预测 / 占卜 / 改运。
- 「答案之书」类只作娱乐 / 灵感参考、不宣称预测也可准入。
- 学习类：只做兴趣学习 / 知识科普，不做 K12 学科培训、提分、招生。
- 游戏类：只做纯策略 / 休闲，不做押注、筹码、交易、兑换。
- 所有卡片落地页带「仅供娱乐参考」声明；不提供站外导流、不留联系方式。

---

## 工具脚本

### `tools/new-card.mjs`

```powershell
node tools/new-card.mjs <slug> "<中文名>" --category <一级id/二级id>
```

- 校验 `slug`（小写字母 / 数字 / 连字符）与 `--category`（支持 id 如 `fun/lucky`，也支持中文如 `"娱乐/好运锦鲤"`），不在 `categories.json` 里直接报错并列出可选分类。
- 复制 `templates/card-template/` 到 `cards/<slug>/`，替换 `card.json`、`README.md`、原型占位页里的占位符。
- 自动调用 `build-gallery.mjs` 刷新画廊。

### `tools/build-gallery.mjs`

```powershell
node tools/build-gallery.mjs
```

- 读取 `categories.json` + 扫描 `cards/*/card.json`。
- 输出 `cards/catalog.json`（`byStatus` / `byCategory` / `categories` / `cards`）与 `site/index.html`。
- 卡片分类写错会给出 warning，并按「未分类」展示，不中断构建。
- 画廊封面取 `cards/<slug>/preview/` 下按文件名排序的第一张图。

### `tools/publish-doctor.mjs`

```powershell
node tools/publish-doctor.mjs              # 环境体检：Node / CLI 版本 / 登录态 / 卡库
node tools/publish-doctor.mjs --json       # 同上，JSON 输出
node tools/publish-doctor.mjs <slug>       # 某张卡的发布清单 + 按顺序可复制执行的命令
```

- 只读检查，不会创建工程、不会改动任何账号状态。
- 检测 `CARD_CREATE_NOT_ALLOWED` 的常见原因：账号未实名（去抖音 App 完成实名后再 `create --blank`）。

---

## 参与贡献

欢迎 fork / 提 PR，但请保持仓库整洁：

1. **加卡**：先读 [`docs/分类说明.md`](docs/分类说明.md) 选好两级分类 → `node tools/new-card.mjs` → 写原型 + 截图 → `node tools/build-gallery.mjs`。
2. **命名**：slug 用小写英文 + 连字符；中文名 1–20 字；一张卡一个目录。
3. **提交前自查**：
   - `node tools/build-gallery.mjs` 无 warning；
   - 原型纯本地资源、无外链、无控制台报错；只做点击交互；
   - 卡片文案用纯娱乐口径，带「仅供娱乐」声明；
   - 不要提交 `.dycard/`、`.tmp/`、`node_modules/`、任何 token / cookie / 本地配置文件（已在 `.gitignore` 忽略）。
4. **改分类**：先改 `categories.json`，同步 `docs/分类说明.md` 总览表，再 `build-gallery`；不要改已有 id。
5. **PR 描述**：说清楚是新增卡片、修原型还是调分类，附一张预览截图更好。

---

## 开源协议与免责声明

- 代码、文档与卡片原型采用 [MIT License](LICENSE)。
- 每张卡的图片素材为原创 / AI 生成，字体走公开 CDN（马善政毛笔楷书、思源宋体），仅用于对应卡片。
- 兴趣卡是娱乐内容：签文、测评、占卜类玩法等均为**娱乐参考**，不构成预测、占卜、医疗、心理或任何专业建议。
- 「抖音」「兴趣卡」等名称归其权利人所有；本仓库为个人开源作品集，与抖音官方无隶属关系。