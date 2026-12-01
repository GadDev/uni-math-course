import assert from 'node:assert/strict';
import test from 'node:test';
import {
  checkEquationStep,
  checkSolutionSet,
  parseCondition,
} from '../../src/lib/l24-equation-diagnostic.ts';

test('equivalent paths, exact fractions, and reversed sides', () => {
  const start = '4x+3=2x+10';
  for (const path of [
    ['2x+3=10', '2x=7', 'x=7/2'],
    ['4x=2x+7', '7=2x', '3,5=x'],
    ['-2x=-7', 'x=14/4'],
  ]) {
    let previous = start;
    for (const [i, step] of path.entries()) {
      assert.deepEqual(checkEquationStep(previous, step), {
        correct: true,
        finished: i === path.length - 1,
      });
      previous = step;
    }
  }
  assert.deepEqual(checkEquationStep(start, '2x=8'), {
    correct: false,
    reason: 'non-equivalent',
  });
  assert.equal(checkEquationStep(start, '0=0').correct, false);
});

test('direction and boundary are checked using exact solution sets', () => {
  const start = '-3x+5≥11';
  for (const value of ['-3x>=6', '3x<=-6', '-6>=3x'])
    assert.equal(checkEquationStep(start, value).correct, true);
  assert.deepEqual(checkEquationStep(start, 'x>=-2'), {
    correct: false,
    reason: 'direction',
  });
  assert.deepEqual(checkEquationStep(start, 'x<-2'), {
    correct: false,
    reason: 'boundary',
  });
  assert.deepEqual(checkEquationStep(start, '-2>=x'), {
    correct: true,
    finished: true,
  });
  assert.equal(checkEquationStep(start, 'x=-2').correct, false);
});

test('zero coefficient, identities, contradictions and malformed syntax', () => {
  assert.deepEqual(checkEquationStep('2x+3=2x+3', '0=0'), {
    correct: true,
    finished: true,
  });
  assert.deepEqual(checkEquationStep('2x+3=2x+4', '0=1'), {
    correct: true,
    finished: true,
  });
  assert.equal(checkEquationStep('2x+3=2x+4', '0=0').correct, false);
  assert.equal(checkSolutionSet('2x+3=2x+3', 'all'), true);
  assert.equal(checkSolutionSet('2x+3=2x+4', 'none'), true);
  assert.equal(checkSolutionSet('2x+3=2x+4', 'all'), false);
  for (const value of [
    'x=1/0',
    'x/x=1',
    'x^2=1',
    'x==2',
    'x=1+-2',
    'x=Infinity',
    'x=1e2',
    'x=',
  ]) {
    assert.equal(parseCondition(value), null);
  }
});
