#!/usr/bin/env node
/**
 * 新建一张兴趣卡：复制 templates/card-template → cards/<slug>/，写入两级分类并刷新画廊
 * 用法: node tools/new-card.mjs <slug> "<中文名>" --category <一级id/二级id 或 中文名>
 * 例:   node tools/new-card.mjs lucky-color "今日幸运色" --category fun/lucky
 *       node tools/new-card.mjs lucky-color "今日幸运色" --category "娱乐/好运锦鲤"
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const TEMPLATE = path.join(ROOT, 'templates', 'card-template');
const CARDS_DIR = path.join(ROOT, 'cards');
const CATEGORIES_PATH = path.join(ROOT, 'categories.json');

function loadCategories() {
  const data = JSON.parse(fs.readFileSync(CATEGORIES_PATH, 'utf8'));
  return data.categories || [];
}

function categoryOverview(cats) {
  return cats.map((c) => `  ${c.name}（${c.id}）：${c.children.map((s) => `${s.name}=${s.id}`).join('、')}`).join('\n');
}

function usage(cats, msg) {
  if (msg) console.error('错误: ' + msg + '\n');
  console.error('用法: node tools/new-card.mjs <slug> "<中文名>" --category <一级id/二级id>');
  console.error('  slug：小写字母、数字、连字符（2–41 位），如 lucky-color');
  console.error('  --category 也可以写中文，如 --category "娱乐/好运锦鲤"');
  console.error('\n可选分类（一级：二级）：\n' + categoryOverview(cats));
  process.exit(1);
}

function parseArgs(argv, cats) {
  const pos = [];
  let categorySpec = null;
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === '--category' || a === '-c') {
      categorySpec = argv[++i] || null;
    } else if (a === '--help' || a === '-h') {
      usage(cats);
    } else if (a.startsWith('--')) {
      usage(cats, `未知参数 ${a}`);
    } else {
      pos.push(a);
    }
  }
  return { slug: pos[0], name: pos[1], categorySpec };
}

function resolveCategory(spec, cats) {
  if (!spec) return null;
  const parts = String(spec).split(/\s*[/·>]\s*|\s+/).filter(Boolean);
  if (parts.length < 2) return null;
  const [pRaw, sRaw] = parts;
  const primary = cats.find((c) => c.id === pRaw || c.name === pRaw);
  if (!primary) return null;
  const secondary = (primary.children || []).find((s) => s.id === sRaw || s.name === sRaw);
  if (!secondary) return null;
  return { primary, secondary };
}

const cats = loadCategories();
const { slug, name, categorySpec } = parseArgs(process.argv.slice(2), cats);

if (!slug) usage(cats, '缺少 slug');
if (!/^[a-z0-9][a-z0-9-]{1,40}$/.test(slug)) usage(cats, 'slug 只能用小写字母、数字、连字符（2–41 位），例如 lucky-color');
if (!name || !name.trim()) usage(cats, '缺少中文名');
if (!categorySpec) usage(cats, '缺少 --category（例如 --category fun/lucky）');
const resolved = resolveCategory(categorySpec, cats);
if (!resolved) usage(cats, `分类 "${categorySpec}" 不在 categories.json 里（格式：一级id/二级id，如 fun/lucky）`);
if (!fs.existsSync(TEMPLATE)) usage(cats, `找不到模板 ${TEMPLATE}`);

const dest = path.join(CARDS_DIR, slug);
if (fs.existsSync(dest)) usage(cats, `cards/${slug} 已存在`);

fs.mkdirSync(CARDS_DIR, { recursive: true });
fs.cpSync(TEMPLATE, dest, { recursive: true });

const today = new Date();
const dateStr = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;
const vars = {
  '{{slug}}': slug,
  '{{name}}': name.trim(),
  '{{categoryId}}': resolved.primary.id,
  '{{subcategoryId}}': resolved.secondary.id,
  '{{categoryName}}': resolved.primary.name,
  '{{subcategoryName}}': resolved.secondary.name,
  '{{date}}': dateStr,
};

const TEXT_RE = /\.(json|md|html|txt|css|js|mjs)$/i;
function walk(dir) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p);
    else if (TEXT_RE.test(e.name)) {
      let s = fs.readFileSync(p, 'utf8');
      for (const [k, v] of Object.entries(vars)) s = s.split(k).join(v);
      fs.writeFileSync(p, s, 'utf8');
    }
  }
}
walk(dest);

execFileSync(process.execPath, [path.join(__dirname, 'build-gallery.mjs')], { stdio: 'inherit' });

console.log(`\n[new-card] 已创建 cards/${slug}/  →  ${resolved.primary.name} / ${resolved.secondary.name}`);
console.log('下一步:');
console.log(`  1. 写高保真原型 → cards/${slug}/prototype/index.html（截图放 cards/${slug}/preview/）`);
console.log(`  2. 完善 cards/${slug}/card.json（tags / description / status）`);
console.log('  3. node tools/build-gallery.mjs');
console.log(`  4. 要发布: node tools/publish-doctor.mjs ${slug}  （教程见 docs/发布教程.md）`);