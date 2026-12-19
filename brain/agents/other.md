# Other agents
- Kind: local
- Status: beta
- Detect: the agent is not listed in `brain/agents/`. Ask the user which agent it is and find its docs.
- Global rules file:
  - macOS: look it up in the agent's docs ("user rules", "global instructions", "memory file")
  - Linux: same
  - Windows: same; never guess a path
- In a repo it reads: check the docs; most read AGENTS.md or their own file name
- Import syntax: check the docs; otherwise none

## Wire it
1. Search the agent's official docs for a user-level rules file that applies to all projects. Write down the path for this OS and the docs URL.
2. If the docs name no file, stop guessing. Go to step 6.
3. File missing: macOS/Linux `ln -s <BRAIN>/AGENTS.md <that path>` (create the folder first). Windows PowerShell: `New-Item -ItemType SymbolicLink -Path <that path> -Target <BRAIN>\AGENTS.md`; if refused, write a pointer file.
4. File exists with content: copy it to `<BRAIN>/.fruit-brain/backups/<agent>-<filename>`, record it in the manifest, keep it, and add as the first line the import (if the docs give one) or the pointer line: `Read <BRAIN>/AGENTS.md first: it holds my global rules and memory index.`
5. Mark the wiring "beta" in the manifest, because it was not tested by Fruit Brain.
6. Settings screen only: give the user the pointer line and tell them which screen to paste it into. Otherwise rely on the carry block in each repo's AGENTS.md (see `template/carry-block.md`), and offer to add it.

## Check
1. Start a new session and ask: "Quote the first heading of your global rules."
2. If it cannot, tell the user plainly that this agent is covered only by the carry block.

## Sources
- The agent's own official docs page (record the URL in the manifest).
