import {C, F, text, path, rr, circ, draw, span, clamp, ease, smooth, lerp, hash, measure} from '../_sig.js';
// Beat 05 'one prompt': a typed command line, three wireframe planes (motion graphics / voiceover / captions) that slide together and merge into ONE phone outline.
export function build(ctx) {
  const {st, g, a, b, wt} = ctx, n = g.append('g');
  const gid = `${st.id}-${ctx.beat.id}-glow`, flt = st.defs.append('filter').attr('id', gid).attr('x', '-30%').attr('y', '-20%').attr('width', '160%').attr('height', '140%');
  flt.append('feDropShadow').attr('dx', 0).attr('dy', 0).attr('stdDeviation', 9).attr('flood-color', C.crimson).attr('flood-opacity', .75);
  const fl = (nd, T, t0, len = .24) => { const q = span(T, t0, len); nd.attr('opacity', q <= 0 ? 0 : [.25, 1, .3, 1, .8, 1][Math.min(5, Math.floor(q * 6))]); return q; };
  const W = i => wt[i] ?? a;
  const tM = W(42), tV = W(44), tC = W(46), tOne = W(49), tP = W(50);
  // ---- command lines (y 600 / 668)
  const L1 = text(n, 70, 612, '', {font: F.mono, size: 30, weight: 700, color: C.umber}), L2 = text(n, 70, 682, '', {font: F.mono, size: 40, weight: 700, color: C.crimson});
  const cur = rr(n, 0, 0, 20, 36, 0, C.crimson);
  const cmd1 = [['> reel', a], [' +motion', tM], [' +voiceover', tV], [' +captions', tC]];
  const typeTo = (str, T, t0, t1) => str.slice(0, Math.round(str.length * clamp((T - t0) / (t1 - t0))));
  const cmd2 = '> one prompt', cmd2s = tOne - .03, cmd2e = tP + .3;
  // ---- planes
  const SK = 80, PW = 780, PH = 150, X0 = 90, base = [800, 1010, 1220];
  const planes = [
    {t0: tM, tag: '01  MOTION GRAPHICS', kind: 'curve'}, {t0: tV, tag: '02  VOICEOVER', kind: 'wave'}, {t0: tC, tag: '03  CAPTIONS', kind: 'caps'},
  ].map((p, i) => {
    const gg = n.append('g'), body = gg.append('g');
    const shape = `M${X0} ${PH / 2}L${X0 + SK} ${-PH / 2}H${X0 + SK + PW}L${X0 + PW} ${PH / 2}Z`;
    const fillp = path(body, shape, {fill: C.card, op: .9}), outline = path(body, shape, {stroke: C.ink, sw: 3});
    const tag = text(gg, X0 + SK + 24, -PH / 2 + 38, p.tag, {font: F.mono, size: 26, weight: 700, color: C.crimson, track: .06});
    const inner = gg.append('g'); let pc = null, bars = [], cw = [];
    if (p.kind === 'curve') pc = path(inner, `M${X0 + 150} 40C${X0 + 250} 40 ${X0 + 260} -30 ${X0 + 360} -10S${X0 + 480} 40 ${X0 + 560} 0S${X0 + 700} -20 ${X0 + 800} -30`, {stroke: C.ink, sw: 3});
    if (p.kind === 'wave') for (let k = 0; k < 34; k++) bars.push(rr(inner, X0 + 170 + k * 20, 0, 8, 10, 2, C.ink));
    if (p.kind === 'caps') { let x = X0 + 160; [110, 70, 140, 90, 120, 80].forEach((w, k) => { cw.push(rr(inner, x, 8, w, 20, 3, k === 2 ? C.crimson : C.ink, {op: k === 2 ? 1 : .7})); x += w + 14; }); }
    return {gg, body, fillp, outline, tag, inner, pc, bars, cw, p, i};
  });
  // ---- phone
  const PX = 540, PY = 1090, PWd = 380, PHt = 680, px = PX - PWd / 2, py = PY - PHt / 2;
  const phone = n.append('g'), phoneBody = path(phone, `M${px + 50} ${py}H${px + PWd - 50}Q${px + PWd} ${py} ${px + PWd} ${py + 50}V${py + PHt - 50}Q${px + PWd} ${py + PHt} ${px + PWd - 50} ${py + PHt}H${px + 50}Q${px} ${py + PHt} ${px} ${py + PHt - 50}V${py + 50}Q${px} ${py} ${px + 50} ${py}Z`, {stroke: C.crimson, sw: 4});
  phone.attr('filter', `url(#${gid})`);
  const notch = path(phone, `M${PX - 50} ${py + 28}H${PX + 50}`, {stroke: C.crimson, sw: 4});
  const pCurve = path(phone, `M${px + 40} ${py + 190}C${px + 110} ${py + 190} ${px + 120} ${py + 130} ${px + 190} ${py + 150}S${px + 280} ${py + 190} ${px + 340} ${py + 140}`, {stroke: C.ink, sw: 3});
  const pBars = []; for (let k = 0; k < 17; k++) pBars.push(rr(phone, px + 44 + k * 18, py + 340, 9, 10, 2, C.ink));
  const pCap = [rr(phone, px + 60, py + 540, 130, 22, 3, C.ink, {op: .7}), rr(phone, px + 204, py + 540, 110, 22, 3, C.crimson), rr(phone, px + 100, py + 580, 180, 22, 3, C.ink, {op: .7})];
  // ---- merged tags (left big number, right ok-tags)
  const big = text(n, 70, 1170, '3', {font: F.grot, size: 210, weight: 800, color: C.ink}), bigL = text(n, 74, 1230, 'LAYERS', {font: F.mono, size: 30, weight: 700, color: C.umber, track: .08});
  const rt = ['MOTION', 'VOICEOVER', 'CAPTIONS'].map((s, i) => { const t = text(n, 760, 980 + i * 70, `[ ${s} ]`.slice(0, 14), {font: F.mono, size: 24, weight: 700, color: C.ink}); return t; });
  const rt1 = text(n, 760, 920, '= 1 PROMPT', {font: F.mono, size: 26, weight: 700, color: C.crimson});
  const scan = rr(n, 60, 0, 960, 3, 0, C.crimson, {op: .5});
  return {
    seek(T) {
      // command line 1 types in word by word
      let s1 = ''; cmd1.forEach(([str, t0], i) => { const t1 = i + 1 < cmd1.length ? cmd1[i + 1][1] : t0 + .5; s1 += typeTo(str, T, t0 - .02, Math.min(t0 + .3, t1 - .02)); });
      const s2 = typeTo(cmd2, T, cmd2s, cmd2e);
      L1.text(T < a ? '' : s1); L2.text(s2);
      const blink = Math.floor(T * 3.4) % 2 === 0 ? 1 : .15, onL2 = T >= cmd2s;
      const cw1 = measure(s1, 30, {font: F.mono, weight: 700}), cw2 = measure(s2, 40, {font: F.mono, weight: 700});
      cur.attr('x', onL2 ? 70 + cw2 + 6 : 70 + cw1 + 6).attr('y', onL2 ? 652 : 586).attr('height', onL2 ? 38 : 32).attr('opacity', T < a ? 0 : (T > cmd2e + .6 ? .2 : blink));
      // planes
      const merge = smooth(span(T, tOne - .75, .7)), fade = 1 - ease(span(T, tOne + .02, .25));
      planes.forEach(pl => {
        const q = span(T, pl.p.t0 - .02, .5), qd = ease(q);
        pl.gg.attr('display', q <= 0 || fade <= 0 ? 'none' : null);
        if (q <= 0) return;
        const cy = lerp(base[pl.i], PY + (pl.i - 1) * 24, merge), sc = lerp(1, .5, merge), cx = 540;
        pl.gg.attr('transform', `translate(${cx} ${cy.toFixed(1)}) scale(${sc.toFixed(3)}) translate(${-(X0 + SK / 2 + PW / 2)} 0)`).attr('opacity', fade.toFixed(3));
        draw(pl.outline, qd); pl.fillp.attr('opacity', .9 * smooth(span(T, pl.p.t0 + .2, .3)));
        const ti = span(T, pl.p.t0 + .15, .25); pl.tag.attr('opacity', ti <= 0 ? 0 : [.3, 1, .4, 1][Math.min(3, Math.floor(ti * 4))] * (1 - merge));
        pl.inner.attr('opacity', smooth(span(T, pl.p.t0 + .25, .3)));
        if (pl.pc) draw(pl.pc, span(T, pl.p.t0 + .2, .5));
        pl.bars.forEach((r, k) => { const h = 8 + 56 * (.5 + .5 * Math.sin(T * 7 + k * .7 + hash(k, 2) * 6)) * (.35 + .65 * hash(k, 5)); r.attr('y', 20 - h / 2 - 0).attr('height', h); });
        pl.cw.forEach((r, k) => r.attr('opacity', (k === 2 ? 1 : .7) * (T > pl.p.t0 + .3 + k * .1 ? 1 : 0)));
      });
      // phone: draws as planes merge
      const qp = span(T, tOne + .02, .55);
      phone.attr('display', qp <= 0 ? 'none' : null); draw(phoneBody, qp); draw(notch, span(T, tOne + .3, .3));
      draw(pCurve, span(T, tOne + .3, .4)); pBars.forEach((r, k) => { const h = T < tOne + .35 ? 0 : 6 + 70 * (.5 + .5 * Math.sin(T * 7 + k * .8)) * (.35 + .65 * hash(k, 5)); r.attr('y', py + 345 - h / 2).attr('height', Math.max(0, h)); });
      pCap.forEach((r, k) => r.attr('opacity', T > tOne + .4 + k * .08 ? 1 : 0));
      // merged tags
      const showL = T >= tOne + .05; big.attr('opacity', T < tM ? 0 : 1).text(T < tOne + .05 ? '3' : '1').attr('fill', T < tOne + .05 ? C.ink : C.crimson);
      bigL.attr('opacity', T < tM ? 0 : 1).text(T < tOne + .05 ? 'LAYERS' : 'PROMPT');
      big.attr('opacity', T < tM ? 0 : (T < tOne - .75 ? 0 : 1)); bigL.attr('opacity', T < tOne - .75 ? 0 : 1);
      rt.forEach((t, i) => t.attr('opacity', T >= tP - .1 + i * .12 ? (Math.floor((T - tP) * 20 + i) % 7 === 0 && T < tP + .3 ? .3 : 1) : 0));
      rt1.attr('opacity', T >= tP - .15 ? 1 : 0);
      const sy = 700 + ((T * 220) % 760); scan.attr('y', sy).attr('opacity', T < a ? 0 : .22);
    },
    metric(T) { return T < tOne + .05 ? {label: 'layers', value: String(1 + (T >= tM ? 1 : 0) + (T >= tV ? 1 : 0) + (T >= tC ? 1 : 0) - 1), hot: false} : {label: 'prompt', value: '1'}; },
  };
}
