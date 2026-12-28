# douyin-xqk

抖音兴趣卡作品集。仓库收录各类兴趣卡的原型、素材和元数据，并提供把卡片发布到自己抖音账号的文档与工具。

- 许可证：MIT
- 运行环境：Node.js ≥ 22（脚本无第三方依赖）
- 当前收录：2 张卡片；8 个一级分类、39 个二级分类

## 目录

- [项目说明](#项目说明)
- [已收录卡片](#已收录卡片)
- [分类](#分类)
- [目录结构](#目录结构)
- [快速开始](#快速开始)
- [发布到抖音](#发布到抖音)
- [新建卡片](#新建卡片)
- [card.json 字段](#cardjson-字段)
- [开发约束](#开发约束)
- [内容限制](#内容限制)
- [工具脚本](#工具脚本)
- [进度](#进度)
- [参与贡献](#参与贡献)
- [许可与声明](#许可与声明)

## 项目说明

抖音兴趣卡是展示在抖音推荐流、搜索和侧边栏中的互动卡片，由卡面（Feed 卡片）和落地页组成。

仓库内容分为两部分：

- 卡片库：按两级分类收录兴趣卡。每张卡包含高保真可交互原型、预览截图、素材原图、元数据和说明文档。
- 发布支持：整理把原型做成官方工程并提审上线的流程，提供教程、开发约束和检查脚本。

当前为 v0.1 早期版本。已收录卡片的官方工程源码（`official/`）和上线信息尚未补齐，会在账号完成实名认证后更新。

## 已收录卡片

| 卡片 | 分类 | 状态 | 说明 |
| --- | --- | --- | --- |
| [今日运势签](cards/today-fortune-stick/) | 娱乐 `fun` / 抽签 `draw` | `prototype` | 12 支签、三档签等。卡面点击签筒摇签，落地页展示签诗、宜忌、幸运色和幸运数字，纯娱乐向 |
| [单词四选一](cards/word-quiz/) | 学习 `study` / 语言学习 `language` | `prototype` | 10 个高频词，看英文选中文释义（A/B/C/D），即时反馈对错与例句，10 题一组结算；落地页可看完整词表、音标、例句和记忆提示 |

![今日运势签预览](cards/today-fortune-stick/preview/01-初始态.png)

![单词四选一预览](cards/word-quiz/preview/01-初始态.png)

全部卡片可在画廊中查看：用浏览器打开 `site/index.html`，支持按一级分类筛选。

每张卡的目录结构一致：

- `prototype/index.html`：高保真可交互原型，浏览器直接打开
- `preview/`：效果截图，画廊取文件名排序第一张作为封面
- `assets-src/`：素材原图
- `card.json`：元数据
- `README.md`：玩法、设计要点、待办
- `official/`：待建，`interest-card-cli pull` 下来的官方工程

## 分类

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

## 目录结构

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
│  ├─ word-quiz/                单词四选一（结构同上）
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

## 快速开始

需要 Node.js ≥ 22。脚本零依赖，不需要 `npm install`。

```bash
git clone https://github.com/chrisSixSixSix/douyin-xqk.git
cd douyin-xqk

# 生成画廊与索引
node tools/build-gallery.mjs

# 检查发布环境（Node、interest-card-cli、登录态、卡片数量）
node tools/publish-doctor.mjs

# 查看某张卡的发布清单
node tools/publish-doctor.mjs today-fortune-stick
```

画廊不需要构建服务器，直接用浏览器打开 `site/index.html` 即可。

`package.json` 提供等价命令：

| 命令 | 等价于 |
| --- | --- |
| `npm run new -- <slug> "<中文名>" --category fun/lucky` | `node tools/new-card.mjs ...` |
| `npm run gallery` | `node tools/build-gallery.mjs` |
| `npm run doctor -- [slug]` | `node tools/publish-doctor.mjs [slug]` |

## 发布到抖音

原型 HTML 不能直接上传。抖音不支持上传 HTML 或 H5 链接，官方工程内也不能使用 iframe 或 web-view。发布必须通过创作者中心网页版或官方 `interest-card-cli` 完成。

### 三种方式

| 方式 | 适用场景 | 说明 |
| --- | --- | --- |
| 网页版 AI 工坊 | 不想写代码，先试水 | 在创作者中心描述玩法，平台生成并提交审核 |
| CLI 自己做卡 | 批量制作、需要版本管理 | 在 `cards/<slug>/official/` 创建官方工程并发布 |
| 使用仓库现成的卡 | 不是作者，想把某张卡发到自己账号 | 用自己的账号创建工程，把卡片内容搬入后提审 |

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

## 新建卡片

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

## card.json 字段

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
| `disclaimer` | string | 娱乐声明 |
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

## 开发约束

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

## 内容限制

抖音兴趣卡禁止以下受限类目：金融、公益、医疗、号卡、K12 教育、社交、东方玄学、军事、新闻时政、法律、棋牌赌博、负面内容、广告营销、三方引流。同义、变体和包装后的形式同样拦截。

- 东方玄学：算命、占卜、看相、风水、改运禁止；塔罗牌、星座、抽签可以准入，但必须为纯娱乐口径，不宣称预测、占卜或改运。
- 答案之书类只作娱乐或灵感参考、不宣称预测时可以准入。
- 学习类只做兴趣学习和知识科普，不做 K12 学科培训、提分、招生。
- 游戏类只做纯策略或休闲玩法，不做押注、筹码、交易、兑换。
- 落地页需包含「仅供娱乐参考」声明，不提供站外导流，不留联系方式。

## 工具脚本

| 脚本 | 用法 | 说明 |
| --- | --- | --- |
| `tools/new-card.mjs` | `node tools/new-card.mjs <slug> "<中文名>" --category fun/lucky` | 校验 slug 和两级分类，复制模板，替换占位符，刷新画廊 |
| `tools/build-gallery.mjs` | `node tools/build-gallery.mjs` | 读取 `categories.json` 和所有 `card.json`，生成 `cards/catalog.json` 与 `site/index.html` |
| `tools/publish-doctor.mjs` | `node tools/publish-doctor.mjs [--json \| <slug>]` | 不带参数时检查 Node、CLI 版本、登录态和卡片数量；带 slug 时输出该卡的发布清单 |

补充说明：

- `new-card.mjs` 的 `--category` 支持 id 和中文名；分类不存在时报错并列出可选项。
- `build-gallery.mjs` 遇到未知分类会输出 warning 并按「未分类」展示，不中断生成。
- `publish-doctor.mjs` 只读，不创建工程，也不修改账号状态。

## 进度

- [x] 两级分类体系（8 大类 / 39 小类）和分类筛选画廊
- [x] 发布教程、开发规范、分类说明、常见问题
- [x] 发布环境检查和单卡发布清单脚本
- [x] 第一张卡片「今日运势签」原型与预览图
- [x] 第二张卡片「单词四选一」原型与预览图（学习 / 语言学习）
- [ ] 完成实名后创建官方工程，补齐各卡片 `official/` 源码与封面
- [ ] 首张卡片上线抖音并回填作品链接
- [ ] 扩充卡片类型：游戏、测评、工具、生活、文化、互动
- [ ] 增强工具链：素材压缩检查、批量校验、发布前检查自动化
- [ ] 仓库公开

## 参与贡献

欢迎提交 Issue 和 PR。提交前请确认：

1. 新增卡片先按 [`docs/分类说明.md`](docs/分类说明.md) 选好分类，再用 `node tools/new-card.mjs` 创建。
2. slug 使用小写英文加连字符，中文名 1–20 字，一张卡一个目录。
3. `node tools/build-gallery.mjs` 输出无 warning；原型只用本地资源，无外链，无控制台报错，只使用点击交互；文案按卡片类型使用参考声明（娱乐类「仅供娱乐参考」，学习类「仅供学习参考」）。
4. 不要提交 `.dycard/`、`.tmp/`、`node_modules/`、token、cookie 或本地配置文件，这些已写入 `.gitignore`。
5. 修改分类时先改 `categories.json`，同步更新 `docs/分类说明.md` 总览表，再运行 `build-gallery`。已有 id 不要修改。

## 许可与声明

- 代码、文档和卡片原型使用 [MIT License](LICENSE)。
- 卡片图片素材为原创或 AI 生成，字体使用公开 CDN 上的马善政毛笔楷书、思源宋体、Playfair Display 与 JetBrains Mono，仅用于对应卡片。
- 兴趣卡为学习与娱乐内容，签文、测评、抽签结果等仅供参考，不构成预测、医疗、心理或任何专业建议。
- 「抖音」「兴趣卡」等名称归其权利人所有，本项目为个人开源作品集，与抖音官方无关。