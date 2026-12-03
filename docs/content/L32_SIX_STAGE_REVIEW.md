# L32 six-stage learning review

AI-assisted implementing-author self-check; not independent review or hosted acceptance. Base: ed848149ae1886e07f8ddf598f2b2908f10611fb.

- Inspected Droites PDF pp. 52–55: p. 52 is the section title, p. 53 shows the 8×6 pixel grid and (5,2), p. 54 centres the 800×600 screen, p. 55 sets 50 pixels per unit and maps (2,1) to (500,250). Corrected the former p. 52 attribution; existing source markers and bank provenance remain unchanged. General anisotropic scales, inverse, transformed slope, rounding and paper exercises are project extensions.
- Paired reading versions 5 → 6; immutable bank v3 and earlier review (L28_L34_INTERACTIVE_REVIEW_2026-10-28.md) unchanged and incorporated by reference. Reading and translation evidence renewed.
- Six stages, new bilingual paired-frame illustration, original figures retained, step-by-step forward/inverse tables, signed negative example, derivation of screen slope, explicit rounding collision and bounds, three practice disclosures, printable recap.
- Workshop keeps original 400×300 dimensions, defaults, bounds, challenge and reset. Added mathematical frame, explicit signed pixel displacements, inverse substitutions and illustrative screen slope for m=2. Rounding workshop retained. Existing fixed print and no-JavaScript state retained.
- Math: (20,10)→(420,290) at unit scale; (2,1)→(500,250) and (−3,−2)→(250,400) at scale 50, inverse recovers originals. With origin (300,200) and scale 40, (−2,3)→(220,80), inverse (380,240)→(2,−1); y=2x+1 maps to v=760−2u. General slope −(sy/sx)m, nonvertical only. In rounding example (0.12,0.12) and (0.18,0.18) give (4.24,3.76),(4.36,3.64) and both round to (4,4); inverse representative (0,0). Rounding errors at most half pixel per coordinate. (8.6,4) rounds to invalid (9,4) in 9×9. Practice answers (120,30), (2,−2), slope −1 checked.
- Exact paired math sequence and heading counts checked programmatically. Added bilingual browser tests for two frames, signs, unequal scales, outside-window feedback and reset. Full pnpm check and pnpm test:e2e not executed in connector environment. Require CI and manual visual/mobile/print/accessibility checks before merge.

## Reading v7 — pixel visibility and rounding precision

Implementing-author self-check of the French and English additions. The two exercises are worked practice in the reading.

- For the $9\times9$ screen, both rounded indices must be between 0 and 8 inclusive. Nearest-integer ties go toward the greater integer. With the row fixed at 4, columns 8.4, 8.5, 8.6, −0.3 and −0.8 round to 8, 9, 9, 0 and −1 respectively. Exercise 11 gives (8,4), (9,3), (0,5) and (4,−1), of which A and C are visible.
- From the inverse transform, the horizontal absolute error is the absolute rounding difference in $u$ divided by $s_x$. The vertical error is the absolute rounding difference in $v$ divided by $s_y$ because the sign disappears in the absolute value. Each screen difference is at most 0.5 pixel. At 50 pixels per unit the bound is 0.01, at 55 it is approximately 0.009091, and at 110 it is approximately 0.004545.
- Exercise 12 gives continuous (4.4,3.4), rounded (4,3), and reconstructed (0,0.5). Both absolute errors are 0.2, within the per-axis limit of 0.25.
- Checked both lesson versions for the same bounds, tie convention, answer keys, exercises and lab defaults, with shared notation in the lesson formulas and localized numbers in the labs.
