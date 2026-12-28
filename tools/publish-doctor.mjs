#!/usr/bin/env node
/**
 * 发布体检 / 单卡发布清单
 *   node tools/publish-doctor.mjs            环境体检（Node / CLI / 登录态 / 卡库）
 *   node tools/publish-doctor.mjs --json     环境体检（JSON 输出）
 *   node tools/publish-doctor.mjs <slug>     某张卡的发布清单与命令
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawnSync } from 'node:child_process';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const CARDS_DIR = path.join(ROOT, 'cards');
const CATEGORIES_PATH = path.join(ROOT, 'categories.json');
const IS_WIN = process.platform === 'win32';

function categoryLabel(c) {
  try {
    const cats = JSON.parse(fs.readFileSync(CATEGORIES_PATH, 'utf8')).categories || [];
    const p = cats.find((x) => x.id === c.category);
    const s = p && (p.children || []).find((x) => x.id === c.subcategory);
    if (p && s) return `${p.name} / ${s.name}（${p.id}/${s.id}）`;
  } catch { /* ignore */ }
  return '未分类（请检查 card.json 的 category / subcategory）';
}

const INSTALL_CMD = 'npx -y --registry https://registry.npmjs.org/ --@open-dy:registry=https://registry.npmjs.org/ @open-dy/interest-card-cli@beta install --json';
const LOGIN_CMD = 'interest-card-cli login --platform creator --json';

function runCli(args, timeout = 45000) {
  if (IS_WIN) {
    const quoted = args.map((a) => `"${String(a).replace(/"/g, '\\"')}"`).join(' ');
    const res = spawnSync(`interest-card-cli ${quoted}`, { shell: true, encoding: 'utf8', timeout, env: process.env });
    return { status: res.status, stdout: (res.stdout || '').trim(), stderr: (res.stderr || '').trim(), error: res.error };
  }
  const res = spawnSync('interest-card-cli', args, { encoding: 'utf8', timeout, env: process.env });
  return { status: res.status, stdout: (res.stdout || '').trim(), stderr: (res.stderr || '').trim(), error: res.error };
}

function parseJson(text) {
  if (!text) return null;
  try { return JSON.parse(text); } catch { /* 尝试截取首个 { 到最后一个 } */ }
  const i = text.indexOf('{');
  const j = text.lastIndexOf('}');
  if (i >= 0 && j > i) {
    try { return JSON.parse(text.slice(i, j + 1)); } catch { /* ignore */ }
  }
  return null;
}

function listCards() {
  const catalogPath = path.join(CARDS_DIR, 'catalog.json');
  if (fs.existsSync(catalogPath)) {
    try { return JSON.parse(fs.readFileSync(catalogPath, 'utf8')).cards || []; } catch { /* fall through */ }
  }
  if (!fs.existsSync(CARDS_DIR)) return [];
  const out = [];
  for (const d of fs.readdirSync(CARDS_DIR, { withFileTypes: true }).filter((x) => x.isDirectory())) {
    const p = path.join(CARDS_DIR, d.name, 'card.json');
    if (fs.existsSync(p)) { try { out.push(JSON.parse(fs.readFileSync(p, 'utf8'))); } catch { /* ignore */ } }
  }
  return out;
}

function envReport() {
  const report = { node: process.versions.node, nodeOk: Number(process.versions.node.split('.')[0]) >= 22, cli: null, login: null, cards: [] };

  // Node
  console.log(`1) Node.js  ${report.node}  ${report.nodeOk ? 'OK' : '需要 >= 22'}`);

  // CLI
  const v = runCli(['--version']);
  report.cli = { ok: v.status === 0 && !v.error, version: (v.stdout || v.stderr || '').split(/\r?\n/).pop() };
  if (report.cli.ok) {
    console.log(`2) interest-card-cli  ${report.cli.version}  OK`);
  } else {
    console.log('2) interest-card-cli  未找到 / 不可用');
    console.log(`   安装: ${INSTALL_CMD}`);
  }

  // 登录态
  if (report.cli.ok) {
    const r = runCli(['list', '--json']);
    const j = parseJson(r.stdout || r.stderr);
    if (j && j.ok === true) {
      const total = j.data && typeof j.data.total === 'number' ? j.data.total : (j.data && j.data.projects ? j.data.projects.length : 0);
      report.login = { ok: true, projects: total };
      console.log(`3) CLI 登录态  有效（账号下已有 ${total} 个工程）`);
    } else {
      const code = (j && j.error && j.error.code) || (j && j.code) || 'UNKNOWN';
      const msg = (j && j.error && j.error.message) || (j && j.message) || (r.stdout || r.stderr || '').slice(0, 200);
      report.login = { ok: false, code, message: msg };
      console.log(`3) CLI 登录态  无效 / 已过期  [${code}] ${msg}`);
      console.log(`   登录: ${LOGIN_CMD}  → 在已登录创作者中心的浏览器打开返回链接点「确认授权」`);
    }
  } else {
    console.log('3) CLI 登录态  跳过（CLI 不可用）');
  }

  const cards = listCards();
  report.cards = cards.map((c) => ({ slug: c.slug, name: c.name, status: c.status || 'prototype' }));
  console.log(`4) 卡库  ${cards.length} 张`);
  for (const c of report.cards) console.log(`   - ${c.slug}  ${c.name}  [${c.status}]`);

  console.log('\n下一步：');
  if (!report.nodeOk) console.log('   · 升级 Node.js 到 22 以上');
  if (!report.cli.ok) console.log(`   · 安装 CLI: ${INSTALL_CMD}`);
  else if (!report.login || !report.login.ok) console.log(`   · 登录: ${LOGIN_CMD}`);
  else console.log('   · node tools/publish-doctor.mjs <slug>  看某张卡的发布清单');
  if (report.login && report.login.ok && report.login.projects === 0) {
    console.log('   · 还没有官方工程：实名完成后运行 interest-card-cli create --blank --json（未实名会报 CARD_CREATE_NOT_ALLOWED）');
  }
  console.log('   · 完整流程见 docs/发布教程.md');

  return report;
}

function cardReport(slug) {
  const dir = path.join(CARDS_DIR, slug);
  const jsonPath = path.join(dir, 'card.json');
  if (!fs.existsSync(jsonPath)) {
    console.error(`找不到卡片: cards/${slug}/card.json`);
    process.exit(1);
  }
  const c = JSON.parse(fs.readFileSync(jsonPath, 'utf8'));
  const hasProto = fs.existsSync(path.join(dir, 'prototype', 'index.html'));
  const previewDir = path.join(dir, 'preview');
  const previews = fs.existsSync(previewDir) ? fs.readdirSync(previewDir).filter((f) => /\.(png|jpe?g|webp)$/i.test(f)) : [];
  const hasOfficial = fs.existsSync(path.join(dir, 'official'));
  const projectId = c.douyin && c.douyin.projectId;

  console.log(`卡片: ${c.name}  (${c.slug})`);
  console.log(`分类: ${categoryLabel(c)}    状态: ${c.status || 'prototype'}`);
  console.log(`简介: ${c.description || '-'}`);
  if (c.disclaimer) console.log(`声明: ${c.disclaimer}`);
  console.log('');

  const mark = (b) => (b ? '[x]' : '[ ]');
  console.log('发布前清单:');
  console.log(`  ${mark(hasProto)} 本地高保真原型  prototype/index.html`);
  console.log(`  ${mark(previews.length > 0)} 效果截图  preview/（${previews.length} 张）`);
  console.log(`  ${mark(Boolean(projectId))} 已实名 & 已创建官方工程  projectId=${projectId || '未填写'}`);
  console.log(`  ${mark(hasOfficial)} 官方工程已 pull 到 cards/${slug}/official/`);
  console.log(`  ${mark(Boolean(c.douyin && c.douyin.url))} 已上线  ${(c.douyin && c.douyin.url) || '（未发布）'}`);

  console.log('\n发布命令（照顺序执行）:');
  const lines = [
    '# 0) 体检 & 登录（AI Agent 执行 create/pull/push 时末尾加 --caller-agent=doubao）',
    'node tools/publish-doctor.mjs',
    LOGIN_CMD,
    '',
    '# 1) 建官方工程（需要已实名）→ 拉到 cards/' + slug + '/official',
    'interest-card-cli create --blank --json',
    'interest-card-cli pull <projectId> .\\cards\\' + slug + '\\official --json',
    'cd .\\cards\\' + slug + '\\official',
    `interest-card-cli rename --name "${c.name}" --json`,
    '',
    '# 2) 按 docs/开发规范.md 改写卡面与落地页后：',
    'interest-card-cli push --message "完成卡面与落地页" --json',
    'interest-card-cli verify --full --json',
    '',
    '# 3) 三图截图验收（必须打开看 + 7 项审美评分）',
    'interest-card-cli browser open --shot card --json',
    'interest-card-cli browser shot --area face --name face --json',
    'interest-card-cli browser open --page landing --shot landing --json',
    'interest-card-cli browser read console --level error --json',
    'interest-card-cli browser close --json',
    '',
    '# 4) 封面（1080×1920；先看 coverEditable 是否为 true）',
    'interest-card-cli cover inspect --json',
    'interest-card-cli cover anchor --mode 3x4 --panel-style poster --json',
    'interest-card-cli cover outpaint-guide --core <3:4图> --json',
    'interest-card-cli cover inspect-candidate --image <成图> --json',
    'interest-card-cli cover save --candidate <candidate.json> --review "<审图结论>" --json',
    '',
    '# 5) 基础资料（全部要非空）→ 回读 → 预检 → 提审',
    'interest-card-cli publish config --name "' + c.name + '" --summary "<一句话简介>" --icon <icon-url> --search-alias "<别名>" --search-tag "<标签>" --json',
    'interest-card-cli publish config --json',
    'interest-card-cli precheck --json',
    'interest-card-cli publish check --json',
    'interest-card-cli publish submit --json   # 首次返回 confirmUrl → 浏览器点「确认发布」',
    'interest-card-cli review status --watch --json',
    '',
    '# 6) 上线后',
    'interest-card-cli data metrics --range 7d --json',
  ];
  console.log(lines.map((l) => (l ? '  ' + l : '')).join('\n'));
  console.log('\n提审前确认: ' + (c.disclaimer || '内容仅供娱乐参考'));
}

const args = process.argv.slice(2);
if (args.includes('--json')) {
  const r = envReport();
  console.log(JSON.stringify(r, null, 2));
} else if (args[0] && !args[0].startsWith('-')) {
  cardReport(args[0]);
} else if (args.includes('--help') || args.includes('-h')) {
  console.log('用法: node tools/publish-doctor.mjs [--json | <slug>]');
} else {
  envReport();
}