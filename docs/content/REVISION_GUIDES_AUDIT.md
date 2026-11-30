# Revision guide audit — L01–L57

Read-only baseline captured 30 November 2026 for [issue #242](https://github.com/GadDev/uni-math-course/issues/242). Repository `main` was [5aeefde6ebcde141e7fc96157141ca112ae361a1](https://github.com/GadDev/uni-math-course/commit/5aeefde6ebcde141e7fc96157141ca112ae361a1) (0.24.1). GitHub reported a successful Vercel deployment for that commit. The public asset hashes prove PDF identity. The public HTML was fetched separately and compared with source by page structure, formulas and copy.

| Baseline resource | Identification |
| --- | --- |
| [Online FR](https://uni-math-course.vercel.app/fr/cheat-sheet/) | HTTP 200, ETag `cf43ce5062acecec41d468525d538e81`, ten working fragment targets in the HTML |
| [Online EN](https://uni-math-course.vercel.app/en/cheat-sheet/) | HTTP 200, ETag `e71520d2e348f9839cda7ebfc4ad3949`, same ten targets |
| [Aide-mémoire](https://uni-math-course.vercel.app/pdfs/revision/aide_memoire_maths_fr.pdf) | 22 A4 pages, PDF 1.5, 12 November 2026, SHA-256 `8d1f66a626f38f09de210d82b62736be27d25c8d7341a8659b27c6bf53bdec5d` |
| [Compagnon](https://uni-math-course.vercel.app/pdfs/revision/compagnon_examen_maths_fr.pdf) | 43 A4 pages, PDF 1.5, 12 November 2026, SHA-256 `48c44327e97d5cd404da4fb0b417dd701965d3081200c8b1ecafb8c4ee3529f1` |

Both deployed PDFs match `public/pdfs/revision/` and the supplied project copies byte for byte. [PR #144](https://github.com/GadDev/uni-math-course/pull/144) added generated binaries only. Metadata identifies LaTeX, hyperref and xdvipdfmx. No generator or editable originals for the two legacy guides were found in the tracked checkout or their file history. The separately maintained two-page propositional-logic sheet is outside this audit.

## Source and coverage

Source pages below are physical pages counting the cover as 1. L = supplied `Logique_01.pdf` (96 pages), D = supplied `Droites_01.pdf` (87), F = supplied `Fonctions_01.pdf` (19), I = supplied `coding.pdf` (93), R = supplied `Revision.pdf` (37). The [C02 source review](CHAPTER_02_SOURCE_ALIGNMENT_REVIEW.md) maps the actual 87-page Droites upload. Legacy lesson metadata and companion references sometimes use an older pagination. Online abbreviations are existing fragment IDs shared by FR and EN. PDF numbers are physical pages. ✓ covers the named reference objective, ~ partially covers it, and — leaves it to a linked lesson, workshop or other guide. Coverage measures reference support for the listed objectives. The active bilingual readings and lesson ID registry define the scope. A stand-alone revision guide need not reproduce every lesson, proof, or exercise bank.

| Lesson and objective | Physical course evidence | Online FR/EN baseline | Aide baseline | Companion baseline |
| --- | --- | --- | --- | --- |
| L01 Identify assertions and truth values | L 3–5 | ~ #logic, #truth-table | ✓ 2 | ~ F01 p. 9 |
| L02 Read ET, OU, NON | L 6–12 | ✓ #logic, #truth-table | ✓ 2 | ✓ 3, F01 p. 9 |
| L03 Build a truth table and compose columns | L 13–14, R 4–5 | ✓ #truth-table | ~ 2 | ✓ F01 p. 9, pp. 40–41 task 1 |
| L04 Test equivalence and use Boolean identities | L 15–19, R 8–9 | ~ #truth-table | ~ 2, De Morgan | ✓ F02 p. 10 |
| L05 Translate implication and identify failure | L 20–23, R 6–7 | ✓ #truth-table | ✓ 2 | ✓ 3, F03 p. 11 |
| L06 Distinguish converse, contrapositive, necessary and sufficient | L 24–29 | ~ #truth-table, contraposition | ~ 2, « seuls » | ✓ 3, F03 p. 11, pp. 40–41 task 1 |
| L07 Distinguish biconditional and semantic equivalence | L 30–31 | ✓ #truth-table | ~ 2, table | ✓ 2–3, F01–F02 pp. 9–10 |
| L08 Reconstruct DNF, including the all-false case; replace ET with OU/NON | L 32–35, R 10–12 | — | — | ~ F02 p. 10, all-false expression still uses ET |
| L09 Explain naive comprehension and Russell's contradiction | L 37–40 | — | — | — |
| L10 Read sets of numbers, membership and inclusion | L 41–43, 57 | ✓ #sets | ~ 4, ℕ and ℝ | ✓ 2, 4, F05 p. 13 |
| L11 Read quantifiers with explicit universes and use witnesses | L 44–48, R 13–16 | ~ #logic, symbols | ✓ 3 | ✓ 3, F04 p. 12; p. 43 source note |
| L12 Negate quantified statements | L 49–51, R 13–16 | ~ #logic, restatements | ✓ 3 | ✓ 3, F04 p. 12, pp. 40–41 task 2 |
| L13 Translate comprehension and check membership | L 52–56 | ~ #sets, notation | ~ 4, interval comprehension | ✓ F05 p. 13 |
| L14 List all subsets and count them | L 58 | ✓ #sets | ✓ 4 | ✓ 4, F05 p. 13, pp. 40–41 task 3 |
| L15 Compute unions, intersections, differences and relative complements | L 59–65, R 17–18 | ✓ #sets | ✓ 4 | ✓ 4, F05 p. 13, pp. 40–41 task 3 |
| L16 Expand bounded quantifiers and handle empty domains | L 67–70 | ~ #logic, quantifier meanings | ~ 3, empty domain | ✓ 3, F04 p. 12 |
| L17 Form products/relations and compare quantifier order | L 71–81 | — | ~ 3, order example | ✓ F04/F06 pp. 12, 14; pp. 40–41 task 2 |
| L18 Translate EXISTS and NOT EXISTS within stated SQL assumptions | L 82–89 | — | — | ✓ F06 p. 14 |
| L19 Express sorting, duplicate detection and maximum with all/any | L 90–94 | — | — | ~ F06 p. 14, list predicates without Python or maximum |
| L20 Translate access rules and « seuls » | L 95–96 | ~ #truth-table | ~ 2, « seuls » | ✓ F03 p. 11 |
| L21 Evaluate real expressions with signs and operation priorities | D 4–6 | — | ~ 1, 5, 7 | ~ 4, F07–F08 pp. 15–16 |
| L22 Expand and factor with identities | D 7–12, 15–18 | — | ✓ 5–6 | ✓ 4, F07 p. 15 |
| L23 Work with fractions, powers, roots and restrictions | D 13–14 | ~ #chapter-functions, domain checks | ✓ 7 | ✓ 4, F08 p. 16 |
| L24 Solve equations and inequalities with admissible cases | D 19–22 | ~ #geometry, half-plane sign | ~ 6, zero product | ✓ 4, F09 p. 17, pp. 40–41 task 4 |
| L25 Solve two equations and identify solution count | D 23–24 | ~ #geometry, intersections | ~ 10, equating affine expressions | ✓ F10 p. 18, F13 p. 21 |
| L26 Expand sums, calculate means and deviations | D 25–26 | ✓ #sigma | ✓ 8–9 | ✓ 4, F10 p. 18 |
| L27 Read coordinates and calculate orthonormal distance | D 28–30 | ✓ #geometry | ~ 10, coordinates only | ✓ 5, F11 p. 19 |
| L28 Test membership on Cartesian curves | D 31–35 | ~ #geometry, lines | ~ 10, lines | ~ F11 p. 19, lines |
| L29 Read slope and intercept and plot | D 37–39, R 22–23 | ✓ #geometry | ✓ 10 | ✓ 5, F11 p. 19 |
| L30 Find a line through two points and intersect lines | D 40–49, R 20–21 | ✓ #geometry | ✓ 10 | ✓ F12–F13 pp. 20–21, pp. 40–41 task 4 |
| L31 Find half-planes and intersect three for a triangle | D 50–51, 60 | ~ #geometry, half-planes only | — | ~ F13 p. 21, half-planes only |
| L32 Transform screen coordinates, including inverse and vertical direction | D 53–55, R 24–25 | ✓ #pixels | — | ✓ 5, F16 p. 24 |
| L33 Rasterise and apply the integer midpoint test with stated tie rule | D 56–59 | ~ #pixels, NE tie differs from L33 | — | ~ F16 p. 24, E tie correct for L33, attribution wrong |
| L34 Define residuals and least-squares loss | D 63–67 | ✓ #regression | ✓ 11 | ✓ 5, F14 p. 22 |
| L35 Calculate the fit and predict | D 68–79, R 26–27 | ✓ #regression | ✓ 9, 11 | ✓ 5, F14–F15 pp. 22–23, pp. 40–41 task 5 |
| L36 Interpret correlation, outliers, extrapolation and causality | D 62, 80–87 | ~ #regression, four limits, no Pearson calculation | ~ 11, extrapolation/cause | ~ F15 p. 23, no Pearson or Anscombe comparison |
| L37 Check function domain, image and antecedents | F 2–4 | ✓ #functions, #functions-basics-title | ✓ 12 | ✓ 6, F17 p. 25 |
| L38 Compute a secant, interpret the limit and find a tangent | F 5–12 | ✓ #functions-secants-title | ✓ 13, 15 | ✓ 6, F18 p. 26, pp. 40–41 task 6 |
| L39 Choose a derivative rule and check its domain | F 13 | ✓ #functions-rules-title | ✓ 14, 16 | ✓ F19–F21 pp. 27–29, wrong lesson ID |
| L40 Use and differentiate the exponential; solve an equation | F 14–15, R 29–30 | ~ #functions-explog-title | ✓ 17 | ✓ 6, F22 p. 30, missing L40 reference |
| L41 Use ln and handle log domains and candidate solutions | F 16–17, R 29–30 | ~ #functions-explog-title | ✓ 17, simple equation | ✓ 6, F22 p. 30 |
| L42 Change base and compare asymptotic costs | F 18–19 | ✓ #functions-explog-title, #functions-growth-title | ✓ 17–18 | ✓ F22–F23 pp. 30–31, pp. 40–41 task 7 |
| L43 Relate messages, bits and fixed-width capacity | I 2–6 | ~ #information, link and concatenate only | — | ~ F24 p. 32, binary alphabet |
| L44 Encode by substitution and concatenate | I 5, 7–9 | ✓ #information, L43–L45 | ~ 19, one concatenation | ✓ 7, F24 p. 32 |
| L45 Distinguish prefix-free from unique decoding; find a collision | I 9–10, 14–15, R 32–33 | ~ #information, implication without converse example | ~ 19, 21 | ✓ F24 p. 32, both examples; p. 43 source note |
| L46 Estimate and validate a source distribution | I 11, 13 | ~ #information, positivity and sum | ✓ 19–20 | ✓ 7, F26 p. 34 |
| L47 Compute weighted length in bits per symbol | I 11–16, R 32–33, 35 | ✓ #information, L46–L48 | ✓ 19–20 | ✓ 7, F25–F26 pp. 33–34 |
| L48 Compute surprise and entropy | I 22–32, R 34–35 | ~ #information, H formula only | ✓ 20 | ✓ 7, F26 p. 34 |
| L49 Build a Huffman tree and handle ties | I 17–20, R 34–35 | ~ #information, merge rule only | ✓ 19 | ✓ 7, F25 p. 33, pp. 40–41 task 8 |
| L50 Derive codewords from questions; distinguish mean and maximum | I 33–44 | ✓ #information, L49–L50 | ~ 19, tree without question strategy | ✓ F27 p. 35 |
| L51 Use Kraft–McMillan and distinguish existence from verification | I 44–45, R 32–33 | ✓ #information, L51 | ✓ 21 | ✓ 8, F28 p. 36 |
| L52 Derive Gibbs from the logarithm inequality and state equality | I 46–48 | ~ #information, hypotheses and downstream bound | ~ 21, name and cross-reference | ✓ F29 p. 37 |
| L53 Prove the bound and state both equality conditions | I 49–54, R 34 | ✓ #information, proof outline | ✓ 21, proof pointer | ✓ F30 p. 38 |
| L54 Form iid blocks and compare in original-symbol units | I 55–60 | ~ #information, bound/units, no product/additivity | ✓ 22 | ✓ 8, F31 p. 39 |
| L55 Build an LZW dictionary, encode, and flush | I 61–68, 88–89, R 36 | ~ #information, method name and pointer | — | — |
| L56 Decode and add previous phrase + first symbol of current phrase | I 69–81, 88–89, R 36 | ~ #information, reconstruction mentioned | — | — |
| L57 Decode the next-free case and compare bit costs under explicit assumptions | I 82–93, R 36 | ~ #information, special-case formula, no bit formula | — | — |

## Prioritized findings

| ID | Priority and baseline location | Evidence and correction | Baseline status |
| --- | --- | --- | --- |
| R01 | P0 alignment. Online #pixels, FR/EN pseudocode, recurrence and tie sentence. Companion F16 p. 24. | D p. 59 gives strict above/below only. L33 and its game use E at a tie. Reuse that convention online with D ≤ 0 and identify it as the project choice in both formats. For (2,1), the midpoint is on the line and the intermediate pixel is (1,0). An NE tie is defensible in isolation. | Inconsistent outputs; false source attribution in the companion. |
| R02 | P1. Online #information intro. | The deployed page describes an older mock. [Final mock v2](FINAL_EXAM_V2_REVIEW.md) samples two advanced tasks per paper from L50–L57. Clarify that the separate C04 exercise workbook still ends at L49 (#164, #226), and link to the mocks. | Stale bilingual copy. |
| R03 | P1. Both PDFs stop before LZW. Online L55–L57 is a single row. | I pp. 61–93 and R p. 36 require real traces. Add a beginner first trace to the aide, a full trace and bit calculation to the companion, and a compact encode/decode/cost reference online with working lesson/workshop links. | Missing or too shallow. |
| R04 | P1. Online L43–L54. | Add a code that is uniquely decodable without being prefix-free, surprise and its units, Huffman tie guidance, Gibbs in its own right, and iid product/additivity. I pp. 8–10, 17–20, 22–32, 46–48, 55–60. | Correct in the stated setting, with gaps flagged above. |
| R05 | P1. Companion pp. 22–24, 26–30, 42–43. | Use supplied D physical page ranges and correct L38/L39/L40 pointers. Distinguish former 60-page coding source from supplied 93-page file. State exam-format, permitted notes and calculator rules require instructor confirmation; R p. 2 recommends a calculator in specific practice exercises. | Stale edition and lesson references. |
| R06 | P1. Companion F02 p. 10 and FR/EN reference #truth-table. | L pp. 32–35, R pp. 10–12. Give the all-zero table expression using only OU/NON, and put a short three-step reconstruction near the truth-table lookup. Add direct online links for bounded quantifiers/order and for algebra topics not reproduced in the reference. | Partial or absent. |
| R07 | P2. PDF index links and printed navigation. | Both PDFs have task indexes on p. 1. Companion has TOC p. 2, quick formulas pp. 3–8, matching numbered tasks/solutions pp. 40–41 and objectives p. 42. Add LZW links at the start and retain all existing worksheet/fiching page numbers. Point the companion to both LZW methods by page and lesson. | Useful baseline, no LZW jump. |
| R08 | P2. Legibility and resource distinctions. | Introductory guide intentionally leaves out Russell, applied logic, pixels, proofs and full regression limits. Companion also omits Russell and detailed Python and Pearson treatments. Keep those in lessons and workshops. Diagrams and answer boxes already support grayscale, though some math labels and compact prose are small. | Keep roles; extend only where evidenced. |

The memo's lookup anchors, companion F01–F31 and two-page practice set cover common exam tasks well. The digital sheet has direct formula access and MathML, while the aide teaches multi-step habits. The companion's fold-out equivalent is its six-page formula section. Preserve physical page references, real domains, `Df` for the derivative, `Dom(f)` for domains, `0 ∈ ℕ`, and French interval brackets. Reuse the existing C04 workshop and [final-mock rubrics](FINAL_EXAM_V2_REVIEW.md). Keep correspondence to workbook problems under #168 and separate paper practice under #226. #223 documents the independent recalculation of the L45 ambiguity example in that issue's release review; it does not extend to this audit. L58 is outside this report (#228).

## Mathematical readback

- C01: the implication and contrapositive columns both equal (1,1,0,1), and the converse differs at (0,1). Exhaustive two-by-two finite-relation checks validate the nested negation on companion pp. 3, 12 and 41. The diagonal y=x disproves the age claim on L p. 48 as the companion already notes. De Morgan and the p. 10 DNF example agree for every valuation. For the no-true-row case use ¬(A∨¬A) when restricted to OU/NON. `∀` uses an implication in a bounded rewrite and `∃` a conjunction. The p. 41 set example gives intersection {2}, complement {5}, and 8 subsets.
- C02: verify denominators before cancelling and preserve x=0 in x²=x. The inequality −2x+4>0 gives ]−∞,2[. Companion p. 41 gives the correct line y=2x+4 and regression ŷ=(3/2)x+5/6. Aide p. 11 and companion p. 22 share the exact fit ŷ=(3/5)x+11/10, with zero residual sum and squared loss 1/5. F15's second fit has m=23/10, p=51/10. Recomputed screen coordinates (500,250) and both vector raster examples by testing the midpoint directly, independently of the integer recurrence.
- C03: distinguish square-root existence at the endpoint from differentiability. The p. 41 tangent to ln(x²+1) at 1 is y=ln 2+x−1. F22 correctly keeps x>1 for ln(x−1)+ln(x+1)=ln 8 before discarding −3. The exact solution ln 7 / ln 2 rounds to 2.8074; n=32 gives 32, 160, 1024 and does not establish asymptotic order. Integer-power rules must either state positive integer n over ℝ or give separate real-power restrictions.
- C04: I pp. 14–15 compare lengths even when an assignment is ambiguous. In the ambiguous code 001=0·01. In the separately checked code {0,01,011}, zeros mark every word boundary. The aide and companion collision 0·10=01·0 gives K=1 with failed unique decoding. Recomputed the Huffman merge totals 19 for weights (4,3,2,1), 16 for a fair die, and 17 for iid pair weights (4,2,2,1). The latter is 17/9 bits per pair and 17/18 bits per initial symbol (I p. 58). In R p. 34 the weighted length and entropy both equal 9/4, even with ties. In R p. 35 the fixed payload is 22 bits and Huffman uses 21. The companion correctly separates individual integer depths from fractional expectations (I p. 43).
- C04 proofs: ln t ≤ t−1 for t>0 follows by minimizing t−1−ln t at 1 (I p. 46 schematic is not a proof). Gibbs requires strictly positive normalized p and q, with equality iff p=q. With qᵢ=2⁻ˡⁱ/K, equality H=L needs both p=q and K=1. The prefix-existence direction of Kraft, the full equality characterization and the quantitative block bound extend the corresponding source statements. For positive iid complete blocks the probabilities multiply and entropies add; (L_r/r) is a bit rate per original symbol. Do not infer that every block size strictly improves its predecessor.
- C04 LZW: independent encoder and decoder verified the I pp. 65–81 round-trip, including final flush and no extra completed entry. R p. 36 gives encoder output 1 2 3 3 and complete new entries TO=3, OT=4, TOT=5. Reading its second stream as 1 2 4 3 4 4 gives ABABCABAB. For a valid noninitial index equal to the next free index, use the previous nonempty phrase followed by its first symbol. A greater index is invalid. The I pp. 90–93 rates are source-reported examples. Compare actual payloads only after choosing widths and accounting for any overhead. Coding phrases can exploit dependencies and can beat the empirical marginal entropy of single letters without violating L53's per-symbol-code bound.

## Baseline layout and usability

- Rendered all 65 A4 pages in grayscale and inspected page sequences, headings, equations, diagrams, tables and footers in contact sheets. Checked extracted page boxes for text outside a 10 pt margin; none. Small formula components appear in both documents (as low as 5–6 pt). Full-size reading and a physical duplex printer may give different results. A4 100% and long-edge duplex are appropriate for the existing symmetric layout. No physical print, screen reader session, or independent learner test was performed.
- Matched named PDF destinations against the PDF destinations catalogue and task/contents rows. The two external companion links on p. 42 point to live project routes. Existing named destinations use PDF names rather than direct page annotations. The source PDFs themselves are excluded from Git.
- Both online responses contain 16 tables and 149 MathML expressions, and each of ten same-page index links has a target. The section ID is the stable deep-link contract, including #information in the mock catalogue. Browser and candidate print results are recorded separately below.

