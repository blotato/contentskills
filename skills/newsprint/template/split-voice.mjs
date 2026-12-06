// Splits the ONE voice take (voice-src/src/full.wav, any voice, one take) into one clip per phrase shot.
// Word times come from the local transcript (voice-src/src/words.json); skeleton.json holds the script. Cuts sit mid-gap inside a sentence; at sentence edges the take's long pauses are dropped.
// Every clip is sped up by SPEED (ffmpeg atempo) to match the reference pace (3.3 words/s).
import fs from 'node:fs';
import path from 'node:path';
import {spawnSync} from 'node:child_process';
const dir = path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1'));
const SPEED = 1.17, PAUSE = .03;
const sk = JSON.parse(fs.readFileSync(path.join(dir, 'skeleton.json'), 'utf8'));
const hw = JSON.parse(fs.readFileSync(path.join(dir, 'voice-src/src/words.json'), 'utf8')); const W = Array.isArray(hw) ? hw : hw.words;
const norm = s => s.toLowerCase().replace(/[^a-z0-9]/g, ''), ALIAS = {} /* {spokenForm: 'transcribedForm'} for brand names a transcriber hears differently */;
let k = 0;
function take(token) { // consume transcript words until they spell the token
  const want = ALIAS[norm(token)] || norm(token), got = []; let acc = '';
  while (acc.length < want.length) { const w = W[k++]; if (!w) throw Error('ran out at ' + token); got.push(w); acc += norm(w.text); }
  if (acc !== want) throw Error(`token "${token}" vs heard "${got.map(w => w.text).join(' ')}"`);
  return got;
}
const shots = sk.shots.map(s => ({...s, toks: s.narration.trim().split(/\s+/)}));
for (const s of shots) s.words = s.toks.map(t => ({token: t, ws: take(t)}));
if (k !== W.length) throw Error(`script used ${k} of ${W.length} heard words`);
const groups = []; let cur = [];
for (const s of shots) { cur.push(s); if (/[.?!]["”]?$/.test(s.narration.trim()) || s === shots.at(-1)) { groups.push(cur); cur = []; } }
const out = path.join(dir, 'voice'); fs.mkdirSync(out, {recursive: true});
const first = s => s.words[0].ws[0], last = s => s.words.at(-1).ws.at(-1);
const result = {}; let total = 0;
for (const g of groups) g.forEach((s, j) => {
  const a = j === 0 ? Math.max(0, first(s).start - .04) : (last(g[j - 1]).end + first(s).start) / 2;
  const b = j === g.length - 1 ? last(s).end + .05 : (last(s).end + first(g[j + 1]).start) / 2;
  const file = path.join(out, `${s.id}.wav`);
  const r = spawnSync('ffmpeg', ['-y', '-loglevel', 'error', '-ss', a.toFixed(3), '-t', (b - a).toFixed(3), '-i', path.join(dir, 'voice-src/src/full.wav'), '-af', `atempo=${SPEED},apad=pad_dur=${PAUSE}`, '-ar', '24000', '-ac', '1', file]);
  if (r.status) throw Error(r.stderr.toString());
  const dur = (b - a) / SPEED + (j === g.length - 1 ? PAUSE : 0); total += dur;
  result[s.id] = {text: s.narration, file: `${s.id}.wav`, duration: +dur.toFixed(3), timing: 'transcript',
    words: s.words.map(w => ({text: w.token, start: +((w.ws[0].start - a) / SPEED).toFixed(3), end: +((w.ws.at(-1).end - a) / SPEED).toFixed(3)}))};
});
fs.writeFileSync(path.join(out, 'voice.json'), JSON.stringify({provider: 'recorded', voice: sk.voice.voice, speed: SPEED, shots: result}, null, 2) + '\n');
const durs = Object.values(result).map(r => r.duration).sort((x, y) => x - y);
console.log('wrote voice/, total', total.toFixed(2), 's, shots', durs.length, 'median', durs[durs.length >> 1].toFixed(2), 's, words/s', (213 / total).toFixed(2));
