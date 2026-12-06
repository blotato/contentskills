// OVERSHOOT LINT. Rule: every element that APPEARS must enter with an elastic overshoot (pop / drop / slide / unfold from the theme's _sig.js, which use POP).
// Usage (from v2/): node skills/newsprint/template/check-overshoot.mjs <theme> [folder]     e.g. newsprint | phosphor ; folder defaults to sig (use sig2 for the camera beats)
// It lists every place a beat file fades or scales something in with ease / glide / RISE / span but never calls pop/drop/slide/unfold/stampSet/POP nearby.
// Each hit is a REVIEW item: either switch the entrance to pop()/drop()/slide()/unfold(), or it is not an entrance (a counter, a draw-on line, a bar fill) and may stay.
import fs from 'node:fs';
const theme = process.argv[2] ?? 'newsprint', dir = new URL(`../../../../library/themes/${theme}/overlays/pieces/${process.argv[3] ?? 'sig'}/`, import.meta.url);
const OVER = /\b(pop|drop|slide|unfold|stampSet|POP|flip)\(/;
const ENTER = /attr\('opacity',[^)]*\b(ease|glide|RISE|span|smooth)\(|\.style\('opacity'|opacity: *(ease|glide|RISE|span|smooth)\(/;
let hits = 0;
for (const f of fs.readdirSync(dir).filter(f => f.endsWith('.js'))) {
  const lines = fs.readFileSync(new URL(f, dir), 'utf8').split('\n');
  lines.forEach((ln, i) => {
    if (!ENTER.test(ln)) return;
    const near = lines.slice(Math.max(0, i - 3), i + 4).join('\n');
    if (OVER.test(near)) return;
    hits++; console.log(`${f}:${i + 1}  ${ln.trim().slice(0, 140)}`);
  });
}
console.log(hits ? `\n${hits} entrance(s) without an overshoot: fix or justify each.` : 'OK: every entrance overshoots.');
process.exitCode = hits ? 1 : 0;
