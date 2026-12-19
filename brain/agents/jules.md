# Jules
- Kind: cloud
- Status: verified (2026-12-19)
- In a repo it reads: AGENTS.md in the repo root. For setup it also uses the README as a hint.
- Carry block goes in: AGENTS.md at the repo root
- Account-level instructions: none found. The docs describe an environment setup script per repository, not standing instructions.

## Set it up
1. In the repo, run `https://brain.fruitlabs.online/raw/cloud.md`. It adds the carry block to AGENTS.md.
2. Commit and push to the branch Jules clones.
3. Nothing else is needed. Install steps belong in the Jules environment setup script.
4. Optional, private brain repo: each Jules task runs against one repository. Giving a task access to a second repo is not documented.

## What it can and cannot do
- It follows the core rules in the carry block (read little, short replies, the code wins, keep `MEMORY.md` current, no secrets).
- It cannot read or write the local brain folder.
- Lasting facts about the user or setup go under `## For the brain` in the repo's `MEMORY.md`; a local agent files them later.

## Sources
- https://jules.google/docs
- https://jules.google/docs/environment/
