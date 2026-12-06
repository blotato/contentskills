import {C, F, text, rr, circ, path, pop, xf, NIGHT, span, clamp, ease, POP, lerp, stamp} from '../_sig.js';
import {wid, zoneG, drifters, confetti} from '../_b4.js';
import {tf, vis, flip, shake} from './_fx4.js';
// BEAT 03 "step one" (7.12-9.76 s): "Step one, open Claude Code or ChatGPT Work"
// concept 1: a giant red "1" stamp slams down (rings, confetti, shake)
// concept 2: a dark terminal rises, the "1" shrinks into a badge, "open" is typed, two white name cards flip open into tool windows
// concept 3: whichever name is spoken lights red (Claude Code, then an "or" chip pops and ChatGPT Work takes the highlight)
export function build(ctx) {
  const {st, g, wt} = ctx, n = g.append('g'), Z = zoneG(st, n), tw = s => wt[wid(ctx, s)] - .03;
  const tStep = tw('step'), tOpen = tw('open'), tClaude = tw('claude'), tOr = tw('or'), tChat = tw('chatgpt');
  const dr = drifters(Z, {n: 12, seed: 2});
  const rings = [0, 1].map(() => circ(Z, 540, 880, 10, 'none', {stroke: C.crimson, sw: 9})), conf = confetti(Z, {n: 28, seed: 3, spd: 780, life: 1.2});
  // ---- terminal surface
  const TS = Z.append('g'); rr(TS, -480, -285, 960, 570, 36, NIGHT.bg).attr('filter', st.url('lift'));
  [0, 1, 2].forEach(i => circ(TS, -430 + i * 40, -245, 12, i === 0 ? C.crimson : '#3A3A42'));
  const prompt = text(TS, -440, -192, '', {font: F.mono, size: 34, weight: 500, color: NIGHT.ink}), cur0 = rr(TS, 0, -220, 18, 36, 2, C.crimson);
  // ---- the "1" badge
  const BG = Z.append('g'); stamp(BG, '1', {size: 380, w: 380});
  const OP = Z.append('g'); text(OP, 0, 0, 'open', {font: F.italic, size: 170, color: C.crimson, anchor: 'middle'});
  // ---- the two windows (front: white name card, back: dark window)
  const WIN = (name, fs) => {
    const front = Z.append('g'), back = Z.append('g');
    rr(front, -200, -210, 400, 420, 28, C.card).attr('filter', st.url('lift')); text(front, 0, 16, name, {font: F.grot, size: fs, weight: 800, color: C.ink, anchor: 'middle'});
    const body = rr(back, -200, -210, 400, 420, 28, NIGHT.bg2, {stroke: NIGHT.line, sw: 4}), glow = rr(back, -206, -216, 412, 432, 32, 'none', {stroke: C.crimson, sw: 10});
    const tab = rr(back, -200, -210, 400, 76, 28, NIGHT.line); rr(back, -200, -170, 400, 36, 0, NIGHT.line);
    [0, 1, 2].forEach(i => circ(back, -164 + i * 28, -172, 8, '#55555E'));
    const title = text(back, -70, -160, name, {font: F.grot, size: 32, weight: 800, color: NIGHT.dim});
    const pr = text(back, -170, -80, '', {font: F.mono, size: 34, weight: 500, color: NIGHT.ink}), cur = rr(back, -170, -62, 18, 8, 2, C.crimson);
    [[-10, 300], [50, 230], [110, 280], [170, 160]].forEach(([y, w], i) => rr(back, -170, y, w, 20, 10, i === 0 ? '#4A4A55' : NIGHT.line));
    return {front, back, body, glow, tab, title, pr, cur};
  };
  const A = WIN('Claude Code', 56), B = WIN('ChatGPT Work', 48);
  const chip = Z.append('g'); circ(chip, 0, 0, 36, C.crimson); text(chip, 0, 12, 'or', {font: F.grot, size: 36, weight: 900, color: '#fff', anchor: 'middle'});
  const winSeek = (W, x, T, t0, hotA, hotB, tHotOn) => {
    const bob = Math.sin(T * 2.4 + x) * 9;
    if (T < t0) { const pq0 = span(T, t0 - .27, .24), e0 = .3 + .7 * POP(pq0); tf(W.front, x, 1232 + bob, e0, e0, (1 - POP(pq0)) * -10); vis(W.front, clamp(pq0 * 6)); vis(W.back, 0); return 0; }
    const q = flip(W.front, W.back, T, t0, {x, y: 1232 + bob, s: 1, rot: Math.sin(T * 1.6 + x) * 2.2, len: .36});
    const hot = T >= hotA && T < hotB, k = hot ? POP(span(T, hotA, .3)) : 0;
    W.glow.attr('opacity', hot ? (.65 + .35 * Math.sin(T * 12)) * clamp(k) : 0); W.tab.attr('fill', hot ? C.crimson : NIGHT.line);
    W.title.attr('fill', hot ? '#fff' : NIGHT.dim);
    const pq = span(T, t0 + .25, .3); W.pr.text('> open'.slice(0, Math.floor(pq * 7))); W.cur.attr('x', -170 + Math.floor(pq * 7) * 20.4).attr('opacity', pq > 0 && Math.floor(T * 3.2) % 2 === 0 ? 1 : 0);
    return q;
  };
  return {
    seek(T) {
      dr.seek(T);
      const [sdx, sdy] = shake(T, tStep + .05, 18, .5);
      // badge: slam, then shrink to the corner as the terminal rises
      const bq = span(T, tStep, .3), sq = span(T, tOpen, .4), sp = POP(sq);
      const bs = bq < 1 || sq <= 0 ? 1 + 1.2 * (1 - POP(bq)) : lerp(1, .42, sp);
      tf(BG, lerp(540, 170, sq > 0 ? sp : 0) + sdx, lerp(880, 700, sq > 0 ? sp : 0) + sdy + (sq <= 0 ? Math.sin(T * 4) * 9 : 0), bs, bs, lerp(-6, -12, sp) + (sq <= 0 ? Math.sin(T * 3) * 2.5 : 0)); vis(BG, clamp(bq * 5));
      rings.forEach((r, i) => { const rq = span(T, tStep + i * .12, .5); r.attr('r', 60 + 480 * ease(rq)).attr('opacity', rq > 0 && rq < 1 ? .7 * (1 - rq) : 0); });
      conf.seek(T, tStep, 540, 880);
      // terminal surface and "open"
      pop(TS, T, tOpen - .2, {x: 540, y: 1165 + Math.sin(T * 1.9) * 5, len: .4, from: .75, dy: 520, rot: 0, spin: 0});
      const tq = span(T, tOpen, .3); prompt.text('> open'.slice(0, Math.floor(tq * 7))); cur0.attr('y', -220).attr('x', -440 + Math.floor(tq * 7) * 20.4).attr('opacity', tq > 0 && Math.floor(T * 3.2) % 2 === 0 ? 1 : 0);
      pop(OP, T, tOpen, {x: 620 + Math.sin(T * 2.2) * 8, y: 760, len: .38, from: .3, dy: -60, rot: -3 + Math.sin(T * 1.8) * 2});
      winSeek(A, 300, T, tClaude, tClaude, tChat, 0); winSeek(B, 780, T, tChat, tChat, 1e9, 0);
      pop(chip, T, tOr, {x: 540, y: 1232 + Math.sin(T * 4) * 8, len: .3, from: .1, rot: Math.sin(T * 3) * 6});
    },
    metric(T) { return T >= tChat ? {label: 'tool', value: 'ChatGPT Work', hot: true} : T >= tClaude ? {label: 'tool', value: 'Claude Code', hot: true} : {label: 'step', value: '1'}; },
  };
}
