# Google Antigravity
- Kind: local
- Status: caveat (2026-12-19; the global file paths are confirmed in Google's docs, but they list several and do not say which wins when more than one exists)
- Detect: the Antigravity app is installed and opens; or the folder `~/.gemini` exists (Windows: `%USERPROFILE%\.gemini`). There is no confirmed CLI command.
- Global rules file:
  - macOS: ~/.gemini/GEMINI.md (also read: ~/.gemini/AGENTS.md, ~/.gemini/config/GEMINI.md, ~/.gemini/config/AGENTS.md)
  - Linux: ~/.gemini/GEMINI.md (same alternatives)
  - Windows: %USERPROFILE%\.gemini\GEMINI.md (the docs say `~\` expands to the home folder on Windows; same alternatives)
- In a repo it reads: AGENTS.md, GEMINI.md, .agents/rules/*.md in the folder and parents up to the repo root
- Import syntax: `@[label](path)` inlines a file into a rule. Plain `@name` does not inline.

## Wire it
1. This is the same file Gemini CLI uses. If Gemini CLI is already wired, check that file first and stop; it covers Antigravity.
2. Check all four standalone locations. If any has content, treat that as the existing file and use the same one for all later steps.
3. None exist, macOS/Linux: `mkdir -p ~/.gemini && ln -s <BRAIN>/AGENTS.md ~/.gemini/GEMINI.md`
4. None exist, Windows PowerShell: `New-Item -ItemType Directory -Force $env:USERPROFILE\.gemini; New-Item -ItemType SymbolicLink -Path $env:USERPROFILE\.gemini\GEMINI.md -Target "<full brain path>\AGENTS.md" -ErrorAction Stop`. If refused, write a pointer file with the line in step 5.
5. Exists with content: copy it to `<BRAIN>/.fruit-brain/backups/antigravity-GEMINI.md`, record it in the manifest, keep it, and add as the first line the pointer line: `Read <BRAIN>/AGENTS.md first: it holds my global rules and memory index.` (the import `@[Brain](<BRAIN>/AGENTS.md)` is documented but untested here).
6. Note: the IDE rewrites `~/.gemini/GEMINI.md` when the user adds a global rule in its UI. Re-check the link after that.

## Check
1. Open a new agent chat and ask: "Quote the first heading of your global rules."
2. A user forum post reports global rules not followed in one version; if it fails, restart the app.

## Sources
- https://antigravity.google/docs/rules.md
- https://discuss.ai.google.dev/t/bug-feedback-antigravity-2-2-1-models-not-following-global-nor-agents-rules-fake-using-skills-tools/172904
