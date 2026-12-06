import {C, F, text, rr, circ, path, draw, clamp, ease, hash, lerp, TAU, NIGHT, measure, POP, span} from '../_sig.js';
import {drawOn, put, fall, flip, tf, vis, outQ} from './_fx4.js';
// Beat 'captions' (38.8-42.3 s) v4. Concepts: (1) word tiles tumble in and stack (Word-timed on a clock, 'kinetic' with bouncing letters, 'captions' in a crimson pill) beside a ticking stopwatch;
// (2) the stack is thrown off, a crimson KEYWORD tile slams in over a caption timeline whose chips drop in a beat ahead of a sweeping playhead;
// (3) the keyword tile FLIPS to a red italic 'beat', a 'said.' bubble whips in late with an 'a beat before' tag, and a waveform draws across to hand off to the audio chain.
const hop = (dt, amp = 1) => dt <= 0 ? 0 : amp * Math.exp(-6.5 * dt) * Math.abs(Math.sin(dt * 15));
export function build(ctx) {
  const {st, g, a, b, wt, w0, words} = ctx, N = 12, W = i => wt[w0 + i] ?? a + i * .3, E = i => Math.max(a + .02, W(i) - .03);
  const T_OUT = E(3) - .17, T_KW = E(5), T_LAND = E(6), T_FLIP = E(8), T_TAG = E(9), T_SAID = E(11);
  const gs = (parent, ...a2) => parent.append('g');
  // ---------- (1) tiles
  const tiles = [
    {o: g.append('g'), x: 420, y: 705, r: -5, t: E(0), dx: -1300, dy: 50, rot: -70},
    {o: g.append('g'), x: 640, y: 865, r: 4, t: E(1), dx: 1300, dy: -40, rot: 80},
    {o: g.append('g'), x: 450, y: 1020, r: -3, t: E(2), dx: 1200, dy: 260, rot: 60},
  ].map(d => ({...d, n: d.o.append('g')}));
  { const n = tiles[0].n; rr(n, -330, -75, 660, 150, 26, C.card).attr('filter', st.url('lift')); circ(n, -270, 0, 36, 'none', {stroke: C.ink, sw: 6}); tiles[0].clock = path(n, 'M-270 0 L-270 -24', {stroke: C.crimson, sw: 6}); text(n, -212, 30, 'Word-timed', {font: F.grot, size: 84, weight: 800}); }
  { const n = tiles[1].n; rr(n, -255, -75, 510, 150, 26, C.ink).attr('filter', st.url('lift')); const S = 100, tw = measure('kinetic', S, {font: F.grot, weight: 800}); let x = -tw / 2; tiles[1].L = [...'kinetic'].map(ch => { const c = text(n, x, 34, ch, {font: F.grot, size: S, weight: 800, color: C.card}); x += measure(ch, S, {font: F.grot, weight: 800}); return c; }); }
  { const n = tiles[2].n; rr(n, -290, -75, 580, 150, 75, C.crimson).attr('filter', st.url('lift')); text(n, 0, 30, 'captions', {font: F.grot, size: 88, weight: 800, color: C.card, anchor: 'middle'}); }
  // ---------- (2) timeline plate + chips + playhead
  const plate = g.append('g'); rr(plate, -480, -160, 960, 320, 30, C.card).attr('filter', st.url('lift')); text(plate, -444, -122, '// caption timeline', {font: F.mono, size: 26, color: C.mute});
  const CS = 38, ROWS = [[3, 4, 5, 6, 7], [8, 9, 10, 11]], RY = [1204, 1318], cx = {}, ry = {}, cw = {};
  ROWS.forEach((row, r) => { const ws = row.map(i => measure(words[w0 + i], CS, {font: F.grot, weight: 700}) + 46), tot = ws.reduce((s, v) => s + v, 0) + 20 * (row.length - 1); let x = 540 - tot / 2; row.forEach((i, k) => { cw[i] = ws[k]; cx[i] = x + ws[k] / 2; ry[i] = RY[r]; x += ws[k] + 20; }); });
  const chipsG = g.append('g'), chips = [3, 4, 5, 6, 7, 8, 9, 10, 11].map(i => { const n = chipsG.append('g'), key = i === 5 || i === 8; rr(n, -cw[i] / 2, -36, cw[i], 72, 20, key ? C.crimson : C.stone, key ? {} : {stroke: C.rule, sw: 2}); text(n, 0, 14, words[w0 + i], {font: F.grot, size: CS, weight: 700, anchor: 'middle', color: key ? C.card : C.ink}); return {n, i}; });
  const ph = chipsG.append('g'); rr(ph, -4, -52, 8, 104, 4, C.crimson); path(ph, 'M-16 -52 L16 -52 L0 -30 Z', {fill: C.crimson});
  const phX = tv => { if (tv < W(3)) return [cx[3] - cw[3] / 2 - 30, ry[3]]; for (let s = 3; s < 11; s++) if (tv < W(s + 1)) { const f = clamp((tv - W(s)) / (W(s + 1) - W(s))); return ry[s] === ry[s + 1] ? [lerp(cx[s], cx[s + 1], f), ry[s]] : [lerp(cx[s], cx[s] + cw[s] / 2 + 14, f), ry[s]]; } return [Math.min(cx[11] + cw[11] / 2 + 14, cx[11] + (tv - W(11)) * 160), ry[11]]; };
  // ---------- keyword tile (flips to beat)
  const kw = g.append('g'), fr = kw.append('g'), bk = kw.append('g');
  rr(fr, -350, -112, 700, 224, 30, C.crimson).attr('filter', st.url('lift')); text(fr, 0, 48, 'keyword', {font: F.grot, size: 140, weight: 800, color: C.card, anchor: 'middle'});
  rr(bk, -350, -112, 700, 224, 30, C.ink).attr('filter', st.url('lift')); text(bk, 0, 62, 'beat', {font: F.italic, size: 210, color: C.crimson, anchor: 'middle'});
  const arr = path(g, 'M540 880 Q470 960 ' + (cx[5]) + ' 1150', {stroke: C.crimson, sw: 9}), arrH = path(g, `M${cx[5] - 28} 1112 L${cx[5]} 1152 L${cx[5] + 28} 1112`, {stroke: C.crimson, sw: 9});
  // ---------- (3) bubble, tag, wave
  const ell = path(g, 'M170 760 C170 640 910 640 910 760 C910 880 170 880 170 760', {stroke: C.crimson, sw: 8});
  const bub = g.append('g'); rr(bub, -170, -52, 340, 104, 52, C.ink).attr('filter', st.url('lift')); text(bub, 0, 24, 'said.', {font: F.grot, size: 72, weight: 800, color: C.card, anchor: 'middle'});
  const tag = g.append('g'), tw = measure('a beat before', 40, {font: F.grot, weight: 800}) + 44; rr(tag, -tw / 2, -34, tw, 68, 34, C.crimson); text(tag, 0, 14, 'a beat before', {font: F.grot, size: 40, weight: 800, color: C.card, anchor: 'middle'});
  const leave = (o, T, t0, dx, dy, rot, len = .3) => { const u = clamp((T - t0) / len), v = u * u * u; o.attr('transform', `translate(${(dx * v).toFixed(1)} ${(dy * v).toFixed(1)}) rotate(${(rot * v).toFixed(1)})`).attr('opacity', T < t0 || u < 1 ? 1 : 0); };
  const nSaid = T => words.slice(w0, w0 + N).reduce((s, _, i) => s + (E(i) <= T ? 1 : 0), 0);
  return {
    seek(T) {
      // (1)
      tiles.forEach((d, i) => { fall(d.n, T, d.t, {x0: d.x + (i - 1) * 60, y0: 520, x1: d.x, y1: d.y, rot0: (i - 1) * 140 - 40, rot1: d.r, len: .38, hop: 40, ph: i * 2}); leave(d.o, T, T_OUT + i * .04, d.dx, d.dy, d.rot, .26); });
      tiles[0].clock.attr('transform', `rotate(${((T * 420) % 360).toFixed(1)} -270 0)`);
      tiles[1].L.forEach((c, k) => { const t = T - tiles[1].t - .25 - k * .05; c.attr('transform', `translate(0 ${(-hop(t, 26) - (T > tiles[1].t + .4 ? Math.sin(T * 6 + k * 1.1) * 9 : 0)).toFixed(1)})`); });
      // (2)
      put(plate, T, T_OUT + .17, {x: 540, y: 1250, fy: 320, from: .92, len: .34, amp: 7, irot: 0, out: {t: T_FLIP - .02, dy: 600, rot: 6, len: .3}});
      leave(chipsG, T, T_FLIP - .02, 0, 600, 6);
      chips.forEach(c => { const t0 = E(c.i); fall(c.n, T, t0, {x0: cx[c.i] + (hash(c.i, 3) - .5) * 160, y0: 930, x1: cx[c.i], y1: ry[c.i], rot0: (hash(c.i, 4) - .5) * 160, rot1: (hash(c.i, 5) - .5) * 5, len: .42, hop: 26, ph: c.i, wob: 2.6}); });
      { const tv = T - .35, [px, py] = phX(tv); tf(ph, px, py, 1, 1, 0); vis(ph, T < T_OUT + .1 ? 0 : 1); }
      put(kw, T, T_KW, {x: 540, y: 760 - hop(T - T_LAND, 110), fy: -420, from: .6, rot: -2, frot: -12, len: .32, amp: 9, irot: 2.6});
      drawOn(arr, (T - T_LAND) / .3); drawOn(arrH, (T - T_LAND - .2) / .15); if (T >= T_FLIP) { arr.attr('opacity', 0); arrH.attr('opacity', 0); }
      // (3)
      drawOn(ell, (T - T_TAG) / .35);
      flip(fr, bk, T, T_FLIP, {x: 0, y: 0, len: .36});
      put(bub, T, T_SAID, {x: 540, y: 1040, fx: 900, from: .7, rot: -2, len: .3, amp: 9, irot: 2.6});
      put(tag, T, T_TAG, {x: 800, y: 955, fy: -200, from: .4, rot: 5, frot: 30, len: .3, amp: 8, irot: 3});
    },
    metric(T) { return {label: 'words timed', value: `${Math.min(N, nSaid(T))}/${N}`}; },
  };
}
