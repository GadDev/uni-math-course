# L55–L57 LZW independent practice alignment

29 November 2026. Refs #222 and #221. Base main 3e6ab54b4c04eb1ec66dff600f1aa9bc6a7d2510. Fourth Chapter 4 audit-first slice. Reconcile per-lesson records in content/releases.json with any intervening content PRs before merging. Author self-check only, not independent certification.

## Source and existing practice

Read supplied coding.pdf physical pp. 61–93 (33 pages), including the professor's encoding traces, decoder pending-entry reveals, special case, ANANAS task and cost comparison. Rendered and inspected pp. 80 and 93. Pages 62–68 teach dynamic dictionary construction and one-based integer codes, pp. 69–81 the pending notation, pp. 82–87 the missing-entry special case, pp. 88–89 ANANAS and p. 90 fixed-width cost; pp. 91–93 report the King James Bible example. Do not claim that report is a reproduced benchmark. With one-based indices and zero unused, 12 bits allow indices 1–4095; the PDF's 4096-entry remark assumes a different/full index capacity. Existing lesson already qualifies this. The shared alphabet and its order matter. No bit packing, saturation, resets or format-specific overhead in the classroom sandbox.

Re-read the six lesson objective lists, French readings, English recap and corresponding prompts, choices, explanations and feedback in the 18 active items. Inspected src/lib/lzw.ts, the workshop route and relevant LzwWorkshop.tsx rendering/validation paths, previous LZW_REVIEW and C04_AUDIT_FOLLOWUP_REVIEW, existing LZW tests. Preserve the existing lab: reversible exploration, guided answers for each emission/entry, seeded and custom practice, exam mode with hidden trace and final-result checking, manual dictionary comparison. No new engine, automatic proof/trace grading, database migration or questions. The workshop does not save mastery evidence. Current workbook catalogue does not cover these lessons; no misleading printable link.

| Lesson | Existing practice | Demonstrated gap and action |
| --- | --- | --- |
| L55 | BANANABANANA full trace, LALALALALA and ANANAS workshop presets, unary practice, guided and exam encoding | E04 asks for an insertion without specifying the existing code of AB; make the whole decision self-contained. E05 actually assesses final emission (O06), E06 includes full additions (O05). Replace the recap application previously repeating the professor's ANANAS result with ABAABABA, full trace and no fictitious last insertion. Retain the original ANANAS example in source/workshop. |
| L56 | BANANABANANA decoder table, pending notation, guided validation and exam mode | E05 formerly only used two initial indices, not an already learned multi-letter phrase. Use 1 2 1 3, with AA=5 and AB?=6. Recap uses a different stream 2 1 2 3, asks for all four columns and re-encoding. Q3 derives the first-letter rule from consecutive encoder phrases. |
| L57 | ABABABA trace, unary preset and advanced seeded cases, invalid code checks, short-message cost and reported Bible comparison | E03 previously repeated the exact worked source example; assess two successive missing entries with 2 3 4. E05 formerly suggested a round trip verifies initial conventions; it can only verify consistency under the specified shared dictionary. Use an explicitly permissive reconstruction of 1 1 1, which produces AAA but is not the greedy encoding of AAA. Clarify E06 assumes the emitted indices fit the fixed width. Written tasks instead use 1 3 4, 2 2 2 and cost per letter/strict savings, including the distinction from L53. |

## Objective and difficulty calibration

All 18 lesson objectives already have supporting recognition/prerequisite items. The full-trace production path is the workshop plus written recap, not recognition alone. Before and after 18/18 supporting objectives; this is not mastery. Only L55-E05 and E06 objective tags change (O05 to O06 and O06 to O05); other primary labels retained. Difficulty based on actual operations: easy = single lookup/decision or recall; medium = chained trace, compare two representations or calculate cost. Prior distribution 6 easy/6 medium/6 hard; revised 12 easy/6 medium/0 hard (10 changes). No quota for hard recognition items; complete trace construction and justification are assessed by self-review. All 18 generic hints become task-specific. Five prompts adapted/clarified; other questions and correct option IDs retained. All nine written questions strengthened without increasing count, closed corrections and self-assessment remain public. Five existing preset examples and all workshop modes retained. No runtime changes.

## Mathematical verification

Independent connector calculations checked 12 encoding/decoding round trips and equality of completed dictionary additions (including the four professor examples, unary case and new paper/graded tasks); two noncanonical streams and rejection of skipped index 4 checked. Key results:

| Input and alphabet | Codes / decoded result | Completed additions |
| --- | --- | --- |
| ABAABABA (AB) | 1 2 1 3 6 | AB=3, BA=4, AA=5, ABA=6 |
| 1 2 1 3 (AB) | ABAAB | AB=3, BA=4, AA=5; pending AB?=6 |
| 2 1 2 3 (AB) | BABBA | BA=3, AB=4, BB=5; pending BA?=6 |
| 2 3 4 (AB) | BBBBBB | BB=3, BBB=4; pending BBB?=5 |
| 1 3 4 (AB) | AAAAAA | AA=3, AAA=4; pending AAA?=5 |

Under the same initial AB table, the decoder implementation accepts 1 1 1 and 2 2 2 by looking up known codes; greedy encoding of AAA and BBB yields 1 3 and 2 3 respectively. This is a pedagogical extension, not an assertion from the source. Do not interpret successful decoding of arbitrary custom indices as proof of canonical LZW emission, nor an identical-code round trip alone as proof of agreement with an unknown original alphabet. Known-code reconstruction is intentionally permissive in the existing sandbox; no behavior change or universal validation claim.

All 18 original keys checked by reading the options and deriving the answer. Original single-letter emission and pending-entry conventions retained; 8×4=32 >24; 18×5=90 >80, 90/40=2.25, maximum 15 codes for strict improvement. Source-reported 6 vs 3.63 bits/character gives 39.5% relative reduction, not universal savings. LZW phrase coding does not violate the symbol-by-symbol entropy bound. All 18 IDs, correct option IDs, existing grading and evidence contracts retained; distinct localized choices and nonempty fields checked. Original v2/v1/v2 bank fingerprints verified; L55 v3, L56 v2, L57 v3 selected, readings incremented and French-source fingerprints renewed. Historical archives remain resolvable; current-version mastery excludes old attempts, no retroactive reassignment, same-ID retries are not new first-independent evidence under existing policy.

Existing LZW regression test updated for changed correct labels and additional cases. Independent connector checks are not full execution of repository tests. Local git ls-remote failed DNS; pnpm unavailable (Node 22.16.0 vs pinned version). Full pnpm check, browser/mobile/print, authenticated flow and hosted acceptance not run. No new workbook or exam questions; #235 separately covers the final exam. Require CI/review before merging. #222 stays open for other chapters.
