# green-screen-talking-head: you, standing in front of your b-roll

Two upright videos in, one out. The background fills the frame. The speaker is cut out of their room and stands in the
bottom right corner, with no box and no border, as if filmed on a green screen. Their words come up one at a time, big and
white, in the free space beside the face. You do not need a green screen: the person is found by the cut-out that comes
with the library, on this computer.

```sh
cp templates/green-screen-talking-head/example.json my-video.json        # fill it in: the two videos are enough
npm run template green-screen-talking-head my-video.json my-video
npm run frames my-video 1 8 15 22 -- --sheet                             # look at it
npm run make my-video -- --scale 1
```

The smallest spec:

```json
{"video": "me-talking.mov", "background": "my-broll.mp4"}
```

The cut-out is made when the project is built (two to four minutes for each minute of video, longer on a small computer), so
the storyboard page already plays the finished picture: the speaker over the background, with the captions on top. Nothing
about the cut-out changes after that.

**Building again with another background is much quicker.** The cut-out is kept with the project (`speaker-cutout.mp4`), so only
the background is laid again. It is made anew when the take changes, when `"speaker"` moves, or with `"refresh": true`.

## How to film yourself

- A plain wall behind you, in a different colour from your hair and your clothes. This helps more than anything else: a
  white jacket in front of a white wall is the hardest thing to cut out.
- Even light on your face, from the front. With a window behind you your face goes dark, and it stays dark on the new background.
- Phone upright, head and shoulders in the picture, both shoulders whole. Where the picture cuts off an arm, the cut-out
  has a straight edge there.
- Keep your hands close to your body and move them calmly. A fast hand is a blur, and a blur has no clean edge.
- Nothing close behind you: step an arm's length or more away from chairs, plants and shelves.

## What happens to the background

It is cropped to 9:16 from the middle, plays at its own speed, and its sound is left out: only the speaker is heard.

| The background is … | What you get |
|---|---|
| longer than the talking | it stops when the speaker does |
| up to 1.5 s shorter | its last frame waits until the end |
| shorter than that | it plays again from its start |
| a still picture | it stays |

`backgroundStart` skips the first seconds of it. The build says in one line which of these happened.

**Words in the background.** Keep the background's own titles and labels in the top 1100 of its 1920 pixels: below that are the
speaker's hair and the captions. The check before the make cannot read words that are part of a video, so it does not warn
about them: look at a few frames (`npm run frames … --sheet`) wherever the background changes.

**In step with the words.** When the background is a row of clips, one for each thing said, give `beats`. Each says which part
of the background comes up, and on which words:

```json
"beats": [
  {"says": "number one", "from": 0, "to": 2.4},
  {"says": "number two", "from": 2.4, "to": 5.1}
]
```

`says` is the first words said when the part comes up. It is matched by sound, after the beat before it, so "ContentSkills"
and "content skills" are the same. `at` (seconds into the video) does it by time instead. `from` and `to` are seconds in the
background; without `to` the part runs up to where the next one starts. A part that is shorter than the talking over it waits
on its last frame, and the build prints where that lasts more than a moment, so you can give it a longer part.

**Already cut and timed.** A take that is already edited goes in with `"uncut": true` and its `"words"`, and a background made to
the same length simply plays from start to end: no `beats` needed.

## The opening

The first four seconds decide whether anyone stays. Give the video a title and one strong picture:

```json
"hook": {"lines": ["The town that", "moved overnight"], "until": 4},
"captionsAt": "middle"
```

The title is white on black boxes, a little above the middle, whole from the first frame and still. No caption shows while it is
up. What makes the picture behind it work, which only you can do:

- **The title comes true.** The picture shows the promise happening, not the subject in general. It should make sense with the
  sound off: a lamp passes over a bare wall and an old painting shows where it has been.
- **A question first, the answer at once.** The first frame is clear and a little strange (blank, broken, silent). By about one
  second the change has happened. By one and a half, two or three thin boxes mark what appeared. Then hold still.
- **One picture until the title goes.** The change is inside it. Two clips stacked or cut together read as a split screen.
- **One place for each thing.** The action in the top 40%, the title under it, the speaker at the bottom.
- **Something pale behind the title** (y 735 to 955). Black boxes vanish on a dark coat or a night sky. The build says when it is dark.
  Reframe the picture so that a wall, a ceiling or the sky is there; a grey or brown wash over a photo looks dirty.
- **Keep one thing back.** Show that something was found; say what it means later.
- **Then prove it again.** The next shot is a different picture of the same promise, before any explaining.

## The first thirty seconds, and the rest

- About ten changes of picture in thirty seconds, two to four seconds each. Let something move inside a shot before you cut away.
- Pictures say it, words do not repeat it. Beside the captions, only a key number or a name is written on the picture. Show the
  number whole, on its word: a figure that counts up shows wrong ones on the way (a clock or a timer may run).
- No picture twice, unless it shows something new the second time.
- **Real footage first, then graphics on real footage, drawn scenes last.** Most pictures are real footage of the topic. To explain
  something, first put the graphic on the real picture: a box, a line, a light that shows what was hidden.
- **A few drawn scenes, spread out**: two to four in a minute and a half, never two in a row. They are for how something works,
  when no real picture can show it: rain falls on a roof, the gutter is blocked, the water comes in. Let it grow with the sentence.
- Every picture is understood in one second on a phone. Dark, blurred and very close shots are not.
- No sources and no "example" or "illustration" tags on the picture: they go in the post's text. If a picture would then pass as
  something it is not, change the picture: show the real thing, or something plainly drawn.

## The speaker

`"speaker": {"side": "right", "size": 0.31, "x": 0.71, "y": 0.79}` is the default. `side` is `"right"` or `"left"`. `size` is
how wide the face is, and `x` and `y` are where its middle sits, all as parts of the frame. The face is put there in every
shot: after a jump cut the speaker does not hop about. Within a shot the speaker moves as filmed.

Change a number and build again: the cut take is kept (`speaker.mp4`), so only the speaker is cut out and laid again.
`"refresh": true` cuts and prepares the take from the start.

On the left, the app's buttons take up part of the right side, so the captions have less room there and long words are smaller.

## The captions

They stay in the free space beside the face and never go onto it (`captionPlacement` in the storyboard, a box). The style is
`outline-word`: one white word with a dark outline, which reads on light and dark backgrounds. Another style of the theme goes
in `"captions"`; `false` leaves them out, and then the speaker can stand larger or nearer the middle.

`"captionsAt": "middle"` puts them on one line across the middle instead, just above the speaker's head, two or three words at a
time in white on charcoal (`coal-pop`). Use it when the video is mostly b-roll: the eye stays near the picture. Then keep y 910
to 1060 of the background free of its own words and of anything that matters. The face has to stay below that line; the build
says so when it does not.

## After it is built

Its shots are named for you (`sections`): a new one starts where the background changes (with `beats`) and where a sentence ends.

It is an ordinary footage project: graphics, sounds and music go into `storyboard.json` as usual, and stay when you build again
with the same take. A trim in the editor cuts the speaker and the background together. Building again after a trim (or
with another take, or `"refresh": true`) starts from the whole take: what was added is left out, and the build says so.

## What it needs

One person in the picture, facing the camera. Two people side by side are not supported.
The example uses the repository's own talking-head clip over its effects showcase.
