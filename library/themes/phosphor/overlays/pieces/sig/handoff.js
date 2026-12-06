import {C, F, text, path, rr, circ, pop, stamp, clamp, ease, lerp, measure} from '../_sig.js';
// beat 02 handoff: rotating wireframe cube "221 files", scan lines, [ SEALED ] tag, typed address line.
const V = [[-1, -1, -1], [1, -1, -1], [1, 1, -1], [-1, 1, -1], [-1, -1, 1], [1, -1, 1], [1, 1, 1], [-1, 1, 1]];
const E = [[0, 1], [1, 2], [2, 3], [3, 0], [4, 5], [5, 6], [6, 7], [7, 4], [0, 4], [1, 5], [2, 6], [3, 7]];
const typed = (s, q) => s.slice(0, Math.round(s.length * clamp(q)));
export function build(ctx) {
  const {st, g, a, b, wt} = ctx, root = g.append('g'), fid = `${st.id}-hand`;
  const fl = st.defs.append('filter').attr('id', fid).attr('x', '-30%').attr('y', '-30%').attr('width', '160%').attr('height', '160%');
  fl.append('feDropShadow').attr('dx', 0).attr('dy', 0).attr('stdDeviation', 8).attr('flood-color', C.crimson).attr('flood-opacity', .75);
  const CX = 540, CY = 870;
  const corners = [[60, 585, 1, 1], [1020, 585, -1, 1], [60, 1155, 1, -1], [1020, 1155, -1, -1]].map(([x, y, sx, sy]) => path(root, `M${x} ${y + sy * 70}V${y}H${x + sx * 70}`, {stroke: C.crimson, sw: 4}));
  let tk = ''; for (let i = 0; i <= 20; i++) { const x = 60 + i * 48; tk += `M${x} 585v${i % 5 ? 10 : 20}`; tk += `M${x} 1155v${i % 5 ? -10 : -20}`; }
  const ticks = path(root, tk, {stroke: C.rule, sw: 2});
  const rot = text(root, 90, 650, '', {font: F.mono, size: 24, weight: 500, color: C.umber}), rot2 = text(root, 990, 650, 'EDGES 12 · NODES 08', {font: F.mono, size: 24, weight: 500, color: C.umber, anchor: 'end'});
  const inner = root.append('g'), innerE = E.map(() => path(inner, 'M0 0', {stroke: C.umber, sw: 2}));
  const cube = root.append('g'), outer = E.map(() => path(cube, 'M0 0', {stroke: C.ink, sw: 4}));
  const vd = V.map(() => circ(cube, 0, 0, 7, C.crimson));
  const scan = path(root, 'M60 0H1020', {stroke: C.crimson, sw: 3, op: .7}), trail = [1, 2, 3].map(i => path(root, 'M60 0H1020', {stroke: C.crimson, sw: 2, op: .3 / i}));
  const num = text(root, 60, 1290, '0', {font: F.grot, size: 150, weight: 800, color: C.ink}), files = text(root, 300, 1290, 'FILES', {font: F.mono, size: 52, weight: 700, color: C.umber, track: .06});
  const seal = stamp(root, 'SEALED', {size: 52});
  const l1 = text(root, 60, 1372, '', {font: F.mono, size: 34, weight: 700, color: C.crimson}), l2 = text(root, 60, 1430, '', {font: F.mono, size: 34, weight: 700, color: C.umber}), cur = rr(root, 0, 0, 20, 30, 0, C.crimson);
  const proj = (p, ang, S, tilt) => { let [x, y, z] = p; const c = Math.cos(ang), s = Math.sin(ang); [x, z] = [x * c + z * s, -x * s + z * c]; const c2 = Math.cos(tilt), s2 = Math.sin(tilt); [y, z] = [y * c2 - z * s2, y * s2 + z * c2]; const k = 1 / (1 + z * .12); return [CX + x * S * k, CY + y * S * k]; };
  const cnt = T => Math.round(221 * ease(clamp((T - (a + .35)) / 1.0)));
  return {
    seek(T) {
      if (T < a - .02) { root.attr('opacity', 0); return; } root.attr('opacity', 1);
      const t = Math.min(T, b) - a, tt = Math.min(T, b), ang = .5 + (tt - a) * 1.15, deg = Math.round(((ang * 57.3) % 360 + 360) % 360);
      corners.forEach(c => { const L = c.node().getTotalLength?.() ?? 140; c.attr('stroke-dasharray', L).attr('stroke-dashoffset', (L * (1 - clamp(t / .35))).toFixed(1)); });
      ticks.attr('opacity', clamp(t / .3)); rot.text(`ROT ${String(deg).padStart(3, '0')}°`);
      const hot = T >= wt[21] - .02;
      cube.attr('filter', hot ? `url(#${fid})` : null);
      const P = V.map(v => proj(v, ang, 150, .55)), Q = V.map(v => proj(v, -ang * 1.4, 70, .4));
      E.forEach(([i, j], k) => { const q = ease(clamp((T - (a + .05 + k * .045)) / .35)), A = P[i], B = P[j];
        outer[k].attr('d', `M${A[0].toFixed(1)} ${A[1].toFixed(1)}L${lerp(A[0], B[0], q).toFixed(1)} ${lerp(A[1], B[1], q).toFixed(1)}`).attr('stroke', hot ? C.crimson : C.ink).attr('opacity', q > 0 ? 1 : 0);
        const A2 = Q[i], B2 = Q[j]; innerE[k].attr('d', `M${A2[0].toFixed(1)} ${A2[1].toFixed(1)}L${B2[0].toFixed(1)} ${B2[1].toFixed(1)}`).attr('opacity', ease(clamp((T - a - .5) / .4)) * .8); });
      vd.forEach((d, i) => d.attr('cx', P[i][0]).attr('cy', P[i][1]).attr('opacity', clamp((T - a - .6) / .3) * (Math.floor(T * 4 + i) % 3 ? 1 : .4)));
      const sy = 600 + (((tt - a) * .85) % 1) * 540; scan.attr('d', `M60 ${sy.toFixed(1)}H1020`); trail.forEach((tr, i) => tr.attr('d', `M60 ${(sy - (i + 1) * 12).toFixed(1)}H1020`));
      const on = T >= a + .25 ? 1 : 0; num.text(String(cnt(T))).attr('opacity', on);
      files.attr('x', 60 + measure('221', 150, {font: F.grot, weight: 800}) + 24).attr('opacity', on);
      pop(seal, T, wt[20] - .03, {x: 830, y: 1245, len: .3});
      const s1 = typed('> FOR YOU', (T - wt[17]) / .45), s2 = typed('> PACK: EXACT SYSTEM', (T - wt[20]) / .7);
      l1.text(s1); l2.text(s2); const onL2 = s2.length > 0, str = onL2 ? s2 : s1;
      cur.attr('x', 60 + measure(str || ' ', 34, {font: F.mono, weight: 700}) + 8).attr('y', (onL2 ? 1430 : 1372) - 26).attr('opacity', Math.floor(T * 3.4) % 2 === 0 ? .95 : .15);
    },
    metric(T) { return T >= wt[20] ? {label: 'Pack', value: 'SEALED'} : {label: 'Files', value: String(cnt(T))}; },
  };
}
