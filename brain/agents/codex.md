# Codex CLI
- Kind: local
- Status: caveat (2026-12-19; macOS and Linux path confirmed in OpenAI docs, the Windows location is not stated there)
- Detect: run `codex --version`; or the folder `~/.codex` exists (Windows: `%USERPROFILE%\.codex`).
- Global rules file:
  - macOS: ~/.codex/AGENTS.md (or $CODEX_HOME/AGENTS.md if CODEX_HOME is set)
  - Linux: ~/.codex/AGENTS.md (or $CODEX_HOME/AGENTS.md if CODEX_HOME is set)
  - Windows: %USERPROFILE%\.codex\AGENTS.md (assumed from the `~/.codex` default; not confirmed in the docs)
- In a repo it reads: AGENTS.override.md, AGENTS.md, and any names in `project_doc_fallback_filenames`; one file per directory
- Import syntax: none. Use the pointer line.

## Wire it
1. Find the Codex home: `$CODEX_HOME` if set, else `~/.codex` (Windows: `$env:CODEX_HOME`, else `$env:USERPROFILE\.codex`).
2. Check for `AGENTS.override.md` there. If it exists and is non-empty, Codex uses it instead of `AGENTS.md`. Tell the user and wire the override file instead, or ask them to remove it.
3. File missing, macOS/Linux: `mkdir -p ~/.codex && ln -s <BRAIN>/AGENTS.md ~/.codex/AGENTS.md`
4. File missing, Windows PowerShell: `New-Item -ItemType Directory -Force $env:USERPROFILE\.codex; New-Item -ItemType SymbolicLink -Path $env:USERPROFILE\.codex\AGENTS.md -Target "<full brain path>\AGENTS.md" -ErrorAction Stop`. If refused, write a pointer file with the line in step 5.
5. File exists with content: copy it to `<BRAIN>/.fruit-brain/backups/codex-AGENTS.md`, record it in the manifest, keep it, and add as the first line: `Read <BRAIN>/AGENTS.md first: it holds my global rules and memory index.`
6. Record the change in the manifest.

## Check
1. Run `codex exec "List active instruction sources"` (an example from the docs) and confirm the brain file or the pointer file is listed.
2. In a new session ask: "Quote the first heading of your global rules."
3. A GitHub issue reported the global file not loading in codex-cli 0.77.0; if it fails, ask the user to update Codex.

## Sources
- https://learn.chatgpt.com/docs/agent-configuration/agents-md (was developers.openai.com/codex/guides/agents-md)
- https://github.com/openai/codex/issues/8759
