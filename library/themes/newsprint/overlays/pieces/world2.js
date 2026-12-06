import {sampleReel} from '/library/_shared/reel-sample.js';
import {C, F, stage, text, label, span, clamp, ease, easeIn, glide, POP, measure} from '../../kit.js';
import {circ, rr} from './_sig.js';
import {build as b01} from './sig/account.js'; import {build as b02} from './sig/handoff.js'; import {build as b03} from './sig/months.js'; import {build as b04} from './sig/early.js';
import {build as b05} from './sig/prompt.js'; import {build as b06} from './sig/unknown.js'; import {build as b07} from './sig/market.js'; import {build as b08} from './sig/slop.js';
import {build as b09} from './sig/files.js'; import {build as b10} from './sig/motion.js'; import {build as b11} from './sig/captions.js'; import {build as b12} from './sig/audio.js';
import {build as b13} from './sig/scores.js'; import {build as b14} from './sig/line.js'; import {build as b15} from './sig/result.js'; import {build as b16} from './sig/cta.js';
import {build as n_freeedit} from './sig2/freeedit.js'; import {build as n_skip} from './sig2/skip.js'; import {build as n_step1} from './sig2/step1.js'; import {build as n_skills} from './sig2/skills.js'; import {build as n_step2} from './sig2/step2.js'; import {build as n_step3} from './sig2/step3.js'; import {build as n_step4} from './sig2/step4.js'; import {build as n_step5} from './sig2/step5.js'; import {build as n_note} from './sig2/note.js'; import {build as n_comment} from './sig2/comment.js'; 

// WORLD (newsprint, local trial): ONE persistent paper ground + header strip + word-by-word headline, with 16 beat scenes (overlays/pieces/sig/<id>.js) drawn on it as pure functions of the
// absolute story time T = props.base + t. Every shot of the video mounts this same piece with a different base, so cuts are invisible; scenes pile up cumulatively inside their beat.
// props: base (story seconds at shot open), wt (absolute start time of every spoken word), we (absolute end times), words (the word strings), keys (word indexes drawn red italic serif),
//        blocks [{w0, w1}] (the headline pages: word index ranges), beats [{id, num, title, a, b, w0, w1, halftone}] (a/b absolute seconds; w0/w1 word index range).
// Beat module contract: `export function build(ctx) -> {seek(T), metric(T)}`; ctx = {st, g (a <g> to draw in, 1080x1920 coordinates, clipped to nothing), a, b, wt, we, words, w0, w1, W:1080, H:1920, beat}.
// seek(T) is a PURE function of absolute T (it is called with T < a before the beat opens, and T > b after it, so hold the final state). metric(T) -> {label, value, hot?} for the header.
// Picture zone: x 60-1020, y 560-1480 (headline occupies y 300-540, header strip y 235-260; the app's top bar owns y < 220). Never draw below y 1500.
export const meta = {duration: 8, live: true};
export const defaults = {base: 0, wt: [], we: [], words: [], keys: [], blocks: [], beats: [], ghost: 0};

const BUILDERS = [b01, b02, b03, b04, b05, b06, b07, b08, b09, b10, b11, b12, b13, b14, b15, b16];
const BY_ID = {freeedit: n_freeedit, skip: n_skip, step1: n_step1, skills: n_skills, step2: n_step2, step3: n_step3, step4: n_step4, step5: n_step5, note: n_note, comment: n_comment};
const SIZE = 74, LEAD = 92, X0 = 60, MAXW = 960;

export const AHEAD = .03;   // seconds the pictures run ahead of the voice
const exitTf = q => `translate(540 ${(1020 - q * 56).toFixed(1)}) scale(${(1 - q * .05).toFixed(4)}) translate(-540 -1020)`;
export function mount(el, props = defaults) {
  const p = {...defaults, ...props}, st = stage(el, {mode: 'overlay'}), root = st.root;
  if (!p.beats.length) return sampleReel(root, C, F); // no storyboard (the dashboard card)
  root.append('rect').attr('width', 1080).attr('height', 1920).attr('fill', C.paper);
  // fine halftone dot ground that drifts slowly and shimmers (two offset grids), like the printed noise of the reference
  const defs = root.append('defs'), mkDots = (id, gap, r, op) => { const pt = defs.append('pattern').attr('id', id).attr('width', gap).attr('height', gap).attr('patternUnits', 'userSpaceOnUse'); pt.append('circle').attr('cx', gap / 2).attr('cy', gap / 2).attr('r', r).attr('fill', C.ink).attr('opacity', op); return pt; };
  const ptA = mkDots('hfA' + st.id, 9, .85, .13), ptB = mkDots('hfB' + st.id, 14, 1.1, .07);
  root.append('rect').attr('width', 1080).attr('height', 1920).attr('fill', `url(#hfA${st.id})`); root.append('rect').attr('width', 1080).attr('height', 1920).attr('fill', `url(#hfB${st.id})`);
  const zoneClip = root.append('clipPath').attr('id', 'zc' + st.id); zoneClip.append('rect').attr('x', 0).attr('y', 548).attr('width', 1080).attr('height', 960);
  const camG = root.append('g').attr('clip-path', `url(#zc${st.id})`), scenes = camG.append('g'), beats = p.beats.map((b, i) => ({b, i, g: scenes.append('g'), s: null}));
  // lazy: a beat's scene is built the first time it is on screen (a mount is cheap; the storyboard page mounts one world per shot)
  const open = e => e.s ??= (BY_ID[e.b.id] ?? BUILDERS[e.i])({st, g: e.g, a: e.b.a, b: e.b.b, wt: p.wt, we: p.we, words: p.words, w0: e.b.w0, w1: e.b.w1, W: 1080, H: 1920, beat: e.b});
  // ---- header strip
  const hdr = root.append('g'), left = text(hdr, X0, 252, '', {size: 22, font: F.mono, weight: 500, color: C.mute}), right = text(hdr, 1020, 252, '', {size: 22, font: F.mono, weight: 500, color: C.mute, anchor: 'end'});
  const rVal = text(hdr, 1020, 252, '', {font: F.mono, size: 22, weight: 700, color: C.crimson, anchor: 'end'});
  // ---- headline pages: each block lays out all its words, reveals them as spoken
  const layout = bk => {
    const gg = root.append('g'), items = []; let x = X0, y = 366;
    for (let w = bk.w0; w < bk.w1; w++) {
      const key = p.keys.includes(w), str = p.words[w], font = key ? F.italic : F.grot, size = key ? SIZE * 1.12 : SIZE, wd = measure(key ? `*${str}*` : str, size, {font: F.grot, weight: 600, italicFont: F.italic});
      if (x + wd > X0 + MAXW && x > X0) { x = X0; y += LEAD; }
      const t = text(gg, x, y, str, {font, size, weight: key ? 400 : 600, color: key ? C.crimson : C.ink, opacity: 0}); items.push({t, w, x, y}); x += wd + SIZE * .27;
    }
    return {gg, items};
  };
  const pages = p.blocks.map(bk => ({bk, pg: null}));
  const hide = n => n.style('display', 'none'), show = n => n.style('display', null);
  const metricOf = T => { const i = p.beats.findIndex(b => T < b.b + .07); const k = i < 0 ? p.beats.length - 1 : i; return {k, m: open(beats[k]).metric?.(T) ?? {}}; };
  // ---- halftone dissolve: ink dots shrink away across the new scene (diagonal sweep) at the start of beats marked halftone
  const DOT = 60, hg = root.append('g'); let dots = null;
  return {seek(t) {
    const T = p.base + t;
    ptA.attr('patternTransform', `translate(${(T * 7).toFixed(1)} ${(T * 4).toFixed(1)})`); ptB.attr('patternTransform', `translate(${(-T * 5).toFixed(1)} ${(T * 9).toFixed(1)})`);
    const LAST = beats.length - 1;
    beats.forEach((e, i) => {
      // exit: the scene leaves in 0.24 s (ending just after its last word), THEN the next scene's first elements pop in; nothing is ever shown over the next scene
      const Tl = T + AHEAD, on = Tl >= e.b.a - .14 && Tl <= (i === LAST ? e.b.b + .45 : e.b.b - .1); on ? show(e.g) : hide(e.g);   // scenes run AHEAD s ahead of the voice: every visual is already on screen when its word is spoken
      if (on) { open(e).seek(Tl); const q = i === LAST ? 0 : easeIn(clamp((Tl - (e.b.b - .34)) / .22)); const u = clamp((Tl - (e.b.a - .14)) / .26), bk = 1 + 2.70158 * (u - 1) ** 3 + 1.70158 * (u - 1) ** 2, dx = (i === 0 ? 0 : (1 - bk) * 900) - q * 900;   // camera whip: the new scene slides in from the right (overshoots), the old one is swept out to the left
        e.g.attr('opacity', (1 - q * q).toFixed(3)).attr('transform', Math.abs(dx) > .5 ? `translate(${dx.toFixed(1)} 0) rotate(${(dx / 900 * 2.2).toFixed(2)} 540 1020)` : null); }
    });
    // ---- camera on the picture zone: a slow push-in with a lateral drift per beat (direction alternates), a punch-in on each key word, and a beat's own cam(T) -> {x, y, s, r} on top. Pure in T.
    { const i = p.beats.findIndex(b => T + AHEAD < b.b - .1); const k = i < 0 ? p.beats.length - 1 : i, b = p.beats[k], d = Math.max(.5, b.b - b.a), u = clamp((T + AHEAD - b.a) / d), dir = k % 2 ? -1 : 1;
      let s_ = 1 + .07 * ease(u) + (k % 3 === 0 ? .03 : 0), x = dir * (-26 + 52 * u), y = (k % 2 ? 10 : -10) * (u - .5), r = dir * (u - .5) * .9;
      for (let w = b.w0; w < b.w1; w++) { if (!p.keys.includes(w)) continue; const dt = T - p.wt[w]; if (dt >= 0 && dt < .6) { s_ += .045 * Math.exp(-8 * dt) * Math.cos(dt * 9); x += 6 * Math.exp(-9 * dt) * Math.sin(dt * 40 + w); } }
      const e = beats[k], c = e.s?.cam?.(T + AHEAD); if (c) { s_ *= c.s ?? 1; x += c.x ?? 0; y += c.y ?? 0; r += c.r ?? 0; }
      scenes.attr('transform', `translate(540 1020) rotate(${r.toFixed(3)}) scale(${s_.toFixed(4)}) translate(${(x).toFixed(2)} ${y.toFixed(2)}) translate(-540 -1020)`); }
    const {k, m} = metricOf(T), bt = p.beats[k];
    left.text(`// ${String(bt.num).padStart(2, '0')} · ${bt.title}`); right.text(m.label ? m.label.toUpperCase() + '  ' : ''); rVal.text(m.value ?? '').attr('fill', m.hot === false ? C.ink : C.crimson);
    right.attr('x', 1020 - measure(`${m.value ?? ''}`, 22, {font: F.mono, weight: 700}) - 10);
    // headline
    pages.forEach(ent => {
      const startT = p.wt[ent.bk.w0] - .03, next = p.blocks.find(b => b.w0 === ent.bk.w1), endT = next ? p.wt[next.w0] - .03 : 1e9, on = T >= startT && T < endT;
      if (on) ent.pg ??= layout(ent.bk); if (!ent.pg) return; const pg = ent.pg; on ? show(pg.gg) : hide(pg.gg);
      if (on) pg.items.forEach(it => { const q = clamp((T - (p.wt[it.w] - .03)) / .16); it.t.attr('opacity', (p.ghost + (1 - p.ghost) * ease(q)).toFixed(3)).attr('transform', `translate(0 ${((1 - ease(q)) * 14 * (1 - p.ghost)).toFixed(1)})`); });
    });
    // halftone
    const hb = p.beats.find(b => b.halftone && T >= b.a - .12 && T < b.a + .75);
    if (hb) { if (!dots) { dots = []; for (let r = -1; r < 33; r++) for (let c = -1; c < 19; c++) dots.push({c, r, n: circ(hg, c * DOT + (r % 2 ? DOT / 2 : 0), r * DOT, 0, C.ink)}); } show(hg); const q = (T - (hb.a - .12)) / .87; dots.forEach(({c, r, n}) => { const sweep = (c / 19 * .5 + r / 33 * .5) * .55, k = clamp((q - sweep) / .45); n.attr('r', (DOT * .56 * (1 - (k < .5 ? 0 : (k - .5) * 2)) * (k > 0 ? Math.min(1, k * 2) : 0)).toFixed(1)); }); } else hide(hg);
  }};
}
