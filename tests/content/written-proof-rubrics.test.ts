import assert from 'node:assert/strict';
import test from 'node:test';
import {
  firstReviewGap,
  rubricForLesson,
  writtenProofRubrics,
} from '../../src/lib/written-proof-rubrics.ts';

test('six original public tasks have unique bilingual ordered criteria', () => {
  assert.deepEqual(
    writtenProofRubrics.map((rubric) => rubric.lesson),
    ['L05', 'L06', 'L12', 'L17', 'L45', 'L53'],
  );
  assert.equal(new Set(writtenProofRubrics.map((r) => r.id)).size, 6);
  for (const rubric of writtenProofRubrics) {
    assert.ok(rubric.source.includes('.pdf'));
    assert.ok(rubric.prompt.fr && rubric.prompt.en);
    assert.ok(rubric.example.fr && rubric.example.en);
    assert.ok(rubric.criteria.length >= 4);
    assert.equal(
      new Set(rubric.criteria.map((c) => c.id)).size,
      rubric.criteria.length,
    );
    for (const criterion of rubric.criteria) {
      assert.ok(criterion.label.fr && criterion.label.en);
      assert.ok(criterion.revision.fr && criterion.revision.en);
    }
    assert.equal(rubricForLesson(rubric.lesson), rubric);
  }
  assert.equal(rubricForLesson('L01'), undefined);
});

test('first unchecked criterion is unknown, not an inferred proof error', () => {
  assert.deepEqual(firstReviewGap(['met', 'unreviewed', 'revise']), {
    index: 1,
    choice: 'unreviewed',
  });
  assert.deepEqual(firstReviewGap(['met', 'revise', 'revise']), {
    index: 1,
    choice: 'revise',
  });
  assert.equal(firstReviewGap(['met', 'met']), null);
  assert.deepEqual(firstReviewGap(['unreviewed', 'unreviewed']), {
    index: 0,
    choice: 'unreviewed',
  });
});
