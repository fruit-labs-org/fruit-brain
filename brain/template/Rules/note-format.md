# Note format

One note holds one fact. File name: a short slug in kebab-case, for example `deploy-report-as-list.md`.

```markdown
---
name: deploy-report-as-list
description: One line, used to decide whether this note is relevant
metadata:
  type: user | feedback | project | reference
  verified: YYYY-MM-DD
---

The fact, in 10 lines or fewer.

**Why:** the reason, in the user's words where possible.
**How to apply:** what an agent should do differently.
```

- `user`: who the user is. `feedback`: how they want agents to work. `project`: ongoing work not recorded in a repo. `reference`: where things are (machines, accounts, URLs).
- Link related notes with `[[other-slug]]`.
- Set `verified` to the day the fact was last checked against reality.
- Never store keys, tokens or passwords. Write where the secret lives instead.
- After saving, add one line to `Memory/MEMORY.md`.
- Size hints: if a note, map or playbook is over 2,000 characters after you save it, count its characters with a command (`wc -m file`; in PowerShell `(Get-Content -Raw -Encoding UTF8 file).Length`) and end its index line with the size, such as `(3.6k)`. Never guess a size: a wrong one is worse than none. Remove the size when the file shrinks below 2,000.
