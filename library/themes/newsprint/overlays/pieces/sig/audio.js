import {C, F, text, rr, circ, path, stamp, clamp, ease, hash, lerp, TAU, xf, NIGHT, POP, span} from '../_sig.js';
import {put, fall, tf, vis, burstPos} from './_fx4.js';
// Beat 'audio' (42.3-46.0 s) v4. Concepts: (1) a live waveform card that CHANGES with every pedal that lands (CUT chops pauses, SPEED packs it, LOUD swells it, PEAK clips flat and red), four pedals drop onto a shelf;
// an ElevenLabs bar whips in under them and the pedals hop; (2) the waveform card is whipped off, the pedals are knocked off the shelf and tumble to the floor, a phone springs up with a gauge whose needle swings,
// a MASTERED stamp slams with confetti and an 'Instagram' tag swings in.
const hop = (dt, amp = 1) => dt <= 0 ? 0 : amp * Math.exp(-6.5 * dt) * Math.abs(Math.sin(dt * 15));
const sstep = (x, a, b) => { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t); };
const PEDALS = [['CUT', 'pauses'], ['SPEED', 'faster'], ['LOUD', 'louder'], ['PEAK', 'limit']];
export function build(ctx) {
  const {st, g, a, b, wt, w0} = ctx, W = i => wt[w0 + i] ?? a + i * .3, E = i => Math.max(a + .02, W(i) - .03);
  const TP = [E(1), E(2), E(3), E(4)], T_EL = E(7), T_OUT = W(8) - .4, T_STAMP = W(8) + .05, T_IG = E(10);
  // ---------- waveform card
  const wc = g.append('g'); rr(wc, -480, -125, 960, 250, 30, C.card).attr('filter', st.url('lift')); text(wc, -444, -84, '// your voiceover', {font: F.mono, size: 26, color: C.mute});
  const lim1 = path(wc, 'M-450 -38 L450 -38', {stroke: C.crimson, sw: 3}).attr('stroke-dasharray', '10 8'), lim2 = path(wc, 'M-450 94 L450 94', {stroke: C.crimson, sw: 3}).attr('stroke-dasharray', '10 8');
  const wInk = path(wc, 'M0 0', {stroke: C.ink, sw: 7}), wRed = path(wc, 'M0 0', {stroke: C.crimson, sw: 7});
  // ---------- shelf, pedals, ElevenLabs bar
  const chain = g.append('g'), shelf = chain.append('g'); rr(shelf, 60, 1166, 960, 22, 8, C.ink);
  const PX = k => 180 + 240 * k, PY = 1010;
  const peds = PEDALS.map(([nm, sub], k) => {
    const o = chain.append('g'), n = o.append('g'); rr(n, -110, -150, 220, 300, 28, NIGHT.bg).attr('filter', st.url('lift')); rr(n, -110, -150, 220, 12, 6, C.crimson);
    circ(n, 0, -76, 46, NIGHT.bg2, {stroke: NIGHT.line, sw: 4}); const ptr = path(n, 'M0 -76 L0 -112', {stroke: C.crimson, sw: 7});
    text(n, 0, 36, nm, {font: F.grot, size: 56, weight: 800, color: NIGHT.ink, anchor: 'middle'}); text(n, 0, 76, sub, {font: F.mono, size: 26, color: NIGHT.dim, anchor: 'middle'});
    circ(n, 0, 120, 26, NIGHT.line); const led = circ(n, 76, -118, 9, C.crimson);
    return {o, n, ptr, led, k, ang: [-70, 25, 80, 125][k]};
  });
  const bar = chain.append('g'); rr(bar, -480, -52, 960, 104, 26, NIGHT.bg).attr('filter', st.url('lift')); circ(bar, -434, 0, 13, C.crimson); text(bar, -400, 20, 'ElevenLabs', {font: F.grot, size: 58, weight: 800, color: NIGHT.ink});
  const bb = Array.from({length: 13}, (_, i) => rr(bar, 130 + i * 26, -10, 14, 20, 4, i % 4 === 1 ? C.crimson : NIGHT.ink));
  // ---------- phone
  const ph = g.append('g'); rr(ph, -200, -360, 400, 720, 48, NIGHT.bg).attr('filter', st.url('lift')); rr(ph, -176, -330, 352, 660, 30, NIGHT.bg2); rr(ph, -52, -346, 104, 26, 13, NIGHT.bg);
  text(ph, 0, -262, '// master', {font: F.mono, size: 30, weight: 700, color: NIGHT.dim, anchor: 'middle'});
  path(ph, 'M-130 40 A130 130 0 0 1 130 40', {stroke: NIGHT.line, sw: 24}); path(ph, 'M62 -72 A130 130 0 0 1 126 8', {stroke: C.crimson, sw: 24});
  for (let k = 0; k <= 12; k++) { const an = (-90 + k * 15) * Math.PI / 180; path(ph, `M${Math.sin(an) * 150} ${40 - Math.cos(an) * 150} L${Math.sin(an) * 164} ${40 - Math.cos(an) * 164}`, {stroke: NIGHT.dim, sw: 4}); }
  const needle = ph.append('g').attr('transform', 'translate(0 40)'), nd = path(needle, 'M0 0 L0 -112', {stroke: NIGHT.ink, sw: 9}); circ(needle, 0, 0, 14, C.crimson);
  const lv = Array.from({length: 9}, (_, i) => rr(ph, -120 + i * 28, 200, 18, 10, 5, i % 3 === 1 ? C.crimson : NIGHT.ink));
  const ig = g.append('g'); rr(ig, -230, -64, 460, 128, 28, C.card, {stroke: C.crimson, sw: 6}).attr('filter', st.url('lift')); text(ig, 0, 32, 'Instagram', {font: F.italic, size: 108, color: C.crimson, anchor: 'middle'});
  const dec = stamp(g, 'MASTERED', {size: 96}), ring = circ(g, 540, 1215, 40, 'none', {stroke: C.crimson, sw: 10});
  const conf = Array.from({length: 28}, (_, i) => ({n: rr(g, -9, -9, 18 + hash(i, 5) * 14, 18 + hash(i, 6) * 12, 3, i % 3 === 0 ? C.ink : C.crimson), i}));
  const nDone = T => TP.reduce((s, t) => s + (T >= t ? 1 : 0), 0);
  return {
    seek(T) {
      // waveform, shaped by the pedals that have landed
      const bl = TP.map(t => sstep(T, t + .1, t + .5)), [cut, spd, loud, pk] = bl;
      put(wc, T, a, {x: 540, y: 700, fy: -220, from: .5, len: .32, amp: 8, irot: 2.2, out: {t: T_OUT, dx: -1400, dy: -40, rot: -14, len: .3}});
      { const dI = [], dR = []; for (let i = 0; i <= 88; i++) { const x = -440 + i * 10, f = 1 + .8 * spd, base = Math.abs(Math.sin(x * .018 * f + T * 12) * .62 + Math.sin(x * .047 * f - T * 8) * .38), gap = sstep(Math.sin(x * .011 + 1.2), .55, .78);
          let h = 52 * base * (1 + .75 * loud) * (1 - cut * gap * .96) + 3; const L = lerp(999, 62, pk), cl = h > L; if (cl) h = L; const seg = `M${x} ${(28 - h).toFixed(1)} L${x} ${(28 + h).toFixed(1)}`; (cl && pk > .5 ? dR : dI).push(seg); }
        wInk.attr('d', dI.join(' ') || 'M0 0'); wRed.attr('d', dR.join(' ') || 'M0 0'); lim1.attr('opacity', pk.toFixed(2)); lim2.attr('opacity', pk.toFixed(2)); }
      // pedals
      const pV = clamp((T - T_OUT) / .5);
      peds.forEach(p => { const t0 = TP[p.k], px = PX(p.k);
        fall(p.n, T, t0, {x0: px + (p.k - 1.5) * 40, y0: 620, x1: px, y1: PY, rot0: (p.k % 2 ? 1 : -1) * 60, rot1: (p.k - 1.5) * 1.2, len: .5, hop: 46, ph: p.k * 2, wob: 2.4});
        const u = Math.pow(clamp((T - T_OUT - p.k * .04) / .3), 2), up = hop(T - T_EL - p.k * .06, 70), sgn = p.k % 2 ? 1 : -1;
        p.o.attr('opacity', u >= 1 ? 0 : 1).attr('transform', `translate(${(px + u * (p.k - 1.5) * 110).toFixed(1)} ${(PY + u * (520 + 20 * p.k) - up).toFixed(1)}) rotate(${(u * sgn * (28 + p.k * 9)).toFixed(1)}) translate(${-px} ${-PY})`);
        p.ptr.attr('transform', `rotate(${(p.ang * POP(span(T, t0 + .1, .5)) + 12 * Math.sin(T * 5 + p.k * 2) * (T > t0 + .2 ? 1 : 0)).toFixed(1)} 0 -76)`);
        p.led.attr('opacity', T < t0 ? 0 : (.45 + .55 * Math.abs(Math.sin(T * 7 + p.k))).toFixed(2)); });
      
      put(bar, T, T_EL, {x: 540, y: 1255, fx: -1200, from: .9, len: .3, amp: 6, irot: 0, out: {t: T_OUT, dx: -1300, dy: 0, rot: -6, len: .3}});
      { const u = clamp((T - T_OUT) / .3); shelf.attr('transform', `translate(${(-1300 * u * u * u).toFixed(1)} 0)`); }
      bb.forEach((r, i) => { const h = 12 + 50 * Math.abs(Math.sin(T * 9 + i * .8)); r.attr('height', h.toFixed(1)).attr('y', (-h / 2).toFixed(1)); });
      // phone
      put(ph, T, T_OUT + .28, {x: 540, y: 990, fy: 760, from: .6, frot: 10, len: .34, amp: 8, irot: 2.2});
      { const ang = lerp(-82, 14, POP(span(T, T_OUT + .4, .7))) + 7 * Math.sin(T * 8) * (T > T_OUT + .8 ? 1 : 0); nd.attr('transform', `rotate(${ang.toFixed(1)})`); }
      lv.forEach((r, i) => { const h = 16 + 100 * Math.abs(Math.sin(T * 8 + i * 1.3)) * (T > T_OUT + .3 ? 1 : .3); r.attr('height', h.toFixed(1)).attr('y', (300 - h).toFixed(1)); });
      put(ig, T, T_IG, {x: 540, y: 640, fy: -260, from: .4, rot: -3, frot: -30, len: .34, amp: 9, irot: 6, f: 2.4});
      { const q = clamp((T - T_STAMP) / .22), k = 1 + (1 - ease(q)) * 1.1; xf(dec, 540, 1215, k, -9); vis(dec, T < T_STAMP ? 0 : .96);
        const rq = clamp((T - T_STAMP) / .5); ring.attr('r', lerp(40, 540, ease(rq)).toFixed(1)).attr('opacity', (T < T_STAMP || rq >= 1) ? 0 : (1 - rq).toFixed(3)); }
      conf.forEach(c => { const t = T - T_STAMP; if (t < 0) { vis(c.n, 0); return; } const p = burstPos(c.i, t, 540, 1215, {vx: 1500, floor: 1440, vyUp: 900}); tf(c.n, p.x, p.y, 1, 1, p.r); vis(c.n, 1); });
    },
    metric(T) { return {label: 'audio chain', value: T >= T_STAMP ? 'ready' : `${nDone(T)}/4`}; },
  };
}
