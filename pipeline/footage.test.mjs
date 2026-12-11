// node --test pipeline/footage.test.mjs
import assert from 'node:assert/strict';
import {test} from 'node:test';
import {parseSubject, subjectTrack} from './footage.mjs';

test('parses a subject box given as fractions of the frame', () => {
  assert.deepEqual(parseSubject('0.27,0.36,0.47,0.25'), {x: .27, y: .36, w: .47, h: .25});
});

test('throws error when the subject box is malformed or off the frame', () => {
  for (const bad of [undefined, '', '0.1,0.2,0.3', 'a,b,c,d', '0.5,0.5,0.6,0.1', '0.1,0.1,0,0.2', '-0.1,0,0.5,0.5'])
    assert.throws(() => parseSubject(bad), /--subject/);
});

test('holds the subject still for the whole clip so it is kept clear like a face', () => {
  const subject = {x: .27, y: .36, w: .47, h: .25};

  const faces = subjectTrack(subject, 45.056);

  assert.equal(faces.duration, 45.056);
  assert.deepEqual(faces.bounds, subject);
  assert.deepEqual(faces.track[0], [0, .27, .36, .47, .25, 0]);
  assert.equal(faces.track.at(-1)[0], 45.056);
  assert.ok(faces.track.every(([, x, y, w, h, age]) => x === .27 && y === .36 && w === .47 && h === .25 && age === 0));
});
