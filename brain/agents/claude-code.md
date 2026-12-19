# Claude Code
- Kind: local
- Status: verified (2026-12-19; Windows path is the home-folder reading of `~`, which the docs use for every OS)
- Detect: run `claude --version`; or the folder `~/.claude` exists (Windows: `%USERPROFILE%\.claude`).
- Global rules file:
  - macOS: ~/.claude/CLAUDE.md
  - Linux: ~/.claude/CLAUDE.md
  - Windows: %USERPROFILE%\.claude\CLAUDE.md
- In a repo it reads: CLAUDE.md, .claude/CLAUDE.md, CLAUDE.local.md; AGENTS.md only if no CLAUDE.md is found, or via an `@AGENTS.md` import
- Import syntax: `@path` on its own line (home paths like `@~/fruit-brain/AGENTS.md` work, max 4 hops). On Windows write paths with forward slashes, for example `@C:/Users/me/fruit-brain/AGENTS.md`; backslashes are not loaded.

## Wire it
1. If the environment variable `CLAUDE_CONFIG_DIR` is set, use `$CLAUDE_CONFIG_DIR/CLAUDE.md` instead of the path above. Docs warn that `~/.claude/CLAUDE.md` may then stop loading.
2. File missing, macOS/Linux: `mkdir -p ~/.claude && ln -s <BRAIN>/AGENTS.md ~/.claude/CLAUDE.md`
3. File missing, Windows PowerShell: `New-Item -ItemType Directory -Force $env:USERPROFILE\.claude; New-Item -ItemType SymbolicLink -Path $env:USERPROFILE\.claude\CLAUDE.md -Target "<full brain path>\AGENTS.md" -ErrorAction Stop`. If that is refused (needs Developer Mode or Administrator), write a normal CLAUDE.md that holds only the import line from step 4.
4. File exists with content: copy it to `<BRAIN>/.fruit-brain/backups/claude-code-CLAUDE.md`, record it in the manifest, keep it, and add this as the first line: `@~/fruit-brain/AGENTS.md` (use the real BRAIN path; on Windows `@C:/Users/<name>/fruit-brain/AGENTS.md`).
5. If the file is already a symlink to something else, treat it as existing content: back up where it points, do not replace it.
6. Record the change in the manifest.

## Check
1. Start a new `claude` session and run `/memory`. The list must show the brain file (or the import).
2. Ask: "Quote the first heading of your global rules." It must match the first heading of `<BRAIN>/AGENTS.md`.

## Sources
- https://code.claude.com/docs/en/memory
