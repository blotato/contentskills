import {C, F, text, rr, path, circ, pop, draw, stamp, card, span, clamp, ease, hash, measure} from '../_sig.js';
// BEAT 10 motion: "Spring physics, whip pans and zoom kicks tuned the way my videos use them." Three oscilloscope panels draw their curves on their words; a scan head runs each curve with a live readout.
const tp = (s, q) => s.slice(0, Math.round(s.length * clamp(q)));
const PX = 90, PW = 610, PH = 140;
const CURVES = [
  {name: 'SPRING PHYSICS', lab: 'POSITION', lo: 0, hi: 1.4, f: u => 1 - Math.exp(-5 * u) * Math.cos(12 * u), fmt: v => v.toFixed(2)},
  {name: 'WHIP PAN', lab: 'SPEED', lo: 0, hi: 1.1, f: u => Math.exp(-Math.pow((u - .45) / .13, 2)), fmt: v => v.toFixed(2)},
  {name: 'ZOOM KICK', lab: 'SCALE', lo: 1, hi: 1.16, f: u => 1 + .12 * (u < .22 ? Math.pow(Math.sin(u / .22 * Math.PI / 2), 2) : Math.exp(-(u - .22) * 7)), fmt: v => 'x' + v.toFixed(2)},
];
export function build(ctx) {
  const {st, g, a, b, wt} = ctx, t = i => wt[i], gid = `${st.id}-${ctx.beat.id}-glow`;
  const fl = st.defs.append('filter').attr('id', gid).attr('x', '-30%').attr('y', '-40%').attr('width', '160%').attr('height', '180%');
  fl.append('feDropShadow').attr('dx', 0).attr('dy', 0).attr('stdDeviation', 9).attr('flood-color', C.crimson).attr('flood-opacity', .75);
  const starts = [t(112), t(114), t(117)], Y0 = [570, 850, 1130];
  const panels = CURVES.map((c, k) => {
    const y = Y0[k], py0 = y + 88, py1 = py0 + PH, n = g.append('g'), clip = st.defs.append('clipPath').attr('id', `${gid}-c${k}`);
    clip.append('rect').attr('x', PX).attr('y', py0 - 6).attr('width', PW).attr('height', PH + 12);
    const frame = card(st, n, 60, y, 960, 262), body = n.append('g');
    const title = text(body, 90, y + 50, '', {font: F.mono, size: 28, weight: 700, color: C.crimson, track: .04});
    const grid = body.append('g').attr('clip-path', `url(#${gid}-c${k})`);
    for (let j = 0; j < 4; j++) rr(grid, PX, py0 + j * PH / 3 - 1, PW, 2, 0, C.rule, {op: .8});
    const vl = []; for (let j = -1; j < 11; j++) vl.push(rr(grid, 0, py0 - 6, 2, PH + 12, 0, C.rule, {op: .6}));
    const streaks = []; if (k === 1) for (let j = 0; j < 5; j++) streaks.push(path(grid, `M${PX} ${py0 + 18 + j * 26}H${PX + PW}`, {stroke: C.ink, sw: 3, op: .35}).attr('stroke-dasharray', `${60 + j * 24} ${40 + j * 18}`));
    const pts = []; for (let i = 0; i <= 90; i++) { const u = i / 90, v = c.f(u); pts.push([PX + u * PW, py1 - (v - c.lo) / (c.hi - c.lo) * PH]); }
    const d = 'M' + pts.map(p => p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join('L');
    const ghost = path(body, d, {stroke: C.rule, sw: 3}), curve = path(body, d, {stroke: C.crimson, sw: 4});
    const head = body.append('g'), hl = rr(head, -1.5, py0 - 8, 3, PH + 16, 0, C.ink, {op: .55}), dot = circ(head, 0, 0, 9, C.crimson);
    const lab = text(body, 740, y + 90, c.lab, {font: F.mono, size: 24, weight: 500, color: C.umber, track: .08});
    const val = text(body, 740, y + 150, '', {font: F.mono, size: 52, weight: 700, color: C.ink});
    const hint = text(body, 740, y + 206, '', {font: F.mono, size: 24, weight: 500, color: C.umber});
    return {n, frame, body, title, vl, streaks, curve, head, dot, val, hint, pts, c, k, y, py0, py1};
  });
  const tuned = stamp(g, 'TUNED', {size: 38}), mine = text(g, 460, 1452, '', {font: F.mono, size: 26, weight: 700, color: C.ink}), cur = rr(g, 0, 1428, 14, 30, 0, C.crimson);
  const MY = 'MATCHED TO MY VIDEOS';
  const uOf = (T, k) => ((T - starts[k]) * .55) % 1;
  const live = (T, k) => { const q = span(T, starts[k], .7), u = uOf(T, k), p = panels[k]; return {q, u, v: p.c.f(u), vis: T >= starts[k] && u <= q}; };
  return {
    seek(T) {
      panels.forEach((p, k) => {
        pop(p.frame, T, a + k * .08, {x: 60, y: p.y, len: .2}); p.body.attr('opacity', T >= a + k * .08 + .05 ? 1 : 0);
        p.title.text(tp(p.c.name, span(T, starts[k] - (k ? .0 : .0), .3)));
        const L = live(T, k); draw(p.curve, L.q);
        p.vl.forEach((n, j) => n.attr('x', PX + ((j * 61 - T * 24) % 671 + 671) % 671 - 61));
        p.streaks.forEach((n, j) => n.attr('stroke-dashoffset', (-T * (500 + j * 140)).toFixed(1)).attr('opacity', T >= starts[k] ? .5 : 0));
        p.head.attr('opacity', L.vis ? 1 : 0);
        if (L.vis) { const pt = p.pts[Math.round(L.u * 90)]; p.head.attr('transform', `translate(${pt[0].toFixed(1)} 0)`); p.dot.attr('cy', pt[1].toFixed(1)); p.val.text(p.c.fmt(L.v)); }
        else p.val.text(T >= starts[k] ? p.c.fmt(p.c.f(1)) : '');
        p.hint.text(T >= starts[k] ? ['EASE OUT + SETTLE', 'STREAK + BLUR', 'PUNCH + DECAY'][k] : '');
      });
      pop(tuned, T, t(119), {x: 270, y: 1440, len: .3});
      const q = span(T, t(120), t(125) + .1 - t(120)); mine.text(tp(MY, q)); cur.attr('x', 460 + measure(tp(MY, q), 26, {font: F.mono, weight: 700}) + 6).attr('opacity', T >= t(120) ? (Math.floor(T * 3.4) % 2 ? .15 : .95) : 0);
    },
    metric(T) { const k = T >= starts[2] ? 2 : T >= starts[1] ? 1 : 0; return {label: ['spring', 'whip pan', 'zoom kick'][k], value: panels[k].c.fmt(panels[k].c.f(Math.min(uOf(T, k), 1)))}; },
  };
}
