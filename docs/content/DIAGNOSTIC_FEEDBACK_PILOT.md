# First-error diagnostic feedback — pilot 1 (#227)

Base: `88472da8d8eae35174c4bfa4185a1be556f4359`. Related: #222 (reuse-first answer-contract audit), #223 (review exceptions), #165 (mastery evidence). This is an incremental implementation, not closure of #227.

## Decision and evidence

The lesson bank accepts only selected options and completed truth-table cells (see `src/lib/exercises/grading.ts`). It does not record a student's derivation. An incorrect option can support misconception-specific feedback, and a table can identify mismatched rows, but neither establishes the first error in the reasoning. Incorrect graded practice now says so explicitly in FR/EN; existing server grading, corrections, versioning and saved-attempt evidence remain unchanged.

The public LZW guided workshop already checks an output and a completed dictionary entry, but previously disclosed both expected values and the worked trace on any mistake. It now checks the output first, then the entry, and returns a focused bilingual hint without displaying the correct output or dictionary addition. A malformed field is reported as an input problem, not a mathematical diagnosis. Only a correct transition reveals the worked step and enables forward navigation. Final-only exam practice explicitly states that a trace is needed to determine the first error. Existing public workshop calculations are local and unscored; no bank solutions are imported, persisted or disclosed early. A successful guided retry is practice, not independent mastery.

## Diagnostic vocabulary for subsequent pilots

| Category | FR / EN feedback direction | Evidence required |
| --- | --- | --- |
| Implication direction | Vérifier hypothèse et conclusion / Check premise and conclusion | Submitted implication direction |
| Quantifier scope or order | Conserver domaine et ordre, vérifier la portée / Retain domain and order, check scope | Explicit ordered quantifiers and predicate |
| Inequality boundary | Tester la valeur frontière / Test the boundary value | Explicit inequality or endpoint |
| Algebra or domain | Vérifier opération réversible et domaine / Check reversible operation and domain | Two submitted consecutive equation states or domain restrictions |
| Derivative rule | Vérifier l'opération extérieure et les facteurs / Check the outer operation and factors | Submitted rule or justified equivalent transformation |
| Regression sums | Vérifier les écarts et la somme / Check deviations and sum | Explicit intermediate centered values and sums |
| Prefix collision | Comparer les mots et chercher un préfixe / Compare codewords and look for a prefix | Explicit ordered codewords; do not confuse prefix-free with uniquely decodable |
| Entropy signs or units | Vérifier le signe et la base du logarithme / Check sign and logarithm base | Submitted terms or units |
| LZW dictionary transition | Vérifier la sortie, puis l'ajout / Check output, then addition | Submitted output and completed addition for a known transition |

Sources and conventions: `Logique_01.pdf` pp. 49–51 (negation); `Fonctions_01.pdf` p. 13 (differentiation rules); `coding.pdf` pp. 60–90 (LZW workshop material). See the existing L55–L57 lesson provenance and `docs/content/LZW_PRACTICE_ALIGNMENT_2026-11-29.md`. No source PDF is added. The taxonomy is a design vocabulary, not a claim that all categories are implemented.

## Acceptance and boundaries

- Implemented: LZW guided first checkable divergence, malformed input, focused retry, bilingual field-level announcements, final-only uncertainty in workshop and graded practice. Preserve the existing dash aliases and exact dictionary text (case-sensitive).
- Existing evidence: the saved-attempt RPC decides first unaided evidence atomically; this PR does not introduce new response shapes, flags, migrations or changes to historical mastery.
- Next: structured quantifier negation in L12, alternative reversible equation paths in L24, product/expanded derivative paths in L39. Reuse public workshops and exact validators where suitable; avoid arbitrary symbolic evaluation and never infer a proof from a final answer. Free proofs need a rubric/self-review. Remaining regression, prefix and entropy categories require explicit intermediate evidence before automatic diagnosis.
- Tests: new pure diagnostic tests and bilingual Playwright flow exercise malformed and multiple wrong fields, field focus/ARIA, retry/hint and successful transition without premature reveal. Existing LZW tests cover special cases and algorithm traces. Full repository checks and hosted acceptance are separate; local clone is blocked by DNS and the pinned Node/pnpm toolchain is unavailable in this environment. No claim of independent mathematical review or hosted certification.
