---
name: newsprint
description: Use when someone wants a fast no-character voice-driven reel in the PAPER look: warm paper ground, one signal red, mono header strip, grotesk headline with red italic-serif key words, springy custom objects (phones, cards, calendars, rubber stamps). Also the busy-motion reel: beat scenes that overflow and tumble, camera whips between beats, objects in frame on the spoken word.
---

# newsprint: the paper look (original)
Theme `newsprint` (library/themes/newsprint). Template: `template/` in this skill folder (scripts + beat brief) (script, 16 beats).
- Ground: warm paper #EFEDE8 with grain; ink #16110F; ONE accent signal red #E3262E; white cards with soft shadow; a dark phone-UI surface for profile/phone scenes.
- Header: mono `// 03 · early` left, live red metric right. Headline: Hanken Grotesk 600 top-left, key words in Instrument Serif italic red, word by word.
- Objects: custom per line (notification phone, calendar pile, seat map, file tiles, tabs with typed prompt...), cumulative, each arriving with a spring overshoot, rubber stamps slamming in (-6 deg), red circles/brackets on the key item, counters ticking on the spoken number, halftone dissolve on chapter changes (slop, line, cta).
- Exit between beats: camera whip (see "Motion model"); the older fade-up exit is gone.

## Source of truth
Colours and fonts live in ONE file per theme, `library/themes/<theme>/theme.json` (roles: paper, ink, crimson, ...), exactly like the modern and merlot themes. `kit.js` reads it. Pieces use `C.<role>` / `F.<role>`, never a hex. See the theme's `RULES.md`.

## How a reel is built (shared with the phosphor look)
- ONE world piece `overlays/pieces/world.js` per theme. Every shot mounts it with `props.base` = the shot start on the absolute story clock, so cuts are invisible. It draws the ground, the header (`[01] THE ACCOUNT ... FOLLOWERS 39,531`), the word-by-word headline pages and the beat scenes (built lazily).
- Props come from `build-storyboard.mjs`: `wt/we` (absolute word start/end), `words`, `keys` (accent words), `blocks` (headline pages), `beats [{id,num,title,a,b,w0,w1,halftone}]`.
- A beat scene is `overlays/pieces/sig/<id>.js`: `export function build(ctx) -> {seek(T), metric(T)}`; `ctx = {st,g,a,b,wt,we,words,w0,w1,W,H,beat}`; `seek(T)` is pure in absolute T (called with T<a and T>b: draw nothing / hold final); `metric(T) -> {label,value,hot?}` feeds the header. Helpers: the theme's `overlays/pieces/_sig.js`.
- Safe zone: nothing above y 220 or below ~1470, right edge 945 below y 1160. Header baseline y 252, headline baseline 366, picture zone x 60-1020, y 560-1480.
- Every font used by `measure()` must be listed in the theme's `theme.json` `pieceFonts`, or headline spacing breaks.
- Pace target: ~3.3 words/s, ~1.5 visual hits/s, longest still <= 0.2 s, 12-16 beats of 2-7 s, no character, no captions (the headline is the text), no auto sound effects.
- Local trials: name projects `trial-<topic>`.

## Motion model (what the newest reels use)
- `world.js` shows ONE beat at a time: the leaving beat whips sideways (exit window starts 0.34 s before the beat end, 0.22 s long, hidden 0.1 s before the cut), the next beat whips in from 0.14 s before its start
  over 0.26 s with an easeOutBack overshoot (about 900 px, slight rotation). No gap, no overlap, no doubled element. The last beat holds and exits late; the first beat does not slide in.
- Scenes run `AHEAD = .03` s ahead of the voice and every object triggers at `wt[i] - .03`, so it is fully in frame exactly when its word starts. Never earlier, never later.
- Each beat: 4+ kinds of motion, something moving every frame, 2-3 changing concepts handed off one to the next (push out, tear, flip, stamp over, suck in), lists that OVERFLOW instead of emptying, one focal object
  at a time, nothing from the next beat showing early. `template/BRIEF-beats.md` is the full brief for the agents that write the scenes.
- Every SVG id comes from `st.uid(prefix)` (many worlds share one document in the storyboard page).
- Check with `template/check-overshoot.mjs` (every entrance overshoots) and frames at every 0.3 s of each beat; a beat with an empty frame, a static pair or overlap is not finished.
- Quality check notes from the first full render: keep big stamps and words above y 1470 and left of x 945 below y 1160 (the app's caption and button zones), and keep the loudest sound under -1.5 dBTP.

## Literal beats + camera (the v2 model)
Each phrase shows the THING being said, and the camera moves. Both are the default for a new reel.
- **Show the literal object.** For every phrase ask "what does a viewer see, sound off, that makes this obvious in one second?" and draw that: an editor timeline with tracks, clips and a playhead cutting; a terminal typing the exact command and a file tree ticking down; a phone preview with a CHANGE button and a finger tap; a review player with a pinned note; a comment thread with "edit" typed and a DM arriving. Abstract metaphors (tumbling cards, sunbursts) only as accents on the stamp or the spoken key word. Draw wide scenes (1500-2200 px) so the camera has something to travel over; use a hairline grid or drifters in world space so pans read.
- **World with a camera:** `overlays/pieces/world2.js` is the reference (v1 `world.js` stays as the frozen baseline). It puts the beat scenes inside a group clipped to the picture zone (x 0-1080, y 548-1508) and applies a camera transform from absolute T: a slow per-beat push + lateral drift (direction alternates), a small punch-in on every `keys` word, and the beat's own optional `cam(T) -> {x, y, s, r}` (px offsets, scale multiplier, degrees) added on top. The headline and header stay fixed. The whip between beats still works on top of the camera.
- **Beat contract addition:** `build(ctx)` may return `cam(T)`. Keep s 0.92-1.35 (push to ~1.3 on the detail named, pull back to 0.96 to reveal), eased keyframes (helpers `camKeys` / `posKeys` in `sig2/_h2.js`, `camTrack` in `_ed.js`, `chan` / `kick` / `popIn` / `grid` in `_rep.js`), start near 0 at the beat's entry and be settled (ideally 0) before the exit whip. Elements that must stay on screen while the camera moves (labels, stamps) compute their position from `cam(T)`. Do not use a clip inside a scene (`zoneG`): it sits inside the camera transform and cuts wide scenes; the world's zone clip does the job.
- **Resolve beats by id, not index:** `world.js` / `world2.js` look scenes up by `beat.id` (`BY_ID`, falling back to the old index list), so a new script only needs its own `sig2/<id>.js` files and an entry in `BY_ID`.
- **Keep a baseline when iterating:** copy the project (`trial-<topic>-v1`), keep its world and `sig/` frozen, and build the next version as a new world + `sig2/` + project (`trial-<topic>-v2`) so the two can be rendered and compared. The unchanged project is the baseline render.
- **Parallel authoring:** one agent per 3-4 beats with `BRIEF-beats.md` (now with the camera paragraph); each edits only its own `sig2/<id>.js` plus its own helper file (`_h2.js`, `_ed.js`, `_rep.js`); a missing `sig2/_fx4.js` makes every beat fail to import, so copy `sig/_fx4.js` once before starting them. After they finish: add the beat ids to `BY_ID`, `npm run check`, contact sheet with `shot.mjs` at about 20 times across the video, lint with `node skills/newsprint/template/check-overshoot.mjs newsprint sig2`.
- **Known soft spots to look at in frames:** camera pull-backs that finish only 0.2 s before the exit whip (the last word is still on a zoomed shot), wide scenes clipped at the left edge when panned right, sparse moments between a scene's phases (~0.3 s), a stopwatch or counter still ticking during a pull-back, pan offsets that do not return to 0 (fine only if the scene is faded before the camera switches).
- **Sound:** voice only. `autoSounds:false` and empty `sounds` already mean the pipeline adds no transition sound; if the user hears one, it is in the voice take, not the project.
- **Rendering:** a render started from the storyboard page can die silently (empty `out/make.log` beyond its header, e.g. after the dashboard restarted); re-run `PYTHONUTF8=1 npm run make <project> -- --scale 1` in the background (frames are cached) instead of running it in a foreground command with a short timeout. Expect ~10 minutes for 41 s at 1080x1920 and a ~160 MB cut.

## Make a video in this look
1. Make `projects/trial-<topic>-newsprint/` and copy this skill's `template/` files into it (`make-skeleton.mjs`, `split-voice.mjs`, `build-storyboard.mjs`, `shot.mjs`, `BRIEF-beats.md`); run `node make-skeleton.mjs`. `make-skeleton.mjs` holds the script as `[beatId, title, [phrase, ...]]` (one phrase per shot, ~1-1.5 s); edit the script there.
2. Voice: use whatever voice the client wants (their own recording or any text-to-speech they choose; do not assume a provider). All the pipeline needs is one clean WAV of the whole script at `voice-src/src/full.wav` and word timings: `npm run transcribe`. `split-voice.mjs` aligns the script words to the transcript and cuts one clip per shot at `SPEED` (1.17 matches the reference pace) into `voice/` + `voice/voice.json`. Brand names a transcriber hears differently need an alias in that script. Ask before spending any paid voice credits.
3. Set `KEYS` (accent words) and `HALFTONE` in `build-storyboard.mjs`, run `node build-storyboard.mjs`, then `npm run check <project>`.
4. Beats: the 16 beat files were written for the sample script, so for a new script re-author them. Spawn one agent per 4 beats with `BRIEF-beats.md` from the template (look rules, contract, metaphors per beat; edit its metaphor list for the new script). Agents edit only their own `sig/<id>.js`, look with `node projects/<p>/shot.mjs <scratchpad-outdir> T1 T2 ...` (headless, needs `npm run dashboard` on port 4600), and never run stills or make.
5. Review frames yourself at ~12 times across the video: overlaps, text outside the zone, text under 24 px, empty first 0.3 s of a beat, exits crammed over the next scene.
6. `PYTHONUTF8=1 npm run stills <project>` (avoids a Windows encoding crash in the checker on characters like "•"). Send `http://localhost:4600/pipeline/storyboard/?project=<project>` and run `npm run watch <project>` with Monitor while the user reviews.
7. Only after the user approves: `npm run approve <project>`, then `PYTHONUTF8=1 npm run make <project>` -> `out/cut.mp4`.

## Overshoot rule (hard rule, also when a video is remade or a beat is re-authored)
- EVERY element that appears must enter with an elastic overshoot: it arrives bigger/further than its resting size or place, passes it by ~15-20%, and settles with one or two small rebounds (`POP` in the theme kit, a damped spring). Use the helpers from `overlays/pieces/_sig.js` (`pop()`, and in collage `spring()` and `put()` from `text/pieces/_fx.js`); never fade something in with a bare `ease`/`glide`/`RISE`. Texts, cards, tickets, chips, stamps, badges, icons, bars, figures all count. Only counters, draw-on lines and fills may skip it.
- Entrances are fast: 0.3-0.45 s (the theme kit runs every keyframe 10% faster than written: `SPEEDUP` in `kit.js`). Overlap is welcome: a new element may land half on top of the one before it.
- Check it before every make: `node skills/<look>/template/check-overshoot.mjs <theme>` must print OK (each hit is either converted to pop/drop/slide/unfold or is a counter/draw/fill that is genuinely not an entrance). A re-authored beat that fails it is not finished.
- The camera may help (a short zoom-in kick on a big entrance, a slow push or pull between hits), but the overshoot lives on the elements, not on random camera shake.

## Do not
- Do not turn this into another look by changing colours: a new look changes the ground, header, headline treatment, object language, motion, exit and the per-beat metaphors (ask the user for the new look's rules first).
- Do not use `Math.random`/`Date.now` in a scene (use `hash(i, seed)`), invent facts on screen (only the script's numbers or clearly illustrative filler), or approve/make without the user.

## Hyper world + camera (any theme)
The same fast style for other themes: one persistent world and a keyframed camera instead of swapping scenes.


The style: a single big surface (a table, a belt, a street, a desk, a paper world) that holds every idea at its own place. The video is the camera travelling over it. The world is a pure function of absolute story time `T = props.base + t`; every shot mounts the SAME world with its own `base`, so cuts are invisible and the voice shots only decide timing.

#### Rules
1. **Plan the world from the script's ideas.** One place per idea, laid out in spoken order so the camera only moves forward through the story. The last view reveals the container's shape as the meaning (a loop is a loop).
2. **3-5 things at once.** One hero, two or three supporting. Each object has a reason in one sentence tied to a spoken word (use word starts from `voice/voice.json`); if it has none, delete it. Old plates quieten (darker, lower contrast) once the camera has left; nothing is removed or swapped.
3. **The camera is the transition.** Keyframes `[T, x, y, zoom, roll, ease, bump]`: push-in, pan, whip pan with motion blur, punch-in on a stressed word, crane or dive into an object, roll, final pull-back. Never the same move twice in a row. A slow sine drift on x, y and roll means nothing is ever still. No fades, no swaps, no slide-in/slide-out as the only transition.
4. **Everything that appears overshoots** (elastic spring) and finishes before the camera leaves it. If the pace is too fast for that, use fewer objects, not shorter entrances.
5. **Pace comes from voice and camera, not from more cuts.** One ElevenLabs take (ask before spending credits), atempo 1.15-1.3, cut into shot clips at word boundaries. Free fallback: Kokoro, a sentence at a time. Storyboard `voice.provider: "recorded"`. Something new lands on essentially every spoken word.
6. **Sound: voice only.** `"autoSounds": false`, no sounds of your own (check `buildTimeline(...).sounds`).
7. **One shot is mounted per shot in the same page** (storyboard page and draft player), so every SVG `id` must be unique: build ids with the theme kit's `st.uid(prefix)`, never hard-coded.
8. **Every script gets a new world.** Reuse the thinking, never the drawings. Dashboard pieces are style inspiration only. One brand colour per beat, feathered glow, no text on the presenter's face.

### Beat-world variant (newsprint)
Sixteen lazy beat scenes under one world: each beat is `build(ctx) -> {seek(T), metric(T)}`, runs about 0.03 s ahead of the voice, and its objects trigger on the word start (`wt[i] - .03`). One beat is on screen at a time: the exit whips off (about 0.22 s) before the next whips in with an easeOutBack overshoot, so nothing overlaps or doubles. Lists overflow rather than empty; concepts change two or three times inside a beat. See the `newsprint` skill and its `template/`.

### Work loop
1. Write `skeleton.json` (shots and `base`), take the voice, transcribe, split (above).
2. `build-storyboard.mjs` (about 15 lines: id, duration, `base`) then `npm run check <name>`.
3. `npm run stills <name>`, then frames taken DURING camera moves and at the end of each entrance. The final view is a calm, legible payoff.
4. Send the storyboard page and stop for approval. `npm run approve`, then `npm run make`. Windows: on `EBUSY ... chrome_debug.log` re-run; frames are cached.
5. Fix caption contrast and safe-zone warnings from `npm run qa`.
