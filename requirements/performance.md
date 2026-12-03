# Requirements – Performance

> **Caps (CLAUDE.md §2a):** ≤ 4. This file has **1** (student decision: one requirement for performance).

| Field | Value |
|---|---|
| Area | Performance |
| Explored on | Prototype only, 2026-12-03, Chromium (Playwright headless), single browser |
| Explored by | AI-assisted (session: `2026-12-03_requirements-analysis`) |

## Observed behaviour
- The page script waits a **random 0–1000 ms** (`Math.random() * 1000`) before it shows the answer, on purpose.
- Measured on Prototype (Calculate click → Answer visible, including Playwright overhead): 258, 867, 1372 ms.
- Page load (`load` event): 619 ms (1 sample, not used as a requirement).

## Requirements / test conditions
Technique: timing measured in the browser inside the Playwright run; Prototype vs Build 6 comparison; no load testing (§9).

| ID | Requirement / test condition | Source | Priority / risk | Evidence |
|---|---|---|---|---|
| NFR-PERF-01 | After Calculate is clicked, the answer is visible within **1.5 s** (5 samples per build; built-in delay up to 1 s + 0.5 s margin), and Build 6 is not noticeably slower than Prototype | Student-defined – 1.5 s approved by the student on 2026-12-03 (page's own random delay up to 1 s + 0.5 s margin) | Low | session log timings (3 samples) |

## Considered, out of scope
- Page load time / Lighthouse score: depends mostly on GitHub Pages and the network, not on the build.

## Out of scope
- Load, stress and concurrent-user testing: forbidden on third-party hosting (§9).
