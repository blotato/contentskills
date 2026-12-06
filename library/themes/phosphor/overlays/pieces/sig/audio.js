import {C, F, text, rr, path, circ, pop, draw, stamp, card, span, clamp, ease, smooth, hash, measure, lerp} from '../_sig.js';
// BEAT 12 audio: "A multi-step audio chain on top of ElevenLabs, mastered for Instagram." Signal-chain nodes (cut > speed > loudness > peak) light in turn while a noisy waveform cleans up; ElevenLabs base bar; LUFS arc gauge to -14; [ READY ].
const tp = (s, q) => s.slice(0, Math.round(s.length * clamp(q)));
const NODES = ['CUT', 'SPEED', 'LOUDNESS', 'PEAK'], NX = [60, 313, 566, 819], NW = 201;
const GCX = 300, GCY = 1400, GR = 210;
const ang = lu => Math.PI * (1 - (lu + 30) / 24);              // -30 LUFS at the left, -6 at the right
const gp = (lu, r) => [GCX + r * Math.cos(ang(lu)), GCY - r * Math.sin(ang(lu))];
export function build(ctx) {
  const {st, g, a, b, wt} = ctx, t = i => wt[i], gid = `${st.id}-${ctx.beat.id}-glow`;
  const fl = st.defs.append('filter').attr('id', gid).attr('x', '-30%').attr('y', '-40%').attr('width', '160%').attr('height', '180%');
  fl.append('feDropShadow').attr('dx', 0).attr('dy', 0).attr('stdDeviation', 9).attr('flood-color', C.crimson).attr('flood-opacity', .75);
  const lit = [t(139), t(139) + .3, t(140) + .12, t(141)];
  // chain
  const nodes = NODES.map((s, i) => {
    const n = g.append('g'), box = rr(n, 0, 0, NW, 100, 0, C.card, {stroke: C.rule, sw: 3});
    path(n, 'M0 20V0H20M181 0H201V20M201 80V100H181M20 100H0V80', {stroke: C.crimson, sw: 3});
    const tx = text(n, NW / 2, 66, s, {font: F.mono, size: 30, weight: 700, anchor: 'middle', color: C.umber}), no = text(n, 12, -10, `0${i + 1}`, {font: F.mono, size: 24, weight: 700, color: C.mute});
    return {n, box, tx, no, t0: lit[i]};
  });
  const links = [0, 1, 2].map(i => path(g, `M${NX[i] + NW} 640H${NX[i + 1]}`, {stroke: C.crimson, sw: 4}));
  const heads = [0, 1, 2].map(i => path(g, `M${NX[i + 1] - 14} 628L${NX[i + 1]} 640L${NX[i + 1] - 14} 652`, {stroke: C.crimson, sw: 4}));
  // ElevenLabs base
  const base = g.append('g'); rr(base, 60, 756, 960, 70, 0, 'none', {stroke: C.ink, sw: 3}); const bt = text(base, 90, 803, '', {font: F.mono, size: 30, weight: 700, color: C.ink, track: .06});
  const basePort = [0, 1, 2, 3].map(i => path(g, `M${NX[i] + NW / 2} 740V756`, {stroke: C.rule, sw: 3}));
  // waveform
  const N = 60, bars = []; text(g, 60, 872, 'OUT', {font: F.mono, size: 24, weight: 700, color: C.umber, track: .08});
  for (let i = 0; i < N; i++) bars.push(rr(g, 60 + i * 16, 0, 12, 0, 0, C.ink));
  const env = i => .35 + .5 * Math.abs(Math.sin(i * .37) * Math.cos(i * .13 + 1)) + .12 * hash(i, 9);
  const sweep = rr(g, 0, 880, 3, 170, 0, C.crimson);
  // gauge
  const mast = text(g, 60, 1112, '', {font: F.mono, size: 26, weight: 700, color: C.umber, track: .05});
  const arcD = (() => { let d = ''; for (let k = 0; k <= 40; k++) { const [x, y] = gp(-30 + 24 * k / 40, GR); d += (k ? 'L' : 'M') + x.toFixed(1) + ' ' + y.toFixed(1); } return d; })();
  const arc0 = path(g, arcD, {stroke: C.rule, sw: 8}), arc = path(g, arcD, {stroke: C.crimson, sw: 8});
  const tk = []; for (let lu = -30; lu <= -6; lu += 4) { const [x1, y1] = gp(lu, GR + 10), [x2, y2] = gp(lu, GR + 34); tk.push(path(g, `M${x1.toFixed(1)} ${y1.toFixed(1)}L${x2.toFixed(1)} ${y2.toFixed(1)}`, {stroke: lu === -14 ? C.crimson : C.umber, sw: lu === -14 ? 5 : 3})); }
  const needle = path(g, 'M0 0L0 0', {stroke: C.ink, sw: 5}), hub = circ(g, GCX, GCY, 12, C.ink);
  const lufs = text(g, 1020, 1290, '-30', {font: F.grot, size: 200, weight: 800, anchor: 'end', color: C.crimson}).attr('filter', `url(#${gid})`);
  text(g, 1020, 1336, 'LUFS', {font: F.mono, size: 34, weight: 700, color: C.umber, anchor: 'end', track: .06});
  const ready = stamp(g, 'READY', {size: 40});
  const ig = text(g, 1020, 1462, '', {font: F.mono, size: 26, weight: 700, color: C.ink, anchor: 'end'});
  const lvl = T => lerp(-30, -14, ease(span(T, t(146), .7)));
  const clean = T => clamp((T - lit[0]) / (lit[3] + .3 - lit[0]));
  return {
    seek(T) {
      nodes.forEach((o, i) => {
        pop(o.n, T, a + i * .06, {x: NX[i], y: 590, len: .2}); const on = T >= o.t0, fl2 = on && T < o.t0 + .25 && Math.floor((T - o.t0) * 16) % 2 === 0;
        o.tx.attr('fill', on ? C.crimson : C.umber); o.box.attr('stroke', on ? C.crimson : C.rule).attr('stroke-width', on ? 4 : 3); o.no.attr('fill', on ? C.crimson : C.mute);
      });
      links.forEach((l, i) => { draw(l, span(T, lit[i] + .1, .22)); heads[i].attr('opacity', T >= lit[i] + .3 ? 1 : 0); });
      bt.text(tp('ELEVENLABS  VOICE', span(T, t(142), t(145) - t(142)))); base.attr('opacity', T >= t(142) ? 1 : 0);
      basePort.forEach((p, i) => draw(p, span(T, t(142) + .04 * i, .2)));
      const cq = clean(T), tt = Math.floor(T * 9);
      bars.forEach((r, i) => { const noise = (hash(i, tt) - .5) * 2 * (1 - cq) * .9, h = Math.max(4, 82 * Math.min(1, Math.max(.05, env(i) * (T >= a + .1 ? 1 : 0) + noise)) * (cq > .98 ? 1 : 1)); r.attr('y', 960 - h).attr('height', h * 2 - 0).attr('fill', cq > .55 ? C.ink : C.umber).attr('opacity', T >= a + .05 ? 1 : 0); });
      sweep.attr('x', 60 + (((T - a) * 1.3) % 1) * 956).attr('opacity', .6);
      mast.text(tp('MASTERED FOR INSTAGRAM', span(T, t(146), .8)));
      draw(arc0, span(T, a + .1, .5)); draw(arc, ease(span(T, t(146), .7)) * (16 / 24));
      tk.forEach((k, i) => k.attr('opacity', T >= a + .15 + i * .04 ? 1 : 0));
      const lu = lvl(T), [nx, ny] = gp(lu, GR - 30); needle.attr('d', `M${GCX} ${GCY}L${nx.toFixed(1)} ${ny.toFixed(1)}`).attr('opacity', T >= t(146) - .05 ? 1 : .25);
      hub.attr('opacity', 1); lufs.text(Math.round(lu).toString().replace('-0', '0'));
      ig.text(tp('INSTAGRAM', span(T, t(148) - .3, .3)));
      pop(ready, T, t(148) + .12, {x: 810, y: 1400, len: .3});
    },
    metric(T) { return T < lit[3] + .3 ? {label: 'stage', value: NODES[Math.max(0, lit.filter(x => T >= x).length - 1)]} : {label: 'lufs', value: lvl(T).toFixed(1)}; },
  };
}
