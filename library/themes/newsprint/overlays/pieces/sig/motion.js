import {C, F, text, rr, circ, path, draw, stamp, clamp, ease, hash, lerp, TAU, xf, NIGHT, POP, span} from '../_sig.js';
import {drawOn, put, shake, tf, vis, burstPos, outQ} from './_fx4.js';
// Beat 'motion' (35.0-38.8 s) v4. Concepts: (1) SPRING card: a coil launches a crimson block, a damped curve scribbles out beside it;
// (2) WHIP PAN: that card is whipped off to the left by a panorama card (skyline blurs past on streaks and decelerates onto a red building inside the bracket);
// (3) ZOOM KICK: the panorama tumbles away, a viewfinder punches in with a radial burst; then three dials tune in under it, a TUNED stamp slams and confetti rains, kicks keep pulsing.
const hop = (dt, amp = 1) => dt <= 0 ? 0 : amp * Math.exp(-6.5 * dt) * Math.abs(Math.sin(dt * 15));
export function build(ctx) {
  const {st, g, a, b, wt, w0} = ctx, W = i => wt[w0 + i] ?? a + i * .3, E = i => Math.max(a + .02, W(i) - .03);
  const T_WHIP = E(2), T_ZOOM = E(5), T_KICK = E(6), T_DIAL = E(7), T_TUNED = W(7) + .1, KICKS = [E(11), E(12), E(13)];
  const clip = (id, x, y, w, h) => { st.defs.append('clipPath').attr('id', st.uid(id)).append('rect').attr('x', x).attr('y', y).attr('width', w).attr('height', h); return `url(#${st.defs.selectAll('clipPath').nodes().slice(-1)[0].id})`; };
  // ---------- A: spring
  const A = g.append('g'); rr(A, -450, -400, 900, 800, 34, C.card).attr('filter', st.url('lift'));
  text(A, -410, -318, 'spring physics', {font: F.grot, size: 56, weight: 800});
  rr(A, -345, 326, 180, 20, 8, C.ink); const coil = path(A, 'M0 0', {stroke: C.ink, sw: 9}); const plat = rr(A, -355, 0, 200, 22, 8, C.ink);
  const blk = A.append('g'); rr(blk, -100, -112, 200, 112, 18, C.crimson); text(blk, 0, -38, 'spring', {font: F.grot, size: 48, weight: 800, color: C.card, anchor: 'middle'});
  path(A, 'M-90 -230 L-90 262 L420 262', {stroke: C.ink, sw: 4}); path(A, 'M-90 40 L420 40', {stroke: C.rule, sw: 3}).attr('stroke-dasharray', '12 10');
  const curve = path(A, 'M0 0', {stroke: C.crimson, sw: 8}), head = circ(A, 0, 0, 13, C.crimson);
  text(A, -70, 310, '// overshoot', {font: F.mono, size: 30, weight: 700, color: C.crimson}); text(A, 410, 24, 'target', {font: F.mono, size: 26, color: C.mute, anchor: 'end'});
  const off = u => -170 * Math.exp(-3 * clamp(u)) * Math.cos(clamp(u) * 13);
  // ---------- B: whip pan
  const B = g.append('g'), clipB = clip('cb', -450, -240, 900, 480);
  rr(B, -450, -240, 900, 480, 28, NIGHT.bg).attr('filter', st.url('lift'));
  const sky = B.append('g').attr('clip-path', clipB), sk = sky.append('g');
  const bld = [[0, 80, 200, 0], [95, 60, 280, 0], [170, 100, 150, 0], [285, 90, 250, 1], [390, 70, 190, 0], [475, 110, 310, 0], [600 - 0, 0, 0, 0]].slice(0, 6);
  for (let k = -1; k < 5; k++) bld.forEach(([x, w, h, red]) => { const r = rr(sk, k * 600 + x - 45, 240 - h, w, h, 6, red ? C.crimson : NIGHT.bg2); if (!red) for (let j = 0; j < Math.floor(h / 60); j++) rr(sk, k * 600 + x - 45 + 12, 240 - h + 16 + j * 56, 12, 18, 3, NIGHT.line); });
  const streaks = Array.from({length: 14}, (_, i) => rr(sky, 0, -220 + i * 33 + hash(i, 4) * 12, 380 + hash(i, 5) * 360, 5, 2, C.card));
  const BR = [[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([sx, sy]) => path(B, `M${sx * 205} ${sy * 90 + sy * 70 - sy * 70 + sy * 0} L${sx * 205} ${sy * 160} L${sx * 130} ${sy * 160}`, {stroke: C.crimson, sw: 9}));
  const lblB = text(B, 0, -272, 'whip pan', {font: F.grot, size: 124, weight: 900, anchor: 'middle'});
  const scrib = path(B, 'M-250 -250 Q-120 -272 0 -246 T 250 -252', {stroke: C.crimson, sw: 9}); // underline draws on
  const arrow = B.append('g'); path(arrow, 'M-330 0 L330 0', {stroke: C.crimson, sw: 10}); path(arrow, 'M250 -60 L330 0 L250 60', {stroke: C.crimson, sw: 10});
  const SF = 2100;
  // ---------- C: zoom kick
  const C_ = g.append('g'), clipC = clip('cc', -370, -240, 740, 490);
  rr(C_, -370, -240, 740, 490, 28, C.card).attr('filter', st.url('lift'));
  const vf = C_.append('g').attr('clip-path', clipC); rr(vf, -370, -240, 740, 490, 0, C.stone);
  for (let i = 0; i < 6; i++) path(vf, `M${-300 + i * 120} -240 L${-300 + i * 120} 250`, {stroke: C.fog, sw: 3});
  const sub = vf.append('g'); rr(sub, -135, 50, 270, 230, 70, C.ink); circ(sub, 0, -15, 84, C.blush); path(sub, 'M-84 -25 Q-70 -105 0 -100 Q70 -105 84 -25 Q40 -70 -84 -25', {fill: C.ink}); circ(sub, -28, -12, 8, C.ink); circ(sub, 28, -12, 8, C.ink); path(sub, 'M-26 30 Q0 50 26 30', {stroke: C.ink, sw: 6});
  const BC = [[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([sx, sy]) => path(C_, `M${sx * 330} ${sy * 190 + (sy > 0 ? 5 : 0)} L${sx * 330} ${sy * 205 + (sy > 0 ? 5 : 0) - sy * 0} L${sx * 270} ${sy * 205 + (sy > 0 ? 5 : 0)}`, {stroke: C.crimson, sw: 9}));
  text(C_, 0, -272, 'zoom kick', {font: F.grot, size: 124, weight: 900, anchor: 'middle'});
  const rays = Array.from({length: 18}, (_, i) => ({n: path(g, 'M0 0', {stroke: C.crimson, sw: 9}), an: i / 18 * TAU + hash(i, 2) * .15}));
  // ---------- dials + stamp + confetti
  const dials = [['spring', -52, 205], ['whip', 18, 540], ['zoom', 74, 875]].map(([nm, ang, x], i) => {
    const n = g.append('g'); circ(n, 0, 0, 110, C.card).attr('filter', st.url('lift')); circ(n, 0, 0, 110, 'none', {stroke: C.ink, sw: 8});
    for (let k = -4; k <= 4; k++) path(n, `M${Math.sin(k * .33) * 86} ${-Math.cos(k * .33) * 86} L${Math.sin(k * .33) * 100} ${-Math.cos(k * .33) * 100}`, {stroke: C.ink, sw: 4});
    const nd = path(n, 'M0 0 L0 -78', {stroke: C.crimson, sw: 11}); circ(n, 0, 0, 13, C.ink); text(n, 0, 166, nm, {font: F.mono, size: 34, weight: 700, anchor: 'middle'});
    return {n, nd, ang, x, i};
  });
  const dec = stamp(g, 'TUNED', {size: 112}), ring = circ(g, 540, 770, 40, 'none', {stroke: C.crimson, sw: 10});
  const conf = Array.from({length: 26 + 3 * 14}, (_, i) => ({n: rr(g, -9, -9, 18 + hash(i, 5) * 14, 18 + hash(i, 6) * 12, 3, i % 3 === 0 ? C.ink : C.crimson), i}));
  return {
    seek(T) {
      // A
      put(A, T, a, {x: 540, y: 1010, fy: 220, from: .5, len: .32, amp: 8, irot: 2.4, out: {t: T_WHIP, dx: -1400, dy: -80, rot: -16, len: .3}});
      { const u = (T - a - .06) / .6, o = off(u), yp = 40 + o; plat.attr('y', yp); tf(blk, -255, yp, 1, 1 + .05 * Math.sin(clamp(u) * 40) * (1 - clamp(u)), 0);
        const pts = [[-255, 326]]; const N = 9; for (let k = 1; k <= N; k++) pts.push([-255 + (k % 2 ? 72 : -72), lerp(326, yp + 22, k / (N + 1))]); pts.push([-255, yp + 22]);
        coil.attr('d', 'M' + pts.map(p => p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join(' L'));
        const U = clamp(u), n = 36, d = []; for (let i = 0; i <= n; i++) { const s = U * i / n; d.push(`${(-90 + s * 500).toFixed(1)} ${(40 + off(s)).toFixed(1)}`); } curve.attr('d', 'M' + d.join(' L')); head.attr('cx', -90 + U * 500).attr('cy', 40 + off(U)); }
      // B
      put(B, T, T_WHIP, {x: 540, y: 1100, fx: 1300, from: .9, frot: 9, len: .3, amp: 8, irot: 2.2, out: {t: T_ZOOM, dx: 120, dy: 900, rot: 34, len: .36}});
      { const p = clamp((T - T_WHIP) / .95), sc = SF * (1 - Math.pow(1 - p, 3)), bl = 1 - clamp(p * 1.3);
        sk.attr('transform', `translate(${(-(sc % 600) - 135 + 0).toFixed(1)} 0)`); sk.attr('transform', `translate(${(-(sc % 600) - (SF % 600) + 300 - 300).toFixed(1)} 0)`);
        streaks.forEach((s, i) => { const x = -450 + ((T * (1700 + i * 130) + i * 211) % 1300) - 200; s.attr('x', x.toFixed(1)).attr('opacity', (bl * .55).toFixed(2)); });
        drawOn(scrib, (T - T_WHIP - .3) / .3); arrow.attr('opacity', 0); }
      // C
      const q1 = span(T, T_KICK, .3);
            put(C_, T, T_ZOOM, {x: 540, y: 985, from: .3, frot: -6, len: .32, amp: 8, irot: 2.4, out: {t: T_DIAL - .05, dx: 1300, dy: -120, rot: 20, len: .28}});
      { const relax = outQ((T - T_KICK - .3) / .4), z = 1 + .42 * POP(q1) - .26 * relax, sh = shake(T, T_KICK, 12, .5);
        tf(sub, sh[0] * 2, 10 + sh[1] * 2, z, z, 0);
        BC.forEach(p => p.attr('transform', `scale(${(1 + .05 * (z - 1)).toFixed(3)})`));
        rays.forEach(r => { const q = clamp((T - T_KICK) / .45), r0 = lerp(140, 330, outQ(q)), r1 = r0 + 60 * (1 - q); const c = Math.cos(r.an), s = Math.sin(r.an) * .7; r.n.attr('d', `M${(540 + c * r0).toFixed(1)} ${(985 + s * r0).toFixed(1)} L${(540 + c * r1).toFixed(1)} ${(985 + s * r1).toFixed(1)}`).attr('opacity', T < T_KICK || q >= 1 ? 0 : (1 - q).toFixed(2)); }); }
      // dials
      dials.forEach(d => { const t0 = T_DIAL + d.i * .13, pz = KICKS.reduce((s, k) => s + hop(T - k, .16), 0), q = put(d.n, T, t0, {x: d.x, y: 1060, fy: 300, s: 1 + pz, from: .4, len: .3, amp: 10, irot: 3, ph: d.i * 2});
        d.nd.attr('transform', `rotate(${(d.ang * POP(span(T, t0 + .05, .5)) + 26 * Math.sin(T * 6 + d.i * 2) * clamp(q)).toFixed(1)})`); });
      // stamp, ring, confetti
      { const q = clamp((T - T_TUNED) / .22), k = 1 + (1 - ease(q)) * 1.1; xf(dec, 540, 770, k, -7); vis(dec, T < T_TUNED ? 0 : .96);
        const rq = clamp((T - T_TUNED) / .5); ring.attr('r', lerp(40, 520, ease(rq)).toFixed(1)).attr('opacity', (T < T_TUNED || rq >= 1) ? 0 : (1 - rq).toFixed(3)); }
      conf.forEach(c => { const wave = c.i < 26 ? -1 : Math.floor((c.i - 26) / 14), t0 = wave < 0 ? T_TUNED : KICKS[wave], t = T - t0; if (t < 0) { vis(c.n, 0); return; } const p = burstPos(c.i, t, 540, 770, {vx: 1500, floor: 1300, vyUp: 700}); tf(c.n, p.x, Math.min(p.y, 880), 1, 1, p.r); vis(c.n, 1 - clamp((t - .6) / .35)); });
    },
    metric(T) { return {label: 'tuned', value: T >= T_TUNED ? '3/3' : T >= T_DIAL ? '1/3' : '0/3'}; },
  };
}
