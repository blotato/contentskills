import {C, F, text, rr, path, circ, pop, draw, stamp, span, clamp, ease, smooth, lerp, hash} from '../_sig.js';
// Beat 15 'result': a line chart climbs to 4.9M views, a revenue ticker runs to $2,500+, brand mails land in an inbox.
export function build(ctx) {
  const {st, g, a, wt} = ctx, tw = i => wt[i];
  const gid = `${st.id}-${ctx.beat.id}-glow`, f = st.defs.append('filter').attr('id', gid).attr('x', '-30%').attr('y', '-40%').attr('width', '160%').attr('height', '180%');
  f.append('feDropShadow').attr('dx', 0).attr('dy', 0).attr('stdDeviation', 9).attr('flood-color', C.crimson).attr('flood-opacity', .75);
  const tChart = tw(190), tLine0 = tw(191), tLine1 = tw(197) + .3, tViews = tw(192), tRev = tw(199) - .1, tRevEnd = tw(200) + .95;
  // --- chart card
  const ch = g.append('g'); rr(ch, 60, 590, 960, 450, 4, C.card, {stroke: C.rule, sw: 2});
  path(ch, 'M60 612V590H82M998 590H1020V612M1020 1018V1040H998M82 1040H60V1018', {stroke: C.crimson, sw: 3});
  for (let k = 1; k < 5; k++) path(ch, `M80 ${590 + k * 90}H1000`, {stroke: C.rule, sw: 1, op: .55});
  for (let k = 0; k <= 10; k++) path(ch, `M${100 + k * 88} 1000v12`, {stroke: C.rule, sw: 2});
  text(ch, 100, 1034, 'DAY 1', {font: F.mono, size: 24, weight: 500, color: C.umber}); text(ch, 1000, 1034, 'DAY 30', {font: F.mono, size: 24, weight: 500, color: C.umber, anchor: 'end'});
  text(ch, 90, 632, 'VIEWS  ·  A MONTH', {font: F.mono, size: 26, weight: 700, color: C.umber, track: .05});
  const pts = Array.from({length: 31}, (_, i) => { const u = i / 30; return [100 + u * 880, 996 - (Math.pow(u, 2.3) * 330 + hash(i, 2) * 14 * u + u * 20)]; });
  const d = pts.map((p, i) => `${i ? 'L' : 'M'}${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(''), dFill = d + `L980 1000L100 1000Z`;
  const fillP = path(ch, dFill, {fill: C.crimson}).attr('opacity', 0), ln = path(ch, d, {stroke: C.crimson, sw: 5});
  const dot = circ(ch, 0, 0, 10, C.crimson).attr('filter', `url(#${gid})`);
  const views = text(ch, 90, 788, '0', {font: F.grot, size: 150, weight: 800, color: C.crimson}).attr('filter', `url(#${gid})`);
  const viewsTag = text(ch, 90, 840, 'ALMOST 5 MILLION', {font: F.mono, size: 26, weight: 700, color: C.ink, track: .04}).attr('opacity', 0);
  // --- revenue
  const rv = g.append('g'); text(rv, 60, 1100, 'BRAND DEALS', {font: F.mono, size: 26, weight: 700, color: C.umber, track: .06});
  const rev = text(rv, 60, 1222, '$0', {font: F.grot, size: 112, weight: 800, color: C.ink});
  const rbar = g.append('g'); rr(rbar, 660, 1150, 360, 26, 3, 'none', {stroke: C.rule, sw: 2}); const rbf = rr(rbar, 663, 1153, 354, 20, 1, C.crimson);
  text(rbar, 660, 1130, '$ / 2,500+', {font: F.mono, size: 24, weight: 700, color: C.umber});
  const tick = path(rbar, Array.from({length: 11}, (_, j) => `M${663 + j * 35.4} 1186v10`).join(''), {stroke: C.rule, sw: 2});
  // --- inbox
  const inbox = [[tw(202), 'brand mail  01'], [tw(203), 'brand mail  02'], [tw(203) + .22, 'brand mail  03']].map(([t, s], k) => {
    const n = g.append('g'), y = 1296 + k * 62; rr(n, 60, y, 960, 54, 3, C.card, {stroke: C.rule, sw: 2});
    path(n, `M80 ${y + 14}H122V${y + 40}H80ZM80 ${y + 14}L101 ${y + 30}L122 ${y + 14}`, {stroke: C.crimson, sw: 3});
    text(n, 146, y + 38, s, {font: F.mono, size: 28, weight: 700, color: C.ink}); const nw = text(n, 1000, y + 38, '[ NEW ]', {font: F.mono, size: 26, weight: 700, color: C.crimson, anchor: 'end'});
    return {n, t, nw};
  });
  const L = 3000;
  return {
    seek(T) {
      pop(ch, T, Math.min(a + .02, tChart - .3), {len: .25});
      const q = span(T, tLine0, tLine1 - tLine0), e = ease(q);
      ln.attr('stroke-dasharray', L).attr('stroke-dashoffset', L * (1 - e)).attr('opacity', T >= tLine0 ? 1 : 0);
      const cut = Math.floor(e * 30), p0 = pts[Math.min(30, cut)], p1 = pts[Math.min(30, cut + 1)], fr = e * 30 - cut, px = lerp(p0[0], p1[0], fr), py = lerp(p0[1], p1[1], fr);
      dot.attr('cx', px).attr('cy', py).attr('opacity', T >= tLine0 ? (Math.floor(T * 5) % 2 || q < 1 ? 1 : .35) : 0);
      fillP.attr('opacity', q > 0 ? .1 * e : 0).attr('clip-path', null);
      const vq = span(T, tViews, tw(197) + .3 - tViews), v = 4.9 * ease(vq);
      views.text(T < tViews ? '' : v.toFixed(1) + 'M').attr('opacity', T >= tViews ? 1 : 0); viewsTag.attr('opacity', T >= tw(193) ? 1 : 0);
      pop(rv, T, tRev - .1, {len: .25});
      const rq = span(T, tRev, tRevEnd - tRev), r = Math.round(2500 * ease(rq));
      rev.text('$' + r.toLocaleString('en-US') + (rq >= 1 ? '+' : '')).attr('fill', rq >= 1 ? C.crimson : C.ink).attr('filter', rq >= 1 ? `url(#${gid})` : null);
      pop(rbar, T, tRev - .1, {len: .25}); rbf.attr('width', Math.max(1, 354 * ease(rq)));
      inbox.forEach(m => { pop(m.n, T, m.t, {len: .2, dy: 10}); m.nw.attr('opacity', Math.floor(T * 4) % 2 ? 1 : .5); });
    },
    metric(T) {
      return T >= tRev ? {label: 'brand deals', value: '$' + Math.round(2500 * ease(span(T, tRev, tRevEnd - tRev))).toLocaleString('en-US')} : {label: 'views', value: T < tViews ? '0' : (4.9 * ease(span(T, tViews, tw(197) + .3 - tViews))).toFixed(1) + 'M'};
    },
  };
}
