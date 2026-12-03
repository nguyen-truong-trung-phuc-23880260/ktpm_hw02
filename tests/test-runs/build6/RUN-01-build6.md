# RUN-01-build6: Run on Build 6

| Field | Value |
|---|---|
| Build | Build 6 (selected in the Build selector of https://testsheepnz.github.io/BasicCalculator.html) |
| Date(s) | 2026-12-03 – |
| Tester | <student name> – Functional: automated run by AI (session `2026-12-03_functional-pipeline`), results confirmed by the student at gate 3 |
| Environment | Chromium (bundled with Playwright 1.65.2), headless, Windows 10 Pro, viewport 1280×720 (Desktop Chrome); Playwright, 1 worker, 0 retries |
| Scope | Functional (8 TCs). Other areas: not run yet |
| Test cases in scope | 8 so far (functional) |

## Results

## Functional
Run: `node tests/test-scripts/run.js --build=both --area=functional`, 2026-12-03 ~16:35 (UTC+07), one run. Raw results: `results-build6-functional.json`, `playwright-report-build6-functional/`.

| TC ID | Actual result | Status | Result on the other build | Evidence | Bug ID |
|---|---|---|---|---|---|
| TC-ADD-001 | 2+3 → 5; 1.5+2.25 → 3.75; -5+3 → -2; no error | Pass | Pass | `TC-ADD-001_build6_pass.png` | – |
| TC-SUB-001 | 2−3 → -1; 1.5−0.2 → 1.3; no error | Pass | Pass | `TC-SUB-001_build6_pass.png` | – |
| TC-MUL-001 | 4×2.5 → 10; -3×4 → -12; no error | Pass | Pass | `TC-MUL-001_build6_pass.png` | – |
| TC-DIV-001 | 10÷4 → 2.5 (ok). 10÷0 → Answer `Infinity`, 0÷0 → `NaN`, -10÷0 → `-Infinity`; no error message in any zero row | Fail | Pass | `TC-DIV-001_build6_fail.png` (shows the -10÷0 row) | BUG-001 (Confirmed) |
| TC-INPUT-001 | All 4 rows show the expected "Number 1/2 is not a number" message; Answer stays empty | Pass | Pass | `TC-INPUT-001_build6_pass.png` | – |
| TC-CAT-001 | abcd; 12; -12; abcx; no "is not a number" message | Pass | Pass | `TC-CAT-001_build6_pass.png` | – |
| TC-INT-001 | R1 2.5; R2 2; R3 9; R4 -2; R5 -6; no error | Pass | Pass | `TC-INT-001_build6_pass.png` | – |
| TC-CLEAR-001 | S1 and S2: Answer and error emptied, Integers only unchecked, inputs and operation kept | Pass | Pass | `TC-CLEAR-001_build6_pass.png` | – |

**Status:** Pass · Fail · Blocked · Not Run

## Totals
Functional only (other areas not run yet).

| Planned | Executed | Pass | Fail | Blocked | Not Run |
|---|---|---|---|---|---|
| 8 | 8 | 7 | 1 | 0 | 0 |

## Not filed (cap)
- None (functional).

## Notes / deviations
- Functional: triage confirmed by the student at gate 3 (TC-DIV-001 = defect, one root cause; 7 others no issue). No script problems, no re-runs.
- Functional: after a zero division Build 6 unlocks the page and shows the answer; Prototype stays locked (usability, NFR-USA-03). Not a functional result.
