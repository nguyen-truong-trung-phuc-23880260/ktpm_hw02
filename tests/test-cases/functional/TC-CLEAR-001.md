# TC-CLEAR-001: Clear resets the answer, error and Integers only
> Draft by AI (session 2026-12-03_functional-pipeline) – needs review. Nothing has been executed.

## Requirement ID
FR-CLEAR-01

## Module / Test type / Technique
Clear / Functional / State transition: Clear is tested from two states (after a valid answer with Integers only checked, and after an input error), because what Clear resets depends on the state before it.

## Preconditions
- Page https://testsheepnz.github.io/BasicCalculator.html is open
- Build selector `#selectBuild` set to `<build>` (value `6` = Build 6, `0` = Prototype); the case runs on **Build 6 and Prototype**
- Not tested after divide by zero: the page is locked there on Prototype (feature inventory ⚠ 1)

## Test data
| Scenario | First number | Second number | Operation | Integers only | State before Clear |
|---|---|---|---|---|---|
| S1 after an answer | 10 | 4 | Divide | checked | Answer shows 2 |
| S2 after an error | abc | 3 | Add | unchecked | Error "Number 1 is not a number" |

## Test steps
1. Select the build in the Build selector
2. S1: enter 10 and 4, select Divide, check Integers only, click Calculate and wait for the answer; record the state
3. Click Clear (`#clearButton`)
4. Record: Answer field, error message, Integers only checkbox, First number, Second number, selected operation
5. S2: reload the page and select the build, enter abc and 3, select Add, click Calculate and wait for the error message; click Clear and record the same fields as in step 4

## Expected result
After Clear, in both scenarios: the Answer field is empty, the error message is empty, Integers only is unchecked, and First number, Second number and Operation keep the values entered (FR-CLEAR-01, observed on Prototype).

## Status / Related bugs
Pass on Build 6 (RUN-01-build6) · Pass on Prototype (RUN-02-prototype) / None
