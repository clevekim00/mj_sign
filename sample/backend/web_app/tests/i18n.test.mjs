import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { profiles } from '../src/services/input.ts';
import { displayColumn, languages as uiLanguages } from '../src/uiLanguage.ts';

const read = path => readFileSync(new URL(path, import.meta.url), 'utf8');
const languages = profiles.map(({ locale }) => locale.split('-')[0]);

test('display language uses URL, saved choice, browser preferences, then English', () => {
  assert.deepEqual(uiLanguages, languages);
  const choose = (...args) => uiLanguages[displayColumn(...args)];
  assert.equal(choose('ko', 'fr', ['ja-JP']), 'ko');
  assert.equal(choose('it', 'fr', ['ja-JP']), 'fr');
  assert.equal(choose(null, null, ['it-IT', 'ja-JP', 'de']), 'ja');
  assert.equal(choose('ru', 'pt', ['it-IT', 'nl']), 'en');
  assert.equal(choose(null, null, []), 'en');
});

function checkLabels(labels) {
  for (const [key, row] of Object.entries(labels)) {
    assert.equal(row.length, languages.length, key);
    row.forEach((label, i) => {
      assert.ok(label.trim(), key + ' ' + languages[i]);
      assert.deepEqual(label.match(/\{\w+\}/g), row[0].match(/\{\w+\}/g), key);
    });
  }
}

test('web input and studio translations cover the seven language columns', () => {
  const catalog = JSON.parse(read('../src/messages.json'));
  checkLabels(catalog);
  assert.equal(languages.length, 7);
  assert.equal(new Set(catalog.language).size, languages.length);
});

test('video sample has matching languages and translations for all controls', () => {
  const html = read('../../model_server/sign_video/index.html');
  const selector = html.match(/<select id="language"[^>]*>([\s\S]*?)<\/select>/)[1];
  assert.deepEqual(Array.from(selector.matchAll(/option value="([^"]+)"/g), m => m[1]), languages);
  const catalog = Object.fromEntries(Array.from(html.matchAll(/^  (\w+): (\[.*\]),?$/gm),
    ([, key, values]) => [key, JSON.parse(values)]));
  checkLabels(catalog);
  for (const [, label, status] of html.matchAll(/data-(?:aria|i18n)="(\w+)"|\b(?:say|t)\('(\w+)'/g)) {
    assert.ok(catalog[label || status], label || status);
  }
});
