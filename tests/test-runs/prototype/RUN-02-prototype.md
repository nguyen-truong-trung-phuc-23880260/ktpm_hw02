# RUN-02-prototype: Run on Prototype (reference)

| Field | Value |
|---|---|
| Build | Prototype (selected in the Build selector of https://testsheepnz.github.io/BasicCalculator.html) |
| Date(s) | 2026-12-03 – |
| Tester | <student name> – Functional: automated run by AI (session `2026-12-03_functional-pipeline`), results confirmed by the student at gate 3 |
| Environment | Chromium (bundled with Playwright 1.65.2), headless, Windows 10 Pro, viewport 1280×720 (Desktop Chrome); Playwright, 1 worker, 0 retries |
| Scope | Functional (8 TCs). Other areas: not run yet |
| Test cases in scope | 8 so far (functional) |

## Results

## Functional
Run: `node tests/test-scripts/run.js --build=both --area=functional`, 2026-12-03 ~16:35 (UTC+07), one run. Raw results: `results-prototype-functional.json`, `playwright-report-prototype-functional/`.

| TC ID | Actual result | Status | Result on the other build | Evidence | Bug ID |
|---|---|---|---|---|---|
| TC-ADD-001 | 2+3 → 5; 1.5+2.25 → 3.75; -5+3 → -2; no error | Pass | Pass | `TC-ADD-001_prototype_pass.png` | – |
| TC-SUB-001 | 2−3 → -1; 1.5−0.2 → 1.3; no error | Pass | Pass | `TC-SUB-001_prototype_pass.png` | – |
| TC-MUL-001 | 4×2.5 → 10; -3×4 → -12; no error | Pass | Pass | `TC-MUL-001_prototype_pass.png` | – |
| TC-DIV-001 | 10÷4 → 2.5; 10÷0, 0÷0, -10÷0 → "Divide by zero error!", no numeric answer | Pass | Fail | `TC-DIV-001_prototype_pass.png` | – |
| TC-INPUT-001 | All 4 rows show the expected "Number 1/2 is not a number" message; Answer stays empty | Pass | Pass | `TC-INPUT-001_prototype_pass.png` | – |
| TC-CAT-001 | abcd; 12; -12; abcx; no "is not a number" message | Pass | Pass | `TC-CAT-001_prototype_pass.png` | – |
| TC-INT-001 | R1 2.5; R2 2; R3 9; R4 -2; R5 -6; no error | Pass | Pass | `TC-INT-001_prototype_pass.png` | – |
| TC-CLEAR-001 | S1 and S2: Answer and error emptied, Integers only unchecked, inputs and operation kept | Pass | Pass | `TC-CLEAR-001_prototype_pass.png` | – |

**Status:** Pass · Fail · Blocked · Not Run

## Totals
Functional only (other areas not run yet).

| Planned | Executed | Pass | Fail | Blocked | Not Run |
|---|---|---|---|---|---|
| 8 | 8 | 8 | 0 | 0 | 0 |

## Not filed (cap)
- None (functional).

## Notes / deviations
- Functional: reference run; all 8 cases pass, so the expectations hold on the oracle build. Confirmed by the student at gate 3.
- Functional: each divide-by-zero row ran on a freshly loaded page because Prototype stays locked after the error (feature inventory ⚠ 1, NFR-USA-03).
