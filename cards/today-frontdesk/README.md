# 今天你当酒店前台

> 听客人用英语办入住，逐栏配对 · 晚班 24 单，小费攒段位

- **slug**：`today-frontdesk`
- **分类**：学习（`study`） · 语言学习（`language`）
- **状态**：prototype（只有本地高保真原型，还没搬进官方工程）

## 玩法

1. **卡面（Feed 信息流）**：晚班 6:00 PM 站上大堂前台，钥匙格、服务铃和一屋子等待入住的客人。每一句英文里都藏着几个关键信息：大床房还是双床房、高楼层还是低楼层、宝宝要婴儿床还是婴儿车、加两条还是三条毛巾、含不含早餐、要不要叫醒……
   顶部是「时间 + 第 x/24 单」「句子本 ›」「小费 $x」；中间是场景和客人的语音气泡（点气泡重听，播放时嘴型和声浪一起动）；下面是白色选项面板——每单 2–3 栏，每栏两个中文选项，二选一；底部「看英文」（展开原句，本单小费减半）和「就这么办」（每栏都选了才能点）。
2. **判定与小费**：点「就这么办」后，选对的栏变绿、选错的变红，同时弹出客人原句和中文对照；
   - 每单小费随难度递增：第 1–8 单 $2、第 9–16 单 $3、第 17–24 单 $4，满分 $72；
   - 全对拿满小费；只对一部分按「答对栏数 / 总栏数」折算；点过「看英文」的本单小费再减半（向下取整）。
3. **六档段位**：晚班 24 单跑完按累计小费结算段位、全对单数、盲听全对（没看英文就全对）和最高连对；结算卡会列出错单，点错单号直接跳到句子本对应的那一句：

| 段位 | 小费门槛 |
| --- | --- |
| 金钥匙前台 | ≥ $60 |
| 大堂副理 | ≥ $48 |
| 资深前台 | ≥ $36 |
| 前台接待 | ≥ $24 |
| 夜审员 | ≥ $12 |
| 实习前台 | ≥ $0 |

4. **落地页（今日句子本）**：24 句分三页（第 1–8 / 9–16 / 17–24 单），可看本班进度、小费、全对单数；点任意一句回听原声、对照中英文和当单你的选择；每句状态标「已掌握（没看英文全对）/ 看了英文 / 需复习」；句子本下方列出本班 3 个可套用的口语句型；底部「再上一班」重置整班。
5. **由浅入深**：第 1–8 单只有 2 栏、句子短；第 9–16 单 3 栏、信息更密；第 17–24 单加入礼貌开场、改单和长句，句子更长、语速更快。

## 句库（24 单，按难度由低到高）

- **第 1–8 单 · 2 栏短句（01–08）**：Hi, I'd like to check in. A king room with a crib for the baby, please / We need a twin room, and could we get two extra towels? / A king room on a high floor, please / Twin room on a low floor, please / Could we have a crib and three extra towels? / A king room with breakfast included, please / A twin room, and do you have a stroller for the baby? / A twin room without breakfast, please

- **第 9–16 单 · 3 栏（09–16）**：Hi, a king room on a high floor, with breakfast included / A twin room with three extra towels and a wake-up call, please / A king room with a crib and two extra towels, please / A non-smoking twin room with breakfast, please / A non-smoking king room, and we'd like a late check-out at two PM / A twin room, no breakfast, and a wake-up call, please / A king room with a stroller for the baby, and no breakfast / High floor, non-smoking, and two extra towels, please

- **第 17–24 单 · 长句 / 改单（17–24）**：Good evening. We've just landed. Could we have a twin room on a high floor with a crib for the baby? / Hello, is it possible to get a king room, non-smoking, with breakfast included? / We're staying three nights. A twin room with three extra towels and a late check-out at two PM, please / Hi, we're in the twin room. Could we add a wake-up call and an airport pickup? / Excuse me, could we switch to a high-floor king room with a stroller for the baby? / Good evening, a twin room with breakfast for two, and no wake-up call, thank you / Hi, we'd like a non-smoking king room, and could we get an extra bed? / One more thing: a king room, a crib for the baby, and a late check-out at two PM, please

| 单号 | 客人 | 英文原句 | 中文 | 正确答案 |
| --- | --- | --- | --- | --- |
| 01 | woman | `Hi, I'd like to check in. A king room with a crib for the baby, please.` | 你好，我要办入住：大床房，给宝宝加一张婴儿床。 | 房型：大床房；给宝宝：婴儿床 |
| 02 | man | `We need a twin room, and could we get two extra towels?` | 我们要双床房，另外能多给两条毛巾吗？ | 房型：双床房；加几条毛巾：两条 |
| 03 | senior | `A king room on a high floor, please.` | 要一间高楼层的大床房。 | 房型：大床房；楼层：高楼层 |
| 04 | girl | `Twin room on a low floor, please.` | 要一间低楼层的双床房。 | 房型：双床房；楼层：低楼层 |
| 05 | woman | `Could we have a crib and three extra towels?` | 能给我们一张婴儿床和三条毛巾吗？ | 给宝宝：婴儿床；加几条毛巾：三条 |
| 06 | man | `A king room with breakfast included, please.` | 要一间大床房，含早餐。 | 房型：大床房；早餐：含早餐 |
| 07 | woman | `A twin room, and do you have a stroller for the baby?` | 要双床房，另外你们有给宝宝的婴儿车吗？ | 房型：双床房；给宝宝：婴儿车 |
| 08 | senior | `A twin room without breakfast, please.` | 要一间双床房，不含早餐。 | 房型：双床房；早餐：不含早餐 |
| 09 | man | `Hi, a king room on a high floor, with breakfast included.` | 你好，要高楼层的大床房，含早餐。 | 房型：大床房；楼层：高楼层；早餐：含早餐 |
| 10 | woman | `A twin room with three extra towels and a wake-up call, please.` | 双床房，加三条毛巾，再要一个叫醒服务。 | 房型：双床房；加几条毛巾：三条；叫醒：要叫醒 |
| 11 | woman | `A king room with a crib and two extra towels, please.` | 大床房，要婴儿床，再加两条毛巾。 | 房型：大床房；给宝宝：婴儿床；加几条毛巾：两条 |
| 12 | man | `A non-smoking twin room with breakfast, please.` | 无烟双床房，含早餐。 | 房型：双床房；无烟：无烟房；早餐：含早餐 |
| 13 | senior | `A non-smoking king room, and we'd like a late check-out at two PM.` | 无烟大床房，我们想延迟到下午 2 点退房。 | 房型：大床房；无烟：无烟房；退房：下午 2 点 |
| 14 | girl | `A twin room, no breakfast, and a wake-up call, please.` | 双床房，不含早餐，要叫醒服务。 | 房型：双床房；早餐：不含早餐；叫醒：要叫醒 |
| 15 | woman | `A king room with a stroller for the baby, and no breakfast.` | 大床房，给宝宝要一辆婴儿车，不含早餐。 | 房型：大床房；给宝宝：婴儿车；早餐：不含早餐 |
| 16 | man | `High floor, non-smoking, and two extra towels, please.` | 高楼层、无烟房，再加两条毛巾。 | 楼层：高楼层；无烟：无烟房；加几条毛巾：两条 |
| 17 | woman | `Good evening. We've just landed. Could we have a twin room on a high floor with a crib for the baby?` | 晚上好，我们刚下飞机。能给一间高楼层的双床房，再给宝宝加张婴儿床吗？ | 房型：双床房；楼层：高楼层；给宝宝：婴儿床 |
| 18 | man | `Hello, is it possible to get a king room, non-smoking, with breakfast included?` | 你好，可以给一间无烟的大床房，含早餐吗？ | 房型：大床房；无烟：无烟房；早餐：含早餐 |
| 19 | senior | `We're staying three nights. A twin room with three extra towels and a late check-out at two PM, please.` | 我们住三晚。要双床房，加三条毛巾，延迟到下午 2 点退房。 | 房型：双床房；加几条毛巾：三条；退房：下午 2 点 |
| 20 | woman | `Hi, we're in the twin room. Could we add a wake-up call and an airport pickup?` | 你好，我们住双床房。能加个叫醒服务和机场接机吗？ | 房型：双床房；叫醒：要叫醒；接机：要接机 |
| 21 | woman | `Excuse me, could we switch to a high-floor king room with a stroller for the baby?` | 不好意思，能换成高楼层的大床房，再给宝宝要一辆婴儿车吗？ | 房型：大床房；楼层：高楼层；给宝宝：婴儿车 |
| 22 | man | `Good evening, a twin room with breakfast for two, and no wake-up call, thank you.` | 晚上好，双床房含双人早餐，不用叫醒，谢谢。 | 房型：双床房；早餐：含早餐；叫醒：不用叫醒 |
| 23 | senior | `Hi, we'd like a non-smoking king room, and could we get an extra bed?` | 你好，要无烟大床房，能加一张床吗？ | 房型：大床房；无烟：无烟房；加床：加床 |
| 24 | woman | `One more thing: a king room, a crib for the baby, and a late check-out at two PM, please.` | 还有一件事：大床房、宝宝的婴儿床，下午 2 点退房，谢谢。 | 房型：大床房；给宝宝：婴儿床；退房：下午 2 点 |

- 语音：`prototype/assets/audio/01.mp3` ～ `24.mp3`，用 `edge-tts` 合成；4 种客人形象（男 / 女 / 小女孩 / 戴眼镜的女士），对应 4 种英文语音（Guy / Jenny / Ana / Aria）。
- 全部按抖音个人页作品的交互限制设计：**只做点击**（没有滑动 / 长按），卡面内落地页入口是「句子本 ›」（底部宿主按钮同名联动）。
- 练习口径：兴趣学习 / 语言学习，不涉及 K12 学科培训、提分或招生；落地页带「语音为 AI 合成、句子按日常口语整理，仅供学习参考。」声明。

## 目录

| 路径 | 说明 |
| --- | --- |
| `prototype/index.html` | 高保真可交互原型（单文件 + 本地素材，浏览器直接打开） |
| `prototype/assets/audio/` | 24 单英文语音（01–24.mp3，AI 合成） |
| `prototype/assets/` | 页面底图 `bg.jpg`（Feed 背景）与 `bg-paper.jpg`（落地页纸底） |
| `preview/` | 效果截图：`01-初始态.png`、`02-看英文.png`、`03-就这么办反馈.png`、`04-本班结算.png` |
| `assets-src/` | 素材原图（1536×2730 PNG，压成 1080 宽 jpg 后放进 prototype/assets），之后 `transfer-file` 转存时可用 |
| `official/` | 待创建：`interest-card-cli pull` 下来的官方工程 |

## 设计要点

- 配色：见 `prototype/index.html` 顶部 `:root` 变量（--page-bg / --w-bg / --panel / --land-bg 等）；卡面深色场景 + 米白选项面板，呼应参考图「暗色场景 + 白底选项」。
- 场景：青绿色酒店大堂：前台招牌、钥匙格、吊灯、服务铃、木台面；客人形象 4 套（look=man / woman / girl / senior），气泡、嘴型、声浪随播放状态联动。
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
- [ ] 素材 `transfer-file` 转存（2 张底图 + 24 段 mp3，单个文件均远小于 10 MiB）；配置 `feed/feed-card.json`（标题「今天你当酒店前台」、Button「打开句子本」、背景图 `CardBackgroundUrl` + `PrimaryColor`、`BgMusicUrl`）
- [ ] `push` → `verify --full` → 浏览器三图截图验收 → 审美评分
- [ ] `cover` 生成 1080×1920 封面
- [ ] `publish config` 补名称 / 简介 / 图标 / 搜索别名 / 搜索标签
- [ ] `precheck` → `publish submit` → 浏览器确认发布 → 审核通过
