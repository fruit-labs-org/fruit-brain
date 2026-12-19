# OpenCode
- Kind: local
- Status: caveat (2026-12-19; macOS and Linux path confirmed in the OpenCode docs, the Windows location is not stated there)
- Detect: run `opencode --version`; or the folder `~/.config/opencode` exists (Windows: `%USERPROFILE%\.config\opencode`).
- Global rules file:
  - macOS: ~/.config/opencode/AGENTS.md
  - Linux: ~/.config/opencode/AGENTS.md
  - Windows: %USERPROFILE%\.config\opencode\AGENTS.md (assumed from the same `~/.config/opencode` path; not confirmed in the docs)
- In a repo it reads: AGENTS.md, then CLAUDE.md (walking up from the current folder). With no global AGENTS.md it falls back to ~/.claude/CLAUDE.md
- Import syntax: none inside the file. The config key `instructions` in `opencode.json` takes file paths, globs and URLs.

## Wire it
1. If `~/.claude/CLAUDE.md` is already wired to the brain and no OpenCode global file exists, OpenCode already loads the brain through its fallback. Still create the OpenCode file below so it does not depend on Claude Code.
2. File missing, macOS/Linux: `mkdir -p ~/.config/opencode && ln -s <BRAIN>/AGENTS.md ~/.config/opencode/AGENTS.md`
3. File missing, Windows PowerShell: `New-Item -ItemType Directory -Force $env:USERPROFILE\.config\opencode; New-Item -ItemType SymbolicLink -Path $env:USERPROFILE\.config\opencode\AGENTS.md -Target "<full brain path>\AGENTS.md" -ErrorAction Stop`. If refused, write a pointer file with the line in step 4.
4. File exists with content: copy it to `<BRAIN>/.fruit-brain/backups/opencode-AGENTS.md`, record it in the manifest, keep it, and add as the first line: `Read <BRAIN>/AGENTS.md first: it holds my global rules and memory index.` (Optional: add the brain file to `instructions` in the global `opencode.json`.)
5. Record the change in the manifest.

## Check
1. Start a new `opencode` session in any folder and ask: "Quote the first heading of your global rules."
2. If it cannot, confirm the file path above exists and is not empty.

## Sources
- https://opencode.ai/docs/rules/
