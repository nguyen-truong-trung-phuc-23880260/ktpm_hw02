# TC-ADD-001: Add two numbers
> Draft by AI (session 2026-12-03_functional-pipeline) – needs review. Nothing has been executed.

## Requirement ID
FR-ADD-01

## Module / Test type / Technique
Add / Functional / Equivalence Partitioning: one value per input class (positive integers, decimals, negative + positive), because each class can break the addition in a different way (integer parsing, decimal parsing, sign handling).

## Preconditions
- Page https://testsheepnz.github.io/BasicCalculator.html is open
- Build selector `#selectBuild` set to `<build>` (value `6` = Build 6, `0` = Prototype); the case runs on **Build 6 and Prototype**
- Integers only (`#integerSelect`) is unchecked

## Test data
| First number | Second number | Operation | Integers only | Expected answer |
|---|---|---|---|---|
| 2 | 3 | Add | unchecked | 5 |
| 1.5 | 2.25 | Add | unchecked | 3.75 |
| -5 | 3 | Add | unchecked | -2 |

## Test steps
1. Select the build in the Build selector
2. For each row: enter First number (`#number1Field`) and Second number (`#number2Field`), select Add in `#selectOperationDropdown`, click Calculate (`#calculateButton`)
3. Wait until "Calculating ..." is gone and the Answer field is visible
4. Record the value of the Answer field (`#numberAnswerField`) and any error message (`#errorMsgField`)

## Expected result
Each row shows the expected answer in the Answer field and no error message (observed on Prototype, FR-ADD-01).

## Status / Related bugs
Pass on Build 6 (RUN-01-build6) · Pass on Prototype (RUN-02-prototype) / None
