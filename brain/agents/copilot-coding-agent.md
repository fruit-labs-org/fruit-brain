# GitHub Copilot coding agent
- Kind: cloud
- Status: verified (2026-12-19)
- In a repo it reads: .github/copilot-instructions.md, .github/instructions/*.instructions.md (path-specific), AGENTS.md (nearest file wins), or a single CLAUDE.md or GEMINI.md in the repo root
- Carry block goes in: AGENTS.md at the repo root
- Account-level instructions: GitHub documents personal and organization instructions (personal first, then repository, then organization), but the page I read does not say where to set them. Not confirmed.

## Set it up
1. In the repo, run `https://brain.fruitlabs.online/raw/cloud.md`. It adds the carry block to AGENTS.md.
2. Merge it to the default branch. The agent works on issues and pull requests from there.
3. If the repo already uses .github/copilot-instructions.md, leave it alone. All relevant sets of instructions are given to Copilot together.
4. Optional, private brain repo: the setup-steps docs (.github/workflows/copilot-setup-steps.yml) do not cover access to other private repos. Not documented.

## What it can and cannot do
- It follows the core rules in the carry block (read little, short replies, the code wins, keep `MEMORY.md` current, no secrets).
- It cannot read or write the local brain folder.
- Lasting facts about the user or setup go under `## For the brain` in the repo's `MEMORY.md`; a local agent files them later.

## Sources
- https://docs.github.com/en/copilot/how-tos/configure-custom-instructions/add-repository-instructions
- https://docs.github.com/en/copilot/how-tos/use-copilot-agents/coding-agent/customize-the-agent-environment
