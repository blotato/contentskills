// Helpers for the sig2 editor-style beats (step2, step3, step4): camera tracks. Pure functions of T.
import {clamp} from '../_sig.js';
const sm = x => { x = clamp(x); return x * x * (3 - 2 * x); };
/** keys: [[T, x, y, s, r], ...] ascending; eased (smoothstep) between neighbours, held before the first and after the last. Returns cam(T) -> {x, y, s, r} (s multiplies the scale). */
export function camTrack(keys) {
  return T => {
    if (T <= keys[0][0]) return {x: keys[0][1], y: keys[0][2], s: keys[0][3], r: keys[0][4]};
    for (let i = 1; i < keys.length; i++) if (T <= keys[i][0]) { const a = keys[i - 1], b = keys[i], q = sm((T - a[0]) / (b[0] - a[0])); return {x: a[1] + (b[1] - a[1]) * q, y: a[2] + (b[2] - a[2]) * q, s: a[3] + (b[3] - a[3]) * q, r: a[4] + (b[4] - a[4]) * q}; }
    const l = keys[keys.length - 1]; return {x: l[1], y: l[2], s: l[3], r: l[4]};
  };
}
