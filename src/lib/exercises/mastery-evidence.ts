import type { Exercise } from './grading.ts';
import type { AttemptRow } from './submit.ts';

type EvidenceItem = Pick<Exercise, 'id' | 'lessonId' | 'version' | 'type'>;

// Authored, version-pinned families: variants of the same pattern do not
// constitute independent transfer. Never infer a family from an arbitrary ID.
export const masteryPilots = [
  {
    objective: 'L03-O03',
    lessonId: 'L03',
    version: 3,
    label: {
      fr: 'Construire des tables composées à trois variables',
      en: 'Construct three-variable compound truth tables',
    },
    families: [
      ['L03-E03', 'L03-E12'],
      ['L03-E17'],
    ],
  },
  {
    objective: 'L05-O02',
    lessonId: 'L05',
    version: 3,
    label: {
      fr: 'Construire des tables avec implication',
      en: 'Construct truth tables with implication',
    },
    families: [
      ['L05-E02', 'L05-E08'],
      ['L05-E14'],
      ['L05-E19'],
    ],
  },
] as const;

export const masterySpacingMs = 24 * 60 * 60 * 1000;

type PilotStatus =
  | 'unavailable'
  | 'unknown'
  | 'practice'
  | 'needs-review'
  | 'awaiting-repeat'
  | 'demonstrated';

export type PilotEvidence = {
  objective: string;
  lessonId: string;
  version: number;
  label: { fr: string; en: string };
  status: PilotStatus;
  independentFamilies: number;
  familyCount: number;
  nextExerciseId?: string;
  nextEligibleAt?: string;
};

function isIndependent(row: AttemptRow) {
  return (
    row.correct === true &&
    row.hintUsed === false &&
    row.independentEvidence === true
  );
}

/** Read-only projection of confirmed owner-scoped attempts. No new grades,
 * no browser claims, no inferred evidence from missing records. */
export function masteryEvidence(
  attempts: readonly AttemptRow[],
  bank: ReadonlyMap<string, EvidenceItem>,
  ownerId: string,
) {
  const owned = attempts.filter((row) => row.userId === ownerId);
  const current = owned.filter(
    (row) => bank.get(row.exerciseId)?.version === row.exerciseVersion,
  );
  const assistedSuccesses = current.filter(
    (row) => row.correct === true && row.hintUsed === true,
  ).length;
  const repeatOrUnverifiedSuccesses = current.filter(
    (row) =>
      row.correct === true &&
      row.hintUsed !== true &&
      !isIndependent(row),
  ).length;
  const independentExerciseIds = new Set(
    current.filter(isIndependent).map((row) => row.exerciseId),
  );

  const pilots: PilotEvidence[] = masteryPilots.map((pilot) => {
    const ids: readonly string[] = pilot.families.flat();
    const result: PilotEvidence = {
      objective: pilot.objective,
      lessonId: pilot.lessonId,
      version: pilot.version,
      label: pilot.label,
      status: 'unavailable',
      independentFamilies: 0,
      familyCount: pilot.families.length,
    };
    if (
      !ids.every((id) => {
        const item = bank.get(id);
        return (
          item?.type === 'truth-table' &&
          item.lessonId === pilot.lessonId &&
          item.version === pilot.version
        );
      })
    )
      return result;

    const history = owned.filter((row) => ids.includes(row.exerciseId));
    // Missing timestamps cannot establish the order or the spacing of
    // exposures. Keep the pilot unknown rather than inventing chronology.
    if (history.some((row) => !Number.isFinite(Date.parse(row.createdAt))))
      return result;
    const at = (row: AttemptRow) => Date.parse(row.createdAt);
    const active = history.filter(
      (row) => row.exerciseVersion === pilot.version,
    );
    const successes: number[] = [];
    let nextExerciseId: string | undefined;
    for (const family of pilot.families) {
      const familyIds: readonly string[] = family;
      const exposure = history
        .filter((row) => familyIds.includes(row.exerciseId))
        .sort((a, b) => at(a) - at(b) || a.id.localeCompare(b.id));
      const first = exposure[0];
      if (!first) {
        nextExerciseId ??= familyIds[0];
        continue;
      }
      // Lifetime family exposure includes archived versions, wrong answers
      // and hints. Equal-time competing records cannot establish a first.
      if (
        first.exerciseVersion === pilot.version &&
        isIndependent(first) &&
        (!exposure[1] || at(exposure[1]) > at(first))
      )
        successes.push(at(first));
    }
    const latestWrong = ids.some((id) => {
      const rows = active
        .filter((row) => row.exerciseId === id)
        .sort((a, b) => at(b) - at(a) || b.id.localeCompare(a.id));
      // If simultaneous latest records disagree, do not assert mastery.
      return rows.some(
        (row) => rows[0] && at(row) === at(rows[0]) && row.correct !== true,
      );
    });
    const separated =
      successes.length >= 2 &&
      Math.max(...successes) - Math.min(...successes) >= masterySpacingMs;
    result.independentFamilies = successes.length;
    result.status = latestWrong
      ? 'needs-review'
      : separated
        ? 'demonstrated'
        : successes.length > 0
          ? 'awaiting-repeat'
          : active.length > 0
            ? 'practice'
            : 'unknown';
    if (result.status !== 'demonstrated' && nextExerciseId) {
      result.nextExerciseId = nextExerciseId;
      if (result.status === 'awaiting-repeat') {
        result.nextEligibleAt = new Date(
          Math.min(...successes) + masterySpacingMs,
        ).toISOString();
      }
    }
    return result;
  });

  return {
    assistedSuccesses,
    repeatOrUnverifiedSuccesses,
    independentExercises: independentExerciseIds.size,
    pilots,
  };
}
