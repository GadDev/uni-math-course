# L35 regression diagnostic pilot (#227)

Base: a845a3a7bb9f55d2f2df0c9c20ebbc98aaa520a9. Source: supplied Droites_01.pdf physical pp.67–76, least-squares definition, Sxx/Sxy, m and p, mean point, worked table. Original project datasets; no professor data redistribution. Prerequisites L22, L26, L34. Existing reading, active/released banks, graph explorer, print material, private attempts and fingerprints remain unchanged.

| ID | Points | m | p | S |
| --- | --- | --- | --- | --- |
| L35-DIAG-01 | (1,2),(2,5),(3,4) | 1 | 5/3 | 8/3 |
| L35-DIAG-02 | (0,5),(2,2),(4,1) | -1 | 14/3 | 2/3 |
| L35-DIAG-03 | (1,4),(2,4),(3,4) | 0 | 4 | 0 |
| L35-DIAG-04 | (2,1),(2,3),(2,5) | nonunique | 3−2m | 8 |

Step dependency order: means, row-by-row signed deviations, squared x deviations, signed cross products, separate sums, slope (or nonunique), intercept, mean-point check, residuals, sum of squared residuals, prediction. For the constant-input case, an explicit example m=1 is used only after the learner establishes nonuniqueness. At x=2 all minimisers predict 3. No division by zero. The first challenge extrapolates; no causal claim. Exact fraction/decimal normalization reuses the bounded rational utility; no new dependencies. Only accepted cells become visible. Format errors are distinguished from mathematically incorrect entries. A hint or failed submission marks a local assisted run, never mastery evidence. A valid final answer does not establish a written proof; students justify on paper. This is a fixed calculation trace, not a general regression or expression parser.

Unit tests compare exact fixture results with the existing floating-point centred-sums engine. Added bilingual browser coverage of first-error gating, fractional inputs, hint, reset, degenerate case, mobile and print. Author self-check only; no independent/hosted certification. Full repository checks not yet run; required CI must pass before merge. #227 remains open.
