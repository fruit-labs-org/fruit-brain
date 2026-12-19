# Windsurf
- Kind: local
- Status: caveat (2026-12-19). The docs name a global rules file but the fetched pages gave no Windows path, and Windsurf docs now sit on a Devin-branded site that lists `~/.devin/global_rules.md` for Devin Local, a different product.
- Detect: `windsurf --version`, or the Windsurf app / folder `~/.codeium/windsurf` exists.
- Global rules file:
  - macOS: `~/.codeium/windsurf/memories/global_rules.md` (always on, limit 6,000 characters)
  - Linux: same as macOS
  - Windows: not confirmed. Believed `%USERPROFILE%\.codeium\windsurf\memories\global_rules.md`. Check the folder exists before writing. Enterprise system rules live in `C:\ProgramData\Windsurf\rules`; do not use them.
- In a repo it reads: AGENTS.md (root always on, subfolders scoped), .windsurf/rules/. Older .windsurfrules may also be read.
- Import syntax: none documented.

## Wire it
1. Show the user the files you will create or change and wait for their OK.
2. If `~/.codeium/windsurf/memories/global_rules.md` (Windows: `$env:USERPROFILE\.codeium\windsurf\memories\global_rules.md`) does not exist: macOS/Linux run `ln -s <BRAIN>/AGENTS.md ~/.codeium/windsurf/memories/global_rules.md`. Windows PowerShell: `New-Item -ItemType SymbolicLink -Path $env:USERPROFILE\.codeium\windsurf\memories\global_rules.md -Target <BRAIN>\AGENTS.md`. If that is refused, write a pointer file with the line in step 4.
3. If it exists with content: copy it to `<BRAIN>/.fruit-brain/backups/`, keep it, and record the backup in the manifest.
4. Add this line at the top: `Read <BRAIN>/AGENTS.md first: it holds my global rules and memory index.`
5. Create the parent folder first if it is missing. Record the change in `<BRAIN>/.fruit-brain/manifest.md`.
6. The file has a 6,000 character limit: the pointer line is short, so prefer it over a long copy. If a symlink does not load, use a pointer file.

## Check
1. Open a new Cascade chat and ask which global rules it has. It should quote the pointer line.
2. Confirm the link: `ls -l ~/.codeium/windsurf/memories/global_rules.md`.

## Sources
- https://docs.windsurf.com/windsurf/cascade/memories (redirects to docs.devin.ai)
- https://docs.devin.ai/windsurf/plugins/cascade/memories
- https://docs.windsurf.com/windsurf/cascade/agents-md
