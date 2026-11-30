import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import {
  grade,
  parseResponse,
  publicExercise,
  type SingleChoiceExercise,
} from '../../src/lib/exercises/grading.ts';
import { summarise } from '../../src/lib/exercises/progress.ts';
import type { AttemptRow } from '../../src/lib/exercises/submit.ts';

type Item = SingleChoiceExercise & { objectiveId: string };
const readBank = (lesson: string, version: number): Item[] =>
  JSON.parse(readFileSync(`exercises/${lesson}/v${version}.json`, 'utf8'))
    .exercises;

const objectives = {
  L44: [5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 1, 2, 3, 4, 6],
  L45: [4, 5, 4, 5, 4, 5, 4, 5, 4, 6, 5, 4, 1, 2, 3],
  L48: [1, 3, 3, 4, 3, 2, 5, 6, 4, 4, 3, 4, 3, 2, 6],
  L49: [1, 2, 3, 3, 3, 3, 3, 5, 4, 4, 5, 4, 3, 6, 6],
};

test('four aligned C04 banks retain identities and grading contracts', () => {
  const difficulties = { easy: 0, medium: 0, hard: 0 };
  for (const [lesson, mapping] of Object.entries(objectives)) {
    const version = lesson === 'L49' ? 3 : 4;
    const old = readBank(lesson, version - 1);
    const current = readBank(lesson, version);
    assert.equal(current.length, 15);
    assert.deepEqual(
      current.map((e) => e.id),
      old.map((e) => e.id),
    );
    assert.deepEqual(
      current.map((e) => e.objectiveId),
      mapping.map((n) => `${lesson}-O0${n}`),
    );
    assert.equal(new Set(current.map((e) => e.objectiveId)).size, 6);
    for (const [i, exercise] of current.entries()) {
      assert.equal(exercise.version, version);
      assert.equal(exercise.type, 'single-choice');
      assert.equal(exercise.answer, old[i]!.answer);
      const level = exercise.difficulty as keyof typeof difficulties;
      assert.ok(Object.hasOwn(difficulties, level));
      difficulties[level]++;
      for (const option of exercise.options) {
        const response = parseResponse(exercise, { optionId: option.id });
        assert.ok(response);
        const result = grade(exercise, response);
        assert.equal(result.correct, option.id === exercise.answer);
        assert.deepEqual(result.feedback, option.feedback);
      }
      const projected = publicExercise(exercise);
      assert.ok(!Object.hasOwn(projected, 'answer'));
      assert.ok(!Object.hasOwn(projected, 'explanation'));
      if (projected.type === 'single-choice') {
        assert.ok(
          projected.options.every((o) => !Object.hasOwn(o, 'feedback')),
        );
      }
    }
  }
  assert.deepEqual(difficulties, { easy: 33, medium: 23, hard: 4 });
});

test('revised examples preserve leading zeros and exact collision witnesses', () => {
  const lookup = (lesson: string, version: number, number: string) => {
    const item = readBank(lesson, version).find(
      (e) => e.id === `${lesson}-E${number}`,
    )!;
    return item.options.find((o) => o.id === item.answer)!.label.fr;
  };
  assert.equal(lookup('L44', 4, '01'), '001011 ; 6 bits');
  assert.equal(lookup('L44', 4, '15'), '0 | 01 | 11 ; 5 bits');
  assert.equal(lookup('L45', 4, '13'), 'xyz');
  assert.equal(lookup('L45', 4, '15'), 'y et xx');
  assert.equal(lookup('L48', 4, '01'), '$-3$');
  assert.equal(lookup('L48', 4, '08'), 'H=3/2 ; L=2');
  assert.equal(lookup('L48', 4, '11'), '$0$');
  assert.equal(lookup('L49', 3, '09'), '010111110');
  assert.equal(lookup('L49', 3, '13'), '7, 14, 28');
});

test('archived L45 evidence retains its original prompt and verdict', () => {
  const original = readBank('L45', 3).find((e) => e.id === 'L45-E15')!;
  const revised = readBank('L45', 4).find((e) => e.id === original.id)!;
  assert.notDeepEqual(original.prompt, revised.prompt);
  const attempt: AttemptRow = {
    id: 'old-attempt',
    userId: 'learner',
    submissionId: 'old-submission',
    exerciseId: original.id,
    exerciseVersion: original.version,
    response: { optionId: original.answer },
    correct: true,
    hintUsed: false,
    independentEvidence: true,
    locale: 'fr',
    createdAt: '2026-11-29T12:00:00.000Z',
  };
  const archive = new Map([
    [`${original.id}@3`, original],
    [`${revised.id}@4`, revised],
  ]);
  const summary = summarise(
    [attempt],
    new Map([[revised.id, revised]]),
    20,
    archive,
  );
  assert.equal(summary.totalAttempts, 1);
  assert.equal(summary.lessons[0]!.attempted, 0);
  assert.equal(summary.lessons[0]!.mastered, 0);
  assert.equal(summary.history[0]!.archived, true);
  assert.equal(summary.history[0]!.correct, true);
  assert.deepEqual(summary.history[0]!.prompt, original.prompt);
  assert.deepEqual(summary.history[0]!.explanation, original.explanation);
});
