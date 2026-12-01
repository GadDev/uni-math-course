import assert from 'node:assert/strict';
import test from 'node:test';
import { isPrefixFree } from '../../src/lib/information-labs.ts';
import {
  checkClassification,
  checkInsertion,
  checkWitness,
  classification,
  construction,
} from '../../src/lib/l45-prefix-diagnostic.ts';

test('insertion detects exact duplicate, ancestor and descendant', () => {
  assert.deepEqual(checkInsertion({ x: '0' }, 2, '01'), {
    ok: false,
    reason: 'ancestor',
    symbol: 'x',
    word: '0',
  });
  assert.equal(checkInsertion({ x: '10' }, 2, '10').ok, false);
  assert.deepEqual(checkInsertion({ x: '10' }, 1, '1'), {
    ok: false,
    reason: 'descendant',
    symbol: 'x',
    word: '10',
  });
  assert.deepEqual(checkInsertion({}, 2, '2'), { ok: false, reason: 'format' });
  assert.deepEqual(checkInsertion({}, 2, '1'), { ok: false, reason: 'length' });
});

test('both mirrored trees and all compatible leaf swaps are accepted', () => {
  for (const words of [
    ['0', '10', '110', '111'],
    ['1', '01', '000', '001'],
    ['0', '11', '101', '100'],
  ]) {
    const accepted: Record<string, string> = {};
    for (const [i, step] of construction.entries()) {
      assert.equal(checkInsertion(accepted, step.length, words[i]!).ok, true);
      accepted[step.symbol] = words[i]!;
    }
    assert.equal(isPrefixFree(accepted), true);
  }
});

test('prefix failure is not automatically ambiguity; witness checks all bits', () => {
  const code = classification[0]!.code;
  for (const witness of ['z/yx', 'yx/z', 'xz/xyx'])
    assert.equal(checkWitness(code, witness), 'correct');
  assert.equal(checkWitness(code, 'z/z'), 'same-message');
  assert.equal(checkWitness(code, 'z/y'), 'different-bits');
  assert.equal(checkWitness(code, 'z/q'), 'format');
  assert.equal(checkClassification(0, 'unique', 'no'), true);
  assert.equal(checkClassification(1, 'prefix', 'no'), true);
  assert.equal(checkClassification(1, 'unique', 'yes'), true);
  assert.equal(checkClassification(1, 'proof', 'sample'), false);
  assert.equal(checkClassification(1, 'proof', 'ones'), true);
  assert.equal(checkClassification(2, 'prefix', 'yes'), true);
  assert.equal(checkClassification(2, 'proof', 'leaves'), true);
});
