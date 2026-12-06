---
name: phosphor
description: Use when someone wants a fast no-character voice-driven reel in the NIGHT look: near-black terminal/HUD ground, one acid-lime accent, mono readouts, wireframe line-art, typed headline with a block cursor, CRT-collapse scene exits.
---

# phosphor: the night HUD / terminal look
Theme `phosphor`. Template: `template/` in this skill folder (scripts + beat brief) (script, 16 beats, brief with look rules + metaphors in its `BRIEF-beats.md`).
- Ground: #0B0D10 with a dot grid and faint scanlines. ONE accent acid lime #C6FF3D (darker lime #8FCC1B); ink off-white #F2F5EE; dim #9AA7B2; panels #12161B; hairlines #3A4652.
- Header: `[01] THE ACCOUNT` mono left, `FOLLOWERS 39,531` right with the value in lime. Headline: Archivo 800, typed word by word with a blinking block cursor; key words lime with a glow.
- Objects: wireframe / outline line-art (2-4 px), mono readouts, bracket tags `[ SEALED ]` instead of stamps, progress bars, cell grids, plots, terminals, file trees, node graphs, oscilloscopes, timeline lanes. Corner-tick panels, no soft shadows, glow only on the one hero element per beat.
- Motion: NO springs. Stroke-draw reveals (`draw()`), typing, flicker-in (`pop()` stutters on), scan sweeps, ticking counters, bars filling, cells lighting. Something moving at every moment.
- Exit: CRT collapse (`scale(1, 1-q*.97)` + fade, 0.26 s).
- Metaphors used in the sample: follow log + glowing counter, rotating wireframe cube "221 files", timeline then network graph, adoption curve with YOU ARE HERE, planes merging into a phone outline, 10x10 dot grid with one lit dot, seat heatmap + FULL, glitching thumbnails vs one clean MINE, file tree, three scopes, timeline lanes with playhead, signal-chain nodes + LUFS gauge, score heatmap strip, terminal tabs + step bars, line chart + revenue ticker, DM delivering a zip.

## How a reel is built (shared with the newsprint look)
- ONE world piece `overlays/pieces/world.js` per theme. Every shot mounts it with `props.base` = the shot start on the absolute story clock, so cuts are invisible. It draws the ground, the header (`[01] THE ACCOUNT ... FOLLOWERS 39,531`), the word-by-word headline pages and the beat scenes (built lazily).
- Props come from `build-storyboard.mjs`: `wt/we` (absolute word start/end), `words`, `keys` (accent words), `blocks` (headline pages), `beats [{id,num,title,a,b,w0,w1,halftone}]`.
- A beat scene is `overlays/pieces/sig/<id>.js`: `export function build(ctx) -> {seek(T), metric(T)}`; `ctx = {st,g,a,b,wt,we,words,w0,w1,W,H,beat}`; `seek(T)` is pure in absolute T (called with T<a and T>b: draw nothing / hold final); `metric(T) -> {label,value,hot?}` feeds the header. Helpers: the theme's `overlays/pieces/_sig.js`.
- Safe zone: nothing above y 220 or below ~1470, right edge 945 below y 1160. Header baseline y 252, headline baseline 366, picture zone x 60-1020, y 560-1480.
- Every font used by `measure()` must be listed in the theme's `theme.json` `pieceFonts`, or headline spacing breaks.
- Pace target: ~3.3 words/s, ~1.5 visual hits/s, longest still <= 0.2 s, 12-16 beats of 2-7 s, no character, no captions (the headline is the text), no auto sound effects.
- Local trials: name projects `trial-<topic>`.

## Make a video in this look
1. Make `projects/trial-<topic>-phosphor/` and copy this skill's `template/` files into it (`make-skeleton.mjs`, `split-voice.mjs`, `build-storyboard.mjs`, `shot.mjs`, `BRIEF-beats.md`); run `node make-skeleton.mjs`. `make-skeleton.mjs` holds the script as `[beatId, title, [phrase, ...]]` (one phrase per shot, ~1-1.5 s); edit the script there.
2. Voice: use whatever voice the client wants (their own recording or any text-to-speech they choose; do not assume a provider). All the pipeline needs is one clean WAV of the whole script at `voice-src/src/full.wav` and word timings: `npm run transcribe`. `split-voice.mjs` aligns the script words to the transcript and cuts one clip per shot at `SPEED` (1.17 matches the reference pace) into `voice/` + `voice/voice.json`. Brand names a transcriber hears differently need an alias in that script. Ask before spending any paid voice credits.
3. Set `KEYS` (accent words) and `HALFTONE` in `build-storyboard.mjs`, run `node build-storyboard.mjs`, then `npm run check <project>`.
4. Beats: the 16 beat files were written for the sample script, so for a new script re-author them. Spawn one agent per 4 beats with `BRIEF-beats.md` from the template (look rules, contract, metaphors per beat; edit its metaphor list for the new script). Agents edit only their own `sig/<id>.js`, look with `node projects/<p>/shot.mjs <scratchpad-outdir> T1 T2 ...` (headless, needs `npm run dashboard` on port 4600), and never run stills or make.
5. Review frames yourself at ~12 times across the video: overlaps, text outside the zone, text under 24 px, empty first 0.3 s of a beat, exits crammed over the next scene.
6. `PYTHONUTF8=1 npm run stills <project>` (avoids a Windows encoding crash in the checker on characters like "•"). Send `http://localhost:4600/pipeline/storyboard/?project=<project>` and run `npm run watch <project>` with Monitor while the user reviews.
7. Only after the user approves: `npm run approve <project>`, then `PYTHONUTF8=1 npm run make <project>` -> `out/cut.mp4`.

## Do not
- Do not turn this into another look by changing colours: a new look changes the ground, header, headline treatment, object language, motion, exit and the per-beat metaphors (ask the user for the new look's rules first).
- Do not use `Math.random`/`Date.now` in a scene (use `hash(i, seed)`), invent facts on screen (only the script's numbers or clearly illustrative filler), or approve/make without the user.
