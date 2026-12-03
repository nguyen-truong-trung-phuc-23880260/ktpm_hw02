# Requirements – GUI

> **Caps (CLAUDE.md §2a):** ≤ 4. This file has **2** (GUI has the lowest priority of the three main areas; 2 approved by the student on 2026-12-03).

| Field | Value |
|---|---|
| Area | GUI |
| Explored on | Prototype only, 2026-12-03, Chromium (Playwright headless), 1280 px and 375 px viewports. Build 6 not explored yet |
| Explored by | AI-assisted (session: `2026-12-03_requirements-analysis`) |

## Observed behaviour
- Layout (1280 px): Build selector, error line, heading "Calculate", labels First number / Second number / Operation on the left and fields on the right, Calculate (yellow), Answer area with Integers only, Clear (grey).
- At 375 px the form stacks and there is no horizontal scroll (`ANALYSIS_prototype_mobile-375.png`).
- Selecting Concatenate hides and disables Integers only and its label, and unchecks it; another operation shows it again. The Answer field is read-only.
- Spelling on the page: "concatonate" in the instructions; "builds 1-8 have problems" while the selector has 1–9.

## Requirements / test conditions
Techniques: GUI checklist, side-by-side comparison with Prototype.

| ID | Requirement / test condition | Source | Priority / risk | Evidence |
|---|---|---|---|---|
| NFR-GUI-01 | The calculator shows the same labels, buttons, operation list (Add, Subtract, Multiply, Divide, Concatenate) and layout as Prototype, at 1280 px and at 375 px without horizontal scroll | Observed on Prototype (side-by-side oracle) | Medium | `ANALYSIS_prototype_page.png`, `ANALYSIS_prototype_mobile-375.png` |
| NFR-GUI-02 | Control states are correct: Integers only (checkbox and label) is hidden, disabled and unchecked for Concatenate and visible and enabled for the other operations; Calculate, Clear and the inputs are enabled and visible when idle; Answer is read-only | Observed on Prototype + page instructions | Medium | run log in session |

## Considered, out of scope
- Spelling "concatonate" and "builds 1-8": same on every build (static text), low value.
- Hover and focus styles, fonts, colours: cosmetic.

## Out of scope
- Header image, navigation menu and footer: site chrome, not the calculator.
- Other browsers: Chromium only, to keep the runs small.
