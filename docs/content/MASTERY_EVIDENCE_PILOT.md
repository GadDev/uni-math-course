# Mastery evidence dashboard pilot (#165 / #227)

Base: 6d06a2c61a1df5e10541027e6d341970561c2f95. Scope: first read-only integration, not closure of #165. #227 and #222 are closed in GitHub; #243, #244, #247 are merged; #248, #250, #252, #254, #255 are still open at inspection. Public diagnostic workshops and written rubrics are not authenticated graded activities. Do not treat closure of a tracker as proof of deployment or acceptance.

## Existing contracts audited

- `src/pages/[locale]/progress.astro`: private on-demand route, verified user, existing session lifecycle, saved resume, reading history, attempt statistics. No new query or browser store.
- `read_attempt_history()`: single owner-scoped RLS snapshot; `loadAttempts` rejects a foreign owner. `record_attempt` serializes learner/exercise across versions and computes first correct without reported hint atomically. Duplicate submission IDs replay the stored result. Browser roles cannot write grades. Hint flag is learner/browser-reported; outside assistance and prior viewing without a submitted answer are not observable.
- `lesson_completions`: explicitly reversible owner-scoped reading state, never evidence of understanding. Existing migrations, session and failed-save paths remain unchanged.
- `src/lib/exercises/grading.ts`: selected answer and labelled truth-table cells only. Existing public constructed traces and written self-review are session-only. Final mock rubrics are self-assessment, not automated proof grades. No general family metadata on attempt rows. Do not introduce a parallel storage engine or import private answer banks into client bundles.

## Evidence distinctions

| Signal | Current projection | What it does not mean |
| --- | --- | --- |
| Reading completed | confirmed completed lesson IDs | mastery |
| Practice attempted | distinct current-version exercise IDs | correctness |
| Success with assistance | correct current-version attempt with hint flag true | fresh independent success |
| Independent first-attempt success | distinct current-version ID with correct=true, hintUsed=false, independentEvidence=true | demonstrated mastery |
| Other success | correct current-version attempts without hint reported and without independent flag | proof of unaided performance |
| Self-assessed written reasoning | explicitly not saved / unknown | zero, failure, grade or mastery |
| Demonstrated mastery (pilot) | two different eligible families with first correct evidence at least 24 hours apart, no current open error in mapped tasks | whole lesson or course mastery |

The 24-hour minimum and two families are provisional product choices, not validated assessment thresholds. Repeated evidence within one session or one family does not qualify. Map only actual constructed-response truth-table items, with exact bank version; no selected-response guessing contributes to pilot demonstration. L03-O03 v3: E03/E12 same formula skeleton family; E17 distinct branching formula. L05-O02 v3: E02/E08 basic implication family; E14 conjunctive premise family; E19 conjunction of implications family. Reopened exact selected banks and checked objective IDs/types/prompts. All mapped families count prior lifetime attempts across versions as exposure, even wrong or aided. A later successful retry cannot create fresh evidence; a subsequent error suppresses demonstrated status until corrected, without adding evidence. Simultaneous competing first exposures and missing timestamp chronology cannot qualify. If a mapped item is withdrawn, changes version/type, or chronology cannot be established, the objective is unavailable, not failed. Only current-version evidence contributes to the active counts. Other 55 lessons/objectives remain unassessed by the new mastery pilot (not zero mastery). Pilot maps are source-reviewed, not independent review.

## UI and verification

FR/EN dashboard preserves existing resume, history, completion and statistics; labels the previous single-answer metric as independent first successes rather than complete mastery. New metrics distinguish attempt counts from distinct exercises. Offers a link to a never-attempted family where available; after a first success, shows the earliest confirmation time rather than inviting premature exposure. Fresh means first recorded family exposure, not proof of no outside assistance. No new data requests, writes, migration, grades, private solution serialization or persisted self-reports.

Added unit tests using actual archived bank files for version/family membership, spacing, hint/retry, archived exposure, unknown history, owner isolation, open mistake, and stale mapping. Added bilingual authenticated protocol-fixture browser tests for saved reading, real attempt API grading, idempotent retry, assistance, separate account, small screen and unsaved written status. Existing database/RLS, failed save and session lifecycle tests remain necessary. Local full checks and hosted invited-account tests unavailable; CI required before merge. No hosted database changes.

## Remaining integration

Merge and verify outstanding #227 pilots first. Design a versioned, owner-scoped activity record for public workshop/self-review results only if the product needs cross-device resume: use server-verified session, strict known activity IDs, minimal outcome and assistance metadata, no proof text, safe legacy unknowns, idempotent writes and explicit deletion/retention. Such records are self-reported/session outcomes, not fresh server-graded evidence. For expanded demonstrated mastery, adapt existing constructed exercises into server-graded independent variants with private answers, objective and family registry, prior exposure semantics, and audited migration if needed; do not treat public diagnostic answers as secure assessment. Verify authenticated production behavior with two invited accounts, failed persistence, repeat exposure, logout and return. #165 remains open.
