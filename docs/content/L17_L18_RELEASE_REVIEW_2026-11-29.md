# L17–L18 mathematical and bilingual release review

Date: 29 November 2026. Base: 7e72f9de27e04420b9f35d272d074caa078a5ddb. AI-assisted author self-check, not independent peer review or hosted acceptance. Refs #223 and #221.

## Source

Read supplied Logique_01.pdf physical pp. 71–89 and inspected rendered pp. 71 and 89. P. 71: ana, ben, cleo; math, prog; enrolments ana/math, ana/prog, ben/prog; Cartesian product and enrolment predicate. Pp. 72–81 evaluate the three formulas: every student has a course false (cleo), common course false, one student takes all courses true (ana). Pp. 82–84 select prog (ana/ben); pp. 85–89 define EXISTS/NOT EXISTS, correlate no-enrolment query (cleo), express universal as absence of counterexamples. SQL NULL/UNKNOWN, projection and ALL clarifications are project extensions, not extra source requirements.

Read full FR/EN lesson pairs and all 42 v2 items, options, explanations, hints and feedback. Recomputed reading examples including lia/max/noa (all rows covered, no common column), no-art versus no-enrolment, removal of noa's enrolment, empty Student domain, and all written exercises. The direct shared-witness implication holds even with empty domains. The converse does not.

## Key review

All 42 independently reasoned answer keys match v2 (E01–E21):
- L17: abaabaabcabcabcabcabb
- L18: aaaabaabcabcabcabcabc

L17: E01 six pairs; E02 max/bio listed; E03 each student then some course; E04 common course then all students; E05 neither column full; E06 all rows covered, no full column; E07 2 times 3; E08 bea/art listed; E09 universal on members; E10 common room not necessarily unique; E11 both rows covered; E12 each column lacks a student; E13 empty product; E14 (2,b) listed; E15 option c covers both; E16 option a shares q; E17 c lacks course; E18 true/false; E19 reuse common witness; E20 option b common x and missing y; E21 fixed course before student.

L18: E01 max/noa; E02 WHERE predicate; E03 classical AND/OR/NOT; E04 no rows; E05 max/noa lack art; E06 no counterexample; E07 ana/cy including 20; E08 row predicate; E09 AND/OR; E10 at least one row; E11 bo; E12 no unenrolled student; E13 b/c positive; E14 distinct active names; E15 true AND NOT false; E16 false/true on empty subquery; E17 bo/cy; E18 universal iff no counterexample in two-valued model; E19 b; E20 Bea/Cy; E21 vacuous truth, separate existence condition if required.

## Independent executable concept checks

Python 3 sqlite3, in-memory database. Enumerated all subsets of the Cartesian product for student count 0..3 and course count 0..2: 104 relations. Compared three SQL queries to Python all/any predicates; 312 comparisons passed. Also checked shared course implies each student has a course. Queries:

```sql
SELECT NOT EXISTS (SELECT 1 FROM Student s
 WHERE NOT EXISTS (SELECT 1 FROM Enrolled e WHERE e.student=s.id));
SELECT EXISTS (SELECT 1 FROM Course c
 WHERE NOT EXISTS (SELECT 1 FROM Student s
 WHERE NOT EXISTS (SELECT 1 FROM Enrolled e WHERE e.student=s.id AND e.course=c.id)));
SELECT EXISTS (SELECT 1 FROM Student s
 WHERE NOT EXISTS (SELECT 1 FROM Course c
 WHERE NOT EXISTS (SELECT 1 FROM Enrolled e WHERE e.student=s.id AND e.course=c.id)));
```

PDF dataset returned false/false/true, prog ana/ben, no-enrolment cleo. Distinct input rows (a,1,1), (a,1,2), (b,NULL,3) in T(name,active,id): projection gives a twice, DISTINCT once; NOT EXISTS of WHERE NOT(active=1) is true despite UNKNOWN; EXISTS(SELECT NULL) is true. These are concept checks, not application integration tests.

## Changes

L17 v3: E03/E04 define notation; E06 explicit witnesses/counterexamples; E10 corrects uniqueness implication; E15 repairs distractor feedback; E19 illustrates implication and failed converse. Reading v5 clarifies common versus unique witness and empty-domain cases.
L18 v3: E03/E06/E08 state two-valued scope; E04 row existence independent of column values; E05 not-in-art versus no-enrolment; E11 full correlated query; E14 projection versus DISTINCT; E18 UNKNOWN caveat. Reading v5 clarifies quantified ALL versus general logical universal, projection duplicates, NULL and source attribution.

Preserve all 42 IDs, option labels, answer keys, objectives, prerequisites, coverage pages and v1/v2 archives. No new exercises or grading/runtime changes. Checked original file fingerprints, localized mathematical notation (ignoring whitespace-only bank differences), exact reading math parity, answer uniqueness and nonempty bilingual fields. Renew bank and reading fingerprints and French source fingerprint. Local GitHub DNS failed; pnpm check, immutable-archive CI, browser/workshop and hosted tests not run locally. Require CI and review before merging. #229/#231 modify shared release metadata: reconcile after either lands and regenerate summaries. No independent certification or hosted readiness claimed.
