import {C, F, text, rr, circ, path, NIGHT, span, clamp, ease, POP, lerp, stamp, tf, vis, shake, wid, confetti, camKeys, zoneW, appWin} from './_h2.js';
// BEAT 03 "step one" (7.12-9.76 s): "Step one, open Claude Code or ChatGPT Work"
// A giant "1" slams, shrinks to a badge above two app windows: a dark terminal window that opens on "open" and types `$ claude` (Claude Code), and a light chat window with bubbles,
// an input bar and Chat / Work tabs (ChatGPT Work). Camera: push in on the terminal, pan across to the chat window on "or", pull back to show both.
const AX = 40, BX = 560, WY = 790, WW = 480, WH = 620;
export function build(ctx) {
  const {st, g, wt} = ctx, root = g.append('g'), Z = zoneW(st, root), tw = s => wt[wid(ctx, s)] - .03;
  const tStep = tw('step'), tOpen = tw('open'), tClaude = tw('claude'), tCode = tw('code'), tOr = tw('or'), tChat = tw('chatgpt'), tWork = tw('work');
  // ---- window A: terminal
  const A = Z.append('g'), Ai = A.append('g').attr('transform', `translate(${-WW / 2} ${-WH / 2})`), Aw = appWin(st, Ai, WW, WH);
  const aTitle = text(Aw, 120, 38, 'Claude Code', {font: F.mono, size: 28, weight: 700, color: NIGHT.dim});
  text(Aw, 24, 128, '$', {font: F.mono, size: 32, weight: 700, color: C.crimson}); const cmd = text(Aw, 54, 128, '', {font: F.mono, size: 32, weight: 500, color: NIGHT.ink}), cur = rr(Aw, 54, 100, 16, 36, 2, C.crimson);
  const box = Aw.append('g'); rr(box, 24, 176, 432, 150, 18, NIGHT.bg2, {stroke: C.crimson, sw: 4}); text(box, 48, 262, '>_', {font: F.mono, size: 52, weight: 700, color: C.crimson}); text(box, 130, 252, 'Claude Code', {font: F.grot, size: 36, weight: 800, color: NIGHT.ink}); text(box, 130, 298, 'ready', {font: F.mono, size: 26, color: NIGHT.dim});
  [0, 1, 2].forEach(i => rr(Aw, 24, 366 + i * 40, 380 - i * 90, 18, 9, i === 0 ? '#4A4A55' : NIGHT.line));
  rr(Aw, 24, 506, 432, 66, 16, NIGHT.line); text(Aw, 44, 548, '>', {font: F.mono, size: 34, weight: 700, color: C.crimson}); const cur2 = rr(Aw, 74, 522, 16, 34, 2, NIGHT.ink);
  const disc = Aw.append('g'); circ(disc, 436, 28, 22, C.crimson); text(disc, 436, 39, '1', {font: F.grot, size: 30, weight: 900, color: '#fff', anchor: 'middle'});
  const glowA = rr(Aw, -6, -6, WW + 12, WH + 12, 30, 'none', {stroke: C.crimson, sw: 8});
  // ---- window B: chat
  const B = Z.append('g'), Bi = B.append('g').attr('transform', `translate(${-WW / 2} ${-WH / 2})`), Bw = appWin(st, Bi, WW, WH, {bg: C.card, line: C.fog});
  const bTitle = text(Bw, 120, 38, 'ChatGPT', {font: F.grot, size: 30, weight: 800, color: C.ink});
  const tabs = Bw.append('g'); rr(tabs, 24, 76, 140, 56, 28, C.fog); text(tabs, 94, 114, 'Chat', {font: F.grot, size: 30, weight: 700, color: C.ink, anchor: 'middle'});
  const wTab = Bw.append('g').attr('transform', 'translate(0 0)'), wBg = rr(wTab, 176, 76, 150, 56, 28, C.fog), wTx = text(wTab, 251, 114, 'Work', {font: F.grot, size: 30, weight: 700, color: C.ink, anchor: 'middle'});
  const bub = [[24, 170, 300, 'a', 3], [156, 296, 300, 'u', 2], [24, 396, 340, 'a', 3]].map(([x, y, w, k, n]) => { const b = Bw.append('g'); const h = 26 + n * 30; rr(b, x, y, w, h, 22, k === 'u' ? C.crimson : C.fog); for (let i = 0; i < n; i++) rr(b, x + 22, y + 22 + i * 30, (w - 44) - (i === n - 1 ? 90 : 0), 14, 7, k === 'u' ? '#fff' : C.mute).attr('opacity', .8); return {b, y}; });
  rr(Bw, 24, 530, 380, 64, 32, C.fog); circ(Bw, 438, 562, 30, C.crimson); path(Bw, 'M428 570 L438 552 L448 570', {stroke: '#fff', sw: 6}); const cur3 = rr(Bw, 46, 546, 14, 32, 2, C.ink);
  const glowB = rr(Bw, -6, -6, WW + 12, WH + 12, 30, 'none', {stroke: C.crimson, sw: 8});
  // ---- the "1" and the or chip
  const BG = Z.append('g'), bgIn = BG.append('g'); stamp(bgIn, '1', {size: 380, w: 380}); const stepL = text(bgIn, 0, -210, 'STEP', {font: F.mono, size: 64, weight: 700, color: C.crimson, anchor: 'middle', track: .1});
  const rings = [0, 1].map(() => circ(Z, 540, 960, 10, 'none', {stroke: C.crimson, sw: 9})), conf = confetti(Z, {n: 28, seed: 3, spd: 780, life: 1.2});
  const chip = Z.append('g'); circ(chip, 0, 0, 46, C.crimson).attr('stroke', C.paper).attr('stroke-width', 6); text(chip, 0, 14, 'or', {font: F.grot, size: 42, weight: 900, color: '#fff', anchor: 'middle'});
  const cam = camKeys([[7.0, 0, 0, 1], [7.55, 0, 0, 1.04], [7.8, 270, -40, 1.3], [8.45, 270, -40, 1.3], [8.98, -270, -40, 1.3], [9.4, -270, -40, 1.3], [9.68, 0, 0, 1]]);
  return {
    cam,
    seek(T) {
      const [sdx, sdy] = shake(T, tStep + .05, 18, .5);
      // "1": slam, then shrink to the badge above window A
      const bq = span(T, tStep, .3), sq = span(T, tOpen - .1, .4), sp = POP(sq), shr = sq > 0 ? sp : 0, s0 = bq < 1 ? 1 + 1.2 * (1 - POP(bq)) : 1, bs = lerp(s0, .27, shr);
      tf(BG, lerp(540, 110, shr) + sdx * (1 - shr), lerp(1010, 705, shr) + sdy * (1 - shr) + (sq <= 0 ? Math.sin(T * 4) * 9 : 0), bs, bs, lerp(-6, -10, shr) + (sq <= 0 ? Math.sin(T * 3) * 2.5 : 0)); vis(BG, clamp(bq * 5));
      stepL.attr('opacity', 1 - clamp(sq * 3)); vis(bgIn, 1 - clamp((sq - .55) * 4)); disc.attr('opacity', clamp(sq * 2 - .6));
      rings.forEach((r, i) => { const rq = span(T, tStep + i * .12, .5); r.attr('r', 60 + 480 * ease(rq)).attr('opacity', rq > 0 && rq < 1 ? .7 * (1 - rq) : 0); }); conf.seek(T, tStep, 540, 1010);
      // window A
      const ao = span(T, tOpen, .34), ae = POP(ao), bob = Math.sin(T * 2.2) * 6;
      tf(A, AX + WW / 2, WY + WH / 2 + bob + (1 - ae) * 60, .25 + .75 * ae, .25 + .75 * ae, (1 - ae) * -8 + Math.sin(T * 1.7) * 1.2); vis(A, clamp(ao * 6));
      const nt = Math.min(8, Math.floor(span(T, tClaude, .3) * 9)); cmd.text('claude'.slice(0, Math.max(0, nt - 2)).padEnd(0)); cur.attr('x', 54 + Math.max(0, nt - 2) * 19.3).attr('opacity', Math.floor(T * 3.4) % 2 === 0 || T < tClaude ? 1 : .2);
      aTitle.attr('opacity', T >= tClaude ? 1 : 0); const kq = span(T, tCode, .32), ke = POP(kq); box.attr('transform', `translate(240 250) scale(${(.3 + .7 * ke).toFixed(3)}) translate(-240 -250)`).attr('opacity', clamp(kq * 6));
      cur2.attr('opacity', T > tCode + .2 && Math.floor(T * 3.4) % 2 === 0 ? 1 : 0);
      const ha = T >= tClaude && T < tChat; glowA.attr('opacity', ha ? (.55 + .45 * Math.sin(T * 12)) * clamp(span(T, tClaude, .2) * 3) : 0);
      // or chip
      const oq = span(T, tOr, .3), oe = POP(oq); tf(chip, 540, 1100 + Math.sin(T * 4) * 8, .1 + .9 * oe, .1 + .9 * oe, Math.sin(T * 3) * 6 + (1 - oe) * 120); vis(chip, clamp(oq * 6));
      // window B
      const bo = span(T, tChat, .34), be = POP(bo), bb = Math.sin(T * 2.2 + 2) * 6;
      tf(B, BX + WW / 2, WY + WH / 2 + bb + (1 - be) * 60, .25 + .75 * be, .25 + .75 * be, (1 - be) * 8 + Math.sin(T * 1.7 + 1) * 1.2); vis(B, clamp(bo * 6));
      bub.forEach((o, i) => { const q = span(T, tChat + .12 + i * .16, .3), e = POP(q); tf(o.b, 0, (1 - e) * 40, 1, 1, 0); vis(o.b, clamp(q * 6)); });
      cur3.attr('opacity', T > tChat + .3 && Math.floor(T * 3.4) % 2 === 0 ? 1 : 0);
      const wq = span(T, tWork, .3), we = POP(wq); wBg.attr('fill', T >= tWork ? C.crimson : C.fog); wTx.attr('fill', T >= tWork ? '#fff' : C.ink); wTab.attr('transform', `translate(251 94) scale(${(1 + .25 * Math.sin(clamp(wq) * Math.PI)).toFixed(3)}) translate(-251 -94)`);
      const hb = T >= tChat; glowB.attr('opacity', hb ? (.55 + .45 * Math.sin(T * 12)) * clamp(span(T, tChat, .2) * 3) : 0); bTitle.attr('opacity', hb ? 1 : 0);
    },
    metric(T) { return T >= tChat ? {label: 'tool', value: 'ChatGPT Work', hot: true} : T >= tClaude ? {label: 'tool', value: 'Claude Code', hot: true} : {label: 'step', value: '1'}; },
  };
}
