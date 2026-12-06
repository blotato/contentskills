import {C, F, text, path, rr, circ, card, pop, stamp, span, clamp, ease, smooth, hash, measure} from '../_sig.js';
// beat 01 account: terminal follow log, giant ticking follower counter, 35-cell day bar.
const comma = n => Math.round(n).toLocaleString('en-US');
const L = 'abcdefghjkmnpqrstuvwxyz';
const name = i => L[Math.floor(hash(i, 1) * L.length)] + L[Math.floor(hash(i, 2) * L.length)] + '•••' + L[Math.floor(hash(i, 3) * L.length)];
const KEYS = [[0, 5], [.2, 7], [.38, 10], [.56, 14], [.74, 19], [.92, 26]];
const count = t => { if (t < 1.0) { let v = 5; for (const [k, x] of KEYS) if (t >= k) v = x; return v; } if (t < 2.4) return 26 + (39531 - 26) * smooth((t - 1.0) / 1.4); return 39531 + Math.floor((t - 2.4) * 8); };
export function build(ctx) {
  const {st, g, a, b, wt} = ctx, root = g.append('g'), fid = `${st.id}-acct`;
  const fl = st.defs.append('filter').attr('id', fid).attr('x', '-20%').attr('y', '-40%').attr('width', '140%').attr('height', '180%');
  fl.append('feDropShadow').attr('dx', 0).attr('dy', 0).attr('stdDeviation', 10).attr('flood-color', C.crimson).attr('flood-opacity', .7);
  // log panel
  const panel = card(st, root, 60, 575, 960, 320);
  text(panel, 30, 58, '$ tail -f follow.log', {font: F.mono, size: 26, weight: 700, color: C.umber});
  const live = text(panel, 930, 58, '● LIVE', {font: F.mono, size: 26, weight: 700, color: C.crimson, anchor: 'end'});
  path(panel, 'M30 78H930', {stroke: C.rule, sw: 2});
  const rows = [0, 1, 2, 3, 4, 5].map(i => ({l: text(panel, 30, 122 + i * 36, '', {font: F.mono, size: 26, weight: 500}), r: text(panel, 930, 122 + i * 36, '', {font: F.mono, size: 26, weight: 500, anchor: 'end', color: C.umber})}));
  // counter
  text(root, 60, 950, 'FOLLOWERS', {font: F.mono, size: 28, weight: 700, color: C.umber, track: .1});
  const dot = circ(root, 1000, 940, 9, C.crimson);
  const num = text(root, 540, 1125, '5', {font: F.grot, size: 200, weight: 800, color: C.crimson, anchor: 'middle'}).attr('filter', `url(#${fid})`);
  rr(root, 60, 1160, 960, 14, 0, 'none', {stroke: C.rule, sw: 2});
  const fill = rr(root, 60, 1160, 0, 14, 0, C.crimson);
  text(root, 60, 1212, '0', {font: F.mono, size: 26, weight: 500, color: C.umber});
  const tgt = text(root, 1020, 1212, '40,000', {font: F.mono, size: 26, weight: 700, color: C.crimson, anchor: 'end'});
  // 35-cell day bar
  const dayT = text(root, 60, 1290, 'DAY 00 / 35', {font: F.mono, size: 28, weight: 700, color: C.umber});
  const cw = 960 / 35, cells = Array.from({length: 35}, (_, i) => rr(root, 60 + i * cw + 2, 1308, cw - 4, 76, 0, 'none', {stroke: C.rule, sw: 2}));
  const tag = stamp(root, '35 DAYS', {size: 40});
  const tStart = wt[8], tEnd = wt[12] + .35;
  return {
    seek(T) {
      if (T < a - .02) { root.attr('opacity', 0); return; } root.attr('opacity', 1);
      const t = Math.min(T, b) - a, n = Math.floor(t / .13);
      rows.forEach((r, i) => { const li = n - 5 + i; if (li < 0) { r.l.text(''); r.r.text(''); return; } const newest = i === 5;
        r.l.text(`+ follow  ${name(li)}`).attr('fill', newest ? C.crimson : C.ink).attr('opacity', newest ? 1 : .35 + i * .1); r.r.text(`#${String(li + 1).padStart(3, '0')}`).attr('opacity', newest ? 1 : .5); });
      live.attr('opacity', Math.floor(T * 3) % 2 ? .35 : 1); dot.attr('opacity', Math.floor(T * 5) % 2 ? .3 : 1);
      const v = count(t); num.text(comma(v)); fill.attr('width', Math.max(0, 960 * Math.min(1, v / 40000)));
      pop(tgt, T, wt[6] - .03, {});
      const q = clamp((T - tStart) / (tEnd - tStart)), k = Math.floor(q * 35 + .0001);
      dayT.text(`DAY ${String(Math.min(35, k)).padStart(2, '0')} / 35`);
      cells.forEach((c, i) => { const lit = i < k, cur = i === k - 1 && q < 1; c.attr('fill', lit ? C.crimson : 'none').attr('opacity', lit ? (cur ? 1 : .85) : 1).attr('stroke', lit ? C.crimson : C.rule); });
      pop(tag, T, wt[11] - .03, {x: 540, y: 1442, len: .3});
    },
    metric(T) { return {label: 'Followers', value: comma(count(Math.min(T, b) - a))}; },
  };
}
