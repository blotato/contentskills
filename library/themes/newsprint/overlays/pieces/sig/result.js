import {C, F, text, rr, circ, path, draw, stamp, stampSet, span, clamp, ease, smooth, lerp, hash, TAU, NIGHT, wid, zoneG, place, tick, drifters, rays, confetti, bounce, POP, xf, easeIn, scribbleD} from '../_b4.js';
// Beat 'result' (56.8-62.3 s), v4. Concept 1: the dark card that the previous beat pushed up rises into a profile (39.5K followers) while hearts float up the margins all beat long.
// Concept 2: a VIEWS card falls on it (profile is knocked up-left and tilted), a counter ticks to 4.9M, bars climb, a red scribble circles it. Concept 3: both cards are whipped away;
// a brand-deals card with a $ counter (0 -> $2,500+) slams in while bills rain into a heap and three sealed envelopes drop on it, then a BRAND DEALS stamp slams with confetti.
// One focal object at a time; debris is a small floor pile in the bottom 25%. Numbers: 5 million -> shown as 4.9M (almost), $2,500.
export function build(ctx) {
  const {st, a, b} = ctx, w = k => ctx.wt[wid(ctx, k)];
  const tAcc = w('account'), tAlm = w('almost'), tMil = w('million'), tViews = w('views'), tAnd = w('and'), tOver = w('over'), tMoney = w('$2,500'), tBrand = w('brand'), tDeals = w('deals');
  const g = zoneG(st, ctx.g), dr = drifters(g, {n: 12, seed: 14});
  const ray = rays(g, {n: 14, color: C.fog, op: .5});
  const T2 = tAlm - .03, T3 = tAnd - .03;                  // views card lands / everything is whipped away for the money
  const views = T => tick(T, tAlm - .1, tViews + .05, 0, 4.9);
  const money = T => Math.round(tick(T, tMoney - .25, tMoney + .75, 0, 2500));
  const fmt = n => n.toLocaleString('en-US');

  // ---------------------------------------------------------------- hearts in the margins, looping all beat
  const heartD = 'M 0 -4 C -14 -26 -42 -8 0 32 C 42 -8 14 -26 0 -4 Z';
  const hearts = Array.from({length: 14}, (_, i) => { const n = g.append('g'); path(n, heartD, i % 3 ? {fill: C.crimson} : {fill: 'none', stroke: C.crimson, sw: 6}); return {n, i, x: i % 2 ? 1010 - hash(i, 2) * 22 : 70 + hash(i, 2) * 22, per: 1.5 + hash(i, 3) * .9, off: hash(i, 4)}; });

  const toasts = Array.from({length: 7}, (_, i) => { const n = g.append('g'); rr(n, -300, -42, 600, 84, 24, NIGHT.bg).attr('filter', st.url('lift')); circ(n, -250, 0, 26, NIGHT.bg2, {stroke: C.crimson, sw: 4}); rr(n, -205, -20, 200 - (i % 3) * 30, 14, 7, NIGHT.ink); rr(n, -205, 6, 130, 12, 6, NIGHT.dim); rr(n, 170, -24, 110, 48, 24, NIGHT.blue); return n; });
  // ---------------------------------------------------------------- profile card
  const prof = g.append('g'), pi = prof.append('g'); rr(pi, -430, -165, 860, 330, 36, NIGHT.bg).attr('filter', st.url('lift'));
  circ(pi, -330, -10, 76, NIGHT.bg2, {stroke: C.crimson, sw: 7}); circ(pi, -330, -36, 26, NIGHT.dim); path(pi, 'M -376 44 q 46 -64 92 0 v 6 h -92 Z', {fill: NIGHT.dim});
  text(pi, -230, -100, 'your.account', {font: F.grot, size: 40, weight: 800, color: NIGHT.ink});
  const stats = [[-120, 'posts', '26'], [60, 'followers', '39.5K'], [250, 'following', '625']].map(([x, lb, v]) => { text(pi, x, 56, lb, {font: F.grot, size: 28, weight: 600, color: NIGHT.dim, anchor: 'middle'}); return {x, v, t: text(pi, x, 8, '', {font: F.grot, size: 66, weight: 900, color: NIGHT.ink, anchor: 'middle'})}; });
  rr(pi, -230, 100, 300, 22, 11, NIGHT.ink); rr(pi, -230, 136 - 4, 200, 18, 9, NIGHT.dim);
  const follow = rr(pi, 190, 94, 190, 56, 28, NIGHT.blue); text(pi, 285, 132, 'Follow', {font: F.grot, size: 30, weight: 800, color: C.card, anchor: 'middle'});

  // ---------------------------------------------------------------- views card
  const chart = g.append('g'), ci = chart.append('g'); rr(ci, -430, -185, 860, 370, 36, NIGHT.bg).attr('filter', st.url('lift'));
  text(ci, -392, -126, 'Views', {font: F.grot, size: 36, weight: 800, color: NIGHT.ink}); text(ci, -392, -86, 'a month', {font: F.mono, size: 28, weight: 500, color: NIGHT.dim});
  const vNum = text(ci, -392, 70, '0.0M', {font: F.grot, size: 180, weight: 900, color: NIGHT.ink});
  const BARS = 12, bars = Array.from({length: BARS}, (_, i) => rr(ci, 62 + i * 31, 150, 21, 0, 6, i >= BARS - 3 ? C.crimson : NIGHT.ink === '#F4F2EE' ? '#F4F2EE' : '#F4F2EE'));
  const ring = path(ci, scribbleD(250, 112, 5), {stroke: C.crimson, sw: 9}); xf(ring, -230, 8, 1, -3);
  const arrow = path(ci, 'M 70 40 L 190 -20 L 250 10 L 400 -100 M 400 -100 L 360 -96 M 400 -100 L 396 -58', {stroke: C.crimson, sw: 8});

  // ---------------------------------------------------------------- money
  const cash = g.append('g'), ki = cash.append('g'); rr(ki, -430, -150, 860, 300, 36, C.card).attr('filter', st.url('lift'));
  text(ki, -392, -86, '// brand deals · paid out', {font: F.mono, size: 28, weight: 500, color: '#8A857C'});
  const mNum = text(ki, -392, 62, '$0', {font: F.grot, size: 170, weight: 900, color: C.crimson});
  const dots = [0, 1, 2].map(i => circ(ki, 270 + i * 56, -92, 20, null, {stroke: C.ink, sw: 5}));
  const checks = [0, 1, 2].map(i => circ(ki, 270 + i * 56, -92, 20, C.ink));
  const bills = Array.from({length: 13}, (_, i) => { const n = g.append('g'); rr(n, -105, -55, 210, 110, 14, C.card, {stroke: C.ink, sw: 5}).attr('filter', st.url('lift')); rr(n, -88, -38, 176, 76, 8, 'none', {stroke: C.ink, sw: 2.5}); circ(n, 0, 0, 30, i % 3 ? C.crimson : C.ink); text(n, 0, 16, '$', {font: F.grot, size: 44, weight: 900, color: C.card, anchor: 'middle'}); return n; });
  const envs = [0, 1, 2].map(i => { const n = g.append('g'); rr(n, -120, -78, 240, 156, 14, C.card, {stroke: C.ink, sw: 6}).attr('filter', st.url('lift')); path(n, 'M -120 -72 L 0 18 L 120 -72', {stroke: C.ink, sw: 6}); circ(n, 0, 18, 26, C.crimson); text(n, 0, 30, '$', {font: F.grot, size: 36, weight: 900, color: C.card, anchor: 'middle'}); return n; });
  const deals = stamp(g, 'BRAND DEALS', {size: 78}), cf = confetti(g, {n: 30, seed: 31});


  return {
    seek(T) {
      dr.seek(T);
      hearts.forEach(h => { const u = (((T - a) / h.per + h.off) % 1 + 1) % 1, y = 1440 - u * 880; xf(h.n, h.x + Math.sin(u * 8 + h.i) * 16, y, .7 + .5 * Math.sin(u * Math.PI), Math.sin(u * 6 + h.i) * 16).attr('opacity', (Math.sin(u * Math.PI) * 1).toFixed(3)); });
      // ---- concept 1: profile rises from the stub, then is knocked aside
      place(prof, T, {x: 540, y: 880, s: 1.05, t0: a - .12, len: .34, from: .4, fy: 330, spin: -4, rot: -1, idle: {ay: 7, ar: 1.2, f: .55}, out: {t: T2, len: .3, dx: -1000, dy: -90, rot: -28}});
      const fq = ease(span(T, a, .5)); stats.forEach(s => s.t.text(s.v === '39.5K' ? (39.5 * fq).toFixed(1) + 'K' : s.v === '26' ? String(Math.round(26 * fq)) : String(Math.round(625 * fq))));
      follow.attr('fill', T > tAcc ? C.crimson : NIGHT.blue);
      toasts.forEach((n, i) => place(n, T, {x: [230, 540, 850, 380, 700, 120, 960][i], y: i < 3 ? 1428 : i < 5 ? 1368 : 1398, s: .6, t0: a + .3 + i * .22, len: .7, mode: 'fall', fy: -620, spin: i % 2 ? 22 : -22, rot: (i - 3) * 3, idle: {ar: 1.4, ay: 3, f: .6}, seed: i}));
      // ---- concept 2: views card falls
      place(chart, T, {x: 540, y: 940, s: 1.08, t0: T2, len: .8, mode: 'fall', fy: -640, spin: -12, rot: 2, idle: {ay: 6, ar: 1, f: .6}, out: {t: T3, len: .3, dx: 1000, rot: 40}});
      const v = views(T); vNum.text(v.toFixed(1) + 'M');
      bars.forEach((r, i) => { const hh = (30 + i * 14 + 8 * Math.sin(T * 6 + i)) * ease(span(T, T2 + .2 + i * .04, .4)); r.attr('y', (150 - hh).toFixed(1)).attr('height', Math.max(0, hh).toFixed(1)); });
      draw(ring, span(T, tMil - .03, .35)); ring.style('display', T >= tMil - .03 ? null : 'none'); draw(arrow, span(T, T2 + .25, .5));
      // ---- concept 3: money
      place(cash, T, {x: 540, y: 880, s: 1.1, t0: T3 + .12, len: .34, from: .4, fy: -420, spin: 8, rot: -1.5, idle: {ay: 6, ar: 1, f: .6}});
      const m = money(T); mNum.text('$' + fmt(m) + (m >= 2500 ? '+' : ''));
      checks.forEach((c, i) => { const q = span(T, tMoney + .25 + i * .22, .3); c.attr('opacity', q > 0 ? 1 : 0).attr('transform', `translate(${270 + i * 56} -92) scale(${(.4 + .6 * POP(q)).toFixed(3)}) translate(${-270 - i * 56} 92)`); });
      bills.forEach((n, i) => { const row = i < 7 ? 0 : 1, c = row ? i - 7 : i, side = c % 2 ? 1 : -1; place(n, T, {x: row ? 190 + c * 135 : 120 + c * 135, y: row ? 1335 : 1415, s: .85, t0: tOver - .03 + i * .1, len: .55, from: .5, fx: side * 800, fy: -150, spin: side * 50, rot: (i - 6) * 5, idle: {ar: 2.2, ay: 3, f: .6}, seed: i}); });
      envs.forEach((n, i) => { const side = i % 2 ? 1 : -1; place(n, T, {x: 330 + i * 210, y: 1262 - (i % 2) * 20, s: .9, t0: tBrand - .03 + i * .16, len: .55, from: .5, fx: side * 800, fy: -120, spin: side * 40, rot: (i - 1) * 9, idle: {ar: 2, ay: 4, f: .7}, seed: i + 5}); });
      ray.seek(T, tDeals - .03, 540, 900, 8);
      if (T >= tDeals - .03) { stampSet(deals, T, tDeals - .03, 540, 1125, -7, 1); deals.style('display', null); } else deals.style('display', 'none');
      cf.seek(T, tDeals - .03, 540, 1125);

    },
    metric(T) { return T < T2 ? {label: 'followers', value: '39.5K'} : T < T3 ? {label: 'views · a month', value: views(T).toFixed(1) + 'M', hot: true} : {label: 'brand deals', value: '$' + fmt(money(T)) + (money(T) >= 2500 ? '+' : ''), hot: true}; }
  };
}
