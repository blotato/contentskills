// Generates storyboard.json from skeleton.json + voice/voice.json. Edit THIS, never the JSON.
// Every shot mounts the SAME world (overlays/world, theme newsprint) with props.base = the shot start on the story clock, so every cut is invisible. Voice only (autoSounds false).
import fs from 'node:fs';
const dir = new URL('./', import.meta.url);
const sk = JSON.parse(fs.readFileSync(new URL('skeleton.json', dir))), vo = JSON.parse(fs.readFileSync(new URL('voice/voice.json', dir)));
const TAIL = 1.2, r = x => +x.toFixed(3), norm = s => s.toLowerCase().replace(/[^a-z0-9]/g, '');
// accent words (normalised: lowercase letters/digits only), e.g. 'system', '40000'. Pick the one word per phrase that carries the meaning.
const KEYS = new Set([]);
const HALFTONE = new Set(['slop', 'line', 'cta']);
let cursor = 0; const start = {}, dur = {}, wt = [], we = [], words = [], shotWords = {};
for (const s of sk.shots) {
  const v = vo.shots[s.id]; start[s.id] = cursor; dur[s.id] = v.duration + (s === sk.shots.at(-1) ? TAIL : 0); shotWords[s.id] = [words.length, words.length + v.words.length];
  v.words.forEach(x => { wt.push(r(cursor + x.start)); we.push(r(cursor + x.end)); words.push(x.text); }); cursor += dur[s.id];
}
const keys = words.map((w, i) => KEYS.has(norm(w)) ? i : -1).filter(i => i >= 0);
// headline pages: phrases pile up until ~46 characters, a sentence end starts a new page
const blocks = []; let cur = null, prevEnd = true;
for (const s of sk.shots) {
  const [w0, w1] = shotWords[s.id], len = s.narration.length;
  if (!cur || prevEnd || cur.chars + len > 46) { cur = {w0, w1, chars: len}; blocks.push(cur); } else { cur.w1 = w1; cur.chars += len + 1; }
  prevEnd = /[.?!]["”]?$/.test(s.narration.trim());
}
blocks.forEach(b => delete b.chars);
const beats = sk.sections.map((sec, i) => {
  const ids = sec.shots, a = start[ids[0]], bId = ids.at(-1), b = start[bId] + dur[bId];
  return {id: sec.id, num: i + 1, title: sec.title, a: r(a), b: r(b), w0: shotWords[ids[0]][0], w1: shotWords[bId][1], ...(HALFTONE.has(sec.id) ? {halftone: true} : {})};
});
const props = {wt, we, words, keys, blocks, beats};
const out = {...sk, autoSounds: false, shots: [], sections: []};
delete out.captions; delete out.captionPlacement;
for (const s of sk.shots) {
  out.shots.push({id: s.id, narration: s.narration, duration: r(dur[s.id]), sounds: [], camera: {push: 0, kicks: []}, candidates: [{status: 'usable', background: {piece: 'overlays/world', props: {base: r(start[s.id]), ...props}}}], pick: 0});
}
const JOB = {account: 'hook', handoff: 'turn', months: 'proof', slop: 'contrast', files: 'demo', scores: 'demo', line: 'demo', result: 'payoff', cta: 'cta'};
out.sections = sk.sections.map(sec => ({id: sec.id, title: sec.title, shots: sec.shots, ...(JOB[sec.id] ? {job: JOB[sec.id]} : {})}));
fs.writeFileSync(new URL('storyboard.json', dir), JSON.stringify(out, null, 1));
const m = {duration: r(cursor), shots: sk.shots.length, words: words.length, blocks: blocks.length, beats: beats.length, keys: keys.length};
fs.writeFileSync(new URL('metrics.json', dir), JSON.stringify(m, null, 1)); console.log(JSON.stringify(m));
