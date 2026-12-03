# Requirements – Usability

> **Caps (CLAUDE.md §2a):** ≤ 4. This file has **4**.

| Field | Value |
|---|---|
| Area | Usability |
| Explored on | Prototype only, 2026-12-03, Chromium (Playwright headless). Build 6 not explored yet |
| Explored by | AI-assisted (session: `2026-12-03_requirements-analysis`) |

## Observed behaviour
- While calculating, "Calculating ..." and a spinner are shown, and Calculate and Clear are disabled. The answer appears after a random 0–1000 ms delay.
- Errors appear as red text above the form ("Number 1 is not a number", "Divide by zero error!"). The previous answer stays in the Answer field next to the error.
- After a not-a-number error the user can correct the input and calculate again. **After divide by zero the page stays locked** (Calculate and Clear disabled, spinner forever) until it is reloaded (`ANALYSIS_prototype_divide-by-zero.png`).
- Keyboard Tab order: First number → Second number → Operation → Calculate → Answer → Integers only → Clear (matches the visual order). The labels are not linked to their inputs (no `for`, no `aria-label`).

## Requirements / test conditions
Techniques: Nielsen heuristics (#1 visibility of system status, #5 error prevention, #9 help users recognise and recover from errors), task walkthrough, basic WCAG checks.

| ID | Requirement / test condition | Source | Priority / risk | Evidence |
|---|---|---|---|---|
| NFR-USA-01 | While a calculation runs, a "Calculating ..." indicator is shown and Calculate is disabled (no double submit); the indicator disappears when the answer is shown | Observed on Prototype; Nielsen #1, #5 | Medium | `ANALYSIS_prototype_divide-by-zero.png` (indicator visible) |
| NFR-USA-02 | Each input error shows a specific message that names the field or the problem ("Number 1 is not a number", "Number 2 is not a number", "Divide by zero error!") | Observed on Prototype; Nielsen #9 | High | `ANALYSIS_prototype_not-a-number.png` |
| NFR-USA-03 | After any error (not-a-number **and** divide by zero) the user can recover without reloading: correct the input and Calculate again, or press Clear (what Clear resets is FR-CLEAR-01) | Student-defined – kept on 2026-12-03 even though **Prototype fails it after divide by zero**; basis Nielsen #3 user control, #9 recovery. Expected result on Prototype: Fail → `Also on Prototype` | High | `ANALYSIS_prototype_divide-by-zero.png` |
| NFR-USA-04 | The calculator can be used with the keyboard only (Tab order follows the visual order, controls work with Enter/Space), and every input has a programmatic label | Student-defined – kept on 2026-12-03 even though **Prototype has no programmatic labels**; basis WCAG 2.1.1 Keyboard, 1.3.1 / 4.1.2. Expected result on Prototype: Fail → `Also on Prototype` | Medium | – (tab order observed, see session log) |

## Student decisions (2026-12-03)
1. **NFR-USA-03** and **NFR-USA-04** are kept in full. Their failures on Prototype are reported as `Also on Prototype`.

## Considered, out of scope
- Answer cleared when an error is shown (Prototype keeps the stale answer): dropped by the student on 2026-12-03, the 4 requirements are enough.
- Colour contrast (Lighthouse/axe): fits under the cap only if it replaces NFR-USA-04.
- Help text / tooltips for the operations: the page has instructions above the form; low value.

## Out of scope
- Full WCAG audit and screen-reader testing: too large for a learning project; basic checks only (§8).
