---
name: hw02-test-case-writer
description: "HW02 project: write test cases for ONE requirement area (functional, gui, usability, security or performance) from its requirements file, after checking it has no unresolved 'Assumed expectation' rows and stays within the scope caps."
---

# HW02 test case writer

Writes the test cases for **one area per run** from `requirements/<area>.md`. Follows `CLAUDE.md`: rules §2, **scope caps §2a**, AI instructions §3, IDs §10, safe testing §9 and learned rules §6. Read `CLAUDE.md` and `tests/test-cases/template.md` first, in case the student changed them. This skill covers test design only: never execute tests, never mark Pass/Fail, never move on to runs or bug reports.

## Input
The area, given by the student: `functional`, `gui`, `usability`, `security` or `performance`. Map it to `requirements/<area>.md`.
- If no area is given, or several are given, ask which single one to do now. Do not start the others.
- If `requirements/<area>.md` does not exist, stop and tell the student.

## Step 0: gates (before writing anything)
1. **No unresolved assumptions.** Look at the **Source** column of each requirement row. A row is unresolved if its Source starts with `Assumed expectation` (any capitalisation). Ignore the legend line that only explains the label, and any text in notes.
2. **Within caps.** Count the requirement IDs. Functional ≤ 8 `FR-*`; each non-functional area ≤ 4 `NFR-*` (CLAUDE.md §2a).
3. If either check fails: **stop. Write no test case and create no folder or file.** List the unresolved rows (ID + text) and/or the count against the cap. Tell the student what to do:
   - For assumptions: change the Source to `Student Confirmed – <how checked>` or `Student-defined – <reason>`, or drop the row.
   - For an over-cap file: drop or merge requirements, moving dropped ones to *Considered, out of scope*.
   Offer to re-run once they are done. Don't edit the requirements file yourself.
4. If both checks pass, say so in one line and continue. Notes like `⚠ Build 6 deviates` are observations, not assumptions, and don't block.

## Step 1: read and plan
1. Read the whole requirements file and `requirements/feature-inventory.md` for facts (element ids, build selector values, observed messages).
2. Group the requirements into test cases within the cap: **functional ≤ 8, each other area ≤ 4**, and the whole project ≤ 24 (count existing cases in `tests/test-cases/*/`).
   - One test case = one user goal, one flow, one main technique.
   - Several input values with the same technique go into **one** case as a data table (≤ 6 rows), not into separate cases.
   - Split only when the technique or the setup changes.
   - If the requirements cannot fit the cap, propose which to merge or drop and **ask before writing**.
3. Pick the technique per case and say why it fits (CLAUDE.md §8).
4. Every requirement ID must be covered by at least one case, with no redundant cases.

## Step 2: write the files
- Folder: `tests/test-cases/<area>/`. Create it if missing (a subfolder, not a new top-level folder).
- One file per case: `TC-<MODULE or AREA>-nnn.md` with IDs per CLAUDE.md §10 (`TC-DIV-001`, `TC-GUI-001`, `TC-SEC-001`, ...). Number per module from 001. Don't overwrite existing files without asking.
- Follow the template's sections in order. If the template is missing, use:
  `# <ID>: <title>` · `## Requirement ID` · `## Module / Test type / Technique` · `## Preconditions` · `## Test data` · `## Test steps` · `## Expected result` · `## Status / Related bugs`.
  - Requirement ID: all FR-/NFR- IDs the case covers.
  - Module / Test type / Technique: `<Module> / <Area> / <Technique and why>`.
  - Preconditions: page `https://testsheepnz.github.io/BasicCalculator.html` with the Build selector set to `<build>`. The case runs on **Build 6 and Prototype**.
  - Test data: a table with a header row (e.g. `First | Second | Operation | Integers only | Expected`) so it renders.
  - Steps: numbered and concrete, using real control names from the inventory. Say what to observe or record.
  - Expected result: derived from the requirement (Prototype behaviour or calculator conventions), never from what Build 6 happens to do.
  - Status / Related bugs: always `Not Run / None`.
- Add under the title: `> Draft by AI (session <session-name>) – needs review. Nothing has been executed.`
- If an expected value rests on an assumption, or the analysis noted a deviation, add one `> Note:` line saying so.
- Safe testing (CLAUDE.md §9): only the SUT page, harmless payloads, no load or concurrency cases.
- Do not invent facts about the page. If something needed is missing from the requirements or inventory, put it in Preconditions as a thing to verify, or ask the student.

## Step 3: verify and report
1. Check coverage with a script: every requirement ID in `requirements/<area>.md` appears in at least one case; list missing and unknown IDs and fix them.
2. Check each file has all template sections and the `Not Run / None` status, and that the case count is within the cap.
3. Reply briefly with:
   - the number of cases vs. the cap and vs. the requirements;
   - a table `case -> requirements -> technique`;
   - which expectations carry an assumption;
   - that the cases are drafts for the student's review and nothing was executed.
4. Stop. Do not start another area or the next phase.

## Session logging
Log the session per CLAUDE.md §4 with the `hw02-session-log` skill. Human review stays `Pending`. Record any skill/rule candidate and the student's decision.

## Don'ts
- Don't write test cases when Step 0 fails.
- Don't exceed the caps, and don't make one case per input value.
- Don't cover more than one area per run.
- Don't execute tests, open the SUT, or set Pass/Fail/bug status.
- Don't create new top-level folders or change the template or the requirement files without asking.
