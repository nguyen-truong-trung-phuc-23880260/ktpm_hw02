# HW02 – Software Testing Project (AI-assisted)

> This file is the working guide for this project. It serves both as the **README** for human readers
> and as **CLAUDE.md**, the standing instructions an AI assistant must follow when helping here.
> Sections marked 🤖 are mandatory AI behaviour.

---

## 1. Project overview

| Item | Value |
|---|---|
| Purpose | Learn software testing by designing, executing and reporting tests on a small web app. **Learning project, not production-level testing.** |
| System Under Test (SUT) | https://testsheepnz.github.io/BasicCalculator.html (one page; the build is chosen in the page's **Build** selector) |
| Build under test | **Build 6** (`build6`): expected to contain planted defects |
| Reference build (oracle) | **Prototype** (`prototype`): the page says it "works perfectly" |
| Test areas | Functional · GUI · Usability · Security · Performance |
| Required outputs | Test execution on both builds, bug reports, **Traceability Matrix**, **Test Summary Report**, **AI Audit Report** |

The page offers builds Prototype and 1–9. This project tests **only Prototype and Build 6**. Other
builds are out of scope.

How the two builds are used: every test case runs on both. A case that **fails on Build 6 but passes
on Prototype** is a defect candidate in Build 6. A case that **fails on both** usually means the test
case, the script or the assumed expectation is wrong. Check that first, before filing a bug as
`Also on Prototype`.

### Initial feature inventory (to be confirmed during analysis)
From a first look at the page:

- Build selector: Prototype, 1–9
- First number and Second number inputs
- Operation: Add, Subtract, Multiply, Divide, Concatenate
- "Integers only" checkbox (disabled for Concatenate, per the page's instructions)
- Calculate button, "Calculating ..." waiting image, Answer field (and possibly a Clear button)
- Header/footer links: About, Terms of Use (modals), Twitter, LinkedIn

⚠️ This list is a starting hypothesis, **not** a specification. The analysis phase confirms it on both
builds (element ids, selector values, error messages) and records it in
`requirements/feature-inventory.md`. Keep that file to about one page.

---

## 2. Project rules (non-negotiable)

1. **AI-First, Not AI-Only.** AI supports every phase, but work is broken into small, technique-driven
   steps. Never generate the whole deliverable from one generic prompt.
2. **Human Review.** Every AI output is reviewed, edited and verified by the student. The student owns
   the test design, execution results, bug reports and conclusions.
3. **Evidence-Based.** Every significant conclusion cites a spec/observed behaviour, an execution
   result, or verifiable evidence (screenshot, tool report, log). AI or tool output is never assumed correct.
4. **AI Audit Report.** All AI use is logged (see §4). If a part was done without AI, say so explicitly.
5. **Documentation.** Analysis, design, execution and evaluation are documented in Markdown with
   supporting artifacts.
6. **Quality over Quantity, capped.** Prefer fewer, well-justified, non-redundant items, and keep within
   the scope caps in §2a. The student must be able to review everything.

### 2a. 🤖 Scope caps (hard limits)

The last project produced too many files to review. These caps apply to the **whole project**:

| Item | Cap |
|---|---|
| Functional requirements (`FR-*`) | ≤ 9 (raised from 8 by the student, session 2026-12-03_requirements-analysis) |
| Non-functional requirements per area (GUI, Usability, Security, Performance) | ≤ 4 each |
| Functional test cases | ≤ 8 |
| Test cases per non-functional area | ≤ 4 each |
| Total test cases | ≤ 24 |
| Bug reports | ≤ 10 in total, one per root cause |
| Feature inventory | about one page |

How the AI applies them:
- **Pick the most relevant items.** Rank candidates by risk and learning value (core arithmetic first,
  edge cases second, cosmetic issues last). Keep the top ones and list the rest in one line each under
  *Considered, out of scope* in the requirements file. Don't go down the rabbit hole.
- **Use data tables, not more test cases.** One test case can check a small table of inputs (≤ 6 rows)
  with the same technique, e.g. EP/BVA values for Divide.
- **At the cap:** stop and ask the student which item to drop or merge. Never exceed a cap silently.
- **More failures than the bug cap allows:** file the most severe root causes. List the others under
  "Not filed (cap)" in the run file, one line each.

---

## 3. 🤖 Instructions for the AI assistant

When working in this project, the AI must:

- **Log the session** (§4). This is the first action of every session and continues every turn.
- **Work one step at a time.** Do only the step the student asks for, then stop for review. Do not
  jump ahead to later phases.
- **Respect the scope caps** (§2a).
- **Name the technique** used for every design output (EP, BVA, decision table, error guessing,
  checklist/heuristic, OWASP category, etc.) and explain *why* it fits.
- **Never invent results.** Do not mark a test Pass/Fail, claim a bug exists, or state a metric
  unless it was actually executed and evidence is attached. Unverified items are labelled
  `PROPOSED` / `NOT EXECUTED`.
- **Separate observation from assumption.** There is no formal spec: Prototype behaviour and common
  calculator conventions are the oracle. Mark expected results based on conventions as
  `Assumed expectation` and say what they are based on.
- **Use the existing templates** (`template.md` in each folder) and the folder structure in §10.
  Do not create new top-level folders without asking.
- **Stay on the SUT page** (§1) and only the builds Prototype and 6. Follow the safe-testing rules (§9).
- **Keep IDs consistent** (§10) so that traceability holds across all documents.
- **Propose skills and rules** when a session qualifies (§5).
- **Follow the Learned rules** in §6; they have the same weight as this section.
- Write in clear English Markdown; keep tables readable.

---

## 4. 🤖 Chat session logging

Every chat session that touches this project is logged in `chat_sessions/`, so the AI Audit Report
can be built from real records.

| Item | Rule |
|---|---|
| Location | `chat_sessions/<session-name>.md` |
| Session name | `YYYY-MM-DD_<short-kebab-topic>` (start date, local time UTC+07), e.g. `2026-12-04_divide-ep-bva`. The file name **is** the session name. |
| Format | `chat_sessions/template.md` |
| Index | Add one row per session to `chat_sessions/README.md` |
| Required per turn | model name, date/time, human prompt (verbatim), AI response (verbatim) |

How the AI logs:

1. **At the start of a session**: create the log file from the template (header filled, no turns yet)
   and add a row to the index. If the topic isn't clear yet, use a provisional name and rename the
   file once it is (update the index too).
2. **Every turn**: append a `## Turn n` block with the time, model, prompt verbatim, response verbatim,
   and a short list of actions taken (tools used, files created/changed). Append after each turn rather
   than at the end, so nothing is lost if the session stops abruptly.
   - Prompts and responses go inside ```` ````text ```` / ```` ````markdown ```` fences (four backticks) so
     their own Markdown doesn't break the log.
   - The logged response must be exactly the reply the human received. If the reply is finalised
     after the log was written, update the log to match.
   - Tool output is summarised, not pasted (screenshots/evidence are referenced by file name).
3. **At the end of a task/session**: fill in the session summary, files changed, related IDs, and
   the skill/rule candidates (§5).

There is no per-turn *Human review* block: the student reviews every output at the step gates (§2, §7)
before moving on, and corrections show up in the next turn's prompt.

If a session happens somewhere the AI cannot write files (e.g. a plain chat with no folder access),
the student copies the conversation into a log file using the same template and notes
`Logged manually` in the header.

---

## 5. 🤖 Proposing skills and rules

At the end of each task or workflow (and whenever the student asks), the AI checks the session:

| Propose a… | When | How it is saved after approval |
|---|---|---|
| **Skill** | The session followed a multi-step procedure that is likely to repeat, and the student's feedback refined the steps | Written to `.claude/skills/<skill-name>/SKILL.md` after approval, with a row in the Skill registry below |
| **Rule** | The student corrected the AI, stated a preference, or a mistake happened that should never repeat | Added to §6 *Learned rules* with an ID, the rule text and the source session |

Guidelines:
- Propose, never add silently. Give the name, a one-line purpose, and why this session qualifies.
- Don't propose one-off tasks or something already covered by an existing skill/rule; suggest an
  update to the existing one instead.
- Skill names start with `hw02-` and must respect §2: a skill guides a step. It never does a whole
  phase in one go and never skips human review.
- Record every proposal and the student's decision in the session log (*Skill / rule candidates*).

### Skill registry
| Skill | Purpose | Location | Source session | Status |
|---|---|---|---|---|
| hw02-session-log | Create/append the chat session log in `chat_sessions/` per §4 | `.claude/skills/hw02-session-log/SKILL.md` | Ported from HW03 (2026-12-03) | Saved in project |
| hw02-test-case-writer | For ONE area: check its requirements file (no `Assumed expectation` rows, within caps), then write capped test cases into `tests/test-cases/<area>/` | `.claude/skills/hw02-test-case-writer/SKILL.md` | Ported from HW03 (2026-12-03) | Saved in project |
| hw02-automate-test-area | For ONE area: write Playwright scripts, run them on Build 6 and Prototype, triage, draft bug reports | `.claude/skills/hw02-automate-test-area/SKILL.md` | Ported from HW03 (2026-12-03); wait pattern + fresh-page rule added (2026-12-03_functional-pipeline) | Saved in project |

### Agent registry
Project agents (`.claude/agents/<name>.md`) chain several skills but stay **gated**: they stop after
each step and wait for the student (§2, §7). The main chat relays each gate report to the student
unchanged and sends their reply back to the agent word for word, so the agent can log both (§4).

| Agent | Purpose | Required inputs (from the student) | Location | Source session | Status |
|---|---|---|---|---|---|
| hw02-area-pipeline | For ONE area, in the main checkout: test cases → scripts → run on both builds → draft bugs, with a gate after every stage | `area`, `session` name | `.claude/agents/hw02-area-pipeline.md` | Ported from HW03 (2026-12-03) | Saved in project |

---

## 6. 🤖 Learned rules

Rules added from sessions. Format: `R-nn` · rule · source session · date added.
R-01 to R-04 were carried over from the HW03 project and adapted to this SUT.

| ID | Rule | Source session | Added |
|---|---|---|---|
| R-01 | Use the student's folder structure and templates (§10); don't create new top-level folders without asking. | HW03 2026-12-01_project-foundation | 2026-12-03 |
| R-02 | Before filing a bug from an automated failure, check that the script's selectors match the markup of the build that was selected; list script problems separately from defects. | HW03 2026-12-02_run-functional-buggy | 2026-12-03 |
| R-03 | In Claude Code, invoke the `hw02-session-log` skill with the Skill tool as the first action of every session (reading the file is not enough). Create the session log before any other work, including read-only analysis turns. | HW03 2026-12-02_area-pipeline-agent | 2026-12-03 |
| R-04 | A run or test listing of one area must not overwrite another area's evidence: each area writes `results-<build>-<area>.json` and `playwright-report-<build>-<area>/`, and tests are listed with `--reporter=list` only. | HW03 2026-12-02_usability-pipeline-buggy | 2026-12-03 |
| R-05 | If the AI reads the SUT page's own script while writing automation, it says so at the gate, uses it only for technical needs (waits, selectors), and never as an expected result or as evidence of a defect. | 2026-12-03_functional-pipeline | 2026-12-03 |
| R-06 | When run results are written to `RUN-*.md`, the AI asks in the same gate whether to update the `Status / Related bugs` of the test-case files (§10: they show the latest status). | 2026-12-03_functional-pipeline | 2026-12-03 |

---

## 7. Workflow (phases & deliverables)

| # | Phase | Main activities | Deliverable(s) | Human gate |
|---|---|---|---|---|
| 1 | Test analysis | Explore the page on Prototype and Build 6, build the feature inventory, derive **capped** requirements (§2a), scope & out-of-scope | `requirements/feature-inventory.md`, `requirements/<area>.md` | Student confirms every requirement against the live page |
| 2 | Test planning | Strategy per test area, techniques, tools, entry/exit criteria | `tests/test-plan.md` | Student approves plan |
| 3 | Test design | Apply techniques per area; write **capped** test cases (one file each) | `tests/test-cases/<area>/TC-*.md` | Student reviews the cases before scripts are written |
| 4 | Execution | Run every test case on Build 6 and Prototype; record actual results + evidence | `tests/test-runs/build6/RUN-01-build6.md`, `tests/test-runs/prototype/RUN-02-prototype.md`, `evidence/` in each | Student executes (or verifies any automated run) |
| 5 | Defect reporting | One bug report per root cause for Build 6 failures (≤ 10, §2a); confirm on Prototype whether it is build-specific | `tests/bugs/BUG-*.md` | Student reproduces each bug before filing |
| 6 | Evaluation & reporting | Traceability matrix, metrics, summary & conclusions | `tests/test-summary/traceability-matrix.md`, `tests/test-summary/test-summary-report.md` | Student writes / signs off conclusions |
| 7 | AI audit | Build the audit report from `chat_sessions/` | `tests/test-summary/ai-audit-report.md` | Student |

Automation scripts live in `tests/test-scripts/<area>/`.

---

## 8. Test areas & suggested techniques

| Area | Focus | Techniques / references |
|---|---|---|
| **Functional** | Add, Subtract, Multiply, Divide, Concatenate, Integers only, numeric input checks, divide by zero, Clear (if present) | Equivalence Partitioning, Boundary Value Analysis, Decision Table (operation × integers-only), Error guessing |
| **GUI** | Layout, labels/spelling, control states (e.g. Integers only disabled for Concatenate), consistency with Prototype, one mobile + one desktop viewport | GUI checklist, side-by-side comparison with Prototype |
| **Usability** | Feedback, error messages, error prevention & recovery, accessibility basics | A few of Nielsen's 10 heuristics, task walkthrough, basic WCAG checks (labels, contrast, keyboard): Lighthouse / axe |
| **Security** | Input handling on a client-side page: script injection in inputs, output encoding in the Answer field, HTTPS, mixed content | OWASP Top 10 / WSTG (client-side XSS only), harmless payloads |
| **Performance** | Time from Calculate click to answer per build, page load | Browser timings / Lighthouse (≤ 3 runs), Prototype vs Build 6 comparison. **No load testing** (§9) |

Each area must state **what is out of scope** and why.

---

## 9. Safe & ethical testing rules

- Only open `https://testsheepnz.github.io/BasicCalculator.html` and the files it loads itself. No
  other pages or hosts, no crawling, no scanning.
- The page is hosted on GitHub Pages (third-party infrastructure). **No load, stress or concurrent-user
  tests.** Performance is measured from a single browser: Lighthouse ≤ 3 runs per build, timings
  inside the Playwright run.
- Security tests are **probes for learning**, typed into the page's own inputs with harmless payloads
  (e.g. `<script>alert(1)</script>`, `<img src=x onerror=alert(1)>`). No fuzzing loops, no attacks on
  GitHub.
- Keep automated runs small: one run per area per build at a time. Don't loop runs.

---

## 10. Conventions

### Folder structure (fixed: stick to this)
```
HW02/
├── CLAUDE.md                     # this file (README + AI instructions)
├── prompts.md                    # human scratchpad for drafting prompts
├── package.json, playwright.config.ts
├── .claude/skills/               # project skills, one folder per skill (§5)
├── .claude/agents/               # project agents, one file per agent (§5)
├── chat_sessions/                # one log per chat session (§4)
│   ├── README.md                 # session index
│   ├── template.md
│   └── YYYY-MM-DD_<topic>.md
├── requirements/
│   ├── template.md
│   ├── feature-inventory.md      # what was actually observed on the page (≈ 1 page)
│   └── <area>.md                 # functional.md, gui.md, usability.md, security.md, performance.md
└── tests/
    ├── test-plan.md
    ├── test-cases/               # template.md; one subfolder per area; one file per case: TC-<MODULE|AREA>-nnn.md
    ├── test-runs/                # template.md; one folder per build, kept separate
    │   ├── build6/               # RUN-01-build6.md + evidence/
    │   └── prototype/            # RUN-02-prototype.md + evidence/
    ├── test-scripts/             # Playwright scripts, one subfolder per area, run.js
    ├── bugs/                     # one file per bug: BUG-nnn.md (template.md)
    └── test-summary/             # traceability-matrix.md, test-summary-report.md, ai-audit-report.md (+ templates)
```

### ID scheme
| Item | Format | Example |
|---|---|---|
| Functional requirement | `FR-<MODULE>-nn` | `FR-DIV-01` |
| Non-functional requirement | `NFR-<AREA>-nn` | `NFR-SEC-02` |
| Test case | `TC-<MODULE or AREA>-nnn` | `TC-DIV-001`, `TC-GUI-003` |
| Bug | `BUG-nnn` | `BUG-007` |
| Test run | `RUN-nn-<build>` | `RUN-01-build6` |
| Chat session | `YYYY-MM-DD_<topic>` | `2026-12-04_divide-ep-bva` |
| Learned rule | `R-nn` | `R-05` |
| Evidence file (stored in `tests/test-runs/<build>/evidence/`) | `<ID>_<build>_<short>.<ext>` | `TC-DIV-001_build6_fail.png` |

- `<MODULE>` (confirm in analysis): `ADD`, `SUB`, `MUL`, `DIV`, `CAT` (concatenate), `INT` (integers only), `INPUT` (numeric checks), `CLEAR`
- `<AREA>` for non-functional: `GUI`, `USA` (usability), `SEC`, `PERF`
- `<build>`: `build6`, `prototype`

### Status values
- Test result: `Pass` · `Fail` · `Blocked` · `Not Run`
- Bug status: `New` → `Confirmed` (student reproduced on Build 6, absent on Prototype) / `Also on Prototype` / `Rejected` (not a defect)
- Severity: `Critical` · `High` · `Medium` · `Low`; Priority: `P1`–`P4`
- Test case files show the **latest** status; per-run detail lives in `tests/test-runs/`.

### Templates
| Document | Template |
|---|---|
| Chat session log | `chat_sessions/template.md` |
| Requirements | `requirements/template.md` |
| Test case | `tests/test-cases/template.md` |
| Test run | `tests/test-runs/template.md` |
| Bug report | `tests/bugs/template.md` |
| Traceability matrix | `tests/test-summary/template-traceability-matrix.md` |
| Test summary report | `tests/test-summary/template-test-summary-report.md` |
| AI audit report | `tests/test-summary/template-ai-audit-report.md` |

---

## 11. Definition of Done

- [ ] Requirements and test cases are within the caps (§2a)
- [ ] Every requirement has at least one test case; no redundant test cases
- [ ] All test cases executed on Build 6 and Prototype, with evidence
- [ ] Every confirmed Build 6 defect has a reproducible bug report (≤ 10); extra failures listed as "Not filed (cap)"
- [ ] Traceability Matrix and Test Summary Report reflect actual run results
- [ ] Every chat session logged
- [ ] AI Audit Report complete and built from `chat_sessions/`
