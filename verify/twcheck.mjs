// twcheck.mjs SITE PAGE: does every class on the page (as it opens, and after clicking through its controls) have a CSS rule behind
// it? Lists class tokens no stylesheet selects (some are only script hooks), page errors, and fonts that failed to load.
import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path';
const [ROOT, PAGE] = process.argv.slice(2);
const T = { '.html': 'text/html', '.htm': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.woff2': 'font/woff2', '.ttf': 'font/ttf', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png' };
const asked = [];
const srv = http.createServer((q, r) => { const rel = decodeURIComponent(q.url.split('?')[0]).slice(1) || 'index.html'; asked.push(rel); fs.readFile(path.join(ROOT, rel), (e, b) => { r.writeHead(e ? 404 : 200, { 'content-type': T[path.extname(rel)] || 'application/octet-stream' }); r.end(e ? '' : b); }); }).listen(0);
const pw = await import('/opt/node22/lib/node_modules/playwright/index.mjs'); const { chromium } = pw.default || pw;
const B = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium', args: ['--headless=new', '--no-sandbox'] });
const p = await B.newPage({ viewport: { width: 1400, height: 900 } }); const errs = []; p.on('pageerror', e => errs.push(e.message.split('\n')[0])); const bad = []; p.on('response', r => { if (r.status() >= 400) bad.push(r.status() + ' ' + r.url()); }); p.on('requestfailed', r => bad.push('failed ' + r.url())); const outside = []; p.on('request', r => { const u = new URL(r.url()); if (/^https?:$/.test(u.protocol) && u.hostname !== '127.0.0.1') outside.push(r.url()); });
await p.goto('http://127.0.0.1:' + srv.address().port + '/' + PAGE.split('/').map(encodeURIComponent).join('/')); await p.waitForTimeout(800);
const seen = new Set(); const grab = async () => (await p.evaluate(() => [...document.querySelectorAll('[class]')].flatMap(e => [...e.classList]))).forEach(c => seen.add(c));
await grab();
// click through: every visible button and list item, a few times over
for (let round = 0; round < 3; round++) { const n = await p.evaluate(() => document.querySelectorAll('button, [onclick], li, .cursor-pointer').length);
  for (let i = 0; i < Math.min(n, 80); i++) { await p.evaluate(i => { const e = document.querySelectorAll('button, [onclick], li, .cursor-pointer')[i]; if (e && e.offsetParent) e.click(); }, i).catch(() => {}); await p.waitForTimeout(20); await grab(); } }
const missing = await p.evaluate(cls => { const sels = []; const walk = rules => { for (const r of rules) { if (r.selectorText) sels.push(r.selectorText); if (r.cssRules) walk(r.cssRules); } }; for (const sh of document.styleSheets) { try { walk(sh.cssRules); } catch (e) {} }
  // every class a selector names, exactly (CSS escapes undone), so .bg-sky-600 isn't found inside .bg-sky-600\/20
  const have = new Set(); for (const s of sels) for (const m of s.matchAll(/\.((?:\\[^\s]|[\w-])+)/g)) have.add(m[1].replace(/\\(.)/g, '$1'));
  return cls.filter(c => !have.has(c)); }, [...seen]);
const fonts = await p.evaluate(async () => { await document.fonts.ready; return [...document.fonts].map(f => f.family + ' ' + f.weight + ' ' + f.status); });
console.log('classes seen', seen.size, '| with no rule:', missing.join(' ') || 'none');
console.log('errors:', errs.join(' | ') || 'none'); console.log('failed loads:', bad.join(' | ') || 'none'); console.log('fonts:', fonts.join('; ')); console.log('outside requests:', outside.length, outside.join(' | '), '(' + asked.length + ' from the site itself)');
await B.close(); srv.close();
