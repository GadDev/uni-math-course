# L45 prefix-code diagnostic pilot (#227)

Base: 56a72efaf95e96e41aeb16e03b4a9ac7af408c84. Source: directly inspected coding.pdf physical pp.9–10 and 14–15. The source defines codes and unique decoding, and includes examples with ambiguous and non-prefix assignments. Prefix trees, new assignments and proof scaffolding are original teaching extensions, not attributed to the PDF. Prerequisite L44; further study L51. No source PDF redistribution.

- L45-DIAG-01: assign lengths 1,2,3,3 to x,y,z,w. Any legal leaf is accepted. A duplicate leaf, existing ancestor or existing descendant is rejected before advancing. The accepted tree is displayed with 0 left, 1 right. For these lengths any legal partial assignment extends to a full tree.
- L45-DIAG-02: x=0,y=10,z=100. Not prefix-free, not uniquely decodable, since z and yx both encode 100. Accept any distinct valid witness pair up to 12 symbols with equal complete encodings, in either order.
- L45-DIAG-03: x=1,y=10,z=100. Not prefix-free, yet uniquely decodable on finite messages: every 1 marks the start of a codeword; zeros up to the next 1 or known end identify the symbol. This is a general argument, not bounded enumeration.
- L45-DIAG-04: x=1,y=00,z=01. Prefix-free and uniquely decodable by greedy leaf parsing.

Reuse public encode and isPrefixFree; do not introduce a second arbitrary UD checker. The classification is limited to these authored cases. Proof criterion selection is followed by written self-review, not automatic grading of proofs. Malformed codeword, length and collision are distinct; successful entries alone alter the tree. First failing stage blocks subsequent steps, hints and failures mark a local assisted run, completion reveals a correction. No persisted mastery or changes to released readings, banks, solution privacy, no-JS and print reference. New component is a sibling of the existing decoder within the same React island, mounted only for L45 after hydration.

Unit tests exercise alternative constructions, both collision directions, duplicates and valid witnesses. Bilingual browser tests cover errors, retries, classification, mobile and print. Author mathematical self-check only; no independent/hosted certification. Full repository checks not yet run locally (pinned toolchain unavailable); CI required before merge. #227 remains open.
