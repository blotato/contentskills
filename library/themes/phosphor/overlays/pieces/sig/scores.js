import {C, F, text, rr, path, pop, draw, stamp, span, clamp, ease, smooth, hash, lerp, ZONE} from '../_sig.js';
// Beat 13 'scores': a per-second heatmap strip is scanned, weak (flat) cells are flagged, then patched; the motion score ticks 3.7 -> 8.2 and the reel passes.
export function build(ctx) {
  const {st, g, a, wt} = ctx, N = 30, CW = 32, X0 = 60, SY = 660, SH = 150, WEAK = [6, 7, 8, 19, 20];
  const tw = i => wt[i];
  const gid = `${st.id}-${ctx.beat.id}-glow`, f = st.defs.append('filter').attr('id', gid).attr('x', '-30%').attr('y', '-40%').attr('width', '160%').attr('height', '180%');
  f.append('feDropShadow').attr('dx', 0).attr('dy', 0).attr('stdDeviation', 9).attr('flood-color', C.crimson).attr('flood-opacity', .75);
  const val = i => WEAK.includes(i) ? .1 + hash(i, 5) * .06 : .45 + hash(i, 9) * .5;
  const fix = i => WEAK.includes(i) ? .72 + hash(i, 4) * .22 : val(i);
  const scanA = a + .2, scanB = tw(157) - .02;       // scan ends as "scores" is spoken
  const cellT = i => lerp(scanA, scanB, i / N);
  // --- top tag line
  const top = g.append('g'); text(top, X0, 612, '', {font: F.mono, size: 26, weight: 700, color: C.umber, track: .06});
  const topL = top.select('text'); const topR = text(top, 1020, 612, '', {font: F.mono, size: 26, weight: 700, color: C.crimson, anchor: 'end'});
  // --- strip
  const strip = g.append('g'), cells = [], flags = [];
  rr(strip, X0 - 6, SY - 6, N * CW + 12, SH + 12, 3, 'none', {stroke: C.rule, sw: 2});
  for (let i = 0; i < N; i++) cells.push(rr(strip, X0 + i * CW + 1.5, SY, CW - 3, SH, 2, 'none', {stroke: C.rule, sw: 2}));
  const scan = path(strip, `M0 ${SY - 18}V${SY + SH + 18}`, {stroke: C.crimson, sw: 4});
  text(strip, X0, 856, '0:00', {font: F.mono, size: 24, weight: 500, color: C.mute}); text(strip, 1020, 856, '0:30', {font: F.mono, size: 24, weight: 500, color: C.mute, anchor: 'end'});
  const flagA = g.append('g'), flagB = g.append('g');
  [[flagA, 6], [flagB, 19]].forEach(([n, i]) => { text(n, X0 + i * CW + (i === 6 ? 48 : 32), 640, 'FLAT', {font: F.mono, size: 24, weight: 700, color: C.crimson, anchor: 'middle'}); });
  // --- motion plot
  const plot = g.append('g'); rr(plot, X0, 892, 960, 190, 4, C.card, {stroke: C.rule, sw: 2});
  for (let k = 1; k < 4; k++) path(plot, `M${X0} ${892 + k * 47.5}H1020`, {stroke: C.rule, sw: 1, op: .6});
  const px = i => X0 + 16 + i * CW, py = v => 1066 - v * 150;
  const line = arr => arr.map((v, i) => `${i ? 'L' : 'M'}${px(i)} ${py(v).toFixed(1)}`).join('');
  const orig = draw0(path(plot, line(Array.from({length: N}, (_, i) => val(i))), {stroke: C.umber, sw: 3}));
  const patch = draw0(path(plot, line(Array.from({length: N}, (_, i) => fix(i))), {stroke: C.crimson, sw: 4}));
  text(plot, X0 + 16, 926, 'MOTION ENERGY', {font: F.mono, size: 24, weight: 700, color: C.umber, track: .05});
  const head = circ0(plot);
  // --- score + weak counter
  const sc = g.append('g'), score = text(sc, X0, 1292, '3.7', {font: F.grot, size: 200, weight: 800, color: C.ink}).attr('filter', `url(#${gid})`);
  text(sc, X0, 1138, 'MOTION SCORE', {font: F.mono, size: 26, weight: 700, color: C.umber, track: .06});
  const bar = g.append('g'); rr(bar, X0, 1326, 480, 24, 3, 'none', {stroke: C.rule, sw: 2}); const barF = rr(bar, X0 + 3, 1329, 474, 18, 1, C.crimson);
  const wk = g.append('g'); text(wk, 640, 1138, 'WEAK MOMENTS', {font: F.mono, size: 26, weight: 700, color: C.umber, track: .06});
  const wkN = text(wk, 640, 1292, '5', {font: F.mono, size: 150, weight: 700, color: C.crimson});
  const passSel = g.append('g'); stamp(passSel, 'PASS', {size: 56});
  function draw0(n) { return n; }
  function circ0(p) { return p.append('circle').attr('r', 8).attr('fill', C.crimson).attr('opacity', 0); }
  const patchT = k => tw(162) + k * .13 + .02;       // patches start on "fixes"
  const flagT = tw(161) + .1;                         // flags land after "and"
  let L1 = null, L2 = null;
  return {
    seek(T) {
      const sq = span(T, scanA, scanB - scanA);
      topL.text(T < a ? '' : `SCAN  reel.mp4  ·  ${String(Math.min(30, Math.floor(sq * 30))).padStart(2, '0')} / 30 s`);
      topR.text(T >= patchT(4) + .1 ? 'ALL CLEAR' : T >= flagT ? 'FLAGGED' : T >= scanB ? 'SCORING' : 'SCANNING').attr('opacity', Math.floor(T * 5) % 2 === 0 || T > scanB ? 1 : .55);
      for (let i = 0; i < N; i++) {
        const lit = T >= cellT(i), wi = WEAK.indexOf(i), pt = wi >= 0 ? patchT(wi) : 1e9, patched = T >= pt, flagged = wi >= 0 && T >= flagT && !patched, v = val(i);
        const c = cells[i];
        if (!lit) c.attr('fill', 'none').attr('stroke', C.rule).attr('stroke-dasharray', null);
        else if (patched) c.attr('fill', C.crimson).attr('fill-opacity', .55 + .4 * fix(i)).attr('stroke', C.crimson).attr('stroke-dasharray', null);
        else if (flagged) c.attr('fill', C.fog).attr('fill-opacity', .8).attr('stroke', C.crimson).attr('stroke-dasharray', '8 6').attr('stroke-width', Math.floor(T * 8) % 2 ? 4 : 2);
        else if (wi >= 0) c.attr('fill', C.fog).attr('fill-opacity', .7).attr('stroke', C.rule).attr('stroke-dasharray', null);
        else c.attr('fill', C.crimson).attr('fill-opacity', (.18 + v * .5).toFixed(2)).attr('stroke', C.crimson).attr('stroke-dasharray', null).attr('stroke-width', 2);
        if (patched && T - pt < .12) c.attr('stroke-width', 5);
      }
      scan.attr('transform', `translate(${(X0 + sq * N * CW).toFixed(1)} 0)`).attr('opacity', T > a + .1 && T < scanB + .05 ? 1 : 0);
      const fa = T >= flagT && T < patchT(3) ? (Math.floor(T * 8) % 2 ? 1 : .35) : 0, fb = T >= flagT + .25 && T < patchT(5) ? (Math.floor(T * 8) % 2 ? 1 : .35) : 0;
      flagA.attr('opacity', T >= flagT && T < patchT(2) + .05 ? fa : 0); flagB.attr('opacity', T >= flagT + .25 && T < patchT(4) + .05 ? fb : 0);
      pop(plot, T, a + .5, {len: .25});
      const pq = span(T, a + .6, scanB - a - .6); orig.attr('stroke-dasharray', 3000).attr('stroke-dashoffset', 3000 * (1 - pq));
      const qq = span(T, patchT(0), .8); patch.attr('stroke-dasharray', 3000).attr('stroke-dashoffset', 3000 * (1 - qq)).attr('opacity', qq > 0 ? 1 : 0);
      const hx = T < scanB ? px(Math.min(N - 1, sq * (N - 1))) : px((N - 1) * clamp(qq)), hi = clamp(T < scanB ? sq * (N - 1) : (N - 1) * qq), i0 = Math.floor(hi), i1 = Math.min(N - 1, i0 + 1);
      const arr = T < scanB ? val : fix, hv = lerp(arr(i0), arr(i1), hi - i0);
      head.attr('cx', hx).attr('cy', py(hv)).attr('opacity', T > a + .55 && (T < scanB + .05 || (qq > 0 && qq < 1)) ? 1 : 0);
      // score
      const sTick = span(T, patchT(0), 1.0), s = T < tw(157) ? 0 : lerp(3.7, 8.2, smooth(sTick));
      pop(sc, T, tw(157), {len: .3}); score.text(s.toFixed(1)).attr('fill', sTick > 0 ? C.crimson : C.ink);
      pop(bar, T, tw(157) + .1, {len: .25}); barF.attr('width', Math.max(1, 474 * s / 10));
      pop(wk, T, flagT, {len: .25}); const left = WEAK.reduce((n, _, k) => n + (T >= patchT(k) ? 0 : 1), 0); wkN.text(String(left)).attr('fill', left ? C.crimson : C.ink);
      pop(passSel, T, patchT(4) + .22, {x: 540, y: 1418, len: .3});
    },
    metric(T) { return {label: 'motion score', value: T < tw(157) ? 'SCAN' : (T < patchT(0) ? '3.7' : lerp(3.7, 8.2, smooth(span(T, patchT(0), 1.0))).toFixed(1)), hot: T >= patchT(0)}; },
  };
}
