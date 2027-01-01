"""Green screen talking head: the speaker of a take, cut out of the room and laid over another video.
  python cutout.py look <take.mp4> <out.json>     what build.mjs needs to place the speaker, for every frame of the take:
                                                  {"frames": [[change, cx, cy, w, h] or [change, null], ...]}: how much the picture
                                                  changed since the frame before (0..255), and the face found in it (0..1 of the frame)
  python cutout.py cut <plan.json>                makes plan["cutout"], the speaker alone: the slow part, which does not know the background
  python cutout.py lay <plan.json>                makes plan["out"]: the background's frames with that speaker over them, and the take's sound
The plan is build.mjs's: {take, background, sound, cutout, out, fps, width, height, frames: [background frame under each frame of the take],
shots: [{from, to, scale, x, y}] (the take's corner and size in the finished frame), box: [x, y, w, h] (the part of the frame the
speaker can be in), feather, jobs, threads, band: [x, y, w, h]}.
`take` and `background` are RGB copies build.mjs made, because OpenCV reads an ordinary HD video with the colours of old TV;
`sound` is the take they came from. `cutout` is RGB too: `box` twice, one above the other, the speaker's colours and below them how
solid each pixel is (black: not the speaker). The result is written as HD.
The cut-out itself is the library's (library/_shared/lighting.py, SteadyPerson and lift_person). The work is shared between
several processes, a stretch of the video each; a frame comes out the same whichever process makes it.
"""
import json, os, subprocess, sys
from concurrent.futures import ProcessPoolExecutor
from pathlib import Path
import cv2
import numpy as np
sys.path.insert(0, str(Path(__file__).resolve().parent.parent.parent / 'library' / '_shared'))
from lighting import SteadyPerson, find_face, lift_person


class Frames:
    """A video's frames by number. Going on to the next is a plain read; a jump is checked, and stepped to if it missed."""
    def __init__(self, file):
        self.file, self.video, self.next, self.kept = file, cv2.VideoCapture(file), 0, (None, None)

    def __call__(self, index):
        if self.kept[0] == index: return self.kept[1]
        if not self.next <= index <= self.next + 12:
            self.video.set(cv2.CAP_PROP_POS_FRAMES, index); self.next = int(round(self.video.get(cv2.CAP_PROP_POS_FRAMES)))
            if self.next != index: self.video.release(); self.video = cv2.VideoCapture(self.file); self.next = 0
        while self.next < index:
            if not self.video.grab(): return None
            self.next += 1
        ok, picture = self.video.read(); self.next += 1
        if not ok: self.next = -1; return None
        self.kept = (index, picture); return picture


def look(take, out):
    video, before, frames = cv2.VideoCapture(take), None, []
    while True:
        ok, picture = video.read()
        if not ok: break
        small = cv2.resize(cv2.cvtColor(picture, cv2.COLOR_BGR2GRAY), (90, 160), interpolation=cv2.INTER_AREA).astype(np.int16)
        change = 0 if before is None else round(float(np.abs(small - before).mean()), 2); before = small
        face = find_face(picture)
        frames.append([change, *([round(float(v), 4) for v in face] if face else [None])])
    Path(out).write_text(json.dumps({'frames': frames}))


def soft_sides(width, height, spot, plan):
    """Where the take itself ends inside the finished frame (an arm or a shoulder it cut off), the last few pixels fade, so
    the straight edge is clean and not a hard line. 1 everywhere else."""
    f, ramp = max(1, plan['feather']), np.ones((height, width), np.float32)
    across, down = np.arange(width, dtype=np.float32), np.arange(height, dtype=np.float32)
    if spot['x'] > 0: ramp *= np.clip((across + .5) / f, 0, 1)[None]
    if spot['x'] + width < plan['width']: ramp *= np.clip((width - across - .5) / f, 0, 1)[None]
    if spot['y'] + height < plan['height']: ramp *= np.clip((height - down - .5) / f, 0, 1)[:, None]
    return ramp


def writer(plan, width, height, file, *how):
    return subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'bgr24', '-s', f'{width}x{height}', '-r', str(plan['fps']), '-i', 'pipe:0', *how, file], stdin=subprocess.PIPE)


def finish(out):
    out.stdin.close()
    if out.wait() != 0: sys.exit('FFmpeg failed while writing the video')


def cut_stretch(job):
    """One process's share of the cut-out: frames first..end-1, written to a video file of their own."""
    plan, first, end, file = job
    cv2.setNumThreads(plan['threads'])
    bx, by, bw, bh = plan['box']; cutter = SteadyPerson(Frames(plan['take']), [s['from'] for s in plan['shots']]); last = None; spots = {}
    out = writer(plan, bw, bh * 2, file, '-c:v', 'libx264rgb', '-preset', 'veryfast', '-crf', '12', '-g', '15')
    for index in range(first, end):
        n, spot = next((n, s) for n, s in enumerate(plan['shots']) if s['from'] <= index < s['to'])
        mask, person = cutter.mask(index)
        if mask is None: mask, person = last
        last = (mask, person)
        pw, ph = int(person.shape[1] * spot['scale'] + .5), int(person.shape[0] * spot['scale'] + .5)
        way = cv2.INTER_AREA if spot['scale'] < 1 else cv2.INTER_CUBIC
        colours, alpha = lift_person(cv2.resize(person, (pw, ph), interpolation=way), np.clip(cv2.resize(mask, (pw, ph), interpolation=way), 0, 1))
        if n not in spots: spots[n] = soft_sides(pw, ph, spot, plan)
        alpha = alpha * spots[n]
        x0, y0, x1, y1 = max(bx, spot['x']), max(by, spot['y']), min(bx + bw, spot['x'] + pw), min(by + bh, spot['y'] + ph)
        part = np.s_[y0 - spot['y']:y1 - spot['y'], x0 - spot['x']:x1 - spot['x']]; both = np.zeros((bh * 2, bw, 3), np.uint8)
        solid = np.rint(alpha[part] * 255).astype(np.uint8)[..., None]
        both[y0 - by:y1 - by, x0 - bx:x1 - bx] = np.clip(np.rint(colours[part]), 0, 255).astype(np.uint8) * (solid > 0)
        both[bh + y0 - by:bh + y1 - by, x0 - bx:x1 - bx] = solid
        out.stdin.write(both.tobytes())
    finish(out)
    return []


def lay_stretch(job):
    """One process's share of the finished picture: frames first..end-1, written to a video file of their own without sound."""
    plan, first, end, file = job
    cv2.setNumThreads(plan['threads'])
    W, H, under, speaker, bright = plan['width'], plan['height'], Frames(plan['background']), Frames(plan['cutout']), []
    bx, by, bw, bh = plan['box']; here = np.s_[by:by + bh, bx:bx + bw]
    out = writer(plan, W, H, file, '-vf', 'scale=out_color_matrix=bt709:out_range=tv:flags=accurate_rnd+full_chroma_int,format=yuv420p,setparams=range=tv:colorspace=bt709:color_primaries=bt709:color_trc=bt709',
                 '-c:v', 'libx264', '-preset', 'fast', '-crf', '16', '-g', '30')
    for index in range(first, end):
        picture, both = under(plan['frames'][index]), speaker(index)
        if picture is None: sys.exit(f'Frame {plan["frames"][index]} of the background could not be read.')
        if both is None: sys.exit(f'Frame {index} of the cut-out could not be read.')
        picture = cv2.resize(picture, (W, H), interpolation=cv2.INTER_AREA) if picture.shape[:2] != (H, W) else picture.copy()
        a = np.clip((both[bh:].mean(axis=2, dtype=np.float32) - 2) / 251, 0, 1)[..., None]       # the file's own noise in what is empty or solid does not show
        picture[here] = np.clip(np.rint(picture[here] * (1 - a) + both[:bh] * a), 0, 255).astype(np.uint8)
        if index % 15 == 0:
            x, y, w, h = plan['band']; v = cv2.cvtColor(picture[y:y + h, x:x + w], cv2.COLOR_BGR2GRAY).mean() / 255
            bright.append(v / 12.92 if v <= .04045 else ((v + .055) / 1.055) ** 2.4)
        out.stdin.write(picture.tobytes())
    finish(out)
    return bright


def share(plan, work, result, *sound):
    """Does `work` in stretches, a process each, and joins them into `result`. What the stretches returned, in one list."""
    count, folder = len(plan['frames']), Path(plan['out']).parent
    each = max(30, -(-count // plan['jobs'])); parts = [(plan, at, min(count, at + each), str(folder / f'part-{n:03d}.mp4')) for n, at in enumerate(range(0, count, each))]
    with ProcessPoolExecutor(len(parts)) as pool: said = sum(pool.map(work, parts), [])
    names = folder / 'parts.txt'; names.write_text(''.join(f"file '{Path(p[3]).name}'\n" for p in parts))
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', str(names), *sound, '-c', 'copy',
                    '-t', f"{count / plan['fps']:.6f}", '-movflags', '+faststart', result], check=True)
    for p in parts: os.remove(p[3])
    names.unlink()
    return said


def lay(plan):
    bright = share(plan, lay_stretch, plan['out'], '-i', plan['sound'], '-map', '0:v', '-map', '1:a?')
    # how often the picture behind the captions is too bright for plain white letters (pipeline/footage.mjs measures the same)
    Path(plan['out'] + '.json').write_text(json.dumps({'light': round(sum(l > .3 for l in bright) / max(1, len(bright)), 2), 'samples': len(bright)}))


if __name__ == '__main__':
    if sys.argv[1] == 'look': look(*sys.argv[2:4])
    else:
        plan = json.loads(Path(sys.argv[2]).read_text())
        if sys.argv[1] == 'cut': share(plan, cut_stretch, plan['cutout'])
        else: lay(plan)
