// Writes skeleton.json: the script split into phrase shots (one phrase per shot, ~1-1.5 s). Edit THIS, never the JSON.
// BEATS: [beatId, title shown in the header, [phrases]]. Beat ids must match the files in the theme's overlays/pieces/sig/ (re-author them for a new script, see SKILL.md).
import fs from 'node:fs';
const BEATS = [
  ['account', 'the account', ['Example phrase one,', 'example phrase two.']],
  ['cta', 'comment', ['Last phrase of the script.']],
];
const shots = [], sections = []; let n = 0;
for (const [id, title, phrases] of BEATS) {
  const ids = phrases.map(p => { const s = 's' + String(++n).padStart(2, '0'); shots.push({id: s, narration: p, beat: id}); return s; });
  sections.push({id, title, shots: ids});
}
const sk = {title: 'my reel', theme: 'newsprint', format: {width: 1080, height: 1920, fps: 30}, captions: 'box', captionPlacement: 'fixed', lead: 0,
  voice: {provider: 'recorded', voice: 'your voice', speed: 1.0, note: 'voice/ is made by split-voice.mjs from the one take'}, shots, sections};
fs.writeFileSync(new URL('./skeleton.json', import.meta.url), JSON.stringify(sk, null, 1));
console.log(n, 'shots,', sections.length, 'beats');
