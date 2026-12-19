# Devin
- Kind: cloud
- Status: verified (2026-12-19)
- In a repo it reads: AGENTS.md, CLAUDE.md, .cursorrules, .rules, .mdc and .windsurf files. Devin pulls them into its Knowledge. It does not pull in general .md files.
- Carry block goes in: AGENTS.md at the repo root
- Account-level instructions: Settings > Environment > Blueprints. The organization blueprint holds shared setup and each repository has its own blueprint with a knowledge section. Architecture and workflow notes go in Devin's Skills feature (where it is set was not confirmed).

## Set it up
1. In the repo, run `https://brain.fruitlabs.online/raw/cloud.md`. It adds the carry block to AGENTS.md.
2. Commit and push. Devin must have access to the repo (connect it under Settings > Environment > Blueprints > Repositories > Add).
3. Check in Devin's Knowledge that AGENTS.md was picked up. Knowledge can be pinned to all repositories or one.
4. Optional, private brain repo: add it to Repositories in Blueprints so Devin can clone it. Whether sessions can read a repo other than the task's repo was not confirmed.

## What it can and cannot do
- It follows the core rules in the carry block (read little, short replies, the code wins, keep `MEMORY.md` current, no secrets).
- It cannot read or write the local brain folder.
- Lasting facts about the user or setup go under `## For the brain` in the repo's `MEMORY.md`; a local agent files them later.

## Sources
- https://docs.devin.ai/onboard-devin/knowledge-onboarding
- https://docs.devin.ai/onboard-devin/environment-yaml
