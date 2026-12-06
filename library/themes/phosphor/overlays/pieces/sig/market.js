import {C, F, text, path, rr, circ, draw, span, clamp, ease, smooth, lerp, hash, measure} from '../_sig.js';
// Beat 07 'first come, first served': a heatmap of seats lighting up row by row, a capacity bar to FULL, a claim log, the first rows marked, then a receipt ticket No. 2481.
export function build(ctx) {
  const {st, g, a, b, wt} = ctx, n = g.append('g');
  const gid = `${st.id}-${ctx.beat.id}-glow`, flt = st.defs.append('filter').attr('id', gid).attr('x', '-20%').attr('y', '-30%').attr('width', '140%').attr('height', '160%');
  flt.append('feDropShadow').attr('dx', 0).attr('dy', 0).attr('stdDeviation', 9).attr('flood-color', C.crimson).attr('flood-opacity', .75);
  const W = i => wt[i] ?? a, tMk = W(60), tFast = W(63), tDoes = W(67), tStart = W(71), tAud = W(73), tF1 = W(77), tC = W(78), tF2 = W(79), tS = W(80);
  const COLS = 12, ROWS = 8, GX = 60, GY = 590, CW = 70, CH = 52, PX = 80, PY = 8;
  const seats = []; for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) {
    const rank = (r * COLS + hash(r * COLS + c, 7) * (COLS - .01)) / (ROWS * COLS) ; // rows fill front to back, shuffled inside a row
    seats.push({r, c, rank, node: rr(n, GX + c * (CW + 10), GY + r * (CH + PY), CW, CH, 3, C.card, {stroke: C.rule, sw: 2})});
  }
  const fillStart = tMk + .05, fillEnd = tDoes + .1, fillOf = T => smooth(clamp((T - fillStart) / (fillEnd - fillStart)));
  // first rows frame
  const FH = 2 * (CH + PY) - PY, frame = path(n, `M${GX - 6} ${GY - 6}H${GX + 960 + 6}V${GY + FH + 6}H${GX - 6}Z`, {stroke: C.crimson, sw: 4});
  const tagBox = n.append('g'), tbr = rr(tagBox, 560, GY + FH - 16, 400, 56, 3, C.card, {stroke: C.crimson, sw: 3}), tbt = text(tagBox, 580, GY + FH + 24, '', {font: F.mono, size: 28, weight: 700, color: C.crimson});
  // capacity bar
  const BY = 1128, BH = 38;
  rr(n, 60, BY, 960, BH, 3, null, {stroke: C.umber, sw: 2}); const bfill = rr(n, 64, BY + 4, 0, BH - 8, 1, C.crimson);
  const cl = text(n, 60, BY + 78, 'CAPACITY', {font: F.mono, size: 28, weight: 700, color: C.umber, track: .06}), pct = text(n, 330, BY + 78, '0%', {font: F.mono, size: 28, weight: 700, color: C.ink});
  const full = n.append('g'); const fullTag = text(full, 1020, BY + 80, '[ FULL ]', {font: F.mono, size: 44, weight: 700, color: C.crimson, anchor: 'end'});
  // claim log (before the ticket)
  const LY = 1268, log = []; for (let i = 0; i < 5; i++) log.push(text(n, 60, LY + 30 + i * 38, '', {font: F.mono, size: 26, weight: 500, color: C.umber}));
  const logG = log, logT = (i) => a + .45 + i * .27;
  // ticket
  const TX = 60, TY = 1260, TW = 960, TH = 210, tk = n.append('g');
  const notchR = 22, tpath = `M${TX} ${TY}H${TX + TW}V${TY + TH / 2 - notchR}a${notchR} ${notchR} 0 0 0 0 ${notchR * 2}V${TY + TH}H${TX}V${TY + TH / 2 + notchR}a${notchR} ${notchR} 0 0 0 0 ${-notchR * 2}Z`;
  const tfill = path(tk, tpath, {fill: C.card}), tline = path(tk, tpath, {stroke: C.crimson, sw: 4}); const tdash = path(tk, `M${TX + 360} ${TY + 18}V${TY + TH - 18}`, {stroke: C.umber, sw: 2}); tdash.attr('stroke-dasharray', '8 8');
  const tNo = text(tk, TX + 30, TY + 140, 'No. 2481', {font: F.mono, size: 66, weight: 700, color: C.crimson}), tAd = text(tk, TX + 30, TY + 58, 'ADMIT ONE', {font: F.mono, size: 26, weight: 700, color: C.umber, track: .1});
  const tw = [['FIRST', tF1], ['COME', tC], ['FIRST', tF2], ['SERVED', tS]].map(([s, t0], i) => text(tk, TX + 392 + (i % 2) * 280, TY + 100 + Math.floor(i / 2) * 56, s, {font: F.mono, size: 44, weight: 700, color: i % 2 ? C.crimson : C.ink}));
  tk.attr('filter', `url(#${gid})`);
  let ticketGlow = tk;
  const barcode = []; for (let k = 0; k < 14; k++) barcode.push(rr(tk, TX + 32 + k * 18, TY + 168, 6 + hash(k, 8) * 7, 24, 0, C.ink, {op: .7}));
  const scan = rr(n, 60, GY, 960, 3, 0, C.crimson, {op: .6});
  return {
    seek(T) {
      const f = fillOf(T), lit = f * ROWS * COLS * 1.0;
      seats.forEach(s => {
        const idx = s.rank * ROWS * COLS, on = idx < lit, q = span(T, fillStart + 0 + (s.rank * (fillEnd - fillStart)) * 0, .01);
        const early = s.r < 2 && T >= tStart, glowIn = early ? smooth(span(T, tStart, .4)) : 0, aud = s.r < 2 && T >= tAud;
        let fill = C.card, stroke = C.rule, op = 1;
        if (on) { const age = lit - idx, heat = clamp(age / 30); fill = age < 4 && T < fillEnd + .2 ? C.crimson : C.wine; stroke = age < 4 ? C.crimson : C.wine; }
        if (early && on) { stroke = C.crimson; if (aud) fill = C.crimson; }
        s.node.attr('fill', fill).attr('fill-opacity', fill === C.wine ? .42 : 1).attr('stroke', stroke).attr('opacity', T < a ? 0 : (T < a + .3 && !on ? Math.floor((T - a) * 20 + s.c) % 3 === 0 ? .4 : 1 : 1));
        if (aud && on) s.node.attr('opacity', .7 + .3 * Math.sin(T * 8 + s.c * .5) * .5 + .15);
      });
      // scan line over grid while filling
      const sq = span(T, a, 6.4); scan.attr('y', GY + ((T * 260) % (ROWS * (CH + PY)))).attr('opacity', T < a || T > tDoes + 2 ? 0 : .35);
      // first rows frame + tag
      draw(frame, T >= tStart ? span(T, tStart, .5) : 0).attr('opacity', T >= tStart ? 1 : 0);
      tagBox.attr('opacity', T >= tStart + .3 ? 1 : 0);
      tbt.text((T >= tAud - .1 ? '[ HAVE THE AUDIENCE ]' : '[ STARTED FIRST ]').slice(0, Math.round(21 * clamp((T - tStart - .3) / .3)) || 0));
      tbr.attr('width', T >= tAud - .1 ? 440 : 400).attr('x', T >= tAud - .1 ? 540 : 560);
      // capacity
      const pc = Math.round(clamp(f) * 100); bfill.attr('width', Math.max(0, 952 * f)); pct.text(pc + '%'); pct.attr('fill', pc >= 100 ? C.crimson : C.ink);
      const blink = Math.floor(T * 3.4) % 2 === 0; full.attr('opacity', T >= tDoes + .1 && blink ? 1 : (T >= tDoes + .1 ? .15 : 0));
      cl.attr('opacity', T >= a ? 1 : 0); pct.attr('opacity', T >= a ? 1 : 0);
      // log
      const cnt = Math.floor(clamp((T - a - .45) / .27)) + 1, lim = T < tF1 - .15;
      const seq = []; for (let i = 0; i < 40; i++) seq.push(i); const shown = T < a + .45 ? 0 : Math.min(Math.floor((T - a - .45) / .3) + 1, 17);
      logG.forEach((t, k) => { const idx = shown - 1 - (4 - k); t.text(idx >= 0 && lim ? `+ seat ${String(Math.min(96, idx * 6 + 1 + Math.floor(hash(idx, 9) * 5))).padStart(2, '0')} claimed${idx < 1 ? '  [EARLY]' : ''}` : '').attr('fill', k === 4 ? C.ink : C.umber).attr('opacity', .45 + .55 * k / 4); });
      // ticket
      const tq = span(T, tF1 - .2, .45); tk.attr('display', tq <= 0 ? 'none' : null);
      draw(tline, tq); tfill.attr('opacity', smooth(span(T, tF1 - .1, .3))); tdash.attr('opacity', smooth(span(T, tF1 + .1, .3)));
      tNo.attr('opacity', T >= tF1 - .1 ? (Math.floor((T - tF1) * 24) % 5 === 0 && T < tF1 + .4 ? .3 : 1) : 0); tAd.attr('opacity', T >= tF1 - .1 ? 1 : 0);
      tw.forEach((t, i) => t.attr('opacity', T >= [tF1, tC, tF2, tS][i] - .03 ? 1 : 0));
      barcode.forEach((r, k) => r.attr('opacity', T >= tF1 + .1 + k * .02 ? .7 : 0));
    },
    metric(T) { const pc = Math.round(clamp(fillOf(T)) * 100); return T >= tF1 - .1 ? {label: 'ticket', value: 'No. 2481'} : {label: 'capacity', value: pc >= 100 ? 'FULL' : pc + '%', hot: pc >= 100}; },
  };
}
