import {C, F, text, rr, circ, path, xf, span, clamp, ease, POP, hash, lerp, TAU, NIGHT, card, show, life, shake, person, slam} from './_b4.js';

// BEAT 'unknown' (16.1-18.2), re-authored v4 (focal-object pass). THREE CONCEPTS, one focal object at a time:
//  1. a RAIN of grey faces with ? bubbles pours down and heaps up (the crowd)
//  2. on "knows" a SPOTLIGHT whips across that crowd (veil with a moving hole)
//  3. on "possible" the crowd tumbles away downward; ONE red "you" (with !) pops big, the "know it's possible" meter ticks 0% -> 1%, a YET? stamp slams below.
export function build(ctx) {
  const {st, g, a, wt} = ctx, W = i => wt[i];
  const T_SPOT = W(54) - .03, T_YOU = W(56) - .03, T_TICK = W(56) + .2, T_YET = W(57);
  const ROWS = 6, PX = 118, X0 = 118, Y0 = 930, PYR = 100, grey = ['#DAD6CE', '#D0CCC4', '#C6C2BA', '#BBB7AF', '#B0ACA4', '#A6A29A'];
  const world = g.append('g'), crowd = world.append('g'), faces = [];
  for (let r = 0; r < ROWS; r++) { const cols = r % 2 ? 7 : 8; for (let c = 0; c < cols; c++) {
    const x = X0 + c * PX + (r % 2 ? PX / 2 : 0), y = Y0 + r * PYR;
    const id = r * 10 + c, n = crowd.append('g'); person(n, {r: 34, fill: grey[r], ink: '#7A736C'});
    const q = hash(id, 5) < .66 ? n.append('g') : null; if (q) text(q, 0, -48, '?', {font: F.grot, size: 50, weight: 900, color: C.ink, anchor: 'middle'});
    faces.push({n, q, x, y, id, r, t0: a - .05 + Math.pow(hash(id, 2), 1.6) * .75, tq: a + .2 + hash(id, 7) * .8, tf: T_YOU - .08 + (ROWS - r) * .025 + hash(id, 9) * .06});
  } }
  // spotlight veil (mask with a moving hole)
  const defs = g.append('defs'), mid = 'spot' + st.id, mk = defs.append('mask').attr('id', mid).attr('maskUnits', 'userSpaceOnUse').attr('x', 0).attr('y', 0).attr('width', 1080).attr('height', 1920);
  mk.append('rect').attr('width', 1080).attr('height', 1920).attr('fill', '#fff');
  const h2 = circ(mk, 0, 0, 330, '#8a8a8a'), h1 = circ(mk, 0, 0, 250, '#000');
  const veil = rr(g, 40, 880, 1000, 610, 24, C.maroon).attr('mask', `url(#${mid})`);
  // you (big, alone)
  const you = g.append('g'), yin = you.append('g'); person(yin, {r: 34, fill: C.crimson, ink: '#fff'});
  const yr = circ(yin, 0, 0, 60, 'none', {stroke: C.crimson, sw: 5});
  const bub = you.append('g'); rr(bub, 40, -112, 136, 62, 31, C.ink); path(bub, 'M62 -54 L50 -26 L92 -52 Z', {fill: C.ink}); text(bub, 108, -66, 'you', {font: F.italic, size: 48, color: '#fff', anchor: 'middle'});
  const bang = you.append('g'); circ(bang, 0, -70, 24, C.crimson); text(bang, 0, -58, '!', {font: F.grot, size: 38, weight: 900, color: '#fff', anchor: 'middle'});
  // meter card
  const mt = g.append('g'), mi = mt.append('g'); card(st, mi, -270, -110, 540, 220, {r: 30});
  text(mi, -242, -62, "// know it's possible", {font: F.mono, size: 24, weight: 500, color: C.mute});
  const val = text(mi, -242, 58, '0%', {font: F.grot, size: 120, weight: 900, color: C.crimson});
  rr(mi, -20, -4, 262, 28, 14, C.fog); const fill = rr(mi, -20, -4, 10, 28, 14, C.crimson);
  text(mi, -20, 66, '0', {font: F.mono, size: 24, color: C.mute}); text(mi, 242, 66, '100', {font: F.mono, size: 24, color: C.mute, anchor: 'end'});
  const yet = g.append('g'), yetI = yet.append('g'), yw = 640; rr(yetI, -yw / 2, -105, yw, 210, 14, 'none', {stroke: C.crimson, sw: 9}); rr(yetI, -yw / 2 + 14, -91, yw - 28, 182, 7, 'none', {stroke: C.crimson, sw: 3});
  text(yetI, 0, 62, 'YET?', {font: F.grot, size: 170, weight: 900, color: C.crimson, anchor: 'middle', track: .04});
  const pct = T => T >= T_TICK ? '1%' : '0%';

  return {
    seek(T) {
      const [sx, sy] = shake(T, T_YET + .02, 14); world.attr('transform', `translate(${sx.toFixed(1)} ${sy.toFixed(1)})`);
      faces.forEach(f => {
        const fq = span(T, f.tf, .3), u = fq * fq; show(f.n, T < f.t0 - 1e-6 ? false : fq < 1);
        if (T >= f.t0 && fq < 1) {
          life(f.n, T, f.t0, null, {x: f.x, y: f.y + u * 900, s: 1, from: .5, len: .34, dy: -720, spin: (hash(f.id, 4) - .5) * 40 + u * 300, sway: 4, ph: f.id});
          show(f.n, true);
        }
        if (f.q) { const q = span(T, f.tq, .3), e = POP(q); show(f.q, T >= f.tq); f.q.attr('opacity', clamp(q * 4)).attr('transform', `translate(0 ${(-Math.abs(Math.sin(T * 5 + f.id)) * 9).toFixed(1)}) scale(${(.3 + .7 * e).toFixed(3)})`); }
      });
      // spotlight sweeps across the crowd
      const sw = span(T, T_SPOT, T_YOU - T_SPOT), cx = lerp(-60, 1140, ease(sw)), cy = lerp(1150, 1350, ease(sw));
      const vis = T >= T_SPOT - .05 && T < T_YOU + .3, vo = clamp(span(T, T_SPOT - .05, .1) * 3) * (1 - clamp(span(T, T_YOU, .25))) * .5;
      show(veil, vis); veil.attr('opacity', vo.toFixed(3)); [h1, h2].forEach((h, i) => h.attr('cx', cx.toFixed(1)).attr('cy', cy.toFixed(1)).attr('r', (i ? 330 : 250) + Math.sin(T * 9) * 6));
      // you: big and alone, with the meter above and the YET? stamp below
      const yq = life(you, T, T_YOU + .02, null, {x: 540, y: 1120, s: 2.3, rot: 0, from: .2, len: .42, dy: -250, spin: 25, sway: 4, boby: 8});
      yr.attr('opacity', clamp(yq.q * 3) * (.5 + .5 * Math.abs(Math.sin(T * 7)))).attr('r', 56 + (T % .7) * 26);
      const be = POP(span(T, T_YOU + .15, .32)); show(bub, T >= T_YOU + .15); bub.attr('opacity', clamp(span(T, T_YOU + .15, .1) * 4)).attr('transform', `translate(40 -50) rotate(${((1 - be) * -16).toFixed(1)}) scale(${(.2 + .8 * be).toFixed(3)}) translate(-40 50)`);
      const ge = POP(span(T, T_YOU + .22, .3)); show(bang, T >= T_YOU + .22); bang.attr('opacity', clamp(span(T, T_YOU + .22, .08) * 4)).attr('transform', `translate(0 ${(-Math.abs(Math.sin(T * 9)) * 7).toFixed(1)}) scale(${(.2 + .8 * ge).toFixed(3)})`);
      const cq = clamp(1 - Math.abs(T - T_TICK) / .25);
      life(mt, T, T_YOU + .08, null, {x: 540, y: 690, s: 1.1, rot: -2, from: .4, len: .36, dx: -520, spin: -8, sway: 1.5, boby: 5});
      val.text(pct(T)).attr('transform', `translate(0 ${(-Math.sin(clamp((T - T_TICK) / .3) * Math.PI) * 14).toFixed(1)}) scale(${(1 + .12 * cq).toFixed(3)})`);
      fill.attr('width', (10 + 6 * POP(span(T, T_TICK, .4)) + Math.sin(T * 7) * 1.5).toFixed(1));
      slam(yet, T, T_YET, 540 + sx, 1390 + sy, -8, 1);
    },
    metric(T) { return {label: "know it's possible", value: T < W(54) ? '?' : pct(T)}; },
  };
}
