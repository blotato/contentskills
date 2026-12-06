import {C, F, text, rr, circ, path, draw, xf, span, clamp, ease, POP, hash, lerp, TAU, NIGHT, card, stamp, show, toss, life, shake, tile, person, slam, ico} from './_b4.js';

import {typed} from '../../../kit.js';
export {person, slam, ico};   // the siblings of the old file imported these from here

// BEAT 'prompt' (12.3-16.1), re-authored v4. THREE CONCEPTS:
//  1. a prompt bar whips in and types ONE line; every word of the voice throws a family of reel pieces out of it (motion, graphics, voiceover, captions) that tumble, bounce and pile into a messy heap
//  2. on "made" the whole heap is sucked into a vortex (the bar is pushed off) ...
//  3. ... which spits out ONE phone (the reel), a red "1 PROMPT" stamp slams on it, and it stays as the only object.
const FAM = ['motion', 'graphics', 'voice', 'captions'], LAB = ['motion', 'graphics', 'voiceover', 'captions'];
const NP = 5;   // pieces per family

export function build(ctx) {
  const {st, g, a, wt} = ctx, W = i => wt[i];
  const T_FAM = [Math.max(a, W(42) - .03), Math.max(a + .1, W(43) - .03), W(44) - .03, W(46) - .03];      // each family leaves the bar a quarter second before its word
  const T_SUCK = W(47) - .03, T_PHONE = T_SUCK + .62, T_STAMP = W(50), T_GO = 1e9;
  const full = 'make a reel about early TikTok', CX = 540, PY = 1135;

  // ---- the pile
  const pile = g.append('g'), pcs = [];
  for (let f = 0; f < 4; f++) for (let k = 0; k < NP; k++) {
    const i = f * NP + k, h = j => hash(i, j), n = pile.append('g');
    tile(st, n, FAM[f], (k + (f % 2)) % 4, {label: LAB[f]});
    const lx = 150 + k * 190 + (h(1) - .5) * 50, ly = 835 + f * 165 + (h(2) - .5) * 40;
    pcs.push({n, f, k, t0: T_FAM[f] + k * .1, sx: 160 + h(3) * 700, sy: 650, lx, ly, rot1: (h(4) - .5) * 16, spin: (h(5) < .5 ? -1 : 1) * (240 + h(6) * 300), ph: h(7) * TAU, ts: T_SUCK + i * .028});
  }
  // ---- the prompt bar
  const bar = g.append('g'), barIn = bar.append('g');
  rr(barIn, -480, -42, 960, 84, 42, NIGHT.bg).attr('filter', st.url('lift'));
  const typ = text(barIn, -440, 12, '', {font: F.mono, size: 30, weight: 500, color: NIGHT.ink}), stat = text(barIn, 360, 11, '', {font: F.mono, size: 24, weight: 500, color: NIGHT.dim, anchor: 'end'});
  const send = barIn.append('g'); circ(send, 0, 0, 29, C.crimson); text(send, 0, 12, '↑', {font: F.grot, size: 36, weight: 900, color: '#fff', anchor: 'middle'});
  // ---- the phone (the reel)
  const ph = g.append('g'), phIn = ph.append('g'); card(st, phIn, -165, -300, 330, 600, {r: 52, fill: NIGHT.bg}); rr(phIn, -153, -288, 306, 576, 42, '#F7F5F1'); rr(phIn, -42, -276, 84, 20, 10, NIGHT.bg);
  text(phIn, -126, -190, 'AI reels are', {font: F.grot, size: 40, weight: 800, color: C.ink}); text(phIn, -126, -118, 'early', {font: F.italic, size: 86, color: C.crimson});
  const pc = path(phIn, 'M-126 40 C -80 30, -50 -40, -10 -62 S 70 -90, 120 -128', {stroke: C.ink, sw: 7}), pdot = circ(phIn, 120, -128, 12, C.crimson);
  const pbars = []; for (let k = 0; k < 17; k++) pbars.push(rr(phIn, -124 + k * 14.6, 200, 9, 9, 4.5, k % 3 === 0 ? C.crimson : C.ink));
  const prog = rr(phIn, -126, 262, 4, 8, 4, C.crimson);
  const rip = [0, 1].map(() => circ(g, 0, 0, 10, 'none', {stroke: C.crimson, sw: 6}));
  const sk = Array.from({length: 10}, (_, i) => { const n = g.append('g'); if (i % 2) path(n, 'M0 -16 L14 0 L0 16 L-14 0 Z', {fill: C.crimson}); else rr(n, -9, -9, 18, 18, 3, C.ink); return n; });
  const stp = stamp(g, '1 PROMPT', {size: 84});

  const landed = T => pcs.filter(p => T >= p.t0 + .45).length;
  return {
    seek(T) {
      // bar: whips in from the left, shakes when each family leaves, ends with a red scribble circle on "one"
      const [sx, sy] = FAM.map((_, f) => shake(T, T_FAM[f] + .02, 7)).reduce((u, v) => [u[0] + v[0], u[1] + v[1]]);
      life(bar, T, a - .05, T_SUCK, {x: CX + sx, y: 618 + sy, s: 1, rot: 0, from: .6, len: .34, dx: -760, spin: -4, sway: .6, ex: {dy: -420, rot: 8, len: .3}});
      const done = T >= T_PHONE, tq = span(T, a, 1.15);
      typ.text('› ' + typed(full, tq) + (!done && Math.floor(T * 3) % 2 === 0 ? '▌' : ''));
      stat.text(done ? 'done · 1 line' : `pieces ${String(landed(T)).padStart(2, '0')}/${FAM.length * NP}`).attr('fill', done ? C.crimson : NIGHT.dim);
      xf(send, 435, 0, 1 + .12 * Math.abs(Math.sin(T * 9)));
      // pieces: thrown out of the bar, tumble + bounce, sway while they sit, then sucked into the vortex
      pcs.forEach(p => {
        const k = span(T, T_SUCK, .55), ss = span(T, p.ts, .55), fl = toss(T, p.t0, .5, p.sx, p.sy, p.lx, p.ly, {arc: 110, spin: p.spin, rot1: p.rot1, amp: 18});
        if (T < p.t0 - 1e-6 || ss >= 1) { show(p.n, false); return; } show(p.n, true);
        let x = fl.x + Math.sin(T * 1.7 + p.ph) * 0, y = fl.y + (fl.q >= 1 ? Math.cos(T * 1.3 + p.ph) * 5 : 0), r = fl.rot + (fl.q >= 1 ? Math.sin(T * 2.1 + p.ph) * 3.5 : 0), sc = .35 + .65 * POP(span(T, p.t0, .3)), op = clamp(span(T, p.t0, .3) * 5);
        if (ss > 0) { const u = ss * ss, ang = u * Math.PI * 1.6, dx = x - CX, dy = y - PY; x = CX + (dx * Math.cos(ang) - dy * Math.sin(ang)) * (1 - u); y = PY + (dx * Math.sin(ang) + dy * Math.cos(ang)) * (1 - u); sc *= 1 - u * .9; r += u * 420; op *= 1 - clamp((ss - .8) / .2); }
        xf(p.n, x, y, sc, r).attr('opacity', op.toFixed(3));
      });
      // phone: spat out of the vortex, spins up, then swoops to the upper right (where the next beat starts)
      const go = ease(span(T, T_GO, .5)), pq = life(ph, T, T_PHONE, null, {x: lerp(CX, 870, go), y: lerp(PY, 735, go), s: lerp(1.04, .5, go), rot: lerp(-4, 6, go), from: .15, len: .42, spin: -50, sway: 0});
      void pq;
      const pp = ease(span(T, T_PHONE + .12, .8)); draw(pc, pp); pdot.attr('opacity', clamp(pp * 4));
      pbars.forEach((b, k) => { const h = (10 + 56 * Math.abs(Math.sin(T * 8 + k * .9)) * (.45 + .55 * hash(k, 9))) * clamp(span(T, T_PHONE + .2, .3) * 3); b.attr('height', h.toFixed(1)).attr('y', (210 - h / 2).toFixed(1)); });
      prog.attr('width', (4 + 252 * clamp((T - T_PHONE) / 1.4)).toFixed(1));
      rip.forEach((r, i) => { const q = span(T, T_PHONE + .05 + i * .14, .55); r.attr('opacity', q > 0 && q < 1 ? (1 - q).toFixed(2) : 0).attr('r', (60 + q * 330).toFixed(1)).attr('transform', `translate(${lerp(CX, 870, go)} ${lerp(PY, 735, go)})`); });
      sk.forEach((n, i) => { const on = T >= T_PHONE, ang = T * (1.6 + (i % 3) * .4) + i * TAU / 10, rx = 250 + (i % 4) * 28, ry = 330, q = POP(span(T, T_PHONE + i * .02, .3)), c = ease(span(T, T_GO, .5)); show(n, on); if (on) xf(n, lerp(CX, 870, c) + Math.cos(ang) * rx * (1 - c * .55), lerp(PY, 735, c) + Math.sin(ang) * ry * (1 - c * .55), q, ang * 180 / Math.PI * 2); });
      show(stp, T >= T_STAMP - 1e-6); const sq = span(T, T_STAMP, .3), se = POP(sq); xf(stp, lerp(CX, 870, go), lerp(1225, 800, go), (1 + (1 - se) * 1.1) * lerp(1, .55, go), -9 + (1 - se) * -8).attr('opacity', (clamp(sq * 4) * .96).toFixed(3));
    },
    metric(T) { return T >= T_PHONE ? {label: 'prompt', value: '1'} : {label: 'pieces', value: String(landed(T)).padStart(2, '0') + '/' + FAM.length * NP}; },
  };
}
