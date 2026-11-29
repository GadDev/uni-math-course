# L09–L11 mathematical and bilingual release review

Date: 29 November 2026. Base main: 7e72f9de27e04420b9f35d272d074caa078a5ddb. AI-assisted author self-check, not independent peer review or hosted acceptance. Refs #223 and #221. Scope: three lesson pairs and 63 active items; other release exceptions are outside this slice.

## Source and readings

Reopened the supplied Logique_01.pdf, physical pp. 37–48 and 57. Pages 37–40 introduce naive collections and Russell's contradiction, then restrict formation; pages 41–43 give the number-family chain, empty set and enumeration; p. 57 gives the quantified inclusion definition. Pages 44–48 introduce predicates and quantifiers. The p. 48 statement about a person strictly older than every human is false if that person belongs to the domain: choose y=x. Both current L11 readings already flag this error. The existing lesson extensions (examples, bounded comprehension argument, empty-domain semantics, workshops and independent written practice) are original project work. No lecturer text or PDFs committed.

Read the full current FR/EN L09–L11 readings; all three paired mathematical-string sequences matched. Recomputed lesson examples: L09 contradictory truth values and restricted comprehension R not in X; L10 number-family classification, nested membership and empty-set inclusion; L11 finite predicate truth vectors, empty-domain cases, witness/domain checks, and quantifier order (y=x+1 works over the reals; a fixed y fails at x=y). Reading files unchanged; retain their verified fingerprints. This is a reading and bank review, not a runtime workshop inspection.

## Bank review

Read all 21 items per lesson, including option labels, feedback, hints and explanations in both languages. The following answer keys were derived by inspecting each prompt and its alternatives and compared with the stored keys (all 63 matched). Each sequence is ordered E01–E21.

| Lesson | v2 keys | Result |
| --- | --- | --- |
| L09 | aaaadaabcabcabcabcabc | 21/21 |
| L10 | aaacacbacbacbacbcabcb | 21/21 |
| L11 | abbbbbaaabcababcabcbc | 21/21 |

### L09 independent reasoning

E01–E03: informal collection, unrestricted formation, membership condition. E04: substitute E, obtaining the opposite. E05–E06: number sets, enumeration and bounded filters are admitted; unrestricted Russell formation is not. E07: two distinct objects. E08–E12: unrestricted comprehension fails; criterion is non-self-membership, reverse case forces membership, bounded comprehension selects from N or X. E13–E14: a is listed and z is not; a property alone is not a set-formation axiom. E15–E16: neither Boolean value satisfies v=not v; both cases are excluded. E17: R=X for the two listed elements, but R is not itself in X. E18: only 4 passes the square test. E19–E20: unrestricted formation yields the inconsistent biconditional; no Boolean fixed point. E21: B is a subset of X by construction.

### L10 independent reasoning

E01–E06: verify N subset Z subset Q subset R; equality ignores order; empty inclusion is vacuous; singleton membership differs from inclusion; inclusion is universal implication; 4 is missing. E07–E09: -4 is an integer, duplicate 8 adds no element, empty cardinality is zero. E10–E12: 5 is directly listed, inclusion allows equality, 8 refutes inclusion. E13–E15: 7/2 is a nonintegral rational, three distinct elements, empty subset always. E16–E18: singleton 1 is directly listed; equal sets satisfy both inclusions; singleton of the empty set is a subset but not a member of A. E19–E21: zero is natural by course convention, rational numbers are real, all three membership/subset claims hold for the given nested set, and 6 refutes B subset A. Use course numerical convention, not a set-theoretic encoding of numbers.

### L11 independent reasoning

E01–E02: free variable versus closed formula; 1>2 false. E03–E04: 3 refutes strict inequality, 2 witnesses square 4. E05–E06: 1 refutes the real universal, [10,infinity[ passes, Wiltz/Esch pass and Arlon fails. E07–E09: open predicate, (-3)^2=9, all even. E10–E12: only listed 5 exceeds 4; naturals nonnegative; both named cities capitals. E13–E15: (1,1) even and (1,2) odd; -2 passes and 0 fails; 3 refutes x<3. E16–E17: only 6 solves x/3=2, and +/-2 fail the strict square test in the larger domain. E18: all three named cities are EU-country capitals; clarify hypothetical counterexample criterion rather than imply a real counterexample exists. E19–E21: adding 3 introduces an odd number; two square-9 witnesses; mixed domain gives existential true and universal false (empty domain does not).

## v3 targeted changes

- L09-E02/E16/E17: distinguish the existence assumption, two-case proof and explicit bounded-comprehension argument.
- L10-E04/E18: explain direct membership and subset tests separately, including a set that is both an element and a subset.
- L11-E04/E18/E21: check the witness against the domain and predicate; clarify the hypothetical refutation test for a true universal; explicitly rule out the empty-domain distractor.

Preserve all question IDs, options and correct-answer IDs, objective IDs, prerequisites, counts and historical v1/v2 files. No new exercise or grading type. Refresh reference basis, select new bank versions, renew evidence and SHA-256 fingerprints, and synchronize generated status summaries. Rechecked localized math strings, nonempty bilingual fields, and unique keyed options through connector script. This is not an independent review. Local git access failed with DNS resolution for github.com; pnpm check, archive CI, browser and authenticated acceptance are unrun locally. Require CI and reviewer verification before merge. Related PR #229 also changes release registry and generated summaries, so rebase/reconcile those records after either PR merges; never overwrite the other review.
