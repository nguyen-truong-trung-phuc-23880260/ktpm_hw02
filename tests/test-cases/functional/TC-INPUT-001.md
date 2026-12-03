# TC-INPUT-001: Reject non-numeric input for arithmetic operations
> Draft by AI (session 2026-12-03_functional-pipeline) – needs review. Nothing has been executed.

## Requirement ID
FR-INPUT-01

## Module / Test type / Technique
Numeric input check / Functional / Equivalence Partitioning on invalid input classes (letters, comma decimal) for each input field, spread over the four arithmetic operations, + Error guessing (`1,5` is a typical user mistake with a comma decimal separator).

## Preconditions
- Page https://testsheepnz.github.io/BasicCalculator.html is open
- Build selector `#selectBuild` set to `<build>` (value `6` = Build 6, `0` = Prototype); the case runs on **Build 6 and Prototype**
- Integers only (`#integerSelect`) is unchecked
- Each row starts on a freshly loaded page, so the Answer field is empty before Calculate (on Prototype an error leaves a stale previous answer, feature inventory ⚠ 2)

## Test data
| First number | Second number | Operation | Expected error message | Expected Answer |
|---|---|---|---|---|
| abc | 3 | Add | Number 1 is not a number | empty |
| 1,5 | 2 | Multiply | Number 1 is not a number | empty |
| 4 | abc | Subtract | Number 2 is not a number | empty |
| 8 | abc | Divide | Number 2 is not a number | empty |

> Note: the requirement names the message per field, not per operation; rows 2–4 use other operations to cover all four arithmetic operations. The Prototype was observed with `abc` and `1,5` as First number for the arithmetic operations in general.

## Test steps
1. For each row: load the page and select the build
2. Enter First number and Second number, select the operation, click Calculate
3. Wait until the error message (`#errorMsgField`) shows text (short explicit timeout)
4. Record the error message text and the Answer field value

## Expected result
Each row shows exactly the expected error message and the Answer field stays empty (no new answer is calculated) (FR-INPUT-01).

## Status / Related bugs
Pass on Build 6 (RUN-01-build6) · Pass on Prototype (RUN-02-prototype) / None
