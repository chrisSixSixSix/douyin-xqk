#!/usr/bin/env node
/**
 * douyin-xqk 原型工作台 · 本地预览服务（零依赖，Node ≥ 22）
 *
 *   npm run dev                  → 自动生成 site/index.html 并启动 http://localhost:5173
 *   node tools/serve.mjs         → 同上
 *   node tools/serve.mjs --port 8080 --no-open
 *
 * 说明：
 *   - 根路径 / 每次访问都会重新扫描 cards/ 生成最新工作台页面，改完原型或卡片配置刷新即可看到
 *   - 直接托管仓库根目录，原型里的相对路径、预览图和字体都能正常加载
 *   - 只监听 127.0.0.1，不暴露到局域网
 */
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { spawn } from 'node:child_process';

const __filename = fileURLToPath(import.meta.url);
const ROOT = path.resolve(path.dirname(__filename), '..');
const BUILDER = path.join(ROOT, 'tools', 'build-gallery.mjs');

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.htm': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.map': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.gif': 'image/gif',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.avif': 'image/avif',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.ttf': 'font/ttf',
  '.otf': 'font/otf',
  '.mp3': 'audio/mpeg',
  '.wav': 'audio/wav',
  '.m4a': 'audio/mp4',
  '.ogg': 'audio/ogg',
  '.mp4': 'video/mp4',
  '.webm': 'video/webm',
  '.md': 'text/plain; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
};

function parseArgs(argv) {
  const out = { port: Number(process.env.PORT) || 5173, open: process.env.NO_OPEN ? false : true };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === '--no-open') out.open = false;
    else if (a === '--open') out.open = true;
    else if (a === '--port' || a === '-p') out.port = Number(argv[++i]) || out.port;
    else if (a === '--help' || a === '-h') {
      console.log('用法: node tools/serve.mjs [--port 5173] [--no-open]');
      process.exit(0);
    }
  }
  return out;
}

const args = parseArgs(process.argv.slice(2));
const isTTY = Boolean(process.stdout.isTTY);
const paint = (code, s) => (isTTY ? `\x1b[${code}m${s}\x1b[0m` : s);
const gold = (s) => paint('38;5;179', s);
const dim = (s) => paint('2', s);
const bold = (s) => paint('1', s);

let lastHtml = '';

// 生成器改了（build-gallery.mjs 的 mtime 变化）就重新加载，省得手动重启服务
let builderCache = { stamp: 0, fn: null };
async function getBuildSite() {
  const stamp = fs.statSync(BUILDER).mtimeMs;
  if (!builderCache.fn || builderCache.stamp !== stamp) {
    const mod = await import(pathToFileURL(BUILDER).href + '?t=' + stamp);
    builderCache = { stamp, fn: mod.buildSite };
  }
  return builderCache.fn;
}

async function buildFresh() {
  const buildSite = await getBuildSite();
  const built = buildSite({ writeCatalogFile: false, quiet: true });
  lastHtml = built.html;
  return built;
}

function sendHtml(req, res, html) {
  res.writeHead(200, {
    'Content-Type': 'text/html; charset=utf-8',
    'Content-Length': Buffer.byteLength(html),
    'Cache-Control': 'no-store',
  });
  res.end(req.method === 'HEAD' ? undefined : html);
}

function notFound(res) {
  res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'no-store' });
  res.end('404 Not Found');
}

function serveStatic(req, res, pathname) {
  const rel = path.normalize(pathname).replace(/^[/\\]+/, '');
  if (rel.split(/[\\/]/).some((seg) => seg.startsWith('.'))) return notFound(res);
  const filePath = path.resolve(ROOT, rel);
  if (filePath !== ROOT && !filePath.startsWith(ROOT + path.sep)) return notFound(res);
  let stat;
  try { stat = fs.statSync(filePath); } catch { return notFound(res); }
  let target = filePath;
  if (stat.isDirectory()) {
    const idx = path.join(filePath, 'index.html');
    if (fs.existsSync(idx)) target = idx;
    else return notFound(res);
  }
  let size;
  try { size = fs.statSync(target).size; } catch { return notFound(res); }
  const type = MIME[path.extname(target).toLowerCase()] || 'application/octet-stream';
  res.writeHead(200, {
    'Content-Type': type,
    'Content-Length': size,
    'Cache-Control': 'no-store',
  });
  if (req.method === 'HEAD') { res.end(); return; }
  const stream = fs.createReadStream(target);
  stream.on('error', () => { try { res.destroy(); } catch {} });
  stream.pipe(res);
}

const server = http.createServer(async (req, res) => {
  try {
    if (req.method !== 'GET' && req.method !== 'HEAD') {
      res.writeHead(405, { 'Content-Type': 'text/plain; charset=utf-8', Allow: 'GET, HEAD' });
      res.end('Method Not Allowed');
      return;
    }
    let pathname;
    try {
      pathname = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);
    } catch {
      res.writeHead(400, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('Bad Request');
      return;
    }
    if (pathname === '/' || pathname === '/index.html' || pathname === '/site' || pathname === '/site/' || pathname === '/site/index.html') {
      try {
        const built = await buildFresh();
        sendHtml(req, res, built.html);
      } catch (err) {
        console.error('[serve] 生成工作台页面失败:', err.message);
        if (lastHtml) sendHtml(req, res, lastHtml);
        else {
          res.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' });
          res.end('生成工作台页面失败: ' + err.message);
        }
      }
      return;
    }
    serveStatic(req, res, pathname);
  } catch (err) {
    res.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Internal Server Error');
  }
});

function openBrowser(url) {
  if (!args.open) return;
  try {
    let cmd, cmdArgs;
    if (process.platform === 'win32') { cmd = 'cmd'; cmdArgs = ['/c', 'start', '', url]; }
    else if (process.platform === 'darwin') { cmd = 'open'; cmdArgs = [url]; }
    else { cmd = 'xdg-open'; cmdArgs = [url]; }
    const child = spawn(cmd, cmdArgs, { stdio: 'ignore', detached: true });
    child.on('error', () => {});
    child.unref();
  } catch {}
}

function onListening(port, info) {
  const url = `http://localhost:${port}/`;
  const lines = [
    '',
    '  ' + bold('douyin-xqk · 原型工作台'),
    '',
    '  ' + gold('➜') + '  本地地址   ' + bold(url),
    '  ' + gold('➜') + '  卡片数量   ' + `${info.total} 张 · ${info.categoryCount} 个分类`,
    '  ' + gold('➜') + '  开发提示   改完原型或卡片配置后刷新页面即可看到最新效果',
    '  ' + dim('按 Ctrl+C 停止服务'),
    '',
  ];
  console.log(lines.join('\n'));
  openBrowser(url);
}

function listen(port, triesLeft) {
  server.once('error', (err) => {
    if (err.code === 'EADDRINUSE' && triesLeft > 0) {
      listen(port + 1, triesLeft - 1);
      return;
    }
    console.error('[serve] 启动失败:', err.message);
    process.exit(1);
  });
  server.listen(port, '127.0.0.1', () => {
    let info = { total: 0, categoryCount: 0 };
    buildFresh()
      .then((built) => {
        info = { total: built.catalog.total, categoryCount: Object.keys(built.catalog.byCategory).length };
      })
      .catch((err) => console.error('[serve] 首次生成失败:', err.message))
      .finally(() => onListening(port, info));
  });
}

listen(args.port, 20);
