# Chapter 4 printable extension — two draft slices (#226)

Base: 88472da8d8e9ae35174c4bfa4185a1be556f4359. Preserve the published 86-page exercise and 134-page solution PDFs (700 bilingual exercises, L43–L49) at their current paths and fingerprints. Registered catalogue metadata inspected; the binary PDFs were not locally accessible and page content/links are not re-certified. No catalogue change or publication claim.

## Curriculum map
| Lesson | coding.pdf physical pages | Topic | Paper status |
|---|---|---|---|
| L43 | 2–6 | Messages, bits, fixed width | Existing registered coverage |
| L44 | 5, 7–9 | Substitution | Existing registered coverage |
| L45 | 9–10, 14–15 | Unique decoding, ambiguity | Existing registered coverage |
| L46 | 11, 13 | Positive distributions | Existing registered coverage |
| L47 | 11–16 | Weighted length | Existing registered coverage |
| L48 | 22–32 | Surprise and entropy | Existing registered coverage |
| L49 | 17–20 | Huffman and ties | Existing registered coverage |
| L50 | 33–44 | Yes/no trees and expected questions | 18 draft items |
| L51 | 44–45 | Kraft–McMillan, prefix existence | 18 draft items |
| L52 | 46–48 | Logarithm inequality and Gibbs | 18 draft items |
| L53 | 49–54 | Entropy lower bound and equality | 18 draft items |
| L54 | 55–60 | iid blocks, Shannon, units | 18 draft items |
| L55 | 61–68 | LZW encoding, final emission | 18 draft items |
| L56 | 69–81 | LZW decoding and pending entry | 18 draft items |
| L57 | 82–93 | Special case, invalid indices, bit costs | 18 draft items |

Revision.pdf physical pp. 32–36: ex. 13 unique decoding/McMillan, ex. 14–15 Huffman and entropy, ex. 16 LZW. Source excerpts and active lesson headers reviewed. Kraft converse, equality and quantitative block bounds are pedagogical extensions; do not present them as independently official exam rules. L58 excluded.

## Delivered
French-only draft, separate exercise and correction JSON and Markdown, stable IDs L55-P-* through L57-P-*. 5/5/5/3 per lesson, 54 tasks total, 21 practice marks per lesson. L55 progresses from short traces to final-emission repair checks; L56 uses ordinary dictionary decoding; L57 covers next-free special cases, rejection of invalid indices, and three full round-trip/cost tasks. Two rubric criteria per question. Original tasks and explicit one-based conventions. The existing public bilingual books and server-graded banks are unchanged.

## Checks and limitations
Generated encoding traces with a phrase-to-index map and independently reconstructed decoding traces with an index-to-phrase array; checked round-trip and complete final dictionary equality for every valid source message used. Checked all deliberately invalid sequences reject, each designated special-case sequence triggers the special case, matching exercise/solution IDs, uniqueness and tier counts. This is AI-assisted author self-check, not peer review. Some exercises share the same trace method at different lengths; calibration remains provisional. The standard special-case example is replaced by a distinct three-symbol variant (3 2 4 6 → CBCBCBC); the completed and pending-entry columns are explicit for L56. No rendering, grayscale, page references or deployed links verified yet. Local clone unavailable (GitHub DNS), Node 22.16.0 and pnpm unavailable; repository checks not run. Markdown is authoring material, not the final PDF. Need final proof review, PDF generation and rendered review, catalogue labels and page links (#168), then CI and preview. Keep #226 open.

## Second slice — L50–L54

Source re-opened: coding.pdf physical pp. 33–60 and Revision.pdf physical pp. 32–36 (ex. 13–16). Read current FR lesson objectives and examples. pp. 35, 48, 58 inspected/extracted for decision tree, Gibbs steps and block cost. The derivative proof of the log inequality, Kraft existence/elementary prefix counting, equality characterization and quantitative Shannon bound are explicit lesson extensions; McMillan general is admitted. No lecturer PDF or artwork committed.

90 new French handwritten exercises with matching separate corrections, stable IDs and 5/5/5/3 levels for each of L50–L54. 42 original grayscale SVG tree figures, including five question-side reading trees, blank pair grids, explicit branch labels oui=1/non=0, plus correction trees. Each proof has numbered steps; hard/Ninja tasks require independent construction and proof. All 144 new items across both slices are authored, not published. Verified in generation: ID/tier counts, prefix-free property of generated codes, Huffman merge-weight total equals weighted depth cost, canonical alignment/capacity, numerical entropy chain and iid block bounds. Hand-authored arguments are author self-checked, not peer-reviewed; SVG layout and printed page numbers are not yet render-verified. Existing 700-exercise workbook pair untouched. No CI or hosted validation claimed. Next: render separate A4 PDFs, verify every viewer-page mapping, labels, links, grayscale and repository checks before release.
