---
name: "hw02-session-log"
description: "Use in the HW02 testing project to create or append the chat session log in chat_sessions/ (model, date/time, verbatim prompt and response) per CLAUDE.md §4."
---

# HW02 chat session log

Every chat session that touches the HW02 project (folder `HW02/`, SUT https://testsheepnz.github.io/BasicCalculator.html) must be logged. The rules are in `CLAUDE.md` §4 and the format is in `chat_sessions/template.md`. Read both before writing, in case the student changed them.

## 1. Start of session
1. Pick the session name: `YYYY-MM-DD_<short-kebab-topic>`, where the date is the session start in local time (Asia/Saigon, UTC+07). If the topic is unclear, use a provisional name and rename the file later.
2. Create `chat_sessions/<session-name>.md` from `chat_sessions/template.md`. Fill in the header: session name, start time (from the system clock, `Get-Date`), model name and model ID (e.g. Claude Sonnet 5.5 / `claude-sonnet-5-5`), interface and phase/task. Leave `Human` for the student if you don't know it.
3. Add a row to the index `chat_sessions/README.md`: session link, start time, model, phase/task. Outcome and proposals are filled in at the end.

## 2. Every turn
Append a `## Turn n` block every turn, not only at the end:
- `**Time:** YYYY-MM-DD HH:MM (UTC+07) · **Model:** <model name>`
- **Prompt (human, verbatim)** inside a four-backtick `text` fence, copied exactly, typos included.
- **Response (AI, verbatim)** inside a four-backtick `markdown` fence. It must be exactly the reply the human received. If you write the reply after the log, update the log so they match.
- **AI actions**: tools used, pages visited, files created/changed, evidence produced. Summarise tool output; never paste large output or secrets.
- **Human review**: leave `Decision: Pending` with empty notes and never fill it in for the student. If the student already told you what they changed in an earlier turn's output, you may record that fact, marked as reported by the student.

## 3. End of task or session
1. Fill in `Ended`, `Session summary` (2–4 sentences), `Related IDs` and `Files created / changed`.
2. Check whether the session qualifies for a **skill** or a **rule** (CLAUDE.md §5). Propose it to the student and never add it silently. Record each proposal and the decision in `Skill / rule candidates`.
3. Update the session's row in `chat_sessions/README.md` (outcome, skills/rules proposed).

## Don'ts
- Don't summarise or reword prompts/responses in the verbatim sections.
- Don't log passwords, tokens or personal data. Replace them with `[REDACTED]` and say so in AI actions.
- Don't create new folders outside the structure in CLAUDE.md §10.
