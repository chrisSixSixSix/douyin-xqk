# 抖音兴趣卡 · 开源作品集（douyin-xqk）

把抖音「兴趣卡」当作开源作品来做：**一个仓库收纳多张卡**，每张卡有自己的高保真可交互原型、预览图、素材原图和制作说明，并配一份从 0 到上线的完整发布教程 + 发布辅助脚本。

> 兴趣卡 = 抖音推荐流 / 搜索 / 侧边栏里能直接玩的 AI 生成互动卡片，由「卡面（Feed 卡片）+ 落地页」两部分组成。

## 从这里开始

- 想看全部卡片：浏览器打开 **`site/index.html`**（画廊，由脚本自动生成）
- 想新做一张卡：`node tools/new-card.mjs my-card "我的卡片" --category "测评 / 娱乐"`
- 想知道怎么发到抖音：看 **`docs/发布教程.md`**
- 动官方工程前先看：`docs/开发规范.md`
- 发布前体检：`node tools/publish-doctor.mjs`（或 `node tools/publish-doctor.mjs <slug>`）

全部只需要 Node.js ≥ 22，无第三方依赖。

## 目录结构

```
douyin-xqk/
├─ cards/                       # 卡库：一张卡一个文件夹
│  ├─ catalog.json              #   卡片索引（自动生成）
│  └─ today-fortune-stick/      #   第一张卡：今日运势签
│     ├─ card.json              #   元数据（名称/分类/状态/标签/发布信息）
│     ├─ README.md              #   玩法、目录、设计要点、待办
│     ├─ prototype/             #   高保真可交互原型（index.html + assets/）
│     ├─ preview/               #   效果截图
│     ├─ assets-src/            #   素材原图
│     └─ official/              #   （待建）interest-card-cli pull 下来的官方工程
├─ templates/card-template/     # 新卡脚手架
├─ tools/
│  ├─ new-card.mjs              #   新建一张卡（复制模板 + 更新画廊）
│  ├─ build-gallery.mjs         #   扫描 cards/ → catalog.json + site/index.html
│  └─ publish-doctor.mjs        #   发布环境体检 / 单卡发布清单
├─ docs/
│  ├─ 发布教程.md               #   从实名到上线的全流程（网页 + CLI 两条路线）
│  ├─ 开发规范.md               #   卡面 / 落地页 / 素材 / 合规红线
│  └─ 常见问题.md               #   实名、登录、报错、审核
├─ site/index.html              # 卡片画廊（自动生成，可直接打开）
├─ package.json
├─ LICENSE（MIT）
└─ .gitignore
```

## 卡片状态

| 状态 | 含义 |
| --- | --- |
| `prototype` | 只有本地高保真 HTML 原型，还没搬进官方工程 |
| `building` | 官方工程已创建，正在搬代码 / 素材 |
| `verifying` | `verify` 与截图验收通过，在做封面 / 资料 |
| `in_review` | 已 `publish submit`，等平台审核 |
| `published` | 已上线（在 `card.json` 的 `douyin` 里记录 projectId / workId / 链接） |
| `archived` | 归档 / 下架 |

## 新增一张卡的流程

```powershell
# 1) 建卡（生成 cards/<slug>/ 骨架并刷新画廊）
node tools/new-card.mjs lucky-color "今日幸运色" --category "抽签 / 娱乐"

# 2) 写高保真原型到 cards/lucky-color/prototype/index.html，截图放 preview/

# 3) 刷新画廊 + 索引
node tools/build-gallery.mjs

# 4) 要发布时看 docs/发布教程.md
node tools/publish-doctor.mjs lucky-color
```

## 版权与开源

- 仓库代码与文档采用 [MIT](LICENSE) 协议。
- 每张卡的图片素材均为原创 / AI 生成，字体走公开 CDN（马善政毛笔楷书、思源宋体）。
- 兴趣卡是娱乐内容：签文、测评等均为娱乐参考，不构成预测、占卜或任何专业建议。