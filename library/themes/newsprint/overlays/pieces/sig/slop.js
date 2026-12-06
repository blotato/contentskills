import {C, F, text, rr, circ, path, draw, xf, span, clamp, ease, POP, hash, lerp, TAU, NIGHT, card, stamp, show, toss, life, shake, person, slam} from './_b4.js';

// BEAT 'slop' (25.0-32.1), re-authored v4. FOUR CONCEPTS, each one swallows the one before:
//  1. a RAIN of grey, identical "AI" reel cards pours down and heaps up (ink drips run off them), AI SLOP stamp slams on "slop"
//  2. on "Mine" ONE clean white phone smashes down, the grey cards are flung away in every direction, MINE stamp slams on its corner
//  3. on "system" the phone is thrown off and a dark SYSTEM box slams in; "isn't one prompt": a prompt bar whips in and a red scribble X crosses it out, then it is flicked away
//  4. on "221" the counter in the box ticks to 221 while FILES RAIN down, tumble, pile up past the box; a 221 FILES stamp slams on "files".
const NAMES = ['SKILL.md', 'patterns.md', 'motion.py', 'hooks.md', 'craft.py', 'tts.py', 'mindset.md', 'captions.js', 'pacing.md', 'render.py', 'beats.md', 'rules.md'];
const NC = 24, NF = 84;
export function build(ctx) {
  const {st, g, a, wt} = ctx, W = i => wt[i];
  const T_SLOP = W(88) - .03, T_MINE = W(89) - .03, T_MST = W(89), T_SYS = W(93) - .03, T_BAR = W(96) - .03, T_X = W(97) - .03, T_BARX = W(98) + .12, T_CNT = W(99), T_FILES = W(99) - .03, T_221 = W(100), T_STAMP = W(101);

  // ---- 1: grey feed cards
  const cards = [], cg = g.append('g'), grey = ['#CFCBC3', '#C9C5BD', '#C3BFB7'];
  for (let i = 0; i < NC; i++) {
    const col = i % 6, row = (i / 6) | 0, h = k => hash(i, k + 80), n = cg.append('g');
    rr(n, -85, -135, 170, 270, 20, grey[i % 3]).attr('filter', st.url('lift')); rr(n, -73, -100, 146, 190, 12, '#B5B0A7');
    circ(n, 0, -30, 34, '#A39E95'); path(n, 'M-18 0 Q0 12 18 0', {stroke: '#7A736C', sw: 5}); circ(n, -12, -38, 5, '#7A736C'); circ(n, 12, -38, 5, '#7A736C');
    path(n, 'M-16 40 L22 62 L-16 84 Z', {fill: '#E8E5DF'}); rr(n, -73, -126, 56, 30, 15, C.crimson); text(n, -45, -104, 'AI', {font: F.grot, size: 26, weight: 900, color: '#fff', anchor: 'middle'});
    const drip = i % 3 === 0 ? rr(n, -50 + (i % 2) * 70, 130, 12, 4, 6, '#8F8A81') : null;
    const ang = hash(i, 90) * TAU;
    cards.push({n, drip, t0: a - .05 + Math.pow(i / NC, .8) * 2.0 * (h(1) * .3 + .85), lx: 135 + col * 150 + (h(2) - .5) * 40, ly: 820 + row * 150 + (h(3) - .5) * 30, rot1: (h(4) - .5) * 24, ph: h(5) * TAU, tf: T_MINE + .1 + hash(i, 6) * .12, fa: Math.atan2(h(7) - .5, h(8) - .5) + ang * 0, ang});
  }
  const slop = stamp(g, 'AI SLOP', {size: 110});
  // ---- 2: clean phone
  const ph = g.append('g'), pi = ph.append('g'); card(st, pi, -190, -340, 380, 680, {r: 58, fill: NIGHT.bg}); rr(pi, -177, -327, 354, 654, 47, '#F7F5F1'); rr(pi, -48, -314, 96, 22, 11, NIGHT.bg);
  text(pi, -146, -230, 'I grew to', {font: F.grot, size: 44, weight: 800, color: C.ink}); text(pi, -146, -134, '40,000', {font: F.italic, size: 112, color: C.crimson});
  const pc = path(pi, 'M-146 120 C -90 110, -60 40, -10 10 S 80 -20, 146 -60', {stroke: C.ink, sw: 8}), pd = circ(pi, 146, -60, 14, C.crimson);
  circ(pi, -100, 230, 38, C.crimson); text(pi, -100, 245, '✓', {font: F.grot, size: 46, weight: 900, color: '#fff', anchor: 'middle'}); rr(pi, -40, 208, 150, 16, 8, C.fog); rr(pi, -40, 236, 100, 16, 8, C.fog);
  const mine = stamp(g, 'MINE', {size: 100});
  // ---- 3: the system box + crossed-out prompt bar
  const box = g.append('g'), bi = box.append('g');
  rr(bi, -300, -140, 600, 280, 34, NIGHT.bg).attr('filter', st.url('lift')); rr(bi, -300, -140, 600, 18, 9, C.crimson);
  text(bi, -262, -84, '// the system', {font: F.mono, size: 28, color: NIGHT.dim}); text(bi, -262, 52, 'the system', {font: F.grot, size: 92, weight: 900, color: NIGHT.ink});
  text(bi, 262, 100, '// behind every reel', {font: F.mono, size: 28, color: NIGHT.dim, anchor: 'end'}); circ(bi, 208, -10, 52, 'none', {stroke: NIGHT.line, sw: 5}); const needle = path(bi, 'M208 -10 L208 -52', {stroke: C.crimson, sw: 6});
  const bar = g.append('g'), bri = bar.append('g'); rr(bri, -380, -46, 760, 92, 46, C.card).attr('filter', st.url('lift')); rr(bri, -380, -46, 760, 92, 46, 'none', {stroke: C.ink, sw: 3});
  text(bri, -340, 14, '› one prompt', {font: F.mono, size: 40, weight: 600, color: C.ink});
  const x1 = path(bri, 'M-330 -50 L330 54', {stroke: C.crimson, sw: 14}), x2 = path(bri, 'M-330 56 L330 -50', {stroke: C.crimson, sw: 14});
  // ---- 4: files + stamp (files drawn BEFORE the box so the box stays on top)
  const files = [], fg = g.append('g');
  for (let i = 0; i < NF; i++) { const n = fg.append('g'), red = i % 5 === 1, h = k => hash(i, k + 120);
    rr(n, -105, -24, 210, 48, 9, red ? C.crimson : C.card, {stroke: red ? C.crimson : C.rule, sw: 2}); rr(n, -92, -13, 18, 24, 3, 'none', {stroke: red ? '#fff' : C.ink, sw: 2}); text(n, -62, 8, NAMES[i % NAMES.length], {font: F.mono, size: 24, weight: 500, color: red ? '#fff' : C.ink});
    files.push({n, t0: i < 22 ? T_SYS + .15 + i * .06 : T_FILES + (i - 22) * .022, sx: 120 + h(1) * 840, lx: 125 + h(2) * 830, ly: 1270 + h(3) * 180, spin: (h(4) - .5) * 500, rot1: (h(5) - .5) * 50, ph: h(6) * TAU}); }
  const big = g.append('g'), bgi = big.append('g'); const cnt = text(bgi, 0, 90, '0', {font: F.grot, size: 230, weight: 900, color: C.crimson, anchor: 'middle'}); text(bgi, 0, 170, 'files', {font: F.italic, size: 96, color: C.ink, anchor: 'middle'}); const st221 = big;
  [cg, fg, slop, ph, mine, box, bar, st221].forEach(n => n.raise());

  const nCnt = T => Math.round(221 * ease(span(T, T_CNT, T_221 + .12 - T_CNT)));
  return {
    seek(T) {
      const [sx, sy] = [shake(T, T_MINE + .12, 14), shake(T, T_SYS + .12, 12), shake(T, T_SLOP, 8)].reduce((u, v) => [u[0] + v[0], u[1] + v[1]], [0, 0]);
      // 1: cards
      cards.forEach((c, i) => {
        const f = toss(T, c.t0, .5, 100 + hash(i, 15) * 880, 520, c.lx, c.ly, {arc: 70, spin: (hash(i, 16) - .5) * 540, rot1: c.rot1, amp: 16}), fl = span(T, c.tf, .5), u = fl * fl;
        if (T < c.t0 - 1e-6 || fl >= 1) { show(c.n, false); return; } show(c.n, true);
        let x = f.x, y = f.y + (f.q >= 1 ? Math.cos(T * 1.3 + c.ph) * 5 : 0), r = f.rot + (f.q >= 1 ? Math.sin(T * 2.1 + c.ph) * 3 : 0), s = .3 + .7 * POP(span(T, c.t0, .3)), op = clamp(span(T, c.t0, .25) * 5);
        if (fl > 0) { const dx = x - 540, dy = y - 1050, d = Math.hypot(dx, dy) || 1; x += dx / d * 1300 * u; y += dy / d * 1300 * u; r += u * 500 * (hash(i, 17) < .5 ? -1 : 1); }
        xf(c.n, x + sx, y + sy, s, r).attr('opacity', op.toFixed(3));
        if (c.drip) { const h = clamp((T - c.t0 - .5) * 90, 4, 110); c.drip.attr('height', h.toFixed(1)).attr('rx', 6); }
      });
      slam(slop, T, T_SLOP, 560 + sx, 1010 + sy, -8, 1); show(slop, T >= T_SLOP && T < T_MINE + .04);
      // 2: phone
      life(ph, T, T_MINE, T_SYS - .14, {x: 540 + sx, y: 1060 + sy, s: 1, rot: -2, from: .5, len: .3, dy: -1000, spin: 10, sway: 1.2, boby: 6, ex: {dx: -1100, dy: -300, rot: -70, len: .38}});
      const pp = ease(span(T, T_MINE + .3, .6)); draw(pc, pp); pd.attr('opacity', clamp(pp * 5));
      slam(mine, T, T_MST, 690 + sx, 800 + sy, 9, 1); show(mine, T >= T_MST && T < T_SYS - .14);
      // 3: system box
      life(box, T, T_SYS, T_BAR - .08, {x: 540 + sx, y: 1060 + sy, s: 1.2, rot: 0, from: .4, len: .34, dy: -900, spin: -8, sway: .8, boby: 5, ex: {dx: -800, dy: 700, rot: -40, len: .3}});
      cnt.text(String(nCnt(T))); needle.attr('transform', `rotate(${(T * 220).toFixed(0)} 208 -10)`);
      life(bar, T, T_BAR, T_BARX, {x: 540, y: 1000, s: 1, rot: -3, from: .6, len: .3, dx: -1000, spin: -6, sway: 1, boby: 5, ex: {dx: 900, dy: -500, rot: 40, len: .35}});
      const bx = ease(span(T, T_X, .22)), bx2 = ease(span(T, T_X + .12, .22));
      draw(x1, bx); draw(x2, bx2); ;
      // 4: files
      files.forEach(f => { const t = toss(T, f.t0, .55, f.sx, 540, f.lx, f.ly, {arc: 60, spin: f.spin, rot1: f.rot1, amp: 16}); show(f.n, T >= f.t0 - 1e-6); if (T >= f.t0) xf(f.n, t.x, t.y + (t.q >= 1 ? Math.cos(T * 1.3 + f.ph) * 4 : 0), .5 + .5 * POP(span(T, f.t0, .28)), t.rot + (t.q >= 1 ? Math.sin(T * 2.1 + f.ph) * 3 : 0)).attr('opacity', clamp(span(T, f.t0, .2) * 5)); });
      life(big, T, T_CNT, null, {x: 540, y: 950, s: 1, rot: -3, from: .3, len: .34, dy: -300, spin: 10, sway: 2, boby: 8});
    },
    metric(T) { return T < T_SYS ? {label: 'looks like', value: T < T_MST ? 'AI' : 'MINE', hot: T >= T_MST} : {label: 'behind it', value: `${nCnt(T)} files`}; },
  };
}
