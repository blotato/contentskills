// node --test pipeline/reaction-demo.test.mjs
import assert from 'node:assert/strict';
import {test} from 'node:test';
import {onItsSide} from '../templates/reaction-demo/build.mjs';

// What ffprobe answers to the question the template asks; entries without a rotation come back empty.
const stream = (side_data_list, tags = {}) => ({codec_type: 'video', width: 1920, height: 1080, tags, ...(side_data_list && {side_data_list})});

test('an upright phone clip is seen as upright, wherever its rotation is listed', () => {
  assert.ok(onItsSide(stream([{rotation: -90}])), 'SDR clip: the rotation is the only entry');
  assert.ok(onItsSide(stream([{}, {rotation: -90}, {}])), 'iPhone 14 Pro HDR clip: the Dolby Vision record comes first');
  assert.ok(onItsSide(stream(null, {rotate: '90'})), 'older ffprobe: a tag');
});
test('a clip that is not on its side keeps its width and height', () => {
  assert.ok(!onItsSide(stream(null)), 'a screen recording');
  assert.ok(!onItsSide(stream([{}, {rotation: 0}, {}])), 'an HDR clip filmed sideways');
  assert.ok(!onItsSide(stream([{}, {rotation: -180}, {}])), 'upside down');
});
