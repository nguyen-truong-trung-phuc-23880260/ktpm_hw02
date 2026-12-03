# TC-DIV-001: Divide two numbers, including divide by zero
> Draft by AI (session 2026-12-03_functional-pipeline) – needs review. Nothing has been executed.

## Requirement ID
FR-DIV-01, FR-DIV-02

## Module / Test type / Technique
Divide / Functional / Equivalence Partitioning + Boundary Value Analysis on the divisor: a valid non-zero divisor, and the boundary value 0 with a positive, zero and negative dividend. Zero is the classic boundary for division, so BVA fits.

## Preconditions
- Page https://testsheepnz.github.io/BasicCalculator.html is open
- Build selector `#selectBuild` set to `<build>` (value `6` = Build 6, `0` = Prototype); the case runs on **Build 6 and Prototype**
- Integers only (`#integerSelect`) is unchecked
- **Each divide-by-zero row starts on a freshly loaded page** (reload, select the build again): on Prototype the page stays locked after the error (feature inventory, ⚠ 1), so later rows could not run otherwise

## Test data
| First number | Second number | Operation | Integers only | Expected result |
|---|---|---|---|---|
| 10 | 4 | Divide | unchecked | Answer 2.5 |
| 10 | 0 | Divide | unchecked | "Divide by zero error!", no numeric answer |
| 0 | 0 | Divide | unchecked | "Divide by zero error!", no numeric answer |
| -10 | 0 | Divide | unchecked | "Divide by zero error!", no numeric answer |

## Test steps
1. Load the page and select the build in the Build selector
2. Row 1: enter 10 and 4, select Divide, click Calculate, wait for the answer, record the Answer field and error message
3. Rows 2–4: reload the page and select the build, enter the numbers, select Divide, click Calculate
4. Wait until the error message (`#errorMsgField`) shows text or the Answer field is visible (short explicit timeout)
5. Record the error message text and the Answer field value

## Expected result
- Row 1: Answer 2.5, no error message (FR-DIV-01).
- Rows 2–4: the error message reads "Divide by zero error!" and the Answer field shows no numeric value such as `Infinity` or `NaN` (FR-DIV-02, observed on Prototype).

> Note: the page lock after the error (Calculate/Clear stay disabled) is not checked here; it belongs to usability (NFR-USA-03).

## Status / Related bugs
Fail on Build 6 (RUN-01-build6) · Pass on Prototype (RUN-02-prototype) / BUG-001 (Confirmed)
