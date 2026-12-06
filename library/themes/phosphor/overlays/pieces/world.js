import {sampleReel} from '/library/_shared/reel-sample.js';
import {C, F, stage, text, label, span, clamp, ease, easeIn, glide, POP, measure} from '../../kit.js';
import {circ, rr} from './_sig.js';
import {build as b01} from './sig/account.js'; import {build as b02} from './sig/handoff.js'; import {build as b03} from './sig/months.js'; import {build as b04} from './sig/early.js';
import {build as b05} from './sig/prompt.js'; import {build as b06} from './sig/unknown.js'; import {build as b07} from './sig/market.js'; import {build as b08} from './sig/slop.js';
import {build as b09} from './sig/files.js'; import {build as b10} from './sig/motion.js'; import {build as b11} from './sig/captions.js'; import {build as b12} from './sig/audio.js';
import {build as b13} from './sig/scores.js'; import {build as b14} from './sig/line.js'; import {build as b15} from './sig/result.js'; import {build as b16} from './sig/cta.js';
// WORLD (signal-night, local trial): ONE persistent ground + header + word-by-word headline, with 16 beat scenes (overlays/pieces/sig/<id>.js) drawn on it as pure functions of the absolute story time
// T = props.base + t (every shot mounts this same piece with a different base, so cuts are invisible). Look: night HUD / terminal. Near-black ground with a dot grid and scanlines, mono header, headline typed with a block cursor, keywords in one acid-lime accent with a glow, scenes leave with a CRT collapse.
// props: base, wt/we (absolute word start/end seconds), words, keys (word indexes that are highlighted), blocks [{w0, w1}] (headline pages), beats [{id, num, title, a, b, w0, w1, halftone}].
// Beat module contract: `export function build(ctx) -> {seek(T), metric(T)}`; ctx = {st, g, a, b, wt, we, words, w0, w1, W, H, beat}. seek(T) is PURE in absolute T (called with T < a and T > b too: hold the final state).
// metric(T) -> {label, value, hot?} for the header. Picture zone x 60-1020, y 560-1480; the app's top bar owns y < 220.
export const meta = {duration: 8, live: true};
export const defaults = {base: 0, wt: [], we: [], words: [], keys: [], blocks: [], beats: []};
const BUILDERS = [b01, b02, b03, b04, b05, b06, b07, b08, b09, b10, b11, b12, b13, b14, b15, b16];

const SIZE = 76, LEAD = 94, X0 = 60, MAXW = 960;
const exitTf = q => `translate(540 1020) scale(1 ${(1 - q * .97).toFixed(4)}) translate(-540 -1020)`;
export function mount(el, props = defaults) {
  const p = {...defaults, ...props}, st = stage(el, {mode: 'overlay'}), root = st.root;
  if (!p.beats.length) return sampleReel(root, C, F); // no storyboard (the dashboard card)
  root.append('rect').attr('width', 1080).attr('height', 1920).attr('fill', C.paper);
  let dd = '', sl = ''; for (let y = 24; y < 1920; y += 48) for (let x = 24; x < 1080; x += 48) dd += `M${x} ${y}h.1`; for (let y = 0; y < 1920; y += 6) sl += `M0 ${y}H1080`;
  root.append('path').attr('d', dd).attr('stroke', C.rule).attr('stroke-width', 3).attr('stroke-linecap', 'round').attr('opacity', .55);
  root.append('path').attr('d', sl).attr('stroke', C.ink).attr('stroke-width', 1).attr('opacity', .035);
  const glow = st.defs.append('filter').attr('id', `${st.id}-nglow`).attr('x', '-30%').attr('y', '-40%').attr('width', '160%').attr('height', '180%');
  glow.append('feDropShadow').attr('dx', 0).attr('dy', 0).attr('stdDeviation', 9).attr('flood-color', C.crimson).attr('flood-opacity', .75);
  const scenes = root.append('g'), beats = p.beats.map((b, i) => ({b, i, g: scenes.append('g'), s: null}));
  const open = e => e.s ??= BUILDERS[e.i]({st, g: e.g, a: e.b.a, b: e.b.b, wt: p.wt, we: p.we, words: p.words, w0: e.b.w0, w1: e.b.w1, W: 1080, H: 1920, beat: e.b});
  const hide = n => n.style('display', 'none'), show = n => n.style('display', null);
  const metricOf = T => { const i = p.beats.findIndex(b => T < b.b + .07); const k = i < 0 ? p.beats.length - 1 : i; return {k, m: open(beats[k]).metric?.(T) ?? {}}; };
  const pages = p.blocks.map(bk => ({bk, pg: null}));
  // ---- header: [01] THE ACCOUNT .......... FOLLOWERS 39,531, with a hairline under it
  const hdr = root.append('g'); hdr.append('path').attr('d', `M${X0} 276H1020`).attr('stroke', C.rule).attr('stroke-width', 2);
  const left = text(hdr, X0, 252, '', {size: 22, font: F.mono, weight: 700, color: C.umber, track: .06}), right = text(hdr, 1020, 252, '', {size: 22, font: F.mono, weight: 500, color: C.mute, anchor: 'end'});
  const rVal = text(hdr, 1020, 252, '', {font: F.mono, size: 22, weight: 700, color: C.crimson, anchor: 'end'});
  // ---- headline pages: typed word by word, keywords in the accent with a glow, a block cursor follows the last word
  const layout = bk => {
    const gg = root.append('g'), items = []; let x = X0, y = 372;
    for (let w = bk.w0; w < bk.w1; w++) {
      const key = p.keys.includes(w), str = p.words[w], wd = measure(str, SIZE, {font: F.grot, weight: 800});
      if (x + wd > X0 + MAXW && x > X0) { x = X0; y += LEAD; }
      const t = text(gg, x, y, str, {font: F.grot, size: SIZE, weight: 800, color: key ? C.crimson : C.ink, opacity: 0}); if (key) t.attr('filter', `url(#${st.id}-nglow)`);
      items.push({t, w, x, y, wd}); x += wd + SIZE * .26;
    }
    const cur = gg.append('rect').attr('width', 30).attr('height', SIZE * .86).attr('fill', C.crimson).attr('opacity', 0);
    return {gg, items, cur};
  };
  return {seek(t) {
    const T = p.base + t;
    const LAST = beats.length - 1;
    beats.forEach((e, i) => {
      // exit first (0.24 s, ending just after the last word), THEN the next scene's first elements arrive: nothing is drawn over the next scene
      const on = T >= e.b.a - .06 && T <= e.b.b + (i === LAST ? .45 : .07); on ? show(e.g) : hide(e.g);
      if (on) { open(e).seek(T); const q = i === LAST ? 0 : easeIn(clamp((T - (e.b.b - .2)) / .26)); e.g.attr('opacity', (1 - q).toFixed(3)).attr('transform', q > 0 ? exitTf(q) : null); }
    });
    const {k, m} = metricOf(T), bt = p.beats[k];
    left.text(`[${String(bt.num).padStart(2, '0')}] ${bt.title.toUpperCase()}`); right.text(m.label ? m.label.toUpperCase() + '  ' : ''); rVal.text(m.value ?? '').attr('fill', m.hot === false ? C.ink : C.crimson);
    right.attr('x', 1020 - measure(`${m.value ?? ''}`, 22, {font: F.mono, weight: 700}) - 10);
    pages.forEach(ent => {
      const startT = p.wt[ent.bk.w0] - .03, next = p.blocks.find(b => b.w0 === ent.bk.w1), endT = next ? p.wt[next.w0] - .03 : 1e9, on = T >= startT && T < endT;
      if (on) ent.pg ??= layout(ent.bk); if (!ent.pg) return; const pg = ent.pg; on ? show(pg.gg) : hide(pg.gg);
      if (!on) return; let last = null;
      pg.items.forEach(it => { const shown = T >= p.wt[it.w] - .03; it.t.attr('opacity', shown ? 1 : 0); if (shown) last = it; });
      if (last) pg.cur.attr('x', last.x + last.wd + 10).attr('y', last.y - SIZE * .74).attr('opacity', Math.floor(T * 3.4) % 2 === 0 ? .95 : .15); else pg.cur.attr('opacity', 0);
    });
  }};
}
