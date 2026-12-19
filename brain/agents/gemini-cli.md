# Gemini CLI
- Kind: local
- Status: caveat (2026-12-19; macOS and Linux path confirmed in the Gemini CLI docs, the Windows location is not stated there)
- Detect: run `gemini --version`; or the folder `~/.gemini` exists (Windows: `%USERPROFILE%\.gemini`).
- Global rules file:
  - macOS: ~/.gemini/GEMINI.md
  - Linux: ~/.gemini/GEMINI.md
  - Windows: %USERPROFILE%\.gemini\GEMINI.md (assumed from the `~/.gemini` home path; not confirmed in the docs)
- In a repo it reads: GEMINI.md from the current folder up to the project root, plus sub-folders; AGENTS.md only if `context.fileName` in settings lists it
- Import syntax: `@file.md` (relative or absolute paths, `.md` only; the docs do not say whether `~` works, so use an absolute path)

## Wire it
1. File missing, macOS/Linux: `mkdir -p ~/.gemini && ln -s <BRAIN>/AGENTS.md ~/.gemini/GEMINI.md`
2. File missing, Windows PowerShell: `New-Item -ItemType Directory -Force $env:USERPROFILE\.gemini; New-Item -ItemType SymbolicLink -Path $env:USERPROFILE\.gemini\GEMINI.md -Target "<full brain path>\AGENTS.md" -ErrorAction Stop`. If refused, write a GEMINI.md holding only the import line from step 3.
3. File exists with content: copy it to `<BRAIN>/.fruit-brain/backups/gemini-GEMINI.md`, record it in the manifest, keep it, and add as the first line: `@/absolute/path/to/fruit-brain/AGENTS.md` (Windows: `@C:/Users/<name>/fruit-brain/AGENTS.md`). If the import does not load (see Check), use the pointer line instead: `Read <BRAIN>/AGENTS.md first: it holds my global rules and memory index.`
4. Antigravity also reads `~/.gemini/GEMINI.md`. A wire done here covers both. Do not wire it twice.
5. Record the change in the manifest.

## Check
1. Start `gemini`, run `/memory refresh`, then `/memory show`. The brain text must appear.
2. Ask: "Quote the first heading of your global rules."

## Sources
- https://geminicli.com/docs/cli/gemini-md/
- https://geminicli.com/docs/reference/memport/
