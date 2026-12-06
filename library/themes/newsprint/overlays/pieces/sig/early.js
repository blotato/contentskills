import {C, F, text, rr, circ, path, pop, stamp, stampSet, xf, NIGHT, span, clamp, ease, glide, smooth, hash, draw, TAU, POP, measure} from '../_sig.js';
// BEAT 04 "early" (9.0-12.3 s), v4 re-author: "Right now, AI animated reels are where early TikTok was."
// concept 1: the big phone (carried from the months beat) runs an endless AI-reel feed; NOW pill, then AI / animated / reels tags spring onto it
// concept 2: on "are" the feed REWINDS (reverse scroll), a clock spins backwards, the NOW pill is knocked off and tumbles to the floor, the phone shoves left; EARLY stamp slams on its word
// concept 3: a second, older looking TikTok phone BOUNCES down onto the clock, a red = slams between the two phones; a white prompt bar whips in at the end (hand-off)
const idx = (c, s, from = c.w0) => { for (let i = from; i < c.w1; i++) if (c.words[i].toLowerCase().startsWith(s)) return i; return c.w0; };
const bounce = x => { x = clamp(x); const n = 7.5625, d = 2.75; if (x < 1 / d) return n * x * x; if (x < 2 / d) return n * (x -= 1.5 / d) * x + .75; if (x < 2.5 / d) return n * (x -= 2.25 / d) * x + .9375; return n * (x -= 2.625 / d) * x + .984375; };
const slide = (n, T, t0, {x, y, dx = -760, dy = 0, rot = 0, s = 1, len = .34, tilt = -9}) => { const q = span(T, t0, len), e = POP(q); xf(n, x + (1 - e) * dx, y + (1 - e) * dy, s * (.7 + .3 * e), rot + (1 - e) * tilt).attr('opacity', clamp(q * 8)); return q; };
const PITCH = 270, NC = 6, mod = (x, m) => ((x % m) + m) % m;
function phone(st, parent, id, {body, screen, card, ink, ai}) {
  const G = parent.append('g'); G.append('defs').append('clipPath').attr('id', id).append('rect').attr('x', -184).attr('y', -364).attr('width', 368).attr('height', 728).attr('rx', 48);
  rr(G, -200, -380, 400, 760, 60, body, {stroke: '#3A3A42', sw: 4}).attr('filter', st.url('lift')); rr(G, -184, -364, 368, 728, 48, screen);
  const feed = G.append('g').attr('clip-path', `url(#${id})`), cards = Array.from({length: NC}, (_, j) => {
    const c = feed.append('g'); rr(c, -160, -125, 320, 250, 22, card); circ(c, 0, -22, 46, C.crimson); path(c, 'M-14 -46L-14 2L28 -22Z', {fill: '#fff'}); rr(c, -120, 66, 220 - j % 3 * 40, 16, 8, ink, {op: .5}); rr(c, -120, 96, 150 - j % 2 * 30, 16, 8, ink, {op: .3});
    if (ai) { rr(c, -146, -112, 64, 38, 12, C.crimson); text(c, -114, -85, 'AI', {font: F.grot, size: 26, weight: 800, color: '#fff', anchor: 'middle'}); } else circ(c, -126, -90, 14, ink, {op: .6});
    return c;
  });
  rr(G, -60, -372, 120, 26, 13, '#000');
  return {G, scroll: off => cards.forEach((c, j) => xf(c, 0, -364 - 135 + mod(j * PITCH - off, NC * PITCH), 1, 0))};
}
const pill = (st, parent, str, fill, color, size = 38, stroke = null) => { const g = parent.append('g'), w = measure(str, size, {font: F.grot, weight: 900}) + 64; rr(g, -w / 2, -size * .85, w, size * 1.7, size * .85, fill, stroke ? {stroke, sw: 5} : {}).attr('filter', st.url('lift')); text(g, 0, size * .36, str, {font: F.grot, size, weight: 900, color, anchor: 'middle'}); return g; };
export function build(ctx) {
  const {st, g, a, b, wt} = ctx, n = g.append('g'), tw = s => wt[idx(ctx, s)] - .03, tm = s => wt[idx(ctx, s)];
  const tNow = tw('now'), tAI = tw('ai'), tAnim = tw('animated'), tReels = tw('reels'), tAre = tw('are'), tEarly = tm('early'), tTik = tw('tiktok'), tWhere = tw('where'), tWas = tm('was');
  n.append('defs');
  const P2 = phone(st, n, st.uid('ea4s2'), {body: '#1c1c1c', screen: '#EDE9E1', card: C.card, ink: C.ink, ai: false});
  const CK = n.append('g'); circ(CK, 0, 0, 150, '#fff', {stroke: C.ink, sw: 10}).attr('filter', st.url('lift')); for (let i = 0; i < 12; i++) { const an = i / 12 * TAU; path(CK, `M${Math.cos(an) * 122} ${Math.sin(an) * 122}L${Math.cos(an) * 138} ${Math.sin(an) * 138}`, {stroke: C.ink, sw: i % 3 ? 4 : 8}); }
  const hh = CK.append('g'), mh = CK.append('g'); path(hh, 'M0 0L0 -78', {stroke: C.ink, sw: 12}); path(mh, 'M0 0L0 -112', {stroke: C.crimson, sw: 8}); circ(CK, 0, 0, 12, C.ink);
  const AR = n.append('g'); [0, 70].forEach(x => path(AR, `M${x + 50} -42L${x} 0L${x + 50} 42Z`, {fill: C.crimson}));
  const P1 = phone(st, n, st.uid('ea4s1'), {body: NIGHT.bg, screen: NIGHT.bg2, card: '#26262c', ink: '#fff', ai: true}), tagG = P1.G.append('g');
  const tAIp = pill(st, tagG, 'AI', C.crimson, '#fff', 50), tAn = pill(st, tagG, 'animated', C.ink, '#fff', 44), tRl = pill(st, tagG, 'reels', '#fff', C.crimson, 46, C.crimson);
  const tkc = pill(st, P2.G, 'TikTok', C.ink, '#fff', 44), nowP = n.append('g'), npl = pill(st, nowP, 'NOW', C.crimson, '#fff', 40); circ(npl, -62, 0, 9, '#fff');
  const stp = stamp(P2.G, 'EARLY', {size: 90}); rr(stp, -230, -82, 460, 164, 12, '#fff', {op: .9}).lower();
  const eq = n.append('g'); rr(eq, -65, -75, 130, 150, 36, C.crimson).attr('filter', st.url('lift')); rr(eq, -40, -38, 80, 18, 8, '#fff'); rr(eq, -40, 20, 80, 18, 8, '#fff');
  return {
    seek(T) {
      const shove = POP(span(T, tAre, .45)), x1 = 540 + (270 - 540) * shove, y1 = 1000 + Math.sin(T * 2.2) * 8;
      const off = 600 * (Math.min(T, tAre) - a) - 1400 * clamp(T - tAre, 0, tTik - tAre) + 420 * Math.max(0, T - tTik);
      P1.scroll(off); xf(P1.G, x1, y1, .6 + .4 * POP(span(T, a - .03, .35)), Math.sin(T * 1.9) * 2.2 + (T >= tAre ? Math.sin((T - tAre) * 30) * 3 * Math.exp(-5 * (T - tAre)) : 0)).attr('opacity', clamp(span(T, a - .03, .35) * 6));
      // tags
      [[tAIp, tAI, -150, -300, -8, -300, -60], [tAn, tAnim, 150, -40, 5, 360, -30], [tRl, tReels, -140, 230, -5, -360, 60]].forEach(([nd, t, x, y, r, dx, dy]) => slide(nd, T, t, {x, y: y + Math.sin(T * 3 + x) * 6, dx, dy, rot: r, len: .34, tilt: dx > 0 ? 12 : -12}));
      // NOW pill, knocked off on 'are'
      const nq = span(T, tNow, .34); if (T < tAre) slide(nowP, T, tNow, {x: 720, y: 650 + Math.sin(T * 3) * 4, dx: 400, dy: -60, rot: 4, len: .34, tilt: 10});
      else { const q = span(T, tAre, .9); xf(nowP, 720 + (110 - 720) * ease(q * 1.1), 650 + (1430 - 650) * q * q - 260 * 4 * q * (1 - q), 1, 4 + 700 * (1 - q) - 20 * q).attr('opacity', 1); }
      // clock rewinds, swallowed by the TikTok phone
      const cq = span(T, tAre, .38), swallow = span(T, tWhere + .4, .2);
      xf(CK, 810, 960 + Math.sin(T * 4) * 8, (.2 + .8 * POP(cq)) * (1 - ease(swallow)), 0).attr('opacity', cq > 0 && swallow < 1 ? 1 : 0); mh.attr('transform', `rotate(${(-T * 900).toFixed(1)})`); hh.attr('transform', `rotate(${(-T * 75).toFixed(1)})`);
      const aq = span(T, tAre + .1, .3); xf(AR, 760 - ((T * 160) % 60), 1170, .3 + .7 * POP(aq), 0).attr('opacity', aq > 0 && swallow < 1 ? 1 : 0);
      stampSet(stp, T, tEarly, 0, 190, -8, 1);
      // TikTok phone bounces down
      const dq = span(T, tWhere, .5), de = bounce(dq); P2.scroll(T * 380 + 99); xf(P2.G, 810, 1000 + (1 - de) * -900 + Math.sin(T * 2.4) * 8, 1, (1 - de) * 10 + Math.sin(T * 2.1 + 1) * 2.2).attr('opacity', dq > 0 ? 1 : 0);
      slide(tkc, T, tTik, {x: 0, y: -330, dx: 0, dy: -200, rot: -3, len: .3, tilt: 6});
      // = slams between the phones
      const eqq = span(T, tWas, .3), ee = POP(eqq); xf(eq, 540, 1000 + Math.sin(T * 3) * 6, (1 + (1 - ee) * 1.6) * (.9 + .1 * Math.sin(T * 6)), -6 + (1 - ee) * 20).attr('opacity', clamp(eqq * 4));
    },
    metric(T) { return {label: 'reels', value: T >= tTik ? 'then' : T >= tAre ? 'rewind' : 'now'}; },
  };
}
