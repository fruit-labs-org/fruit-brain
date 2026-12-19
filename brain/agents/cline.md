# Cline
- Kind: local
- Status: verified (2026-12-19). The Windows form of the home path is shown only as `~` in the docs; it means the user profile folder.
- Detect: VS Code extension `saoudrizwan.claude-dev` is installed (`code --list-extensions`), or the Cline CLI runs (`cline --version`).
- Global rules file:
  - macOS: `~/.agents/AGENTS.md` (cross-tool global instructions). Rules folder also read: `~/Documents/Cline/Rules/`
  - Linux: `~/.agents/AGENTS.md`. Rules folder: `~/Documents/Cline/Rules/`
  - Windows: `%USERPROFILE%\.agents\AGENTS.md`. Rules folder: `Documents\Cline\Rules` (also checked under the OneDrive folders)
- In a repo it reads: AGENTS.md, .clinerules/, .cline/rules/, .cursorrules, .windsurfrules. Workspace rules win over global ones.
- Import syntax: none documented.

## Wire it
1. Show the user the files you will create or change and wait for their OK.
2. If `~/.agents/AGENTS.md` (Windows: `$env:USERPROFILE\.agents\AGENTS.md`) does not exist: macOS/Linux run `ln -s <BRAIN>/AGENTS.md ~/.agents/AGENTS.md`. Windows PowerShell: `New-Item -ItemType SymbolicLink -Path $env:USERPROFILE\.agents\AGENTS.md -Target <BRAIN>\AGENTS.md`. If that is refused, write a pointer file with the line in step 4.
3. If it exists with content: copy it to `<BRAIN>/.fruit-brain/backups/`, keep it, and record the backup in the manifest.
4. Add this line at the top: `Read <BRAIN>/AGENTS.md first: it holds my global rules and memory index.`
5. Create the parent folder first if it is missing. Record the change in `<BRAIN>/.fruit-brain/manifest.md`.
6. Other agents may share `~/.agents/AGENTS.md`. If it exists, treat it as the user's content (step 3).

## Check
1. Start a new Cline task and ask: "Which file did you read first?" It should name `<BRAIN>/AGENTS.md`.
2. Run `ls -l ~/.agents/AGENTS.md` (Windows: `Get-Item`) and confirm it points at the brain.

## Sources
- https://docs.cline.bot/customization/cline-rules
