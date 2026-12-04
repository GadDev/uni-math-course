# Final examination readiness audit — 4 December 2026 (#164 / #221)

Base main 97d8086ad66f7a36b939843a6fb772d4858b70ee. Scope: final bank, blueprint and related preparation disclosures. Author self-check, not independent review or confirmation of university exam conditions. Existing FR-only final mock policy retained.

## Source boundary

Inspected supplied Logique_01.pdf (96 physical pages), Droites_01.pdf (87), Fonctions_01.pdf (19), coding.pdf (93), and Revision.pdf (37). In particular Revision pp.4–16 Boolean algebra, normal forms, quantified reasoning and translation; pp.17–18 set operations, comprehension and power set; pp.20–27 distance, lines, screen transforms and regression; pp.29–30 exponentials/logarithms; pp.32–36 unique decoding, Huffman, entropy and LZW. Revision p.2 says a calculator is useful for entropy/regression practice, not that calculators are allowed in the official exam. Droites pp.56–59 rasterisation and Bresenham (no tie rule specified in slide; explicit E tie in L33); pp.62–68 correlation, residuals and least squares; coding pp.11–13 positive probabilities and empirical frequencies, pp.33–60 questions, Kraft–McMillan, Gibbs, entropy bound and extensions, pp.61–93 LZW. Fonctions pp.1–19 definitions, derivatives, exp/log and growth. Registry L01–L57; no invented L58 scope. Source slides not committed. All new questions original.

Reopened v1/v2 banks, v2 review, C04 fixed paper, grading/response engine, API and UI, catalogue, offline manifest/docs and tests. v2 guarantees one advanced numerical and one advanced written task, and its bank contains all L50–L57. C04 dedicated paper already includes ten constructed problems, including encoding/decoding and next-free special case, and separately marked written rubrics. Existing online C04 reference (#242), study-mode distinction and dynamic offline manifest are present. Offline allowlist deliberately excludes exams, cheat sheet, standalone workshops, PDFs and APIs; existing tests exercise L50/L54/L55/L57 in both locales. Clarify exclusions, do not claim new offline functionality. Public catalogue and offline deployment requests were inaccessible from this environment; hosted checks remain necessary.

## Findings and correction

| Priority | Finding | Correction/status |
| --- | --- | --- |
| P0 | v2 has no directly tagged questions for ten lessons (L01,09,13,14,16,18,33,34,36,46). Some skills appear indirectly, e.g. bounded quantifiers in L11 and residuals in L35. Explicit Revision p.17 power set and comprehension not directly tested. | Add 10 original alternatives, plus two production tasks for Boolean algebra and normal forms (Revision pp.8–12), with source and marking rubrics. All 57 lesson IDs directly represented; not every objective or every lesson per paper. |
| P0 | A new bank version must preserve archived attempts. | v3 is immutable v2 plus a 12-item versioned delta. All 200 prior objects and v1 intact, exact IDs/slots/answers unchanged. New starts v3; archived v1/v2 reconstruct and grade with original contracts. |
| P1 | Current v2 paper can omit LZW or any one advanced skill; fixed C04 already complements it. | Retain two advanced slots and explicit bank-versus-paper distinction; link dedicated C04. Do not promise LZW on every final paper. |
| P1 | Catalogue eyebrow L43–L57 misleadingly describes full-course paper; final page metadata still says two hours. | Correct FR/EN coverage and 135-minute metadata; show 68-point split before starting. |
| P1 | Offline manager only lists some exclusions despite narrow manifest. | State exclusions explicitly in both languages; no change to caching. |
| P1 | No official duration, calculator, reference rules or weights confirmed from source PDFs. | Preserve explicit study approaches and disclaimer. |
| P2 | Unequal pool sizes mean first ten fresh papers avoid repeats, later slots exhaust at different times. | Disclose this before start; keep least-recent family/item selection. |

## Direct primary lesson coverage

Counts are direct primary lesson labels, not proof of objective completeness. v2 has 47/57 labels. v3 has 57/57. IDs omit FINAL- prefix. Prerequisite/secondary coverage is not counted as primary. Dedicated C04 and other chapter exams remain separate.

| Lesson | v2 items | v3 items | v3 direct question IDs |
| --- | ---: | ---: | --- |
| L01 | 0 | 1 | logique-1-11 |
| L02 | 3 | 3 | logique-1-07, logique-2-05, logique-2-06 |
| L03 | 7 | 7 | logique-1-01, logique-1-02, logique-1-03, logique-1-04, logique-1-05, logique-1-10, logique-2-07 |
| L04 | 1 | 2 | logique-1-08, logique-3-16 |
| L05 | 2 | 2 | logique-1-06, logique-2-04 |
| L06 | 2 | 2 | logique-2-02, logique-2-03 |
| L07 | 1 | 1 | logique-2-08 |
| L08 | 1 | 2 | logique-2-09, logique-3-17 |
| L09 | 0 | 1 | logique-3-11 |
| L10 | 2 | 2 | nombres-2-04, nombres-2-09 |
| L11 | 4 | 4 | logique-3-05, logique-3-06, logique-3-07, logique-3-08 |
| L12 | 3 | 3 | logique-3-01, logique-3-02, logique-3-04 |
| L13 | 0 | 1 | logique-3-12 |
| L14 | 0 | 1 | logique-3-13 |
| L15 | 1 | 1 | logique-1-09 |
| L16 | 0 | 1 | logique-3-14 |
| L17 | 2 | 2 | logique-3-03, logique-3-09 |
| L18 | 0 | 1 | logique-3-15 |
| L19 | 1 | 1 | logique-3-10 |
| L20 | 2 | 2 | logique-2-01, logique-2-10 |
| L21 | 1 | 1 | nombres-1-01 |
| L22 | 4 | 4 | nombres-1-06, nombres-2-01, nombres-2-02, nombres-3-08 |
| L23 | 6 | 6 | nombres-1-02, nombres-1-03, nombres-1-04, nombres-1-05, nombres-2-03, nombres-2-07 |
| L24 | 7 | 7 | nombres-2-05, nombres-2-06, nombres-2-10, nombres-3-01, nombres-3-02, nombres-3-03, nombres-3-06 |
| L25 | 3 | 3 | nombres-2-08, nombres-3-04, nombres-3-05 |
| L26 | 3 | 3 | nombres-1-07, nombres-1-08, nombres-3-07 |
| L27 | 2 | 2 | nombres-1-09, nombres-3-09 |
| L28 | 2 | 2 | droites-2-03, droites-2-04 |
| L29 | 8 | 8 | droites-1-02, droites-1-03, droites-1-04, droites-1-05, droites-1-07, droites-2-01, droites-2-08, droites-2-10 |
| L30 | 6 | 6 | droites-1-01, droites-1-06, droites-1-10, droites-2-02, droites-2-06, droites-2-09 |
| L31 | 1 | 1 | droites-2-05 |
| L32 | 3 | 3 | droites-1-08, droites-1-09, droites-2-07 |
| L33 | 0 | 1 | droites-2-11 |
| L34 | 0 | 1 | droites-2-12 |
| L35 | 10 | 10 | droites-3-01, droites-3-02, droites-3-03, droites-3-04, droites-3-05, droites-3-06, droites-3-07, droites-3-08, droites-3-09, droites-3-10 |
| L36 | 0 | 1 | droites-2-13 |
| L37 | 6 | 6 | fonctions-1-01, fonctions-1-02, fonctions-1-03, fonctions-1-04, fonctions-1-05, fonctions-1-06 |
| L38 | 5 | 5 | fonctions-1-09, fonctions-1-10, fonctions-3-02, fonctions-3-03, fonctions-3-09 |
| L39 | 13 | 13 | fonctions-1-08, fonctions-2-01, fonctions-2-02, fonctions-2-03, fonctions-2-04, fonctions-2-05, fonctions-2-08, fonctions-2-09, fonctions-3-01, fonctions-3-04, fonctions-3-05, fonctions-3-08, fonctions-3-10 |
| L40 | 6 | 6 | fonctions-2-07, croissance-1-01, croissance-1-02, croissance-1-03, croissance-1-05, croissance-1-09 |
| L41 | 12 | 12 | fonctions-1-07, fonctions-2-06, fonctions-2-10, fonctions-3-06, fonctions-3-07, croissance-1-10, croissance-2-01, croissance-2-02, croissance-2-03, croissance-2-06, croissance-2-08, croissance-2-09 |
| L42 | 18 | 18 | croissance-1-04, croissance-1-06, croissance-1-07, croissance-1-08, croissance-2-04, croissance-2-05, croissance-2-07, croissance-2-10, croissance-3-01, croissance-3-02, croissance-3-03, croissance-3-04, croissance-3-05, croissance-3-06, croissance-3-07, croissance-3-08, croissance-3-09, croissance-3-10 |
| L43 | 2 | 2 | nombres-1-10, nombres-3-10 |
| L44 | 1 | 1 | information-2-04 |
| L45 | 4 | 4 | information-2-01, information-2-02, information-2-03, information-2-05 |
| L46 | 0 | 1 | information-2-11 |
| L47 | 3 | 3 | information-2-06, information-2-07, information-2-10 |
| L48 | 10 | 10 | information-1-01, information-1-02, information-1-03, information-1-04, information-1-05, information-1-06, information-1-07, information-1-08, information-1-09, information-1-10 |
| L49 | 12 | 12 | information-2-08, information-2-09, information-3-01, information-3-02, information-3-03, information-3-04, information-3-05, information-3-06, information-3-07, information-3-08, information-3-09, information-3-10 |
| L50 | 2 | 2 | information-4-01, information-5-01 |
| L51 | 3 | 3 | information-4-02, information-4-03, information-5-02 |
| L52 | 2 | 2 | information-4-04, information-5-03 |
| L53 | 2 | 2 | information-4-05, information-5-04 |
| L54 | 4 | 4 | information-4-06, information-4-07, information-5-05, information-5-06 |
| L55 | 2 | 2 | information-4-08, information-5-07 |
| L56 | 2 | 2 | information-4-09, information-5-08 |
| L57 | 3 | 3 | information-4-10, information-5-09, information-5-10 |

## Version and workload

20 questions, 135 minutes (122 estimated work +13 review), 68 points (30 automatic,38 manual), 7 numeric / 5 choice / 8 written per paper unchanged. v3 has 212 items: 71 numeric, 51 choice, 90 written. Every slot retains at least ten unique families; new alternatives in logique-1, logique-3, droites-2, information-2 preserve type, time, marks and difficulty contracts. First ten fresh papers can avoid all repeated IDs with complete history; subsequent papers can have repeats in exhausted slots while other slots still have unseen items. Current history cap increased to 212. No source material or private answer data added to public bundles, no DB changes. Scores are session-local and manual scores remain self-assessed.

## Verification and residual risks

Checked in-memory bank length, distinct item/family IDs, all 57 primary lesson labels, and new rubric totals during generation. Independently recomputed the new finite examples with Python (set enumeration and De Morgan, eight subsets, Boolean identities, relation model, four midpoint decisions/pixels, residual losses, predictions and exact probability fractions); assertions passed. Rendered and inspected Revision p.17 and Droites p.59 to confirm notation and the unspecified source tie case. Added unit assertions for versioned archive, selection and grade invariants, old-history prioritisation and independent computations on sets, normal form, Bresenham, residuals and probabilities. Added browser assertions for new scope, version and legacy flow; existing full paper submission/reload/timeout/marking tests updated. Git remote DNS failed locally, Node v22.16 instead of required v24.19, pnpm absent; full pnpm check / pnpm test:e2e not executed here. CI and hosted invited-account journey required before claiming acceptance; no simulated real student score. Actual offline device behavior and official rules remain unconfirmed. This focused PR does not close #164 automatically or replace #224–#226 workbooks. A comprehensive independent mathematical review of all 212 prompts and a measured student trial remain outstanding.
