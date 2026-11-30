# L48 entropy diagnostic pilot (#227)

Base: 56a72efaf95e96e41aeb16e03b4a9ac7af408c84. Source: supplied coding.pdf physical pp.24–27 (individual information, weighted source entropy, binary curve); strict positive course distribution on p.11. The zero contribution is an explicit mathematical extension by limit, not a logarithm of zero. New original exercises, prerequisite L46–L47 and L42, no source PDF distribution.

| ID | Probabilities | H in bits/source symbol | L in bits/source symbol | Message length in bits |
| --- | --- | --- | --- | --- |
| L48-DIAG-01 | (8,4,2,1,1)/16 | 15/8 | 17/8 | 16 |
| L48-DIAG-02 | (2,1)/3 | approx 0.918296 | 1 | 4 |
| L48-DIAG-03 | (0,1), explicit extension | 0 | 1 | 2 |
| L48-DIAG-04 | (2,2,1)/4 | invalid sum 5/4; no logarithms | — | — |
| L48-DIAG-05 | (-1,5)/4 | invalid signs despite sum 1; no logarithms | — | — |
| L48-DIAG-06 | (1,1,1)/3 | approx 1.584963 (round to 1.5850) | 2 | 8 |

Check total, validity, log base, each log, its negative, weighted contribution, sum, units, average length and actual message bit count. The zero case checks undefined log and self-information separately from zero contribution. Accept scalar integer/fraction/decimal syntax (both decimal separators), exact dyadic values, or absolute tolerance 0.00005 for non-dyadic logarithmic calculations. Internal references remain unrounded. The tolerance accepts more precise correct approximations; it cannot detect every premature rounding that happens to produce the same result. Challenge 06 explicitly catches 3 × 0.5283 = 1.5849 instead of the correctly rounded 1.5850. I, H, L and actual message units are checked separately. No symbolic expression parser or diagnosis of unobserved reasoning. Existing entropy, encode and averageLength helpers are reused; only accepted cells reveal calculations. H and L are averages, not actual message size. No general entropy-rate or independence claim.

Preserve prior binary slider, reading versions, published practice banks, print/no-JS reference, private attempts and solution privacy. Public ungraded pilot, local hint/retry flag not mastery. Unit and bilingual mobile/browser tests added. Author self-check only; no independent/hosted certification. Full pnpm check / pnpm test:e2e not executed locally (pinned toolchain unavailable and Git DNS failure). Required CI must pass before merge. #227 remains open.
