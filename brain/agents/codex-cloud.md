# OpenAI Codex cloud
- Kind: cloud
- Status: verified (2026-12-19)
- In a repo it reads: AGENTS.md (the docs say the agent uses it for project lint and test commands; Codex also merges AGENTS.md files from the repo root and the working directory)
- Carry block goes in: AGENTS.md at the repo root
- Account-level instructions: none found for cloud tasks. The environment settings hold a setup script, a maintenance script, environment variables and secrets, not standing instructions. (Codex local reads ~/.codex/AGENTS.md, which a cloud task cannot see.)

## Set it up
1. In the repo, run `https://brain.fruitlabs.online/raw/cloud.md`. It adds the carry block to AGENTS.md.
2. Commit and push to the branch Codex will use.
3. Nothing else is needed. Setup commands belong in the environment setup script, not in AGENTS.md.
4. Optional, private brain repo: the current docs say an environment is built from the repositories you choose, but they do not document a way to give a task read access to a second repo. Not documented.

## What it can and cannot do
- It follows the core rules in the carry block (read little, short replies, the code wins, keep `MEMORY.md` current, no secrets).
- It cannot read or write the local brain folder.
- Lasting facts about the user or setup go under `## For the brain` in the repo's `MEMORY.md`; a local agent files them later.

## Sources
- https://developers.openai.com/codex/cloud/environments (redirects to https://learn.chatgpt.com/docs/environments/cloud-environment)
