# C04 objective alignment — L44, L45, L48 and L49

29 November 2026. Refs #222 and #221. Base main af5f75a3e4f5fe9006e3e146f5b310ef020e8633. This is the second C04 alignment slice after #236 (not a dependency; it touches different lessons). #229 L45 review is already in the base. Use the selected release registry versions, preserve every historical bank and its answer IDs. Other open content PRs modify the same registry: reconcile per-lesson records, not whole-file replacement, before merging.

## Evidence and source boundaries

Reopened the supplied coding.pdf physical pp. 5–32. Pages 5, 7–9 introduce source/target alphabets, the substitution function and extension by concatenation; p. 9 poses ambiguous 10 and p. 10 defines unique decoding on all messages. Pages 14–15 show the two codes later compared in L45/L47. Pages 17–20 introduce Huffman, examples and optimality (all uniquely decodable binary symbol codes, with nonunique tie choices). Pages 22–32 give the surprise motivation, base-two self-information, source entropy, binary entropy and uniform/dyadic calculations. Prefix-code proofs, empty-message checking, explicit tie convention and additional numerical examples are project teaching extensions. Source slides are not committed. Read ordered FR/EN objectives, recap questions, guided tasks and lesson sections; all 60 selected items and their bilingual prompts, explanations and French feedback reviewed, localized contract/notation checked. The existing workbook catalogue lists 700 bilingual exercises for L43–L49 with a separate correction PDF; those two workbook PDFs were not directly retrieved, so no individual workbook-page coverage claim. Existing InformationExplorer surfaces retained, not runtime-tested. Existing final mock v1 covers related basic material; #235 is separate.

## Genuine primary-skill coverage

Count the primary skill a question actually assesses, rather than incidental operations or original objective labels. In L44 the original 15 concatenation-and-length tasks map to O05, not independent alphabet or function-definition assessment. In L45 a yes/no judgement of unique decodability is recognition (O05), not generation of a collision or general proof. In L48 simple probability sums/maxima and validating a distribution are adjacent L46 skills. In L49 root weight and individual path-length calculations are supporting tree-construction checks (O03), not a complete independently constructed tree; the total-count-only item is adjacent arithmetic. This is author-estimated assessment coverage, not psychometric difficulty or mastery.

| Objective | Skill | Before | After |
| --- | --- | ---: | ---: |
| L44-O01 | Source/target alphabets | 0 | 1 |
| L44-O02 | Finite words and empty word | 0 | 1 |
| L44-O03 | Function signature | 0 | 1 |
| L44-O04 | Symbol versus codeword | 0 | 1 |
| L44-O05 | Concatenation | 15 | 10 |
| L44-O06 | Check a worked encoding | 0 | 1 |
| L45-O01 | Decode a complete example | 0 | 1 |
| L45-O02 | State unique decodability | 0 | 1 |
| L45-O03 | Collision witness | 0 | 1 |
| L45-O04 | Prefix property | 7 | 6 |
| L45-O05 | Prefix vs uniquely decodable | 8 | 5 |
| L45-O06 | Finite test vs proof | 0 | 1 |
| L48-O01 | Read base-two log | 0 | 1 |
| L48-O02 | Interpret surprise | 2 | 2 |
| L48-O03 | Compute self-information | 5 | 5 |
| L48-O04 | Calculate source entropy | 4 | 4 |
| L48-O05 | Compare sources | 0 | 1 |
| L48-O06 | Entropy vs code length/prediction | 0 | 2 |
| L49-O01 | Frequency-length assignment | 0 | 1 |
| L49-O02 | Select minima | 1 | 1 |
| L49-O03 | Construct/trace tree | 8 | 6 |
| L49-O04 | Read/concatenate codewords | 3 | 3 |
| L49-O05 | Weighted average length | 2 | 2 |
| L49-O06 | Unique decoding and limits | 0 | 2 |

10/24 to 24/24 primary objectives represented in recognition practice. Difficulty: easy = direct application or reading one familiar concept, medium = chained operations or conceptual discrimination, hard = multiple source comparisons, dependence reasoning or full Huffman trace. 20 easy / 20 medium / 20 hard becomes 33 / 23 / 4. No hard-item quota. Written construction is deliberately self-assessed; bank coverage does not certify independent production.

| Item | Old tag | Actual old skill (number) | New tag | Difficulty | Decision |
| --- | --- | --- | --- | --- | --- |
| L44-E01 | O01 | 5 | O05 | easy → easy | Retain |
| L44-E02 | O02 | 5 | O05 | easy → easy | Retain |
| L44-E03 | O03 | 5 | O05 | easy → easy | Retain |
| L44-E04 | O04 | 5 | O05 | easy → easy | Retain |
| L44-E05 | O05 | 5 | O05 | easy → easy | Retain |
| L44-E06 | O06 | 5 | O05 | medium → easy | Retain |
| L44-E07 | O01 | 5 | O05 | medium → easy | Retain |
| L44-E08 | O02 | 5 | O05 | medium → easy | Retain |
| L44-E09 | O03 | 5 | O05 | medium → easy | Retain |
| L44-E10 | O04 | 5 | O05 | medium → easy | Retain |
| L44-E11 | O05 | 5 | O01 | hard → easy | Adapt/clarify |
| L44-E12 | O06 | 5 | O02 | hard → easy | Adapt/clarify |
| L44-E13 | O01 | 5 | O03 | hard → easy | Adapt/clarify |
| L44-E14 | O02 | 5 | O04 | hard → easy | Adapt/clarify |
| L44-E15 | O03 | 5 | O06 | hard → medium | Adapt/clarify |
| L45-E01 | O01 | 4 | O04 | easy → easy | Retain |
| L45-E02 | O02 | 5 | O05 | easy → medium | Retain |
| L45-E03 | O03 | 4 | O04 | easy → easy | Retain |
| L45-E04 | O04 | 5 | O05 | easy → easy | Retain |
| L45-E05 | O05 | 4 | O04 | easy → easy | Retain |
| L45-E06 | O06 | 5 | O05 | medium → easy | Retain |
| L45-E07 | O01 | 4 | O04 | medium → easy | Retain |
| L45-E08 | O02 | 5 | O05 | medium → medium | Retain |
| L45-E09 | O03 | 4 | O04 | medium → easy | Retain |
| L45-E10 | O04 | 5 | O06 | medium → medium | Adapt/clarify |
| L45-E11 | O05 | 5 | O05 | hard → medium | Retain |
| L45-E12 | O06 | 4 | O04 | hard → easy | Retain |
| L45-E13 | O01 | 5 | O01 | hard → easy | Adapt/clarify |
| L45-E14 | O02 | 4 | O02 | hard → medium | Adapt/clarify |
| L45-E15 | O03 | 5 | O03 | hard → medium | Adapt/clarify |
| L48-E01 | O01 | adjacent only | O01 | easy → easy | Adapt/clarify |
| L48-E02 | O02 | 3 | O03 | easy → easy | Retain |
| L48-E03 | O03 | 3 | O03 | easy → easy | Retain |
| L48-E04 | O04 | 4 | O04 | easy → medium | Retain |
| L48-E05 | O05 | 3 | O03 | easy → easy | Retain |
| L48-E06 | O06 | 2 | O02 | medium → easy | Retain |
| L48-E07 | O01 | adjacent only | O05 | medium → hard | Adapt/clarify |
| L48-E08 | O02 | adjacent only | O06 | medium → medium | Adapt/clarify |
| L48-E09 | O03 | 4 | O04 | medium → medium | Retain |
| L48-E10 | O04 | 4 | O04 | medium → medium | Retain |
| L48-E11 | O05 | 3 | O03 | hard → easy | Adapt/clarify |
| L48-E12 | O06 | 4 | O04 | hard → medium | Retain |
| L48-E13 | O01 | 3 | O03 | hard → easy | Retain |
| L48-E14 | O02 | 2 | O02 | hard → easy | Retain |
| L48-E15 | O03 | adjacent only | O06 | hard → hard | Adapt/clarify |
| L49-E01 | O01 | adjacent only | O01 | easy → medium | Adapt/clarify |
| L49-E02 | O02 | 2 | O02 | easy → easy | Retain |
| L49-E03 | O03 | 3 | O03 | easy → easy | Retain |
| L49-E04 | O04 | 3 | O03 | easy → medium | Retain |
| L49-E05 | O05 | 3 | O03 | easy → medium | Retain |
| L49-E06 | O06 | 3 | O03 | medium → medium | Retain |
| L49-E07 | O01 | 3 | O03 | medium → medium | Retain |
| L49-E08 | O02 | 5 | O05 | medium → medium | Retain |
| L49-E09 | O03 | 4 | O04 | medium → hard | Adapt/clarify |
| L49-E10 | O04 | 4 | O04 | medium → medium | Retain |
| L49-E11 | O05 | 5 | O05 | hard → medium | Retain |
| L49-E12 | O06 | 4 | O04 | hard → hard | Adapt/clarify |
| L49-E13 | O01 | 3 | O03 | hard → medium | Adapt/clarify |
| L49-E14 | O02 | 3 | O06 | hard → medium | Adapt/clarify |
| L49-E15 | O03 | 3 | O06 | hard → medium | Adapt/clarify |

## Independent practice and reuse

| Lesson | Retained production / assisted paths | Evidence-specific gap and response |
| --- | --- | --- |
| L44 | Guided encoding zyx and independent length calculation; InformationExplorer lesson 44 predicts and traces concatenation including empty word; four recap tasks | Adapt E11–E15 to missing notation, symbol/word, and verification objectives; retain E01–E10. Rewrite existing recap Q1–2 to require alphabet, function signature, membership, explicit blocks and empty word, not just selecting bits. |
| L45 | Worked decoding and collision, guided e(y)=e(xx), InformationExplorer lesson 45 enumerates decodings of a particular string, five recap tasks | Adapt E10/E13–E15 for finite-test limitation, complete decoding, definition and collision. Retain prefix/UD recognition and proofs in existing explanations. Recap Q1 requires actual collision and universal statement; Q4 requires general boundary argument. |
| L48 | Guided probability-to-information table, four-term entropy calculation, binary-entropy derivative disclosure and InformationExplorer lesson 48; six recap tasks | Adapt E01/E07/E08/E11/E15 to base-two logarithm, source comparison, entropy vs length, certain event and dependency limits. Improve retained arithmetic distractors and hints. Recap Q2 makes p=0 distinction explicit, Q5 compares two distributions with the same alphabet size. |
| L49 | Equal-weight full-tree paper task, proof disclosure, InformationExplorer lesson 49 manual merges, six recap tasks, source examples | Adapt E01/E13–E15 to frequency assignment, full merge sequence, no strict compression guarantee and leaf-prefix justification; clarify reproducible tie orientation in E09/E12. Recap Q2 now independently constructs a different tree, verifies merges, codewords and weighted cost; accepts equivalent orientations and ties. Recap Q6 addresses overhead/limits. |

All 21 existing recap questions now precede their corrections in both languages, with a native closed details disclosure, paper self-assessment instructions and link to the existing bilingual workbook and corrections catalogue (/fr/exercises/#chapter-04, /en/exercises/#chapter-04). No new exercise, assessment format, dependency or grading engine. Proofs and trees remain written self-review, not numeric equivalence or machine-graded proofs. These public corrections are not private assessment keys. No duplicated PDF or new standalone exam.

## Mathematical validation

Independent connector computations checked all 60 original keys: 15 concatenations and lengths as strings (leading zeros preserved); 15 prefix/unique-decoding decisions (pairwise prefix check and Sardinas–Patterson suffix recurrence); 15 entropy/probability calculations; 15 Huffman traces/lengths/costs using weight ordering, smallest subtree letter ties, first minimum left. Retained keys still match. Additional checks: yxz encodes 00111, y and xx collide for 0/00/1, 01011 decodes xyz under 0/10/11, log2(1/8)=-3, uniform four-symbol entropy 2 and dyadic entropy 7/4, three-symbol entropy 3/2 and fixed length 2, information at p=1 is zero, Huffman merge sequence 7,14,28 for 14,7,4,3 and 3,6,12 for 6,3,2,1. The latter has cost 21 and mean 7/4; other valid orientations/ties accepted. Marginal entropy alone does not determine transition independence (fair initial bit then strict alternation). A finite successful decoding test is not by itself a universal proof. Prefix property suffices for unique decoding, not conversely. Distinct nonempty prefix codes are assumed in these examples.

60 stable IDs and correct option IDs, grading contracts, prerequisites and evidence policies preserved. New banks: L44/L45/L48 v4, L49 v3; paired reading versions increment. 18 redundant prompts repurposed, two Huffman prompts clarified, 45 objective tags remapped and 34 difficulty labels changed. Read-back checked equal counts, all six tags per bank, distinct options, nonempty bilingual fields and math-string parity; recalculated new examples. Renewal of release evidence and fingerprints preserves author self-check status. No DB, API, public projection or mastery rule change. Old attempts refer to their original version and keep the original saved verdict, prompt and feedback; old version evidence does not count toward current version mastery. The existing RPC checks earlier attempts across all versions, so previous learners cannot earn a new first-attempt credit on the same ID. Handle prospective mastery policy under #165. No retroactive credit or reassignment.

## Tests and limits

Add focused source regression tests for exact objective maps, versions, grading/projection, leading zeros, archived history and numerical/trace examples; add a no-JavaScript bilingual keyboard-disclosure/link test. Local git ls-remote failed DNS resolution and pnpm was not installed (Node 22.16.0, repo pin 24.19.0). Full pnpm check, browser suite, hosted acceptance and independent peer review not performed. The workbook catalogue link is supported by the source, not direct inspection of workbook contents or live route. Require CI and reviewer verification before merge. Issue #222 remains open for other lesson groups.
