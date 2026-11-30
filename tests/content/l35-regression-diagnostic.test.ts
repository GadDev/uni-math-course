import assert from 'node:assert/strict';
import test from 'node:test';
import {
  checkRegressionStep,
  displayRational,
  parseRegressionNumber,
  regressionChallenges,
  regressionSteps,
} from '../../src/lib/l35-regression-diagnostic.ts';
import { centredSums } from '../../src/lib/geometry-labs.ts';

test('exact regression stages match independent fixture values and existing engine', () => {
  const expected = [
    ['2', '11/3', '2', '2', '1', '5/3', '8/3', '17/3'],
    ['2', '8/3', '8', '-8', '-1', '14/3', '2/3', '5/3'],
    ['2', '4', '2', '0', '0', '4', '0', '4'],
    ['2', '3', '0', '0', 'nonunique', '1', '8', '3'],
  ];
  for (const [i, challenge] of regressionChallenges.entries()) {
    const steps = regressionSteps(challenge.points, challenge.predictAt);
    const ids = [
      'mean-x',
      'mean-y',
      'sxx',
      'sxy',
      i === 3 ? 'slope-kind' : 'slope',
      'intercept',
      'loss',
      'prediction',
    ];
    const values = ids.map((id) => {
      const value = steps.find((s) => s.id === id)!.expected;
      return value === 'nonunique' ? value : displayRational(value);
    });
    assert.deepEqual(values, expected[i]);
    const sums = centredSums(challenge.points)!;
    for (const [id, value] of [
      ['sxx', sums.xx],
      ['sxy', sums.xy],
    ] as const) {
      const result = steps.find((s) => s.id === id)!.expected;
      if (result === 'nonunique') throw new Error('Expected number');
      assert.ok(
        Math.abs(result.numerator / result.denominator - value) < 1e-10,
      );
    }
    for (const step of steps) {
      const value =
        step.expected === 'nonunique'
          ? 'non unique'
          : displayRational(step.expected);
      assert.equal(checkRegressionStep(step, value), 'correct');
      assert.ok(step.hint.fr && step.hint.en);
    }
  }
});

test('rejects premature rounding, wrong signs and malformed input', () => {
  const steps = regressionSteps(regressionChallenges[0]!.points, 4);
  const mean = steps.find((s) => s.id === 'mean-y')!;
  assert.equal(checkRegressionStep(mean, '22/6'), 'correct');
  assert.equal(checkRegressionStep(mean, '3,67'), 'different');
  assert.equal(checkRegressionStep(mean, '11/0'), 'format');
  assert.equal(
    checkRegressionStep(
      steps.find((s) => s.id === 'dx-0')!,
      '1',
    ),
    'different',
  );
  assert.deepEqual(parseRegressionNumber('-0,5'), {
    numerator: -1,
    denominator: 2,
  });
  for (const raw of ['', 'NaN', '1e2', '1 2', '1/0', '1/2/3'])
    assert.equal(parseRegressionNumber(raw), null);
  const constant = regressionSteps(regressionChallenges[3]!.points, 2);
  const slope = constant.find((s) => s.id === 'slope-kind')!;
  assert.equal(checkRegressionStep(slope, '0'), 'different');
  assert.equal(checkRegressionStep(slope, 'non unique'), 'correct');
  assert.throws(() => regressionSteps([], 1));
});
