import {C, F, text, rr, path, circ, pop, draw, stamp, card, span, clamp, ease, hash, measure} from '../_sig.js';
// BEAT 11 captions: "Word-timed kinetic captions, where the keyword lands a beat before it's said." Scrolling timeline lanes (voice / captions / keyframes) under a fixed playhead; the keyword caption block sits 0.15 s ahead of its spoken word.
const tp = (s, q) => s.slice(0, Math.round(s.length * clamp(q)));
const S = 330, PHX = 500, LEAD = .15, KEY = 131;
export function build(ctx) {
  const {st, g, a, b, wt, we, words, w0, w1} = ctx, t = i => wt[i], gid = `${st.id}-${ctx.beat.id}-glow`;
  const fl = st.defs.append('filter').attr('id', gid).attr('x', '-30%').attr('y', '-40%').attr('width', '160%').attr('height', '180%');
  fl.append('feDropShadow').attr('dx', 0).attr('dy', 0).attr('stdDeviation', 9).attr('flood-color', C.crimson).attr('flood-opacity', .75);
  const clip = st.defs.append('clipPath').attr('id', `${gid}-c`); clip.append('rect').attr('x', 62).attr('y', 580).attr('width', 956).attr('height', 440);
  const cd = card(st, g, 60, 570, 960, 450), L = g.append('g').attr('clip-path', `url(#${gid}-c)`);
  const labs = [['VOICE', 650], ['CAPTIONS', 770], ['KEYFRAMES', 890]].map(([s, y]) => text(g, 84, y, s, {font: F.mono, size: 24, weight: 700, color: C.umber, track: .08}));
  const ticks = []; for (let s = 36; s < 46; s += .25) { const m = Math.abs(s - Math.round(s)) < .01; ticks.push({s, n: path(L, `M0 ${m ? 590 : 602}V614`, {stroke: C.rule, sw: 2}), l: m ? text(L, 4, 636, '', {font: F.mono, size: 24, weight: 500, color: C.mute}) : null}); }
  const idx = []; for (let i = w0; i < w1; i++) idx.push(i);
  const blocks = idx.map(i => {
    const wd = Math.max(26, ((we[i] > wt[i] ? Math.min(we[i], wt[i + 1] ?? we[i]) : wt[i] + .15) - wt[i]) * S - 6), key = i === KEY, str = words[i];
    const v = L.append('g'), c = L.append('g'), fits = measure(str, 24, {font: F.mono, weight: 500}) < wd - 12;
    rr(v, 0, 664, wd, 52, 0, 'none', {stroke: C.rule, sw: 2}); if (fits) text(v, 10, 698, str, {font: F.mono, size: 24, weight: 500, color: C.umber});
    const box = rr(c, 0, 784, wd, 52, 0, 'none', {stroke: C.rule, sw: 2}), tx = fits ? text(c, 10, 818, str, {font: F.mono, size: 24, weight: 700, color: C.umber}) : null;
    return {i, wd, v, c, box, tx, key};
  });
  const kfs = []; for (let j = 0; j < 16; j++) kfs.push({s: 38.5 + j * .27 + hash(j, 4) * .12, n: path(L, 'M0-14L14 0L0 14L-14 0Z', {stroke: C.ink, sw: 2}), j});
  const kfLine = path(L, `M0 920H0`, {stroke: C.rule, sw: 2});
  const ph = g.append('g'); rr(ph, -1.5, 586, 3, 424, 0, C.crimson); path(ph, 'M-14 582H14L0 604Z', {fill: C.crimson}); ph.attr('transform', `translate(${PHX} 0)`);
  // preview
  const pv = card(st, g, 60, 1050, 960, 270); text(g, 84, 1096, 'PREVIEW', {font: F.mono, size: 24, weight: 700, color: C.umber, track: .08});
  const big = text(g, 540, 1240, '', {font: F.grot, size: 130, weight: 800, anchor: 'middle'}), pcur = rr(g, 0, 1150, 18, 100, 0, C.crimson);
  const ldl = text(g, 60, 1428, 'KEYWORD LEAD', {font: F.mono, size: 28, weight: 700, color: C.umber, track: .06}), ldv = text(g, 1020, 1440, '', {font: F.mono, size: 64, weight: 700, color: C.crimson, anchor: 'end'}).attr('filter', `url(#${gid})`);
  rr(g, 60, 1458, 960, 10, 0, 'none', {stroke: C.rule, sw: 2}); const lbar = rr(g, 62, 1460, 0, 6, 0, C.crimson);
  const startOf = i => t(i) - (i === KEY ? LEAD : 0);
  const X = (T, s) => PHX + (s - T) * S;
  return {
    seek(T) {
      pop(cd, T, a, {x: 60, y: 570, len: .2}); labs.forEach(n => n.attr('opacity', T >= a + .1 ? 1 : 0));
      ticks.forEach(k => { const x = X(T, k.s); k.n.attr('transform', `translate(${x.toFixed(1)} 0)`); k.l?.attr('x', x + 6).text(k.l && Math.abs(k.s - Math.round(k.s)) < .01 ? k.s.toFixed(0) + 's' : ''); });
      blocks.forEach(o => {
        const xv = X(T, t(o.i)), xc = X(T, startOf(o.i)); o.v.attr('transform', `translate(${xv.toFixed(1)} 0)`); o.c.attr('transform', `translate(${xc.toFixed(1)} 0)`);
        const lit = T >= startOf(o.i), cur = lit && T < we[o.i] + .02, sp = T >= t(o.i) && T < we[o.i];
        o.v.attr('opacity', T >= t(o.i) - 1.6 ? 1 : 1).selectAll('rect').attr('stroke', sp ? C.ink : C.rule);
        const br = o.box.attr('stroke', lit ? (o.key ? C.crimson : C.ink) : C.rule).attr('fill', lit && o.key ? C.crimson : 'none').attr('stroke-width', lit ? 3 : 2);
        o.tx?.attr('fill', lit && o.key ? C.paper : lit ? C.ink : C.umber);
      });
      kfs.forEach(k => { const x = X(T, k.s), on = T >= k.s - .1; k.n.attr('transform', `translate(${x.toFixed(1)} 928)`).attr('stroke', x < PHX ? C.crimson : C.ink).attr('opacity', .9); });
      // preview word: the keyword shows 0.15 s early
      let cur = -1; for (const i of idx) if (T >= startOf(i)) cur = i;
      pop(pv, T, a + .05, {x: 60, y: 1050, len: .2});
      if (cur < 0) { big.text(''); pcur.attr('opacity', 0); }
      else {
        const str = words[cur].replace(/[,.]$/, '').toUpperCase(), sz = Math.min(130, 880 / measure(str, 100, {font: F.grot, weight: 800}) * 100), key = cur === KEY;
        big.text(str).style('font-size', sz + 'px').attr('fill', key ? C.crimson : C.ink).attr('filter', key ? `url(#${gid})` : null);
        const w = measure(str, sz, {font: F.grot, weight: 800}); pcur.attr('x', 540 + w / 2 + 14).attr('y', 1240 - sz * .8).attr('height', sz * .86).attr('opacity', Math.floor(T * 3.4) % 2 ? .2 : .95);
      }
      const lq = T >= startOf(KEY) ? 1 : clamp((T - (startOf(KEY) - 1.6)) / 1.6); ldv.text(T >= startOf(KEY) - 1.0 ? '-0.15 s' : '').attr('opacity', T >= startOf(KEY) - 1 ? 1 : 0); lbar.attr('width', 956 * (T >= startOf(KEY) - 1 ? clamp((T - startOf(KEY) + 1) / 1) : 0));
    },
    metric(T) { return {label: 'lead', value: T >= startOf(KEY) ? '-0.15 s' : `${Math.max(0, Math.round((t(KEY) - T) * 100) / 100).toFixed(2)} s`}; },
  };
}
