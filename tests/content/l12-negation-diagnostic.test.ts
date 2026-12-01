import assert from 'node:assert/strict';
import test from 'node:test';
import {
  checkNegationStep,
  negationCases,
  predicateText,
  prefixText,
} from '../../src/lib/l12-negation-diagnostic.ts';

const [implication, conjunction, nested] = negationCases;
const check = checkNegationStep;
test('prefix distinguishes order, domain, swap, and malformed input', () => {
  for (const [value, code] of [
    ['∀x∈X ∃y∈Y', 'quantifier-swap'],
    ['∀y∈Y ∃x∈X', 'quantifier-order'],
    ['∃x∈Y ∀y∈X', 'domain'],
    ['∃x∈X', 'quantifier-order'],
    ['∃x∈X ∀y∈Y ¬P', 'format'],
  ] as const) {
    const result = check(nested!, 'prefix', value);
    assert.equal(result.correct, false);
    if (result.correct) throw new Error('Expected failure');
    assert.equal(result.code, code);
    assert.ok(result.feedback.fr && result.feedback.en);
  }
  assert.deepEqual(check(nested!, 'prefix', 'exists x in X forall y in Y'), {
    correct: true,
  });
  assert.deepEqual(check(implication!, 'prefix', 'exists x in R'), {
    correct: true,
  });
  assert.deepEqual(check(conjunction!, 'prefix', '∀x∈ℤ'), {
    correct: true,
  });
});

test('accepts commuted operands and aliases, not an invalid connector or scope', () => {
  for (const value of ['A∧¬B', 'not B and A', '(A) && (¬B)'])
    assert.deepEqual(check(implication!, 'predicate', value), {
      correct: true,
    });
  for (const value of ['¬A∨¬B', 'not B or not A'])
    assert.deepEqual(check(conjunction!, 'predicate', value), {
      correct: true,
    });
  for (const [value, code] of [
    ['A⇒¬B', 'connective'],
    ['¬A∧¬B', 'scope'],
    ['A∧A', 'format'],
    ['¬(A⇒B)', 'format'],
  ] as const) {
    const verdict = check(implication!, 'predicate', value);
    if (verdict.correct) throw new Error('Expected failure');
    assert.equal(verdict.code, code);
  }
});

test('preserves antecedent, negates strict and inclusive boundaries, checks witnesses', () => {
  assert.deepEqual(check(implication!, 'first-sign', '>='), {
    correct: true,
  });
  assert.deepEqual(check(implication!, 'second-sign', '<='), {
    correct: true,
  });
  assert.equal(check(implication!, 'second-sign', '<').correct, false);
  assert.deepEqual(check(conjunction!, 'first-sign', '≤'), {
    correct: true,
  });
  assert.deepEqual(check(conjunction!, 'second-sign', '>'), {
    correct: true,
  });
  for (const value of ['2', '-2', '-3.5', '-3,5'])
    assert.equal(check(implication!, 'witness', value).correct, true);
  for (const value of ['1', '3', '1/2', 'NaN', ''])
    assert.equal(check(implication!, 'witness', value).correct, false);
  for (const value of ['2', '3'])
    assert.equal(check(conjunction!, 'witness', value).correct, true);
  assert.equal(check(conjunction!, 'witness', '2.5').correct, false);
  for (const value of ['0', '1', '3'])
    assert.equal(check(nested!, 'witness', value).correct, false);
  assert.equal(check(nested!, 'witness', '2').correct, true);
  assert.equal(prefixText(nested!, true), '∃x ∈ X  ∀y ∈ Y');
  assert.equal(predicateText(implication!, true), '(x² ≥ 4) ∧ (x ≤ 2)');
  assert.equal(predicateText(conjunction!, true), '(x ≤ 1) ∨ (x > 3)');
  assert.equal(predicateText(nested!, true), '(y ≤ x) ∨ (y > x + 1)');
});
