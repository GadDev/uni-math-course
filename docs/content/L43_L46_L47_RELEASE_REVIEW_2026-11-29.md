# L43, L46 and L47 mathematical and bilingual release review

Date: 29 November 2026. Base: df89a42820de0979e7e7962188b8ae8289ab489b. AI-assisted author self-check, not independent peer review or hosted acceptance. Refs #223 and #221.

## Source review

Reopened supplied coding.pdf, physical pp. 2–16, extracted text and inspected the rendered p. 14 example. L43 pp. 2–6: Mars transmission motivation, sender/channel/receiver, separate format/security/error/energy concerns, Shannon's 1948 motivation, source and target alphabet, Hello World encoding and recovery with no prescribed encoding. Fixed-length counting and UTF-8 are project extensions. L46 pp. 11,13: strictly positive probabilities summing to one, symbol-level model and frequency estimation (text; two-pass video estimation, no specific algorithm given). L47 pp. 11–16: weighted length, comparison and goal of minimization. Page 10 requires unique decoding, but the c1 code on pp. 14–15 violates it: c1(x)=001=c1(zy). The project explicitly flags this inconsistency rather than silently changing the source. With p=(1/2,1/4,1/4), L(c1)=9/4, L(c2)=7/4. c2 is uniquely decodable by locating each leading 0, not prefix-free. The project extension d=(0,10,11) is prefix-free with L(d)=3/2, refuting c2's optimality. The comparison alone is not proof of global optimality.

Read all six current readings, 45 active prompts, their French/English alternatives, explanations, hints and per-option feedback. Recomputed written examples: fixed 3/4/5-bit capacity at 8/9/17 states, counts at length zero, Hello World 11 bytes/88 bits; precomposed Hé 3 bytes/24 bits; xxxxyyyxxz counts 6/3/1; adding x yields 7/11,3/11,1/11; strict positivity versus general distributions, empty sample undefined, frequency versus probability and dependence; source weighted lengths and observed costs 9/7/6 bits for counts 2/1/1. Distinguish expected from actual count and code length; independence not needed for linearity of expectation.

## Exact answer verification

Executed a connector script with exact small-integer rational arithmetic, power/count calculations, prefix comparisons and explicit concatenation lengths. All keys match in both languages; numeric answers below are ordered E01–E15. “yes” denotes the corresponding Oui/Yes option. Checked all original SHA-256 fingerprints against the pinned registry before writing, and checked nonempty localized fields, paired mathematical strings and distinct option labels on all revised items.

| Lesson | Independently calculated answers | Keys |
| --- | --- | --- |
| L43 | 4; 8; 4; 6; 144; 7; 511; 1024; 10; 24; 2; 4; 96; 5; 127 | bacbacbacbacbac |
| L46 | 4/9; 1/3; 4/15; 11/18; 5/7; yes; 11/28; 11/10; 10/33; 26; 2/9; 7/12; 11/15; yes; 9/22 | bacbacbacbacbac |
| L47 | 3/2; 15; 5/6; 2/3; 5/9; 7; 2; -1/3; 2,3,3; yes; 1/2; 1/3; 1/4; 7; 2 | cbacbacbacbacba |

## Changes and limits

- L43: restored the source's Shannon motivation and clarified UTF-8 sequence decoding. Improved capacity, minimum-length, byte conversion, empty-word and concatenation distractors and hints.
- L46: clarified the course's strictly positive probability convention versus general probability models, and marginal-probability assumption for expected counts. Corrected mixed-language Yes/Oui feedback, and improved distractors for wrong denominator, complement, missing probability, update, ratio versus frequency and normalization.
- L47: moved the definition of d ahead of its first use, clarified weighted versus unweighted mean, explicitly attributed the source contradiction to the project mathematical check, and improved distractors, hints, signed difference, explicit concatenation and units.

All 45 questions retained, stable exercise IDs and correct option IDs unchanged; old banks and attempts retained. All 90 incorrect alternatives now have individually reasoned explanations, and all 45 hints are task-specific. Paired reading versions increment (L43 v3, L46/L47 v4), immutable banks v3 selected. No new questions, dependency or grading engine.

Residual pedagogical scope: existing objective IDs are cyclically assigned and do not always align with actual prompt skill; the banks predominantly test calculations (L43 lacks bank-specific sender/channel/receiver and format/security questions; L46 has few model-assumption checks; L47 lacks a direct optimality reasoning question). Public readings already teach these concepts. Preserve the existing objective metadata in this correction PR, to avoid silently changing mastery semantics; #222 should audit objective mapping, difficulty calibration and existing independent practice before selective adaptation. The self-check is for mathematical correctness and translation, not certification of full objective assessment coverage or mastery. Full pnpm check, immutable archive CI, browser/workshop and hosted authentication checks not executed locally. Require CI and reviewer verification before merging. Other open mathematical review PRs may share registry and generated summaries; reconcile after any intervening merge.
