import {C, F, text, rr, circ, path, draw, xf, span, clamp, ease, POP, hash, lerp, TAU, NIGHT, card, stamp, show, toss, life, shake, person, slam} from './_b4.js';

// BEAT 'market' (18.2-25.0), re-authored v4. THREE CONCEPTS:
//  1. an arena card of 60 seats FILLS with red people (counter SEATS LEFT ticks to 0), FULL stamp slams + shakes, then extra people rain onto and past the card and pile up below it
//  2. on "when it does" the whole card (and its pile) is torn away; a queue of people whips in: the first three are RED ("the ones who started first", red ring + FIRST chip) and a stream of tiny grey
//     heads pours into them ("already have the audience")
//  3. on "First come" the queue is swept off; a ticket machine pops in and spits out FIRST / COME / SERVED tickets that tumble and pile up the bottom; a big ticket flips, SERVED stamp slams.
const COLS = 10, ROWS = 6, NS = COLS * ROWS;
export function build(ctx) {
  const {st, g, a, wt} = ctx, W = i => wt[i];
  const T_FULL = W(63), T_TEAR = W(65) - .03, T_Q = T_TEAR + .05, T_STREAM = W(69) - .03, T_RING = W(71) - .03, T_FIRST = W(72) - .03, T_AUD = W(76) - .03, T_C3 = W(77) - .03, T_BIG = W(79) - .03, T_FLIP = T_BIG + .15;

  // ---------- concept 1: arena card
  const c1 = g.append('g'), c1i = c1.append('g');
  card(st, c1i, 100, 590, 880, 540, {r: 30});
  text(c1i, 136, 640, '// the AI-reels market', {font: F.mono, size: 26, weight: 500, color: C.mute});
  const left = text(c1i, 944, 648, '60', {font: F.grot, size: 76, weight: 900, color: C.crimson, anchor: 'end'}); text(c1i, 944, 684, 'seats left', {font: F.mono, size: 24, color: C.mute, anchor: 'end'});
  const order = Array.from({length: NS}, (_, i) => i).sort((p, q) => hash(p, 11) - hash(q, 11)), rank = []; order.forEach((s, r) => rank[s] = r);
  const seats = [];
  for (let i = 0; i < NS; i++) {
    const c = i % COLS, r = (i / COLS) | 0, x = 180 + c * 80 + (r % 2 ? 0 : 0), y = 760 + r * 62;
    rr(c1i, x - 26, y - 22, 52, 44, 11, C.fog); const n = c1i.append('g'); person(n, {r: 15, fill: i % 7 === 3 ? C.ink : C.crimson, face: false});
    seats.push({n, x, y, ts: a + .03 + rank[i] * .017});
  }
  const heads = [];
  for (let i = 0; i < 30; i++) { const n = c1.append('g'), h = k => hash(i, k + 30); person(n, {r: 26, fill: i % 3 ? C.crimson : C.ink, face: false});
    heads.push({n, t0: T_FULL - .08 + i * .028, sx: 130 + h(1) * 800, sy: 560, lx: 90 + h(2) * 860, ly: 1300 + h(3) * 140, spin: (h(4) - .5) * 700, rot1: (h(5) - .5) * 50, ph: h(6) * TAU}); }
  const full = stamp(c1, 'FULL', {size: 170});

  // ---------- concept 2: the queue + audience stream
  const q = g.append('g'), qi = q.append('g'), figs = [];
  const QX = i => 165 + i * 100, QY = i => 840 + i * 70;
  for (let i = 8; i >= 0; i--) { const n = qi.append('g'); person(n, {r: 36, fill: i < 3 ? C.crimson : ['#CFCBC4', '#C6C2BA', '#BBB7AF'][i % 3], ink: i < 3 ? '#fff' : '#7A736C'}); figs[i] = n; }
  const stream = [];
  for (let k = 0; k < 46; k++) { const n = qi.append('g'); person(n, {r: 21, fill: '#B8B4AC', ink: '#7A736C'}); stream.push({n, k, tgt: k % 3, sy: 640 + hash(k, 41) * 820, per: .95 + hash(k, 43) * .45, ph: hash(k, 47)}); }
  const ring = path(qi, 'M-250 10 C-250 -130 250 -150 270 0 C 280 130 -230 160 -250 40 C-258 -40 -160 -100 -80 -112', {stroke: C.crimson, sw: 6});
  const chipF = qi.append('g'); rr(chipF, -110, -42, 220, 84, 42, C.crimson); text(chipF, 0, 20, 'FIRST', {font: F.grot, size: 52, weight: 900, color: '#fff', anchor: 'middle'});
  const chipA = qi.append('g'); rr(chipA, -160, -42, 320, 84, 42, C.ink); circ(chipA, -112, 0, 18, C.crimson); text(chipA, 20, 17, 'audience', {font: F.grot, size: 46, weight: 800, color: '#fff', anchor: 'middle'});

  // ---------- concept 3: ticket machine
  const m = g.append('g'), mi = m.append('g');
  rr(mi, -250, -150, 500, 300, 34, NIGHT.bg).attr('filter', st.url('lift')); rr(mi, -250, -150, 500, 18, 9, C.crimson);
  text(mi, -214, -92, '// now serving', {font: F.mono, size: 26, color: NIGHT.dim}); const dsp = text(mi, -214, 40, '00', {font: F.grot, size: 130, weight: 900, color: NIGHT.ink});
  rr(mi, -170, 96, 340, 22, 11, '#000'); text(mi, 214, 70, 'take one', {font: F.mono, size: 24, color: NIGHT.dim, anchor: 'end'});
  const WORDS = ['FIRST', 'COME', 'FIRST', 'SERVED'], NT = 22, tk = [];
  const mkTicket = (n, w, red) => { rr(n, -135, -52, 270, 104, 14, C.card).attr('filter', st.url('lift')); rr(n, -135, -52, 62, 104, 14, red ? C.crimson : C.ink); circ(n, -73, -52, 11, C.paper); circ(n, -73, 52, 11, C.paper);
    text(n, 40, 15, w, {font: F.grot, size: 44, weight: 900, color: red ? C.crimson : C.ink, anchor: 'middle'}); };
  for (let i = 0; i < NT; i++) { const n = g.append('g'), h = k => hash(i, k + 60); mkTicket(n, WORDS[i % 4], i % 2 === 0);
    tk.push({n, t0: T_C3 + .1 + (i < 12 ? i * .03 : .36 + (i - 12) * .06), lx: 150 + h(1) * 780, ly: 1290 + h(2) * 150, spin: (h(3) - .5) * 600, rot1: (h(4) - .5) * 60}); }
  const big = g.append('g'), bf = big.append('g'), bb = big.append('g');
  rr(bf, -260, -110, 520, 220, 22, C.card).attr('filter', st.url('lift')); rr(bf, -260, -110, 110, 220, 22, C.crimson); circ(bf, -150, -110, 18, C.paper); circ(bf, -150, 110, 18, C.paper); text(bf, 55, 28, 'FIRST COME', {font: F.grot, size: 62, weight: 900, anchor: 'middle'});
  rr(bb, -260, -110, 520, 220, 22, C.crimson).attr('filter', st.url('lift')); text(bb, 0, 22, 'FIRST SERVED', {font: F.grot, size: 66, weight: 900, color: '#fff', anchor: 'middle'});
  m.raise(); big.raise();

  return {
    seek(T) {
      const [sx, sy] = shake(T, T_FULL, 12);
      
      // concept 1
      life(c1, T, a - .05, T_TEAR, {x: sx, y: sy, s: 1, from: .6, len: .34, dy: 160, spin: 4, sway: 0, ex: {dx: -1100, dy: 520, rot: -50, len: .42}});
      seats.forEach(s => { const e = POP(span(T, s.ts, .3)); show(s.n, T >= s.ts); xf(s.n, s.x, s.y - 2, .2 + .8 * e, (1 - e) * -30).attr('opacity', clamp(span(T, s.ts, .3) * 5)); });
      const n = seats.filter(s => T >= s.ts).length; left.text(String(NS - n)); xf(left, 0, 0, 1);
      heads.forEach(h => { const f = toss(T, h.t0, .55, h.sx, h.sy, h.lx, h.ly, {arc: 80, spin: h.spin, rot1: h.rot1, amp: 18}); show(h.n, T >= h.t0 - 1e-6); if (T >= h.t0) { const e = POP(span(T, h.t0, .3)); xf(h.n, f.x, f.y + (f.q >= 1 ? Math.cos(T * 1.3 + h.ph) * 5 : 0), .3 + .7 * e, f.rot + (f.q >= 1 ? Math.sin(T * 2.1 + h.ph) * 4 : 0)).attr('opacity', clamp(span(T, h.t0, .25) * 5)); } });
      slam(full, T, T_FULL, 540, 850, -9, 1);
      // concept 2
      show(q, T >= T_Q - .01 && T < T_C3 + .75);
      figs.forEach((f, i) => life(f, T, T_Q + i * .05, T_C3 - .12 + i * .012, {x: QX(i), y: QY(i), s: 1.7, rot: 0, from: .4, len: .34, dx: 900, dy: -80, spin: 30, sway: 4, boby: 12, ph: i, ex: {dx: 1100, dy: -120, rot: 90, len: .3}}));
      stream.forEach(s => { const on = T >= T_Q + .25 + s.k * .035 && T < T_C3 - .08; show(s.n, on); if (!on) return; const u = (((T - T_STREAM) / s.per + s.ph) % 1 + 1) % 1, tx = QX(s.tgt), ty = QY(s.tgt), x = lerp(1010, tx + 20, ease(u)), y = lerp(s.sy, ty, ease(u)) - Math.sin(u * Math.PI) * 90; xf(s.n, x, y, lerp(1.35, .45, u * u), u * 360).attr('opacity', clamp(u * 8) * (1 - clamp((u - .9) * 10))); });
      const rq = span(T, T_RING, .4); ring.attr('opacity', T >= T_RING && T < T_C3 - .05 ? 1 : 0); draw(ring, ease(rq)); xf(ring, 330, 1000, 1, 38);
      life(chipF, T, T_FIRST, T_C3 - .05, {x: 250, y: 790, s: 1, rot: -8, from: .3, len: .3, dy: -60, spin: 14, sway: 3, boby: 5, ex: {dx: -900, dy: -200, rot: -60, len: .3}});
      life(chipA, T, T_AUD, T_C3 - .05, {x: 770, y: 700, s: 1, rot: 5, from: .3, len: .3, dx: 400, spin: -10, sway: 3, boby: 6, ph: 2, ex: {dx: 900, dy: -200, rot: 60, len: .3}});
      // concept 3
      life(m, T, T_C3 + .02, T_BIG - .05, {x: 540, y: 800, s: 1.1, rot: 0, from: .5, len: .36, dy: -520, spin: 6, sway: .8, boby: 4, ex: {dy: -800, rot: -25, len: .3}});
      const nt = tk.filter(t => T >= t.t0).length; dsp.text(String(nt).padStart(2, '0')).attr('fill', nt ? C.crimson : NIGHT.ink);
      tk.forEach(t => { const f = toss(T, t.t0, .5, 540, 860, t.lx, t.ly, {arc: 60, spin: t.spin, rot1: t.rot1, amp: 14}); show(t.n, T >= t.t0 - 1e-6); if (T >= t.t0) xf(t.n, f.x, f.y, .55 + .45 * POP(span(T, t.t0, .25)), f.rot).attr('opacity', clamp(span(T, t.t0, .2) * 5)); });
      const fa = Math.PI * smooth2(span(T, T_FLIP, .38)), sxF = Math.cos(fa);
      life(big, T, T_BIG, null, {x: 540, y: 860, s: 1.15, rot: -3, from: .2, len: .34, dy: -800, spin: 20, sway: 1.5, boby: 6, ph: 1});
      show(bf, fa < Math.PI / 2); show(bb, fa >= Math.PI / 2); bb.attr('transform', `scale(${Math.max(.02, Math.abs(sxF)).toFixed(3)} 1)`); bf.attr('transform', `scale(${Math.max(.02, Math.abs(sxF)).toFixed(3)} 1)`);
    },
    metric(T) { const n = seatsLeft(T); return T < T_TEAR ? {label: 'seats left', value: String(n)} : T < T_C3 ? {label: 'seats left', value: '0'} : {label: 'now serving', value: 'FIRST'}; function seatsLeft(t) { return NS - seats.filter(s => t >= s.ts).length; } },
  };
}
const smooth2 = x => { x = clamp(x); return x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; };
