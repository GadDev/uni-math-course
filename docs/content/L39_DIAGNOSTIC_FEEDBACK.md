# L39 differentiation diagnostic pilot (#227)

Base: 5aeefde6ebcde141e7fc96157141ca112ae361a1. Independent fourth pilot after #243, #244 and #247. Source: supplied Fonctions_01.pdf physical p.13, inspected directly: constant and positive-integer power, sum, constant factor, product, quotient (nonzero denominator), composition. Original exercises below extend the existing L39 lesson; its released reading and bank remain unchanged.

| ID | Function | Checked result and domain |
| --- | --- | --- |
| L39-DIAG-01 | 5x^4−3x+7 | 20x^3−3 on R |
| L39-DIAG-02 | x^2(2x+1) | 6x^2+2x on R; product or expansion paths |
| L39-DIAG-03 | (2x+3)/(x−1) | −5/(x−1)^2, x ≠ 1; numerator and denominator checked separately |
| L39-DIAG-04 | (2x−3)^3 | 6(2x−3)^2 = 24x^2−72x+54 on R; chain or expansion paths |
| L39-DIAG-05 | (x^2−9)/(x−3) | x+3 then derivative 1, both only for x ≠ 3 |

Prerequisites L23, L37, L38; progressive stages check power, factor, constant, product, quotient subtraction and square, chain inner factor and domain preservation. Each failed submitted stage stops progression and returns a bilingual rule-specific hint, not an asserted diagnosis of unseen reasoning. Accepted expressions are compared by exact BigInt polynomial coefficients, not point sampling or textual matching. Both expanded/factored forms and commuted terms work. No eval or external CAS. The grammar accepts integer literals, x, addition/subtraction, multiplication (including implicit before x or parentheses), and bounded integer powers; no general rational expressions or arbitrary symbolic domains. The quotient uses separate numerator and denominator fields in its specified rule form, not arbitrary scaled fractions. The product/chain alternative routes are explicit; the checker accepts any equivalent expression within its grammar at each stage. The expansion stage requires a parenthesis-free equivalent polynomial; written self-review still asks for the actual method. Intermediate coefficient magnitude is capped at 10^40 to bound computation. Unsupported syntax is not graded as a mathematical mistake.

Preserve prior rule-choice/graph workshops, lesson headings, print and no-JS corrections, release fingerprints, private bank and historical attempts. Local run flags hints and errors, never saves mastery. Source PDF is not distributed. Author mathematical self-check only.

Validation: added exact-equivalence/malformed-input unit tests and bilingual mobile/browser tests. Direct container git ls-remote failed DNS; Node 22.16 available rather than required 24.19, pnpm unavailable. Full pnpm check / pnpm test:e2e not run locally; required CI must pass before merge. No hosted or independent review claimed. Remaining #227: regression, prefix, entropy, proof rubric and mastery evidence integration.
