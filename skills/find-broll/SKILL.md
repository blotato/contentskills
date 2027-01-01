---
name: find-broll
description: Find the real footage behind a research-based talking-head script, and put it on the video. For a raw take that cites facts - a study, a lab's result, a company's announcement, a piece of history - it plans one shot per thing named, traces each fact to who made it, and sources the b-roll from there (the lab's or company's press kit and video channel, the paper's own videos, public-domain archives), then licensed stock for filler, drawn graphics for numbers, and AI-generated stills or clips only for scenes nobody could film. Lays it out with the speaker in the bottom half and b-roll in the top half, the picture changing every two to three seconds. Triggers on "find b-roll for this video", "source the footage for my script", "add b-roll to my talking head", "split screen with b-roll on top", "fill the gaps with AI b-roll", or a raw take about research, science, tech news or history given with a request for footage.
---

# Find B-roll

One raw recording of someone explaining research in, one 1080x1920 video out. The speaker explains; the picture proves it.
It is for scripts built on facts someone else produced: a study, a lab's result, a company's launch, a find from history.
A video that needs no outside footage (a tutorial, an opinion, a list of tips) is the `make-video` playbook's job, not this one's.

| Layout | When | How often |
|---|---|---|
| **Split**: b-roll in the top half, the speaker in the bottom half | by default | about 80% of the video |
| **Opener**: b-roll fills the frame, the speaker stays in front of it | the first shot, and the first shot of each chapter | 3 to 5 times |
| **Face**: the speaker fills the frame, no b-roll | when they talk straight to the viewer: the question, the turn, the closing ask | 2 to 4 times |

The top picture changes every 2 to 3 seconds, one shot for each thing named. Nothing holds still for more than 5 seconds.

## 1. What you need from the user

- **The recording** (required): the raw take, upright. It is cut here.
- **B-roll they already have** (optional): files or links. Theirs goes in first, where they said.
- **Where the facts come from** (optional but it saves the search): the paper, the announcement, the company page.
- **May AI fill the gaps?** Ask once, in these words: "Where I cannot find real footage, may I generate it with AI?
  It uses your own kie.ai key and you pay for each one. I will tell you how many and what each shows first."
  Without a yes, a gap becomes a graphic instead (step 6).

Ask only for what is missing, in one message. A recording that is already here is never held up by the questions.

## 2. Cut it and read it

Your first call is `contentskills_edit_clip` with the file exactly as given and the user's request, word for word, as
`request`. It cuts the take and returns the transcript scene by scene. Read all of it before you plan a single shot.

## 3. Find the beats

Mark where each of these starts in the transcript. A take rarely has all nine; mark the ones it has and never add words.

| Beat | What it sounds like | Layout |
|---|---|---|
| 1. Claim | the big statement, in the first sentence | Opener |
| 2. Already real | one fact that shows it is happening now | Split |
| 3. Common ground | something the viewer already knows or feels | Split |
| 4. Stakes | the size of the problem, usually one large number | Split, number card |
| 5. Question | "so why …?" | Face |
| 6. Obstacle | what stood in the way | Split, one shot per obstacle |
| 7. Turn | "but now …" | Face, or Opener |
| 8. Proofs | two or three examples, each bigger than the last | Opener to start each, then Split |
| 9. Close | what it means for the viewer, then the ask | Split, then Face |

Each proof is a chapter. So is the close. Those are the moments that get an Opener.

## 4. Write the shot list

One row for each thing named, in order. This list is the plan: show it to the user with the storyboard.

| Start | End | Words said | What the viewer sees | Layout | Source | Link or file | Licence | Credit |
|---|---|---|---|---|---|---|---|---|

- **One shot per noun.** "burned, broken or faded" is three shots, each landing on its word.
- **2 to 3 seconds each.** A sentence longer than 4 seconds gets a second shot.
- **A number is a card, not footage**: the final figure, whole, on its word, with a short label under it. A figure that counts
  up shows wrong numbers on the way; only a clock or a timer runs.
- **Few words on the picture.** Beside the captions, only numbers and names. A label that repeats the sentence goes.
- **Something changes inside a shot** (a box lands, a line grows, a part lights up) before you cut away from it.
- **Real footage first, then graphics on real footage, drawn scenes last.** Most shots are real footage of the topic. When a
  shot must explain something, first try marks on the real picture (step 6). Draw a whole scene only for what neither can
  show: about two to four in a minute and a half, spread out, never two in a row and never the opening when real footage exists.
- **No picture twice**, unless it shows something new the second time.
- **A name is a label** on its first shot: the name, a short line under it saying what it is.
- **The proof must be real.** The shot under a claim of fact shows the real thing: the real device, the real result, the
  real document. If you cannot find it, say so in the list; do not stand something else in for it.

**The first shot.** It decides whether anyone watches. The viewer reads the title and sees it come true in the same second,
with the sound off. Build it in this order:

| Time | What the viewer sees |
|---|---|
| 0 s | one clear, slightly strange true picture (a bare wall, a silent line, an empty forest), with the title already on it |
| 0.1 to 1.1 s | the change: a thin line of light passes over it, and what was hidden is there behind it |
| by 1.5 s | two or three thin boxes mark what appeared, as if a machine is reading it |
| until about 4 s | it holds still, so the eye can take it in |

- **One picture, no cut**, until the title goes. Never two clips stacked or side by side: that reads as a split screen.
- **Literal, not abstract.** Someone who has never heard of the subject knows in one second what they are looking at.
- **A title of five words or fewer**, naming the mystery and not the tool, just above the middle. No caption, label or logo
  beside it. What is behind it contrasts with it: black boxes need a pale picture, never a dark coat or a night sky.
  Reframe the picture to get there. Do not fade a photo or wash it with a colour: it looks dirty.
- **The action is in the top 40%**, the title under it, the speaker at the bottom.
- **Leave one thing unsaid.** They see that something was found, not yet what it means.

**The second shot proves it again** with a different picture of the same promise, before anything is explained.

**The first 30 seconds.** About ten changes of picture. Look at them once more, one frame a second, and take out every shot that
is dark, blurred, a repeat, or not understood in one second. Then do the same for the rest.

## 5. Source the b-roll

**Start from the fact, not from the picture.** For every fact in the take, find out first who produced it: which lab,
company, agency, museum or dig, and which paper or announcement. Write that beside the row. The people who made the
result filmed it, and their footage is the proof. Searching for "scientist in lab" gets a stranger in a lab.

Then fill the `Source` column by going down this list. Stop at the first that has the shot. The user's own files, where
they gave any, come before all of it.

| # | Source | Where to look | What it gives |
|---|---|---|---|
| 1 | **Press kit and video channel** of the lab or company behind the fact | their newsroom or "press" / "media" page; their own YouTube channel; the university's news office story about the paper | the first shot and the proof shots: the real device, the real result, the real people |
| 2 | **The paper's own videos and figures** | "Supplementary" or "Extended data" on the paper's page, for open-access papers; the project's page linked from it | microscope clips, experiment recordings, renders, the chart the claim rests on |
| 3 | **Public domain and open archives** | Wikimedia Commons, museum open-access collections, national libraries and archives, space and science agencies, old newsreels | history, paintings, objects, places: the "as you know" and "for centuries" sentences |
| 4 | **Licensed stock**, from an account the user has | their stock library | filler only: pills, a hospital corridor, hands in a lab, shelves, weather |
| 5 | **Your own motion graphics** (step 6) | drawn here | every number, comparison, map and process |
| 6 | **AI-generated** (step 7) | made here | last, and only a scene nobody could film; never as fake research footage |

A real site or app in the story (a tool's page, a database, a dashboard) is filmed with the `capture-broll` playbook
(`contentskills_get_skill {"id": "capture-broll"}`); it counts as source 1.

How to search, for each fact:

1. The paper: its title or DOI, then its page. Note the licence line (for example CC BY) and any supplementary videos.
2. The institution's own news story about it: "<institution> news <topic>". These carry photos and video with a credit
   line and often a "media" or "download" link.
3. The lab's or company's channel: "<lab or company> <project>" on YouTube. Use the one they posted themselves, not a
   reupload or a news report about it.
4. For history: the object's or place's name on Wikimedia Commons and in the holding museum's online collection.

Licences, in plain words:

- A press page that says its media may be used with credit: use it, and copy that line into `Licence`.
- CC BY and CC0, public domain marks, and most government agency media: fine; CC BY needs the credit.
- "All rights reserved", no licence at all, or a video on their channel with no word about reuse: not cleared. Put it in
  the list as "found, not cleared" with the link, and let the user decide (they may ask the lab, or use a short excerpt
  on their own judgement). Do not decide that for them.

Rules that are not optional:

- Never take footage from another creator's video, a broadcast or a documentary, and never crop out a watermark or a credit.
- Never download a file before the user has seen the list and said yes. Say for each: what it is, where from, its licence.
- Keep the `Credit` column. The finished list goes to the user for their caption. On the picture there are no source lines and
  no "example", "illustration" or "similar model" tags, unless a licence asks for the credit in the picture itself. Where taking
  a tag off would let the picture pass as something it is not, change the picture: the real thing, or something plainly drawn.
  Never write invented words as a quote from a real person.
- A shot you could not source stays in the list marked "not found". The user decides what replaces it.

Search with whatever web search you have. No search tool: give the user the list with the search words for each row.

## 6. Draw what footage cannot show

Find pieces with `contentskills_list_library_items`; read `make-video` for how overlays are written. These shared ones fit:

| For | Piece |
|---|---|
| a still, slowly pushing in | `overlays/picture` |
| a still popping up | `overlays/picture-pop` |
| a playing clip | `overlays/clip-cards` (the clip as a sprite sheet, see step 8) |
| a number | `overlays/stat-card` (it counts up: give `value` as text, such as "17", with `suffix: ""`, to show it whole) |
| the title on black boxes | `overlays/label-tabs` with `fill: "#000000"`, `color: "#FFFFFF"` |
| a screenshot of an article or page, the key words marked | `overlays/source-clip` |
| a name with a line under it | the theme's `text/lower-third` |
| a scan or lock-on mark on the first shot | one from the theme, if it has one; otherwise leave it out |

One accent colour for every mark, label and number in the video.

**Graphics on real footage come first.** Keep the real picture full frame and let the graphic act on it: a light sweeps over it and
shows what was hidden, a box locks onto the part that matters, a line traces a path, a layer lights up, a number lands beside it.
It explains and proves at once.

**The drawn explainer** is for the few "how it works" or "why it is hard" sentences that no real picture can carry, even with
graphics on it. Draw one simple scene from the side that acts out
the words: a ship sends sound down, it bounces off the sea bed, it comes back late. Large plain shapes, few colours, no text
that the voice already says. It grows as the sentence goes on, and when it comes back later it shows the next step. This is
clearer than a third clip of the same thing. Count them before you show the plan: more than four in a minute and a half, or two
in a row, and some go back to real footage. Build it as a piece in the user's theme (`make-video`, section 2) when the library
has none.

## 7. Generate what nothing real exists for

Only after the user said yes in step 1, and only for shots marked "not found" that are one of these:

- something nobody could have filmed (a scene from history, the inside of a cell, the far future);
- a mood shot between two real ones.

Never for a proof, never made to look like research footage, a news report or a real person, and never with a real
person's face or a brand's logo in it.

Before generating, tell the user how many shots, what each shows, and that each one is charged to their key. Then follow
the `generate` playbook (`contentskills_get_skill {"id": "generate"}`): draft the still on the cheap model first, check it,
and animate it only when the shot needs movement. A still with a slow push-in (`overlays/picture`) is enough for most
2-second shots and costs a fraction of a clip. Mark these rows `AI-generated` in `Source`, so the user can say so where
their platform asks.

## 8. Bring the media in and lay it out

Upload every file to `assets/` (`contentskills_create_upload_url`, PUT the bytes, `contentskills_complete_upload`). A
storyboard names it `/projects/<name>/assets/<file>`.

A video clip plays as a sprite sheet, so cut each to its shot's length first (36 frames, 3 seconds at 12 a second):

```
ffmpeg -ss <start> -t 3 -i clip.mp4 -vf "fps=12,scale=540:480:force_original_aspect_ratio=increase,crop=540:480,tile=6x6" -frames:v 1 sheet.jpg
```

and give `overlays/clip-cards` one clip with `x: 0, y: 0, width: 1080`, `shape: 1.125`, `radius: 0`, `border: 0`.

The three layouts, in the storyboard's `layouts` (each holds until the next; `ramp: 0` is a hard cut):

```json
"layouts": [
  {"at": 0,    "to": "full", "ramp": 0},
  {"at": 4.0,  "x": 0, "y": 960, "width": 1080, "height": 960, "radius": 0, "ramp": 0, "backdrop": "#101010", "focus": 1, "face": [0.5, 0.42]},
  {"at": 29.1, "to": "full", "ramp": 0},
  {"at": 32.0, "x": 0, "y": 960, "width": 1080, "height": 960, "radius": 0, "ramp": 0, "backdrop": "#101010", "focus": 1, "face": [0.5, 0.42]}
]
```

- **Split**: the window above, and every b-roll overlay with `"region": {"x": 0, "y": 0, "width": 1080, "height": 960}`,
  back to back, so one replaces the next.
- **Opener**: layout `full`, and the b-roll as a full-frame overlay with `"behind": "person"`, so the speaker stays in front.
- **Face**: layout `full`, no b-roll overlay.

Captions: two or three words at a time, small, fixed just under the divider (`"captionPlacement": "fixed"` with a
`captionTrack` `dy`). They are for reading along, not the main thing on screen. Sound: a soft hit on each Opener, nothing
on ordinary shot changes.

## 9. Check it, then ask for approval

1. `contentskills_start_job` `{"name", "kind": "sketch"}`, then `frames` with `"mode": "scenes"`. Look at the pictures.
2. Check, on the pictures:
   - the first frame already has its picture and its title, and the title stands out at 0, 1 and 3 seconds at phone size;
   - the opening is one picture, and what it promises has happened by 1.5 seconds;
   - no shot in the top half lasts more than 5 seconds, and no two neighbours look alike;
   - every b-roll shot lands on the word it shows;
   - no words inside b-roll sit under the app's top bar (above y 220) or on the divider;
   - the speaker's face is whole in every layout, and no caption is on it.
3. Send the user the project page (`reviewUrl`) with the shot list: which shots are theirs, which are sourced (with the
   licence), which are drawn, which are AI-generated, and which were not found. Then **stop**. Only the user approves, on
   that page ("Make the video").

After the make, run the `quality-check` playbook, then hand over the credit list for the caption.
