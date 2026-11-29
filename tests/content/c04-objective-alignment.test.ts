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
  L43: [4, 4, 4, 4, 5, 5, 4, 4, 3, 3, 1, 2, 5, 6, 4],
  L46: [4, 4, 4, 4, 4, 2, 4, 4, 5, 3, 1, 3, 6, 2, 4],
  L47: [3, 2, 2, 2, 2, 1, 3, 4, 1, 5, 2, 2, 2, 1, 6],
};

test('C04 v4 covers each reviewed objective without changing exercise IDs', () => {
  const difficulties = { easy: 0, medium: 0, hard: 0 };
  for (const [lesson, mapping] of Object.entries(objectives)) {
    const old = readBank(lesson, 3);
    const current = readBank(lesson, 4);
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
      assert.equal(exercise.version, 4);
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
  assert.deepEqual(difficulties, { easy: 23, medium: 20, hard: 2 });
});

test('revised content does not retrospectively certify archived attempts', () => {
  const original = readBank('L43', 3).find((e) => e.id === 'L43-E13')!;
  const revised = readBank('L43', 4).find((e) => e.id === original.id)!;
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
