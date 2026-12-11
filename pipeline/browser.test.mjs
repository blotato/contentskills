// node --test pipeline/browser.test.mjs   (needs the headless browser from `npm run setup`)
import assert from 'node:assert/strict';
import {cpSync, existsSync, rmSync} from 'node:fs';
import {dirname, join} from 'node:path';
import {test} from 'node:test';
import {fileURLToPath} from 'node:url';
import {openDraft} from './browser.mjs';
import {browserBinary} from './tools.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const FAIL_WITHIN_MS = 10000;

function hasBrowser() {
  try { return existsSync(browserBinary()); } catch { return false; }
}

test('a draft whose Chrome dies mid-frame fails at once with a readable reason, instead of waiting forever', {skip: !hasBrowser() && 'no headless browser installed'}, async () => {
  // Arrange: a throwaway project from the worked example, its draft open in Chrome.
  const project = `test-browser-${process.pid}`, dir = join(root, 'projects', project);
  cpSync(join(root, 'examples', 'faceless-ai-voice'), dir, {recursive: true});
  const draft = await openDraft(project, {width: 1080, height: 1920, scale: .25});
  try {
    // Act: Chrome goes away while the page is still busy with a request.
    const busy = draft.evaluate('new Promise(() => {})');
    assert.equal(await draft.evaluate('1 + 1'), 2);      // the page answers: Chrome is up
    process.kill(draft.pid);
    const outcome = await Promise.race([
      busy.then(() => 'answered', error => error),
      new Promise(r => setTimeout(() => r('still waiting'), FAIL_WITHIN_MS)),
    ]);

    // Assert: the waiting request failed, saying Chrome stopped; and so does the next one.
    assert.ok(outcome instanceof Error, `expected an error, got: ${outcome}`);
    assert.match(outcome.message, /Chrome stopped while drawing the draft/);
    await assert.rejects(draft.evaluate('1'), /Chrome stopped while drawing the draft/);
  } finally {
    await draft.close();
    rmSync(dir, {recursive: true, force: true});
  }
});
