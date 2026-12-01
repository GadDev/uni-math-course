# Written-proof self-review pilot (#227)

Base: 364d3b39f5cb923f90bcb2c28c423ecd7d924c38. Reuse-first #222, diagnostic #227, evidence #165. The existing final exam written marks have earned=null and a manual rubric after submission (src/lib/final-exam/types.ts, engine.ts, FinalExam.tsx). Lesson practice banks cannot validate a free proof. L04's BooleanProofLab checks a bounded structured path; the public lesson exercises already contain hidden corrections. Gap: written questions have corrections but no consistent interactive criterion-by-criterion re-reading method.

| Stable review ID | Reused public task | Scope / improvement |
| --- | --- | --- |
| L05-WR-01 | L05 §5 Q1 | Direct divisibility justification, necessary/sufficient, converse counterexample |
| L06-WR-01 | L06 §5 Q3/Q4 | Scope, contrapositive, negation, equivalence justification; Boolean laws or full truth table; actual divisibility proof by contraposition |
| L12-WR-01 | L12 §5 Q1 | Domain, quantifier, predicate, boundary and witness |
| L17-WR-01 | L17 §5 Q1/Q3 | Nested quantifier translation, fixed witness, countermodel and conclusion |
| L45-WR-01 | L45 review Q1/Q4 | Universal injectivity definition, explicit collision, non-prefix UD proof |
| L53-WR-01 | L53 exercises Q1 | Hypotheses, McMillan, normalisation, Gibbs, sign, both equality directions |

Rechecked both lesson language versions and supplied Logique_01.pdf physical pp.20–25, 49–51, 71–81 and coding.pdf pp.9–10, 14–15, 49–54. The selected questions are already public, with minor proof prompts expanded from the existing tasks; original examples use alternative witnesses where possible. No private answer bank imports or PDF redistribution. The component is appended outside the lesson article; immutable reading files, lesson version fingerprints, headings and banks are unchanged. Existing final mock rubrics are not replaced.

The learner writes on paper, deliberately opens an answer-bearing rubric, then chooses not yet reviewed / met / needs revision for each criterion. A native details element hides example justification until separately opened. The first non-met entry identifies the next self-review task, never an inferred first mathematical error; an unchecked criterion remains unknown. Review criteria and example are intentionally public, not secure assessment. Alternatives with equivalent valid reasoning count in the learner's own review; no string matching, proof parser, numeric score or mastery claim. No network request, storage, text collection, new dependency or migration. Reset only resets choices, not previous exposure. Native disclosure and selects work without JavaScript; enhanced first-gap announcement is client-only. Existing paper/print materials remain the fallback.

Tests added for bilingual stable criteria, first unchecked vs self-reported gap, keyboard disclosure, resetting, print, route isolation and 320px layout. Git remote DNS unavailable, Node v22.16 available rather than required 24.19, pnpm absent. Full pnpm check / pnpm test:e2e not executed locally; required CI and hosted acceptance pending. Author self-check only; no independent pedagogical or mathematical certification. #227 remains open pending integrated checks and evidence boundaries; #165 separately handles mastery integration.
