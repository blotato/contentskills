import {C, F, text, path, rr, circ, draw, span, clamp, ease, smooth, lerp, hash, measure} from '../_sig.js';
// Beat 08 'slop vs mine': glitching grey thumbnails (jittered slices) vs ONE clean framed MINE with lime corner brackets; a struck-out `$ make me a viral reel`; counter 0 -> 221.
export function build(ctx) {
  const {st, g, a, b, wt} = ctx, n = g.append('g');
  const gid = `${st.id}-${ctx.beat.id}-glow`, flt = st.defs.append('filter').attr('id', gid).attr('x', '-20%').attr('y', '-15%').attr('width', '140%').attr('height', '130%');
  flt.append('feDropShadow').attr('dx', 0).attr('dy', 0).attr('stdDeviation', 9).attr('flood-color', C.crimson).attr('flood-opacity', .75);
  const W = i => wt[i] ?? a, tAI = W(83), tReels = W(84), tLook = W(85), tAI2 = W(87), tSlop = W(88), tMine = W(89), tDont = W(90), tSys = W(93), tIsnt = W(96), tOne = W(97), t221 = W(100), tFiles = W(101);
  // ---- command line (struck out at "isn't one prompt")
  const cmd = '$ make me a viral reel', CL = text(n, 60, 626, '', {font: F.mono, size: 36, weight: 700, color: C.umber}), strike = rr(n, 60, 612, 0, 4, 0, C.crimson);
  const cursor = rr(n, 0, 0, 18, 34, 0, C.umber);
  // ---- slop thumbnails: 3 cols x 2 rows, 150 x 266
  const TW = 150, TH = 330, TX0 = 60, TY0 = 690, GAP = 25;
  const times = [tAI, tReels, tLook, W(86), tAI2, tSlop];
  const thumbs = times.map((t0, i) => {
    const x = TX0 + (i % 3) * (TW + GAP), y = TY0 + Math.floor(i / 3) * (TH + 22), gg = n.append('g');
    rr(gg, x, y, TW, TH, 2, C.card, {stroke: C.rule, sw: 2});
    const slices = []; const N = 9, SH = (TH - 8) / N;
    for (let k = 0; k < N; k++) slices.push(rr(gg, x + 4, y + 4 + k * SH, TW - 8, SH - 2, 0, k % 3 === 0 ? C.fog : k % 3 === 1 ? C.rule : C.mute));
    const x1 = path(gg, `M${x + 14} ${y + 14}L${x + TW - 14} ${y + TH - 14}M${x + TW - 14} ${y + 14}L${x + 14} ${y + TH - 14}`, {stroke: C.ink, sw: 2, op: .25});
    return {t0, x, y, gg, slices, SH, N, x1};
  });
  const slopTag = text(n, 60, 1432, '', {font: F.mono, size: 28, weight: 700, color: C.umber, track: .04});
  // ---- MINE frame (clean, 9:16)
  const MX = 620, MY = 690, MW = 400, MH = 710, mine = n.append('g');
  rr(mine, MX, MY, MW, MH, 2, C.card, {stroke: C.rule, sw: 2});
  const cb = path(mine, `M${MX - 8} ${MY + 56}V${MY - 8}H${MX + 56}M${MX + MW - 56} ${MY - 8}H${MX + MW + 8}V${MY + 56}M${MX + MW + 8} ${MY + MH - 56}V${MY + MH + 8}H${MX + MW - 56}M${MX + 56} ${MY + MH + 8}H${MX - 8}V${MY + MH - 56}`, {stroke: C.crimson, sw: 6});
  mine.attr('filter', `url(#${gid})`);
  const lanes = [0, 1, 2].map(i => { const y = MY + 60 + i * 56; const base = rr(mine, MX + 36, y, MW - 72, 30, 2, null, {stroke: C.rule, sw: 2}); const fillr = rr(mine, MX + 38, y + 2, 0, 26, 1, i === 1 ? C.crimson : C.ink, {op: i === 1 ? 1 : .6}); return {base, fillr, y, i}; });
    const bigN = text(mine, MX + MW / 2, MY + 440, '0', {font: F.grot, size: 180, weight: 800, color: C.crimson, anchor: 'middle'}), bigL = text(mine, MX + MW / 2, MY + 500, 'FILES', {font: F.mono, size: 36, weight: 700, color: C.ink, anchor: 'middle', track: .1});
  const sysTag = text(mine, MX + MW / 2, MY + 640, '', {font: F.mono, size: 26, weight: 700, color: C.umber, anchor: 'middle', track: .04});
  const mineTag = text(n, MX + MW / 2, 1452, '', {font: F.mono, size: 34, weight: 700, color: C.crimson, anchor: 'middle', track: .04});
  const midx = text(n, 540, 1000, '', {font: F.mono, size: 40, weight: 700, color: C.crimson, anchor: 'middle'});
  const vs = text(n, 590, 1040, 'vs', {font: F.mono, size: 30, weight: 700, color: C.umber, anchor: 'middle'});
  const typeTo = (str, T, t0, t1) => str.slice(0, Math.round(str.length * clamp((T - t0) / (t1 - t0))));
  return {
    seek(T) {
      const s = typeTo(cmd, T, a + .05, tSlop - .3); CL.text(s);
      const cw = measure(s, 36, {font: F.mono, weight: 700}); cursor.attr('x', 60 + cw + 6).attr('y', 596).attr('opacity', T < a ? 0 : (T > tIsnt ? 0 : Math.floor(T * 3.4) % 2 === 0 ? .9 : .15));
      const sq = span(T, tIsnt - .05, .35), full = measure(cmd, 36, {font: F.mono, weight: 700}); strike.attr('width', full * ease(sq)).attr('opacity', sq > 0 ? 1 : 0); CL.attr('fill', sq > 0 ? C.mute : C.umber);
      // thumbs
      let nShown = 0;
      thumbs.forEach((th, i) => {
        const q = span(T, th.t0 - .02, .25), on = q > 0; th.gg.attr('display', on ? null : 'none'); if (!on) return; nShown++;
        const step = Math.floor(T * 7 + i * 3), flick = [.3, 1, .35, 1, .85, 1][Math.min(5, Math.floor(q * 6))];
        th.gg.attr('opacity', flick);
        th.slices.forEach((r, k) => { const jit = hash(k + step * 13 + i * 5, 11), off = jit > .72 ? (hash(k + step, 3) - .5) * 60 : (hash(k + step, 5) - .5) * 8, w = Math.max(40, TW - 8 - Math.abs(off) * 1.2), x = Math.min(Math.max(th.x + 4 + off, th.x + 4), th.x + TW - 4 - w); r.attr('x', x).attr('width', w).attr('opacity', .35 + .5 * hash(k + i * 4 + step, 9)); });
        th.x1.attr('opacity', .15 + (step % 4 === 0 ? .25 : 0));
      });
      slopTag.text(T >= tSlop - .1 ? '[ AI SLOP ]' : '').attr('opacity', T >= tSlop - .1 ? 1 : 0);
      vs.attr('opacity', T >= tMine ? 1 : 0).attr('display', 'none');
      // MINE
      const mq = span(T, tMine - .05, .5); mine.attr('display', mq <= 0 ? 'none' : null); draw(cb, mq); mine.attr('opacity', mq <= 0 ? 0 : 1);
      lanes.forEach(l => { const q = span(T, tSys - .1 + l.i * .22, .5); l.base.attr('opacity', T >= tMine ? 1 : 0); l.fillr.attr('width', Math.max(0, (MW - 76) * ease(q))); });
      mineTag.text(T >= tMine ? '[ MINE ]' : '').attr('opacity', T >= tMine ? 1 : 0);
      sysTag.text(typeTo('SYSTEM > 1 PROMPT', T, tSys, tOne - .1).replace('> 1 PROMPT', '')).attr('opacity', 1);
      const c = Math.round(221 * ease(clamp((T - t221) / (tFiles - t221 + .1))));
      bigN.text(String(T < t221 ? 0 : c)).attr('opacity', T >= t221 - .05 ? 1 : 0); bigL.attr('opacity', T >= t221 - .05 ? 1 : 0);
      // lime flash bar under counter while it ticks
    },
    metric(T) { const c = Math.round(221 * ease(clamp((T - t221) / (tFiles - t221 + .1)))); if (T >= t221) return {label: 'files', value: String(c)}; if (T >= tMine) return {label: 'reel', value: 'MINE'}; return {label: 'slop', value: String(Math.max(1, thumbs.filter(t => T >= t.t0).length)) + '/6', hot: false}; },
  };
}
