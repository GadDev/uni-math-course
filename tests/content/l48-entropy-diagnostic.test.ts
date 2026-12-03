import assert from 'node:assert/strict';
import test from 'node:test';
import {
  checkEntropyStep,
  entropyChallenges,
  entropySteps,
  parseEntropyNumber,
} from '../../src/lib/l48-entropy-diagnostic.ts';
import { isPrefixFree } from '../../src/lib/information-labs.ts';

const steps = entropyChallenges.map(entropySteps);
const stage = (i: number, id: string) => steps[i]!.find((s) => s.id === id)!;

test('dyadic contributions, entropy, mean length and total length', () => {
  for (const [id, answer] of [
    ['sum', '1'],
    ['log-x', '-1'],
    ['info-x', '1'],
    ['weighted-x', '1/2'],
    ['weighted-z', '3/8'],
    ['weighted-w', '1/4'],
    ['entropy', '15/8'],
    ['length', '17/8'],
    ['message-length', '16'],
    ['info-unit', 'bits'],
    ['entropy-unit', 'per-symbol'],
    ['length-unit', 'per-symbol'],
    ['message-unit', 'bits'],
  ] as const)
    assert.equal(checkEntropyStep(stage(0, id), answer), 'correct', id);
  assert.equal(checkEntropyStep(stage(0, 'entropy'), '1,875'), 'correct');
  assert.equal(checkEntropyStep(stage(0, 'info-x'), '-1'), 'different');
  assert.equal(checkEntropyStep(stage(0, 'entropy-unit'), 'bits'), 'different');
  assert.equal(checkEntropyStep(stage(0, 'base'), '10'), 'different');
  assert.equal(isPrefixFree(entropyChallenges[0]!.code!), true);
});

test('rounding policy and distinction between H and L', () => {
  assert.equal(checkEntropyStep(stage(1, 'log-x'), '-0.5850'), 'correct');
  assert.equal(checkEntropyStep(stage(1, 'weighted-x'), '0,3900'), 'correct');
  assert.equal(checkEntropyStep(stage(1, 'entropy'), '0.9183'), 'correct');
  assert.equal(checkEntropyStep(stage(1, 'entropy'), '0.92'), 'different');
  assert.equal(checkEntropyStep(stage(1, 'length'), '1'), 'correct');
  assert.equal(checkEntropyStep(stage(1, 'message-length'), '4'), 'correct');
  assert.equal(checkEntropyStep(stage(5, 'weighted-x'), '0,5283'), 'correct');
  assert.equal(checkEntropyStep(stage(5, 'entropy'), '1,5849'), 'different');
  assert.equal(checkEntropyStep(stage(5, 'entropy'), '1,5850'), 'correct');
  assert.equal(checkEntropyStep(stage(5, 'length'), '2'), 'correct');
  assert.equal(checkEntropyStep(stage(5, 'message-length'), '8'), 'correct');
});

test('zero extension and invalid distributions', () => {
  assert.equal(checkEntropyStep(stage(2, 'log-x'), '0'), 'different');
  assert.equal(checkEntropyStep(stage(2, 'info-x'), 'undefined'), 'correct');
  assert.equal(checkEntropyStep(stage(2, 'weighted-x'), '0'), 'correct');
  assert.equal(checkEntropyStep(stage(2, 'entropy'), '0'), 'correct');
  for (const i of [3, 4]) {
    assert.equal(steps[i]!.length, 2);
    assert.equal(checkEntropyStep(stage(i, 'valid'), 'no'), 'correct');
  }
  assert.equal(checkEntropyStep(stage(3, 'sum'), '5/4'), 'correct');
  assert.equal(checkEntropyStep(stage(4, 'sum'), '1'), 'correct');
  for (const input of ['', '1/0', 'NaN', '1e2', '2 3', '1/2/3'])
    assert.equal(parseEntropyNumber(input), null);
  assert.equal(parseEntropyNumber('−0,5'), -0.5);
});
