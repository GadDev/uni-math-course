# Activity reliability investigation — issue #166

Status: source review complete; browser execution pending (2026-11-29).
Parent tracker: #160. This investigation does not close #166.

## Baseline and actual evidence

Default branch reviewed: `c96b11ccbf46231e92190a91c334035a2e103039`.
The 18 November signed-out audit described L29 retaining its static example until reload. The browser console, network waterfall, service-worker state, exact deployment and frequency were not captured. No cause is established.

| Sample | Source path | Initialization and observable state |
| --- | --- | --- |
| L29 | `content/lessons/L29/{fr,en}.mdx`, `src/components/GeometryLab.tsx` | `client:visible`; React mount effect changes ready; controls hidden until ready; static note remains. |
| L38 | `content/lessons/L38/{fr,en}.mdx`, `src/components/DerivativeExplorer.tsx` | `client:visible`; similar mount state; static note incorrectly conflates waiting/failure with disabled JavaScript. |
| LZW | `src/pages/[locale]/chapters/C04/lzw.astro`, `src/components/LzwWorkshop.tsx` | `client:load`; no-script notice; server-rendered controls do not establish that listeners are ready. |

The shared `src/layouts/Base.astro` registers `public/sw.js`. The latter has network-first public navigation and cache-first public assets. A stale asset, delayed intersection, failed import or runtime exception are hypotheses, not findings. PR #155 reported a separate development-preview hydration error and successful production interaction; it is not evidence of the L29 root cause.

## Reproduce on the local production-like test build

Use Node 24.19.0 and pnpm 11.25.0, then:

```sh
pnpm install --frozen-lockfile
pnpm exec playwright install chromium
pnpm check
ACTIVITY_DIAGNOSTICS=1 pnpm test:e2e tests/e2e/activity-reliability.spec.ts --workers=1 --retries=0
pnpm test:e2e
```

Use the existing Chrome executable override if necessary. The focused suite is opt-in because induced failure behavior is characterization, not a desired long-term contract. It uses signed-out public pages in the normal test build and blocks service workers to isolate request interception. No database account is needed. It discovers the component asset from the returned HTML and fails explicitly if the build no longer exposes the expected named module. It never blocks unrelated scripts deliberately.

The suite covers FR/EN for all three samples (normal initial load, reload, deliberately delayed component import, deliberately aborted component import followed by a clean reload) and a chapter-link/anchor/back/forward/reload journey for L29. In each normal/recovered state it exercises actual keyboard-driven interaction; it does not merely check that markup exists. Fault cases record the selected asset, interception count, failed request count, page errors, browser version, viewport and observations as JSON attachments. The delay is held until the intermediate state is inspected rather than relying on a sleep. The abort intentionally injects a failure: a matching symptom is not a reproduction of the spontaneous incident. No result is recorded as passing until the suite runs.

## Hosted and service-worker follow-up

Run signed out against the production deployment and, if available, the exact PR preview. Record the deployed commit or mark it unknown. Use DevTools with Preserve log and screenshots; redact cookies, credentials and learner data. Do not modify the deployed application.

| Scenario | Conditions | What to capture |
| --- | --- | --- |
| Baseline | Fresh profile, desktop Chrome, Firefox and Safari where available; FR/EN | Direct visit, scroll to each activity, keyboard operation, console and network errors. |
| Navigation | Chapter link, adjacent lesson link, direct section anchor, back/forward, reload | Whether activity is in viewport, number of controls, state before/after interaction, focus. |
| Slow | Cache disabled, a named throttling preset with recorded latency/bandwidth | Time from visibility (or load for LZW) to usable controls; whether it eventually succeeds. |
| Cache | Service worker allowed; fresh profile, repeated visit, installed offline pack and post-deployment revisit | Controller status, relevant cache names, component URL/status, offline versus online; compare with isolated run. |
| Failure | Block only the sampled component module in DevTools; then unblock and reload | Static material remains readable; controls hidden or inert; relevant error and whether recovery works. |
| Narrow/touch | 375 x 812 emulated, plus real phone if available | Visibility trigger, controls and keyboard/touch; label emulation honestly. |

For L29 preserve the slope challenge; for L38 verify the secant changes on both sides of zero; for LZW run the existing encoding, guided decoding, incorrect-answer feedback and completion tests in `tests/e2e/lzw.spec.ts`. The focused investigation exercises one interaction per sample, not the full mathematical flows.

## Evidence ledger

| Environment / test | Result |
| --- | --- |
| GitHub source inspection at pinned baseline | Completed; observations above. |
| Local checkout and required toolchain | Blocked: GitHub DNS resolution failed in the available runtime; Node 22.16.0, pnpm absent. |
| Focused Playwright run, full browser suite and pnpm check | Not executed in this environment. |
| Hosted normal and slow-network runs | Not executed. |
| Original incident | Not reproduced; frequency and root cause unknown. |

For each executed run record date/time, commit/deployment, browser/version, viewport, language, cache/worker status, navigation, network profile, expected/actual outcome, exact console or failed request, repeat count and trace/report reference. Separate natural failures from injected failures. A finite set of successful runs does not prove the original issue resolved.

## Decision gate for a later fix

1. Run the investigation and inspect traces. A repeatable natural failure must be attributed to the first failing request, lifecycle or runtime step before changing hydration.
2. If only the deliberately injected failures reproduce a similar symptom, retain uncertainty about the original incident and address the independently demonstrated loading-state/recovery weakness without claiming a root-cause fix.
3. A later PR must preserve readable examples, FR/EN, keyboard and focus, no duplicate listeners, slope challenge and LZW correction/completion. Add regression coverage that checks the corrected behavior, not the broken observation.
4. Keep #166 open until the acceptance criteria are met or the maintainer records bounded non-reproduction and explicitly accepts the remaining risk.

No application source, dependency, exercise contract, service-worker logic or CI configuration is changed by this investigation.
