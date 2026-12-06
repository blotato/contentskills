import {C, F, text, rr, path, circ, pop, draw, stamp, card, span, clamp, ease, smooth, hash, measure} from '../_sig.js';
// BEAT 09 files: "Hook patterns and pacing rules, decoded from my viral reels." A file tree opens folder by folder, a scan sweeps it (decoded), a 0 -> 221 files counter ticks, reel thumbnails light for "my viral reels".
const tp = (s, q) => s.slice(0, Math.round(s.length * clamp(q)));
export function build(ctx) {
  const {st, g, a, b, wt} = ctx, t = i => wt[i], gid = `${st.id}-${ctx.beat.id}-glow`;
  const fl = st.defs.append('filter').attr('id', gid).attr('x', '-30%').attr('y', '-40%').attr('width', '160%').attr('height', '180%');
  fl.append('feDropShadow').attr('dx', 0).attr('dy', 0).attr('stdDeviation', 9).attr('flood-color', C.crimson).attr('flood-opacity', .75);
  const clip = st.defs.append('clipPath').attr('id', `${gid}-c`); clip.append('rect').attr('x', 60).attr('y', 900).attr('width', 960).attr('height', 450);
  // counter block
  const num = text(g, 60, 790, '0', {font: F.grot, size: 200, weight: 800, color: C.crimson}).attr('filter', `url(#${gid})`);
  text(g, 1020, 700, 'FILES', {font: F.mono, size: 34, weight: 700, color: C.umber, anchor: 'end', track: .06});
  const sub = text(g, 1020, 748, '', {font: F.mono, size: 26, weight: 500, color: C.ink, anchor: 'end'});
  const sub2 = text(g, 1020, 796, '', {font: F.mono, size: 26, weight: 500, color: C.crimson, anchor: 'end'});
  rr(g, 60, 826, 960, 14, 0, 'none', {stroke: C.rule, sw: 2});
  const bar = rr(g, 62, 828, 0, 10, 0, C.crimson);
  // tree card
  const cd = card(st, g, 60, 860, 960, 500);
  const head = text(g, 90, 908, '~/system/', {font: F.mono, size: 26, weight: 700, color: C.umber});
  const tag = stamp(g, 'DECODED', {size: 26});
  const rows = [
    {k: 'd', s: 'hooks/', t0: t(102)}, {k: 'f', s: 'hook-patterns.md', t0: t(103), p: 0}, {k: 'f', s: 'opening-lines.md', t0: t(103) + .26, p: 0},
    {k: 'd', s: 'pacing/', t0: t(105)}, {k: 'f', s: 'pace-rules.md', t0: t(105) + .16, p: 3}, {k: 'f', s: 'beat-grid.md', t0: t(105) + .38, p: 3},
    {k: 'd', s: 'rules/', t0: t(106) + .12}, {k: 'f', s: 'decoded.md', t0: t(107), p: 6}, {k: 'f', s: 'reel-notes.md', t0: t(107) + .3, p: 6},
  ];
  const Y = i => 962 + i * 46;
  rows.forEach((r, i) => {
    const n = g.append('g'); r.n = n;
    if (r.k === 'd') { r.pre = text(n, 84, Y(i), '[-]', {font: F.mono, size: 28, weight: 700, color: C.crimson}); r.tx = text(n, 142, Y(i), '', {font: F.mono, size: 28, weight: 700}); }
    else {
      r.ln = path(n, `M112 ${Y(r.p) + 12}V${Y(i) - 8}H160`, {stroke: C.rule, sw: 2});
      path(n, `M168 ${Y(i) - 22}h14l10 10v20h-24z`, {stroke: C.umber, sw: 2}); r.tx = text(n, 206, Y(i), '', {font: F.mono, size: 28, weight: 500, color: C.ink});
      r.ok = text(n, 990, Y(i), 'OK', {font: F.mono, size: 24, weight: 700, color: C.crimson, anchor: 'end', opacity: 0});
    }
  });
  const scan = rr(g, 70, 0, 940, 3, 0, C.crimson), cur = rr(g, 0, 0, 14, 26, 0, C.crimson);
  // source strip
  text(g, 60, 1440, 'SOURCE', {font: F.mono, size: 24, weight: 700, color: C.umber, track: .06});
  const ph = [t(109), t(110), t(110) + .17, t(111), t(111) + .17].map((t0, i) => {
    const n = g.append('g'); rr(n, 0, 0, 48, 80, 8, 'none', {stroke: C.rule, sw: 3}); const tri = path(n, 'M17 28L35 40L17 52Z', {stroke: C.crimson, sw: 3}); return {n, t0, tri, x: 190 + i * 66};
  });
  const src = text(g, 560, 1440, '', {font: F.mono, size: 26, weight: 700, color: C.ink});
  const cnt = T => Math.round(221 * clamp((T - a - .05) / (t(111) + .35 - a - .05)));
  const sweepY = T => 930 + ((T - a) % 1.1) / 1.1 * 410;
  return {
    seek(T) {
      const q0 = cnt(T); num.text(String(q0)); bar.attr('width', 956 * q0 / 221);
      sub.text(tp('HOOKS / PACING / RULES', span(T, t(102), t(106) + .5 - t(102)))); sub2.text(tp('DECODED', span(T, t(107), .4)));
      pop(cd, T, a, {x: 60, y: 860, len: .2}); head.attr('opacity', T >= a + .1 ? 1 : 0);
      pop(tag, T, t(107), {x: 880, y: 902});
      let last = -1;
      rows.forEach((r, i) => {
        const on = T >= r.t0; r.n.attr('opacity', on ? 1 : 0); if (!on) return; last = i;
        r.tx.text(tp(r.s, span(T, r.t0, .24))); if (r.ln) draw(r.ln, span(T, r.t0, .2));
        if (r.ok) r.ok.attr('opacity', T >= t(107) + .12 + i * .07 ? 1 : 0);
      });
      const sy = sweepY(T); scan.attr('y', sy).attr('opacity', T >= t(107) ? .85 : .22);
      const lr = rows[last]; if (lr) { const w = measure(lr.s.slice(0, Math.round(lr.s.length * span(T, lr.t0, .24))), 28, {font: F.mono, weight: 500}); cur.attr('x', (lr.k === 'd' ? 142 : 206) + w + 6).attr('y', Y(last) - 24).attr('opacity', Math.floor(T * 3.4) % 2 ? .15 : .95); } else cur.attr('opacity', 0);
      ph.forEach((p, i) => { const q = T >= p.t0; pop(p.n, T, p.t0 - .0, {x: p.x, y: 1390, len: .18}); p.tri.attr('fill', q && Math.floor((T - p.t0) * 6) % 2 === 0 ? C.crimson : 'none'); });
      src.text(tp('MY VIRAL REELS', span(T, t(109), .7)));
    },
    metric(T) { return {label: 'files', value: String(cnt(T))}; },
  };
}
