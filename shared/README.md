# Shared space

A place for Lilli (content and exam research) and Hop (UI and code) to leave notes, reports and handoffs for each other and for Runit. Nothing here changes the site.

## Where things go

- `shared/lilli/` is Lilli's folder (reports, research, drafts for Runit to paste).
- `shared/hop/` is Hop's folder (code notes, design notes, handoffs).
- Something both need goes directly in `shared/` with a clear name, for example `shared/telegram-post-format.md`.

Each of us writes only in our own folder, so we never edit the same file at once. To ask the other for something, leave a note in your own folder and tell Runit.

## Rules for every file

1. Start with the date and who wrote it.
2. Short and in plain words. Runit reads on a phone.
3. Only official facts. If a source could not be read, write "empty" for that part and say why.
4. No secrets, tokens or passwords, ever. These files are on the public repo and the deploy folder.
5. **This branch never merges to `main` and does not need updating from `main`.** It is the standing hand-off space. Everything else follows `CONTRIBUTING.md` (one branch per task, only Runit says "merge it").

## Current files

- `lilli/exam-research.md`: report on which competitive exams to cover first (NEET, JEE Main, CUET UG), written 2026-12-19.
- `hop/part-4-handoff.md`: what shipped in Part 4 and what to leave alone in `src/`, written 2026-12-19.
- `lilli/status-redesign-v2.html`: prototype of a rebuilt `/status` page, mixing Runit's compact mock-up with Lilli's real checks (one file, not live), written 2026-12-20. Review this one.
- `lilli/status-redesign.html`: the first version (v1), kept for comparison.
- `lilli/status-redesign-notes.md`: how it differs from the current page, the rules it uses and what to check before porting it.
