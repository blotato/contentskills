"""Edit effects: seven full-frame "/edit" looks around the person, from the "Claude edited this" showcase. Original work.

  layers_3d        the shot tips back in 3D and comes apart into room, title, person and captions, then slams shut
  sunset_rise      the room swings away, a huge sun rises behind her over the sea, warm light on her hair
  scrapbook_cutout she becomes a paper cut-out on a collage: torn paper, tape, ransom-note words, a drawn crown
  neon_storyboard  the room powers down and lines of light draw a storyboard around her
  title_slice      a big title card behind her is cut in half, then in quarters, and a new line drops in
  giant_city       she towers over a miniature night city; the tower windows spell a word
  schedule_week    her clips land in a week calendar and nine platform badges get their checks (Blotato)

Each effect lives in its own file in edit-fx/ (one class `Effect`, its options in `OPTS`) and uses the drawing helpers of
element_fx.py. Contract (same as signature.py and element_fx.py): fn(img, progress, amount, frame, seed, props=None) -> img
(BGR uint8, source never modified, deterministic, no state carried between frames). `props` is the storyboard effect entry's
"props"; the pipeline adds `seconds` (the effect's length, default 3) and `fps`. Every option has a default.
Common prop: label ("/edit layers" style chip at the foot; "" or missing = none). The other options per effect are listed in
edit-fx/catalog.json. Frames of any size work: the look is drawn at 1080x1920 and scaled to the frame.
The person is found with lighting.py's person segmenter. Needs Pillow (pipeline/requirements-effects.txt).
"""
import importlib.util, json, sys
from pathlib import Path
import cv2
import numpy as np
import lighting as _L
from element_fx import W, H

HERE = Path(__file__).resolve().parent / 'edit-fx'
NAMES = ('layers_3d', 'sunset_rise', 'scrapbook_cutout', 'neon_storyboard', 'title_slice', 'giant_city', 'schedule_week')


def _load(name):
    """edit-fx/<name>.py as a module of its own (kept in sys.modules, so its code can be fingerprinted like any other)."""
    spec = importlib.util.spec_from_file_location('edit_fx_' + name, HERE / f'{name}.py')
    mod = importlib.util.module_from_spec(spec); sys.modules[spec.name] = mod; spec.loader.exec_module(mod)
    return mod


def _make(name):
    try: mod = _load(name)
    except Exception as err:                       # one broken file must not take the other effects down with it
        def broken(img, progress, amount, frame, seed, props=None): raise RuntimeError(f'edit effect {name}: {err}')
        broken.__name__ = name; broken.takes_props = True
        return broken
    cls, opts, built = mod.Effect, tuple(getattr(mod, 'OPTS', ())), {}

    def fx(img, progress, amount, frame, seed, props=None):
        o = dict(props or {})
        dur = max(.05, float(o.get('seconds', 3.0))); t = progress * dur
        kw = {'label': str(o.get('label', ''))}
        for k in opts:
            if k in o: kw[k] = o[k]
        key = json.dumps(kw, sort_keys=True)
        if key not in built:
            if len(built) >= 8: built.clear()
            built[key] = cls(**kw)
        eff = built[key]
        h0, w0 = img.shape[:2]
        src = img if (w0, h0) == (W, H) else cv2.resize(img, (W, H), interpolation=cv2.INTER_AREA if w0 > W else cv2.INTER_CUBIC)
        M2 = _L.person_mask(img, frame)
        if M2.shape[:2] != (H, W): M2 = cv2.resize(M2, (W, H), interpolation=cv2.INTER_LINEAR)
        M2 = np.ascontiguousarray(M2, dtype=np.float32)
        res = np.clip(eff(src.astype(np.float32), M2[..., None], M2, t, dur), 0, 255)
        if (w0, h0) != (W, H): res = cv2.resize(res, (w0, h0), interpolation=cv2.INTER_AREA if w0 < W else cv2.INTER_CUBIC)
        out = np.rint(img.astype(np.float32) + (res - img.astype(np.float32)) * amount)
        return np.clip(out, 0, 255).astype(np.uint8)
    fx.__name__ = name; fx.takes_props = True
    return fx


class _Later:
    """An edit effect whose file is read the first time the effect is used. Every compositing process imports this module
    (up to eight at once), whether the video has an edit effect or not, and two of the files build about 100 MB of
    full-frame pictures each as they load: loaded up front, that is 230 MB a process for nothing.
    `__wrapped__` is what inspect.unwrap follows, so pipeline/effect_stamps.py still fingerprints the effect's own code."""
    takes_props = True

    def __init__(self, name): self.__name__, self._fx = name, None

    @property
    def __wrapped__(self):
        if self._fx is None: self._fx = _make(self.__name__)
        return self._fx

    def __call__(self, img, progress, amount, frame, seed, props=None): return self.__wrapped__(img, progress, amount, frame, seed, props)


EDIT = {n: _Later(n) for n in NAMES}
