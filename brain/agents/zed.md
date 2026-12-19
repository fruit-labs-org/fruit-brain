# Zed
- Kind: local
- Status: caveat (2026-12-19). Docs confirm the personal file `~/.config/zed/AGENTS.md` but give no per-OS table, and the Windows path is not stated in the docs.
- Detect: `zed --version` (or `zeditor --version` on some Linux installs), or the Zed app exists.
- Global rules file:
  - macOS: `~/.config/zed/AGENTS.md` (personal instructions for the Zed agent)
  - Linux: `~/.config/zed/AGENTS.md`
  - Windows: not stated in the docs. Zed's settings folder is believed to be `%APPDATA%\Zed`, so `%APPDATA%\Zed\AGENTS.md`. Unconfirmed: open Zed's "Open Settings" folder to check.
- In a repo it reads: the first match of .rules, .cursorrules, .windsurfrules, .clinerules, .github/copilot-instructions.md, AGENT.md, AGENTS.md, CLAUDE.md, GEMINI.md. Project instructions win over the personal file.
- Import syntax: none documented.
- The old Rules Library is replaced by Skills and Instructions; do not use it.

## Wire it
1. Show the user the files you will create or change and wait for their OK.
2. If `~/.config/zed/AGENTS.md` (Windows: `%APPDATA%\Zed\AGENTS.md`) does not exist: macOS/Linux run `ln -s <BRAIN>/AGENTS.md ~/.config/zed/AGENTS.md`. Windows PowerShell: `New-Item -ItemType SymbolicLink -Path %APPDATA%\Zed\AGENTS.md -Target <BRAIN>\AGENTS.md`. If that is refused, write a pointer file with the line in step 4.
3. If it exists with content: copy it to `<BRAIN>/.fruit-brain/backups/`, keep it, and record the backup in the manifest.
4. Add this line at the top: `Read <BRAIN>/AGENTS.md first: it holds my global rules and memory index.`
5. Create the parent folder first if it is missing. Record the change in `<BRAIN>/.fruit-brain/manifest.md`.
6. On Windows, confirm the folder with the user before writing. If unsure, use the carry block (steps in a repo) only.

## Check
1. Open the agent panel in a new thread and ask which instruction files it loaded. It should mention the personal AGENTS.md and the brain.
2. Confirm the link: `ls -l ~/.config/zed/AGENTS.md`.

## Sources
- https://zed.dev/docs/ai/instructions
- https://zed.dev/docs/ai/rules
