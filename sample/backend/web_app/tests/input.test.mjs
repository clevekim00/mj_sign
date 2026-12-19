import assert from 'node:assert/strict';
import test from 'node:test';
import { candidate, insertText, profiles, streamQuery } from '../src/services/input.ts';

test('only verified final candidates for this session are eligible for review', () => {
  const event = {session_id: 'a', event_type: 'result', engine_mode: 'real', confidence: .6, is_final: true, text: ' hi '};
  assert.equal(candidate(event, 'a'), 'hi');
  for (const patch of [{session_id:'b'}, {is_final:false}, {event_type:'error'}, {engine_mode:'mock'},
    {engine_mode:undefined}, {confidence:NaN}, {confidence:1.1}, {confidence:.59}, {text:42}]) {
    assert.equal(candidate({...event,...patch}, 'a'), '');
  }
});

test('replace selection, retain punctuation, avoid artificial CJK spaces', () => {
  assert.deepEqual(insertText('안녕 친구!', 3, 5, '여러분', 'ko-KR'), {text:'안녕 여러분!',cursor:6});
  assert.deepEqual(insertText('one', 3, 3, 'two', 'en-US'), {text:'one two', cursor:7});
  assert.equal(insertText('今日は', 2, 2, 'の天気', 'ja-JP').text,'今日の天気は');
  assert.equal(insertText('你好', 1, 1, '们', 'zh-CN').text,'你们好');
});

test('seven distinct stream routes preserve the ASL special profile', () => {
  assert.equal(new Set(profiles.map(p => streamQuery(p).get('model_profile'))).size, 7);
  assert.equal(streamQuery(profiles[1]).get('model_profile'), 'sign-gemma');
  for (const p of profiles) assert.equal(streamQuery(p).get('sign_language'), p.sign_language);
});
