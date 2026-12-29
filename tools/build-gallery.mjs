#!/usr/bin/env node
/**
 * 扫描 cards/<slug>/card.json + categories.json
 *   → 生成 cards/catalog.json（含分类解析与统计）
 *   → 生成 site/index.html 画廊（带一级分类筛选）
 * 用法: node tools/build-gallery.mjs
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const CARDS_DIR = path.join(ROOT, 'cards');
const SITE_DIR = path.join(ROOT, 'site');
const CATEGORIES_PATH = path.join(ROOT, 'categories.json');

const STATUS = {
  prototype: { label: '原型', color: '#c9a45e' },
  building: { label: '制作中', color: '#e08a3c' },
  verifying: { label: '验收中', color: '#7fb0c4' },
  in_review: { label: '审核中', color: '#b9a0d8' },
  published: { label: '已上线', color: '#7fbf8a' },
  archived: { label: '已归档', color: '#8a8177' },
};

const IMG_RE = /\.(png|jpe?g|webp|gif|avif)$/i;

function esc(s) {
  return String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

function loadCategories() {
  if (!fs.existsSync(CATEGORIES_PATH)) {
    console.warn('[warn] 缺少 categories.json，所有卡片将显示为未分类');
    return [];
  }
  const data = JSON.parse(fs.readFileSync(CATEGORIES_PATH, 'utf8'));
  return Array.isArray(data.categories) ? data.categories : [];
}

function pickPreview(cardDir) {
  const dir = path.join(cardDir, 'preview');
  if (!fs.existsSync(dir)) return null;
  const files = fs.readdirSync(dir).filter((f) => IMG_RE.test(f)).sort((a, b) => a.localeCompare(b, 'zh-Hans-CN'));
  return files[0] ? `preview/${files[0]}` : null;
}

function resolveCategory(card, cats) {
  const primary = cats.find((c) => c.id === card.category);
  const secondary = primary ? (primary.children || []).find((s) => s.id === card.subcategory) : null;
  return {
    primary: primary || { id: 'uncategorized', name: '未分类' },
    secondary: secondary || { id: 'uncategorized', name: '未分类' },
    known: Boolean(primary && secondary),
  };
}

function readCards(cats) {
  if (!fs.existsSync(CARDS_DIR)) return [];
  const dirs = fs.readdirSync(CARDS_DIR, { withFileTypes: true }).filter((d) => d.isDirectory());
  const cards = [];
  for (const d of dirs) {
    const dir = path.join(CARDS_DIR, d.name);
    const jsonPath = path.join(dir, 'card.json');
    if (!fs.existsSync(jsonPath)) continue;
    try {
      const c = JSON.parse(fs.readFileSync(jsonPath, 'utf8'));
      c.slug = c.slug || d.name;
      c._dir = d.name;
      c._preview = pickPreview(dir);
      c._hasOfficial = fs.existsSync(path.join(dir, 'official'));
      const cat = resolveCategory(c, cats);
      if (!cat.known) console.warn(`[warn] ${c.slug}: 分类 ${c.category || '?'}/${c.subcategory || '?'} 不在 categories.json 中，按未分类展示`);
      c._cat = cat;
      cards.push(c);
    } catch (err) {
      console.warn(`[skip] ${jsonPath}: ${err.message}`);
    }
  }
  cards.sort((a, b) => String(b.createdAt || '').localeCompare(String(a.createdAt || '')) || a.slug.localeCompare(b.slug));
  return cards;
}

function writeCatalog(cards, cats) {
  const byStatus = {};
  const byCategory = {};
  for (const c of cards) {
    byStatus[c.status || 'prototype'] = (byStatus[c.status || 'prototype'] || 0) + 1;
    const k = c._cat.primary.id;
    byCategory[k] = (byCategory[k] || 0) + 1;
  }
  const catalog = {
    generatedAt: new Date().toISOString(),
    total: cards.length,
    byStatus,
    byCategory,
    categories: cats.map((c) => ({ id: c.id, name: c.name, count: byCategory[c.id] || 0 })),
    cards: cards.map(({ _dir, _preview, _hasOfficial, _cat, ...c }) => ({
      ...c,
      categoryName: _cat.primary.name,
      subcategoryName: _cat.secondary.name,
      preview: _preview,
      hasOfficial: _hasOfficial,
    })),
  };
  fs.writeFileSync(path.join(CARDS_DIR, 'catalog.json'), JSON.stringify(catalog, null, 2) + '\n', 'utf8');
  return catalog;
}

function statusBadge(status) {
  const meta = STATUS[status] || { label: status || '未知', color: '#8a8177' };
  return `<span class="status" style="--sc:${meta.color}">${esc(meta.label)}</span>`;
}

function cardHtml(c) {
  const cover = c._preview
    ? `<img src="../cards/${encodeURIComponent(c._dir)}/${encodeURIComponent(c._preview).replace(/%2F/g, '/')}" alt="${esc(c.name)} 预览" loading="lazy" />`
    : `<div class="cover-empty"><span>${esc(c.name || c.slug)}</span></div>`;
  const protoHref = `../cards/${encodeURIComponent(c._dir)}/${(c.prototype || 'prototype/index.html').split('/').map(encodeURIComponent).join('/')}`;
  const readmeHref = `../cards/${encodeURIComponent(c._dir)}/README.md`;
  const tags = (c.tags || []).map((t) => `<span class="tag">#${esc(t)}</span>`).join('');
  const published = c.status === 'published' && c.douyin && c.douyin.url
    ? `<a class="btn ghost" href="${esc(c.douyin.url)}" target="_blank" rel="noopener">抖音作品</a>`
    : '';
  const catLabel = c._cat.known ? `${c._cat.primary.name} · ${c._cat.secondary.name}` : '未分类';
  return `
    <article class="card" data-primary="${esc(c._cat.primary.id)}" data-sub="${esc(c._cat.secondary.id)}">
      <a class="cover" href="${protoHref}" target="_blank" rel="noopener">
        ${cover}
        ${statusBadge(c.status || 'prototype')}
      </a>
      <div class="body">
        <div class="meta"><span class="cat">${esc(catLabel)}</span><span class="dot">·</span><span>v${esc(c.version || '0.1.0')}</span></div>
        <h3><a href="${protoHref}" target="_blank" rel="noopener">${esc(c.name || c.slug)}</a></h3>
        <p class="desc">${esc(c.description || '')}</p>
        <div class="tags">${tags}</div>
        <div class="actions">
          <a class="btn" href="${protoHref}" target="_blank" rel="noopener">打开原型 →</a>
          <a class="btn ghost" href="${readmeHref}" target="_blank" rel="noopener">制作说明</a>
          ${published}
        </div>
      </div>
    </article>`;
}

function pageHtml(catalog, cards, cats) {
  const stats = [
    ['总卡片', cards.length],
    ['一级分类', cats.length],
    ['已上线', catalog.byStatus.published || 0],
    ['原型阶段', catalog.byStatus.prototype || 0],
  ].map(([k, v]) => `<div class="stat"><b>${v}</b><span>${k}</span></div>`).join('');

  const filterBtns = [
    `<button class="filter active" data-filter="all" type="button">全部 <i>${cards.length}</i></button>`,
    ...cats.map((c) => `<button class="filter" data-filter="${esc(c.id)}" type="button">${esc(c.name)} <i>${catalog.byCategory[c.id] || 0}</i></button>`),
  ].join('\n    ');

  const grid = cards.length
    ? cards.map(cardHtml).join('\n')
    : `<div class="empty">还没有卡片。运行 <code>node tools/new-card.mjs &lt;slug&gt; "卡片名" --category fun/lucky</code> 新建第一张。</div>`;

  const categoryTree = cats.map((c) => `<li><b>${esc(c.name)}</b>：${(c.children || []).map((s) => esc(s.name)).join(' · ')}</li>`).join('');

  return `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<title>抖音兴趣卡 · 作品集</title>
<style>
  :root { color-scheme: dark; }
  * { box-sizing: border-box; }
  html { scroll-behavior: smooth; }
  body {
    margin: 0; min-height: 100vh; color: #f2e7d3;
    font-family: "Noto Serif SC", "Songti SC", "PingFang SC", "Microsoft YaHei", serif;
    background:
      radial-gradient(1100px 620px at 12% -10%, rgba(200,72,47,.22), transparent 60%),
      radial-gradient(900px 600px at 92% 0%, rgba(216,177,90,.14), transparent 55%),
      #120c09;
  }
  .wrap { max-width: 1120px; margin: 0 auto; padding: 56px 24px 80px; }
  header.hero { display: flex; flex-wrap: wrap; gap: 28px; align-items: flex-end; justify-content: space-between; margin-bottom: 30px; }
  .hero h1 { margin: 0 0 10px; font-size: clamp(30px, 4.4vw, 46px); letter-spacing: 3px; color: #e8c479; font-weight: 700; }
  .hero p { margin: 0; color: #c8b89c; font-size: 15px; line-height: 1.8; max-width: 580px; }
  .hero .kicker { display: inline-block; margin-bottom: 12px; padding: 4px 12px; border: 1px solid rgba(216,177,90,.4); border-radius: 999px; font-size: 12px; letter-spacing: 2px; color: #d8b15a; }
  .stats { display: flex; gap: 12px; flex-wrap: wrap; }
  .stat { min-width: 84px; padding: 12px 16px; border-radius: 14px; background: rgba(255,255,255,.04); border: 1px solid rgba(216,177,90,.16); text-align: center; }
  .stat b { display: block; font-size: 24px; color: #e8c479; font-family: Georgia, "Times New Roman", serif; }
  .stat span { font-size: 12px; color: #a8987f; }
  .filters { display: flex; flex-wrap: wrap; gap: 8px; margin: 0 0 26px; }
  .filter { cursor: pointer; padding: 7px 14px; border-radius: 999px; font-size: 13px; font-family: inherit; color: #c8b89c; background: rgba(255,255,255,.035); border: 1px solid rgba(216,177,90,.2); transition: all .18s ease; }
  .filter i { font-style: normal; color: #8f8069; margin-left: 3px; font-size: 12px; }
  .filter:hover { border-color: rgba(216,177,90,.5); color: #f2e7d3; }
  .filter.active { color: #120c09; background: linear-gradient(180deg, #e8c479, #c99a45); border-color: transparent; font-weight: 600; }
  .filter.active i { color: rgba(18,12,9,.65); }
  .grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(280px, 1fr)); gap: 24px; }
  .card { background: linear-gradient(180deg, rgba(255,255,255,.055), rgba(255,255,255,.025)); border: 1px solid rgba(216,177,90,.18); border-radius: 20px; overflow: hidden; display: flex; flex-direction: column; transition: transform .25s ease, border-color .25s ease, box-shadow .25s ease; }
  .card:hover { transform: translateY(-4px); border-color: rgba(216,177,90,.5); box-shadow: 0 18px 46px rgba(0,0,0,.45); }
  .cover { position: relative; display: block; aspect-ratio: 4 / 3; background: #1c130e; overflow: hidden; }
  .cover img { width: 100%; height: 100%; object-fit: cover; object-position: top center; display: block; transition: transform .5s ease; }
  .card:hover .cover img { transform: scale(1.035); }
  .cover-empty { position: absolute; inset: 0; display: grid; place-items: center; background: radial-gradient(circle at 50% 35%, #3a2517, #170f0b); color: #d8b15a; font-size: 22px; letter-spacing: 3px; }
  .status { position: absolute; top: 12px; left: 12px; padding: 4px 10px; border-radius: 999px; font-size: 12px; color: #120c09; background: var(--sc, #c9a45e); font-family: "PingFang SC", "Microsoft YaHei", sans-serif; font-weight: 600; }
  .body { padding: 18px 18px 20px; display: flex; flex-direction: column; flex: 1; }
  .meta { font-size: 12px; color: #a8987f; margin-bottom: 8px; }
  .meta .cat { color: #d8b15a; }
  .meta .dot { margin: 0 6px; opacity: .5; }
  .card h3 { margin: 0 0 8px; font-size: 21px; letter-spacing: 1px; }
  .card h3 a { color: #f6ecd7; text-decoration: none; }
  .card h3 a:hover { color: #e8c479; }
  .desc { margin: 0 0 12px; color: #c8b89c; font-size: 13.5px; line-height: 1.7; flex: 1; }
  .tags { display: flex; flex-wrap: wrap; gap: 5px; margin-bottom: 16px; }
  .tag { padding: 2px 8px; border-radius: 999px; font-size: 11.5px; line-height: 1.5; white-space: nowrap; color: #cfa964; background: rgba(216,177,90,.1); border: 1px solid rgba(216,177,90,.2); }
  .actions { display: flex; flex-wrap: wrap; gap: 8px; }
  .btn { display: inline-flex; align-items: center; padding: 8px 14px; border-radius: 999px; font-size: 13px; text-decoration: none; color: #120c09; background: linear-gradient(180deg, #e8c479, #c99a45); font-family: "PingFang SC", "Microsoft YaHei", sans-serif; }
  .btn.ghost { color: #d8b15a; background: transparent; border: 1px solid rgba(216,177,90,.35); }
  .btn:hover { filter: brightness(1.07); }
  .empty, .filter-empty { grid-column: 1 / -1; padding: 40px 24px; text-align: center; color: #a8987f; border: 1px dashed rgba(216,177,90,.3); border-radius: 20px; }
  .filter-empty { margin-top: 4px; }
  section.help { margin-top: 56px; padding: 24px 26px; border-radius: 20px; border: 1px solid rgba(216,177,90,.18); background: rgba(255,255,255,.03); }
  section.help h2 { margin: 0 0 12px; font-size: 19px; color: #e8c479; letter-spacing: 1px; }
  section.help h3 { margin: 20px 0 8px; font-size: 15px; color: #d8b15a; }
  section.help ul { margin: 0; padding-left: 18px; color: #c8b89c; font-size: 14px; line-height: 2; }
  section.help code { padding: 2px 6px; border-radius: 6px; background: rgba(0,0,0,.35); color: #e8c479; font-size: 13px; font-family: Consolas, Menlo, monospace; }
  section.help a { color: #e8c479; }
  footer { margin-top: 36px; color: #7c6f5d; font-size: 12px; text-align: center; }
  [hidden] { display: none !important; }
</style>
</head>
<body>
<div class="wrap">
  <header class="hero">
    <div>
      <span class="kicker">DOUYIN INTEREST CARDS</span>
      <h1>抖音兴趣卡 · 作品集</h1>
      <p>一个仓库干两件事：<strong style="color:#e8c479">收录各类抖音兴趣卡</strong>（两级分类 · 可交互原型 · 素材 · 制作说明），以及<strong style="color:#e8c479">让你把看中的卡发到自己的抖音</strong>（完整发布教程 + 逐条命令清单 + 体检脚本）。内容仅供学习与娱乐参考。</p>
    </div>
    <div class="stats">${stats}</div>
  </header>

  <nav class="filters" id="filters" aria-label="按一级分类筛选">
    ${filterBtns}
  </nav>

  <main class="grid" id="grid">
${grid}
  </main>
  <div class="filter-empty" id="filterEmpty" hidden>这个分类下还没有卡片。</div>

  <section class="help">
    <h2>两级分类</h2>
    <ul>
      ${categoryTree}
    </ul>
    <p style="margin:10px 0 0;color:#8f8069;font-size:13px">完整定义见 <a href="../categories.json">categories.json</a>，归类规则见 <a href="../docs/分类说明.md">docs/分类说明.md</a>。</p>

    <h3>怎么加一张新卡 / 发到抖音？</h3>
    <ul>
      <li>新建：<code>node tools/new-card.mjs &lt;slug&gt; "卡片中文名" --category fun/lucky</code>（<code>--category</code> 填 一级id/二级id）</li>
      <li>刷新画廊：<code>node tools/build-gallery.mjs</code>（改完 <code>card.json</code> 或截图后运行）。</li>
      <li>发布前体检：<code>node tools/publish-doctor.mjs &lt;slug&gt;</code>；完整流程见 <a href="../docs/发布教程.md">docs/发布教程.md</a>。</li>
      <li>动官方工程前先看 <a href="../docs/开发规范.md">docs/开发规范.md</a>；账号 / 报错问题看 <a href="../docs/常见问题.md">docs/常见问题.md</a>。</li>
    </ul>
  </section>

  <footer>自动生成于 ${esc(catalog.generatedAt)} · 运行 node tools/build-gallery.mjs 重新生成</footer>
</div>
<script>
(function () {
  var buttons = Array.prototype.slice.call(document.querySelectorAll('#filters .filter'));
  var cards = Array.prototype.slice.call(document.querySelectorAll('#grid .card'));
  var empty = document.getElementById('filterEmpty');
  function apply(filter) {
    var visible = 0;
    cards.forEach(function (card) {
      var show = filter === 'all' || card.getAttribute('data-primary') === filter;
      card.hidden = !show;
      if (show) visible += 1;
    });
    if (empty) empty.hidden = visible !== 0;
  }
  buttons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      buttons.forEach(function (b) { b.classList.remove('active'); });
      btn.classList.add('active');
      apply(btn.getAttribute('data-filter') || 'all');
    });
  });
})();
</script>
</body>
</html>
`;
}

function main() {
  fs.mkdirSync(SITE_DIR, { recursive: true });
  const cats = loadCategories();
  const cards = readCards(cats);
  const catalog = writeCatalog(cards, cats);
  fs.writeFileSync(path.join(SITE_DIR, 'index.html'), pageHtml(catalog, cards, cats), 'utf8');
  console.log(`[gallery] ${cards.length} 张卡片 → cards/catalog.json + site/index.html`);
  for (const c of cards) console.log(`  - ${c.slug}  ${c.name}  [${c._cat.primary.name}/${c._cat.secondary.name}]  [${c.status || 'prototype'}]`);
}

main();