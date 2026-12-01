# L12 first-error diagnostic pilot (#227)

Base: 88472da8d8e9ae35174c4bfa4185a1be556f4359. Independent slice of #227, compatible with the LZW pilot in #243. Reuse the public finite-set activity integration and leave the released readings, bank v4, prior attempts, release fingerprints and six-stage headings intact.

## Pedagogical contract

The existing L12 finite-model workshop checks a truth prediction, not a constructed negation. The new public sibling activity asks for a typed quantifier prefix, a two-literal negated predicate, each comparison sign, and an appropriate numeric witness. It checks in that order; a failing field blocks progression, focuses the field and explains the relevant rule without showing the full answer. Hint exposure or a failed submission marks the current run assisted. The worked solution is displayed only after completion. Restart and challenge changes reset the local activity; no results enter saved attempts or mastery.

| Stable local challenge ID | Original | Negation | Evidence |
| --- | --- | --- | --- |
| L12-DIAG-01 | ∀x∈ℝ ((x²≥4)⇒(x>2)) | ∃x∈ℝ ((x²≥4)∧(x≤2)) | x≤−2 or x=2; e.g. boundary 2 |
| L12-DIAG-02 | ∃x∈ℤ ((x>1)∧(x≤3)) | ∀x∈ℤ ((x≤1)∨(x>3)) | original witness 2 or 3 refutes negation |
| L12-DIAG-03 | ∀x∈X ∃y∈Y ((y>x)∧(y≤x+1)), X={0,1,2}, Y={1,2} | ∃x∈X ∀y∈Y ((y≤x)∨(y>x+1)) | x=2, verified for both y; x=0 and x=1 have original witnesses 1 and 2 |

Prerequisites L04–L05 and L11, difficulty progressive (nested case previews L16). Source: Logique_01.pdf physical pp.49–51, especially p.51's two negation laws; reread the existing L12 reading and guided review. The compound and nested examples are original project extensions, not copied professor exercises. No source PDF is distributed.

## Scope, equivalence and accessibility

FR/EN share the same bounded input checker. It accepts both operand orders for AND/OR, ASCII aliases, and distinct valid numeric witnesses. Format errors are distinguished from wrong scope, connector, quantifier order, domain, swap, boundary or evidence. The checker is deliberately not a general formula parser: equivalent expressions outside the requested two-literal or prefix form are not assessed, and numeric witnesses use bounded decimal/integer syntax. A correct witness is not proof that the learner has justified every step; the completion offers a written self-review. Public local solutions are not private bank records. No new dependency or persistence contract.

The existing finite workshop, static reading, print revision and paper exercises remain in place. The new component has its own region, labelled input, visible keyboard focus, live feedback and symbol buttons. No-JS instructions refer to the existing paper questions; printing hides the interactive component. Added unit and bilingual mobile/browser tests. Local Git access failed DNS; this environment has Node 22.16 and no pinned pnpm executable, so full repository/Playwright checks cannot run here. Verify the required CI job before merging. Author mathematical self-check only; no hosted or independent certification.

Remaining #227: equation and derivative pilots, other categories requiring intermediate evidence, free-proof rubrics and broader integration; do not close #227 from this slice.
