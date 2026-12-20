import { watch } from 'node:fs';
import path from 'node:path';
import { build, ROOT } from './build.mjs';
import { startServer } from './serve.mjs';

await build({ network: false });
const preview = startServer({ liveReload: true });
preview.server.on('listening', () => console.log(`Off Syllabus: http://127.0.0.1:${preview.server.address().port}/`));
let pending = false;
let working = false;
let timer;
async function rebuild() {
  pending = true;
  if (working) return;
  working = true;
  while (pending) {
    pending = false;
    try { await build(); preview.reload(); } catch (error) { console.error(`Build failed; keeping the last successful output. ${error.message}`); }
  }
  working = false;
}
const changed = () => { clearTimeout(timer); timer = setTimeout(rebuild, 180); };
const watchers = [watch(path.join(ROOT, 'README.md'), changed), watch(path.join(ROOT, 'site'), { recursive: true }, changed)];
rebuild();
const close = () => { watchers.forEach((watcher) => watcher.close()); preview.close(); process.exit(); };
process.on('SIGINT', close); process.on('SIGTERM', close);
