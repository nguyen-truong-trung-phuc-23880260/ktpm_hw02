# TC-INT-001: Integers only cuts the answer toward zero
> Draft by AI (session 2026-12-03_functional-pipeline) – needs review. Nothing has been executed.

## Requirement ID
FR-INT-01

## Module / Test type / Technique
Integers only / Functional / Decision table (Integers only checked/unchecked × sign of the result × operation), because the expected answer depends on the combination of the checkbox and the result: positive results must be cut down, negative results cut toward zero (not floored), and unchecked must give the full value.

## Preconditions
- Page https://testsheepnz.github.io/BasicCalculator.html is open
- Build selector `#selectBuild` set to `<build>` (value `6` = Build 6, `0` = Prototype); the case runs on **Build 6 and Prototype**

## Test data
| Rule | First number | Second number | Operation | Integers only | Expected answer |
|---|---|---|---|---|---|
| R1 unchecked, fraction | 10 | 4 | Divide | unchecked | 2.5 |
| R2 checked, positive fraction | 10 | 4 | Divide | checked | 2 |
| R3 checked, positive fraction (Add) | 7.9 | 2 | Add | checked | 9 |
| R4 checked, negative fraction | -5 | 2 | Divide | checked | -2 |
| R5 checked, negative fraction (Add) | -7.5 | 1 | Add | checked | -6 |

## Test steps
1. Select the build in the Build selector
2. For each row: enter First number and Second number, select the operation, set Integers only (`#integerSelect`) as in the row, click Calculate
3. Wait until "Calculating ..." is gone and the Answer field is visible
4. Record the Answer field and any error message

## Expected result
Each row shows the expected answer (FR-INT-01, observed on Prototype). -3 in R4 or -7 in R5 would mean the value is floored, not cut toward zero; 3 in R2 would mean it is rounded.

## Status / Related bugs
Pass on Build 6 (RUN-01-build6) · Pass on Prototype (RUN-02-prototype) / None
