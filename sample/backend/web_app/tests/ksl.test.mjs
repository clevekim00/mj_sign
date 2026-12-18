import test from 'node:test';
import assert from 'node:assert/strict';
import { classify, describe } from '../src/services/ksl.ts';

function gesture(direction, length = 16, offset = 0) {
  return Array.from({ length }, (_, index) => ({
    left: [],
    right: Array.from({ length: 21 }, (_, point) => ({
      x: 0.5 + offset + direction * 0.3 * index / (length - 1),
      y: 0.6 - point * 0.01,
      z: 0,
    })),
  }));
}

test('matches the registered motion across speed and horizontal positions', () => {
  const registrations = [
    { word: '가', sample: describe(gesture(1)) },
    { word: '나', sample: describe(gesture(-1)) },
  ];
  assert.equal(classify(describe(gesture(1, 23, -0.1)), registrations), '가');
  assert.equal(classify(describe(gesture(-1, 10)), registrations), '나');
});

test('rejects ambiguous labels, unfamiliar motion and missing landmarks', () => {
  const sample = describe(gesture(1));
  assert.equal(classify(sample, []), null);
  assert.equal(classify(sample, [{ word: '가', sample }, { word: '나', sample }]), null);
  assert.equal(classify(describe(gesture(-1)), [{ word: '가', sample }]), null);
  assert.equal(describe(gesture(1, 3)), null);
  const invalid = gesture(1);
  invalid[1].right[2].x = NaN;
  assert.equal(describe(invalid), null);
  invalid[1].right = [];
  assert.equal(describe(invalid), null);
});
