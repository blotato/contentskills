import {C, F, text, rr, circ, path, stamp, clamp, ease, hash, lerp, TAU, xf, NIGHT, POP} from '../_sig.js';
import {put, fall, shake, tf, vis, burstPos, tick} from './_fx4.js';
// Beat 'files' (32.1-35.0 s) v4. Concepts: (1) a black SYSTEM box spews file tiles that tumble down and pile up, counter 0 to 221, the four named files land on their words;
// (2) a DECODED stamp slams the pile (shake, shockwave, confetti) then is whipped away; (3) three viral-reel phones drop in front of the dimmed pile, a swinging 'viral' tag.
const NAMES = ['SKILL.md', 'motion.py', 'hooks.md', 'craft.py', 'tts.py', 'mindset.md', 'captions.js', 'pacing.md', 'render.py', 'beats.md', 'rules.md'];
export function build(ctx) {
  const {st, g, a, b, wt, w0} = ctx, W = i => wt[w0 + i] ?? a + i * .3, E = i => Math.max(a + .03, W(i) - .03);
  const T_DEC = W(5) - .03, T_PH = [E(6), E(7), E(8)], T_LAB = E(9);
  // ---------- the pile
  const pileG = g.append('g'), tiles = [];
  const SPEC = [[E(0), 'hooks.md'], [E(1), 'patterns.md'], [E(3), 'pacing.md'], [E(4), 'rules.md']];
  const mk = (nm, red, big, t, i) => {
    const o = pileG.append('g'), n = o.append('g'), w = big ? 250 : 210, h = big ? 58 : 48;
    rr(n, -w / 2, -h / 2, w, h, 9, red ? C.crimson : C.card, {stroke: red ? C.crimson : C.rule, sw: 2});
    rr(n, -w / 2 + 13, -h * .27, 18, h * .54, 3, 'none', {stroke: red ? C.card : C.ink, sw: 2});
    text(n, -w / 2 + 44, h * .17, nm, {font: F.mono, size: big ? 28 : 24, weight: 500, color: red ? C.card : C.ink});
    const k = j => hash(i, j), f = clamp((t - a) / 2.4), x1 = 235 + k(2) * 610, prof = Math.max(0, 1 - Math.pow((x1 - 540) / 480, 2));
    tiles.push({o, n, t, x0: 540 + (k(1) - .5) * 220, y0: 770, x1, y1: 1425 - prof * 560 * (.08 + .92 * f) - k(3) * 50, r0: (k(4) - .5) * 520, r1: (k(5) - .5) * 64, ph: k(6) * TAU, s: big ? 1.5 : 1.34});
  };
  SPEC.forEach(([t, nm], i) => mk(nm, true, true, t, 100 + i));
  for (let i = 0; i < 84; i++) mk(NAMES[i % NAMES.length], i % 6 === 2, false, a + .03 + i * .03, i);
  // ---------- the SYSTEM box
  const slab = g.append('g');
  rr(slab, -250, -100, 500, 200, 28, NIGHT.bg).attr('filter', st.url('lift'));
  rr(slab, -250, -100, 500, 14, 7, C.crimson);
  text(slab, -222, -48, '// the system', {font: F.mono, size: 24, color: NIGHT.dim});
  const cnt = text(slab, -222, 62, '0', {font: F.grot, size: 128, weight: 800, color: NIGHT.ink});
  text(slab, 224, 72, 'files', {font: F.mono, size: 28, color: NIGHT.dim, anchor: 'end'});
  circ(slab, 176, -14, 40, 'none', {stroke: NIGHT.line, sw: 4}); const needle = path(slab, 'M176 -14 L176 -46', {stroke: C.crimson, sw: 5});
  // ---------- DECODED stamp, shockwave, confetti
  const ring = circ(g, 540, 1170, 40, 'none', {stroke: C.crimson, sw: 10});
  const dec = stamp(g, 'DECODED', {size: 120});
  const conf = Array.from({length: 26}, (_, i) => { const z = 14 + hash(i, 5) * 16; return {n: rr(g, -z / 2, -z / 2, z, z, 3, i % 3 === 0 ? C.ink : C.crimson), i}; });
  // ---------- three viral reel phones + tag
  const ph = [0, 1, 2].map(i => {
    const n = g.append('g'); rr(n, -100, -175, 200, 350, 28, NIGHT.bg).attr('filter', st.url('lift')); rr(n, -84, -148, 168, 290, 14, NIGHT.bg2);
    const bars = [0, 1, 2, 3].map(k => rr(n, -62 + k * 33, 118, 24, 4, 4, C.crimson));
    path(n, 'M-16 -72 L-16 -28 L22 -50 Z', {fill: C.card}); const rec = circ(n, 60, -128, 8, C.crimson); circ(n, 0, 160, 6, NIGHT.line);
    return {n, bars, rec, i};
  });
  const tag = g.append('g'); rr(tag, -126, -62, 252, 112, 22, C.card, {stroke: C.crimson, sw: 5}).attr('filter', st.url('lift')); text(tag, 0, 22, 'viral', {font: F.italic, size: 96, color: C.crimson, anchor: 'middle'});
  const lab = g.append('g'); text(lab, 0, 0, '// my viral reels', {font: F.mono, size: 32, weight: 700, anchor: 'middle'});
  const TOT = 221, cT = i => TOT * clamp((i - a - .05) / (W(5) - a - .05));
  return {
    seek(T) {
      const sh = shake(T, T_DEC, 18, .55), dim = 1 - .4 * clamp((T - T_PH[0]) / .3);
      tf(pileG, sh[0], sh[1]); vis(pileG, 1);
      tiles.forEach(t => { fall(t.n, T, t.t, t); if (t.y1 < 1290) { const u = clamp((T - T_PH[0] - (t.ph % 1) * .15) / .35), v = u * u; t.o.attr('transform', `translate(${(v * (t.x1 < 540 ? -300 : 300)).toFixed(1)} ${(v * 500).toFixed(1)})`).attr('opacity', u >= 1 ? 0 : 1); } });
      const q0 = put(slab, T, a, {x: 540, y: 700, fy: -190, from: .5, len: .32, amp: 9, irot: 2.6, out: {t: T_DEC + .35, dy: -520, rot: 8, len: .3}});
      const v = Math.round(cT(T)); cnt.text(String(v)).attr('fill', v >= TOT ? C.crimson : NIGHT.ink);
      needle.attr('transform', `rotate(${(((T - a) * 700) % 360).toFixed(1)} 176 -14)`);
      // stamp: slams on the word, shock ring, then whipped away when 'from' comes
      { const q = clamp((T - T_DEC) / .22), k = 1 + (1 - ease(q)) * 1.1, w = clamp((T - T_PH[0]) / .3), v2 = w * w * w;
        xf(dec, 540 + v2 * 760, 1170 - v2 * 380, k, -8 + v2 * 110); vis(dec, T < T_DEC ? 0 : (w >= 1 ? 0 : .96));
        const rq = clamp((T - T_DEC) / .5); ring.attr('r', lerp(40, 560, ease(rq)).toFixed(1)).attr('opacity', (T < T_DEC || rq >= 1) ? 0 : (1 - rq).toFixed(3)); }
      conf.forEach(c => { const t = T - T_DEC; if (t < 0) { vis(c.n, 0); return; } const p = burstPos(c.i, t, 540, 1170, {vx: 1300}); tf(c.n, p.x, p.y, 1, 1, p.r); vis(c.n, 1); });
      ph.forEach((p, i) => {
        const t0 = T_PH[i], q = put(p.n, T, t0, {x: 250 + i * 290, y: 1010, fy: -330, from: .4, rot: (i - 1) * 4, frot: (i - 1) * 25, len: .32, ph: i * 2, amp: 12, irot: 3});
        p.bars.forEach((bar, k) => { const hh = (30 + hash(k + i * 4, 3) * 70) * POP(clamp((T - t0 - .12 - k * .06) / .35)) + 4; bar.attr('height', hh.toFixed(1)).attr('y', (130 - hh).toFixed(1)); });
        p.rec.attr('opacity', (.4 + .6 * Math.abs(Math.sin(T * 6 + i))).toFixed(2));
      });
      put(tag, T, T_PH[2] + .02, {x: 540, y: 770, fy: -240, frot: -40, rot: -6, len: .34, ph: 1, amp: 12, irot: 7, f: 2.6});
      put(lab, T, T_LAB, {x: 540, y: 1220, fy: 90, from: .3, len: .3, amp: 8});
    },
    metric(T) { return {label: 'files out', value: String(Math.round(cT(T)))}; },
  };
}
