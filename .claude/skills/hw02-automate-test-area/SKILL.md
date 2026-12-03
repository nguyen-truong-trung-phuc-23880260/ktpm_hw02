---
name: "hw02-automate-test-area"
description: "Use in the HW02 project to automate ONE test area chosen by the student: write Playwright scripts for its test cases, run them on Build 6 and Prototype of the calculator, triage failures and draft bug reports (capped)."
---

# HW02: automate one test area (scripts → run → bugs)

Covers three steps for **one area only** (Functional, GUI, Usability, Security or Performance). Never mix areas in one pass. This skill guides steps; it does not replace the student's review (CLAUDE.md §2). Stop at each gate below and wait.

SUT: one page, `https://testsheepnz.github.io/BasicCalculator.html`. The build is not a separate URL: it is chosen in the page's **Build** selector. Builds in scope: `build6` (under test) and `prototype` (reference).

## 0. Before anything
1. Log the session with `hw02-session-log` (CLAUDE.md §4): first action, then every turn.
2. **Ask the student to choose the area** if it was not given (one question, 5 options). If they name several, ask them to pick one for this pass.
3. Check `tests/test-cases/<area>/` has test cases. If not, stop and tell the student that test design (phase 3) comes first.

## 1. Write the scripts (gate: student reviews)
1. Read **every** test case of the area, its requirement IDs and `requirements/<area>.md`. Note each case's technique and its `Assumed expectation` notes.
2. Look at the **real markup** of the page with Build 6 and with Prototype selected (read-only, in a browser). Get the build selector's real option values from the page; don't guess them. Selectors may behave differently per build (R-02).
3. One spec per test case in `tests/test-scripts/<area>/TC-<ID>.spec.ts`, with a test title that starts with the TC ID. Shared helpers (open the page, select the build, fill the inputs, read the answer) go in `tests/test-scripts/_helpers.ts`.
4. Conventions:
   - The build comes from the `BUILD` env var (`build6` | `prototype`). The helper selects it in the Build selector after the page loads. `tests/test-scripts/run.js --build=<build6|prototype|both> --area=<area>` sets it. No other URLs (§9).
   - A test-case data table becomes a loop or `test.describe` over its rows, not separate spec files.
   - Assert the **expected result of the test case** with `expect.soft`, so every check is reported. Add an `annotation` with the requirement IDs.
   - Wait for the answer properly: the page shows a "Calculating ..." image first and locks Calculate/Clear for a random 0–1000 ms. After clicking Calculate, wait until **the Calculate button is enabled again OR the error message field is non-empty** (some errors leave the page locked), with a ~5 s timeout. The shared helper `clickCalculate` in `_helpers.ts` does this. Never use fixed sleeps as assertions.
   - **Fresh page per row when an error can lock the page** or leave a stale answer (divide by zero, invalid input): reload the page and re-select the build before each such row, so one row cannot affect the next.
   - If you read the page's own script (e.g. to design the wait), say so at the gate and use it only for technical needs, never for expected results or as defect evidence (R-05).
   - Security: harmless payloads only, typed into the page inputs. Performance: single-browser timings only, **no load or concurrency** (§9).
   - Evidence: one screenshot per test as `tests/test-runs/<build>/evidence/<TC-ID>_<build>_<result>.png`.
   - Result files per area (R-04): `tests/test-runs/<build>/evidence/results-<build>-<area>.json` and `playwright-report-<build>-<area>/`.
   - If an expectation is only assumed, say so in a comment.
5. If `playwright.config.ts`, `tests/test-scripts/run.js` or `package.json` don't support the area or the build switch yet, extend them and tell the student.
6. Syntax-check the files (`node --experimental-strip-types --check <file>`), or list the tests with `npx playwright test --list --reporter=list`. Say plainly that nothing has been run yet.
7. **Gate:** show the student the list of scripts and anything assumed. Wait for approval before running.

## 2. Run the scripts (gate: student confirms results)
1. Run the area on **both builds**: `node tests/test-scripts/run.js --build=both --area=<area>`. That is one run per build, never in a loop.
2. If the environment can't run it (no browser, network blocked, install refused), say so, give the student the exact command and wait. A browser launch failure or timeout caused by the environment is **not a test result**. Never fill results by guessing.
3. Read the results JSON and the screenshots for both builds. Count passed / failed / skipped per build.
4. **Triage every Build 6 failure** with Prototype as the oracle:

   | Build 6 | Prototype | Likely meaning |
   |---|---|---|
   | Fail | Pass | **Defect candidate** in Build 6 |
   | Fail | Fail | Script problem or wrong expectation: check those first. If the expectation is right, it is a defect `Also on Prototype` |
   | Pass | Fail | Script or expectation problem: tell the student |

   Classify each failure as **defect**, **script problem** (selector, timing, wrong assumption), **environment**, or **needs student decision**. Confirm each suspicion with a read-only look at the page (R-02). Fix script problems, mark them *not re-run* and re-run when possible. If a re-run is impossible, do the checks by hand in a browser, label them "manual check, not a Playwright run" and save them in `tests/test-runs/<build>/evidence/manual-checks_<build>_<date>.md`.
5. Don't run `playwright test --list` with the default reporters: they write reporter files into the evidence folder. Use `--reporter=list`.
6. Locator reads (`innerText`, `inputValue`, ...) on elements that may be absent need a short explicit timeout.

## 3. Draft bugs (gate: student reproduces each bug)
1. Only for failures the student confirmed as **defects**. Use `tests/bugs/template.md` and the next free `BUG-nnn`.
2. **One bug per root cause.** Merge failures with the same cause, even across test cases. Split different causes, even within one test.
3. **Cap: ≤ 10 bugs in the whole project** (count existing files in `tests/bugs/`). If there are more defects than room, draft the most severe ones and list the rest as "Not filed (cap)" in your reply. Ask the student before going over.
4. Fill every field:
   - build (`Build 6`) and whether it also happens on Prototype;
   - run, TC/FR IDs, area, severity/priority, environment (browser, OS);
   - steps with the exact inputs;
   - expected result (source, or `assumed expectation` + basis) and actual result (observed values only);
   - evidence file names and status `New`.
5. Mark each draft: *AI draft, not yet reproduced by the student*. Never claim a bug that was not executed or observed.
6. Do **not** write `RUN-*.md`, change test-case statuses or touch the traceability matrix unless the student asks. If the student asks for the `RUN-*.md` files, ask in the same gate whether to update the test-case files' `Status / Related bugs` too (R-06).

## 4. Finish
Reply with:
- pass/fail/skip counts per build;
- the bugs drafted (one line each: ID, title, severity, TC);
- failures not filed and why (script problem, cap, ...);
- what the student must do next (run, reproduce, decide).

Update the session log, check whether a rule or skill update is warranted (CLAUDE.md §5) and propose it.
