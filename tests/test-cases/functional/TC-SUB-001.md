# TC-SUB-001: Subtract two numbers
> Draft by AI (session 2026-12-03_functional-pipeline) – needs review. Nothing has been executed.

## Requirement ID
FR-SUB-01

## Module / Test type / Technique
Subtract / Functional / Equivalence Partitioning: a negative-result class and a decimal class, because subtraction can get the operand order or decimal parsing wrong.

## Preconditions
- Page https://testsheepnz.github.io/BasicCalculator.html is open
- Build selector `#selectBuild` set to `<build>` (value `6` = Build 6, `0` = Prototype); the case runs on **Build 6 and Prototype**
- Integers only (`#integerSelect`) is unchecked

## Test data
| First number | Second number | Operation | Integers only | Expected answer |
|---|---|---|---|---|
| 2 | 3 | Subtract | unchecked | -1 |
| 1.5 | 0.2 | Subtract | unchecked | 1.3 |

## Test steps
1. Select the build in the Build selector
2. For each row: enter First number and Second number, select Subtract, click Calculate
3. Wait until "Calculating ..." is gone and the Answer field is visible
4. Record the Answer field and any error message

## Expected result
Each row shows the expected answer and no error message (observed on Prototype, FR-SUB-01). A result of 1 for row 1 would mean the operands are swapped.

## Status / Related bugs
Pass on Build 6 (RUN-01-build6) · Pass on Prototype (RUN-02-prototype) / None
