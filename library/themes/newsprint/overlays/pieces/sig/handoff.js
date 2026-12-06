import {C, F, text, rr, circ, path, pop, stamp, stampSet, xf, NIGHT, span, clamp, ease, glide, smooth, hash, draw, TAU, POP} from '../_sig.js';
// BEAT 02 "the hand-off" (3.9-6.4 s), v4 re-author: "and I'm about to give you the exact system"
// concept 1: the black box (arrives from the account beat) spins up a sunburst, two red straps slap across it ("about", "to")
// concept 2: on "give" the straps snap off, the lid flips open and FILES erupt and rain down into a pile; FOR YOU tag swings on "you"; crosshair rings lock on at "exact"
// concept 3: SYSTEM stamp slams on the word with a red burst; then a white calendar sheet whips in over the box (hand-off to the months beat)
const idx = (c, s, from = c.w0) => { for (let i = from; i < c.w1; i++) if (c.words[i].toLowerCase().startsWith(s)) return i; return c.w0; };
const slide = (n, T, t0, {x, y, dx = -760, dy = 0, rot = 0, s = 1, len = .34, tilt = -9}) => { const q = span(T, t0, len), e = POP(q); xf(n, x + (1 - e) * dx, y + (1 - e) * dy, s * (.7 + .3 * e), rot + (1 - e) * tilt).attr('opacity', clamp(q * 8)); return q; };
const FILES = ['hook.md', 'pace.py', 'spring.js', 'rules.md', 'audio.py', 'whip.js', 'zoom.py', 'beats.md'];
export function build(ctx) {
  const {st, g, a, b, wt} = ctx, n = g.append('g'), CX = 540, CY = 1040, tw = s => wt[idx(ctx, s)] - .03, tm = s => wt[idx(ctx, s)];
  const tAbout = tw('about'), tTo = tw('to'), tGive = tw('give'), tYou = tw('you'), tExact = tw('exact'), tSys = tm('system');
  const HCID = st.uid('ho4');
  n.append('defs').append('clipPath').attr('id', HCID).append('rect').attr('x', 60).attr('y', 560).attr('width', 960).attr('height', 920);
  const clip = n.append('g').attr('clip-path', `url(#${HCID})`);
  // ---- sunburst (grey, always turning) and the red burst for the stamp
  const RN = 16, rays = clip.append('g'), hot = clip.append('g'), mk = (par, fill) => Array.from({length: RN}, (_, i) => { const a0 = i / RN * TAU, a1 = a0 + TAU / RN * .5; return path(par, `M0 0L${Math.cos(a0) * 1500} ${Math.sin(a0) * 1500}L${Math.cos(a1) * 1500} ${Math.sin(a1) * 1500}Z`, {fill}); });
  const wedge = mk(rays, C.fog), red = mk(hot, C.crimson);
  // ---- file chips raining down (behind the box)
  const FL = clip.append('g'), chips = Array.from({length: 36}, (_, i) => { const c = FL.append('g'); rr(c, -85, -28, 170, 56, 12, '#fff', {stroke: C.ink, sw: 3}).attr('filter', st.url('lift')); rr(c, -85, -28, 22, 56, 12, i % 3 === 0 ? C.crimson : C.ink); text(c, 12, 9, FILES[i % 8], {font: F.mono, size: 26, weight: 700, anchor: 'middle'}); return {c, x0: CX + (hash(i, 1) - .5) * 360, x1: 100 + hash(i, 2) * 840, y1: 1385 + hash(i, 3) * 55 - (i % 5) * 6, H: 360 + hash(i, 4) * 330, rot: (hash(i, 5) - .5) * 60, t: tGive + .02 + i * .045}; });
  // ---- the box (lid hinged on the left)
  const Bx = clip.append('g'), body = Bx.append('g'); rr(body, -320, -170, 640, 340, 34, NIGHT.bg).attr('filter', st.url('lift')); rr(body, -320, -170, 640, 340, 34, 'none', {stroke: '#3A3A42', sw: 3}); rr(body, -250, 100, 500, 24, 8, '#26262c');
  [0, 1, 2].forEach(i => rr(body, -280, -110 + i * 44, 360 - i * 90, 16, 8, '#34343C'));
  const dial = body.append('g').attr('transform', 'translate(200 0)'); circ(dial, 0, 0, 62, '#1d1d22', {stroke: '#4a4a52', sw: 4}); const nd = dial.append('g'); path(nd, 'M0 0L0 -48', {stroke: C.crimson, sw: 7}); circ(nd, 0, 0, 9, '#fff');
  const lidH = Bx.append('g').attr('transform', 'translate(-330 -170)'), lid = lidH.append('g'); rr(lid, 0, -50, 600, 66, 20, NIGHT.bg2, {stroke: '#3A3A42', sw: 3}).attr('filter', st.url('lift')); rr(lid, 20, -86, 140, 52, 14, C.crimson);
  // ---- straps
  const straps = [0, 1].map(i => { const t = clip.append('g'); rr(t, -400, -34, 800, 68, 4, C.crimson).attr('filter', st.url('lift')); [-300, -100, 100, 300].forEach(x => rr(t, x - 40, -6, 80, 12, 6, '#fff', {op: .9})); return t; });
  // ---- tag on a string
  const tag = clip.append('g'), tg = tag.append('g'); path(tg, 'M0 0L-8 -60', {stroke: C.ink, sw: 4}); path(tg, 'M-72 26L0 0L78 26L78 214L-72 214Z', {fill: '#fff', stroke: C.ink, sw: 5}).attr('filter', st.url('lift')); circ(tg, 3, 30, 10, C.paper, {stroke: C.ink, sw: 4});
  text(tg, 3, 100, 'FOR', {font: F.mono, size: 30, weight: 700, anchor: 'middle', track: .1}); text(tg, 3, 176, 'YOU', {font: F.grot, size: 72, weight: 900, anchor: 'middle', color: C.crimson});
  // ---- crosshair lock-on
  const X = clip.append('g'), rings = [0, 1, 2].map(i => circ(X, 0, 0, 100, 'none', {stroke: C.crimson, sw: 6 - i})), ticks = [0, 1, 2, 3].map(i => path(X, `M${Math.cos(i * TAU / 4) * 330} ${Math.sin(i * TAU / 4) * 330}L${Math.cos(i * TAU / 4) * 440} ${Math.sin(i * TAU / 4) * 440}`, {stroke: C.crimson, sw: 8}));
  const ex = clip.append('g'); rr(ex, -90, -30, 180, 60, 30, C.crimson); text(ex, 0, 10, 'EXACT', {font: F.grot, size: 30, weight: 900, color: '#fff', anchor: 'middle', track: .06});
  // ---- stamp + hand-off sheet
    const stp = stamp(clip, 'SYSTEM', {size: 150}); rr(stp, -330, -112, 660, 224, 12, '#fff', {op: .92}).lower();
  return {
    seek(T) {
      const rq = span(T, a - .05, .5), spin = T * 14;
      wedge.forEach(w => w.attr('transform', `translate(${CX} ${CY}) rotate(${spin.toFixed(2)}) scale(${(.2 + .8 * POP(rq)).toFixed(4)})`).attr('opacity', (clamp(rq * 4) * .85).toFixed(3)));
      const hq = span(T, tSys, .55);
      red.forEach(w => w.attr('transform', `translate(${CX} ${CY}) rotate(${(-spin * 1.6).toFixed(2)}) scale(${(.1 + .9 * glide(hq)).toFixed(4)})`).attr('opacity', hq > 0 && hq < 1 ? (.85 * (1 - hq)).toFixed(3) : 0));
      // box: wobbles, hops on 'give', shakes on 'system'
      const hop = T < tGive ? 0 : 60 * Math.exp(-7 * (T - tGive)) * Math.abs(Math.sin((T - tGive) * 13)), shk = T < tSys ? 0 : Math.sin((T - tSys) * 60) * 14 * Math.exp(-6 * (T - tSys));
      xf(Bx, CX + shk, CY - hop + Math.sin(T * 2.3) * 7, 1, Math.sin(T * 1.7) * 2.2 + shk * .1).attr('opacity', T >= a - .12 ? 1 : 0);
      nd.attr('transform', `rotate(${(-120 + 80 * Math.sin(T * 2) + T * 40).toFixed(1)})`);
      const lq = span(T, tGive, .4); lid.attr('transform', `rotate(${(-28 * POP(lq)).toFixed(2)})`);
      // straps slap on 'about' and 'to', snap off on 'give'
      straps.forEach((s, i) => { const t0 = i ? tTo : tAbout, q = span(T, t0, .2), k = 1 + (1 - POP(q)) * .9, off = span(T, tGive, .55); xf(s, CX + off * (i ? 900 : -900) + shk, CY - 10 + i * 0 - off * 300 + Math.sin(T * 2.3) * 7, k, (i ? 90 : 0) + (i ? 0 : -3) + off * (i ? 400 : -300)).attr('opacity', (clamp(q * 4) * (1 - clamp(off * 1.6))).toFixed(3)); });
      // files rain
      chips.forEach(({c, x0, x1, y1, H, rot, t}) => { const q = span(T, t, .9), y0 = CY - 190, e = POP(span(T, t, .2)); xf(c, x0 + (x1 - x0) * ease(q * 1.05), y0 + (y1 - y0) * q * q - H * 4 * q * (1 - q), .2 + .8 * e, rot * q + (1 - q) * 420).attr('opacity', q > 0 ? 1 : 0); });
      // tag swings
      const sw = Math.sin((T - tYou) * 7) * 22 * Math.exp(-1.3 * Math.max(0, T - tYou)) + Math.sin(T * 3) * 3;
      pop(tag, T, tYou, {x: CX + 270, y: CY - 220, len: .4, from: .3, rot: 12, dy: -60}); tg.attr('transform', `rotate(${sw.toFixed(2)})`);
      // crosshair on 'exact'
      const xq = span(T, tExact, .38), xe = POP(xq);
      xf(X, CX, CY - hop, 1, T * 20).attr('opacity', clamp(xq * 4) * (1 - span(T, tSys, .3))); rings.forEach((r, i) => r.attr('r', (190 + i * 70) * (2.4 - 1.4 * xe)));
      ticks.forEach(t => t.attr('opacity', xq > 0 ? 1 : 0)); slide(ex, T, tExact, {x: CX - 250, y: CY - 260, dx: -400, dy: -60, rot: -5, len: .34}); if (T >= tSys) ex.attr('opacity', (1 - span(T, tSys, .2)).toFixed(3));
      stampSet(stp, T, tSys, CX - 260 * ease(span(T, b - .2, .25)) * 0, CY + 30, -7, 1);
    },
    metric(T) { return {label: 'files', value: String(Math.round(221 * smooth(span(T, tGive, 1.9))))}; },
  };
}
