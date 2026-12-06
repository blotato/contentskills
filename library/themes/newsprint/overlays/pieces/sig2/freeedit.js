import {C, F, text, rr, circ, path, NIGHT, span, clamp, ease, hash, POP, lerp, TAU, tf, vis, shake, wid, confetti, camKeys, posKeys, pointer, zoneW, mmss} from './_h2.js';
// BEAT 01 "free edit" (0-3.44 s): "Claude can now edit all your videos for free. Here's exactly how I use it."
// A literal video editor: monitor, media bin, a 4-track timeline with a playhead. A pointer named Claude cuts a clip with the playhead (the right half hops up to the next track),
// then drags the whole bin onto the tracks, a FREE / $0 price tag drops and swings on "free", a reticle marks the playhead on "exactly", the title tab reads "how I use it".
// Camera: push in on the cut, pan right along the filling timeline, push in on the FREE tag, pull back and settle.
const WX0 = 20, WX1 = 1700, TY = {v2: 990, v1: 1100, a1: 1210, a2: 1320};
function clipNode(par, w, label, kind, seed) {
  const k = par.append('g');
  if (kind === 'a' || kind === 'm') {
    rr(k, 0, 0, w, 88, 8, kind === 'a' ? C.fog : C.stone, {stroke: C.ink, sw: 3});
    for (let x = 10; x < w - 10; x += 9) { const h = kind === 'a' ? 8 + hash(Math.round(x), seed) * 62 : 12 + 24 * Math.abs(Math.sin(x / 38 + seed)); rr(k, x, 44 - h / 2, 5, h, 2, kind === 'a' ? C.ink : C.crimson); }
    return k;
  }
  rr(k, 0, 0, w, 88, 8, C.card, {stroke: C.ink, sw: 3}); rr(k, 0, 0, w, 34, 8, kind === 'b' ? C.crimson : C.ink); rr(k, 0, 18, w, 16, 0, kind === 'b' ? C.crimson : C.ink);
  text(k, 10, 26, label, {font: F.mono, size: 24, weight: 500, color: '#fff'});
  for (let j = 0; j < Math.floor((w - 14) / 54); j++) rr(k, 8 + j * 54, 42, 46, 40, 4, (j + seed) % 2 ? C.fog : C.stone);
  return k;
}
export function build(ctx) {
  const {st, g, wt} = ctx, root = g.append('g'), Z = zoneW(st, root), tw = s => wt[wid(ctx, s)] - .03;
  const tEdit = tw('edit'), tAll = tw('all'), tFree = tw('for'), tExact = tw('exactly'), tHow = tw('how'), tUse = tw('use');
  const ED = Z.append('g');
  // ---- window, title bar, monitor, bin, tracks
  rr(ED, WX0, 570, WX1 - WX0, 870, 30, NIGHT.bg).attr('filter', st.url('lift'));
  rr(ED, WX0, 570, WX1 - WX0, 52, 30, NIGHT.line); rr(ED, WX0, 596, WX1 - WX0, 26, 0, NIGHT.line);
  [0, 1, 2].forEach(i => circ(ED, 58 + i * 30, 596, 9, i === 0 ? C.crimson : '#4A4A55'));
  const tab = ED.append('g'); rr(tab, 0, -22, 330, 44, 22, C.crimson); text(tab, 165, 8, 'how I use it', {font: F.mono, size: 28, weight: 700, color: '#fff', anchor: 'middle'});
  const MON = ED.append('g').attr('transform', 'translate(60 650)');
  rr(MON, -8, -8, 476, 276, 16, NIGHT.line); rr(MON, 0, 0, 460, 260, 10, C.paper);
  const pics = [0, 1, 2].map(() => MON.append('g'));
  circ(pics[0], 330, 96, 52, C.crimson); path(pics[0], 'M0 260 L0 196 Q110 120 230 196 T460 176 L460 260 Z', {fill: C.ink});
  rr(pics[1], 0, 0, 460, 260, 10, C.ink); circ(pics[1], 130, 130, 84, C.crimson); [0, 1, 2].forEach(i => rr(pics[1], 250, 70 + i * 50, 170 - i * 36, 22, 6, C.paper));
  rr(pics[2], 0, 0, 460, 260, 10, C.stone); circ(pics[2], 230, 100, 42, C.ink); rr(pics[2], 176, 150, 108, 110, 30, C.ink); rr(pics[2], 80, 214, 300, 30, 8, C.crimson);
  rr(MON, 12, 14, 150, 34, 17, C.ink); const tcode = text(MON, 87, 39, '00:00', {font: F.mono, size: 24, weight: 500, color: '#fff', anchor: 'middle'});
  const play = MON.append('g'); circ(play, 230, 130, 46, C.crimson); path(play, 'M218 106 L254 130 L218 154 Z', {fill: '#fff'});
  // media bin: 12 raw clips
  const BIN = ED.append('g'), bins = Array.from({length: 12}, (_, i) => {
    const bx = 580 + (i % 6) * 180, by = 650 + Math.floor(i / 6) * 120, c = BIN.append('g').attr('transform', `translate(${bx} ${by})`), real = c.append('g'), ghost = c.append('g');
    rr(real, 0, 0, 160, 104, 10, NIGHT.bg2, {stroke: NIGHT.line, sw: 3}); path(real, 'M62 22 L96 42 L62 62 Z', {fill: C.crimson}); text(real, 10, 94, 'video ' + String(i + 1).padStart(2, '0'), {font: F.mono, size: 24, weight: 500, color: NIGHT.ink});
    rr(ghost, 0, 0, 160, 104, 10, 'none', {stroke: NIGHT.line, sw: 3}).attr('stroke-dasharray', '10 8');
    return {bx, by, real, ghost};
  });
  // ruler + tracks
  rr(ED, 130, 930, 1560, 44, 0, NIGHT.line);
  for (let x = 140; x < 1690; x += 60) rr(ED, x, x % 240 === 140 ? 950 : 962, 3, x % 240 === 140 ? 22 : 10, 1, NIGHT.dim);
  for (let x = 140, i = 0; x < 1640; x += 240, i++) text(ED, x + 8, 948, `00:${String(i * 2).padStart(2, '0')}`, {font: F.mono, size: 24, color: NIGHT.dim});
  Object.entries(TY).forEach(([k, y], i) => { rr(ED, 130, y, 1560, 100, 0, i % 2 ? NIGHT.bg : NIGHT.bg2); rr(ED, 30, y, 92, 100, 0, NIGHT.line); text(ED, 76, y + 62, k.toUpperCase(), {font: F.mono, size: 28, weight: 700, color: NIGHT.dim, anchor: 'middle'}); });
  // ---- clips that exist from the start: first clip in two halves (cut by the playhead)
  const CL = ED.append('g'), cutX = 340;
  const half1 = clipNode(CL, 200, 'video 01', 'v', 1).attr('transform', `translate(140 ${TY.v1 + 6})`);
  const halfR = CL.append('g'), rBody = clipNode(halfR, 220, 'video 01', 'v', 2); rBody.select('text').attr('opacity', 0); halfR.attr('transform', `translate(${cutX} ${TY.v1 + 6})`);
  // flying clips: [track, x, w, label, kind, bin index, order]
  const plan = [['v1', 340, 260, 'video 02', 'v', 1], ['v2', 600, 180, 'video 07', 'b', 6], ['v1', 600, 280, 'video 03', 'v', 2], ['a1', 140, 680, '', 'a', 10], ['v2', 820, 240, 'video 08', 'b', 7], ['v1', 880, 220, 'video 04', 'v', 3],
    ['v2', 1120, 180, 'video 09', 'b', 8], ['v1', 1100, 280, 'video 05', 'v', 4], ['a1', 820, 800, '', 'a', 11], ['v2', 1360, 200, 'video 10', 'b', 9], ['v1', 1380, 240, 'video 06', 'v', 5]];
  const fly = plan.map(([tr, x, w, label, kind, bi], i) => ({tr, x, w, bi, t0: tAll - .03 + i * .058, n: clipNode(CL, w, label, kind, i + 3), rot: (hash(i, 5) - .5) * 24}));
  const music = clipNode(CL, 1500, '', 'm', 2); const tMusic = tAll + .5;
  // ---- playhead, cut flash
  const PH = ED.append('g'); rr(PH, -2, 962, 4, 470, 2, C.crimson); path(PH, 'M-15 946 H15 V968 L0 986 L-15 968 Z', {fill: C.crimson});
  const flash = rr(ED, cutX - 3, TY.v1 - 4, 6, 108, 3, '#fff'), sparks = confetti(ED, {n: 12, seed: 5, spd: 420, life: .55, colors: [C.crimson, '#fff']});
  const ret = ED.append('g'); circ(ret, 0, 0, 84, 'none', {stroke: C.crimson, sw: 7}); [[-84, 0, -52, 0], [84, 0, 52, 0], [0, -84, 0, -52], [0, 84, 0, 52]].forEach(([a, b, c2, d]) => path(ret, `M${a} ${b} L${c2} ${d}`, {stroke: C.crimson, sw: 7}));
  // ---- price tag
  const PIV = [860, 604], TAG = ED.append('g'), tagIn = TAG.append('g');
  path(tagIn, 'M0 0 L0 64', {stroke: C.ink, sw: 5}); circ(tagIn, 0, 0, 12, C.ink);
  const body = tagIn.append('g').attr('transform', 'translate(0 64)'); rr(body, -200, 0, 400, 280, 28, C.card, {stroke: C.ink, sw: 5}).attr('filter', st.url('lift')); circ(body, 0, 30, 14, C.paper, {stroke: C.ink, sw: 4});
  rr(body, -170, 56, 340, 112, 10, 'none', {stroke: C.crimson, sw: 7}); text(body, 0, 150, 'FREE', {font: F.grot, size: 112, weight: 900, color: C.crimson, anchor: 'middle', track: .03}); text(body, 0, 262, '$0', {font: F.italic, size: 112, color: C.ink, anchor: 'middle'});
  const ring = circ(ED, PIV[0], 800, 10, 'none', {stroke: C.crimson, sw: 9}), conf = confetti(ED, {n: 26, seed: 8, spd: 720, life: 1.15});
  // ---- pointer
  const ptr = pointer(ED, 'Claude'), ptrAt = posKeys([[-.5, 380, 800], [0, 420, 790], [.3, 350, 1000], [.58, 341, 1002], [.8, 650, 780], [1.1, 1150, 1050], [1.45, 1450, 1130], [1.75, 1100, 880], [2.2, 880, 1150], [2.7, 1000, 1170], [3.5, 1050, 1160]]);
  const clickRing = circ(ED, cutX, 1002, 10, 'none', {stroke: C.crimson, sw: 6});
  const phx = T => { const t = clamp(T, 0, 99); return t < .9 ? 130 + 338 * t : 434 + 466 * ease((t - .9) / 2.54); };
  const cam = camKeys([[-1, 0, 0, 1], [.28, 0, 0, 1], [.52, 160, -20, 1.2], [1.0, 160, -20, 1.2], [1.5, -360, 0, 1], [1.62, -380, 0, 1], [1.9, -380, 110, 1.25, -1.2], [2.25, -380, 110, 1.25, 0], [2.7, -40, -30, .96], [3.3, 0, 0, 1]]);
  return {
    cam,
    seek(T) {
      const q0 = span(T, -.4, .34), e0 = POP(q0); ED.attr('transform', `translate(0 30) translate(540 1020) scale(${(.9 + .1 * e0).toFixed(4)}) translate(-540 -1020)`).attr('opacity', clamp(q0 * 6).toFixed(3));
      const px = phx(T); PH.attr('transform', `translate(${px.toFixed(1)} 0)`);
      const seg = Math.floor(Math.max(0, px - 140) / 330) % 3; pics.forEach((p, i) => vis(p, i === seg ? 1 : 0)); tcode.text(mmss((px - 130) / 80));
      const pq = span(T, tUse - .03, .3); play.attr('transform', `translate(230 130) scale(${(.2 + .8 * POP(pq)).toFixed(3)}) translate(-230 -130)`).attr('opacity', pq > 0 && T < tUse + 1 ? 1 : 0);
      // cut
      const cu = T - tEdit, hop = span(T, tEdit + .06, .4), he = POP(hop);
      tf(halfR, cutX + (cu > 0 ? 14 * Math.exp(-cu * 8) : 0), lerp(TY.v1 + 6, TY.v2 + 6, he) - Math.sin(clamp(hop) * Math.PI) * 50, 1, 1, cu > 0 ? 3 * Math.exp(-cu * 5) * Math.sin(cu * 14) : 0); rBody.select('text').attr('opacity', cu > 0 ? 1 : 0);
      tf(half1, 140 - (cu > 0 ? 8 * Math.exp(-cu * 8) : 0), TY.v1 + 6);
      flash.attr('opacity', cu > 0 ? Math.exp(-cu * 12).toFixed(3) : 0); sparks.seek(T, tEdit, cutX, TY.v1 + 50);
      const cr = span(T, tEdit, .4); clickRing.attr('r', 14 + 80 * ease(cr)).attr('opacity', cr > 0 && cr < 1 ? (.8 * (1 - cr)).toFixed(3) : 0);
      // bin -> timeline
      fly.forEach(f => {
        const u = span(T, f.t0, .36), b = bins[f.bi], ty = TY[f.tr] + 6;
        if (u <= 0) { vis(f.n, 0); b.ghost.attr('opacity', 0); b.real.attr('opacity', 1); return; }
        const e = ease(u), P = POP(u), arc = Math.sin(clamp(u) * Math.PI) * 70;
        tf(f.n, lerp(b.bx, f.x, e), lerp(b.by, ty, e) - arc, lerp(160 / f.w, 1, P), lerp(104 / 88, 1, P), (1 - P) * f.rot); vis(f.n, clamp(u * 8)); b.real.attr('opacity', 0); b.ghost.attr('opacity', 1);
      });
      bins[0].real.attr('opacity', 1);
      const mq = span(T, tMusic, .36); tf(music, 140, TY.a2 + 6, POP(mq) * .0 + clamp(mq * 1.5), 1); vis(music, clamp(mq * 8));
      // FREE tag
      const fq = span(T, tFree, .32), fe = POP(fq), dt = Math.max(0, T - tFree - .1), [sx, sy] = shake(T, tFree + .08, 6, .35);
      tf(TAG, PIV[0] + sx, PIV[1] + (1 - fe) * -420 + sy, 1, 1, T > tFree ? 14 * Math.exp(-2.6 * dt) * Math.cos(dt * 9) + 2 * Math.sin(T * 2) : 0); vis(TAG, clamp(fq * 8));
      const rq = span(T, tFree + .05, .5); ring.attr('r', 60 + 520 * ease(rq)).attr('opacity', rq > 0 && rq < 1 ? (.6 * (1 - rq)).toFixed(3) : 0); conf.seek(T, tFree + .05, PIV[0], 820);
      // reticle on "exactly"
      const eq = span(T, tExact, .3); tf(ret, px, 1150, .3 + .7 * POP(eq) + .04 * Math.sin(T * 8), .3 + .7 * POP(eq) + .04 * Math.sin(T * 8), (1 - POP(eq)) * 90 + T * 20); vis(ret, clamp(eq * 6));
      // title tab
      const hq = span(T, tHow, .3), he2 = POP(hq); tf(tab, 190 + (1 - he2) * 60, 596, .3 + .7 * he2, .3 + .7 * he2, 0); vis(tab, clamp(hq * 6));
      // pointer
      const [cx, cy] = ptrAt(T), pe = POP(span(T, -.5, .3)); tf(ptr, cx + Math.sin(T * 7) * 3, cy + Math.cos(T * 6) * 3, .3 + .7 * pe, .3 + .7 * pe, -6 * Math.sin(T * 3)); vis(ptr, clamp(pe * 4));
    },
    metric(T) { return T >= tFree ? {label: 'cost', value: '$0', hot: true} : {label: 'clips edited', value: String(Math.round(11 * ease(span(T, tEdit, tFree - tEdit))))}; },
  };
}
