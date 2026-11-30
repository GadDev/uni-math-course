import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import {
  chapter4Ninja,
  chapter4NinjaProblems,
  ninjaProblemsForLesson,
} from '../../src/lib/chapter-04-ninja.ts';

test('compact C04 paper covers all fifteen lessons with exact page references', () => {
  assert.equal(chapter4Ninja.problems, 10);
  assert.equal(chapter4Ninja.marks, 40);
  assert.equal(chapter4Ninja.language, 'fr');
  assert.equal(chapter4NinjaProblems.length, 10);
  assert.deepEqual(
    chapter4NinjaProblems.map((problem) => problem.id),
    Array.from({ length: 10 }, (_, i) =>
      'N' + String(i + 1).padStart(2, '0'),
    ),
  );
  assert.deepEqual(
    chapter4NinjaProblems.map((problem) => problem.page),
    [1, 1, 2, 2, 3, 3, 4, 4, 5, 5],
  );
  for (let n = 43; n <= 57; n++) {
    assert.ok(ninjaProblemsForLesson('L' + n).length > 0);
  }
  assert.deepEqual(
    ninjaProblemsForLesson('L51').map((problem) => problem.page),
    [1, 3],
  );
  assert.equal(ninjaProblemsForLesson('L58').length, 0);
});

test('both exact reviewed Ninja PDFs must be committed before publication', () => {
  for (const document of [chapter4Ninja.exercises, chapter4Ninja.solutions]) {
    const bytes = readFileSync('public/' + document.path);
    assert.equal(bytes.subarray(0, 5).toString(), '%PDF-');
    assert.equal(
      createHash('sha256').update(bytes).digest('hex'),
      document.sha256,
    );
    assert.equal(document.pages, 5);
  }
});
