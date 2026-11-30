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
  L50: [1, 2, 3, 6, 2, 4, 5, 6, 4, 1, 5, 3, 4, 6, 5],
  L51: [1, 3, 5, 2, 1, 4, 4, 5, 2, 6, 1, 1, 3, 5, 2],
  L52: [1, 2, 3, 4, 6, 1, 4, 4, 5, 2, 4, 5, 3, 4, 2],
  L53: [1, 2, 4, 3, 5, 4, 2, 6, 5, 1, 5, 6, 6, 2, 6],
  L54: [1, 2, 4, 1, 2, 3, 5, 4, 4, 6, 5, 5, 2, 6, 3],
};

test('L50–L54 proof prerequisites cover all objectives and retain stable keys', () => {
  const difficulties = { easy: 0, medium: 0, hard: 0 };
  for (const [lesson, mapping] of Object.entries(objectives)) {
    const old = readBank(lesson, 1);
    const current = readBank(lesson, 2);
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
      assert.equal(exercise.version, 2);
      assert.equal(exercise.type, 'single-choice');
      assert.equal(exercise.answer, old[i]!.answer);
      assert.notDeepEqual(exercise.hint, old[i]!.hint);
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
  assert.deepEqual(difficulties, { easy: 33, medium: 40, hard: 2 });
});

test('the two strict inequalities are distinct; equality requires both conditions', () => {
  const entropy = (p: number[]) => -p.reduce((s, x) => s + x * Math.log2(x), 0);
  const cases = [
    { p: [0.5, 0.25, 0.25], lengths: [2, 3, 3], expected: [1.5, 1.5, 2.5] },
    { p: [0.25, 0.5, 0.25], lengths: [1, 2, 2], expected: [1.5, 1.75, 1.75] },
    { p: [0.5, 0.25, 0.25], lengths: [1, 2, 2], expected: [1.5, 1.5, 1.5] },
  ];
  for (const { p, lengths, expected } of cases) {
    const k = lengths.reduce((s, l) => s + 2 ** -l, 0);
    const l = p.reduce((s, x, i) => s + x * lengths[i]!, 0);
    assert.deepEqual([entropy(p), l + Math.log2(k), l], expected);
  }
  const item = readBank('L53', 2).find((e) => e.id === 'L53-E12')!;
  assert.equal(
    item.options.find((o) => o.id === item.answer)!.label.fr,
    'La première seulement.',
  );
});

test('block entropy additivity and Huffman cost satisfy the quantitative bound for examples', () => {
  const p = [0.75, 0.25];
  const entropy = (a: number[]) => -a.reduce((s, x) => s + x * Math.log2(x), 0);
  for (let n = 1; n <= 8; n++) {
    let blocks = [1];
    for (let i = 0; i < n; i++)
      blocks = blocks.flatMap((x) => p.map((y) => x * y));
    const h = entropy(blocks);
    assert.ok(Math.abs(h - n * entropy(p)) < 1e-10);
    let cost = 0;
    while (blocks.length > 1) {
      blocks.sort((a, b) => a - b);
      const weight = blocks.shift()! + blocks.shift()!;
      cost += weight;
      blocks.push(weight);
    }
    assert.ok(cost + 1e-10 >= h);
    assert.ok(cost < h + 1);
  }
});

test('archived L53 prompt and evidence remain historical', () => {
  const original = readBank('L53', 1).find((e) => e.id === 'L53-E12')!;
  const revised = readBank('L53', 2).find((e) => e.id === original.id)!;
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
    createdAt: '2026-11-29T21:00:00.000Z',
  };
  const archive = new Map([
    [`${original.id}@1`, original],
    [`${revised.id}@2`, revised],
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
