// Compact original paper supplement. The existing workbook count is unchanged.
export const chapter4Ninja = {
  lessons: 'L43–L57',
  language: 'fr',
  problems: 10,
  marks: 40,
  suggestedMinutes: 120,
  exercises: {
    path: 'pdfs/exercises/chapter-04-ninja-exercises-fr.pdf',
    pages: 5,
    sha256:
      'd698cc884c3c08398d371e2b668e619633f6506118479ee9afe67702d2ae4645',
  },
  solutions: {
    path: 'pdfs/exercises/chapter-04-ninja-solutions-fr.pdf',
    pages: 5,
    sha256:
      '2af9192b918607a5e5e917da9f8a7ce21b1b6d273502f954eb0d6c31d7c7004a',
  },
} as const;

// Both PDF editions have the same physical and printed page numbers.
export const chapter4NinjaProblems = [
  { id: 'N01', page: 1, lessons: ['L43', 'L44'] },
  { id: 'N02', page: 1, lessons: ['L45', 'L51'] },
  { id: 'N03', page: 2, lessons: ['L46', 'L47', 'L48', 'L49'] },
  { id: 'N04', page: 2, lessons: ['L50'] },
  { id: 'N05', page: 3, lessons: ['L51'] },
  { id: 'N06', page: 3, lessons: ['L52'] },
  { id: 'N07', page: 4, lessons: ['L53'] },
  { id: 'N08', page: 4, lessons: ['L54'] },
  { id: 'N09', page: 5, lessons: ['L55'] },
  { id: 'N10', page: 5, lessons: ['L56', 'L57'] },
] as const;

export function ninjaProblemsForLesson(lessonId: string) {
  return chapter4NinjaProblems.filter((problem) =>
    (problem.lessons as readonly string[]).includes(lessonId),
  );
}
