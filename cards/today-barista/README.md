# 今天你当咖啡师

> 听客人用英语点咖啡，逐栏配对 · 早班 24 单，小费攒段位

- **slug**：`today-barista`
- **分类**：学习（`study`） · 语言学习（`language`）
- **状态**：prototype（只有本地高保真原型，还没搬进官方工程）

## 玩法

1. **卡面（Feed 信息流）**：早班 8:00 AM 开门，菜单板、咖啡机、堆好的杯子就位。老外点单语速快、信息密：中杯还是大杯、冰的还是热的、无糖还是半糖、全脂奶还是燕麦奶、单份还是双份浓缩、堂食还是外带……
   顶部是「时间 + 第 x/24 单」「句子本 ›」「小费 $x」；中间是场景和客人的语音气泡（点气泡重听，播放时嘴型和声浪一起动）；下面是白色选项面板——每单 2–3 栏，每栏两个中文选项，二选一；底部「看英文」（展开原句，本单小费减半）和「开始做」（每栏都选了才能点）。
2. **判定与小费**：点「开始做」后，选对的栏变绿、选错的变红，同时弹出客人原句和中文对照；
   - 每单小费随难度递增：第 1–8 单 $2、第 9–16 单 $3、第 17–24 单 $4，满分 $72；
   - 全对拿满小费；只对一部分按「答对栏数 / 总栏数」折算；点过「看英文」的本单小费再减半（向下取整）。
3. **六档段位**：早班 24 单跑完按累计小费结算段位、全对单数、盲听全对（没看英文就全对）和最高连对；结算卡会列出错单，点错单号直接跳到句子本对应的那一句：

| 段位 | 小费门槛 |
| --- | --- |
| 首席咖啡师 | ≥ $60 |
| 店长 | ≥ $48 |
| 资深吧台 | ≥ $36 |
| 咖啡师 | ≥ $24 |
| 学徒 | ≥ $12 |
| 洗杯助手 | ≥ $0 |

4. **落地页（今日句子本）**：24 句分三页（第 1–8 / 9–16 / 17–24 单），可看本班进度、小费、全对单数；点任意一句回听原声、对照中英文和当单你的选择；每句状态标「已掌握（没看英文全对）/ 看了英文 / 需复习」；句子本下方列出本班 3 个可套用的口语句型；底部「再上一班」重置整班。
5. **由浅入深**：第 1–8 单只有 2 栏、句子短；第 9–16 单 3 栏、信息更密；第 17–24 单加入礼貌开场、改单和长句，句子更长、语速更快。

## 句库（24 单，按难度由低到高）

- **第 1–8 单 · 2 栏短句（01–08）**：Hi, a large iced latte, please / Can I get a medium hot latte? / A large cappuccino with oat milk, please / Medium latte with whole milk, please / An iced Americano, no sugar, please / A hot mocha with half sugar, please / One large latte to go, please / A medium latte for here, please

- **第 9–16 单 · 3 栏（09–16）**：A large iced latte with oat milk, please / Medium hot mocha, no sugar, please / A large double-shot iced Americano, please / A medium cappuccino with whole milk and half sugar / One hot latte with extra foam, to go / A large decaf latte with oat milk, please / Medium iced latte, half sugar, for here / A large hot chocolate with cream, please

- **第 17–24 单 · 长句 / 改单（17–24）**：Good morning! Could I get a large iced latte, no sugar, please? / Hi, a medium hot cappuccino with whole milk and extra foam, please / Could I have a double-shot iced Americano, no sugar, to go? / A large latte, extra hot, with whole milk, please / One medium mocha with oat milk and cream on top, please / Hi, a large decaf latte with oat milk and half sugar, please / A medium hot latte, double shot, to go, please / Last order! A large iced mocha, no sugar, with oat milk, please

| 单号 | 客人 | 英文原句 | 中文 | 正确答案 |
| --- | --- | --- | --- | --- |
| 01 | woman | `Hi, a large iced latte, please.` | 你好，一杯大杯冰拿铁。 | 杯型：大杯；冷热：冰的 |
| 02 | man | `Can I get a medium hot latte?` | 能给我一杯中杯热拿铁吗？ | 杯型：中杯；冷热：热的 |
| 03 | girl | `A large cappuccino with oat milk, please.` | 一杯大杯卡布奇诺，换燕麦奶。 | 杯型：大杯；牛奶：燕麦奶 |
| 04 | senior | `Medium latte with whole milk, please.` | 中杯拿铁，用全脂奶。 | 杯型：中杯；牛奶：全脂奶 |
| 05 | man | `An iced Americano, no sugar, please.` | 一杯冰美式，不加糖。 | 冷热：冰的；糖度：无糖 |
| 06 | woman | `A hot mocha with half sugar, please.` | 一杯热摩卡，半糖。 | 冷热：热的；糖度：半糖 |
| 07 | girl | `One large latte to go, please.` | 一杯大杯拿铁，外带。 | 杯型：大杯；堂食：外带 |
| 08 | senior | `A medium latte for here, please.` | 一杯中杯拿铁，堂食。 | 杯型：中杯；堂食：堂食 |
| 09 | man | `A large iced latte with oat milk, please.` | 一杯大杯冰拿铁，换燕麦奶。 | 杯型：大杯；冷热：冰的；牛奶：燕麦奶 |
| 10 | woman | `Medium hot mocha, no sugar, please.` | 中杯热摩卡，无糖。 | 杯型：中杯；冷热：热的；糖度：无糖 |
| 11 | girl | `A large double-shot iced Americano, please.` | 一杯大杯冰美式，双份浓缩。 | 杯型：大杯；冷热：冰的；浓缩：双份 |
| 12 | senior | `A medium cappuccino with whole milk and half sugar.` | 中杯卡布奇诺，全脂奶，半糖。 | 杯型：中杯；牛奶：全脂奶；糖度：半糖 |
| 13 | man | `One hot latte with extra foam, to go.` | 一杯热拿铁，多奶泡，外带。 | 冷热：热的；奶泡：多奶泡；堂食：外带 |
| 14 | woman | `A large decaf latte with oat milk, please.` | 一杯大杯低因拿铁，燕麦奶。 | 杯型：大杯；低因：低因；牛奶：燕麦奶 |
| 15 | girl | `Medium iced latte, half sugar, for here.` | 中杯冰拿铁，半糖，堂食。 | 杯型：中杯；冷热：冰的；糖度：半糖 |
| 16 | senior | `A large hot chocolate with cream, please.` | 一杯大杯热巧克力，加奶油。 | 杯型：大杯；冷热：热的；加料：加奶油 |
| 17 | man | `Good morning! Could I get a large iced latte, no sugar, please?` | 早上好！能给我一杯大杯冰拿铁，无糖吗？ | 杯型：大杯；冷热：冰的；糖度：无糖 |
| 18 | woman | `Hi, a medium hot cappuccino with whole milk and extra foam, please.` | 你好，中杯热卡布奇诺，全脂奶，多奶泡。 | 杯型：中杯；牛奶：全脂奶；奶泡：多奶泡 |
| 19 | girl | `Could I have a double-shot iced Americano, no sugar, to go?` | 能给我一杯双份浓缩的冰美式，无糖，外带吗？ | 浓缩：双份；糖度：无糖；堂食：外带 |
| 20 | senior | `A large latte, extra hot, with whole milk, please.` | 大杯拿铁，烫一点，用全脂奶。 | 杯型：大杯；温度：烫一点；牛奶：全脂奶 |
| 21 | woman | `One medium mocha with oat milk and cream on top, please.` | 一杯中杯摩卡，燕麦奶，上面加奶油。 | 杯型：中杯；牛奶：燕麦奶；加料：加奶油 |
| 22 | man | `Hi, a large decaf latte with oat milk and half sugar, please.` | 你好，大杯低因拿铁，燕麦奶，半糖。 | 杯型：大杯；低因：低因；糖度：半糖 |
| 23 | girl | `A medium hot latte, double shot, to go, please.` | 中杯热拿铁，双份浓缩，外带。 | 杯型：中杯；浓缩：双份；堂食：外带 |
| 24 | woman | `Last order! A large iced mocha, no sugar, with oat milk, please.` | 最后一单！大杯冰摩卡，无糖，燕麦奶。 | 杯型：大杯；糖度：无糖；牛奶：燕麦奶 |

- 语音：`prototype/assets/audio/01.mp3` ～ `24.mp3`，用 `edge-tts` 合成；4 种客人形象（男 / 女 / 小女孩 / 戴眼镜的女士），对应 4 种英文语音（Guy / Jenny / Ana / Aria）。
- 全部按抖音个人页作品的交互限制设计：**只做点击**（没有滑动 / 长按），卡面内落地页入口是「句子本 ›」（底部宿主按钮同名联动）。
- 练习口径：兴趣学习 / 语言学习，不涉及 K12 学科培训、提分或招生；落地页带「语音为 AI 合成、句子按日常口语整理，仅供学习参考。」声明。

## 目录

| 路径 | 说明 |
| --- | --- |
| `prototype/index.html` | 高保真可交互原型（单文件 + 本地素材，浏览器直接打开） |
| `prototype/assets/audio/` | 24 单英文语音（01–24.mp3，AI 合成） |
| `prototype/assets/` | 页面底图 `bg.jpg`（Feed 背景）与 `bg-paper.jpg`（落地页纸底） |
| `preview/` | 效果截图：`01-初始态.png`、`02-看英文.png`、`03-开始做反馈.png`、`04-本班结算.png` |
| `assets-src/` | 素材原图（1536×2730 PNG，压成 1080 宽 jpg 后放进 prototype/assets），之后 `transfer-file` 转存时可用 |
| `official/` | 待创建：`interest-card-cli pull` 下来的官方工程 |

## 设计要点

- 配色：见 `prototype/index.html` 顶部 `:root` 变量（--page-bg / --w-bg / --panel / --land-bg 等）；卡面深色场景 + 米白选项面板，呼应参考图「暗色场景 + 白底选项」。
- 场景：暖木色咖啡吧台：手写菜单黑板、吊灯、咖啡机、叠杯、木台面；客人形象 4 套（look=man / woman / girl / senior），气泡、嘴型、声浪随播放状态联动。
- 字体：英文原句用 Georgia / 衬线体，中文用思源宋体（Noto Serif SC），时间和小费数字用 JetBrains Mono，加载失败回退系统字体。
- 卡面槽位：按 343×436 原型制作；官方工程需兼容小档 343×300、中档 370×442、大档 398×481。选项面板 `margin-top:auto` 贴住 Widget 底部，落在手机中下方拇指区；选项高 42px、主按钮高 44px。
- 落地页参考尺寸：375×812。
- 音频策略：切到下一单时自动尝试播放；被自动播放策略拦下时点气泡或「再听一遍」即可；结算后回放层可再听一遍。
- 原型演示参数：`?demo=start`（第 1 单 + 说话中）、`?demo=reveal&o=8`（第 9 单看英文）、`?demo=partial&o=8`（第 9 单有一栏选错的反馈）、`?demo=summary`（本班结算），用于截图和验收。
- 素材来源：页面底图由 AI 生成，仅用于本卡；语音由 edge-tts 合成；字体来自公开 CDN。

## 待办（搬进官方工程）

- [x] 写原型 → 截图 → 更新 `card.json`
- [ ] 实名抖音号就绪后 `interest-card-cli create --blank` 建官方工程并 `pull` 到 `official/`
- [ ] 按 `douyin-interest-card-generate` 规范改写 `opencard/src/` 卡面 + `src/` 落地页
- [ ] 素材 `transfer-file` 转存（2 张底图 + 24 段 mp3，单个文件均远小于 10 MiB）；配置 `feed/feed-card.json`（标题「今天你当咖啡师」、Button「打开句子本」、背景图 `CardBackgroundUrl` + `PrimaryColor`、`BgMusicUrl`）
- [ ] `push` → `verify --full` → 浏览器三图截图验收 → 审美评分
- [ ] `cover` 生成 1080×1920 封面
- [ ] `publish config` 补名称 / 简介 / 图标 / 搜索别名 / 搜索标签
- [ ] `precheck` → `publish submit` → 浏览器确认发布 → 审核通过
