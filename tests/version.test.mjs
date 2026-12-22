import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { APP_VERSION, versionLine } from '../lib/version.js';
import { createVoiceLog, LOG_LIMIT } from '../lib/voice-log.js';
import { loadJSON } from './fixtures.mjs';

const read = (f) => readFileSync(new URL(`../${f}`, import.meta.url), 'utf8');

test('the version on the page is the one in package.json', () => {
  assert.equal(APP_VERSION, loadJSON('package.json').version);
});

test('the footer line adds the build only when the site is deployed', () => {
  assert.equal(versionLine('86e1c9fda5ab'), `App version ${APP_VERSION} · build 86e1c9f`);
  for (const build of ['dev', undefined]) assert.equal(versionLine(build), `App version ${APP_VERSION}`);
  assert.match(read('index.html').split('<footer')[1], /id="app-version"/);
});

test('the voice log shows gaps, keeps only recent lines, and never leaves memory', () => {
  let t = 0;
  const log = createVoiceLog({ now: () => t });
  assert.equal(log.text('H'), 'H\nNothing yet.');
  log.add('mic started');
  t = 2500;
  log.add('final: charlie');
  assert.equal(log.text('H'), 'H\n+0.0s mic started\n+2.5s final: charlie');
  for (let i = 0; i < 200; i++) log.add(`line ${i}`);
  assert.equal(log.text('H').split('\n').length, LOG_LIMIT + 1);
  assert.doesNotMatch(read('lib/voice-log.js'), /localStorage|sessionStorage|fetch|sendBeacon/);
});
