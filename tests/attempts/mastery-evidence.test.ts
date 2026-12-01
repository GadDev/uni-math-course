import assert from 'node:assert/strict';
import test from 'node:test';
import { readFileSync } from 'node:fs';
import type { Exercise } from '../../src/lib/exercises/grading.ts';
import type { AttemptRow } from '../../src/lib/exercises/submit.ts';
import {
  masteryEvidence,
  masteryPilots,
} from '../../src/lib/exercises/mastery-evidence.ts';

const bank = new Map(
  ['L03', 'L05'].flatMap((lesson) => {
    const data = JSON.parse(
      readFileSync('exercises/' + lesson + '/v3.json', 'utf8'),
    ) as { exercises: Exercise[] };
    return data.exercises.map((item) => [item.id, item] as const);
  }),
);
let sequence = 0;
function row(
  exerciseId: string,
  hour: number,
  overrides: Partial<AttemptRow> = {},
): AttemptRow {
  const id = String(++sequence);
  return {
    id,
    userId: 'owner',
    submissionId: id,
    exerciseId,
    exerciseVersion: 3,
    response: { cells: {} },
    correct: true,
    hintUsed: false,
    independentEvidence: true,
    locale: 'fr',
    createdAt: new Date(Date.UTC(2026, 10, 1) + hour * 3600000).toISOString(),
    ...overrides,
  };
}
const evaluate = (rows: AttemptRow[]) => masteryEvidence(rows, bank, 'owner');
const l05 = (rows: AttemptRow[]) => evaluate(rows).pilots[1]!;

test('curated versioned families match actual released constructed questions', () => {
  for (const pilot of masteryPilots) {
    for (const id of pilot.families.flat()) {
      const item = bank.get(id)!;
      assert.equal(item.version, pilot.version);
      assert.equal(item.type, 'truth-table');
      assert.equal(
        (item as Exercise & { objectiveId: string }).objectiveId,
        pilot.objective,
      );
    }
  }
  assert.equal(l05([]).status, 'unknown');
  assert.equal(l05([]).nextExerciseId, 'L05-E02');
});

test('two distinct fresh families at least 24 hours apart, no open error', () => {
  const first = row('L05-E02', 0);
  assert.equal(l05([first]).status, 'awaiting-repeat');
  assert.equal(l05([first]).nextEligibleAt, row('L05-E14', 24).createdAt);
  assert.equal(l05([first, row('L05-E08', 48)]).independentFamilies, 1);
  assert.equal(l05([first, row('L05-E14', 23)]).status, 'awaiting-repeat');
  const second = row('L05-E14', 24, { locale: 'en' });
  assert.equal(l05([second, first]).status, 'demonstrated');
  const error = row('L05-E14', 25, {
    correct: false,
    independentEvidence: false,
  });
  assert.equal(l05([first, second, error]).status, 'needs-review');
  const retry = row('L05-E14', 26, { independentEvidence: false });
  assert.equal(l05([first, second, error, retry]).status, 'demonstrated');
  assert.equal(l05([first, second, error, retry]).independentFamilies, 2);
});

test('assistance, repeated family, archived exposure and unknown evidence do not qualify', () => {
  const aided = row('L05-E02', 0, {
    hintUsed: true,
    independentEvidence: false,
  });
  const repeat = row('L05-E08', 48);
  const legacy = row('L05-E14', 0, { exerciseVersion: 2 });
  const current = row('L05-E14', 72);
  const success = row('L05-E19', 100, { independentEvidence: false });
  const result = evaluate([aided, repeat, legacy, current, success]);
  assert.equal(result.assistedSuccesses, 1);
  assert.equal(result.repeatOrUnverifiedSuccesses, 1);
  assert.equal(result.independentExercises, 2);
  assert.equal(result.pilots[1]!.independentFamilies, 0);
  assert.equal(result.pilots[1]!.status, 'practice');
  assert.equal(l05([legacy]).status, 'unknown');
});

test('other owners, stale versions, unknown chronology and simultaneous exposures', () => {
  const own = row('L05-E02', 0);
  const other = row('L05-E14', 48, { userId: 'other' });
  assert.equal(l05([own, other]).independentFamilies, 1);
  const ambiguous = row('L05-E08', 0);
  assert.equal(l05([own, ambiguous]).independentFamilies, 0);
  const malformed = row('L05-E14', 48, { createdAt: 'unknown' });
  assert.equal(l05([own, malformed]).status, 'unavailable');
  const changed = new Map(bank);
  changed.set('L05-E14', { ...bank.get('L05-E14')!, version: 4 });
  assert.equal(
    masteryEvidence([own], changed, 'owner').pilots[1]!.status,
    'unavailable',
  );
  assert.equal(evaluate([]).independentExercises, 0);
});
