// Draws the 3D edit effects (page.html) in the headless browser, one frame at a time, for edit3d.py.
//   node server.mjs <input dir>
// Reads one JSON request per line on stdin, answers one JSON line on stdout:
//   {"op":"load","name":"claw_machine","props":{...}}            -> {"ok":true,"duration":3.7}
//   {"op":"frame","t":1.2,"n":7,"head":{...},"out":"<jpg path>"} -> {"ok":true}  (reads frame.jpg, person.png, plate.jpg, mask.png from <input dir>)
// Errors come back as {"ok":false,"error":"..."}. Exits when stdin closes.
import {spawn} from 'node:child_process';
import {createServer} from 'node:http';
import {mkdtempSync, readFileSync, rmSync, writeFileSync, existsSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join, resolve, extname, sep} from 'node:path';
import {fileURLToPath} from 'node:url';
import {createInterface} from 'node:readline';
import {browserBinary} from '../../../../pipeline/tools.mjs';

const HERE = fileURLToPath(new URL('.', import.meta.url)), ROOT = resolve(HERE, '../../..');      // ROOT = library/
const INPUT = resolve(process.argv[2] ?? '.');
const TYPES = {'.html': 'text/html', '.js': 'text/javascript', '.png': 'image/png', '.jpg': 'image/jpeg', '.ttf': 'font/ttf', '.otf': 'font/otf', '.woff2': 'font/woff2', '.json': 'application/json', '.svg': 'image/svg+xml'};

// files: /__in/<name> from the input dir, everything else from library/
const server = createServer((req, res) => {
  const path = decodeURIComponent(new URL(req.url, 'http://x').pathname);
  const file = path.startsWith('/__in/') ? join(INPUT, path.slice(6)) : resolve(ROOT, '.' + path);
  if (!(file.startsWith(INPUT + sep) || file.startsWith(ROOT + sep)) || !existsSync(file)) { res.writeHead(404); res.end(); return; }
  res.writeHead(200, {'content-type': TYPES[extname(file).toLowerCase()] ?? 'application/octet-stream', 'cache-control': 'no-store'});
  res.end(readFileSync(file));
});
await new Promise(ok => server.listen(0, '127.0.0.1', ok));
const port = server.address().port;

// the browser: the real GPU when there is one (EDIT3D_GL=swiftshader forces the software renderer, EDIT3D_GL="<flags>" sets the flags)
const profile = mkdtempSync(join(tmpdir(), 'edit3d-chrome-'));
const ANGLE = {win32: 'd3d11', darwin: 'metal'}[process.platform] ?? 'vulkan';
const gl = process.env.EDIT3D_GL === 'swiftshader' ? ['--use-angle=swiftshader', '--enable-unsafe-swiftshader']
  : process.env.EDIT3D_GL ? process.env.EDIT3D_GL.split(' ') : [`--use-angle=${ANGLE}`, '--ignore-gpu-blocklist', '--enable-unsafe-swiftshader'];
const chrome = spawn(browserBinary(), ['--headless', '--remote-debugging-port=0', '--hide-scrollbars', ...gl, '--no-first-run', '--disable-background-timer-throttling',
  '--disable-renderer-backgrounding', `--user-data-dir=${profile}`, 'about:blank'], {stdio: ['ignore', 'ignore', 'pipe']});
const quit = () => { try { chrome.kill(); } catch {} server.close(); setTimeout(() => { try { rmSync(profile, {recursive: true, force: true}); } catch {} process.exit(0); }, 300); };

const wsUrl = await new Promise((ok, bad) => {
  let log = '';
  chrome.stderr.on('data', chunk => { log += chunk; const m = /DevTools listening on (ws:\/\/\S+)/.exec(log); if (m) ok(m[1]); });
  chrome.on('exit', () => bad(Error('Chrome exited before it was ready:\n' + log)));
  setTimeout(() => bad(Error('Chrome did not start within 20s')), 20000);
});
const socket = new WebSocket(wsUrl), pending = new Map(), errors = [];
let nextId = 0;
await new Promise((ok, bad) => { socket.onopen = ok; socket.onerror = () => bad(Error('Could not connect to Chrome')); });
socket.onmessage = event => {
  const m = JSON.parse(event.data), w = pending.get(m.id);
  if (m.method === 'Runtime.exceptionThrown') { const d = m.params.exceptionDetails; errors.push(d.exception?.description ?? d.text); }
  if (m.method === 'Runtime.consoleAPICalled' && m.params.type === 'error') errors.push(m.params.args.map(a => a.value ?? a.description).join(' '));
  if (!w) return;
  pending.delete(m.id); m.error ? w.bad(Error(m.error.message)) : w.ok(m.result);
};
const send = (method, params = {}, sessionId) => new Promise((ok, bad) => { const id = ++nextId; pending.set(id, {ok, bad}); socket.send(JSON.stringify({id, method, params, sessionId})); });
const {targetId} = await send('Target.createTarget', {url: 'about:blank'});
const {sessionId} = await send('Target.attachToTarget', {targetId, flatten: true});
const page = (method, params) => send(method, params, sessionId);
const evaluate = async expression => {
  const {result, exceptionDetails} = await page('Runtime.evaluate', {expression, awaitPromise: true, returnByValue: true});
  if (exceptionDetails) throw Error(exceptionDetails.exception?.description || exceptionDetails.text);
  return result.value;
};
await page('Emulation.setDeviceMetricsOverride', {width: 1080, height: 1920, deviceScaleFactor: 1, mobile: false});
await page('Runtime.enable');
let loaded = null;
const open = async () => {
  await page('Page.navigate', {url: `http://127.0.0.1:${port}/_shared/edit-fx/3d/page.html`});
  for (let i = 0; !(await evaluate('!!(window.edit3d && document.readyState === "complete")').catch(() => false)); i++) {
    if (i > 150) throw Error('The 3D page did not load within 30s' + (errors.length ? ': ' + errors[0] : ''));
    await new Promise(r => setTimeout(r, 200));
  }
};

const handle = async q => {
  if (q.op === 'load') {
    const key = JSON.stringify([q.name, q.props ?? {}]);
    if (loaded?.key !== key) { await open(); errors.length = 0; const r = await evaluate(`edit3d.load(${JSON.stringify(q.name)}, ${JSON.stringify(q.props ?? {})})`); loaded = {key, ...r}; }
    const webgl = await evaluate('(() => { const c = document.createElement("canvas").getContext("webgl2"); const d = c && c.getExtension("WEBGL_debug_renderer_info"); return d ? c.getParameter(d.UNMASKED_RENDERER_WEBGL) : String(!!c); })()');
    return {duration: loaded.duration, renderer: webgl};
  }
  if (q.op === 'frame') {
    errors.length = 0;
    await evaluate(`edit3d.frame(${JSON.stringify({t: q.t, n: q.n, head: q.head})})`);
    if (errors.length) throw Error(errors[0]);
    const shot = await page('Page.captureScreenshot', {format: 'jpeg', quality: 95, captureBeyondViewport: false});
    writeFileSync(q.out, Buffer.from(shot.data, 'base64'));
    return {};
  }
  throw Error('unknown op ' + q.op);
};

const lines = createInterface({input: process.stdin});
let chain = Promise.resolve();
lines.on('line', line => { chain = chain.then(async () => {
  let reply;
  try { reply = {ok: true, ...(await handle(JSON.parse(line)))}; } catch (e) { reply = {ok: false, error: String(e?.stack || e)}; }
  process.stdout.write(JSON.stringify(reply) + '\n');
}); });
lines.on('close', () => chain.then(quit));
process.stdout.write(JSON.stringify({ok: true, ready: true}) + '\n');
