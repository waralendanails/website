/** Local preview of dist/ with Netlify-style extensionless URLs. Run: npm run build && npm run preview */
import { createServer } from 'http';
import { readFile } from 'fs/promises';
import { extname, join, normalize } from 'path';

const PORT = process.env.PORT || 4173;
const TYPES = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.json': 'application/json', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.woff2': 'font/woff2', '.ttf': 'font/ttf' };

createServer(async (req, res) => {
  let path;
  try { path = normalize(decodeURIComponent(new URL(req.url, 'http://x').pathname)); }
  catch { res.writeHead(400).end(); return; }
  const base = path.replace(/\/$/, '') || '/index';
  for (const file of extname(base) ? [base] : [`${base}.html`, `${base}/index.html`]) {
    try {
      const body = await readFile(join('dist', file));
      res.writeHead(200, { 'Content-Type': TYPES[extname(file)] || 'application/octet-stream' }).end(body);
      return;
    } catch { /* try next */ }
  }
  res.writeHead(404, { 'Content-Type': 'text/plain' }).end('Not found');
}).listen(PORT, '127.0.0.1', () => console.log(`http://localhost:${PORT}/przyprawnik`));
