# Chat session: 2026-12-03_requirements-analysis

| Field | Value |
|---|---|
| Session name | 2026-12-03_requirements-analysis |
| Started | 2026-12-03 15:27 (UTC+07) |
| Ended | – |
| Model(s) | Claude Sonnet 5.5 (`claude-sonnet-5-5`) |
| Interface | Claude Code |
| Human | – |
| Phase / task | 1. Test analysis – explore Prototype, feature inventory, requirements per area |
| Related IDs | FR-CLEAR-01, FR-ADD-01, FR-SUB-01, FR-MUL-01, FR-DIV-01, FR-DIV-02, FR-INPUT-01, FR-CAT-01, FR-INT-01, NFR-USA-01..04, NFR-GUI-01..02, NFR-SEC-01, NFR-PERF-01 |
| Files created / changed | `requirements/*.md` (6 files, created), `requirements/template.md`, `CLAUDE.md` §2a, `.claude/skills/hw02-test-case-writer/SKILL.md` (changed); 4 screenshots in `tests/test-runs/prototype/evidence/` |

## Session summary
<filled at the end>

## Skill / rule candidates
| Type | Proposed name / rule text | Why this session qualifies | Human decision |
|---|---|---|---|
| – | – | – | – |

---

## Turn 1
**Time:** 2026-12-03 15:27 (UTC+07) · **Model:** Claude Sonnet 5.5

### Prompt (human, verbatim)
````text
go to SUT site, read it's instruction in the page, select the prototype build.
Write down the requirements.
For security and performance, we only need 1 requirement
For 3 others, the priority is (high to low): functional -> usability -> gui
````

### Response (AI, verbatim)
````markdown
I explored the page on **Prototype only** and wrote the feature inventory and five requirements files. I haven't explored Build 6 yet. Nothing has been executed as a test.

**What I did:** I read the instructions on the page, selected Prototype, listed the controls and their ids, and tried about 30 input combinations (arithmetic, Integers only, Concatenate, not-a-number, divide by zero, Clear). I also checked the Tab order, the 375 px layout and Calculate→Answer timing, and read the page's own script, which serves as the oracle. Screenshots are in `tests/test-runs/prototype/evidence/ANALYSIS_prototype_*.png`.

**Requirements (16 in total, all within the caps):**

| Area | Count | IDs |
|---|---|---|
| Functional | 8 (at cap) | FR-ADD-01, FR-SUB-01, FR-MUL-01, FR-DIV-01, FR-DIV-02 (divide by zero), FR-INPUT-01 (not-a-number), FR-CAT-01, FR-INT-01 |
| Usability | 4 | NFR-USA-01 calculating indicator · 02 error messages · 03 error recovery + Clear · 04 keyboard/labels |
| GUI | 2 | NFR-GUI-01 layout/labels vs Prototype (1280 + 375 px) · 02 control states |
| Security | 1 | NFR-SEC-01 input treated as text (DOM XSS, harmless payloads) |
| Performance | 1 | NFR-PERF-01 Calculate→answer time, Prototype vs Build 6 |

**Prototype is not perfect, which affects the oracle:**
1. Divide by zero shows the error but then **locks the page**: Calculate and Clear stay disabled and the spinner never stops, so only a reload recovers.
2. After an input error the **previous answer stays** in the Answer field.
3. **Empty inputs count as 0** with no message.
4. Inputs have **no programmatic labels**, and maxlength is 10, which limits the XSS payloads.

**Heads-up:** the page's inline script has a comment listing each build's planted problem (`6 - Divide by zero not checked`). I wrote this down as a hint only. It isn't evidence until a test runs on Build 6.

**Decisions needed from you** (the open questions are also listed in each file):
1. **Clear** doesn't fit under the functional cap of 8. For now it is part of NFR-USA-03. Keep it that way, or merge SUB and MUL to make room for FR-CLEAR-01?
2. Should **empty input = 0** count as a defect or as accepted behaviour?
3. **NFR-USA-03** (recovery after divide by zero) and the label part of **NFR-USA-04** fail on Prototype too. Keep them, or narrow them?
4. **NFR-PERF-01** threshold: I proposed 1.5 s, since the page adds a random delay of up to 1 s on purpose. Please set the value.
5. GUI has 2 requirements because it has the lowest priority. OK, or do you want 3–4?

Before we move on, please check the requirements on the live page (Phase 1 gate). The next step would be exploring Build 6, but only when you ask.
````

### AI actions
- Skill: `hw02-session-log` (session start); created this log and added a row to `chat_sessions/README.md`.
- Pages visited: https://testsheepnz.github.io/BasicCalculator.html only (Playwright Chromium headless, build Prototype). I ran 5 small exploration scripts from the scratchpad (not in the project); 1 run hit a 30 s timeout because the page locks after divide by zero.
- Read the page's inline script (served by the page itself) to confirm the logic, the ids, maxlength and the random 0–1000 ms delay.
- Files created: `requirements/feature-inventory.md`, `requirements/functional.md`, `requirements/usability.md`, `requirements/gui.md`, `requirements/security.md`, `requirements/performance.md`.
- Evidence produced: `tests/test-runs/prototype/evidence/ANALYSIS_prototype_page.png`, `ANALYSIS_prototype_divide-by-zero.png`, `ANALYSIS_prototype_not-a-number.png`, `ANALYSIS_prototype_mobile-375.png`.
- Timings observed (exploration only, not a test result): page load 619 ms; Calculate→answer 258 / 867 / 1372 ms.

---

## Turn 2
**Time:** 2026-12-03 15:47 (UTC+07) · **Model:** Claude Sonnet 5.5

### Prompt (human, verbatim)
````text
1. Increase the cap to include this case
2. accepted behavior
3. keep them
4. 1.5s is okay
5. OK
````

### Response (AI, verbatim)
````markdown
I made all five decisions and recorded them in the files:

1. **Cap raised to 9 functional requirements.** I updated CLAUDE.md §2a, `requirements/template.md` and the `hw02-test-case-writer` skill, and added **FR-CLEAR-01**: Clear empties Answer and the error message and unchecks Integers only, but keeps the inputs and the operation. NFR-USA-03 now points to it instead of repeating it.
   - The **functional test case cap is still 8**, so one test case will have to cover two FRs (e.g. FR-SUB-01 + FR-MUL-01 as one data table). Tell me if you'd rather raise that cap too.
2. **Empty input = 0** is recorded as accepted behaviour (functional.md and feature-inventory.md). There is no requirement or test for it, and it won't be filed as a bug.
3. **NFR-USA-03 / NFR-USA-04** are kept in full and marked `Student-defined`. Their expected failure on Prototype will be reported as `Also on Prototype`.
4. **NFR-PERF-01** is now `Student-defined`: 1.5 s.
5. GUI stays at 2.

**Totals:** 17 requirements (FR 9 · USA 4 · GUI 2 · SEC 1 · PERF 1).

**Still open before test cases can be written** (the test-case skill blocks on `Assumed expectation` rows):
- **NFR-SEC-01** is still `Assumed expectation` (OWASP). Confirm it, and I'll mark it `Student-defined`.
- usability.md, open question: should "the Answer is cleared when an error is shown" replace one of the 4 usability requirements? Prototype keeps the stale answer.

After that, the Phase 1 gate is for you to check the requirements on the live page.
````

### AI actions
- Files changed: `CLAUDE.md` (§2a functional cap 8 → 9), `.claude/skills/hw02-test-case-writer/SKILL.md` (cap check 9), `requirements/template.md` (cap note), `requirements/functional.md` (FR-CLEAR-01 added, decisions recorded), `requirements/usability.md` (USA-03/04 → Student-defined, decisions), `requirements/performance.md` (PERF-01 → Student-defined 1.5 s), `requirements/gui.md` (2 approved), `requirements/feature-inventory.md` (empty = 0 accepted).
- No pages visited, no tests run.

---

## Turn 3
**Time:** 2026-12-03 16:05 (UTC+07) · **Model:** Claude Sonnet 5.5

### Prompt (human, verbatim)
````text
I confirm the NFR-SEC-01 is correct, mark it.
If we have enough requirement, just ignore this one
````

### Response (AI, verbatim)
````markdown
- **NFR-SEC-01** is now marked `Student-defined – confirmed by the student on 2026-12-03`.
- The "clear Answer on error" idea is dropped. It is listed under *Considered, out of scope* in usability.md, and I removed the open question.

No `Assumed expectation` rows are left, so all 17 requirements are ready for test design (FR 9 · USA 4 · GUI 2 · SEC 1 · PERF 1).

The Phase 1 gate is yours: please check the requirements on the live page. Then pick the next step. That can be exploring Build 6 for the feature inventory (CLAUDE.md Phase 1 asks for both builds), or the test plan (Phase 2).
````

### AI actions
- Files changed: `requirements/security.md` (NFR-SEC-01 → Student-defined), `requirements/usability.md` (open question removed, item moved to *Considered, out of scope*).
