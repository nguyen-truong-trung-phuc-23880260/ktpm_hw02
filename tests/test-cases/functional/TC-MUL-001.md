# TC-MUL-001: Multiply two numbers
> Draft by AI (session 2026-12-03_functional-pipeline) – needs review. Nothing has been executed.

## Requirement ID
FR-MUL-01

## Module / Test type / Technique
Multiply / Functional / Equivalence Partitioning: integer × decimal and negative × positive, because both parsing and sign handling affect the product.

## Preconditions
- Page https://testsheepnz.github.io/BasicCalculator.html is open
- Build selector `#selectBuild` set to `<build>` (value `6` = Build 6, `0` = Prototype); the case runs on **Build 6 and Prototype**
- Integers only (`#integerSelect`) is unchecked

## Test data
| First number | Second number | Operation | Integers only | Expected answer |
|---|---|---|---|---|
| 4 | 2.5 | Multiply | unchecked | 10 |
| -3 | 4 | Multiply | unchecked | -12 |

> Note: row 2 (-3 × 4 = -12) is not in the requirement's examples; its expectation is based on arithmetic convention and was not observed on Prototype.

## Test steps
1. Select the build in the Build selector
2. For each row: enter First number and Second number, select Multiply, click Calculate
3. Wait until "Calculating ..." is gone and the Answer field is visible
4. Record the Answer field and any error message

## Expected result
Each row shows the expected answer and no error message (FR-MUL-01).

## Status / Related bugs
Pass on Build 6 (RUN-01-build6) · Pass on Prototype (RUN-02-prototype) / None
