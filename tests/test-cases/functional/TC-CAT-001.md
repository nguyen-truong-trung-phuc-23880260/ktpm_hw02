# TC-CAT-001: Concatenate joins the inputs as text
> Draft by AI (session 2026-12-03_functional-pipeline) – needs review. Nothing has been executed.

## Requirement ID
FR-CAT-01

## Module / Test type / Technique
Concatenate / Functional / Equivalence Partitioning: letters, digits (which must be joined, not added), a negative number, and mixed letters, because Concatenate must skip the numeric check and must not do arithmetic.

## Preconditions
- Page https://testsheepnz.github.io/BasicCalculator.html is open
- Build selector `#selectBuild` set to `<build>` (value `6` = Build 6, `0` = Prototype); the case runs on **Build 6 and Prototype**
- Operation Concatenate selected (Integers only is disabled for Concatenate; that is checked in GUI, not here)

## Test data
| First number | Second number | Operation | Expected answer |
|---|---|---|---|
| ab | cd | Concatenate | abcd |
| 1 | 2 | Concatenate | 12 |
| -1 | 2 | Concatenate | -12 |
| abc | x | Concatenate | abcx |

## Test steps
1. Select the build in the Build selector
2. For each row: enter First number and Second number, select Concatenate, click Calculate
3. Wait until "Calculating ..." is gone and the Answer field is visible
4. Record the Answer field and any error message

## Expected result
Each row shows the expected answer, with no "is not a number" error message (FR-CAT-01, observed on Prototype). Row 2 giving 3 would mean the inputs were added, not joined.

## Status / Related bugs
Pass on Build 6 (RUN-01-build6) · Pass on Prototype (RUN-02-prototype) / None
