# Cursor cloud agents
- Kind: cloud
- Status: caveat
- In a repo it reads: AGENTS.md in the project root, CLAUDE.md, and .cursor/rules/*.mdc (Cursor help pages). The cloud setup docs recommend a "Cursor Cloud specific instructions" section in AGENTS.md. I could not open the cloud-agent page itself (it redirected to another domain), so cloud-specific loading is not confirmed.
- Carry block goes in: AGENTS.md at the repo root
- Account-level instructions: User Rules in Cursor settings (global to Cursor). Not confirmed that cloud agents apply them.

## Set it up
1. In the repo, run `https://brain.fruitlabs.online/raw/cloud.md`. It adds the carry block to AGENTS.md.
2. Commit and push. Cursor reports reading .cursor/environment.json only from the default branch, so merge the block there if the agent does not see it.
3. After the first cloud run, ask the agent whether it sees the "Fruit Brain" section. If not, copy the block into a .cursor/rules/ file with alwaysApply.
4. Optional, private brain repo: Cursor environments can be set per repository or repo group, but giving an agent read access to a second repo is not confirmed. Not documented.

## What it can and cannot do
- It follows the core rules in the carry block (read little, short replies, the code wins, keep `MEMORY.md` current, no secrets).
- It cannot read or write the local brain folder.
- Lasting facts about the user or setup go under `## For the brain` in the repo's `MEMORY.md`; a local agent files them later.

## Sources
- https://cursor.com/docs/cloud-agent/setup
- https://cursor.com/docs/rules
- https://cursor.com/help/customization/rules
