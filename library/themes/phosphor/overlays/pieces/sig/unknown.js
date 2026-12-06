import {C, F, text, path, rr, circ, draw, span, clamp, ease, smooth, lerp, hash, measure} from '../_sig.js';
// Beat 06 'hardly anyone knows': a 10x10 grid of dots (100 people, illustrative), one lights lime ("you"), a meter goes 0% -> 1%.
export function build(ctx) {
  const {st, g, a, b, wt} = ctx, n = g.append('g');
  const gid = `${st.id}-${ctx.beat.id}-glow`, flt = st.defs.append('filter').attr('id', gid).attr('x', '-60%').attr('y', '-60%').attr('width', '220%').attr('height', '220%');
  flt.append('feDropShadow').attr('dx', 0).attr('dy', 0).attr('stdDeviation', 9).attr('flood-color', C.crimson).attr('flood-opacity', .8);
  const W = i => wt[i] ?? a, tHard = W(52), tAny = W(53), tKnows = W(54), tPoss = W(56), tYet = W(57);
  const X0 = 100, SX = 98, Y0 = 640, SY = 62, YOU = {c: 3, r: 6};
  const dots = []; for (let r = 0; r < 10; r++) for (let c = 0; c < 10; c++) {
    const rank = hash(r * 10 + c, 4); const you = c === YOU.c && r === YOU.r;
    dots.push({c, r, x: X0 + c * SX, y: Y0 + r * SY, rank, you, node: circ(n, X0 + c * SX, Y0 + r * SY, 14, null, {stroke: C.umber, sw: 3})});
  }
  const youDot = circ(n, X0 + YOU.c * SX, Y0 + YOU.r * SY, 16, C.crimson), ring = circ(n, X0 + YOU.c * SX, Y0 + YOU.r * SY, 20, null, {stroke: C.crimson, sw: 3}), ring2 = circ(n, X0 + YOU.c * SX, Y0 + YOU.r * SY, 20, null, {stroke: C.crimson, sw: 2});
  youDot.attr('filter', `url(#${gid})`);
  const cx = X0 + YOU.c * SX, cy = Y0 + YOU.r * SY;
  // callout
  const call = n.append('g'), leader = path(call, `M${cx + 24} ${cy}H${cx + 130}`, {stroke: C.crimson, sw: 3});
  rr(call, cx + 130, cy - 34, 330, 68, 4, C.card, {stroke: C.crimson, sw: 3});
  const callT = text(call, cx + 150, cy + 12, '', {font: F.mono, size: 34, weight: 700, color: C.crimson});
  const sweep = rr(n, 60, 600, 4, 600, 0, C.crimson, {op: .55});
  // big number + meter
  const big = text(n, 60, 1345, '0%', {font: F.grot, size: 160, weight: 800, color: C.ink});
  const t1 = text(n, 520, 1270, 'KNOW IT’S POSSIBLE', {font: F.mono, size: 28, weight: 700, color: C.ink, track: .04}), t2 = text(n, 520, 1312, '100 PEOPLE · ILLUSTRATIVE', {font: F.mono, size: 24, weight: 500, color: C.umber});
  const MX = 60, MY = 1385, MW = 960;
  rr(n, MX, MY, MW, 40, 3, null, {stroke: C.umber, sw: 2}); const fill = rr(n, MX + 4, MY + 4, 0, 32, 1, C.crimson);
  const ticks = [0, 25, 50, 75, 100].map(v => { const x = MX + MW * v / 100; path(n, `M${x} ${MY + 40}V${MY + 54}`, {stroke: C.umber, sw: 2}); return text(n, Math.min(Math.max(x, MX + 24), MX + MW - 30), MY + 84, v + '%', {font: F.mono, size: 24, weight: 500, color: C.umber, anchor: 'middle'}); });
  const youTag = tKnows;
  return {
    seek(T) {
      // dots flicker on in a hashed order from the very start, then keep a slow drift of brightness
      dots.forEach(d => {
        const t0 = a + .02 + d.rank * .65, q = span(T, t0, .16), step = Math.min(5, Math.floor(q * 6));
        const base = q <= 0 ? 0 : [.25, 1, .3, 1, .8, 1][step];
        const lit = .55 + .45 * Math.sin(T * 2.2 + d.c * .9 + d.r * .6);
        const near = Math.abs(((T * 1 - tAny) * 1) * 0); // keep pure
        let s = 14; const sw = T > tAny - .1 ? clamp(1 - Math.abs((T - tAny) * 700 - (d.x - 60)) / 120) : 0;
        d.node.attr('opacity', (d.you && T >= tKnows ? 0 : base * (.45 + .4 * lit)) + sw * .5).attr('r', 14 + sw * 5).attr('stroke', sw > .2 ? C.crimson : C.umber);
      });
      const sq = span(T, tAny - .1, 1.1); sweep.attr('x', 60 + 960 * clamp(sq)).attr('opacity', sq > 0 && sq < 1 ? .6 : 0);
      const qy = span(T, tKnows, .22), yp = qy <= 0 ? 0 : [.3, 1, .4, 1, .9, 1][Math.min(5, Math.floor(qy * 6))];
      youDot.attr('opacity', yp);
      const pr = (T - tKnows) * 1.4, pm = ((pr % 1) + 1) % 1;
      ring.attr('opacity', qy > 0 ? (1 - pm) * .9 : 0).attr('r', 20 + pm * 34); const pr2 = (pr + .5) % 1; ring2.attr('opacity', qy > 0 ? (1 - pr2) * .6 : 0).attr('r', 20 + pr2 * 34);
      call.attr('opacity', T >= tKnows + .18 ? 1 : 0); draw(leader, span(T, tKnows + .1, .25));
      callT.text('[ YOU ]'.slice(0, Math.round(7 * clamp((T - tKnows - .28) / .25))));
      // meter: scanning ticks 0 -> 1% after "knows"
      const m = clamp((T - tKnows - .1) / .55), pct = T < tKnows + .1 ? 0 : (m >= 1 ? 1 : Math.round(m * 10) / 10);
      big.text(m >= 1 ? '1%' : pct.toFixed(1) + '%').attr('fill', m >= 1 ? C.crimson : C.ink).attr('opacity', T < a + .1 ? .0 : 1);
      fill.attr('width', Math.max(0, (MW - 8) * pct / 100) + (T >= tKnows + .1 ? 0 : 0)).attr('opacity', T >= tKnows + .1 ? 1 : 0);
      const tq = span(T, tPoss, .2); t1.attr('opacity', T >= tHard ? 1 : 0); t2.attr('opacity', T >= tPoss ? 1 : 0);
      ticks.forEach((t, i) => t.attr('opacity', T >= a + .2 + i * .08 ? 1 : 0));
      // blinking cursor on meter label after "yet"
      t1.text('KNOW IT’S POSSIBLE' + (T >= tYet - .05 && Math.floor(T * 3.4) % 2 === 0 ? ' _' : ''));
    },
    metric(T) { const m = clamp((T - tKnows - .1) / .55); return {label: 'aware', value: T < tKnows + .1 ? '0%' : m >= 1 ? '1%' : (m).toFixed(1) + '%', hot: m >= 1}; },
  };
}
