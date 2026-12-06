import {C, F, text, path, rr, circ, pop, clamp, ease, hash, lerp} from '../_sig.js';
// beat 03 months: timeline of 12 weeks / 3 months, then hollow slots light up into a connected network (the crowd).
const typed = (s, q) => s.slice(0, Math.round(s.length * clamp(q)));
export function build(ctx) {
  const {st, g, a, b, wt} = ctx, root = g.append('g'), fid = `${st.id}-mon`;
  const fl = st.defs.append('filter').attr('id', fid).attr('x', '-20%').attr('y', '-40%').attr('width', '140%').attr('height', '180%');
  fl.append('feDropShadow').attr('dx', 0).attr('dy', 0).attr('stdDeviation', 9).attr('flood-color', C.crimson).attr('flood-opacity', .75);
  const X0 = 90, X1 = 990, AY = 700, WK = (X1 - X0) / 12;
  const axis = path(root, `M${X0 - 20} ${AY}H${X1 + 20}`, {stroke: C.ink, sw: 3});
  const ticks = Array.from({length: 13}, (_, i) => path(root, `M${X0 + i * WK} ${AY}v${i % 4 ? -26 : -64}`, {stroke: i % 4 ? C.umber : C.ink, sw: i % 4 ? 2 : 4}));
  const segs = [0, 1, 2].map(i => rr(root, X0 + i * 4 * WK + 6, AY - 64, 4 * WK - 12, 64, 0, C.crimson, {op: 0}));
  const mlab = [0, 1, 2].map(i => text(root, X0 + (i * 4 + 2) * WK, AY + 52, `MONTH ${i + 1}`, {font: F.mono, size: 26, weight: 700, color: C.umber, anchor: 'middle'}));
  const head = path(root, `M0 ${AY - 90}V${AY + 14}`, {stroke: C.crimson, sw: 3}), headD = circ(root, 0, AY - 90, 8, C.crimson);
  const wk = text(root, X0 - 20, 612, 'WEEK 00', {font: F.mono, size: 26, weight: 700, color: C.umber});
  const big = text(root, 540, 935, '', {font: F.grot, size: 150, weight: 800, color: C.crimson, anchor: 'middle'}).attr('filter', `url(#${fid})`);
  // network
  const N = [];
  for (let r = 0; r < 4; r++) for (let c = 0; c < 9; c++) { const i = r * 9 + c; N.push({x: 100 + c * 110 + (hash(i, 5) - .5) * 56, y: 1085 + r * 118 + (hash(i, 6) - .5) * 40, i}); }
  const cx = 540, cy = 1085 + 1.5 * 118; N.sort((p, q) => Math.hypot(p.x - cx, p.y - cy) - Math.hypot(q.x - cx, q.y - cy)); N.forEach((n, k) => n.rank = k);
  const edges = []; N.forEach((n, k) => { if (!k) return; const c = N.slice(0, k).map(m => ({m, d: Math.hypot(m.x - n.x, m.y - n.y)})).sort((p, q) => p.d - q.d); edges.push({a: c[0].m, b: n}); if (c[1] && c[1].d < 200) edges.push({a: c[1].m, b: n}); });
  const T0 = wt[26], STEP = .024, slotOrder = N.map(n => hash(n.i, 9));
  const eP = edges.map(() => path(root, 'M0 0', {stroke: C.crimson, sw: 2, op: .7}));
  const slots = N.map(n => circ(root, 0, 0, 10, 'none', {stroke: C.rule, sw: 2}));
  const nodes = N.map((n, k) => circ(root, 0, 0, k ? 9 : 14, C.crimson));
  const ping = [0, 1].map(() => circ(root, 0, 0, 10, 'none', {stroke: C.crimson, sw: 3}));
  const tag = text(root, 60, 1038, '', {font: F.mono, size: 28, weight: 700, color: C.umber, track: .06}), cnt = text(root, 1020, 1038, '', {font: F.mono, size: 28, weight: 700, color: C.crimson, anchor: 'end'});
  const pos = (n, T) => [n.x + Math.sin(T * 1.3 + n.i) * 4, n.y + Math.cos(T * 1.1 + n.i * 1.7) * 4];
  const lit = T => clamp(Math.floor((T - T0) / STEP), 0, N.length);
  return {
    seek(T) {
      if (T < a - .02) { root.attr('opacity', 0); return; } root.attr('opacity', 1);
      const tt = Math.min(T, b + 3), t = tt - a;
      axis.attr('opacity', 1); const L = axis.node().getTotalLength?.() ?? 960; axis.attr('stroke-dasharray', L).attr('stroke-dashoffset', (L * (1 - clamp(t / .5))).toFixed(1));
      ticks.forEach((tk, i) => pop(tk, T, a + .08 + i * .05, {len: .15}));
      const ph = clamp((T - (a + .1)) / 1.35), hx = X0 + ph * (X1 - X0), wkn = Math.round(ph * 12);
      head.attr('transform', `translate(${hx.toFixed(1)} 0)`).attr('opacity', T >= a ? 1 : 0); headD.attr('cx', hx).attr('opacity', Math.floor(T * 6) % 2 ? .5 : 1);
      wk.text(`WEEK ${String(wkn).padStart(2, '0')} / 12`);
      segs.forEach((s, i) => s.attr('opacity', T >= wt[24] + i * .12 ? .22 : 0)); mlab.forEach((m, i) => m.attr('fill', T >= wt[24] + i * .12 ? C.crimson : C.umber));
      big.text(T >= wt[25] ? typed('3 MONTHS', (T - wt[25]) / .3 + .15) : T >= wt[24] ? '3' : '').attr('opacity', T >= wt[24] ? 1 : 0);
      const k = lit(T);
      slots.forEach((s, i) => { const n = N[i], p = pos(n, tt); s.attr('cx', p[0]).attr('cy', p[1]).attr('opacity', T >= a + .7 + slotOrder[i] * .6 ? (Math.floor(T * 7 + i) % 5 ? .9 : .35) : 0); });
      nodes.forEach((d, i) => { const p = pos(N[i], tt); d.attr('cx', p[0]).attr('cy', p[1]).attr('opacity', i < k ? 1 : 0); });
      edges.forEach((e, i) => { const q = ease(clamp((T - (T0 + e.b.rank * STEP + .05)) / .22)), A = pos(e.a, tt), B = pos(e.b, tt); eP[i].attr('d', `M${A[0].toFixed(1)} ${A[1].toFixed(1)}L${lerp(A[0], B[0], q).toFixed(1)} ${lerp(A[1], B[1], q).toFixed(1)}`).attr('opacity', q > 0 ? .7 : 0); });
      const c0 = pos(N[0], tt); ping.forEach((p, i) => { const q = ((tt * .8 + i * .5) % 1); p.attr('cx', c0[0]).attr('cy', c0[1]).attr('r', 14 + q * 90).attr('opacity', T >= T0 ? (1 - q) * .8 : 0); });
      tag.text(T >= a + .7 ? typed('THE CROWD', (T - a - .7) / .35) : ''); cnt.text(T >= a + .7 ? `NODES ${String(k).padStart(2, '0')} / ${N.length}` : '');
    },
    metric(T) { const k = lit(T); if (T < T0) return {label: 'Week', value: `${Math.round(clamp((T - (a + .1)) / 1.35) * 12)} / 12`}; return {label: 'Crowd', value: `${k} nodes`}; },
  };
}
