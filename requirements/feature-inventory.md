# Feature inventory – Basic Calculator

| Field | Value |
|---|---|
| SUT | https://testsheepnz.github.io/BasicCalculator.html |
| Explored on | **Prototype only** (Build 6 not explored yet), 2026-12-03, Chromium (Playwright, headless), 1280 px and 375 px viewports |
| Explored by | AI-assisted (session `2026-12-03_requirements-analysis`). The student still has to confirm it on the live page |
| Evidence | `tests/test-runs/prototype/evidence/ANALYSIS_prototype_*.png` (page, divide-by-zero, not-a-number, mobile-375) |

## Page instructions (what the page itself promises)
- Add / Subtract / Multiply / Divide: "the page checks that you've entered numerical values".
- "You can also toggle whether you want your answer as an integer value."
- Concatenate: "treats the inputs as strings, and won't check numerical values. You'll also not be able to select to get an integer value answer."
- "Prototype works perfectly, whereas builds 1-8 have problems." (The selector offers Prototype and 1–**9**.)

## Controls (confirmed ids)
| Control | Id | Notes (observed on Prototype) |
|---|---|---|
| Build selector | `#selectBuild` | values `0` = Prototype, `1`–`9`; Build 6 = value `6` |
| First / Second number | `#number1Field`, `#number2Field` | text inputs, **maxlength 10** (longer input is cut off) |
| Operation | `#selectOperationDropdown` | `0` Add, `1` Subtract, `2` Multiply, `3` Divide, `4` Concatenate |
| Calculate | `#calculateButton` | disabled while calculating |
| "Calculating ..." + spinner | `#calculatingForm` | shown while calculating, Answer area hidden meanwhile |
| Answer | `#numberAnswerField` | read-only text field, maxlength 10 |
| Integers only | `#integerSelect`, label `#intSelectionLabel` | hidden, unchecked and disabled when Concatenate is selected |
| Clear | `#clearButton` | clears Answer, error message and Integers only; **keeps** the two inputs and the operation |
| Error message | `#errorMsgField` | red text above "Calculate" |
| Footer | About, Terms of Use (modals), Twitter, LinkedIn links | outside the calculator |

## Observed behaviour on Prototype (key facts)
| Input | Result |
|---|---|
| 2 + 3 · 1.5 + 2.25 · −5 + 3 | 5 · 3.75 · −2 |
| 2 − 3 · 1.5 − 0.2 · 4 × 2.5 · 10 ÷ 4 | −1 · 1.3 · 10 · 2.5 |
| 0.1 + 0.2 | `0.30000000000000004` (raw floating point, no rounding) |
| Integers only: 10 ÷ 4 · 7.9 + 2 · −5 ÷ 2 · −7.5 + 1 | 2 · 9 · −2 · −6 (cut toward zero, not rounded) |
| Concatenate: ab·cd · 1·2 · −1·2 · abc·x | abcd · 12 · −12 · abcx |
| `abc` as First / Second number (math ops) | "Number 1 is not a number" / "Number 2 is not a number" |
| `1,5` | "Number 1 is not a number" (comma decimal rejected) |
| `1e3` + 1 · empty + 3 · empty × empty | 1001 · 3 · 0 (empty counts as 0, no error) |
| 10 ÷ 0 · 0 ÷ 0 · −10 ÷ 0 | "Divide by zero error!" |
| Calculate → answer visible | 258 / 867 / 1372 ms (3 samples). The page script adds a random 0–1000 ms delay on purpose |
| Page load (`load` event) | 619 ms (1 sample) |

## ⚠️ Prototype is not perfect (affects the oracle)
1. **Divide by zero locks the page.** After the error, Calculate and Clear stay disabled and "Calculating ..." spins forever; only a reload recovers (`ANALYSIS_prototype_divide-by-zero.png`).
2. **Stale answer after an error.** An input error leaves the previous answer in the Answer field next to the error message.
3. **Empty inputs count as 0** with no message. *(Student decision 2026-12-03: accepted behaviour.)*
4. **No programmatic labels.** No `<label for>` and no `aria-label` on any input.

Tests that check these will probably fail on **both** builds. The student decides whether each one is a requirement (see the open questions in each requirements file).

## Hint from the page source (not evidence)
The page's inline script has a comment listing what each build breaks, e.g. `6 - Divide by zero not checked`. This is a hint only. A Build 6 defect is claimed only after a test has actually run on Build 6.
