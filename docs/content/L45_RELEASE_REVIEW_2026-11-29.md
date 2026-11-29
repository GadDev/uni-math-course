# L45 release review — 29 November 2026

Base: 7e72f9de27e04420b9f35d272d074caa078a5ddb. AI-assisted author mathematical and bilingual self-check, not independent review or hosted acceptance. Scope: L45 only; remaining eight exceptions under issue #223 remain unchanged.

## Source and review

Read the complete paired L45 readings and all 15 v2 items, including their French and English options, hints and feedback. Source: supplied coding.pdf physical pp. 9–10 and 14–15 (substitution collisions and definition of unique decodability; c1/c2 average-length examples). The reading correctly distinguishes a collision on finite messages from a general proof, preserves the source discrepancy for c1, and states the nonempty/distinct-codeword conditions for prefix-free decoding. The code c2 needs the next 0 or known message end. No reading changes.

## Independent answer check

For the three distinct nonempty binary codewords in each prompt, compare every ordered pair for a proper prefix, and iterate residual suffix sets (Sardinas–Patterson): start with all nonempty suffixes left by removing one distinct codeword from another; repeatedly remove each codeword from a residual or a residual from a codeword when possible. An empty suffix means ambiguity; an empty set or repeated set without empty suffix means unique decodability. The procedure terminates for these finite sets. Executed on all fifteen prompts in both languages; verified all answer keys match the requested property. A direct argument independently covers every case: prefix codes decode greedily; 0/01/011 and 1/10/100 split at their sole leading marker; 0/00/1 has y=xx after encoding, 001/01/0 has x=zy after encoding, 0/1/10 has z=yx after encoding, and 1/11/0 has y=xx after encoding.

| ID | Codewords (x/y/z) | Prefix-free | Unique | Answer ID |
| --- | --- | --- | --- | --- |
| L45-E01 | 0/01/011 | no | yes | a |
| L45-E02 | 1/10/100 | no | yes | c |
| L45-E03 | 0/10/11 | yes | yes | b |
| L45-E04 | 00/01/1 | yes | yes | a |
| L45-E05 | 0/00/1 | no | no | c |
| L45-E06 | 10/0/11 | yes | yes | b |
| L45-E07 | 001/01/0 | no | no | a |
| L45-E08 | 0/1/10 | no | no | c |
| L45-E09 | 1/11/0 | no | no | b |
| L45-E10 | 00/101/11 | yes | yes | a |
| L45-E11 | 0/01/011 | no | yes | c |
| L45-E12 | 1/10/100 | no | yes | b |
| L45-E13 | 0/10/11 | yes | yes | a |
| L45-E14 | 00/01/1 | yes | yes | c |
| L45-E15 | 0/00/1 | no | no | b |

## Correction

Version 3 keeps all 15 stable IDs, objectives, correct options and source pages. E01/E05/E07/E09/E12 now explicitly name the violating prefix and separately explain unique decodability or its failure. Hints distinguish pairwise prefix comparisons from proving or refuting unique decodability. All options retain bilingual feedback. The answer keys are unchanged. The existing bank tests recognition, not independent proof production; objective mapping and reuse of existing written tasks are follow-up scope in #222, not evidence of mastery. No new question IDs, dependencies or grading types.

## Release and verification

Keep v1/v2 archives. Select v3 with SHA-256 of its complete bytes; retain unchanged reading fingerprints and French translation source fingerprint. Renew the evidence and generated release-status summaries. In this environment the repository could not be cloned (DNS unavailable); the suffix-set and key checks ran in the connector script, but pnpm check, immutable-archive CI, browser tests and hosted acceptance have not been executed. Require CI and reviewer verification before merge.
