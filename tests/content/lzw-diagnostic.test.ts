import assert from 'node:assert/strict';
import test from 'node:test';
import { decodeLzw, encodeLzw } from '../../src/lib/lzw.ts';
import { checkGuidedLzwStep } from '../../src/lib/lzw-diagnostic.ts';

test('checks output before the dictionary addition and allows a focused retry', () => {
  const step = encodeLzw('AB', 'AB').steps[0]!;
  const wrong = checkGuidedLzwStep(step, 'encode', '2', 'BA');
  assert.equal(wrong.correct, false);
  if (wrong.correct) throw new Error('Expected a diagnostic');
  assert.equal(wrong.field, 'output');
  assert.equal(wrong.reason, 'output');
  assert.ok(wrong.feedback.fr.startsWith('À revoir.'));
  assert.ok(wrong.feedback.en.startsWith('Try again.'));
  assert.equal('expected' in wrong, false);
  assert.equal('entry' in wrong, false);

  const next = checkGuidedLzwStep(step, 'encode', '1', 'BA');
  assert.equal(next.correct, false);
  if (next.correct) throw new Error('Expected a diagnostic');
  assert.equal(next.field, 'entry');
  assert.equal(next.reason, 'dictionary-transition');
  assert.deepEqual(checkGuidedLzwStep(step, 'encode', ' 1 ', ' AB '), {
    correct: true,
  });
});

test('rejects malformed entries without classifying an unseen calculation', () => {
  const step = encodeLzw('AB', 'AB').steps[0]!;
  for (const raw of ['', '01', '1.0', '0', '9007199254740992']) {
    const verdict = checkGuidedLzwStep(step, 'encode', raw, 'AB');
    assert.equal(verdict.correct, false);
    if (verdict.correct) throw new Error('Expected a diagnostic');
    assert.equal(verdict.field, 'output');
    assert.equal(verdict.reason, 'malformed');
  }
  const verdict = checkGuidedLzwStep(step, 'encode', '1', 'AB=3');
  assert.equal(verdict.correct, false);
  if (verdict.correct) throw new Error('Expected a diagnostic');
  assert.equal(verdict.field, 'entry');
  assert.equal(verdict.reason, 'malformed');
});

test('handles no-output, final flush and incomplete decoding entries', () => {
  const trace = encodeLzw('AAAAAA', 'A');
  assert.deepEqual(
    checkGuidedLzwStep(trace.steps[1]!, 'encode', '-', '—'),
    { correct: true },
  );
  const final = trace.steps.at(-1)!;
  const verdict = checkGuidedLzwStep(final, 'encode', '3', 'AAAA');
  assert.equal(verdict.correct, false);
  if (verdict.correct) throw new Error('Expected a diagnostic');
  assert.equal(verdict.field, 'entry');
  assert.deepEqual(checkGuidedLzwStep(final, 'encode', '3', '-'), {
    correct: true,
  });
  const special = decodeLzw([1, 2, 3, 5], 'AB').steps.at(-1)!;
  assert.equal(special.special, true);
  assert.deepEqual(checkGuidedLzwStep(special, 'decode', 'ABA', 'ABA'), {
    correct: true,
  });
  const pending = checkGuidedLzwStep(special, 'decode', 'ABA', 'ABA?');
  assert.equal(pending.correct, false);
  if (pending.correct) throw new Error('Expected a diagnostic');
  assert.equal(pending.field, 'entry');
  assert.equal(pending.reason, 'malformed');
});
