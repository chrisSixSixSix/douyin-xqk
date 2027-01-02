#!/usr/bin/env node
/**
 * 扫描 cards/<slug>/card.json + categories.json
 *   → 生成 cards/catalog.json（含分类解析与统计）
 *   → 生成 site/index.html「原型工作台」：左侧分类目录 / 右侧实时预览 / 底部发布提示词
 * 用法:
 *   node tools/build-gallery.mjs     # 重建 catalog.json + site/index.html
 *   npm run dev                      # 启动本地工作台（tools/serve.mjs）
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '..');
const CARDS_DIR = path.join(ROOT, 'cards');
const SITE_DIR = path.join(ROOT, 'site');
const CATEGORIES_PATH = path.join(ROOT, 'categories.json');
const REPO_URL = 'https://github.com/chrisSixSixSix/douyin-xqk';

const STATUS = {
  prototype: { label: '原型', color: '#e8c479' },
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
      c._hasReadme = fs.existsSync(path.join(dir, 'README.md'));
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

function writeCatalog(cards, cats, writeFile = true) {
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
    cards: cards.map(({ _dir, _preview, _hasOfficial, _hasReadme, _cat, ...c }) => ({
      ...c,
      categoryName: _cat.primary.name,
      subcategoryName: _cat.secondary.name,
      preview: _preview,
      hasOfficial: _hasOfficial,
    })),
  };
  if (writeFile) fs.writeFileSync(path.join(CARDS_DIR, 'catalog.json'), JSON.stringify(catalog, null, 2) + '\n', 'utf8');
  return catalog;
}

/* ------------------------------------------------------------------ */
/*  页面数据：给浏览器的精简卡片清单（路径相对 site/index.html）           */
/* ------------------------------------------------------------------ */

function encodeRel(rel) {
  return rel.split('/').map(encodeURIComponent).join('/');
}

function buildSiteData(cards, cats) {
  const siteCards = cards.map((c) => {
    const dir = `../cards/${encodeURIComponent(c._dir)}/`;
    const protoRel = c.prototype || 'prototype/index.html';
    const previewRel = c._preview ? encodeRel(c._preview) : null;
    const meta = STATUS[c.status] || { label: c.status || '未知', color: '#8a8177' };
    return {
      slug: c.slug,
      name: c.name || c.slug,
      category: c._cat.primary.id,
      categoryName: c._cat.primary.name,
      subcategory: c._cat.secondary.id,
      subcategoryName: c._cat.secondary.name,
      tags: Array.isArray(c.tags) ? c.tags : [],
      desc: c.description || '',
      status: c.status || 'prototype',
      statusLabel: meta.label,
      statusColor: meta.color,
      version: c.version || '0.1.0',
      createdAt: c.createdAt || '',
      updatedAt: c.updatedAt || '',
      proto: dir + encodeRel(protoRel),
      protoDisplay: `cards/${c._dir}/${protoRel}`,
      preview: previewRel ? dir + previewRel : null,
      readme: c._hasReadme ? dir + 'README.md' : null,
      publishedUrl: c.douyin && c.douyin.url ? c.douyin.url : null,
    };
  });
  const usedIds = new Set(siteCards.map((c) => c.category));
  const usedCats = cats.filter((cat) => usedIds.has(cat.id));
  return {
    generatedAt: new Date().toISOString(),
    repoUrl: REPO_URL,
    total: siteCards.length,
    categoryCount: usedIds.size,
    categories: usedCats.map((cat) => ({ id: cat.id, name: cat.name, description: cat.description || '' })),
    cards: siteCards,
  };
}

/* ------------------------------------------------------------------ */
/*  图标                                                                */
/* ------------------------------------------------------------------ */

const I = {
  search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><circle cx="11" cy="11" r="6.5"/><path d="m16 16 4.2 4.2"/></svg>',
  reload: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M20 12a8 8 0 1 1-2.6-5.9"/><path d="M20 4.5V9h-4.5"/></svg>',
  ext: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17 17 7"/><path d="M9 7h8v8"/></svg>',
  globe: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17M12 3.5c2.6 2.4 4 5.3 4 8.5s-1.4 6.1-4 8.5c-2.6-2.4-4-5.3-4-8.5s1.4-6.1 4-8.5Z"/></svg>',
  copy: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="8.5" y="8.5" width="11" height="11" rx="2.5"/><path d="M15.5 8.5v-2a2 2 0 0 0-2-2h-7a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h2"/></svg>',
  check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>',
  spark: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.8c.5 4.9 2.3 6.7 7.2 7.2-4.9.5-6.7 2.3-7.2 7.2-.5-4.9-2.3-6.7-7.2-7.2 4.9-.5 6.7-2.3 7.2-7.2Z"/><path d="M18.8 14.8c.24 2.2 1.06 3.02 3.26 3.26-2.2.24-3.02 1.06-3.26 3.26-.24-2.2-1.06-3.02-3.26-3.26 2.2-.24 3.02-1.06 3.26-3.26Z" opacity=".65"/></svg>',
  shuffle: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 7h3.4c2 0 3.4 1 4.5 2.9l2.2 3.9c1.1 1.9 2.5 2.9 4.5 2.9H21"/><path d="M3 16.7h3.4c1.2 0 2.2-.4 3-1.2"/><path d="M14.5 8c.8-.7 1.8-1 3-1H21"/><path d="m18.2 4.2 2.8 2.8-2.8 2.8"/><path d="m18.2 13.9 2.8 2.8-2.8 2.8"/></svg>',
  menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h10"/></svg>',
  github: '<svg viewBox="0 0 16 16" width="14" height="14" fill="currentColor" aria-hidden="true"><path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0 0 16 8c0-4.42-3.58-8-8-8Z"/></svg>',
  arr: '<svg class="arr" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17 17 7"/><path d="M9 7h8v8"/></svg>',
};

/* ------------------------------------------------------------------ */
/*  浏览器端脚本（写成真实函数再 toString 注入，避免模板字符串转义问题）    */
/* ------------------------------------------------------------------ */

function clientMain() {
  'use strict';
  var DATA = window.__XQK__ || { categories: [], cards: [] };
  var $ = function (id) { return document.getElementById(id); };
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c];
    });
  }
  function pad2(n) { return n < 10 ? '0' + n : String(n); }
  function norm(s) { return String(s || '').toLowerCase(); }

  var catOrder = DATA.categories.map(function (c) { return c.id; });
  var catInfo = {};
  DATA.categories.forEach(function (c) { catInfo[c.id] = c; });

  // 展示顺序：按 categories.json 的一级分类顺序，同类内按创建时间从早到晚
  var cards = DATA.cards.slice().sort(function (a, b) {
    var ia = catOrder.indexOf(a.category), ib = catOrder.indexOf(b.category);
    if (ia < 0) ia = 999;
    if (ib < 0) ib = 999;
    if (ia !== ib) return ia - ib;
    var d = String(a.createdAt || '').localeCompare(String(b.createdAt || ''));
    if (d) return d;
    return String(a.name || '').localeCompare(String(b.name || ''), 'zh-Hans-CN');
  });
  var bySlug = {};
  cards.forEach(function (c, i) { c._idx = i + 1; bySlug[c.slug] = c; });

  // 分类（以卡片里实际出现的为准，不在 categories.json 的归到「未分类」）
  var cats = [];
  var catCount = {};
  cards.forEach(function (c) {
    var id = catInfo[c.category] ? c.category : '__uncat';
    c._cat = id;
    if (!catCount[id]) { catCount[id] = 0; cats.push(id); }
    catCount[id] += 1;
  });
  cats.sort(function (a, b) {
    var ia = catOrder.indexOf(a), ib = catOrder.indexOf(b);
    if (ia < 0) ia = 999;
    if (ib < 0) ib = 999;
    return ia - ib;
  });
  function catName(id) { return id === '__uncat' ? '未分类' : (catInfo[id] ? catInfo[id].name : id); }

  var state = { query: '', selected: null, cat: 'all', seq: 0, pending: 0, frameUrl: '', frameBooted: false };
  var sidebarEl = $('sidebar'), catsEl = $('cats'), elCatalog = $('catalog'), listHead = $('listHead'),
      elFrame = $('frame'), elStage = $('stage'), elViewport = $('viewport'), elPlaceholder = $('vpPlaceholder'),
      elSearch = $('searchInput'), elToast = $('toast'), elToastText = $('toastText');

  /* ---------- 分类列表 ---------- */

  function renderCats() {
    var html = '<button class="cat-btn' + (!state.query && state.cat === 'all' ? ' active' : '') + '" type="button" data-cat="all">' +
      '<span class="c-name">全部</span><span class="c-count">' + cards.length + '</span></button>';
    cats.forEach(function (id) {
      html += '<button class="cat-btn' + (!state.query && state.cat === id ? ' active' : '') + '" type="button" data-cat="' + esc(id) + '">' +
        '<span class="c-name">' + esc(catName(id)) + '</span><span class="c-count">' + catCount[id] + '</span></button>';
    });
    catsEl.innerHTML = html;
  }

  function syncCats() {
    var btns = catsEl.querySelectorAll('.cat-btn');
    for (var i = 0; i < btns.length; i++) {
      var id = btns[i].getAttribute('data-cat');
      btns[i].classList.toggle('active', !state.query && id === state.cat);
    }
  }

  /* ---------- 卡片列表 ---------- */

  function matches(c, q) {
    if (!q) return true;
    var hay = norm([c.name, c.slug, c.categoryName, c.subcategoryName, (c.tags || []).join(' '), c.desc || ''].join(' '));
    var toks = q.split(/\s+/);
    for (var i = 0; i < toks.length; i++) { if (toks[i] && hay.indexOf(toks[i]) < 0) return false; }
    return true;
  }

  function currentList() {
    if (state.query) return cards.filter(function (c) { return matches(c, state.query); });
    if (state.cat === 'all') return cards.slice();
    return cards.filter(function (c) { return c._cat === state.cat; });
  }

  function markName(text, q) {
    if (!q) return esc(text);
    var lower = norm(text), pos = lower.indexOf(q);
    if (pos < 0) return esc(text);
    return esc(text.slice(0, pos)) + '<mark>' + esc(text.slice(pos, pos + q.length)) + '</mark>' + esc(text.slice(pos + q.length));
  }

  function renderCatalog() {
    var q = state.query;
    var list = currentList();
    var searching = !!q;
    var html = '';
    if (listHead) {
      listHead.innerHTML = '<span>' + (searching ? '搜索结果' : (state.cat === 'all' ? '全部卡片' : esc(catName(state.cat)))) + '</span>' +
        '<i>' + list.length + (searching ? ' 条' : ' 张') + '</i>';
    }
    if (!list.length) {
      html = '<div class="cat-empty">没有找到 <b>“' + esc(q) + '”</b> 相关的卡片<br>换个卡片名、分类或标签试试</div>';
    } else {
      html = '<div class="card-list">';
      list.forEach(function (c) {
        var sub = searching ? c.categoryName : c.subcategoryName;
        html += '<button class="card-item" type="button" data-slug="' + esc(c.slug) + '" title="' + esc(c.name + ' · ' + c.categoryName + ' / ' + c.subcategoryName) + '">' +
          '<span class="num">' + pad2(c._idx) + '</span>' +
          '<span class="nm">' + markName(c.name, q) + '</span>' +
          '<span class="sub">' + esc(sub) + '</span></button>';
      });
      html += '</div>';
    }
    elCatalog.innerHTML = html;
    var sideCount = $('sideCount');
    if (sideCount) sideCount.textContent = searching ? list.length + ' 条' : String(cards.length);
    syncActive(false);
  }

  function syncActive(scroll) {
    var prev = elCatalog.querySelector('.card-item.active');
    if (prev) { prev.classList.remove('active'); prev.removeAttribute('aria-current'); }
    if (!state.selected) return;
    var cur = elCatalog.querySelector('.card-item[data-slug="' + state.selected + '"]');
    if (cur) {
      cur.classList.add('active');
      cur.setAttribute('aria-current', 'true');
      if (scroll) {
        var cr = cur.getBoundingClientRect(), pr = elCatalog.getBoundingClientRect();
        if (cr.top < pr.top || cr.bottom > pr.bottom) cur.scrollIntoView({ block: 'nearest' });
      }
    }
  }

  function visibleSlugs() {
    var out = [];
    var nodes = elCatalog.querySelectorAll('.card-item');
    for (var i = 0; i < nodes.length; i++) out.push(nodes[i].getAttribute('data-slug'));
    return out;
  }

  /* ---------- 卡片详情 & 预览 ---------- */

  function buildPrompt(c) {
    return '请用当前 douyin-xqk 仓库把 cards/' + c.slug + '/ 的《' + c.name + '》发布成我抖音号下的正式兴趣卡：先读 README.md、docs/开发规范.md、docs/发布教程.md 和该卡的 README.md，按「路线 B：CLI + 本仓库」完成 建工程 → 迁移卡面与落地页 → 转存素材 → push/verify → 截图验收 → 封面 → 资料 → 提审；需要我实名、授权或确认时提醒我。';
  }

  function setText(id, txt) { var el = $(id); if (el) el.textContent = txt; }

  function loadPreview(c) {
    var seq = ++state.seq;
    state.pending = seq;
    elStage.classList.remove('is-ready');
    if (c.preview) { elPlaceholder.src = c.preview; elPlaceholder.style.display = ''; }
    else { elPlaceholder.removeAttribute('src'); elPlaceholder.style.display = 'none'; }
    var url = c.proto + (c.proto.indexOf('?') >= 0 ? '&' : '?') + 'r=' + Date.now();
    state.frameUrl = url;
    var abs = new URL(url, location.href).href;
    // 用 location.replace 驱动 iframe，避免每次切卡都给浏览器历史塞一条 iframe 记录（否则后退要按好几次）
    try {
      var win = elFrame.contentWindow;
      if (win && (state.frameBooted || win.location.href === 'about:blank')) {
        state.frameBooted = true;
        win.location.replace(abs);
        return;
      }
    } catch (e) {}
    state.frameBooted = true;
    elFrame.src = abs;
  }

  elFrame.addEventListener('load', function () {
    if (!state.frameBooted || !state.frameUrl) return;
    var seq = state.pending;
    setTimeout(function () {
      if (seq !== state.seq) return;
      elStage.classList.add('is-ready');
    }, 140);
  });

  function reloadPreview() {
    var c = bySlug[state.selected];
    if (!c) return;
    loadPreview(c);
    var rb = $('reloadBtn');
    rb.classList.remove('spin-once');
    void rb.offsetWidth;
    rb.classList.add('spin-once');
  }

  function selectCard(slug, opts) {
    opts = opts || {};
    var c = bySlug[slug];
    if (!c) return;
    var changed = state.selected !== slug;
    if (!changed && !opts.reload) return;
    if (document.body.classList.contains('drawer-open')) document.body.classList.remove('drawer-open');

    if (changed) {
      state.selected = slug;
      try { localStorage.setItem('xqk:last', slug); } catch (e) {}
      if (opts.hash !== false) {
        var h = '#/card/' + encodeURIComponent(slug);
        if (location.hash !== h) {
          try { history.pushState(null, '', h); } catch (e) { location.hash = h; }
        }
      }
      if (!state.query) {
        if (opts.switchCat) {
          if (state.cat !== c._cat) { state.cat = c._cat; syncCats(); renderCatalog(); }
        } else if (state.cat !== 'all' && state.cat !== c._cat) {
          state.cat = c._cat; syncCats(); renderCatalog();
        }
      }

      document.title = c.name + ' · 抖音兴趣卡原型工作台';
      setText('cardTitle', c.name);
      var st = $('cardStatus');
      if (st) { setText('cardStatusText', c.statusLabel); st.style.setProperty('--sc', c.statusColor || '#e8c479'); }
      setText('cardVersion', 'v' + (c.version || '0.1.0'));
      $('cardCrumb').innerHTML = '<span class="cb">' + esc(c.categoryName) + '</span><span class="slash">/</span><span class="cs">' + esc(c.subcategoryName) + '</span>';
      $('cardTags').innerHTML = (c.tags || []).slice(0, 5).map(function (t) { return '<span class="tag">#' + esc(t) + '</span>'; }).join('');
      var desc = $('cardDesc');
      desc.textContent = c.desc || '';
      desc.title = c.desc || '';
      var rb = $('readmeBtn');
      if (c.readme) { rb.href = c.readme; rb.classList.remove('is-off'); rb.removeAttribute('tabindex'); }
      else { rb.removeAttribute('href'); rb.classList.add('is-off'); rb.setAttribute('tabindex', '-1'); }
      $('openBtn').href = c.proto;
      $('chromeOpen').href = c.proto;
      setText('urlText', c.protoDisplay || ('cards/' + c.slug + '/prototype/index.html'));
      var prompt = buildPrompt(c);
      $('promptText').innerHTML = esc(prompt).replace('cards/' + c.slug + '/', '<code>cards/' + c.slug + '/</code>');
      var doctorCmd = 'node tools/publish-doctor.mjs ' + c.slug;
      setText('doctorCmd', doctorCmd);
      var dc = $('doctorCmd');
      if (dc) dc.title = doctorCmd;
      var db = $('douyinBtn');
      if (c.publishedUrl) { db.href = c.publishedUrl; db.hidden = false; } else { db.hidden = true; db.removeAttribute('href'); }

      var head = $('cardHead');
      head.classList.remove('swap');
      void head.offsetWidth;
      head.classList.add('swap');
      syncActive(true);
    }
    loadPreview(c);
  }

  /* ---------- 分类切换 / 搜索 ---------- */

  function clearSearch() {
    elSearch.value = '';
    state.query = '';
    var c = bySlug[state.selected];
    if (c) state.cat = c._cat;
    syncCats();
    renderCatalog();
    syncActive(true);
  }

  function setCategory(id) {
    if (state.query) { elSearch.value = ''; state.query = ''; }
    state.cat = id;
    syncCats();
    renderCatalog();
    var list = currentList();
    if (!list.length) return;
    var inList = list.some(function (c) { return c.slug === state.selected; });
    if (!inList) selectCard(list[0].slug, { keepCat: true });
    else syncActive(true);
  }

  function ensureSearchSelection() {
    if (!state.query) return;
    var list = currentList();
    if (!list.length) return;
    var inList = list.some(function (c) { return c.slug === state.selected; });
    if (!inList) selectCard(list[0].slug, { keepCat: true });
  }

  var searchTimer = 0;
  elSearch.addEventListener('input', function () {
    clearTimeout(searchTimer);
    searchTimer = setTimeout(function () {
      state.query = norm(elSearch.value).trim();
      syncCats();
      renderCatalog();
      if (state.query) ensureSearchSelection();
      else {
        var c = bySlug[state.selected];
        if (c) state.cat = c._cat;
        syncCats();
        renderCatalog();
        syncActive(true);
      }
    }, 90);
  });
  elSearch.addEventListener('keydown', function (e) {
    if (e.key === 'Enter') { e.preventDefault(); elSearch.blur(); }
  });

  function moveSelection(delta) {
    var list = visibleSlugs();
    if (!list.length) return;
    var i = list.indexOf(state.selected);
    var n = i < 0 ? (delta > 0 ? 0 : list.length - 1) : (i + delta + list.length) % list.length;
    selectCard(list[n], { scroll: true });
  }

  function shuffle() {
    if (cards.length < 2) return;
    var pool = cards.filter(function (c) { return c.slug !== state.selected; });
    var pick = pool[Math.floor(Math.random() * pool.length)];
    selectCard(pick.slug, { switchCat: true });
  }

  /* ---------- 复制 & 轻提示 ---------- */

  function copyText(text, done) {
    function fallback() {
      var ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.left = '-9999px';
      ta.style.top = '0';
      document.body.appendChild(ta);
      ta.focus();
      ta.select();
      ta.setSelectionRange(0, ta.value.length);
      var ok = false;
      try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
      document.body.removeChild(ta);
      done(ok);
    }
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(function () { done(true); }, fallback);
    } else fallback();
  }

  var toastTimer = 0;
  function toast(msg) {
    elToastText.textContent = msg;
    elToast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { elToast.classList.remove('show'); }, 2300);
  }

  $('copyPromptBtn').addEventListener('click', function () {
    var c = bySlug[state.selected];
    if (!c) return;
    var btn = this, label = btn.querySelector('.btn-label');
    copyText(buildPrompt(c), function (ok) {
      if (!ok) { toast('复制失败，请手动选中提示词复制'); return; }
      btn.classList.add('copied');
      label.textContent = '已复制';
      clearTimeout(btn._t);
      btn._t = setTimeout(function () { btn.classList.remove('copied'); label.textContent = '复制提示词'; }, 1900);
      toast('已复制提示词，去发给 WorkBuddy 或豆包工作吧');
    });
  });

  $('copyCmdBtn').addEventListener('click', function () {
    var c = bySlug[state.selected];
    if (!c) return;
    var btn = this;
    copyText('node tools/publish-doctor.mjs ' + c.slug, function (ok) {
      if (!ok) { toast('复制失败'); return; }
      btn.classList.add('copied');
      clearTimeout(btn._t);
      btn._t = setTimeout(function () { btn.classList.remove('copied'); }, 1600);
      toast('已复制发布前体检命令');
    });
  });

  /* ---------- 交互绑定 ---------- */

  $('shuffleBtn').addEventListener('click', shuffle);
  $('reloadBtn').addEventListener('click', reloadPreview);
  $('menuBtn').addEventListener('click', function () { document.body.classList.toggle('drawer-open'); });
  $('scrim').addEventListener('click', function () { document.body.classList.remove('drawer-open'); });

  catsEl.addEventListener('click', function (e) {
    var btn = e.target.closest ? e.target.closest('.cat-btn') : null;
    if (!btn) return;
    var id = btn.getAttribute('data-cat');
    if (!state.query && id === state.cat) return;
    setCategory(id);
  });

  elCatalog.addEventListener('click', function (e) {
    var item = e.target.closest ? e.target.closest('.card-item') : null;
    if (item) selectCard(item.getAttribute('data-slug'), { keepCat: true });
  });

  /* ---------- 预览自适应缩放 ---------- */

  function fitFrame() {
    var w = elViewport.clientWidth, h = elViewport.clientHeight;
    if (!w || !h) return;
    var vw = w < 640 ? 1024 : 1280;
    var scale = w / vw;
    elFrame.style.width = vw + 'px';
    elFrame.style.height = Math.ceil(h / scale) + 'px';
    elFrame.style.transform = 'scale(' + scale + ')';
  }
  if (typeof ResizeObserver !== 'undefined') new ResizeObserver(fitFrame).observe(elViewport);
  window.addEventListener('resize', fitFrame);

  /* ---------- 路由 ---------- */

  function slugFromHash() {
    var m = /^#\/card\/([^/?#]+)/.exec(location.hash || '');
    if (!m) return null;
    try { return decodeURIComponent(m[1]); } catch (e) { return null; }
  }
  function syncFromHash() {
    var s = slugFromHash();
    if (s && bySlug[s] && s !== state.selected) selectCard(s, { hash: false, switchCat: true });
  }
  window.addEventListener('popstate', syncFromHash);
  window.addEventListener('hashchange', syncFromHash);

  /* ---------- 键盘快捷键 ---------- */

  document.addEventListener('keydown', function (e) {
    if ((e.metaKey || e.ctrlKey) && (e.key === 'k' || e.key === 'K')) {
      e.preventDefault(); elSearch.focus(); elSearch.select(); return;
    }
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    var tag = (e.target && e.target.tagName || '').toLowerCase();
    var typing = tag === 'input' || tag === 'textarea' || (e.target && e.target.isContentEditable);
    if (e.key === '/') {
      if (typing) return;
      e.preventDefault(); elSearch.focus(); elSearch.select(); return;
    }
    if (e.key === 'Escape') {
      if (state.query || document.activeElement === elSearch) clearSearch();
      if (document.activeElement === elSearch) elSearch.blur();
      document.body.classList.remove('drawer-open');
      return;
    }
    if (e.key === 'ArrowDown') { e.preventDefault(); moveSelection(1); return; }
    if (e.key === 'ArrowUp') { e.preventDefault(); moveSelection(-1); return; }
    if (typing) return;
    if (e.key === 's' || e.key === 'S') { e.preventDefault(); shuffle(); return; }
    if (e.key === 'r' || e.key === 'R') { e.preventDefault(); reloadPreview(); return; }
  });

  /* ---------- 启动 ---------- */

  var initial = slugFromHash();
  if (!initial || !bySlug[initial]) {
    var last = null;
    try { last = localStorage.getItem('xqk:last'); } catch (e) {}
    initial = last && bySlug[last] ? last : (cards.length ? cards[0].slug : null);
  }
  if (initial) state.cat = bySlug[initial]._cat;
  renderCats();
  renderCatalog();
  fitFrame();
  if (initial) selectCard(initial, { hash: false, switchCat: true });
}

/* ------------------------------------------------------------------ */
/*  页面模板                                                            */
/* ------------------------------------------------------------------ */

function inlineJson(data) {
  return JSON.stringify(data)
    .replace(/</g, '\\u003c')
    .replace(/\u2028/g, '\\u2028')
    .replace(/\u2029/g, '\\u2029');
}

function pageHtml(data) {
  const favicon = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Crect width='64' height='64' rx='16' fill='%23eab75f'/%3E%3Ctext x='32' y='45' font-size='38' font-weight='900' text-anchor='middle' fill='%23231406' font-family='serif'%3E卡%3C/text%3E%3C/svg%3E";
  return `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<title>抖音兴趣卡 · 原型工作台</title>
<meta name="description" content="douyin-xqk 原型工作台：左侧按分类挑卡，右侧实时预览高保真原型，底部一键复制给 WorkBuddy / 豆包工作的发布提示词。" />
<link rel="icon" href="${favicon}" />
<link rel="preconnect" href="https://miaoda.feishu.cn" crossorigin />
<link rel="stylesheet" href="https://miaoda.feishu.cn/fonts/css2?family=Noto+Sans+SC:wght@400;500;600;700&family=Noto+Serif+SC:wght@600;700;900&family=JetBrains+Mono:wght@400;500;600&display=swap" />
<style>
  :root{
    --sans:"Noto Sans SC","PingFang SC","HarmonyOS Sans SC","Microsoft YaHei",system-ui,-apple-system,sans-serif;
    --serif:"Noto Serif SC","Songti SC","STSong","SimSun",serif;
    --mono:"JetBrains Mono","SFMono-Regular","Cascadia Code",Consolas,"Liberation Mono",Menlo,monospace;
    --ink:#f2ede3;
    --ink-2:#bcb6aa;
    --ink-3:#8a857b;
    --gold:#e8c479;
    --gold-2:#f6dda4;
    --ember:#ff6a3d;
    --line:rgba(255,255,255,.07);
    --line-2:rgba(255,255,255,.12);
    color-scheme:dark;
  }
  *{box-sizing:border-box}
  html,body{height:100%}
  body{
    margin:0;
    padding:10px;
    height:100%;
    font-family:var(--sans);
    color:var(--ink);
    background:
      radial-gradient(1100px 700px at 8% -12%, rgba(255,106,61,.16), transparent 60%),
      radial-gradient(900px 600px at 96% -8%, rgba(232,196,121,.10), transparent 55%),
      radial-gradient(800px 500px at 60% 115%, rgba(99,210,196,.05), transparent 60%),
      #07070a;
    overflow:hidden;
    -webkit-font-smoothing:antialiased;
    text-rendering:optimizeLegibility;
  }
  button{font-family:inherit}
  a{color:inherit}
  ::selection{background:rgba(232,196,121,.28); color:#fff}
  mark{background:rgba(232,196,121,.22); color:#ffe9b8; border-radius:3px; padding:0 1px}
  [hidden]{display:none !important}
  .catalog{scrollbar-width:thin; scrollbar-color:rgba(255,255,255,.14) transparent}
  .catalog::-webkit-scrollbar,.prompt-box::-webkit-scrollbar{width:8px; height:8px}
  .catalog::-webkit-scrollbar-thumb,.prompt-box::-webkit-scrollbar-thumb{background:rgba(255,255,255,.10); border-radius:8px; border:2px solid transparent; background-clip:padding-box}

  /* ---------- 外壳 ---------- */
  .app{
    position:relative;
    height:100%;
    display:flex; flex-direction:column;
    background:linear-gradient(180deg,#101017 0%,#0c0c11 100%);
    border:1px solid rgba(255,255,255,.09);
    border-radius:20px;
    overflow:hidden;
    box-shadow:0 48px 120px -40px rgba(0,0,0,.9), 0 0 0 1px rgba(0,0,0,.5), inset 0 1px 0 rgba(255,255,255,.06);
    isolation:isolate;
  }
  .app::before{content:""; position:absolute; inset:0; pointer-events:none; z-index:0;
    background:radial-gradient(700px 260px at 12% 0%, rgba(232,196,121,.06), transparent 70%);}

  /* ---------- 顶栏 ---------- */
  .topbar{position:relative; z-index:2; height:58px; flex:none; display:grid; grid-template-columns:1fr minmax(240px,420px) 1fr; align-items:center; gap:16px; padding:0 18px; border-bottom:1px solid var(--line); background:rgba(255,255,255,.012)}
  .brand{display:flex; align-items:center; gap:11px; min-width:0}
  .menu-btn{display:none; width:32px; height:32px; border-radius:9px; border:1px solid var(--line); background:rgba(255,255,255,.03); color:var(--ink-2); place-items:center; cursor:pointer; flex:none}
  .menu-btn svg{width:16px; height:16px}
  .brand-mark{width:30px; height:30px; flex:none; border-radius:9px; display:grid; place-items:center; font-family:var(--serif); font-weight:900; font-size:16px; color:#231406; background:linear-gradient(140deg,#ffe2a1 0%,#edb45c 48%,#f07a44 100%); box-shadow:0 6px 18px -6px rgba(255,120,60,.55), inset 0 1px 0 rgba(255,255,255,.6); line-height:1}
  .brand-text{display:flex; align-items:baseline; gap:8px; white-space:nowrap}
  .brand-text strong{font-size:15px; font-weight:700; letter-spacing:.04em; color:#f8f2e6}
  .brand-text .brand-sub{font-size:12.5px; color:var(--ink-3); letter-spacing:.06em}
  .brand-repo{font-family:var(--mono); font-size:10.5px; color:var(--ink-3); border:1px solid var(--line); padding:2px 7px; border-radius:6px; background:rgba(255,255,255,.02); margin-left:2px}
  .search{position:relative; display:flex; align-items:center; height:36px; border-radius:10px; background:rgba(0,0,0,.28); border:1px solid var(--line); padding:0 10px 0 11px; gap:8px; transition:border-color .16s, box-shadow .16s, background .16s}
  .search:focus-within{border-color:rgba(232,196,121,.55); box-shadow:0 0 0 3px rgba(232,196,121,.10); background:rgba(0,0,0,.38)}
  .search > svg{width:15px; height:15px; flex:none; color:var(--ink-3)}
  .search input{flex:1; min-width:0; height:100%; background:none; border:0; outline:0; color:var(--ink); font-family:inherit; font-size:13px; letter-spacing:.01em}
  .search input::placeholder{color:#726e66}
  .search input::-webkit-search-cancel-button{display:none}
  .search kbd{flex:none; font-family:var(--mono); font-size:10.5px; color:var(--ink-3); width:20px; height:20px; display:grid; place-items:center; border:1px solid var(--line-2); border-bottom-width:2px; border-radius:5px; background:rgba(255,255,255,.03)}
  .top-actions{display:flex; align-items:center; justify-content:flex-end; gap:14px}
  .top-stat{font-size:11.5px; color:var(--ink-3); white-space:nowrap; letter-spacing:.02em}
  .top-stat b{font-family:var(--mono); font-weight:500; color:var(--ink-2); font-size:12px; margin:0 3px}
  .top-stat .sep{display:inline-block; width:1px; height:10px; background:var(--line-2); margin:0 8px; vertical-align:-1px}
  .gh-link{display:inline-flex; align-items:center; gap:6px; font-size:12px; color:var(--ink-2); text-decoration:none; padding:6px 10px; border-radius:8px; border:1px solid transparent; transition:all .16s; white-space:nowrap}
  .gh-link:hover{color:#fff; border-color:var(--line-2); background:rgba(255,255,255,.04)}
  .gh-link .arr{width:11px; height:11px; color:var(--ink-3)}

  /* ---------- 主体 ---------- */
  .body{position:relative; z-index:1; flex:1; min-height:0; display:grid; grid-template-columns:270px minmax(0,1fr)}

  /* ---------- 左侧：分类 + 卡片 ---------- */
  .sidebar{display:flex; flex-direction:column; min-height:0; border-right:1px solid var(--line); background:rgba(0,0,0,.16)}
  .side-head{flex:none; display:flex; align-items:center; justify-content:space-between; padding:14px 14px 8px 18px}
  .side-title{display:flex; align-items:center; gap:8px; font-size:11.5px; font-weight:600; letter-spacing:.16em; color:var(--ink-3)}
  .side-count{font-family:var(--mono); font-weight:500; letter-spacing:0; font-size:10.5px; color:#d7b877; background:rgba(232,196,121,.10); border:1px solid rgba(232,196,121,.22); border-radius:999px; padding:1px 7px}
  .icon-btn{width:28px; height:28px; flex:none; display:grid; place-items:center; border-radius:8px; border:0; background:transparent; color:var(--ink-3); cursor:pointer; transition:background .15s,color .15s; text-decoration:none}
  .icon-btn svg{width:15px; height:15px}
  .icon-btn:hover{background:rgba(255,255,255,.07); color:var(--ink)}
  .icon-btn:active{transform:scale(.94)}
  .cats{flex:none; display:flex; flex-direction:column; gap:1px; padding:0 10px 10px; border-bottom:1px solid var(--line)}
  .cat-btn{display:flex; align-items:center; gap:8px; width:100%; height:29px; padding:0 9px; border:0; border-radius:8px; background:transparent; color:var(--ink-2); cursor:pointer; font-size:12.5px; letter-spacing:.04em; text-align:left; transition:background .14s,color .14s,box-shadow .14s}
  .cat-btn .c-name{font-weight:500}
  .cat-btn .c-count{margin-left:auto; font-family:var(--mono); font-size:10.5px; color:var(--ink-3); font-weight:400}
  .cat-btn:hover{background:rgba(255,255,255,.045); color:var(--ink)}
  .cat-btn.active{background:linear-gradient(90deg, rgba(232,196,121,.15), rgba(232,196,121,.03)); color:#fff2d7; box-shadow:inset 0 0 0 1px rgba(232,196,121,.18)}
  .cat-btn.active .c-count{color:#d9b777}
  .list-head{flex:none; display:flex; align-items:center; justify-content:space-between; padding:11px 18px 6px; font-size:11px; letter-spacing:.16em; color:var(--ink-3); font-weight:600}
  .list-head i{font-style:normal; letter-spacing:0; font-family:var(--mono); font-size:10px; color:#6e6a61; font-weight:400}
  .catalog{flex:1; min-height:0; overflow-y:auto; padding:0 10px 14px; overscroll-behavior:contain}
  .card-list{display:flex; flex-direction:column; gap:1px}
  .card-item{position:relative; width:100%; display:flex; align-items:center; gap:9px; height:34px; padding:0 9px 0 10px; border:0; border-radius:8px; background:transparent; color:var(--ink-2); cursor:pointer; text-align:left; transition:background .14s,color .14s}
  .card-item .num{flex:none; width:19px; font-family:var(--mono); font-size:10px; color:#6e6a61; letter-spacing:-.02em}
  .card-item .nm{flex:1; min-width:0; font-size:13px; font-weight:500; letter-spacing:.02em; white-space:nowrap; overflow:hidden; text-overflow:ellipsis}
  .card-item .sub{flex:none; font-size:10.5px; color:#6e6a61; letter-spacing:.02em; max-width:72px; white-space:nowrap; overflow:hidden; text-overflow:ellipsis}
  .card-item:hover{background:rgba(255,255,255,.045); color:var(--ink)}
  .card-item.active{background:linear-gradient(90deg, rgba(232,196,121,.17) 0%, rgba(232,196,121,.04) 100%); color:#fff4dc}
  .card-item.active .num{color:var(--gold)}
  .card-item.active .sub{color:#a8946b}
  .card-item.active::before{content:""; position:absolute; left:0; top:8px; bottom:8px; width:2.5px; border-radius:3px; background:linear-gradient(180deg,#ffe1a0,#eb9a4b)}
  .card-item:focus-visible, .cat-btn:focus-visible, .btn:focus-visible, .icon-btn:focus-visible{outline:2px solid rgba(232,196,121,.75); outline-offset:1px}
  .cat-empty{padding:34px 10px; text-align:center; font-size:12.5px; color:var(--ink-3); line-height:1.9}
  .cat-empty b{color:var(--ink-2); font-weight:600}
  .side-foot{flex:none; display:flex; align-items:center; gap:12px; padding:10px 16px; border-top:1px solid var(--line); font-size:10.5px; color:#77736a; white-space:nowrap}
  .side-foot kbd{font-family:var(--mono); font-size:9.5px; color:var(--ink-3); border:1px solid var(--line); border-radius:4px; padding:0 4px; margin-right:2px; background:rgba(255,255,255,.025); display:inline-block; line-height:15px}

  /* ---------- 右侧：详情 + 预览 + 发布 ---------- */
  .main{min-width:0; min-height:0; display:flex; flex-direction:column; gap:12px; padding:15px 18px 16px}
  .card-head{flex:none; display:flex; align-items:flex-start; justify-content:space-between; gap:18px}
  .head-main{min-width:0}
  .head-title{display:flex; align-items:center; gap:10px; flex-wrap:wrap}
  .head-title h1{margin:0; font-family:var(--serif); font-size:25px; font-weight:700; letter-spacing:.06em; line-height:1.22; color:#f9f2e2; background:linear-gradient(180deg,#fffaf0 20%,#ead8b3 100%); -webkit-background-clip:text; background-clip:text; -webkit-text-fill-color:transparent}
  .badge{display:inline-flex; align-items:center; gap:5px; height:21px; padding:0 8px; border-radius:999px; font-size:10.5px; font-weight:500; letter-spacing:.06em; color:var(--ink-2); border:1px solid var(--line-2); background:rgba(255,255,255,.03); white-space:nowrap}
  .badge i{width:6px; height:6px; border-radius:50%; background:var(--sc,#e8c479); box-shadow:0 0 8px var(--sc,#e8c479)}
  .ver{font-family:var(--mono); font-size:10.5px; color:var(--ink-3); border:1px solid var(--line); border-radius:5px; padding:1px 6px; line-height:16px}
  .head-meta{display:flex; align-items:center; gap:10px; flex-wrap:wrap; margin-top:8px; font-size:12px}
  .crumb{display:inline-flex; align-items:center; gap:6px; font-weight:500; letter-spacing:.04em}
  .crumb .cb{color:#e3bd74}
  .crumb .slash{color:#5f5b54}
  .crumb .cs{color:var(--ink-2)}
  .meta-dot{width:3px; height:3px; border-radius:50%; background:#5f5b54}
  .tags{display:flex; align-items:center; gap:6px; flex-wrap:wrap}
  .tag{font-size:10.5px; color:#9d978d; padding:1px 7px; border-radius:999px; border:1px solid var(--line); background:rgba(255,255,255,.02); letter-spacing:.02em}
  .head-desc{margin:8px 0 0; font-size:12.8px; line-height:1.62; color:var(--ink-2); max-width:820px; display:-webkit-box; -webkit-line-clamp:2; -webkit-box-orient:vertical; overflow:hidden}
  .head-actions{flex:none; display:flex; align-items:center; gap:8px; padding-top:3px}
  .btn{display:inline-flex; align-items:center; justify-content:center; gap:6px; height:34px; padding:0 13px; border-radius:9px; font-size:12.5px; font-weight:500; letter-spacing:.02em; text-decoration:none; cursor:pointer; border:1px solid transparent; transition:all .16s ease; white-space:nowrap; user-select:none}
  .btn svg{width:14px; height:14px; flex:none}
  .btn.ghost{color:var(--ink-2); border-color:var(--line-2); background:rgba(255,255,255,.025)}
  .btn.ghost:hover{color:#fff3da; border-color:rgba(232,196,121,.45); background:rgba(232,196,121,.07)}
  .btn.ghost.is-off{opacity:.38; pointer-events:none}
  .btn.primary{height:38px; padding:0 17px; font-size:13px; font-weight:600; color:#221305; background:linear-gradient(135deg,#ffe0a0 0%,#f2b45e 48%,#ff7a45 115%); box-shadow:0 10px 24px -10px rgba(255,122,69,.65), inset 0 1px 0 rgba(255,255,255,.5), inset 0 -1px 0 rgba(120,50,0,.25)}
  .btn.primary:hover{filter:brightness(1.06); transform:translateY(-1px)}
  .btn.primary:active{transform:translateY(0); filter:brightness(.98)}
  .btn.primary .ic-check{display:none}
  .btn.primary.copied .ic-check{display:block}
  .btn.primary.copied .ic-copy{display:none}
  .btn.primary.copied{background:linear-gradient(135deg,#d8f5d0 0%,#8fd98a 60%,#5cc47a 100%); box-shadow:0 10px 24px -10px rgba(92,196,122,.55), inset 0 1px 0 rgba(255,255,255,.5)}
  .card-head.swap .head-main{animation:swapIn .28s ease both}
  @keyframes swapIn{from{opacity:0; transform:translateY(4px)} to{opacity:1; transform:none}}

  /* ---------- 浏览器窗口式预览 ---------- */
  .stage{position:relative; flex:1; min-height:0; display:flex; flex-direction:column; border-radius:15px; border:1px solid var(--line-2); background:#0a0a0e; overflow:hidden; box-shadow:0 34px 70px -46px rgba(0,0,0,.95), inset 0 1px 0 rgba(255,255,255,.05)}
  .stage::after{content:""; position:absolute; inset:0; border-radius:inherit; box-shadow:inset 0 0 0 1px rgba(255,255,255,.03); pointer-events:none; z-index:5}
  .chrome{flex:none; height:42px; display:flex; align-items:center; gap:12px; padding:0 12px; background:linear-gradient(180deg, rgba(255,255,255,.06), rgba(255,255,255,.02)); border-bottom:1px solid var(--line); position:relative; z-index:3}
  .dots{display:flex; gap:7px; flex:none; padding-left:2px}
  .dots i{width:10px; height:10px; border-radius:50%; opacity:.82}
  .dots i:nth-child(1){background:#ff6159}
  .dots i:nth-child(2){background:#f5bd4f}
  .dots i:nth-child(3){background:#2ac84a}
  .urlbar{flex:1; min-width:0; height:27px; display:flex; align-items:center; justify-content:center; gap:7px; padding:0 12px; border-radius:8px; background:rgba(0,0,0,.34); border:1px solid var(--line); color:var(--ink-2); font-family:var(--mono); font-size:11px; letter-spacing:.01em}
  .urlbar svg{width:12px; height:12px; flex:none; color:#6f6b63}
  .urlbar span{white-space:nowrap; overflow:hidden; text-overflow:ellipsis}
  .chrome-actions{display:flex; gap:3px; flex:none}
  .chrome-actions .icon-btn{width:27px; height:27px}
  .icon-btn.spin-once{animation:spin .55s ease}
  .viewport{position:relative; flex:1; min-height:0; overflow:hidden; background:#0b0b10}
  #frame{position:absolute; top:0; left:0; border:0; transform-origin:0 0; background:#0b0b10; opacity:0; transition:opacity .32s ease; z-index:1}
  .stage.is-ready #frame{opacity:1}
  .vp-placeholder{position:absolute; inset:0; width:100%; height:100%; object-fit:cover; opacity:.5; filter:blur(22px) saturate(1.2); transform:scale(1.08); z-index:0; transition:opacity .4s}
  .stage.is-ready .vp-placeholder{opacity:0}
  .vp-veil{position:absolute; inset:0; z-index:2; display:flex; flex-direction:column; align-items:center; justify-content:center; gap:11px; color:var(--ink-2); font-size:12px; letter-spacing:.14em; background:rgba(8,8,12,.42); transition:opacity .28s ease, visibility .28s}
  .stage.is-ready .vp-veil{opacity:0; visibility:hidden}
  .spinner{width:22px; height:22px; border-radius:50%; border:2px solid rgba(255,255,255,.14); border-top-color:var(--gold); animation:spin .75s linear infinite}
  @keyframes spin{to{transform:rotate(360deg)}}

  /* ---------- 底部：交给 WorkBuddy ---------- */
  .publish{position:relative; flex:none; display:grid; grid-template-columns:minmax(0,1fr) 352px; border-radius:15px; border:1px solid var(--line); background:radial-gradient(520px 180px at 0% 0%, rgba(232,196,121,.08), transparent 70%), linear-gradient(180deg, rgba(255,255,255,.04), rgba(255,255,255,.012)), #0e0e14; overflow:hidden; box-shadow:inset 0 1px 0 rgba(255,255,255,.04)}
  .pub-main{min-width:0; padding:12px 16px 13px; display:flex; flex-direction:column; gap:8px}
  .pub-head{display:flex; align-items:center; gap:12px; min-width:0}
  .pub-title{display:flex; align-items:center; gap:10px; flex:1; min-width:0}
  .pub-spark{width:26px; height:26px; flex:none; border-radius:8px; display:grid; place-items:center; color:#f7d58f; background:rgba(232,196,121,.12); border:1px solid rgba(232,196,121,.25)}
  .pub-spark svg{width:14px; height:14px}
  .pub-titles{min-width:0; flex:1}
  .pub-tline{display:flex; align-items:center; gap:8px}
  .pub-tline h2{margin:0; font-size:14px; line-height:1.4; font-weight:600; letter-spacing:.02em; color:#f8f1e2; white-space:nowrap}
  .pub-pill{font-size:10px; font-weight:500; color:#ffbe98; padding:1px 6px; border-radius:999px; background:rgba(255,106,61,.13); border:1px solid rgba(255,106,61,.28); white-space:nowrap; line-height:1.5}
  .pub-why{margin:2px 0 0; font-size:11.5px; line-height:1.5; color:var(--ink-3); white-space:nowrap; overflow:hidden; text-overflow:ellipsis}
  .prompt-box{position:relative; border-radius:10px; border:1px solid var(--line); background:rgba(0,0,0,.34); padding:8px 12px; font-size:12px; line-height:1.7; color:#cbc5b8; letter-spacing:.01em}
  .prompt-box code{font-family:var(--mono); font-size:11px; color:#f0ce8b; background:rgba(232,196,121,.10); padding:1px 5px; border-radius:5px; white-space:nowrap}
  .pub-flow{padding:11px 13px 11px 16px; border-left:1px dashed var(--line-2); display:flex; flex-direction:column; justify-content:center; gap:6px; min-width:0}
  .flow-label{display:flex; align-items:center; gap:8px; font-size:10.5px; letter-spacing:.18em; color:var(--ink-3); font-weight:600; white-space:nowrap}
  .flow-label::after{content:""; flex:1; height:1px; background:linear-gradient(90deg, var(--line-2), transparent)}
  .flow{list-style:none; margin:0; padding:0; display:flex; flex-direction:column; gap:5px}
  .flow li{display:flex; align-items:center; gap:9px; font-size:12.2px; color:var(--ink-2); letter-spacing:.01em; white-space:nowrap}
  .flow li i{font-style:normal; font-family:var(--mono); font-size:10px; color:var(--gold); opacity:.85; flex:none; letter-spacing:0}
  .flow li b{color:var(--ink); font-weight:500}
  .doctor{display:flex; align-items:center; gap:6px; margin-top:1px; padding:4px 4px 4px 9px; border-radius:8px; border:1px solid var(--line); background:rgba(0,0,0,.26); font-size:10.5px; color:var(--ink-3); min-width:0}
  .doctor code{flex:1; min-width:0; font-family:var(--mono); font-size:10.5px; color:#c9b58a; white-space:nowrap; overflow:hidden; text-overflow:ellipsis}
  .doctor .icon-btn{width:24px; height:24px; border-radius:6px}
  .doctor .icon-btn svg{width:12.5px; height:12.5px}
  .doctor .icon-btn.copied{color:#8ee08f}

  /* ---------- 轻提示 / 遮罩 ---------- */
  .toast{position:fixed; left:50%; bottom:30px; transform:translate(-50%, 14px); z-index:80; display:flex; align-items:center; gap:8px; padding:9px 16px 9px 12px; border-radius:999px; background:#1b1b22; border:1px solid rgba(232,196,121,.38); color:#f7efdc; font-size:12.5px; letter-spacing:.02em; box-shadow:0 22px 60px -18px rgba(0,0,0,.9), inset 0 1px 0 rgba(255,255,255,.08); opacity:0; pointer-events:none; transition:opacity .22s ease, transform .22s ease}
  .toast svg{width:15px; height:15px; color:#f3c877; flex:none}
  .toast.show{opacity:1; transform:translate(-50%, 0)}
  .drawer-scrim{display:none}

  /* ---------- 响应式 ---------- */
  @media (max-width: 1120px){
    .publish{grid-template-columns:minmax(0,1fr)}
    .pub-flow{display:none}
    .brand-repo{display:none}
  }
  @media (max-width: 980px){
    body{overflow:auto; height:auto; min-height:100%}
    .app{height:auto; min-height:calc(100vh - 20px)}
    .topbar{grid-template-columns:auto minmax(0,1fr) auto; gap:10px; padding:0 12px}
    .brand-text .brand-sub{display:none}
    .top-stat{display:none}
    .menu-btn{display:grid}
    .body{grid-template-columns:minmax(0,1fr)}
    .sidebar{position:fixed; z-index:60; top:80px; bottom:14px; left:14px; width:min(300px, 84vw); border:1px solid var(--line-2); border-radius:15px; background:#111117; box-shadow:0 40px 90px -20px rgba(0,0,0,.9); transform:translateX(calc(-100% - 24px)); transition:transform .26s cubic-bezier(.2,.8,.2,1)}
    body.drawer-open .sidebar{transform:none}
    .drawer-scrim{display:block; position:fixed; inset:0; z-index:55; background:rgba(0,0,0,.55); opacity:0; pointer-events:none; transition:opacity .25s}
    body.drawer-open .drawer-scrim{opacity:1; pointer-events:auto}
    .main{padding:12px 12px 14px; gap:10px}
    .head-title h1{font-size:22px}
    .stage{min-height:380px}
    .pub-main{padding:12px 13px}
    .pub-title h2{font-size:13px}
  }
  @media (max-width: 600px){
    .brand-text{display:none}
    .card-head{flex-direction:column; gap:10px}
    .head-actions{padding-top:0}
    .head-actions .ghost{padding:0 10px}
    .head-desc{-webkit-line-clamp:3}
    .gh-link span{display:none}
    .pub-why{white-space:normal}
  }
  @media (max-height: 780px) and (min-width: 981px){
    .topbar{height:52px}
    .main{padding:12px 16px 13px; gap:10px}
    .head-title h1{font-size:22px}
    .head-desc{-webkit-line-clamp:1; margin-top:6px}
    .head-meta{margin-top:6px}
    .pub-main{padding:11px 14px}
    .pub-flow{padding:11px 14px 11px 16px; gap:5px}
    .flow li{font-size:11.8px}
    .side-head{padding-top:10px}
    .cat-btn{height:27px}
    .card-item{height:31px}
  }
</style>
</head>
<body>
<div class="app" id="app">
  <header class="topbar">
    <div class="brand">
      <button class="menu-btn" id="menuBtn" type="button" aria-label="打开卡片目录">${I.menu}</button>
      <span class="brand-mark">卡</span>
      <div class="brand-text"><strong>抖音兴趣卡</strong><span class="brand-sub">原型工作台</span></div>
      <span class="brand-repo">douyin-xqk</span>
    </div>
    <div class="search">
      ${I.search}
      <input id="searchInput" type="search" placeholder="搜索卡片、分类、标签…" autocomplete="off" spellcheck="false" aria-label="搜索卡片" />
      <kbd>/</kbd>
    </div>
    <div class="top-actions">
      <div class="top-stat"><b>${data.total}</b>份原型<span class="sep"></span><b>${data.categoryCount}</b>个分类</div>
      <a class="gh-link" href="${REPO_URL}" target="_blank" rel="noopener">${I.github}<span>GitHub</span>${I.arr}</a>
    </div>
  </header>

  <div class="body">
    <aside class="sidebar" id="sidebar" aria-label="卡片目录">
      <div class="side-head">
        <div class="side-title">卡片目录 <span class="side-count" id="sideCount">${data.total}</span></div>
        <button class="icon-btn" id="shuffleBtn" type="button" title="随机挑一张 (S)" aria-label="随机挑一张">${I.shuffle}</button>
      </div>
      <nav class="cats" id="cats" aria-label="全部分类"></nav>
      <div class="list-head" id="listHead"></div>
      <nav class="catalog" id="catalog" aria-label="卡片列表"></nav>
      <div class="side-foot"><span><kbd>↑</kbd><kbd>↓</kbd> 切换</span><span><kbd>/</kbd> 搜索</span><span><kbd>S</kbd> 随机</span></div>
    </aside>

    <main class="main">
      <section class="card-head" id="cardHead">
        <div class="head-main">
          <div class="head-title">
            <h1 id="cardTitle"></h1>
            <span class="badge" id="cardStatus"><i></i><span id="cardStatusText"></span></span>
            <span class="ver" id="cardVersion"></span>
          </div>
          <div class="head-meta">
            <span class="crumb" id="cardCrumb"></span>
            <span class="meta-dot"></span>
            <span class="tags" id="cardTags"></span>
          </div>
          <p class="head-desc" id="cardDesc"></p>
        </div>
        <div class="head-actions">
          <a class="btn ghost" id="douyinBtn" hidden target="_blank" rel="noopener">抖音作品 ${I.ext}</a>
          <a class="btn ghost" id="readmeBtn" target="_blank" rel="noopener">制作说明</a>
          <a class="btn ghost" id="openBtn" target="_blank" rel="noopener">新窗口打开 ${I.ext}</a>
        </div>
      </section>

      <section class="stage" id="stage" aria-label="原型预览">
        <div class="chrome">
          <span class="dots" aria-hidden="true"><i></i><i></i><i></i></span>
          <div class="urlbar">${I.globe}<span id="urlText"></span></div>
          <div class="chrome-actions">
            <button class="icon-btn" id="reloadBtn" type="button" title="重新加载原型 (R)" aria-label="重新加载原型">${I.reload}</button>
            <a class="icon-btn" id="chromeOpen" target="_blank" rel="noopener" title="新窗口打开原型" aria-label="新窗口打开原型">${I.ext}</a>
          </div>
        </div>
        <div class="viewport" id="viewport">
          <img class="vp-placeholder" id="vpPlaceholder" alt="" aria-hidden="true" />
          <div class="vp-veil" id="vpVeil"><span class="spinner"></span><span>正在加载原型…</span></div>
          <iframe id="frame" title="卡片原型预览"></iframe>
        </div>
      </section>

      <section class="publish" id="publishPanel" aria-label="发布为抖音兴趣卡">
        <div class="pub-main">
          <div class="pub-head">
            <div class="pub-title">
              <span class="pub-spark">${I.spark}</span>
              <div class="pub-titles">
                <div class="pub-tline"><h2>交给 WorkBuddy 发布为抖音兴趣卡</h2><span class="pub-pill">推荐</span></div>
                <p class="pub-why">原型只是 HTML，抖音不收 H5 —— 交给 WorkBuddy / 豆包工作改写成官方工程并发布</p>
              </div>
            </div>
            <button class="btn primary" id="copyPromptBtn" type="button">
              <svg class="ic-copy" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="8.5" y="8.5" width="11" height="11" rx="2.5"/><path d="M15.5 8.5v-2a2 2 0 0 0-2-2h-7a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h2"/></svg>
              <svg class="ic-check" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>
              <span class="btn-label">复制提示词</span>
            </button>
          </div>
          <div class="prompt-box"><span id="promptText"></span></div>
        </div>
        <div class="pub-flow">
          <div class="flow-label">它会替你完成</div>
          <ol class="flow">
            <li><i>01</i><span><b>建官方工程</b> · 迁移卡面与落地页</span></li>
            <li><i>02</i><span><b>转存素材</b> · push / verify / 截图验收</span></li>
            <li><i>03</i><span><b>封面资料</b> · precheck / 提审上线</span></li>
          </ol>
          <div class="doctor">
            <code id="doctorCmd" title="发布前体检命令"></code>
            <button class="icon-btn" id="copyCmdBtn" type="button" title="复制体检命令" aria-label="复制体检命令">${I.copy}</button>
          </div>
        </div>
      </section>
    </main>
  </div>
</div>
<div class="drawer-scrim" id="scrim"></div>
<div class="toast" id="toast" role="status" aria-live="polite">${I.check}<span id="toastText"></span></div>
<script>window.__XQK__ = ${inlineJson(data)};</script>
<script>(${clientMain.toString()})();</script>
</body>
</html>
`;
}

/* ------------------------------------------------------------------ */
/*  入口                                                                */
/* ------------------------------------------------------------------ */

export function buildSite(options = {}) {
  const { writeCatalogFile = true, quiet = false } = options;
  const cats = loadCategories();
  const cards = readCards(cats);
  const catalog = writeCatalog(cards, cats, writeCatalogFile);
  const data = buildSiteData(cards, cats);
  const html = pageHtml(data);
  fs.mkdirSync(SITE_DIR, { recursive: true });
  fs.writeFileSync(path.join(SITE_DIR, 'index.html'), html, 'utf8');
  if (!quiet) {
    console.log(`[gallery] ${cards.length} 张卡片 → cards/catalog.json + site/index.html`);
    for (const c of cards) console.log(`  - ${c.slug}  ${c.name}  [${c._cat.primary.name}/${c._cat.secondary.name}]  [${c.status || 'prototype'}]`);
  }
  return { catalog, html, cards };
}

const isMain = process.argv[1] && path.resolve(process.argv[1]).toLowerCase() === __filename.toLowerCase();
if (isMain) buildSite();
