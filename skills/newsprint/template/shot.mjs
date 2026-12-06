// Look at the world at absolute story times, headless, without touching out/ (safe to run from several sessions at once):
//   node projects/<project>/shot.mjs <outdir> <T> [T...]      -> <outdir>/T<seconds>.png (540x960) and a contact sheet sheet.png if ffmpeg exists
// Needs the dashboard server on port 4600 (npm run dashboard).
import fs from 'node:fs';
import path from 'node:path';
import {spawnSync} from 'node:child_process';
const {browserBinary} = await import('../../pipeline/tools.mjs');
const dir = path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1'));
const [out, ...ts] = process.argv.slice(2); fs.mkdirSync(out, {recursive: true});
const sb = JSON.parse(fs.readFileSync(path.join(dir, 'storyboard.json'), 'utf8')), props = {...sb.shots[0].candidates[0].background.props, base: 0};
const bin = await browserBinary(); const files = [];
for (const T of ts) {
  const url = `http://localhost:4600/library/_shared/stage.html?theme=newsprint&piece=overlays/world&t=0&props=${encodeURIComponent(JSON.stringify({...props, base: +T}))}`, file = path.resolve(out, `T${String(T).replace('.', '_')}.png`);
  const r = spawnSync(bin, ['--headless', '--no-sandbox', '--hide-scrollbars', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--window-size=540,960', '--virtual-time-budget=4000', `--screenshot=${file}`, url], {encoding: 'utf8'});
  if (!fs.existsSync(file)) { console.error('no screenshot for', T, (r.stderr || '').slice(-300)); continue; } files.push(file); console.log(file);
}
if (files.length > 1) { const sheet = path.resolve(out, 'sheet.png'); spawnSync('ffmpeg', ['-y', '-loglevel', 'error', ...files.flatMap(f => ['-i', f]), '-filter_complex', `hstack=inputs=${files.length}`, sheet]); if (fs.existsSync(sheet)) console.log(sheet); }
