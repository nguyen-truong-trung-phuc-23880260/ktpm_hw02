# Chat session: 2026-12-03_project-foundation

| Field | Value |
|---|---|
| Session name | 2026-12-03_project-foundation *(same as the file name)* |
| Started | 2026-12-03 ~14:45 (UTC+07) *(estimated: the log was created in turn 2, because the templates did not exist yet in turn 1)* |
| Ended | 2026-12-03 15:17 (UTC+07) |
| Model(s) | Claude Sonnet 5.5 (`claude-sonnet-5-5`) |
| Interface | Claude Code |
| Human | <student name> |
| Phase / task | Setup – port the `.claude/` skills/agent and CLAUDE.md from HW03 to HW02 (Basic Calculator), folder structure, templates |
| Related IDs | R-01..R-04 (carried over from HW03) |
| Files created / changed | `CLAUDE.md` (rewritten for HW02); `.claude/skills/hw02-session-log/SKILL.md`, `.claude/skills/hw02-test-case-writer/SKILL.md`, `.claude/skills/hw02-automate-test-area/SKILL.md` (renamed from hw03-* and rewritten); `.claude/agents/hw02-area-pipeline.md` (created, replaces hw03-area-pipeline); `.claude/skills/hw03-parallel-worktree/` (deleted); `package.json` (scripts, repo links); `.gitignore` (created); folders + `.gitkeep` in `tests/test-runs/build6/evidence/`, `tests/test-runs/prototype/evidence/`, `tests/test-scripts/`; `chat_sessions/README.md` (cleaned); `tests/bugs/template.md` adapted (turn 4); Human review block removed from CLAUDE.md §4/§11, skills, agent, `chat_sessions/template.md` and the AI-audit template (turn 3); templates adapted: `requirements/template.md`, `tests/test-cases/template.md`, `tests/test-runs/template.md`, `tests/test-summary/template-*.md` (3 files); this log; fresh git repo (`git init`, first commit) |

## Session summary
The student copied `.claude/` from the HW03 project and asked to adapt it to HW02 (SUT: Basic Calculator, builds selected on one page), with requirements and test cases capped to keep the review load small. After four clarifying questions (fresh git repo, builds Prototype + Build 6, small caps, drop worktrees), the AI rewrote CLAUDE.md (incl. new §2a scope caps), ported three skills and the pipeline agent, removed the worktree skill, created the folder structure and listed the templates to copy. In turn 2 the AI cleaned the session index, adapted the copied templates to Build 6 / Prototype, and wrote this log. `tests/bugs/template.md` and `prompts.md` were not copied yet. In turn 3 the student had the per-turn Human review block removed from the whole repo, because they review every step at the gates. In turn 4 the bug template (copied by the student) was adapted to Build 6 / Prototype.

## Skill / rule candidates
| Type | Proposed name / rule text | Why this session qualifies | Human decision |
|---|---|---|---|
| None | Scope caps were written straight into CLAUDE.md §2a at the student's request (not a learned rule) | – | – |

---

## Turn 1
**Time:** 2026-12-03 ~14:45 (UTC+07) · **Model:** Claude Sonnet 5.5

### Prompt (human, verbatim)
````text
i'm a student and this project is for learning about testing.

I already done another similar project. I copied the .claude/ folder from there.
I want you to update those files in .claude/ to fit for this project

Problem I got from last project: too many test case and related files to review.
The purpose for this project is for learning, not doing production level testing.
So requirements, test cases should be capped at a reasonable number.
Picking most relavent requirements and test cases only, don't go too deep to the rabbit hole. The SUT is not a real product anyway.

SUT for this project: https://testsheepnz.github.io/BasicCalculator.html
It's a calculator, it has multiple build that we can select on the page. We don't have different site with different build as the last project
Testing areas is still the same: Functional, GUI, Usability, Security, Performance
The folder structure is still the same, other project requirement is the same.
Create the intended folder structure and list out for me which template need to be copy over.

Ask me question if any.
````

### Clarifying questions asked (AskUserQuestion) and answers
| Question | Answer |
|---|---|
| Git: this folder's .git is the old HW03 repo. How to handle it? | Fresh repo |
| Which builds to test? | prototype + build 6 |
| How tight should the caps be? | Small (functional ≤ 8 req / ≤ 8 TCs; other areas ≤ 4 / ≤ 4; ≤ 24 TCs; ≤ 10 bugs) |
| Keep parallel worktree skill and pipeline agent? | drop worktrees if it's still there, I deleted the .git folder, it was mistakenly copied over |

### Response (AI, verbatim)
````markdown
I've set up HW02 for the calculator. `.claude/` and `CLAUDE.md` now fit this project, the folders are created, and there's a fresh git repo on `main`. Nothing is committed yet. The only "HW03" mentions left are notes saying which old session a rule came from.

## What changed

**Scope caps.** These are hard limits, written into `CLAUDE.md` §2a and enforced by the skills and the agent:

| Item | Cap |
|---|---|
| Functional requirements / test cases | ≤ 8 / ≤ 8 |
| GUI, Usability, Security, Performance | ≤ 4 requirements and ≤ 4 test cases each |
| Total test cases | ≤ 24 |
| Bug reports | ≤ 10, one per root cause |

- **To keep the count down:** one test case can hold a small table of inputs (up to 6 rows) instead of one file per value. Anything dropped gets one line under "Considered, out of scope". At a cap, the AI stops and asks you what to drop.
- **Builds:** Build 6 is the build under test and the Prototype is the reference (it "works perfectly"). Every test case runs on both. A case that fails on Build 6 but passes on the Prototype points to a real bug. One that fails on both usually means the test case or script is wrong.
- **Phases:** the old "re-test on fixed build" phase is gone, so there are now 7 phases instead of 8.
- **Safety:** the page is hosted on GitHub Pages, so I ruled out load tests. Performance means timing one browser (click-to-answer time, Lighthouse up to 3 runs per build). Security means harmless script-injection inputs typed into the page's own fields.
- **Learned rules:** I kept 4 of the 6 old rules and dropped the 2 about writing data to the website, because this calculator stores nothing.

**`.claude/` (all renamed from `hw03-` to `hw02-`):**

| File | Change |
|---|---|
| `skills/hw02-session-log` | Points to the new project and page |
| `skills/hw02-test-case-writer` | Refuses to start if the requirements file is over its cap, and writes no more test cases than the cap |
| `skills/hw02-automate-test-area` | Picks the build from the page's Build dropdown, runs both builds, sorts failures using the Prototype, and caps bugs at 10 |
| `agents/hw02-area-pipeline` | Works in the main folder (no worktree), so it needs only `area` and `session` from you |
| `skills/hw03-parallel-worktree` | Deleted |

**Other files:**
- `package.json`: scripts are now `test:build6`, `test:prototype` and `test:both`, and the HW03 repo links are gone.
- `.gitignore` is new.

## Folder structure
```
HW02/
├── CLAUDE.md · package.json · .gitignore   (prompts.md, playwright.config.ts to add)
├── .claude/skills/hw02-*/ · .claude/agents/hw02-area-pipeline.md
├── chat_sessions/
├── requirements/
└── tests/
    ├── test-cases/        (one subfolder per area, created when test cases are written)
    ├── test-runs/build6/evidence/ · test-runs/prototype/evidence/
    ├── test-scripts/
    ├── bugs/
    └── test-summary/
```

## Templates to copy over from HW03
| Copy from HW03 | To HW02 |
|---|---|
| `chat_sessions/template.md` | `chat_sessions/template.md` |
| `chat_sessions/README.md` (empty out the session rows and remove the "Active worktrees" table) | `chat_sessions/README.md` |
| `requirements/template.md` | `requirements/template.md` |
| `tests/test-cases/template.md` | `tests/test-cases/template.md` |
| `tests/test-runs/template.md` | `tests/test-runs/template.md` |
| `tests/bugs/template.md` | `tests/bugs/template.md` |
| `tests/test-summary/template-traceability-matrix.md` | same path |
| `tests/test-summary/template-test-summary-report.md` | same path |
| `tests/test-summary/template-ai-audit-report.md` | same path |
| `prompts.md` (optional, your scratchpad) | `prompts.md` |

After you copy them, I can make small fixes: rename "buggy/fixed" fields to "Build 6 / Prototype" and add a "Not filed (cap)" section to the run template.

Don't copy the old `playwright.config.ts` or `run.js`. They point to the two old website addresses, and here the build is picked in a dropdown on one page. They'll be written fresh when we get to scripts.

## Still open
1. **This session isn't logged yet**, because the log template isn't here. Once you've copied the templates, I can write the log for this session, `chat_sessions/2026-12-03_project-foundation.md`.
2. **First commit:** do you want me to make it now, or after you've copied the templates?
3. **Old leftovers:** `package-lock.json` and `node_modules` came over from HW03. Running `npm install` refreshes them; they don't need anything else.
````

### AI actions
- Tools used: Bash (file listing; `git show` to read the old HW03 CLAUDE.md before the student deleted `.git`), web-fetch agent (read the SUT page once, read-only), AskUserQuestion (4 questions), Write, `git init -b main`.
- Files created / changed: see header (all except the templates, README and this log).
- Evidence produced: none.
- Note: R-03 (log first) could not be followed in this turn because `chat_sessions/template.md` did not exist yet; the log was back-filled in turn 2.

---

## Turn 2
**Time:** 2026-12-03 15:03 (UTC+07) · **Model:** Claude Sonnet 5.5

### Prompt (human, verbatim)
````text
i copied the files. clean up the chat_sessions/README.md and do necessary steps
````

### Response (AI, verbatim)
````markdown
I cleaned up the session index, adapted the copied templates to HW02, logged this session, and made the first commit.

**Missing: `tests/bugs/template.md` wasn't copied**, and neither was `prompts.md`. Please copy the bug template from HW03 and I'll adapt it the same way. I didn't write my own, so the format stays yours.

## What I did
| File | Change |
|---|---|
| `chat_sessions/README.md` | Removed all HW03 rows and the "Active worktrees" table. It now lists only this session |
| `requirements/template.md` | Calculator example (`FR-DIV-*`). "Explored on" now says Prototype / Build 6. Added the source values the test-case skill checks (`Student Confirmed`, `Student-defined`), a cap reminder, and a "Considered, out of scope" section |
| `tests/test-cases/template.md` | Example is now `TC-DIV-001`. Its test data is a table of inputs (the way to stay under the cap), and it says the case runs on Build 6 and Prototype |
| `tests/test-runs/template.md` | Build 6 / Prototype instead of the old URLs. Added a "Result on the other build" column and a "Not filed (cap)" section. Removed the re-test/regression parts |
| `tests/test-summary/template-*.md` (3 files) | HW02 name and SUT, run columns `RUN-01-build6` / `RUN-02-prototype`, bug statuses from CLAUDE.md, phases without re-test |
| `chat_sessions/2026-12-03_project-foundation.md` | This session's log with both turns. The start time is estimated (~14:45), and every Human review is `Pending` for you |

**First commit:** made on `main` with everything in it except `node_modules/`, which is in `.gitignore`.

## Next steps for you
1. Copy `tests/bugs/template.md` (and `prompts.md` if you want it).
2. Fill in the **Human review** blocks in the session log.
3. Run `npm install` so `package-lock.json` matches the new `package.json`.
4. Start phase 1 (test analysis) in a new session, e.g. "explore the calculator on Prototype and Build 6 and draft `requirements/feature-inventory.md`".
````

### AI actions
- Tools used: Skill (`hw02-session-log`, first action), Bash (read the copied README and templates, rewrite them, `date`), Write (this log), git commit.
- Files created / changed: `chat_sessions/README.md`, `requirements/template.md`, `tests/test-cases/template.md`, `tests/test-runs/template.md`, `tests/test-summary/template-traceability-matrix.md`, `tests/test-summary/template-test-summary-report.md`, `tests/test-summary/template-ai-audit-report.md`, this log.
- Evidence produced: none.

---

## Turn 3
**Time:** 2026-12-03 15:09 (UTC+07) · **Model:** Claude Sonnet 5.5

### Prompt (human, verbatim)
````text
Remove the Human review in this repo, it's not necessary since i always review what you do in order to go through steps
````

### Response (AI, verbatim)
````markdown
I removed the per-turn **Human review** block from the whole repo and committed the change.

| File | Change |
|---|---|
| `CLAUDE.md` | Removed §4 step 4. Added a note that reviews happen at the step gates, and that your corrections show up in your next prompt. Removed the "human review entry" check from the Definition of Done (§11) |
| `chat_sessions/template.md` | Removed the `### Human review` block |
| `.claude/skills/hw02-session-log`, `hw02-test-case-writer`, `.claude/agents/hw02-area-pipeline.md` | Removed the "leave it `Pending`" instructions |
| `tests/test-summary/template-ai-audit-report.md` | §3 no longer counts Accepted/Edited/Rejected turns. It now points to the step gates and to the corrections in your next prompts |
| `chat_sessions/2026-12-03_project-foundation.md` | Removed the blocks from turns 1–2 and logged this turn |

**Kept:** rule 2 in CLAUDE.md §2 ("Human Review: the student reviews every AI output"). That's what you do at each gate, and the AI audit report needs it. My earlier replies quoted in the log still mention Human review, because the log copies them word for word.

**Bug template:** you copied `tests/bugs/template.md` while I was working, and it went into this commit unchanged. It has no Human review section, but it still says buggy/fixed (Found in, Found in run, and a "Re-test on fixed build" section). Do you want me to adapt it to Build 6 / Prototype?
````

### AI actions
- Tools used: Grep (find every Human review / Pending mention), Bash + Python (exact-match edits), git commit.
- Files created / changed: `CLAUDE.md`, `.claude/skills/hw02-session-log/SKILL.md`, `.claude/skills/hw02-test-case-writer/SKILL.md`, `.claude/agents/hw02-area-pipeline.md`, `chat_sessions/template.md`, `tests/test-summary/template-ai-audit-report.md`, this log.
- Evidence produced: none.

---

## Turn 4
**Time:** 2026-12-03 15:16 (UTC+07) · **Model:** Claude Sonnet 5.5

### Prompt (human, verbatim)
````text
yes adapt the bugs template
````

### Response (AI, verbatim)
````markdown
I adapted `tests/bugs/template.md` to Build 6 / Prototype and committed it.

| Part | Before | Now |
|---|---|---|
| Found in | Buggy build – nodejs1 URL | Build 6, with the calculator URL and Build selector = 6 |
| Found in run | `RUN-01-buggy` | `RUN-01-build6` |
| Status | New | New → Confirmed / Also on Prototype / Rejected (CLAUDE.md §10) |
| Preconditions / Steps | Generic | Calculator steps: numbers, operation, Integers only, Calculate |
| Expected result source | requirement / assumed expectation | Also allows "Prototype behaviour" |
| Evidence path | `<build>-build/evidence/` | `build6/evidence/` |
| Re-test on fixed build | Fixed / Not Fixed table | **Check on Prototype**: same steps on Prototype, showing whether the defect is specific to Build 6 |

I also added a reminder at the top: one bug per root cause, at most 10 bug reports in the project.
````

### AI actions
- Tools used: Bash (read and rewrite the template, `date`), git commit.
- Files created / changed: `tests/bugs/template.md`, `chat_sessions/README.md` (outcome), this log.
- Evidence produced: none.
