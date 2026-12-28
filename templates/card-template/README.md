# {{name}}

- **slug**：`{{slug}}`
- **分类**：{{categoryName}}（`{{categoryId}}`） · {{subcategoryName}}（`{{subcategoryId}}`）
- **状态**：prototype（只有本地高保真原型）

## 玩法

（一句话说清怎么玩：卡面点什么 → 出什么 → 落地页看什么）

## 目录

| 路径 | 说明 |
| --- | --- |
| `prototype/index.html` | 高保真可交互原型（浏览器直接打开） |
| `prototype/assets/` | 原型用图 |
| `preview/` | 效果截图 |
| `assets-src/` | 素材原图 |
| `official/` | 待创建：`interest-card-cli pull` 下来的官方工程 |

## 设计要点

- 配色：
- 交互：只做点击；卡面有且仅有一个落地页入口。
- 合规：纯娱乐口径，落地页保留「仅供娱乐」声明。

## 待办

- [ ] 写原型 → 截图 → 更新 `card.json`
- [ ] 实名就绪后 `interest-card-cli create --blank` → `pull` 到 `official/`
- [ ] 按 `docs/开发规范.md` 改写卡面与落地页
- [ ] `push` → `verify` → 三图验收 → `cover` → `publish config` → `precheck` → `publish submit`