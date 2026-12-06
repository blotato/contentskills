import {C, F, text, path, rr, circ, pop, stamp, clamp, ease, lerp} from '../_sig.js';
// beat 04 early: adoption curve, YOU ARE HERE on the early part, ghost curve "TIKTOK 2019 · 1B+", fill under the curve.
const typed = (s, q) => s.slice(0, Math.round(s.length * clamp(q)));
const PX0 = 100, PX1 = 1000, BY = 1340, TY = 645, UH = .27;
const lg = u => 1 / (1 + Math.exp(-6 * (u - .58)));
const f0 = lg(0), f1 = lg(1), main = u => (lg(u) - f0) / (f1 - f0), ghost = u => (lg(Math.min(1, u + .2)) - f0) / (f1 - f0);
const X = u => PX0 + u * (PX1 - PX0), Y = f => BY - f * (BY - TY);
const pts = (fn, u0, u1, q) => { const n = Math.max(2, Math.round(60 * (u1 - u0))), out = []; const uEnd = lerp(u0, u1, clamp(q)); for (let i = 0; i <= n; i++) { const u = Math.min(uEnd, u0 + (u1 - u0) * i / n); out.push([X(u), Y(fn(u))]); } return out; };
const D = p => 'M' + p.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join('L');
export function build(ctx) {
  const {st, g, a, b, wt} = ctx, root = g.append('g'), fid = `${st.id}-early`;
  const fl = st.defs.append('filter').attr('id', fid).attr('x', '-40%').attr('y', '-40%').attr('width', '180%').attr('height', '180%');
  fl.append('feDropShadow').attr('dx', 0).attr('dy', 0).attr('stdDeviation', 8).attr('flood-color', C.crimson).attr('flood-opacity', .8);
  let gr = ''; for (let i = 0; i <= 4; i++) gr += `M${PX0} ${BY - i * 175}H${PX1}`; for (let i = 0; i <= 9; i++) gr += `M${PX0 + i * 100} ${BY}V${TY - 20}`;
  const grid = path(root, gr, {stroke: C.rule, sw: 1, op: .6});
  const ax = path(root, `M${PX0} ${TY - 25}V${BY}H${PX1 + 10}`, {stroke: C.ink, sw: 3});
  text(root, PX0 + 14, 632, 'ADOPTION', {font: F.mono, size: 24, weight: 700, color: C.umber, track: .08});
  text(root, PX1, 1388, 'TIME →', {font: F.mono, size: 24, weight: 700, color: C.umber, anchor: 'end', track: .08});
  // ghost, future, early fill, early line
  const gh = path(root, 'M0 0', {stroke: C.umber, sw: 3, op: .75}), ghT = text(root, PX1, 620, '', {font: F.mono, size: 26, weight: 700, color: C.umber, anchor: 'end'});
  const fut = path(root, 'M0 0', {stroke: C.crimson, sw: 3, op: .55}).attr('stroke-dasharray', '10 12');
  const fillF = path(root, 'M0 0', {fill: C.crimson, op: .05}), fillE = path(root, 'M0 0', {fill: C.crimson, op: .22});
  const early = path(root, 'M0 0', {stroke: C.crimson, sw: 6});
  const mx = X(UH), my = Y(main(UH));
  const drop = path(root, `M${mx} ${my}V${BY}`, {stroke: C.crimson, sw: 2}).attr('stroke-dasharray', '6 8');
  const ring = circ(root, mx, my, 16, 'none', {stroke: C.crimson, sw: 3}), dotM = circ(root, mx, my, 11, C.crimson).attr('filter', `url(#${fid})`);
  const tagH = stamp(root, 'YOU ARE HERE', {size: 26}), con = path(root, `M300 1190L${mx - 8} ${my - 14}`, {stroke: C.crimson, sw: 2});
  const aiT = text(root, 980, 1292, '', {font: F.mono, size: 28, weight: 700, color: C.crimson, anchor: 'end'});
  const brk = path(root, `M${PX0} 1362v14H${mx}v-14`, {stroke: C.crimson, sw: 3}), brkT = text(root, (PX0 + mx) / 2, 1424, 'EARLY', {font: F.mono, size: 30, weight: 700, color: C.crimson, anchor: 'middle', track: .1});
  const scan = path(root, `M0 ${TY - 20}V${BY}`, {stroke: C.crimson, sw: 2, op: .3});
  const tT = wt[33] - .0;
  return {
    seek(T) {
      if (T < a - .02) { root.attr('opacity', 0); return; } root.attr('opacity', 1);
      const tt = Math.min(T, b + 3), t = tt - a;
      grid.attr('opacity', clamp(t / .25) * .6); const L = ax.node().getTotalLength?.() ?? 1500; ax.attr('stroke-dasharray', L).attr('stroke-dashoffset', (L * (1 - clamp(t / .35))).toFixed(1));
      const qe = ease(clamp(t / .35)), pe = pts(main, 0, UH, qe); early.attr('d', D(pe)).attr('opacity', t > .02 ? 1 : 0);
      fillE.attr('d', D(pe) + `L${pe[pe.length - 1][0].toFixed(1)} ${BY}L${PX0} ${BY}Z`).attr('opacity', t > .02 ? .22 : 0);
      const qf = ease(clamp((T - wt[34] + .35) / 1.2)), pf = pts(main, UH, 1, qf); fut.attr('d', D(pf)).attr('opacity', qf > 0 ? .55 : 0);
      fillF.attr('d', D(pf) + `L${pf[pf.length - 1][0].toFixed(1)} ${BY}L${mx} ${BY}Z`).attr('opacity', qf > 0 ? .06 : 0);
      const qg = ease(clamp((T - (wt[38] - .05)) / .9)), pg = pts(ghost, 0, 1, qg); gh.attr('d', D(pg)).attr('opacity', qg > 0 ? .8 : 0);
      ghT.text(typed('TIKTOK 2019 · 1B+', (T - wt[39]) / .55));
      const m = T >= wt[32] - .05; drop.attr('opacity', m ? .8 : 0); dotM.attr('opacity', m ? 1 : 0);
      const pr = (tt * 1.1) % 1; ring.attr('r', 14 + pr * 22).attr('opacity', m ? (1 - pr) * .9 : 0);
      pop(tagH, T, wt[32] - .03, {x: 250, y: 1150, len: .3}); con.attr('opacity', m ? .8 : 0);
      aiT.text(typed('AI ANIMATED REELS', (T - wt[34]) / .6));
      const be = ease(clamp((T - (wt[38] - .02)) / .3)); brk.attr('opacity', be); brkT.attr('opacity', be);
      const sx = PX0 + ((tt * .22) % 1) * (PX1 - PX0); scan.attr('transform', `translate(${sx.toFixed(1)} 0)`);
    },
    metric(T) { return {label: 'Stage', value: T >= wt[38] ? 'EARLY' : T >= wt[32] ? 'NOW' : 'ADOPTION'}; },
  };
}
