<div align="center">

# 🎴 抖音兴趣卡 · douyin-xqk

**把一个小互动，做成一张能玩、能发的抖音兴趣卡。**

高保真交互原型 · 两级分类卡片库 · 从本地原型到提审上线的完整指南

[卡片画廊](#cards) · [怎么使用](#usage) · [发布](#publish) · [约束](#constraints)

[![许可](https://img.shields.io/badge/%E8%AE%B8%E5%8F%AF-MIT-16a34a?style=flat-square)](LICENSE)
[![Node.js](https://img.shields.io/badge/Node.js-%E2%89%A5%2022-339933?style=flat-square)](package.json)
[![卡片](https://img.shields.io/badge/%E5%8D%A1%E7%89%87-43%20%E5%BC%A0-f59e0b?style=flat-square)](#cards)
[![分类](https://img.shields.io/badge/%E5%88%86%E7%B1%BB-8%20%C3%97%2039-7c3aed?style=flat-square)](categories.json)
[![依赖](https://img.shields.io/badge/%E4%BE%9D%E8%B5%96-0-0ea5e9?style=flat-square)](package.json)

⭐ **喜欢这个项目？点个 Star（右上角 ⭐）就是最大的支持！** ⭐

🎁 **基本开箱即用**：目前已收录 43 张兴趣卡（各种小游戏和互动卡片），纯前端零依赖、克隆即用；基本每天都会更新，有想要的游戏欢迎提 Issue，也欢迎 **Watch** 关注更新、**Fork** 收藏 🙌

</div>

<div align="center">
<img src="assets/readme/site-preview.png" alt="原型工作台：左侧按分类列出全部卡片，右侧实时预览游戏原型，底部一键复制交给 WorkBuddy 发布为抖音兴趣卡的提示词" width="100%">
<sub><b>原型工作台</b> · <code>npm run dev</code> 后在浏览器里逐张试玩，选中即预览，再一键复制提示词交给 WorkBuddy 发布</sub>
</div>

<a id="cards"></a>

## 🃏 卡片画廊

<table width="100%">
<tr>
<td width="33%" align="center">
<b>01-</b> <strong>今日运势签</strong><br>
<sub>娱乐 · 抽签 · 每日一签</sub><br><br>
<a href="cards/today-fortune-stick/README.md"><img src="assets/readme/today-fortune-stick.gif" alt="今日运势签：点击签筒摇出今日签，落地页同步展示完整解签" width="100%"></a><br>
<b>点签筒摇签 · 12 支签 / 三档签等 · 落地页解签</b>
</td>
<td width="33%" align="center">
<b>02-</b> <strong>一词一会</strong><br>
<sub>学习 · 语言学习 · 四选一</sub><br><br>
<a href="cards/word-quiz/README.md"><img src="assets/readme/word-quiz.gif" alt="一词一会：看英文单词选中文释义，答错标红并带出例句，答对亮起青绿" width="100%"></a><br>
<b>看词选义 · 即时对错反馈 · 落地页今日词表</b>
</td>
<td width="33%" align="center">
<b>03-</b> <strong>一句一会</strong><br>
<sub>学习 · 语言学习 · 听音选义</sub><br><br>
<a href="cards/jp-daily-phrase/README.md"><img src="assets/readme/jp-daily-phrase.gif" alt="一句一会：听日语日常用语发音，从贴着卡面底部的四个中文选项里选出正确意思，题目按入门、基础、进阶出题" width="100%"></a><br>
<b>听音选义 · 入门到进阶 24 句 · 落地页分级句库</b>
</td>
</tr>
<tr>
<td width="33%" align="center">
<b>04-</b> <strong>软糖花园</strong><br>
<sub>游戏 · 休闲 · 三消</sub><br><br>
<a href="cards/gummy-garden/README.md"><img src="assets/readme/gummy-garden.gif" alt="软糖花园：点两颗相邻软糖交换，三颗同款消除得分，12 步挑战 600 分并评定六档软糖段位" width="100%"></a><br>
<b>点选交换 · 连消得分 · 六档软糖段位</b>
</td>
<td width="33%" align="center">
<b>05-</b> <strong>落子无悔</strong><br>
<sub>游戏 · 策略经营 · 五子棋</sub><br><br>
<a href="cards/gomoku/README.md"><img src="assets/readme/gomoku.gif" alt="落子无悔：卡面 11 路五子棋棋盘，人机三档难度（简单 / 较难 / 地狱）或双人同屏黑白轮流落子，落地页 15 路标准棋盘" width="100%"></a><br>
<b>点交叉点落子 · 人机三档 / 双人同屏 · 15 路标准棋盘</b>
</td>
<td width="33%" align="center">
<b>06-</b> <strong>舒尔特方格</strong><br>
<sub>测评 · 能力自测 · 计时挑战</sub><br><br>
<a href="cards/schulte-grid/README.md"><img src="assets/readme/schulte-grid.gif" alt="舒尔特方格：按 1→25 依次点击 5×5 方格，点错抖动记一次失误，18.4 秒完成评定 S 级眼疾手快，落地页展示四档评级与最近 5 次成绩折线" width="100%"></a><br>
<b>按序点击 · 计时四档评级 · 最佳纪录与折线</b>
</td>
</tr>
<tr>
<td width="33%" align="center">
<b>07-</b> <strong>今日幸运色</strong><br>
<sub>娱乐 · 好运锦鲤 · 每日一抽</sub><br><br>
<a href="cards/lucky-color/README.md"><img src="assets/readme/lucky-color.gif" alt="今日幸运色：点击琉璃色球抽出朱砂，落地页展开大色卡、三色比例、幸运数字与 24 格幸运色图鉴，换一抹色再抽落日橘" width="100%"></a><br>
<b>点色球抽一抹色 · 三色配色卡 + 图鉴 · 换一抹色</b>
</td>
<td width="33%" align="center">
<b>08-</b> <strong>一盏茶</strong><br>
<sub>学习 · 百科知识 · 六大茶类</sub><br><br>
<a href="cards/tea-atlas/README.md"><img src="assets/readme/tea-atlas.gif" alt="一盏茶：卡面看青瓷茶盏的汤色、叶底、香型、工艺线索，从六大茶类里四选一；答错标红并亮出正确答案，落地页自动翻到对应茶类的图鉴与代表茶" width="100%"></a><br>
<b>线索四选一 · 8 题一组即时解析 · 六类茶图鉴</b>
</td>
<td width="33%" align="center">
<b>09-</b> <strong>地鼠出没</strong><br>
<sub>游戏 · 反应挑战 · 30 秒挑战</sub><br><br>
<a href="cards/whack-a-mole/README.md"><img src="assets/readme/whack-a-mole.gif" alt="地鼠出没：343×436 卡面 3×3 地鼠洞，30 秒内冒头就敲、每只 +1 分、敲空不扣分；热身 / 提速 / 冲刺三段越来越快，按得分评四档段位并记录本机最佳" width="100%"></a><br>
<b>冒头就敲 · 三档节奏越敲越快 · 四档段位与历史最佳</b>
</td>
</tr>
<tr>
<td width="33%" align="center">
<b>10-</b> <strong>心情天气</strong><br>
<sub>测评 · 状态心情 · 心情手账</sub><br><br>
<a href="cards/mood-weather/README.md"><img src="assets/readme/mood-weather.gif" alt="心情天气：卡面点选晴 / 多云 / 小雨 / 雷阵雨 / 起雾 / 彩虹六种天气，生成今日心情天气卡；落地页是一张可截图的大卡与 3 条可勾选小事，底部可换一种天气并同步卡面与配色" width="100%"></a><br>
<b>选一种天气 · 可截图大卡 + 3 件小事 · 换一种天气</b>
</td>
<td width="33%" align="center">
<b>11-</b> <strong>本命奶茶</strong><br>
<sub>工具 · 随机生成 · 点单卡</sub><br><br>
<a href="cards/milk-tea-formula/README.md"><img src="assets/readme/milk-tea-formula.gif" alt="本命奶茶：343×436 卡面选茶底 / 甜度 / 温度 / 小料，杯子随选择实时换茶汤色、小料落杯；点「生成我的本命奶茶」得到杯名、好喝指数与点评，落地页同步成一张可截图的本命点单卡与隐藏喝法" width="100%"></a><br>
<b>选料看杯变 · 生成杯名与好喝指数 · 点单卡 + 隐藏喝法</b>
</td>
<td width="33%" align="center">
<b>12-</b> <strong>蘸料秘籍</strong><br>
<sub>生活 · 美食 · 蘸料配方</sub><br><br>
<a href="cards/hotpot-sauce/README.md"><img src="assets/readme/hotpot-sauce.gif" alt="蘸料秘籍：卡面一只空蘸料碗和 5 个派系按钮，点选后勺子和配料一勺一勺落进碗里，出配方比例、灵魂评价与适合涮什么；落地页大字配方表支持 2 / 4 人份换算、升级版和避坑小贴士" width="100%"></a><br>
<b>点派系一勺勺落碗 · 配方比例直接抄 · 2 / 4 人份换算 + 升级版</b>
</td>
</tr>
<tr>
<td width="33%" align="center">
<b>13-</b> <strong>打包小抄</strong><br>
<sub>工具 · 清单规划 · 清单勾选</sub><br><br>
<a href="cards/packing-list/README.md"><img src="assets/readme/packing-list.gif" alt="打包小抄：卡面点选海边 / 雪山 / 露营 / 城市四趟行程，打包动效后得到 28 件必带清单；落地页按证件、衣物、洗护、电子、药品、其他六组勾选，实时进度与备注，切换行程各自保留勾选并可全部重置" width="100%"></a><br>
<b>选一趟行程 · 28 件必带清单六组勾选 · 切换行程各自保留</b>
</td>
<td width="33%" align="center">
<b>14-</b> <strong>人类精度测试</strong><br>
<sub>测评 · 能力自测 · 精度挑战</sub><br><br>
<a href="cards/human-precision/README.md"><img src="assets/readme/human-precision.gif" alt="人类精度测试：卡面依次完成徒手画圆、寻找中点、角度直觉、色彩记忆、时间感知 5 项纯点击挑战，逐项显示偏差与评分；落地页生成综合分、段位、五维雷达图、逐项拆解与训练建议，并记录本机个人纪录" width="100%"></a><br>
<b>5 项直觉挑战 · 逐项给分与偏差 · 综合分 + 五维雷达报告</b>
</td>
<td width="33%" align="center">
<b>15-</b> <strong>百词闯关</strong><br>
<sub>学习 · 语言学习 · 单词闯关</sub><br><br>
<a href="cards/word-quest/README.md"><img src="assets/readme/word-quest.gif" alt="百词闯关：看中文释义「手臂」，从 able、ant、art、arm 四个形近英文选项里选出正确单词；10 章 100 关线性闯关，答对答错即时反馈并给例句，答错自动收进错词本，落地页可看章节词表与通关战报" width="100%"></a><br>
<b>看中文选英文 · 10 章 100 关 · 错词本 + 通关战报</b>
</td>
</tr>
<tr>
<td width="33%" align="center">
<b>16-</b> <strong>猫屋点兵</strong><br>
<sub>游戏 · 解谜 · 记忆力</sub><br><br>
<a href="cards/cat-house-count/README.md"><img src="assets/readme/cat-house-count.gif" alt="猫屋点兵：记住屋里原有的小猫，盯紧小猫从左边进屋、从右边出屋，从 2×3 六个数字里选出屋里还剩几只，8 关由简到难" width="100%"></a><br>
<b>左门进 · 右门出 · 六选一算剩几只 · 8 关由简到难</b>
</td>
<td width="33%" align="center">
<b>17-</b> <strong>今日八杯水</strong><br>
<sub>生活 · 习惯打卡 · 喝水打卡</sub><br><br>
<a href="cards/water-tracker/README.md"><img src="assets/readme/water-tracker.gif" alt="今日八杯水：点杯子一杯杯把 8 只玻璃杯记满，盖上今日达标红章，落地页同步今日进度、最近 7 天与连续达标天数" width="100%"></a><br>
<b>点杯子记一杯 · 8 杯达标盖戳 · 最近 7 天 + 连续天数</b>
</td>
<td width="33%" align="center">
<b>18-</b> <strong>二十四节气</strong><br>
<sub>文化 · 民俗节气 · 节气科普</sub><br><br>
<a href="cards/solar-terms/README.md"><img src="assets/readme/solar-terms.gif" alt="二十四节气：四季配色的 24 节气盘，点立春看日期、三候、习俗食俗与诗句，落地页同步生成节气手账并倒计时下一节气" width="100%"></a><br>
<b>24 节气四季盘 · 点节气看三候与诗句 · 落地页手账 + 倒计时</b>
</td>
</tr>
<tr>
<td width="33%" align="center">
<b>19-</b> <strong>飞花令</strong><br>
<sub>文化 · 诗词 · 古诗词接龙</sub><br><br>
<a href="cards/feihua/README.md"><img src="assets/readme/feihua.gif" alt="飞花令：选一个令字，五题上句接下句四选一，答对诗句收入对应令字诗笺，落地页按令字查看收集进度与出处" width="100%"></a><br>
<b>选令字 · 上句接下句四选一 · 答对收入诗笺</b>
</td>
<td width="33%" align="center">
<b>20-</b> <strong>末班地铁</strong><br>
<sub>互动 · 剧情选择 · 五站夜行，四个治愈结局</sub><br><br>
<a href="cards/last-subway/README.md"><img src="assets/readme/last-subway.gif" alt="末班地铁：23:47 冲进末班车，卡面完成前 2 次选择，落地页续完剩下 3 次，12 段剧情通向四个带插画的结局，并收入结局图鉴" width="100%"></a><br>
<b>末班车 5 次选择 · 12 段剧情 + 4 张结局插画 · 结局图鉴</b>
</td>
<td width="33%" align="center">
<b>21-</b> <strong>人生重开模拟器</strong><br>
<sub>互动 · 剧情选择 · 重开抽属性，走 5 个人生路口</sub><br><br>
<a href="cards/life-restart/README.md"><img src="assets/readme/life-restart.gif" alt="人生重开模拟器：重开抽取颜值智力体质家境四项属性并得到天赋称号，从六岁到五十五岁走过五次二选一，选项实时改写属性，生成带属性条、五条轨迹与图鉴的人生报告，六种结局可收集" width="100%"></a><br>
<b>抽四项属性 · 5 个人生路口 · 6 个结局图鉴</b>
</td>
</tr>
<tr>
<td width="33%" align="center">
<b>22-</b> <strong>火眼金睛</strong><br>
<sub>游戏 · 解谜 · 找不同眼力挑战</sub><br><br>
<a href="cards/spot-difference/README.md"><img src="assets/readme/spot-difference.gif" alt="火眼金睛：6 幅手绘小场景（春日小屋、海边灯塔、城市清晨、山间露营、夜市小摊、雪夜小屋），左右两图藏 3–5 处不同，点哪边都算，点错罚时 3 秒、提示罚时 5 秒，六关总用时评定六档段位，落地页显示各关纪录与选关重玩" width="100%"></a><br>
<b>6 幅场景 24 处不同 · 点哪边都算 · 六档段位</b>
</td>
<td width="33%" align="center">
<b>23-</b> <strong>叠房子</strong><br>
<sub>游戏 · 休闲 · 手眼挑战</sub><br><br>
<a href="cards/stack-house/README.md"><img src="assets/readme/stack-house.gif" alt="叠房子：看准左右摆动的积木点一下落层，只保留重叠部分越叠越窄，完美对齐不缩窄，按层数评定六档段位" width="100%"></a><br>
<b>点击落层只留重叠 · 完美对齐不缩窄 · 六档段位</b>
</td>
<td width="33%" align="center">
<b>24-</b> <strong>象棋残局挑战</strong><br>
<sub>游戏 · 棋类解谜 · 残局闯关</sub><br><br>
<a href="cards/xiangqi-endgame/README.md"><img src="assets/readme/xiangqi-endgame.gif" alt="象棋残局挑战：八局红先残局由简入深，一步杀四局、两步杀两局、三步杀两局；点红子再点绿点走棋，真实规则校验不能送将，走错自动退回，提示先亮子再圈位，破局解锁棋理" width="100%"></a><br>
<b>八局残局由简入深 · 真规则校验走错可退 · 破局解锁棋理</b>
</td>
</tr>
<tr>
<td width="33%" align="center">
<b>25-</b> <strong>三国华容道</strong><br>
<sub>游戏 · 滑块解谜 · 三国</sub><br><br>
<a href="cards/huarongdao/README.md"><img src="assets/readme/huarongdao.gif" alt="三国华容道：4×5 木框棋盘，点选曹操、关羽、五虎将和小卒，按方向箭头移动，三关从一步出关到经典横刀立马，最少步数存本机" width="100%"></a><br>
<b>点将按箭头移动 · 曹操出底关 · 三关从 1 步到经典 81 步</b>
</td>
<td width="33%" align="center">
<b>26-</b> <strong>见缝插针</strong><br>
<sub>游戏 · 反应挑战 · 手眼挑战</sub><br><br>
<a href="cards/insert-needle/README.md"><img src="assets/readme/insert-needle.gif" alt="见缝插针：旋转圆盘中心一只表情，点击从正下方发射彩针扎进空隙，每扎一根转得更快，扎到旧针结束并按根数评六档段位" width="100%"></a><br>
<b>圆盘旋转找空隙 · 点一下扎一针 · 越扎越快别扎旧针</b>
</td>
<td width="33%" align="center">
<b>27-</b> <strong>反应力挑战</strong><br>
<sub>测评 · 能力自测 · 反应测试</sub><br><br>
<a href="cards/reaction-time/README.md"><img src="assets/readme/reaction-time.gif" alt="反应力挑战：屏幕先红后绿，变绿立刻点击测毫秒反应，抢跑本轮重测，五轮取平均给出六档段位和逐轮柱状明细" width="100%"></a><br>
<b>红等绿点 · 5 轮取平均毫秒 · 六档段位与逐轮明细</b>
</td>
</tr>
<tr>
<td width="33%" align="center">
<b>28-</b> <strong>雨夜快门</strong><br>
<sub>游戏 · 解谜 · 密室逃脱</sub><br><br>
<a href="cards/rainy-shutter/README.md"><img src="assets/readme/rainy-shutter.gif" alt="雨夜快门：卡面输入四位密码打开门厅第一把锁，落地页接着闯暗房药水顺序、摄影棚找胶卷、档案室三盒一真、冲印间镜像相纸、办公室拼八个字，两级提示扣分，逃出后二选一结局并结算六档段位与结局图鉴" width="100%"></a><br>
<b>六间房六道锁 · 不用提示逃出去 · 六档段位 + 双结局</b>
</td>
<td width="33%" align="center">
<b>29-</b> <strong>今天你当服务员</strong><br>
<sub>学习 · 语言学习 · 角色扮演</sub><br><br>
<a href="cards/today-waiter/README.md"><img src="assets/readme/today-waiter.gif" alt="今天你当服务员：听客人英文点单，每单 2–3 栏逐栏二选一，全选好点「下单」拿小费、看英文减半；晚市 24 单攒六档段位，落地页句子本可回听 24 句原文" width="100%"></a><br>
<b>听英文点单 · 逐栏二选一 · 24 单小费段位</b>
</td>
<td width="33%" align="center">
<b>30-</b> <strong>今天你当酒店前台</strong><br>
<sub>学习 · 语言学习 · 角色扮演</sub><br><br>
<a href="cards/today-frontdesk/README.md"><img src="assets/readme/today-frontdesk.gif" alt="今天你当酒店前台：听客人英文说出入住要求，从房型、楼层、婴儿床、毛巾等每单 2–3 栏里二选一，选好点「就这么办」拿小费；晚班 24 单攒六档段位，落地页句子本回听 24 句原文" width="100%"></a><br>
<b>听英文办入住 · 逐栏二选一 · 24 单小费段位</b>
</td>
</tr>
<tr>
<td width="33%" align="center">
<b>31-</b> <strong>今天你当咖啡师</strong><br>
<sub>学习 · 语言学习 · 角色扮演</sub><br><br>
<a href="cards/today-barista/README.md"><img src="assets/readme/today-barista.gif" alt="今天你当咖啡师：听客人英文点咖啡，从杯型、冷热、糖度、牛奶、浓缩等每单 2–3 栏里二选一，选好点「开始做」拿小费；早班 24 单攒六档段位，落地页句子本回听 24 句原文" width="100%"></a><br>
<b>听英文点咖啡 · 逐栏二选一 · 24 单小费段位</b>
</td>
<td width="33%" align="center">
<b>32-</b> <strong>一发入魂</strong><br>
<sub>游戏 · 休闲 · 点击时机</sub><br><br>
<a href="cards/one-shot/README.md"><img src="assets/readme/one-shot.gif" alt="一发入魂：5000 个目标沿一条直线从起点向远处连续排开，玩家从初始端瞄准，金线自动来回摆动，点一下的瞬间射出；弹道与目标线夹角越小，沿长链连穿得越多，穿中几个就记几分、满分 5000 个；内置射箭射气球 / 子弹打苹果 / 火箭串星球三个动画版本，每个版本单独记最佳，按穿中个数评六档段位" width="100%"></a><br>
<b>一条线 5000 个 · 金线来回摆点一下射出 · 越准连穿越多 · 三版本六段位</b>
</td>
<td width="33%" align="center">
<b>33-</b> <strong>一针到底</strong><br>
<sub>游戏 · 休闲 · 弹射瞄准</sub><br><br>
<a href="cards/needle-streak/README.md"><img src="assets/readme/needle-streak.gif" alt="一针到底：针在左下角来回摆，点一下出针，靠摆针时机对准锯齿气球长廊，撞弹壁就换一条腿继续扎球，红橙蓝绿 +1、金球 +5；六条长短廊每针轮换，单针球数评六档段位，落地页今日球榜记最高球数、长廊图鉴和最近几针" width="100%"></a><br>
<b>摆针点一下出针 · 撞壁续弹扎气球 · 六长廊六段位</b>
</td>
</tr>
<tr>
<td width="33%" align="center">
<b>34-</b> <strong>狼羊白菜过河</strong><br>
<sub>游戏 · 解谜 · 经典益智</sub><br><br>
<a href="cards/wolf-goat-cabbage/README.md"><img src="assets/readme/wolf-goat-cabbage.gif" alt="狼羊白菜过河：农夫划一条只能带一位乘客的小船，把狼、羊、白菜（第三关再加一只小狗）从北岸送到对岸；点同岸乘客直接上船，点「空船过河」独自返回，农夫不在的一岸不能同时留下狼和羊、或羊和白菜；两件小试 3 次 / 经典三件 7 次 / 带狗同行 9 次三关，带渡船河浪动画与最优解提示，最少渡河次数记本机" width="100%"></a><br>
<b>带狼带羊带白菜 · 三关 3 / 7 / 9 次 · 提示最优解</b>
</td>
<td width="33%" align="center">
<b>35-</b> <strong>传教士与野人过河</strong><br>
<sub>游戏 · 解谜 · 经典益智</sub><br><br>
<a href="cards/missionaries-cannibals/README.md"><img src="assets/readme/missionaries-cannibals.gif" alt="传教士与野人过河：点船所在岸边的人上船、点船上的人下船，船上至少 1 人才能开船，到岸自动下船；任何一岸只要传教士多于 0 且野人比传教士多就立即失败；三对三 11 次 / 四对四 9 次 / 五对五 11 次三关，「提示 · 下一步」按最优解指路，最少渡河次数记本机" width="100%"></a><br>
<b>点人上船点岸开船 · 三对三到五对五 · 提示最优渡河</b>
</td>
<td width="33%" align="center">
<b>36-</b> <strong>青蛙换位</strong><br>
<sub>游戏 · 解谜 · 经典益智</sub><br><br>
<a href="cards/frog-swap/README.md"><img src="assets/readme/frog-swap.gif" alt="青蛙换位：2n+1 块荷塘石墩排成一排，左边 n 只绿蛙只向右、右边 n 只棕蛙只向左，中间一块空石；点一下青蛙自动走一格或跳过紧挨着的一只落入空石；三石热身 8 步 / 七石换位 15 步 / 九石难题 24 步三关，可悔一步，提示按最优解高亮青蛙与落点，最少步数记本机" width="100%"></a><br>
<b>绿蛙棕蛙隔空石对跳 · 三关 8 / 15 / 24 步 · 点数记本机</b>
</td>
</tr>
<tr>
<td width="33%" align="center">
<b>37-</b> <strong>汉诺塔</strong><br>
<sub>游戏 · 解谜 · 经典益智</sub><br><br>
<a href="cards/tower-of-hanoi/README.md"><img src="assets/readme/tower-of-hanoi.gif" alt="汉诺塔：三根柱子 A、B、C，A 柱叠着一座圆盘塔，点柱子拿起最上面的圆盘、再点目标柱放下，一次只能移一块，大盘永远不能压在小盘上；三层塔 7 步 / 四层塔 15 步 / 五层塔 31 步三关，最优步数正好是 2 的 n 次方减 1，可悔一步，提示高亮起点柱与目标柱，最少步数记本机" width="100%"></a><br>
<b>三根柱子三层到五层 · 2ⁿ−1 最优步数 · 提示高亮两头</b>
</td>
<td width="33%" align="center">
<b>38-</b> <strong>倒水量水</strong><br>
<sub>游戏 · 解谜 · 经典益智</sub><br><br>
<a href="cards/water-jug/README.md"><img src="assets/readme/water-jug.gif" alt="倒水量水：两只没有刻度的水壶，点水壶选中后用「装满」「倒空」「互倒」三个操作，任意一只壶里正好是目标升数即过关，无效操作不扣步；3 升与 5 升量 4 升 6 步 / 4 升与 7 升量 5 升 8 步 / 5 升与 8 升量 4 升 10 步三关，提示按 BFS 最优解自动选中水壶并高亮按钮，水面平滑升降，最少步数记本机" width="100%"></a><br>
<b>两只无刻度水壶 · 三个按钮凑出目标升数 · 三关 6 / 8 / 10 步</b>
</td>
<td width="33%" align="center">
<b>39-</b> <strong>数字华容道</strong><br>
<sub>游戏 · 解谜 · 经典益智</sub><br><br>
<a href="cards/number-slide/README.md"><img src="assets/readme/number-slide.gif" alt="数字华容道：3×3 / 4×4 滑块盘，只点空白格子上下左右相邻的数字块让它滑入空位，不和空位相邻的块点不动；把数字按 1、2、3… 排好且空位停在右下角即过关，归位块右上角亮起小绿点；九宫格 18 步 / 十六宫格入门 24 步 / 十六宫格高阶 34 步三关，内置最优解搜索，提示高亮要滑的块并可悔一步，最少步数记本机" width="100%"></a><br>
<b>点块滑进空位 · 九宫格到十五数码 · 18 / 24 / 34 步最优提示</b>
</td>
</tr>
<tr>
<td width="33%" align="center">
<b>40-</b> <strong>点灯游戏</strong><br>
<sub>游戏 · 解谜 · 经典益智</sub><br><br>
<a href="cards/lights-out/README.md"><img src="assets/readme/lights-out.gif" alt="点灯游戏：点任意一格翻转它自己和上下左右相邻的灯，把所有灯都熄灭即过关，同一格点两次等于没点；三乘三 5 步 / 四乘四 7 步 / 五乘五 12 步三关，每关开局保证有解，可悔一步，提示用第一行枚举加逐行追灯算出最少步数解并高亮该点的格子，最少步数记本机" width="100%"></a><br>
<b>点一格翻转十字五格 · 三乘三到五乘五 · 追灯法提示 5 / 7 / 12 步</b>
</td>
<td width="33%" align="center">
<b>41-</b> <strong>一笔画</strong><br>
<sub>游戏 · 解谜 · 经典益智</sub><br><br>
<a href="cards/one-stroke/README.md"><img src="assets/readme/one-stroke.gif" alt="一笔画：从固定的金色「起」点出发，点当前圆点旁边有线相连的圆点沿未走过的线画过去，每条线只能画一次、不能跳点，把所有线画亮即过关；第一次落笔才开始计时、打开玩法浮层自动暂停；五角星 5 线 / 信封 8 线 / 蝴蝶结 10 线三关，可悔一步，提示用欧拉路搜索高亮下一站，最快用时记本机" width="100%"></a><br>
<b>五角星信封蝴蝶结 · 每条线只画一次 · 欧拉路提示与计时</b>
</td>
<td width="33%" align="center">
<b>42-</b> <strong>天平找次品</strong><br>
<sub>游戏 · 解谜 · 经典益智</sub><br><br>
<a href="cards/fake-coin/README.md"><img src="assets/readme/fake-coin.gif" alt="天平找次品：有一枚硬币偏轻，点硬币在左盘、右盘、放回之间循环，左右枚数相同才能点「称一次」，偏轻一边翘起、平衡说明次品不在秤上，每次结果记在记录条并自动缩小可疑范围；三枚 1 次机会 / 九枚 2 次 / 十二枚 3 次三关，可疑只剩 1 枚时点「指认次品」再点它，猜错或次数用完即失败，称量次数记本机" width="100%"></a><br>
<b>天平两次三次缩小范围 · 3 / 9 / 12 枚逐关加码 · 称量次数记本机</b>
</td>
</tr>
<tr>
<td width="33%" align="center">
<b>43-</b> <strong>取石子博弈</strong><br>
<sub>游戏 · 解谜 · 经典益智</sub><br><br>
<a href="cards/take-stones/README.md"><img src="assets/readme/take-stones.gif" alt="取石子博弈：场上摆 2~4 堆石子，玩家先手，点一堆石子选中后从底部「取 1」到「取 N」取走任意颗，至少 1 颗、最多取完这堆，谁拿走场上最后一颗谁获胜；对手 AI 按异或和最优回应，你每一步把异或和留成 0 就能先手必胜；两堆 3·5 / 三堆 3·5·7 / 四堆 2·3·5·7 三关，右上角提示直接选中该动的堆并高亮要取的颗数，取石次数记本机" width="100%"></a><br>
<b>Nim 异或和博弈 · 对弈聪明 AI · 提示直接选中堆与取几颗</b>
</td>
</tr>
</table>

用浏览器打开 `site/index.html` 可以按一级分类筛选浏览全部卡片；推荐用下方[本地原型工作台](#usage)逐张试玩，选中即预览。

<a id="usage"></a>

## 🚀 怎么使用

仓库里的卡是本地高保真原型，**不能直接上传 HTML**。正式上线要走抖音官方 `interest-card-cli` 流程。

### 🖥️ 本地预览全部原型（有一点点编程基础就能跑）

仓库自带一个本地原型工作台：左侧按一级分类列出全部卡片，点哪张右侧就实时预览哪张；底部一键复制一段提示词，发给 WorkBuddy / 豆包工作就能把这张原型改写成官方工程并提审上线。

```bash
git clone https://github.com/chrisSixSixSix/douyin-xqk.git
cd douyin-xqk
npm run dev          # 零依赖、不用 npm install，默认打开 http://localhost:5173
```

- 搜索框按 `/` 聚焦，`↑` `↓` 切换卡片，`S` 随机挑一张，`R` 重载预览；手机宽度下左侧目录收进抽屉。
- 页面每次刷新都会重新扫描 `cards/`，改完原型不用重新构建；`site/index.html` 是同一页面的静态产物，也可以直接双击打开。
- 底部「复制提示词」会自动带上当前卡片的 slug 和发布路线，右侧列出它会替你完成的步骤；复制后的 `node tools/publish-doctor.mjs <slug>` 可再核对一遍发布前清单。

### 🌟 最推荐：让 AI 助手帮你做卡、发卡（新手首选）

不用自己敲命令，也不用先看懂代码。找一个能读写本地文件、运行命令的 AI 助手，例如 **WorkBuddy**、**豆包工作**（同类支持本地文件的 Agent 也可以），复制一段话发给它就行。

1. **打开 AI 助手**：安装并打开 WorkBuddy 或豆包工作，允许它访问本地文件夹和执行命令。
2. **复制下面这段话发给它**，把 `<...>` 里的主题换成你自己的点子（也可以直接发，让它先按你的想法展开）：

```text
请使用 GitHub 项目 https://github.com/chrisSixSixSix/douyin-xqk 帮我做一张抖音兴趣卡并发布。

请先克隆仓库，完整阅读 README.md、docs/开发规范.md、docs/发布教程.md 和 categories.json，严格按里面的规范执行。我想做的兴趣卡主题是：<一句话描述你的想法，例如：一个屏幕变绿就点的反应力小游戏>。

请参考仓库里的 cards/ 卡片和模板，先做一个能直接在浏览器打开玩的高保真原型（343×436 卡面 + 375×812 落地页），遵守仓库里关于标题、拇指区按钮和居中展示的设计规范；原型做好后先给我预览。等我确认后，再按 docs/发布教程.md 的「路线 B：CLI + 本仓库」帮我在我自己的抖音号下创建官方工程、迁移卡片、转存素材、推送并校验、截图验收、做封面、填资料、预检并提交审核。遇到需要我实名认证、在浏览器里授权或点「确认发布」时提醒我。
```

3. **跟着 AI 的提示走**：克隆仓库、查规范、写原型、跑校验、做发布材料这些活它都会替你做；你只需要提前把抖音号实名，并在它提醒时去浏览器点一下授权 / 确认发布。

> 只想把仓库里**已有的卡**发到你自己的抖音？把提示词换成下面这段就行：

```text
请使用 GitHub 项目 https://github.com/chrisSixSixSix/douyin-xqk 帮我把仓库里的「<卡片名或 slug>」发布成我自己的抖音兴趣卡。先克隆仓库并阅读 README.md、docs/开发规范.md 和 docs/发布教程.md，按「路线 B：CLI + 本仓库」执行；需要我实名认证、浏览器授权或点「确认发布」时提醒我。
```

> 第一次用也不用担心环境：直接让 AI 按 `docs/发布教程.md` 先检查 Node.js、`interest-card-cli` 和登录态，缺什么它会一步步带你装好。完整流程和报错见 [`docs/发布教程.md`](docs/发布教程.md)。

### 🛠 手动使用（想自己动手再看）

需要 **Node.js ≥ 22**，仓库脚本零依赖，不需要 `npm install`。

#### 准备一次

- 抖音号满 18 岁并完成实名（未实名时 `create` 会报 `CARD_CREATE_NOT_ALLOWED`）。
- 安装官方 CLI，并登录授权（约 30 天有效；首次登录前先在浏览器访问一次 [AI 工坊](https://creator.douyin.com/creator-micro/ai-application/creator?_withType=true&space=%22ai_ext_personal%22)）：

```bash
npx -y --registry https://registry.npmjs.org/ --@open-dy:registry=https://registry.npmjs.org/ @open-dy/interest-card-cli@beta install --json
interest-card-cli login --platform creator --json
```

- 克隆仓库并体检（Node、CLI、登录态、卡片数量）：

```bash
git clone https://github.com/chrisSixSixSix/douyin-xqk.git
cd douyin-xqk
node tools/publish-doctor.mjs
```

<a id="publish"></a>

#### 上传一张卡（手动发布）

先打印这张卡的发布清单：

```bash
node tools/publish-doctor.mjs <slug>   # 打印这张卡的发布前清单和每一步现成命令
```

1. **建官方工程并拉到本仓库**（每张卡单独建，不复用）：

```bash
interest-card-cli create --blank --json
interest-card-cli pull <projectId> .\cards\<slug>\official --json
cd .\cards\<slug>\official
interest-card-cli rename --name "<卡片中文名>" --json
```

2. **搬入卡面与落地页**：按 [`docs/开发规范.md`](docs/开发规范.md) 把 `cards/<slug>/prototype/index.html` 改写成官方工程——`opencard/src/` 写卡面，`src/` 写落地页，`feed/feed-card.json` 按 Schema 填，`config/card-routing.json` 顶层补 `"cardType": "post"`。图片、音频、字体先用 `interest-card-cli transfer-file <本地文件> --json` 转存为官方地址再写进代码（单文件 ≤ 10 MiB）；`BgMusicUrl` 必填。
3. **推送并校验**：

```bash
interest-card-cli push --message "完成卡面与落地页" --json
interest-card-cli verify --full --json
```

4. **截图验收**：`browser open --shot card`、`browser shot --area face --name face`、`browser open --page landing --shot landing` 三张图必须打开看，按官方 7 项审美评审逐项打分（每项 ≥ 4 分）。
5. **做封面**（1080×1920，首次提审前做好，发布后锁定）：从 `interest-card-cli cover inspect --json` 开始。
6. **填资料**：`interest-card-cli publish config --name "..." --summary "..." --icon <图标地址> --search-alias "..." --search-tag "..." --json`，再用 `interest-card-cli publish config --json` 回读确认非空。
7. **预检并提审**：

```bash
interest-card-cli precheck --json
interest-card-cli publish check --json
interest-card-cli publish submit --json   # 首次返回 confirmUrl，在浏览器打开点「确认发布」
interest-card-cli review status --watch --json
```

8. **上线后看数据**：`interest-card-cli data metrics --range 7d --json`。

- **本地预览原型**：`npm run dev` 打开本地原型工作台（左侧分类挑卡、右侧实时预览、底部复制发布提示词，见[怎么使用](#usage)），或直接打开 `cards/<slug>/prototype/index.html`。
- **新建卡片**：`node tools/new-card.mjs <slug> "<中文名>" --category fun/lucky`（分类可写 `一级id/二级id`，也可写中文如 `"娱乐/好运锦鲤"`）。
- **工具脚本**：`tools/new-card.mjs` 新建卡片、`tools/serve.mjs`（`npm run dev`）启动本地原型工作台、`tools/build-gallery.mjs` 生成工作台 `site/index.html` 与 `catalog.json`、`tools/publish-doctor.mjs` 做环境检查和单卡发布清单。
- 完整流程、报错对照和官方资料见 [`docs/发布教程.md`](docs/发布教程.md)。

<a id="constraints"></a>

## 🧱 约束

### 开发约束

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

### 内容限制

抖音兴趣卡禁止以下受限类目：金融、公益、医疗、号卡、K12 教育、社交、东方玄学、军事、新闻时政、法律、棋牌赌博、负面内容、广告营销、三方引流。同义、变体和包装后的形式同样拦截。

- 东方玄学：算命、占卜、看相、风水、改运禁止；塔罗牌、星座、抽签可以准入，但必须为纯娱乐口径，不宣称预测、占卜或改运。
- 答案之书类只作娱乐或灵感参考、不宣称预测时可以准入。
- 学习类只做兴趣学习和知识科普，不做 K12 学科培训、提分、招生。
- 游戏类只做纯策略或休闲玩法，不做押注、筹码、交易、兑换。
- 落地页需包含「仅供娱乐参考」声明，不提供站外导流，不留联系方式。

---

## 📄 许可

MIT License · 兴趣卡为学习与娱乐内容，签文、测评、抽签结果等仅供参考，不构成预测、医疗、心理或任何专业建议 · 与抖音官方无关。



