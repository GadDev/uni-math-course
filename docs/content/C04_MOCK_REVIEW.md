# Chapter 4 constructed mock — C04-M01 v1

Refs #164, #160, #221. Source baseline: e9c5555a78d529d4553603bfbd8386c2bf69e437. Original bilingual training questions; no university endorsement, independent mathematical review or official exam specification. Sources: supplied coding.pdf (93 physical pages), Revision.pdf exercises 13–16, and the active L43–L57 lesson objectives. Source PDFs are not committed.

## Blueprint

Fixed paper: ten multi-part problems, suggested 90 minutes (80 minutes work + 10 review, a design estimate). Every problem has one automatic point (all numeric fields correct) plus two independent half-point written criteria. All written work takes place on paper; no proof, bit string, tree or LZW trace is automatically graded as text. Display automatic /10, temporary self-assessment /10, and estimated /20 only after all twenty criteria are explicitly assessed. No negative marking. No saved mastery or official grade.

| Problem | Assessed lessons | Source pages in coding.pdf | Work estimate | Cross-check |
| --- | --- | --- | ---: | --- |
| 1 | L43–L44 | 2–9 | 5 min | 2²=4 < 6 ≤ 8=2³; 27 bits, CAB=100001 |
| 2 | L45, L51 | 9–10, 44–45 | 6 min | 1/2+1/4+1/8=7/8; AB and C both 010 |
| 3 | L46–L48 | 11–16, 22–32 | 7 min | count total 24; dyadic surprises equal lengths; weighted sum 7/4 |
| 4 | L49 | 17–20 | 8 min | merges 6,10,16 give 32; equal-weight choice valid; average 2 |
| 5 | L50 | 33–44 | 6 min | depths (1,2,2) vs (2,2,1) yield 3/2 vs 7/4 |
| 6 | L52 | 46–48 | 9 min | weighted surprises 3/2 and 7/4; normalized positive distributions; sum of differences zero |
| 7 | L53 | 49–54 | 10 min | K=1/2, L=2, H=1; log₂ K ≤ 0; equality requires K=1 and p=q |
| 8 | L54 | 55–60 | 10 min | block weights 9,3,3,1; merges 4,7,16; cost 27/16 per block, 27/32 per symbol |
| 9 | L55 | 61–68 | 9 min | ABBAABBA encodes to 1 2 2 1 3 5; entries AB, BB, BA, AA, ABB |
| 10 | L56–L57 | 69–93 | 10 min | 2 1 3 5 → B,A,BA,BAB → BABABAB; 5 next free, 6 invalid; 12 bits |

Revision.pdf exercises 13–16 include unique decoding, McMillan, entropy/Huffman and LZW. The general proofs, Kraft converse, equality characterization and quantitative iid block bound are course/lesson-based preparation, not a claim that all appear on the official exam. Explicit positive normalized distributions and base-two entropy are used; full block independence is required. LZW uses one-based initial dictionaries, contiguous additions, no reset, explicit final emission, and no overhead where specified. Huffman accepts valid tie choices and branch-bit swaps, including alternative optimal depth patterns.

Coverage is across all fifteen lessons in this one paper, not every objective in each lesson. Repeating the same paper is revision, not an unseen assessment. Printed-workbook expansion remains #226.

## Implementation and verification

Reuse the chapter-exam authenticated route/API, answer-free projection, exact rational input parser, session lifecycle, draft clearing, deferred grading and existing study modes. Optional assessed-lesson IDs and paper-work flag are public; rubric and solutions are returned only after submission. Manual criteria selections stay in memory and do not enter the grading API, saved progress or mastery. C01–C03 scoring and final v1/v2 unchanged. C04 protected routes participate in safe returns and no-store middleware. Existing workbook scope remains L43–L49.

Author cross-check: all numeric keys recalculated from formulas and merge costs, LZW encoder independently traced with a map. FR/EN prompts, explanations and criteria paired and checked for meaning. Tests cover coverage, rubrics, no pre-submit answer projection, all numeric responses, malformed inputs, route protection, reload, correction, and score separation. The code is a draft pending execution: local runtime reported Node 22.16.0, pnpm absent, and GitHub DNS resolution failure. Required pnpm check / test:e2e and hosted browser acceptance not executed here. No claim of independent review or actual deployment. Official reference and calculator rules remain to be confirmed.
