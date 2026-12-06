import {C, F, text, rr, path, circ, pop, draw, stamp, span, clamp, ease, smooth, lerp, measure} from '../_sig.js';
// Beat 14 'line': terminal tabs, one line typed, four step bars (script, voice, motion, render) fill on their spoken words, a phone outline renders the reel.
export function build(ctx) {
  const {st, g, a, wt} = ctx, tw = i => wt[i];
  const gid = `${st.id}-${ctx.beat.id}-glow`, f = st.defs.append('filter').attr('id', gid).attr('x', '-30%').attr('y', '-20%').attr('width', '160%').attr('height', '140%');
  f.append('feDropShadow').attr('dx', 0).attr('dy', 0).attr('stdDeviation', 9).attr('flood-color', C.crimson).attr('flood-opacity', .75);
  // --- tabs (lit while the tool is named)
  const TABS = [['CLAUDE CODE', 171, 173], ['CURSOR', 173, 175], ['CODEX', 175, 176]];
  const tabsG = g.append('g'), tabs = []; let tx = 60;
  const tabT = [tw(171), tw(173), tw(175)], tabEnd = [tw(173) - .05, tw(175) - .05, 1e9];
  TABS.forEach(([s], k) => {
    const w = measure(s, 26, {font: F.mono, weight: 700, track: .04}) + 44, n = tabsG.append('g'); rr(n, tx, 584, w, 54, 3, C.card, {stroke: C.rule, sw: 2});
    const bg = rr(n, tx, 584, w, 54, 3, C.crimson).attr('opacity', 0), tt = text(n, tx + w / 2, 621, s, {font: F.mono, size: 26, weight: 700, color: C.umber, anchor: 'middle', track: .04});
    tabs.push({n, bg, tt}); tx += w + 22;
  });
  // --- terminal card
  const term = g.append('g'); rr(term, 60, 658, 960, 196, 4, C.card, {stroke: C.rule, sw: 2});
  path(term, 'M60 680V658H82M998 658H1020V680M1020 832V854H998M82 854H60V832', {stroke: C.crimson, sw: 3});
  const CMD = 'make the whole reel', c0 = tw(167) - .1, c1 = tw(171) + .3;
  text(term, 92, 726, '>', {font: F.mono, size: 40, weight: 700, color: C.crimson});
  const cmd = text(term, 140, 726, '', {font: F.mono, size: 40, weight: 700, color: C.ink}), cur = rr(term, 0, 696, 22, 40, 0, C.crimson);
  const OUT = [['writes', tw(178)], ['voices', tw(179)], ['animates', tw(180)], ['renders', tw(182)]];
  text(term, 92, 814, '›', {font: F.mono, size: 30, weight: 700, color: C.umber});
  let ox = 140; const outs = OUT.map(([s, t]) => { const n = text(term, ox, 814, s, {font: F.mono, size: 30, weight: 700, color: C.crimson}); const o = {n, t}; ox += measure(s, 30, {font: F.mono, weight: 700}) + 30; return o; });
  // --- steps
  const STEPS = [['SCRIPT', 178, .8], ['VOICE', 179, .85], ['MOTION', 180, .8], ['RENDER', 182, 1.0]], steps = [];
  STEPS.forEach(([s, wi, dur], k) => {
    const y = 906 + k * 142, n = g.append('g'), t0 = tw(wi);
    text(n, 60, y + 4, `0${k + 1}  ${s}`, {font: F.mono, size: 28, weight: 700, color: C.ink, track: .05});
    rr(n, 60, y + 24, 520, 30, 3, 'none', {stroke: C.rule, sw: 2});
    const fill = rr(n, 64, y + 28, 512, 22, 1, C.crimson), pct = text(n, 580, y + 4, '0%', {font: F.mono, size: 28, weight: 700, color: C.crimson, anchor: 'end'});
    const ticks = path(n, Array.from({length: 11}, (_, j) => `M${64 + j * 51.2} ${y + 60}v10`).join(''), {stroke: C.rule, sw: 2});
    steps.push({n, fill, pct, t0, dur, y});
  });
  // --- phone (right column)
  const PX = 700, PY = 888, PW = 300, PH = 560, ph = g.append('g'), phG = ph.append('g');
  const ghost = rr(ph, PX, PY, PW, PH, 38, 'none', {stroke: C.rule, sw: 3}).attr('stroke-dasharray', '10 10');
  const body = path(phG, `M${PX + 38} ${PY}H${PX + PW - 38}Q${PX + PW} ${PY} ${PX + PW} ${PY + 38}V${PY + PH - 38}Q${PX + PW} ${PY + PH} ${PX + PW - 38} ${PY + PH}H${PX + 38}Q${PX} ${PY + PH} ${PX} ${PY + PH - 38}V${PY + 38}Q${PX} ${PY} ${PX + 38} ${PY}Z`, {stroke: C.crimson, sw: 5});
  const fillUp = ph.append('rect').attr('x', PX + 14).attr('width', PW - 28).attr('fill', C.crimson).attr('opacity', .22);
  const inner = ph.append('g'); path(inner, `M${PX + 110} ${PY + 28}H${PX + 190}`, {stroke: C.crimson, sw: 5});
  const tri = path(inner, `M${PX + 118} ${PY + 190}L${PX + 190} ${PY + 232}L${PX + 118} ${PY + 274}Z`, {stroke: C.crimson, sw: 4});
  const cap = [0, 1, 2].map(k => path(inner, `M${PX + 40} ${PY + 380 + k * 40}H${PX + PW - 40 - k * 50}`, {stroke: C.ink, sw: 6}));
  const sweep = path(ph, `M${PX + 14} 0H${PX + PW - 14}`, {stroke: C.crimson, sw: 3});
  const tagP = text(ph, PX + PW / 2, PY + PH + 0, '', {font: F.mono, size: 24, weight: 700, color: C.umber, anchor: 'middle'});
  const done = tw(185);
  const rEnd = tw(182) + 1.0;
  return {
    seek(T) {
      pop(tabsG, T, a + .02, {len: .22});
      tabs.forEach((t, k) => { const on = T >= tabT[k] && T < tabEnd[k] || (k === 2 && T >= tabT[2]); t.bg.attr('opacity', on ? 1 : 0); t.tt.attr('fill', on ? C.paper : C.umber); });
      pop(term, T, a + .08, {len: .25});
      const tq = span(T, c0, c1 - c0), n = Math.floor(tq * CMD.length + 1e-6); cmd.text(CMD.slice(0, n));
      cur.attr('x', 140 + measure(CMD.slice(0, n), 40, {font: F.mono, weight: 700})).attr('opacity', T < c0 ? 0 : (Math.floor(T * 3.4) % 2 === 0 || tq < 1 ? 1 : .15));
      outs.forEach(o => o.n.attr('opacity', T >= o.t ? 1 : 0));
      steps.forEach(s => {
        pop(s.n, T, s.t0 - .02, {len: .2}); const q = span(T, s.t0, s.dur), w = ease(q); s.fill.attr('width', Math.max(0, 512 * w));
        s.pct.text(`${Math.round(w * 100)}%`).attr('fill', q >= 1 ? C.crimson : C.ink);
      });
      const rq = span(T, tw(182), 1.0), rw = ease(rq);
      ghost.attr('opacity', T >= tw(182) - .05 && T < done ? 1 : 0);
      fillUp.attr('y', PY + PH - 14 - (PH - 28) * rw).attr('height', Math.max(0, (PH - 28) * rw)).attr('opacity', T < tw(182) ? 0 : (T >= done ? .1 : .25));
      const bq = span(T, tw(182) - .05, rEnd - tw(182) + .3); draw(body, T >= done ? 1 : bq * .985);
      body.attr('opacity', T >= tw(182) - .05 ? 1 : 0).attr('filter', T >= done ? `url(#${gid})` : null);
      sweep.attr('transform', `translate(0 ${(PY + PH - 14 - (PH - 28) * (T < done ? rw : ((T * .9) % 1))).toFixed(1)})`).attr('opacity', T >= tw(182) && T < done + 1.5 ? .9 : 0);
      inner.attr('opacity', T >= done ? 1 : 0); const iq = span(T, done, .5); draw(tri, iq); cap.forEach((c, k) => draw(c, span(T, done + .12 + k * .12, .3)));
      tagP.attr('y', PY + PH + 0).text(T >= done ? '' : '');
    },
    metric(T) {
      const k = STEPS.reduce((m, s, i) => T >= tw(s[1]) ? i : m, -1);
      return T >= done ? {label: 'output', value: 'reel.mp4'} : (k < 0 ? {label: 'input', value: T >= c0 ? '1 LINE' : 'IDLE', hot: true} : {label: 'step', value: STEPS[k][0], hot: true});
    },
  };
}
