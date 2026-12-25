// Render the same entry without a browser or media devices to verify the default sample.
import assert from 'node:assert/strict';
import { mkdtemp, rm, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import test from 'node:test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { build } from 'vite';
import { profiles } from '../src/services/input.ts';

test('web composer defaults to English, renders all profiles and keeps camera controls hidden until requested', async () => {
  const root = fileURLToPath(new URL('../', import.meta.url));
  const dir = await mkdtemp(join(root, 'node_modules', '.composer-test-'));
  try {
    const result = await build({
      root, configFile: false, logLevel: 'silent',
      ssr: { noExternal: ['protobufjs'] },
      build: { ssr: 'src/InputComposer.tsx', write: false },
    });
    const entry = join(dir, 'sample.mjs');
    await writeFile(entry, result.output.find(chunk => chunk.isEntry).code);
    const { default: Composer } = await import(pathToFileURL(entry).href);
    const html = renderToStaticMarkup(createElement(Composer));
    assert.match(html, /<option [^>]*value="en" selected="">English/);
    assert.match(html, /<textarea [^>]*maxLength="500"/i);
    assert.match(html, /<section [^>]*hidden=""[^>]*aria-label="Sign"/);
    for (const {locale} of profiles) assert.ok(html.includes('value="' + locale + '"'));
    for (const label of ['Sign', 'Dictate', 'Read aloud', 'Thank you']) {
      assert.ok(html.includes(label + '</button>'), label);
    }
    assert.match(html, /aria-label="Copy message"/);
  } finally {
    await rm(dir, { recursive: true, force: true });
  }
});
