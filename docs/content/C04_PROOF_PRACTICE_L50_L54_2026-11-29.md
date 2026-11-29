# C04 proof practice — L50–L54

29 November 2026. Refs #222 and #221. Base main af5f75a3e4f5fe9006e3e146f5b310ef020e8633. This is a focused continuation of #236/#237, not a dependency. Other content PRs touch the release registry; reconcile the changed per-lesson records after intervening merges. AI-assisted author review, not independent certification.

## Source and scope

Reopened supplied coding.pdf physical pp. 33–60, extracted the text and visually inspected pp. 48 (Gibbs proof) and 58 (block-cost units). Source pp. 33–44 connect yes/no trees with mean length, including fair die; pp. 44–45 state entropy lower bound and McMillan necessity; pp. 46–48 give logarithm inequality, Gibbs and its proof; pp. 49–54 derive the lower bound; pp. 55–60 give independent-block example and Shannon convergence. The course's derivative proof, elementary prefix-tree proof and Kraft existence, equality characterization of entropy bound and quantitative Shannon upper bound are existing project teaching extensions; distinguish them from what the PDF explicitly proves. The source gives McMillan necessity without proof; do not represent the prefix-tree counting proof as proving McMillan in general. P. 58 divides by two to report cost per original character. Use the lesson's positive finite distributions, at least two symbols, positive integer binary lengths, known finite messages, and iid assumptions for blocks. No source slides committed.

Reviewed ordered FR/EN objectives, bilingual prompts, correct options, explanations, existing guided exercises and lab descriptions, and all 75 answer keys by mathematical reasoning; independently computed selected numeric examples, not a complete executed test of all keys. The active banks already provide useful recognition/partial proof-step questions. Unlike prior batches, no objective is wholly absent at supporting-question level. Recognition of a proof step is not evidence of independently producing a proof.

## Objective map and calibration

Count the primary skill supported by a question; O01 for L52 includes domain and derivative-sign prerequisites rather than a complete proof. L50-E14 supports expected-cost reasoning through swapping leaf assignments. L51-E07 is an existence/example item, E12 is a transformation of Kraft's sum, E15 concerns scope of the tree-space argument. L52-E14 is a Gibbs weighting step. L53-E06 is the inequality-chain algebra; E12 previously just recalculated a longer mean (supporting O04), now tests strictness of the first inequality when K=1. L54-E04 counts the block alphabet; E08 computes cost per block. All six objectives per lesson remain represented by supporting questions, 30/30 before and after. No claim of mastery or of 30 complete constructed-answer assessments.

| Objective | Skill | Before (actual supporting skill) | After |
| --- | --- | ---: | ---: |
| L50-O01 | Read a tree | 2 | 2 |
| L50-O02 | Construct/read code | 2 | 2 |
| L50-O03 | Expected question count | 2 | 2 |
| L50-O04 | Compare strategies | 3 | 3 |
| L50-O05 | Die case | 3 | 3 |
| L50-O06 | Individual vs expectation | 3 | 3 |
| L51-O01 | Kraft sum | 4 | 4 |
| L51-O02 | Tree-space proof | 3 | 3 |
| L51-O03 | Necessary condition | 2 | 2 |
| L51-O04 | Construct prefix example | 2 | 2 |
| L51-O05 | Lengths vs assignment | 3 | 3 |
| L51-O06 | Huffman extension | 1 | 1 |
| L52-O01 | Logarithmic inequality | 2 | 2 |
| L52-O02 | Equality | 3 | 3 |
| L52-O03 | Positive distributions | 2 | 2 |
| L52-O04 | Gibbs proof steps | 5 | 5 |
| L52-O05 | Model gap | 2 | 2 |
| L52-O06 | Ideal vs integer lengths | 1 | 1 |
| L53-O01 | Assumptions | 2 | 2 |
| L53-O02 | Normalise weights | 3 | 3 |
| L53-O03 | Apply Gibbs | 1 | 1 |
| L53-O04 | Inequality chain | 3 | 2 |
| L53-O05 | Equality | 3 | 3 |
| L53-O06 | Strict gap | 3 | 4 |
| L54-O01 | Block alphabet | 2 | 2 |
| L54-O02 | Independence/product | 3 | 3 |
| L54-O03 | Huffman on blocks | 2 | 2 |
| L54-O04 | Units | 3 | 3 |
| L54-O05 | Additivity and Shannon | 3 | 3 |
| L54-O06 | Codebook cost | 2 | 2 |

| Exercise | Old tag | Actual old skill | Revised tag | Difficulty | Decision |
| --- | --- | ---: | --- | --- | --- |
| L50-E01 | O01 | 1 | O01 | easy → easy | Retain; refine hint/metadata |
| L50-E02 | O02 | 2 | O02 | easy → easy | Retain; refine hint/metadata |
| L50-E03 | O03 | 3 | O03 | easy → easy | Retain; refine hint/metadata |
| L50-E04 | O06 | 6 | O06 | easy → easy | Retain; refine hint/metadata |
| L50-E05 | O02 | 2 | O02 | easy → easy | Retain; refine hint/metadata |
| L50-E06 | O04 | 4 | O04 | medium → medium | Retain; refine hint/metadata |
| L50-E07 | O05 | 5 | O05 | medium → medium | Retain; refine hint/metadata |
| L50-E08 | O06 | 6 | O06 | medium → easy | Adapt/clarify |
| L50-E09 | O04 | 4 | O04 | medium → medium | Retain; refine hint/metadata |
| L50-E10 | O01 | 1 | O01 | medium → medium | Adapt/clarify |
| L50-E11 | O05 | 5 | O05 | medium → medium | Retain; refine hint/metadata |
| L50-E12 | O03 | 3 | O03 | medium → easy | Retain; refine hint/metadata |
| L50-E13 | O04 | 4 | O04 | hard → medium | Retain; refine hint/metadata |
| L50-E14 | O06 | 6 | O06 | hard → medium | Adapt/clarify |
| L50-E15 | O05 | 5 | O05 | hard → medium | Retain; refine hint/metadata |
| L51-E01 | O01 | 1 | O01 | easy → easy | Retain; refine hint/metadata |
| L51-E02 | O03 | 3 | O03 | easy → easy | Retain; refine hint/metadata |
| L51-E03 | O05 | 5 | O05 | easy → medium | Retain; refine hint/metadata |
| L51-E04 | O02 | 2 | O02 | easy → easy | Retain; refine hint/metadata |
| L51-E05 | O01 | 1 | O01 | easy → easy | Retain; refine hint/metadata |
| L51-E06 | O04 | 4 | O04 | medium → medium | Retain; refine hint/metadata |
| L51-E07 | O03 | 4 | O04 | medium → medium | Retain; refine hint/metadata |
| L51-E08 | O05 | 5 | O05 | medium → medium | Retain; refine hint/metadata |
| L51-E09 | O02 | 2 | O02 | medium → medium | Retain; refine hint/metadata |
| L51-E10 | O06 | 6 | O06 | medium → medium | Retain; refine hint/metadata |
| L51-E11 | O01 | 1 | O01 | easy → easy | Retain; refine hint/metadata |
| L51-E12 | O04 | 1 | O01 | medium → medium | Retain; refine hint/metadata |
| L51-E13 | O03 | 3 | O03 | medium → easy | Retain; refine hint/metadata |
| L51-E14 | O05 | 5 | O05 | hard → medium | Retain; refine hint/metadata |
| L51-E15 | O06 | 2 | O02 | hard → medium | Retain; refine hint/metadata |
| L52-E01 | O01 | 1 | O01 | easy → easy | Retain; refine hint/metadata |
| L52-E02 | O02 | 2 | O02 | easy → easy | Retain; refine hint/metadata |
| L52-E03 | O03 | 3 | O03 | easy → medium | Retain; refine hint/metadata |
| L52-E04 | O04 | 4 | O04 | easy → easy | Retain; refine hint/metadata |
| L52-E05 | O06 | 6 | O06 | easy → easy | Retain; refine hint/metadata |
| L52-E06 | O01 | 1 | O01 | medium → medium | Retain; refine hint/metadata |
| L52-E07 | O04 | 4 | O04 | medium → easy | Retain; refine hint/metadata |
| L52-E08 | O04 | 4 | O04 | medium → easy | Retain; refine hint/metadata |
| L52-E09 | O05 | 5 | O05 | medium → medium | Retain; refine hint/metadata |
| L52-E10 | O02 | 2 | O02 | medium → easy | Adapt/clarify |
| L52-E11 | O04 | 4 | O04 | medium → medium | Retain; refine hint/metadata |
| L52-E12 | O05 | 5 | O05 | medium → medium | Retain; refine hint/metadata |
| L52-E13 | O03 | 3 | O03 | medium → medium | Retain; refine hint/metadata |
| L52-E14 | O06 | 4 | O04 | medium → easy | Retain; refine hint/metadata |
| L52-E15 | O02 | 2 | O02 | hard → medium | Retain; refine hint/metadata |
| L53-E01 | O01 | 1 | O01 | easy → easy | Adapt/clarify |
| L53-E02 | O02 | 2 | O02 | easy → easy | Retain; refine hint/metadata |
| L53-E03 | O04 | 4 | O04 | easy → easy | Retain; refine hint/metadata |
| L53-E04 | O03 | 3 | O03 | easy → easy | Retain; refine hint/metadata |
| L53-E05 | O05 | 5 | O05 | easy → medium | Retain; refine hint/metadata |
| L53-E06 | O03 | 4 | O04 | medium → medium | Retain; refine hint/metadata |
| L53-E07 | O02 | 2 | O02 | medium → medium | Retain; refine hint/metadata |
| L53-E08 | O06 | 6 | O06 | medium → medium | Retain; refine hint/metadata |
| L53-E09 | O05 | 5 | O05 | medium → medium | Retain; refine hint/metadata |
| L53-E10 | O01 | 1 | O01 | medium → medium | Retain; refine hint/metadata |
| L53-E11 | O05 | 5 | O05 | hard → medium | Retain; refine hint/metadata |
| L53-E12 | O04 | 4 | O06 | medium → hard | Adapt/clarify |
| L53-E13 | O06 | 6 | O06 | hard → hard | Adapt/clarify |
| L53-E14 | O02 | 2 | O02 | easy → easy | Retain; refine hint/metadata |
| L53-E15 | O06 | 6 | O06 | hard → medium | Retain; refine hint/metadata |
| L54-E01 | O01 | 1 | O01 | easy → easy | Retain; refine hint/metadata |
| L54-E02 | O02 | 2 | O02 | easy → easy | Retain; refine hint/metadata |
| L54-E03 | O04 | 4 | O04 | easy → easy | Retain; refine hint/metadata |
| L54-E04 | O06 | 1 | O01 | easy → easy | Retain; refine hint/metadata |
| L54-E05 | O02 | 2 | O02 | easy → easy | Retain; refine hint/metadata |
| L54-E06 | O03 | 3 | O03 | medium → easy | Retain; refine hint/metadata |
| L54-E07 | O05 | 5 | O05 | medium → medium | Retain; refine hint/metadata |
| L54-E08 | O03 | 4 | O04 | medium → medium | Retain; refine hint/metadata |
| L54-E09 | O04 | 4 | O04 | medium → easy | Retain; refine hint/metadata |
| L54-E10 | O06 | 6 | O06 | medium → medium | Retain; refine hint/metadata |
| L54-E11 | O05 | 5 | O05 | hard → medium | Adapt/clarify |
| L54-E12 | O05 | 5 | O05 | hard → medium | Adapt/clarify |
| L54-E13 | O02 | 2 | O02 | medium → medium | Retain; refine hint/metadata |
| L54-E14 | O06 | 6 | O06 | hard → medium | Retain; refine hint/metadata |
| L54-E15 | O03 | 3 | O03 | hard → medium | Retain; refine hint/metadata |

75 items retained; eight remappings, 25 difficulty changes, eight standalone/domain clarifications and one targeted repurposing (L53-E12). Difficulty author-estimated from reasoning demanded by the question, not the source theorem's difficulty: easy = recall or familiar operation, medium = chained calculation or reasoning about hypotheses/steps, hard = diagnose which inequality is strict or rule out all admissible codes by equality condition. Before 27/35/13; after 33/40/2 easy/medium/hard. All 75 generic hints replaced with item-specific scaffolds; correct keys unchanged. The earlier L50-E14 wording left initial leaf assignment implicit and E08 referred to another item; make both standalone. L52-E10 explicitly normalises both distributions; L53-E01 asks for the hypothesis of McMillan rather than implying that the inequality alone characterises unique decodability; L53-E13 and L54-E11/E12 state admissible-code and positive iid scope. Retain existing effective questions.

## Independent practice inventory

| Lesson | Existing routes retained | Demonstrated gap and adaptation |
| --- | --- | --- |
| L50 | Decision-tree lab, worked three-symbol and die comparisons, 3 written tasks | Existing questions addressed average and maximum, but not independent proof of six-face optimality. Existing Q1–3 now require construction, compare two trees with identical shape, six-leaf impossibility at depth 2 and Huffman merge-cost optimality. |
| L51 | Kraft lab, interval construction, prefix-space diagram, 3 written tasks | Reuse Q1 for general disjoint-descendant proof with explicit scope; Q2 for contrapositive of McMillan; Q3 for collision, alternative prefix table and general Huffman comparison. General McMillan remains admitted as in source. |
| L52 | Gibbs lab, derivative sign table, two-term worked example, 3 written tasks | Q1 now reconstructs derivative proof; Q2 checks positivity and normalisation and computes gap; Q3 reconstructs the complete four-step Gibbs argument with sign, base conversion and iff equality. |
| L53 | Proof map, normalisation examples and bound lab, 3 written tasks | Q1 formerly asked only for two normalisations: now full lower-bound demonstration and iff equality. Q2 contrasts both strict cases, using existing guided K<1 example and new K=1 mismatch; Q3 general impossibility, not single example. |
| L54 | Block lab, pair table, additivity derivation and disclosed upper-bound proof, 3 written tasks | Q1 now constructs entire Huffman tree and table with tie alternatives and units; Q2 distinguishes mean from individual message; Q3 now reconstructs additivity and the quantitative Shannon bound, including codebook trade-off. |

Existing 15 written tasks remain in their original closed details structure, now explicitly unaided-first with worked self-assessment criteria, no automatic proof grading. Preserve all five labs; no new exercises, engines, workshops, database changes or workbooks. Current printed C04 catalogue covers L43–L49 only; do not link it as L50–L54 practice or pretend its PDFs cover these objectives. #235 separately proposes final examination v2; no claim it is deployed. Existing reading exercises are the independent route in this slice.

## Verification and historical evidence

Checked all 75 original keys by derivation and bilingual correct options; connector computations checked weighted costs, die Huffman cost 16, both three-symbol strategies (5/4 vs 15/8), exchange delta 3/4, Kraft sums 9/8 and 5/8, collision 010, Gibbs gap log2(3)-3/2, both strict cases (K=1/2, H=3/2, L=5/2 versus K=1, H=3/2, L=7/4), Huffman pair costs 17/9 and 27/16 per block. Independently generated probabilities and optimal merge costs for p=(3/4,1/4), n=1..8, checking additivity and both bounds with numerical tolerances (examples, not proof). All 75 IDs, correct option IDs, grading and evidence policies, nonempty bilingual fields, inline math notation parity and distinct choices checked. Old v1 byte fingerprints match registry. Five immutable v2 banks, paired reading versions incremented, new release fingerprints and evidence, author self-check status unchanged. Historical attempts are still keyed by ID and version; existing aggregation archives older attempts rather than counting them as mastery of revised versions. Same-ID retries across versions remain ineligible for fresh first-attempt evidence under existing RPC. No retroactive reclassification; #165 can address prospective mastery policy.

Add content tests for maps, grading, projection and archive behavior, and keyboard disclosure regression for both locales. Full pnpm check and Playwright not executed: git ls-remote failed GitHub DNS, pnpm unavailable, Node 22.16.0 differs from repo pin. Lab runtime, hosted authentication, browser/mobile/print and independent review remain unverified. Do not claim deployed readiness. Issue #222 remains open.
