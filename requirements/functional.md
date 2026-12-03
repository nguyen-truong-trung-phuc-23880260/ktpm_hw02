# Requirements – Functional

> **Caps (CLAUDE.md §2a):** functional ≤ 9 requirements (raised from 8 by the student on 2026-12-03 to include Clear). This file has **9** (at the cap).

| Field | Value |
|---|---|
| Area | Functional |
| Explored on | Prototype only, 2026-12-03, Chromium (Playwright headless). Build 6 not explored yet |
| Explored by | AI-assisted (session: `2026-12-03_requirements-analysis`) |

## Observed behaviour
See `feature-inventory.md` for the full table. In short, on Prototype the four arithmetic operations return the
plain JavaScript result (no rounding), Concatenate joins the inputs as text, Integers only cuts the result toward
zero, and non-numeric input for the arithmetic operations gives "Number 1/2 is not a number". Dividing by zero shows
"Divide by zero error!" (but the page then stays locked: see `usability.md`, NFR-USA-03).
Evidence: `ANALYSIS_prototype_page.png`, `ANALYSIS_prototype_not-a-number.png`, `ANALYSIS_prototype_divide-by-zero.png`
(in `tests/test-runs/prototype/evidence/`).

**Ranking (risk / learning value):** the core arithmetic first, then the rules the page instructions promise
(numeric check, Concatenate, Integers only), then the divide-by-zero edge case.

## Requirements / test conditions
| ID | Requirement / test condition | Source | Priority / risk | Evidence |
|---|---|---|---|---|
| FR-ADD-01 | Add returns First + Second for integers, decimals and negatives (2 + 3 = 5; 1.5 + 2.25 = 3.75; −5 + 3 = −2) | Observed on Prototype | High | `ANALYSIS_prototype_page.png` + run log in session |
| FR-SUB-01 | Subtract returns First − Second (2 − 3 = −1; 1.5 − 0.2 = 1.3) | Observed on Prototype | High | run log in session |
| FR-MUL-01 | Multiply returns First × Second (4 × 2.5 = 10) | Observed on Prototype | High | run log in session |
| FR-DIV-01 | Divide returns First ÷ Second (10 ÷ 4 = 2.5) | Observed on Prototype | High | run log in session |
| FR-DIV-02 | Dividing by zero (10 ÷ 0, 0 ÷ 0, −10 ÷ 0) shows "Divide by zero error!" and no numeric answer | Observed on Prototype | High | `ANALYSIS_prototype_divide-by-zero.png` |
| FR-INPUT-01 | For Add/Subtract/Multiply/Divide, a non-numeric First number (`abc`, `1,5`) shows "Number 1 is not a number"; a non-numeric Second number shows "Number 2 is not a number"; no new answer is calculated | Observed on Prototype + page instructions | High | `ANALYSIS_prototype_not-a-number.png` |
| FR-CAT-01 | Concatenate joins First and Second as text without a numeric check (ab·cd = abcd; 1·2 = 12; abc·x = abcx) | Observed on Prototype + page instructions | Medium | run log in session |
| FR-INT-01 | With Integers only checked, the numeric answer is cut toward zero (10 ÷ 4 → 2; 7.9 + 2 → 9; −5 ÷ 2 → −2); unchecked gives the full value | Observed on Prototype + page instructions | Medium | run log in session |
| FR-CLEAR-01 | Clear empties the Answer field and the error message and unchecks Integers only; it keeps First number, Second number and Operation | Observed on Prototype; Student-defined – added by raising the cap to 9 | Medium | run log in session |

**Source values:** `Observed on Prototype` · `Student Confirmed – <how checked>` · `Student-defined – <reason>` · `Assumed expectation – <basis>`.
All rows are observed on Prototype. The student still needs to confirm them on the live page (Phase 1 gate).

## Student decisions (2026-12-03)
1. **Empty inputs count as 0** (empty + 3 = 3; empty × empty = 0): **accepted behaviour**, not a defect. No requirement or test is written for it. A failure that only comes from an empty input isn't filed as a bug.
2. **Clear** becomes a functional requirement (FR-CLEAR-01). The cap was raised to 9 for this.

## Considered, out of scope
- Floating-point display (0.1 + 0.2 = 0.30000000000000004): the Prototype does the same; it's a cosmetic issue, low risk.
- Input length (maxlength 10) and scientific notation (`1e3` accepted): edge cases with low risk.
- Concatenate with Integers only: not possible, the checkbox is disabled (GUI, NFR-GUI-02).

## Out of scope
- Builds 1–5 and 7–9: the project tests only Prototype and Build 6 (CLAUDE.md §1).
- Header/footer links (About, Terms of Use, Twitter, LinkedIn): not part of the calculator; external sites are off limits (§9).
