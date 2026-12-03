# BUG-nnn: <short, specific title – what fails, where>

> One bug per root cause. Project cap: ≤ 10 bug reports (CLAUDE.md §2a).

| Field | Value |
|---|---|
| Found in | Build 6 – https://testsheepnz.github.io/BasicCalculator.html (Build selector = 6) |
| Found in run | RUN-01-build6 |
| Related test case / requirement | TC-… / FR-… |
| Area | Functional / GUI / Usability / Security / Performance |
| Severity / Priority | High / P2 |
| Environment | Browser + version, OS, viewport |
| Reported | YYYY-MM-DD by <name> |
| Status | New *(→ Confirmed / Also on Prototype / Rejected)* |

## Preconditions
- Page open, Build selector set to 6
- …

## Steps to reproduce
1. Enter First number `…` and Second number `…`
2. Select operation `…` (Integers only: checked / unchecked)
3. Click Calculate

## Expected result
… *(source: requirement ID / Prototype behaviour / assumed expectation + basis)*

## Actual result
… *(observed values only)*

## Evidence
- `tests/test-runs/build6/evidence/<file>`

## Check on Prototype
Same steps with the Build selector set to Prototype. Shows whether the defect is specific to Build 6.

| Date | Run | Result on Prototype | Evidence | Status |
|---|---|---|---|---|
| YYYY-MM-DD | RUN-02-prototype | … | `tests/test-runs/prototype/evidence/…_prototype_….png` | Confirmed (Build 6 only) / Also on Prototype |
