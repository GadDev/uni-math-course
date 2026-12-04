# Final mock v2 — extended information theory (29 November 2026)

Refs #164, #221. Base main df89a42820de0979e7e7962188b8ae8289ab489b. Archived v2 record; new starts use [v3](FINAL_EXAM_READINESS_2026-12-04.md). Original v1 review and all 180 v1 items remain intact. AI-assisted mathematical author self-check, not independent approval or hosted acceptance.

## Source mapping

Inspected supplied coding.pdf (93 physical pages) and Revision.pdf pp. 2, 34–36, plus the eight active French lesson outlines. Source slides are not committed. Revision p. 2 recommends a calculator for entropy and regression practice; this does not establish official calculator permission. Revision pp. 34–36 explicitly practise Huffman, entropy, and complete LZW encoding/decoding. New questions are original, not copied source exercises.

| Lesson | coding.pdf pages | New numeric slot information-4 | New written slot information-5 |
|---|---|---|---|
| L50 | 33–44 | 01: weighted questions and maximum | 01: decision tree, Huffman fusions, mean/max |
| L51 | 44–45 | 02–03: Kraft sum, remaining capacity, minimum length | 02: admissible lengths vs explicit collision |
| L52 | 46–48 | 04: entropy and cross entropy | 03: Gibbs from log inequality, equality |
| L53 | 49–54 | 05: normalized Kraft distribution, average length | 04: McMillan + Gibbs proof, sign and equality |
| L54 | 55–60 | 06–07: iid word probabilities, block entropy, strict per-symbol bound | 05–06: block Huffman, additive entropy and asymptotic bound |
| L55 | 61–68 | 08: encoder, emitted indices, final flush | 07: complete encoder trace |
| L56 | 69–81 | 09: decoding and dictionary | 08: complete decoder trace |
| L57 | 82–93 | 10: fixed-width cost | 09–10: next-free special case, invalid index, empirical cost vs marginal entropy |

The converse existence of a prefix code with admissible lengths (L51), equality characterization in L53 and quantitative block bound (L54) are lesson extensions of the corresponding source statements. Use positive distributions, binary logs for bits, iid for block product/additivity. In LZW use explicit initial indices from 1, contiguous next-free indices, no saturation/reset, no extra complete final dictionary entry; fixed-width costs exclude overhead only when stated. The source's final pending decoder row is not an extra complete entry. Huffman rubrics accept valid alternative ties and branch orientations. No numeric string matching for proofs, codes with leading zeroes or trees; written tasks are self-assessed.

## Blueprint and workload

| | v1 archived | v2 current |
|---|---:|---:|
| Bank items | 180 | 200 |
| Questions per paper | 18 | 20 |
| Numeric / choice / written | 6 / 5 / 7 | 7 / 5 / 8 |
| Automatic / manual points | 27 / 33 | 30 / 38 |
| Total | 60 | 68 |
| Estimated work minutes | 108 | 122 |
| Timer (minutes) | 120 | 135 |
| Review minutes | 12 | 13 |

Preserve the original 18 slots (3 per each of 6 areas), append two dedicated advanced information slots: numerical medium (3 marks, 6 minutes) and written hard (5 marks, 8 minutes), each with ten distinct families. Thus information has five slots, 18 marks and 32 estimated minutes; other areas remain three slots, ten marks, 18 minutes. The extra 15 minutes are a training design choice to avoid compressing the original workload, not an official duration. Normalize the final estimated score as 20 times earned/total for the actual version. Each paper guarantees two advanced items, not every L50–L57 outcome at once. With retained complete history, ten fresh attempts exhaust all 200 items without repetition; prior v1 history remains meaningful because the first 180 records are exactly equal. The same six-area ordering, no solution projection, exact rational partial-field grading, no negative marks and written rubric rules are retained.

## Version and interface

New starts use version 2. Reconstruction and marking choose the archived bank, blueprint and timer by version; unsupported or wrong-slot ID combinations fail. Keep existing learner-scoped tab storage keys and histories, allow 200 history entries. A valid archived v1 paper keeps its 18 questions, 120-minute deadline and 60-point maximum, and can be graded after update. No DB migration or new grading engine. Catalogue FR/EN and French pre-start now describe L50–L57 coverage; archived paper notice is explicit. StudyModes already distinguishes open-reference training and closed-book recall and says official calculator rules require confirmation. The final exam remains French only. No standalone C04 exam, new printable workbook, offline expansion or change to other assessments in this PR.

## Verification

Read back v2 and compared first 180 objects with v1 (identical), 200 distinct item/family IDs, ten alternatives per each of 20 slots; 70 numeric, 50 choice, 80 written. All eight new lessons represented. Computed numeric answers using exact simple rational arithmetic and explicit LZW encoder/decoder traces. Round-trips checked: AABABAAB -> 1 1 2 4 3 2; ABBABBABA -> 1 2 2 3 5 5; 1 2 3 3 2 -> ABABABB; 2 3 4 -> BBBBBB. Additional decoder example 1 2 3 4 -> ABABBA. Each written rubric totals five. Added unit coverage for exact numeric keys, LZW round-trips and invalid indices, v1 reconstruction and grading, v2 slot/mark/time and no-repeat invariants, and updated API/browser expectations. These test files are committed for CI; full pnpm check and pnpm test:e2e not executed locally: GitHub DNS resolution failed, local node 22 does not match repo pin, pnpm unavailable. Live authenticated flow and deployment unverified. Do not claim independent mathematical review, measured duration or hosted readiness.
