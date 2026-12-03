# Requirements – <Area>

> One file per area: `functional.md`, `gui.md`, `usability.md`, `security.md`, `performance.md`.
> There is no formal spec: every item states where it comes from.
> **Caps (CLAUDE.md §2a):** functional ≤ 9 requirements; each other area ≤ 4. Keep the most relevant ones.

| Field | Value |
|---|---|
| Area | e.g. Functional |
| Explored on | builds Prototype and Build 6, date, browser |
| Explored by | human / AI-assisted (session: `YYYY-MM-DD_<topic>`) |

## Observed behaviour
Short description of what the page actually does, with evidence file names. Note where Build 6 differs from Prototype.

## Requirements / test conditions
| ID | Requirement / test condition | Source | Priority / risk | Evidence |
|---|---|---|---|---|
| FR-DIV-01 | Divide returns the quotient of First number by Second number (e.g. 10 / 4 = 2.5) | Observed on Prototype | High | `FR-DIV-01_prototype_answer.png` |
| FR-DIV-02 | Dividing by zero shows an error instead of a number | Assumed expectation – common calculator convention | Medium | – |

**Source values:** `Observed on Prototype` · `Student Confirmed – <how checked>` · `Student-defined – <reason>` · `Assumed expectation – <basis>` (convention, OWASP, WCAG, heuristic …). Test cases are only written once no row is `Assumed expectation`.

## Considered, out of scope
One line each: candidate requirements left out to stay within the cap, and why.
- …

## Out of scope
- … and why
