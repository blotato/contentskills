# Brief: beat scenes for theme `phosphor` (local trial, never committed)

The same 16 spoken beats as the original trial, but the LOOK must be genuinely different from the paper/red "signal" version and not a palette swap: a NIGHT HUD / TERMINAL look.
Do NOT re-draw the original metaphors (phones with notifications, cards with drop shadows, rubber stamps, springy cartoon objects). Look at the world first (shot.mjs) so you see ground, header and headline.

## Look rules (strict)
- Ground near-black #0B0D10 with a dot grid + scanlines (world draws it). ONE accent: acid lime C.crimson (#C6FF3D, C.wine = darker lime). Ink C.ink off-white, dim text C.umber, hairlines C.rule, panels C.card. No other hues.
- Language: wireframe / outline line-art (stroke 2-4 px, no fills except C.card panels and the accent), mono readouts (F.mono), tiny uppercase tags, bracket corners, progress bars, grids of cells, plots, terminals, node graphs, scopes.
- Motion: NO springs/overshoot. Reveals are stroke-draw (draw() in _sig.js), typing (reveal characters by spoken time), flicker-in (pop() = stutter on), scanning sweeps, counters ticking, bars filling, cells lighting one by one. Something moving at every moment (blinking cursor, scanning line, ticking counter, drifting plot). New element every ~0.4-0.6 s on a stressed word (use wt[i], the start time of spoken word i in [w0,w1)).
- Glow: sparingly; a feDropShadow filter with flood-color C.crimson (create once per build via ctx.st.defs, unique id from ctx.st.id + beat id) on the single hero element only.
- Text >= 24 px (mono tags 24-28), key numbers 120-220 px in F.grot weight 800 or F.mono 700. Bracket tags like `[ SEALED ]` instead of stamps (stamp()/stampSet() in _sig.js do this).
- Picture zone x 60-1020, y 560-1480 ONLY. Use the whole zone (objects 70-95% of width). No character.
- Exit is handled by the world (CRT collapse); do not animate your own exit. Hold the final state after b.

## Contract
Edit ONLY your own sig/<id>.js files in library/themes/phosphor/overlays/pieces/sig/ (stubs now). `export function build(ctx) -> {seek(T), metric(T)}`; ctx = {st, g, a, b, wt, we, words, w0, w1, W, H, beat}; T = absolute story seconds; seek(T) PURE (no Math.random/Date.now/timers; use hash(i, seed) from _sig.js). It is called with T < a (draw nothing) and T > b (hold final). Each beat file must be self-contained (do not import another beat). Import helpers from '../_sig.js' (read it). metric(T) -> {label, value, hot?} for the header's right side (live counter/state tied to the voice).
Words/numbers on screen must be the script's (40,000 followers, 35 days, 3 months, 221 files, 5 million, $2,500, -14 LUFS "mastered for Instagram", skill) or clearly illustrative filler. No invented claims.
Beat timings and word indexes: projects/<project>/storyboard.json -> shots[0].candidates[0].background.props (words, wt, we, beats).

## Metaphors per beat (NEW, build these)
01 account: terminal "follow" log lines streaming (`+ follow  lu•••z`), a giant glowing counter ticking 5,7,10,14,19,26 -> 39,5xx, a 35-cell progress bar (one cell per day) filling; header FOLLOWERS.
02 handoff: a rotating wireframe cube/folder labelled "221 files", scan lines, a [ SEALED ] bracket tag, "FOR YOU" address line typed.
03 months: timeline ticks across the zone; 3 months marked; then dots connect into a network graph of many nodes (the crowd that picked it up).
04 early: a glowing adoption curve drawn with draw(); "YOU ARE HERE" marker pulsing on the early part; a dimmer ghost curve "TIKTOK 2019 · 1B+"; fill under the curve.
05 prompt: a typed command line `> one prompt`; three stacked wireframe planes (motion / voiceover / captions) sliding together and merging into one phone outline.
06 unknown: a 10x10 grid of dots, one lights lime ("you"); meter 0% -> 1%.
07 market: heatmap grid of seats lighting up, capacity bar to FULL (blinking [ FULL ]), receipt-style ticket `No. 2481`, first come first served.
08 slop: grid of glitching grey thumbnails (jittered slices) vs one clean framed "MINE" with lime corner brackets; crossed-out `$ make me a viral reel`; counter 221.
09 files: expanding file tree (folders open, file rows appear), count 0 -> 221, a rules checklist with ticks.
10 motion: oscilloscope plots: spring curve, whip-pan streak, zoom-kick pulse; readouts with values.
11 captions: timeline lanes with word blocks aligned to a moving playhead; the keyword block lands 0.15 s before the playhead.
12 audio: signal-chain nodes connected by lines (cut > speed > loudness > peak) with a waveform cleaning up, an LUFS arc gauge, [ READY ] tag.
13 scores: per-second heatmap strip; flat (dull) segments flagged then patched; score 3.7 -> 8.2; [ PASS ].
14 line: terminal tabs, one line typed, progress bars for steps (script, voice, motion, render), output phone-frame appears.
15 result: line chart climbing to 4.9M views, revenue ticker $80 -> $2,500+, inbox rows of brand mails.
16 cta: input box typing SKILL, then a DM thread delivering `system.zip` with a 0 -> 221 files counter.
Use the word timings: each element lands on the word that names it.

## How to work
Read library/themes/phosphor/overlays/pieces/_sig.js and world.js header. Look: `node projects/<project>/shot.mjs <outdir-in-scratchpad> T1 T2 ...` run from v2 (dashboard server on port 4600). Writes T<s>.png (540x960) + sheet.png. At least 6 frames per beat (every ~0.5 s) + final state; open them with Read and fix overlap, out-of-zone, tiny text, empty first 0.3 s. Do NOT run npm run stills/make or write into projects/*/out. Report in under 120 words.
