# Claude Code on the web
- Kind: cloud
- Status: verified (2026-12-19)
- In a repo it reads: CLAUDE.md or .claude/CLAUDE.md, and .claude/rules/. It reads AGENTS.md only when no CLAUDE.md exists in the working directory or above.
- Carry block goes in: AGENTS.md, and make sure the repo's CLAUDE.md is one line, `@AGENTS.md` (an import), so the block is loaded. If the repo has no CLAUDE.md, AGENTS.md alone is read.
- Account-level instructions: none in the web UI. Your local ~/.claude/CLAUDE.md is not available in cloud sessions. The cloud environment's setup script can write ~/.claude/CLAUDE.md inside the session.

## Set it up
1. In the repo, run `https://brain.fruitlabs.online/raw/cloud.md`. It adds the carry block to AGENTS.md.
2. If the repo has a CLAUDE.md that does not import AGENTS.md, add `@AGENTS.md` at its top. Keep the user's existing content.
3. Commit and push. Cloud sessions start from a fresh clone, so the block must be on the branch the session uses.
4. Optional, private brain repo: the docs say a session can have several repositories attached, but they do not describe a brain-specific setup. Attach the brain repo to the session if your account allows it; otherwise not documented.

## What it can and cannot do
- It follows the core rules in the carry block (read little, short replies, the code wins, keep `MEMORY.md` current, no secrets).
- It cannot read or write the local brain folder.
- Lasting facts about the user or setup go under `## For the brain` in the repo's `MEMORY.md`; a local agent files them later.

## Sources
- https://code.claude.com/docs/en/claude-code-on-the-web
- https://code.claude.com/docs/en/cloud-environments
- https://code.claude.com/docs/en/memory
