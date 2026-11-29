# Constructed-answer contract: reuse-first audit

Date: 29 November 2026. Base main: 7e72f9de27e04420b9f35d272d074caa078a5ddb. First delivery for #222 under programme #221. This is a source-level audit and design decision, not an implementation of a new grading engine or a hosted acceptance report. #223 and #164 remain P0 and do not depend on this work.

## Existing contracts (read before proposing extensions)

| Surface | Verified existing capability | Evidence / boundary |
| --- | --- | --- |
| Signed-in lesson practice | Exact single-choice option ID or labelled Boolean cells; strict response shape; server-side grading and public projection | `src/lib/exercises/grading.ts`, `scripts/check-content.ts`, `scripts/content-types.ts`. No general numeric, symbolic or written type in this lesson contract. |
| Chapter mock exams | Single/multiple selections and exact rational numeric fields; bounded response shape, French decimal comma, Unicode minus, server-side feedback | `src/lib/training-exams/types.ts`, `grading.ts`, `responses.ts`. No free-form expression evaluator. |
| Final mock | Reuses exact rational equivalence; explicit tolerance for approximate fields; written rubric returns earned=null, not a machine-marked proof | `src/lib/final-exam/types.ts`, `engine.ts`, `bank.ts`. French final, 18 slots, 120-minute training blueprint, v1 selected. |
| Practice persistence | First correct unaided attempt is independent evidence; hinted/retried work is saved but not fresh mastery | `docs/PRACTICE.md`. Inspect RPC and hosted behavior before changing persistence; do not equate evidence with mastery. |
| Public readings/workshops | Written questions, hidden corrections and interactive experiments already exist | Sampled FR sources below. Public self-review is not server-graded and not a gap if the objective only requires an available unaided practice path. |

The existing exact numeric comparator accepts equivalent rational values (1/2, 0.5, 0,5); bounds inputs to 64 characters and rejects zero denominators and arbitrary expressions. Existing tests in `tests/content/training-exams.test.ts` cover exactness, malformed input and no rounding shortcuts. Do not pass bit strings through this comparator: 001 and 1 are different strings. Final-exam numeric tolerance is an existing distinct contract; it must not silently relax an exact answer. A written rubric can check the student's reasoning without claiming automatic proof validation.

## Baseline bank inventory

Re-read the selected JSON banks at the base commit. Counts are exact for this sample only; not a census of all 57 lessons and not a count of public exercises.

| Lesson | Active bank | Single-choice | Truth-table |
| --- | --- | ---: | ---: |
| L05 | v3 | 17 | 4 |
| L11 | v2 | 21 | 0 |
| L17 | v2 | 21 | 0 |
| L24 | v1 | 15 | 0 |
| L35 | v3 | 15 | 0 |
| L39 | v1 | 15 | 0 |
| L45 | v2 | 15 | 0 |
| L53 | v1 | 15 | 0 |
| L57 | v2 | 6 | 0 |
| Total | 9 banks | 140 | 4 |

The 140 selected-response questions out of 144 sampled bank items do not establish a lack of constructed-answer exercises in the whole course. Public lessons and exams already provide independent practice.

## Objective-to-resource gap matrix (first slice)

Paths below are repository paths or existing lesson section names. Readings and corrections are reusable as-is; verify exact bilingual anchors and printable mappings in #168 before changing links.

| Objective / sample item | Existing production path | Decision / remaining gap |
| --- | --- | --- |
| L05-E01/E02: implication failure, truth values | L05 public translation/counterexample practice and four graded table tasks; Chapter 1 workbook L05 | Retain. A table already requires production; no new table type. Link paper practice where discoverability is lacking. |
| L11-E01/E02: predicates and quantification | L11 section 5: six additional written tasks with separate hints/solutions; task 2 rejects out-of-domain witness 5 and asks for a valid witness; task 6 asks for y as a function of x. FiniteSetLab/QuantifierLab; Chapter 1 workbook L11–L12 | Reuse. Gap is authenticated free production, not absence of written tasks. Defer new logic syntax; require evidence that paper tasks are insufficient before extending. |
| L17-E01/E02: product and order | L17 section 5: three written exercises with hidden corrections; AppliedLogicLab; Chapter 1 workbook L17 | Reuse. Use witnesses, explicit domain and dependency rubrics rather than a free-text equivalence checker. |
| L24-E01/E02: equation solutions | L24 section 5: application, chained method, reasoning; hidden hints/corrections; AlgebraMethodLab. Chapter mock numeric fields | Retain written methods. A single rational root is a potential minimal authenticated pilot if access/feedback gap is confirmed; multiple roots or intervals need explicit semantics, not a forced numeric input. |
| L35-E02: intercept and regression | L35 section 5 and challenge on study hours/grade; complete centered-sum tables in section 3; RegressionExplorer; C02 mock numeric fields | Reuse paper table and numeric fields. If needed, adapt an existing slope/intercept item with two exact rational fields; cannot infer the first wrong calculation from final coefficients. |
| L39-E01/E02: derivative rules | L39 section 5: derivatives without indicated method and explained corrections; DerivativeRuleLab/DerivativePanel; C03 mock numeric derivative/tangent questions | Reuse. A derivative at a specified point fits exact numeric grading; a general symbolic derivative or domain proof stays written, not a string-match approximation of algebraic equivalence. |
| L45-E01/E02: prefix vs unique decoding | L45 “À vous de jouer” asks for a witness/proof for 0/00; “Expérimenter et expliquer” checks a collision; existing public corrections. #223 corrects the separate selected-response feedback | Keep and link. Use witness/proof rubric; do not create another coding engine for this objective. |
| L53-E01/E02: entropy lower-bound reasoning | L53 “Exercices et solutions” and sign-error reasoning, InformationTheoryLab; general proof in section 3 | Reuse written rubric. Final-exam coverage is separately addressed by #164, not evidence for a new lesson-bank type. |
| L57-E01/E02: missing code and reconstruction | L57 “Exercices progressifs et corrigés”; existing LZW workshop route linked by L55/L56; full paper traces | Reuse written trace and workshop. A numeric dictionary index differs from a bit string or a sequence; do not collapse them to a number. |

## Minimal decision contract for a subsequent pilot

1. Start from an existing item and a verified unmet objective; record why current reading/workshop/exam access is inadequate. The first candidate is L24-E01 (4x+3=19, x=4): it is useful for testing answer production, but the written practice already exists, so it is not an automatic requirement to convert it.
2. If an authenticated numeric answer is justified, reuse the existing exact rational comparison by extracting a small answer-free shared numeric utility only if necessary; do not import answer-bearing banks into the client. Preserve strict validation, learner/version-scoped snapshots, server-held answers and historical archives. A new persisted response shape requires auditing the API, database/RPC, history, client drafts, version mismatch and idempotency contracts first.
3. Contract for that candidate: one required string field x, bounded length 64, exact rational syntax; accept 4, +4, 8/2, 4,0; reject 5, 4/0, blank, arithmetic expressions and extra keys. A correct value verifies the result, not the derivation. Provide the existing worked steps and a separate optional paper self-review.
4. For witnesses with multiple valid values, define and verify the actual predicate and domain, not a single expected string. For interval endpoints, sets, symbolic formulas and algorithm traces, prefer existing paper rubrics/workshops unless a specific shortcoming justifies a separate bounded contract. No arbitrary eval, CAS mandate or claim of automatic proof certification.
5. Record assisted/unaided and first-attempt evidence under existing rules; do not treat repeats or self-assessment as independent mastery. Coordinate #227/#165, and do not block P0 reviews or exam coverage.

## Validation and scope remaining

The bank inventory, source headings, answer contracts and existing test coverage were inspected; no learner data, UI, grading behavior, bank or release version is changed. Full objective-by-objective coverage beyond the sample, actual public resource discoverability, bilingual parity and PDF page mapping still need verification. No new questions or infrastructure are justified in this first slice. A local clone was blocked by DNS; pnpm checks and hosted browser verification were not run. This is a focused first audit PR, not completion of #222. Use the existing resources first and implement only a demonstrated gap.
