# Fruit Brain in a project (cloud agents)

A cloud agent works on a copy of one project on someone else's server. It cannot see your computer, so it cannot read the brain. This puts a short block of core rules in the project itself, and gives the agent a place to leave what it learns.

Use this file in two ways:
- **On its own**, when the user works only in a cloud agent: do "Ask", then "Steps". Nothing is installed on a computer.
- **From a level file** during an install: the user already approved the plan. Skip "Ask" and do "Steps" in each project folder they named.

Template files are at `https://brain.fruitlabs.online/raw/template/<path>`.

## Ask
Only when used on its own.
- Show the user the exact change: for an existing file the lines to add, for a new file its full text. Wait for a clear OK before writing.

## Steps
1. Work at the top of the project folder.
2. Fetch `template/carry-block.md`. Replace `<BRAIN>` with the brain path you were given. On its own, use `~/fruit-brain`.
3. Put the block in `AGENTS.md`:
   - no `AGENTS.md`: create it holding only the block
   - it already has a `fruit-brain:start` line: replace everything from that line to the `fruit-brain:end` line, both included, with the new block
   - otherwise: add the block at the end, after a blank line
   Change nothing else in the file.
4. Claude Code reads `CLAUDE.md`, not `AGENTS.md`. If the project has no `CLAUDE.md`, create it with the single line `@AGENTS.md`. If it has one that does not mention `AGENTS.md`, tell the user and do not edit it.
   Other cloud agents: only if the user names one, read its file at `https://brain.fruitlabs.online/raw/agents/<id>.md` and do what its "Carry block goes in" line says.
5. `MEMORY.md`: if the project has none, write `template/MEMORY-project.md` there with today's date and your agent name filled in. If it has one without a `## For the brain` heading, add that heading at the end and nothing else.
6. Do not commit or push. Tell the user to review and commit it themselves, with a message such as `Add Fruit Brain block`.

## Verify
- `AGENTS.md` has exactly one `fruit-brain:start` line and one `fruit-brain:end` line, and no `<BRAIN>` is left.
- Everything outside the markers is unchanged.
- `MEMORY.md` exists and has a `## For the brain` heading.

## What the user should know
- Any agent that reads the project now follows the core rules, on any computer or in the cloud.
- What a cloud agent learns about you collects under `## For the brain` in `MEMORY.md`. An agent on a computer with Fruit Brain installed files it into the brain later.
- To install the full brain on a computer: https://brain.fruitlabs.online
