# Project files

Each repo keeps its own state at its root, so any agent on any machine can continue the work.

- `AGENTS.md`: permanent facts. Stack, how to install, run, test and deploy, folder layout, conventions, gotchas. Changes rarely.
- `MEMORY.md`: where the work stands. Changes all the time.
- `CLAUDE.md`: one line, `@AGENTS.md`, so Claude Code loads the same rules.

Create them when a session is real work on a repo that has none. Fill `AGENTS.md` only from what the repo shows. Keep `MEMORY.md` under about 150 lines: rewrite instead of appending forever, and collapse finished items into one line under Log. Never put secrets in these files.

## MEMORY.md template

Copy `https://brain.fruitlabs.online/raw/template/MEMORY-project.md`. Its sections: Current goal, In progress, Next steps, Decisions, Open questions, For the brain, Log.
