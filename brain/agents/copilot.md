# GitHub Copilot
- Kind: local
- Status: caveat (2026-12-19). Docs confirm the path for Copilot CLI and the VS Code Copilot agent host. They show `$HOME` and `~` only, not a Windows path. The VS Code "Local" agent keeps user instructions in the VS Code profile (a screen, no file).
- Detect: `copilot --version` (Copilot CLI), or `code --list-extensions` shows `GitHub.copilot-chat`.
- Global rules file:
  - macOS: `~/.copilot/copilot-instructions.md` (folder moves if COPILOT_HOME is set). VS Code Local agent: settings screen only: Agent Customizations editor, Instructions tab, "+" next to User.
  - Linux: same as macOS.
  - Windows: `%USERPROFILE%\.copilot\copilot-instructions.md` (docs say `$HOME`; Windows form unconfirmed). Same VS Code screen.
- In a repo it reads: .github/copilot-instructions.md, AGENTS.md, CLAUDE.md, GEMINI.md, .github/instructions/**/*.instructions.md.
- Import syntax: `@relative/path` in the repo files only. Absolute and `~/` paths are not loaded, so it cannot import the brain. Use the pointer line.

## Wire it
1. Show the user the files you will create or change and wait for their OK.
2. If `~/.copilot/copilot-instructions.md` (Windows: `$env:USERPROFILE\.copilot\copilot-instructions.md`) does not exist: macOS/Linux run `ln -s <BRAIN>/AGENTS.md ~/.copilot/copilot-instructions.md`. Windows PowerShell: `New-Item -ItemType SymbolicLink -Path $env:USERPROFILE\.copilot\copilot-instructions.md -Target <BRAIN>\AGENTS.md`. If that is refused, write a pointer file with the line in step 4.
3. If it exists with content: copy it to `<BRAIN>/.fruit-brain/backups/`, keep it, and record the backup in the manifest.
4. Add this line at the top: `Read <BRAIN>/AGENTS.md first: it holds my global rules and memory index.`
5. Create the parent folder first if it is missing. Record the change in `<BRAIN>/.fruit-brain/manifest.md`.
6. For the VS Code Local agent: give the user the pointer line and this path: Agent Customizations editor > Instructions > "+" next to User. Also add the carry block (`template/carry-block.md`) to the user's repo `AGENTS.md`.

## Check
1. In Copilot CLI start a session and ask: "Which instruction files did you load?" It should name the brain.
2. In VS Code open a chat and check the References list for the instructions file.

## Sources
- https://docs.github.com/en/copilot/how-tos/copilot-cli/customize-copilot/add-custom-instructions
- https://code.visualstudio.com/docs/agents/reference/custom-instructions-reference
- https://code.visualstudio.com/docs/copilot/customization/custom-instructions
