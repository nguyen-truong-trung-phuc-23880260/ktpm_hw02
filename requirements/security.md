# Requirements – Security

> **Caps (CLAUDE.md §2a):** ≤ 4. This file has **1** (student decision: one requirement for security).

| Field | Value |
|---|---|
| Area | Security |
| Explored on | Prototype only, 2026-12-03, page source and DOM read with Playwright. **No payloads were run yet** |
| Explored by | AI-assisted (session: `2026-12-03_requirements-analysis`) |

## Observed behaviour
- The page is served over HTTPS.
- From the page script: the answer is written with `.value` into a read-only text field, and error messages are fixed strings written with `innerHTML`. User input is never written as HTML in the code that was read.
- Constraint: both inputs have maxlength 10, so classic payloads (`<script>alert(1)</script>`, 25 characters) are cut off. Payloads must be ≤ 10 characters per field, or split across the two fields with Concatenate (≤ 20 characters in total).

## Requirements / test conditions
Technique: OWASP Top 10 A03 Injection / WSTG-CLNT-01 (DOM-based XSS), harmless payloads only (§9).

| ID | Requirement / test condition | Source | Priority / risk | Evidence |
|---|---|---|---|---|
| NFR-SEC-01 | HTML/script typed into the inputs is treated as plain text: with Concatenate (no numeric check) the Answer shows the characters literally, no script runs (no dialog) and no new element is added to the page; with the arithmetic operations it gives the not-a-number error | Student-defined – confirmed by the student on 2026-12-03; basis OWASP A03 / WSTG-CLNT-01, supported by the page source (`.value` output) | Medium | – (not executed) |

## Considered, out of scope
- HTTPS and mixed content: observed HTTPS; low risk on a static GitHub Pages site.
- Reflected or stored XSS via URL parameters: the page reads no URL parameters.

## Out of scope
- Server-side and GitHub infrastructure testing, scanning and fuzzing: forbidden by §9.
