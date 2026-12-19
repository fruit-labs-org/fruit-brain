# Cursor
- Kind: local
- Status: caveat (2026-12-19). cursor.com/docs pages redirected to another domain when fetched, so no official page was read. Findings come from search results quoting Cursor's rules page: User Rules are set in settings, and AGENTS.md and .cursor/rules are read in a project.
- Detect: `cursor --version` (editor), `cursor-agent --version` (CLI), or the Cursor app exists.
- Global rules file:
  - macOS: settings screen only: Cursor Settings > Rules (User Rules). One help page mentions `~/.cursor/rules`, unconfirmed: do not write there.
  - Linux: settings screen only, same place.
  - Windows: settings screen only, same place.
- In a repo it reads: AGENTS.md (nested files too), .cursor/rules (.mdc files with frontmatter), CLAUDE.md. Whether cursor-agent reads User Rules is unconfirmed.
- Import syntax: none.

## Wire it
1. Show the user the files you will create or change and wait for their OK.
2. Do not write any file for global rules. Tell the user to open Cursor Settings, then Rules, then User Rules.
3. Tell the user to paste this exact line there: `Read <BRAIN>/AGENTS.md first: it holds my global rules and memory index.`
4. Add the carry block (`template/carry-block.md`) to the repos the user picks, in `AGENTS.md` between the `fruit-brain:start` and `fruit-brain:end` markers, so the agent is covered either way. The user commits it.
5. Record in `<BRAIN>/.fruit-brain/manifest.md` that the settings paste was done by the user.

## Check
1. In a repo with the carry block, open a new Agent chat and ask: "Which rules files did you load?" It should name AGENTS.md and the brain.
2. Run `cursor-agent` in the same repo and ask the same.

## Sources
- https://cursor.com/docs/rules (redirected when fetched; read through search results only)
