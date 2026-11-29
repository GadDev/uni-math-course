# C04 targeted exercise alignment — #222

29 November 2026. Parent #221. This is a focused follow-up to #234 / #223, stacked on commit 26687b6d9f8929ceb467f0d7eae6f346a6232f3f of content/review-l43-l46-l47-223; merge/reconcile that review first, then retarget this PR to main. Main still selects v2 at audit start; compare the v3 reviewed candidate to v4 to avoid overwriting the mathematical review. Original v1/v2/v3 files remain untouched. No independent mathematical review or hosted acceptance claimed.

## Source and contracts

Reopened coding.pdf pp. 2–6, 10–16. Communication roles, separate transmission/security/error questions and source/target alphabet appear on pp. 3–6; the binary counting and UTF-8 conventions are teaching extensions. Probability conditions and estimation are on pp. 11 and 13; iid and empirical-versus-model examples are lesson extensions. Weighted length, comparison and minimization are on pp. 12 and 14–16; unique decoding is required on p. 10. Re-read both current readings for each lesson and the 45 v3 bank items. Prior author-review evidence: L43_L46_L47_RELEASE_REVIEW_2026-11-29.md. Read grading.ts, progress.ts, store.ts, submit.ts, record_attempt migration, check-content.ts, check-releases.ts and printable catalogue/route. The six objectives per lesson are the ordered statements in the lesson readings. Map primary assessed skills, not incidental arithmetic. Alphabet-size and model assumptions are distinct from frequency calculations.

## Coverage by objective

Counts refer to genuine primary skills rather than old cyclic objectiveId labels. E08 of L46 formerly tests a count ratio, not directly an objective; the clarified v4 item distinguishes that ratio from frequency. L43 bit-position and concatenation counts are supporting applications of bit definition; byte-length conversions support encoding convention but do not establish decoding ability. L47 observed weighted costs and individual contributions support weighted mean; full average calculations map to O03.

| Objective | Skill | Before (v3) | After (v4) |
| --- | --- | ---: | ---: |
| L43-O01 | Transmission roles | 0 | 1 |
| L43-O02 | Meaning and format | 0 | 1 |
| L43-O03 | Bit/positions | 2 | 2 |
| L43-O04 | Fixed-length capacity | 9 | 7 |
| L43-O05 | Encoding/decoding convention | 4 | 3 |
| L43-O06 | Limits of transmission | 0 | 1 |
| L46-O01 | Alphabet size | 0 | 1 |
| L46-O02 | Distribution conditions | 2 | 2 |
| L46-O03 | Meaning of probability | 1 | 2 |
| L46-O04 | Empirical frequencies | 10 | 8 |
| L46-O05 | Build a distribution | 1 | 1 |
| L46-O06 | Model assumptions | 0 | 1 |
| L47-O01 | Codeword length | 3 | 3 |
| L47-O02 | Weighted mean and weighted costs | 7 | 7 |
| L47-O03 | Compute L(c) | 3 | 2 |
| L47-O04 | Compare codes | 1 | 1 |
| L47-O05 | Check decodability | 1 | 1 |
| L47-O06 | Refute optimality | 0 | 1 |

12/18 to 18/18 objectives represented in the signed-in recognition bank; 45 items remain. This does not certify independent production, mastery, or difficulty calibration from observed learner data. Difficulty is author-estimated: easy = direct concept or one familiar operation; medium = multi-step calculation or distinction with an application; hard = comparing model assumptions or checking two codes plus reasoning about optimality. 15/15/15 easy/medium/hard becomes 23/20/2. No quota for hard items.

| ID | Old tag | Actual old skill (objective number) | New tag | Difficulty | Decision |
| --- | --- | --- | --- | --- | --- |
| L43-E01 | O01 | 4 | O04 | easy → easy | Retain |
| L43-E02 | O02 | 4 | O04 | easy → easy | Retain |
| L43-E03 | O03 | 4 | O04 | easy → medium | Retain |
| L43-E04 | O04 | 4 | O04 | easy → medium | Retain |
| L43-E05 | O05 | 5 | O05 | easy → easy | Retain |
| L43-E06 | O06 | 5 | O05 | medium → easy | Retain |
| L43-E07 | O01 | 4 | O04 | medium → medium | Retain |
| L43-E08 | O02 | 4 | O04 | medium → easy | Retain |
| L43-E09 | O03 | 3 | O03 | medium → easy | Retain |
| L43-E10 | O04 | 3 | O03 | medium → easy | Retain |
| L43-E11 | O05 | 4 | O01 | hard → easy | Adapt |
| L43-E12 | O06 | 4 | O02 | hard → easy | Adapt |
| L43-E13 | O01 | 5 | O05 | hard → medium | Adapt |
| L43-E14 | O02 | 5 | O06 | hard → medium | Adapt |
| L43-E15 | O03 | 4 | O04 | hard → medium | Retain |
| L46-E01 | O01 | 4 | O04 | easy → easy | Retain |
| L46-E02 | O02 | 4 | O04 | easy → easy | Retain |
| L46-E03 | O03 | 4 | O04 | easy → easy | Retain |
| L46-E04 | O04 | 4 | O04 | easy → easy | Retain |
| L46-E05 | O05 | 4 | O04 | easy → medium | Retain |
| L46-E06 | O06 | 2 | O02 | medium → medium | Retain |
| L46-E07 | O01 | 4 | O04 | medium → medium | Retain |
| L46-E08 | O02 | adjacent only | O04 | medium → easy | Adapt |
| L46-E09 | O03 | 5 | O05 | medium → medium | Retain |
| L46-E10 | O04 | 3 | O03 | medium → medium | Retain |
| L46-E11 | O05 | 4 | O01 | hard → medium | Adapt |
| L46-E12 | O06 | 4 | O03 | hard → medium | Adapt |
| L46-E13 | O01 | 4 | O06 | hard → hard | Adapt |
| L46-E14 | O02 | 2 | O02 | hard → medium | Adapt |
| L46-E15 | O03 | 4 | O04 | hard → medium | Retain |
| L47-E01 | O01 | 3 | O03 | easy → medium | Retain |
| L47-E02 | O02 | 2 | O02 | easy → medium | Retain |
| L47-E03 | O03 | 2 | O02 | easy → easy | Retain |
| L47-E04 | O04 | 2 | O02 | easy → easy | Retain |
| L47-E05 | O05 | 2 | O02 | easy → easy | Retain |
| L47-E06 | O06 | 1 | O01 | medium → easy | Retain |
| L47-E07 | O01 | 3 | O03 | medium → medium | Retain |
| L47-E08 | O02 | 4 | O04 | medium → medium | Adapt |
| L47-E09 | O03 | 1 | O01 | medium → easy | Retain |
| L47-E10 | O04 | 5 | O05 | medium → medium | Retain |
| L47-E11 | O05 | 2 | O02 | hard → easy | Retain |
| L47-E12 | O06 | 2 | O02 | hard → easy | Retain |
| L47-E13 | O01 | 2 | O02 | hard → easy | Retain |
| L47-E14 | O02 | 1 | O01 | hard → easy | Retain |
| L47-E15 | O03 | 3 | O06 | hard → hard | Adapt |

## Independent practice inventory and decisions

| Lesson | Existing production path | Gap and resolution |
| --- | --- | --- |
| L43 | Reading “À vous de jouer” (17 states and Hé bit cost); PDF p.6 Hello World encoding/decoding with worked example; InformationExplorer prediction for 8/9 states and zero bits; four recap questions | Retain guided example and workshop; adapt redundant E11–E14 to communication roles, format, exact decoding with leading zeros and security/error limits. Recap Q3 now asks to identify roles and justify format dependence, Q4 asks for reasoning. |
| L46 | “À vous de jouer” builds frequencies and rejects bad normalization; InformationExplorer counts, zero and empty sample; section 03 contrasting marginal probabilities and dependence; five recap questions | Adapt E11–E14 to alphabet vs sample size, empirical-vs-model probability, independence, strict positivity boundary. Clarify E08 ratio vs frequency. Recap Q3 requires n, N and empirical frequency; Q5 requires contrasting sources. |
| L47 | “À vous de jouer” computes cost and mean for d; InformationExplorer weighted contributions, compares c1/c2/d and flags ambiguity; section 03 collision and section 04 counterexample; five recap questions | Adapt E15 to a new distribution and code assignment to refute optimality; clarify uniform distribution in E08. Recap Q3 requires a collision; Q4 requires an admissible lower-cost code and a justified conclusion. |
| Shared | Existing Chapter 4 workbook and corrections listed at /fr/exercises/#chapter-04 and /en/exercises/#chapter-04 (catalogue identifies 700 bilingual exercises L43–L49; the two PDF files themselves were not retrieved in this session, so no per-page or question-count-by-objective claims). Current final mock v1 has relevant L43–L49 slots; #235 separately extends advanced exam. | Link the existing workbook and correction catalogue from each reading. Move the same 14 recap questions into unaided-first presentation with a separate native details correction; no new grading type, exercises, workbook or exam bank. Written solutions remain public self-review, not automatically graded and not protected assessment keys. |

The new adapted items have independently checked explanations: L43-E11 roles follow the transmission path; E12 format determines interpretation; E13 bytes 01000010 and 01000001 give BA (leading zeros preserved); E14 a convention alone is not integrity or secrecy. L46-E11 n=3 and N=7 including unobserved z in model; E12 zero observed frequency is compatible with iid p=1/2 (probability 1/16 of no x in four); E13 alternation has fair marginals but dependent transitions; E14 (1/2,1/2,0) sums to one but fails strict positivity. L46-E08 ratio 11/10 versus empirical frequency 11/30. L47-E08 uniform average (3+1+3)/3=7/3, difference −1/3; E15 both code sets prefix-free, costs 7/4 and 3/2, so only the first code's optimality is refuted by this comparison. Preserve option identifiers, answer keys, stable exercise IDs, and source coverage metadata. Replacing a prompt under its existing ID is versioned; old responses are never interpreted using new prompt text.

## Historical evidence

No change to grading, API, database schema, history or mastery aggregation. Existing server projection excludes answers, explanations and feedback. Stored attempts identify exercise ID and version; summarise selects historical prompt/feedback by version and counts only active-version evidence. record_attempt checks whether any prior attempt exists for a learner/exercise ID across all versions, so learners who previously attempted an item may practise v4 but cannot gain fresh first-attempt evidence from that ID. Even metadata-only changes are versioned, so older current-version evidence becomes archived; no carry-forward or retrospective reassignment. This is deliberately conservative and should be revisited under #165, not silently changed here. ObjectiveId is authored metadata, not a persisted per-objective mastery counter. A stale in-flight submission must follow existing version mismatch behavior.

## Validation

Connector read-back: all 45 stable exercise and correct option IDs, evidence policies and grading contracts unchanged; all three banks have 15 items and six objective IDs, nine targeted replacements plus two clarifications; no duplicates; both languages have matching notation and nonempty explanations/feedback. Recomputed new keys as above. Paired reading heading counts and math sequences checked before commit. Added focused tests for objective mappings, versioned grading/archive behavior and unaided recap disclosure. Full pnpm check and browser tests not executed locally: GitHub DNS resolution failed and pnpm is unavailable. No hosted browser or workbook PDF content verification. Require CI, review and dependency #234 before merge. #222 remains open for remaining lessons and actual learner calibration.
