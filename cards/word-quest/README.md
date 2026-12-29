# 百词闯关

> 看中文 · 秒选英文，10 章 100 关线性闯关。

- **slug**：`word-quest`
- **分类**：学习（`study`） · 语言学习（`language`）
- **状态**：prototype（只有本地高保真原型，还没搬进官方工程）
- **灵感来源**：抖音截图「a词闯关100关」（第 3 关「手臂」→ `able / ant / art / arm`），按同一玩法重做并扩展为 100 关。

## 玩法

1. **开场**：亮蓝街机风卡面，标题「百词闯关」，大字「100 关」，副标题「看中文 · 秒选英文」；底部 46px 主按钮「开始闯关 →」（有进度时为「继续闯关 →」），右上角「地图」进入落地页。
2. **闯关中**：顶部显示「第 N 关 / 100」与进度条，中间白色题干卡显示中文释义（如「手臂」），下方 4 个 44px 白色圆角选项为英文单词；按字母序排列，干扰项优先挑同首字母、同词尾、长度相近、拼写接近的词（96/100 关含同首字母干扰项）。
3. **即时反馈**：点选后立即禁用选项并标色——正确项绿色、选错项红色；题干卡下方显示英文例句与中文翻译；底部按钮变「下一关 →」，选错时额外提示「已收进错词本」。不设倒计时，不滚动。
4. **通关战报**：100 关全部完成后，卡面显示「RUN COMPLETE · 100/100」、正确率大字、段位胶囊与评语、3 项统计（答对 / 错词 / 连对纪录）和 10 章全通色块行；「查看战报 →」进入落地页战报态，「再闯一轮」重置进度并保留历史最佳正确率。
5. **落地页（375×812）**：
   - **进度卡**：当前关卡 / 已闯关数 / 答对率 / 连对纪录 / 错词数 + 进度条；通关后切换为通关战报（正确率、段位、三项统计）。
   - **10 章词库**：2 列 10 个章节瓦片，点选后展开该章 10 词（5×2）：未答显示中文，答对显示绿色英文，答错显示红色英文。
   - **错词本浮层**：一键打开，每页 4 条，展示英文、中文与例句，支持分页；空态显示「错词本还是空的」。浮层从状态栏下方铺满整屏，含自己的返回按钮。
6. **本机记录**：`localStorage`（`word-quest-records-v1`）保存 `{level, attempts, correct, wrong, streak, bestStreak, bestRate, marks[100], wrongIds, finished}`；答错写入错词本（最近错词在前、去重），答对更新连对纪录；损坏数据自动回退初始态。演示参数不写本机记录。

- **段位**：正确率 ≥95 词王本王 / ≥85 词汇达人 / ≥70 稳扎稳打 / 其余 越战越勇。
- **词库**：10 章 × 10 词 = 100 词，每个词含英文、≤4 字中文释义、英文例句与中文翻译。
- 全部按抖音个人页作品的交互限制设计：**只做点击**（没有滑动 / 长按 / 拖拽），卡面每态有且只有一个 `[data-act="land"]` 落地页入口（开场 / 闯关 / 反馈态为右上角「地图」，结算态为「查看战报 →」），卡面 343×436 与落地页 375×812 均一屏放下、不滚动。
- 合规：只做兴趣学习，不出现 K12 / 提分 / 招生；文案不写「最 / 第一 / 绝对 / 100%」等极限词；落地页声明「词义为常见词典释义，仅供学习参考，非考试大纲。」。

## 词库（10 章 × 10 词）

| 章 | 名称 | 主题 | 示例词（首词 / 尾词） |
| --- | --- | --- | --- |
| 01 | 起步词汇 | A–B 开头的高频基础词 | able 能够、ant 蚂蚁、arm 手臂、art 艺术、apple 苹果、bag 包、ball 球、bear 熊、bird 鸟、book 书 |
| 02 | 生活日常 | 家里天天见到的物件 | bed 床、chair 椅子、clock 时钟、cup 杯子、door 门、key 钥匙、lamp 台灯、phone 手机、table 桌子、window 窗户 |
| 03 | 自然天地 | 天气、山川与动植物 | cloud 云、flower 花、forest 森林、moon 月亮、mountain 山、rain 雨、river 河流、star 星星、sun 太阳、tree 树 |
| 04 | 食物饮品 | 餐桌上的常见吃喝 | bread 面包、egg 鸡蛋、fish 鱼、milk 牛奶、noodle 面条、orange 橙子、rice 米饭、soup 汤、tea 茶、water 水 |
| 05 | 校园学习 | 教室与书桌上的词 | answer 答案、class 班级、exam 考试、lesson 课程、library 图书馆、notebook 笔记本、pencil 铅笔、question 问题、story 故事、teacher 老师 |
| 06 | 出行地点 | 路上的地点与交通工具 | airport 机场、bridge 桥、bus 公交车、city 城市、hotel 酒店、map 地图、park 公园、road 道路、train 火车、village 村庄 |
| 07 | 心情性格 | 描述情绪和性子的词 | angry 生气的、brave 勇敢的、curious 好奇的、happy 开心的、kind 善良的、lazy 懒惰的、lonely 孤单的、proud 自豪的、shy 害羞的、tired 疲惫的 |
| 08 | 动作动词 | 每天都会做的动作 | borrow 借来、carry 搬运、choose 选择、climb 攀爬、draw 画画、forget 忘记、invite 邀请、listen 听、remember 记得、swim 游泳 |
| 09 | 进阶形容词 | 让表达更准确的形容词 | ancient 古老的、careful 仔细的、common 常见的、difficult 困难的、famous 著名的、gentle 温柔的、healthy 健康的、quiet 安静的、simple 简单的、useful 有用的 |
| 10 | 高频进阶词 | 写作和交流里的常用词 | achieve 实现、believe 相信、courage 勇气、describe 描述、explore 探索、imagine 想象、progress 进步、protect 保护、respect 尊重、succeed 成功 |

> 完整 100 词（英文、中文、双语例句）内联在 `prototype/index.html` 的 `WORDS_RAW`。

## 目录

| 路径 | 说明 |
| --- | --- |
| `prototype/index.html` | 高保真可交互原型（单文件 HTML/CSS/JS，无外链 JS、无位图，全部视觉由 CSS 绘制） |
| `preview/01-初始态.png` | 开场态（`?demo=intro`） |
| `preview/02-闯关中.png` | 第 3 关「手臂」四选一（`?demo=play&level=3`） |
| `preview/03-答对反馈.png` | 答对反馈 + 例句（`?demo=play&level=3&picked=correct`） |
| `preview/04-答错反馈.png` | 答错反馈，正确项标绿（`?demo=play&level=3&picked=wrong`） |
| `preview/05-通关战报.png` | 通关结算 88% 词汇达人（`?demo=result`） |
| `assets/readme/word-quest.gif` | README 演示动图（640×674，真实点击走完开场 → 答对 / 答错 → 错词本 → 通关战报 → 再闯一轮） |
| `official/` | 待创建：`interest-card-cli pull` 下来的官方工程 |

## 设计要点

- 配色：亮蓝街机风——Feed 底 `#0A62C6 → #1D94E9 → #5CCBFF`，卡面 `#36AFF5 → #1C90E8 → #0F76D6`，墨蓝文字 `#0B1F3D`，主按钮柠檬黄 `#FFD43B`，正确绿 `#1FC77E`，错误红 `#FF5A6E`；落地页为浅冰蓝点阵底 `#F4FAFF → #EDF6FF`。
- 字体：`ZCOOL KuaiLe`（品牌与大标题）+ `Noto Sans SC`（正文与英文选项）+ `JetBrains Mono`（计数 / HUD / 数字），加载失败回退系统字体。
- 品牌标识：黄色圆角 `W` 方块 + 「百词闯关」；卡面 343×436（桌面演示页为 1280 宽左右并排 Feed 卡面与落地页）。
- 选项算法：确定性打分——同首字母 +70、同首字母且前两字母相同 +18、同词尾 +20、长度差每字 −10、Levenshtein 距离每步 −8，取前 3 作为干扰项后与正确答案一起按字母序排序；`OPTION_OVERRIDES[3] = ["able","ant","art","arm"]` 固定第 3 关顺序对齐参考截图。
- 演示参数：`?demo=intro`、`?demo=play&level=3`、`?demo=play&level=3&picked=correct`、`?demo=play&level=3&picked=wrong`、`?demo=result`、`?demo=wrongbook`；demo 模式不读写 `localStorage`。
- 验收 API：`window.wordQuest.meta.{CHAPTERS,BANK,TIERS,total,optionsFor,tierFor}` / `card.{state,start,choose,next,again}` / `landing.{state,openWrongbook,closeSheet,selectChapter}` / `history()` / `reset()`。
- 验收：自动化脚本覆盖 100 词 / 10 章数据、100 组选项唯一正确、第 3 关顺序、段位边界、无极限词、卡面与落地页无溢出、按钮 ≥44px、各态唯一落地页入口、真实点击答错 / 答对 / 下一关 / 章节切换 / 错词本 / 刷新持久化 / 连跑 97 关通关 / 查看战报 / 再闯一轮、demo 态与 localStorage 隔离、空态 / 分页 / 浮层覆盖、损坏 localStorage 回退，共 62 项全部通过。
- 素材来源：无图片素材，全部为 CSS 绘制；字体来自公开 CDN。

## 待办（搬进官方工程）

- [ ] 实名抖音号就绪后 `interest-card-cli create --blank` 建官方工程并 `pull` 到 `official/`
- [ ] 按 `douyin-interest-card-generate` 规范改写 `opencard/src/` 卡面 + `src/` 落地页
- [ ] 配置 `feed/feed-card.json`（标题「百词闯关」、Button「开始闯关」、`PrimaryColor` 亮蓝、`BgMusicUrl`）
- [ ] `push` → `verify --full` → 浏览器三图截图验收 → 审美评分
- [ ] `cover` 生成 1080×1920 封面
- [ ] `publish config` 补名称 / 简介 / 图标 / 搜索别名 / 搜索标签
- [ ] `precheck` → `publish submit` → 浏览器确认发布 → 审核通过