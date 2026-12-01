import assert from 'node:assert/strict';
import test from 'node:test';
import { comparePolynomial } from '../../src/lib/l39-polynomial.ts';
import {
  checkDerivativeStage,
  derivativeChallenges,
} from '../../src/lib/l39-derivative-diagnostic.ts';

test('exact polynomial equality accepts expanded and factored forms', () => {
  for (const [a, b] of [
    ['2x(2x+1)+2x^2', '6x^2+2x'],
    ['2x(3x+1)', '6x^2+2x'],
    ['6(2x-3)^2', '24x^2-72x+54'],
    ['2(x-1)-(2x+3)', '-5'],
    ['(x-1)^2', 'x^2-2x+1'],
    ['-x^2', '0-x*x'],
    ['(-x)^2', 'x²'],
  ])
    assert.equal(comparePolynomial(a!, b!), 'correct');
  assert.equal(comparePolynomial('x^2+x', '2x'), 'different');
  assert.equal(comparePolynomial('3(2x-3)^2', '6(2x-3)^2'), 'different');
});

test('unsupported syntax and oversized input are not mathematical diagnoses', () => {
  for (const value of [
    '',
    'x/2',
    'x^-1',
    'x^7',
    '0^0',
    '(x+1',
    'sin(x)',
    '2 3x+@',
    'x=2',
    'x'.repeat(101),
    '((x^6)^6)^6',
    '((((999999^6)^6)^6)^6)^6',
    '2 3x',
  ])
    assert.equal(comparePolynomial(value, 'x'), 'format');
});

test('every authored stage is valid and key misconceptions are rejected', () => {
  for (const [i, challenge] of derivativeChallenges.entries())
    for (const [j, path] of challenge.paths.entries())
      for (const [k, stage] of path.stages.entries()) {
        const answer =
          stage.kind === 'domain' ? 'x!=' + stage.answer : stage.answer;
        assert.equal(checkDerivativeStage(i, j, k, answer), 'correct');
        assert.ok(stage.hint.fr && stage.hint.en);
      }
  assert.equal(checkDerivativeStage(0, 0, 0, '4x^4'), 'different');
  assert.equal(checkDerivativeStage(0, 0, 1, '4x^3'), 'different');
  assert.equal(checkDerivativeStage(0, 0, 2, '4'), 'different');
  assert.equal(checkDerivativeStage(1, 0, 2, '4x'), 'different');
  assert.equal(checkDerivativeStage(1, 1, 0, 'x^2(2x+1)'), 'different');
  assert.equal(checkDerivativeStage(1, 1, 0, 'x^2+2x^3'), 'correct');
  assert.equal(checkDerivativeStage(1, 1, 1, '2x(3x+1)'), 'correct');
  assert.equal(checkDerivativeStage(2, 0, 0, 'R'), 'different');
  assert.equal(checkDerivativeStage(2, 0, 0, 'x≠1'), 'correct');
  assert.equal(checkDerivativeStage(2, 0, 3, '5'), 'different');
  assert.equal(checkDerivativeStage(2, 0, 4, 'x-1'), 'different');
  assert.equal(checkDerivativeStage(3, 0, 2, '3(2x-3)^2'), 'different');
  assert.equal(checkDerivativeStage(3, 1, 1, '6(2x-3)^2'), 'correct');
  assert.equal(checkDerivativeStage(4, 0, 3, 'R'), 'different');
  assert.equal(checkDerivativeStage(4, 0, 3, 'x!=3'), 'correct');
});
