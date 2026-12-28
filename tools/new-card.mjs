#!/usr/bin/env node
/**
 * 新建一张兴趣卡：复制 templates/card-template → cards/<slug>/，替换占位符并刷新画廊
 * 用法: node tools/new-card.mjs <slug> "<中文名>" [--category "分类 / 标签"]
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const TEMPLATE = path.join(ROOT, 'templates', 'card-template');
const CARDS_DIR = path.join(ROOT, 'cards');

function usage(msg) {
  if (msg) console.error('错误: ' + msg);
  console.error('用法: node tools/new-card.mjs <slug> "<中文名>" [--category "分类"]');
  console.error('  slug 只能用小写字母、数字、连字符，如 lucky-color');
  process.exit(1);
}

function parseArgs(argv) {
  const pos = [];
  let category = '未分类';
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === '--category' || a === '-c') {
      category = argv[++i] || category;
    } else if (a === '--help' || a === '-h') {
      usage();
    } else if (a.startsWith('--')) {
      usage(`未知参数 ${a}`);
    } else {
      pos.push(a);
    }
  }
  return { slug: pos[0], name: pos[1], category };
}

const { slug, name, category } = parseArgs(process.argv.slice(2));
if (!slug) usage('缺少 slug');
if (!/^[a-z0-9][a-z0-9-]{1,40}$/.test(slug)) usage('slug 只能用小写字母、数字、连字符（2–41 位），例如 lucky-color');
if (!name || !name.trim()) usage('缺少中文名');
if (!fs.existsSync(TEMPLATE)) usage(`找不到模板 ${TEMPLATE}`);

const dest = path.join(CARDS_DIR, slug);
if (fs.existsSync(dest)) usage(`cards/${slug} 已存在`);

fs.mkdirSync(CARDS_DIR, { recursive: true });
fs.cpSync(TEMPLATE, dest, { recursive: true });

const today = new Date();
const dateStr = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;
const vars = {
  '{{slug}}': slug,
  '{{name}}': name.trim(),
  '{{category}}': category,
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

console.log(`\n[new-card] 已创建 cards/${slug}/`);
console.log('下一步:');
console.log(`  1. 写高保真原型 → cards/${slug}/prototype/index.html（截图放 cards/${slug}/preview/）`);
console.log(`  2. 完善 cards/${slug}/card.json（tags / description / status）`);
console.log('  3. node tools/build-gallery.mjs');
console.log(`  4. 要发布: node tools/publish-doctor.mjs ${slug}  （教程见 docs/发布教程.md）`);