# L24 equation diagnostic pilot (#227)

Base: 5aeefde6ebcde141e7fc96157141ca112ae361a1. Independent third slice after #243 and #244. Reuse the L24 public equation workshop; preserve the released readings, exercise bank and all attempt records. Source: Droites_01.pdf physical pp.19–22 as mapped in L24 and L24_SIX_STAGE_REVIEW.md. Original challenges, not copied slides.

| ID | Original (domain R) | Mathematical self-check |
| --- | --- | --- |
| L24-DIAG-01 | 4x+3=2x+10 | x=7/2; subtract 2x first, subtract 3 first or use negative coefficients; exact equivalent paths accepted |
| L24-DIAG-02 | -3x+5≥11 | x≤-2; inclusive boundary, reversed order on division by -3 |
| L24-DIAG-03 | 2x+3=2x+3 | all reals, including zero |
| L24-DIAG-04 | 2x+3=2x+4 | empty set |

Each submitted affine condition is parsed as a sum of rational multiples of x and rational constants on each side. Exact BigInt cross products compare normalized solution sets (root, half-line, all or none). This accepts equivalent rearrangements and different derivations without assuming a single sequence of operations. It does not infer a specific invalid operation from a changed solution set. Only accepted lines advance the trace; the first observed non-equivalence, wrong inequality direction or boundary, or unsupported syntax gets a localized retry. The workshop requires an isolated x or a constant condition followed by S=R or empty set. Direct correct final conditions are accepted as equivalent, not as evidence of intermediate reasoning. Learners are asked to justify the transitions on paper.

Limits: affine expressions on R only, at most 100 characters and 12 signed terms per side, integers/decimal/fraction coefficients, no parentheses, powers or variable denominators. No CAS or arbitrary code evaluation. Nonlinear domain restrictions and proof rubrics remain paper tasks, not diagnosed automatically. Attempts and hints mark only the local run; nothing is persisted or counted toward mastery. Existing workshops and printable references remain intact. Added pure and bilingual mobile/browser tests. No private bank data or dependencies added.

Validation: local git ls-remote failed DNS, Node 22.16 available rather than required 24.19, pnpm unavailable. Full pnpm check / pnpm test:e2e not run locally; CI required. #243 and #244 had formatting gate failures at inspection; they remain separate PRs. No independent review or hosted certification. Next: L39 derivative pilot and remaining evidence categories.
