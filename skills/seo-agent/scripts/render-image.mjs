#!/usr/bin/env node
/**
 * Render self-contained HTML designs to PNG with the bundled headless Chrome (free, local).
 *
 *   node skills/seo-agent/scripts/render-image.mjs <html file or folder> [out folder]
 *
 * Size per page: <meta name="size" content="1080x1350"> in its head (default 1080x1350).
 * Each <name>.html becomes <out>/<name>.png.
 */
import { readFileSync, readdirSync, statSync, mkdirSync, existsSync } from 'node:fs';
import { join, resolve, basename, dirname, extname } from 'node:path';
import { execFileSync } from 'node:child_process';
import { pathToFileURL, fileURLToPath } from 'node:url';

const [input, outArg] = process.argv.slice(2);
if (!input) { console.error('Usage: render-image.mjs <html file or folder> [out folder]'); process.exit(1); }

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..', '..', '..');
const { browserBinary } = await import(pathToFileURL(join(root, 'pipeline', 'tools.mjs')).href);
const chrome = browserBinary();

const src = resolve(input);
const files = statSync(src).isDirectory()
  ? readdirSync(src).filter(f => extname(f) === '.html').map(f => join(src, f))
  : [src];
if (!files.length) { console.error(`No .html files in ${src}`); process.exit(1); }

const out = resolve(outArg || (statSync(src).isDirectory() ? src : dirname(src)));
mkdirSync(out, { recursive: true });

for (const file of files) {
  const m = /<meta\s+name=["']size["']\s+content=["'](\d+)x(\d+)["']/i.exec(readFileSync(file, 'utf8'));
  const [w, h] = m ? [m[1], m[2]] : ['1080', '1350'];
  const png = join(out, basename(file, '.html') + '.png');
  execFileSync(chrome, [
    '--headless', '--disable-gpu', '--hide-scrollbars', '--force-device-scale-factor=1',
    `--window-size=${w},${h}`, '--virtual-time-budget=4000', `--screenshot=${png}`,
    pathToFileURL(file).href,
  ], { stdio: 'ignore' });
  if (!existsSync(png)) { console.error(`Failed: ${file}`); process.exitCode = 1; continue; }
  console.log(`${png}  (${w}x${h})`);
}
