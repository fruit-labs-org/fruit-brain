# Other cloud agents
- Kind: cloud
- Status: caveat
- In a repo it reads: unknown for any agent not listed here. AGENTS.md is the most common shared file, but check the vendor's docs.
- Carry block goes in: AGENTS.md. If the agent's docs name a different instruction file, put the block there, or put `See AGENTS.md` in that file.
- Account-level instructions: check the agent's web settings for rules, custom instructions or knowledge. Not known in general.

## Set it up
1. In the repo, run `https://brain.fruitlabs.online/raw/cloud.md`. It adds the carry block to AGENTS.md.
2. Search the vendor's docs for the instruction file names it loads from a repo. If AGENTS.md is not one, add `See AGENTS.md` to the file it does read.
3. Commit and push to the branch the agent clones.
4. Test: start a task and ask "Do you see a Fruit Brain section in your instructions?" If not, move the block to the file the agent names.
5. Optional, private brain repo: not documented in general. Check whether the agent can attach a second repo.

## What it can and cannot do
- It follows the core rules in the block, if it loads the file.
- It cannot read or write the local brain folder.
- Lasting facts go under `## For the brain` in the repo's `MEMORY.md`.

## Sources
- None: generic guidance. Confirm against the vendor's own docs.
