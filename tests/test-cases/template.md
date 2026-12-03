# TC-DIV-001: Divide two numbers

## Requirement ID
FR-DIV-01, FR-DIV-02

## Module / Test type / Technique
Divide / Functional / Equivalence Partitioning + Boundary Value Analysis (positive, negative, decimal, zero divisor)

## Preconditions
- Page https://testsheepnz.github.io/BasicCalculator.html is open
- Build selector set to `<build>` (the case runs on Build 6 and Prototype)
- Integers only is unchecked

## Test data
| First number | Second number | Expected answer |
|---|---|---|
| 10 | 4 | 2.5 |
| -9 | 3 | -3 |
| 5 | 0 | Divide-by-zero error message |

## Test steps
1. Select the build in the Build selector
2. For each row: enter First number and Second number, select Divide, click Calculate
3. Record the Answer field (or the error message) for each row

## Expected result
Each row shows the expected answer in the Answer field.

## Status / Related bugs
Not Run / None
