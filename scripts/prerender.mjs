#!/usr/bin/env node
// Prerender statico delle rotte SPA per SEO.
// Dopo `vite build`, apre dist/ su localhost, renderizza ogni rotta x lingua con
// Chromium headless (--dump-dom) e salva l'HTML completo in dist/<rotta>/index.html
// con <html lang>, canonical, hreflang, og:url, og:title/description aggiornati.
// Genera anche dist/sitemap.xml con lastmod = data di build.
// Se Chromium non e' disponibile, salta senza fallire (build portabile).
import { createServer } from 'node:http';
import { readFile, writeFile, mkdir, stat } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { execFile, execFileSync } from 'node:child_process';
import { promisify } from 'node:util';
import path from 'node:path';
import os from 'node:os';
import { fileURLToPath } from 'node:url';

const execFileP = promisify(execFile);
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const DIST = path.resolve(ROOT, process.argv.includes('--dist') ? process.argv[process.argv.indexOf('--dist') + 1] : 'dist');

const ROUTES = ['', 'resume', 'portfolio', 'app', 'links', 'terminal', 'contact', 'privacy'];
const LANGS = ['en', 'it', 'es', 'th'];
const BASE = 'https://www.grivetto.eu';

function urlPath(lang, route) {
  const lp = lang === 'en' ? '' : `/${lang}`;
  const rp = route ? `/${route}` : '';
  return `${lp}${rp}` || '/';
}

function findChrome() {
  const cands = [process.env.CHROME_PATH, 'chromium', 'chromium-browser', 'google-chrome', 'google-chrome-stable'].filter(Boolean);
  for (const c of cands) {
    try {
      execFileSync(c, ['--version'], { stdio: 'ignore', timeout: 10000 });
      return c;
    } catch { /* next */ }
  }
  return null;
}

const MIME = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg',
  '.gif': 'image/gif', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.ico': 'image/x-icon',
  '.woff2': 'font/woff2', '.woff': 'font/woff', '.xml': 'application/xml; charset=utf-8', '.txt': 'text/plain; charset=utf-8',
  '.pdf': 'application/pdf', '.php': 'text/plain; charset=utf-8', '.vcf': 'text/vcard',
};

function startServer() {
  const server = createServer(async (req, res) => {
    try {
      const u = new URL(req.url, 'http://127.0.0.1');
      let p = decodeURIComponent(u.pathname);
      let file = path.join(DIST, p);
      if (!file.startsWith(DIST)) { res.writeHead(403); res.end(); return; }
      let st = null;
      try { st = await stat(file); } catch { /* missing */ }
      if (st && st.isDirectory()) {
        const idx = path.join(file, 'index.html');
        if (existsSync(idx)) file = idx;
        else { res.writeHead(404); res.end('not found'); return; }
      } else if (!st) {
        file = path.join(DIST, 'index.html'); // SPA fallback
      }
      const data = await readFile(file);
      const ext = path.extname(file).toLowerCase();
      res.writeHead(200, { 'Content-Type': MIME[ext] || 'application/octet-stream' });
      res.end(data);
    } catch (e) {
      res.writeHead(500); res.end(String(e));
    }
  });
  return new Promise((resolve) => server.listen(0, '127.0.0.1', () => resolve(server)));
}

function escapeAttr(s) {
  return String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function postProcess(html, lang, route) {
  const loc = BASE + urlPath(lang, route);
  // Rimuovi il banner cookie iniettato a runtime durante il prerender (altrimenti resta nel DOM statico senza listener)
  html = html.replace(/<style\s+id="consent-banner-style"[^>]*>[\s\S]*?<\/style>/gi, '');
  html = html.replace(/<div\s+id="consent-banner"[^>]*>[\s\S]*?<\/div>/gi, '');
  // lang
  html = html.replace(/<html[^>]*>/i, `<html lang="${lang}">`);
  // canonical
  const canon = `<link rel="canonical" href="${loc}" />`;
  if (/<link[^>]+rel="canonical"[^>]*>/i.test(html)) {
    html = html.replace(/<link[^>]+rel="canonical"[^>]*>/i, canon);
  } else {
    html = html.replace('</head>', `  ${canon}\n</head>`);
  }
  // hreflang: rimuovi quelli runtime e reinserisci statici
  html = html.replace(/\s*<link[^>]+rel="alternate"[^>]*hreflang="[^"]*"[^>]*>/gi, '');
  const alts = LANGS.map((l) => `  <link rel="alternate" hreflang="${l}" href="${BASE + urlPath(l, route)}" />`).join('\n')
    + `\n  <link rel="alternate" hreflang="x-default" href="${BASE + urlPath('en', route)}" />`;
  html = html.replace('</head>', `${alts}\n</head>`);
  // og:url / og:title / og:description / twitter
  const titleM = html.match(/<title>([\s\S]*?)<\/title>/i);
  const descM = html.match(/<meta[^>]+name="description"[^>]+content="([^"]*)"/i);
  const title = titleM ? titleM[1] : '';
  const desc = descM ? descM[1] : '';
  html = html.replace(/<meta[^>]+property="og:url"[^>]*>/i, `<meta property="og:url" content="${loc}" />`);
  if (title) {
    html = html.replace(/<meta[^>]+property="og:title"[^>]*>/i, `<meta property="og:title" content="${escapeAttr(title)}" />`);
    html = html.replace(/<meta[^>]+property="twitter:title"[^>]*>/i, `<meta property="twitter:title" content="${escapeAttr(title)}" />`);
  }
  if (desc) {
    html = html.replace(/<meta[^>]+property="og:description"[^>]*>/i, `<meta property="og:description" content="${escapeAttr(desc)}" />`);
    html = html.replace(/<meta[^>]+property="twitter:description"[^>]*>/i, `<meta property="twitter:description" content="${escapeAttr(desc)}" />`);
  }
  return html;
}

function buildSitemap() {
  const today = new Date().toISOString().slice(0, 10);
  const out = ['<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">'];
  const prio = { '': '1.0', resume: '0.95', portfolio: '0.90', app: '0.75', links: '0.70', terminal: '0.70', contact: '0.60', privacy: '0.30' };
  const freq = { '': 'weekly', resume: 'monthly', portfolio: 'monthly', app: 'monthly', links: 'monthly', terminal: 'monthly', contact: 'monthly', privacy: 'yearly' };
  for (const route of ROUTES) {
    for (const lang of LANGS) {
      out.push('  <url>');
      out.push(`    <loc>${BASE + urlPath(lang, route)}</loc>`);
      out.push(`    <lastmod>${today}</lastmod>`);
      out.push(`    <changefreq>${freq[route]}</changefreq>`);
      out.push(`    <priority>${prio[route]}</priority>`);
      for (const l2 of LANGS) out.push(`    <xhtml:link rel="alternate" hreflang="${l2}" href="${BASE + urlPath(l2, route)}" />`);
      out.push(`    <xhtml:link rel="alternate" hreflang="x-default" href="${BASE + urlPath('en', route)}" />`);
      out.push('  </url>');
    }
  }
  for (const [loc, p, f] of [[`${BASE}/menu/`, '0.60', 'weekly'], [`${BASE}/aura-quiet-living/index.html`, '0.80', 'monthly']]) {
    out.push('  <url>');
    out.push(`    <loc>${loc}</loc>`);
    out.push(`    <lastmod>${today}</lastmod>`);
    out.push(`    <changefreq>${f}</changefreq>`);
    out.push(`    <priority>${p}</priority>`);
    out.push('  </url>');
  }
  out.push('</urlset>');
  return out.join('\n') + '\n';
}

async function main() {
  if (!existsSync(path.join(DIST, 'index.html'))) {
    console.error(`prerender: ${DIST}/index.html non trovato, salto`);
    process.exit(0);
  }
  const chrome = findChrome();
  if (!chrome) {
    console.warn('prerender: Chromium non trovato (CHROME_PATH/chromium/google-chrome), salto il prerender');
    process.exit(0);
  }
  const server = await startServer();
  const port = server.address().port;
  const profile = path.join(os.tmpdir(), `grivetto-prerender-${process.pid}`);
  let ok = 0, fail = 0;
  for (const route of ROUTES) {
    for (const lang of LANGS) {
      const up = urlPath(lang, route);
      const url = `http://127.0.0.1:${port}${up}`;
      try {
        const { stdout } = await execFileP(chrome, [
          '--headless=new', '--no-sandbox', '--disable-gpu', '--disable-dev-shm-usage',
          '--hide-scrollbars', '--virtual-time-budget=7000', `--user-data-dir=${profile}`,
          '--dump-dom', url,
        ], { maxBuffer: 64 * 1024 * 1024, timeout: 90000 });
        let html = stdout;
        if (!/<h1/i.test(html)) {
          // secondo tentativo con budget piu' lungo
          const r2 = await execFileP(chrome, [
            '--headless=new', '--no-sandbox', '--disable-gpu', '--disable-dev-shm-usage',
            '--hide-scrollbars', '--virtual-time-budget=15000', `--user-data-dir=${profile}`,
            '--dump-dom', url,
          ], { maxBuffer: 64 * 1024 * 1024, timeout: 120000 });
          html = r2.stdout;
        }
        html = postProcess(html, lang, route);
        const outFile = up === '/' ? path.join(DIST, 'index.html') : path.join(DIST, up.replace(/^\//, ''), 'index.html');
        await mkdir(path.dirname(outFile), { recursive: true });
        await writeFile(outFile, html, 'utf8');
        ok++;
        console.log(`prerender ok  ${up}  (${(html.length / 1024).toFixed(0)} kB, h1=${/<h1/i.test(html)})`);
      } catch (e) {
        fail++;
        console.error(`prerender FAIL ${up}: ${e.message}`);
      }
    }
  }
  server.close();
  await writeFile(path.join(DIST, 'sitemap.xml'), buildSitemap(), 'utf8');
  console.log(`prerender: ${ok} ok, ${fail} fail; sitemap.xml rigenerata`);
  if (fail > 0) process.exitCode = 1;
}

main();
