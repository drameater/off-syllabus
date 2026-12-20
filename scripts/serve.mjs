import http from 'node:http';
import { createReadStream } from 'node:fs';
import { stat, readFile } from 'node:fs/promises';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { ROOT } from './build.mjs';

const types = { '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.woff2': 'font/woff2', '.txt': 'text/plain; charset=utf-8' };

export function startServer({ directory = path.join(ROOT, 'dist'), port = Number(process.env.PORT || 4173), basePath = '/', liveReload = false } = {}) {
  const root = path.resolve(directory);
  const clients = new Set();
  const server = http.createServer(async (request, response) => {
    let pathname;
    try { pathname = decodeURIComponent(new URL(request.url, 'http://localhost').pathname); } catch { response.writeHead(400).end('Bad request'); return; }
    if (!['GET', 'HEAD'].includes(request.method)) { response.writeHead(405).end('Method not allowed'); return; }
    if (liveReload && pathname === `${basePath}__reload`) {
      response.writeHead(200, { 'Content-Type': 'text/event-stream', 'Cache-Control': 'no-cache', Connection: 'keep-alive' });
      response.write(': connected\n\n');
      clients.add(response);
      request.on('close', () => clients.delete(response));
      return;
    }
    if (!pathname.startsWith(basePath)) { response.writeHead(404).end('Not found'); return; }
    const file = path.resolve(root, `.${pathname.slice(basePath.length - 1)}`, pathname.endsWith('/') ? 'index.html' : '');
    if (file !== root && !file.startsWith(`${root}${path.sep}`)) { response.writeHead(403).end('Forbidden'); return; }
    try {
      if (!(await stat(file)).isFile()) throw new Error('Not a file');
      response.writeHead(200, { 'Content-Type': types[path.extname(file)] || 'application/octet-stream', 'Cache-Control': 'no-cache', 'X-Content-Type-Options': 'nosniff' });
      if (request.method === 'HEAD') { response.end(); return; }
      if (liveReload && path.extname(file) === '.html') {
        let html = await readFile(file, 'utf8');
        if (liveReload) html = html.replace('</body>', `<script>new EventSource(${JSON.stringify(`${basePath}__reload`)}).onmessage=()=>location.reload()</script></body>`);
        response.end(html);
      } else {
        const stream = createReadStream(file);
        stream.on('error', () => response.destroy());
        stream.pipe(response);
      }
    } catch { response.writeHead(404).end('Not found'); }
  });
  server.listen(port, '127.0.0.1');
  return { server, reload: () => clients.forEach((client) => client.write('data: reload\n\n')), close: () => { clients.forEach((client) => client.end()); server.close(); } };
}

if (process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href) {
  const preview = startServer();
  preview.server.on('listening', () => console.log(`Off Syllabus: http://127.0.0.1:${preview.server.address().port}/`));
  const close = () => { preview.close(); process.exit(); };
  process.on('SIGINT', close); process.on('SIGTERM', close);
}
